// The body on screen: a drawn person (people/figure.js) moved by the joints that makePose works out.
// Every bone is placed straight in the world, so hands, feet and racket are exactly where the match says they are.
import * as THREE from 'three';
import { assemble, solid } from './people/figure.js';
import { ALL, B, BONES, Rest, atRest, fistAt } from './people/bones.js';
import { OUTLINE, drawn } from './people/draw.js';
import { HEAD, racketShape, stringShape } from './people/gear.js';
import { MIRRORED } from './picture.js';

export { OUTLINE };
export { ready } from './people/figure.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0);
// How far apart the shoulders are, for each build. Only ever for show.
const SHOULDER = { slim: 0.93, athletic: 0.98, strong: 1.05 },
  buildOf = k => ({
    shoulder: (SHOULDER[k.build] ?? SHOULDER.athletic) * (k.woman ? 0.88 : 1),
    hand: 1,
    // The poses leave 38 cm between hip and chest, for the old figures with their long legs and big heads. These people have a back of full length:
    // the hips are drawn this much lower along it and the shoulders this much higher. Head, elbows, hands, racket, knees and feet stay where they are.
    low: k.woman ? 0.07 : 0.065,
    high: 0.015,
    tuck: 0.16, // the pelvis upright under the back, not tipped forward
  });

// A mark painted on the strings, the way clubs do it: drawn in a square of 100, the tip of the racket at the top.
const MARKS = {
  moon: g => (g.arc(50, 50, 22, 0.35, 5.35), g.arc(57.5, 44.5, 16.5, 5.05, 0.67, true)),
  feather: g => {
    g.moveTo(35, 76);
    g.quadraticCurveTo(30, 40, 66, 22);
    g.quadraticCurveTo(70, 55, 41, 66);
    g.lineTo(36, 78);
  },
  wave: g => {
    for (const y of [36, 50, 64]) {
      g.moveTo(26, y);
      g.bezierCurveTo(36, y - 13, 42, y + 11, 52, y);
      g.bezierCurveTo(60, y - 10, 66, y + 9, 75, y - 2);
      g.lineTo(75, y + 3);
      g.bezierCurveTo(66, y + 15, 60, y - 4, 52, y + 6);
      g.bezierCurveTo(42, y + 17, 36, y - 7, 26, y + 5);
    }
  },
  blossom: g => {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2,
        at = (r, w) => [50 + Math.cos(a + w) * r, 50 + Math.sin(a + w) * r];
      g.moveTo(...at(5, 0));
      g.quadraticCurveTo(...at(22, -0.75), ...at(25, -0.14));
      g.lineTo(...at(21, 0));
      g.lineTo(...at(25, 0.14));
      g.quadraticCurveTo(...at(22, 0.75), ...at(5, 0));
    }
  },
  crane: g => {
    g.moveTo(50, 72);
    g.quadraticCurveTo(45, 50, 22, 32);
    g.quadraticCurveTo(44, 34, 50, 50);
    g.quadraticCurveTo(56, 34, 78, 32);
    g.quadraticCurveTo(55, 50, 50, 72);
  },
};
const strings = new Map(); // by colour and mark
export function racket(k, paint) {
  const m = new THREE.Mesh(solid(racketShape(k)), paint);
  m.castShadow = true;
  const colour = k.strings ?? 0xf3eee0,
    mark = MARKS[k.stringMark],
    key = `${colour} ${mark ? `${k.stringMark} ${k.racket?.[1]}` : ''}`;
  if (!strings.has(key)) {
    const e = document.createElement('canvas');
    e.width = e.height = 512;
    const g = e.getContext('2d');
    const [r, gr, b] = [colour >> 16, (colour >> 8) & 255, colour & 255];
    g.fillStyle = `rgb(${r} ${gr} ${b} / 0.07)`;
    g.fillRect(0, 0, 512, 512);
    g.fillStyle = `rgb(${r} ${gr} ${b} / 0.8)`;
    for (let i = 11; i < 512; i += 23.3) {
      g.fillRect(i, 0, 3.4, 512);
      g.fillRect(0, i, 512, 3.4);
    }
    if (mark) {
      const own = `#${(k.racket?.[1] ?? colour).toString(16).padStart(6, '0')}`;
      g.scale(5.12, 5.12);
      g.beginPath();
      mark(g);
      g.fillStyle = `${own}66`;
      g.fill();
      g.globalCompositeOperation = 'source-atop'; // the paint is on the strings, hardly between them
      g.fillStyle = own;
      g.fill();
    }
    const map = new THREE.CanvasTexture(e);
    map.anisotropy = 4;
    map.colorSpace = THREE.SRGBColorSpace;
    const paint = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    paint.userData.shared = true;
    strings.set(key, paint);
  }
  const { p, u, f } = stringShape(k),
    sheet = new THREE.BufferGeometry();
  sheet.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  sheet.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  sheet.setIndex(f);
  m.add(new THREE.Mesh(sheet, strings.get(key)));
  const ink = new THREE.Mesh(m.geometry, OUTLINE);
  ink.userData.ink = true;
  m.add(ink);
  return m;
}

const X = V(),
  Y = V(),
  Z = V(),
  M = new THREE.Matrix4(),
  BACK = new THREE.Matrix4(),
  T1 = V(),
  T2 = V(),
  Q = new THREE.Quaternion(),
  Q2 = new THREE.Quaternion();
const HEAD_SIZE = 1.09; // heads a little larger than life, as they are drawn

// Where the 21 bones rest in this body: it is posed as it was made, by the very same rules as in the match.
function rests(file, k, empty) {
  if (file.rests?.[k.hand + empty]) return file.rests[k.hand + empty];
  const J = file.joints,
    q = atRest(J),
    by = lefty => {
      const s = Object.create(Character.prototype);
      Object.assign(s, {
        bones: ALL.map(() => new THREE.Bone()),
        group: new THREE.Group(),
        racket: new THREE.Group(),
        refs: [V(0, 0, 1), V(0, 0, 1)],
        grip: V(),
        swing: V(0, -0.952, -0.305),
        face: new THREE.Object3D(),
        size: { shoulder: 1, hand: 1, low: 0, high: 0, tuck: 0 },
      });
      s.update({ ...q, lefty });
      return s.bones.map(b => b.matrixWorld);
    },
    left = k.hand === 'left',
    m = by(!left).slice(0, BONES.length); // the free hand of one is the racket hand of the other
  m[B.LeftHand] = by(false)[B.LeftHand];
  m[B.RightHand] = by(true)[B.RightHand];
  // heads are drawn a little larger still, growing from the chin upwards
  m[B.Head] = m[B.Head].clone().scale(V(1, 1, 1).divideScalar(1.12));
  if (!empty) m[left ? B.LeftHand : B.RightHand] = fistAt(file.grip[left ? 'L' : 'R'], left ? 1 : -1);
  return ((file.rests ??= {})[k.hand + empty] = m);
}

// Somebody who is built again in other clothes stays on screen as they were until the new ones are there.
let leaving = null;
export class Character {
  // more: { mood: a face for a picture, fine: painted for close by, empty: true for somebody without a racket in the hand }
  constructor(scene, k, more = {}) {
    this.k = k;
    this.size = buildOf(k);
    this.tall = 1;
    this.empty = !!more.empty;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.bones = ALL.map(name => Object.assign(new THREE.Bone(), { name, matrixAutoUpdate: false, matrixWorldAutoUpdate: false })); // prettier-ignore
    const m = (this.body = new THREE.SkinnedMesh(new THREE.BufferGeometry(), drawn({ skin: k.skin })));
    m.bind(
      new THREE.Skeleton(
        this.bones,
        ALL.map(() => new THREE.Matrix4()),
      ),
      new THREE.Matrix4(),
    );
    m.castShadow = true;
    m.frustumCulled = false;
    // Ink round the whole figure: the same body a little fatter, seen from the inside.
    const ink = (this.ink = new THREE.SkinnedMesh(m.geometry, OUTLINE));
    ink.bind(m.skeleton, m.bindMatrix);
    ink.frustumCulled = false;
    this.racket = racket(k, m.material);
    // all of it appears at once, when all of it is there
    this.whole = new THREE.Group();
    this.whole.visible = false;
    this.whole.add(m, ink, this.racket);
    this.group.add(this.whole);
    this.group.traverse(o => {
      if (o.material === OUTLINE) return;
      o.layers.enable(MIRRORED);
      if (o.isMesh && o.material.lights) o.receiveShadow = true;
    });
    this.refs = [V(0, 0, 1), V(0, 0, 1)];
    this.grip = V();
    this.swing = V(0, -1, 0);
    this.face = new THREE.Object3D();
    const parts = assemble(k, more);
    if (parts instanceof Promise && leaving?.scene === scene && leaving.k.name === k.name && leaving.whole.visible) {
      this.before = leaving;
      scene.add(leaving.group);
    }
    leaving = null;
    this.scene = scene;
    if (parts instanceof Promise)
      this.loaded = parts.then(p => this.show(p)).catch(e => console.warn('a player could not be shown:', e));
    else this.show(parts);
    this.loaded ??= Promise.resolve();
  }
  show({ geometry, paint, print, body }) {
    if (this.gone) return [geometry, paint, print].forEach(x => x?.dispose());
    this.body.geometry.dispose();
    this.body.geometry = this.ink.geometry = geometry;
    this.sheets = [paint, print].filter(Boolean);
    const u = this.body.material.uniforms;
    u.uPaint.value = paint;
    u.uChin.value = body.at.chin;
    if (print) u.uPrint.value = print;
    this.rest = new Rest(body.joints, rests(body, this.k, this.empty), body.knot);
    this.body.skeleton.boneInverses = this.rest.back;
    if (this.posed) this.update(this.posed);
    this.whole.visible = true;
    this.before?.free();
    this.before = null;
  }
  dispose() {
    this.gone = true;
    const mine = [this, this.before].filter(Boolean);
    for (const c of mine) c.group.removeFromParent();
    this.before = null;
    leaving = mine.find(c => c.whole.visible) ?? null;
    // the next one is built at once, if there is one; whoever is not kept until then goes
    queueMicrotask(() => {
      leaving = null;
      for (const c of mine) if (!c.group.parent) c.free();
    });
  }
  free() {
    this.group.removeFromParent();
    this.group.traverse(o => {
      o.geometry?.dispose();
      if (o.material && !o.material.userData.shared) o.material.dispose();
    });
    for (const t of this.sheets ?? []) t.dispose();
    this.body.skeleton.dispose();
  }
  // Put a bone in the world: where its joint is, and where the model's own x, y and z axes now point.
  put(name, at, x, y, z, sx = 1, sy = 1, sz = 1) {
    const b = this.bones[B[name]];
    const k = this.tall;
    M.makeBasis(x, y, z)
      .scale(T2.set(sx * k, sy * k, sz * k))
      .setPosition(at.x * k, at.y * k, at.z * k);
    b.matrixWorld.copy(M);
  }
  update(q) {
    if (this.whole && !this.rest) {
      this.posed = q;
      this.before?.update(q);
    }
    // a pose is for a body of medium height: see `scaled` in character.js
    this.tall = q.size ?? 1;
    this.group.scale.setScalar(this.tall);
    const BIG = HEAD_SIZE / this.tall ** 0.6, // heads grow less than the rest
      size = this.size,
      right = UP.clone().cross(q.fwd).negate().normalize(),
      hipRight = UP.clone().cross(q.hipFwd).negate().normalize(),
      su = q.chest.clone().sub(q.hip),
      bent = su.length() || 1,
      back = bent + size.low + size.high;
    su.divideScalar(bent);
    const hip = q.hip.clone().addScaledVector(su, -size.low),
      chest = q.chest.clone().addScaledVector(su, size.high);
    const square = (y, r) => {
      // axes with y along the bone and -x to the player's right
      Y.copy(y);
      X.copy(r).negate().addScaledVector(Y, r.dot(Y)).normalize();
      Z.crossVectors(X, Y);
    };
    square(UP.clone().lerp(su, 0.35).addScaledVector(q.hipFwd, -size.tuck).normalize(), hipRight);
    this.put('Hips', hip.clone().addScaledVector(UP, 0.03), X, Y, Z);
    square(su, right);
    this.put('Spine', hip.clone().addScaledVector(su, 0.05), X, Y, Z, 1, (back - 0.05) / 0.45, 1);
    // Head, and the neck between. The poses keep the head straight above the chest however far the back leans, which would leave all of the bend to the neck:
    // here the neck goes on in the line of the back for most of the way, and only the face is lifted to watch.
    const F = this.face,
      reach = q.head.clone().sub(q.chest),
      bend0 = reach.angleTo(su),
      head = q.head.clone();
    if (bend0 > 0.01) {
      Q.setFromAxisAngle(T1.crossVectors(reach, su).normalize(), bend0 - 0.42 * Math.tanh((bend0 * 0.45) / 0.42));
      head.copy(q.chest).add(reach.applyQuaternion(Q));
    }
    const look = q.look.clone().sub(head),
      l = Math.hypot(look.x, look.z);
    // Eyes do half of the watching: the head turns and nods only part of the way, and stays between the shoulders.
    {
      const yaw0 = Math.atan2(q.fwd.x, q.fwd.z),
        off = Math.atan2(look.x, look.z) - yaw0,
        yaw = yaw0 + 1.1 * Math.tanh((Math.atan2(Math.sin(off), Math.cos(off)) * 0.85) / 1.1),
        up = Math.atan2(look.y, l || 0.01),
        nod = up > 0 ? 0.7 * Math.tanh((up * 0.75) / 0.7) : 0.4 * Math.tanh((up * 0.6) / 0.4);
      look.set(Math.sin(yaw) * Math.cos(nod), Math.sin(nod), Math.cos(yaw) * Math.cos(nod));
    }
    F.position.copy(head);
    F.lookAt(head.clone().add(look));
    const hx = V(1, 0, 0).applyQuaternion(F.quaternion),
      hy = V(0, 1, 0).applyQuaternion(F.quaternion),
      hz = V(0, 0, 1).applyQuaternion(F.quaternion),
      chin = head.clone().addScaledVector(hy, -0.1).addScaledVector(UP, -0.1),
      root = chest.clone().addScaledVector(su, 0.06),
      rise = head.clone().addScaledVector(hy, -0.075).addScaledVector(hz, -0.03).sub(root),
      high = rise.length() || 0.07;
    square(rise.divideScalar(high), right);
    this.put('Neck', root, X, Y, Z, 1, high / 0.1, 1);
    this.put('Head', chin, hx, hy, hz, BIG, BIG, BIG);
    {
      // ponytail: a real swing, the tip lags behind the root
      const at = chin
          .clone()
          .addScaledVector(hy, 0.25 * BIG)
          .addScaledVector(hz, -0.145 * BIG),
        v = at.clone().sub(this.knot ?? at);
      if (v.length() > 0.4) v.set(0, 0, 0);
      this.knot = at.clone();
      (this.sway ??= V()).lerp(v, 0.16);
      this.swing.lerp(V(0, -1, 0).addScaledVector(hz, -0.32).addScaledVector(this.sway, -14), 0.17);
      if (this.swing.lengthSq() < 0.01) this.swing.set(0, -1, 0);
      const rest = V(0, -0.952, -0.305).applyQuaternion(F.quaternion);
      Q.setFromUnitVectors(rest, T1.copy(this.swing).normalize()).multiply(F.quaternion);
      this.put(
        'Ponytail',
        at,
        X.set(1, 0, 0).applyQuaternion(Q),
        Y.set(0, 1, 0).applyQuaternion(Q),
        Z.set(0, 0, 1).applyQuaternion(Q),
        BIG,
        BIG,
        BIG,
      );
    }
    for (const i of [0, 1]) {
      const S = i ? 'Right' : 'Left',
        s = i ? -1 : 1;
      // legs
      const toe = q.toes[i],
        a = q.pitch?.[i] ?? 0,
        cs = Math.cos(a),
        sn = Math.sin(a),
        fy = V(toe.x * sn, cs, toe.z * sn),
        fz = V(toe.x * cs, -sn, toe.z * cs),
        fx = V().crossVectors(fy, fz),
        ankle = q.feet[i].clone().addScaledVector(fy, 0.019).addScaledVector(fz, 0.012),
        top = q.hips[i].clone().addScaledVector(su, -size.low),
        thigh = q.knees[i].clone().sub(top),
        tl = thigh.length() || 1,
        shin = ankle.clone().sub(q.knees[i]),
        sl = shin.length() || 1;
      thigh.divideScalar(tl);
      shin.divideScalar(sl);
      square(thigh.clone().negate(), hipRight);
      const kx = X.clone(),
        kz = Z.clone();
      this.put(S + 'UpLeg', top, X, Y, Z, 1, tl / 0.42, 1);
      Q.setFromUnitVectors(thigh, shin);
      {
        // the knee: half the turn, and thicker front to back the further it bends
        Q2.identity().slerp(Q, 0.5);
        const wide = Math.min(1.22, 1 / Math.max(0.5, Q2.w * Q2.w * 2 - 1));
        this.put(
          S + 'Knee',
          q.knees[i],
          X.applyQuaternion(Q2),
          Y.applyQuaternion(Q2),
          Z.applyQuaternion(Q2),
          1,
          1.1,
          wide,
        );
      }
      (kx.applyQuaternion(Q), kz.applyQuaternion(Q));
      this.put(S + 'Leg', q.knees[i], kx, shin.clone().negate(), kz, 1, sl / 0.42, 1);
      this.put(S + 'Foot', ankle, fx, fy, fz, 0.86, 0.9, 0.92);
      // arms: the twist is carried along from frame to frame, so it turns and never jumps
      const E = q.elbows[i],
        h = q.hands[i],
        ref = this.refs[i],
        arm = q.shoulders[i]
          .clone()
          .lerp(q.chest, 1 - size.shoulder)
          .addScaledVector(su, size.high), // how broad they are across the shoulders
        up = E.clone().sub(arm),
        ul = up.length() || 1,
        fore = h.clone().sub(E),
        fl = fore.length() || 1;
      up.divideScalar(ul);
      fore.divideScalar(fl);
      ref.lerp(q.fwd, 0.04).addScaledVector(up, -ref.dot(up));
      if (ref.lengthSq() < 0.02) ref.copy(q.fwd).addScaledVector(right, 0.3).addScaledVector(up, -ref.dot(up));
      ref.normalize();
      const ax = up.clone().multiplyScalar(s);
      const thin = 1 - 0.13 * (q.calm?.[i] ?? 0);
      this.put(S + 'Arm', arm, ax, V().crossVectors(ref, ax), ref, ul / 0.28, thin, thin);
      Q2.setFromUnitVectors(up, fore);
      const fr = ref.clone().applyQuaternion(Q2),
        bx = fore.clone().multiplyScalar(s),
        wrist = h.clone().addScaledVector(fore, -0.055);
      this.put(S + 'ForeArm', E, bx, V().crossVectors(fr, bx), fr, Math.max(0.1, fl - 0.055) / 0.28);
      {
        const half = Q.identity().slerp(Q2, 0.5),
          wide = Math.min(1.15, 1 / Math.max(0.5, half.w * half.w * 2 - 1)),
          y = V().crossVectors(ref, ax).applyQuaternion(half);
        this.put(S + 'Elbow', E, ax.applyQuaternion(half), y, T1.copy(ref).applyQuaternion(half), 1, wide, wide);
      }
      if (!this.empty && i === (q.lefty ? 0 : 1)) {
        // the fist closes round the handle
        const y = q.racket.clone().normalize(),
          x = bx.clone().addScaledVector(y, -bx.dot(y)),
          w = x.length();
        if (this.grip.lengthSq() < 0.1) this.grip.copy(w > 0.1 ? x : right).normalize();
        this.grip.lerp(x, w > 0.15 ? 0.5 : 0).addScaledVector(y, -this.grip.dot(y));
        if (this.grip.lengthSq() < 0.01) this.grip.copy(right).negate().addScaledVector(y, right.dot(y));
        this.grip.normalize();
        const z = V().crossVectors(this.grip, y);
        this.put(
          S + 'Hand',
          h.clone().addScaledVector(this.grip, -0.055 * s),
          this.grip,
          y,
          z,
          size.hand,
          size.hand,
          size.hand,
        );
        this.racket.position.copy(h);
        // the strings face where the pose says, or else where the chest does; with the handle pointing that way they stay as they were
        const to = V()
          .crossVectors(q.strings ?? q.fwd, y)
          .negate();
        if (to.lengthSq() < 0.02) to.copy(this.across ?? right);
        (this.across ??= V()).copy(to);
        square(y, to);
        this.racket.quaternion.setFromRotationMatrix(BACK.makeBasis(X, Y, Z));
      } else {
        if (q.fingers) {
          // a hand that rests on something is not simply the end of the forearm
          bx.copy(q.fingers[i]).multiplyScalar(s);
          fr.copy(q.thumbs[i]).addScaledVector(bx, -q.thumbs[i].dot(bx)).normalize();
        }
        this.put(S + 'Hand', wrist, bx, V().crossVectors(fr, bx), fr, size.hand, size.hand, size.hand);
      }
    }
    this.rest?.settle(this.bones, this.tall, q.calm);
  }
}
