// Mum's car, and the car park behind the hall. The car stands still; the world goes by. It faces +z, the driver sits at +x.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { merge, tint, turned } from '../../src/shapes.js';
import { pane, WIPE, wiperAt } from './glass.js';

const PAINT = 0x7d2f36,
  DARK = 0x1c1d26,
  SEAT = 0x4a4650,
  TRIM = 0x2c2b36,
  LINING = 0x8a8478;
const soft = (w, h, d, c, x, y, z, r = 0.03, rx = 0) =>
  tint(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)).rotateX(rx), c).translate(x, y, z);
const lit = (c, k = 1, more = {}) =>
  new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), ...more });
const canvas = (w, h, draw) => {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

export function buildCar(scene) {
  const car = new THREE.Group(),
    panes = new THREE.Group(),
    parts = [];
  // the sides: one outline with two windows cut out
  const line = pts => pts.map(p => new THREE.Vector2(...p)),
    side = new THREE.Shape(
      line([
        [-1.62, 0.3],
        [-1.68, 0.95],
        [-1.32, 1.5],
        [0.42, 1.53],
        [1.08, 0.98],
        [1.98, 0.84],
        [2.07, 0.7],
        [2.07, 0.3],
        [1.78, 0.28],
        [1.7, 0.52],
        [1.45, 0.62],
        [1.2, 0.52],
        [1.12, 0.26],
        [-0.77, 0.26],
        [-0.85, 0.52],
        [-1.1, 0.62],
        [-1.35, 0.52],
        [-1.43, 0.28],
      ]),
    );
  const FRONT = [
      [0.37, 1.43],
      [0.93, 0.97],
      [-0.27, 0.97],
      [-0.27, 1.43],
    ],
    BACK = [
      [-0.36, 1.43],
      [-0.36, 0.97],
      [-1.5, 0.97],
      [-1.25, 1.41],
    ];
  side.holes = [FRONT, BACK].map(p => new THREE.Path(line(p)));
  for (const x of [0.8, -0.76])
    parts.push(
      tint(
        new THREE.ExtrudeGeometry(side, { depth: 0.04, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(x, 0, 0),
        PAINT,
      ),
    );
  // what goes across, from one side to the other
  const slab = (z0, y0, z1, y1, c, t = 0.04, w = 1.56) => {
    const l = Math.hypot(z1 - z0, y1 - y0);
    parts.push(
      tint(new THREE.BoxGeometry(w, t, l).rotateX(-Math.atan2(y1 - y0, z1 - z0)), c).translate(
        0,
        (y0 + y1) / 2,
        (z0 + z1) / 2,
      ),
    );
  };
  slab(2.05, 0.3, 2.05, 0.72, PAINT);
  slab(1.98, 0.83, 2.06, 0.7, PAINT);
  slab(1.08, 0.97, 1.98, 0.83, PAINT);
  slab(-1.32, 1.5, 0.42, 1.525, PAINT);
  slab(-1.3, 1.468, 0.4, 1.492, LINING, 0.02, 1.5);
  slab(-1.66, 0.94, -1.61, 0.3, PAINT);
  slab(-1.6, 0.28, 2, 0.28, DARK);
  parts.push(
    soft(1.68, 0.14, 0.14, DARK, 0, 0.36, 2.08, 0.05),
    soft(1.68, 0.14, 0.14, DARK, 0, 0.38, -1.66, 0.05),
    soft(0.34, 0.11, 0.02, 0xe8e4d4, 0, 0.5, 2.09),
  );
  for (const s of [-1, 1]) {
    // the posts beside the windscreen
    const post = new THREE.Vector3(0, 0.55, -0.66);
    parts.push(
      tint(
        new THREE.BoxGeometry(0.06, post.length(), 0.05)
          .rotateX(-Math.atan2(0.66, 0.55))
          .translate(s * 0.75, 1.255, 0.75),
        PAINT,
      ),
      soft(0.05, 0.66, 1.5, TRIM, s * 0.735, 0.63, 0.12),
      soft(0.05, 0.05, 0.62, SEAT, s * 0.7, 0.78, 0.1),
      soft(0.09, 0.14, 0.2, PAINT, s * 0.89, 1.04, 0.72, 0.04), // wing mirrors
    );
    for (const z of [1.45, -1.1])
      parts.push(
        turned(
          [
            [0.02, 0, 0x9aa0a8],
            [0.17, 0.02],
            [0.18, 0.05, 0x14141a],
            [0.29, 0.05],
            [0.3, 0.02],
            [0.3, -0.13],
          ],
          22,
        )
          .rotateZ(-s * (Math.PI / 2))
          .translate(s * 0.77, 0.3, z),
      );
    // seats
    parts.push(
      soft(0.52, 0.17, 0.54, SEAT, s * 0.37, 0.4, 0.02, 0.07),
      soft(0.5, 0.66, 0.15, SEAT, s * 0.37, 0.76, -0.3, 0.07, -0.16),
      soft(0.27, 0.18, 0.1, SEAT, s * 0.37, 1.2, -0.37, 0.05, -0.12),
      tint(new THREE.CylinderGeometry(0.009, 0.009, 0.14, 6), 0x9aa0a8).translate(s * 0.37 - 0.05, 1.08, -0.35),
      tint(new THREE.CylinderGeometry(0.009, 0.009, 0.14, 6), 0x9aa0a8).translate(s * 0.37 + 0.05, 1.08, -0.35),
    );
  }
  parts.push(
    soft(1.36, 0.18, 0.46, SEAT, 0, 0.42, -1.0, 0.07),
    soft(1.36, 0.6, 0.14, SEAT, 0, 0.7, -1.3, 0.07, -0.2),
    soft(1.5, 0.2, 0.42, TRIM, 0, 0.87, 0.87, 0.07), // dashboard
    soft(0.42, 0.09, 0.2, TRIM, 0.37, 0.98, 0.76, 0.04),
    soft(0.36, 0.42, 0.24, TRIM, 0, 0.66, 0.74, 0.04),
    soft(0.2, 0.2, 0.7, TRIM, 0, 0.36, 0.3, 0.04),
    soft(0.24, 0.075, 0.03, DARK, 0, 1.41, 0.44, 0.03), // mirror
    soft(0.02, 0.09, 0.02, DARK, 0, 1.46, 0.47, 0.005),
  );
  const body = new THREE.Mesh(
    merge(parts),
    new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
  );
  car.add(body);

  const plain = new THREE.MeshLambertMaterial({ vertexColors: true }),
    wheel = new THREE.Group();
  wheel.add(
    new THREE.Mesh(
      merge([
        tint(new THREE.TorusGeometry(0.175, 0.0165, 10, 40), 0x24242e),
        soft(0.33, 0.035, 0.018, 0x24242e, 0, 0.01, 0.01, 0.008),
        soft(0.035, 0.17, 0.018, 0x24242e, 0, -0.085, 0.01, 0.008),
        soft(0.11, 0.09, 0.04, 0x33323f, 0, 0, 0.005, 0.02),
      ]),
      plain,
    ),
  );
  wheel.position.set(0.37, 0.83, 0.47);
  wheel.rotation.x = 0.42;
  car.add(wheel);
  const stick = new THREE.Group();
  stick.add(
    new THREE.Mesh(
      merge([
        tint(new THREE.CylinderGeometry(0.008, 0.011, 0.19, 8), 0x8d939c).translate(0, 0.08, 0),
        tint(new THREE.SphereGeometry(0.027, 14, 10).scale(1, 1.15, 1), 0x24242e).translate(0, 0.185, 0),
      ]),
      plain,
    ),
  );
  stick.position.set(0, 0.45, 0.36);
  car.add(stick);

  // the radio: a lit display and two knobs
  const radio = new THREE.Group(),
    show = canvas(256, 72, g => {
      g.fillStyle = '#1a0d05';
      g.fillRect(0, 0, 256, 72);
      g.fillStyle = '#ff9d3c';
      g.font = '58px "Jersey 10"';
      g.fillText('FM  98.4', 40, 54);
    });
  document.fonts.load('58px "Jersey 10"').then(() => {
    const g = show.image.getContext('2d');
    g.fillStyle = '#1a0d05';
    g.fillRect(0, 0, 256, 72);
    g.fillStyle = '#ff9d3c';
    g.fillText('FM  98.4', 40, 54);
    show.needsUpdate = true;
  });
  const knob = (radio.knob = new THREE.Mesh(
    merge([
      tint(new THREE.CylinderGeometry(0.021, 0.024, 0.03, 20).rotateX(Math.PI / 2), 0x3a3944),
      soft(0.004, 0.018, 0.006, 0xffb765, 0, 0.009, -0.0155, 0.001),
    ]),
    plain,
  ));
  const other = new THREE.Mesh(knob.geometry, plain);
  knob.position.set(0.115, 0, -0.018);
  other.position.set(-0.115, 0, -0.018);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.042).rotateY(Math.PI), lit(0xffffff, 1.5, { map: show }));
  face.position.z = -0.012;
  radio.add(knob, other, face, new THREE.Mesh(soft(0.3, 0.075, 0.02, 0x121218, 0, 0, 0, 0.008), plain));
  radio.position.set(0, 0.79, 0.61);
  car.add(radio);

  // an old shuttle on a string, where others have an air freshener
  const charm = new THREE.Group();
  charm.add(
    new THREE.Mesh(
      merge([
        tint(new THREE.CylinderGeometry(0.0011, 0.0011, 0.07, 4), 0x9a8f7c).translate(0, -0.035, 0),
        tint(new THREE.CylinderGeometry(0.009, 0.026, 0.05, 12, 1, true), 0xd9cfb4).translate(0, -0.108, 0),
        tint(new THREE.SphereGeometry(0.0105, 12, 8), 0xa98d66).translate(0, -0.08, 0),
        tint(new THREE.TorusGeometry(0.0165, 0.0012, 4, 16).rotateX(Math.PI / 2), 0xa8453f).translate(0, -0.105, 0),
      ]),
      new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    ),
  );
  charm.position.set(0, 1.38, 0.44);
  car.add(charm);

  // lights: dials, head and tail
  const dials = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24).rotateY(Math.PI), lit(0x7fd6b0, 0.7));
  dials.position.set(0.37, 0.965, 0.655);
  car.add(dials);
  const lamps = new THREE.Group();
  for (const s of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.095, 24), lit(0xfff0cc, 5)),
      b = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.13).rotateY(Math.PI), lit(0xff2418, 2.4));
    f.position.set(s * 0.6, 0.6, 2.085);
    b.position.set(s * 0.66, 0.74, -1.7);
    lamps.add(f, b);
  }
  car.add(lamps);

  // glass
  const glass = (w, h, opts) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), pane({ ...opts, half: [w / 2, h / 2] }));
  const H = 0.85,
    screen = new THREE.Group(),
    tilt = Math.atan2(0.66, 0.55);
  screen.position.set(0, 1.255, 0.755);
  screen.rotation.x = -tilt;
  const front = glass(1.46, H, { wipe: true, fog: 0.55 });
  front.position.z = 0.012;
  panes.add(screen);
  screen.add(front);
  const arms = WIPE.at.map(x => {
    const a = new THREE.Group(),
      m = new THREE.Mesh(
        merge([
          soft(0.5, 0.012, 0.012, 0x0c0c12, 0.34, 0.006, 0.012, 0.004),
          soft(0.4, 0.008, 0.01, 0x0c0c12, 0.18, 0, 0.022, 0.003),
        ]),
        plain,
      );
    a.position.set(x, -H / 2 - 0.02, 0.012);
    a.add(m);
    const holder = new THREE.Group();
    holder.position.copy(screen.position);
    holder.rotation.copy(screen.rotation);
    holder.add(a);
    car.add(holder);
    return a;
  });
  const cut = (pts, x) => {
    const m = pane({ fog: 0.6, half: [0.75, 0.3] }),
      g = new THREE.ShapeGeometry(new THREE.Shape(line(pts.map(([z, y]) => [z, y - 1.2]))));
    const p = new THREE.Mesh(g, m);
    p.rotation.y = -Math.PI / 2;
    p.position.set(x, 1.2, 0);
    panes.add(p);
  };
  for (const x of [0.78, -0.78]) {
    cut(FRONT, x);
    cut(BACK, x);
  }
  const rear = glass(1.44, 0.64, { fog: 0.8 });
  rear.position.set(0, 1.225, -1.5);
  rear.rotation.x = Math.atan2(0.36, 0.55);
  panes.add(rear);
  car.add(panes);
  scene.add(car);
  return {
    car,
    panes,
    radio,
    charm,
    stick,
    wheel,
    update(t, speed) {
      for (const a of arms) a.rotation.z = wiperAt(t);
      charm.rotation.set(Math.sin(t * 2.1) * 0.05 * (1 + speed), 0, Math.sin(t * 1.7) * 0.06 * (1 + speed));
      car.position.y = Math.sin(t * 31) * 0.0009 + Math.sin(t * 5.3) * 0.004 * Math.min(1, speed / 5);
    },
  };
}

const glow = () =>
  canvas(64, 64, g => {
    const f = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    f.addColorStop(0, '#fff');
    f.addColorStop(0.62, '#ffffffd0');
    f.addColorStop(0.8, '#ffffff30');
    f.addColorStop(1, '#ffffff00');
    g.fillStyle = f;
    g.fillRect(0, 0, 64, 64);
  });
export const GAP = 14; // metres from one street lamp to the next
export function buildWorld(scene) {
  const all = new THREE.Group(),
    up = new THREE.Group(),
    lambert = new THREE.MeshLambertMaterial({ vertexColors: true });
  // the hall
  const brick = canvas(512, 256, g => {
    g.fillStyle = '#33283a';
    g.fillRect(0, 0, 512, 256);
    for (let y = 0; y < 256; y += 8)
      for (let x = (y / 8) & 1 ? -10 : 0; x < 512; x += 20) {
        const v = 40 + Math.random() * 16;
        g.fillStyle = `rgb(${v + 22},${v},${v + 14})`;
        g.fillRect(x, y, 19, 7);
      }
  });
  brick.wrapS = brick.wrapT = THREE.RepeatWrapping;
  brick.repeat.set(9, 2);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 44), lit(0xffffff, 0.62, { map: brick }));
  wall.position.set(-12, 3, -8);
  up.add(wall, new THREE.Mesh(soft(6.6, 0.3, 44.6, 0x16182a, -12, 6.1, -8, 0.05), lambert));
  const windows = [];
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.25).rotateY(Math.PI / 2), lit(0xffc777, 2.1));
    m.position.set(-8.97, 4.1, 6 - i * 3.7);
    windows.push(m);
    up.add(m);
    for (const z of [-0.45, 0.45])
      up.add(new THREE.Mesh(soft(0.05, 1.3, 0.07, 0x191522, -8.95, 4.1, 6 - i * 3.7 + z, 0.01), lambert));
  }
  const door = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.3).rotateY(Math.PI / 2), lit(0xffd08a, 1.1));
  door.position.set(-8.96, 1.15, -7.5);
  windows.push(door);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 0.62).rotateY(Math.PI / 2),
    lit(0xffffff, 1, {
      map: canvas(700, 80, g => {
        const write = () => {
          g.fillStyle = '#1d2c4e';
          g.fillRect(0, 0, 700, 80);
          g.fillStyle = '#e8e2d0';
          g.font = '62px "Jersey 10"';
          g.textAlign = 'center';
          g.fillText('RIVERSIDE HIGH  SPORTS HALL', 350, 60);
        };
        write();
        document.fonts.load('62px "Jersey 10"').then(() => {
          write();
          sign.material.map.needsUpdate = true;
        });
      }),
    }),
  );
  sign.position.set(-8.95, 2.85, -7.5);
  up.add(door, sign);
  // lamps: the car park's own, then a street of them
  const disc = glow(),
    halo = new THREE.SpriteMaterial({
      map: disc,
      color: 0xffa04a,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  const post = (x, z) => {
    up.add(
      new THREE.Mesh(
        merge([
          tint(new THREE.CylinderGeometry(0.05, 0.08, 5.4, 8), 0x23263a).translate(x, 2.7, z),
          soft(0.9, 0.07, 0.12, 0x23263a, x - Math.sign(x) * 0.42, 5.4, z),
        ]),
        lambert,
      ),
    );
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8).scale(1.7, 0.6, 1), lit(0xffb264, 7)),
      s = new THREE.Sprite(halo);
    l.position.set(x - Math.sign(x) * 0.8, 5.33, z);
    s.position.copy(l.position);
    s.scale.setScalar(2.8);
    up.add(l, s);
  };
  post(5.2, -6);
  post(-6.6, -16);
  for (let i = 1; i < 14; i++) post(5.2, i * GAP);
  // far lights, out of focus
  const n = 260,
    pos = new Float32Array(n * 3),
    col = new Float32Array(n * 3),
    size = new Float32Array(n),
    c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const s = Math.random() < 0.5 ? -1 : 1;
    pos.set(
      [s * (15 + Math.random() * 26) * (i % 9 ? 1 : 0.4), 0.8 + Math.random() ** 2 * 9, -60 + Math.random() * 270],
      i * 3,
    );
    c.set([0xffb45e, 0xffd9a0, 0xff7a4a, 0x9cc4ff, 0xff4038, 0x62e0a8][(Math.random() ** 1.7 * 6) | 0]).multiplyScalar(
      0.25 + Math.random() * 0.7,
    );
    c.toArray(col, i * 3);
    size[i] = 0.3 + Math.random() * 0.75;
  }
  const dots = new THREE.BufferGeometry();
  dots.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dots.setAttribute('color', new THREE.BufferAttribute(col, 3));
  dots.setAttribute('size', new THREE.BufferAttribute(size, 1));
  const uPix = { value: 800 };
  up.add(
    new THREE.Points(
      dots,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { map: { value: disc }, uPix },
        vertexShader:
          'attribute vec3 color; attribute float size; varying vec3 c; uniform float uPix; void main() { c = color; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = min(120., size * uPix / -p.z); }',
        fragmentShader:
          'varying vec3 c; uniform sampler2D map; void main() { gl_FragColor = vec4(c * texture2D(map, gl_PointCoord).a, 1.); }',
      }),
    ),
  );
  // wet ground: the world again, upside down, under dark water
  const under = up.clone();
  under.scale.y = -1;
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 420).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      vertexShader:
        'varying vec3 w; void main() { vec4 p = modelMatrix * vec4(position, 1.); w = position; gl_Position = projectionMatrix * viewMatrix * p; }',
      fragmentShader: `varying vec3 w; float h(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); } float n(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
      void main() { float wet = smoothstep(.35, .65, n(w.xz * .55) * .7 + n(w.xz * 2.3) * .3), bay = step(abs(mod(w.x + 1.35, 2.7) - .05), .05) * step(-3., w.z) * step(w.z, 2.6);
      gl_FragColor = vec4(mix(vec3(.012, .015, .034), vec3(.16, .17, .22), bay * .8), mix(.9, .5, wet)); }`,
    }),
  );
  ground.position.z = 60;
  all.add(up, under, ground);
  scene.add(all);

  // falling rain, lit from behind. None of it falls inside the car.
  const R = 900,
    quad = new THREE.InstancedBufferGeometry(),
    seed = new Float32Array(R * 4).map(() => Math.random());
  quad.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
  quad.setIndex([0, 1, 2, 0, 2, 3]);
  quad.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 4));
  quad.instanceCount = R;
  const uTime = { value: 0 },
    uSpeed = { value: 0 },
    uEye = { value: new THREE.Vector3() };
  const rain = new THREE.Mesh(
    quad,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime, uEye, uSpeed },
      vertexShader: `attribute vec4 seed; uniform float uTime, uSpeed; uniform vec3 uEye; varying float a;
      void main() { vec3 box = vec3(13., 8., 13.), p = seed.xyz * box; p.y -= uTime * (8. + seed.w * 3.); p = mod(p - uEye, box) - box * .5 + uEye;
        vec2 to = normalize(uEye.xz - p.xz); p += vec3(to.y, 0., -to.x) * position.x * .0035; p += vec3(.03, .42, uSpeed * .035) * position.y;
        bool in_ = abs(p.x) < .9 && p.z > -1.8 && p.z < 2.2 && p.y < 1.6; float far = distance(p, uEye); a = in_ || far < .8 || p.y < 0. ? 0. : smoothstep(7., 2., far) * (1. - position.y * .7);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      fragmentShader: 'varying float a; void main() { gl_FragColor = vec4(vec3(.62, .72, 1.) * a * .2, 1.); }',
    }),
  );
  rain.frustumCulled = false;
  scene.add(rain);
  return {
    all,
    uPix,
    // how many windows are still lit
    windows: n =>
      windows.forEach((w, i) => w.material.color.set(i < n ? 0xffc777 : 0x0d0f1d).multiplyScalar(i < n ? 2.1 : 1)),
    update(t, gone, speed, eye) {
      all.position.z = -gone;
      uTime.value = t;
      uSpeed.value = speed;
      uEye.value.copy(eye);
    },
  };
}
