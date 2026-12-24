// How hard is each shot to get back to? A player who has just come to the net answers it by walking or by dashing.
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { sample } from '../src/physics.js';

function answer(key, from, charge, dash, start = 1.7, react = 0.25) {
  const g = new Game({ level: LEVELS.Club, rng: () => 0.5 }),
    [me, foe] = g.players;
  g.phase = 'rally';
  g.hitter = 0;
  g.shots = 4;
  g.last = { name: 'x' };
  Object.assign(me, { x: -0.6, z: start });
  Object.assign(foe, { x: 0, z: from.z - 0.45 });
  foe.x = from.x + 0.35;
  g.traj = {
    pts: [
      { t: 0, ...from },
      { t: 9, ...from },
    ],
    land: from,
    end: 9,
    net: null,
  };
  foe.pending = { at: 0, key, charge, err: 0, aim: { x: 0.8, y: 0 } };
  g.cpu = [false, false];
  me.step = null;
  g.strike(foe);
  const { pts, land, end } = g.traj,
    t0 = g.now,
    name = g.last.name,
    kmh = g.last.kmh;
  let best = null,
    dashed = false;
  while (g.now < end - 0.02) {
    const i = g.intercept(me),
      inp = {};
    if (g.now - t0 > react && i) {
      const dx = i.x - me.x,
        dz = i.z - me.z,
        d = Math.hypot(dx, dz) || 1;
      if (dash && !dashed && d > 1) dashed = g.explode(me, dx, dz);
      else if (d > 0.15) {
        inp.x = dx / d;
        inp.y = -dz / d;
      }
    }
    g.step(1 / 120, inp);
    const s = sample(g.traj, g.now),
      dist = Math.hypot(s.x - me.x, s.z - me.z);
    if (s.z > 0 && dist < 1.45 && s.y < 2.75 + me.y && (!best || s.y > best.y))
      best = { y: s.y, late: s.z - me.z > 0.3 };
  }
  return { name, kmh, flight: end - t0, depth: land.z, y: best?.y ?? 0, late: best?.late };
}
const say = r =>
  r.y === 0
    ? 'missed    '
    : `${r.y > 2.1 ? 'attack' : r.y > 1.5 ? 'neutral' : 'defend'} ${r.y.toFixed(1)}m${r.late ? ' late' : ''}`.padEnd(
        18,
      );
const net = { x: 0.3, y: 1.35, z: -0.9 },
  low = { x: 0.3, y: 0.6, z: -0.9 },
  rear = { x: 0.3, y: 2.5, z: -5.4 };
for (const [label, key, from, charge] of [
  ['push, taken early', 'smash', net, 1],
  ['push, taken low', 'smash', low, 1],
  ['drive at net', 'drive', net, 1],
  ['lift', 'clear', net, 1],
  ['fast clear', 'clear', rear, 1],
  ['high clear', 'clear', rear, 0],
]) {
  const w = answer(key, from, charge, false),
    d = answer(key, from, charge, true);
  console.log(
    label.padEnd(18),
    `${w.name} ${w.kmh}km/h`.padEnd(22),
    `flight ${w.flight.toFixed(2)}s lands ${w.depth.toFixed(1)}m`,
    '| walk:',
    say(w),
    '| dash:',
    say(d),
  );
}
