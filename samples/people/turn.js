// One person at a time. Drag to turn them round, tap a name for the next, and a button to go up close.
import * as THREE from 'three';
import { load, material, Easel, LIGHT } from './look.js';

const $ = q => document.querySelector(q);
const sun = (deg, h = 0.62) =>
  new THREE.Vector3(Math.sin((deg * Math.PI) / 180), h, Math.cos((deg * Math.PI) / 180)).normalize();
// Everyone has their own hour of the day.
const CAST = [
  ['you', 'You', sun(-45), 0x8fa9ad, 0x33464f, 0xc65a3a],
  ['nico', 'Nico', sun(-35), 0x9a7a74, 0x2f2b38, 0xc4452f],
  ['priya', 'Priya', sun(-50, 0.5), 0xc98f5c, 0x4d3746, 0xe2b265],
  ['jo', 'Jo', sun(-40), 0xc99a94, 0x5a4656, 0xf0d2b0],
  ['rin', 'Rin', sun(-35, 0.7), 0xa9c0c4, 0x3b5662, 0xe8e2d2],
  ['mum', 'Mum', sun(-55, 0.5), 0x7f8f82, 0x2b3836, 0xd08a4a],
  ['coach', 'Coach Okafor', sun(-40, 0.6), 0x7f8c98, 0x2f3442, 0xb0523c],
  ['sam', 'A rival', sun(-40, 0.6), 0x7ea098, 0x2d4644, 0xd9a24c],
];

const canvas = $('#view'),
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
const easel = new Easel(renderer, { shadow: 2048 }),
  scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(20, 1, 0.1, 20);
camera.layers.enable(1);
easel.u.uFloor.value = 1;

const START = 0.2,
  here = new Map();
let now = null,
  turn = START,
  spin = 0,
  near = 0,
  nearTo = 0,
  drawn = '',
  wanted = '';

async function get(name) {
  if (!here.has(name)) {
    const [who] = await load(`./data/${name}`);
    who.group = new THREE.Group();
    const skin = Math.random();
    for (const p of who.parts) {
      const m = new THREE.Mesh(p.geo, material(p.kind, p.kind === 'skin' ? skin : undefined));
      m.frustumCulled = false;
      if (p.kind === 'ink' || p.name === 'glasses') m.layers.set(1);
      who.group.add(m);
    }
    here.set(name, who);
  }
  return here.get(name);
}

const nav = $('nav');
for (const [name, title] of CAST) {
  const b = document.createElement('button');
  b.textContent = title;
  b.dataset.name = name;
  b.onclick = () => show(name);
  nav.append(b);
}
async function show(name) {
  wanted = name;
  for (const b of nav.children) b.setAttribute('aria-pressed', b.dataset.name === name);
  const [, title, light, top, low, accent] = CAST.find(c => c[0] === name);
  $('#who b').textContent = title;
  $('#who span').textContent = here.has(name) ? '' : 'Getting ready…';
  let who;
  try {
    who = await get(name);
  } catch {
    if (wanted === name) $('#who span').textContent = 'Could not be loaded. Tap the name to try again.';
    return;
  }
  if (wanted !== name) return;
  if (now) scene.remove(now.group);
  scene.add(who.group);
  now = who;
  turn = START;
  spin = 0;
  $('#who span').textContent = `${who.tall} cm`;
  LIGHT.uSun.value.copy(light);
  for (const [k, c] of [['uTop', top], ['uLow', low], ['uAccent', accent]]) easel.u[k].value.set(c); // prettier-ignore
  easel.u.uSeed.value = CAST.findIndex(c => c[0] === name) * 3 + 1;
  drawn = '';
}

const near_ = $('#near');
near_.onclick = () => {
  nearTo = 1 - nearTo;
  if (nearTo) turn = START;
  spin = 0;
  near_.textContent = nearTo ? 'See the whole figure' : 'See the face';
};
let hold = null;
canvas.onpointerdown = e => {
  hold = { x: e.clientX, id: e.pointerId };
  canvas.setPointerCapture(e.pointerId);
  spin = 0;
};
canvas.onpointermove = e => {
  if (!hold || hold.id !== e.pointerId) return;
  spin = ((e.clientX - hold.x) / innerWidth) * 5;
  turn += spin;
  hold.x = e.clientX;
};
canvas.onpointerup = canvas.onpointercancel = () => (hold = null);

const a = new THREE.Vector3(),
  b = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  if (!now) return;
  if (!hold) turn += spin *= 0.93;
  near += (nearTo - near) * 0.12;
  if (Math.abs(nearTo - near) < 0.001) near = nearTo;
  const w = innerWidth,
    h = innerHeight,
    dpr = Math.min(devicePixelRatio, 2),
    key = [now.name, turn.toFixed(4), near.toFixed(4), w, h].join();
  if (key === drawn) return; // nothing moved: draw nothing
  if (!drawn.endsWith(`${w},${h}`)) {
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    easel.size(Math.round(w * dpr), Math.round(h * dpr));
    easel.u.uLine.value = dpr * 0.6;
  }
  drawn = key;
  const [ex, ey, ez] = now.eye,
    k = near * near * (3 - 2 * near),
    c = Math.cos(turn),
    s = Math.sin(turn);
  now.group.rotation.y = turn;
  const names = 64 / h; // room for the names under the feet
  a.set(0, 0.92 - names * 1.2, 0).lerp(b.set(ex * c + ez * s - 0.02 * s, ey - 0.03, ez * c - ex * s - 0.06), k);
  camera.aspect = w / h;
  camera.fov = 19 * (1 + names * 0.9) * (1 - k) + 9 * k;
  camera.position.set(a.x, a.y + 0.22 - 0.19 * k, a.z + 6.6 - 4.2 * k);
  camera.lookAt(a);
  camera.updateProjectionMatrix();
  scene.updateMatrixWorld();
  easel.draw(scene, camera, b.set(0, 0.95, 0).lerp(a, k), 1.35 - 0.85 * k);
}
show('you');
frame();
globalThis.now = () => now?.name;
