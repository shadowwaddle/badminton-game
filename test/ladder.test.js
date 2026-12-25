import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career.js';
import { playMatch, build } from '../tools/ladder.js';
import { seeded } from '../tools/simulate.js';

// Short checks of what tools/ladder.js measures in full.
test('a new player can win in the school hall, and does not always', () => {
  const rng = seeded(11);
  let won = 0;
  for (let n = 0; n < 25; n++) {
    const c = career.newCareer();
    c.match = n % 5;
    if (playMatch(c, rng).won) won++;
  }
  assert.ok(won >= 12 && won <= 23, `${won} of 25`);
});

test('one maxed stat and nothing else does not beat the world tour', () => {
  for (const stat of ['speed', 'control']) assert.ok(build(stat, 8) <= 0.5, stat);
});
