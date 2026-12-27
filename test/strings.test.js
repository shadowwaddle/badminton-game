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

test('the strings sound like real ones: at once, crisp, hardly any bass, gone in a few hundredths of a second', () => {
  const random = seeded(5);
  for (const kind in HITS) {
    const x = pock(kind, random),
      [bass, body, edge, top] = shares(x, [40, 400, 1200, 3000, 11000]),
      peak = x.findIndex(v => Math.abs(v) > 0.6);
    assert.ok(bass < 0.08, `${kind}: bass ${bass}`);
    assert.ok(body > 0.3 && body < 0.9, `${kind}: body ${body}`);
    assert.ok(edge > 0.08 && edge < 0.5, `${kind}: edge ${edge}`);
    assert.ok(top < 0.3, `${kind}: top ${top}`);
    assert.ok(peak < RATE * 0.0025, `${kind} starts late`);
    const gone = quietAfter(x, 0.1);
    assert.ok(gone > 7 && gone < 45, `${kind} is quiet after ${gone} ms`);
  }
  const top = k => shares(pock(k, seeded(2)), [40, 1200, 11000])[1];
  assert.ok(top('smash') > top('clean') && top('clean') > top('soft'), 'harder hits are brighter');
});
