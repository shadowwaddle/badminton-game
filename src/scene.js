// The court and everything that moves on it: floor, light, net, contact shadows, dust and the shuttle. The hall around it is in room.js.
import * as THREE from 'three';
import { COURT } from './physics.js';
import { tint, merge, turned } from './shapes.js';
import { paint, buildRoom, buildCrowd, buildCourtside, netShape, setPlace, PANE } from './room.js';
import { HALL, FX, SUN, floorPaint, netPaint, brushPaint, puffPaint, FLOORS } from './surface.js';
import { MIRRORED } from './picture.js';
import { EVENING, THEMES } from './themes.js';

const C = h => new THREE.Color(h),
  css = c => `#${c.toString(16).padStart(6, '0')}`,
  FONT = '"Avenir Next", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  MOODS = { key: HALL.uKey, far: HALL.uFar, pane: HALL.uPane, lamp: HALL.uLamp };

export function buildHall(scene) {
  scene.background = C(0x1b2a36);
  const sky = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
  sky.layers.enable(MIRRORED);
  scene.add(sky);
  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.layers.enable(MIRRORED);
  key.position.copy(SUN).multiplyScalar(14);
  key.castShadow = true;
  aimShadow(key);
  scene.add(key);
  FX.from = SUN;

  // ---- floor: one shape for boards, mat, lines, shadows, sun and mirror image
  const words = paint(1024, 128, () => {}, { repeat: false }),
    look = {
      uShade: { value: C(0xffffff) },
      uBoards: { value: C(0) },
      uIn: { value: C(0) },
      uOut: { value: C(0) },
      uNext: { value: C(0) },
      uGym: { value: C(0) },
      uInkOn: { value: C(0) },
      uRoom: { value: new THREE.Vector2() },
      uWindow: { value: new THREE.Vector4() },
      uWood: { value: 0 },
      uHasNext: { value: 0 },
      uHasGym: { value: 0 },
      uWords: { value: words },
    },
    floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), floorPaint(look));
  floor.receiveShadow = true;
  scene.add(floor);
  function lay() {
    const { x, back, front } = T.room;
    floor.scale.set(2 * x, 1, front - back);
    floor.position.z = (front + back) / 2;
    look.uRoom.value.set(x, Math.min(front, -back));
    look.uBoards.value.set(T.floor);
    look.uIn.value.set(T.mat.in);
    look.uOut.value.set(T.mat.out);
    look.uInkOn.value.set(T.mat.ink);
    look.uNext.value.set(T.next ?? 0);
    look.uGym.value.set(T.gym ?? 0);
    look.uWood.value = T.mat.wood ? 1 : 0;
    look.uHasNext.value = T.next ? 1 : 0;
    look.uHasGym.value = T.gym ? 1 : 0;
    // the sun comes down so that it lies on the left half of the court, however wide the hall is
    const { y, high } = PANE;
    look.uWindow.value.set(T.sun ? x : 0, y, y + high, ((y + high / 2) * 0.62) / (x - 2.9));
    const g = words.image.getContext('2d');
    g.fillStyle = '#000';
    g.fillRect(0, 0, 1024, 128);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `700 74px ${FONT}`;
    if ('letterSpacing' in g) g.letterSpacing = '9px';
    g.fillText(T.mat.text, 512, 68, 900);
    words.needsUpdate = true;
  }

  // ---- the board on the wall that keeps the score
  const board = paint(1024, 430, () => {}, { repeat: false });
  board.anisotropy = 8;
  const tally = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 0.42),
    new THREE.MeshBasicMaterial({ map: board, toneMapped: true }),
  );
  tally.layers.enable(MIRRORED);
  scene.add(tally);
  let shown = '',
    told = [];
  function score(a = null, b = null, one = '', two = '') {
    told = [a, b, one, two];
    const now = [place, a, b, one, two].join();
    if (now === shown) return;
    shown = now;
    const g = board.image.getContext('2d'),
      line = (text, x, y, size, colour, room, font = FONT) => {
        g.font = `700 ${size}px ${font}`;
        g.fillStyle = colour;
        g.fillText(text, x, y, room);
      };
    g.fillStyle = '#10222c';
    g.fillRect(0, 0, 1024, 430);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const top = T.score.title ? 74 : 20;
    if (T.score.title) {
      if ('letterSpacing' in g) g.letterSpacing = '6px';
      line(T.score.title, 512, 46, a === null ? 60 : 42, '#8fd0cf', 960);
      if ('letterSpacing' in g) g.letterSpacing = '0px';
    }
    if (a === null) {
      // nobody plays: the badge of the house
      g.strokeStyle = g.fillStyle = '#f6efdf';
      g.lineWidth = 13;
      g.lineJoin = 'round';
      const m = (430 + top) / 2;
      g.beginPath();
      (g.moveTo(484, m + 62), g.lineTo(424, m - 98), g.lineTo(600, m - 98), g.lineTo(540, m + 62));
      (g.moveTo(502, m + 62), g.lineTo(482, m - 98), g.moveTo(522, m + 62), g.lineTo(542, m - 98));
      (g.moveTo(454, m - 20), g.lineTo(570, m - 20));
      g.stroke();
      g.beginPath();
      g.arc(512, m + 72, 32, 0, Math.PI);
      g.fill();
    } else {
      const size = 430 - top;
      line(one.toUpperCase(), 270, top + size * 0.15, 58, '#f6efdf', 440);
      line(two.toUpperCase(), 754, top + size * 0.15, 58, '#f6efdf', 440);
      line(a, 270, top + size * 0.61, size * 0.68, '#ff9a72', 440, 'ui-monospace, Menlo, Consolas, monospace');
      line(b, 754, top + size * 0.61, size * 0.68, '#ff9a72', 440, 'ui-monospace, Menlo, Consolas, monospace');
      for (const y of [0.47, 0.72]) g.fillRect(499, top + size * y, 26, 26);
    }
    board.needsUpdate = true;
  }

  // ---- net
  const net = new THREE.Mesh(netShape(6.1, 0.74), netPaint());
  net.position.y = COURT.netH - 0.39;
  net.renderOrder = 4;
  net.layers.enable(MIRRORED);
  scene.add(net);

  // ---- places
  let T = THEMES.club,
    place = '',
    room = null,
    crowd,
    asked, // the last place asked for
    share = 1,
    wild = 0,
    aim = 0,
    own = null; // tones of a scene, instead of the ones of this place
  const wants = { shadows: 'soft', crowd: 'full', glow: 'on', floor: 'satin' },
    from = {},
    to = {};
  function light() {
    for (const k in MOODS) MOODS[k].value.lerpColors(from[k], to[k], wild);
    HALL.uWild.value = wild;
    look.uShade.value.lerpColors(from.shade, to.shade, wild);
    // What is in shade gets the sky, what is in the light gets both: together exactly the two tones of this place.
    sky.color.copy(look.uShade.value);
    sky.groundColor.copy(sky.color).multiplyScalar(0.86);
    sky.intensity = Math.PI;
    key.color.lerpColors(from.lit, to.lit, wild).sub(sky.color);
    key.intensity = Math.PI;
    scene.environmentIntensity = 0.5 - 0.25 * wild;
  }
  function tones() {
    const mood = own ?? (asked?.night ? EVENING : T.mood);
    for (const k in mood.calm) ((from[k] = C(mood.calm[k])), (to[k] = C(mood.wild[k])));
  }
  function build(kind) {
    T = setPlace(kind);
    place = kind;
    room = new THREE.Group();
    scene.add(room);
    const { glow } = buildRoom(room, COURT.netH);
    room.add(buildCourtside());
    crowd = buildCrowd(room);
    room.glow = glow;
    tones();
    HALL.uReach.value.set(T.next ? 3.4 : 2.6, 5.8);
    const { x, y, w } = T.score;
    tally.scale.set(w, w, 1);
    tally.position.set(x, y, T.room.back + 0.19);
    lay();
    score(...told);
    light();
    apply();
  }
  function apply() {
    crowd.fill(share > 1 ? share : share * (wants.crowd === 'few' ? 0.45 : 1));
    room.glow.visible = wants.glow !== 'off';
    HALL.uShine.value.set(...FLOORS[wants.floor].shine);
    const [w, h, soft] = { simple: [512, 768, 1], soft: [1152, 1664, 1.5], sharp: [2048, 3072, 1.2] }[wants.shadows];
    key.castShadow = wants.shadows !== 'simple';
    Contact.alone = !key.castShadow;
    key.shadow.radius = soft;
    if (key.shadow.mapSize.x !== w) {
      key.shadow.mapSize.set(w, h);
      key.shadow.map?.dispose();
      key.shadow.map = null;
    }
  }
  build('club');
  let cheer = 0;
  return {
    now: () => asked,
    // Go somewhere else: { kind, crowd, night }. The kinds are in themes.js. No argument: the club, by day.
    venue(where) {
      const kind = THEMES[where?.kind] ? where.kind : 'club',
        turn = !asked?.night !== !where?.night;
      asked = where;
      if (kind !== place) {
        room.removeFromParent();
        room.traverse(o => {
          o.geometry?.dispose();
          if (!o.material) return;
          o.material.uniforms?.map?.value.dispose();
          o.material.dispose();
        });
        build(kind);
      }
      if (turn) {
        tones();
        light();
      }
      share = where?.crowd ?? THEMES[kind].crowd;
      apply();
    },
    // Light of its own for a scene: { key, far, pane, lamp, lit, shade } as in themes.js. No argument: as always.
    tone(of = null) {
      own = of && { calm: of, wild: of };
      tones();
      light();
    },
    // Where the light comes from, and nothing else about it.
    from(way, at = 0) {
      FX.from = way;
      key.position.copy(way).multiplyScalar(14);
      aimShadow(key, at);
    },
    // Only some lamps on: { x, z, r: how far their light reaches, dark: 0 to 1, from: where it comes from, at: where people stand }. No argument: as always.
    lamp({ x = 0, z = 0, r = 30, dark = 0, from = null, at = 0 } = {}) {
      HALL.uPool.value.set(x, z, r, dark);
      FX.from = from ? new THREE.Vector3(...from).normalize() : SUN;
      key.position.copy(FX.from).multiplyScalar(14);
      aimShadow(key, at);
    },
    lights: { sky, key }, // for a scene that has light of its own, such as a car at night
    relight: light,
    // What was chosen in Settings: { floor, shadows, crowd, glow }.
    choose(parts) {
      Object.assign(wants, parts);
      apply();
    },
    // How fierce the match is, from 0 to 1. The light follows slowly.
    mood: v => (aim = Math.max(0, Math.min(1, v))),
    // for stills: at once
    light(v) {
      wild = aim = v;
      light();
    },
    score,
    cheer(v) {
      cheer = Math.max(cheer, v);
    },
    update(t, dt) {
      cheer = Math.max(0, cheer - dt * 0.5);
      crowd.joy.value = Math.min(1, cheer);
      if (Math.abs(aim - wild) > 0.002) {
        // a few seconds each way, and never faster than the eye can follow
        const go = (aim - wild) * (1 - Math.exp(-dt * (aim > wild ? 0.9 : 0.6)));
        wild += Math.max(-0.3 * dt, Math.min(0.3 * dt, go));
        light();
      }
    },
  };
}

// at: the middle of what it covers, along the hall.
// The shadow picture covers the court and everyone on it up to a full jump, and nothing else, so it can be small and still clean.
function aimShadow(key, at = 0) {
  const cam = key.shadow.camera,
    v = new THREE.Vector3(),
    lo = new THREE.Vector3(1e9, 1e9, 1e9),
    hi = lo.clone().negate();
  cam.up.set(0, 0, -1);
  cam.position.copy(key.position);
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  const inv = cam.matrixWorld.clone().invert();
  for (const x of [-5.6, 5.6])
    for (const y of [0, 3])
      for (const z of [at - 8, at + 8.2]) {
        v.set(x, y, z).applyMatrix4(inv);
        lo.min(v);
        hi.max(v);
      }
  Object.assign(cam, { left: lo.x, right: hi.x, bottom: lo.y, top: hi.y, near: -hi.z - 1, far: -lo.z + 0.5 });
  cam.updateProjectionMatrix();
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.012;
}

// A soft dark patch under each player, so they stand on the floor and not above it. Without real shadows it is all there is, and darker.
export class Contact {
  static alone = false;
  constructor(scene) {
    const t = paint(
      64,
      64,
      g => {
        const q = g.createRadialGradient(32, 32, 4, 32, 32, 31);
        q.addColorStop(0, 'rgba(6,22,30,.85)');
        q.addColorStop(0.55, 'rgba(6,22,30,.5)');
        q.addColorStop(1, 'rgba(6,22,30,0)');
        g.fillStyle = q;
        g.fillRect(0, 0, 64, 64);
      },
      { repeat: false },
    );
    this.m = [0.46, 0.46, 1.25].map(s => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(s, s),
        new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }),
      );
      m.rotation.x = -Math.PI / 2;
      m.renderOrder = 3;
      scene.add(m);
      return m;
    });
  }
  update(q) {
    const k = q.size ?? 1, // see makePose
      strong = Contact.alone ? 1.5 : 1;
    q.feet.forEach((f, i) => {
      const m = this.m[i],
        h = Math.max(0, f.y - 0.07) * k;
      m.position.set((f.x + q.toes[i].x * 0.06) * k, 0.014, (f.z + q.toes[i].z * 0.06) * k);
      m.material.opacity = Math.min(1, 0.6 * strong) * Math.exp(-h * 6);
    });
    const c = this.m[2];
    c.position.set(q.hip.x * k, 0.013, q.hip.z * k);
    c.material.opacity = 0.3 * strong * strong * Math.min(1, 0.95 / Math.max(0.5, q.hip.y));
  }
}

// Little puffs of chalk where someone lands, plants or dives: flat painted rounds that open and are gone.
export class Dust {
  constructor(scene) {
    this.n = 18;
    this.list = [];
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.1, 0.1), puffPaint(), this.n);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.renderOrder = 5;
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
      this.mesh.setMatrixAt(i, this.m.makeScale(s, s, s).setPosition(d.x, 0.04 + u * 0.12, d.z));
    });
    this.mesh.count = this.list.length;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

const POINTS = 44; // of the brushstroke
export class ShuttleView {
  constructor(scene) {
    // Goose feathers and cork, in the proportions of a real one: sixteen quills in a ring, tied twice, each vane lying over the next.
    const pos = [],
      col = [],
      nor = [],
      faces = [],
      put = (p, n, c) => (pos.push(...p), nor.push(...n), col.push(...c), pos.length / 3 - 1),
      open = z => 0.0105 + (0.0225 * (-z - 0.002)) / 0.064; // how wide the ring of quills is, this far behind the cork
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2,
        on = (z, w, out) => {
          const r = open(z) + out,
            b = a + w / r;
          return [Math.cos(b) * r, Math.sin(b) * r, z];
        },
        n = [Math.cos(a), Math.sin(a), 0.33],
        rows = [];
      // the vane: narrow where it begins, round at the end, one side over its neighbour and the other under it
      for (const [t, wide] of [
        [0, 0.0012],
        [0.1, 0.0042],
        [0.3, 0.0058],
        [0.62, 0.0068],
        [0.85, 0.0066],
        [0.95, 0.0048],
        [1, 0.0016],
      ]) {
        const z = -0.0235 - t * 0.0425,
          c = 0.8 + 0.2 * Math.min(1, t * 1.6);
        rows.push([-1, 0, 1].map(s => put(on(z, s * wide, s * 0.0011 + (s ? 0 : 0.0006)), [n[0] - s * Math.sin(a) * 0.5, n[1] + s * Math.cos(a) * 0.5, n[2]], [c * (s < 0 ? 0.86 : 1), c * (s < 0 ? 0.88 : 1), c * (s < 0 ? 0.92 : 0.99)]))); // prettier-ignore
      }
      for (let r = 1; r < rows.length; r++)
        for (const s of [0, 1])
          faces.push(rows[r - 1][s], rows[r][s], rows[r - 1][s + 1], rows[r - 1][s + 1], rows[r][s], rows[r][s + 1]);
      // the quill
      const q = [0, 1].map(e =>
        [-1, 1].map(s => put(on(e ? -0.062 : 0.001, s * (e ? 0.0003 : 0.00075), 0.0013), n, [0.93, 0.85, 0.68])),
      );
      faces.push(q[0][0], q[1][0], q[0][1], q[0][1], q[1][0], q[1][1]);
    }
    const feathers = new THREE.BufferGeometry();
    feathers.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    feathers.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    feathers.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    feathers.setIndex(faces);
    const parts = [feathers.toNonIndexed()];
    for (const z of [-0.0125, -0.0205])
      // the two threads
      parts.push(tint(new THREE.TorusGeometry(open(z) + 0.0006, 0.00055, 5, 24), 0xc9b98f).translate(0, 0, z));
    parts.push(
      turned(
        [
          [0.0004, -0.0245, 0xf7f1e2],
          [0.0058, -0.0236],
          [0.0099, -0.0208],
          [0.0124, -0.0162],
          [0.0131, -0.011],
          [0.0131, -0.0042, 0x8a2036],
          [0.0133, -0.0036],
          [0.0133, -0.0008, 0xd9b25c],
          [0.0129, 0.0002, 0xe9dfc8],
          [0.0004, 0.0008],
        ],
        18,
      ).rotateX(-Math.PI / 2),
    );
    // Light from above that goes a little through the feathers. Never dark, wherever it flies.
    const bright = o => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, ...o }),
      plume = bright({ vertexColors: true });
    plume.onBeforeCompile = p => {
      p.vertexShader = p.vertexShader
        .replace('void main() {', 'varying float vLight;\nvoid main() {')
        .replace(
          '#include <project_vertex>',
          '#include <project_vertex>\nvLight = .8 + .2 * normalize(mat3(modelMatrix) * normal).y + .06 * normalize(normalMatrix * normal).x;',
        );
      p.fragmentShader = p.fragmentShader
        .replace('void main() {', 'varying float vLight;\nvoid main() {')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vLight;');
    };
    // Drawn last, so that no brushstroke, dust or flash is ever over it: only a person or the tape can hide it.
    this.g = new THREE.Mesh(merge(parts), plume);
    this.g.renderOrder = 10; // and it is not in the floor's mirror image: there is only one shuttle to look at
    // a thin dark line round it, so that it stands out from a pale wall as well as from a dark one
    const line = new THREE.Mesh(
      turned(
        [
          [0.0004, -0.0264, 0x16303d],
          [0.0108, -0.0224],
          [0.0147, -0.012],
          [0.0143, 0.001],
          [0.0345, 0.0655],
          [0.031, 0.0678],
          [0.0004, 0.058],
        ],
        20,
      ).rotateX(-Math.PI / 2),
      bright({ color: 0x16303d, side: THREE.BackSide, depthWrite: false }),
    );
    line.renderOrder = 9;
    this.g.add(line);
    this.turn = 0; // it spins as it flies
    scene.add(this.g);
    this.shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.11, 24),
      new THREE.MeshBasicMaterial({ color: 0x061c26, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.renderOrder = 4;
    scene.add(this.shadow);

    // One brushstroke behind the shuttle: thin for a gentle shot, broad and coral for a smash. It dries from the tail and is gone.
    const g = (this.geo = new THREE.BufferGeometry()),
      idx = [];
    for (const [k, n] of [
      ['position', 3],
      ['uv', 2],
      ['age', 1],
    ])
      g.setAttribute(
        k,
        new THREE.BufferAttribute(new Float32Array(POINTS * 2 * n), n).setUsage(THREE.DynamicDrawUsage),
      );
    for (let i = 1; i < POINTS; i++) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
    g.setIndex(idx);
    this.trail = new THREE.Mesh(g, brushPaint());
    this.trail.frustumCulled = false;
    this.trail.renderOrder = 7;
    scene.add(this.trail);
    this.past = [];
    this.heat = 0;
    this.stroke = null; // a special one: { life, max, wide, alpha, core, tail }, from juice.js, which also counts its life down
    this.cool = C(0xf2f3ea);
    this.hot = C(0xe8694c);
    this.side = new THREE.Vector3();
    this.eye = new THREE.Vector3();
  }
  update(p, dt, camera, kmh = 0) {
    const v = new THREE.Vector3(p.x, p.y, p.z),
      prev = this.past[0];
    if (prev && prev.distanceToSquared(v) > 1e-5) {
      this.g.lookAt(v.clone().multiplyScalar(2).sub(prev));
      this.g.rotateZ((this.turn += Math.min(0.9, Math.sqrt(prev.distanceTo(v)) * 0.8)));
    } else if (!prev) this.g.rotation.set(Math.PI / 2, 0, 0);
    this.g.position.copy(v);
    // Bigger than life so that it can be followed, and a little more so on the far side of the net.
    this.g.scale.setScalar(2.45 * Math.min(1.35, Math.max(0.6, camera.position.distanceTo(v) / 9) ** 0.45));
    v.age = 0;
    for (const o of this.past) o.age += dt;
    this.past.unshift(v);
    this.past.length = Math.min(this.past.length, 72);
    this.shadow.position.set(p.x, 0.024, p.z);
    this.shadow.scale.setScalar(1 + p.y * 0.12);
    this.shadow.material.opacity = 0.62 / (1 + p.y * 0.18);
    const want = Math.max(0, Math.min(1, (kmh - 200) / 130));
    this.heat = want > this.heat ? want : this.heat * Math.exp(-dt * 4); // smashes leave a warm, wide streak
    const own = this.stroke && this.stroke.life > 0 ? this.stroke : null,
      life = own ? 0.3 + Math.min(0.2, own.wide) : 0.27 + 0.14 * this.heat,
      u = this.trail.material.uniforms,
      a = this.geo.attributes,
      s = this.side;
    if (own) {
      u.uTint.value.copy(own.core);
      u.uDry.value.copy(own.tail);
    } else {
      u.uTint.value.lerpColors(this.cool, this.hot, this.heat);
      u.uDry.value.copy(this.cool);
    }
    const fade = own ? Math.min(1, (own.life / own.max) * 2.5) : 1,
      wide = own ? own.wide : 0.03 + this.heat * 0.05;
    u.uAlpha.value = own ? own.alpha * fade : 0.5 + this.heat * 0.4;
    let n = 0;
    const upTo = own ? Math.min(life, own.max - own.life + dt) : life; // a stroke of its own starts where the racket was
    while (n < this.past.length && this.past[n].age <= upTo) n++;
    this.trail.geometry.setDrawRange(0, n > 2 ? (POINTS - 1) * 6 : 0);
    if (n < 3) return;
    let run = 0;
    for (let i = 0; i < POINTS; i++) {
      const at = (i / (POINTS - 1)) * (n - 1.001),
        k = Math.floor(at),
        q = this.past[k],
        o = this.past[k + 1],
        f = at - k,
        x = q.x + (o.x - q.x) * f,
        y = q.y + (o.y - q.y) * f,
        z = q.z + (o.z - q.z) * f,
        t = i / (POINTS - 1);
      s.copy(q)
        .sub(o)
        .cross(this.eye.set(camera.position.x - x, camera.position.y - y, camera.position.z - z));
      // thin at the shuttle itself, so the shuttle is never covered
      if (s.lengthSq() > 1e-12)
        s.normalize().multiplyScalar(wide * Math.min(1, 0.12 + t * 6) * Math.min(1, (1 - t) * 2.5 + 0.1)); // prettier-ignore
      else s.set(0, 0, 0);
      a.position.setXYZ(i * 2, x + s.x, y + s.y, z + s.z);
      a.position.setXYZ(i * 2 + 1, x - s.x, y - s.y, z - s.z);
      const old = (q.age + (o.age - q.age) * f) / life;
      if (i) run += Math.hypot(x - this.eye.px, y - this.eye.py, z - this.eye.pz);
      Object.assign(this.eye, { px: x, py: y, pz: z });
      a.uv.setXY(i * 2, run, -1);
      a.uv.setXY(i * 2 + 1, run, 1);
      a.age.setX(i * 2, old);
      a.age.setX(i * 2 + 1, old);
    }
    a.position.needsUpdate = a.uv.needsUpdate = a.age.needsUpdate = true;
  }
}
