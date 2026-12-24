import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, HOLD } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { trajectory } from '../src/physics.js';

const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647,
  still = { stick: { x: 0, y: 0, mag: 0 } };
// The player stands ready at the net under a gentle shuttle, racket back in good time, and lets go `wait` after the best moment.
function play(wait, { seed = 7, keyLead = 0.45, level = 'Club' } = {}) {
  const g = new Game({ level: LEVELS[level], rng: seeded(seed) }),
    p = g.players[0];
  g.phase = 'rally';
  g.hitter = 1;
  g.shots = 3;
  g.last = { name: 'x', kmh: 60 };
  p.x = -0.2;
  p.z = 1.4;
  g.traj = trajectory({ x: 0, y: 1.6, z: -2 }, { x: 0.3, y: 5.2, z: 4.6 }, g.now);
  let best = null;
  g.events.length = 0;
  for (let i = 0; i < 400 && g.hitter === 1 && g.phase === 'rally'; i++) {
    const c = g.contact(p);
    if (!p.key && c && c.t - g.now < keyLead) g.press(p, 'clear');
    if (c && g.now >= c.t) best ??= g.now;
    if (best !== null && g.now >= best + wait - 1e-9) g.release(p);
    g.step(1 / 120, still);
  }
  return { g, p, foe: g.players[1] };
}

test('waiting with the racket ready is a hold, not a late shot', () => {
  const now = play(0),
    held = play(0.2);
  assert.ok(!now.g.last.held);
  assert.match(held.g.last.name, /^held/i);
  assert.equal(held.g.last.err, 0);
  assert.ok(held.g.last.q > 0.6, `${held.g.last.q}`);
  assert.ok(held.g.last.q < now.g.last.q, 'it costs a little control');
});
test('a late swing is still late', () => {
  const { g } = play(0.18, { keyLead: 0.02 });
  assert.equal(g.hitter, 0);
  assert.ok(!g.last.held);
  assert.ok(g.last.err > 0.1);
});
test('a hold sends the other player the wrong way, better players less often, and only holds do', () => {
  const rate = (wait, level) => {
    let n = 0;
    for (let s = 1; s <= 60; s++) n += play(wait, { seed: s * 7919, level }).g.events.some(e => e.type === 'fooled');
    return n / 60;
  };
  assert.equal(rate(0, 'Beginner'), 0);
  const easy = rate(HOLD - 0.05, 'Beginner'),
    hard = rate(HOLD - 0.05, 'Elite');
  assert.ok(easy > 0.5, `${easy}`);
  assert.ok(hard > 0.15 && hard < easy, `${hard} v ${easy}`);
});
test('shots from a dive or at full stretch stray further', () => {
  const spread = (off, diving) => {
    let sum = 0;
    const n = 120;
    for (let s = 1; s <= n; s++) {
      const g = new Game({ level: LEVELS.Club, cpu: [false, false], rng: seeded(s * 7919) }),
        p = g.players[0];
      g.phase = 'rally';
      g.hitter = 1;
      g.shots = 3;
      p.x = 0;
      p.z = 4;
      const pt = { x: off, y: 1, z: 3.8 };
      g.traj = {
        pts: [
          { t: 0, ...pt },
          { t: 9, ...pt },
        ],
        land: pt,
        end: 9,
      };
      if (diving) {
        p.diving = true;
        p.lungeUntil = 9;
      }
      p.pending = { at: 0, key: 'clear', charge: 1, err: 0, aim: { x: 0, y: 0 } };
      g.strike(p);
      sum += Math.hypot(g.traj.land.x - Math.min(1.9, off * 0.75), Math.abs(g.traj.land.z) - 6);
    }
    return sum / n;
  };
  const near = spread(0.6),
    far = spread(1.35),
    dive = spread(1.35, true);
  assert.ok(far > near * 1.4 && dive > far * 1.15, `${near} ${far} ${dive}`);
});
