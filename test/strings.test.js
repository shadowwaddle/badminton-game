import test from 'node:test';
import assert from 'node:assert/strict';
import { HITS, RATE, pock } from '../src/strings.js';
import { seeded } from '../tools/simulate.js';

// Share of the energy between two frequencies, by brute force.
function shares(x, edges) {
  const N = 4096,
    out = edges.slice(1).map(() => 0);
  for (let k = 1; k < N / 4; k++) {
    const f = (k * RATE) / N;
    let a = 0,
      b = 0;
    for (let i = 0; i < N; i++) {
      a += (x[i] ?? 0) * Math.cos((2 * Math.PI * k * i) / N);
      b += (x[i] ?? 0) * Math.sin((2 * Math.PI * k * i) / N);
    }
    const at = edges.findIndex((e, i) => f >= e && f < edges[i + 1]);
    if (at >= 0) out[at] += a * a + b * b;
  }
  const all = out.reduce((p, q) => p + q);
  return out.map(v => v / all);
}
const quietAfter = (x, part) => {
  let last = 0;
  for (let i = 0; i < x.length; i++) if (Math.abs(x[i]) > part) last = i;
  return (last / RATE) * 1000;
};

test('the strings crack like real ones: a spike far above what follows, noise and not a note, gone in a few hundredths of a second', () => {
  const random = seeded(5);
  for (const kind in HITS)
    for (let take = 0; take < 6; take++) {
      const x = pock(kind, random),
        early = x.subarray(0, Math.round(RATE * 0.03)),
        rms = Math.sqrt(early.reduce((a, v) => a + v * v, 0) / early.length),
        [bass, , , top] = shares(x, [40, 400, 1200, 3000, 11000]);
      assert.ok(1 / rms > 5.5 && 1 / rms < 13, `${kind}: the peak is ${1 / rms} times the rest`); // recordings: 6 to 9
      assert.ok(bass < 0.2, `${kind}: bass ${bass}`);
      assert.ok(top > 0.08, `${kind}: top ${top}`);
      assert.ok(x.findIndex(v => Math.abs(v) > 0.6) < RATE * 0.001, `${kind} starts late`);
      const gone = quietAfter(x, 0.1);
      assert.ok(gone > 2 && gone < 30, `${kind} is quiet after ${gone} ms`);
    }
});
