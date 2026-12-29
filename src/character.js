// The players. Every joint is worked out in world space each frame, so replays just store joints.
import * as THREE from 'three';
import { DROP } from './game.js';
import { sample } from './physics.js';
import { entry, strokeOf, manner, WHEN } from './strokes.js';
import { fit, grip, elbow, WRIST } from './arm.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mix = (a, b, t) => a.clone().lerp(b, t);
const lerp = (a, b, t) => a + (b - a) * t,
  lerp3 = (a, b, t) => a.clone().lerp(b, t).normalize();
const ease = t => {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
};
export const LATE = 0.034; // seconds: strings and shuttle are drawn meeting this long after the hit, so that the swing up to it can be seen at all
const HEAD = 0.55, // hand to middle of the strings
  CLOSE = 0.65, // how far the feet go to a smash or a drive: up to here in one hop,
  FAR = 1.2, // and from here on over the backhand side with the legs crossed
  PLANT = 0.24, // seconds: the last step into a high backhand
  SWAP = 0.34, // the scissor jump under a shuttle taken round the head
  OUT = 0.555, // shoulder to hand with the arm nearly straight, as it is when they hit
  COCK = 1.25, // the most the racket stands off the line of the arm as it meets the shuttle
  HOP = 0.3, // the turning hop, from the front of the court to the back
  LEG = 0.5; // thigh and shin: long, as anime draws them

// The shuttle as it is drawn: it waits on the strings for the racket, and has caught up with the real one a tenth of a second later.
export function shown(game) {
  const t0 = game.traj?.pts?.[0]?.t,
    gone = game.now - t0;
  if (!(gone >= 0 && gone < 0.12) || game.phase !== 'rally' || game.players?.[game.hitter]?.swing?.serve)
    return game.shuttle();
  const then = Object.create(game);
  then.now = t0 + Math.max(0, gone - LATE * (1 - ease((gone - LATE) / 0.085)));
  return then.shuttle();
}

// keep: { side, most } remembers which way the joint pointed, and lets it swing round by no more than `most` radians: an elbow never flips over.
function bend(a, b, l1, l2, pole, keep) {
  // two-bone joint; returns [middle, end]
  const d = b.clone().sub(a),
    len = Math.min(d.length(), (l1 + l2) * 0.995),
    dir = d.normalize();
  const along = (l1 * l1 - l2 * l2 + len * len) / (2 * len || 1),
    out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  let side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  if (keep) {
    const was = keep.side?.clone().addScaledVector(dir, -keep.side.dot(dir));
    if (was && was.length() > 0.05) {
      was.normalize();
      const off = Math.atan2(was.clone().cross(side).dot(dir), was.dot(side));
      if (Math.abs(off) > keep.most) side = was.applyAxisAngle(dir, Math.sign(off) * keep.most);
    }
    keep.side = side.clone();
  }
  return [a.clone().addScaledVector(dir, along).addScaledVector(side, out), a.clone().addScaledVector(dir, len)];
}

// One unbroken movement through a list of positions, [when, hand, racket, elbow]: it passes each at speed, on a curve, and only comes to rest at the
// two ends. Position by position with a stop at each is what makes a stroke look like a machine's.
export function sweep(list, t) {
  const keys = [];
  for (const k of list) {
    const l = keys.at(-1);
    // from one side to the opposite one the racket goes round, not through the hand
    if (l && l[2].dot(k[2]) < 0.35)
      keys.push([(l[0] + k[0]) / 2, mix(l[1], k[1], 0.5), around(l[2], k[2]), mix(l[3], k[3], 0.5)]);
    keys.push(k);
  }
  if (t <= keys[0][0]) return keys[0].slice(1);
  let i = keys.findIndex(k => k[0] > t) - 1;
  if (i < 0) return keys.at(-1).slice(1);
  const a = keys[i],
    b = keys[i + 1],
    T = b[0] - a[0],
    u = (t - a[0]) / T,
    // how fast it is going at key n
    pace = (n, j) => {
      const p = keys[n - 1],
        k = keys[n],
        q = keys[n + 1];
      if (!p || !q) return V();
      const before = k[0] - p[0],
        after = q[0] - k[0];
      return k[j]
        .clone()
        .sub(p[j])
        .multiplyScalar(after / before)
        .add(
          q[j]
            .clone()
            .sub(k[j])
            .multiplyScalar(before / after),
        )
        .divideScalar(before + after);
    },
    at = j =>
      a[j]
        .clone()
        .multiplyScalar(2 * u ** 3 - 3 * u * u + 1)
        .addScaledVector(b[j], 3 * u * u - 2 * u ** 3)
        .addScaledVector(pace(i, j), T * (u ** 3 - 2 * u * u + u))
        .addScaledVector(pace(i + 1, j), T * (u ** 3 - u * u));
  return [at(1).clampLength(0, 0.575), at(2).normalize(), at(3).normalize()];
}
const around = (a, b) => {
  const m = a.clone().add(b);
  if (m.lengthSq() < 0.04) m.set(-a.z, a.y * 0.2, a.x); // straight across: any way round will do
  return m.normalize();
};
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
const flat = v => V(v.x, 0, v.z);
const within = (v, a, b) => Math.max(a, Math.min(b, v)),
  wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

// How the legs go to a shuttle that is out of reach, for a right-hander. Everything is an angle to the left of the net, in radians.
//   racket side  a dash sideways: push off the far leg, step out with the racket foot, chest still mostly to the net. Deep, the hips go round after it
//   other side   the racket leg crosses over in front and they turn their back to the net
//   near         a short one on the other side: no time or need for that, so the free foot steps out instead
// Against a smash or a drive there is no time to turn, and no wish to: chest and racket stay to the net.
//   close        a low hop to the side, both feet at once, as wide apart as before
//   wide         a long low lunge on the leg of that side, the far leg stretched out behind it
//   very wide    only then, and only on the backhand side, does the racket leg cross over
function legWork(x, z, side, len, back, diving, guarding) {
  const r = x * side,
    f = -z * side,
    a = Math.atan2(-r, f),
    cross = r < -0.25 || (r < 0.25 && f < 0.3 && back),
    way = cross ? (a < -2 ? a + 2 * Math.PI : a) : a > 2 ? a - 2 * Math.PI : a, // the way round they turn
    size = Math.abs(way),
    near = cross && len < 0.75 && Math.abs(f) < 0.7;
  const hop = guarding && !diving && len < CLOSE;
  if (hop || (guarding && !diving && Math.abs(r) > 0.55 && (r > 0 || len < FAR)))
    return { lead: r < 0 ? 0 : 1, cross: false, hop, guard: true, hips: -r * (hop ? 0.12 : 0.36), toe: way, x, z };
  const hips = diving
    ? within(way, -2.2, 2.2)
    : cross && !near
      ? Math.min(way * 0.95, 2.65)
      : Math.sign(way) * (size < 1.57 ? size * 0.4 : lerp(0.63, 1.85, Math.min(1, (size - 1.57) / 1.57)));
  return { lead: near ? 0 : 1, cross: cross && !near, hips, toe: way, x, z };
}

// Feet stay planted on the floor and take turns reaching out ahead of the body. The faster it goes the longer the reach, so the leg behind ends up
// stretched out and pushing. Moving off, the leading foot goes at once and the other one drives.
// lead: going backwards, the foot that is behind and leads (0 left, 1 right). The other one closes up to it, and they never pass each other.
// sprint: 0 to 1, the run in to the net after a smash or drop. The feet pass each other in long strides, and for a moment neither is on the floor.
// Out of a lunge (m.shove, the foot that lunged) the back foot goes first, while the leg that lunged stays down and pushes; only then does it follow.
function placeFeet(m, dt, homes, vel, moving, run = 0, lead = null, stroll = false, sprint = 0, first = null) {
  const push = m.shove ?? null;
  if (push) lead = null;
  const back = lead !== null,
    walk = stroll && moving;
  m.feet ??= homes.map(h => ({ pos: h.clone(), from: h.clone(), to: h.clone(), t: 1, dur: 0.15, lift: 0.06 }));
  const speed = vel.length(),
    dir = moving ? vel.clone().divideScalar(speed) : null,
    pace = Math.min(0.72, 0.34 + speed * 0.19), // an ordinary walk: the length of a step
    reach = !moving
      ? 0
      : walk
        ? pace * 0.53
        : back
          ? Math.min(0.3, 0.06 + speed * 0.07)
          : Math.min(0.4 + run * 0.18, 0.1 + speed * (0.08 + run * 0.02)) * (1 - sprint * 0.1);
  const off = m.feet.map((f, i) => {
    const d = homes[i].clone().sub(f.pos);
    return moving
      ? Math.max(d.dot(dir) / (reach * (walk ? 1 : 0.85)), Math.abs(d.x * dir.z - d.z * dir.x) / 0.3)
      : d.length() / 0.08;
  });
  let next = off[0] > off[1] ? 0 : 1,
    go = off[next] > 1;
  // closed up: there is no room for the other foot until the leading one has moved on
  if (
    moving &&
    back &&
    m.feet[lead].pos
      .clone()
      .sub(m.feet[1 - lead].pos)
      .dot(dir) < 0.24
  )
    next = lead;
  if (moving && !m.going) {
    next = walk ? next : (lead ?? (homes[0].clone().sub(homes[1]).dot(dir) > 0 ? 0 : 1));
    go = true;
  }
  if (push) {
    next = push.drawn ? push.foot : 1 - push.foot;
    go = push.deep ? speed > 1.4 || (!moving && off[next] > 1) : moving || off[next] > 1;
    if (!go && !push.drawn)
      push.drawn = true; // it is there already
    else if (!go && !moving && m.feet.every(q => q.t >= 1)) m.shove = null;
  }
  if (first !== null) {
    // this foot, now, whatever the other one was doing
    ((next = first), (go = true));
    m.feet[1 - first].t = m.feet[first].t = 1;
  }
  const f = m.feet[next],
    o = m.feet[1 - next];
  if (go && f.t >= 1 && o.t > (walk ? 0.95 : push ? 0.5 : lerp(0.72, 0.64, sprint))) {
    m.going = moving;
    f.from.copy(f.pos);
    f.t = 0;
    f.dur = walk
      ? Math.min(0.42, (pace * 0.84) / speed)
      : moving
        ? lerp(Math.max(0.12, 0.2 - speed * 0.014) + run * 0.03, 0.33, sprint)
        : m.calm
          ? 0.26
          : 0.15;
    if (push) {
      f.dur = push.deep ? 0.26 : push.drawn ? 0.22 : 0.17;
      if (push.drawn) m.shove = null;
      else push.drawn = true;
    }
    f.lift = walk ? 0.035 : moving ? 0.03 + Math.min(0.11, speed * 0.026) + run * 0.09 + sprint * 0.05 : 0.05;
  }
  if (!moving) m.going = false;
  m.feet.forEach((q, i) => {
    if (q.pos.distanceTo(homes[i]) > 1.7) {
      q.pos.copy(homes[i]);
      q.t = 1;
    }
    if (q.t >= 1) return;
    const fresh = q.t === 0;
    q.t = Math.min(1, q.t + dt / q.dur);
    const to = homes[i].clone().addScaledVector(vel, q.dur * (1 - q.t));
    if (dir) to.addScaledVector(dir, reach);
    if (dir && back && i !== lead)
      to.addScaledVector(dir, Math.min(0, m.feet[lead].pos.clone().sub(to).dot(dir) - 0.13));
    // Stopping or turning halfway moves the place it comes down. It gives way to that bit by bit, or a foot just about to land would jump.
    q.to.lerp(to, fresh ? 1 : damp(lerp(60, 2, q.t), dt));
    q.pos.lerpVectors(q.from, q.to, ease(q.t));
  });
  return m.feet.map(q => q.pos.clone().setY(0.07 + Math.sin(Math.pow(q.t, 0.8) * Math.PI) * q.lift));
}

// A left-hander is a right-hander in a mirror: the match is turned round, posed, and turned back.
const flip = v => v && { ...v, x: -v.x, y: v.y, z: v.z }; // all three by name: `v` may be a player seen through another object
const flipped = (p, game) => {
  const q = Object.create(p, {
      hand: { value: 1 },
      x: { value: -p.x },
      vx: { value: -p.vx },
      face: { value: -(p.face ?? 0) },
      lungeDir: { value: flip(p.lungeDir) },
      swing: { value: p.swing && { ...p.swing, pt: flip(p.swing.pt) } },
    }),
    foe = game.players[1 - p.index],
    g = Object.create(game, {
      players: { value: game.players.map(o => (o.index === p.index ? q : { x: -foe.x, z: foe.z })) },
      shuttle: { value: () => flip(game.shuttle()) },
      serveHold: { value: () => flip(game.serveHold()) },
      holding: { value: () => game.holding(p) },
      intercept: {
        value() {
          const i = game.intercept(p);
          return i && { ...i, x: -i.x, pt: flip(i.pt) };
        },
      },
      ahead: { value: (_, dt) => flip(game.ahead(p, dt)) },
      stroke: { value: (_, pt, at) => game.stroke(p, flip(pt), flip(at)) },
      contact: {
        value() {
          const c = game.contact(p);
          return c && { ...c, pt: flip(c.pt) };
        },
      },
    });
  return [q, g];
};
// Somebody taller is somebody of medium height in a smaller world: everything is brought down to their scale, posed, and drawn bigger by as much
// (`size`, see Character). So long legs take long steps, long arms reach far, and the feet still stand still on the floor.
const small = (v, k) => v && { ...v, x: v.x * k, y: v.y * k, z: v.z * k };
const scaled = (p, game, k) => {
  const here = p.step && Object.create(p.step, { len: { value: (p.step.len ?? 0) * k } }),
    q = Object.create(p, {
      ...Object.fromEntries(['x', 'y', 'z', 'vx', 'vy', 'vz'].map(n => [n, { value: (p[n] ?? 0) * k }])),
      step: { value: here },
      swing: { value: p.swing && { ...p.swing, pt: small(p.swing.pt, k) } },
    }),
    foe = game.players[1 - p.index],
    meet = c => c && { ...c, pt: small(c.pt, k) };
  return [
    q,
    Object.create(game, {
      players: { value: game.players.map(o => (o.index === p.index ? q : { x: foe.x * k, z: foe.z * k })) },
      shuttle: { value: () => small(game.shuttle(), k) },
      serveHold: { value: () => small(game.serveHold(), k) },
      holding: { value: () => game.holding(p) },
      loading: { value: () => game.loading?.(p) ?? 0 },
      intercept: {
        value() {
          const i = game.intercept(p);
          return i && { ...meet(i), x: i.x * k, z: i.z * k };
        },
      },
      ahead: { value: (_, dt) => small(game.ahead(p, dt), k) },
      stroke: { value: (_, pt, at) => game.stroke(p, small(pt, 1 / k), small(at, 1 / k)) },
      contact: { value: () => meet(game.contact(p)) },
    }),
  ];
};
export function makePose(p, game, m, dt) {
  const size = p.size ?? 1;
  return Object.assign(size === 1 ? sided(p, game, m, dt) : sided(...scaled(p, game, 1 / size), m, dt), { size });
}
function sided(p, game, m, dt) {
  if (m.hand !== p.hand) for (const k of Object.keys(m)) delete m[k];
  m.hand = p.hand;
  if (p.hand !== -1) return pose(p, game, m, dt);
  const out = pose(...flipped(p, game), m, dt),
    back = v => V(-v.x, v.y, v.z);
  for (const [k, v] of Object.entries(out))
    if (k === 'pitch') out[k] = [...v].reverse();
    else out[k] = Array.isArray(v) ? v.map(back).reverse() : back(v); // what was the right side is the left one
  return { ...out, lefty: true };
}

const SPIN = 9; // radians a second: how fast shoulders come round
const shotOf = name =>
  /clear|lift/i.test(name) ? 'clear' : /smash|kill|push/i.test(name) ? 'smash' : /drive/i.test(name) ? 'drive' : 'drop';

function pose(p, game, m, dt) {
  dt = Math.max(0, dt); // never backwards: one bad frame would stay in the pose for good
  const now = game.now,
    s = p.side,
    fwd0 = V(0, 0, -s),
    right0 = V(s, 0, 0),
    up = V(0, 1, 0);
  const how = manner(p.play);
  // A finish is held, then left early if the next shot is already being prepared.
  // So is a high backhand once they push off: they turn to face the net again as they go.
  const leaving = p.swing?.stroke === 'high backhand' && p.step?.kind === 'step' && p.step.t0 > p.swing.at;
  const sw = p.swing && now < p.swing.at + (leaving || (p.key && p.keyAt > p.swing.at) ? 0.3 : 0.62) ? p.swing : null,
    t = sw ? now - sw.at : 0,
    sh = game.shuttle(),
    rally = game.phase === 'rally';
  const kind = p.step?.kind,
    lunging = now < p.lungeUntil + 0.06 && p.lungeDir,
    diving = lunging && p.diving,
    air = p.y > 0;
  // Under a high one, with time to spare: they wait side-on with the racket leg behind them, knees bent, ready to go up. That leg comes through with
  // the hit and not before; only at the net, or waiting for the answer to a drop or a smash, is it in front.
  const high1 = rally && game.hitter !== p.index && !sw && !air && !lunging ? game.intercept(p) : null,
    was1 = !!m.loaded;
  m.loaded =
    !!high1 &&
    game.traj === m.seen &&
    !m.fast &&
    !(p.way?.back && p.way.traj === game.traj) &&
    !(now - (p.splitAt ?? -9) < 0.1) &&
    high1.pt.y > (was1 ? 1.7 : 1.85) &&
    high1.z * s > (was1 ? 2.3 : 2.6) &&
    Math.hypot(high1.x - p.x, high1.z - p.z) < (was1 ? 1.3 : 0.9);
  const loaded = m.loaded;
  // Which stroke is coming, so the body can prepare for it: as soon as it is clear where the shuttle will be met, not only once the swing is asked for.
  const meets_ = rally && game.hitter !== p.index && !sw ? game.contact(p) : null,
    // Under a high one they mean to hit it up there, also while the nearest point they could reach from where they stand happens to be a low one.
    next = loaded && meets_ && meets_.pt.y < 1.75 && meets_.t - now > 0.1 && high1.t > now ? null : meets_,
    left = next ? next.t - now : 9,
    // Held long before that: they make ready for where they are going to meet it, not for the shot they played last.
    plan = !next && !sw && rally && (p.key || loaded) && game.hitter !== p.index ? game.intercept(p) : null,
    then = next ? game.ahead(p, left) : plan && { x: plan.x, y: 0, z: plan.z }, // where they will be by then
    spot = sw?.pt ?? (left < 0 ? sh : next?.pt); // once the best moment is past they meet it where it is
  const goal = spot ?? plan?.pt;
  if (sw?.stroke) m.stroke = sw.stroke;
  else if (next || plan) {
    const name = game.stroke(p, goal, then);
    if (name !== m.maybe) {
      m.maybe = name;
      m.maybeAt = now;
    }
    if (!m.stroke || now - m.maybeAt > 0.06 || now < m.maybeAt) m.stroke = name; // no dithering between two
  }
  if (sw && !sw.stroke) m.stroke = 'forehand';
  // Somebody has hit it hard at them: they stay low and square to the net, and all they do with the racket is hold it in the way.
  if (game.traj !== m.seen) {
    m.seen = game.traj;
    if (game.hitter !== p.index) m.fast = rally && /mash|kill|drive|push/i.test(game.last?.name ?? '');
  }
  // Net play is the shuttle met close to the net (nearer still for a high one), and late is a low one met behind them or deep in the back court. Both
  // hold on a little past their edge, so nobody changes their mind twice. A smash is blocked, not tapped, unless they are right on top of the net.
  if (goal) {
    const far = goal.z * s;
    m.net = far < (m.net ? 2.8 : 2.5) - (m.fast ? 0.6 : 0) && (goal.y < 1.75 || far < (m.net ? 2.2 : 2));
    if (!sw) m.late = (goal.z - then.z) * s > (m.late ? 0.05 : 0.15) || far > (m.late ? 4.3 : 4.5);
  }
  const guarding = rally && m.fast && p.z * s > 2.1 && p.z * s < 5.2,
    mine = game.hitter === p.index;
  if (goal && !mine) m.block = !!spot && guarding && !m.net && spot.y < 1.75 && spot.z * s < 4.8;
  const stroke = m.stroke ?? 'forehand',
    block = !!m.block && !m.net && !!(next || sw?.stroke),
    net = !!m.net && !sw?.serve,
    beaten = stroke === 'high backhand', // in the backhand corner, late: a drive the other way round, from a lunge with the back to the net
    high = !net && !beaten && stroke !== 'backhand' && (stroke !== 'forehand' || (goal ?? sh).y > 1.75),
    back = stroke === 'backhand' || stroke === 'high backhand';
  if (p.pending?.key) m.shot = p.pending.key;
  else if (p.key) m.shot = p.key;
  else if (sw?.stroke && game.hitter === p.index && game.last?.player === p.index) m.shot = shotOf(game.last.name); // the computer makes up its mind as it strikes
  // Off their feet to reach it: a lunge or a dive, or one sharp step to a smash.
  const speed0 = Math.hypot(p.vx, p.vz),
    jab = !lunging && !air && p.step?.reflex && Math.abs(p.step.x) > 0.6 ? p.step : null,
    // A high backhand is always met on a long last step of the racket leg, also by somebody who got there without having to lunge.
    planted =
      !lunging &&
      !air &&
      !jab &&
      rally &&
      !guarding &&
      m.stroke === 'high backhand' &&
      (sw ? sw.stroke === m.stroke && t < (speed0 > 1.2 ? 0.14 : 0.36) : !!p.key && !!next && left < PLANT);
  if (!planted) m.plant = null;
  else if (!m.plant) {
    // on along the way they were running, or else back and out to that side
    const run = m.heading && now - m.headed < 0.5 ? m.heading.clone() : V(-0.75 * s, 0, 0.65 * s);
    if (run.x * s > -0.35) run.x = -0.35 * s;
    m.plant = { at: now, ...run.normalize() };
  }
  const thrust = lunging || jab || m.plant,
    dirT = lunging ? p.lungeDir : (jab ?? m.plant),
    // how far through that step they are
    stepped = () =>
      m.plant ? (now - m.plant.at) / PLANT : p.step && (kind === 'lunge' || jab) ? (now - p.step.t0) / p.step.T : 1;
  if (thrust) {
    const id = lunging ? p.lungeUntil : jab ? -jab.t0 : -1e6 - m.plant.at;
    if (!(Math.abs(id - (m.lungeAt ?? 1e9)) < 0.1)) {
      m.lungeAt = id;
      const len = p.step?.len ?? 1,
        square = m.net ? len < CLOSE && dirT.z * s > 0 : guarding && !mine; // a small step back from the net is a hop too
      m.legs = legWork(dirT.x, dirT.z, s, len, back, diving, square);
      m.feet?.forEach(f => {
        f.from.copy(f.pos);
        f.set = false;
      });
    }
  }
  // From one lunge straight into another the hips swing round; they do not jump there.
  m.hips = thrust && (m.reach ?? 0) > 0.2 ? m.hips + (m.legs.hips - m.hips) * damp(24, dt) : (m.legs?.hips ?? 0);
  if (sw && m.swungAt !== sw.at) {
    m.swungAt = sw.at;
    m.count = (m.count ?? 0) + 1;
  }
  // Before the hit every shot looks alike; only the finish gives it away.
  // Something at the waist or above is met with the racket coming round, something lower with the racket swinging under it, a drive and a lift alike.
  if (goal) m.round = goal.y > (m.round ? 0.95 : 1.05);
  const how_ = kind =>
      strokeOf(
        entry(stroke, kind, high, net ? 'net' : block && !m.late ? 'block' : null),
        p.play,
        ((m.count ?? 0) * 0.618) % 1,
        sw ? ease(((sw.at - sw.from) / 0.45 - 0.75) / 0.25) : 0, // only a swing held nearly all the way makes a big lift
        !!m.late && !net && !high && !beaten,
      ),
    before = how_(high ? 'smash' : m.round ? 'drive' : 'clear'),
    act = !sw
      ? before
      : high || net || block
        ? how_(m.shot)
        : m.shot === 'drop'
          ? how_('drop')
          : { ...how_(m.shot), load: before.load, lag: before.lag, pre: before.pre };
  const held = act.near > 0.8, // the racket waits in front for it
    steady = act.slow > 1.5 || beaten, // no hurry in the shoulders
    setting = !sw && rally && (!!p.key || loaded || left < (net || block ? 0.95 : 0.62 * how.early)); // racket on its way back, or at the net on its way out
  const ease0 = (key, to, rate) => (m[key] = (m[key] ?? to) + (to - (m[key] ?? to)) * damp(rate, dt));
  if (sw) m.soft = true; // back to ready without a jerk
  const settling = m.soft && !sw && !!p.swing && now - p.swing.at < 1;
  // Between points they stroll about, turned the way they are going, racket hanging. Before a serve the receiver is as ready as in a rally.
  m.calm = game.phase === 'serve'; // nothing to hurry for: feet are set without haste
  const relaxed = game.phase === 'point' && now - game.phaseAt > 0.35 && !lunging && !air && !sw,
    serving = game.phase === 'serve' && game.server === p.index,
    live = rally || (game.phase === 'serve' && !serving),
    calm = ease0('calm_', relaxed ? 1 : 0, 9); // how much of an ordinary walk there is in it
  const rest = game.phase === 'point' ? game.rest : null,
    holds = !!rest && rest.owner === p.index && /^(pick|held|wind)$/.test(rest.stage),
    stoopU = holds && rest.stage === 'pick' ? (now - rest.at) / 0.62 : 0,
    stoop = ease0('stoop', stoopU > 0 ? ease(stoopU / 0.32) * (1 - ease((stoopU - 0.5) / 0.45)) : 0, 24);
  const served = sw?.serve,
    wind = serving && p.key ? now - p.keyAt : -1,
    fore = serving && p.key ? p.fore : served === 'fore' ? 1 : 0;
  const vel = V(p.vx, 0, p.vz),
    speed = vel.length(),
    moving = (m.moved = speed > (m.moved ? 0.22 : 0.5)),
    retreat = p.vz * s > 0.8,
    dash = !!p.step?.dash;

  // Two ways of going back. 'ease': home from the net, or a small adjustment, while waiting to see what comes: racket foot still in front, facing the
  // net, in small shuffles. 'turn': really on the way to the back: side-on, with the racket foot behind and leading all the way.
  const hitting = sw && t > -0.02 && t < 0.3,
    backing =
      live && !air && !lunging && !hitting && p.vz * s > (m.way ? 0.25 : 0.45) && p.vz * s > Math.abs(p.vx) * 0.5,
    depth = p.z * s,
    was = m.way;
  if (!backing) m.way = null;
  else if (m.way !== 'turn' || m.wayFor !== game.traj) {
    const goal = mine || !rally ? null : game.intercept(p),
      deep = goal ? (goal.z - p.z) * s : 0,
      landed = !(now - (p.splitAt ?? -9) < 0.1); // nobody turns before the split step is down
    m.way =
      landed && (depth > (mine ? 4.1 : 4.6) || (!mine && (deep > 0.6 || (!goal && p.vz * s > 1.2)))) ? 'turn' : 'ease';
    m.wayFor = game.traj;
    // It starts with a hop, off the racket leg in front: both feet leave the floor and the hips swing round until that leg is behind.
    if (m.way === 'turn' && was !== 'turn' && m.feet && !(Math.abs(now - (m.pivotAt ?? -9)) < 0.45)) {
      if (flat(m.feet[1].pos).sub(flat(m.feet[0].pos)).dot(fwd0) > -0.1) {
        m.pivotAt = now;
        m.pivotBig = deep > 1 && depth < 4.9 ? 1 : 0.5;
        m.pivotFrom = m.feet.map(f => flat(f.pos).sub(m.stood ?? V(p.x, 0, p.z)));
      }
    }
  }
  if (loaded) {
    if (m.way === 'ease') m.way = null;
    // caught with that leg in front: round with a small hop, if there is still time for one
    if (
      m.feet &&
      high1.t - now > 0.35 &&
      !(Math.abs(now - (m.pivotAt ?? -9)) < 0.45) &&
      flat(m.feet[1].pos).sub(flat(m.feet[0].pos)).dot(fwd0) > -0.1
    ) {
      m.pivotAt = now;
      m.pivotBig = 0.5;
      m.pivotFrom = m.feet.map(f => flat(f.pos).sub(m.stood ?? V(p.x, 0, p.z)));
    }
  }
  // To a high one on the backhand that they cannot get round: no hop. They turn that way at once, the racket leg steps across, the feet shuffle on
  // after each other in quick small steps, and it ends in a lunge on the racket leg with the back to the net.
  const rear =
      rally &&
      !mine &&
      !guarding &&
      !!p.way?.back &&
      p.way.traj === game.traj &&
      !m.net &&
      !(now - (p.splitAt ?? -9) < 0.1),
    crosses =
      rear && !air && !hitting && speed > 0.45 && p.vz * s > -0.3 && p.vx * s < 0.6 && (p.vz * s > 0.45 || depth > 4.1);
  if (crosses) {
    if (!m.crosses) m.across = 1; // with this foot first
    m.way = m.wayFor = null;
    m.headed = now;
    m.heading = (m.heading && m.crosses ? m.heading : flat(vel).normalize()).lerp(flat(vel).normalize(), damp(10, dt));
  }
  m.crosses = crosses;
  const crossing = ease0('crossing', crosses ? 1 : 0, crosses ? 16 : 9),
    crossTurn = m.heading
      ? within(wrap(Math.atan2(-m.heading.dot(right0), m.heading.dot(fwd0)) || Math.PI), 1.2, 2.3)
      : 1.8;
  const backs = m.way === 'turn',
    behind = backs || loaded, // the racket leg, that is
    easing = m.way === 'ease';
  const spin = behind && now >= m.pivotAt && now < m.pivotAt + HOP ? (now - m.pivotAt) / HOP : 1, // how far through the hop
    hop = spin < 1 ? Math.sin(spin * Math.PI) * m.pivotBig : 0,
    going = ease0('going_', behind ? 1 : 0, spin < 1 ? 20 : 13),
    eased = ease0('eased', easing ? 1 : 0, 13);
  const run = ease0('run', live && !air && !lunging && -p.vz * s > 2.7 && -p.vz * s > Math.abs(p.vx) * 1.2 ? 1 : 0, 9),
    sprint = ease0('sprint', run > 0.05 && p.rushFor === game.traj && !lunging && !air ? 1 : 0, 14),
    hopT = now - p.splitAt,
    hopping = live && !air && hopT >= 0 && hopT < 0.17; // a proper run to the net; a split step, moving or not
  // Stance, from match footage: racket foot well forward with the racket up, or feet wide and level, sat low with the racket down in front.
  const waiting = live && !p.key && !sw && !lunging && !air && !loaded,
    long = ease0('long', p.stance === 'long' ? 1 : 0, 13),
    guard = ease0('guard', waiting && p.stance === 'square' && !moving ? 1 : 0, 11);
  // Shoulders: side-on for a forehand, back to the net for a backhand, uncoiling through the hit.
  let turn = waiting && !moving ? long * 0.85 : 0; // side-on or square to the net, plain to see from behind
  if (relaxed) turn = p.face;
  else if (wind >= 0) turn = lerp(0.42, wind < DROP ? -0.95 : lerp(-0.95, -0.05, ease((wind - DROP) / 0.22)), fore);
  else if (serving) turn = -0.25 + p.face;
  if ((setting || (retreat && game.hitter !== p.index)) && rally) turn = act.coil * (p.key || left < 0.3 ? 1 : 0.8);
  if (backs && !p.key && (turn > -0.5 || game.hitter === p.index) && left > 0.32) turn = -0.6; // looking over the front shoulder until the shot is clear
  if (easing && !setting && !sw && !p.key) turn = long * 0.6; // as they stand
  if (crosses) turn = within(crossTurn - 0.15, 1.2, 1.8);
  // The shoulders go first: they are already coming round while the arm still lags.
  const swinging = rally && (sw ? !served && t < 0.2 : !!p.key && left < 0.2); // from here on it all belongs to one swing
  if (swinging && !sw) turn = lerp(act.coil, act.through, 0.6 * ease((0.2 - left) / 0.2));
  if (sw)
    turn = lerp(lerp(act.coil, act.through, ease((t + 0.2) / 0.22)), act.after ?? act.through, ease((t - 0.06) / 0.32));
  if (served) turn = served === 'fore' ? (t < 0.05 ? 0.1 : 0.6) : 0.3;
  if (thrust) turn = within(turn, m.hips - (m.legs.cross ? 0.6 : 0.95), m.hips + 0.95); // a waist only turns so far
  if (relaxed || Math.abs(m.turn ?? 0) > 2.3)
    m.turn = turn + Math.atan2(Math.sin((m.turn ?? 0) - turn), Math.cos((m.turn ?? 0) - turn)); // the short way round
  const was_ = m.turn ?? null;
  m.turn =
    (m.turn ?? 0) +
    (turn - (m.turn ?? 0)) * damp(steady ? 9 : swinging ? 24 : sw ? (t < 0.4 ? 18 : 9) : settling ? 6 : 11, dt);
  if (thrust) m.turn += (within(m.turn, m.hips - 1.15, m.hips + 1.15) - m.turn) * damp(30, dt); // quickly, but never all at once
  // Nobody spins like a top. Only the hit itself is quicker.
  if (was_ !== null && !(sw && t < 0.35)) {
    const most = SPIN * (leaving ? 0.65 : thrust || swinging ? 1.5 : 1) * dt;
    m.turn = was_ + within(m.turn - was_, -most, most);
  }
  const twist = ease0('stride_', lunging || sw || air ? 0 : 1, 20) * (m.gait ?? 0) * lerp(0.55, 0.24, calm),
    face = m.turn + twist; // shoulders swing against the legs
  const c = Math.cos(face),
    n = Math.sin(face),
    open = ease0(
      'open',
      (retreat && Math.abs(turn) > 0.6) || (waiting && !moving) || easing || relaxed ? 0.95 : 0.65,
      12,
    ),
    hips0 = m.turn * open - twist * 0.5,
    reach = ease0('reach', thrust ? 1 : 0, thrust ? 26 : 9),
    hipTurn = lerp(
      lerp(
        lerp(hips0, Math.max(Math.min(hips0, -1.2), m.turn - 1.15), going),
        within(crossTurn, m.turn - 1, m.turn + 0.6),
        crossing,
      ),
      m.hips,
      reach,
    ),
    hc = Math.cos(hipTurn),
    hn = Math.sin(hipTurn); // going back, the hips turn right round with the shoulders
  const fwd = fwd0.clone().multiplyScalar(c).addScaledVector(right0, -n),
    right = right0.clone().multiplyScalar(c).addScaledVector(fwd0, n);
  const hipFwd = fwd0.clone().multiplyScalar(hc).addScaledVector(right0, -hn),
    hipRight = right0.clone().multiplyScalar(hc).addScaledVector(fwd0, hn);

  const ease1 = (key, to, rate) => (m[key] = (m[key] ?? to) + (to - (m[key] ?? to)) * damp(rate, dt));
  const over = game.phase === 'over' || (game.phase === 'point' && now - game.phaseAt < 1.5 && !moving && !holds),
    won = over && game.wonBy === p.index,
    since = over ? now - game.phaseAt : 0,
    mood = ease1('mood', over && since > 0.25 ? 1 : 0, 7);
  const load = ease1('load', game.loading?.(p) ?? 0, 14); // knees bent for a big jump: the other side can see it coming
  const low = ease1(
      'low',
      diving
        ? 0.5
        : lunging // as deep as the shuttle is low, and up again as soon as it is gone
          ? lerp(0.38, 0.2, within(((goal ?? sh).y - 0.55) / 0.75, 0, 1)) * (sw && t > 0.08 ? 0.6 : 1)
          : jab
            ? sw && t > 0.08
              ? 0.17
              : 0.25
            : m.plant
              ? sw && t > 0.1
                ? 0.2
                : 0.3
              : air
                ? 0.03
                : (setting || (sw && t < 0.3)) && !high
                  ? 0.13 + act.crouch + how.sit
                  : relaxed
                    ? moving
                      ? 0.045
                      : game.atEase
                        ? -0.03 // to be looked at, on nearly straight legs
                        : 0.035
                    : loaded
                      ? 0.15 + 0.08 * within(1.3 - (high1.t - now), 0, 1) + how.sit // deeper as it comes down
                      : moving
                        ? 0.14
                        : live
                          ? 0.13 + guard * 0.11 + how.sit
                          : over && !won
                            ? 0.07
                            : 0.04,
      thrust ? 12 : 9,
    ),
    dive = ease1('dive', diving ? 1 : 0, diving ? 10 : 6);
  // Round the head they jump off the racket leg as they hit, and change legs in the air.
  const round = stroke === 'round the head' && rally && !air && !thrust && !!m.feet;
  if (round && !(now - m.swapAt < 0.6 && now >= m.swapAt) && ((p.key && left < 0.06) || (sw && t >= 0 && t < 0.03))) {
    m.swapAt = now;
    m.feet.forEach(f => f.from.copy(f.pos));
  }
  const swap = !air && !thrust && now >= m.swapAt && now < m.swapAt + SWAP ? (now - m.swapAt) / SWAP : 1;
  m.sway = (m.sway ?? V()).lerp(vel, damp(9, dt)); // the body leans into a move and out of a stop
  const split = hopT > 0 && hopT < 0.13 ? Math.sin((hopT / 0.13) * Math.PI) : 0,
    set = hopT > 0.03 && hopT < 0.4 ? 1 : 0, // off the floor as they strike, down again an eighth of a second later
    puff = 1 - p.stamina,
    // breathing keeps its own time: worked out from the match clock, it would race whenever they got their breath back
    breath = (m.breath = (m.breath ?? s) + dt * (3.4 + puff * 5)),
    idle = Math.sin(breath) * (0.008 + puff * 0.02) * ease1('still', moving || air ? 0 : 1, 8);
  // The body has weight: it follows the player's position through a short spring, and leans into speeding up and braking.
  const aim = V(p.x + p.vx * 0.04, 0, p.z + p.vz * 0.04);
  m.root = !m.root || m.root.distanceTo(aim) > 1 ? aim : m.root.lerp(aim, damp(24, dt));
  const push = vel
    .clone()
    .sub(m.was ?? vel)
    .divideScalar(Math.max(dt, 1e-3))
    .clampLength(0, 45);
  m.was = vel.clone();
  m.pushed = (m.pushed ?? V()).lerp(push, damp(20, dt));
  m.push = (m.push ?? V()).lerp(m.pushed, damp(16, dt)); // in two steps: a body takes a moment to start leaning, too
  // Nobody hits from on top of the shuttle: a long arm and a racket take room, and the arm is nearly straight as they meet it (about 145 degrees, the same
  // as in the recorded strokes). Where the match has them standing closer than that, the body gives way.
  const room = V();
  if (spot && !high && !diving && !served && (setting || (sw && t < (net ? 0.45 : 0.3)))) {
    const o = then ?? p,
      k = Math.sin(act.through),
      far = net ? 1.06 : block ? 1.04 : beaten ? 1.1 : 0.99,
      down = spot.y - (1.36 - low),
      wide = Math.sqrt(Math.max(0.25, far * far - down * down)),
      gap = V(spot.x - o.x, 0, spot.z - o.z)
        .addScaledVector(right0, -0.2 * Math.cos(act.through))
        .addScaledVector(fwd0, -0.2 * k - 0.05),
      side = back ? -1 : 1,
      // where it should be, seen from the shoulder: in front at the net, in front and to the side for a drive, well out to the side for a block
      best = gap
        .clone()
        .normalize()
        .addScaledVector(right0, side * (net ? 0.15 : block ? (side > 0 ? 1.5 : 0.9) : beaten ? 1.2 : 0.6))
        .addScaledVector(fwd0, net ? 1 : block ? 0.45 : beaten ? 0 : 0.6)
        .setLength(Math.max(wide, gap.length())),
      most = net ? 0.65 : 0.6;
    room
      .copy(gap)
      .sub(best)
      .multiplyScalar(ease((wide + 0.15 - gap.length()) / 0.15))
      .clampLength(0, most);
  }
  m.room ??= V();
  m.room.lerp(room, damp(room.lengthSq() >= m.room.lengthSq() ? (block ? 18 : 11) : 4, dt));
  const root = (m.stood = m.root.clone().add(m.room)),
    hip = root
      .clone()
      .addScaledVector(
        up,
        0.93 -
          low -
          load * 0.26 +
          p.y +
          split * 0.19 +
          hop * 0.17 +
          Math.sin(swap * Math.PI) * 0.08 +
          idle +
          (m.bounce ?? 0) +
          ease1('weight', moving && !air ? 1 : 0, 14) * ((m.rise ?? 0) - Math.min(0.07, m.push.length() * 0.0035)),
      );
  const arch = ease1('arch', high && setting ? act.arch * (p.key ? 1 : 0.6) : 0, sw ? 24 : 9),
    bow = ease1('bow', sw && high && t > 0 && t < 0.4 ? act.bow : 0, 12);
  const front = relaxed ? fwd : fwd0; // forwards for the body: the net, or wherever they are walking
  hip.y -= stoop * 0.36;
  const shiftTo = ease1(
    'shift',
    wind >= 0 ? lerp(0.03, lerp(-0.1, 0.1, ease((wind - DROP) / 0.2)), fore) : served === 'fore' ? 0.17 : 0,
    13,
  );
  hip.addScaledVector(fwd0, shiftTo); // weight goes from the back foot to the front one
  const away = ease1('away', m.plant || crosses ? 1 : 0, 12); // with the back to the net nobody bends towards it
  const lean = front
    .clone()
    .multiplyScalar(
      lerp(0.07, 0.015, calm) +
        run * 0.13 +
        sprint * 0.12 +
        low * lerp(0.45, 0.12, ease1('brace', guarding || (block && sw) ? 1 : 0, 14)) * (1 - 1.5 * away) -
        arch * (air ? 0.27 : 0.18) +
        bow * (air ? 0.26 : 0.18),
    )
    .addScaledVector(m.sway, dash ? 0.045 : 0.026);
  lean.addScaledVector(m.push, air ? 0 : 0.0075 * lerp(1, 0.45, ease1('upright', sw && t < 0.45 ? 1 : 0, 14))); // the back stays straight in a stroke, and just after it
  // Under one they take round the head they stand nearly upright, and bend over to it only as they hit.
  lean.addScaledVector(
    right0,
    ease1(
      'tilt',
      sw && t < 0.35 ? act.tilt : setting ? act.tilt * (round && !(p.key && left < 0.13) ? 0.3 : 1) : 0,
      12,
    ),
  );
  lean.addScaledVector(fwd0, mood * (won ? -0.03 : 0.13) + (moving ? 0 : puff * puff * 0.12));
  if (load > 0.01) lean.addScaledVector(fwd0, load * 0.1);
  if (lunging) (m.into ??= V()).set(p.lungeDir.x, 0, p.lungeDir.z);
  m.reachOut = (m.reachOut ?? 0) + ((lunging ? 0.1 : 0) - (m.reachOut ?? 0)) * damp(12, dt);
  if (m.into) lean.addScaledVector(m.into, m.reachOut);
  // Knocked back by a smash they only just kept out: hips and shoulders give, and the racket is driven back and shivers.
  const since0 = p.jarred ? now - p.jarred.at : 9,
    jar = since0 >= 0 && since0 < 0.5 ? p.jarred.by * Math.min(1, since0 / 0.05) * (1 - since0 / 0.5) ** 1.5 : 0;
  hip.addScaledVector(fwd0, -0.2 * jar);
  lean.addScaledVector(fwd0, -0.34 * jar);
  let chest = hip.clone().addScaledVector(up, 0.47).add(lean);
  if (stoop > 0.01) chest.lerp(hip.clone().addScaledVector(fwd, 0.4).addScaledVector(up, 0.27), stoop);
  const dirD = dirT ? V(dirT.x, 0, dirT.z) : m.legs ? V(m.legs.x, 0, m.legs.z) : fwd0;
  if (dive > 0.01) {
    hip.lerp(root.clone().addScaledVector(up, 0.27), dive);
    chest = chest.lerp(hip.clone().addScaledVector(dirD, 0.46).addScaledVector(up, 0.13), dive);
  }
  // At full stretch the whole body goes after it: shoulders first, hips following, so the strings get there.
  {
    const to = sw ? (sw.serve ? null : sw.pt) : p.key && left < 0.16 ? next?.pt : null,
      when = Math.abs(sw ? t - LATE : left),
      near = to ? ease(1.12 - when / 0.17) : 0;
    m.give ??= V();
    const need = V();
    if (to && near > 0) {
      need.set(to.x, to.y, to.z).sub(chest).addScaledVector(right, -0.2);
      const far = need.length();
      need.multiplyScalar((Math.max(0, Math.min(0.62, far - 1.1)) / (far || 1)) * near);
    }
    m.give.lerp(need, sw && Math.abs(t - LATE) < 0.02 ? 1 : damp(26, dt));
    chest.add(m.give);
    hip.addScaledVector(m.give, 0.72);
    hip.y = Math.max(0.25, Math.min(hip.y, 0.98 + p.y));
  }
  const head = chest
    .clone()
    .addScaledVector(up, 0.3 - dive * 0.12 - (won ? 0 : mood * 0.03))
    .addScaledVector(front, lerp(-0.005, 0.01, calm) * (1 - dive) + stoop * 0.1)
    .addScaledVector(up, stoop * -0.07)
    .addScaledVector(dirD, dive * 0.2);
  // Long legs, short waist: the hips sit further up the back. Everything above the waist, and so every hit, stays exactly where it was.
  hip.lerp(chest, 0.21);
  m.sink = [0, 1].map(i => {
    const to = moving && !air && m.feet ? (m.feet[i].t < 1 ? -0.022 : 0.012) : 0;
    return relaxed ? lerp(m.sink?.[i] ?? 0, to * 0.4, damp(12, dt)) : to; // walking, the hips stay almost level
  });
  const hips = [-0.085, 0.085].map((k, i) => hip.clone().addScaledVector(hipRight, k).addScaledVector(up, m.sink[i])),
    shoulders = [-0.2, 0.2].map(k => chest.clone().addScaledVector(right, k));

  // Feet
  // Waiting feet are about half a body height apart, side to side or front to back.
  const spread = ease0('spread', waiting && (!moving || hopping) ? 0.39 + set * 0.08 : 0, 16),
    still = Math.min(1, spread / 0.39),
    wide = lerp(
      lerp((0.19 + low * 0.55 + load * 0.06) * (1 - run * 0.55), moving ? 0.06 : 0.13, calm), // nobody walks with their feet apart
      lerp(spread, 0.1, long),
      still,
    ),
    ahead = lerp(
      ease0(
        'stride',
        stoop > 0.3
          ? -0.3
          : wind >= 0 || served
            ? lerp(0.17, -0.2, fore)
            : serving
              ? -0.12
              : high && p.key
                ? -0.05
                : 0.04,
        10,
      ),
      long * spread * 0.95,
      still,
    );
  const homes = [-1, 1].map(k =>
    root
      .clone()
      .addScaledVector(lerp3(hipRight, right0, still), k * wide)
      .addScaledVector(front, k * ahead),
  );
  if (eased > 0.01)
    homes.forEach((h, i) =>
      h.lerp(
        root
          .clone()
          .addScaledVector(fwd0, (i ? 1 : -1) * lerp(0.13, 0.27, long))
          .addScaledVector(right0, (i ? 1 : -1) * lerp(0.24, 0.12, long)),
        eased,
      ),
    );
  if (going > 0.01) {
    const dir = fwd0.clone().multiplyScalar(-0.7);
    const along = ease0('along', backs ? 1 : 0, 10); // small steps under the shuttle do not turn them
    if (speed > 0.3) dir.addScaledVector(vel, (0.6 / speed) * along);
    dir.normalize();
    homes.forEach((h, i) =>
      h.lerp(
        root
          .clone()
          .addScaledVector(dir, i ? 0.32 : -0.24)
          .addScaledVector(right0, i ? 0.07 : -0.07),
        going,
      ),
    );
  }
  if (crossing > 0.01)
    homes.forEach((h, i) =>
      h.lerp(
        root
          .clone()
          .addScaledVector(m.heading ?? fwd0, i ? 0.2 : -0.2)
          .addScaledVector(hipRight, i ? 0.08 : -0.08),
        crossing,
      ),
    ); // the racket leg leads and the other one closes up to it
  // Low shots away from the body: the racket foot steps out to them, even without a lunge.
  m.step = ease0(
    'step',
    !high && !beaten && !thrust && !serving && !served && (setting || (sw && t < 0.3)) ? 1 : 0,
    12,
  );
  if (m.step > 0.02) {
    const to = sw?.pt ?? next?.pt;
    if (to) {
      (m.stepTo ??= V()).set(to.x - root.x, 0, to.z - root.z);
      const r = m.stepTo.dot(right0),
        f = m.stepTo.dot(fwd0);
      m.stepFoot = r < -0.1 && Math.abs(f) < Math.abs(r) * 1.3 ? 0 : 1; // out to the side with the foot on that side: the feet never cross
      m.stepTo.clampLength(0, Math.abs(r) > Math.abs(f) ? 0.42 : 0.34);
    }
    if (m.stepTo) homes[m.stepFoot].addScaledVector(m.stepTo, m.step);
  }
  let feet;
  if (air) {
    // scissor: racket leg kicks back on the way up and swings through on the way down
    const swap = ease1('scissor', sw && t > -0.02 ? 1 : -1, 13),
      spread =
        (stroke === 'jump forehand' || stroke === 'round the head' || kind === 'jump' ? 0.34 : 0.14) +
        (p.lift ?? 0) * 0.12;
    feet = [-1, 1].map((k, i) => {
      const q = root
        .clone()
        .addScaledVector(hipRight, k * 0.13)
        .addScaledVector(fwd0, k * swap * spread)
        .addScaledVector(up, p.y + 0.07 + (k * swap < 0 ? 0.3 : 0.04));
      const f = m.feet?.[i];
      if (f) {
        f.pos.lerp(flat(q), damp(20, dt));
        f.t = 1;
        q.x = f.pos.x;
        q.z = f.pos.z;
      }
      return q;
    });
    m.wasAir = true;
    m.shove = null;
  } else {
    if (m.wasAir) {
      m.wasAir = false;
      m.bounceV = -1.5;
      m.scissor = -1;
    }
    const off = p.step && kind !== 'lunge' && !jab && !m.plant; // already on the way back: the foot that landed stays where it is until it is lifted
    if (!thrust && (spin < 1 || split > 0)) m.shove = null;
    if (thrust && m.legs.hop && m.feet) {
      m.shove = null;
      // both feet leave and land one just after the other, and neither comes near the other
      const { lead } = m.legs,
        u = p.step && (kind === 'lunge' || jab) ? (now - p.step.t0) / p.step.T : 1,
        end = game.ahead(p, 1);
      feet = m.feet.map((f, i) => {
        const k = ease((u - (i === lead ? 0 : 0.2)) / 0.8);
        if (!off)
          f.pos.lerpVectors(
            f.from,
            V(end.x, 0, end.z)
              .addScaledVector(right0, i ? 0.36 : -0.36)
              .addScaledVector(fwd0, i ? 0.05 : -0.05)
              .add(m.room),
            k,
          );
        f.t = 1;
        return f.pos.clone().setY(0.07 + Math.sin(k * Math.PI) * 0.09);
      });
    } else if (thrust && !diving && m.feet) {
      // one foot reaches long, the other one pushes and is dragged after it
      const { lead, cross } = m.legs,
        deep = Math.abs(m.legs.toe) > 2.2,
        end = game.ahead(p, 1),
        u = Math.min(1, stepped() * 1.25),
        A = m.feet[lead],
        B = m.feet[1 - lead];
      if (!off && !A.set)
        A.pos
          .lerpVectors(
            A.from,
            V(end.x, 0, end.z)
              .add(m.room)
              .addScaledVector(dirD, jab ? 0.46 : m.plant ? 0.6 : 0.62)
              .addScaledVector(hipRight, (lead ? 1 : -1) * (cross ? 0.1 : 0.06)),
            ease(u),
          )
          // round in front of the other leg, or on the way back round outside it
          .addScaledVector(cross ? hipFwd : hipRight, cross || deep ? Math.sin(ease(u) * Math.PI) * 0.24 : 0);
      if (m.plant && !A.set) {
        // the other foot comes down a little behind the body, for a stance they can push out of
        const to = root.clone().addScaledVector(dirD, -0.3).addScaledVector(hipRight, -0.12);
        if (B.from.clone().sub(to).dot(dirD) > 0) B.pos.lerpVectors(B.from, to, ease(u * 1.2));
      }
      A.set = u >= 1; // down: it stays there, wherever they go next
      A.t = B.t = 1;
      m.shove = jab ? null : { foot: lead, drawn: deep, deep }; // back to the net: the other foot is on the way home already, and they turn on it
      // The shuttle is gone: the back foot slides in under the body, to push up from.
      if (lunging && !deep && !(p.step && kind === 'lunge') && (mine || !rally)) {
        const under = flat(A.pos)
            .addScaledVector(dirD, -0.55)
            .addScaledVector(hipRight, (lead ? -1 : 1) * 0.16),
          gap = under.sub(flat(B.pos));
        gap.addScaledVector(dirD, Math.min(0, -gap.dot(dirD)) * (gap.dot(dirD) < 0 ? 1 : 0)); // in, never out
        B.pos.addScaledVector(gap, damp(9, dt));
      }
      const pull = flat(B.pos).sub(root);
      const out = pull.dot(hipRight) * (lead ? -1 : 1), // caught on the wrong side of the body: it hops across to its own
        least = cross ? -0.2 : 0.06;
      if (out < least && (cross || Math.abs(pull.dot(hipFwd)) < 0.3))
        B.pos.addScaledVector(hipRight, (lead ? -1 : 1) * (least - out) * damp(16, dt));
      if (pull.length() > 0.7) B.pos.copy(root).addScaledVector(pull.normalize(), 0.7);
      feet = m.feet.map(q => q.pos.clone().setY(0.07 + Math.sin(u * Math.PI) * (q === A ? 0.1 : m.plant ? 0.04 : 0)));
    } else if (swap < 1 && m.feet) {
      // the scissors: off the racket leg, round in the air, down on the other one out to the side and behind, and the racket leg is already on its way home
      const e = ease(swap);
      feet = m.feet.map((f, i) => {
        f.pos.lerpVectors(
          f.from,
          flat(root)
            .addScaledVector(right0, i ? 0.1 : -0.36)
            .addScaledVector(fwd0, i ? 0.32 : -0.3),
          e,
        );
        f.t = 1;
        return f.pos.clone().setY(0.07 + Math.sin(swap * Math.PI) * (i ? 0.24 : 0.15));
      });
      m.hopped = true;
    } else if (spin < 1 && m.feet) {
      // the feet swing round each other in the air, the racket foot high and wide
      const e = ease(spin * 1.1),
        rise = Math.sin(spin * Math.PI) * m.pivotBig;
      feet = m.feet.map((f, i) => {
        f.pos
          .copy(root)
          .add(mix(m.pivotFrom[i], flat(homes[i]).sub(flat(root)), e))
          .addScaledVector(right0, (i ? 0.2 : -0.07) * Math.sin(e * Math.PI));
        f.t = 1;
        return f.pos.clone().setY(0.07 + rise * (i ? 0.27 : 0.15));
      });
      m.hopped = true;
    } else if (split > 0 && m.feet) {
      // both feet off the floor at once, spreading to land
      m.feet.forEach((f, i) => {
        f.pos.lerp(homes[i], damp(26, dt));
        f.t = 1;
      });
      feet = m.feet.map(f => f.pos.clone().setY(0.07 + split * 0.2));
      m.hopped = true;
    } else {
      if (m.hopped) {
        m.hopped = false;
        m.bounceV = -1.5;
      }
      // to a low one on the backhand they shuffle as well: step and close, the free foot first, and only the last step is a long one
      const aside =
        rally && !mine && !net && m.stroke === 'backhand' && p.vx * s < -0.4 && Math.abs(p.vx) > Math.abs(p.vz) * 0.7;
      // to the side of a smash they go step and close, the foot on that side leading: the legs never pass each other
      feet = placeFeet(
        m,
        dt,
        homes,
        vel,
        moving,
        run,
        backs || crosses
          ? 1
          : easing
            ? 0
            : aside
              ? 0
              : loaded && Math.abs(p.vz) > 0.3
                ? p.vz * s > 0
                  ? 1
                  : 0
                : guarding && !mine && Math.abs(p.vx) > Math.abs(p.vz) * 0.8
                  ? p.vx * s > 0
                    ? 1
                    : 0
                  : null,
        relaxed,
        sprint,
        m.across,
      );
      m.across = null;
    }
  }
  if (m.bounceV || m.bounce) {
    m.bounceV = (m.bounceV ?? 0) + (-(m.bounce ?? 0) * 420 - (m.bounceV ?? 0) * 26) * dt;
    m.bounce = Math.max(-0.14, (m.bounce ?? 0) + m.bounceV * dt);
    if (Math.abs(m.bounce) + Math.abs(m.bounceV) < 0.004) m.bounce = m.bounceV = 0;
  }
  if (dive > 0.01)
    feet = feet.map((f, i) =>
      f.lerp(
        hip
          .clone()
          .addScaledVector(dirD, -0.8)
          .addScaledVector(V(-dirD.z, 0, dirD.x), i ? 0.13 : -0.13)
          .setY(0.12),
        dive,
      ),
    );
  // How far apart the legs are front to back, for the arms and shoulders to answer next frame, and a little rise as each step passes under.
  const gap = m.feet && moving && !air ? flat(feet[1]).sub(flat(feet[0])).dot(hipFwd) : 0;
  m.gait = (m.gait ?? 0) + (Math.max(-0.6, Math.min(0.6, gap)) - (m.gait ?? 0)) * damp(20, dt);
  m.rise = (m.rise ?? 0) + ((m.feet?.some(f => f.t < 1) ? 0.024 : -0.012) - (m.rise ?? 0)) * damp(12, dt);
  // Where each foot points: with the hips, except the one that steps out, the one that waits in front and the one that leads the way back.
  // It swings round quickly rather than all at once, and never further than a hip allows.
  m.toes ??= [hipTurn, hipTurn];
  const toes = [0, 1].map(i => {
    const out = i ? -1 : 1;
    let to = hipTurn;
    if (diving || (thrust && i === m.legs.lead)) to = m.legs.toe;
    else if (going > 0.02 && !i) to = hipTurn * (1 - going * 0.4);
    else if (i && waiting && (!moving || easing)) to = hipTurn * (1 - long);
    else if (m.step > 0.02 && i === m.stepFoot) to = hipTurn + out * m.step * 0.6;
    m.toes[i] += wrap(to - m.toes[i]) * damp(22, dt);
    m.toes[i] = hipTurn + out * within(out * wrap(m.toes[i] - hipTurn), -0.5, 1.35);
    return V().addScaledVector(fwd0, Math.cos(m.toes[i])).addScaledVector(right0, -Math.sin(m.toes[i]));
  });
  // Heels come up as a foot trails behind the hips, toes come up as it reaches out to land, and both point down in the air.
  const pitch = feet.map((f, i) => {
    const q = m.feet?.[i],
      trail = root.clone().sub(flat(f)).dot(toes[i]);
    let a = Math.max(0, Math.min(1.05, (trail - 0.12) * 2.6));
    if (air) a = 0.85;
    else if (spin < 1) a = 0.7 * hop;
    else if (swap < 1) a = 0.6 * Math.sin(swap * Math.PI);
    else if (split > 0) a = 0.45 * split;
    else if (q && q.t < 1)
      a =
        q.t < 0.55
          ? Math.max(a, 0.75 * Math.sin((q.t / 0.55) * Math.PI))
          : -0.38 * Math.sin(((q.t - 0.55) / 0.45) * Math.PI);
    if (thrust && !diving && i === m.legs.lead) {
      const u = stepped() * 1.25;
      a = -0.45 * Math.sin(Math.min(1, u) * Math.PI);
    }
    if (dive > 0.3) a = 1.95; // laid out behind, toes pointed
    const k = i ? 'pitchR' : 'pitchL';
    m[k] = (m[k] ?? 0) + (a - (m[k] ?? 0)) * damp(28, dt);
    return m[k];
  });
  feet.forEach((f, i) => {
    f.y += Math.max(0, Math.sin(pitch[i])) * 0.1;
  });
  const knees = feet.map((f, i) => {
    const [k, e] = bend(
      hips[i],
      f,
      LEG,
      LEG,
      toes[i] // a knee bends the way the foot points
        .clone()
        .multiplyScalar(0.8)
        .addScaledVector(hipFwd, 0.4)
        .addScaledVector(hipRight, (i ? 1 : -1) * 0.18)
        .addScaledVector(up, dive * -0.35),
    );
    feet[i] = e;
    return k;
  });

  // Racket arm: ready -> back -> contact -> follow-through -> ready, kept fluid between by damping.
  const R = shoulders[1],
    at = (x, y, z) => V().addScaledVector(right, x).addScaledVector(up, y).addScaledVector(fwd, z);
  const D = (x, y, z) => at(x, y, z).normalize(),
    blend = (a, b, u) => [mix(a[0], b[0], ease(u)), mix(a[1], b[1], ease(u)).normalize()];
  const tall = long * (waiting ? 1 : 0),
    net0 = (x, y, z) => V().addScaledVector(right0, x).addScaledVector(up, y).addScaledVector(fwd0, z); // the racket points at the net however the body is turned
  let pose0;
  const ready = blend(
    [
      at(0.02, -0.18, 0.42).lerp(net0(0.02, 0.0, 0.46), tall),
      D(-0.15, 0.9, 0.4)
        .lerp(net0(-0.05, 0.85, 0.5), tall)
        .normalize(),
    ],
    [at(0.16, -0.4, 0.34), D(-0.05, -0.12, 0.95)],
    guard,
  );
  if (relaxed) {
    const g = m.gait ?? 0;
    pose0 = [
      at(0.07, -0.53, 0.05 - g * 0.3).addScaledVector(fwd, stoop * -0.1),
      D(0.1, -0.5 - stoop * 0.2, 0.86),
      D(0.28, -0.75, -0.6), // elbows by the ribs
    ];
  } // hanging loose, swinging a little with the walk
  else if (serving) pose0 = [at(0.2, -0.42, 0.16), D(0.05, -0.3, 0.95)];
  else if (moving && !lunging) {
    // carrying it: lower, looser, swinging with the stride
    const g = m.gait ?? 0;
    pose0 = blend(
      ready,
      retreat && sh.y > 2
        ? [at(0.24, 0.02, 0.06), D(0, 0.95, -0.15)]
        : [at(0.17, -0.2 + (m.rise ?? 0), 0.32 - g * (0.3 + run * 0.25)), D(-0.1, 0.78, 0.55 - g * 0.5)],
      Math.min(1, speed / 2),
    );
  }
  // Running to the backhand corner it is already across the front.
  if (crossing > 0.01)
    pose0 = blend(pose0 ?? ready, [at(0.04, -0.14, 0.28), D(-0.35, 0.9, 0.2), D(0.65, -0.7, 0.2)], crossing);
  // Called to the net: the racket goes out in front on the way there, long before the shuttle is near.
  const called = ease0(
    'called',
    rally && !sw && !next && game.hitter !== p.index && depth < 4.4 && p.vz * s < -0.6 && game.traj.land.z * s < 2.6
      ? 1
      : 0,
    9,
  );
  if (called > 0.01) pose0 = blend(pose0 ?? ready, [net0(0.08, -0.06, 0.48), net0(0, 0.7, 0.7)], called);
  // A smash or a drive on its way: up with the racket, across the chest, whatever the feet are doing.
  const wary = ease0('wary', guarding && !mine && !sw && (lunging || depth < 4.8) ? 1 : 0, 20);
  if (wary > 0.01) pose0 = blend(pose0 ?? ready, [net0(0, -0.2, 0.42), net0(-0.2, 0.55, 0.8).normalize()], wary);
  const put = ([h, d, e]) => [at(...h), D(...d), D(...e)];
  // Which way the strings have to push the shuttle: from the way it comes in to the way it goes out. A block faces the net, a net shot nearly the ceiling.
  if (rally && !served) {
    const shot = sw ? shotOf(game.last?.name ?? '') : net ? 'drop' : 'drive', // until they hit it nothing shows which one it is going to be
      soft = shot === 'drop',
      tape = net && spot ? within((spot.y - 1.3) / 0.2, 0, 1) : 0; // up at the tape there is nothing to lift: the racket stands up behind it
    if (!sw && next && next.t > now) {
      const a = sample(game.traj, next.t - 0.02),
        b = sample(game.traj, next.t);
      m.coming = V(0, (b.y - a.y) * 50, (b.z - a.z) * 50);
    }
    const out = V()
      .addScaledVector(fwd0, soft ? lerp(3, 12, tape) : 14)
      .addScaledVector(up, shot === 'clear' ? 15 : soft ? 3 : shot === 'smash' ? -3 : 1.5);
    if (!sw || !m.square || t < 0.1) {
      out
        .sub(m.coming ?? V())
        .normalize()
        .addScaledVector(up, 0.12);
      m.square = (m.square ?? out.clone()).lerp(out, damp(sw ? (net ? 12 : 50) : 30, dt)).normalize();
    }
  } else m.square = m.coming = null;
  // The handle never points at where it is going to push: then only the edge of the frame would be left to hit it with.
  const across = d => {
    if (!m.square) return d;
    const along = d.dot(m.square),
      most = net ? 0.68 : beaten ? 0.55 : 0.45;
    if (Math.abs(along) <= most) return d;
    // it goes out to the side they hit it on
    const flat_ = d.addScaledVector(
      right0,
      (back ? -1 : 1) * (net ? 0.6 * (Math.abs(along) - most) : 0.9 * ease((Math.abs(along) - most) / 0.25)),
    );
    flat_.addScaledVector(m.square, -flat_.dot(m.square));
    if (flat_.lengthSq() < 0.01) flat_.copy(right0).multiplyScalar(back ? -1 : 1);
    return flat_.setLength(Math.sqrt(1 - most * most)).addScaledVector(m.square, most * Math.sign(along));
  };
  // Which way the racket points as it meets something that far from the shoulder. The arm goes out nearly straight and the wrist does the rest: the closer it
  // is, the more the racket stands off the line of the arm, to the side it was held on.
  const toward = (to, d) => {
    const u = to.clone().normalize(),
      far = to.length(),
      off = d.clone();
    if (block) off.addScaledVector(fwd0, -0.7 * off.dot(fwd0)); // it lies across rather than let the hand slip back beside the body
    off.addScaledVector(u, -off.dot(u));
    if (off.lengthSq() < 0.02) off.copy(up).addScaledVector(u, -up.dot(u));
    const bent = Math.cos(COCK) * HEAD,
      hand = Math.min(OUT, Math.max(0.12, -bent + Math.sqrt(Math.max(0, bent * bent - HEAD * HEAD + far * far)))),
      cos = (far * far + HEAD * HEAD - hand * hand) / (2 * far * HEAD);
    return across(cos >= 1 ? u : u.multiplyScalar(cos).addScaledVector(off.normalize(), Math.sqrt(1 - cos * cos)));
  };
  // The same position, with the strings waiting just short of where the shuttle will be met. While it is still far off they wait up at the tape.
  const waits = e => {
    const [h, d, elbow] = put(e),
      q = left > 0 && next ? next.pt : (sw?.pt ?? sh), // held past the best moment, the racket stays with the shuttle
      to = V(q.x, q.y, q.z);
    if (next && left > 0) {
      to.x += p.x - then.x;
      to.z += p.z - then.z;
      if (net) to.y = lerp(Math.max(to.y, 1.32), to.y, ease(1 - (left - 0.08) / 0.32));
    }
    to.addScaledVector(fwd0, held ? -0.05 : -0.2).sub(R);
    const dir = high ? d : toward(to, d);
    return [
      h
        .lerp(to.addScaledVector(dir, -HEAD), act.near * (held && next ? 1 - 0.5 * ease((left - 0.15) / 0.3) : 1))
        .clampLength(0, 0.575),
      dir,
      elbow,
    ];
  };
  // Serves. Low: racket held up across the front, a short push out of the fingers. High: up behind, down past the hip, and through.
  // Low: the head hangs below the hand, elbow up. High: the hand comes through by the hip with the head trailing out in front.
  const serveDir = kind => (kind === 'fore' ? net0(-0.1, -0.5, 0.86) : net0(-0.72, -0.68, 0.02)).normalize();
  // Where the elbow is all the while. Low: lifted out to the side, in front, and it hardly stirs. High: back and down by the ribs, then forward under
  // the hand as it goes up across the chest.
  const under_ = V().addScaledVector(fwd0, 1).addScaledVector(up, 0.25); // a long arm down past the hip, and the head swinging on in front of the hand
  const serveElbow = kind => (kind === 'fore' ? D(0.62, -0.55, -0.55) : net0(0.85, 0.12, 0.3).normalize());
  const serveFollow =
    served === 'fore'
      ? [
          [0.1, at(0.02, -0.06, 0.52), D(-0.12, 0.5, 0.86), D(0.65, -0.75, 0)],
          [0.3, at(-0.26, 0.24, 0.3), D(-0.62, 0.4, -0.68), D(0.45, 0.1, 0.8)],
        ]
      : served === 'flick' // the hand hardly goes further than in a short one: the wrist and the fingers snap the head up and over
        ? [
            [0.05, net0(0.06, 0, 0.5), net0(-0.3, 0.3, 0.9).normalize(), net0(0.85, 0, 0.3).normalize()],
            [0.12, net0(0.08, 0.1, 0.5), net0(-0.05, 0.95, 0.3).normalize(), net0(0.85, -0.15, 0.3).normalize()],
            [0.3, net0(0.1, 0.06, 0.48), net0(0, 0.97, 0.22).normalize(), net0(0.8, -0.35, 0.2).normalize()],
          ]
        : served
          ? [
              [0.11, net0(0.1, -0.02, 0.5), net0(-0.34, -0.34, 0.85).normalize(), net0(0.85, 0, 0.3).normalize()],
              [0.3, net0(0.06, -0.08, 0.52), net0(-0.3, 0.12, 0.92).normalize(), net0(0.8, -0.3, 0.2).normalize()],
            ]
          : null;
  if (wind >= 0) {
    const s0 = V(sh.x, sh.y, sh.z),
      backP = (b => [
        s0
          .clone()
          .addScaledVector(b, -HEAD)
          .addScaledVector(fwd0, -0.03 - 0.06 * ease(wind / 0.4))
          .sub(R),
        b,
      ])(serveDir('back'));
    const top = [at(0.42, -0.12, -0.17), D(0.3, 0.8, -0.45)],
      under = [at(0.3, -0.5, -0.06), D(0.12, -0.75, -0.6)],
      d = toward(s0.clone().sub(R), under_),
      meet = [
        s0
          .clone()
          .addScaledVector(d, -HEAD - 0.05)
          .sub(R),
        d,
      ];
    const foreP =
      wind < DROP
        ? blend(pose0, top, wind / 0.3)
        : wind < DROP + 0.17
          ? blend(top, under, (wind - DROP) / 0.17)
          : blend(under, meet, Math.min(1, (wind - DROP - 0.17) / 0.16));
    const rest = pose0,
      elbowHung = D(0.7, -0.8, -0.2),
      up_ = wind / 0.26; // brought up from where it hung, not there at once
    pose0 = [
      ...blend(rest, [mix(backP[0], foreP[0], fore), mix(backP[1], foreP[1], fore).normalize()], up_),
      mix(elbowHung, mix(serveElbow('back'), serveElbow('fore'), fore), ease(up_)).normalize(),
    ];
  }
  const pt = sw?.pt ? V(sw.pt.x, sw.pt.y, sw.pt.z) : null;
  const elbow0 = V()
      .addScaledVector(right, back ? 0.3 : 0.7)
      .addScaledVector(up, -0.8)
      .addScaledVector(fwd, back ? 0.4 : -0.2),
    mixed = (a, b, u) => [...blend(a, b, u), mix(a[2] ?? elbow0, b[2] ?? elbow0, ease(u)).normalize()];
  // A drive or a lift: the racket head is above the hand for what comes at the chest, out to the side at the hips, and below it further down.
  const close = to =>
    toward(
      to,
      V()
        .addScaledVector(up, within((to.y + 0.42) / 0.25, -1, 1))
        .addScaledVector(right0, back ? -0.35 : 0.35)
        .addScaledVector(fwd0, 0.2),
    );
  let pose = pose0 ?? ready,
    exact = 0,
    snap = rally || wind >= 0 ? (settling ? 10 : 30) : 13; // no hurry between points, or straight after a stroke
  // The whole stroke is one sweep: back, up behind it, through the shuttle, out after it, down and home again. A finish is a place it slows down in,
  // not one it stops at. It starts long before the hit, on the way there (`hit` is where they are going to meet it), and it is the same one afterwards.
  const stroke_ = (hit, to) => {
    const wait = f => (act.near && to ? waits(f) : put(f)),
      left_ = e => {
        const f = put(e);
        return act.stay && to
          ? [f[0].lerp(hit[0], act.stay).clampLength(0, 0.575), f[1].lerp(hit[1], act.stay).normalize(), f[2]]
          : f;
      },
      gone = 0.02 + 0.055 * act.slow,
      done = gone + 0.1 * act.slow + act.hold * 0.4,
      home = [Math.max(0.6, done + 0.3), ...(pose0 ?? ready)];
    home[3] ??= elbow0;
    return [
      [-WHEN.load, ...wait(act.load)],
      [-WHEN.lag, ...wait(act.lag)],
      [-WHEN.pre, ...wait(act.pre)],
      [0, ...hit],
      [gone, ...left_(act.out)],
      [done, ...left_(act.end)],
      ...(act.fall ? [[done + 0.17, ...put(act.fall)]] : []),
      home,
    ];
  };
  const meets = to => {
    // hand, racket and elbow with the strings on something that far from the shoulder
    const dir = high
      ? to.clone().normalize().multiplyScalar(0.6).addScaledVector(up, 0.6).normalize()
      : held
        ? toward(to, put(act.lag)[1])
        : close(to);
    return [to.clone().addScaledVector(dir, -HEAD), dir, put(act.pre)[2]];
  };
  if (sw) {
    if (served) {
      const dir = served === 'fore' ? toward(pt.clone().sub(R), under_) : serveDir(served);
      pose = sweep(
        [
          [0.005, pt.clone().addScaledVector(dir, -HEAD).sub(R), dir, serveElbow(served)],
          ...serveFollow,
          [0.62, ...(pose0 ?? ready), ...((pose0 ?? ready)[2] ? [] : [elbow0])],
        ],
        t,
      );
      exact = Math.max(0, t < 0.02 ? 1 - Math.max(0, 0.01 - t) / 0.055 : 1 - (t - 0.024) / 0.03);
    } else {
      const u = t - LATE;
      pose = sweep(
        stroke_(pt ? meets(pt.clone().sub(R)) : [at(0.1, 0.25, 0.4), D(0, 0.7, 0.7), put(act.pre)[2]], pt),
        u,
      );
      exact = Math.max(0, u < 0 ? 1 + (u + 0.004) / 0.018 : 1 - (u - 0.01) / 0.03);
    }
    exact = Math.min(1, exact);
    snap = served ? (t < 0.2 ? 42 : 24) : t < 0.12 ? 95 : t < 0.25 ? 62 : 30;
  } else if (setting && !serving) {
    // Back in two beats: racket up and shoulders round while it is still coming, then wound right up.
    m.setAt ??= now;
    const got = (now - m.setAt) / 0.2,
      wind_ = Math.min(
        (now - m.setAt) / 0.13,
        p.key ? Math.max((now - p.keyAt) / 0.14, 1 - (left - WHEN.load) / 0.2) : 1 - (left - 0.14) / 0.2,
      ); // never in one jump, however late they saw it
    pose = mixed(pose0 ?? ready, held ? waits(act.prep) : put(act.prep), got);
    pose = mixed(pose, held ? waits(act.load) : put(act.load), wind_);
    // The swing itself is under way before they let go. If the hit is then held back, it floats just short of it, the head still behind.
    snap = 17;
    const from = held ? 0.13 : WHEN.load;
    if (p.key && next && left < from) {
      const to = V(next.pt.x + p.x - then.x, next.pt.y + p.y - then.y, next.pt.z + p.z - then.z).sub(R),
        u = -Math.max(left, 0.012 + (how.float ?? 0)) - LATE;
      pose = mixed(pose, sweep(stroke_(meets(to), to), u), Math.min((from - left) / 0.09, (left + 0.17) / 0.07)); // missed it: down again
      snap = left < -0.09 ? 17 : lerp(17, held ? 22 : 55, ease((from - left) / 0.15));
    }
  }
  if (!setting) m.setAt = null;
  if (mood > 0.02 && !sw)
    pose = blend(
      pose,
      won
        ? [at(0.1, 0.12 + Math.sin(since * 11) * 0.05, 0.3), D(0.1, 0.9, 0.3)]
        : [at(0.12, -0.52, 0.06), D(0.1, -0.75, 0.5)],
      mood,
    );
  if (p.key && rally && game.holding(p) > 0) pose = [pose[0].clone().addScaledVector(up, 0.03), pose[1], pose[2]]; // holding: the racket floats
  if (diving && !sw)
    pose = [
      dirD.clone().multiplyScalar(0.5).addScaledVector(up, 0.02),
      dirD.clone().addScaledVector(up, 0.25).normalize(),
    ];
  if (jar > 0.01 && t > 0.04) {
    const shiver = Math.sin(since0 * 75) * jar;
    pose = [
      pose[0]
        .clone()
        .addScaledVector(fwd, -0.34 * jar)
        .addScaledVector(up, 0.05 * shiver),
      pose[1]
        .clone()
        .addScaledVector(fwd, -1.5 * jar)
        .addScaledVector(right, 0.45 * shiver)
        .normalize(),
      pose[2],
    ];
  }
  m.arm ??= pose[0].clone();
  m.dir ??= pose[1].clone();
  const pole = pose[2] ?? elbow0;
  m.pole ??= pole.clone();
  m.pole.lerp(pole, damp(sw || (p.key && left < 0.2) ? 40 : 16, dt));
  const k = Math.max(damp(snap, dt), exact);
  m.arm.lerp(pose[0], k);
  m.dir.lerp(pose[1], k).normalize();
  // Arms are worked out as the shoulder sees them (arm.js), so that they only ever do what an arm can do, however the body leans.
  const spine = chest.clone().sub(hip).normalize();
  spine.addScaledVector(right, -spine.dot(right)).normalize();
  const front_ = V().crossVectors(spine, right).normalize();
  if (front_.dot(fwd) < 0) front_.negate();
  const limb = (i, S, to, want, stick, meet) => {
    const o = i ? 1 : -1,
      see = v => [v.dot(right) * o, v.dot(spine), v.dot(front_)],
      place = ([x, y, z]) =>
        S.clone()
          .addScaledVector(right, x * o)
          .addScaledVector(spine, y)
          .addScaledVector(front_, z),
      kept = (m.limbs ??= [null, null]);
    let h = fit(see(to));
    if (meet) h = grip(h, see(meet), HEAD, exact);
    const e = elbow(
      h,
      see(want),
      kept[i],
      stick && see(stick),
      (sw && t < 0.25 ? (served ? 16 : 42) : !served && p.key && left < 0.2 ? 30 : 13) * Math.max(dt, 0.004),
    );
    kept[i] = e.map(v => v / 0.29);
    return [place(e), place(h)];
  };
  // The strings turn to the shuttle in time for it, and back afterwards.
  const facing =
      !high && m.square ? (sw ? 1 - ease((t - 0.14) / 0.3) : setting ? ease(1 - (left - 0.1) / 0.25) : 0) : 0,
    face_ = fwd.clone();
  if (facing > 0) face_.lerp(m.square.clone().multiplyScalar(m.square.dot(fwd) < -0.3 ? -1 : 1), facing).normalize();
  const [elbowR, handR] = limb(1, R, m.arm, m.pole, m.dir, pt && !served && exact > 0 ? pt.clone().sub(R) : null);
  const racket = m.dir.clone();
  if (pt && exact > 0) racket.lerp(pt.clone().sub(handR).normalize(), exact).normalize(); // strings meet the shuttle
  {
    // A wrist only cocks so far, a little further where it meets the shuttle.
    const f = handR.clone().sub(elbowR).normalize(),
      off = f.angleTo(racket),
      too = off - lerp(WRIST, 2.5, exact);
    if (too > 0) racket.applyAxisAngle(racket.clone().cross(f).normalize(), too);
  }

  // Free arm points at the shuttle on overheads, counterbalances otherwise.
  const L = shoulders[0],
    let0 = serving && p.key && fore > 0.5 && wind > DROP,
    hand = serving ? game.serveHold() : sh; // the fingers open and stay where they were
  // Away from where they lunge, for balance, but never across their own chest: then it goes out to the side instead.
  const trailing = () => {
    const to = dirD.clone().multiplyScalar(-1),
      out = -to.dot(right);
    if (out < 0.55) to.addScaledVector(right, out - 0.55);
    return to.setLength(0.48 * Math.min(1.1, how.air)).addScaledVector(up, -0.05);
  };
  const leftTo =
    (serving || holds) && !(holds && stoopU > 0 && stoopU < 0.12)
      ? V(hand.x, hand.y + (let0 ? 0.05 : 0.02), hand.z).sub(L)
      : setting && high && !back
        ? V(sh.x, sh.y, sh.z).sub(L).normalize().multiplyScalar(0.55)
        : sw && !served && t < 0.36 && !lunging
          ? high && !back
            ? at(-0.1, -0.24, 0.2) // pulled in to the ribs as the shoulders come through
            : at(
                -0.36 * how.air,
                (high ? -0.12 : -0.04) - (held ? 0.5 : 1.1) * within(t - 0.06, 0, 0.28),
                back ? -0.18 : -0.05,
              ) // out to the side against the racket, and down
          : m.legs?.guard && thrust && !m.legs.lead
            ? at(-0.34, 0.02, -0.24)
            : setting && held && !lunging
              ? at(-0.46 * how.air, -0.03, -0.22) // stretched out behind, for balance
              : setting && back && !held
                ? at(-0.2 * how.air, -0.2, high ? 0.3 : 0.26)
                : mood > 0.3
                  ? won
                    ? at(-0.16, 0.02 + Math.max(0, Math.sin(since * 11)) * 0.14, 0.32)
                    : at(-0.1, -0.54, 0.04)
                  : lunging && !diving
                    ? trailing()
                    : diving
                      ? dirD.clone().multiplyScalar(0.2).addScaledVector(up, -0.3).addScaledVector(right, -0.25)
                      : air || hop > 0.2
                        ? at(-0.42, 0.1, 0.1)
                        : relaxed
                          ? at(-0.07, -0.54, 0.04 + (m.gait ?? 0) * 0.36)
                          : guard > 0.4
                            ? at(-0.38, -0.3, 0.16)
                            : tall > 0.5 && !moving
                              ? net0(-0.3, -0.08, -0.24)
                              : retreat && sh.y > 2 && game.hitter !== p.index && crossing < 0.3
                                ? V(sh.x, sh.y, sh.z).sub(L).normalize().multiplyScalar(0.42).addScaledVector(up, -0.05)
                                : at(
                                    -0.2,
                                    -0.27 + (m.rise ?? 0),
                                    0.2 + (m.gait ?? 0) * (0.5 + run * 0.35 + sprint * 0.2),
                                  ).addScaledVector(m.sway, -0.02);
  m.free ??= leftTo.clone();
  m.freeTo = (m.freeTo ?? leftTo.clone()).lerp(leftTo, serving || holds ? 1 : damp(26, dt));
  m.grab = (m.grab ?? 0) + ((serving || holds ? 1 : 0) - (m.grab ?? 0)) * damp(9, dt);
  {
    const go = m.freeTo
        .clone()
        .sub(m.free)
        .multiplyScalar(m.grab > 0.9 ? 1 : damp(22 + (serving || holds ? m.grab * 40 : 0), dt)),
      far = go.length();
    if (holds && m.grab < 0.9) go.clampLength(0, Math.min(far, (2 + m.grab * 7) * dt)); // reaching down for it, faster and faster
    m.free.add(go);
  }
  const [elbowL, handL] = limb(
    0,
    L,
    m.free,
    right
      .clone()
      .multiplyScalar(lerp(-0.6, -0.28, calm))
      .addScaledVector(up, -0.8)
      .addScaledVector(fwd, -0.5 * calm),
  );
  const foe = game.players[1 - p.index],
    eyes = serving
      ? wind > 0.3 && fore > 0.5
        ? V(sh.x, sh.y + 0.25, sh.z).addScaledVector(fwd0, 0.5)
        : V(foe.x, 1.35, foe.z)
      : holds && stoop < 0.3
        ? head.clone().addScaledVector(fwd, 3).addScaledVector(up, -0.3)
        : V(sh.x, sh.y, sh.z);
  m.look = (m.look ?? eyes.clone()).lerp(eyes, damp(relaxed || serving ? 8 : 18, dt));
  return {
    hip,
    chest,
    head,
    hips,
    shoulders,
    knees,
    feet,
    elbows: [elbowL, elbowR],
    hands: [handL, handR],
    racket,
    strings: face_,
    fwd,
    hipFwd,
    toes,
    pitch,
    look: m.look.clone(),
  };
}
