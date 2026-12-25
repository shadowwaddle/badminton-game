// Computer player. It plays through the same movement, swing and shot code as the human.
import { gauss, clamp } from './physics.js';

// Levels differ only in how good the opponent is. The game itself runs at the same speed for all of them: PACE in game.js.
export const LEVELS = {
  Beginner: { speed: 2.3, react: 0.45, timing: 0.085, smart: 0.3, attack: 0.25 },
  Club: { speed: 2.75, react: 0.31, timing: 0.055, smart: 0.62, attack: 0.4 },
  County: { speed: 3.3, react: 0.22, timing: 0.043, smart: 0.84, attack: 0.55 },
  Elite: { speed: 4.05, react: 0.14, timing: 0.026, smart: 1, attack: 0.85 },
};

function pick(rng, options) {
  let r = rng() * options.reduce((s, o) => s + o[1], 0);
  for (const [k, w] of options) if ((r -= w) <= 0) return k;
  return options[0][0];
}

function choose(game, p, pt) {
  const { rng } = game,
    { level } = p,
    foe = game.players[1 - p.index],
    depth = Math.abs(pt.z),
    foeDepth = Math.abs(foe.z);
  const up = clamp((4 - foeDepth) / 2, 0, 1),
    think = rng() < level.smart; // how far up the court they have been drawn
  let key;
  if (pt.y > 1.9 && depth > 2)
    key = pick(rng, [
      ['smash', level.attack * (depth < 4.4 ? 1.6 + 2.4 * level.smart : depth < 5.2 ? 1.6 : 0.8)],
      ['drop', think ? 0.15 + 0.6 * (1 - up) : 0.35],
      ['clear', think ? 0.15 + 0.7 * up : 0.35],
    ]);
  else if (depth < 2 && pt.y > 1.62) key = 'smash';
  else if (depth < 3)
    key = pick(rng, [
      ['drop', think ? 0.2 + 0.6 * (1 - up) : 0.45],
      ['smash', (pt.y > 0.8 ? 0.35 : 0.1) * (think ? 0.4 + 2 * up : 1)],
      ['clear', pt.y < 0.9 ? 0.5 : 0.25],
      ['drive', pt.y > 1.2 ? 0.1 : 0.02],
    ]);
  else
    key = pick(rng, [
      ['clear', pt.y < 1 ? 0.75 : 0.35],
      ['drive', pt.y > 1 ? 0.5 : 0.1],
      ['drop', 0.35],
    ]);
  // Control: send it to the corner they are furthest from, or back behind them if they are already on the move.
  const run = Math.abs(foe.vx) > 1.5 ? -Math.sign(foe.vx) : foe.x > 0 ? -1 : 1,
    x = think ? run * (0.5 + rng() * 0.42) : (rng() * 2 - 1) * 0.8;
  return { key, aim: { x, y: gauss(rng) * 0.3 } };
}

export function think(game, p) {
  const { rng, now } = game,
    { level } = p,
    stay = null;
  if (game.phase === 'serve') {
    if (p.index !== game.server) return stay;
    if (!p.key && now - game.phaseAt > 0.8) {
      game.press(
        p,
        pick(rng, [
          ['drop', 0.5],
          ['clear', 0.35],
          ['smash', 0.15],
        ]),
      );
      p.aim = { x: (rng() * 2 - 1) * 0.6, y: 0 };
      p.serveAt = now + 0.6 + gauss(rng) * level.timing;
    } else if (p.key && now >= p.serveAt) game.release(p);
    return stay;
  }
  if (game.phase !== 'rally') return stay;
  const goTo = (x, z, near = 0.12) => {
    const dx = x - p.x,
      dz = z - p.z,
      d = Math.hypot(dx, dz);
    return d < near ? stay : { x: dx / d, z: dz / d, d };
  };
  if (game.hitter === p.index) {
    // recover, and now and then set the feet wrongly
    if (p.judged !== game.traj) {
      p.judged = game.traj;
      if (rng() < (1 - level.smart) * 0.4) p.misread = game.traj;
    }
    const b = game.baseOf(p);
    return goTo(b.x, b.z, 0.35);
  }

  p.ai ??= {
    reactAt: game.traj.pts[0].t + level.react * (0.8 + rng() * 0.4),
    err: gauss(rng) * level.timing,
    hold: rng() < level.smart * 0.3 ? 0.12 + rng() * 0.16 : 0,
    leave:
      (Math.abs(game.traj.land.x) > 2.59 + 0.12 || Math.abs(game.traj.land.z) > 6.7 + 0.12) &&
      rng() < 0.35 + level.smart * 0.6,
  };
  if (game.traj.net === 'net' || now < p.ai.reactAt) return stay;
  const i = game.intercept(p, !!p.step?.dash),
    c = game.contact(p);
  if (p.ai.leave || p.pending) return stay;
  const play = pt => {
    const s = choose(game, p, pt);
    p.key = s.key;
    p.aim = s.aim;
    p.keyAt = Math.min(p.keyAt, now - (0.3 + rng() * 0.15));
    game.release(p);
  };
  if (p.key && p.ai.hold && p.sweet?.traj === game.traj && p.sweet.set) {
    if (now >= p.sweet.t + p.ai.hold) play(game.shuttle());
    return stay;
  } // set in good time: make them wait
  if (c) {
    if (!p.key && c.t - now < 0.42) {
      game.press(p, 'clear');
    }
    if (p.key && now >= c.t + (p.ai.hold ? Math.max(0.01, p.ai.err) : p.ai.err)) {
      play(c.pt);
      return stay;
    }
  }
  if (!i) return stay;
  // Turned round by a push or clear: dash back if walking would mean meeting it late.
  const quick = game.intercept(p, true) ?? i,
    back = (quick.z - p.z) * p.side,
    far = Math.hypot(quick.x - p.x, quick.z - p.z);
  if (back > 1 && far > 1.3 && i.t - now > 0.45 && !p.ai.dashed && !p.key) {
    p.ai.dashed = true;
    if (p.stamina > 0.25 && rng() < 0.12 + level.smart * 0.3) game.explode(p, quick.x - p.x, quick.z - p.z);
  }
  // Jump out to cut off a high shuttle, legs permitting; otherwise step to it.
  if (i.pt.y > 2.1 && i.t - now < 0.4 && !p.ai.jumped && Math.abs(i.pt.z) > 2.5) {
    p.ai.jumped = true;
    if (p.stamina > 0.4 && rng() < level.attack * 0.7) game.jumpOut(p, i.x - p.x, i.z - p.z);
  }
  // A good jumper also goes up for one that could have been taken from the floor, to hit it harder.
  if (p.can.hops > 1 && i.pt.y > 2 && i.t - now < 0.32 && !p.ai.hopped && Math.hypot(i.x - p.x, i.z - p.z) < 0.9) {
    p.ai.hopped = true;
    if (p.stamina > 0.4 && rng() < p.can.hops - 1) game.hop(p);
  }
  // Out of reach on foot: throw everything at it.
  if (i.late > 0.08 && i.late < 0.5 && i.t - now < 0.55 && !p.ai.dived) {
    p.ai.dived = true;
    if (p.stamina > 0.3 && rng() < (now - p.fooledAt < 1 ? 0.9 : level.attack * 0.6))
      game.explode(p, i.x - p.x, i.z - p.z);
  }
  return goTo(i.x, i.z);
}
