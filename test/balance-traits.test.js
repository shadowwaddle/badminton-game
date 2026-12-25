import test from 'node:test';
import assert from 'node:assert/strict';
import { duel, build } from '../tools/traits.js';
import { evenStats } from '../src/stats.js';

// The full tables are tools/traits.js; here the strongest set of three is held in bounds, against the same points spread evenly and no traits.
test('the strongest build is a good one, not a broken one', () => {
  const share = duel(
    build(['sprinter', 'heavy', 'sharp']),
    { stats: evenStats(52 / 7), traits: [] },
    450,
    'County',
    40001,
  );
  assert.ok(share > 0.48 && share < 0.63, `${share}`);
});
