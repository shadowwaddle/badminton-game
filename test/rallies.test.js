import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Rallies, worth, timing, between, KEEP, FPS } from '../src/rallies.js';

const players = [{ x: 0 }, { x: 1 }];
// a rally of `n` hits, one a second, ending in a smash or an error; frames as main.js keeps them
function play({ n = 8, clean = true, winner = 0, start = 10, why = clean ? 'Smash' : 'Net' } = {}) {
  const r = new Rallies(),
    game = { now: start - 2, players, score: [3, 2] },
    frames = [];
  const say = (type, more) => r.note({ type, ...more }, game);
  say('point', { winner: 1, shots: 2, clean: false, why: 'Net' });
  r.ended = null;
  for (let i = 0; i < n; i++) {
    game.now = start + i;
    say('hit', { player: i % 2, kmh: 300, name: 'Smash', pt: { x: 0, y: 2.5, z: 3 } });
  }
  const end = start + n - 1 + 0.4;
  for (let t = Math.max(0, end + 1 - KEEP); t < end + 1; t += 1 / 60) frames.push({ t, poses: [], sh: { x: 0, y: t, z: 0 }, at: [[0, 4], [0, -4]] }); // prettier-ignore
  game.now = end;
  say('point', { winner, shots: n, clean, why });
  return { r, game, frames, end };
}
const about = () => ({ names: ['A', 'B'] });

test('a good rally is offered a moment after it ends, and only once', () => {
  const { r, game, frames, end } = play();
  game.now = end + 0.3;
  assert.equal(r.ripe(game, frames, about), null);
  game.now = end + 0.8;
  const clip = r.ripe(game, frames, about);
  assert.equal(clip.final.t, 17);
  assert.deepEqual(clip.names, ['A', 'B']);
  assert.ok(clip.frames[0].t >= end - 8.6 && clip.frames.at(-1).t > end + 0.7);
  assert.ok(clip.events.every(e => e.t >= clip.frames[0].t - 1 / 60));
  assert.equal(r.ripe(game, frames, about), null);
});
test('the last point of a game keeps the score it was won with', () => {
  const { r, game, frames, end } = play();
  game.score = [0, 0];
  r.note({ type: 'game', winner: 0, score: [11, 6] }, game);
  game.now = end + 1;
  assert.deepEqual(r.ripe(game, frames, about).end.score, [11, 6]);
});
test('a dull rally is not offered, and the best of the match is kept', () => {
  const dull = play({ n: 3, clean: false, winner: 1 });
  dull.game.now = dull.end + 1;
  assert.equal(dull.r.ripe(dull.game, dull.frames, about), null);
  assert.ok(worth({ shots: 3, clean: true, why: 'Smash', winner: 0 }) > worth({ shots: 12, clean: false, why: 'Net', winner: 1 })); // prettier-ignore
  const { r, game, frames, end } = play({ n: 9 });
  game.now = end + 1;
  const first = r.ripe(game, frames, about);
  r.note({ type: 'point', winner: 0, shots: 9, clean: false, why: 'Net' }, game);
  assert.equal(r.best, first);
});
test('no more than a few seconds of events are kept', () => {
  const r = new Rallies();
  for (let t = 0; t < 100; t += 0.1) r.note({ type: 'step', player: 0 }, { now: t, players });
  assert.ok(r.events.length < KEEP * 10 + 3);
});
test('the clip runs forwards only, is slowest round the hit, and has a length to post', () => {
  for (const n of [4, 20]) {
    const { r, game, frames, end } = play({ n });
    game.now = end + 1;
    const clip = r.ripe(game, frames, about),
      { at } = timing(clip),
      step = at.slice(1).map((t, i) => (t - at[i]) * FPS),
      near = step[at.findIndex(t => t > clip.final.t)];
    assert.ok(step.every(v => v > 0.1 && v <= 1.001));
    assert.ok(near < 0.35, `speed at the hit ${near}`);
    assert.ok(step.at(-1) > 0.9 && at.length / FPS > 5 && at.length / FPS < 14, `${at.length / FPS} s`);
  }
});
test('between two frames everything moves and nothing is shared', () => {
  const a = { hip: new THREE.Vector3(0, 0, 0), feet: [new THREE.Vector3(0, 0, 0)], pitch: 0, lefty: true },
    b = { hip: new THREE.Vector3(2, 0, 0), feet: [new THREE.Vector3(0, 4, 0)], pitch: 1, lefty: true },
    c = between(a, b, 0.5);
  assert.deepEqual([c.hip.x, c.feet[0].y, c.pitch, c.lefty], [1, 2, 0.5, true]);
  assert.equal(a.hip.x, 0);
});
