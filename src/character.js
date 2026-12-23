// Low-poly players. Every joint is worked out in world space each frame, so replays just store joints.
import * as THREE from 'three';
import { DROP } from './game.js';
import { tint, merge, box, ball, turned, place, carve } from './shapes.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mix = (a, b, t) => a.clone().lerp(b, t);
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.clone().lerp(b, t).normalize();
const ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const HEAD = 0.55; // hand to middle of the strings

function bend(a, b, l1, l2, pole) { // two-bone joint; returns [middle, end]
  const d = b.clone().sub(a), len = Math.min(d.length(), (l1 + l2) * 0.995), dir = d.normalize();
  const along = (l1 * l1 - l2 * l2 + len * len) / (2 * len || 1), out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  return [a.clone().addScaledVector(dir, along).addScaledVector(side, out), a.clone().addScaledVector(dir, len)];
}

const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
const flat = v => V(v.x, 0, v.z);

// Feet stay planted on the floor and take turns reaching out ahead of the body. The faster it goes the longer the reach, so the leg behind ends up
// stretched out and pushing. Moving off, the leading foot goes at once and the other one drives.
function placeFeet(m, dt, homes, vel, moving) {
  m.feet ??= homes.map(h => ({ pos: h.clone(), from: h.clone(), to: h.clone(), t: 1, dur: 0.15, lift: 0.06 }));
  const speed = vel.length(), dir = moving ? vel.clone().divideScalar(speed) : null, reach = moving ? Math.min(0.4, 0.12 + speed * 0.075) : 0;
  const off = m.feet.map((f, i) => { const d = homes[i].clone().sub(f.pos); return moving ? Math.max(d.dot(dir) / (reach * 0.85), Math.abs(d.x * dir.z - d.z * dir.x) / 0.3) : d.length() / 0.08; });
  let next = off[0] > off[1] ? 0 : 1, go = off[next] > 1;
  if (moving && !m.going) { next = homes[0].clone().sub(homes[1]).dot(dir) > 0 ? 0 : 1; go = true; }
  const f = m.feet[next], o = m.feet[1 - next];
  if (go && f.t >= 1 && o.t > 0.72) { m.going = moving; f.from.copy(f.pos); f.t = 0; f.dur = moving ? Math.max(0.12, 0.21 - speed * 0.016) : 0.15; f.lift = moving ? 0.05 + Math.min(0.11, speed * 0.022) : 0.05; }
  if (!moving) m.going = false;
  m.feet.forEach((q, i) => {
    if (q.pos.distanceTo(homes[i]) > 1.7) { q.pos.copy(homes[i]); q.t = 1; }
    if (q.t >= 1) return;
    q.t = Math.min(1, q.t + dt / q.dur); q.to.copy(homes[i]).addScaledVector(vel, q.dur * (1 - q.t)); if (dir) q.to.addScaledVector(dir, reach);
    q.pos.lerpVectors(q.from, q.to, ease(q.t));
  });
  return m.feet.map(q => q.pos.clone().setY(0.07 + Math.sin(Math.pow(q.t, 0.8) * Math.PI) * q.lift));
}

export function makePose(p, game, m, dt) {
  const now = game.now, s = p.side, fwd0 = V(0, 0, -s), right0 = V(s, 0, 0), up = V(0, 1, 0);
  const sw = p.swing && now < p.swing.at + 0.42 ? p.swing : null, t = sw ? now - sw.at : 0, sh = game.shuttle(), rally = game.phase === 'rally';
  const kind = p.step?.kind, lunging = now < p.lungeUntil + 0.06 && p.lungeDir, diving = lunging && p.diving, air = p.y > 0;
  // Which stroke is coming, so the body can prepare for it.
  if (sw?.stroke) m.stroke = sw.stroke;
  else if (rally && game.hitter !== p.index && !sw) { const c = game.contact(p); if (c) m.stroke = game.stroke(p, c.pt, game.ahead(p, c.t - now)); }
  if (sw && !sw.stroke) m.stroke = 'forehand';
  const stroke = m.stroke ?? 'forehand', high = stroke !== 'backhand' && (stroke !== 'forehand' || (sw?.pt ? sw.pt.y > 1.75 : sh.y > 2.1)), back = stroke === 'backhand' || stroke === 'high backhand';
  const ease0 = (key, to, rate) => (m[key] = (m[key] ?? to) + (to - (m[key] ?? to)) * damp(rate, dt));
  // Between points they stroll about, turned the way they are going, racket hanging. Before a serve the receiver is as ready as in a rally.
  const relaxed = game.phase === 'point' && now - game.phaseAt > 0.35 && !lunging && !air && !sw, serving = game.phase === 'serve' && game.server === p.index, live = rally || (game.phase === 'serve' && !serving);
  const rest = game.phase === 'point' ? game.rest : null, holds = !!rest && rest.owner === p.index && /^(pick|held|wind)$/.test(rest.stage), stoopU = holds && rest.stage === 'pick' ? (now - rest.at) / 0.62 : 0, stoop = ease0('stoop', stoopU > 0 && stoopU < 0.62 ? 1 : 0, 11);
  const served = sw?.serve, wind = serving && p.key ? now - p.keyAt : -1, fore = serving && p.key ? p.fore : served === 'fore' ? 1 : 0;
  const vel = V(p.vx, 0, p.vz), speed = vel.length(), moving = m.moved = speed > (m.moved ? 0.22 : 0.5), retreat = p.vz * s > 0.8, dash = !!p.step?.dash;

  // Stance, from match footage: racket foot well forward with the racket up, or feet wide and level, sat low with the racket down in front.
  const waiting = live && !p.key && !sw && !lunging && !air, long = ease0('long', p.stance === 'long' ? 1 : 0, 13), guard = ease0('guard', waiting && p.stance === 'square' && !moving ? 1 : 0, 11);
  // Shoulders: side-on for a forehand, back to the net for a backhand, uncoiling through the hit.
  let turn = waiting && !moving ? long * 0.85 : 0; // side-on or square to the net, plain to see from behind
  if (relaxed) turn = p.face; else if (wind >= 0) turn = lerp(0.42, wind < DROP ? -0.95 : lerp(-0.95, -0.05, ease((wind - DROP) / 0.22)), fore); else if (serving) turn = -0.25 + p.face;
  const coil = { 'jump forehand': -1.15, forehand: high ? -1 : -0.5, 'round the head': -0.75, 'late forehand': -1.35, 'high backhand': 1.9, backhand: 0.75 }[stroke];
  if ((p.key || (retreat && game.hitter !== p.index)) && rally) turn = coil;
  if (sw && t > -0.05) turn = { 'jump forehand': 0.6, 'round the head': 0.7, 'late forehand': -0.5, 'high backhand': 1.2, backhand: 0.15 }[stroke] ?? (high ? 0.45 : 0.15);
  if (served) turn = served === 'fore' ? 0.6 : 0.3;
  if (relaxed || Math.abs(m.turn ?? 0) > 2.3) m.turn = turn + Math.atan2(Math.sin((m.turn ?? 0) - turn), Math.cos((m.turn ?? 0) - turn)); // the short way round
  m.turn = (m.turn ?? 0) + (turn - (m.turn ?? 0)) * damp(sw ? 22 : 11, dt);
  const twist = lunging || sw || air ? 0 : (m.gait ?? 0) * 0.55, face = m.turn + twist; // shoulders swing against the legs
  const c = Math.cos(face), n = Math.sin(face), open = ease0('open', (retreat && Math.abs(turn) > 0.6) || (waiting && !moving) || relaxed ? 0.95 : 0.65, 12), hc = Math.cos(m.turn * open - twist * 0.5), hn = Math.sin(m.turn * open - twist * 0.5); // going back, the hips turn right round with the shoulders
  const fwd = fwd0.clone().multiplyScalar(c).addScaledVector(right0, -n), right = right0.clone().multiplyScalar(c).addScaledVector(fwd0, n);
  const hipFwd = fwd0.clone().multiplyScalar(hc).addScaledVector(right0, -hn), hipRight = right0.clone().multiplyScalar(hc).addScaledVector(fwd0, hn);

  const ease1 = (key, to, rate) => (m[key] = (m[key] ?? to) + (to - (m[key] ?? to)) * damp(rate, dt));
  const over = game.phase === 'over' || (game.phase === 'point' && now - game.phaseAt < 1.5 && !moving && !holds), won = over && game.wonBy === p.index, since = over ? now - game.phaseAt : 0, mood = ease1('mood', over && since > 0.25 ? 1 : 0, 7);
  const low = ease1('low', diving ? 0.5 : lunging ? 0.4 : air ? 0.03 : p.key && !high ? 0.17 : relaxed ? 0.035 : moving ? 0.14 : live ? 0.13 + guard * 0.11 : over && !won ? 0.07 : 0.04, lunging ? 12 : 9), dive = ease1('dive', diving ? 1 : 0, diving ? 10 : 6);
  m.sway = (m.sway ?? V()).lerp(vel, damp(9, dt)); // the body leans into a move and out of a stop
  const hopT = now - p.splitAt, split = !moving && hopT > 0 && hopT < 0.13 ? Math.sin(hopT / 0.13 * Math.PI) : 0, set = hopT > 0.03 && hopT < 0.4 ? 1 : 0, // off the floor as they strike, down again an eighth of a second later
     puff = 1 - p.stamina, idle = moving || air ? 0 : Math.sin(now * (3.4 + puff * 5) + s) * (0.008 + puff * 0.02);
  // The body has weight: it follows the player's position through a short spring, and leans into speeding up and braking.
  const aim = V(p.x + p.vx * 0.04, 0, p.z + p.vz * 0.04); m.root = !m.root || m.root.distanceTo(aim) > 1 ? aim : m.root.lerp(aim, damp(24, dt));
  const push = vel.clone().sub(m.was ?? vel).divideScalar(Math.max(dt, 1e-3)).clampLength(0, 45); m.was = vel.clone(); m.push = (m.push ?? V()).lerp(push, damp(11, dt));
  const root = m.root.clone(), hip = root.clone().addScaledVector(up, 0.93 - low + p.y + split * 0.19 + idle + (m.bounce ?? 0) + ease1('weight', moving && !air ? 1 : 0, 14) * ((m.rise ?? 0) - Math.min(0.07, m.push.length() * 0.0035)));
  const arch = high && p.key ? ease1('arch', 1, 9) : ease1('arch', 0, sw ? 24 : 9), bow = ease1('bow', sw && high && t > 0 ? 1 : 0, 12);
  const front = relaxed ? fwd : fwd0; // forwards for the body: the net, or wherever they are walking
  hip.y -= stoop * 0.36; const shiftTo = ease1('shift', wind >= 0 ? lerp(0.03, wind < DROP ? -0.1 : 0.1, fore) : served === 'fore' ? 0.17 : 0, 13); hip.addScaledVector(fwd0, shiftTo); // weight goes from the back foot to the front one
  const lean = front.clone().multiplyScalar(0.07 + low * 0.45 - arch * (air ? 0.27 : 0.18) + bow * (air ? 0.26 : 0.18)).addScaledVector(m.sway, dash ? 0.045 : 0.026);
  lean.addScaledVector(m.push, air ? 0 : 0.0075);
  lean.addScaledVector(right0, ease1('tilt', stroke === 'round the head' && (p.key || sw) ? -0.2 : stroke === 'late forehand' && sw ? 0.1 : 0, 12));
  if (stroke === 'late forehand' && (sw || p.key)) lean.addScaledVector(fwd0, -0.08);
  lean.addScaledVector(fwd0, mood * (won ? -0.03 : 0.13) + (moving ? 0 : puff * puff * 0.12));
  if (lunging) (m.into ??= V()).set(p.lungeDir.x, 0, p.lungeDir.z); m.reachOut = (m.reachOut ?? 0) + ((lunging ? 0.1 : 0) - (m.reachOut ?? 0)) * damp(12, dt); if (m.into) lean.addScaledVector(m.into, m.reachOut);
  let chest = hip.clone().addScaledVector(up, 0.47).add(lean);
  if (stoop > 0.01) chest.lerp(hip.clone().addScaledVector(fwd, 0.4).addScaledVector(up, 0.27), stoop);
  const dirD = p.lungeDir ? V(p.lungeDir.x, 0, p.lungeDir.z) : fwd0;
  if (dive > 0.01) { hip.lerp(root.clone().addScaledVector(up, 0.27), dive); chest = chest.lerp(hip.clone().addScaledVector(dirD, 0.46).addScaledVector(up, 0.13), dive); }
  const head = chest.clone().addScaledVector(up, 0.3 - dive * 0.12 - (won ? 0 : mood * 0.03)).addScaledVector(front, 0.05 * (1 - dive) + stoop * 0.1).addScaledVector(up, stoop * -0.07).addScaledVector(dirD, dive * 0.2);
  const hips = [-0.1, 0.1].map((k, i) => hip.clone().addScaledVector(hipRight, k).addScaledVector(up, moving && !air && m.feet ? (m.feet[i].t < 1 ? -0.022 : 0.012) : 0)), shoulders = [-0.2, 0.2].map(k => chest.clone().addScaledVector(right, k));

  // Feet
  // Waiting feet are about half a body height apart, side to side or front to back.
  const spread = ease0('spread', waiting && !moving ? 0.39 + set * 0.08 : 0, 16), still = Math.min(1, spread / 0.39), wide = lerp(0.19 + low * 0.55, lerp(spread, 0.1, long), still), ahead = lerp(ease0('stride', stoop > 0.3 ? -0.3 : wind >= 0 || served ? lerp(0.17, -0.2, fore) : serving ? -0.12 : high && p.key ? -0.05 : 0.04, 10), long * spread * 0.95, still);
  const homes = [-1, 1].map(k => root.clone().addScaledVector(lerp3(hipRight, right0, still), k * wide).addScaledVector(front, k * ahead));
  let feet;
  if (air) { // scissor: racket leg kicks back on the way up and swings through on the way down
    const swap = ease1('scissor', sw && t > -0.02 ? 1 : -1, 13), spread = stroke === 'jump forehand' || stroke === 'round the head' || kind === 'jump' ? 0.34 : 0.14;
    feet = [-1, 1].map((k, i) => { const q = root.clone().addScaledVector(hipRight, k * 0.13).addScaledVector(fwd0, k * swap * spread).addScaledVector(up, p.y + 0.07 + (k * swap < 0 ? 0.3 : 0.04)); const f = m.feet?.[i]; if (f) { f.pos.lerp(flat(q), damp(20, dt)); f.t = 1; q.x = f.pos.x; q.z = f.pos.z; } return q; });
    m.wasAir = true;
  } else {
    if (m.wasAir) { m.wasAir = false; m.bounceV = -1.5; m.scissor = -1; }
    if (lunging && !diving && m.feet) { // racket foot reaches long, the other one drags
      const end = game.ahead(p, 1), u = kind === 'lunge' ? Math.min(1, (now - p.step.t0) / p.step.T * 1.25) : 1, [L, R] = m.feet;
      if (m.lungeAt !== p.lungeUntil) { m.lungeAt = p.lungeUntil; R.from.copy(R.pos); }
      R.pos.lerpVectors(R.from, V(end.x, 0, end.z).addScaledVector(dirD, 0.62).addScaledVector(hipRight, 0.06), ease(u)); R.t = L.t = 1;
      const pull = flat(L.pos).sub(root); if (pull.length() > 0.7) L.pos.copy(root).addScaledVector(pull.normalize(), 0.7);
      feet = [L.pos.clone().setY(0.07), R.pos.clone().setY(0.07 + Math.sin(u * Math.PI) * 0.1)];
    } else if (split > 0 && m.feet) { // both feet off the floor at once, spreading to land
      m.feet.forEach((f, i) => { f.pos.lerp(homes[i], damp(26, dt)); f.t = 1; }); feet = m.feet.map(f => f.pos.clone().setY(0.07 + split * 0.2)); m.hopped = true;
    } else { if (m.hopped) { m.hopped = false; m.bounceV = -1.5; } feet = placeFeet(m, dt, homes, vel, moving); }
  }
  if (m.bounceV || m.bounce) { m.bounceV = (m.bounceV ?? 0) + (-(m.bounce ?? 0) * 420 - (m.bounceV ?? 0) * 26) * dt; m.bounce = Math.max(-0.14, (m.bounce ?? 0) + m.bounceV * dt); if (Math.abs(m.bounce) + Math.abs(m.bounceV) < 0.004) m.bounce = m.bounceV = 0; }
  if (dive > 0.01) feet = feet.map((f, i) => f.lerp(hip.clone().addScaledVector(dirD, -0.8).addScaledVector(right0, i ? 0.13 : -0.13).setY(0.12), dive));
  // How far apart the legs are front to back, for the arms and shoulders to answer next frame, and a little rise as each step passes under.
  const gap = m.feet && moving && !air ? flat(feet[1]).sub(flat(feet[0])).dot(hipFwd) : 0; m.gait = (m.gait ?? 0) + (Math.max(-0.6, Math.min(0.6, gap)) - (m.gait ?? 0)) * damp(20, dt);
  m.rise = (m.rise ?? 0) + ((m.feet?.some(f => f.t < 1) ? 0.024 : -0.012) - (m.rise ?? 0)) * damp(12, dt);
  const toes = dive > 0.3 ? [dirD, dirD] : [hipFwd, lunging && !diving ? dirD : waiting && !moving ? lerp3(hipFwd, fwd0, long) : hipFwd];
  // Heels come up as a foot trails behind the hips, toes come up as it reaches out to land, and both point down in the air.
  const pitch = feet.map((f, i) => {
    const q = m.feet?.[i], trail = root.clone().sub(flat(f)).dot(toes[i]); let a = Math.max(0, Math.min(1.05, (trail - 0.12) * 2.6));
    if (air) a = 0.85; else if (split > 0) a = 0.45 * split; else if (q && q.t < 1) a = q.t < 0.55 ? Math.max(a, 0.75 * Math.sin(q.t / 0.55 * Math.PI)) : -0.38 * Math.sin((q.t - 0.55) / 0.45 * Math.PI);
    if (lunging && !diving && i === 1) { const u = kind === 'lunge' ? Math.min(1, (now - p.step.t0) / p.step.T * 1.25) : 1; a = -0.45 * Math.sin(Math.min(1, u) * Math.PI); }
    if (dive > 0.3) a = 1.95; // laid out behind, toes pointed
    const k = i ? 'pitchR' : 'pitchL'; m[k] = (m[k] ?? 0) + (a - (m[k] ?? 0)) * damp(28, dt); return m[k];
  });
  feet.forEach((f, i) => { f.y += Math.max(0, Math.sin(pitch[i])) * 0.1; });
  const knees = feet.map((f, i) => { const [k, e] = bend(hips[i], f, 0.45, 0.45, hipFwd.clone().addScaledVector(hipRight, (i ? 1 : -1) * 0.3).addScaledVector(up, dive * -0.6)); feet[i] = e; return k; });

  // Racket arm: ready -> back -> contact -> follow-through -> ready, kept fluid between by damping.
  const R = shoulders[1], at = (x, y, z) => V().addScaledVector(right, x).addScaledVector(up, y).addScaledVector(fwd, z);
  const D = (x, y, z) => at(x, y, z).normalize(), blend = (a, b, u) => [mix(a[0], b[0], ease(u)), mix(a[1], b[1], ease(u)).normalize()];
  const tall = long * (waiting ? 1 : 0), net0 = (x, y, z) => V().addScaledVector(right0, x).addScaledVector(up, y).addScaledVector(fwd0, z); // the racket points at the net however the body is turned
  let pose0; const ready = blend([at(0.02, -0.18, 0.42).lerp(net0(0.02, 0.0, 0.46), tall), D(-0.15, 0.9, 0.4).lerp(net0(-0.05, 0.85, 0.5), tall).normalize()], [at(0.16, -0.4, 0.34), D(-0.05, -0.12, 0.95)], guard);
  if (relaxed) { const g = m.gait ?? 0; pose0 = [at(0.15, -0.5, 0.06 - g * 0.35).addScaledVector(fwd, stoop * -0.1), D(0.12, -0.42 - stoop * 0.2, 0.9)]; } // hanging loose, swinging a little with the walk
  else if (serving) pose0 = [at(0.2, -0.42, 0.16), D(0.05, -0.3, 0.95)];
  else if (moving && !lunging) { // carrying it: lower, looser, swinging with the stride
    const g = m.gait ?? 0; pose0 = blend(ready, retreat && sh.y > 2 ? [at(0.24, 0.02, 0.06), D(0, 0.95, -0.15)] : [at(0.17, -0.2 + (m.rise ?? 0), 0.32 - g * 0.3), D(-0.1, 0.78, 0.55 - g * 0.5)], Math.min(1, speed / 2));
  }
  const wound = {
    'high backhand': [at(-0.32, -0.02, 0.24), D(-0.35, -0.75, 0.3)], backhand: [at(-0.34, -0.08, 0.26), D(-0.55, 0.6, -0.4)],
    'round the head': [at(0.12, 0.28, -0.16), D(-0.45, 0.2, -0.85)], 'late forehand': [at(0.32, 0.02, -0.22), D(0.35, 0.55, -0.7)],
  }[stroke] ?? (high ? [at(0.2, 0.2, -0.22), D(-0.1, 0.35, -0.9)] : [at(0.38, -0.1, -0.1), D(0.55, 0.5, -0.6)]);
  const follow = {
    'high backhand': [at(0.38, 0.3, 0.12), D(0.65, 0.65, -0.2)], backhand: [at(0.2, 0.1, 0.42), D(0.6, 0.7, 0.3)],
    'round the head': [at(0.05, -0.35, 0.42), D(0.45, -0.75, 0.45)], 'late forehand': [at(-0.1, -0.12, 0.45), D(-0.5, 0.2, 0.8)],
  }[stroke] ?? (high ? [at(-0.28, -0.35, 0.4), D(-0.45, -0.75, 0.45)] : [at(-0.14, 0.12, 0.44), D(-0.5, 0.7, 0.5)]);
  // Serves. Low: racket held up across the front, a short push out of the fingers. High: up behind, down past the hip, and through.
  // Low: the head hangs below the hand, elbow up. High: the hand comes through by the hip with the head trailing out in front.
  const serveDir = kind => (kind === 'fore' ? net0(-0.12, 0.12, 0.9) : net0(-0.5, -0.72, 0.34)).normalize();
  const serveFollow = served === 'fore' ? [at(-0.3, 0.2, 0.3), D(-0.62, 0.7, 0.05)] : served ? [net0(0.1, 0.02, 0.5), net0(-0.42, -0.1, 0.85).normalize()] : null;
  if (wind >= 0) {
    const s0 = V(sh.x, sh.y, sh.z), backP = (b => [s0.clone().addScaledVector(b, -HEAD).addScaledVector(fwd0, -0.07 - 0.07 * ease(wind / 0.4)).sub(R), b])(serveDir('back'));
    const top = [at(0.34, 0.02, -0.3), D(0.25, 0.8, -0.5)], under = [at(0.3, -0.5, -0.06), D(0.12, -0.75, -0.6)], d = serveDir('fore'), meet = [s0.clone().addScaledVector(d, -HEAD - 0.05).sub(R), d];
    const foreP = wind < DROP ? blend(pose0, top, wind / 0.3) : wind < DROP + 0.13 ? blend(top, under, (wind - DROP) / 0.13) : blend(under, meet, Math.min(0.8, (wind - DROP - 0.13) / 0.11));
    pose0 = [mix(backP[0], foreP[0], fore), mix(backP[1], foreP[1], fore).normalize()];
  }
  const pt = sw?.pt ? V(sw.pt.x, sw.pt.y, sw.pt.z) : null;
  // The whip: elbow comes through first while the racket head drops behind the back.
  const drop = { 'round the head': [at(0.04, 0.36, 0.0), D(-0.25, -0.55, -0.8)], 'high backhand': wound['high backhand'], 'late forehand': [at(0.34, 0.12, -0.16), D(0.3, -0.3, -0.9)] }[stroke] ?? (high ? [at(0.17, 0.33, -0.02), D(0.05, -0.62, -0.78)] : wound);
  let pose = pose0 ?? ready, exact = 0;
  if (sw) {
    const dir = !pt ? D(0, 0.7, 0.7) : served ? serveDir(served) : high ? pt.clone().sub(R).normalize().multiplyScalar(0.6).addScaledVector(up, 0.6).normalize() : pt.clone().sub(R).normalize();
    const hit = pt ? [pt.clone().addScaledVector(dir, -HEAD).sub(R), dir] : [at(0.1, 0.25, 0.4), dir];
    if (t < 0) pose = blend(wound, hit, 1 + t / 0.08); else if (t < 0.035) pose = [hit[0], hit[1]]; else pose = t < 0.2 ? blend(hit, serveFollow ?? follow, (t - 0.035) / 0.165) : blend(serveFollow ?? follow, pose0 ?? ready, (t - 0.2) / 0.22);
    exact = Math.max(0, 1 - Math.abs(t - 0.015) / 0.06);
  } else if (p.key && !serving) {
    pose = blend(pose0 ?? ready, wound, (now - p.keyAt) / 0.2); const c = rally && high ? game.contact(p) : null, left = c ? c.t - now : 9;
    if (left < 0.13 && left > -0.1) pose = blend(pose, drop, 1 - left / 0.13);
  }
  if (mood > 0.02 && !sw) pose = blend(pose, won ? [at(0.1, 0.12 + Math.sin(since * 11) * 0.05, 0.3), D(0.1, 0.9, 0.3)] : [at(0.12, -0.52, 0.06), D(0.1, -0.75, 0.5)], mood);
  if (p.key && rally && game.holding(p) > 0) pose = [pose[0].clone().addScaledVector(up, 0.03), pose[1]]; // holding: the racket floats
  if (diving && !sw) pose = [dirD.clone().multiplyScalar(0.5).addScaledVector(up, 0.02), dirD.clone().addScaledVector(up, 0.25).normalize()];
  m.arm ??= pose[0].clone(); m.dir ??= pose[1].clone(); const k = Math.max(damp(30, dt), exact);
  m.arm.lerp(pose[0], k); m.dir.lerp(pose[1], k).normalize();
  const [elbowR, handR] = bend(R, R.clone().add(m.arm), 0.29, 0.3, right.clone().multiplyScalar(back ? -0.2 : 0.7).addScaledVector(up, high && (p.key || sw) ? 0.35 : -0.8).addScaledVector(fwd, back ? 0.5 : -0.2));
  const racket = m.dir.clone(); if (pt && exact > 0) racket.lerp(pt.clone().sub(handR).normalize(), exact).normalize(); // strings meet the shuttle

  // Free arm points at the shuttle on overheads, counterbalances otherwise.
  const L = shoulders[0], let0 = serving && p.key && fore > 0.5 && wind > DROP, hand = serving ? game.serveHold() : sh; // the fingers open and stay where they were
  const leftTo = (serving || holds) && !(holds && stoopU > 0 && stoopU < 0.12) ? V(hand.x, hand.y + (let0 ? 0.05 : 0.02), hand.z).sub(L) : p.key && high && !back ? V(sh.x, sh.y, sh.z).sub(L).normalize().multiplyScalar(0.55)
    : mood > 0.3 ? (won ? at(-0.16, 0.02 + Math.max(0, Math.sin(since * 11)) * 0.14, 0.32) : at(-0.1, -0.54, 0.04))
    : lunging && !diving ? dirD.clone().multiplyScalar(-0.5).addScaledVector(up, 0.12) : diving ? dirD.clone().multiplyScalar(0.2).addScaledVector(up, -0.3).addScaledVector(right, -0.25)
    : air ? at(-0.42, 0.1, 0.1) : relaxed ? at(-0.16, -0.52, 0.04 + (m.gait ?? 0) * 0.45) : guard > 0.4 ? at(-0.38, -0.3, 0.16) : tall > 0.5 && !moving ? net0(-0.3, -0.08, -0.24) : retreat && sh.y > 2 && game.hitter !== p.index ? V(sh.x, sh.y, sh.z).sub(L).normalize().multiplyScalar(0.42).addScaledVector(up, -0.05)
    : at(-0.2, -0.27 + (m.rise ?? 0), 0.2 + (m.gait ?? 0) * 0.5).addScaledVector(m.sway, -0.02);
  m.free ??= leftTo.clone(); m.grab = (m.grab ?? 0) + ((serving || holds ? 1 : 0) - (m.grab ?? 0)) * damp(9, dt); m.free.lerp(leftTo, m.grab > 0.9 ? 1 : damp(16 + m.grab * 40, dt));
  const [elbowL, handL] = bend(L, L.clone().add(m.free), 0.29, 0.3, right.clone().multiplyScalar(-0.6).addScaledVector(up, -0.8));
  const foe = game.players[1 - p.index], eyes = serving ? (wind > 0.3 && fore > 0.5 ? V(sh.x, sh.y + 0.25, sh.z).addScaledVector(fwd0, 0.5) : V(foe.x, 1.35, foe.z)) : holds && stoop < 0.3 ? head.clone().addScaledVector(fwd, 3).addScaledVector(up, -0.3) : V(sh.x, sh.y, sh.z);
  m.look = (m.look ?? eyes.clone()).lerp(eyes, damp(relaxed || serving ? 8 : 18, dt));
  return { hip, chest, head, hips, shoulders, knees, feet, elbows: [elbowL, elbowR], hands: [handL, handR], racket, fwd, hipFwd, toes, pitch, look: m.look.clone() };
}

// Soft shading with a cool edge of light, so the players lift off the dark hall.
const SOLID = new THREE.MeshLambertMaterial({ vertexColors: true });
SOLID.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <opaque_fragment>', `float edge = 1. - saturate(dot(normal, normalize(vViewPosition)));
  outgoingLight += (vec3(.32, .42, .62) * .55 + diffuseColor.rgb * .5) * edge * edge * edge;
  #include <opaque_fragment>`); };
const wool = (g, by) => carve(g, (x, y, z) => { const k = 1 + by * Math.sin(x * 61 + y * 37) * Math.cos(z * 53 - y * 29); return [x * k, y * k, z * k]; }); // chunky locks
function print(name, number, ink) { // what is on the back of the shirt
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'); g.fillStyle = ink; g.textAlign = 'center';
  g.font = '800 46px "Avenir Next", Avenir, "Helvetica Neue", Arial, sans-serif'; g.fillText(name, 128, 56, 220); g.font = '800 168px "Avenir Next", Avenir, "Helvetica Neue", Arial, sans-serif'; g.fillText(number, 128, 208, 220);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false });
}
let strings;
export class Character {
  constructor(scene, k) {
    this.group = new THREE.Group(); scene.add(this.group); this.k = k;
    const add = (g, m = SOLID, to = this.group) => { const o = new THREE.Mesh(g, m); o.castShadow = m === SOLID; to.add(o); return o; }, two = f => [add(f(-1)), add(f(1))], w = k.slim ? 0.9 : 1;
    const limb = (rings, sides = 12) => turned(rings.map(([a, y, c]) => [a * w, y, c]), sides);
    // Limbs are one unit long and stretched to fit. Kit is painted on as bands and stands a little proud of the skin.
    this.thigh = two(() => limb(k.skirt ? [[0.03, -0.55, k.skin], [0.056, -0.5], [0.06, -0.38], [0.076, -0.12], [0.09, 0.1], [0.1, 0.1, k.shorts], [0.104, 0.3], [0.1, 0.5], [0.05, 0.6]]
      : [[0.03, -0.55, k.skin], [0.058, -0.5], [0.062, -0.38], [0.076, -0.16], [0.08, -0.12], [0.124, -0.135, k.trim], [0.123, -0.07, k.shorts], [0.117, 0.2], [0.094, 0.46], [0.04, 0.55]]));
    this.shin = two(() => limb(k.skirt ? [[0.034, -0.52, k.sock], [0.038, -0.42], [0.043, -0.3, k.trim], [0.044, -0.26, k.sock], [0.046, -0.22], [0.043, -0.21, k.skin], [0.062, 0.12], [0.06, 0.32], [0.054, 0.5], [0.03, 0.57]]
      : [[0.036, -0.52, k.sock], [0.041, -0.42], [0.052, -0.18], [0.066, 0.1], [0.067, 0.12, k.stripe], [0.066, 0.18, k.sock], [0.065, 0.22, k.stripe], [0.064, 0.28, k.sock], [0.063, 0.32], [0.056, 0.33, k.skin], [0.057, 0.5], [0.03, 0.57]]));
    this.upper = two(() => limb([[0.02, -0.56, k.skin], [0.039, -0.5], [0.047, -0.2], [0.052, -0.02], [0.077, -0.03, k.trim], [0.079, 0.05, k.shirt], [0.081, 0.28], [0.082, 0.45], [0.066, 0.58], [0.02, 0.68]]));
    this.fore = two(i => limb([[0.022, -0.52, k.skin], [0.028, -0.42], ...(i > 0 ? [[0.037, -0.4, k.trim], [0.038, -0.2], [0.032, -0.19, k.skin]] : [[0.031, -0.2]]), [0.043, 0.16], [0.042, 0.36], [0.038, 0.5], [0.018, 0.56]]));
    this.hands = two(() => place(ball(0.045, k.skin, 2), 0, 0, 0, 0.9, 1.15, 1));
    this.feet = two(() => merge([
      carve(box(0.1, 0.034, 0.29, 0xfff8ee, 0, -0.036, 0), (x, y, z) => [x * (z > 0 ? 0.84 : 0.74), y + (z > 0 && y < -0.036 ? 0.012 : 0), z]),
      carve(place(ball(0.5, k.shoe, 3), 0, -0.02, 0.012, 0.098, 0.15, 0.272), (x, y, z) => [x, Math.max(-0.022, z > 0.03 ? Math.min(y, 0.034 - (z - 0.03) * 0.2) : y), z]), // laces slope down to a rounded toe
      place(turned([[0.052, -0.02, k.shoe], [0.05, 0.024], [0.046, 0.034, k.trim], [0.04, 0.036]], 10), 0, 0.03, -0.062, 0.9, 1, 1.15),
      box(0.103, 0.014, 0.07, k.trim, 0, 0.004, 0.0), box(0.034, 0.008, 0.075, 0xffffff, 0, 0.036, 0.045).rotateX(0.18),
    ]));
    const shirt = turned([[0.12, -0.62, k.dark], [0.2, -0.64, k.trim], [0.199, -0.59, k.shirt], [0.182, -0.4], [0.168, -0.18], [0.18, 0.04], [0.2, 0.24], [0.196, 0.36], [0.15, 0.455], [0.088, 0.5, k.trim], [0.076, 0.53, k.trim], [0.05, 0.5, k.dark]], 20);
    { const p = shirt.attributes.position, col = shirt.attributes.color, c = new THREE.Color(k.panel); // side panels
      for (let i = 0; i < p.count; i += 3) { const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3; if (y > -0.51 && y < 0.3 && Math.abs(x) > Math.hypot(x, z) * 0.93) for (let j = 0; j < 3; j++) c.toArray(col.array, (i + j) * 3); } }
    this.torso = add(shirt); add(new THREE.CylinderGeometry(0.206, 0.17, 0.5, 12, 1, true, Math.PI - 0.78, 1.56).translate(0, 0.02, 0), print(k.name, k.number, k.ink), this.torso);
    this.pelvis = add(turned([[0.08, -0.14, k.shorts], [0.168, -0.09], [0.172, -0.02], [0.14, 0.05], [0.12, 0.12]], 16));
    if (k.skirt) { const s = turned([[0.262, -0.235, k.trim], [0.255, -0.205, k.skirt], [0.21, -0.04], [0.172, 0.09, k.skirt], [0.166, 0.13]], 36), p = s.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), f = 1 + 0.055 * Math.cos(a * 18) * Math.max(0, 0.1 - y) * 3; p.setX(i, x * f); p.setZ(i, z * f); }
      s.computeVertexNormals(); this.skirt = add(s); this.skirt.material = SOLID; SOLID.side = THREE.DoubleSide; }
    this.neck = add(turned([[0.05, -0.5, k.skin], [0.045, 0.0], [0.047, 0.5]], 10));
    const dark = 0x1c1a26, skin2 = new THREE.Color(k.skin).multiplyScalar(0.86).getHex(), head = [place(ball(0.108, k.skin, 3), 0, 0.012, 0, 0.88, 1.06, 0.98), place(ball(0.08, k.skin, 3), 0, -0.058, 0.02, k.slim ? 0.8 : 0.9, 0.82, 0.96),
      carve(box(0.026, 0.044, 0.034, k.skin, 0, -0.018, 0.108), (x, y, z) => [x * (y > -0.018 ? 0.5 : 1), y, y > -0.018 ? z - 0.016 : z]), box(0.036, 0.007, 0.01, 0xa8584c, 0, -0.068, 0.095)];
    for (const x of [-1, 1]) head.push(place(ball(0.024, skin2, 1), x * 0.096, -0.008, -0.004, 0.55, 1.2, 0.85), place(ball(0.0145, 0xffffff, 2), x * 0.037, 0.008, 0.094, 1.15, 0.8, 0.5), place(ball(0.0095, dark, 2), x * 0.036, 0.008, 0.1, 1, 1.1, 0.5),
      box(0.036, 0.008, 0.012, k.hair, 0, 0, 0).rotateZ(-x * 0.12).translate(x * 0.038, 0.031, 0.102));
    const cap = (front, back) => wool(carve(place(ball(0.119, k.hair, 3), 0, 0.03, -0.014, 0.93, 1, 1), (x, y, z) => (z > 0.035 && y < front) || (z > -0.03 && z <= 0.035 && y < 0.0) || y < back ? [x * 0.78, y * 0.9, z * 0.78] : [x, y, z]), 0.022);
    if (k.long) {
      head.push(cap(0.07, -0.05)); for (const [x, y, z, a] of [[-0.05, 0.078, 0.088, 0.5], [0.0, 0.085, 0.098, 0.1], [0.05, 0.078, 0.088, -0.5]]) head.push(wool(place(ball(0.036, k.hair, 1), 0, 0, 0, 1.1, 0.75, 0.55).rotateZ(a).translate(x, y, z), 0.05));
      head.push(turned([[0.112, -0.012, k.trim], [0.115, 0.0], [0.112, 0.014]], 20).scale(0.96, 1, 1.02).rotateX(-0.32).translate(0, 0.082, -0.004), place(ball(0.027, k.trim, 1), 0, 0.085, -0.132));
      this.tail = add(wool(turned([[0.006, -0.32, k.hair], [0.034, -0.24], [0.046, -0.13], [0.04, -0.04], [0.018, 0.012]], 9), 0.06)); this.swing = V(0, -1, 0);
    } else {
      head.push(cap(0.062, -0.045));
      for (const [x, y, z, a, b, q] of [[-0.062, 0.115, 0.06, 0.5, 0.35, 0.9], [-0.02, 0.13, 0.076, 0.6, 0.1, 1.1], [0.026, 0.132, 0.072, 0.55, -0.15, 1.05], [0.066, 0.112, 0.055, 0.45, -0.45, 0.85], [-0.035, 0.14, 0.015, 0.2, 0.2, 1], [0.035, 0.142, 0.01, 0.15, -0.2, 1], [0, 0.128, -0.05, -0.35, 0, 1]])
        head.push(wool(tint(new THREE.ConeGeometry(0.043 * q, 0.092 * q, 6), k.hair), 0.04).rotateX(a).rotateZ(b).translate(x, y, z)); // a brushed-up quiff
      head.push(turned([[0.107, -0.014, k.trim], [0.111, 0.0], [0.107, 0.016]], 20).scale(0.95, 1, 1.03).translate(0, 0.055, 0.003));
    }
    this.head = add(merge(head));
    const frame = 0xf4f1ff, hoop = tint(new THREE.TorusGeometry(0.119, 0.0085, 6, 28), k.trim); { const p = hoop.attributes.position, c = hoop.attributes.color, q = new THREE.Color(frame); for (let i = 0; i < p.count; i += 3) if (p.getY(i) > 0.02) for (let j = 0; j < 3; j++) q.toArray(c.array, (i + j) * 3); }
    this.racket = add(merge([turned([[0.013, -0.085, dark], [0.0175, -0.08], [0.0155, 0.02, 0x343858], [0.016, 0.1], [0.011, 0.125, k.trim], [0.0055, 0.16, frame], [0.005, 0.38], [0.0085, 0.405, k.trim], [0.0085, 0.43]], 10), place(hoop, 0, HEAD, 0, 0.84, 1.07, 1)]));
    if (!strings) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#ffffff24'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#ffffffb0'; g.lineWidth = 1.3; for (let i = 4; i < 64; i += 6) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); } strings = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, side: THREE.DoubleSide, depthWrite: false }); }
    this.racket.add(new THREE.Mesh(new THREE.CircleGeometry(0.115, 20).scale(0.84, 1.07, 1).translate(0, HEAD, 0), strings));
  }
  update(q) {
    const span = (m, a, b, over = 0) => { const d = b.clone().sub(a), l = d.length() || 1e-3; m.position.copy(a).addScaledVector(d, 0.5); m.scale.y = l + over; m.quaternion.setFromUnitVectors(V(0, 1, 0), d.divideScalar(l)); };
    const face = (o, upv, f) => { const y = upv.clone().normalize(), x = y.clone().cross(f).normalize(); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y))); };
    for (const i of [0, 1]) {
      span(this.thigh[i], q.knees[i], q.hips[i], 0.05); span(this.shin[i], q.feet[i], q.knees[i], 0.03);
      span(this.upper[i], q.elbows[i], q.shoulders[i], 0.05); span(this.fore[i], q.hands[i], q.elbows[i], 0.02);
      this.hands[i].position.copy(q.hands[i]); this.feet[i].position.copy(q.feet[i]).addScaledVector(q.toes[i], 0.06).y -= 0.025; { const a = q.pitch?.[i] ?? 0, t = q.toes[i], cs = Math.cos(a), sn = Math.sin(a); face(this.feet[i], V(t.x * sn, cs, t.z * sn), V(t.x * cs, -sn, t.z * cs)); }
    }
    const spine = q.chest.clone().sub(q.hip), top = q.chest.clone().addScaledVector(spine, 0.2);
    this.torso.position.copy(q.hip).lerp(top, 0.52); this.torso.scale.set(1.02, q.hip.distanceTo(top) * 1.02, 0.77); face(this.torso, spine, q.fwd);
    this.pelvis.position.copy(q.hip).y -= 0.05; this.pelvis.scale.z = 0.76; face(this.pelvis, V(0, 1, 0), q.hipFwd);
    if (this.skirt) { // swings out with the legs
      const gap = q.knees[1].clone().sub(q.knees[0]), deep = Math.abs(gap.dot(q.hipFwd)); this.flare = (this.flare ?? 0) + (Math.min(0.55, deep * 0.9) - (this.flare ?? 0)) * 0.2;
      this.skirt.position.copy(q.hip).y -= 0.05; this.skirt.scale.set(1, 1 - this.flare * 0.25, 0.84 + this.flare); face(this.skirt, V(0, 1, 0).addScaledVector(spine.clone().setY(0), 0.5), q.hipFwd);
    }
    span(this.neck, q.chest, q.head); this.head.position.copy(q.head); this.head.position.y += 0.025;
    const look = q.look.clone().sub(q.head); { const l = Math.hypot(look.x, look.z); look.y = Math.max(-0.75 * l, Math.min(1.3 * l + 0.2, look.y)); } if (look.lengthSq() < 0.1 || look.dot(q.fwd) < 0) look.copy(q.fwd);
    this.head.lookAt(this.head.position.clone().add(look));
    if (this.tail) { // hangs from the back of the head and trails behind whatever the head does
      const at = V(0, 0.085, -0.14).applyQuaternion(this.head.quaternion).add(this.head.position), v = at.clone().sub(this.knot ?? at); if (v.length() > 0.4) v.set(0, 0, 0); this.knot = at.clone();
      const back = V(0, 0, -1).applyQuaternion(this.head.quaternion); (this.sway ??= V()).lerp(v, 0.16); this.swing.lerp(V(0, -1, 0).addScaledVector(back, 0.38).addScaledVector(this.sway, -14), 0.17); if (this.swing.lengthSq() < 0.01) this.swing.set(0, -1, 0);
      this.tail.position.copy(at); this.tail.quaternion.setFromUnitVectors(V(0, -1, 0), this.swing.clone().normalize());
    }
    this.racket.position.copy(q.hands[1]); face(this.racket, q.racket, q.fwd);
  }
}
