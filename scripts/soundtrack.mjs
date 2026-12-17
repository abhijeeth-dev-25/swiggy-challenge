import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { duration, offsets, scenes } from '../src/menu/journey.mjs';

// Original, sample-free score. All notes and touch cues share the demo clock.
const rate = 44100,
  seconds = duration / 1000,
  frames = Math.round(rate * seconds);
const stereo = new Float32Array(frames * 2);
const tau = 2 * Math.PI,
  beat = seconds / 128;
let seed = 48;
function noise() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 2147483648 - 1;
}
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
function voice(start, length, gain, pan, fn) {
  const offset = Math.floor(rate * start),
    stop = Math.min(frames, offset + Math.ceil(rate * length));
  const l = gain * Math.sqrt(0.5 - pan * 0.44),
    r = gain * Math.sqrt(0.5 + pan * 0.44);
  for (let i = offset; i < stop; i++) {
    const t = (i - offset) / rate;
    const s = fn(t) * Math.min(1, (stop - i) / 320);
    stereo[2 * i] += s * l;
    stereo[2 * i + 1] += s * r;
  }
}
function key(at, note, level, life = 1.9, pan = 0, attack = 0.011) {
  const f = tau * hz(note);
  voice(at, life, level, pan, (t) => {
    const env = (1 - Math.exp(-t / attack)) * Math.exp((-3.9 * t) / life);
    const v = f * t + 0.13 * Math.sin(0.999 * f * t) * Math.exp(-7 * t);
    return (
      env *
      (0.7 * Math.sin(v) +
        0.3 * Math.sin(v * 1.002) +
        0.16 * Math.sin(2 * v) * Math.exp(-5 * t) +
        0.08 * Math.sin(3 * v) * Math.exp(-8 * t))
    );
  });
}
const chords = [
  [38, 53, 57, 60, 64],
  [43, 53, 57, 59, 64],
  [36, 52, 55, 59, 62],
  [33, 52, 55, 60, 64],
  [38, 53, 57, 60, 64],
  [43, 53, 57, 59, 62],
  [36, 52, 55, 59, 62],
  [36, 52, 55, 57, 62],
];
const phrases = [
  [
    [0.53, 69],
    [1.53, 72],
    [2.03, 76],
    [3.27, 72],
  ],
  [
    [0.53, 71],
    [2.53, 67],
  ],
  [
    [0.04, 64],
    [1.53, 67],
    [2.08, 71],
    [2.8, 74],
  ],
  [
    [0.03, 72],
    [1.55, 69],
  ],
  [
    [0.55, 65],
    [1.25, 69],
    [2.55, 72],
  ],
  [
    [0.04, 74],
    [1.04, 71],
    [2.55, 67],
  ],
  [
    [0.52, 64],
    [1.32, 67],
    [2.04, 71],
    [2.75, 69],
  ],
  [[0.03, 67]],
];
for (let bar = 0; bar < 32; bar++) {
  const [root, ...chord] = chords[bar % 8];
  const t = bar * 4 * beat,
    last = bar === 31;
  chord.forEach((n, j) => key(t + 0.017 * j, n, 0.064, 2.8, (j - 1.5) * 0.31, 0.027));
  if (!last && bar % 4 !== 2)
    chord.slice(1).forEach((n, j) => key(t + beat * 2.56 + j * 0.012, n, 0.031, 1.1, 0.25));
  key(t, root, 0.115, last ? 2.1 : 1.55, 0, 0.016);
  if (!last) key(t + 2.49 * beat, root + 7, 0.066, 0.82, 0, 0.018);
  if (bar % 8 < 3 || bar % 8 === 5 || bar > 26) {
    for (const [pos, midi] of phrases[bar % 8]) key(t + pos * beat, midi, 0.041, 1.4, 0.24);
  }
  if (bar < 2 || last || bar === 15) continue;
  for (const tick of [0, 2.52]) {
    voice(
      t + beat * tick,
      0.22,
      0.098,
      0,
      (x) =>
        Math.sin(tau * (54 * x + 1.15 * (1 - Math.exp(-49 * x)))) *
        Math.exp(-21 * x) *
        Math.min(1, x / 0.003),
    );
  }
  for (const tick of [1, 3]) {
    voice(
      t + beat * tick + 0.019,
      0.096,
      0.031,
      -0.2,
      (x) => (0.42 * Math.sin(1270 * x) + 0.7 * noise()) * Math.exp(-49 * x) * Math.min(1, 900 * x),
    );
  }
  for (const tick of [0.55, 1.55, 2.55, 3.55]) {
    let prev = 0;
    voice(t + beat * tick, 0.066, 0.014, 0.35, (x) => {
      const s = noise(),
        out = s - prev;
      prev = s;
      return out * Math.exp(-71 * x) * Math.min(1, x / 0.004);
    });
  }
}
function chime(t, notes) {
  notes.forEach((n, i) => key(t + 0.104 * i, n, 0.068 - i * 0.004, 0.85, i % 2 ? 0.14 : -0.14, 0.004));
}
scenes.forEach((scene, i) => {
  const t = offsets[i] / 1000;
  if (scene.target)
    voice(
      t + scene.length / 1000 - 0.51,
      0.085,
      0.048,
      0,
      (x) =>
        Math.sin(tau * (485 * x + 3.5 * (1 - Math.exp(-60 * x)))) *
        Math.exp(-54 * x) *
        Math.min(1, x / 0.002),
    );
  if (['ask', 'taste', 'region', 'mild'].includes(scene.id))
    chime(t + (scene.id === 'ask' ? 0.88 : 0.53), [74]);
  if (scene.id === 'wallet') chime(t + 0.38, [74, 81]);
  if (scene.id === 'confirmed') chime(t + 0.32, [72, 76]);
  if (scene.id === 'scan') chime(t + 1.82, [76, 79]);
  if (scene.id === 'group')
    for (const [ix, d] of [0.7, 1.56, 2.4].entries()) chime(t + d, [64 + ix * 3]);
  if (scene.id === 'kitchen') chime(t + 3.12, [72, 79]);
  if (scene.id === 'receipt') chime(t + 0.24, [72, 76, 79, 84]);
});
// Diffuse short reflections, with headroom for the closing chime.
let peak = 0;
for (let i = 0; i < frames; i++) {
  for (const side of [0, 1]) {
    let j = 2 * i + side,
      s = stereo[j];
    for (const delay of [3182, 5313, 7919, 12669])
      if (i > delay) s += stereo[2 * (i - delay) + (1 - side)] * 0.076;
    s *= Math.min(1, i / (rate * 0.28), (frames - i) / (rate * 1.85));
    stereo[j] = s;
    peak = Math.max(peak, Math.abs(s));
  }
}
const gain = 0.53 / peak;
for (let j = 0; j < stereo.length; j++) stereo[j] *= gain;
const file = resolve('out/MenuDot-Demo.mp4');
const ff = spawn(
  'ffmpeg',
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-i',
    file,
    '-f',
    'f32le',
    '-ar',
    String(rate),
    '-ac',
    '2',
    '-i',
    'pipe:0',
    '-map',
    '0:v:0',
    '-map',
    '1:a:0',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=MenuDot for Swiggy Dineout',
    '-metadata',
    'artist=DotDrive',
    'out/MenuDot-Walkthrough.mp4',
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
const finish = once(ff, 'exit');
ff.stdin.end(Buffer.from(stereo.buffer));
const [code] = await finish;
if (code) throw new Error('Failed to mux soundtrack');
