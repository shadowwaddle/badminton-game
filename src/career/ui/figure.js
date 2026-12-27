// Somebody who is not playing: the coach on a chair at the side, or two people talking in the break. The body is the players' own (Character);
// the pose is worked out here from a few points, so it costs next to nothing.
import * as THREE from 'three';
import { Character } from '../../player.js';
import { box, merge } from '../../shapes.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0);
// An arm or leg of two parts from a to b, bent towards the pole.
function bend(a, b, one, two, pole) {
  const d = b.clone().sub(a),
    len = Math.min(d.length(), one + two - 0.004);
  d.normalize();
  const along = (one * one - two * two + len * len) / (2 * len),
    side = pole.clone().addScaledVector(d, -pole.dot(d));
  side.normalize().multiplyScalar(Math.sqrt(Math.max(0, one * one - along * along)));
  return [a.clone().addScaledVector(d, along).add(side), a.clone().addScaledVector(d, len)];
}
// Where the hands go and how the body leans: [across, up, forward] from the chest, the left hand first.
const GESTURE = {
  watch: {
    hands: [
      [-0.17, -0.3, 0.36],
      [0.17, -0.3, 0.36],
    ],
    lean: 0.12,
    nod: 0,
  },
  clap: {
    hands: [
      [-0.05, -0.08, 0.36],
      [0.05, -0.08, 0.36],
    ],
    lean: 0.02,
    nod: 0.06,
    beat: 'clap',
  },
  fist: {
    hands: [
      [-0.17, -0.3, 0.34],
      [0.2, 0.2, 0.28],
    ],
    lean: 0.02,
    nod: 0.05,
    beat: 'pump',
  },
  groan: {
    hands: [
      [-0.13, 0.3, 0.14],
      [0.13, 0.3, 0.14],
    ],
    lean: 0.2,
    nod: -0.3,
  },
  call: {
    hands: [
      [-0.11, 0.18, 0.24],
      [0.11, 0.18, 0.24],
    ],
    lean: 0.18,
    nod: 0.02,
  },
  talk: {
    hands: [
      [-0.2, -0.36, 0.14],
      [0.16, -0.06, 0.4],
    ],
    lean: 0.05,
    nod: 0,
    beat: 'talk',
  },
  listen: {
    hands: [
      [-0.12, -0.28, 0.34],
      [0.12, -0.28, 0.34],
    ],
    lean: 0.16,
    nod: 0.04,
  },
};
// at: {x, z, turn: the way they face, sit}. mood: a GESTURE. Returns the joints that Character wants.
class Body {
  constructor(at) {
    this.at = at;
    this.now = null;
  }
  pose(mood, look, t, dt) {
    const g = GESTURE[mood] ?? GESTURE.watch,
      k = this.now ? 1 - Math.exp(-dt * 9) : 1,
      n = (this.now ??= { hands: g.hands.map(h => V(...h)), lean: g.lean, nod: g.nod });
    g.hands.forEach((h, i) => n.hands[i].lerp(V(...h), k));
    n.lean += (g.lean - n.lean) * k;
    n.nod += (g.nod - n.nod) * k;
    const { x, z, turn, sit } = this.at,
      fwd = V(Math.sin(turn), 0, Math.cos(turn)),
      right = UP.clone().cross(fwd).negate(),
      place = (a, y, f) => V(x, y, z).addScaledVector(right, a).addScaledVector(fwd, f),
      breath = Math.sin(t * 1.7 + x) * 0.006;
    const hip = place(0, sit ? 0.6 : 1.0, sit ? -0.05 : 0),
      chest = hip
        .clone()
        .addScaledVector(UP, 0.37 + breath)
        .addScaledVector(fwd, n.lean * (sit ? 1 : 0.6)),
      head = chest
        .clone()
        .addScaledVector(UP, 0.3 + Math.min(0, n.nod) * 0.15)
        .addScaledVector(fwd, 0.05 + Math.max(0, -n.nod) * 0.25),
      hips = [-0.085, 0.085].map(a => hip.clone().addScaledVector(right, a)),
      shoulders = [-0.2, 0.2].map(a => chest.clone().addScaledVector(right, a)),
      feet = [-1, 1].map(s => place(s * (sit ? 0.14 : 0.13), 0.07, sit ? 0.36 : s * 0.05)),
      knees = hips.map((h, i) => bend(h, feet[i], 0.42, 0.42, fwd.clone().addScaledVector(UP, sit ? 0.6 : 0.1))[0]),
      beat = g.beat;
    const arms = n.hands.map((h, i) => {
      const s = i ? 1 : -1,
        to = h.clone();
      if (beat === 'clap') to.x += s * Math.abs(Math.sin(t * 13)) * 0.1;
      if (beat === 'pump' && i) to.y += Math.sin(t * 12) * 0.05;
      if (beat === 'talk' && i) to.add(V(Math.sin(t * 2.3) * 0.07, Math.sin(t * 3.1) * 0.06, 0));
      const hand = chest.clone().addScaledVector(right, to.x).addScaledVector(UP, to.y).addScaledVector(fwd, to.z);
      return bend(
        shoulders[i],
        hand,
        0.29,
        0.3,
        right
          .clone()
          .multiplyScalar(s * 0.7)
          .addScaledVector(UP, -0.8),
      );
    });
    const eyes = look.clone();
    eyes.y += n.nod * 2;
    return {
      hip,
      chest,
      head,
      hips,
      shoulders,
      knees,
      feet,
      elbows: arms.map(a => a[0]),
      hands: arms.map(a => a[1]),
      racket: fwd.clone().addScaledVector(UP, -0.5).normalize(),
      fwd,
      hipFwd: fwd,
      toes: [fwd.clone(), fwd.clone()],
      look: eyes,
    };
  }
}

export const SEAT = { x: 5.35, z: 1.7, turn: -Math.PI / 2, sit: true }, // the player's own, one of the red chairs that stand there
  CHAIR = { x: 4.75, z: -0.8, turn: -Math.PI / 2 + 0.45, sit: true }; // the coach's, beside the net: a tablet shows no more of the side than that
function chair() {
  const red = 0xc23b38,
    m = new THREE.Mesh(
      merge([
        box(0.46, 0.05, 0.44, red, 0, 0.45, 0),
        box(0.46, 0.42, 0.05, red, 0, 0.72, -0.21),
        ...[-0.2, 0.2].flatMap(a => [-0.19, 0.19].map(b => box(0.035, 0.45, 0.035, 0x9aa3a6, a, 0.22, b))),
      ]),
      new THREE.MeshLambertMaterial({ vertexColors: true }),
    );
  m.position.set(CHAIR.x, 0, CHAIR.z);
  m.rotation.y = CHAIR.turn;
  return m;
}
// The coach. Drawn plainly, once a frame at most: no ink, no shadow cast, no picture in the floor. Poses only change now and then.
export class Coach {
  constructor(scene, look) {
    this.scene = scene;
    this.who = JSON.stringify(look);
    this.man = new Character(scene, look);
    this.man.racket.visible = this.man.ink.visible = false;
    this.man.group.traverse(o => {
      o.castShadow = false;
      o.layers.set(0);
    });
    // across the court a simple material does; close up, in the break, the real one
    const { body } = this.man;
    this.fine = body.material;
    this.plain = new THREE.MeshLambertMaterial({ map: this.fine.map, side: THREE.DoubleSide });
    scene.add((this.chair = chair()));
    this.sit(CHAIR);
  }
  sit(at) {
    const { body } = this.man,
      far = at === CHAIR;
    body.material = far ? this.plain : this.fine;
    body.receiveShadow = !far;
    this.body = new Body(at);
    this.mood = 'watch';
    this.until = 0;
    this.t = this.wait = 0;
  }
  // A point was played. Loud in a big match, a nod in an ordinary one.
  react(won, level, fine) {
    this.mood = won ? (level === 2 || fine ? 'fist' : 'clap') : level === 2 ? 'groan' : 'call';
    this.until = this.t + (level ? 1.7 : 1.1);
  }
  // look: where the shuttle is. Ten poses a second while only watching, thirty while reacting.
  update(dt, look) {
    this.t += dt;
    this.wait += dt;
    if (this.t > this.until && this.until) {
      this.until = 0;
      this.mood = 'watch';
      this.calm = this.t + 0.6; // the hands go back smoothly
    }
    if (this.wait < (this.until || this.t < this.calm ? 1 / 32 : 1 / 10)) return;
    this.man.update(this.body.pose(this.mood, look, this.t, this.wait));
    this.wait = 0;
  }
  dispose() {
    this.man.body.material = this.fine;
    this.plain.dispose();
    this.chair.removeFromParent();
    this.chair.geometry.dispose();
    this.chair.material.dispose();
    this.man.dispose();
  }
}
export { Body };
