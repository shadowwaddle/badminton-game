// The court and everything that moves on it: net, shadows, dust and the shuttle. The hall around it is in room.js.
import * as THREE from 'three';
import { COURT } from './physics.js';
import { tint, merge, box, turned } from './shapes.js';
import { ROOM, MAT, paint, floorTexture, matTexture, buildRoom, buildCrowd, setPlace } from './room.js';
import { floorSurface, cloth } from './surface.js';
import { MIRRORED } from './picture.js';
import { THEMES } from './themes.js';

export function buildHall(scene) {
  scene.background = new THREE.Color(0x4a565c);
  const sky = new THREE.HemisphereLight(0xf6faff, 0x84908c, 1.3);
  sky.layers.enable(MIRRORED);
  scene.add(sky); // the mat throws a little green back up
  const key = new THREE.DirectionalLight(0xfff4e4, 2.3);
  key.layers.enable(MIRRORED);
  key.position.set(4, 13, 5.5);
  key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -5.5, right: 5.5, top: 9, bottom: -9, near: 2, far: 26 });
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0012;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 4.5;
  scene.add(key);
  let place = 'club',
    room,
    crowd;
  const build = kind => {
    const look = setPlace(kind);
    room = new THREE.Group();
    scene.add(room);
    buildRoom(room);
    crowd = buildCrowd(room);
    key.color.set(look.key[0]);
    key.intensity = look.key[1];
    sky.color.set(look.sky[0]);
    sky.groundColor.set(look.sky[1]);
    sky.intensity = look.sky[2];
    return look;
  };
  build(place);
  const lay = (geo, mat, y, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, y, z);
    scene.add(m);
    return m;
  };
  const floor = lay(
    new THREE.PlaneGeometry(ROOM.x * 2, ROOM.front - ROOM.back),
    floorSurface(floorTexture(), true),
    0,
    (ROOM.front + ROOM.back) / 2,
  );
  const mat = lay(new THREE.PlaneGeometry(...MAT), floorSurface(matTexture(), false), 0.004);
  const shade = lay(
    new THREE.PlaneGeometry(12, 17),
    new THREE.ShadowMaterial({ color: 0x04201c, opacity: 0.4 }),
    0.012,
  );
  shade.receiveShadow = true;
  shade.renderOrder = 3;
  const lines = [],
    rule = (w, d, x, z) => lines.push(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).translate(x, 0.01, z));
  for (const x of [-1, 1]) {
    rule(0.045, 13.4, x * 3.03, 0);
    rule(0.045, 13.4, x * 2.57, 0);
    rule(6.1, 0.045, 0, x * 6.68);
    rule(6.1, 0.045, 0, x * 5.92);
    rule(6.1, 0.045, 0, x * 2);
    rule(0.045, 4.7, 0, x * 4.34);
  }
  const chalk = new THREE.Mesh(
    merge(lines),
    new THREE.MeshBasicMaterial({ color: 0xf4f8f2, transparent: true, opacity: 0.92, depthWrite: false }),
  );
  chalk.renderOrder = 2;
  scene.add(chalk);

  // Net and posts
  const cord = paint(
    64,
    64,
    (g, w) => {
      g.fillStyle = '#14202630';
      g.fillRect(0, 0, w, w);
      g.fillStyle = '#1c262ce0';
      for (let k = 0; k < w; k += 16) {
        g.fillRect(k, 0, 2, w);
        g.fillRect(0, k, w, 2);
        g.fillRect(k - 0.5, k - 0.5, 3, 3);
      }
      for (let a = 0; a < w; a += 16) for (let b = 0; b < w; b += 16) g.fillRect(a - 0.5, b - 0.5, 3, 3);
    },
    { soft: true, hd: 2 },
  );
  cord.repeat.set(24, 3);
  const net = new THREE.Mesh(
    new THREE.PlaneGeometry(6.1, 0.74),
    new THREE.MeshBasicMaterial({ map: cord, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  );
  net.position.y = COURT.netH - 0.39;
  net.renderOrder = 4;
  scene.add(net);
  const solid = cloth(null, { kind: 'hard' }),
    posts = [box(6.12, 0.075, 0.025, 0xffffff, 0, COURT.netH - 0.035, 0)];
  for (const s of [-1, 1])
    posts.push(
      turned(
        [
          [0.04, 0, 0xf2f5f3],
          [0.034, 0.1],
          [0.032, 1.46],
          [0.037, 1.47, 0xd8433f],
          [0.037, 1.53],
          [0.012, 1.55],
        ],
        20,
      ).translate(s * 3.09, 0, 0),
      turned(
        [
          [0.25, 0, 0x26383f],
          [0.25, 0.05],
          [0.21, 0.1],
          [0.06, 0.13],
          [0.045, 0.22, 0xd8433f],
          [0.04, 0.24],
        ],
        28,
      ).translate(s * 3.16, 0, 0),
    );
  const frame = new THREE.Mesh(merge(posts), solid);
  frame.castShadow = true;
  frame.layers.enable(MIRRORED);
  net.layers.enable(MIRRORED);
  scene.add(frame);
  let cheer = 0,
    asked; // the last place asked for
  return {
    now: () => asked,
    // Go somewhere else: { kind, crowd }. The kinds are in themes.js. No argument: the club, as it was built.
    venue(where) {
      const { kind = 'club', crowd: share } = where ?? {};
      asked = where;
      if (kind !== place) {
        place = kind;
        room.removeFromParent();
        room.traverse(o => {
          o.geometry?.dispose();
          for (const m of [o.material].flat()) {
            m?.map?.dispose();
            m?.dispose();
          }
          o.dispose?.();
        });
        build(kind);
        for (const [m, paint_] of [
          [floor, floorTexture],
          [mat, matTexture],
        ]) {
          m.material.map.dispose();
          m.material.map = paint_();
        }
      }
      crowd.fill(share ?? THEMES[kind]?.crowd ?? 1);
    },
    cheer(v) {
      cheer = Math.max(cheer, v);
    },
    update(t, dt) {
      cheer = Math.max(0, cheer - dt * 0.5);
      crowd.time.value = t % 1000;
      crowd.joy.value = Math.min(1, cheer);
    },
  };
}

// A soft dark patch under each player, so they stand on the floor and not above it.
export class Contact {
  constructor(scene) {
    const t = paint(
      32,
      32,
      g => {
        const q = g.createRadialGradient(16, 16, 1, 16, 16, 16);
        q.addColorStop(0, 'rgba(4,28,24,.8)');
        q.addColorStop(0.5, 'rgba(4,28,24,.32)');
        q.addColorStop(1, 'rgba(4,28,24,0)');
        g.fillStyle = q;
        g.fillRect(0, 0, 32, 32);
      },
      { repeat: false, soft: true },
    );
    this.m = [0.55, 0.55, 1.35].map((s, i) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(s, s),
        new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: i < 2 ? 0.8 : 0.4 }),
      );
      m.rotation.x = -Math.PI / 2;
      m.renderOrder = 3;
      scene.add(m);
      return m;
    });
  }
  update(q) {
    const k = q.size ?? 1; // see makePose
    q.feet.forEach((f, i) => {
      const m = this.m[i],
        h = Math.max(0, f.y - 0.07) * k;
      m.position.set((f.x + q.toes[i].x * 0.06) * k, 0.014, (f.z + q.toes[i].z * 0.06) * k);
      m.material.opacity = 0.8 * Math.exp(-h * 6);
    });
    const c = this.m[2];
    c.position.set(q.hip.x * k, 0.013, q.hip.z * k);
    c.material.opacity = 0.42 * Math.min(1, 0.95 / Math.max(0.5, q.hip.y));
  }
}

// Little puffs of chalk where someone lands, plants or dives.
export class Dust {
  constructor(scene) {
    this.n = 18;
    this.list = [];
    this.mesh = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(0.036, 1),
      new THREE.MeshBasicMaterial({ color: 0xdcefe4, transparent: true, opacity: 0.2, depthWrite: false }),
      this.n,
    );
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    scene.add(this.mesh);
    this.m = new THREE.Matrix4();
  }
  puff(x, z, k, dx = 0, dz = 0) {
    for (let i = 0; i < k; i++) {
      const a = Math.random() * 6.28,
        v = 0.4 + Math.random() * 0.7;
      this.list.push({
        x: x + Math.cos(a) * 0.12,
        z: z + Math.sin(a) * 0.12,
        vx: Math.cos(a) * v + dx,
        vz: Math.sin(a) * v + dz,
        t: 0,
        s: 0.7 + Math.random(),
      });
    }
    while (this.list.length > this.n) this.list.shift();
  }
  update(dt) {
    this.list = this.list.filter(d => (d.t += dt) < 0.45);
    this.list.forEach((d, i) => {
      d.x += d.vx * dt;
      d.z += d.vz * dt;
      const u = d.t / 0.45,
        s = d.s * (0.4 + u) * (1 - u) * 1.7;
      this.mesh.setMatrixAt(i, this.m.makeScale(s, s * 0.7, s).setPosition(d.x, 0.04 + u * 0.12, d.z));
    });
    this.mesh.count = this.list.length;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export class ShuttleView {
  constructor(scene) {
    const petals = []; // sixteen feathers with gaps between them, held by two rings of thread
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2,
        w = 0.155,
        P = (r, y, b) => [Math.cos(b) * r, Math.sin(b) * r, y],
        tri = [
          ...P(0.022, -0.015, a - w),
          ...P(0.022, -0.015, a + w),
          ...P(0.066, -0.125, a + w),
          ...P(0.022, -0.015, a - w),
          ...P(0.066, -0.125, a + w),
          ...P(0.066, -0.125, a - w),
          ...P(0.066, -0.125, a - w),
          ...P(0.066, -0.125, a + w),
          ...P(0.07, -0.15, a),
        ];
      const f = new THREE.BufferGeometry();
      f.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3));
      f.computeVertexNormals();
      petals.push(tint(f, i % 2 ? 0xffffff : 0xdfe3e6));
    }
    for (const [r, y] of [
      [0.036, -0.05],
      [0.047, -0.077],
    ])
      petals.push(tint(new THREE.TorusGeometry(r, 0.0016, 5, 24), 0xc9d2d6).translate(0, 0, y));
    const cork = turned(
      [
        [0.0, -0.036, 0xfff0d0],
        [0.022, -0.03],
        [0.031, -0.008],
        [0.032, 0.012, 0xff6b57],
        [0.029, 0.02],
        [0.02, 0.03, 0xfff0d0],
      ],
      10,
    ).rotateX(-Math.PI / 2);
    this.g = new THREE.Mesh(
      merge([...petals, cork]),
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
    );
    this.g.scale.setScalar(1.8);
    this.g.layers.enable(MIRRORED);
    scene.add(this.g); // a touch bigger than life so it can be followed
    this.shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.11, 12),
      new THREE.MeshBasicMaterial({ color: 0x04201c, transparent: true, opacity: 0.55 }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    scene.add(this.shadow);
    this.n = 16;
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.n * 6), 3));
    const idx = [];
    for (let i = 0; i < this.n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.geo.setIndex(idx);
    this.trail = new THREE.Mesh(
      this.geo,
      new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false }),
    );
    this.trail.frustumCulled = false;
    scene.add(this.trail);
    this.past = [];
    this.heat = 0;
    this.cool = new THREE.Color(0xe4ecff);
    this.hot = new THREE.Color(0xffa24d);
    this.side = new THREE.Vector3();
    this.eye = new THREE.Vector3();
  }
  update(p, dt, camera, kmh = 0) {
    const v = new THREE.Vector3(p.x, p.y, p.z),
      prev = this.past[0];
    if (prev && prev.distanceToSquared(v) > 1e-5) this.g.lookAt(v.clone().multiplyScalar(2).sub(prev));
    else if (!prev) this.g.rotation.set(Math.PI / 2, 0, 0);
    this.g.position.copy(v);
    this.past.unshift(v);
    this.past.length = Math.min(this.past.length, this.n);
    this.shadow.position.set(p.x, 0.024, p.z);
    this.shadow.scale.setScalar(1 + p.y * 0.12);
    this.shadow.material.opacity = 0.6 / (1 + p.y * 0.18);
    const want = Math.max(0, Math.min(1, (kmh - 200) / 130));
    this.heat = want > this.heat ? want : this.heat * Math.exp(-dt * 4); // smashes leave a warm, wide streak
    this.trail.material.color.lerpColors(this.cool, this.hot, this.heat);
    this.trail.material.opacity = 0.28 + this.heat * 0.4;
    const a = this.geo.attributes.position,
      s = this.side,
      wide = 0.055 + this.heat * 0.035;
    for (let i = 0; i < this.n; i++) {
      const q = this.past[Math.min(i, this.past.length - 1)],
        o = this.past[Math.min(i + 1, this.past.length - 1)];
      s.copy(q).sub(o).cross(this.eye.copy(camera.position).sub(q));
      if (s.lengthSq() > 1e-9) s.normalize().multiplyScalar(wide * (1 - i / this.n));
      else s.set(0, 0, 0);
      a.setXYZ(i * 2, q.x + s.x, q.y + s.y, q.z + s.z);
      a.setXYZ(i * 2 + 1, q.x - s.x, q.y - s.y, q.z - s.z);
    }
    a.needsUpdate = true;
  }
}
