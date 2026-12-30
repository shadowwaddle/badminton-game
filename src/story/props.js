// The things in people's hands, small and plain. Which of them, in whose hands and when: props.names.js.
import * as THREE from 'three';
const mat = (c, o) => new THREE.MeshLambertMaterial({ color: c, ...o });
const box = (w, h, d, c, x = 0, y = 0, z = 0) =>
  new THREE.Mesh(new THREE.BoxGeometry(w, h, d).translate(x, y, z), mat(c));
const can = (r, R, h, c, y = 0, o) =>
  new THREE.Mesh(new THREE.CylinderGeometry(R, r, h, 16).translate(0, y, 0), mat(c, o));
const ball = (r, c, x = 0, y = 0, z = 0) =>
  new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10).translate(x, y, z), mat(c));
const all = (...m) => new THREE.Group().add(...m);
// drawn with a brush, for whatever has writing on it
function sheet(w, h, draw, both = false) {
  const c = document.createElement('canvas');
  ((c.width = Math.round(w * 1400)), (c.height = Math.round(h * 1400)));
  draw(c.getContext('2d'), c.width, c.height);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const side = mat(0xefeadb),
    front = new THREE.MeshLambertMaterial({ map });
  // front: what they see who read it
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.003), [side, side, side, side, both ? front : side, front]);
}
const lines = (g, x, y, w, n, gap, c = '#5b5a55') => {
  g.fillStyle = c;
  for (let i = 0; i < n; i++) g.fillRect(x, y + i * gap, w * (i % 4 === 3 ? 0.6 : 1), gap * 0.42);
};
const print = (g, w, h) => {
  ((g.fillStyle = '#e6e1d3'), g.fillRect(0, 0, w, h), (g.fillStyle = '#23242a'));
  (g.fillRect(w * 0.08, h * 0.06, w * 0.84, h * 0.07), g.fillRect(w * 0.08, h * 0.17, w * 0.6, h * 0.035));
  ((g.fillStyle = '#8b8d90'), g.fillRect(w * 0.08, h * 0.25, w * 0.4, h * 0.28));
  (lines(g, w * 0.54, h * 0.25, w * 0.38, 9, h * 0.032), lines(g, w * 0.08, h * 0.58, w * 0.4, 11, h * 0.032));
  lines(g, w * 0.54, h * 0.58, w * 0.38, 11, h * 0.032);
};
const page = (g, w, h) => {
  ((g.fillStyle = '#f6f1e2'), g.fillRect(0, 0, w, h));
  lines(g, w * 0.12, h * 0.12, w * 0.7, 10, h * 0.078);
};
const bread = 0xe3c08a,
  silver = 0xc9ced6;
// how: 'one' hand in front, 'both' hands, 'read'. up, on: how far above and in front of the hand it is. tilt: how it leans back
export const MAKE = {
  bottle: { how: 'one', up: 0.02, make: () => all(can(0.031, 0.031, 0.15, 0x5fa8c4, 0, { transparent: true, opacity: 0.8 }), can(0.03, 0.014, 0.035, 0x5fa8c4, 0.092), can(0.016, 0.016, 0.022, 0xf0f4f7, 0.12)) },
  flask: { how: 'one', up: 0.02, make: () => all(can(0.036, 0.036, 0.19, 0x3f5b52), can(0.03, 0.028, 0.05, 0xc9ced6, 0.12)) },
  glass: { how: 'one', up: 0.03, make: () => all(can(0.028, 0.034, 0.11, 0xd9ecf2, 0, { transparent: true, opacity: 0.42 }), can(0.026, 0.03, 0.06, 0x9cc4d3, -0.02, { transparent: true, opacity: 0.55 })) },
  mug: { how: 'one', up: 0.02, make: () => all(can(0.038, 0.04, 0.09, 0xb8513f), can(0.034, 0.034, 0.004, 0x3a2418, 0.044), new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.006, 6, 14).translate(0.05, 0, 0), mat(0xb8513f))) },
  plate: { how: 'both', up: 0.015, on: 0.05, make: () => all(can(0.07, 0.115, 0.014, 0xf2efe6), can(0.075, 0.075, 0.004, 0xd9d8cf, 0.007)) },
  bowl: { how: 'both', up: 0.025, on: 0.03, make: () => all(can(0.045, 0.08, 0.06, 0xe9e2d2), can(0.071, 0.071, 0.004, 0xc77b36, 0.026)) },
  pizza: {
    how: 'both', up: 0.02, on: 0.13,
    make: () => {
      const g = all(box(0.36, 0.03, 0.36, 0xc8a87a), box(0.34, 0.006, 0.34, 0xe5d3b1, 0, 0.014, 0));
      const pie = new THREE.Group();
      (pie.add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 28, 1, false, 0, Math.PI * 1.25), mat(0xc98d45))), pie.add(new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.008, 28, 1, false, 0, Math.PI * 1.25).translate(0, 0.007, 0), mat(0xe9b44c))));
      for (const [x, z] of [[0.05, 0.06], [0.09, -0.02], [0.02, -0.09], [0.06, -0.07], [0.03, 0.1], [-0.04, -0.08]]) pie.add(can(0.02, 0.02, 0.006, 0xa8352a, 0.013).translateX(x).translateZ(z));
      return (pie.position.y = 0.024, g.add(pie));
    },
  },
  slice: {
    how: 'one', up: 0.02, on: 0.02,
    make: () => {
      const wedge = (r, h, c, y) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 6, 1, false, -0.36, 0.72).translate(0, y, -0.1), mat(c));
      return all(wedge(0.17, 0.012, 0xc98d45, 0), wedge(0.15, 0.008, 0xe9b44c, 0.008), can(0.018, 0.018, 0.005, 0xa8352a, 0.014).translateZ(-0.01), can(0.014, 0.014, 0.005, 0xa8352a, 0.014).translateZ(0.03));
    },
  },
  sandwich: { how: 'one', up: 0.02, on: 0.02, make: () => all(box(0.11, 0.016, 0.09, bread, 0, 0.018, 0), box(0.115, 0.012, 0.094, 0x6d9a4a, 0, 0.005, 0), box(0.11, 0.016, 0.09, bread, 0, -0.01, 0), box(0.06, 0.056, 0.1, silver, -0.032, 0.004, 0)) },
  cake: { how: 'one', up: 0.03, make: () => all(box(0.085, 0.03, 0.06, 0x7a4a2c), box(0.087, 0.012, 0.062, 0xf3e6cf, 0, 0.02, 0)) },
  banana: {
    how: 'one', up: 0.04,
    make: () => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.017, 8, 14, 1.7), mat(0xe8c545));
      return ((t.position.x = -0.075), (t.rotation.z = -0.75), all(t));
    },
  },
  orange: { how: 'one', up: 0.03, make: () => all(ball(0.038, 0xe58a2b)) },
  popcorn: { how: 'one', up: 0.03, make: () => all(can(0.045, 0.06, 0.15, 0xc4473c), ...[[0, 0], [0.03, 0.02], [-0.03, 0.02], [0.01, -0.035], [-0.02, -0.02]].map(([x, z]) => ball(0.024, 0xf6edd2, x, 0.08, z))) },
  peas: { how: 'one', up: 0.02, make: () => all(box(0.15, 0.1, 0.045, 0x4f9a5a), box(0.09, 0.04, 0.047, 0xf0f4f0)) },
  parcel: { how: 'both', up: 0.05, on: 0.03, make: () => all(sheet(0.28, 0.11, print).rotateX(-1.2), box(0.26, 0.05, 0.1, 0xddd8c9, 0, -0.03, 0)) },
  news: {
    how: 'read', up: 0.06, on: 0.045, tilt: 0.42,
    make: () => {
      const l = sheet(0.25, 0.36, print, true), r = sheet(0.25, 0.36, print, true);
      (l.position.set(-0.122, 0, 0.02), r.position.set(0.122, 0, 0.02), (l.rotation.y = -0.2), (r.rotation.y = 0.2));
      return all(l, r);
    },
  },
  paper: { how: 'one', up: 0.07, on: 0.03, tilt: 0.45, make: () => all(sheet(0.15, 0.21, page)) },
  letter: { how: 'one', up: 0.04, on: 0.03, tilt: 0.45, make: () => all(box(0.18, 0.12, 0.004, 0xf1ebdc), box(0.03, 0.035, 0.006, 0x9c3f3a, 0.06, 0.03, 0)) },
  card: { how: 'one', up: 0.04, on: 0.02, tilt: 0.45, make: () => all(sheet(0.14, 0.09, page)) },
  board: { how: 'one', up: 0.06, on: 0.04, tilt: 0.75, make: () => all(box(0.225, 0.31, 0.008, 0x6b4a2f, 0, 0, 0.004), sheet(0.2, 0.27, page), box(0.08, 0.022, 0.012, silver, 0, 0.145, -0.002)) },
  book: {
    how: 'one', up: 0.04, on: 0.04, tilt: 0.8,
    make: () => {
      const l = all(sheet(0.125, 0.18, page), box(0.13, 0.186, 0.008, 0x35564a, 0, 0, 0.006)), r = all(sheet(0.125, 0.18, page), box(0.13, 0.186, 0.008, 0x35564a, 0, 0, 0.006));
      (l.position.x = -0.062, r.position.x = 0.062, l.rotation.y = -0.16, r.rotation.y = 0.16);
      return all(l, r);
    },
  },
  laptop: { how: 'both', up: 0.03, on: 0.12, make: () => { const l = all(box(0.32, 0.21, 0.008, 0x8b929c, 0, 0.105, 0), new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.185).rotateY(Math.PI).translate(0, 0.108, -0.006), new THREE.MeshBasicMaterial({ color: 0x9fc3e0 }))); l.position.z = 0.1; l.rotation.x = 0.35; return all(box(0.32, 0.014, 0.22, 0x8b929c), l); } },
  camera: { how: 'film', up: 0.03, make: () => all(box(0.13, 0.085, 0.06, 0x23262d), can(0.032, 0.036, 0.07, 0x15171c, 0.06).rotateX(Math.PI / 2), box(0.05, 0.02, 0.04, 0x23262d, 0, 0.05, 0)) },
  cloth: { how: 'one', up: -0.03, make: () => { const g = all(box(0.13, 0.26, 0.016, 0xe8ecef, 0, -0.09, 0.012), box(0.13, 0.2, 0.016, 0xdfe5ea, 0, -0.06, -0.012), box(0.132, 0.02, 0.018, 0x4d7396, 0, -0.19, 0.012)); return g; } },
  glove: { how: 'one', up: 0.05, make: () => all(box(0.085, 0.1, 0.03, 0x8f3b3b), ...[-0.03, -0.01, 0.01, 0.03].map(x => box(0.017, 0.06, 0.026, 0x8f3b3b, x, 0.075, 0)), box(0.02, 0.05, 0.026, 0x8f3b3b, 0.052, 0.02, 0), box(0.09, 0.03, 0.036, 0xe9e2d2, 0, -0.055, 0)) },
  cap: { how: 'one', up: 0.02, on: 0.03, make: () => { const top = new THREE.Mesh(new THREE.SphereGeometry(0.095, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x3f4756)); top.scale.y = 0.75; const peak = can(0.075, 0.075, 0.008, 0x2c3340); peak.position.z = 0.075; return all(top, peak); } },
  tape: { how: 'one', up: 0.03, make: () => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.013, 8, 20), mat(0xf1eee4)); return all(r, box(0.012, 0.09, 0.002, 0xf1eee4, 0.036, -0.045, 0)); } },
  reel: { how: 'one', up: 0.03, make: () => all(can(0.045, 0.045, 0.03, 0xd8d3c0), can(0.05, 0.05, 0.005, 0x2f3a4c, 0.017), can(0.05, 0.05, 0.005, 0x2f3a4c, -0.017)) },
  watch: { how: 'one', up: 0.04, make: () => all(can(0.032, 0.032, 0.014, silver).rotateX(Math.PI / 2), can(0.027, 0.027, 0.016, 0xf6f4ec).rotateX(Math.PI / 2), can(0.006, 0.006, 0.014, silver, 0.038)) },
  key: { how: 'one', up: 0.03, make: () => all(new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.004, 6, 16), mat(0xc9a24a)), box(0.006, 0.05, 0.004, 0xc9a24a, 0, -0.035, 0), box(0.014, 0.006, 0.004, 0xc9a24a, 0.006, -0.055, 0)) },
  medal: { how: 'one', up: 0.02, make: () => all(can(0.034, 0.034, 0.007, 0xd3a83f).rotateX(Math.PI / 2), box(0.024, 0.13, 0.003, 0x37568a, -0.014, 0.09, 0), box(0.024, 0.13, 0.003, 0xb03b3b, 0.014, 0.09, 0)) },
  spoon: { how: 'one', up: 0.04, make: () => { const b = ball(0.017, silver, 0, 0.07, 0); b.scale.z = 0.5; return all(b, box(0.007, 0.12, 0.004, silver)); } },
  chalk: { how: 'one', up: 0.03, make: () => all(can(0.006, 0.006, 0.06, 0xf5f5f0)) },
  // a pocket chess set, open, in the middle of a game
  chess: {
    how: 'both', up: 0.03, on: 0.07,
    make: () => {
      const g = all(box(0.23, 0.014, 0.23, 0x5a3b26));
      for (let i = 0; i < 64; i++) g.add(box(0.025, 0.004, 0.025, (i + (i >> 3)) % 2 ? 0x8a5f3c : 0xe6d3ae, ((i % 8) - 3.5) * 0.026, 0.008, ((i >> 3) - 3.5) * 0.026));
      for (const [x, z, k, c] of [[0, 0, 2, 0], [3, 0, 3, 0], [4, 0, 4, 0], [7, 0, 2, 0], [1, 1, 1, 0], [2, 1, 1, 0], [5, 1, 1, 0], [6, 1, 1, 0], [3, 3, 1, 0], [5, 2, 2, 0], [0, 7, 2, 1], [4, 7, 4, 1], [7, 7, 2, 1], [0, 6, 1, 1], [1, 6, 1, 1], [5, 6, 1, 1], [6, 6, 1, 1], [4, 4, 1, 1], [2, 5, 3, 1]]) g.add(can(0.0095, 0.004, 0.014 + k * 0.006, c ? 0xf1e8d2 : 0x2a211c, 0.017 + k * 0.003).translateX((x - 3.5) * 0.026).translateZ((z - 3.5) * 0.026));
      return g;
    },
  },
  // for a place in the room: two of them, leaning back against whatever is behind; a splint round a shin, upright; a flag on the floor
  crutches: {
    how: 'one',
    make: () => {
      const g = new THREE.Group();
      for (const s of [-1, 1]) {
        const c = all(can(0.011, 0.011, 0.9, silver, 0.48), can(0.017, 0.02, 0.05, 0x23262d, 0.025), box(0.025, 0.025, 0.12, 0x23262d, 0, 0.74, 0.05), can(0.05, 0.045, 0.05, 0x23262d, 0.95, { side: THREE.DoubleSide }));
        (c.position.set(s * 0.08, 0, 0.16 + s * 0.012), c.rotation.set(-0.17, s * 0.2, s * 0.05), g.add(c));
      }
      return g;
    },
  },
  splint: {
    how: 'one',
    make: () => {
      const ring = (r, R, h, c, y) => new THREE.Mesh(new THREE.CylinderGeometry(R, r, h, 18, 1, true).translate(0, y, 0), mat(c, { side: THREE.DoubleSide }));
      return all(ring(0.05, 0.062, 0.3, 0x3c4a63, 0), ...[-0.11, -0.02, 0.07].map(y => ring(0.0575 + y * 0.04, 0.0585 + y * 0.04, 0.03, 0xdfe3e8, y)));
    },
  },
  flag: {
    how: 'both', up: 0.01,
    make: () => {
      const m = sheet(0.62, 0.4, (g, w, h) => {
        ((g.fillStyle = '#efe9da'), g.fillRect(0, 0, w, h), (g.fillStyle = '#25406f'), g.fillRect(0, h * 0.78, w, h * 0.22));
        ((g.fillStyle = '#25406f'), (g.font = `700 ${h * 0.5}px Georgia, serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'));
        g.fillText('NAIR', w / 2, h * 0.4);
      }, true);
      return all(m);
    },
  },
  shuttle: { how: 'one', up: 0.05, make: () => all(ball(0.013, 0xf3efe2, 0, -0.03, 0), new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.012, 0.06, 16, 1, true).translate(0, 0.005, 0), mat(0xf8f8f4, { side: THREE.DoubleSide }))) },
  tube: { how: 'one', up: 0.0, make: () => all(can(0.035, 0.035, 0.38, 0x2f6b57), can(0.036, 0.036, 0.02, silver, 0.19)) },
}; // prettier-ignore
