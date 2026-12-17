// Render against the scene clock, separately from wall time. No dropped playback frames.
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { duration, scenes, offsets } from '../src/menu/journey.mjs';

const fps = 30;
const workers = 3;
const frameCount = Math.round((duration / 1000) * fps);
const file = pathToFileURL(resolve('dist/index.html')).href + '?record=1';
const outDir = resolve('out');
await mkdir(outDir, { recursive: true });
const cache = await mkdtemp(outDir + '/render-');
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
});
const errors = [];
let next = 0;
async function worker() {
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 });
  page.on('pageerror', (error) => errors.push(error));
  page.on('request', (request) => {
    if (/^https?:/.test(request.url())) errors.push(new Error('Unexpected remote resource'));
  });
  await page.goto(file);
  await page.waitForFunction(() => !!window.demo);
  for (const ms of offsets.slice(0, -1)) {
    await page.evaluate(async (t) => {
      window.demo.seek(t);
      await Promise.all(Array.from(document.images, (im) => im.decode()));
    }, ms + 1200);
  }
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  while (next < scenes.length) {
    const i = next++;
    const from = Math.round((offsets[i] * fps) / 1000),
      to = Math.round((offsets[i + 1] * fps) / 1000);
    for (let f = from; f < to; f++) {
      const ms = (f * 1000) / fps;
      await page.evaluate((t) => window.demo.seek(t), ms);
      const src = await page.screenshot({ type: 'jpeg', quality: 96, timeout: 12000 });
      if (errors.length) throw errors[0];
      await writeFile(cache + '/' + String(f).padStart(5, '0') + '.jpg', src);
    }
    console.log('Rendered', scenes[i].id, to - from);
  }
  await page.close();
}
try {
  await Promise.all(Array.from({ length: workers }, worker));
} finally {
  await browser.close();
}
const dest = outDir + '/MenuDot-Demo.mp4';
const ff = spawn(
  'ffmpeg',
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-framerate',
    String(fps),
    '-i',
    cache + '/%05d.jpg',
    '-frames:v',
    String(frameCount),
    '-vf',
    'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-threads',
    '5',
    '-crf',
    '16',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-movflags',
    '+faststart',
    dest,
  ],
  { stdio: ['ignore', 'inherit', 'inherit'] },
);
const [code] = await once(ff, 'exit');
if (code) throw new Error('FFmpeg failed with code ' + code);
console.log('Saved', dest, frameCount, 'frames');
if (!process.env.KEEP_FRAMES) await rm(cache, { force: true, recursive: true });
