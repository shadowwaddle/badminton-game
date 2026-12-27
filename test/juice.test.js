import test from 'node:test';
import assert from 'node:assert/strict';
import * as J from '../src/juice-logic.js';
import { load, VOLUMES } from '../src/save.js';

test('the perfect streak counts up, resets on a miss, and its ping only rises', () => {
  let s = 0;
  for (const hit of [true, true, true]) s = J.nextStreak(s, hit);
  assert.equal(s, 3);
  assert.equal(J.nextStreak(s, false), 0);
  for (let n = 2; n <= 11; n++) assert.ok(J.pingPitch(n) > J.pingPitch(n - 1), `${n}`);
  assert.equal(J.pingPitch(40), J.pingPitch(11));
});

test('volume steps map from silent to full', () => {
  assert.equal(J.volumeGain(0), 0);
  assert.equal(J.volumeGain(J.STEPS), 1);
  assert.equal(J.volumeGain(2), 0.25);
  assert.equal(J.volumeGain(9), 1);
  assert.equal(J.volumeGain(-1), 0);
});

test('effect and sound settings have defaults, and old saves gain them', () => {
  const s = load({ getItem: k => (k === 'feather-save' ? '{"version":1,"settings":{"level":"Elite"}}' : null) });
  const { level, effects, crowdVol, musicVol, vibrate } = s.settings;
  assert.deepEqual([level, effects, crowdVol, musicVol, vibrate], ['Elite', 'Full', 3, 2, true]);
});

test('every kind of sound has a volume, and one that was turned down before stays down', () => {
  const from = settings =>
    load({ getItem: k => (k === 'feather-save' ? JSON.stringify({ version: 2, settings }) : null) }).settings;
  assert.ok(Object.entries(VOLUMES).every(([k, v]) => from({})[k] === v));
  const old = from({ effectsVol: 0, crowdVol: 1, musicVol: 0 });
  for (const k of ['hitVol', 'blastVol', 'moveVol', 'chimeVol', 'heartVol', 'clickVol', 'musicVol'])
    assert.equal(old[k], 0, k);
  assert.deepEqual([old.crowdVol, old.chatVol, old.allVol], [1, 1, 4]);
  assert.equal(from({ effectsVol: 0, hitVol: 2.4 }).hitVol, 2.4);
  assert.deepEqual(
    [from({ hitVol: 'loud' }).hitVol, from({ hitVol: 99 }).hitVol, from({ hitVol: -1 }).hitVol],
    [4, 4, 0],
  );
});

test('reduced motion starts the effects on Low', () => {
  globalThis.matchMedia = () => ({ matches: true });
  assert.equal(load({ getItem: () => null }).settings.effects, 'Low');
  delete globalThis.matchMedia;
});

test('match point needs a game in hand and one point to win it', () => {
  assert.equal(J.matchPoint([10, 4], [1, 0], 11), 0);
  assert.equal(J.matchPoint([10, 4], [0, 1], 11), -1);
  assert.equal(J.matchPoint([4, 10], [0, 1], 11), 1);
  assert.equal(J.matchPoint([10, 10], [1, 1], 11), -1);
  assert.equal(J.matchPoint([14, 14], [1, 0], 11), 0);
  assert.equal(J.matchPoint([20, 18], [1, 0], 21), 0);
  assert.equal(J.matchPoint([6, 2], [0, 0], 7, 1), 0); // a career match is a single game
});

test('a sound version never comes twice running', () => {
  for (let last = 0; last < 3; last++)
    for (const r of [0, 0.49, 0.5, 0.999]) {
      const v = J.pickVariant(3, last, r);
      assert.ok(v !== last && v >= 0 && v < 3);
    }
});

test('the held picture is never more than 60 ms behind and soon catches up', () => {
  for (let t = 0; t < 0.3; t += 0.004) assert.ok(J.holdLag(t) <= 0.06 && J.holdLag(t) <= t + 1e-9);
  assert.equal(J.holdLag(0.2), 0);
});

test('only the hardest smashes feel it all, and a stick smash is another thing', () => {
  assert.equal(J.smashPower(180), 0);
  assert.ok(J.smashPower(285) < 0.35 && J.smashPower(340) < 0.7 && J.smashPower(390) === 1);
  assert.deepEqual(['Stick smash', 'Held jump smash', 'Net kill', 'Drive'].map(J.smashKind), [
    'stick',
    'full',
    'kill',
    null,
  ]);
  for (let p = 0; p <= 1; p += 0.1)
    for (let t = 0; t < 0.4; t += 0.004) assert.ok(J.holdLag(t, J.holdFor(p)) <= 0.06 + 1e-9);
});
