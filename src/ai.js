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

// ---- wits: the thinking of the later career opponents, 0 (none, as in every quick match) to 1. It never makes them faster or stronger.
// One half is choosing: which shot makes this player run furthest for the time they get. The other half is reading: see `study`.
const SHOTS = {
  smash: { z: 4.2, time: 0.5 },
  drive: { z: 4.6, time: 0.7 },
  drop: { z: 1.3, time: 0.95 },
  clear: { z: 6.1, time: 1.5 },
};
function plan(game, p, pt) {
  const { rng } = game,
    foe = game.players[1 - p.index],
    depth = Math.abs(pt.z),
    x0 = foe.x + foe.vx * 0.3,
    z0 = Math.abs(foe.z + foe.vz * 0.3),
    rushed = Math.hypot(p.x, Math.abs(p.z) - 3.8) > 2 && pt.y < 1.2;
  const wary = 1 - 0.65 * p.level.wits * ducking(p);
  let best = null;
  for (const [key, shot] of Object.entries(SHOTS)) {
    if (key === 'smash' && !(depth > 2 ? pt.y > 1.9 && depth < 5.4 : pt.y > 1.5)) continue;
    if (key === 'drive' && pt.y < 1.1) continue;
    for (const side of [-1, 1]) {
      const x = side * (0.62 + rng() * 0.3),
        run = Math.hypot(x * 2.3 - x0, shot.z - z0);
      let worth = run / (shot.time + 0.4);
      if (key === 'smash') worth *= depth < 4.4 ? 1.5 : 1.15;
      if (key === 'clear') worth *= (rushed ? 1.8 : 1) * wary; // buys time to get back, unless it is only going to be smashed
      if (side === -foe.side * foe.hand) worth *= 1.08; // their backhand
      worth *= 0.8 + rng() * 0.4; // never the same answer every time
      if (!best || worth > best.worth) best = { key, x, worth };
    }
  }
  return { key: best.key, aim: { x: best.x, y: gauss(rng) * 0.3 } };
}
// Where the other one keeps hitting. They wait a little that way, and are quicker off the mark for a shot they expected.
// Somebody who mixes their shots gives nothing away.
const sure = (v = 0) => Math.sign(v) * Math.max(0, Math.abs(v) - 0.4) * 1.67; // only a clear habit counts
function study(p, land, last) {
  const book = (p.book ??= { x: 0, deep: 0, smash: 0.3 }),
    x = clamp(land.x / 2, -1, 1),
    z = Math.abs(land.z),
    deep = z > 4.8 ? 1 : z < 2.8 ? -1 : 0,
    expected = Math.max(0, sure(book.x) * x) * 0.5 + Math.max(0, sure(book.deep) * deep) * 0.5;
  book.x += (x - book.x) * 0.25;
  book.deep += (deep - book.deep) * 0.25;
  // what they do with a high one: only overhead shots count
  const smashed = /smash/i.test(last?.name ?? '');
  if (smashed) return Math.max(expected, ducking(p) * KNOWN, noted(book, 1));
  if (/clear|drop/i.test(last?.name ?? '')) noted(book, 0);
  return expected;
}
// Somebody who smashes nearly every high shuttle is expected to: whoever has wits starts early, waits a step deeper and stops lifting to them.
// Mixing in clears and drops makes them forget it again. 0 to 1.
const KNOWN = 2.2; // how much more a smash they saw coming is worth than any other shot they expected
const noted = (book, v) => ((book.smash += (v - book.smash) * 0.2), 0);
export const ducking = p => clamp(((p.book?.smash ?? 0) - 0.45) / 0.35, 0, 1);

function choose(game, p, pt) {
  // Somebody who has been told where it hurts: deep to the backhand, again and again. corner: how often, 0 to 1.
  if (p.level.corner && Math.abs(pt.z) > 1.2 && game.rng() < p.level.corner) {
    const foe = game.players[1 - p.index];
    return { key: 'clear', aim: { x: -foe.side * foe.hand * (0.72 + game.rng() * 0.2), y: 0.1 } };
  }
  if (p.level.wits && game.rng() < p.level.wits * 0.85) return plan(game, p, pt);
  const { rng } = game,
    { level } = p,
    foe = game.players[1 - p.index],
    depth = Math.abs(pt.z),
    foeDepth = Math.abs(foe.z),
    wary = 1 - 0.65 * (level.wits ?? 0) * ducking(p);
  const up = clamp((4 - foeDepth) / 2, 0, 1),
    think = rng() < level.smart; // how far up the court they have been drawn
  let key;
  if (pt.y > 1.9 && depth > 2)
    key = pick(rng, [
      ['smash', level.attack * (depth < 4.4 ? 1.6 + 2.4 * level.smart : depth < 5.2 ? 1.6 : 0.8)],
      ['drop', think ? 0.15 + 0.6 * (1 - up) : 0.35],
      ['clear', (think ? 0.15 + 0.7 * up : 0.35) * wary],
    ]);
  else if (depth < 2 && pt.y > 1.62) key = 'smash';
  else if (depth < 3)
    key = pick(rng, [
      ['drop', think ? 0.2 + 0.6 * (1 - up) : 0.45],
      ['smash', (pt.y > 0.8 ? 0.35 : 0.1) * (think ? 0.4 + 2 * up : 1)],
      ['clear', (pt.y < 0.9 ? 0.5 : 0.25) * wary],
      ['drive', pt.y > 1.2 ? 0.1 : 0.02],
    ]);
  else
    key = pick(rng, [
      ['clear', (pt.y < 1 ? 0.75 : 0.35) * wary],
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
    const { wits = 0 } = level,
      lean = { x: sure(p.book?.x), deep: sure(p.book?.deep) };
    return goTo(b.x + wits * 0.6 * lean.x, b.z + p.side * wits * (0.6 * lean.deep + 0.35 * ducking(p)), 0.35);
  }

  p.ai ??= {
    reactAt: game.traj.pts[0].t + level.react * (0.8 + rng() * 0.4),
    err: gauss(rng) * level.timing,
    hold: rng() < (level.holds ?? level.smart * 0.3) ? 0.12 + rng() * 0.16 : 0,
    leave:
      (Math.abs(game.traj.land.x) > 2.59 + 0.12 || Math.abs(game.traj.land.z) > 6.7 + 0.12) &&
      rng() < 0.35 + level.smart * 0.6,
    known: level.wits ? level.wits * study(p, game.traj.land, game.last) : 0,
  };
  if (game.traj.net === 'net' || now < Math.max(game.traj.pts[0].t + 0.06, p.ai.reactAt - 0.1 * p.ai.known))
    return stay; // expecting it is a head start, never seeing it before it is hit
  const i = game.intercept(p, !!p.step?.dash),
    c = game.contact(p);
  if (p.load) {
    // Loaded: up when the shuttle will be there at the top of the jump, give or take their timing.
    if (!i || p.ai.leave) p.load = null;
    else if (i.t - now < 0.4 + p.ai.err) game.spring(p);
    if (p.load) return stay;
  }
  if (p.ai.leave || p.pending) return stay;
  const play = pt => {
    const s = choose(game, p, pt);
    if (p.y > 0 && p.lift > 0.3 && pt.y > 1.9 && s.key !== 'smash' && rng() < 0.7) s.key = 'smash'; // that is what they went up for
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
  // From County up: under a high one with time to spare, load the legs for a big jump smash. They have to stand still for it, in plain sight.
  if (
    level.smart > 0.8 &&
    !p.ai.primed &&
    !p.key &&
    i.t - now > 0.62 &&
    Math.abs(i.pt.z) < 5.4 &&
    game.under(p, i, 0.45)
  ) {
    p.ai.primed = true;
    if (p.stamina > 0.45 && rng() < level.attack * 0.6) {
      p.ai.jumped = p.ai.hopped = true;
      game.crouch(p);
      return stay;
    }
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
