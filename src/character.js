// The players. Every joint is worked out in world space each frame, so replays just store joints.
import * as THREE from 'three';
import { DROP } from './game.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { tint, merge, box, turned, place, carve } from './shapes.js';
import { leg, arm, sleeve, shorts, shirt, head, hands, ponytail, skirt, cloth, along, HEM, COLLAR } from './body.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mix = (a, b, t) => a.clone().lerp(b, t);
const lerp = (a, b, t) => a + (b - a) * t,
  lerp3 = (a, b, t) => a.clone().lerp(b, t).normalize();
const ease = t => {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
};
const HEAD = 0.55; // hand to middle of the strings

function bend(a, b, l1, l2, pole) {
  // two-bone joint; returns [middle, end]
  const d = b.clone().sub(a),
    len = Math.min(d.length(), (l1 + l2) * 0.995),
    dir = d.normalize();
  const along = (l1 * l1 - l2 * l2 + len * len) / (2 * len || 1),
    out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  return [a.clone().addScaledVector(dir, along).addScaledVector(side, out), a.clone().addScaledVector(dir, len)];
}

const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
const flat = v => V(v.x, 0, v.z);

// Feet stay planted on the floor and take turns reaching out ahead of the body. The faster it goes the longer the reach, so the leg behind ends up
// stretched out and pushing. Moving off, the leading foot goes at once and the other one drives.
function placeFeet(m, dt, homes, vel, moving, run = 0) {
  m.feet ??= homes.map(h => ({ pos: h.clone(), from: h.clone(), to: h.clone(), t: 1, dur: 0.15, lift: 0.06 }));
  const speed = vel.length(),
    dir = moving ? vel.clone().divideScalar(speed) : null,
    reach = moving ? Math.min(0.4 + run * 0.18, 0.1 + speed * (0.08 + run * 0.02)) : 0;
  const off = m.feet.map((f, i) => {
    const d = homes[i].clone().sub(f.pos);
    return moving
      ? Math.max(d.dot(dir) / (reach * 0.85), Math.abs(d.x * dir.z - d.z * dir.x) / 0.3)
      : d.length() / 0.08;
  });
  let next = off[0] > off[1] ? 0 : 1,
    go = off[next] > 1;
  if (moving && !m.going) {
    next = homes[0].clone().sub(homes[1]).dot(dir) > 0 ? 0 : 1;
    go = true;
  }
  const f = m.feet[next],
    o = m.feet[1 - next];
  if (go && f.t >= 1 && o.t > 0.72) {
    m.going = moving;
    f.from.copy(f.pos);
    f.t = 0;
    f.dur = moving ? Math.max(0.12, 0.2 - speed * 0.014) + run * 0.03 : 0.15;
    f.lift = moving ? 0.03 + Math.min(0.11, speed * 0.026) + run * 0.09 : 0.05;
  }
  if (!moving) m.going = false;
  m.feet.forEach((q, i) => {
    if (q.pos.distanceTo(homes[i]) > 1.7) {
      q.pos.copy(homes[i]);
      q.t = 1;
    }
    if (q.t >= 1) return;
    q.t = Math.min(1, q.t + dt / q.dur);
    q.to.copy(homes[i]).addScaledVector(vel, q.dur * (1 - q.t));
    if (dir) q.to.addScaledVector(dir, reach);
    q.pos.lerpVectors(q.from, q.to, ease(q.t));
  });
  return m.feet.map(q => q.pos.clone().setY(0.07 + Math.sin(Math.pow(q.t, 0.8) * Math.PI) * q.lift));
}

export function makePose(p, game, m, dt) {
  dt = Math.max(0, dt); // never backwards: one bad frame would stay in the pose for good
  const now = game.now,
    s = p.side,
    fwd0 = V(0, 0, -s),
    right0 = V(s, 0, 0),
    up = V(0, 1, 0);
  const sw = p.swing && now < p.swing.at + 0.42 ? p.swing : null,
    t = sw ? now - sw.at : 0,
    sh = game.shuttle(),
    rally = game.phase === 'rally';
  const kind = p.step?.kind,
    lunging = now < p.lungeUntil + 0.06 && p.lungeDir,
    diving = lunging && p.diving,
    air = p.y > 0;
  // Which stroke is coming, so the body can prepare for it.
  if (sw?.stroke) m.stroke = sw.stroke;
  else if (rally && game.hitter !== p.index && !sw) {
    const c = game.contact(p);
    if (c) m.stroke = game.stroke(p, c.pt, game.ahead(p, c.t - now));
  }
  if (sw && !sw.stroke) m.stroke = 'forehand';
  const stroke = m.stroke ?? 'forehand',
    high = stroke !== 'backhand' && (stroke !== 'forehand' || (sw?.pt ? sw.pt.y > 1.75 : sh.y > 2.1)),
    back = stroke === 'backhand' || stroke === 'high backhand';
  const ease0 = (key, to, rate) => (m[key] = (m[key] ?? to) + (to - (m[key] ?? to)) * damp(rate, dt));
  // Between points they stroll about, turned the way they are going, racket hanging. Before a serve the receiver is as ready as in a rally.
  const relaxed = game.phase === 'point' && now - game.phaseAt > 0.35 && !lunging && !air && !sw,
    serving = game.phase === 'serve' && game.server === p.index,
    live = rally || (game.phase === 'serve' && !serving);
  const rest = game.phase === 'point' ? game.rest : null,
    holds = !!rest && rest.owner === p.index && /^(pick|held|wind)$/.test(rest.stage),
    stoopU = holds && rest.stage === 'pick' ? (now - rest.at) / 0.62 : 0,
    stoop = ease0('stoop', stoopU > 0 && stoopU < 0.62 ? 1 : 0, 11);
  const served = sw?.serve,
    wind = serving && p.key ? now - p.keyAt : -1,
    fore = serving && p.key ? p.fore : served === 'fore' ? 1 : 0;
  const vel = V(p.vx, 0, p.vz),
    speed = vel.length(),
    moving = (m.moved = speed > (m.moved ? 0.22 : 0.5)),
    retreat = p.vz * s > 0.8,
    dash = !!p.step?.dash;

  const run = ease0('run', live && !air && !lunging && -p.vz * s > 2.7 && -p.vz * s > Math.abs(p.vx) * 1.2 ? 1 : 0, 9),
    hopT = now - p.splitAt,
    hopping = live && !air && hopT >= 0 && hopT < 0.17; // a proper run to the net; a split step, moving or not
  // Stance, from match footage: racket foot well forward with the racket up, or feet wide and level, sat low with the racket down in front.
  const waiting = live && !p.key && !sw && !lunging && !air,
    long = ease0('long', p.stance === 'long' ? 1 : 0, 13),
    guard = ease0('guard', waiting && p.stance === 'square' && !moving ? 1 : 0, 11);
  // Shoulders: side-on for a forehand, back to the net for a backhand, uncoiling through the hit.
  let turn = waiting && !moving ? long * 0.85 : 0; // side-on or square to the net, plain to see from behind
  if (relaxed) turn = p.face;
  else if (wind >= 0) turn = lerp(0.42, wind < DROP ? -0.95 : lerp(-0.95, -0.05, ease((wind - DROP) / 0.22)), fore);
  else if (serving) turn = -0.25 + p.face;
  const coil = {
    'jump forehand': -1.15,
    forehand: high ? -1 : -0.5,
    'round the head': -0.75,
    'late forehand': -1.35,
    'high backhand': 1.9,
    backhand: 0.75,
  }[stroke];
  if ((p.key || (retreat && game.hitter !== p.index)) && rally) turn = coil;
  if (sw && t > -0.05)
    turn =
      { 'jump forehand': 0.6, 'round the head': 0.7, 'late forehand': -0.5, 'high backhand': 1.2, backhand: 0.15 }[
        stroke
      ] ?? (high ? 0.45 : 0.15);
  if (served) turn = served === 'fore' ? 0.6 : 0.3;
  if (relaxed || Math.abs(m.turn ?? 0) > 2.3)
    m.turn = turn + Math.atan2(Math.sin((m.turn ?? 0) - turn), Math.cos((m.turn ?? 0) - turn)); // the short way round
  m.turn = (m.turn ?? 0) + (turn - (m.turn ?? 0)) * damp(sw ? 22 : 11, dt);
  const twist = lunging || sw || air ? 0 : (m.gait ?? 0) * 0.55,
    face = m.turn + twist; // shoulders swing against the legs
  const c = Math.cos(face),
    n = Math.sin(face),
    open = ease0('open', (retreat && Math.abs(turn) > 0.6) || (waiting && !moving) || relaxed ? 0.95 : 0.65, 12),
    hc = Math.cos(m.turn * open - twist * 0.5),
    hn = Math.sin(m.turn * open - twist * 0.5); // going back, the hips turn right round with the shoulders
  const fwd = fwd0.clone().multiplyScalar(c).addScaledVector(right0, -n),
    right = right0.clone().multiplyScalar(c).addScaledVector(fwd0, n);
  const hipFwd = fwd0.clone().multiplyScalar(hc).addScaledVector(right0, -hn),
    hipRight = right0.clone().multiplyScalar(hc).addScaledVector(fwd0, hn);

  const ease1 = (key, to, rate) => (m[key] = (m[key] ?? to) + (to - (m[key] ?? to)) * damp(rate, dt));
  const over = game.phase === 'over' || (game.phase === 'point' && now - game.phaseAt < 1.5 && !moving && !holds),
    won = over && game.wonBy === p.index,
    since = over ? now - game.phaseAt : 0,
    mood = ease1('mood', over && since > 0.25 ? 1 : 0, 7);
  const low = ease1(
      'low',
      diving
        ? 0.5
        : lunging
          ? 0.4
          : air
            ? 0.03
            : p.key && !high
              ? 0.17
              : relaxed
                ? 0.035
                : moving
                  ? 0.14
                  : live
                    ? 0.13 + guard * 0.11
                    : over && !won
                      ? 0.07
                      : 0.04,
      lunging ? 12 : 9,
    ),
    dive = ease1('dive', diving ? 1 : 0, diving ? 10 : 6);
  m.sway = (m.sway ?? V()).lerp(vel, damp(9, dt)); // the body leans into a move and out of a stop
  const split = hopT > 0 && hopT < 0.13 ? Math.sin((hopT / 0.13) * Math.PI) : 0,
    set = hopT > 0.03 && hopT < 0.4 ? 1 : 0, // off the floor as they strike, down again an eighth of a second later
    puff = 1 - p.stamina,
    idle = moving || air ? 0 : Math.sin(now * (3.4 + puff * 5) + s) * (0.008 + puff * 0.02);
  // The body has weight: it follows the player's position through a short spring, and leans into speeding up and braking.
  const aim = V(p.x + p.vx * 0.04, 0, p.z + p.vz * 0.04);
  m.root = !m.root || m.root.distanceTo(aim) > 1 ? aim : m.root.lerp(aim, damp(24, dt));
  const push = vel
    .clone()
    .sub(m.was ?? vel)
    .divideScalar(Math.max(dt, 1e-3))
    .clampLength(0, 45);
  m.was = vel.clone();
  m.push = (m.push ?? V()).lerp(push, damp(11, dt));
  const root = m.root.clone(),
    hip = root
      .clone()
      .addScaledVector(
        up,
        0.93 -
          low +
          p.y +
          split * 0.19 +
          idle +
          (m.bounce ?? 0) +
          ease1('weight', moving && !air ? 1 : 0, 14) * ((m.rise ?? 0) - Math.min(0.07, m.push.length() * 0.0035)),
      );
  const arch = high && p.key ? ease1('arch', 1, 9) : ease1('arch', 0, sw ? 24 : 9),
    bow = ease1('bow', sw && high && t > 0 ? 1 : 0, 12);
  const front = relaxed ? fwd : fwd0; // forwards for the body: the net, or wherever they are walking
  hip.y -= stoop * 0.36;
  const shiftTo = ease1(
    'shift',
    wind >= 0 ? lerp(0.03, wind < DROP ? -0.1 : 0.1, fore) : served === 'fore' ? 0.17 : 0,
    13,
  );
  hip.addScaledVector(fwd0, shiftTo); // weight goes from the back foot to the front one
  const lean = front
    .clone()
    .multiplyScalar(0.07 + run * 0.13 + low * 0.45 - arch * (air ? 0.27 : 0.18) + bow * (air ? 0.26 : 0.18))
    .addScaledVector(m.sway, dash ? 0.045 : 0.026);
  lean.addScaledVector(m.push, air ? 0 : 0.0075);
  lean.addScaledVector(
    right0,
    ease1('tilt', stroke === 'round the head' && (p.key || sw) ? -0.2 : stroke === 'late forehand' && sw ? 0.1 : 0, 12),
  );
  if (stroke === 'late forehand' && (sw || p.key)) lean.addScaledVector(fwd0, -0.08);
  lean.addScaledVector(fwd0, mood * (won ? -0.03 : 0.13) + (moving ? 0 : puff * puff * 0.12));
  if (lunging) (m.into ??= V()).set(p.lungeDir.x, 0, p.lungeDir.z);
  m.reachOut = (m.reachOut ?? 0) + ((lunging ? 0.1 : 0) - (m.reachOut ?? 0)) * damp(12, dt);
  if (m.into) lean.addScaledVector(m.into, m.reachOut);
  let chest = hip.clone().addScaledVector(up, 0.47).add(lean);
  if (stoop > 0.01) chest.lerp(hip.clone().addScaledVector(fwd, 0.4).addScaledVector(up, 0.27), stoop);
  const dirD = p.lungeDir ? V(p.lungeDir.x, 0, p.lungeDir.z) : fwd0;
  if (dive > 0.01) {
    hip.lerp(root.clone().addScaledVector(up, 0.27), dive);
    chest = chest.lerp(hip.clone().addScaledVector(dirD, 0.46).addScaledVector(up, 0.13), dive);
  }
  const head = chest
    .clone()
    .addScaledVector(up, 0.3 - dive * 0.12 - (won ? 0 : mood * 0.03))
    .addScaledVector(front, 0.05 * (1 - dive) + stoop * 0.1)
    .addScaledVector(up, stoop * -0.07)
    .addScaledVector(dirD, dive * 0.2);
  const hips = [-0.1, 0.1].map((k, i) =>
      hip
        .clone()
        .addScaledVector(hipRight, k)
        .addScaledVector(up, moving && !air && m.feet ? (m.feet[i].t < 1 ? -0.022 : 0.012) : 0),
    ),
    shoulders = [-0.2, 0.2].map(k => chest.clone().addScaledVector(right, k));

  // Feet
  // Waiting feet are about half a body height apart, side to side or front to back.
  const spread = ease0('spread', waiting && (!moving || hopping) ? 0.39 + set * 0.08 : 0, 16),
    still = Math.min(1, spread / 0.39),
    wide = lerp((0.19 + low * 0.55) * (1 - run * 0.55), lerp(spread, 0.1, long), still),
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
  let feet;
  if (air) {
    // scissor: racket leg kicks back on the way up and swings through on the way down
    const swap = ease1('scissor', sw && t > -0.02 ? 1 : -1, 13),
      spread = stroke === 'jump forehand' || stroke === 'round the head' || kind === 'jump' ? 0.34 : 0.14;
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
  } else {
    if (m.wasAir) {
      m.wasAir = false;
      m.bounceV = -1.5;
      m.scissor = -1;
    }
    if (lunging && !diving && m.feet) {
      // racket foot reaches long, the other one drags
      const end = game.ahead(p, 1),
        u = kind === 'lunge' ? Math.min(1, ((now - p.step.t0) / p.step.T) * 1.25) : 1,
        [L, R] = m.feet;
      if (m.lungeAt !== p.lungeUntil) {
        m.lungeAt = p.lungeUntil;
        R.from.copy(R.pos);
      }
      R.pos.lerpVectors(
        R.from,
        V(end.x, 0, end.z).addScaledVector(dirD, 0.62).addScaledVector(hipRight, 0.06),
        ease(u),
      );
      R.t = L.t = 1;
      const pull = flat(L.pos).sub(root);
      if (pull.length() > 0.7) L.pos.copy(root).addScaledVector(pull.normalize(), 0.7);
      feet = [L.pos.clone().setY(0.07), R.pos.clone().setY(0.07 + Math.sin(u * Math.PI) * 0.1)];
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
      feet = placeFeet(m, dt, homes, vel, moving, run);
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
          .addScaledVector(right0, i ? 0.13 : -0.13)
          .setY(0.12),
        dive,
      ),
    );
  // How far apart the legs are front to back, for the arms and shoulders to answer next frame, and a little rise as each step passes under.
  const gap = m.feet && moving && !air ? flat(feet[1]).sub(flat(feet[0])).dot(hipFwd) : 0;
  m.gait = (m.gait ?? 0) + (Math.max(-0.6, Math.min(0.6, gap)) - (m.gait ?? 0)) * damp(20, dt);
  m.rise = (m.rise ?? 0) + ((m.feet?.some(f => f.t < 1) ? 0.024 : -0.012) - (m.rise ?? 0)) * damp(12, dt);
  const toes =
    dive > 0.3
      ? [dirD, dirD]
      : [hipFwd, lunging && !diving ? dirD : waiting && !moving ? lerp3(hipFwd, fwd0, long) : hipFwd];
  // Heels come up as a foot trails behind the hips, toes come up as it reaches out to land, and both point down in the air.
  const pitch = feet.map((f, i) => {
    const q = m.feet?.[i],
      trail = root.clone().sub(flat(f)).dot(toes[i]);
    let a = Math.max(0, Math.min(1.05, (trail - 0.12) * 2.6));
    if (air) a = 0.85;
    else if (split > 0) a = 0.45 * split;
    else if (q && q.t < 1)
      a =
        q.t < 0.55
          ? Math.max(a, 0.75 * Math.sin((q.t / 0.55) * Math.PI))
          : -0.38 * Math.sin(((q.t - 0.55) / 0.45) * Math.PI);
    if (lunging && !diving && i === 1) {
      const u = kind === 'lunge' ? Math.min(1, ((now - p.step.t0) / p.step.T) * 1.25) : 1;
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
      0.45,
      0.45,
      hipFwd
        .clone()
        .addScaledVector(hipRight, (i ? 1 : -1) * 0.3)
        .addScaledVector(up, dive * -0.6),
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
    pose0 = [at(0.15, -0.5, 0.06 - g * 0.35).addScaledVector(fwd, stoop * -0.1), D(0.12, -0.42 - stoop * 0.2, 0.9)];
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
  const wound =
    {
      'high backhand': [at(-0.32, -0.02, 0.24), D(-0.35, -0.75, 0.3)],
      backhand: [at(-0.34, -0.08, 0.26), D(-0.55, 0.6, -0.4)],
      'round the head': [at(0.12, 0.28, -0.16), D(-0.45, 0.2, -0.85)],
      'late forehand': [at(0.32, 0.02, -0.22), D(0.35, 0.55, -0.7)],
    }[stroke] ?? (high ? [at(0.2, 0.2, -0.22), D(-0.1, 0.35, -0.9)] : [at(0.38, -0.1, -0.1), D(0.55, 0.5, -0.6)]);
  const follow =
    {
      'high backhand': [at(0.38, 0.3, 0.12), D(0.65, 0.65, -0.2)],
      backhand: [at(0.2, 0.1, 0.42), D(0.6, 0.7, 0.3)],
      'round the head': [at(0.05, -0.35, 0.42), D(0.45, -0.75, 0.45)],
      'late forehand': [at(-0.1, -0.12, 0.45), D(-0.5, 0.2, 0.8)],
    }[stroke] ?? (high ? [at(-0.28, -0.35, 0.4), D(-0.45, -0.75, 0.45)] : [at(-0.14, 0.12, 0.44), D(-0.5, 0.7, 0.5)]);
  // Serves. Low: racket held up across the front, a short push out of the fingers. High: up behind, down past the hip, and through.
  // Low: the head hangs below the hand, elbow up. High: the hand comes through by the hip with the head trailing out in front.
  const serveDir = kind => (kind === 'fore' ? net0(-0.12, 0.12, 0.9) : net0(-0.5, -0.72, 0.34)).normalize();
  const serveFollow =
    served === 'fore'
      ? [at(-0.3, 0.2, 0.3), D(-0.62, 0.7, 0.05)]
      : served
        ? [net0(0.1, 0.02, 0.5), net0(-0.42, -0.1, 0.85).normalize()]
        : null;
  if (wind >= 0) {
    const s0 = V(sh.x, sh.y, sh.z),
      backP = (b => [
        s0
          .clone()
          .addScaledVector(b, -HEAD)
          .addScaledVector(fwd0, -0.07 - 0.07 * ease(wind / 0.4))
          .sub(R),
        b,
      ])(serveDir('back'));
    const top = [at(0.34, 0.02, -0.3), D(0.25, 0.8, -0.5)],
      under = [at(0.3, -0.5, -0.06), D(0.12, -0.75, -0.6)],
      d = serveDir('fore'),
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
        : wind < DROP + 0.13
          ? blend(top, under, (wind - DROP) / 0.13)
          : blend(under, meet, Math.min(0.8, (wind - DROP - 0.13) / 0.11));
    pose0 = [mix(backP[0], foreP[0], fore), mix(backP[1], foreP[1], fore).normalize()];
  }
  const pt = sw?.pt ? V(sw.pt.x, sw.pt.y, sw.pt.z) : null;
  // The whip: elbow comes through first while the racket head drops behind the back.
  const drop =
    {
      'round the head': [at(0.04, 0.36, 0.0), D(-0.25, -0.55, -0.8)],
      'high backhand': wound['high backhand'],
      'late forehand': [at(0.34, 0.12, -0.16), D(0.3, -0.3, -0.9)],
    }[stroke] ?? (high ? [at(0.17, 0.33, -0.02), D(0.05, -0.62, -0.78)] : wound);
  let pose = pose0 ?? ready,
    exact = 0;
  if (sw) {
    const dir = !pt
      ? D(0, 0.7, 0.7)
      : served
        ? serveDir(served)
        : high
          ? pt.clone().sub(R).normalize().multiplyScalar(0.6).addScaledVector(up, 0.6).normalize()
          : pt.clone().sub(R).normalize();
    const hit = pt ? [pt.clone().addScaledVector(dir, -HEAD).sub(R), dir] : [at(0.1, 0.25, 0.4), dir];
    if (t < 0) pose = blend(wound, hit, 1 + t / 0.08);
    else if (t < 0.035) pose = [hit[0], hit[1]];
    else
      pose =
        t < 0.2
          ? blend(hit, serveFollow ?? follow, (t - 0.035) / 0.165)
          : blend(serveFollow ?? follow, pose0 ?? ready, (t - 0.2) / 0.22);
    exact = Math.max(0, 1 - Math.abs(t - 0.015) / 0.06);
  } else if (p.key && !serving) {
    pose = blend(pose0 ?? ready, wound, (now - p.keyAt) / 0.2);
    const c = rally && high ? game.contact(p) : null,
      left = c ? c.t - now : 9;
    if (left < 0.13 && left > -0.1) pose = blend(pose, drop, 1 - left / 0.13);
  }
  if (mood > 0.02 && !sw)
    pose = blend(
      pose,
      won
        ? [at(0.1, 0.12 + Math.sin(since * 11) * 0.05, 0.3), D(0.1, 0.9, 0.3)]
        : [at(0.12, -0.52, 0.06), D(0.1, -0.75, 0.5)],
      mood,
    );
  if (p.key && rally && game.holding(p) > 0) pose = [pose[0].clone().addScaledVector(up, 0.03), pose[1]]; // holding: the racket floats
  if (diving && !sw)
    pose = [
      dirD.clone().multiplyScalar(0.5).addScaledVector(up, 0.02),
      dirD.clone().addScaledVector(up, 0.25).normalize(),
    ];
  m.arm ??= pose[0].clone();
  m.dir ??= pose[1].clone();
  const k = Math.max(damp(30, dt), exact);
  m.arm.lerp(pose[0], k);
  m.dir.lerp(pose[1], k).normalize();
  const [elbowR, handR] = bend(
    R,
    R.clone().add(m.arm),
    0.29,
    0.3,
    right
      .clone()
      .multiplyScalar(back ? -0.2 : 0.7)
      .addScaledVector(up, high && (p.key || sw) ? 0.35 : -0.8)
      .addScaledVector(fwd, back ? 0.5 : -0.2),
  );
  const racket = m.dir.clone();
  if (pt && exact > 0) racket.lerp(pt.clone().sub(handR).normalize(), exact).normalize(); // strings meet the shuttle

  // Free arm points at the shuttle on overheads, counterbalances otherwise.
  const L = shoulders[0],
    let0 = serving && p.key && fore > 0.5 && wind > DROP,
    hand = serving ? game.serveHold() : sh; // the fingers open and stay where they were
  const leftTo =
    (serving || holds) && !(holds && stoopU > 0 && stoopU < 0.12)
      ? V(hand.x, hand.y + (let0 ? 0.05 : 0.02), hand.z).sub(L)
      : p.key && high && !back
        ? V(sh.x, sh.y, sh.z).sub(L).normalize().multiplyScalar(0.55)
        : mood > 0.3
          ? won
            ? at(-0.16, 0.02 + Math.max(0, Math.sin(since * 11)) * 0.14, 0.32)
            : at(-0.1, -0.54, 0.04)
          : lunging && !diving
            ? dirD.clone().multiplyScalar(-0.5).addScaledVector(up, 0.12)
            : diving
              ? dirD.clone().multiplyScalar(0.2).addScaledVector(up, -0.3).addScaledVector(right, -0.25)
              : air
                ? at(-0.42, 0.1, 0.1)
                : relaxed
                  ? at(-0.16, -0.52, 0.04 + (m.gait ?? 0) * 0.45)
                  : guard > 0.4
                    ? at(-0.38, -0.3, 0.16)
                    : tall > 0.5 && !moving
                      ? net0(-0.3, -0.08, -0.24)
                      : retreat && sh.y > 2 && game.hitter !== p.index
                        ? V(sh.x, sh.y, sh.z).sub(L).normalize().multiplyScalar(0.42).addScaledVector(up, -0.05)
                        : at(-0.2, -0.27 + (m.rise ?? 0), 0.2 + (m.gait ?? 0) * (0.5 + run * 0.35)).addScaledVector(
                            m.sway,
                            -0.02,
                          );
  m.free ??= leftTo.clone();
  m.grab = (m.grab ?? 0) + ((serving || holds ? 1 : 0) - (m.grab ?? 0)) * damp(9, dt);
  m.free.lerp(leftTo, m.grab > 0.9 ? 1 : damp(16 + m.grab * 40, dt));
  const [elbowL, handL] = bend(
    L,
    L.clone().add(m.free),
    0.29,
    0.3,
    right.clone().multiplyScalar(-0.6).addScaledVector(up, -0.8),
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
    fwd,
    hipFwd,
    toes,
    pitch,
    look: m.look.clone(),
  };
}

let strings;
const Y = V(0, 1, 0),
  basis = new THREE.Matrix4();
function aim(o, upv, f) {
  const y = upv.clone().normalize(),
    x = y.clone().cross(f).normalize();
  o.quaternion.setFromRotationMatrix(basis.makeBasis(x, y, x.clone().cross(y)));
}
import { MIRRORED } from './picture.js';
export class Character {
  constructor(scene, k) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.k = k;
    const solid = cloth(null, { side: THREE.DoubleSide, kind: 'hard' });
    const add = o => {
        this.group.add(o.mesh ?? o);
        return o;
      },
      two = f => [add(f(0)), add(f(1))],
      still = g => {
        const o = new THREE.Mesh(g, solid);
        o.castShadow = true;
        return add(o);
      };
    this.legs = two(() => leg(k));
    this.arms = two(i => arm(k, i === 1));
    this.sleeves = two(() => sleeve(k));
    this.shirt = add(shirt(k));
    this.hands = hands(k).map(add);
    this.headM = add(head(k));
    if (k.long) {
      this.tail = add(ponytail(k));
      this.swing = V(0, -1, 0);
    }
    this.neck = still(
      turned(
        [
          [0.056, -0.5, k.skin],
          [0.047, -0.1],
          [0.046, 0.2],
          [0.05, 0.5],
        ],
        20,
      ),
    );
    this.refs = [V(0, 0, 1), V(0, 0, 1)];
    this.feet = two(() =>
      still(
        toCreasedNormals(
          merge([
            // a court shoe: gum sole, white midsole, low rounded upper, laces and a side flash
            carve(tint(new THREE.CylinderGeometry(0.5, 0.5, 1, 40, 2), k.sole), (x, y, z) => [
              x * (z > 0.1 ? 0.089 : 0.077) * (1 - 0.18 * gaussAt(z, -0.08, 0.16)),
              y * 0.012 - 0.055 + Math.max(0, z - 0.25) * 0.05,
              z * 0.268 + 0.008,
            ]),
            carve(tint(new THREE.CylinderGeometry(0.5, 0.5, 1, 40, 2), 0xfaf6ee), (x, y, z) => [
              x * (z > 0.1 ? 0.093 : 0.081) * (1 - 0.14 * gaussAt(z, -0.08, 0.16)),
              y * 0.024 - 0.038 + Math.max(0, z - 0.25) * 0.05,
              z * 0.275 + 0.008,
            ]),
            carve(tint(new THREE.SphereGeometry(0.5, 32, 24), k.shoe), (x, y, z) => [
              x * (z > 0 ? 0.087 : 0.077),
              Math.max(-0.032, y * (z > -0.05 ? 0.118 - (z + 0.05) * 0.115 : 0.118) - 0.014),
              z * 0.258 + 0.008,
            ]),
            carve(tint(new THREE.SphereGeometry(0.5, 24, 16), k.sole), (x, y, z) => [
              x * 0.08,
              Math.max(-0.03, y * 0.06 - 0.022),
              z * 0.07 + 0.106,
            ]),
            turned(
              [
                [0.036, -0.02, k.shoe],
                [0.041, 0.02, k.dark],
                [0.04, 0.034],
                [0.034, 0.038],
                [0.03, 0.02],
              ],
              28,
            )
              .scale(0.95, 1, 1.18)
              .translate(0, 0.022, -0.048),
            ...[0, 1, 2, 3].map(i =>
              box(0.038 - i * 0.003, 0.0045, 0.0075, 0xffffff, 0, 0, 0)
                .rotateX(0.36)
                .translate(0, 0.041 - i * 0.0068, 0.006 + i * 0.0175),
            ),
            ...[-1, 1].flatMap(e =>
              [0, 1].map(i =>
                box(0.003, 0.03, 0.011, k.dark, 0, 0, 0)
                  .rotateX(0.55)
                  .rotateY(e * 0.08)
                  .translate(e * 0.0415, -0.012, -0.012 + i * 0.022),
              ),
            ),
          ]),
          1,
        ),
      ),
    );
    if (k.skirt) {
      this.shorts = two(() => shorts({ ...k, shorts: k.skirt, stripe: k.skirt }));
      this.skirt = add(skirt(k));
      this.pants = still(
        turned(
          [
            [0.05, -0.15, k.skirt],
            [0.1, -0.11],
            [0.125, -0.03],
            [0.12, 0.05],
            [0.1, 0.1],
          ],
          28,
        ),
      );
    } else {
      this.shorts = two(() => shorts(k));
      this.pants = still(
        turned(
          [
            [0.05, -0.155, k.shorts],
            [0.12, -0.125],
            [0.163, -0.05],
            [0.166, 0.03],
            [0.14, 0.1],
          ],
          32,
        ),
      );
    }
    const dark = 0x1c1a26,
      frame = 0xf4f1ff,
      hoop = tint(new THREE.TorusGeometry(0.119, 0.0075, 10, 56), k.trim);
    {
      const p = hoop.attributes.position,
        c = hoop.attributes.color,
        q = new THREE.Color(k.shirt);
      for (let i = 0; i < p.count; i += 3)
        if (p.getY(i) > 0.03) for (let j = 0; j < 3; j++) q.toArray(c.array, (i + j) * 3);
    }
    const wrap = [];
    for (let i = 0; i < 9; i++)
      wrap.push([0.0165, -0.075 + i * 0.022, i % 2 ? 0x343044 : dark], [0.0172, -0.064 + i * 0.022]); // grip tape
    this.racket = still(
      merge([
        turned(
          [
            [0.013, -0.085, dark],
            [0.0195, -0.08, k.shirt],
            [0.0185, -0.072],
            ...wrap,
            [0.012, 0.13, k.shirt],
            [0.0052, 0.17, frame],
            [0.0045, 0.38],
            [0.0085, 0.405, k.trim],
            [0.0085, 0.43],
          ],
          18,
        ),
        place(hoop, 0, HEAD, 0, 0.84, 1.07, 1),
      ]),
    );
    if (!strings) {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d');
      g.fillStyle = '#ffffff16';
      g.fillRect(0, 0, 128, 128);
      g.fillStyle = '#ffffffc8';
      for (let i = 3; i < 128; i += 7) {
        g.fillRect(i, 0, 1, 128);
        g.fillRect(0, i, 128, 1);
      }
      strings = new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(c),
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
    }
    this.racket.add(
      new THREE.Mesh(new THREE.CircleGeometry(0.115, 40).scale(0.84, 1.07, 1).translate(0, HEAD, 0), strings),
    );
    this.group.traverse(o => {
      o.layers.enable(MIRRORED);
      if (o.isMesh && o.material.isMeshStandardMaterial) o.receiveShadow = true;
    });
  }
  update(q) {
    const right = Y.clone().cross(q.fwd).negate().normalize(),
      hipRight = Y.clone().cross(q.hipFwd).negate().normalize(),
      spine = q.chest.clone().sub(q.hip),
      back = spine.length() || 1,
      su = spine.clone().divideScalar(back);
    for (const i of [0, 1]) {
      const toe = q.toes[i],
        a = q.pitch?.[i] ?? 0,
        cs = Math.cos(a),
        sn = Math.sin(a),
        foot = this.feet[i];
      foot.position.copy(q.feet[i]).addScaledVector(toe, 0.06).y -= 0.025;
      aim(foot, V(toe.x * sn, cs, toe.z * sn), V(toe.x * cs, -sn, toe.z * cs));
      const ankle = q.feet[i].clone().addScaledVector(V(toe.x * cs, -sn, toe.z * cs), 0.012);
      along(this.legs[i], q.hips[i], q.knees[i], ankle, hipRight, 0, 2, 0.085);
      if (this.shorts)
        along(
          this.shorts[i],
          q.hips[i].clone().addScaledVector(Y, 0.02),
          q.knees[i],
          ankle,
          hipRight,
          -0.08,
          this.skirt ? 0.4 : 0.56,
          0.01,
        );
      const S = q.shoulders[i],
        E = q.elbows[i],
        h = q.hands[i],
        ref = this.refs[i],
        down = E.clone().sub(S).normalize();
      ref.addScaledVector(down, -ref.dot(down));
      if (ref.lengthSq() < 0.02) ref.copy(q.fwd).addScaledVector(right, 0.3);
      ref.normalize(); // turns with the arm instead of jumping
      const wrist = h
        .clone()
        .sub(E)
        .setLength(Math.max(0.05, h.distanceTo(E) - 0.03))
        .add(E);
      along(this.arms[i], S, E, wrist, ref, 0, 2, 0.05);
      along(this.sleeves[i], S, E, h, ref, -0.24, this.k.slim ? 0.52 : 0.68, 0.01);
    }
    // Shirt: hangs straight below the hips, follows the back above them, and twists between hips and shoulders.
    const lo = HEM(this.k),
      n = this.shirt.n;
    for (let i = 0; i < n; i++) {
      const v = lo + ((COLLAR - lo) * i) / (n - 1),
        [C, R, F] = this.shirt.c[i],
        t = Math.max(0, Math.min(1, v / 0.85)),
        tw = t * t * (3 - 2 * t),
        axis = v < 0 ? V(su.x * 0.4, 1, su.z * 0.4).normalize() : su;
      C.copy(q.hip).addScaledVector(axis, v * (v > 1 ? 1 : 1) * (v > 1 ? back + ((v - 1) * (0.47 - back)) / v : back));
      if (v > 1) C.lerp(q.head, Math.min(0.5, (v - 1) * 0.6));
      R.copy(hipRight).lerp(right, tw);
      R.addScaledVector(axis, -R.dot(axis)).normalize();
      F.copy(axis).cross(R);
    }
    this.shirt.done();
    this.pants.position.copy(q.hip).y -= 0.05;
    this.pants.scale.z = 0.8;
    aim(this.pants, Y, q.hipFwd);
    if (this.skirt) {
      const v = q.hip.clone().sub(this.was ?? q.hip);
      this.was = q.hip.clone();
      if (v.length() > 0.4) v.set(0, 0, 0);
      (this.drift ??= V()).lerp(v.multiplyScalar(60), 0.12);
      this.skirt.drape(q.hip, q.knees, q.hips, hipRight, q.hipFwd, this.drift);
    }
    {
      const top = q.chest.clone().addScaledVector(su, 0.05),
        d = q.head.clone().sub(top),
        l = d.length() || 1e-3;
      this.neck.position.copy(top).addScaledVector(d, 0.5);
      this.neck.scale.set(this.k.slim ? 0.86 : 1.06, l, this.k.slim ? 0.86 : 1.06);
      this.neck.quaternion.setFromUnitVectors(Y, d.divideScalar(l));
    }
    const H = this.headM;
    H.position.copy(q.head);
    H.position.y -= 0.01;
    const look = q.look.clone().sub(q.head);
    {
      const l = Math.hypot(look.x, look.z);
      look.y = Math.max(-0.75 * l, Math.min(1.3 * l + 0.2, look.y));
    }
    if (look.lengthSq() < 0.1 || look.dot(q.fwd) < 0) look.copy(q.fwd);
    H.lookAt(H.position.clone().add(look));
    if (this.tail) {
      // a real swing: the tip lags behind the root
      const at = V(0, 0.07, -0.122).applyQuaternion(H.quaternion).add(H.position),
        v = at.clone().sub(this.knot ?? at);
      if (v.length() > 0.4) v.set(0, 0, 0);
      this.knot = at.clone();
      const rear = V(0, 0, -1).applyQuaternion(H.quaternion);
      (this.sway ??= V()).lerp(v, 0.16);
      this.swing.lerp(V(0, -1, 0).addScaledVector(rear, 0.3).addScaledVector(this.sway, -14), 0.17);
      if (this.swing.lengthSq() < 0.01) this.swing.set(0, -1, 0);
      const mid = at.clone().addScaledVector(rear, 0.075).addScaledVector(this.swing, 0.035),
        tip = mid.clone().addScaledVector(this.swing.clone().normalize(), 0.27);
      along(this.tail, at, mid, tip, V(1, 0, 0).applyQuaternion(H.quaternion), 0, 2, 0.05);
    }
    this.racket.position.copy(q.hands[1]);
    aim(this.racket, q.racket, q.fwd);
    this.hands[1].position.copy(q.hands[1]);
    this.hands[1].quaternion.copy(this.racket.quaternion);
    const palm = q.elbows[0].clone().sub(q.hands[0]).normalize();
    this.hands[0].position.copy(q.hands[0]).addScaledVector(palm, 0.02);
    aim(this.hands[0], palm, q.fwd);
  }
}
const gaussAt = (v, at, w) => Math.exp(-(((v - at) / w) ** 2));
