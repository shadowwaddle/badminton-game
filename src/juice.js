// The extra reward on top of the match: particles, streaks, the camera's kick, callouts, the crowd, and the settings that tone it all down.
// Everything here is for show and hangs off events the rules already announce. Pools are made once; nothing is created while playing.
import { ducking } from './ai.js';
import * as THREE from 'three';
import './juice.css';
import { sfx, unlock, sleep, setVolumes, setHall, crowdBed, music } from './audio.js';
import { S, $, save, keep } from './state.js';
import { VOLUMES } from './save.js';
import { savePage } from './safe.js';
import { scene, camera, hall, shuttle, dust, repaint } from './stage.js';
import {
  EFFECTS,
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

// Little flat squares: shards off the strings and confetti.
const BITS = 220,
  bits = Array.from({ length: BITS }, () => ({ life: 0 }));
let bitAt = 0;
const bitMesh = show(
  new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), BITS),
);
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
const PARTY = [0xff6b57, 0x6ff0bd, 0xffc15e, 0xb49bff, 0xfffaf0];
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

// Marks on the floor: a ring of dust where someone takes off or lands, and the streak a dive leaves. Drawn in coarse pixels.
const MARKS = 10,
  marks = Array.from({ length: MARKS }, () => ({ life: 0 }));
let markAt = 0;
const markGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
  markInfo = new THREE.InstancedBufferAttribute(new Float32Array(MARKS * 2), 2);
markGeo.setAttribute('info', markInfo);
const markMesh = show(
  new THREE.InstancedMesh(
    markGeo,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'attribute vec2 info; varying vec2 vUv, vI; void main() { vUv = uv; vI = info; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 vUv, vI;
        void main() { vec2 p = (floor(vUv * 24.) + .5) / 12. - 1.; float a;
          if (vI.y < .5) { float r = length(p); a = step(.68, r) * step(r, 1.); }
          else if (vI.y > 1.5) { float r = length(p), s = abs(fract(atan(p.y, p.x) * 1.2732) - .5); a = step(r, .3) + step(s, .5 * (1. - r)) * step(.3, r) * .8; }
          else a = step(abs(abs(p.x) - .45), .22) * (1. - abs(p.y)) * 1.3;
          if (a <= 0.) discard;
          gl_FragColor = vec4(.93, .98, .95, a * vI.x); }`,
    }),
    MARKS,
  ),
);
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
      new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2),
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

// The flash at contact: a small pixel star.
const star = document.createElement('canvas');
star.width = star.height = 17;
{
  const g = star.getContext('2d');
  g.fillStyle = '#fffaf0';
  g.fillRect(8, 0, 1, 17);
  g.fillRect(0, 8, 17, 1);
  g.fillRect(6, 6, 5, 5);
  for (let i = 3; i < 14; i++) {
    g.fillRect(i, i, 1, 1);
    g.fillRect(i, 16 - i, 1, 1);
  }
}
const starMap = new THREE.CanvasTexture(star);
starMap.magFilter = starMap.minFilter = THREE.NearestFilter;
starMap.generateMipmaps = false;
starMap.colorSpace = THREE.SRGBColorSpace;
const flash = show(
  new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: starMap, transparent: true, opacity: 0.85, depthWrite: false }),
  ),
);
let flashT = 0,
  flashSize = 0;
// The air itself gives way: a ring that opens from the racket when a really big smash goes off.
const ring = show(
  new THREE.Mesh(
    new THREE.RingGeometry(0.82, 1, 40),
    new THREE.MeshBasicMaterial({
      color: 0xfff0c8,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  ),
);
ring.visible = false;
let shockT = 1,
  shockBy = 0;
function shock(p, by) {
  ring.position.set(p.x, p.y, p.z);
  shockT = 0;
  shockBy = by;
}

// The streak behind a hard smash (warm, wide) or a perfectly timed hit (mint), laid along the shuttle's recent path.
const LEN = 16,
  ribGeo = new THREE.BufferGeometry(),
  ribAt = new THREE.BufferAttribute(new Float32Array(LEN * 6), 3).setUsage(THREE.DynamicDrawUsage),
  ribTint = new THREE.BufferAttribute(new Float32Array(LEN * 8), 4).setUsage(THREE.DynamicDrawUsage);
ribGeo.setAttribute('position', ribAt);
ribGeo.setAttribute('color', ribTint);
ribGeo.setIndex(
  Array.from({ length: LEN - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat(),
);
const ribbon = show(
  new THREE.Mesh(
    ribGeo,
    new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  ),
);
const rib = { life: 0, max: 1, wide: 0, alpha: 0, core: new THREE.Color(), tail: new THREE.Color(), points: 0 };
function streakShuttle(core, tail, wide, alpha, life) {
  Object.assign(rib, { life, max: life, wide, alpha, points: 0 });
  rib.core.set(core);
  rib.tail.set(tail);
}
function moveRibbon(dt) {
  if (rib.life > 0) rib.life -= dt;
  const past = shuttle.past;
  rib.points = Math.min(LEN, past.length, rib.points + (dt > 0 ? 1 : 0));
  ribbon.visible = rib.life > 0 && rib.points > 2 && !S.replay;
  if (!ribbon.visible) return;
  const fade = Math.min(1, (rib.life / rib.max) * 2.5);
  for (let i = 0; i < LEN; i++) {
    const j = Math.min(i, rib.points - 1),
      q = past[j],
      o = past[Math.min(j + 1, rib.points - 1)],
      u = i / (LEN - 1);
    A.copy(q).sub(o);
    if (!A.lengthSq()) A.copy(past[j - 1] ?? q).sub(q);
    A.cross(B.copy(camera.position).sub(q));
    // thin at the shuttle itself, so the shuttle is never covered
    if (A.lengthSq() > 1e-12) A.normalize().multiplyScalar(rib.wide * Math.min(1, 0.15 + i * 0.3) * (1 - u));
    ribAt.setXYZ(i * 2, q.x + A.x, q.y + A.y, q.z + A.z);
    ribAt.setXYZ(i * 2 + 1, q.x - A.x, q.y - A.y, q.z - A.z);
    C.lerpColors(rib.core, rib.tail, u);
    const a = i === 0 || i >= rib.points ? 0 : rib.alpha * fade * (1 - u);
    ribTint.setXYZW(i * 2, C.r, C.g, C.b, a);
    ribTint.setXYZW(i * 2 + 1, C.r, C.g, C.b, a);
  }
  ribAt.needsUpdate = ribTint.needsUpdate = true;
}

// A faint after-image where a dash, lunge or dive began: the limbs of that moment, drawn as a fine checker so it stays see-through.
const LIMBS = 13,
  GHOST = 0.24,
  limbGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1),
  ghosts = [0xbdf7e0, 0xffb0a4].map((color, i) => {
    const mesh = show(
      new THREE.InstancedMesh(
        limbGeo,
        new THREE.ShaderMaterial({
          depthWrite: false,
          transparent: true,
          uniforms: { c: { value: new THREE.Color(color) }, a: { value: 0 }, px: { value: 3 } },
          vertexShader:
            'void main() { gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
          fragmentShader:
            'uniform vec3 c; uniform float a, px; void main() { vec2 p = floor(gl_FragCoord.xy / px); if (mod(p.x + p.y, 2.) > .5) discard; gl_FragColor = vec4(c, a); }',
        }),
        LIMBS,
      ),
    );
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
const dim = document.createElement('div');
dim.id = 'dim';
$('view').after(dim);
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
  for (const o of [ribbon, ring, flash, ...ghosts.map(g => g.mesh)]) o.visible = false;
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
  dim.classList.remove('on');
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
    if (stick) streakShuttle(0xffffff, 0x8fd8ff, 0.035, 0.95, 0.2);
    else if (hard) streakShuttle(0xfff2c0, 0xff6a2a, 0.06 + power * 0.13, 0.9, 0.35 + power * 0.3);
    else if (clean) streakShuttle(0xeafff5, 0x2fd99a, 0.06, 0.8, 0.5);
    if (smash || clean) {
      flash.position.set(e.pt.x, e.pt.y, e.pt.z);
      flashT = 0.11;
      flashSize = stick ? 0.16 : smash ? 0.2 + power * 0.55 : 0.18;
      if (power > 0.25) shock(e.pt, power * (mine ? 1 : 0.7));
      if (stick) shards(e.pt, 5, 0xdff4ff, 4.5);
      else shards(e.pt, smash ? 5 + power * 34 : 7, smash ? 0xffe2a0 : 0xbdffe2, 2 + power * 5);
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

// Once a frame, after the camera has been placed.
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
    ring.material.opacity = 0.75 * (1 - shockT) ** 1.6;
  }
  flash.visible = flashT > 0 && !S.replay;
  if (flash.visible) {
    flash.quaternion.copy(camera.quaternion);
    flash.scale.setScalar(flashSize * (1.3 - flashT * 5));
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
    g.mesh.material.uniforms.a.value = 0.55 * (g.t / GHOST);
  }

  // The crowd: louder and livelier the longer the rally, hushed with a heartbeat at match point.
  const rally = playing && S.game.phase === 'rally',
    tense =
      playing && S.game.phase !== 'over' && matchPoint(S.game.score, S.game.games, S.game.target, S.game.win) >= 0,
    heat = rally ? crowdLevel(S.game.shots) : 0;
  if (tense !== isMatchPoint) {
    isMatchPoint = tense;
    dim.classList.toggle('on', tense && strength() > 0);
  }
  if (live && heat > 0.15) hall.cheer(heat * (tense ? 0.15 : 0.4) * strength());
  const grow = rally && strength() ? 1 + heat * 0.45 : 1;
  if (grow !== update.grow) $('rally').style.setProperty('--grow', (update.grow = grow));
  const scenic = S.scene && !S.scene.calm; // a walk on or a prize giving: the hall is alive, and there is no menu tune over it
  crowdBed(
    scenic ? 0.4 : performance.now() < tasting ? 0.5 : !playing || S.paused ? 0 : tense ? 0.05 : 0.14 + heat * 0.6,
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

// Settings, reached from the menu and from the pause screen.
// Every kind of sound: its setting, its name, what it is, and a taste of it when you let go of the slider.
const SOUNDS = [
    ['allVol', 'Everything', 'All of it together', () => sfx.hit(200, 0.9, 'drive', 0, false)],
    ['hitVol', 'Racket', 'Strings, net, shuttle on the floor', () => sfx.hit(200, 0.9, 'drive', 0, false)],
    ['blastVol', 'Smash blast', 'The burst behind a big smash', () => sfx.hit(370, 0.9, 'smash', 0, false)],
    [
      'moveVol',
      'Movement',
      'Steps, jumps, landings, the mat',
      () => (sfx.jump(0, false, 0.8), setTimeout(() => sfx.landed(0, false, 0.6), 450)),
    ],
    ['crowdVol', 'Crowd reactions', 'Shouts, claps, drums', () => sfx.crowd('point', 0.8)],
    ['chatVol', 'Crowd chatter', 'The murmur of the hall', () => taste()],
    ['musicVol', 'Music', 'In the menus', null],
    ['chimeVol', 'Chimes', 'Points and perfect streaks', () => sfx.chime('you', 0)],
    ['heartVol', 'Heartbeat', 'At match point', () => sfx.beat()],
    ['clickVol', 'Buttons', 'Every tap in the menus', () => sfx.click()],
  ],
  ROWS = [
    [
      'assist',
      'Swing',
      [
        ['0', 'You let go'],
        ['1', 'Lets go for you'],
      ],
    ],
    [
      'picture',
      'Picture',
      [
        ['Best', 'Best'],
        ['Balanced', 'Balanced'],
        ['Saver', 'Battery saver'],
      ],
    ],
    ['effects', 'Effects', EFFECTS.map(v => [v, v])],
    [
      'vibrate',
      'Vibration',
      [
        [true, 'On'],
        [false, 'Off'],
      ],
    ],
  ];
const panel = el('div', 'settings');
panel.hidden = true;
const box = document.createElement('div');
box.className = 'panel';
box.innerHTML =
  '<header><button data-tab="options">Options</button><button data-tab="sound">Sound</button><button data-tab="tips">How to play</button><button data-tab="save">Save & reset</button></header><div class="options"></div><div class="sounds"></div><div class="sf-page"></div>';
panel.append(box);
const general = box.querySelector('.options'),
  sounds = box.querySelector('.sounds'),
  tips = $('tips'),
  saving = box.querySelector('.sf-page'),
  drawSaving = savePage(saving);
box.append(tips);
function tab(name) {
  general.hidden = name !== 'options';
  sounds.hidden = name !== 'sound';
  tips.hidden = name !== 'tips';
  saving.hidden = name !== 'save';
  if (name === 'save') drawSaving();
  for (const b of box.querySelectorAll('[data-tab]')) b.classList.toggle('on', b.dataset.tab === name);
  box.scrollTop = 0;
}
box.firstChild.onclick = e => e.target.dataset.tab && tab(e.target.dataset.tab);
const apply = () => {
  setVolumes(Object.fromEntries(SOUNDS.map(([k]) => [k.slice(0, -3), set[k]])));
  if (!strength()) dim.classList.remove('on');
  isMatchPoint = false;
};
function paint() {
  for (const s of box.querySelectorAll('[data-vol]')) {
    s.value = set[s.dataset.vol];
    share(s);
  }
  for (const b of box.querySelectorAll('[data-k]')) {
    const on = String(set[b.dataset.k]) === b.dataset.v;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
  }
}
for (const [key, label, options] of ROWS) {
  const row = document.createElement('div');
  row.className = 'opts';
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', label);
  row.innerHTML = `<span>${label}</span>`;
  for (const [value, text] of options) {
    const b = document.createElement('button');
    Object.assign(b.dataset, { k: key, v: value });
    b.textContent = text;
    b.onclick = () => {
      set[key] = value;
      keep();
      apply();
      paint();
      if (key === 'picture') repaint();
      if (key === 'assist' && S.game && !S.game.live) S.game.assist = value === '1';
      if (key === 'vibrate') buzz(40);
    };
    row.append(b);
  }
  general.append(row);
}
let tasting = 0; // until when the murmur is let through although no match is on
const taste = () => (tasting = performance.now() + 2500);
for (const [key, label, what, play] of SOUNDS) {
  const row = document.createElement('label');
  row.className = 'vol';
  row.innerHTML = `<span>${label}<small>${what}</small></span><input type="range" min="0" max="4" step="0.2" data-vol="${key}" /><output></output>`;
  const slide = row.querySelector('input');
  slide.oninput = () => {
    set[key] = +slide.value;
    apply();
    share(slide);
  };
  slide.onchange = () => {
    keep();
    unlock();
    if (set[key]) play?.();
  };
  sounds.append(row);
}
function share(slide) {
  const part = slide.value / 4;
  slide.style.setProperty('--at', `${part * 100}%`);
  slide.nextElementSibling.textContent = part ? `${Math.round(part * 100)}%` : 'Off';
}
const usual = document.createElement('button');
usual.className = 'usual';
usual.textContent = 'Put the sound back as it was made';
usual.onclick = () => {
  Object.assign(set, VOLUMES);
  keep();
  apply();
  paint();
};
sounds.append(usual);
const done = document.createElement('button');
done.className = 'done';
done.textContent = 'Done';
done.onclick = () => (panel.hidden = true);
box.firstChild.append(done);
const learn = document.createElement('button');
learn.className = 'learn';
learn.textContent = 'Play the tutorial';
tips.prepend(learn);
// The tutorial starts from the menu only: in the middle of a match it would throw the match away.
export const onLearn = fn =>
  (learn.onclick = () => {
    panel.hidden = true;
    fn();
  });
export function openSettings(page = 'options') {
  paint();
  tab(page);
  learn.hidden = S.mode !== 'menu';
  panel.hidden = false;
}
function open(e) {
  openSettings();
  e.currentTarget.blur();
}
$('settingsOpen').onclick = open;
const pauseBtn = document.createElement('button');
pauseBtn.id = 'settingsPause';
pauseBtn.textContent = 'Settings';
pauseBtn.onclick = open;
$('quit').before(pauseBtn);
apply();

// Sound may only start after a touch. Every button clicks.
addEventListener(
  'click',
  e => {
    unlock();
    if (e.target.closest?.('button')) sfx.click();
  },
  true,
);
addEventListener('keydown', e => {
  unlock();
  if (e.code === 'Escape' && !panel.hidden) {
    panel.hidden = true;
    e.stopImmediatePropagation(); // closing the panel is all it does
  }
});
document.addEventListener('visibilitychange', () => sleep(document.hidden));
// Carrying on the match, or leaving for another screen, closes the panel.
export const closeSettings = () => (panel.hidden = true);
