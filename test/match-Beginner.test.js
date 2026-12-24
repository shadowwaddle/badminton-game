import test from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../tools/simulate.js';

test('Beginner matches finish with believable rallies', () => {
  const r = simulate('Beginner', [1, 2]);
  assert.equal(r.finished, 2);
  assert.equal(r.bad, 0);
  for (const g of r.games) assert.equal(Math.max(...g), 2);
  assert.ok(r.mean > 2.5 && r.mean < 25, `mean rally ${r.mean}`);
});
