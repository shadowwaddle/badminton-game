// The extra reward on top of the match: particles, streaks, the camera's kick, callouts, the crowd, and the settings that tone it all down.
// Everything here is for show and hangs off events the rules already announce. Pools are made once; nothing is created while playing.
import { ducking } from './ai.js';
import * as THREE from 'three';
import './juice.css';
import { ARENA } from './crowd.js';
import { sfx, unlock, sleep, setHall, crowdBed, music } from './audio.js';
import { S, $, save } from './state.js';
import { scene, camera, hall, shuttle, dust } from './stage.js';
import { markPaint, flashPaint, ringPaint, hatchPaint } from './surface.js';
import {
  amount,
  nextStreak,
  smashPower,
  crowdLevel,
  matchPoint,
  smashKind,
  holdLag,
  holdFor,
  CATCH_UP,
} from './juice-logic.js';

const set = save.settings;
const strength = () => amount(set.effects);
export const buzz = ms => set.vibrate && navigator.vibrate?.(ms);
const rnd = (a, b) => a + Math.random() * (b - a);
const M = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  P = new THREE.Vector3(),
  A = new THREE.Vector3(),
  B = new THREE.Vector3(),
  Sc = new THREE.Vector3(),
  E = new THREE.Euler(),
  UP = new THREE.Vector3(0, 1, 0),
  C = new THREE.Color();
const show = mesh => {
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);
  return mesh;
};

// Little flat leaves of paint: flicks off the strings and confetti. The shuttle is drawn after all of this, so nothing here can cover it.
const BITS = 220,
  bits = Array.from({ length: BITS }, () => ({ life: 0 }));
let bitAt = 0;
const bitMesh = show(
  new THREE.InstancedMesh(
    new THREE.CircleGeometry(0.56, 10),
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false }),
    BITS,
  ),
);
bitMesh.renderOrder = 6;
for (let i = 0; i < BITS; i++) bitMesh.setColorAt(i, C.set(0xffffff));
function bit(x, y, z, vx, vy, vz, life, w, h, color, fall, drag, flat) {
  const b = bits[(bitAt = (bitAt + 1) % BITS)];
  Object.assign(b, {
    x,
    y,
    z,
    vx,
    vy,
    vz,
    life,
    max: life,
    w,
    h,
    color,
    fall,
    drag,
    flat,
    a: rnd(0, 6),
    s: rnd(5, 14),
  });
}
const PARTY = [0xe8694c, 0x7fc4bd, 0xe6cfa2, 0x3f7f96, 0xf6efdf];
function confetti(n, x, y, z, wide, deep) {
  for (let i = 0; i < n * strength(); i++)
    bit(
      x + rnd(-wide, wide),
      y + rnd(-0.6, 0.9),
      z + rnd(-deep, deep),
      rnd(-0.5, 0.5),
      rnd(-0.4, 1.2),
      rnd(-0.5, 0.5),
      rnd(2, 3.4),
      0.055,
      0.085,
      PARTY[i % PARTY.length],
      2.2,
      1.8,
      false,
    );
}
function shards(p, n, color, speed) {
  for (let i = 0; i < n * strength(); i++) {
    const a = rnd(0, 6.28),
      v = speed * rnd(0.5, 1.3);
    bit(
      p.x,
      p.y,
      p.z,
      Math.cos(a) * v,
      Math.sin(a) * v + 0.4,
      rnd(-1, 1),
      rnd(0.14, 0.3),
      0.085,
      0.018,
      color,
      5,
      3,
      true,
    );
  }
}
function moveBits(dt) {
  let n = 0;
  for (const b of bits) {
    if (b.life <= 0) continue;
    b.life -= dt;
    const slow = Math.exp(-b.drag * dt);
    b.vx *= slow;
    b.vz *= slow;
    b.vy = b.vy * slow - b.fall * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.z += b.vz * dt;
    b.a += b.s * dt;
    if (b.y < 0.02) {
      b.y = 0.02;
      b.vx = b.vy = b.vz = 0;
      b.s = 0;
    }
    const k = Math.min(1, (b.life / b.max) * 3);
    if (k <= 0) continue;
    if (b.flat)
      // a sliver facing the camera, pointing the way it flies
      Q.setFromAxisAngle(A.set(0, 0, 1), Math.atan2(b.vy, b.vx)).premultiply(camera.quaternion);
    else Q.setFromEuler(E.set(b.a, b.a * 0.6, b.a * 0.3));
    bitMesh.setMatrixAt(n, M.compose(P.set(b.x, b.y, b.z), Q, Sc.set(b.w * k, b.h * k, 1)));
    bitMesh.setColorAt(n++, C.set(b.color));
  }
  bitMesh.count = n;
  bitMesh.visible = n > 0;
  if (n) bitMesh.instanceMatrix.needsUpdate = bitMesh.instanceColor.needsUpdate = true;
}

// Marks on the floor: a ring of dust where someone takes off or lands, and the streak a dive leaves. Painted with a dry brush.
const MARKS = 10,
  marks = Array.from({ length: MARKS }, () => ({ life: 0 }));
let markAt = 0;
const markGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
  markInfo = new THREE.InstancedBufferAttribute(new Float32Array(MARKS * 2), 2);
markGeo.setAttribute('info', markInfo);
const markMesh = show(new THREE.InstancedMesh(markGeo, markPaint(), MARKS));
markMesh.renderOrder = 3;
function mark(x, z, kind, from, to, life, alpha, turn = 0) {
  const m = marks[(markAt = (markAt + 1) % MARKS)];
  Object.assign(m, { x, z, kind, from, to, life, max: life, alpha, turn });
}
function moveMarks(dt) {
  let n = 0;
  for (const m of marks) {
    if (m.life <= 0) continue;
    m.life -= dt;
    const u = 1 - Math.max(0, m.life / m.max),
      s = m.from + (m.to - m.from) * (1 - (1 - u) ** 3);
    Q.setFromAxisAngle(UP, m.turn);
    markMesh.setMatrixAt(n, M.compose(P.set(m.x, 0.018, m.z), Q, Sc.set(m.kind === 1 ? 0.55 : s, 1, s)));
    markInfo.setXY(n++, m.alpha * (1 - u * u), m.kind);
  }
  markMesh.count = n;
  markMesh.visible = n > 0;
  if (n) markMesh.instanceMatrix.needsUpdate = markInfo.needsUpdate = true;
}

// The legs loading for a big jump: a ring on the floor that closes in on the feet, and turns green when there is no more to be had.
const loads = [0, 1].map(() => {
  const mesh = show(
    new THREE.Mesh(
      new THREE.RingGeometry(0.88, 1, 56).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    ),
  );
  mesh.renderOrder = 3;
  return mesh;
});
function showLoads() {
  loads.forEach((mesh, i) => {
    const p = S.game.players[i],
      c = S.mode === 'play' && !S.replay ? S.game.loading(p) : 0;
    mesh.visible = c > 0;
    if (!c) return;
    mesh.position.set(p.x, 0.024, p.z);
    mesh.scale.setScalar(0.95 - 0.5 * c);
    mesh.material.opacity = (i ? 0.45 : 0.5) + 0.4 * c;
    mesh.material.color.setHex(c < 1 ? 0xffc15e : 0x6ff0bd);
  });
}

// The flash at contact: a few quick strokes outwards.
const flash = show(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flashPaint()));
flash.renderOrder = 8;
let flashT = 0,
  flashSize = 0;
// The air itself gives way: a ring that opens from the racket when a really big smash goes off.
const ring = show(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ringPaint()));
ring.renderOrder = 6;
ring.visible = false;
let shockT = 1,
  shockBy = 0;
function shock(p, by) {
  ring.position.set(p.x, p.y, p.z);
  shockT = 0;
  shockBy = by;
}

// The shuttle's brushstroke for a hard smash (broad, coral), a stick smash (thin, white) or a perfectly timed hit (pale green). ShuttleView paints it.
const rib = { life: 0, max: 1, wide: 0, alpha: 0, core: new THREE.Color(), tail: new THREE.Color() };
function streakShuttle(core, tail, wide, alpha, life) {
  Object.assign(rib, { life, max: life, wide, alpha });
  rib.core.set(core);
  rib.tail.set(tail);
}
function moveRibbon(dt) {
  if (rib.life > 0) rib.life -= dt;
  shuttle.stroke = rib.life > 0 && !S.replay ? rib : null;
}

// A faint after-image where a dash, lunge or dive began: the limbs of that moment, drawn in slanting lines like the shade in a comic, so it stays see-through.
const LIMBS = 13,
  GHOST = 0.24,
  limbGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1),
  ghosts = [0xcfe6dc, 0xefb09c].map((color, i) => {
    const mesh = show(new THREE.InstancedMesh(limbGeo, hatchPaint(color), LIMBS));
    mesh.renderOrder = 2;
    return { mesh, t: 0, i };
  });
let posed = null; // the players as last drawn
function limb(mesh, n, a, b, r) {
  A.copy(b).sub(a);
  const l = A.length();
  Q.setFromUnitVectors(UP, l ? A.divideScalar(l) : UP);
  mesh.setMatrixAt(n, M.compose(P.copy(a).add(b).multiplyScalar(0.5), Q, Sc.set(r, l + r * 0.6, r)));
}
function ghost(i) {
  const p = posed?.[i];
  if (!p || set.effects !== 'Full') return;
  const g = ghosts[i],
    m = g.mesh;
  let n = 0;
  m.scale.setScalar(p.size ?? 1);
  limb(m, n++, p.hip, p.chest, 0.125);
  limb(m, n++, p.chest, p.head, 0.085);
  limb(m, n++, p.shoulders[0], p.shoulders[1], 0.062);
  for (const k of [0, 1]) {
    limb(m, n++, p.shoulders[k], p.elbows[k], 0.041);
    limb(m, n++, p.elbows[k], p.hands[k], 0.034);
    limb(m, n++, p.hips[k], p.knees[k], 0.066);
    limb(m, n++, p.knees[k], p.feet[k], 0.046);
    limb(m, n++, p.hip, p.hips[k], 0.075);
  }
  m.count = n;
  m.instanceMatrix.needsUpdate = true;
  g.t = GHOST;
}

// Things written on the screen.
const el = (tag, id, parent = document.body) => {
  const e = document.createElement(tag);
  e.id = id;
  parent.append(e);
  return e;
};
const speedEl = el('div', 'speed', $('hud')),
  streakEl = el('div', 'streak', $('hud')),
  calloutEl = el('div', 'callout', $('hud'));
function replayAnim(e, cls) {
  e.classList.remove(cls);
  void e.offsetWidth;
  e.classList.add(cls);
}
function callout(text) {
  calloutEl.textContent = text;
  replayAnim(calloutEl, 'go');
}

let streak = 0,
  punch = 0,
  hitAt = -9,
  hold = 0,
  swung = [0, 0], // the flight that each player was last heard swinging at
  rising = false, // the crowd is drawing its breath
  smashes = 0, // in this rally
  blow = 0, // weight of the smash in the air, for where it lands
  nextBeat = 0,
  game = null,
  isMatchPoint = false,
  wave = 0;
function setStreak(n) {
  streak = n;
  streakEl.textContent = `Perfect x${n}`;
  streakEl.classList.toggle('on', n > 1);
  if (n > 1) replayAnim(streakEl, 'bump');
}
// Nothing left in the air or on the floor: for a film of the hall.
export function sweep() {
  for (const b of bits) b.life = 0;
  for (const m of marks) m.life = 0;
  for (const g of ghosts) g.t = 0;
  rib.life = flashT = punch = wave = 0;
  shockT = 1;
  moveBits(0);
  moveMarks(0);
  shuttle.stroke = null;
  for (const o of [ring, flash, ...ghosts.map(g => g.mesh)]) o.visible = false;
}
function reset() {
  setStreak(0);
  for (const b of bits) b.life = 0;
  for (const m of marks) m.life = 0;
  for (const g of ghosts) g.t = 0;
  rib.life = flashT = punch = wave = blow = 0;
  hitAt = -9;
  isMatchPoint = false;
  for (const e of [speedEl, calloutEl]) e.classList.remove('go');
  $('rally').style.removeProperty('--grow');
}

// Called for every event of a real match (never the one playing behind the menu).
export function react(e) {
  const g = S.game,
    who = g.players[e.player],
    mine = e.player === 0,
    fx = strength();
  if (e.type === 'hit') {
    const kind = smashKind(e.name),
      smash = kind !== null,
      stick = kind === 'stick',
      power = kind === 'full' ? smashPower(e.kmh) : 0,
      clean = mine && Math.abs(e.err) <= who.perfect && !e.held,
      hard = kind === 'kill' || power > 0.12;
    if (rising) {
      rising = false;
      sfx.fall(smash ? 0.05 : 0.3); // cut off by the crack
    }
    const came = blow; // the smash this one answers
    blow = kind === 'full' ? Math.max(0.15, power) : 0;
    // Every smash in a rally is worth a little more than the last, and so is getting it back; a long rally that refuses to end climbs as well.
    if (smash && e.kmh > 200) sfx.crowd('smash', (Math.max(power, 0.2) + smashes++ * 0.12) * (mine ? 1 : 0.8), mine);
    else if (came > 0.25 && Math.random() < 0.5 + came * 0.3) sfx.crowd('kept', came * 0.7 + smashes * 0.1, mine);
    else if (g.shots >= 9 && g.shots % 4 === 1) sfx.crowd('rally', crowdLevel(g.shots), mine);
    if (mine) {
      buzz(stick ? 16 : hard ? 25 + Math.round(power * 45) : clean ? 14 : 8);
      setStreak(nextStreak(streak, clean));
      if (clean) sfx.ping(streak, e.pt.x);
    }
    if (who.diving && g.now < who.lungeUntil && g.traj.net !== 'net') {
      callout(mine ? 'Great save!' : 'Saved!');
      sfx.crowd('save', mine ? 1 : 0.7);
      if (mine) buzz(90);
    }
    rib.life = 0;
    if (smash) shuttle.past = []; // the streak starts at the racket, not up where the shuttle came from
    if (!fx) return;
    // kick of the camera: much more for your own smash than for theirs
    const kick = stick ? 0.16 : smash ? (0.3 + power * 1.7) * (mine ? 1 : 0.45) : 0;
    if (set.effects === 'Full') {
      punch = Math.max(punch, kick);
      S.shake = Math.max(S.shake, kick);
      if (hard && (mine || power > 0.5)) {
        hitAt = g.now;
        hold = holdFor(power) * (mine ? 1 : 0.6);
      }
    }
    if (stick) streakShuttle(0xffffff, 0x9fcfd8, 0.03, 0.95, 0.2);
    else if (hard) streakShuttle(0xe8623f, 0xfff3e2, 0.05 + power * 0.075, 0.94, 0.35 + power * 0.3);
    else if (clean) streakShuttle(0xaee3cd, 0xf4fbf5, 0.04, 0.85, 0.5);
    if (smash || clean) {
      flash.position.set(e.pt.x, e.pt.y, e.pt.z);
      flashT = 0.11;
      flashSize = stick ? 0.16 : smash ? 0.2 + power * 0.55 : 0.18;
      if (power > 0.25) shock(e.pt, power * (mine ? 1 : 0.7));
      if (stick) shards(e.pt, 5, 0xe6f2f2, 4.5);
      else shards(e.pt, smash ? 5 + power * 34 : 7, smash ? 0xf0a27f : 0xbfe8d6, 2 + power * 5);
    }
    if (!stick && smash && e.kmh > 250) {
      speedEl.style.setProperty('--big', 1 + power * 0.35);
      speedEl.textContent = e.kmh;
      const unit = document.createElement('small');
      unit.textContent = 'km/h';
      speedEl.append(unit);
      speedEl.classList.toggle('theirs', !mine);
      replayAnim(speedEl, 'go');
    }
  } else if (e.type === 'whiff' && mine) setStreak(0);
  else if (e.type === 'jump' || e.type === 'landed') {
    if (mine && e.type === 'landed') buzz(12);
    const c = e.charge ?? 0;
    if (mine && c > 0.3 && e.type === 'jump') buzz(22);
    if (e.type === 'jump' && (c > 0.15 || Math.random() < 0.4)) {
      rising = true;
      sfx.rise((0.35 + c * 0.65) * (mine ? 1 : 0.8));
    }
    if (fx) {
      mark(
        who.x,
        who.z,
        0,
        0.25,
        (e.type === 'landed' ? 1.25 : 0.95) + c * 0.75,
        0.38 + c * 0.1,
        (e.type === 'landed' ? 0.6 : 0.4) + c * 0.25,
      );
      if (c > 0.3) dust.puff(who.x, who.z, Math.round((3 + c * 5) * fx));
      if (c > 0.6 && e.type === 'jump') ghost(e.player);
    }
  } else if (e.type === 'charge') {
    rising = true;
    sfx.rise(mine ? 0.3 : 0.22);
  } else if (e.type === 'jarred') {
    // they only just got a racket on it: shaken strings, and chalk behind the heels
    if (mine) buzz([20, 25, 20]);
    if (!fx) return;
    dust.puff(who.x, who.z + who.side * 0.2, Math.round(2 + e.by * 4 * fx), 0, who.side * (0.5 + e.by));
    if (set.effects === 'Full' && mine) S.shake = Math.max(S.shake, 0.3 + e.by * 0.6);
  } else if (e.type === 'dash' || e.type === 'lunge' || e.type === 'dive') {
    if (mine) buzz(8);
    if (fx) {
      dust.puff(who.x, who.z, 5, -(who.step?.x ?? 0) * 0.9, -(who.step?.z ?? 0) * 0.9);
      ghost(e.player);
    }
  } else if (e.type === 'slide') {
    if (mine) buzz(60);
    const d = who.lungeDir;
    if (fx && d) mark(who.x - d.x * 0.45, who.z - d.z * 0.45, 1, 0.7, 1.5, 1.1, 0.4, Math.atan2(d.x, d.z));
  } else if (e.type === 'point') {
    sfx.chime(e.winner === 0 ? 'you' : 'them');
    if (fx && e.clean && blow) {
      // a smash that nobody reached leaves its mark on the floor
      mark(e.spot.x, e.spot.z, 2, 0.12, 0.3 + blow * 0.5, 1.2 + blow, 0.5 + blow * 0.4, rnd(0, 6));
      mark(e.spot.x, e.spot.z, 0, 0.15, 0.5 + blow * 1.1, 0.34, 0.35 + blow * 0.4);
      dust.puff(e.spot.x, e.spot.z, Math.round((3 + blow * 9) * fx), 0, (e.winner ? 1 : -1) * blow);
      if (set.effects === 'Full') S.shake = Math.max(S.shake, blow * 0.6);
    }
    blow = 0;
    if (e.winner === 0 && g.phase !== 'over') confetti(28, you().x, 2.3, you().z - 0.8, 1.2, 0.5);
    rib.life = 0;
  } else if (e.type === 'game') {
    sfx.chime('game', 1);
    sfx.crowd('point', 0.95, e.winner === 0);
  } else if (e.type === 'match') {
    sfx.chime('match', 1);
    sfx.crowd(e.winner === 0 ? 'won' : 'lost', 1, e.winner === 0);
    if (e.winner === 0) {
      wave = 3;
      buzz([60, 60, 60, 60, 120]);
    }
  } else if (e.type === 'next') {
    smashes = 0;
    const foe = g.players[1],
      onto = foe.level?.wits ? ducking(foe) : 0; // a career opponent who has learned what is coming: say so, once for each time
    if (onto < 0.2) foe.warned = false;
    if (matchPoint(g.score, g.games, g.target, g.win) >= 0) callout('Match point');
    else if (onto > 0.6 && !foe.warned) {
      foe.warned = true;
      callout('They expect the smash');
    } else if (Math.random() < 0.55) sfx.crowd('wait', 0.5);
  }
}
const you = () => S.game.players[0];
// How hard each stroke cuts the air, 0 to 1.
const SWING = { smash: 1, clear: 0.6, drive: 0.65 };

// The players to draw. Just after your hard smash they hang back a few hundredths of a second and then catch up: the shuttle,
// the rules and your thumbs carry on regardless.
export function drawn(frames, poses) {
  posed = poses;
  const since = S.game.now - hitAt,
    lag = since < hold * (1 + 1 / CATCH_UP) ? holdLag(since, hold) : 0;
  if (lag <= 0.004 || S.paused) return poses;
  const at = S.game.now - lag;
  let i = frames.length - 1;
  while (i > 0 && frames[i - 1].t >= at - 1e-6) i--;
  return (posed = frames[i]?.poses ?? poses);
}

// The hall: daylight while it is calm; darker round a lit court as a rally gets fierce, near the end of a game, and for a big match. hall.mood goes there slowly.
function light(playing, rally, tense, heat) {
  const g = S.game;
  let v = 0;
  if (playing) {
    const near = Math.max(...g.score) - (g.target - 4);
    v = 0.06 * (S.stage?.importance ?? 0) + (near > 0 ? Math.min(0.2, near * 0.07) : 0) + (tense ? 0.25 : 0);
    if (rally) v += Math.min(0.75, heat * 1.1 + smashes * 0.15);
    else if (g.phase !== 'over') v += Math.min(0.3, smashes * 0.08);
  }
  hall.mood(v * (strength() ? 1 : 0.4));
  // the board on the wall keeps the score, under the names on the screen
  if (playing) hall.score(...g.score, $('name0').textContent, $('name1').textContent);
  else hall.score();
}

let waved = 0,
  was = false,
  hallFor = null;
export function update(real, dt, ms) {
  const playing = S.mode === 'play';
  if (S.game !== game || playing !== was) {
    was = playing;
    game = S.game;
    reset();
  }
  if (S.stage !== hallFor) setHall((hallFor = S.stage)); // who has come to watch this one
  const live = playing && !S.paused && !S.replay;
  if (punch > 0.01) {
    camera.fov -= punch * 2.4;
    camera.updateProjectionMatrix();
    punch *= Math.exp(-real * 12);
  }
  if (flashT > 0) flashT -= dt;
  if (shockT < 1) shockT = Math.min(1, shockT + dt / 0.32);
  ring.visible = shockT < 1 && !S.replay;
  if (ring.visible) {
    ring.quaternion.copy(camera.quaternion);
    ring.scale.setScalar(0.15 + (1 - (1 - shockT) ** 3) * (0.7 + shockBy * 1.3));
    ring.material.uniforms.a.value = 0.75 * (1 - shockT) ** 1.6;
  }
  flash.visible = flashT > 0 && !S.replay;
  if (flash.visible) {
    flash.quaternion.copy(camera.quaternion);
    flash.scale.setScalar(flashSize * (1.3 - flashT * 5) * 1.5);
    flash.material.uniforms.a.value = Math.min(1, flashT / 0.05);
  }
  if (wave > 0 && dt > 0 && (waved -= real) <= 0) {
    wave--;
    waved = 0.7;
    const me = you();
    confetti(70, me.x * 0.5, 3.1, me.z - 3, 2.6, 1.8);
  }
  moveBits(dt);
  moveMarks(dt);
  moveRibbon(dt);
  showLoads();
  for (const g of ghosts) {
    if (g.t > 0) g.t -= dt;
    g.mesh.visible = g.t > 0 && !S.replay;
    g.mesh.material.uniforms.a.value = g.t / GHOST;
  }

  // The crowd: louder and livelier the longer the rally, hushed with a heartbeat at match point.
  const rally = playing && S.game.phase === 'rally',
    tense =
      playing && S.game.phase !== 'over' && matchPoint(S.game.score, S.game.games, S.game.target, S.game.win) >= 0,
    heat = rally ? crowdLevel(S.game.shots) : 0;
  isMatchPoint = tense;
  light(playing, rally, tense, heat);
  if (live && heat > 0.15) hall.cheer(heat * (tense ? 0.15 : 0.4) * strength());
  const grow = rally && strength() ? 1 + heat * 0.45 : 1;
  if (grow !== update.grow) $('rally').style.setProperty('--grow', (update.grow = grow));
  const scenic = S.scene && !S.scene.calm; // a walk on or a prize giving: the hall is alive, and there is no menu tune over it
  crowdBed(
    scenic ? 0.4 : performance.now() < tasting ? 0.5 : !playing || S.paused ? 0 : tense ? 0.05 : 0.14 + heat * 0.6,
    performance.now() < tasting ? ARENA : undefined,
  );
  if (tense && live && ms > nextBeat) {
    nextBeat = ms + 950;
    sfx.beat();
  }
  music(!playing && !scenic && !S.stage);
  // The whip that leads into a hard shot, once for each swing: just before the strings meet the shuttle, or not at all.
  if (rally && live)
    for (const p of S.game.players) {
      if (swung[p.index] === S.game.traj) continue;
      const due = p.pending?.at ?? (p.key || (p.ai && !p.ai.leave) ? S.game.contact(p)?.t : null);
      if (due == null || due - S.game.now > 0.06) continue;
      swung[p.index] = S.game.traj;
      sfx.whip(SWING[p.pending?.key ?? p.key] ?? 0, Math.max(0, due - S.game.now), p.x, p.index === 1);
    }
  // A crowd that drew its breath for a jump lets it go if nothing comes of it.
  if (rising && !(playing && S.game.players.some(p => p.load || p.y > 0.02))) {
    rising = false;
    sfx.fall(0.35);
  }
}

// What Settings (settings.js) needs from here: calm down after a change, and let the murmur of the hall be heard for a moment.
export function settle() {
  isMatchPoint = false;
}
let tasting = 0; // until when the murmur is let through although no match is on
export const murmur = () => (tasting = performance.now() + 2500);

// Sound may only start after a touch. Every button clicks.
addEventListener(
  'click',
  e => {
    unlock();
    if (e.target.closest?.('button')) sfx.click();
  },
  true,
);
addEventListener('keydown', unlock);
document.addEventListener('visibilitychange', () => sleep(document.hidden));
