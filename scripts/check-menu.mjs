import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { scenes, offsets, duration, languages } from '../src/menu/journey.mjs';

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
});
const page = await browser.newPage({ viewport: { width: 1350, height: 820 } });
page.setDefaultTimeout(4500);
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('request', (req) => {
  if (/^https?:/.test(req.url())) errors.push('Nonlocal request');
});
const local = pathToFileURL(resolve('dist/index.html')).href;
const seek = (t) => page.evaluate((ms) => window.demo.seek(ms), t);
const current = page.locator('.md-screen.current');
const select = (s) => current.locator(s);
const tap = (name) => select('[data-hit="' + name + '"]').click();
const btn = (label) => current.getByRole('button', { name: label }).click();
const panel = async (id) => assert.equal(await current.getAttribute('data-scene'), id);
const get = (sel) => select(sel).innerText();
const chapter = async (name) =>
  page
    .getByRole('navigation', { name: 'Demo chapters' })
    .getByRole('button', { name, exact: true })
    .click();
const fit = async (context) => {
  await page.evaluate(() => document.fonts.ready);
  const violations = await page.evaluate(() => {
    const bounds = (el) => el.getBoundingClientRect();
    const phone = bounds(document.querySelector('.md-glass'));
    const issues = [];
    if (
      document.documentElement.scrollWidth > innerWidth + 1 ||
      document.documentElement.scrollHeight > innerHeight + 1
    )
      issues.push('document');
    for (const selector of ['.md-hardware', '.md-caption', '.md-controls', '.md-top']) {
      const el = document.querySelector(selector);
      if (!el) continue;
      const r = bounds(el);
      if (r.left < -0.5 || r.top < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 1)
        issues.push(selector);
    }
    const title = bounds(document.querySelector('.md-caption'));
    const shell = bounds(document.querySelector('.md-hardware'));
    if (title.top < shell.bottom - 1 && title.right > shell.left + 1 && title.bottom > shell.top)
      issues.push('caption overlaps phone');
    const page = document.querySelector('.current .md-page');
    if (page && page.scrollHeight > page.clientHeight + 1) issues.push('inside app');
    for (const item of document.querySelectorAll(
      '.current button,.current small,.current strong,.current h2,.current h3,.current p,.current .md-pad',
    )) {
      const r = bounds(item);
      // Off-screen cards and previous replies are contained in local scroll views.
      if (item.closest('.native-scroll') && !item.dataset.hit && !item.matches('.md-pad')) continue;
      if (
        r.x < phone.left - 1 ||
        r.right > phone.right + 1 ||
        r.y < phone.top - 1 ||
        r.bottom > phone.bottom - 7
      )
        issues.push(item.textContent.slice(0, 35));
    }
    return issues;
  });
  assert.deepEqual(violations, [], context + ' ' + violations.join(', '));
};
try {
  await page.goto(local);
  await page.waitForFunction(() => !!window.demo);
  assert.equal(await page.evaluate(() => window.demo.duration), duration);
  for (const [w, h] of [
    [1366, 768],
    [1024, 768],
    [844, 390],
    [390, 844],
    [360, 740],
    [320, 568],
    [768, 1024],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(90);
    for (const [i, s] of scenes.entries()) {
      await seek(offsets[i] + s.length - 890);
      await panel(s.id);
      await fit(w + 'x' + h + ' ' + s.id);
    }
  }
  console.log('Fit checked at 7 sizes across all 25 screens.');
  await page.setViewportSize({ width: 390, height: 844 });
  await seek(0);
  await panel('home');
  await tap('food');
  await btn(/Add to cart/);
  await btn(/View cart/);
  await btn(/Preview checkout/);
  assert.match(await get('.md-result'), /₹344/);
  await btn('Explore Dineout');
  await panel('dine');
  await tap('cash');
  assert.equal(await get('.cash-card strong'), '₹0');
  await btn('How DineCash works');
  assert.match(await get('.reward-rules'), /future visit/);
  await btn('Done');
  await tap('book');
  await panel('venue');
  assert.equal(await select('[data-hit="scan"]').count(), 0);
  await btn(/Earn 20% DineCash/);
  assert.equal(await get('.cash-card strong'), '₹0');
  await btn(/^Back$/);
  await btn('Pay bill now');
  await btn('Open Dineout');
  await panel('dine');
  await tap('book');
  await tap('reserve');
  await btn('8:00 pm');
  await tap('confirm');
  await panel('confirmed');
  assert.match(await get('.md-ticket-meta'), /8:00 pm/);
  assert.equal(await select('[data-hit="scan"]').count(), 0);
  assert.doesNotMatch(await current.innerText(), /Scan|QR/);
  await tap('done');
  await panel('atTable');
  assert.match(await get('.upcoming'), /8:00 pm/);
  await btn('View confirmed booking');
  await btn(/^Back$/);
  await panel('atTable');
  await tap('cash');
  await btn('Done');
  await tap('food');
  await tap('dineout');
  await panel('atTable');
  assert.match(await get('.upcoming'), /8:00 pm/);
  await tap('scan');
  await panel('scan');
  await btn(/^Back$/);
  await panel('atTable');
  await tap('scan');
  await tap('open');
  await tap('ask');
  await tap('taste');
  await select('.dish-info').waitFor();
  assert.match(await get('.dish-title'), /1 large dosa · Serves 1/);
  assert.match(await get('.dish-ingredients'), /sesame/);
  assert.equal(await select('.dish-heat .lit').count(), 3);
  assert.equal(await select('.chat-listen button[aria-label="Read aloud"]').count(), 1);
  for (const [code, [name, , question]] of Object.entries(languages)) {
    await tap('language');
    await tap(code);
    await panel('answer');
    assert.equal(await get('.md-prompt'), question);
    await fit(name);
  }
  await tap('region');
  await select('.heat-compare').waitFor();
  await tap('language');
  await tap('hi');
  await select('.heat-compare').waitFor();
  assert.match(await get('.heat-compare'), /दिल्ली/);
  assert.match(await get('.heat-compare'), /हैदराबाद/);
  assert.deepEqual(await select('.heat-compare .dish-heat').allTextContents(), ['1/5', '3/5']);
  await tap('mild');
  await select('.kitchen-note').waitFor();
  await tap('regular');
  assert.equal(await select('.kitchen-note').count(), 0);
  await tap('mild');
  await tap('language');
  await tap('en');
  assert.equal(await select('[data-hit="mild"]').getAttribute('aria-pressed'), 'true');
  assert.match(await get('.choice-label'), /Kitchen note saved/);
  await tap('add');
  assert.match(await get('.md-added'), /Podi on the side/);
  await tap('invite');
  await tap('budget');
  await panel('budget');
  await btn(/Swap and save/);
  assert.match(await get('.md-total'), /577/);
  await tap('order');
  await tap('bill');
  await panel('equal');
  await tap('split');
  assert.match(await get('.md-due'), /192/);
  await tap('pay');
  assert.match(await get('.md-result'), /577/);
  await tap('rewards');
  assert.equal(await get('.cash-card strong'), '₹38.40');
  await btn('Back to Dineout');
  await panel('dine');
  assert.equal(await select('.upcoming').count(), 0);
  await tap('cash');
  assert.equal(await get('.cash-card strong'), '₹38.40');
  await chapter('Ask AI');
  const ask = async (text) => {
    const input = select('.chat-dock input');
    await input.fill(text);
    await input.press('Enter');
    await select('.chat-response').waitFor();
  };
  await ask('I like mild dosa in Pune. How does it compare?');
  assert.match(await get('.heat-compare'), /Pune/);
  assert.equal(await select('[data-hit="regular"]').getAttribute('aria-pressed'), 'true');
  await ask('How does the grain bowl taste?');
  assert.match(await get('.dish-title'), /300 g/);
  assert.equal(await select('.serve-choice').count(), 0);
  assert.match(await get('.chat-response'), /crunchy/);
  await ask('Is it spicy?');
  assert.match(await get('.chat-response'), /mild/);
  await ask('Any allergens?');
  assert.equal(await select('.chat-dish').count(), 0);
  await ask('veg under 100');
  assert.match(await get('.chat-response'), /No matching/);
  await ask('Compare dosa and bowl');
  assert.equal(await select('.chat-dish').count(), 2);
  await ask('what is my share with lassi?');
  assert.match(await get('.chat-math'), /₹139/);
  await ask('Explain in Telugu');
  assert.equal(await select('.chat-stream').getAttribute('lang'), 'te');
  assert.match(await get('.chat-math'), /నా వాటా/);
  await ask('English please');
  await ask('vegetarian under ₹220');
  await btn('Add Garden grain bowl');
  await tap('invite');
  assert.match(await get('.md-total'), /767/);
  await tap('budget');
  await tap('keep');
  assert.match(await get('.md-total'), /707/);
  await tap('order');
  await tap('bill');
  await tap('dish');
  await tap('meera');
  assert.match(await get('.md-detail'), /209/);
  assert.match(await get('.saved'), /219/);
  await chapter('Split');
  for (const mode of ['equal', 'dish']) {
    if (mode === 'dish') await tap('dish');
    for (const key of ['asha', 'rohan', 'meera']) {
      await tap(key);
      assert.equal(await select('.md-person [aria-expanded=true]').count(), 1);
      await fit(mode + ' ' + key);
      await tap(key);
      assert.equal(await select('.md-detail').count(), 0);
    }
  }
  await tap('meera');
  assert.match(await get('.md-detail'), /129/);
  assert.match(await get('.saved'), /139/);
  await tap('split');
  await tap('pay');
  await panel('receipt');
  assert.match(await get('.md-result'), /627/);
  assert.match(await get('.md-balance'), /₹0/);
  assert.match(await get('.credit-row'), /27.80/);
  await tap('rewards');
  await panel('wallet');
  assert.equal(await get('.cash-card strong'), '₹27.80');
  await btn(/^Back$/);
  await panel('receipt');
  await btn('Replay demo');
  await page.waitForTimeout(340);
  const slider = page.getByRole('slider');
  await page.locator('.ctrl-play').click();
  const value = await slider.inputValue();
  assert.ok(+value > 0);
  await page.waitForTimeout(180);
  assert.equal(await slider.inputValue(), value);
  await page.getByRole('button', { name: 'Restart' }).click();
  assert.equal(+(await slider.inputValue()), 0);
  console.log('Delivery, booking, five languages, swap, expandable shares, payments and replay passed.');
  await chapter('Book');
  await page.getByRole('button', { name: 'Try app' }).click();
  await tap('dineout');
  await btn('Scan table QR');
  await btn(/^Back$/);
  await panel('dine');
  await btn('Scan table QR');
  await tap('open');
  await tap('ask');
  await tap('price');
  await select('.chat-math').waitFor();
  assert.match(await get('.chat-math'), /₹159/);
  await page.setViewportSize({ width: 390, height: 480 });
  await select('.chat-dock input').focus();
  await page.waitForTimeout(110);
  assert.ok(
    await select('.chat-dock form').evaluate(
      (el) => el.getBoundingClientRect().bottom <= window.innerHeight + 1,
    ),
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Back to demo' }).click();
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [412, 915],
    [430, 932],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(local + '?app=1');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    for (const [i, s] of scenes.entries()) {
      await seek(offsets[i] + s.length - 910);
      if (s.id === 'dine' || s.id === 'atTable') {
        assert.ok(
          await select('.table-scan').evaluate((el) => {
            const label = el.getBoundingClientRect(),
              glyph = el.querySelector('svg').getBoundingClientRect();
            return (
              label.bottom <= innerHeight + 1 &&
              glyph.bottom < label.bottom - 5 &&
              el.contains(document.elementFromPoint(glyph.x + 10, glyph.y + 10))
            );
          }),
          'Scanner is visible and tappable at ' + width,
        );
      }
      const overflow = await current.evaluate((el) => {
        const panel = el.querySelector('.md-page');
        return panel ? panel.scrollWidth - panel.clientWidth : 0;
      });
      assert.ok(overflow < 2, s.id + ' overflows on ' + width);
    }
  }
  console.log('Full-screen mode, keyboard-height viewport and walk-in prices passed.');
  await page.setViewportSize({ width: 720, height: 1280 });
  await page.goto(local + '?record=1');
  for (const [i, s] of scenes.entries()) {
    // Sample repeated frames during a touch. A stale screen can hide behind the
    // next view and attract focus even if a single screenshot looks correct.
    for (const lead of [808, 710, 590, 460]) {
      await seek(offsets[i] + s.length - lead);
      assert.equal(await current.count(), 1, 'Extra screen while tapping ' + s.id);
      await panel(s.id);
    }
    await fit('record ' + s.id);
    if (s.target) {
      const delta = await page.evaluate((target) => {
        const tap = document.querySelector('.md-tap')?.getBoundingClientRect();
        const btn = document
          .querySelector('.current [data-hit="' + target + '"]')
          ?.getBoundingClientRect();
        return Boolean(
          tap &&
          btn &&
          btn.left <= tap.x + tap.width / 2 &&
          tap.x + tap.width / 2 <= btn.right &&
          btn.top <= tap.y + tap.height / 2 &&
          tap.y + tap.height / 2 <= btn.bottom,
        );
      }, s.target);
      assert.ok(delta, 'Pointer must fall inside ' + s.target);
    }
  }
  // Check all consecutive screen transitions, including frames between cuts.
  const checked = await page.evaluate(
    (starts) => {
      let count = 0;
      for (const start of starts) {
        for (const dt of [0, 120, 270, 490]) {
          window.demo.seek(start + dt);
          if (
            document.querySelectorAll('.md-screen.current').length !== 1 ||
            document.querySelectorAll('.md-screen').length > 2
          )
            throw Error('Stale screen at ' + (start + dt));
          count++;
        }
      }
      return count;
    },
    offsets.slice(0, -1),
  );
  assert.equal(checked, scenes.length * 4);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(local + '?autoplay=1');
  await page.waitForTimeout(200);
  assert.equal(await slider.inputValue(), '0');
  await seek(8650);
  assert.equal(await page.locator('.md-tap').count(), 0);
  assert.deepEqual(errors, []);
  console.log('All tap cues on target. Reduced motion respected. No remote requests or page errors.');
} finally {
  await browser.close();
}
