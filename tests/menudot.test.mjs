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
  rewardFor,
  cashText,
} from '../src/menu/journey.mjs';
test('the walkthrough is seekable at every cut and chapter', () => {
  assert.equal(scenes.length, 25);
  assert.equal(new Set(scenes.map((s) => s.id)).size, 25);
  assert.equal(clock(61000), '1:01');
  assert.equal(atTime(-900), 0);
  assert.equal(atTime(duration), scenes.length - 1);
  assert.equal(atTime(duration + 900), scenes.length - 1);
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

import { interpret, describe, copy, heatFor } from '../src/menu/assistant.mjs';
test('the menu guide uses the same dishes, prices and shares as checkout', () => {
  const first = interpret('Vegetarian under ₹150?');
  assert.deepEqual(first.options, ['dosa']);
  assert.equal(interpret('What does podi taste like?', first).intent, 'taste');
  assert.equal(interpret('less spicy please', first).intent, 'mild');
  assert.equal(interpret('A vegetarian dish under 129').intent, 'none');
  assert.deepEqual(interpret('veg under ₹220').options, ['dosa', 'bowl']);
  assert.equal(interpret('is it hot?', interpret('grain bowl')).item, 'bowl');
  assert.equal(interpret('allergic to sesame, is dosa safe?').intent, 'allergies');
  assert.equal(interpret('Does this restaurant have a pool?').intent, 'unknown');
  assert.equal(interpret('पोडी अलग से दें').intent, 'mild');
  assert.equal(interpret('దోసె కారం ఎలా ఉంటుంది?').intent, 'taste');
  assert.deepEqual(interpret('compare biryani vs bowl').options, ['bowl', 'biryani']);
  for (const lang of Object.keys(languages)) {
    const reply = describe(interpret('my share with lassi', first), lang);
    assert.equal(reply.rows.at(-2)[1], '₹139');
    assert.equal(reply.rows.at(-1)[1], '₹627');
    assert.ok(copy('mild', lang) && heatFor(first.item, lang));
    assert.equal(describe(interpret('my share', first), lang, { walkIn: true }).rows.at(-2)[1], '₹159');
    assert.ok(!describe(interpret('allergens'), lang).cards.length);
  }
});
test('custom tables, swaps, offers and walk-ins all reconcile', () => {
  for (const guests of [1, 2, 3, 4, 5])
    for (const rate of [0, 20, 30])
      for (const main of ['dosa', 'biryani', 'bowl'])
        for (const swap of [false, true]) {
          const b = bill(swap, main, guests, rate);
          assert.equal(b.rows.length, guests);
          assert.equal(b.me.photo, main);
          assert.equal(b.offer, Math.min(60, Math.round((b.subtotal * rate) / 100)));
          for (const method of ['equal', 'share'])
            assert.equal(
              b.rows.reduce((sum, r) => sum + r[method], 0),
              b.total,
            );
          assert.equal(
            b.rows.reduce((sum, r) => sum + r.drink, 0),
            90,
          );
        }
});

test('the completed booking exits to home before opening the table scanner', () => {
  const start = scenes.findIndex((s) => s.id === 'reserve');
  assert.deepEqual(
    scenes.slice(start, start + 4).map((s) => [s.id, s.target]),
    [
      ['reserve', 'confirm'],
      ['confirmed', 'done'],
      ['atTable', 'scan'],
      ['scan', 'open'],
    ],
  );
  assert.equal(scenes[chapters[1].index].id, 'atTable');
  assert.ok(duration < 90000);
});
test('simulated DineCash comes from the payer share in paise and leaves the bill intact', () => {
  const b = bill();
  assert.equal(rewardFor(b.me.share), 2780);
  assert.equal(cashText(rewardFor(b.me.share)), '₹27.80');
  assert.equal(cashText(rewardFor(b.me.equal)), '₹41.80');
  assert.equal(cashText(0), '₹0');
  assert.equal(b.total, 627);
});

import { details } from '../src/menu/dishNotes.mjs';
import { scripted, question } from '../src/menu/assistant.mjs';
test('personal heat comparison is explicit and independent of language or city', () => {
  for (const lang of Object.keys(languages)) {
    const turn = scripted('region').at(-1);
    assert.equal(interpret(question(turn, lang)).intent, 'region', lang);
    for (const dish of ['dosa', 'bowl', 'biryani']) {
      const recipe = details(dish, lang);
      assert.ok(recipe.ingredients && recipe.portion && recipe.sides);
      assert.ok(recipe.heat >= 1 && recipe.heat <= 5);
    }
  }
  assert.equal(interpret('I am from Delhi. What is this dosa like?').intent, 'taste');
  assert.equal(interpret('My usual dosa in Delhi is 4/5').usual, 4);
  assert.equal(interpret('I like mild food in Pune').usual, 1);
  assert.equal(interpret('What is the portion size?').intent, 'taste');
  assert.equal(interpret('Is this enough for 3?').intent, 'taste');
  assert.equal(interpret('How many grams in the biryani?').item, 'biryani');
  assert.equal(interpret('What are the ingredients? Is there sesame?').intent, 'allergies');
  assert.equal(interpret('I like mild veg food under ₹150').intent, 'budget');
  assert.equal(interpret('customize my dosa').intent, 'taste');
  assert.deepEqual(scripted('region'), scripted('answer'));
});
