// Every shot, played by the game itself: from the middle to the shuttle, the stroke, and back again. No picture in here, so it can be tested.
import { Game } from '/src/game.js';
import { LEVELS } from '/src/ai.js';
import { makePose, shown } from '/src/character.js';

const high = (x, z = 6.3) => ({ from: [-x * 0.4, 1.0, -3.4], to: [x, z], style: { kind: 'loft', elev: 0.9 }, name: 'Clear', margin: 0.15 }),
  beaten = x => ({ from: [x * -0.3, 1.2, -3.2], to: [x, 6.3], style: { kind: 'loft', elev: 0.45 }, name: 'Lift', margin: 0.15, speed: 2.4 }), // fast into the corner while they are still at the net: no time to get round it
  smash = x => ({ from: [-0.4 * Math.sign(x), 2.6, -3.9], to: [x, 4.7], style: { kind: 'smash', speed: 62, deepest: 6 }, name: 'Smash', margin: 0.06, speed: 4.2 }),
  drive = x => ({ from: [x * 0.5, 1.7, -4.4], to: [x, 6.4], style: { kind: 'flat' }, name: 'Drive', margin: 0.05, speed: 4 }),
  push = x => ({ from: [x * 0.4, 1.3, -2.4], to: [x, 6], style: { kind: 'flat' }, name: 'Net', margin: 0.05, speed: 4 }),
  drop = x => ({ from: [x * 0.3, 1.2, -3.2], to: [x, 1.1], style: { kind: 'loft', elev: 0.45 }, name: 'Drop', margin: 0.06, speed: 4 }); // prettier-ignore
// name: [what comes, what they hold, more]
export const SHOTS = {
  'From the back': {
    'Forehand clear': [high(1.5), 'clear'],
    'Forehand drop': [high(1.5), 'drop'],
    'Forehand smash': [high(1.2, 5.6), 'smash'],
    'Jump smash': [high(1.1, 5.4), 'smash', { jump: true }],
    'Round the head clear': [high(-1.0), 'clear', { back: false, short: 0.55 }],
    'Round the head drop': [high(-1.0), 'drop', { back: false, short: 0.55 }],
    'Round the head smash': [high(-0.9, 5.6), 'smash', { back: false, short: 0.55 }],
    'Backhand clear': [beaten(-1.9), 'clear', { home: 1.9 }],
    'Backhand drop': [beaten(-1.9), 'drop', { home: 1.9 }],
    'Late forehand': [{ from: [0.6, 1.2, -3.2], to: [1.5, 6.3], style: { kind: 'loft', elev: 0.62 }, name: 'Clear', margin: 0.15, speed: 2.4 }, 'clear', { late: true }],
  },
  'From the middle': {
    'Forehand drive': [push(1.8), 'drive', { stay: 4.9, home: 4.9 }],
    'Backhand drive': [push(-1.8), 'drive', { stay: 4.9, home: 4.9 }],
    'Forehand lift': [push(1.8), 'clear', { stay: 4.9, home: 4.9 }],
    'Backhand lift': [push(-1.8), 'clear', { stay: 4.9, home: 4.9 }],
  },
  'Against a smash or drive': {
    'Forehand block': [smash(1.2), 'drop', { stay: 3.5 }],
    'Backhand block': [smash(-1.1), 'drop', { stay: 3.5 }],
    'Forehand lift off a smash': [smash(1.2), 'clear', { stay: 3.5 }],
    'Backhand lift off a smash': [smash(-1.1), 'clear', { stay: 3.5 }],
    'Forehand counter drive': [drive(0.9), 'drive', { stay: 4.4, home: 4.4 }],
    'Backhand counter drive': [drive(-0.9), 'drive', { stay: 4.4, home: 4.4 }],
  },
  'At the net': {
    'Forehand net shot': [drop(1.5), 'drop'],
    'Backhand net shot': [drop(-1.5), 'drop'],
    'Forehand net lift': [drop(1.5), 'clear'],
    'Backhand net lift': [drop(-1.5), 'clear'],
    'Forehand push': [drop(1.2), 'smash'],
    'Backhand push': [drop(-1.2), 'smash'],
  },
  Serves: { 'Low serve': [null, 'drop'], 'High serve': [null, 'clear'], 'Flick serve': [null, 'smash'] },
}; // prettier-ignore

// Plays one, sixty pictures a second. Times count from the hit. low: let it fall before it is met. wait: how long before the hit they jump.
function once([feed, key, more = {}], { hand = 1, play = 'allrounder' }, wait) {
  const HOME = { x: 0, z: more.home ?? 3.4 },
    BASE = { x: 0, z: 3.7 }, // where they go afterwards
    g = new Game({
      level: { ...LEVELS.County, react: 0.15, timing: 0, ...(feed?.speed && { speed: feed.speed }) },
      cpu: [false, false],
      rng: () => 0.5,
    }),
    p = g.players[0],
    memo = {},
    frames = [];
  let hit = null,
    home = false,
    height = 0;
  g.players.forEach(q => (q.hand = 1));
  p.hand = hand;
  p.play = play;
  g.server = 0;
  g.newRally();
  if (feed) {
    Object.assign(g, { phase: 'rally', now: 5 });
    p.reset(HOME.x, HOME.z);
    g.players[1].reset(0, -3.6);
    for (let i = 0; i < 40; i++) makePose(p, g, memo, 1 / 60);
    if (more.back !== undefined) {
      g.intend = q => {
        if (q !== p || g.hitter === 0 || g.phase !== 'rally') return void (q.way = null);
        if (q.way?.traj !== g.traj) q.way = { traj: g.traj, back: more.back, set: true };
      };
    }
    const [x, y, z] = feed.from;
    g.launch(
      g.players[1],
      { x: x * hand, y, z },
      { x: feed.to[0] * hand, z: feed.to[1] },
      feed.style,
      1,
      feed.name,
      feed.margin,
      0,
    );
  }
  // Where they run to. stay: they hold their depth and only go across, to within an arm and a racket of its line. short: they get there not quite far enough.
  const target = i => {
    if (more.late && g.now < 5 + wait) return { ...i, x: p.x, z: p.z };
    if (more.short) return { ...i, x: i.x + more.short * hand };
    if (!more.stay) return i;
    const k = (more.stay - feed.from[2]) / (feed.to[1] - feed.from[2]),
      line = (feed.from[0] + (feed.to[0] - feed.from[0]) * k) * hand,
      gap = line - p.x;
    return { t: i.t, x: Math.abs(gap) > 0.75 ? line - 0.7 * Math.sign(gap) : p.x, z: more.stay };
  };
  for (let i = 0; i < 900 && !(hit && g.now > hit + 1.15); i++) {
    const input = {};
    if (!feed) {
      if (i === 110) g.press(p, key);
      if (p.key && g.phase === 'serve' && g.now - p.keyAt >= 0.6) g.release(p);
    } else {
      const i_ = !hit && g.hitter === 1 ? g.intercept(p) : null,
        to = hit ? BASE : i_ && target(i_),
        dx = to ? to.x - p.x : 0,
        dz = to ? to.z - p.z : 0,
        l = Math.hypot(dx, dz);
      input.stick = { x: l > 0.15 ? dx / l : 0, y: l > 0.15 ? -dz / l : 0, mag: l > 0.15 ? Math.min(1, l * 2) : 0 };
      if (hit && l < 0.4) home = true; // there: they stand still, and do not rock to and fro over the spot
      if (hit && (home || g.now < hit + 0.12)) input.stick.mag = 0;
      if (!hit && to) {
        const c = g.contact(p),
          soon = c ? c.t - g.now : to.t - g.now;
        if (more.jump && !p.y && p.vy <= 0 && l < 1.4 && to.t - g.now < wait && !p.jumped)
          p.jumped = g.jumpOut(p, dx || 0.1, dz || 0.1);
        if (!p.key && soon < 0.42) g.press(p, key);
        if (p.key && c && g.now >= c.t) g.release(p);
      }
    }
    g.step(1 / 120, input);
    const e = g.events.splice(0).find(q => q.type === 'hit' && q.player === 0);
    if (e && !hit) {
      hit = p.swing?.at ?? g.now;
      height = p.y;
    }
    if (g.phase === 'point' && !hit) break;
    if (g.phase === 'point') g.phase = 'rally'; // it has landed: they still go home
    if (i % 2) frames.push({ t: g.now, pose: makePose(p, g, memo, 1 / 60), shuttle: { ...shown(g) }, at: [p.x, p.z] });
  }
  if (!hit) return null;
  for (const f of frames) f.t -= hit;
  return { frames: feed ? frames : frames.filter(f => f.t > -1), stroke: memo.stroke, shot: g.last?.name, height };
}
export function playShot(shot, how = {}) {
  const { jump, late } = shot[2] ?? {};
  // too slow off the mark: the shuttle gets behind them
  if (late) {
    let r = null;
    for (let wait = 0.1; wait < 1.2 && r?.stroke !== 'late forehand'; wait += 0.05) r = once(shot, how, wait) ?? r;
    return r;
  }
  if (!jump) return once(shot, how);
  let best = null;
  for (let wait = 0.25; wait < 0.75; wait += 0.05) {
    const r = once(shot, how, wait);
    if (r && (!best || r.height > best.height)) best = r;
  }
  return best;
}
