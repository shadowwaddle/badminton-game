import * as THREE from 'three';
import { load, material, Easel, LIGHT } from './look.js';

const canvas = document.getElementById('view'),
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.autoClear = false;
const easel = new Easel(renderer),
  scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(20, 1, 0.1, 12);
camera.layers.enable(1);
const people = await load(new URLSearchParams(location.search).get('of') ?? './people');
for (const who of people) {
  who.group = new THREE.Group();
  const skin = Math.random();
  for (const p of who.parts) {
    const m = new THREE.Mesh(p.geo, material(p.kind, p.kind === 'skin' ? skin : undefined));
    m.frustumCulled = false;
    if (p.kind === 'ink' || p.name === 'glasses') m.layers.set(1); // these throw no shadow
    who.group.add(m);
  }
  who.group.visible = false;
  scene.add(who.group);
}
// For making pictures: who, from where, looking at what.
globalThis.shoot = ({
  who = [0],
  at = [0],
  w = 900,
  h = 900,
  ss = 2,
  eye = [0, 0, 3],
  look = [0, 0, 0],
  fov = 20,
  turn = 0,
  r = 1,
  line = 1,
  sun,
  back,
  lit,
  shade,
  rim,
  top,
  low,
  accent,
  seed = 1,
  floor = 0,
  glow = 0.0045,
}) => {
  people.forEach((p, i) => {
    const k = who.indexOf(i);
    p.group.visible = k >= 0;
    if (k >= 0) {
      p.group.position.x = at[k] ?? 0;
      p.group.rotation.y = Array.isArray(turn) ? turn[k] : turn;
    }
  });
  renderer.setPixelRatio(1);
  renderer.setSize(w * ss, h * ss, false);
  canvas.style.cssText = `width:${w}px;height:${h}px;display:block`;
  document.body.style.margin = 0;
  easel.size(w * ss, h * ss);
  easel.u.uLine.value = line * ss * 0.5;
  easel.u.uSeed.value = seed;
  easel.u.uFloor.value = floor;
  easel.u.uGlow.value.z = glow;
  if (sun) LIGHT.uSun.value.set(...sun).normalize();
  if (back) LIGHT.uBack.value.set(...back).normalize();
  for (const [k, c] of [['uLit', lit], ['uShade', shade], ['uRim', rim]]) if (c) LIGHT[k].value.setRGB(...c); // prettier-ignore
  for (const [k, c] of [['uTop', top], ['uLow', low], ['uAccent', accent]]) if (c != null) easel.u[k].value.set(c); // prettier-ignore
  camera.fov = fov;
  camera.aspect = w / h;
  camera.position.set(...eye);
  camera.lookAt(...look);
  camera.updateProjectionMatrix();
  scene.updateMatrixWorld();
  easel.draw(scene, camera, new THREE.Vector3(...look), r);
};
globalThis.people = people;
globalThis.ready = true;
