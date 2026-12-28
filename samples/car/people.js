// Somebody sitting in the car: the players' own bodies, posed from a few points, with a face that can blink, talk and change its mind.
import * as THREE from 'three';
import { Character } from '../../src/player.js';
import { drawFace, hex, mix, INK } from '../../src/face.js';
import { sizeOf } from '../../src/heights.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0);
// an arm or a leg of two parts from a towards b, bent to the side of the pole
function bend(a, b, one, two, pole) {
  const d = b.clone().sub(a),
    len = Math.min(d.length(), one + two - 0.004);
  d.normalize();
  const along = (one * one - two * two + len * len) / (2 * len),
    side = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  side.multiplyScalar(Math.sqrt(Math.max(0, one * one - along * along)));
  return [a.clone().addScaledVector(d, along).add(side), a.clone().addScaledVector(d, len)];
}

// Night, drawn: every point is either in the light or out of it. The light is one direction, and now and then a street lamp goes by.
export const LAMP = { uLampZ: { value: 99 }, uLamp: { value: new THREE.Color(0, 0, 0) } };
function night(m, u) {
  const before = m.onBeforeCompile,
    key = m.customProgramCacheKey();
  m.onBeforeCompile = (q, r) => {
    before(q, r);
    Object.assign(q.uniforms, u, LAMP);
    q.fragmentShader = q.fragmentShader
      .replace('uniform vec3 uKey;', 'uniform vec3 uKey, uDir, uLit, uShade, uRim, uLamp; uniform float uLampZ;')
      .replace(
        'float rim = .04',
        `float on_ = smoothstep(-.03, .09, dot(normal, uDir)), far_ = (vW.z - uLampZ) * .95;
        outgoingLight = diffuseColor.rgb * (mix(uShade, uLit, on_) + uLamp * exp(-far_ * far_) * (.3 + .7 * on_));
        float rim = .04`,
      )
      .replace('vec3(.75, .92, 1.) * rim', 'uRim * rim');
  };
  m.customProgramCacheKey = () => `${key}-night`;
}

// The drawn faces come with a comic bead of sweat for some moods. Not in here.
const SWEAT = ['#bfe9ff', '#3c6d96'];
function serious(g) {
  const { fill, stroke } = CanvasRenderingContext2D.prototype;
  g.fill = (...a) => g.fillStyle !== SWEAT[0] && fill.apply(g, a);
  g.stroke = (...a) => g.strokeStyle !== SWEAT[1] && stroke.apply(g, a);
  return g;
}

export class Sitter {
  // at: {x, z}. from: where the light comes from. hands: where they rest, left first.
  constructor(scene, look, { x, from, lit, shade, hands, racket = false }) {
    this.x = x;
    this.k = look;
    this.man = new Character(scene, look);
    this.man.racket.visible = racket;
    this.size = sizeOf(look.height);
    this.from = from.clone().normalize();
    this.light = {
      uDir: { value: V() },
      uLit: { value: new THREE.Color(...lit) },
      uShade: { value: new THREE.Color(...shade) },
      uRim: { value: new THREE.Color(0.5, 0.62, 1) },
    };
    night(this.man.body.material, this.light);
    this.g = serious(this.man.body.material.map.image.getContext('2d'));
    // the face changes, so nothing of the old one may stay behind as bumps
    const bumps = this.man.body.material.normalMap,
      smooth = () => {
        const n = bumps.image.getContext('2d');
        n.fillStyle = 'rgb(128,128,255)';
        n.fillRect(512, 0, 512, 320);
        bumps.needsUpdate = true;
        this.shown = '';
      };
    smooth();
    document.fonts.load('20px "Jersey 10"').then(() => setTimeout(smooth, 60));
    this.rest = hands;
    this.reset();
  }
  reset() {
    this.mood = 'neutral';
    this.talking = false;
    this.want = {
      look: V(this.x, 1.1, 4),
      left: V(...this.rest[0]),
      right: V(...this.rest[1]),
      turn: 0,
      lean: 0,
      down: 0,
      grip: V(0, 0.6, 1),
      quick: 5,
    };
    this.now = null;
    this.t = Math.random() * 9;
    this.blink = 2;
    this.shown = '';
  }
  face(dt) {
    this.blink -= dt;
    if (this.mood === 'surprised') this.blink = Math.max(this.blink, 0.7);
    if (this.blink < -0.13) this.blink = 1.6 + Math.random() * 3.4;
    this.flap = (this.flap ?? 0) - dt;
    if (this.flap < 0) {
      this.flap = 0.07 + Math.random() * 0.07;
      this.open = this.talking ? (this.open ? 0 : 1 + ((Math.random() * 2) | 0)) : 0;
    }
    const shut = this.blink < 0,
      key = `${this.mood}${shut}${this.open}`;
    if (key === this.shown) return;
    this.shown = key;
    const { g, k } = this,
      oval = (x, y, a, b, c) => {
        g.beginPath();
        g.ellipse(x, y, a, b, 0, 0, 7);
        g.fillStyle = c;
        g.fill();
      };
    g.save();
    g.setTransform(8, 0, 0, 8, 0, 0);
    g.beginPath();
    g.rect(64, 0, 64, 40);
    g.clip();
    g.fillStyle = hex(k.skin);
    g.fillRect(64, 0, 64, 40);
    g.translate(96, 0);
    drawFace(g, k, this.mood, { wide: 1.3 });
    if (shut)
      for (const s of [-1, 1]) {
        oval(s * 7.6, 22.6, 6.4, 5, hex(k.skin));
        g.beginPath();
        g.moveTo(s * 2.9, 23);
        g.quadraticCurveTo(s * 7.6, 26.6, s * 12.4, 22.6);
        g.quadraticCurveTo(s * 7.6, 25, s * 2.9, 23);
        g.lineWidth = 0.7;
        g.strokeStyle = g.fillStyle = hex(INK);
        g.fill();
        g.stroke();
      }
    if (this.open) {
      oval(0, 35, 6.6, 2.8, hex(k.skin));
      oval(0, 35, 3.1, this.open === 1 ? 1.1 : 2, '#641828');
      oval(0, 35 + (this.open === 1 ? 0.6 : 1.1), 2, 0.7, '#e0707c');
      g.beginPath();
      g.ellipse(0, 36.6 + this.open * 0.5, 2, 0.3, 0, 0, Math.PI);
      g.fillStyle = hex(mix(k.skin, 0x4a1030, 0.4), 0.6);
      g.fill();
    }
    g.restore();
    this.man.body.material.map.needsUpdate = true;
  }
  update(dt, camera, shake = 0) {
    this.t += dt;
    this.face(dt);
    const w = this.want,
      n = (this.now ??= {
        ...w,
        look: w.look.clone(),
        left: w.left.clone(),
        right: w.right.clone(),
        grip: w.grip.clone(),
      }),
      k = 1 - Math.exp(-dt * w.quick);
    for (const p of ['look', 'left', 'right', 'grip']) n[p].lerp(w[p], k);
    for (const p of ['turn', 'lean', 'down']) n[p] += (w[p] - n[p]) * k;
    const { t, size } = this,
      breath = Math.sin(t * 1.5) * 0.005,
      fwd = V(Math.sin(n.turn), 0, Math.cos(n.turn)),
      right = V(-Math.cos(n.turn), 0, Math.sin(n.turn)),
      bump = Math.sin(t * 23) * 0.003 * shake,
      hip = V(this.x, 0.53 + bump, -0.03),
      chest = V(this.x + fwd.x * n.lean, 0.9 + breath + bump * 1.5, -0.08 + n.lean),
      head = chest
        .clone()
        .add(V(Math.sin(t * 0.7) * 0.004, 0.3 - n.down * 0.03, 0.05 + n.down * 0.05 + Math.sin(t * 0.9) * 0.003)),
      side = V(-1, 0, 0),
      hips = [-1, 1].map(s => hip.clone().addScaledVector(side, s * 0.09)),
      feet = [-1, 1].map(s => V(this.x - s * 0.13, 0.2, 0.78)),
      knees = hips.map((h, i) => bend(h, feet[i], 0.42, 0.42, V(0, 1, 0.2))[0]),
      shoulders = [-1, 1].map(s => chest.clone().addScaledVector(right, s * 0.2)),
      arms = [n.left, n.right].map((h, i) =>
        bend(
          shoulders[i],
          h,
          0.29,
          0.3,
          right
            .clone()
            .multiplyScalar(i ? 0.5 : -0.5)
            .addScaledVector(UP, -0.9),
        ),
      );
    // the body is grown from the floor of the world: bring its hips back to the seat, and the hands to what they hold
    const seat = p => hip.clone().divideScalar(size).add(p).sub(hip),
      hold = p => p.clone().divideScalar(size).lerp(seat(p), 0.15);
    this.man.update({
      size,
      fwd,
      hipFwd: V(0, 0, 1),
      hip: seat(hip),
      chest: seat(chest),
      head: seat(head),
      hips: hips.map(seat),
      shoulders: shoulders.map(seat),
      knees: knees.map(seat),
      feet: feet.map(seat),
      elbows: arms.map(a => seat(a[0])),
      hands: arms.map(a => hold(a[1])),
      toes: [V(0, 0, 1), V(0, 0, 1)],
      racket: n.grip.clone().normalize(),
      look: n.look.clone().divideScalar(size),
    });
    this.light.uDir.value.copy(this.from).transformDirection(camera.matrixWorldInverse);
  }
}

// Only the eyes, cut across the screen as a comic would. Drawn from the lines themselves, so they are sharp at any size.
export function eyes(canvas, k, mood, tint) {
  const w = (canvas.width = canvas.clientWidth * Math.min(2, devicePixelRatio)),
    h = (canvas.height = canvas.clientHeight * Math.min(2, devicePixelRatio)),
    g = serious(canvas.getContext('2d')),
    s = Math.max(w / 56, h / 13);
  g.fillStyle = hex(k.skin);
  g.fillRect(0, 0, w, h);
  g.save();
  g.translate(w / 2, h / 2);
  g.scale(s, s);
  g.translate(0, -21);
  // hair at the temples
  g.fillStyle = hex(k.hair);
  for (const d of [-1, 1]) {
    g.beginPath();
    g.moveTo(d * 40, 0);
    g.lineTo(d * 15, 0);
    g.quadraticCurveTo(d * 21, 18, d * 17.5, 34);
    g.lineTo(d * 40, 40);
    g.fill();
  }
  drawFace(g, k, mood, {});
  g.restore();
  g.globalCompositeOperation = 'multiply';
  const f = g.createLinearGradient(0, 0, w, 0);
  f.addColorStop(0, tint[0]);
  f.addColorStop(0.47, tint[0]);
  f.addColorStop(0.53, tint[1]);
  f.addColorStop(1, tint[1]);
  g.fillStyle = f;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over';
}
