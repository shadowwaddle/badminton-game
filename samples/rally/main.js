// Nine all: one rally in the new look. Even daylight while the rally is gentle; as it gets fierce the hall goes dark around the lamps over the court.
import '@fontsource-variable/fraunces/full.css';
import * as THREE from 'three';
import { Easel, LIGHT } from '../people/look.js';
import { Puppet } from './puppet.js';
import { rally as write } from './rally.js';
import { hall } from './hall.js';
import { Stroke } from './stroke.js';
import { sfx, unlock, setHall } from '../../src/audio.js';

const $ = q => document.querySelector(q),
  { clamp, lerp, smoothstep } = THREE.MathUtils,
  canvas = $('#view'),
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
const phone = matchMedia('(pointer: coarse)').matches,
  easel = new Easel(renderer, { shadow: phone ? 2048 : 4096 }),
  scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(40, 1, 0.3, 40);
camera.layers.enable(1);
LIGHT.uSun.value.set(-0.62, 0.86, 0.3).normalize();
easel.u.uGlow.value.set(0.8, 0.5, 0.012);
easel.away = 9;
LIGHT.uLift.value = phone ? 0.018 : 0.012;
easel.sun.far = 22;

let size = 1,
  R,
  H,
  stroke,
  t = 0,
  playing = false,
  side = 0,
  sideTo = 0,
  heard = 0,
  told = false,
  fade = -1,
  switched = false,
  angle = 41;

function fit() {
  const w = innerWidth,
    h = innerHeight,
    px = Math.min(devicePixelRatio, 2) * size;
  renderer.setPixelRatio(px);
  renderer.setSize(w, h, false);
  easel.size(Math.round(w * px), Math.round(h * px));
  easel.u.uLine.value = Math.max(1, (h * px) / 900);
  lens();
}
function lens() {
  camera.aspect = innerWidth / innerHeight;
  camera.fov = 2 * Math.atan(Math.tan((angle * Math.PI) / 360) * Math.max(1, 1.45 / camera.aspect)) * (180 / Math.PI);
  camera.updateProjectionMatrix();
}
addEventListener('resize', fit);

// How fierce it is, from calm (0) to wild (1), and who is on top (-1 you, 1 Nico).
const HEAT = [0, 0, 0.08, 0.16, 0.3, 0.8, 0.72, 0.82, 1],
  EDGE = [0, 0, -0.35, 0.1, 0.05, 0.85, 0.5, -0.25, -1];
function at(list, time, slow) {
  let v = 0;
  R.hits.forEach((h, i) => (v += (list[i] - (list[i - 1] ?? 0)) * smoothstep(time, h.t - 0.12, h.t + slow)));
  return v;
}
const heat = time => at(HEAT, time, 0.55) * (1 - 0.85 * smoothstep(time, R.end + 0.5, R.end + 3));

const eye = new THREE.Vector3(),
  look = new THREE.Vector3(),
  mid = new THREE.Vector3(),
  soft = { x: 0, z: 3, bx: 0, by: 1.5 };
function film(dt) {
  const me = R.P[0].root(t),
    he = R.P[1].root(t),
    b = R.birdie(t),
    k = 1 - Math.exp(-dt * 3.2);
  soft.x += (me.x - soft.x) * k;
  soft.z += (me.z - soft.z) * k;
  soft.bx += (b.x - soft.bx) * k;
  soft.by += (clamp(b.y, 0.8, 5) - soft.by) * k;
  side += (sideTo - side) * (1 - Math.exp(-dt * 3));
  const before = 1 - smoothstep(t, 0, 1.6),
    after = smoothstep(t, R.end + 0.4, R.end + 3.4);
  eye.set(
    soft.x * 0.6 + before * 1.1 - after * 0.5,
    3.15 + before * 0.25,
    Math.min(13.3, soft.z * 0.95 + 6.3 - after * 0.9),
  );
  look.set(soft.x * 0.34 + soft.bx * 0.14, 0.55 + soft.by * 0.14, -1.2);
  if (side > 0.001) {
    const s = side * side * (3 - 2 * side);
    const z = ((soft.z + he.z) / 2) * 0.95;
    eye.lerp(mid.set(8.6, 4.0, z + 0.4), s);
    look.lerp(mid.set(-0.6, 0.75 + soft.by * 0.08, z), s);
  }
  // a hard hit pushes the picture once, and it settles
  for (const h of R.hits)
    if (h.does === 'smash' && t > h.t && t < h.t + 0.4) {
      const u = (t - h.t) / 0.4;
      eye.y += Math.sin(u * 26) * 0.022 * (1 - u) ** 2;
      eye.x += Math.cos(u * 21) * 0.016 * (1 - u) ** 2;
    }
  // it needs a wider view there, and the light moves round so that it still falls on their faces
  const wide = 41 + 16 * side;
  if (wide !== angle) {
    angle = wide;
    lens();
    LIGHT.uSun.value.set(-0.62 + 1.2 * side, 0.86, 0.3 - 0.1 * side).normalize();
  }
  camera.position.copy(eye);
  camera.lookAt(look);
  camera.updateMatrixWorld();
  mid.set((me.x + he.x) / 2, 0.9, (me.z + he.z) / 2);
  return Math.hypot(me.x - he.x, me.z - he.z) / 2 + 1.7;
}

const face = new THREE.Vector3(),
  up = new THREE.Vector3(0, 1, 0);
function move(dt) {
  const b = R.birdie(t),
    p = new THREE.Vector3(b.x, b.y, b.z);
  // when it is over they look at each other
  const over = smoothstep(t, R.end + 0.9, R.end + 1.5);
  R.P.forEach((who, i) => {
    const o = R.P[1 - i].root(t);
    who.update(t, dt, p.clone().lerp(face.set(o.x, 1.5, o.z), over));
  });
  H.bird.position.copy(p);
  if (!b.down && Math.hypot(b.vx, b.vy, b.vz) > 1e-5)
    H.bird.quaternion.setFromUnitVectors(up, face.set(-b.vx, -b.vy, -b.vz).normalize());
  // a little larger the further away it is, so it can always be read
  H.bird.scale.setScalar(b.held ? 1 : clamp(0.75 + camera.position.distanceTo(p) * 0.075, 1.1, 1.8));
}

// The line under the score runs coral towards whoever is on top.
function tell() {
  const e = at(EDGE, t, 0.5) * (1 - smoothstep(t, R.end + 1.5, R.end + 3));
  $('#edge').style.transform = `scaleX(${e.toFixed(3)})`;
  const won = t > R.end + 0.35;
  if (won !== told) H.score((told = won) ? 10 : 9, 9);
  $('#score').classList.toggle('up', won);
  $('#word').textContent = 'Ten, nine';
  $('#word').classList.toggle('on', t > R.end + 0.7 && t < R.end + 3.3);
}
// Between one thing and the next the lights go down and come up again.
function dim(dt) {
  if (fade < 0) return;
  fade += dt / 1.1;
  $('#dark').style.opacity = Math.min(smoothstep(fade, 0, 0.45), 1 - smoothstep(fade, 0.55, 1)).toFixed(3);
  if (fade >= 0.5 && !switched) {
    switched = true;
    t = heard = 0;
    playing = true;
    $('#start').hidden = true;
  }
  if (fade >= 1) fade = -1;
}
const begin = () => {
  if (!R || fade >= 0) return;
  fade = 0;
  switched = false;
};

// The game's own sounds: strings, shoes, the floor, and the people when it is over. Nothing else is added.
let loud = false;
const steps = [null, null];
function sound() {
  while (heard < R.hits.length && R.hits[heard].t <= t) {
    const h = R.hits[heard++];
    if (loud) sfx.hit(h.speed * 3.6 * 1.25, 1, h.does, h.at.x, h.who === 1);
  }
  R.P.forEach((p, i) => {
    if (p.landed && p.landed !== steps[i]) {
      steps[i] = p.landed;
      if (loud && t < R.end) sfx.step(clamp(p.landed.far * 0.5, 0.12, 0.5), p.landed.x, i === 1);
    }
  });
  if (heard === R.hits.length && t > R.end) {
    heard++;
    if (loud) (sfx.land(R.hits.at(-1).path.land.x), sfx.crowd('point', 0.9, true), sfx.chime('you', 0.7));
  }
}

let clock = 0;
function picture(dt) {
  move(dt);
  const r = film(dt);
  H.mood(heat(t), clock);
  stroke.update(R, t, camera);
  tell();
  easel.draw(scene, camera, mid, r);
}
let last = 0,
  slow = 0,
  quick = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const gap = (now - last) / 1000,
    dt = Math.min(0.05, gap);
  last = now;
  clock += dt;
  if (playing) t = Math.min(R.long, t + dt);
  if (t >= R.long && fade < 0 && playing) begin();
  sound();
  dim(dt);
  picture(dt);
  // a picture that comes late is drawn a little smaller next time
  if (gap > 0.0215 && gap < 0.2) slow++;
  if (++quick >= 60) {
    if (slow > 18 && size > 0.5) {
      size *= 0.86;
      fit();
    }
    slow = quick = 0;
  }
}

const [you, nico] = await Promise.all([Puppet.from('you'), Puppet.from('nico')]);
R = write(you, nico);
H = hall(LIGHT);
stroke = new Stroke(H.U);
scene.add(H.group, you.group, nico.group, stroke.mesh);
fit();
// Everything is drawn once before the start, the brushstroke too, so nothing has to be made ready in the middle of the rally.
move(0);
t = R.hits[5].t + 0.2;
picture(0);
easel.draw(scene, camera, mid, 6);
renderer.getContext().finish();
t = 0;
R.P.forEach(p => (p.feet = null));
globalThis.state = () => ({ t, size, end: R.end });
// for stills: everything up to a moment, then one picture
globalThis.still = (to, fromSide = 0, warm = 0, near = null) => {
  playing = false;
  document.querySelector('#start').hidden = true;
  side = sideTo = fromSide;
  for (t = 0; t < to - 1 / 60; t += 1 / 60) {
    move(1 / 60);
    film(1 / 60);
  }
  t = to;
  clock = 20 + to + warm;
  picture(1 / 60);
  if (near) {
    // up close on one of them, from any side
    const o = R.P[near.who].root(t);
    camera.position.set(o.x + Math.sin(near.turn) * near.far, near.up ?? 1.7, o.z + Math.cos(near.turn) * near.far);
    camera.lookAt(o.x, 1.05 + (near.high ?? 0), o.z);
    camera.updateMatrixWorld();
    easel.draw(scene, camera, mid.set(o.x, 1, o.z), 2.2);
  }
};
if (!new URLSearchParams(location.search).has('still')) {
  requestAnimationFrame(loop);
  $('#hint').textContent = 'Tap to play';
}
$('#start').onclick = () => {
  begin();
  unlock();
  setHall({ crowd: 0.5, importance: 1, kind: 'national' });
  loud = true;
};
$('#again').onclick = begin;
$('#side').onclick = () => {
  sideTo = 1 - sideTo;
  $('#side').textContent = sideTo ? 'Watch from behind' : 'Watch from the side';
};
