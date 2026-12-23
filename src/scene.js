// The arena. Everything that never moves is one mesh with its lighting baked into the vertices; the crowd is three instanced meshes.
import * as THREE from 'three';
import { COURT } from './physics.js';
import { tint, merge, box, ball, turned, place } from './shapes.js';

const NIGHT = 0x0d1024;
function canvasTexture(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const pool = (g, w, h, rx, ry, stops) => { g.save(); g.translate(w / 2, h / 2); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); stops.forEach(([k, c]) => q.addColorStop(k, c)); g.fillStyle = q; g.fillRect(-w / rx, -h / ry, 2 * w / rx, 2 * h / ry); g.restore(); };

export function buildHall(scene) {
  scene.background = new THREE.Color(NIGHT); scene.fog = new THREE.Fog(NIGHT, 26, 52);
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x4a3a52, 1.5));
  const key = new THREE.DirectionalLight(0xfff0d6, 2.5); key.position.set(3.5, 13, 5); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -5.5, right: 5.5, top: 9, bottom: -9, near: 2, far: 26 }); key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0012; scene.add(key);
  const rim = new THREE.DirectionalLight(0x7f9bff, 1.3); rim.position.set(-6, 5, -9); scene.add(rim);

  // Floor: boards under a pool of light, then the mat.
  const boards = canvasTexture(1024, 1024, (g, w, h) => {
    g.fillStyle = '#3a2026'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 13) for (let x = -(y * 37 % 170); x < w; x += 170) { g.fillStyle = `hsl(${19 + Math.random() * 6},${34 + Math.random() * 6}%,${37 + Math.random() * 6}%)`; g.fillRect(x, y, 169, 12.2); }
    g.globalCompositeOperation = 'multiply'; pool(g, w, h, w * 0.5, h * 0.52, [[0, '#ffffff'], [0.35, '#e8dcec'], [0.7, '#6f6592'], [1, '#2a2a4c']]);
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 40), new THREE.MeshLambertMaterial({ map: boards })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const matTex = canvasTexture(512, 1024, (g, w, h) => {
    const px = w / 8.8, pz = h / 16.6, cw = 6.1 * px, ch = 13.4 * pz; g.fillStyle = '#0d5c69'; g.fillRect(0, 0, w, h); g.fillStyle = '#148a83'; g.fillRect((w - cw) / 2, (h - ch) / 2, cw, ch);
    g.globalCompositeOperation = 'soft-light'; pool(g, w, h, w * 0.75, h * 0.62, [[0, '#ffffffcc'], [0.5, '#ffffff33'], [1, '#00103088']]);
  });
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 16.6), new THREE.MeshLambertMaterial({ map: matTex })); mat.rotation.x = -Math.PI / 2; mat.position.y = 0.012; mat.receiveShadow = true; scene.add(mat);
  const lines = [], rule = (w, d, x, z) => lines.push(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, 0.02, z));
  for (const x of [-1, 1]) { rule(0.045, 13.4, x * 3.03, 0); rule(0.045, 13.4, x * 2.57, 0); rule(6.1, 0.045, 0, x * 6.68); rule(6.1, 0.045, 0, x * 5.92); rule(6.1, 0.045, 0, x * 2); rule(0.045, 4.7, 0, x * 4.34); }
  scene.add(new THREE.Mesh(merge(lines), new THREE.MeshBasicMaterial({ color: 0xf6f3ea })));

  // Net and posts
  const cord = canvasTexture(64, 64, (g, w) => { g.strokeStyle = '#20182ae0'; g.lineWidth = 3.5; for (let k = 0; k <= w; k += 16) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, w); g.moveTo(0, k); g.lineTo(w, k); g.stroke(); } }, true); cord.repeat.set(24, 3);
  const net = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 0.74), new THREE.MeshBasicMaterial({ map: cord, transparent: true, side: THREE.DoubleSide })); net.position.y = COURT.netH - 0.39; scene.add(net);
  const solid = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const posts = [box(6.12, 0.075, 0.025, 0xffffff, 0, COURT.netH - 0.035, 0)];
  for (const s of [-1, 1]) posts.push(turned([[0.045, 0, 0xff6b57], [0.032, 1.5], [0.045, 1.52, 0xfff3dc], [0.02, 1.6]], 8).translate(s * 3.09, 0, 0), turned([[0.3, 0, 0x272a4a], [0.26, 0.09], [0.06, 0.16]], 8).translate(s * 3.2, 0, 0));
  const frame = new THREE.Mesh(merge(posts), solid); frame.castShadow = true; scene.add(frame);

  // Still things
  const still = [], put = (...a) => still.push(box(...a));
  put(30, 11, 0.4, 0x2a2f63, 0, 5.5, -16); for (const s of [-1, 1]) put(0.4, 11, 44, 0x262b5a, s * 13.4, 5.5, 0);
  for (let x = -12; x <= 12; x += 3) put(0.5, 11, 0.5, 0x353b78, x, 5.5, -15.7); // ribs give the back wall depth
  for (let z = -14; z <= 8; z += 3.6) for (const s of [-1, 1]) put(0.5, 11, 0.5, 0x323872, s * 13.1, 5.5, z);
  const step = [0x3a4188, 0x333a7b];
  for (let r = 0; r < 5; r++) {
    const h = 0.55 * (r + 1);
    for (const s of [-1, 1]) { put(1, h, 18, step[r % 2], s * (7.7 + r), h / 2, -3.5); put(0.06, 0.03, 18, 0x6d78d8, s * (7.22 + r), h + 0.015, -3.5); }
    if (r < 4) { put(13, h, 1, step[r % 2], 0, h / 2, -11 - r); put(13, 0.03, 0.06, 0x6d78d8, 0, h + 0.015, -10.52 - r); }
  }
  for (const z of [-10.5, -3.5, 3.5]) { put(27, 0.16, 0.16, 0x4a5196, 0, 9.4, z); put(27, 0.16, 0.16, 0x4a5196, 0, 8.7, z); for (let x = -12; x <= 12; x += 2) put(0.09, 0.8, 0.09, 0x4a5196, x, 9.05, z); }
  // Umpire, up a proper ladder chair
  for (const x of [-4.75, -4.1]) for (const z of [-0.32, 0.32]) put(0.05, 1.5, 0.05, 0xf6f3ea, x, 0.75, z);
  for (const y of [0.4, 0.8, 1.2]) put(0.04, 0.04, 0.64, 0xf6f3ea, -4.1, y, 0);
  put(0.74, 0.07, 0.74, 0xff6b57, -4.42, 1.5, 0); put(0.07, 0.6, 0.7, 0xff6b57, -4.78, 1.82, 0);
  still.push(turned([[0.17, 0, 0x202548], [0.2, 0.35], [0.12, 0.52], [0.06, 0.58, 0xd79a6c], [0.05, 0.64]], 8).translate(-4.5, 1.54, 0), place(ball(0.14, 0xd79a6c), -4.48, 2.27, 0), place(ball(0.147, 0x3a2620), -4.51, 2.32, 0, 1, 0.9, 1), place(box(0.4, 0.14, 0.32, 0x272a4a), -4.24, 1.6, 0));
  // Bags and a bench by the court
  put(0.45, 0.07, 1.9, 0xf6f3ea, 4.75, 0.42, 1.2); for (const z of [0.5, 1.9]) put(0.4, 0.4, 0.07, 0x4a5196, 4.75, 0.2, z);
  still.push(place(turned([[0.02, -0.45, 0xff6b57], [0.17, -0.4], [0.17, 0.4], [0.02, 0.45]], 7).rotateX(Math.PI / 2), 5.35, 0.18, 1), place(turned([[0.02, -0.4, 0xffc15e], [0.15, -0.36], [0.15, 0.36], [0.02, 0.4]], 7).rotateX(Math.PI / 2), 4.75, 0.6, 1.2));
  const g = merge(still), p = g.attributes.position, c = g.attributes.color; // bake the falloff of the court lights
  for (let i = 0; i < p.count; i++) { const d = Math.hypot(p.getX(i), p.getZ(i) * 0.72), k = Math.max(0.2, Math.min(1, 1.18 - (d - 6) * 0.085 - Math.max(0, p.getY(i) - 3) * 0.06)); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); }
  scene.add(new THREE.Mesh(g, solid));

  // Lamps
  const lamps = [], glow = []; for (const z of [-10.5, -3.5, 3.5]) for (const x of [-7, -3.5, 3.5, 7]) { lamps.push(box(1.7, 0.1, 0.5, 0xfff7df, x, 8.55, z + 0.1)); glow.push(new THREE.PlaneGeometry(5, 3).translate(x, 8.5, z + 0.4)); }
  scene.add(new THREE.Mesh(merge(lamps), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
  const halo = canvasTexture(64, 64, (q, w, h) => pool(q, w, h, w / 2, h / 2, [[0, '#ffe9bdff'], [0.25, '#ffd99a66'], [1, '#ffd99a00']]));
  scene.add(new THREE.Mesh(merge(glow), new THREE.MeshBasicMaterial({ map: halo, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));

  // Advertising boards round the court: one slowly scrolling strip
  const strip = canvasTexture(2048, 64, (q, w, h) => {
    q.fillStyle = '#161a3c'; q.fillRect(0, 0, w, h); q.textBaseline = 'middle'; q.textAlign = 'center';
    [['FEATHER', '#ff6b57', '#fff3dc'], ['PLAY THE NEXT ONE', '#161a3c', '#6ff0bd'], ['FEATHER', '#8067f0', '#fff3dc'], ['LIGHT ON YOUR FEET', '#161a3c', '#ffc15e']].forEach(([t, b, f], i) => { q.fillStyle = b; q.fillRect(i * w / 4 + 4, 0, w / 4 - 8, h); q.fillStyle = f; q.font = '900 36px Avenir Next, Verdana, sans-serif'; q.fillText(t, (i + 0.5) * w / 4, h / 2 + 3); });
  }, true);
  const board = (len, x, z, ry) => { const b = new THREE.PlaneGeometry(len, 0.72), u = b.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * len / 20); return b.rotateY(ry).translate(x, 0.38, z); };
  scene.add(new THREE.Mesh(merge([board(13, 0, -9.6, 0), board(15, -6.6, -2.2, Math.PI / 2), board(15, 6.6, -2.2, -Math.PI / 2)]), new THREE.MeshBasicMaterial({ map: strip, color: 0xa4a4b8 })));

  // Crowd. They bob in the vertex shader, so the processor does nothing for them.
  const seats = [], seat = (x, y, z, ry) => { if (Math.random() > 0.2) seats.push([x + (Math.random() - 0.5) * 0.12, y, z, ry + (Math.random() - 0.5) * 0.5, 0.92 + Math.random() * 0.16]); };
  for (let r = 0; r < 5; r++) { for (const s of [-1, 1]) for (let z = -11.8; z <= 5; z += 0.78) seat(s * (7.75 + r), 0.55 * (r + 1), z, -s * Math.PI / 2); if (r < 4) for (let x = -6; x <= 6; x += 0.78) seat(x, 0.55 * (r + 1), -11.05 - r, 0); }
  const time = { value: 0 }, joy = { value: 0 };
  const bob = new THREE.MeshLambertMaterial({ flatShading: true, vertexColors: true });
  bob.onBeforeCompile = s => { s.uniforms.uT = time; s.uniforms.uJoy = joy; s.vertexShader = `uniform float uT, uJoy;\n${s.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
    float ph = instanceMatrix[3].x * 3.7 + instanceMatrix[3].z * 5.3 + instanceMatrix[3].y;
    transformed.y += max(0., sin(uT * 9. + ph)) * .26 * uJoy + sin(uT * 1.4 + ph) * .012;
    transformed.x += sin(uT * .9 + ph * 2.) * .02 * position.y;`); };
  const white = 0xffffff, parts = [
    [turned([[0.2, 0, white], [0.205, 0.2], [0.235, 0.44], [0.2, 0.55], [0.07, 0.61]], 7).scale(1.08, 1, 0.8), [0xff6b57, 0xffc15e, 0x4fb3d9, 0xf6f3ea, 0x8f6bff, 0x4fc79a, 0x4a5196, 0x4a5196]],
    [place(ball(0.135, white, 0), 0, 0.76, 0, 1, 1.12, 1), [0xf2c9a4, 0xd79a6c, 0x9a6442, 0x6b4430]],
    [place(ball(0.15, white, 0), 0, 0.83, -0.03, 1, 0.85, 1), [0x2b1d1c, 0x4a2f28, 0xc79a55, 0x1c1a26, 0x8a4a34]],
  ];
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  for (const [geo, colours] of parts) {
    const mesh = new THREE.InstancedMesh(geo, bob, seats.length); mesh.frustumCulled = false;
    seats.forEach(([x, y, z, ry, s], i) => { const dim = Math.max(0.24, 0.66 - (Math.hypot(x, z * 0.72) - 7) * 0.07) * (z < -10 ? 0.45 : 1); // the far stand sits in the dark so the shuttle shows against it
      mesh.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y, z), q4.setFromAxisAngle(Y, ry), new THREE.Vector3(s, s, s))); mesh.setColorAt(i, col.set(colours[Math.random() * colours.length | 0]).multiplyScalar(dim)); });
    scene.add(mesh);
  }
  let cheer = 0;
  return { cheer(v) { cheer = Math.max(cheer, v); }, update(t, dt) { cheer = Math.max(0, cheer - dt * 0.5); time.value = t % 1000; joy.value = Math.min(1, cheer); strip.offset.x = t * 0.012 % 1; } };
}

// Little puffs of chalk where someone lands, plants or dives.
export class Dust {
  constructor(scene) { this.n = 18; this.list = []; this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.05, 0), new THREE.MeshBasicMaterial({ color: 0xbfe6dd, transparent: true, opacity: 0.32, depthWrite: false }), this.n); this.mesh.frustumCulled = false; this.mesh.count = 0; scene.add(this.mesh); this.m = new THREE.Matrix4(); }
  puff(x, z, k, dx = 0, dz = 0) { for (let i = 0; i < k; i++) { const a = Math.random() * 6.28, v = 0.4 + Math.random() * 0.7; this.list.push({ x: x + Math.cos(a) * 0.12, z: z + Math.sin(a) * 0.12, vx: Math.cos(a) * v + dx, vz: Math.sin(a) * v + dz, t: 0, s: 0.7 + Math.random() }); } while (this.list.length > this.n) this.list.shift(); }
  update(dt) { this.list = this.list.filter(d => (d.t += dt) < 0.45); this.list.forEach((d, i) => { d.x += d.vx * dt; d.z += d.vz * dt; const u = d.t / 0.45, s = d.s * (0.4 + u) * (1 - u) * 1.7; this.mesh.setMatrixAt(i, this.m.makeScale(s, s * 0.7, s).setPosition(d.x, 0.04 + u * 0.12, d.z)); }); this.mesh.count = this.list.length; this.mesh.instanceMatrix.needsUpdate = true; }
}

export class ShuttleView {
  constructor(scene) {
    const petals = []; // sixteen feathers would vanish at this size; eight with gaps read as a shuttle
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, w = 0.3, P = (r, y, b) => [Math.cos(b) * r, Math.sin(b) * r, y], tri = [...P(0.022, -0.015, a - w), ...P(0.022, -0.015, a + w), ...P(0.066, -0.125, a + w), ...P(0.022, -0.015, a - w), ...P(0.066, -0.125, a + w), ...P(0.066, -0.125, a - w), ...P(0.066, -0.125, a - w), ...P(0.066, -0.125, a + w), ...P(0.07, -0.15, a)];
      const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3)); f.computeVertexNormals(); petals.push(tint(f, i % 2 ? 0xffffff : 0xe6ebf8)); }
    const cork = turned([[0.0, -0.036, 0xfff0d0], [0.022, -0.03], [0.031, -0.008], [0.032, 0.012, 0xff6b57], [0.029, 0.02], [0.02, 0.03, 0xfff0d0]], 10).rotateX(-Math.PI / 2);
    this.g = new THREE.Mesh(merge([...petals, cork]), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); this.g.scale.setScalar(1.95); scene.add(this.g); // a touch bigger than life so it can be followed
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0x041420, transparent: true, opacity: 0.55 })); this.shadow.rotation.x = -Math.PI / 2; scene.add(this.shadow);
    this.n = 16; this.geo = new THREE.BufferGeometry(); this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.n * 6), 3));
    const idx = []; for (let i = 0; i < this.n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); this.geo.setIndex(idx);
    this.trail = new THREE.Mesh(this.geo, new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false })); this.trail.frustumCulled = false; scene.add(this.trail);
    this.past = []; this.heat = 0; this.cool = new THREE.Color(0xe4ecff); this.hot = new THREE.Color(0xffa24d); this.side = new THREE.Vector3(); this.eye = new THREE.Vector3();
  }
  update(p, dt, camera, kmh = 0) {
    const v = new THREE.Vector3(p.x, p.y, p.z), prev = this.past[0];
    if (prev && prev.distanceToSquared(v) > 1e-5) this.g.lookAt(v.clone().multiplyScalar(2).sub(prev)); else if (!prev) this.g.rotation.set(Math.PI / 2, 0, 0);
    this.g.position.copy(v); this.past.unshift(v); this.past.length = Math.min(this.past.length, this.n);
    this.shadow.position.set(p.x, 0.024, p.z); this.shadow.scale.setScalar(1 + p.y * 0.12); this.shadow.material.opacity = 0.6 / (1 + p.y * 0.18);
    const want = Math.max(0, Math.min(1, (kmh - 200) / 130)); this.heat = want > this.heat ? want : this.heat * Math.exp(-dt * 4); // smashes leave a warm, wide streak
    this.trail.material.color.lerpColors(this.cool, this.hot, this.heat); this.trail.material.opacity = 0.28 + this.heat * 0.4;
    const a = this.geo.attributes.position, s = this.side, wide = 0.055 + this.heat * 0.035;
    for (let i = 0; i < this.n; i++) {
      const q = this.past[Math.min(i, this.past.length - 1)], o = this.past[Math.min(i + 1, this.past.length - 1)];
      s.copy(q).sub(o).cross(this.eye.copy(camera.position).sub(q)); if (s.lengthSq() > 1e-9) s.normalize().multiplyScalar(wide * (1 - i / this.n)); else s.set(0, 0, 0);
      a.setXYZ(i * 2, q.x + s.x, q.y + s.y, q.z + s.z); a.setXYZ(i * 2 + 1, q.x - s.x, q.y - s.y, q.z - s.z);
    }
    a.needsUpdate = true;
  }
}
