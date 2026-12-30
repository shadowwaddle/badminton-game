// People who are not playing: they stand on one leg more than on the other, their arms hang from the shoulder, and hands rest on something.
// Told as joints for Character.update. Everything about an arm is measured from the chest as [outward, up, forward]:
// h: the hand, e: where the elbow points, f: where the fingers point, t: where the thumb points.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0),
  UPPER = 0.288,
  FORE = 0.3,
  LEG = 0.42,
  LOW = 0.065; // Character draws the hips this much lower
export function bend(a, b, one, two, pole) {
  const d = b.clone().sub(a),
    len = Math.min(d.length(), one + two - 0.002);
  d.normalize();
  const along = (one * one - two * two + len * len) / (2 * len),
    side = pole.clone().addScaledVector(d, -pole.dot(d));
  side.normalize().multiplyScalar(Math.sqrt(Math.max(0, one * one - along * along)));
  return [a.clone().addScaledVector(d, along).add(side), a.clone().addScaledVector(d, len)];
}
const arm = (h, e, f, t) => ({ h, e, f, t }),
  HANG = arm([0.235, -0.562, 0.05], [0.3, 0, -1], [-0.04, -1, 0.16], [-0.5, 0.1, 1]),
  POCKET = arm([0.185, -0.485, 0.05], [0.75, 0, -1], [-0.3, -1, 0.3], [-0.5, 0.2, 1]),
  HIP = arm([0.165, -0.31, 0.05], [1, -0.1, -0.75], [-0.75, -0.5, 0.55], [-0.2, 0.75, -0.5]),
  // hang: 1 is a head that hangs down until they speak. lean: how far the back leans forward, in radians. sink: how much lower the hips are. back: how far behind the feet. nod: how much the head hangs
  P = (left, right, more) => ({ left, right, racket: [0.1, -0.66, 0.75], lean: 0.03, sink: 0.012, back: 0, nod: 0, hang: 0, breath: 1, free: 1, kneel: 0, ...more }); // prettier-ignore
export const POSES = {
  idle: P(HANG, HANG),
  pockets: P(POCKET, POCKET, { lean: 0.0, nod: 0.03 }),
  behind: P(
    arm([0.0, -0.44, -0.165], [1, 0, -0.35], [-1, -0.5, 0.1], [0, 0.8, -0.6]),
    arm([-0.02, -0.4, -0.185], [1, 0, -0.35], [-1, -0.5, 0.1], [0, 0.8, -0.6]),
    { lean: -0.02, free: 0.4 },
  ),
  cross: P(
    arm([-0.1, -0.215, 0.1], [0.3, -1, -0.1], [-1, 0.1, -0.1], [0, 1, 0.3]),
    arm([-0.115, -0.165, 0.2], [0.3, -1, -0.05], [-1, 0.32, -0.4], [0.3, 1, 0.3]),
    { lean: -0.02 },
  ),
  hips: P(HANG, HIP),
  talk: P(HANG, arm([0.225, -0.27, 0.27], [0.35, -0.5, -1], [-0.1, 0.2, 1], [0.35, 1, 0]), { chat: 1 }),
  give: P(HANG, arm([0.13, -0.2, 0.44], [0.4, -1, -0.3], [-0.1, 0.05, 1], [0.8, 0.7, 0]), {
    lean: 0.09,
    racket: [-0.75, 0.62, 0.2],
  }),
  // a handshake after a match: with the left hand, because the racket is in the right one
  shake: P(arm([-0.02, -0.215, 0.315], [0.5, -1, -0.3], [-0.12, 0.05, 1], [0.1, 1, 0]), HANG, { lean: 0.05 }),
  hold: P(HANG, arm([0.245, -0.55, 0.07], [0.3, 0, -1], HANG.f, HANG.t)),
  // something in the hand: carried in front, or at the mouth. With a racket in the right hand it is the left one
  carry: P(HANG, arm([0.16, -0.31, 0.29], [0.4, -0.9, -0.5], [-0.35, 0.15, 1], [-0.1, 1, 0])),
  drink: P(HANG, arm([0.06, 0.11, 0.25], [0.7, -0.8, 0], [-0.6, 0.5, 0.2], [0, 0.7, -0.7]), { lean: -0.02 }),
  carryleft: P(arm([0.16, -0.31, 0.29], [0.4, -0.9, -0.5], [-0.35, 0.15, 1], [-0.1, 1, 0]), {
    ...HANG,
    h: [0.25, -0.55, 0.07],
  }),
  drinkleft: P(
    arm([0.06, 0.11, 0.25], [0.7, -0.8, 0], [-0.6, 0.5, 0.2], [0, 0.7, -0.7]),
    { ...HANG, h: [0.25, -0.55, 0.07] },
    { lean: -0.02 },
  ),
  // both hands in front, under something flat
  both: P(
    arm([0.13, -0.33, 0.33], [0.6, -0.8, -0.4], [-0.3, 0.05, 1], [-0.2, 1, 0]),
    arm([0.13, -0.33, 0.33], [0.6, -0.8, -0.4], [-0.3, 0.05, 1], [-0.2, 1, 0]),
  ),
  // a newspaper, held open
  read: P(
    arm([0.13, -0.2, 0.33], [0.7, -0.9, -0.2], [-0.2, 0.5, 0.9], [-0.6, 0.6, 0.2]),
    arm([0.13, -0.2, 0.33], [0.7, -0.9, -0.2], [-0.2, 0.5, 0.9], [-0.6, 0.6, 0.2]),
    { nod: 0.1 },
  ),
  shoulder: P(POCKET, arm([0.215, -0.12, 0.2], [0.4, -1, -0.15], [0, 1, 0], [-1, 0, 0]), {
    racket: [-0.14, 0.72, -0.68],
    lean: -0.02,
  }),
  study: P(
    arm([0.16, -0.27, 0.27], [0.4, -1, -0.3], [-0.6, 0.1, 0.8], [-0.7, 0.6, 0.4]),
    arm([0.2, -0.33, 0.2], [0.4, -0.8, -0.8], [-1, 0, 0.4], [0, 1, 0]),
    { racket: [-0.94, 0.18, 0.28], nod: 0.1 },
  ),
  film: P(
    arm([0.055, -0.03, 0.33], [0.3, -1, -0.1], [-0.35, 1, 0.1], [-0.4, 0.3, -1]),
    arm([0.055, -0.03, 0.33], [0.3, -1, -0.1], [-0.35, 1, 0.1], [-0.4, 0.3, -1]),
  ),
  lamp: P(HANG, arm([0.3, 0.2, 0.38], [0.6, -0.8, 0], [-0.1, 1, 0.3], [-1, 0, 0])),
  // one hand on something that stands on the floor
  post: P(HANG, arm([0.27, -0.19, 0.28], [0.5, -1, -0.3], [-0.6, 0.2, 0.7], [-0.5, 1, 0])),
  cheer: P(HANG, arm([0.25, 0.47, 0.06], [1, -0.4, 0.2], [-0.1, 1, 0.05], [-1, 0, -0.3]), {
    racket: [0.25, 0.95, 0.1],
    lean: -0.06,
  }),
  sweep: P(
    arm([-0.03, -0.12, 0.27], [0.5, -0.8, -0.2], [-1, 0.1, 0.2], [0, 1, 0]),
    arm([0.04, -0.4, 0.33], [0.5, -0.4, -1], [-0.8, -0.2, 0.7], [0, 1, 0]),
    { lean: 0.16, nod: 0.08, broom: 1 },
  ),
  // hands on the knees
  tired: P(
    arm([0.15, -0.51, 0.0], [0.7, 0.1, -0.7], [-0.25, -0.8, 0.5], [-1, 0, 0.3]),
    arm([0.17, -0.5, 0.0], [0.7, 0.1, -0.7], [-0.25, -0.8, 0.5], [-1, 0, 0.3]),
    { racket: [0.3, -0.5, 0.8], lean: 0.82, sink: 0.1, back: 0.17, hang: 1, breath: 2.6, free: 0 },
  ),
  // out of breath, but on their feet
  worn: P(HANG, { ...HANG, h: [0.25, -0.55, 0.07] }, { lean: 0.12, nod: 0.06, breath: 2.3 }),
  wheel: P(
    arm([0.145, 0.09, 0.468], [0.35, -1, 0], [-0.05, 0.75, 0.6], [-1, 0.3, 0]),
    arm([0.145, 0.09, 0.468], [0.35, -1, 0], [-0.05, 0.75, 0.6], [-1, 0.3, 0]),
  ),
  // one hand is enough
  drive: P(
    arm([0.145, 0.09, 0.468], [0.35, -1, 0], [-0.05, 0.75, 0.6], [-1, 0.3, 0]),
    arm([0.13, -0.33, 0.3], [0.5, -0.3, -1], [-0.2, -0.3, 1], [-1, 0.2, 0]),
    { lean: -0.06 },
  ),
  lap: P(
    arm([0.075, -0.3, 0.27], [0.5, -0.4, -1], [-0.8, -0.1, 0.6], [-0.2, 0.9, 0.3]),
    arm([0.075, -0.3, 0.27], [0.5, -0.4, -1], [-0.8, -0.1, 0.6], [-0.2, 0.9, 0.3]),
    { racket: [-0.85, 0.5, 0.3], lean: -0.02, nod: 0.04 },
  ),
  reach: P(
    arm([0.145, 0.09, 0.468], [0.35, -1, 0], [-0.05, 0.75, 0.6], [-1, 0.3, 0]),
    arm([0.4, -0.02, 0.36], [0.3, -1, -0.3], [0.8, -0.35, 0.5], [-0.3, 0.6, 0.6]),
  ),
  // on the floor, holding on to somebody who stands
  kneel: P(
    arm([0.12, 0.05, 0.4], [0.6, -1, -0.2], [-0.15, 0.55, 0.9], [-0.6, 0.6, 0]),
    arm([0.13, 0.02, 0.41], [0.6, -1, -0.2], [-0.15, 0.55, 0.9], [-0.6, 0.6, 0]),
    { kneel: 1, lean: 0.1, free: 0, breath: 1.6 },
  ),
  // the same, with nobody to hold on to: the hands lie on the thighs
  knees: P(
    arm([0.15, -0.5, 0.12], [0.6, 0.1, -1], [-0.25, -0.9, 0.35], [-1, 0, 0.3]),
    arm([0.15, -0.5, 0.12], [0.6, 0.1, -1], [-0.25, -0.9, 0.35], [-1, 0, 0.3]),
    { kneel: 1, lean: 0.12, nod: 0.12, free: 0, breath: 1.6 },
  ),
  phone: P(HANG, arm([0.118, 0.13, 0.035], [0.6, -1, 0.15], [-0.25, 1, -0.2], [-0.2, -0.1, -1]), { nod: 0.08 }),
  hug: P(
    arm([0.05, -0.06, 0.34], [1, -0.55, 0], [-0.9, 0.15, 0.3], [0.1, 1, 0]),
    arm([0.05, -0.16, 0.34], [1, -0.55, 0], [-0.9, 0.15, 0.3], [0.1, 1, 0]),
    { lean: 0.1 },
  ),
  face: P(
    arm([0.012, 0.185, 0.19], [0.55, -1, 0.35], [-0.25, 1, -0.15], [1, 0.2, -0.1]),
    arm([0.012, 0.185, 0.19], [0.55, -1, 0.35], [-0.25, 1, -0.15], [1, 0.2, -0.1]),
    { lean: 0.12, nod: 0.3, breath: 2 },
  ),
  // elbows on the knees; hang is what the neck does
  head: P(
    arm([0.045, -0.33, 0.36], [0.8, -0.3, -0.6], [-0.45, -0.5, 0.8], [-0.4, 0.8, 0.4]),
    arm([0.045, -0.3, 0.37], [0.8, -0.3, -0.6], [-0.45, -0.5, 0.8], [-0.4, 0.8, 0.4]),
    { lean: 0.56, hang: 0.8, breath: 1.3 },
  ),
  sleep: P(
    arm([0.075, -0.32, 0.24], [0.5, -0.4, -1], [-0.8, -0.2, 0.6], [-0.2, 0.9, 0.3]),
    arm([0.075, -0.33, 0.25], [0.5, -0.4, -1], [-0.8, -0.2, 0.6], [-0.2, 0.9, 0.3]),
    { racket: [-0.85, 0.5, 0.3], lean: 0.02, nod: 0.3, hang: 0.55, breath: 0.7 },
  ),
  // a sleeve over the eyes
  wipe: P(arm([-0.045, 0.225, 0.165], [1, -0.35, 0.25], [-1, 0.2, -0.3], [0, 1, 0.2]), HANG, { nod: 0.22, lean: 0.06 }),
  pray: P(
    arm([0.018, 0.12, 0.2], [0.75, -1, 0.1], [-0.12, 1, 0.12], [0, 0.1, -1]),
    arm([0.018, 0.12, 0.2], [0.75, -1, 0.1], [-0.12, 1, 0.12], [0, 0.1, -1]),
    { nod: 0.16, lean: 0.05 },
  ),
};
const NUMBERS = ['lean', 'sink', 'back', 'nod', 'hang', 'breath', 'free', 'kneel'],
  SIDES = ['left', 'right'],
  copy = p => ({ racket: [...p.racket], ...Object.fromEntries(NUMBERS.map(n => [n, p[n]])), ...Object.fromEntries(SIDES.map(s => [s, Object.fromEntries('heft'.split('').map(k => [k, [...p[s][k]]]))])) }), // prettier-ignore
  toward = (now, to, k) => {
    const go = (a, b) => b.forEach((x, i) => (a[i] += (x - a[i]) * k));
    for (const n of NUMBERS) now[n] += (to[n] - now[n]) * k;
    go(now.racket, to.racket);
    for (const s of SIDES) for (const p of 'heft') go(now[s][p], to[s][p]);
  };

// at: {x, y, z, turn, sit, do, weight: 1 the right leg carries, -1 the left}. For a body of medium height; seed: nobody breathes in step with the others.
export class Stand {
  constructor(at, seed = 0) {
    this.at = at;
    this.seed = seed;
    this.weight = at.weight ?? (seed % 2 ? 1 : -1);
    this.soon = copy(POSES[at.do] ?? POSES.idle);
    this.now = copy(this.soon);
    this.twist = 0;
    this.lift = 0;
  }
  // the back and the head, which is all that a camera needs to know
  // n: the pose as it is now, or the one they are going to
  trunk(t = 0, n = this.now) {
    const { x, y = 0, z, turn, sit } = this.at,
      fwd = V(Math.sin(turn), 0, Math.cos(turn)),
      right = UP.clone().cross(fwd).negate(),
      w = sit ? 0 : this.weight * n.free,
      hip = V(x, y + (sit ? 0.6 : 1 - n.sink - 0.485 * n.kneel), z)
        .addScaledVector(right, w * (0.035 + 0.006 * Math.sin(t * 0.45 + this.seed)))
        .addScaledVector(fwd, sit ? -0.05 : -n.back),
      air = Math.sin(t * (1.1 + 0.55 * n.breath) + this.seed) * n.breath,
      lean = n.lean + air * 0.004,
      su = V(0, Math.cos(lean), 0)
        .addScaledVector(fwd, Math.sin(lean))
        .addScaledVector(right, -w * 0.05),
      chest = hip.clone().addScaledVector(su, 0.372 + 0.003 * air),
      head = chest
        .clone()
        .addScaledVector(
          su
            .clone()
            .lerp(UP, 0.5 - 0.32 * n.hang * (1 - 0.6 * this.lift))
            .normalize(),
          0.3 - n.nod * 0.12 - (this.at.young ? 0.022 : 0), // a child's neck is shorter
        )
        .addScaledVector(fwd, 0.035 + n.nod * 0.35);
    return { fwd, right, hip, chest, head, su, w, air };
  }
  get soonHead() {
    return this.trunk(0, POSES[this.at.do] ?? POSES.idle).head;
  }
  // eyes: what they look at. at.up: they are speaking, and raise their head for it
  pose(eyes, t, dt) {
    const k = 1 - Math.exp(-dt * 7),
      to = POSES[this.at.do] ?? POSES.idle,
      { sit } = this.at;
    toward(this.soon, to, k); // twice, so that a hand leaves as softly as it arrives
    for (const n of NUMBERS) this.now[n] += (this.soon[n] - this.now[n]) * k;
    toward(this.now, this.soon, k);
    const n = this.now,
      b = this.trunk(t),
      { hip, chest, head, w, su } = b,
      off = eyes.clone().sub(head),
      // no neck bends back further than this: the more the back leans, the less there is left
      most = (0.6 - 0.85 * n.lean) * (1 - n.hang * (1 - this.lift)) - 1.05 * n.hang * (1 - this.lift),
      yaw = Math.atan2(off.x, off.z) - this.at.turn,
      want = 0.3 * Math.tanh(Math.atan2(Math.sin(yaw), Math.cos(yaw)) * 0.5) * (sit ? 0.5 : 1);
    this.twist += (want - this.twist) * (1 - Math.exp(-dt * 3));
    this.lift += ((this.at.up ? 1 : 0) - this.lift) * (1 - Math.exp(-dt * 3.5));
    off.y = Math.min(off.y, Math.tan(most) * Math.hypot(off.x, off.z));
    const fwd = b.fwd.clone().applyAxisAngle(UP, this.twist + w * 0.05),
      right = b.right.clone().applyAxisAngle(UP, this.twist + w * 0.05),
      hipFwd = b.fwd.clone().applyAxisAngle(UP, this.twist * 0.3 - w * 0.07),
      hipRight = b.right.clone().applyAxisAngle(UP, this.twist * 0.3 - w * 0.07),
      feet = [-1, 1].map(s => {
        const free = s * w < 0 ? Math.abs(w) : 0; // the leg that rests stands a little out and in front
        return V(this.at.x, (this.at.y ?? 0) + 0.07 + 0.02 * n.kneel, this.at.z)
          .addScaledVector(b.right, s * (sit ? 0.12 : 0.085 + free * 0.045 + (n.free ? 0 : 0.03)))
          .addScaledVector(b.fwd, sit ? 0.36 : free * 0.07 - 0.02 - 0.36 * n.kneel);
      }),
      toes = [-1, 1].map(s =>
        b.fwd
          .clone()
          .applyAxisAngle(UP, -s * (sit ? 0.12 : s * w < 0 ? 0.42 : 0.16))
          .addScaledVector(UP, -3 * n.kneel) // on their knees the toes point down
          .normalize(),
      ),
      hips = [-1, 1].map(s =>
        hip
          .clone()
          .addScaledVector(hipRight, s * 0.085)
          .addScaledVector(UP, s * w * 0.011),
      ),
      knees = hips.map((h, i) => {
        const top = h.clone().addScaledVector(su, -LOW),
          ankle = feet[i].clone().addScaledVector(UP, 0.019);
        return bend(top, ankle, LEG, LEG, n.kneel > 0.3 ? b.fwd.clone().addScaledVector(UP, -0.7) : toes[i].clone().addScaledVector(UP, sit ? 0.6 : 0))[0]; // prettier-ignore
      }),
      shoulders = [-1, 1].map(s =>
        chest
          .clone()
          .addScaledVector(right, s * 0.186)
          .addScaledVector(UP, -s * w * 0.011 + 0.0015 * b.air - 0.012),
      ),
      local = (v, s) =>
        V()
          .addScaledVector(right, v[0] * s)
          .addScaledVector(UP, v[1])
          .addScaledVector(fwd, v[2]),
      busy = to.broom ? Math.sin(t * 2.2) * 0.1 : 0,
      say = to.chat ? Math.max(0, Math.sin(t * 0.9 + this.seed)) : 0; // the hand says something now and then, and rests between
    const arms = SIDES.map((side, i) => {
      const s = i ? 1 : -1,
        a = n[side],
        hand = chest.clone().add(local(a.h, s)).addScaledVector(right, busy);
      if (i && say) hand.add(local([0.03 * Math.sin(t * 2.3), 0.05 * say, 0.03 * say], s));
      return [...bend(shoulders[i], hand, UPPER, FORE, local(a.e, s)), local(a.f, s).normalize(), local(a.t, s)];
    });
    return {
      hip,
      chest,
      head,
      hips,
      shoulders,
      knees,
      feet,
      toes,
      fwd,
      hipFwd,
      elbows: arms.map(a => a[0]),
      hands: arms.map(a => a[1]),
      fingers: arms.map(a => a[2]),
      thumbs: arms.map(a => a[3]),
      calm: arms.map(([elbow], i) => Math.min(1, Math.max(0, (shoulders[i].y - elbow.y) / UPPER - 0.35) / 0.45)),
      racket: local(n.racket, 1).normalize(),
      look: head.clone().add(off),
    };
  }
}
// Lids and eyes of somebody close by: a blink every few seconds, and the eyes arrive before the head does.
export function lively(man, t, seed, sideways = 0) {
  const u = man.body.material.uniforms,
    beat = 3.1 + (seed % 5) * 0.37,
    at = (t + seed) % beat;
  u.uLid.value = Math.max(0, 1 - Math.abs(at - 0.09) / 0.09, (seed + Math.floor((t + seed) / beat)) % 4 ? 0 : 1 - Math.abs(at - 0.33) / 0.08); // prettier-ignore
  u.uGaze.value = sideways;
}
