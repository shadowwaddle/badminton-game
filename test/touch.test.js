import test from 'node:test';
import assert from 'node:assert/strict';
import { readShot } from '../src/touch.js';
const key = (x, y) => readShot(x, y).key;
test('short drags are soft in every direction', () => {
  for (let a = 0; a < 6.28; a += 0.4) assert.equal(key(Math.cos(a) * 48, Math.sin(a) * 48), 'drop');
  assert.equal(key(0, 0), 'drop');
});
test('long drags go where they point', () => {
  assert.equal(key(0, -70), 'clear');
  assert.equal(key(0, 70), 'smash');
  assert.equal(key(70, 5), 'drive');
  assert.equal(key(-45, -55), 'clear');
  assert.equal(key(45, 55), 'smash');
});
test('leaning the drag aims, a wobble does not', () => {
  assert.equal(readShot(8, 70).aim.x, 0);
  assert.ok(readShot(50, 55).aim.x > 0.6);
  assert.ok(readShot(-50, -55).aim.x < -0.6);
});
test('shots are sticky near their edges', () => {
  assert.equal(readShot(0, 48, 'smash').key, 'smash');
  assert.equal(readShot(0, 48).key, 'drop');
  assert.equal(readShot(70, 24, 'drive').key, 'drive');
  assert.equal(readShot(70, 24, 'smash').key, 'smash');
});
