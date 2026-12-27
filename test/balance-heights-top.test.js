import test from 'node:test';
import assert from 'node:assert/strict';
import { duel } from '../tools/traits.js';
import { evenStats } from '../src/stats.js';

// Late in a career smashes are at their fastest, and the tallest used to win there with nothing else to show it.
test('the tallest and the shortest are an even match among strong players too', () => {
  const stats = evenStats(8),
    share = duel({ stats, height: 'towering' }, { stats, height: 'short' }, 700, 'County', 70001);
  assert.ok(share > 0.43 && share < 0.57, `the tallest won ${(share * 100).toFixed(0)}% of points`);
});
