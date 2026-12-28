// Faces for dialogue, lists and match cards: the real head of the person, drawn once into a small picture and kept.
// portrait(look, mood) returns an image address at once; keep that signature. moods: neutral, happy, sad, angry, surprised.
// The first time, that address is a plain stand-in: as soon as the picture is drawn, every <img> that shows the stand-in gets the picture.
import * as THREE from 'three';
import { Character } from './player.js';
import './surface.js'; // how bright and full colours come out: the same as in the hall

const PX = 384,
  done = new Map(), // key -> picture
  waiting = new Map(), // key -> { look, mood, stand }
  V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  mix = (a, b, t) => [16, 8, 0].reduce((o, s) => o | (Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s), 0), // prettier-ignore
  hex = (n, a = 1) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`,
  tintOf = k => mix(mix(k.shirt, 0x8d9ba3, 0.72), 0x3c4a58, 0.12);
let count = 0,
  busy = false;

export function portrait(look, mood = 'neutral') {
  const key = JSON.stringify([look, mood]);
  if (done.has(key)) return done.get(key);
  if (!waiting.has(key)) {
    // the same person in another mood does until then
    const same = `${JSON.stringify([look]).slice(0, -1)},`,
      other = [...done.keys()].find(q => q.startsWith(same));
    waiting.set(key, { look, mood, stand: other ? `${done.get(other)}#${++count}` : standIn(look, ++count) });
    if (!busy) work();
  }
  return waiting.get(key).stand;
}
// Head and shoulders as three flat shapes.
function standIn(k, n) {
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" id="p${n}"><path fill="${hex(tintOf(k))}" d="M0 0h64v64H0z"/><path fill="${hex(k.shirt)}" d="M4 64c2-13 14-15 28-15s26 2 28 15z"/><path fill="${hex(mix(k.skin, 0x6a5a70, 0.35))}" d="M26 40h12v12q-6 5-12 0z"/><ellipse fill="${hex(k.hair)}" cx="32" cy="26" rx="15" ry="17"/><ellipse fill="${hex(k.skin)}" cx="32" cy="31" rx="12" ry="15"/></svg>`,
  )}`;
}

const swap = (from, to) => {
  for (const i of document.images) if (i.getAttribute('src') === from) i.src = to;
};
// One picture at a time, with time for the game in between.
async function work() {
  busy = true;
  await new Promise(r => setTimeout(r));
  while (waiting.size) {
    const [key, w] = waiting.entries().next().value;
    let url;
    try {
      url = await draw(w.look, w.mood);
    } catch (e) {
      console.warn('a portrait could not be drawn:', e);
    }
    waiting.delete(key);
    if (url) {
      done.set(key, url);
      if (done.size > 120) done.delete(done.keys().next().value);
      swap(w.stand, url);
      setTimeout(swap, 250, w.stand, url); // for what was put on the page a little later
    }
    await new Promise(r => setTimeout(r, 4));
  }
  busy = false;
}

let studio;
function build() {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(PX * 1.5, PX * 1.5, false);
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  r.toneMapping = THREE.CustomToneMapping;
  const scene = new THREE.Scene(),
    shade = new THREE.Color(0x98a2bb),
    key = new THREE.DirectionalLight(new THREE.Color(0xfff4e6).sub(shade), Math.PI),
    camera = new THREE.PerspectiveCamera(11.4, 1, 0.3, 8);
  scene.add(new THREE.HemisphereLight(shade, shade.clone().multiplyScalar(0.9), Math.PI), key, key.target);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -0.4, right: 0.4, top: 0.4, bottom: -0.4, near: 1, far: 5 });
  Object.assign(key.shadow, { bias: -0.0008, normalBias: 0.004, radius: 2 });
  r.domElement.addEventListener('webglcontextlost', () => (studio = null));
  return { r, scene, key, camera };
}
// Standing at ease, a little turned away, eyes on whoever is looking.
function pose() {
  const chest = V(0, 1.4, 0),
    fwd = V(0.34, 0, 1).normalize(),
    right = V(fwd.z, 0, -fwd.x),
    at = (x, y, z) => V(0, y, 0).addScaledVector(right, x).addScaledVector(fwd, z),
    two = f => [f(1), f(-1)];
  return {
    hip: V(0, 1.02, 0),
    chest,
    head: V(0, 1.7, 0).addScaledVector(fwd, 0.05),
    hips: two(s => at(0.085 * s, 1.02, 0)),
    shoulders: two(s => at(0.2 * s, 1.4, 0)),
    knees: two(s => at(0.11 * s, 0.54, 0.05)),
    feet: two(s => at(0.13 * s, 0.07, 0)),
    elbows: two(s => at(0.25 * s, 1.125, -0.04)),
    hands: two(s => at(0.24 * s, 0.84, 0.08)),
    racket: V(0, -1, 0.2).normalize(),
    fwd,
    hipFwd: fwd,
    toes: [fwd, fwd],
    look: V(0.42, 1.66, 4),
  };
}
async function draw(look, mood) {
  const { r, scene, key, camera } = (studio ??= build()),
    man = new Character(scene, look, { mood, fine: true, empty: true });
  await man.loaded;
  if (!man.rest) return man.dispose();
  man.racket.visible = false;
  const q = pose();
  for (let i = 0; i < 30; i++) man.update(q); // hair hangs still
  const mid = V(0.012, 1.668, 0.03);
  key.target.position.copy(mid);
  key.position.copy(mid).add(V(-1.75, 1.75, 1.7));
  camera.position.copy(mid).add(V(0, 0.03, 2));
  camera.lookAt(mid);
  r.render(scene, camera);
  const c = document.createElement('canvas');
  c.width = c.height = PX;
  const g = c.getContext('2d');
  backdrop(g, look);
  g.imageSmoothingQuality = 'high';
  g.drawImage(r.domElement, 0, 0, PX, PX);
  man.dispose();
  return c.toDataURL('image/jpeg', 0.9);
}
// A plain studio wall, in a quiet tint of the shirt.
function backdrop(g, k) {
  const tint = tintOf(k),
    f = g.createLinearGradient(0, 0, 0, PX);
  f.addColorStop(0, hex(mix(tint, 0xe8eef0, 0.34)));
  f.addColorStop(0.55, hex(tint));
  f.addColorStop(1, hex(mix(tint, 0x1f2c3a, 0.4)));
  g.fillStyle = f;
  g.fillRect(0, 0, PX, PX);
  // one lamp, softly, behind the lit side of the face
  const l = g.createRadialGradient(PX * 0.3, PX * 0.28, 0, PX * 0.3, PX * 0.28, PX * 0.7);
  l.addColorStop(0, hex(0xfff6e6, 0.34));
  l.addColorStop(1, hex(0xfff6e6, 0));
  g.fillStyle = l;
  g.fillRect(0, 0, PX, PX);
}
