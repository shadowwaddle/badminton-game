// A sheet of all clothes and all hair on both bodies, in any pose, drawn exactly as in the game. sheet({cells: [{look, pose, turn, near}]}) gives a canvas.
import * as THREE from 'three';
import '../../src/surface.js';
import { Character } from '../../src/player.js';
import { dressed, tidyLook, PLAIN, PARTS, OUTFITS } from '../../src/looks.js';
import { POSES, joints } from './pose.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }),
  scene = new THREE.Scene(),
  sky = new THREE.Color(0x8a99b4),
  sun = new THREE.DirectionalLight(new THREE.Color(0xfff6e6).sub(sky), Math.PI),
  floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14).rotateX(-Math.PI / 2),
    new THREE.MeshLambertMaterial({ color: 0x6d8a86 }),
  ),
  cam = new THREE.PerspectiveCamera(20, 1, 0.1, 40);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.CustomToneMapping;
scene.background = new THREE.Color(0x7d9599);
scene.add(new THREE.HemisphereLight(sky, sky.clone().multiplyScalar(0.86), Math.PI), sun, sun.target, floor);
floor.receiveShadow = sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 2, far: 26 });
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow, { bias: -0.0012, normalBias: 0.012, radius: 3 });

// how high to look, from how far, how much from above
const VIEW = {
  all: [0.92, 6.1, 0.18],
  top: [1.22, 2.9, 0.12],
  legs: [0.62, 3.4, 0.2],
  head: [1.66, 1.45, 0.1],
  bust: [1.52, 2.1, 0.1],
  feet: [0.12, 1.3, 0.5],
  waist: [0.98, 1.9, 0.1],
};
export async function sheet({ cells, cols = 6, w = 300, h = 520 }) {
  const out = document.createElement('canvas'),
    o = out.getContext('2d'),
    S = 2;
  out.width = cols * w;
  out.height = Math.ceil(cells.length / cols) * h;
  o.imageSmoothingQuality = 'high';
  renderer.setSize(w * S, h * S, false);
  for (const [i, c] of cells.entries()) {
    // looks may hold what the choices do not have: the kits of the career's shop
    const k = { ...dressed({ ...tidyLook({ ...PLAIN, ...c.look }), ...c.look }, { name: c.name ?? 'Feather' }), ...c.more }, // prettier-ignore
      who = new Character(scene, k, { empty: c.empty ?? !c.pose, mood: c.mood }),
      q = joints(c.pose ?? 'stand'),
      [y, far, up] = VIEW[c.near ?? 'all'],
      turn = ((c.turn ?? 25) * Math.PI) / 180;
    await who.loaded;
    who.racket.visible = !!c.pose;
    for (let n = 0; n < 60; n++) who.update(q);
    const from = q.head.y - 1.7,
      high = ['head', 'bust', 'top'].includes(c.near),
      to = new THREE.Vector3(high ? q.head.x : 0, y + (high ? from : c.near ? 0 : from * 0.5), high ? q.head.z : 0);
    if (c.at) to.add(new THREE.Vector3(...c.at));
    const away = sun.shadow.camera.far * 0.42;
    sun.target.position.set(0, 0.95, 0);
    sun.position.copy(sun.target.position).add(new THREE.Vector3(-0.55, 0.78, 0.5).normalize().multiplyScalar(away));
    cam.aspect = w / h;
    cam.position.set(to.x + Math.sin(turn) * far, to.y + far * (c.up ?? up), to.z + Math.cos(turn) * far);
    cam.lookAt(to);
    cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    o.drawImage(renderer.domElement, (i % cols) * w, Math.floor(i / cols) * h, w, h);
    if (c.label) {
      o.font = '600 15px system-ui';
      o.fillStyle = '#fff';
      o.fillText(c.label, (i % cols) * w + 8, Math.floor(i / cols) * h + 20);
    }
    who.dispose();
    who.group.removeFromParent();
    await null;
  }
  return out;
}

const ids = p => Object.keys(PARTS[p].of),
  both = [true, false],
  SHEETS = {
    outfits: () => Object.values(OUTFITS).flatMap(o => both.map((woman, i) => ({ look: { woman, ...o.wear }, turn: i ? 150 : 25, label: o.label }))),
    tops: () => ids('top').flatMap(top => both.flatMap(woman => [20, 90, 180].map(turn => ({ look: { woman, top }, turn, near: 'top', label: top })))),
    prints: () => ids('pattern').flatMap(pattern => [15, 180].map(turn => ({ look: { pattern, woman: turn > 90 }, turn, near: 'top', label: pattern }))),
    bottoms: () => ids('bottom').flatMap(bottom => both.flatMap(woman => [20, 90, 180].map(turn => ({ look: { woman, bottom }, turn, near: 'legs', label: bottom })))),
    hair: () => ids('hairStyle').flatMap(hairStyle => both.flatMap(woman => [25, 90, 180].map(turn => ({ look: { woman, hairStyle }, turn, near: 'head', label: hairStyle })))),
    poses: () => Object.keys(POSES).flatMap(pose => both.map(woman => ({ look: { woman, bottom: woman ? 'skirt' : 'shorts' }, pose, label: pose }))),
  }; // prettier-ignore
for (const [name, make] of Object.entries(SHEETS)) {
  const b = document.createElement('button');
  b.textContent = name;
  b.onclick = async () => document.querySelector('#out').replaceChildren(await sheet({ cells: make() }));
  document.querySelector('nav').append(b);
}
Object.assign(globalThis, { sheet, SHEETS, ids, POSES, ready: true });
