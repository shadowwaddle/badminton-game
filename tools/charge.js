// What a charged jump is worth. First: the same lift smashed from the floor, from a plain jump and from a charged one, by a player with perfect timing.
// Then: computer matches in which only one side ever charges. Usage: node tools/charge.js [matches]
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { seeded } from './simulate.js';

export function smash(charge, { depth = 4.2, seed = 1 } = {}) {
  const g = new Game({ level: LEVELS.Club, rng: seeded(seed) }),
    p = g.players[0];
  g.newRally();
  g.phase = 'rally';
  p.x = 0;
  p.z = depth + 0.2;
  g.launch(
    g.players[1],
    { x: 0, y: 0.8, z: -2.5 },
    { x: 0.2, z: depth + 0.6 },
    { kind: 'loft', elev: 1.05 },
    1,
    'Lift',
    0.3,
    0,
  );
  let up = false;
  for (let i = 0; i < 600; i++) {
    const at = g.intercept(p),
      c = g.contact(p),
      left = at ? at.t - g.now : 9;
    if (!p.key && c && c.t - g.now < 0.5) g.press(p, 'smash');
    if (!up && charge !== null && left < (charge ? 0.4 : 0.32)) {
      up = true;
      g.hop(p, charge);
    }
    if (p.key && (up || charge === null) && c && g.now >= c.t) g.release(p);
    g.step(1 / 120, { stick: { x: 0, y: 0, mag: 0 } });
    const e = g.events.splice(0).find(q => q.type === 'hit' && q.player === 0);
    if (e) {
      const { pts, land, end } = g.traj,
        over = pts.find(q => q.z < 0);
      return {
        name: e.name,
        height: e.pt.y,
        kmh: e.kmh,
        lands: -land.z,
        time: end - pts[0].t,
        net: over?.y,
        stamina: p.stamina,
      };
    }
  }
  return null;
}
// who: 1 only one side charges, 0 nobody does (the same matches, to compare with)
export function duel(level, matches, who = 1) {
  const won = [0, 0],
    n = { bend: 0, jump: 0, smash: 0, winner: 0 };
  for (let s = 1; s <= matches; s++) {
    const g = new Game({ level: LEVELS[level], cpu: [true, true], rng: seeded(s * 31), target: 11 }),
      plain = s % 2,
      under = g.under;
    g.under = (p, ...a) => who && p.index !== plain && under.call(g, p, ...a);
    let big = false;
    while (g.phase !== 'over') {
      g.step(1 / 120);
      for (const e of g.events.splice(0)) {
        if (e.type === 'charge') n.bend++;
        if (e.type === 'jump' && e.charge) n.jump++;
        if (e.type === 'hit') {
          big = g.players[e.player].lift > 0 && /mash/.test(e.name);
          if (big) n.smash++;
        }
        if (e.type === 'point') {
          won[e.winner === plain ? 1 : 0]++;
          if (big && e.clean) n.winner++;
        }
      }
    }
  }
  return { share: won[0] / (won[0] + won[1]), points: won[0] + won[1], ...n };
}
if (process.argv[1]?.endsWith('charge.js')) {
  for (const c of [null, 0, 0.5, 1]) {
    const r = smash(c);
    console.log(
      c === null ? 'floor     ' : `charge ${c}`.padEnd(10),
      r &&
        `${r.name}: met at ${r.height.toFixed(2)} m, ${r.kmh} km/h, over the net at ${r.net.toFixed(2)}, down ${r.lands.toFixed(2)} m behind it after ${r.time.toFixed(2)} s, breath ${r.stamina.toFixed(2)}`,
    );
  }
  for (const l of ['County', 'Elite']) console.log(l, JSON.stringify(duel(l, +(process.argv[2] ?? 60))));
}
