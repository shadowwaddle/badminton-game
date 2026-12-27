// The stage: renderer, hall, the two bodies, markers on the floor, and how sharp a picture this device can keep up with.
import * as THREE from 'three';
import { buildHall, ShuttleView, Dust, Contact } from './scene.js';
import { Character, OUTLINE } from './player.js';
import { Picture } from './picture.js';
import { S, $, save, keep } from './state.js';
import { PLAIN, CLOTH, dressed } from './looks.js';
import { step as loaded } from './loading.js';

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
await loaded(0.65);
export const hall = buildHall(scene),
  shuttle = new ShuttleView(scene),
  dust = new Dust(scene),
  under = [new Contact(scene), new Contact(scene)];
await loaded(0.8);
const looks = [
  dressed({ ...PLAIN, pattern: 'sash' }, { name: 'Feather' }),
  dressed(
    {
      ...PLAIN,
      woman: true,
      hairStyle: 'ponytail',
      jaw: 'sharp',
      brows: 'sharp',
      headwear: 'band',
      shirt: CLOTH[6],
      shorts: CLOTH[9],
      number: 21,
    },
    { name: 'Rival', play: 'runner' },
  ),
];
export const chars = looks.map(l => new Character(scene, l));
// Change what a player wears: the body is built in its colours, so it is built again. Nothing given: your own character, or the usual rival.
const worn = ['', ''],
  mine = () => save.me && dressed(save.me.look, { name: save.me.name || 'You', play: save.me.play });
export function dress(i, kit = i ? null : mine()) {
  const key = kit ? JSON.stringify(kit) : '';
  if (worn[i] === key) return;
  worn[i] = key;
  const look = kit ?? looks[i];
  chars[i].dispose();
  chars[i] = new Character(scene, look);
}
// what the two of them have on, to put it back later
export const wearing = () => worn.map(k => (k ? JSON.parse(k) : undefined));
if (save.me) dress(0);
await loaded(0.92);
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
// How much work goes into the picture, chosen in Settings. px: the most pixels to draw. level: see Picture. mirror: the floor's mirror is drawn every so
// many frames. fps: the most frames a second in a match (0: as many as the screen shows); screens that are only read need far fewer.
export const MODES = {
  Best: { px: Infinity, level: 3, mirror: 1, fps: 0, calm: 60 },
  Balanced: { px: 1.6e6, level: 3, mirror: 2, fps: 60, calm: 30 },
  Saver: { px: 1e6, level: 1, mirror: 1, fps: 60, calm: 20 },
};
const mode = () => MODES[save.settings.picture] ?? MODES.Balanced;
let shown = 0; // when the last frame was drawn
// Is it time for another frame? A paused match hardly changes, and a menu is only read.
export function due(ms) {
  const read = S.scene ? S.scene.calm : S.mode !== 'play', // a scene that moves is drawn like a match
    fps = S.scene?.fps ? S.scene.fps : read ? mode().calm : S.paused && !S.scene ? 5 : mode().fps;
  if (fps && ms - shown < 1000 / fps - 6 && ms >= shown) return false; // 6: screens are never quite even, and those of 90 a second keep them all
  shown = ms;
  return true;
}
// Measured from the page itself: right after a phone is turned, the window can still report its old size.
export const view = { W: 1, H: 1, fov: 46 };
let filmed = null; // [width, height] of a film that is being made, whatever the screen
export function film(size) {
  filmed = size;
  resize();
}
function resize() {
  const v = $('view');
  const W = (view.W = filmed?.[0] ?? (v.clientWidth || innerWidth)),
    H = (view.H = filmed?.[1] ?? (v.clientHeight || innerHeight));
  shown = 0; // a canvas of a new size is empty until it is drawn
  renderer.setPixelRatio(
    filmed ? 1 : Math.min(devicePixelRatio, Math.max(1.5, 1080 / H), Math.sqrt(mode().px / (W * H))) * crisp,
  );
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
  const [level, sharp] = STEPS[n];
  picture.level = Math.min(level, mode().level);
  picture.every = mode().mirror;
  crisp = sharp;
  OUTLINE.visible = n > 0; // the ink costs a second drawing of each player
  resize();
}
// Another choice in Settings: start from the best of it.
export function repaint() {
  Object.assign(pace, { n: 0, sum: 0, tries: 0, next: null, done: false });
  quality(3);
}
quality(3);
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
