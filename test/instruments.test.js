// The instruments are in tune, end in silence and never go too loud; the music only asks for players and notes that exist.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as make from '../src/instruments.js';
import { PIECES, STINGS } from '../src/score.js';
import { seeded } from '../tools/simulate.js';

const RATE = 32000;
// the pitch, from how well the sound fits on itself a little later
function pitch(d, near) {
  const from = Math.floor(RATE * 0.7),
    n = 6000;
  let best = 0,
    at = 0;
  const fit = lag => {
    let s = 0;
    for (let i = from; i < from + n; i++) s += d[i] * d[i + lag];
    return s;
  };
  for (let lag = Math.floor(RATE / near / 1.12); lag <= (RATE / near) * 1.12; lag++)
    if (fit(lag) > best) ((best = fit(lag)), (at = lag));
  const [a, b, c] = [fit(at - 1), fit(at), fit(at + 1)];
  return RATE / (at + (a - c) / (2 * (a - 2 * b + c)));
}
test('koto, flute and strings are in tune with each other', () => {
  for (const f of [110, 146.8, 293.7, 440])
    for (const [name, off] of [
      ['koto', 12],
      ['bowed', 12],
      ['flute', 25], // it wavers, as it should
    ]) {
      const cents = 1200 * Math.log2(pitch(make[name](RATE, f, { rng: seeded(5) }), f) / f);
      assert.ok(Math.abs(cents) < off, `${name} at ${f}: ${cents.toFixed(1)} hundredths of a half tone off`);
    }
});
test('every sound is clean: no holes, not too loud, silent at its end', () => {
  for (const [name, play] of Object.entries(make)) {
    const d = /koto|bowl|flute|bowed/.test(name) ? play(RATE, 220, { rng: seeded(2) }) : play(RATE, { rng: seeded(2) });
    let most = 0;
    for (const x of d) (assert.ok(Number.isFinite(x), name), (most = Math.max(most, Math.abs(x))));
    assert.ok(most > 0.4 && most <= 1, `${name}: ${most}`);
    assert.ok(Math.abs(d.at(-1)) < 0.01, `${name} is cut off`);
  }
});
test('the pieces are written for players that are there, inside their bars', () => {
  const known = /^(koto|mute|flute|long|bowed|bowl|taiko|soft|clap|block)$/;
  for (const [name, { beat, bars }] of Object.entries(PIECES)) {
    assert.ok(beat > 0.5 && bars.flat().length > 3, name);
    for (const [at, who, , loud] of bars.flat())
      assert.ok(at >= 0 && at < 4 && known.test(who) && loud > 0 && loud < 0.5, name);
  }
  for (const [name, list] of Object.entries(STINGS))
    for (const [at, who, , loud] of list) assert.ok(at >= 0 && at < 4 && known.test(who) && loud > 0 && loud < 1, name);
});
