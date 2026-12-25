import test from 'node:test';
import assert from 'node:assert/strict';
import { worth } from '../tools/balance.js';

// The full table is tools/balance.js; here one of the two stats that were once worth nothing is held in bounds.
test('jump is worth buying, and not a must', () => {
  const share = (worth('jump', 'Club', 300).share + worth('jump', 'County', 200).share) / 2;
  assert.ok(share > 0.52 && share < 0.7, `${share}`);
});
