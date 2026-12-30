// The camera, the people and the places of the draft. Everything is drawn live by the game's own renderer.
import { MAKE } from './props.js';
import { named, usual } from './props.names.js';
import * as THREE from 'three';
import { S, $ } from '../state.js';
import { scene, camera, view, chars, under, hall, shuttle, spot, pulse, feet, picture } from '../stage.js';
import { HALL } from '../surface.js';
import { Character, racket } from '../player.js';
import { drawn } from '../people/draw.js';
import { OLD_ONE } from './rackets.js';
import { Contact } from '../scene.js';
import { sizeOf } from '../heights.js';
import { Stand, lively } from '../people/stand.js';
import { LOOKS } from './looks.js';
import { PLACES } from './places.names.js';
import { build, LIGHT } from './places.js';
import { grown } from './cast.js';

// Nobody goes to a grave, a shop or a train in what they play in.
const OUT = new Set(['shop', 'care', 'grave', 'street', 'station', 'train', 'dorm', 'hotel', 'cinema', 'office']);
const street = l =>
  l.bottom === 'pants'
    ? l
    : {
        ...l,
        bottom: 'pants',
        top: l.top === 'tee' || l.top === 'polo' || l.top === 'sleeveless' ? 'jacket' : l.top,
        shorts: 0x20242f,
        trim: l.shirt,
        second: l.shirt,
        shoe: 0x20242f,
        name: '',
        number: '',
        bare: true,
        headwear: 'none',
        wrist: 'none',
      };
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0);
class Actor {
  constructor(id) {
    this.id = id;
    this.look = LOOKS[id];
    this.size = sizeOf(this.look.height) * (this.look.small ?? 1);
    this.men = {}; // with a racket the hand is a fist, without one it is open
    this.take(false);
    this.patch = new Contact(scene);
    this.show(false);
    this.eyes = null;
  }
  take(racket) {
    // grim: the same person, but nothing is funny
    const grim = !!this.at?.grim,
      away = !!this.at?.away,
      key = (racket ? 'fist' : 'open') + (grim ? '-grim' : '') + (away ? '-out' : ''),
      was = this.man,
      base = away ? (this.id === 'sen' ? LOOKS.coat : street(this.look)) : this.look;
    this.man = this.men[key] ??= new Character(scene, grim ? { ...base, mouth: 'firm', brows: 'flat' } : base, {
      empty: !racket,
    });
    this.man.racket.visible = racket;
    front.add(this.man.group);
    if (was && was !== this.man) ((was.group.visible = false), (this.man.group.visible = this.on));
  }
  show(on) {
    this.on = on;
    this.man.group.visible = on;
    this.patch.m.forEach(m => (m.visible = on));
  }
  place(at) {
    this.at = { x: 0, y: 0, z: 0, turn: 0, sit: false, do: 'idle', racket: false, ...at };
    const k = this.size;
    this.seed = [...this.id].reduce((n, c) => n + c.charCodeAt(0), 0) % 97;
    this.body = new Stand(
      { ...this.at, young: this.look.small < 0.97, x: this.at.x / k, y: this.at.y / k, z: this.at.z / k },
      this.seed,
    );
    this.eyes = null;
    this.shut = 0;
    this.up = false;
    this.facing = this.at.turn;
    this.lines = this.own = 0;
    this.show(true);
    this.take(!!this.at.racket);
  }
  // where the head is, in the world
  get head() {
    const { head, fwd } = this.body.trunk();
    return head.addScaledVector(fwd, 0.04).multiplyScalar(this.size);
  }
  // where it will be once they stand as they were told
  get aim() {
    this.body.at.do = this.at.do;
    return this.body.soonHead.multiplyScalar(this.size);
  }
  update(t, dt) {
    const k = this.size,
      { at, body } = this,
      left = at.turn - this.facing;
    // told to face another way, they turn; they do not flip
    this.facing += Math.atan2(Math.sin(left), Math.cos(left)) * (1 - Math.exp(-dt * 4));
    Object.assign(body.at, { x: at.x / k, z: at.z / k, turn: this.facing, do: at.do, up: this.up });
    // whoever writes or reads looks at the page, and only up to speak; whoever sleeps looks at nothing
    // an embrace: they step close and past each other, head beside head
    const to = at.do === 'hug' && actors[at.look]?.on && actors[at.look].at.do === 'hug' ? actors[at.look] : null,
      hug = !!to;
    this.near = (this.near ?? 0) + ((hug ? 1 : 0) - (this.near ?? 0)) * (1 - Math.exp(-dt * 5));
    if (hug) {
      const dx = to.at.x - at.x,
        dz = to.at.z - at.z,
        l = Math.hypot(dx, dz) || 1,
        go = (this.near * (l - 0.24)) / 2,
        side = this.near * 0.1;
      ((body.at.x += ((dx / l) * go) / k - ((dz / l) * side) / k),
        (body.at.z += ((dz / l) * go) / k + ((dx / l) * side) / k),
        (body.at.turn = Math.atan2(dx, dz)));
    }
    const page = at.do === 'sleep' || (at.do === 'study' && !this.up && typeof at.look === 'string');
    const goal = hug
      ? this.head.addScaledVector(V(Math.sin(at.turn), -0.12, Math.cos(at.turn)), 4)
      : page
        ? this.head.addScaledVector(V(Math.sin(at.turn), 0, Math.cos(at.turn)), 0.45).setY(this.head.y - 0.5)
        : (looked(at.look) ?? this.head.addScaledVector(V(Math.sin(at.turn), 0, Math.cos(at.turn)), 4));
    goal.divideScalar(k);
    // the eyes jump there, the head follows
    this.eyes = this.eyes ? this.eyes.lerp(goal, 1 - Math.exp(-dt * 4.5)) : goal.clone();
    const pose = body.pose(this.eyes, t, dt);
    pose.size = k;
    this.hands = pose.hands.map(h => h.clone().multiplyScalar(k));
    this.man.update(pose);
    const f = V(0, 0, 1).applyQuaternion(this.man.face.quaternion),
      d = goal.sub(pose.head),
      a = Math.atan2(d.x, d.z) - Math.atan2(f.x, f.z);
    lively(this.man, t, this.seed, 0.3 * Math.tanh(Math.atan2(Math.sin(a), Math.cos(a)) * 1.2));
    // asleep: the lids stay down, and open slowly
    const lid = this.man.body.material.uniforms.uLid;
    this.shut = at.do === 'sleep' ? 1 : Math.max(0, (this.shut ?? 0) - dt * 2.5);
    lid.value = Math.max(lid.value, this.shut);
    if (!at.sit) this.patch.update(pose);
  }
}
export const actors = {};
// Who is speaking now, or nobody. Somebody bent over raises their head for it, and after a few lines they have their breath back and stand up.
export function speaks(who) {
  for (const a of Object.values(actors)) {
    a.up = a.id === who;
    if (!a.on || !who) continue;
    if (a.at.do === 'tired' && ((a.up && a.own) || a.lines > 3)) a.at.do = 'worn';
    a.lines++;
    if (a.up) a.own++;
  }
}
export const actor = id => (actors[id] ??= new Actor(id));
// Where somebody looks: at a place, or at a person who is here. At nobody, if that person has gone.
const looked = at => (Array.isArray(at) ? V(...at) : actors[at]?.on ? actors[at].head : null);
// Everybody a few years older: whoever looks different now is made again.
export function look(ch) {
  const other = grown(ch);
  for (const id of other) {
    const a = actors[id];
    if (!a) continue;
    a.show(false);
    for (const m of Object.values(a.men)) (scene.remove(m.group), front.delete(m.group));
    a.patch.m.forEach(m => scene.remove(m));
    delete actors[id];
  }
  return other;
}
// The new places count from their own middle; the world does not.
let place = null;
const off = () => PLACES[place]?.x ?? 0;
const here = at =>
  off()
    ? {
        ...at,
        ...('x' in at ? { x: at.x + off() } : {}),
        ...(Array.isArray(at.look) ? { look: [at.look[0] + off(), at.look[1], at.look[2]] } : {}),
      }
    : at;

// ---- the four rules, and the list beside them
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const plane = (w, h, c) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t }));
  m.map = t;
  scene.add(m);
  return m;
};
const FACE = "'Shippori Mincho B1', Georgia, serif";
const wall = canvas(1024, 600),
  rules = plane(2.75, 1.61, wall);
rules.position.set(0, 2.6, -12.36);
export function paintRules(k = 0) {
  const g = wall.getContext('2d');
  g.fillStyle = '#efe8d8';
  g.fillRect(0, 0, 1024, 600);
  g.fillStyle = '#1a1c24';
  g.font = `700 74px ${FACE}`;
  g.textBaseline = 'middle';
  ['1. Look them in the eye.', '2. Never say it hurts.', '3. Never walk off.'].forEach((l, i) =>
    g.fillText(l, 60, 96 + i * 130),
  );
  g.fillText('4.', 60, 486);
  // white paint, put on in a hurry
  g.fillStyle = '#fffdf8';
  for (let i = 0; i < 9; i++) g.fillRect(140 + (i % 3) * 14, 430 + i * 13, 790 - ((i * 37) % 60), 17);
  if (k) {
    g.fillStyle = `rgba(40,42,54,${0.13 * k})`;
    g.font = `700 60px ${FACE}`;
    g.fillText('BAD NEWS', 160, 488);
    g.fillStyle = `rgba(26,28,36,${0.75 * k})`;
    g.fillText('WAITS', 530, 488);
    g.fillStyle = `rgba(40,42,54,${0.1 * k})`;
    g.fillText('UNTIL', 765, 488);
  }
  rules.map.needsUpdate = true;
}
// The fourth line, when somebody has laid it bare, or written another one. Nothing: the white paint is back.
export function rule4(text) {
  paintRules(0);
  if (!text) return;
  const g = wall.getContext('2d');
  g.fillStyle = '#efe8d8';
  g.fillRect(128, 420, 896, 140);
  g.fillStyle = '#1a1c24';
  let size = 74;
  do g.font = `700 ${size}px ${FACE}`;
  while (g.measureText(text).width > 850 && (size -= 2) > 30);
  g.fillText(text, 140, 486);
  rules.map.needsUpdate = true;
}
const sheet = canvas(400, 560),
  list = plane(0.62, 0.87, sheet);
list.position.set(2.05, 1.62, -12.36);
export function paintList(names, me) {
  const g = sheet.getContext('2d');
  g.fillStyle = '#fbf8ef';
  g.fillRect(0, 0, 400, 560);
  g.fillStyle = '#1a1c24';
  g.textBaseline = 'middle';
  g.font = `700 34px ${FACE}`;
  g.fillText('Ladder', 28, 34);
  names.forEach((n, i) => {
    g.globalAlpha = n === me ? 0.62 : 1;
    g.font = `${n === me ? 'italic 500 29px Georgia' : `500 27px ${FACE}`}`;
    g.fillText(`${i + 1}. ${n}`, 28, 76 + i * 35);
  });
  g.globalAlpha = 1;
  list.map.needsUpdate = true;
}
// the trophy cupboard: cups, a photo for every year but one, and an otter
const cupboard = new THREE.Group();
{
  const lam = c => new THREE.MeshLambertMaterial({ color: c }),
    put = (geo, c, x, y, z) => {
      const m = new THREE.Mesh(geo, lam(c));
      m.position.set(x, y, z);
      cupboard.add(m);
      return m;
    };
  const box = (w, h, d, c, x, y, z) => put(new THREE.BoxGeometry(w, h, d), c, x, y, z),
    GOLD = 0xc9a24a,
    cup = new THREE.LatheGeometry(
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
    );
  box(1.9, 1.5, 0.04, 0x6f5236, 0, 1.35, -0.14);
  for (const s of [-1, 1]) box(0.06, 1.56, 0.36, 0x4b3524, s * 0.95, 1.35, 0.02);
  for (const y of [0.6, 1.1, 1.6, 2.1]) box(1.9, 0.045, 0.36, 0x4b3524, 0, y, 0.02);
  const photo = (x, y, k) => (
    box(0.27, 0.21, 0.02, 0x20242f, x, y + 0.14, -0.1),
    box(0.23, 0.17, 0.022, [0x8f9aa8, 0xa89f8f, 0x7f8f86][k % 3], x, y + 0.14, -0.098),
    box(0.05, 0.09, 0.024, 0x3a4252, x - 0.045, y + 0.115, -0.097),
    box(0.05, 0.1, 0.024, 0xe8e2d2, x + 0.045, y + 0.12, -0.097)
  );
  [-0.72, -0.36, 0, 0.36, 0.72].forEach((x, i) => {
    photo(x, 0.63, i);
    photo(x, 1.63, i + 1);
    if (i !== 2) photo(x, 1.13, i + 2);
    if (i % 2 === 0 && i !== 2) put(cup, GOLD, x + 0.17, 1.125, 0.06);
    if (i % 2) put(cup, GOLD, x, 0.625, 0.08).scale.setScalar(0.8);
  });
  box(0.29, 0.23, 0.01, 0xa98a63, 0, 1.27, -0.115); // where a photo hung, the wood is still clean
  (put(cup, GOLD, -0.09, 1.125, 0.07), put(cup, GOLD, 0.09, 1.125, 0.07));
  const fur = 0x6d4a34;
  (put(new THREE.CapsuleGeometry(0.075, 0.2, 5, 12), fur, 0.62, 2.29, 0.02),
    put(new THREE.SphereGeometry(0.075, 14, 10), fur, 0.62, 2.47, 0.04),
    put(new THREE.SphereGeometry(0.036, 10, 8), 0xcdb08e, 0.62, 2.45, 0.1));
  for (const s of [-1, 1])
    (put(new THREE.SphereGeometry(0.018, 8, 6), fur, 0.62 + s * 0.055, 2.525, 0.04),
      put(new THREE.SphereGeometry(0.009, 8, 6), 0x14181f, 0.62 + s * 0.028, 2.485, 0.108));
  const tail = put(new THREE.CapsuleGeometry(0.028, 0.2, 4, 8), fur, 0.76, 2.15, 0.03);
  tail.rotation.z = 1.35;
  cupboard.position.set(-3.35, 0, -12.2);
  scene.add(cupboard);
}
rules.visible = list.visible = cupboard.visible = false;
export const wallOn = on => (rules.visible = list.visible = cupboard.visible = on);
document.fonts?.load(`700 40px ${FACE}`).then(() => paintRules());

// ---- a light that is out of focus: a soft round, a little brighter at its rim
const round = (() => {
  const c = canvas(64, 64),
    g = c.getContext('2d'),
    q = g.createRadialGradient(32, 32, 0, 32, 32, 31);
  for (const [at, a] of [
    [0, 0.5],
    [0.7, 0.62],
    [0.86, 0.95],
    [0.94, 0.5],
    [1, 0],
  ])
    q.addColorStop(at, `rgba(255,255,255,${a})`);
  g.fillStyle = q;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();
const soft = c =>
  new THREE.MeshBasicMaterial({
    color: c,
    map: round,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.5,
  });
// ---- what light looks like in the air: beams from the high windows by day, one cone under the lamp at night, and dust in both
const air = new THREE.Group(),
  motes = new THREE.Group();
{
  const beam = new THREE.ShaderMaterial({
    uniforms: { k: { value: 0 }, c: { value: new THREE.Color() }, t: { value: 0 } },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader:
      'varying vec2 vUv; varying float vN; void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vN = abs(dot(normalize(normalMatrix * normal), normalize(-p.xyz))); gl_Position = projectionMatrix * p; }',
    fragmentShader:
      'varying vec2 vUv; varying float vN; uniform float k, t; uniform vec3 c; void main() { float a = CONE; gl_FragColor = vec4(c * a * k, 1.); }',
  });
  const shaft = beam.clone(),
    cone = beam.clone();
  shaft.fragmentShader = shaft.fragmentShader.replace(
    'CONE',
    'smoothstep(0., .35, vUv.x) * smoothstep(1., .65, vUv.x) * smoothstep(0., .5, vUv.y) * (.8 + .2 * sin(t * .4 + vUv.x * 9.))',
  );
  cone.fragmentShader = cone.fragmentShader.replace('CONE', 'pow(vN, 1.6) * vUv.y * vUv.y * (.94 + .06 * sin(t * .7))');
  air.shafts = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const g = new THREE.PlaneGeometry(1.5, 11),
      m = new THREE.Mesh(g, shaft);
    // down from the window on the left, along the light
    m.quaternion.setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(
        V(0.12, 0, 0.99).normalize(),
        V(-0.68, 0.73, 0.08).normalize(),
        V(0.73, 0.68, -0.09).normalize(),
      ),
    );
    m.position.set(-4.6 + (i % 2) * 0.5, 3.9, -13 + i * 2.5);
    m.frustumCulled = false;
    air.shafts.add(m);
  }
  air.cone = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 3.1, 8.6, 40, 1, true).translate(0, 4.3, 0), cone);
  air.add(air.shafts, air.cone);
  air.traverse(o => (o.renderOrder = 6));
  const n = 64,
    p = new Float32Array(n * 3),
    s = new Float32Array(n);
  for (let i = 0; i < n; i++)
    (p.set([Math.random() - 0.5, Math.random(), Math.random() - 0.5], i * 3), (s[i] = Math.random()));
  const g = new THREE.BufferGeometry();
  (g.setAttribute('position', new THREE.BufferAttribute(p, 3)), g.setAttribute('s', new THREE.BufferAttribute(s, 1)));
  motes.dust = new THREE.Points(
    g,
    new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 }, k: { value: 1 }, c: { value: new THREE.Color() }, high: { value: 800 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader:
        'attribute float s; uniform float t, high; varying float a; void main() { vec3 p = position; p.y = fract(p.y - t * .006 * (.4 + s)); p.x += .05 * sin(t * .13 + s * 40.); p.z += .05 * cos(t * .11 + s * 60.); vec4 q = modelViewMatrix * vec4(p * vec3(6., 2.6, 6.), 1.); a = (.35 + .65 * sin(t * (.3 + s) + s * 90.)) * smoothstep(.5, 1.3, -q.z); gl_PointSize = high * (.004 + .006 * s) / max(.5, -q.z); gl_Position = projectionMatrix * q; }',
      fragmentShader:
        'varying float a; uniform vec3 c; uniform float k; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * max(0., a) * k * smoothstep(1., .1, r), 1.); }',
    }),
  );
  motes.dust.frustumCulled = false;
  motes.add(motes.dust);
  air.visible = motes.visible = false;
  scene.add(air, motes);
}
// How a scene is lit. By day the sun is low and only comes in at the sides; the walls stay in the dark behind whoever is talking.
const TONES = {
  gold: {
    key: 0xffd9a6,
    far: 0x8a7a7c,
    pane: 0xffdca6,
    lamp: 0xc9b896,
    lit: 0xffe4bd,
    shade: 0x54608a,
    edge: 0xffc88a,
    beam: 0xffb765,
    k: 0.2,
    dark: 0.3,
  },
  grey: {
    key: 0xbccbd9,
    far: 0x566a80,
    pane: 0xb9cbdc,
    lamp: 0xdfe8f0,
    lit: 0xe6edf3,
    shade: 0x4d5f80,
    edge: 0xbfdcf0,
    beam: 0xa9c4da,
    k: 0.1,
    dark: 0.3,
  },
  arena: {
    key: 0xe9ecf6,
    far: 0x2f4066,
    pane: 0x1c2947,
    lamp: 0xffffff,
    lit: 0xfff3e2,
    shade: 0x42527c,
    edge: 0xcfe4ff,
    beam: 0xdbe6ff,
    k: 0.05,
    dark: 0.35,
  },
  night: {
    key: 0xffe9c6,
    far: 0x22304e,
    pane: 0x31487a,
    lamp: 0xfff1d4,
    lit: 0xffedd0,
    shade: 0x40517f,
    edge: 0x8fb6ea,
    beam: 0xffdfae,
    k: 0.085,
    dark: 0.92,
  },
};
let toned = 'gold';
const front = new Set([motes]);
const sharp = { has: o => front.has(o) };

// ---- the car: you look in through the windscreen
const AT = 60,
  car = new THREE.Group();
{
  const box = (w, h, d, c, x, y, z, basic) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      basic
        ? new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })
        : new THREE.MeshLambertMaterial({ color: c }),
    );
    m.position.set(x, y, z);
    car.add(m);
    return m;
  };
  box(40, 20, 30, 0x0b1222, 0, 4, -3, true);
  for (const x of [-0.38, 0.38])
    (box(0.5, 0.66, 0.13, 0x27324a, x, 0.83, -0.24),
      box(0.27, 0.19, 0.1, 0x27324a, x, 1.3, -0.25),
      box(0.5, 0.14, 0.5, 0x27324a, x, 0.45, 0.02));
  box(1.5, 0.2, 0.32, 0x141a28, 0, 0.84, 0.62);
  box(1.7, 0.07, 1.7, 0x1a2234, 0, 1.6, -0.3);
  box(1.62, 0.5, 0.06, 0x1a2234, 0, 0.7, -1.15);
  for (const s of [-1, 1])
    (box(0.06, 0.55, 1.6, 0x1a2234, s * 0.83, 0.68, -0.3),
      box(0.05, 0.75, 0.07, 0x1a2234, s * 0.8, 1.25, 0.5),
      box(0.05, 0.7, 0.08, 0x1a2234, s * 0.8, 1.25, -0.5),
      box(0.07, 0.7, 0.07, 0x1a2234, s * 0.76, 1.25, -1.12));
  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.17, 0.016, 8, 30),
    new THREE.MeshLambertMaterial({ color: 0x0c101a }),
  );
  wheel.position.set(0.38, 0.99, 0.4);
  wheel.rotation.x = 0.5;
  car.add(wheel);
  car.lights = Array.from({ length: 16 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(...Array(2).fill(0.2 + (i % 4) * 0.09)),
      soft([0xffb266, 0xe0424c, 0x8fc4ee, 0xffd9a0][i % 4]),
    );
    m.go = (i * 0.618) % 1;
    m.side = i % 2 ? 1 : -1;
    m.up = 0.7 + ((i * 0.37) % 1) * 2;
    car.add(m);
    return m;
  });
  car.meter = box(0.09, 0.034, 0.02, 0xe0525c, 0.02, 0.965, 0.6, true);
}
car.position.set(AT, 0, 0);
car.visible = false;
scene.add(car);
export const inCar = (who, x, more) => ({ x: AT + x, z: 0, turn: 0, sit: true, ...more });

// ---- the last bus, seen from the front, and the kitchen at home
const ROOMS = {};
function room(name, x) {
  const g = new THREE.Group();
  g.position.x = x;
  g.visible = false;
  scene.add(g);
  g.box = (w, h, d, c, px, py, pz, basic) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      basic
        ? new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })
        : new THREE.MeshLambertMaterial({ color: c }),
    );
    m.position.set(px, py, pz);
    g.add(m);
    return m;
  };
  return (ROOMS[name] = g);
}
ROOMS.car = car;
const BUS = 110,
  HOME = 160;
{
  const b = room('bus', BUS),
    { box } = b;
  box(40, 20, 30, 0x0a1020, 0, 4, -6, true);
  box(2.5, 0.1, 6, 0x1c2438, 0, 0, -1.4);
  box(2.5, 0.08, 6, 0x222b42, 0, 2.25, -1.4);
  box(2.5, 2.3, 0.06, 0x1c2438, 0, 1.1, -4.3);
  for (const s of [-1, 1]) {
    box(0.06, 0.85, 6, 0x222b42, s * 1.25, 0.45, -1.4);
    box(0.06, 0.35, 6, 0x222b42, s * 1.25, 2.05, -1.4);
    for (let i = 0; i < 5; i++) box(0.07, 1.1, 0.08, 0x222b42, s * 1.25, 1.35, 1 - i * 1.3);
    for (let i = 0; i < 4; i++) {
      const z = -0.24 - i * 0.95;
      (box(0.86, 0.62, 0.11, 0x2f4a72, s * 0.72, 0.84, z),
        box(0.86, 0.13, 0.5, 0x2f4a72, s * 0.72, 0.45, z + 0.27),
        box(0.9, 0.05, 0.12, 0xc9b37a, s * 0.72, 1.17, z));
    }
    box(0.03, 0.03, 5.6, 0xc9b37a, s * 0.45, 1.95, -1.4);
  }
  for (let i = 0; i < 4; i++) box(0.9, 0.03, 0.2, 0xf3efe0, 0, 2.2, 0.6 - i * 1.3, true);
  b.lights = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(...Array(2).fill(0.2 + (i % 3) * 0.1)),
      soft([0xffb266, 0x8fc4ee, 0xe0424c][i % 3]),
    );
    Object.assign(m, { go: (i * 0.618) % 1, side: i % 2 ? 1 : -1, up: 0.95 + ((i * 0.37) % 1) * 0.8 });
    b.add(m);
    return m;
  });
}
{
  const k = room('home', HOME),
    { box } = k;
  box(9, 6, 0.1, 0x3b4f6e, 0, 2, -2.4);
  box(9, 0.1, 6, 0x4b3a33, 0, 0, 0);
  const pane = box(1.7, 1.15, 0.05, 0x0e1a33, -0.95, 1.75, -2.33, true); // the window, and the night in it
  k.show = ({ day, rain }) => pane.material.color.set(!day ? 0x0e1a33 : rain ? 0x7e8ea0 : 0xa9bccb);
  for (const [w, h, x, y] of [
    [1.84, 0.07, -0.95, 2.36],
    [1.84, 0.07, -0.95, 1.14],
    [0.07, 1.25, -1.87, 1.75],
    [0.07, 1.25, -0.03, 1.75],
    [0.04, 1.15, -0.95, 1.75],
  ])
    box(w, h, 0.09, 0xe9e2d2, x, y, -2.31);
  // rain that runs down outside the glass
  const p = new Float32Array(70 * 6),
    e = new Float32Array(140);
  for (let i = 0; i < 70; i++) {
    const x = -1.8 + Math.random() * 1.7,
      y = Math.random(),
      l = 0.05 + Math.random() * 0.07;
    (p.set([x, y, -2.3, x - 0.008, y, -2.3], i * 6), (e[i * 2 + 1] = l));
  }
  const drops = new THREE.BufferGeometry();
  (drops.setAttribute('position', new THREE.BufferAttribute(p, 3)),
    drops.setAttribute('l', new THREE.BufferAttribute(e, 1)));
  k.wet = new THREE.LineSegments(
    drops,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { t: { value: 0 } },
      vertexShader:
        'attribute float l; uniform float t; varying float a; void main() { vec3 p = position; p.y = 1.18 + fract(p.y - t * 1.5) * 1.06 + l; a = l > 0. ? .1 : .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
      fragmentShader: 'varying float a; void main() { gl_FragColor = vec4(.72, .81, .95, a); }',
    }),
  );
  k.wet.frustumCulled = k.wet.visible = false;
  k.wet.onBeforeRender = () => (k.wet.material.uniforms.t.value = (performance.now() / 1000) % 100);
  k.add(k.wet);
  (box(3.4, 0.9, 0.55, 0x5c7488, 1.4, 0.45, -2.05),
    box(3.5, 0.05, 0.62, 0xd9cbb2, 1.4, 0.92, -2.02),
    box(1.7, 0.62, 0.32, 0x5c7488, 1.7, 2.1, -2.2));
  (box(0.32, 0.3, 0.3, 0x8d3a3f, 0.75, 1.1, -2.05),
    box(0.1, 0.2, 0.1, 0xf3eee0, 1.25, 1.04, -2.0),
    box(0.1, 0.16, 0.1, 0xa9cfe8, 1.42, 1.02, -2.0));
  (box(1.75, 0.05, 0.85, 0x9a6a45, 0, 0.75, 0.42), box(1.62, 0.09, 0.72, 0x7e5436, 0, 0.69, 0.42));
  for (const x of [-0.8, 0.8]) for (const z of [0.06, 0.78]) box(0.06, 0.72, 0.06, 0x7e5436, x, 0.36, z);
  for (const x of [-0.45, 0.45])
    (box(0.42, 0.5, 0.05, 0x6d4a30, x, 0.98, -0.3), box(0.42, 0.05, 0.42, 0x6d4a30, x, 0.46, -0.05));
  for (const x of [-0.45, 0.45]) {
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.1, 0.025, 24),
      new THREE.MeshLambertMaterial({ color: 0xf3eee0 }),
    );
    plate.position.set(x, 0.79, 0.4);
    k.add(plate);
  }
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.24, 0.17, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffdf9e, side: THREE.DoubleSide }),
  );
  shade.position.set(0, 1.98, 0.25);
  k.add(shade);
  box(0.012, 1.4, 0.012, 0x14181f, 0, 2.75, 0.25);
}
export const inBus = (x, more) => ({ x: BUS + x, z: 0, turn: 0, sit: true, do: 'lap', ...more });
export const atTable = (x, more) => ({ x: HOME + x, z: -0.05, turn: 0, sit: true, do: 'lap', ...more });

// ---- the light in the car: what it drives past, or what it waits for
const mood = { now: 'parked', sky: new THREE.Color(), key: new THREE.Color(), p: 0 },
  tone = new THREE.Color();
const WAITS = {
  parked: [0x9fb6e6, 0.62, [-0.75, 0.55, 0.7]],
  red: [0xff5a62, 0.92, [0.1, 0.3, 1]],
  green: [0x86ecc4, 0.7, [0.1, 0.3, 1]],
  home: [0xffdcae, 0.98, [0.15, 1, 0.75]],
};
export const ahead = what => (mood.now = what);
function ride(dt) {
  const { sky, key } = hall.lights,
    k = 1 - Math.exp(-dt * 7);
  let hue, much, from;
  const L = LIGHT[mood.now];
  if (L) {
    // one light, and it stays; only film and trains move it
    const k =
      mood.now === 'cinema'
        ? 0.72 + 0.2 * Math.sin(t * 2.1) + 0.14 * Math.sin(t * 5.3 + Math.sin(t))
        : mood.now === 'train'
          ? 0.94 + 0.06 * Math.sin(t * 9) * Math.sin(t * 0.7)
          : 1;
    key.color.set(L[0]).multiplyScalar(L[1] * k);
    sky.color.set(L[3]);
    sky.groundColor.set(L[3]).multiplyScalar(0.72);
    key.position
      .set(...L[2])
      .normalize()
      .multiplyScalar(14);
    (mood.key.copy(key.color), mood.sky.copy(sky.color));
    return;
  }
  if (mood.now === 'drive') {
    // one street lamp after the other: from in front, over the roof, and away
    mood.p += dt * 0.5;
    const u = mood.p % 1;
    ((hue = Math.floor(mood.p) % 3 ? 0xdfe8ff : 0xffe9cc),
      (much = 0.14 + 0.86 * Math.exp(-(((u - 0.42) / 0.17) ** 2))),
      (from = [0.45 - u * 0.9, 0.9, 1.5 - u * 2.4]));
  } else [hue, much, from] = WAITS[mood.now];
  tone.set(hue).multiplyScalar(much);
  mood.key.lerp(tone, mood.now === 'drive' ? 1 - Math.exp(-dt * 14) : k);
  mood.sky.lerp(
    tone
      .set(0x33436c)
      .lerp(new THREE.Color(hue).multiplyScalar(0.35), mood.now === 'red' || mood.now === 'green' ? 0.45 : 0.12),
    k,
  );
  key.color.copy(mood.key);
  sky.color.copy(mood.sky);
  sky.groundColor.copy(mood.sky).multiplyScalar(0.7);
  // seen from the car: the light itself does not move with the hall
  key.position
    .set(...from)
    .normalize()
    .multiplyScalar(14);
}

// ---- things people hold
const broom = new THREE.Group();
{
  const lam = c => new THREE.MeshLambertMaterial({ color: c });
  broom.add(
    new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 1.35, 8).translate(0, -0.35, 0), lam(0xc7aa82)),
    new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.07).translate(0, -1.02, 0), lam(0x7e1f3c)),
  );
}
const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff3d2 })),
  phone = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.078, 0.013),
    [0, 0, 0, 0, 0, 1].map(lit =>
      lit ? new THREE.MeshBasicMaterial({ color: 0xc4d6ea }) : new THREE.MeshLambertMaterial({ color: 0x76829c }),
    ),
  ); // light enough to be seen in a dark room, and lit on the side that is read
// Nico's: white, his name on it, everything he plays with inside
const bag = new THREE.Group();
{
  const c = canvas(512, 200),
    g = c.getContext('2d');
  g.fillStyle = '#f3eee0';
  g.fillRect(0, 0, 512, 200);
  g.fillStyle = '#7e1f3c';
  g.fillRect(0, 152, 512, 14);
  g.fillStyle = '#20242f';
  g.font = `700 96px ${FACE}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('VALE', 256, 80);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const plain = new THREE.MeshLambertMaterial({ color: 0xf3eee0 }),
    named = new THREE.MeshLambertMaterial({ map: t });
  const strap = new THREE.Mesh(
    new THREE.TorusGeometry(0.13, 0.012, 6, 20, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0x20242f }),
  );
  strap.position.y = 0.14;
  bag.add(new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.28, 0.2), [plain, plain, plain, plain, named, named]), strap);
}
const offered = new THREE.Group(); // the old racket, in somebody's open hand
const laid = new THREE.Group(); // two rackets on the floor of a court, side by side
// a folded piece of paper, a pen, the two shoes in a box
const thing = (w, h, d, c) =>
  new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c }));
const pen = new THREE.Group(),
  brush = new THREE.Group(),
  box = new THREE.Group(),
  cup = new THREE.Group(),
  whistle = thing(0.05, 0.03, 0.025, 0xc9a24a);
pen.add(thing(0.011, 0.15, 0.011, 0x7e1f3c));
brush.add(thing(0.022, 0.17, 0.018, 0xb58a5c).translateY(-0.02), thing(0.075, 0.075, 0.022, 0x14181f).translateY(0.1));
{
  box.add(thing(0.36, 0.13, 0.24, 0xa98a63), thing(0.35, 0.01, 0.23, 0xf3eee0).translateY(0.066));
  for (const s of [-1, 1])
    box.add(
      thing(0.085, 0.07, 0.21, 0xe9e2d2)
        .translateX(s * 0.07)
        .translateY(0.09),
    );
  const gold = new THREE.MeshLambertMaterial({ color: 0xc9a24a });
  cup.add(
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
        20,
      ),
      gold,
    ),
  );
}
// what can only lie about: two slippers side by side, a roll of paper as thin as a match, and what is left of the old racket: its head on the floor, its handle in the hand
const slippers = new THREE.Group(),
  roll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 0.075, 8).rotateZ(Math.PI / 2 - 0.3).translate(0, 0.01, 0),
    new THREE.MeshLambertMaterial({ color: 0xf6f1e2 }),
  ),
  head = new THREE.Group(),
  stub = new THREE.Group();
{
  const m = (geo, c, o = {}) => new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: c, ...o })),
    wood = 0x9a5a34;
  for (const s of [-1, 1]) {
    const sole = m(new THREE.SphereGeometry(1, 16, 10), 0xc9b99a),
      top = m(new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0x6f5a72);
    (sole.scale.set(0.048, 0.014, 0.135),
      top.scale.set(0.05, 0.055, 0.075),
      sole.position.set(s * 0.062, 0.014, 0),
      top.position.set(s * 0.062, 0.016, 0.055),
      slippers.add(sole, top));
  }
  const oval = m(new THREE.TorusGeometry(0.105, 0.007, 8, 32), wood),
    strings = m(new THREE.CircleGeometry(0.1, 24), 0xf3eee0, {
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    }),
    neck = m(new THREE.CylinderGeometry(0.006, 0.005, 0.12, 8), wood);
  ((oval.scale.y = strings.scale.y = 1.2), (neck.position.y = -0.185));
  const flat = new THREE.Group();
  (flat.add(oval, strings, neck), (flat.rotation.x = -Math.PI / 2), (flat.position.y = 0.012), head.add(flat));
  const grip = m(new THREE.CylinderGeometry(0.014, 0.016, 0.18, 10), 0xd9cbb2),
    left = m(new THREE.CylinderGeometry(0.004, 0.007, 0.11, 8), wood);
  ((left.position.y = 0.14), stub.add(grip, left));
}
// a photo of two children, that leans against something, and an envelope as grey as the man who brings it
const photo = new THREE.Group(),
  envelope = new THREE.Group();
{
  const c = canvas(320, 240),
    g = c.getContext('2d'),
    blobs = (col, ...l) => {
      g.fillStyle = col;
      for (const [x, y, a, b] of l) (g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
    };
  ((g.fillStyle = '#f3ecda'),
    g.fillRect(0, 0, 320, 240),
    (g.fillStyle = '#a9c4cf'),
    g.fillRect(14, 14, 292, 212),
    (g.fillStyle = '#5f8a94'),
    g.fillRect(14, 118, 292, 108));
  (blobs('#a8443c', [112, 222, 46, 66]),
    blobs('#d8a53c', [214, 236, 38, 56]),
    blobs('#e3b48c', [112, 116, 33, 40], [214, 156, 30, 34]),
    blobs('#5a3524', [112, 88, 38, 28], [78, 128, 11, 38], [146, 128, 11, 38], [214, 134, 33, 20]));
  (blobs('#2a1d18', [100, 114, 4, 5], [124, 114, 4, 5], [203, 156, 4, 5], [225, 156, 4, 5]),
    blobs('#fff6ea', [112, 136, 13, 6]),
    blobs('#5a2a24', [112, 136, 3, 6], [214, 174, 6, 5]),
    blobs('#c6d3d8', [214, 204, 44, 12], [264, 204, 10, 15]));
  const m = new THREE.CanvasTexture(c),
    back = new THREE.MeshLambertMaterial({ color: 0xf6f1e2 });
  m.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.128, 0.003).translate(0, 0.064, 0), [
    back,
    back,
    back,
    back,
    new THREE.MeshLambertMaterial({ map: m }),
    back,
  ]);
  ((p.rotation.x = -0.3), photo.add(p));
  const e = thing(0.24, 0.012, 0.12, 0x8d949c),
    flap = thing(0.24, 0.002, 0.05, 0x7b828b);
  (flap.position.set(0, 0.007, -0.034), envelope.add(e, flap));
}
const THINGS = {
  photo,
  envelope,
  slippers,
  roll,
  head,
  stub,
  broom,
  lamp,
  phone,
  offered,
  laid,
  bag,
  pen,
  brush,
  box,
  cup,
  whistle,
};
const HOW = {}; // how the things of props.js are held
for (const [k, { make, ...how }] of Object.entries(MAKE)) ((THINGS[k] = make()), (HOW[k] = how));
for (const o of Object.values(THINGS)) ((o.visible = false), scene.add(o), front.add(o));

// ---- the camera
const START = { from: V(0, 1.5, -5), to: V(0, 1.2, -11), fov: 40 },
  cam = { a: START, b: START, at: 0, long: 9 };
let night_ = false,
  lampFrom = V(-0.6, 0.86, 0.34),
  stands = false,
  t = 0; // stands: rows of seats behind the court, no place for a camera
const flat = v => v.setY(0).normalize();
// 'nico': close on Nico. ['sen', 'nico']: both. seven numbers: from, to, and how wide
// over: past the shoulder of whoever they are talking to
// Can these faces be seen from there? 0: yes. The more is in the way, the higher.
const ray = new THREE.Raycaster(),
  hull = new THREE.Box3();
let solid = [],
  solidOf = '';
function solids() {
  const key = place === 'hall' ? '' : place + JSON.stringify([...(ROOMS[place]?.children ?? [])].map(m => m.visible));
  if (key === solidOf) return solid;
  ((solidOf = key), (solid = []));
  if (key)
    (ROOMS[place].updateMatrixWorld(true),
      ROOMS[place].traverseVisible(
        m => m.isMesh && !m.isSkinnedMesh && !m.isInstancedMesh && !m.material.transparent && solid.push(m),
      ));
  return solid;
}
export function hidden(from, ids, mayStand = null) {
  let bad = 0;
  if (place === 'car' || place === 'bus') return 0; // in there everything is narrow, and it was set by hand
  const all = Object.values(actors).filter(a => a.on),
    room = solids();
  for (const m of room) if (m.geometry.type === 'BoxGeometry' && hull.setFromObject(m).containsPoint(from)) bad += 3;
  for (const a of all) if (a.id !== mayStand && a.aim.distanceTo(from) < 0.5) bad += 3;
  for (const id of ids) {
    const h = actors[id].aim,
      d = h.clone().sub(from),
      l = d.length();
    d.divideScalar(l);
    for (const a of all) {
      if (a.id === id || a.id === mayStand) continue;
      const c = a.aim,
        u = c.clone().sub(from).dot(d);
      if (u > 0.05 && u < l - 0.05 && from.clone().addScaledVector(d, u).distanceTo(c) < 0.2) bad += 2;
      else if (u > 0.05 && u < l - 0.05) {
        const q = from.clone().addScaledVector(d, u);
        if (q.y < c.y - 0.1 && q.y > c.y - 0.85 && Math.hypot(q.x - c.x, q.z - c.z) < 0.24) bad += 2;
      }
    }
    ray.set(from, d);
    ray.near = 0;
    ray.far = l - 0.16;
    if (room.length && ray.intersectObjects(room, false).length) bad += 2;
  }
  return bad;
}
// Behind a wall, or behind a window, is no place to stand.
function outside(from, to) {
  const d = from.clone().sub(to),
    l = d.length(),
    room = solids();
  ray.set(to, d.divideScalar(l));
  ray.near = 0.2;
  ray.far = l;
  return room.length && ray.intersectObjects(room, false).length ? 1.5 : 0;
}
// If something is in the way, whoever holds the camera takes a step to the side.
function around(a, ids, mayStand) {
  let best = a,
    least = hidden(a.from, ids, mayStand);
  if (!least) return a;
  for (const turn of [0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.4, -1.4, 1.8, -1.8, 2.4, -2.4, Math.PI])
    for (const k of [1, 0.78]) {
      const v = a.from.clone().sub(a.to),
        from = V(v.x * Math.cos(turn) + v.z * Math.sin(turn), v.y, v.z * Math.cos(turn) - v.x * Math.sin(turn))
          .multiplyScalar(k)
          .add(a.to),
        n = hidden(from, ids, mayStand) + outside(from, a.to) + Math.abs(turn) * 0.12;
      if (n < least - 0.01) ((least = n), (best = { ...a, from }));
      if (least < 0.5) return best;
    }
  return best;
}
export const seen = { log: null }; // for checking: every shot, and what is in the way
let same = '',
  said = 0;
export function shot(what, { side = 1, near = 1, over = false } = {}) {
  if (Array.isArray(what) && typeof what[0] === 'string' && what.length === 1) [what] = what;
  // whoever has left cannot be looked at: the picture stays as it is
  if ([].concat(what).some(i => typeof i === 'string' && !actors[i]?.on))
    return void console.warn(`nobody to look at: ${what}`);
  const now = JSON.stringify([what, side, near]);
  // the same person goes on talking: the camera goes on too, and after a while it comes closer
  if (now === same && typeof what === 'string') {
    if (++said % 3) return;
    near *= 0.84;
  } else said = 0;
  same = now;
  let from,
    to,
    fov = 32,
    light = null;
  if (Array.isArray(what) && typeof what[0] === 'number')
    ((from = V(...what.slice(0, 3))),
      (to = V(...what.slice(3, 6))),
      (from.x += off()),
      (to.x += off()),
      (fov = what[6] ?? 36));
  else if (Array.isArray(what)) {
    const a = actor(what[0]).aim,
      b = actor(what[1]).aim,
      m = a.clone().add(b).multiplyScalar(0.5),
      d = flat(b.clone().sub(a)),
      p = V(d.z, 0, -d.x).multiplyScalar((stands || place !== 'hall') && d.x ? -Math.sign(d.x) : side),
      far = (2.1 + a.distanceTo(b) * 0.75) * near;
    from = m.clone().addScaledVector(p, far).addScaledVector(d, -0.5);
    to = m.clone();
    from.y = m.y - 0.12;
    to.y = m.y - 0.36;
    // two who hold each other: past the shoulder of the one, to the face of the other
    if (actor(what[0]).at.do === 'hug' && actor(what[1]).at.do === 'hug')
      (from.copy(b).addScaledVector(d, 1.25).addScaledVector(p, 0.95),
        (from.y = b.y + 0.04),
        to.copy(m),
        (to.y = m.y - 0.17),
        (fov = 30));
    light = d
      .clone()
      .multiplyScalar(side * 0.85)
      .addScaledVector(p, 0.4)
      .setY(0.75);
    sharp.soft = 0.4;
  } else {
    const p = actor(what),
      h = p.aim,
      l = looked(p.at.look),
      f = p.at.sit
        ? V(Math.sin(p.at.turn), 0, Math.cos(p.at.turn))
        : l
          ? flat(l.clone().sub(h))
          : V(Math.sin(p.at.turn), 0, Math.cos(p.at.turn));
    // a room is open on one side only, and from there it is looked at
    if (!['hall', 'car', 'bus'].includes(place) && !p.at.sit && Math.abs(f.x) > 0.3) side = -Math.sign(f.x);
    const a = side * (p.at.sit ? 0.2 : 0.55),
      d = V(f.x * Math.cos(a) + f.z * Math.sin(a), 0, f.z * Math.cos(a) - f.x * Math.sin(a));
    const who = p.at.look && actors[p.at.look],
      gap = who?.on ? flat(who.aim.clone().sub(h)) && who.aim.clone().setY(0).distanceTo(h.clone().setY(0)) : 9;
    from = h.clone().addScaledVector(d, 1.75 * near);
    to = h.clone();
    from.y = h.y - 0.02;
    to.y = h.y - 0.2;
    fov = 30;
    // room in the picture on the side they look to
    const right = V(-d.z, 0, d.x).negate(),
      room = Math.sign(f.dot(right)) * (p.at.sit ? 0 : 0.17) * near;
    const across_ = who?.on ? flat(who.aim.clone().sub(h)) : f; // over the shoulder of whoever they look at, if they sit so that this shows a face
    if (over && gap < 2.4 && !who.at.sit && !/^(tired|kneel|knees)$/.test(who.at.do) && across_.dot(f) > 0.45) {
      const b = who.aim,
        across = V(across_.z, 0, -across_.x).multiplyScalar(side);
      from = b.clone().addScaledVector(across_, 1.0).addScaledVector(across, 0.66);
      from.y = Math.max(b.y, h.y) + 0.03;
      to.copy(h).addScaledVector(across, 0.1);
      to.y = h.y - 0.16;
      fov = 23;
    } else for (const v of [from, to]) v.addScaledVector(right, room);
    // light from the far side of the face, so that the near side falls into shade
    const e = -side * 0.8;
    light = V(f.x * Math.cos(e) + f.z * Math.sin(e), 0.8, f.z * Math.cos(e) - f.x * Math.sin(e));
    sharp.soft = 1;
  }
  if (place !== 'car' && place !== 'bus' && (typeof what === 'string' || typeof what[0] === 'string')) {
    const ids = [].concat(what).filter(i => actors[i]?.on),
      stands_ = over && typeof what === 'string' ? actors[what].at.look : null;
    from = around({ from, to, fov }, ids, stands_).from;
    seen.log?.push([what, hidden(from, ids, stands_), place]);
  }
  picture.near = light && place === 'hall' ? sharp : null;
  if (place === 'hall') hall.from((light ?? lampFrom).clone().normalize(), to.z);
  air.shafts.visible = !night_;
  motes.position.set(to.x, 0.2, to.z);
  cam.a = seen.now = { from, to, fov };
  cam.b = { from: from.clone().lerp(to, 0.07), to, fov };
  cam.at = t;
}
const film = {
  calm: false,
  fps: 30, // people talking: half the work, and a cooler tablet
  frame(ms, dt) {
    t += dt;
    if (place !== 'hall') (ride(dt), ROOMS[place]?.tick?.(t, view.H));
    air.shafts.children[0].material.uniforms.t.value =
      air.cone.material.uniforms.t.value =
      motes.dust.material.uniforms.t.value =
        t;
    motes.dust.material.uniforms.high.value = view.H * 2;
    for (const a of Object.values(actors)) if (a.on) a.update(t, dt || 1 / 60);
    for (const [id, o] of Object.entries(THINGS))
      if (o.visible) {
        if (Array.isArray(o.by)) {
          o.position.set(...o.by); // it stands somewhere
          o.rotation.set(o.by[4] ?? 0, o.by[3] ?? 0, 0, 'YXZ');
          continue;
        }
        const a = actors[o.by],
          how = HOW[id],
          two = how && /^(both|read|lap|film|head|sleep)$/.test(a?.at.do),
          h = a?.hands?.[a.at.racket && how ? 0 : 1];
        o.scale.setScalar(a?.on && h ? 1 : 0); // whoever has gone has taken it along
        if (!h) continue;
        if (how) {
          const front = V(Math.sin(a.at.turn), 0, Math.cos(a.at.turn));
          o.position.copy(h);
          if (two) o.position.lerp(a.hands[0], 0.5);
          else o.position.addScaledVector(V(front.z, 0, -front.x), a.at.racket ? -0.028 : 0.028); // into the palm
          // it follows the hand; while somebody drinks it is a little to the front of the mouth
          o.position.addScaledVector(front, (how.on ?? 0) + (/^drink/.test(a.at.do) ? 0.02 : 0)).y += how.up ?? 0;
          o.rotation.set(0, 0, 0, 'YXZ');
          o.rotation.y = a.at.turn;
          o.rotation.x = how.tilt ?? (/^drink/.test(a.at.do) && how.how === 'one' ? -0.9 : 0);
          continue;
        }
        o.position.copy(h);
        const turn = V(Math.sin(a.at.turn), 0, Math.cos(a.at.turn)),
          side = UP.clone().cross(turn).negate();
        if (id === 'broom') {
          // it stands on the floor, along both hands or upright in one
          const d =
            a.at.do === 'sweep'
              ? a.hands[0].clone().sub(h).normalize()
              : UP.clone().addScaledVector(side, 0.05).normalize();
          o.quaternion.setFromUnitVectors(UP, d);
          o.position.addScaledVector(d, 1.08 - h.y / d.y);
        } else if (id === 'offered')
          o.quaternion.setFromUnitVectors(
            UP,
            side.multiplyScalar(-0.9).addScaledVector(UP, 0.35).addScaledVector(turn, 0.25).normalize(),
          );
        else o.rotation.y = a.at.turn;
        if (id === 'bag') o.position.y -= 0.27;
        if (id === 'box') o.position.lerp(a.hands[0], 0.5).addScaledVector(turn, 0.08);
        if (id === 'cup') o.position.y -= 0.1;
        if (id === 'stub') o.rotation.set(1.1, a.at.turn, 0);
        if (id === 'phone' && a.at.do === 'phone') {
          // in the palm, at the ear, with the screen to the cheek
          o.rotation.set(0, a.at.turn - 1.75, -1.35);
          o.position.addScaledVector(side, -0.03).addScaledVector(turn, -0.012).y += 0.045;
          continue;
        }
        // read with both hands, or held in one
        if (id === 'phone' && /^(study|film|read|both|lap|head|sleep)$/.test(a.at.do))
          o.position.lerp(a.hands[0], 0.5).y += 0.05;
        else if (id === 'phone') o.position.addScaledVector(turn, 0.03).y += 0.03;
      }
    for (const m of (car.visible && car.lights) || (ROOMS.bus.visible && ROOMS.bus.lights) || []) {
      m.go = (m.go + dt * (mood.now === 'drive' ? 0.2 : 0)) % 1;
      if (ROOMS.bus.visible) m.position.set(m.side * 1.9, m.up, 1.6 - m.go * 7);
      else m.position.set(m.side * (1.6 + m.go * 2.4), m.up, -1.6 - (1 - m.go) * -9 - 9);
      if (ROOMS.bus.visible) m.rotation.y = -m.side * 1.1;
      m.scale.setScalar(1.5 - m.go * 0.6);
      m.material.opacity = 0.55 * Math.sin(m.go * Math.PI);
    }
    const u = Math.min(1, (t - cam.at) / cam.long),
      { from, fov } = cam.a,
      wide = view.W / view.H < 1.3 ? 1.25 : 1;
    camera.position.copy(from).lerp(cam.b.from, u);
    camera.position.x += 0.006 * Math.sin(t * 0.7); // somebody holds it
    camera.position.y += 0.005 * Math.sin(t * 0.93 + 1);
    camera.lookAt(cam.a.to);
    camera.fov = fov * wide;
    camera.updateProjectionMatrix();
    hall.update(ms / 1000, dt);
  },
};
const bare = on => {
  for (const o of [shuttle.g, shuttle.shadow, shuttle.trail]) o.visible = on;
  if (!on) for (const o of [spot, pulse, feet]) o.visible = false;
  chars.forEach((c, i) => ((c.group.visible = on), under[i].m.forEach(m => (m.visible = on))));
};
// who: {sen: {x, z, turn, do, look, racket}, ...}. where: 'hall' or 'car'
// lamp: see hall.lamp. At night there is one over whoever is there, unless told otherwise.
export async function stage(where, who, more = {}) {
  const {
    night = false,
    crowd = -1,
    hold = {},
    still = false,
    meter = false,
    lamp,
    bare: elsewhere = false,
    kind = 'school',
    tone,
  } = more;
  place = where;
  if (PLACES[where]?.x) ROOMS[where] ??= build(where, room);
  ROOMS[where]?.show?.(more);
  who = Object.fromEntries(
    Object.entries(who).map(([id, at]) => [
      id,
      { away: OUT.has(where) || (where === 'row' && id !== 'sen' && id !== 'nico'), ...here(at) },
    ]),
  );
  const calls = Object.keys(who).find(id => who[id].do === 'phone');
  if (calls && !hold.phone) more = { ...more, hold: ((hold.phone = calls), hold) };
  same = '';
  night_ = night;
  toned = tone ?? (night ? 'night' : kind === 'school' ? 'gold' : kind === 'national' ? 'arena' : 'grey');
  const T = TONES[toned];
  hall.tone(where === 'hall' ? T : null);
  HALL.uDrama.value = 1;
  HALL.uEdge.value.set(where === 'hall' ? T.edge : 0xffcf9a);
  lampFrom = V(...(lamp?.from ?? (night ? [-0.45, 1, 0.55] : [-0.8, 0.72, 0.3])));
  stands = where === 'hall' && ['national', 'college', 'world'].includes(kind);
  const all = Object.values(who),
    mid = k => all.reduce((n, a) => n + a[k], 0) / all.length;
  air.visible = motes.visible = where === 'hall';
  air.cone.visible = night;
  air.cone.position.set(lamp?.x ?? mid('x'), 0, lamp?.z ?? mid('z') - 0.4);
  for (const m of [air.shafts.children[0].material, air.cone.material])
    (m.uniforms.c.value.set(T.beam), (m.uniforms.k.value = T.k));
  motes.dust.material.uniforms.c.value.set(T.beam);
  motes.dust.material.uniforms.k.value = night ? 0.5 : 0.42;
  if (where === 'hall')
    hall.lamp({
      at: mid('z'),
      x: mid('x'),
      z: mid('z') + 0.5,
      r: night ? 8.5 : 12,
      dark: T.dark,
      from: lampFrom.toArray(),
      ...lamp,
    });
  else
    (hall.lamp(),
      (mood.now = more.white
        ? 'white'
        : more.warm
          ? 'flat'
          : LIGHT[where]
            ? more.day && LIGHT[`${where}day`]
              ? `${where}day`
              : where
            : where === 'home'
              ? 'home'
              : still
                ? 'parked'
                : 'drive'));
  hall.venue({ kind, crowd: crowd >= 0.8 && (kind === 'national' || kind === 'world') ? 1.25 : crowd, night });
  for (const [n, g] of Object.entries(ROOMS)) g.visible = n === where;
  ROOMS.home.wet.visible = !!more.rain;
  car.still = still;
  car.meter.visible = meter;
  wallOn(where === 'hall' && !elsewhere); // other halls have no four rules
  for (const a of Object.values(actors)) if (!who[a.id]) a.show(false);
  for (const [id, at] of Object.entries(who)) actor(id).place(at);
  last_ = {};
  for (const [id, o] of Object.entries(THINGS)) hold_(id, hold[id]);
  for (const [id, by] of Object.entries(hold)) if (HOW[id] && typeof by === 'string') hand(id, by);
  for (const id of Object.keys(who)) never(id);
  bare(false);
  S.mode = 'menu';
  $('menu').hidden = $('hud').hidden = true;
  S.scene = film;
  await Promise.all(Object.keys(who).map(id => actors[id].man.loaded));
}
const wooden = () => offered.children.length || offered.add(racket({ ...LOOKS.sen, ...OLD_ONE }, drawn()));
const two = () => {
  if (laid.children.length) return;
  for (const [i, who] of ['sen', 'nico'].entries()) {
    const one = racket(LOOKS[who], drawn());
    one.rotation.z = i ? -0.16 : 0.1;
    one.position.x = i ? 0.2 : -0.2;
    laid.add(one);
  }
};
export const offer = by => hold_('offered', by);
const hold_ = (id, by) => (
  id === 'offered' && by && wooden(),
  id === 'laid' && by && two(),
  (THINGS[id].visible = !!by),
  (THINGS[id].by = Array.isArray(by) ? [by[0] + off(), ...by.slice(1)] : by)
);
// Something in somebody's hands, and the hands where they belong
const SHOWS =
  /^(study|give|film|lap|post|carry|carryleft|drink|drinkleft|both|read|hold|wheel|drive|head|phone|reach|lamp|cheer|talk)$/;
let last_ = {}; // how they stood before
function hand(id, by, way) {
  hold_(id, by);
  const a = actors[by],
    how = HOW[id]?.how;
  if (!a?.on || !how || /^knee/.test(a.at.do)) return; // whoever kneels stays down
  const at = a.at,
    left = at.racket ? 'left' : '',
    want =
      way && how === 'one'
        ? 'drink' + left
        : how === 'film'
          ? 'film'
          : at.sit && how !== 'one'
            ? how === 'read'
              ? 'read'
              : 'lap'
            : how === 'both' || how === 'read'
              ? left
                ? 'carryleft'
                : how
              : /^(study|give|post|lap|carry|carryleft)$/.test(at.do) && !left
                ? at.do
                : 'carry' + left;
  if (want === at.do) return;
  last_[by] ??= at.do;
  at.do = want;
}
export const hold = (id, by) => (typeof by === 'string' && HOW[id] ? hand(id, by) : hold_(id, by));
// the thing goes, and the hand goes back
function drop(id) {
  const by = THINGS[id].by;
  hold_(id, false);
  if (typeof by !== 'string' || !last_[by] || Object.values(THINGS).some(o => o.visible && o.by === by)) return;
  if (actors[by]?.on) actors[by].at.do = last_[by];
  delete last_[by];
}
// what this line speaks of
export function things(text) {
  const n = named(text, id => !!actors[id]?.on);
  // nobody drinks for longer than one line
  for (const a of Object.values(actors))
    if (/^drink/.test(a.at?.do) && a.on) a.at.do = a.at.do.replace('drink', 'carry');
  if (!n) return;
  for (const [id, by] of Object.entries(n.things)) {
    if (!by) {
      if (by === false && THINGS[id].visible) drop(id);
      continue;
    }
    // one thing in one hand
    if (typeof by === 'string')
      for (const [k, o] of Object.entries(THINGS)) if (k !== id && HOW[k] && o.visible && o.by === by) drop(k);
    if (THINGS[id].visible && THINGS[id].by !== by) drop(id);
    typeof by === 'string' ? hand(id, by, n.way) : hold_(id, by);
  }
}
// Somebody who looks at his hand has something in it.
function never(id) {
  const at = actors[id].at,
    k = at.racket || Object.values(THINGS).some(o => o.visible && o.by === id) ? null : usual(id, at.do, place);
  if (k && (!THINGS[k].visible || !HOW[k])) hold_(k, id);
}
export const wallClock = left => ROOMS.corridor?.clock?.(left);
export const racketIn = id => (actors[id].take(true), actors[id].man.loaded);
export const move = (id, at) => {
  const a = actor(id);
  Object.assign(a.at, here(at));
  if (a.on && ('racket' in at || 'grim' in at)) a.take(!!a.at.racket); // put down or picked up; or no longer funny
  if (!at.do) return;
  delete last_[id];
  if (!SHOWS.test(at.do))
    for (const [k, o] of Object.entries(THINGS)) if (HOW[k] && o.visible && o.by === id) hold_(k, false);
  never(id);
};
export function clear() {
  picture.near = null;
  HALL.uDrama.value = 0;
  hall.tone(null);
  air.visible = motes.visible = false;
  for (const a of Object.values(actors)) a.show(false);
  for (const o of Object.values(THINGS)) o.visible = false;
  for (const g of Object.values(ROOMS)) g.visible = false;
  hall.lamp();
  hall.relight();
  bare(true);
  S.scene = null;
}
