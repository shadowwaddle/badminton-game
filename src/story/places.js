// The rooms of the later chapters. Plain shapes, soft gradients and one clear light in each: the people are what you look at.
// Where they stand and where the camera goes is in places.names.js.
import * as THREE from 'three';
import { PLACES } from './places.names.js';
import { seated, SHIRTS } from '../room.js';

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const hex = c => `#${c.toString(16).padStart(6, '0')}`;
const tex = (w, h, draw) => {
  const c = canvas(w, h);
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
// from top to bottom, with a little life in it
const fade = (top, low, grain = 0.05) =>
  tex(128, 256, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h);
    (q.addColorStop(0, hex(top)), q.addColorStop(1, hex(low)));
    ((g.fillStyle = q), g.fillRect(0, 0, w, h));
    for (let i = 0; i < 420; i++)
      ((g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '0,0,0'},${Math.random() * grain})`),
        g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 22, 1 + Math.random() * 3));
  });
const boards = (a, b, n = 8) =>
  tex(512, 256, (g, w, h) => {
    for (let i = 0; i < n; i++) {
      const y = (i * h) / n,
        k = Math.random();
      ((g.fillStyle = k > 0.5 ? hex(a) : hex(b)), g.fillRect(0, y, w, h / n));
      for (let j = 0; j < 26; j++)
        ((g.fillStyle = `rgba(0,0,0,${Math.random() * 0.07})`),
          g.fillRect(Math.random() * w, y + (Math.random() * h) / n, 40 + Math.random() * 160, 1.4));
      ((g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(0, y, w, 1.6));
    }
  });
const blob = tex(128, 128, g => {
  const q = g.createRadialGradient(64, 64, 2, 64, 64, 63);
  for (const [at, a] of [
    [0, 1],
    [0.3, 0.55],
    [0.65, 0.16],
    [1, 0],
  ])
    q.addColorStop(at, `rgba(255,255,255,${a})`);
  ((g.fillStyle = q), g.fillRect(0, 0, 128, 128));
});
const FACE = "'Shippori Mincho B1', Georgia, serif";

export function build(name, room) {
  const g = room(name, PLACES[name].x),
    mats = new Map();
  const lam = c =>
    typeof c === 'number'
      ? (mats.get(c) ?? mats.set(c, new THREE.MeshLambertMaterial({ color: c })).get(c))
      : new THREE.MeshLambertMaterial({ map: c });
  const put = (m, x, y, z) => (m.position.set(x, y, z), g.add(m), m);
  const box = (w, h, d, c, x, y, z) => put(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c)), x, y, z);
  const flat = (w, h, c, x, y, z, lit = false) =>
    put(
      new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        lit ? lam(c) : new THREE.MeshBasicMaterial(typeof c === 'number' ? { color: c } : { map: c }),
      ),
      x,
      y,
      z,
    );
  const tube = (r, h, c, x, y, z, r2 = r) =>
    put(new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, 20), lam(c)), x, y, z);
  const glow = (w, h, c, k, x, y, z) => {
    const m = put(
      new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({
          map: blob,
          color: c,
          transparent: true,
          opacity: k,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
      x,
      y,
      z,
    );
    m.renderOrder = 5;
    return m;
  };
  const pool = (w, d, c, k, x, z, y = 0.012) => {
    const m = glow(w, d, c, k, x, y, z);
    m.rotation.x = -Math.PI / 2;
    m.renderOrder = 2;
    return m;
  };
  const floor = (map, w = 9, d = 9, z = 0) => {
    const m = put(
      new THREE.Mesh(new THREE.PlaneGeometry(w, d), typeof map === 'number' ? lam(map) : lam(map)),
      0,
      0,
      z,
    );
    m.rotation.x = -Math.PI / 2;
    return m;
  };
  // what is far behind everything: nothing but a colour
  const far = (c, z = -30) => flat(120, 60, c, 0, 8, z);
  const mist = (c, k, x, y, z, w = 6, h = 2) => glow(w, h, c, k, x, y, z);
  const night = (z, x0, x1, y0, y1, n, size = 0.05) => {
    for (let i = 0; i < n; i++)
      glow(
        size * (1 + Math.random()),
        size * (1 + Math.random()),
        [0xffb266, 0xffd9a0, 0x8fc4ee, 0xe0424c][i % 7 ? i % 3 : 3],
        0.75,
        x0 + Math.random() * (x1 - x0),
        y0 + Math.random() ** 1.6 * (y1 - y0),
        z,
      );
  };
  const frame = (w, h, c, x, y, z, t = 0.06) => {
    for (const s of [-1, 1]) (box(w + t, t, 0.07, c, x, y + (s * h) / 2, z), box(t, h, 0.07, c, x + (s * w) / 2, y, z));
  };
  const label = (w, h, text, { ink = '#1a1c24', paper = '#efe8d8', size = 0.5, font = FACE, lines } = {}) =>
    tex(Math.round(512 * Math.min(1, w / h)), Math.round(512 * Math.min(1, h / w)), (c, W, H) => {
      ((c.fillStyle = paper), c.fillRect(0, 0, W, H), (c.fillStyle = ink), (c.textBaseline = 'middle'));
      const L = lines ?? [text];
      ((c.font = `600 ${Math.min((H / L.length) * size, (W * 1.28) / Math.max(4, ...L.map(l => l.length)))}px ${font}`),
        (c.textAlign = L.length > 1 ? 'left' : 'center'),
        L.forEach((l, i) => c.fillText(l, L.length > 1 ? W * 0.07 : W / 2, (H / L.length) * (i + 0.55))));
    });
  const cup = (x, y, z, k = 1) => {
    const m = put(
      new THREE.Mesh(
        new THREE.LatheGeometry(
          [
            [0, 0],
            [0.05, 0],
            [0.05, 0.02],
            [0.014, 0.05],
            [0.014, 0.09],
            [0.06, 0.13],
            [0.07, 0.21],
            [0.062, 0.21],
            [0, 0.14],
          ].map(q => new THREE.Vector2(...q)),
          18,
        ),
        lam(0xc9a24a),
      ),
      x,
      y,
      z,
    );
    m.scale.setScalar(k);
    return m;
  };
  // a racket hanging head down, as they do in a shop
  const racket = (x, y, z, c, tilt = 0) => {
    const r = new THREE.Group(),
      head = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.0065, 8, 30), lam(c));
    head.scale.y = 1.2;
    const net = new THREE.Mesh(
      new THREE.CircleGeometry(0.1, 24),
      new THREE.MeshBasicMaterial({ color: 0xf3eee0, transparent: true, opacity: 0.13, side: THREE.DoubleSide }),
    );
    net.scale.y = 1.2;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.26, 6), lam(0x14181f)),
      grip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.013, 0.015, 0.17, 8),
        lam([0xd9cbb2, 0x20242f, 0x7e1f3c][Math.abs(Math.round(x * 7)) % 3]),
      );
    shaft.position.y = 0.25;
    grip.position.y = 0.45;
    r.add(head, net, shaft, grip);
    r.rotation.z = tilt;
    put(r, x, y, z);
    return r;
  };
  const chair = (x, z, c, turn = 0) => {
    const r = new THREE.Group(),
      leg = c2 => new THREE.MeshLambertMaterial({ color: c2 });
    for (const [w, h, d, px, py, pz] of [
      [0.44, 0.05, 0.42, 0, 0.45, 0.02],
      [0.44, 0.44, 0.05, 0, 0.74, -0.2],
    ]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), leg(c));
      m.position.set(px, py, pz);
      r.add(m);
    }
    for (const a of [-0.19, 0.19])
      for (const b of [-0.17, 0.2]) {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.45, 6), leg(0x2a3040));
        m.position.set(a, 0.225, b);
        r.add(m);
      }
    r.rotation.y = turn;
    put(r, x, 0, z);
    return r;
  };
  // people in rows, the same ones who sit in the halls. light: how much of it falls on them
  const crowd = (list, light, sun = [0, 0.6, 0.8]) => {
    const c = { value: new THREE.Color(light) };
    return seated(
      g,
      list.map(([x, y, z, turn = 0, stand = 0], i) => [
        x + PLACES[name].x,
        y,
        z,
        turn,
        stand,
        SHIRTS[(i * 7 + 3) % SHIRTS.length],
      ]),
      { uKey: c, uFar: c, uSun: { value: new THREE.Vector3(...sun).normalize() } },
    );
  };
  const T = {
    crowd,
    g,
    box,
    flat,
    tube,
    glow,
    pool,
    floor,
    far,
    night,
    frame,
    label,
    cup,
    racket,
    chair,
    put,
    lam,
    mist,
  };
  MAKE[name](T);
  return g;
}
const L = Math.PI / 2;
// Snow in a box: from the floor of it to the top, and round again.
function snowfall(flakes, [x0, x1], [y0, y1], [z0, z1], sway = 1) {
  const p = new Float32Array(flakes * 3),
    s = new Float32Array(flakes);
  for (let i = 0; i < flakes; i++)
    (p.set([x0 + Math.random() * (x1 - x0), Math.random(), z0 + Math.random() * (z1 - z0)], i * 3),
      (s[i] = Math.random()));
  const geo = new THREE.BufferGeometry();
  (geo.setAttribute('position', new THREE.BufferAttribute(p, 3)),
    geo.setAttribute('s', new THREE.BufferAttribute(s, 1)));
  const snow = new THREE.Points(
    geo,
    new THREE.ShaderMaterial({
      uniforms: {
        t: { value: 0 },
        high: { value: 800 },
        tall: { value: new THREE.Vector2(y0, y1 - y0) },
        sway: { value: sway },
      },
      transparent: true,
      depthWrite: false,
      vertexShader:
        'attribute float s; uniform float t, high; uniform vec2 tall; uniform float sway; varying float a; void main() { vec3 p = position; p.y = fract(p.y - t * (.09 + .07 * s)) * tall.y + tall.x; p.x += sway * .25 * sin(t * (.4 + s) + s * 40.); p.z += sway * .15 * cos(t * .5 + s * 60.); vec4 q = modelViewMatrix * vec4(p, 1.); a = .85 * smoothstep(.4, 1.2, -q.z) * smoothstep(0., .3, p.y); gl_PointSize = high * (.02 + .026 * s) / max(.6, -q.z); gl_Position = projectionMatrix * q; }',
      fragmentShader:
        'varying float a; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.86, .91, 1.), a * smoothstep(1., .15, r)); }',
    }),
  );
  snow.frustumCulled = false;
  return snow;
}
const MAKE = {
  shop({ g, box, flat, glow, pool, floor, tube, racket, label, put, lam, frame }) {
    floor(boards(0x4a352a, 0x3f2d25, 9), 8, 7, -0.4);
    flat(7, 3.4, fade(0x2b2a33, 0x3f3431), 0, 1.7, -2.4, true);
    for (const s of [-1, 1]) {
      const m = flat(5, 3.4, fade(0x24242e, 0x352d2c), s * 2.7, 1.7, 0, true);
      m.rotation.y = -s * L;
    }
    // the vault of the railway arch
    const arch = put(
      new THREE.Mesh(
        new THREE.CylinderGeometry(3, 3, 6, 40, 1, true, -L, Math.PI),
        new THREE.MeshLambertMaterial({ map: fade(0x2a2730, 0x1b1c26), side: THREE.BackSide }),
      ),
      0,
      0.95,
      -0.4,
    );
    arch.rotation.set(L, 0, 0);
    for (const y of [1.55, 2.4]) box(4.4, 0.035, 0.05, 0x6d4a30, 0.1, y + 0.32, -2.34);
    [0x7e1f3c, 0x2f4a72, 0xc9a24a, 0x20242f, 0x4b6b5c, 0x9a5a34, 0xb9b2a4, 0x5a3a4a, 0x2f4a72, 0x7e1f3c].forEach(
      (c, i) => {
        racket(-1.75 + i * 0.41, 1.36, -2.3, c, Math.PI + ((i % 3) - 1) * 0.03);
        racket(-1.6 + i * 0.41, 2.2, -2.3, [0x3a4252, 0x9a5a34, 0xd9cbb2, 0x7e1f3c][i % 4], Math.PI);
      },
    );
    // the counter between them, with the machine on it
    (box(0.5, 0.86, 1.5, boards(0x7a5236, 0x6b472f, 5), 0, 0.43, -0.95),
      box(0.62, 0.05, 1.62, 0x9a6a45, 0, 0.885, -0.95));
    (box(0.4, 0.07, 0.3, 0x2a3040, 0, 0.945, -1.3),
      tube(0.02, 0.24, 0x8f98a8, 0, 1.08, -1.3),
      box(0.5, 0.03, 0.05, 0x8f98a8, 0, 1.2, -1.3));
    const head = put(new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.008, 8, 34), lam(0x7e1f3c)), 0, 1.235, -1.3);
    ((head.rotation.x = L), head.scale.set(1, 1.2, 1));
    [0xf3efe0, 0xe0b45a, 0xb9402f, 0x5a8fb0].forEach((c, i) => {
      const m = tube(0.045, 0.05, c, -0.14 + i * 0.1, 0.935, -0.42);
      m.rotation.x = 0;
    });
    (tube(0.035, 0.085, 0xd9d3c4, 0.17, 0.95, -0.66), tube(0.035, 0.085, 0x5c7488, -0.17, 0.95, -0.72));
    box(0.3, 0.035, 0.3, 0x5a3a26, -0.75, 0.46, 0.3);
    for (const a of [-0.12, 0.12]) for (const b of [-0.12, 0.12]) tube(0.013, 0.46, 0x3a2a20, -0.75 + a, 0.23, 0.3 + b);
    const shade = put(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.2, 0.15, 24, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffdf9e, side: THREE.DoubleSide }),
      ),
      0,
      1.92,
      -0.8,
    );
    box(0.01, 1.2, 0.01, 0x14181f, 0, 2.58, -0.8);
    glow(1.5, 1.5, 0xffc070, 0.55, 0, 1.86, -0.78);
    (pool(3.4, 2.6, 0xffb05a, 0.3, 0, -0.5), pool(0.9, 1.7, 0xffd9a0, 0.4, 0, -0.95, 0.915));
    // the door, and the street behind it
    (flat(0.95, 2.05, 0x16203a, -2.1, 1.02, -2.33),
      frame(0.95, 2.05, 0x4b3524, -2.1, 1.02, -2.3),
      flat(0.42, 0.2, label(0.42, 0.2, 'OPEN', { size: 0.5, paper: '#7e1f3c', ink: '#f3efe0' }), -2.1, 1.55, -2.28),
      glow(1.1, 1.4, 0x5a7fc0, 0.35, -2.1, 1.2, -2.25));
    shade.renderOrder = 3;
  },
  corridor({ g, box, flat, glow, pool, floor, tube, put, lam, label, frame }) {
    hallway(arguments[0], {
      wall: [0x3c4354, 0x2b3142],
      low: 0x232939,
      floor: 0x2a303f,
      seat: 0x3b4a66,
      light: 0xe6eefc,
      dark: 0x10141f,
    });
    // the doors to the court, and the light behind them
    (flat(1.9, 2.15, 0x1a2030, 0, 1.08, -8.98),
      frame(1.9, 2.15, 0x59637a, 0, 1.08, -8.94),
      box(0.03, 2.1, 0.05, 0x59637a, 0, 1.06, -8.94));
    (flat(1.86, 0.07, 0xfff6e0, 0, 0.045, -8.9),
      flat(0.03, 2.05, 0xfff6e0, 0, 1.05, -8.9),
      glow(4.2, 1.6, 0xfff0d0, 0.75, 0, 0.3, -8.8),
      pool(2.4, 5.4, 0xfff0d0, 0.5, 0, -7));
    for (const s of [-1, 1]) flat(0.34, 0.44, 0xdfe9f8, s * 0.48, 1.55, -8.93);
    const face = canvas(256, 256),
      t = new THREE.CanvasTexture(face);
    t.colorSpace = THREE.SRGBColorSpace;
    const disc = put(
      new THREE.Mesh(new THREE.CircleGeometry(0.3, 48), new THREE.MeshBasicMaterial({ map: t })),
      0,
      2.5,
      -8.86,
    );
    glow(1.5, 1.5, 0xdfe9f8, 0.3, 0, 2.5, -8.84);
    let hour = 20 * 60; // when it is over, in minutes
    g.clock = (left = 600) => {
      const c = face.getContext('2d');
      c.fillStyle = '#f3f1e8';
      c.fillRect(0, 0, 256, 256);
      c.translate(128, 128);
      for (let i = 0; i < 60; i++) {
        c.fillStyle = '#1a1c24';
        const big = i % 5 === 0;
        c.fillRect(-(big ? 4 : 1.5), -120, big ? 8 : 3, big ? 26 : 12);
        c.rotate(Math.PI / 30);
      }
      const hand = (a, l, w, col = '#1a1c24') => {
          c.save();
          c.rotate(a);
          c.fillStyle = col;
          c.fillRect(-w / 2, -l, w, l + 16);
          c.restore();
        },
        m = hour - left / 60;
      hand((m / 720) * 2 * Math.PI, 66, 13);
      hand((m / 60) * 2 * Math.PI, 100, 8);
      hand((-left / 60) * 2 * Math.PI, 104, 3, '#7e1f3c');
      c.setTransform(1, 0, 0, 1, 0, 0);
      t.needsUpdate = true;
    };
    g.clock();
    // the desk
    (box(0.55, 0.95, 1.3, 0x343c50, -1.2, 0.475, -3.5),
      box(0.62, 0.05, 1.38, 0x8f98a8, -1.18, 0.97, -3.5),
      box(0.2, 0.06, 0.16, 0x7e1f3c, -1.08, 1.02, -3.05),
      box(0.05, 0.05, 0.22, 0x7e1f3c, -1.08, 1.08, -3.05),
      box(0.05, 0.3, 0.42, 0x14181f, -1.32, 1.18, -3.7));
    glow(0.9, 0.9, 0xffd9a0, 0.4, -1.1, 1.3, -3.4);
    for (const [x, z, s] of [
      [1.485, -3.4, -1],
      [-1.485, -2.1, 1],
    ]) {
      const said = words =>
          label(0.8, 1.1, '', {
            lines: ['', ...words, ''],
            size: 0.5,
            paper: s > 0 ? '#7e1f3c' : '#1d2c60',
            ink: '#f3efe0',
          }),
        m = flat(0.8, 1.1, said(['PLAYERS', 'ONLY']), x, 1.6, z);
      m.rotation.y = s * L;
      (g.banners ??= []).push([m, said]);
    }
    // whose hall this is
    let words = '';
    g.show = ({ banner = ['PLAYERS', 'ONLY'], hour: h = 20 * 60 }) => {
      if (h !== hour) ((hour = h), g.clock());
      if (words === (words = String(banner))) return;
      for (const [m, said] of g.banners) (m.material.map.dispose(), (m.material.map = said(banner)));
    };
  },
  hospital(T) {
    const { g, box, flat, glow, pool, frame } = T;
    hallway(T, {
      wall: [0x5f7d78, 0x46605f],
      low: 0x3a5252,
      floor: 0x4a5c5e,
      seat: 0x3f5f66,
      light: 0xe8fbf2,
      dark: 0x101a1d,
    });
    // a window at the far end, and the night in it
    const pane = flat(1.5, 1.5, 0x182540, 0, 1.55, -8.97);
    g.show = ({ day }) => pane.material.color.set(day ? 0xb9cbd6 : 0x182540);
    (frame(1.5, 1.5, 0xcfd9d4, 0, 1.55, -8.92),
      box(0.05, 1.5, 0.06, 0xcfd9d4, 0, 1.55, -8.92),
      glow(3, 2.6, 0x7fa0dc, 0.4, 0, 1.5, -8.8),
      pool(1.8, 4, 0x8fb0e4, 0.4, 0, -7.2));
    // the door with somebody behind it
    const door = (z, lit) => {
      const m = flat(0.98, 2.1, lit ? 0x6f8a84 : 0x55706c, 1.488, 1.05, z, true);
      m.rotation.y = -L;
      const f = flat(0.3, 0.62, lit ? 0xffe9c0 : 0x24343a, 1.48, 1.5, z - 0.18);
      f.rotation.y = -L;
      if (lit) {
        const q = glow(1.5, 1.7, 0xffdca0, 0.6, 1.42, 1.45, z - 0.18);
        q.rotation.y = -L;
        pool(1.7, 1.3, 0xffdca0, 0.4, 0.95, z);
      }
    };
    (door(-2.6, true), door(-5, false));
    for (const s of [-1, 1]) box(0.05, 0.1, 9, 0x8fa8a2, s * 1.47, 0.92, -4.5);
  },
  care({ g, box, flat, glow, pool, floor, tube, put, lam, frame, chair }) {
    floor(boards(0x8a6d50, 0x7d6147, 8), 7, 6, -0.3);
    flat(6, 3.2, fade(0xb7ab96, 0x9a8c78), 0, 1.6, -2.2, true);
    const side = flat(5, 3.2, fade(0xa89c88, 0x8d806d), -2.3, 1.6, 0, true);
    side.rotation.y = L;
    const other = flat(5, 3.2, fade(0xa89c88, 0x8d806d), 2.4, 1.6, 0, true);
    other.rotation.y = -L;
    // the tall window on the left, in the back wall
    const pane = flat(
      1.15,
      1.75,
      tex(64, 128, (c, w, h) => {
        const q = c.createLinearGradient(0, 0, 0, h);
        (q.addColorStop(0, '#dfe9ee'), q.addColorStop(0.6, '#f6ead0'), q.addColorStop(1, '#c9c3a8'));
        ((c.fillStyle = q), c.fillRect(0, 0, w, h));
        c.fillStyle = '#8a9a7a66';
        for (let i = 0; i < 26; i++) c.fillRect(Math.random() * w, h * 0.62 + Math.random() * h * 0.38, 8, 4);
      }),
      -1.25,
      1.55,
      -2.18,
    );
    (frame(1.15, 1.75, 0xe9e2d2, -1.25, 1.55, -2.15),
      box(0.045, 1.75, 0.06, 0xe9e2d2, -1.25, 1.55, -2.15),
      box(1.15, 0.04, 0.06, 0xe9e2d2, -1.25, 1.7, -2.15));
    for (const s of [-1, 1]) box(0.24, 2.1, 0.08, 0xc9b89a, -1.25 + s * 0.74, 1.5, -2.08);
    const sun = [glow(3.4, 3.2, 0xfff0cc, 0.6, -1.2, 1.5, -2), pool(2.2, 2.8, 0xffeac0, 0.5, -0.6, -0.8)];
    const evening = night => {
      pane.material.color.set(night ? 0x1b2745 : 0xffffff);
      for (const m of sun) m.visible = !night;
    };
    // the armchair and the other one
    g.sit = new THREE.Group();
    g.add(g.sit);
    const into = (to, ...ms) => ms.forEach(m => (g.remove(m), to.add(m)));
    const arm = new THREE.Group();
    for (const [w, h, d, x, y, z] of [
      [0.66, 0.34, 0.62, 0, 0.3, 0],
      [0.66, 0.72, 0.16, 0, 0.72, -0.3],
      [0.13, 0.52, 0.62, -0.36, 0.38, 0],
      [0.13, 0.52, 0.62, 0.36, 0.38, 0],
    ]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(0x5c6f63));
      m.position.set(x, y, z);
      arm.add(m);
    }
    (arm.position.set(0.55, 0, -0.8), (arm.rotation.y = -0.55), g.sit.add(arm));
    into(g.sit, (g.other = chair(-0.62, -0.5, 0x8a6a4a, 0.75)));
    // a bed behind, and the same bed in the middle for the end
    const bed = (x, z, turn) => {
      const b = new THREE.Group();
      for (const [w, h, d, c, px, py, pz] of [
        [1, 0.24, 1.95, 0xd9d3c4, 0, 0.42, 0],
        [0.94, 0.14, 1.3, 0x7f9296, 0, 0.6, 0.3],
        [0.7, 0.18, 0.36, 0xf6f2e6, 0, 0.64, -0.72],
        [1.04, 0.8, 0.05, 0x6d5138, 0, 0.6, -0.98],
        [1.04, 0.5, 0.05, 0x6d5138, 0, 0.42, 0.98],
      ]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c));
        m.position.set(px, py, pz);
        b.add(m);
      }
      b.position.set(x, 0, z);
      b.rotation.y = turn;
      g.add(b);
      return b;
    };
    g.aside = bed(1.55, -1.55, L);
    g.middle = bed(0, -1, 0);
    const up = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.62, 0.2), lam(0xf6f2e6));
    up.position.set(0, 0.95, -0.42);
    up.rotation.x = -0.2;
    g.middle.add(up);
    const chairs = new THREE.Group();
    into(chairs, chair(0.95, -0.72, 0x8a6a4a, -0.9), chair(-0.95, -0.62, 0x8a6a4a, 0.9));
    g.middle.add(...chairs.children.map(c => (c.position.sub(g.middle.position), c)));
    // a broom in the corner; a photo with its face to the wall
    (tube(0.012, 1.35, 0xc7aa82, 2.1, 0.8, -1.95),
      box(0.34, 0.12, 0.07, 0x7e1f3c, 2.1, 0.1, -1.95),
      box(0.32, 0.26, 0.02, 0xa98a63, 0.35, 1.72, -2.17),
      box(0.36, 0.3, 0.015, 0x4b3524, 0.35, 1.72, -2.185));
    (box(0.4, 0.55, 0.36, 0x7e5436, 0.35, 0.275, -1.95), tube(0.05, 0.16, 0xa9cfe8, 0.35, 0.64, -1.95));
    // an old wooden step ladder, for the lamp
    g.steps = new THREE.Group();
    const rail = (x, z, lean) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.035), lam(0x9a7550));
      (m.position.set(x, 0.74, z), (m.rotation.x = lean), g.steps.add(m));
    };
    for (const x of [-0.24, 0.24]) (rail(x, 0.08, -0.16), rail(x * 0.9, -0.36, 0.16));
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.03, i > 3 ? 0.26 : 0.12),
        lam(i > 3 ? 0xa98259 : 0x8a6847),
      );
      (m.position.set(0, 0.28 + i * 0.3, 0.13 - i * 0.05 - (i > 3 ? 0.06 : 0)), g.steps.add(m));
    }
    (g.steps.position.set(-0.07, 0, -0.47), (g.steps.rotation.y = 1 - Math.PI), g.add(g.steps));
    // the lamp in the ceiling that it is all about
    (tube(0.012, 0.3, 0x3a3f4d, -0.1, 2.75, -0.45), (g.bulb = tube(0.075, 0.11, 0xf3eee0, -0.1, 2.56, -0.45)));
    g.show = more => (
      (g.middle.visible = !!more.bed),
      (g.aside.visible = g.sit.visible = !more.bed),
      (g.steps.visible = !!more.ladder),
      (g.other.visible = !more.ladder),
      evening(more.night)
    );
    g.show({});
  },
  grave({ g, box, flat, glow, floor, tube, put, lam, mist }) {
    flat(
      70,
      34,
      tex(64, 256, (c, w, h) => {
        const q = c.createLinearGradient(0, 0, 0, h);
        (q.addColorStop(0, '#77848f'),
          q.addColorStop(0.45, '#a9b3b6'),
          q.addColorStop(0.62, '#cfd0c6'),
          q.addColorStop(1, '#8a9490'));
        ((c.fillStyle = q), c.fillRect(0, 0, w, h));
      }),
      0,
      5,
      -26,
    );
    floor(
      tex(256, 256, (c, w, h) => {
        ((c.fillStyle = '#4c5b47'), c.fillRect(0, 0, w, h));
        for (let i = 0; i < 2600; i++)
          ((c.fillStyle = `rgba(${[60, 90, 120][i % 3]},${[80, 105, 120][i % 3]},${[58, 72, 84][i % 3]},.4)`),
            c.fillRect(Math.random() * w, Math.random() * h, 1.5, 5));
      }),
      40,
      26,
      -8,
    );
    // the hill falls away to the town
    for (const [x, y, z, w, h, c] of [
      [-9, 0.2, -20, 26, 3.4, 0x7b8a86],
      [8, 0, -18, 24, 2.6, 0x6d7d78],
      [0, -0.5, -15, 40, 2.2, 0x5f6f67],
    ]) {
      const m = put(new THREE.Mesh(new THREE.SphereGeometry(1, 32, 12), lam(c)), x, y, z);
      m.scale.set(w / 2, h / 2, 2);
    }
    for (let i = 0; i < 16; i++)
      box(
        0.4 + Math.random() * 0.4,
        0.4 + Math.random() * 0.7,
        0.3,
        [0x8f9a9c, 0xa39b90, 0x7f8c90][i % 3],
        -6 + i * 0.75 + Math.random(),
        1.1,
        -17.5,
      );
    const stone = (x, z, h, c = 0x7f8790, t = 0) => {
      const s = box(0.52, h, 0.12, c, x, h / 2, z),
        top = put(
          new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 28, 1, false, 0, Math.PI), lam(c)),
          x,
          h,
          z,
        );
      (top.rotation.set(L, -L, 0), (s.rotation.z = t), box(0.7, 0.08, 0.3, 0x6b737c, x, 0.04, z));
    };
    (stone(0.05, -1.75, 0.55, 0x9aa1a6),
      stone(-1.7, -3.2, 0.5, 0x7a838a, 0.03),
      stone(1.6, -3.4, 0.6, 0x707a82, -0.04),
      stone(3.1, -2.6, 0.45),
      stone(-3.3, -2.4, 0.55),
      stone(0.1, -5, 0.5, 0x68727a),
      stone(-2.4, -5.6, 0.5, 0x68727a),
      stone(2.6, -5.4, 0.55, 0x68727a));
    [
      [-0.12, 0xe9e2d2],
      [0.03, 0xd9a0a8],
      [0.16, 0xf0e2b0],
      [0.09, 0xe9e2d2],
    ].forEach(
      ([x, c], i) => (
        tube(0.004, 0.2, 0x4b6b4a, x, 0.18, -1.52 + (i % 2) * 0.05),
        put(
          new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), lam(c)),
          x,
          0.29 + (i % 2) * 0.03,
          -1.52 + (i % 2) * 0.05,
        )
      ),
    );
    const tree = (x, z, s) => {
      const wood = new THREE.MeshLambertMaterial({ color: 0x2f3336 }),
        t = new THREE.Group(),
        limb = (from, dir, len, r, n) => {
          const to = from.clone().addScaledVector(dir, len),
            m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r, len, 7), wood);
          m.position.copy(from).lerp(to, 0.5);
          m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
          t.add(m);
          if (n)
            for (let i = 0; i < 3; i++)
              limb(
                from.clone().lerp(to, 0.62 + i * 0.19),
                dir
                  .clone()
                  .add(
                    new THREE.Vector3(
                      (((i * 7 + n * 3) % 5) / 5 - 0.42) * 1.7,
                      0.18,
                      (((i * 5 + n) % 4) / 4 - 0.4) * 0.8,
                    ),
                  )
                  .normalize(),
                len * 0.62,
                r * 0.55,
                n - 1,
              );
        };
      limb(new THREE.Vector3(), new THREE.Vector3(0.05, 1, 0).normalize(), 1.7, 0.1, 4);
      t.scale.setScalar(s);
      put(t, x, 0, z);
    };
    (tree(-3.6, -5.2, 1.15), tree(4.2, -7, 1.35));
    (mist(0xc9d2d4, 0.35, 0, 1, -13, 34, 5), mist(0xc9d2d4, 0.2, -3, 0.5, -7, 16, 2));
  },
  street({ g, box, flat, glow, pool, floor, tube, frame, night, mist, far, put, lam }) {
    // [what, its colour by night, by day], and what only shines at night
    const dye = [[far(0x0c1426, -22), 0x0c1426, 0x9fb0c2]],
      lit = [glow(26, 12, 0x2f4a80, 0.35, 0, 2, -20)];
    // to the left and to the right it goes on: the same sky, and houses across the road
    for (const s of [-1, 1]) {
      const sky = flat(60, 60, 0x0c1426, s * 19, 8, 0);
      sky.rotation.y = -s * L;
      dye.push([sky, 0x0c1426, 0x9fb0c2]);
      for (const [z, h] of [
        [-1, 4.4],
        [3.6, 5.6],
        [8.4, 3.8],
      ]) {
        dye.push([box(2, h, 4.2, 0x161f34, s * 11, h / 2, z), 0x161f34, 0x6f7f95]);
        for (const k of [-1, 1]) {
          const m = flat(0.5, 0.7, 0xffffff, s * 9.98, 1.9, z + k);
          m.rotation.y = -s * L;
          dye.push([m, k * s > 0 && h > 4 ? 0xffd9a0 : 0x23304e, 0x4d5c74]);
        }
      }
    }
    g.ground = floor(0x2a3348, 22, 24, -6);
    g.walk = box(5, 0.08, 16, 0x343d52, 2.6, 0.02, -4);
    for (const [x, w, h, z] of [
      [-5.2, 4, 5, -9],
      [-1.2, 3.4, 4.2, -12],
      [2.4, 3.8, 5.4, -11],
      [-6.5, 3, 4, -4],
    ]) {
      dye.push([box(w, h, 2, 0x161f34, x, h / 2, z), 0x161f34, 0x6f7f95]);
      for (let i = 0; i < 6; i++)
        if ((i * 7 + Math.round(x)) % 3) {
          const wx = x - w * 0.3 + (i % 3) * w * 0.3,
            wy = 1.2 + Math.floor(i / 3) * 1.5;
          dye.push([flat(0.42, 0.62, 0xffffff, wx, wy, z + 1.02), i % 4 ? 0x23304e : 0xffd9a0, 0x4d5c74]);
          if (!(i % 4)) lit.push(glow(1.4, 1.6, 0xffb060, 0.4, wx, wy, z + 1.05));
        }
    }
    // the house: a wall, one step, a door and the lamp over it
    (box(3.2, 4.4, 0.3, fade(0x35405c, 0x2a3450), 2.55, 2.2, -1.85),
      box(1.15, 0.13, 0.55, 0x59637a, 1.12, 0.065, -1.45));
    (box(0.92, 2.06, 0.06, 0x4a2230, 1.12, 1.16, -1.68),
      frame(0.96, 2.1, 0x8f98a8, 1.12, 1.16, -1.66),
      tube(0.02, 0.05, 0xc9a24a, 1.44, 1.12, -1.63),
      dye.push([flat(0.36, 0.3, 0xffdca0, 1.12, 1.85, -1.64), 0xffdca0, 0x56657c]));
    (tube(0.055, 0.12, 0xffe9c0, 1.78, 2.15, -1.6),
      lit.push(glow(2.4, 2.4, 0xffc070, 0.75, 1.7, 2.1, -1.5), pool(3, 2.4, 0xffb866, 0.5, 1, -0.9)));
    // the street lamp
    (tube(0.035, 3.2, 0x1a2233, -1.9, 1.6, -1.2),
      box(0.5, 0.05, 0.1, 0x1a2233, -1.68, 3.2, -1.2),
      lit.push(glow(2.6, 2.6, 0xdfe8ff, 0.6, -1.5, 3.12, -1.15), pool(3.6, 3, 0xbccdf4, 0.4, -1.3, -0.8)));
    g.snow = snowfall(260, [-4.5, 4.5], [0, 4.2], [-6, 3]);
    g.add(g.snow);
    g.white = [box(5.02, 0.07, 16, 0xb9c6dc, 2.6, 0.075, -4), box(1.17, 0.05, 0.56, 0xc9d5ea, 1.12, 0.15, -1.45)];
    const sheet = floor(0xa9b8d2, 22, 24, -6);
    sheet.position.y = 0.012;
    g.white.push(sheet);
    const wet = [glow(1.6, 5, 0xffb866, 0.3, 1.2, 0.02, 0.6), glow(1.2, 5, 0xbccdf4, 0.3, -1.5, 0.021, 0.4)];
    wet.forEach(m => (m.rotation.x = -L));
    g.show = more => (
      (g.snow.visible = !!more.snow),
      g.white.forEach(m => (m.visible = !!more.snow)),
      wet.forEach(m => (m.visible = !more.snow && !more.day)),
      lit.forEach(m => (m.visible = !more.day)),
      dye.forEach(([m, dark, light]) => m.material.color.set(more.day ? light : dark))
    );
    g.tick = (t, H) => ((g.snow.material.uniforms.t.value = t), (g.snow.material.uniforms.high.value = H));
    g.show({});
  },
  station({ g, box, flat, glow, pool, floor, tube, frame, label, night, put, lam }) {
    flat(
      60,
      24,
      tex(64, 256, (c, w, h) => {
        const q = c.createLinearGradient(0, 0, 0, h);
        for (const [a, k] of [
          [0, '#24365e'],
          [0.35, '#4f5f8a'],
          [0.55, '#b98a86'],
          [0.64, '#f0b478'],
          [0.7, '#5a4a58'],
          [1, '#2a2c3c'],
        ])
          q.addColorStop(a, k);
        ((c.fillStyle = q), c.fillRect(0, 0, w, h));
      }),
      0,
      4.4,
      -22,
    );
    for (let i = 0; i < 15; i++)
      box(1 + Math.random() * 1.6, 0.8 + Math.random() * 1.7, 0.5, 0x232a42, -13 + i * 1.9, 0.7, -18);
    (glow(22, 4, 0xffa860, 0.5, 2, 1.9, -17),
      floor(0x3b4154, 26, 26, -8),
      box(7, 0.12, 2.6, 0x4b5268, 0, 0.02, -0.7),
      pool(7, 5, 0xffb070, 0.3, 1.5, -5));
    // the shelter: posts, a roof, a bench, a timetable
    for (const x of [-1.9, 1.9]) tube(0.035, 2.4, 0x2a3040, x, 1.2, -1.25);
    (box(4.4, 0.08, 1.7, 0x2a3040, 0, 2.42, -0.9),
      box(3.2, 0.03, 0.12, 0xfff1d4, 0, 2.36, -0.7),
      box(1.9, 0.06, 0.42, 0x8a5f3c, 0, 0.45, -0.62),
      box(1.9, 0.3, 0.05, 0x8a5f3c, 0, 0.82, -0.86));
    for (const x of [-0.8, 0.8]) box(0.06, 0.45, 0.36, 0x2a3040, x, 0.22, -0.62);
    (flat(
      0.62,
      0.9,
      label(0.62, 0.9, '', { size: 0.42, lines: ['DEPARTURES', '05.10', '05.55', '07.20', '11.40'] }),
      -1.45,
      1.55,
      -1.2,
    ),
      frame(0.62, 0.9, 0x2a3040, -1.45, 1.55, -1.19, 0.04));
    // the taxi, where it may not stand
    const taxi = new THREE.Group(),
      part = (w, h, d, c, x, y, z, bright) => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          bright ? new THREE.MeshBasicMaterial({ color: c }) : lam(c),
        );
        m.position.set(x, y, z);
        taxi.add(m);
      };
    (part(3.4, 0.56, 1.45, 0xc79a3c, 0, 0.58, 0),
      part(1.85, 0.5, 1.3, 0x39455c, -0.12, 1.08, 0),
      part(1.75, 0.07, 1.32, 0xc79a3c, -0.12, 1.36, 0),
      part(0.42, 0.13, 0.2, 0xfff1d4, -0.12, 1.47, 0, true),
      part(0.05, 0.14, 0.24, 0xfff1d4, 1.72, 0.62, 0.45, true),
      part(0.05, 0.14, 0.24, 0xd9404a, -1.72, 0.62, 0.45, true));
    for (const x of [-1.1, 1.1]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.2, 22), lam(0x14181f));
      ((m.rotation.x = L), m.position.set(x, 0.31, 0.68), taxi.add(m));
    }
    put(taxi, 2.9, 0, -4.1);
    glow(1, 0.7, 0xffe6b0, 0.6, 2.78, 1.5, -3.9);
  },
  train({ g, box, flat, glow, floor, frame, put, lam, tube }) {
    (floor(0x2a3348, 5, 4), flat(4.6, 3, fade(0x5f4a3a, 0x4a3a30), 0, 1.5, -1.35, true));
    g.out = flat(2.5, 1.2, 0x18233e, 0, 1.5, -1.33);
    frame(2.5, 1.2, 0xb9a583, 0, 1.5, -1.3);
    g.hills = Array.from({ length: 9 }, (_, i) => {
      const m = put(
        new THREE.Mesh(
          new THREE.CircleGeometry(1, 24),
          new THREE.MeshBasicMaterial({ color: [0x223050, 0x1d2946, 0x2b3a5c][i % 3] }),
        ),
        0,
        0.72,
        -1.325 + i * 0.0006,
      );
      (m.scale.set(0.5 + (i % 4) * 0.22, 0.24 + (i % 3) * 0.13, 1), (m.go = i / 9), (m.fast = 0.05 + (i % 3) * 0.025));
      return m;
    });
    g.sparks = Array.from({ length: 12 }, (_, i) =>
      Object.assign(
        glow(
          0.14 + (i % 3) * 0.07,
          0.14 + (i % 3) * 0.07,
          [0xffb266, 0xffd9a0, 0x8fc4ee][i % 3],
          0.8,
          0,
          1 + (i % 5) * 0.09,
          -1.31,
        ),
        { go: i / 12, fast: 0.12 + (i % 4) * 0.05 },
      ),
    );
    // whatever leaves the window on one side is covered by the wall there
    for (const s of [-1, 1])
      (box(1.1, 1.3, 0.05, fade(0x5f4a3a, 0x54422f), s * 1.82, 1.5, -1.285),
        box(0.3, 1.3, 0.09, 0x7a3a3f, s * 1.18, 1.5, -1.24));
    (box(5, 0.9, 0.06, fade(0x54422f, 0x43352c), 0, 0.42, -1.28), box(5, 0.7, 0.06, 0x5f4a3a, 0, 2.47, -1.28));
    for (const s of [-1, 1])
      (box(0.5, 0.16, 1.3, 0x3f5470, s * 0.92, 0.4, -0.55),
        box(0.14, 0.85, 1.3, 0x3f5470, s * 1.24, 0.86, -0.55),
        box(0.16, 0.22, 0.5, 0xd9cbb2, s * 1.2, 1.32, -0.55));
    (box(0.42, 0.035, 0.62, 0x9a6a45, 0, 0.74, -0.95),
      tube(0.035, 0.09, 0xf3eee0, 0.08, 0.8, -0.85),
      box(2.6, 0.03, 0.1, 0xfff1d4, 0, 2.38, -0.4),
      glow(2.6, 1, 0xffdca0, 0.35, 0, 2.3, -1.1));
    g.show = more => g.out.material.color.set(more.night === false ? 0x8fa3b8 : 0x18233e);
    g.tick = t => {
      for (const m of g.hills) m.position.x = 1.7 - ((m.go + t * m.fast) % 1) * 3.4;
      for (const m of g.sparks) m.position.x = 1.5 - ((m.go + t * m.fast) % 1) * 3;
    };
  },
  dorm({ g, box, flat, glow, pool, floor, tube, chair, frame, label, put, lam }) {
    (floor(boards(0x7a5a42, 0x6d5039, 8), 9, 7, -0.4), flat(8, 3.4, fade(0x5a4a5a, 0x4a4050), 0, 1.7, -2.3, true));
    const pane = flat(1.5, 1, 0x101a33, -1.1, 1.75, -2.27);
    g.show = ({ day }) => pane.material.color.set(day ? 0xb9cbd6 : 0x101a33);
    (frame(1.5, 1, 0xe0d6c2, -1.1, 1.75, -2.24), box(0.04, 1, 0.05, 0xe0d6c2, -1.1, 1.75, -2.24));
    (box(2.6, 0.9, 0.55, 0x6b5a4a, 1.9, 0.45, -1.98),
      box(2.7, 0.05, 0.62, 0xc9b89a, 1.9, 0.92, -1.96),
      box(1.9, 0.55, 0.3, 0x5a6a5c, 2, 2.05, -2.12));
    for (let i = 0; i < 9; i++)
      tube(
        0.04,
        0.09,
        [0x7e1f3c, 0xd9cbb2, 0x5c7488, 0xb9863a, 0x4b6b5c][i % 5],
        1 + (i % 5) * 0.17,
        0.99 + Math.floor(i / 5) * 0.09,
        -1.95 + (i % 2) * 0.1,
      );
    (box(2.75, 0.05, 0.85, 0x9a6a45, 0, 0.75, 0.42), box(2.6, 0.08, 0.7, 0x7e5436, 0, 0.69, 0.42));
    for (const x of [-1.25, 1.25]) for (const z of [0.1, 0.74]) box(0.07, 0.72, 0.07, 0x7e5436, x, 0.36, z);
    [-0.95, -0.32, 0.32, 0.95].forEach((x, i) => chair(x, -0.12, [0x5c7488, 0x8d3a3f, 0x4b6b5c, 0xb9863a][i], 0));
    for (let i = 0; i < 6; i++)
      tube(0.036, 0.085, [0xf3eee0, 0x7e1f3c, 0x5c7488][i % 3], -1.05 + i * 0.42, 0.82, 0.4 + (i % 2) * 0.16);
    for (let i = 0; i < 7; i++) {
      const m = box(
        0.062,
        0.004,
        0.09,
        i % 3 ? 0xf3eee0 : 0x7e1f3c,
        -0.16 + i * 0.055,
        0.78 + i * 0.001,
        0.3 + (i % 3) * 0.05,
      );
      m.rotation.y = i * 0.5;
    }
    // small lamps on a string
    for (let i = 0; i < 11; i++) {
      const x = -2.6 + i * 0.52,
        y = 2.52 - Math.sin((i / 10) * Math.PI) * 0.2;
      (tube(0.022, 0.04, 0xffe0a0, x, y, -1.9),
        glow(0.42, 0.42, [0xffb866, 0xffd9a0, 0xff9a70][i % 3], 0.75, x, y - 0.01, -1.86));
    }
    (flat(
      0.46,
      0.62,
      label(0.46, 0.62, '', {
        size: 0.5,
        lines: ['WASHING UP', 'Mon Arai', 'Tue Toby', 'Wed Weiss', 'Thu Toby', 'Fri Ines (no)'],
      }),
      0.42,
      1.65,
      -2.26,
    ),
      pool(4.6, 3, 0xffc070, 0.25, 0, -0.2),
      glow(3, 1.6, 0xffc070, 0.25, 0, 2.2, -0.6));
  },
  locker({ g, box, flat, glow, pool, floor, tube, label, put, lam }) {
    const dim = [flat(8, 3.4, fade(0x3f4a4a, 0x2f3838), 0, 1.7, -1.9, true), floor(tiles(0x3a4444, 0x333c3c), 9, 7)],
      clean = [flat(8, 3.4, fade(0xc9d2dc, 0xaab6c4), 0, 1.7, -1.899, true), floor(tiles(0x9aa7b6, 0x8e9bab), 9, 7)];
    clean[1].position.y = 0.001;
    const metal = [
        new THREE.MeshLambertMaterial({ color: 0x4d5f63 }),
        new THREE.MeshLambertMaterial({ color: 0xe3e9f0 }),
      ],
      doors = [];
    for (let i = 0; i < 9; i++) {
      const x = -2 + i * 0.5,
        m = box(0.47, 1.85, 0.4, 0x4d5f63, x, 0.98, -1.62);
      m.material = metal[0];
      doors.push(m);
      (flat(0.13, 0.13, label(0.13, 0.13, String(i + 6), { size: 0.75, paper: '#e9e6da' }), x, 1.62, -1.415),
        box(0.02, 0.12, 0.02, 0x20242f, x + 0.17, 1.1, -1.41));
      for (let j = 0; j < 3; j++) box(0.2, 0.012, 0.01, 0x20242f, x, 1.42 - j * 0.04, -1.415);
    }
    (box(2.3, 0.06, 0.4, 0x9a6a45, 0, 0.45, -0.62),
      box(0.08, 0.45, 0.3, 0x2a3040, -0.95, 0.22, -0.62),
      box(0.08, 0.45, 0.3, 0x2a3040, 0.95, 0.22, -0.62),
      box(0.5, 0.24, 0.26, 0x2f3f5a, 1.55, 0.12, -0.75));
    const bulb = [
      tube(0.05, 0.1, 0xffedc0, 0, 2.35, -0.6),
      box(0.01, 0.9, 0.01, 0x14181f, 0, 2.85, -0.6),
      glow(2.2, 2.2, 0xffcf8a, 0.55, 0, 2.3, -0.55),
      pool(3.4, 2.6, 0xffc070, 0.35, 0, -0.4),
    ];
    bulb[0].material = new THREE.MeshBasicMaterial({ color: 0xffedc0 });
    const strip = [
      box(3.4, 0.04, 0.12, 0xffffff, 0, 2.62, -0.9),
      glow(5.4, 1.5, 0xe4eeff, 0.5, 0, 2.55, -1),
      pool(5, 3.4, 0xe4eeff, 0.2, 0, -0.2),
    ];
    strip[0].material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    g.show = more => {
      for (const m of [...dim, ...bulb]) m.visible = !more.white;
      for (const m of [...clean, ...strip]) m.visible = !!more.white;
      doors.forEach(m => (m.material = metal[more.white ? 1 : 0]));
    };
    g.show({});
  },
  hotel({ g, box, flat, glow, pool, floor, tube, night, frame, cup, put, lam, racket }) {
    const cold = new THREE.Group(),
      warm = new THREE.Group();
    g.add(cold, warm);
    let from = g.children.length;
    const into = to => {
      for (const m of g.children.slice(from)) to.add(m);
      from = g.children.length;
    };
    (floor(0x3a4257, 8, 7, -0.4),
      flat(8, 3.6, fade(0x39435a, 0x2f384c), 0, 1.8, -2.62, true),
      flat(
        3.4,
        1.9,
        tex(64, 128, (c, w, h) => {
          const q = c.createLinearGradient(0, 0, 0, h);
          (q.addColorStop(0, '#0a1226'), q.addColorStop(0.7, '#1c2b52'), q.addColorStop(1, '#3a3a5a'));
          ((c.fillStyle = q), c.fillRect(0, 0, w, h));
        }),
        0.35,
        1.6,
        -2.6,
      ));
    for (let i = 0; i < 17; i++)
      box(
        0.12 + (i % 4) * 0.05,
        0.4 + ((i * 7) % 10) * 0.09,
        0.01,
        0x111a30,
        -1.25 + i * 0.2,
        0.68 + ((i * 7) % 10) * 0.045,
        -2.592,
      );
    (night(-2.58, -1.3, 2, 0.72, 1.6, 90, 0.05), frame(3.4, 1.9, 0x59637a, 0.35, 1.6, -2.56));
    for (const x of [-0.8, 0.35, 1.5]) box(0.035, 1.9, 0.05, 0x59637a, x, 1.6, -2.56);
    (box(2.1, 0.3, 1.2, 0xd9dce4, 0, 0.3, -1.0),
      box(2.14, 0.14, 1.24, 0x4a5a7a, 0, 0.12, -1),
      box(0.35, 0.45, 0.35, 0x4b3a33, -1.5, 0.22, -1.5),
      tube(0.09, 0.2, 0xffe2b0, -1.5, 0.72, -1.5),
      glow(1.5, 1.5, 0xffc070, 0.55, -1.5, 0.75, -1.4),
      pool(2.4, 2, 0xffc070, 0.3, -1.3, -0.9));
    (cup(1.55, 0, -0.95, 1.7), cup(1.78, 0, -1.2, 1.3), box(0.6, 0.26, 0.3, 0x20242f, 1.75, 0.13, -0.4));
    g.snow = snowfall(150, [-1.3, 2], [0.68, 2.52], [-2.5, -2.42], 0.25);
    g.add(g.snow);
    into(cold);
    // Rin's flat
    (floor(boards(0x7a5a42, 0x6b4d38, 7), 8, 7, -0.4),
      flat(8, 3.6, fade(0x4b3d3a, 0x5a4640), 0, 1.8, -2.4, true),
      (g.pane = flat(1.3, 1.1, 0x14203c, 0.6, 1.6, -2.37)),
      frame(1.3, 1.1, 0xd9cbb2, 0.6, 1.6, -2.34),
      box(1.3, 0.04, 0.05, 0xd9cbb2, 0.6, 1.6, -2.34));
    g.lit = Array.from({ length: 6 }, (_, i) =>
      Object.assign(glow(0.3, 0.2, 0xffd9a0, 0, 0, 1.42, -2.35), { go: i / 6 }),
    );
    for (const s of [-1, 1]) box(0.5, 1.12, 0.03, 0x5a4640, 0.6 + s * 0.92, 1.6, -2.33);
    (box(2.1, 0.32, 1.1, 0x8a5a4a, 0, 0.29, -1),
      box(2.1, 0.5, 0.2, 0x7a4d40, 0, 0.55, -1.55),
      box(0.44, 0.42, 0.44, 0x7e5436, -1.45, 0.21, -1.1),
      tube(0.07, 0.15, 0xffe2b0, -1.45, 0.62, -1.15),
      glow(2, 2, 0xffb866, 0.65, -1.45, 0.65, -1.05),
      pool(3, 2.2, 0xffb866, 0.35, -1, -0.6),
      tube(0.035, 0.08, 0xd9d3c4, -1.36, 0.46, -0.98),
      tube(0.035, 0.08, 0x5c7488, -1.52, 0.46, -0.95));
    for (const [x, y, n] of [
      [1.5, 0.35, 9],
      [-0.35, 1.18, 6],
    ]) {
      tube(0.09, 0.18, 0xa65a3c, x, y - 0.18, -2.1, 0.065);
      for (let i = 0; i < n; i++) {
        const m = put(
          new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 6), lam([0x4b6b4a, 0x5c7f58, 0x3f5c44][i % 3])),
          x + Math.sin(i * 2.4) * 0.13,
          y + 0.05 + (i % 4) * 0.09,
          -2.1 + Math.cos(i * 2.4) * 0.09,
        );
        m.scale.set(0.8, 1.5, 0.35);
        m.rotation.z = Math.sin(i * 2.4) * 0.8;
      }
    }
    racket(-1.9, 1.35, -2.36, 0x9a5a34, Math.PI);
    g.bag = box(0.52, 0.34, 0.24, 0x2f3f3c, 1.55, 0.17, -0.4);
    into(warm);
    g.show = more => (
      (cold.visible = !more.warm),
      (g.snow.visible = !!more.snow),
      (warm.visible = !!more.warm),
      g.pane.material.color.set(more.day ? 0xb9cbd6 : 0x14203c),
      g.lit.forEach(m => (m.visible = !!more.warm && !more.day))
    );
    g.tick = (t, H) => {
      ((g.snow.material.uniforms.t.value = t), (g.snow.material.uniforms.high.value = H * 0.7));
      g.lit.forEach((m, i) => {
        const u = (t % 14) - 4 - i * 0.16;
        ((m.position.x = -0.05 + u * 1.3), (m.material.opacity = u > 0 && u < 1 ? 0.9 : 0));
      });
    };
    g.show({});
  },
  cinema({ crowd, g, box, flat, glow, floor, put, lam }) {
    (floor(0x161a28, 14, 16, -5), flat(16, 7, fade(0x10141f, 0x1c1a26), 0, 3, -9, true));
    const seat = 0x5a1f2c;
    for (let r = 0; r < 6; r++)
      for (let i = 0; i < 11; i++) {
        const x = -3.25 + i * 0.65 + (r % 2 ? 0.32 : 0),
          z = -r * 1.1,
          y = r * 0.24;
        (box(0.56, 0.62, 0.13, seat, x, y + 0.72, z - 0.26), box(0.5, 0.13, 0.46, 0x4a1a26, x, y + 0.42, z));
      }
    const list = []; // everybody else
    for (let r = 1; r < 6; r++)
      for (let i = 0; i < 11; i++)
        if ((i * 5 + r * 3) % 7 && !(r === 1 && Math.abs(i - 5) < 1))
          list.push([
            -3.25 + i * 0.65 + (r % 2 ? 0.32 : 0),
            r * 0.24 - 0.08,
            -r * 1.1 - 0.02,
            Math.sin(i * 3 + r) * 0.12,
          ]);
    const others = crowd(list, 0x4a5a84);
    g.tick = t => (
      (others.meshes[0].material.uniforms.uTime ??= { value: 0 }),
      others.meshes[0].material.uniforms.uKey.value
        .set(0x5a6c9c)
        .multiplyScalar(0.72 + 0.2 * Math.sin(t * 2.1) + 0.14 * Math.sin(t * 5.3 + Math.sin(t)))
    );
    g.show = more => {
      others.joy.value = 0;
      others.g.instanceCount = more.empty ? 0 : list.length;
    };
    for (let r = 1; r < 6; r++) box(9, 0.24 * r, 1.1, 0x141826, 0, 0.12 * r, -r * 1.1);
    (glow(0.5, 0.5, 0xffffff, 0.9, 0, 3.7, -8.8), glow(9, 5, 0x9fb6e6, 0.12, 0, 2.2, 0.4));
  },
  row({ crowd, g, box, flat, glow, floor, put, lam, label }) {
    (floor(0x1a2136, 16, 14, -5), flat(20, 9, 0x070b16, 0, 4, -10));
    [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5].forEach(
      (x, i) => (
        box(0.5, 0.5, 0.07, 0x2f4a72, x, 0.78, -0.26),
        box(0.5, 0.08, 0.44, 0x2f4a72, x, 0.42, 0),
        flat(0.12, 0.08, label(0.12, 0.08, String(11 + i), { size: 0.8 }), x, 0.94, -0.218)
      ),
    );
    (box(4.4, 0.06, 0.05, 0x8f98a8, 0, 0.98, 0.72), box(4.4, 0.62, 0.03, 0x1d2c60, 0, 0.62, 0.72));
    for (const x of [-2.15, -0.72, 0.72, 2.15]) box(0.05, 0.98, 0.05, 0x8f98a8, x, 0.49, 0.72);
    const list = [];
    for (let r = 1; r < 9; r++) {
      box(16, 0.34 * r, 0.9, 0x111829, 0, 0.17 * r, -0.4 - r * 0.9);
      for (let i = 0; i < 23; i++)
        if ((i * 5 + r * 3) % 11)
          list.push([-6.8 + i * 0.62 + (r % 2 ? 0.3 : 0), 0.34 * r - 0.08, -0.4 - r * 0.9, Math.sin(i * 3 + r) * 0.2]);
    }
    const others = crowd(list, 0x6d7ba6);
    for (const x of [-4, 0, 4]) glow(3, 1.4, 0xdfe9ff, 0.35, x, 4.6, -8);
    g.show = more => ((others.g.instanceCount = more.empty ? 0 : list.length), (others.joy.value = more.joy ?? 0));
  },
  yard({ g, box, flat, glow, pool, floor, tube, put, frame }) {
    flat(
      170,
      26,
      tex(64, 256, (c, w, h) => {
        const q = c.createLinearGradient(0, 0, 0, h);
        for (const [a, k] of [
          [0, '#3d5a86'],
          [0.4, '#8a93ab'],
          [0.6, '#e6b890'],
          [0.72, '#f3cf98'],
          [1, '#8a8a70'],
        ])
          q.addColorStop(a, k);
        c.fillStyle = q;
        c.fillRect(0, 0, w, h);
      }),
      0,
      5.4,
      -20,
    );
    floor(
      tex(256, 256, (c, w, h) => {
        c.fillStyle = '#5c7048';
        c.fillRect(0, 0, w, h);
        for (let i = 0; i < 2600; i++) {
          c.fillStyle = `rgba(${[70, 104, 140][i % 3]},${[92, 122, 140][i % 3]},${[50, 70, 84][i % 3]},.4)`;
          c.fillRect(Math.random() * w, Math.random() * h, 1.5, 5);
        }
      }),
      26,
      20,
      -4,
    );
    // hedges, and the roofs of the others
    for (let i = 0; i < 9; i++) {
      const m = put(
        new THREE.Mesh(
          new THREE.SphereGeometry(1, 16, 10),
          new THREE.MeshLambertMaterial({ color: [0x3f5840, 0x4b6648, 0x37503c][i % 3] }),
        ),
        -7 + i * 1.35,
        0.4,
        -6.4 - (i % 2) * 0.4,
      );
      m.scale.set(1.1, 0.75 + (i % 3) * 0.16, 0.7);
    }
    for (const x of [-6, -2.6]) {
      box(2.6, 2.2, 1.5, 0x7a6a64, x, 1.1, -10);
      const r = box(2, 2, 1.55, 0x5c3f3c, x, 2.2, -10.02);
      r.rotation.z = Math.PI / 4;
    }
    // the house
    box(3.4, 4.6, 0.3, fade(0x8f8474, 0x776c5e), 2.9, 2.3, -3.1);
    g.pane = flat(0.9, 0.95, 0xffe2ac, 2.05, 1.75, -2.93);
    frame(0.9, 0.95, 0xf3eee0, 2.05, 1.75, -2.9);
    g.closed = [box(0.46, 0.95, 0.04, 0x5c7488, 1.82, 1.75, -2.89), box(0.46, 0.95, 0.04, 0x5c7488, 2.28, 1.75, -2.89)];
    g.warmth = glow(2.6, 2.4, 0xffd08a, 0.45, 2.05, 1.7, -2.8);
    for (const [x, k] of [
      [1.55, 0.9],
      [2.1, 1],
      [2.65, 0.85],
    ]) {
      const m = put(
        new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshLambertMaterial({ color: 0x47603f })),
        x,
        0.5,
        -2.35,
      );
      m.scale.set(0.42, 0.72 * k, 0.26);
    }
    // the line, and what hangs on it
    for (const z of [-2.7, 1.05]) tube(0.035, 1.95, 0x6d5138, 0, 0.97, z);
    const line = tube(0.006, 3.75, 0xe9e2d2, 0, 1.72, -0.82);
    line.rotation.x = L;
    g.sheets = [
      [-1.95, 0xf3eee0],
      [-0.85, 0xc9d8e4],
      [0.25, 0xf0dcc0],
    ].map(([z, c]) => {
      const m = put(
        new THREE.Mesh(
          new THREE.PlaneGeometry(0.98, 0.95, 10, 6),
          new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide }),
        ),
        0,
        1.24,
        z,
      );
      m.rotation.y = L;
      m.flat = m.geometry.attributes.position.array.slice();
      return m;
    });
    pool(7, 5, 0xffc88a, 0.25, -1, -0.5);
    g.show = more => {
      g.closed.forEach(m => (m.visible = !!more.closed));
      g.warmth.visible = !more.closed;
    };
    g.tick = t =>
      g.sheets.forEach((m, i) => {
        const p = m.geometry.attributes.position;
        for (let k = 0; k < p.count; k++) {
          const y = m.flat[k * 3 + 1],
            low = 0.5 - y / 0.95;
          p.array[k * 3 + 2] =
            low * (0.07 * Math.sin(t * 1.5 + i * 1.3 + m.flat[k * 3] * 4) + 0.05 * Math.sin(t * 0.7 + i));
        }
        p.needsUpdate = true;
      });
    g.show({});
  },
  office({ g, box, flat, glow, pool, floor, tube, frame, label, chair, put, lam }) {
    (floor(boards(0x6d5039, 0x5f4632, 7), 7, 6), flat(7, 3.2, fade(0x7a7464, 0x655e50), 0, 1.6, -2.1, true));
    (flat(1.8, 0.9, 0x2a2f3c, -0.95, 1.75, -2.08),
      frame(1.8, 0.9, 0xb9a583, -0.95, 1.75, -2.05),
      glow(2.6, 1.8, 0xffc88a, 0.4, -0.95, 1.65, -2)); // into the hall
    (box(1.25, 0.05, 0.62, 0x8a5f3c, 0.3, 0.76, -0.75), box(1.15, 0.7, 0.5, 0x6d4a30, 0.3, 0.38, -0.78));
    (box(0.2, 0.06, 0.18, 0x20242f, 0.18, 0.815, -0.68),
      box(0.24, 0.045, 0.055, 0x20242f, 0.18, 0.875, -0.7),
      box(0.24, 0.006, 0.32, 0xf3eee0, 0.55, 0.79, -0.62));
    const pen = box(0.012, 0.012, 0.15, 0x7e1f3c, 0.6, 0.8, -0.58);
    pen.rotation.y = 0.7;
    (box(1.1, 0.04, 0.24, 0x4b3524, 1.25, 1.35, -1.98), box(1.1, 0.04, 0.24, 0x4b3524, 1.25, 1.8, -1.98));
    for (let i = 0; i < 15; i++)
      box(
        0.045 + (i % 3) * 0.012,
        0.26 + (i % 4) * 0.02,
        0.17,
        [0x7e1f3c, 0x2f4a72, 0x5c6f63, 0x9a8a6a, 0x3a3a48][i % 5],
        0.8 + (i % 8) * 0.075,
        i > 7 ? 1.95 : 1.5,
        -1.98,
      );
    (flat(
      0.42,
      0.52,
      label(0.42, 0.52, '', {
        size: 0.5,
        lines: ['', '1  2  3  4  5', '8  9 10 11 12', '15 16 17 18', '22 23 24 25', '29 30'],
      }),
      0.35,
      1.7,
      -2.07,
    ),
      tube(0.06, 0.02, 0x4b3524, 0.8, 0.8, -0.9),
      tube(0.012, 0.3, 0x8f98a8, 0.8, 0.95, -0.9));
    const sh = put(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.12, 0.11, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffdf9e, side: THREE.DoubleSide }),
      ),
      0.78,
      1.12,
      -0.88,
    );
    sh.rotation.z = 0.2;
    (glow(1.3, 1.3, 0xffc070, 0.55, 0.76, 1.08, -0.8), pool(1.2, 0.7, 0xffd9a0, 0.6, 0.45, -0.7, 0.79));
  },
};
const tiles = (a, b) =>
  tex(256, 256, (g, w) => {
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++)
        ((g.fillStyle = hex(a)),
          g.fillRect((i * w) / 8, (j * w) / 8, w / 8, w / 8),
          (g.fillStyle = hex(b)),
          g.fillRect((i * w) / 8, (j * w) / 8, w / 8 - 2, w / 8 - 2));
  });
function hallway({ g, box, flat, glow, pool, floor, frame }, { wall, low, floor: ground, seat, light, dark }) {
  const m = floor(ground, 3, 13, -3.5);
  flat(3, 3, fade(...wall), 0, 1.5, -9, true);
  void m;
  for (const s of [-1, 1]) {
    const a = flat(13, 3, fade(...wall), s * 1.5, 1.5, -3.5, true),
      b = flat(13, 0.9, low, s * 1.495, 0.45, -3.5, true);
    a.rotation.y = b.rotation.y = -s * L;
  }
  const top = flat(3, 13, dark, 0, 2.95, -3.5);
  top.rotation.x = L;
  for (let i = 0; i < 4; i++) {
    const z = 0.4 - i * 2.6;
    (flat(1.1, 0.22, light, 0, 2.93, z).rotation.set(L, 0, 0),
      glow(2.4, 0.9, light, 0.4, 0, 2.85, z - 0.2),
      pool(2.4, 2.2, light, 0.2, 0, z - 0.2));
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++)
      (box(0.44, 0.06, 0.54, seat, s * 1.2, 0.45, -0.7 - (i - (s > 0 ? 0 : 0)) * 0.6),
        box(0.06, 0.46, 0.54, seat, s * 1.43, 0.75, -0.7 - i * 0.6),
        box(0.3, 0.42, 0.05, 0x20242f, s * 1.25, 0.22, -0.7 - i * 0.6));
}
// The light in each of them: colour, how much, where it comes from, and what fills the shade.
export const LIGHT = {
  shop: [0xffcf94, 0.98, [0, 1, 0.55], 0x3a3f5c],
  corridor: [0xdfe8fa, 0.8, [0.12, 1, 0.75], 0x3d4a68],
  hospital: [0xdff5ea, 0.78, [-0.15, 1, 0.75], 0x3f5a62],
  care: [0xffeccb, 1.02, [-1, 0.75, -0.05], 0x6a6f7c],
  grave: [0xd3dce0, 0.82, [-0.35, 1, 0.5], 0x6a7884],
  street: [0xffc58a, 0.8, [0.75, 0.75, 0.35], 0x35466f],
  streetday: [0xe4e9ee, 0.95, [-0.5, 1, 0.6], 0x8593a6],
  station: [0xffba84, 0.95, [0.55, 0.45, -0.55], 0x55618a],
  train: [0xffdcae, 0.78, [0, 1, 0.5], 0x3b4a70],
  dorm: [0xffcf9a, 0.92, [0.2, 1, 0.7], 0x4f4a68],
  locker: [0xffd7a0, 0.8, [0.1, 1, 0.45], 0x38484c],
  white: [0xe6eefc, 0.84, [0.1, 1, 0.7], 0x7a8698],
  hotel: [0xffc88a, 0.78, [-1, 0.45, 0.35], 0x3d4d7c],
  flat: [0xffbf80, 0.92, [-1, 0.55, 0.45], 0x54485a],
  yard: [0xffd3a0, 0.98, [-0.7, 0.6, 0.45], 0x66789c],
  cinema: [0xc4d4f4, 1.05, [0, 0.45, 1], 0x232c48],
  row: [0xe9ecf6, 0.88, [0.1, 0.8, 1], 0x36456e],
  office: [0xffcf94, 0.92, [0.7, 0.8, 0.5], 0x4f5468],
};
