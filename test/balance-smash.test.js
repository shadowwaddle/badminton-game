import test from 'node:test';
import assert from 'node:assert/strict';
import { worth } from '../tools/balance.js';

// The full table is tools/balance.js; here one of the two stats that were once worth nothing is held in bounds.
test('smash is worth buying, and not a must', () => {
  const share = (worth('smash', 'Club', 300).share + worth('smash', 'County', 200).share) / 2;
  assert.ok(share > 0.54 && share < 0.7, `${share}`);
});
