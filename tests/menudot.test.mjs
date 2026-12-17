import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  scenes,
  offsets,
  duration,
  atTime,
  bill,
  chapters,
  divide,
  languages,
  clock,
} from '../src/menu/journey.mjs';
test('the walkthrough is seekable at every cut and chapter', () => {
  assert.equal(scenes.length, 20);
  assert.equal(new Set(scenes.map((s) => s.id)).size, 20);
  assert.equal(clock(61000), '1:01');
  assert.equal(atTime(-900), 0);
  assert.equal(atTime(duration), 19);
  assert.equal(atTime(duration + 900), 19);
  scenes.forEach((s, i) => {
    assert.equal(atTime(offsets[i]), i);
    assert.equal(atTime(offsets[i + 1] - 0.01), i);
    assert.equal(offsets[i + 1] - offsets[i], s.length);
  });
  assert.equal(chapters.at(-1).end, duration);
  assert.equal(chapters.length, 5);
  assert.deepEqual(Object.keys(languages), ['en', 'hi', 'te', 'pa', 'as']);
});
test('the forecast and receipt reconcile for either dish choice', () => {
  const standard = bill();
  assert.deepEqual(
    standard.rows.map((r) => r.before),
    [289, 239, 159],
  );
  assert.deepEqual(
    standard.rows.map((r) => r.share),
    [269, 219, 139],
  );
  assert.equal(standard.subtotal, 687);
  assert.equal(standard.average, 229);
  assert.equal(standard.total, 627);
  assert.equal(standard.rows[2].equal - standard.rows[2].share, 70);
  const swap = bill(true);
  assert.equal(swap.rows[0].before, 239);
  assert.equal(swap.total, 577);
  assert.deepEqual(
    swap.rows.map((r) => r.equal),
    [193, 192, 192],
  );
  for (const b of [standard, swap])
    for (const mode of ['equal', 'share']) {
      assert.equal(
        b.rows.reduce((sum, d) => sum + d[mode], 0),
        b.total,
      );
    }
  for (let i = 0; i < 1000; i++) {
    const parts = divide(i, 3);
    assert.equal(
      parts.reduce((a, b) => a + b),
      i,
    );
    assert.ok(Math.max(...parts) - Math.min(...parts) <= 1);
  }
});
