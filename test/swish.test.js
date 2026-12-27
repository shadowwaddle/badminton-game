// The racket through the air has to be air: no edge, no tremble, no whistle.
import test from 'node:test';
import assert from 'node:assert/strict';
import { swish } from '../src/swish.js';
import { seeded } from '../tools/simulate.js';

const RATE = 44100,
  // how much of the sound is at one pitch (Goertzel)
  at = (x, hz) => {
    const w = 2 * Math.cos((2 * Math.PI * hz) / RATE);
    let a = 0,
      b = 0;
    for (const v of x) [a, b] = [v + w * a - b, a];
    return a * a + b * b - w * a * b;
  };
test('a swish swells and dies away smoothly, and is loudest when it says', () => {
  for (const v of [0.3, 0.65, 1]) {
    const { sound, peak } = swish(RATE, v, seeded(3)),
      loud = [];
    for (let i = 0; i + 882 <= sound.length; i += 882)
      loud.push(Math.sqrt(sound.subarray(i, i + 882).reduce((s, x) => s + x * x, 0) / 882));
    const most = Math.max(...loud);
    assert.ok(sound.every(x => Number.isFinite(x) && Math.abs(x) < 1));
    assert.ok(loud[0] < most * 0.1 && loud.at(-1) < most * 0.1, 'no edge at either end');
    assert.ok(Math.abs((loud.indexOf(most) + 0.5) * 0.02 - peak) < 0.045, 'its loudest part');
  }
});
test('no pitch stands out: it is a breath of noise, and a harder swing is a brighter one', () => {
  const bright = [0.3, 1].map(v => {
    const pitches = Array.from({ length: 60 }, (_, i) => 500 * 1.045 ** i),
      power = pitches.map(() => 0);
    for (let n = 0; n < 30; n++) {
      const { sound } = swish(RATE, v, seeded(n));
      pitches.forEach((hz, i) => (power[i] += at(sound, hz)));
    }
    // each against those around it
    for (let i = 5; i < 55; i++) {
      const near = power.slice(i - 5, i + 6).sort((a, b) => a - b)[5];
      assert.ok(power[i] < near * 3, `${pitches[i].toFixed(0)} Hz whistles`);
    }
    return power.reduce((s, p, i) => s + p * pitches[i], 0) / power.reduce((s, p) => s + p);
  });
  assert.ok(bright[1] > bright[0] * 1.15);
});
