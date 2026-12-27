import test from 'node:test';
import assert from 'node:assert/strict';
import { duel } from '../tools/traits.js';
import { evenStats } from '../src/stats.js';

// The full table is tools/heights.js; here the two ends of it are held level. balance-heights-top.test.js does the same for strong players.
test('the tallest and the shortest are an even match', () => {
  const stats = evenStats(6),
    share = duel({ stats, height: 'towering' }, { stats, height: 'short' }, 700, 'County', 60001);
  assert.ok(share > 0.42 && share < 0.58, `the tallest won ${(share * 100).toFixed(0)}% of points`);
});
