// The stage: renderer, hall, the two bodies, markers on the floor, and how sharp a picture this device can keep up with.
import * as THREE from 'three';
import { buildHall, ShuttleView, Dust, Contact } from './scene.js';
import { Character } from './character.js';
import { Picture } from './picture.js';
import { S, $, save, keep } from './state.js';

export const renderer = new THREE.WebGLRenderer({
  canvas: $('view'),
  antialias: false,
  powerPreference: 'high-performance',
});
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.info.autoReset = true;
export const scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
{
  // what glossy things reflect: a dim hall with bright strips overhead
  const env = new THREE.Scene(),
    put = (w, h, d, x, y, z, c, k = 1) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }),
      );
      m.position.set(x, y, z);
      env.add(m);
    };
  put(30, 12, 30, 0, 5, 0, 0x5d7476, 0.6);
  put(30, 0.1, 30, 0, -0.9, 0, 0x6f8a82, 0.6);
  for (const x of [-5, 5]) put(0.7, 0.1, 24, x, 9, 0, 0xffffff, 14);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(env, 0.02).texture;
  scene.environmentIntensity = 0.55;
  pm.dispose();
}
export const picture = new Picture(renderer, scene);
export const hall = buildHall(scene),
  shuttle = new ShuttleView(scene),
  dust = new Dust(scene),
  under = [new Contact(scene), new Contact(scene)];
const looks = [
  {
    skin: 0xd6956a,
    shirt: 0x35609c,
    panel: 0xf3e6c8,
    shorts: 0xf1e7d2,
    sock: 0xf6eedd,
    stripe: 0x2f5fa8,
    shoe: 0xe9e2d2,
    sole: 0xc7553a,
    hair: 0x2b1a14,
    trim: 0xf3e6c8,
    dark: 0x1c3560,
    ink: '#f7edd6',
    name: 'FEATHER',
    number: '8',
  },
  {
    skin: 0xdda277,
    shirt: 0xc24a44,
    panel: 0xf5e6c6,
    shorts: 0x2a2f49,
    skirt: 0x2f3654,
    sock: 0xf5eee0,
    shoe: 0xf2c14d,
    sole: 0xf5eee0,
    hair: 0x3f2117,
    trim: 0xf5e6c6,
    dark: 0x7a2024,
    ink: '#f9ecd0',
    name: 'RIVAL',
    number: '21',
    long: true,
    slim: true,
  },
];
export const chars = looks.map(l => new Character(scene, l));
// Change what a player wears: the body is built in its colours, so it is built again. No colours: the usual kit.
const worn = ['', ''];
export function dress(i, kit = null) {
  const key = kit ? JSON.stringify(kit) : '';
  if (worn[i] === key) return;
  worn[i] = key;
  let look = looks[i];
  if (kit) {
    const { woman, ...colours } = kit,
      body = looks[woman ? 1 : 0];
    look = { ...body, ink: looks[i].ink, ...colours };
    if (woman) look.skirt = colours.shorts;
  }
  const old = chars[i];
  scene.remove(old.group);
  old.group.traverse(o => {
    o.geometry?.dispose();
    for (const m of [o.material].flat()) {
      m?.map?.dispose();
      m?.dispose();
    }
  });
  chars[i] = new Character(scene, look);
}
export const spot = new THREE.Mesh(
  new THREE.RingGeometry(0.26, 0.33, 24),
  new THREE.MeshBasicMaterial({ color: 0xcdf5ff, transparent: true, opacity: 0.85 }),
);
spot.rotation.x = -Math.PI / 2;
spot.position.y = 0.025;
scene.add(spot);
export const pulse = new THREE.Mesh(spot.geometry, new THREE.MeshBasicMaterial({ color: 0x6ff0bd, transparent: true }));
pulse.rotation.x = -Math.PI / 2;
scene.add(pulse);

// Which way the feet are set, drawn on the floor under the player while waiting.
export const feet = new THREE.Mesh(
  new THREE.PlaneGeometry(0.075, 1.5),
  new THREE.MeshBasicMaterial({ color: 0x6ff0bd, transparent: true, opacity: 0 }),
);
feet.rotation.order = 'YXZ';
feet.rotation.x = -Math.PI / 2;
scene.add(feet);
let crisp = 1;
// Measured from the page itself: right after a phone is turned, the window can still report its old size.
export const view = { W: 1, H: 1, fov: 46 };
function resize() {
  const v = $('view');
  const W = (view.W = v.clientWidth || innerWidth),
    H = (view.H = v.clientHeight || innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, Math.max(1.5, 1080 / H)) * crisp);
  renderer.setSize(W, H, false);
  picture.resize();
  camera.aspect = W / H;
  camera.fov = view.fov = W / H < 1.3 ? 58 : 46;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe($('view'));
addEventListener('orientationchange', () => setTimeout(resize, 350));
resize();
// If a device cannot keep up, give things up one at a time: the floor's mirror, the glow, then some sharpness. If that does not help (a phone saving
// its battery runs at half rate whatever we do), the drawing was not the problem, so put it all back. What worked is remembered for next time.
const STEPS = [
    [0, 0.68],
    [1, 0.84],
    [2, 1],
    [3, 1],
  ],
  DAY = 864e5;
export const pace = { n: 0, sum: 0, start: 0, tries: 0, next: null, done: false };
let step = 3;
export function quality(n) {
  step = n;
  [picture.level, crisp] = STEPS[n];
  resize();
}
const remember = () => {
  save.quality = [step, Date.now()];
  keep();
};
if (save.quality && STEPS[save.quality[0]] && Date.now() - save.quality[1] < DAY) quality(save.quality[0]); // after a day, start from the best again
export function watchPace(dt) {
  if (pace.next !== null) {
    if (S.game.phase === 'rally') return;
    quality(pace.next);
    pace.next = null;
    pace.n = pace.sum = 0;
    return;
  } // never change anything in the middle of a rally
  if (pace.done || dt > 0.06) return;
  if (++pace.n <= 20) return;
  pace.sum += dt;
  if (pace.n < 110) return; // the first moments after a change do not count
  const avg = pace.sum / (pace.n - 20);
  pace.n = pace.sum = 0;
  if (avg < 0.0192) {
    if (pace.tries) {
      remember();
      pace.tries = 0;
    }
    return;
  } // fine now, but keep watching: phones slow down as they warm up
  if (!pace.tries) pace.start = avg;
  if (step > 0) {
    pace.tries++;
    pace.next = step - 1;
    return;
  }
  pace.done = true;
  if (avg > pace.start * 0.88) pace.next = Math.min(3, step + pace.tries);
  else remember();
}
