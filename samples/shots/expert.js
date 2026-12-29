// A real expert next to ours: every joint as it was measured on a player wearing motion sensors. Where it is from is in expert.json.
import * as THREE from 'three';
import { LATE } from '/src/character.js';

const FPS = 62.5,
  HIT = 60 + 0.045 * FPS, // the hand is fastest just before the strings get there
  JOINTS = 'hips hipR kneeR footR hipL kneeL footL back neck head collarR shoulderR elbowR handR collarL shoulderL elbowL handL racket'.split(' '); // prettier-ignore
const BONES = [
  ['hips', 'back', 0.1], ['back', 'neck', 0.11], ['neck', 'head', 0.045], ['collarR', 'shoulderR', 0.05], ['collarL', 'shoulderL', 0.05],
  ['hips', 'hipR', 0.08], ['hips', 'hipL', 0.08], ['hipR', 'kneeR', 0.065], ['kneeR', 'footR', 0.045], ['hipL', 'kneeL', 0.065], ['kneeL', 'footL', 0.045],
  ['shoulderR', 'elbowR', 0.042], ['elbowR', 'handR', 0.034], ['shoulderL', 'elbowL', 0.042], ['elbowL', 'handL', 0.034], ['handR', 'racket', 0.01],
]; // prettier-ignore
// Which recording goes with which shot.
export const LIKE = {
  'Forehand clear': 'forehand clear',
  'Forehand drop': 'forehand clear',
  'Forehand smash': 'forehand clear',
  'Backhand drive': 'backhand drive',
  'Backhand lift': 'backhand drive',
  'Backhand counter drive': 'backhand drive',
};
export class Expert {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    const body = new THREE.MeshLambertMaterial({ color: 0xb9d9ee }),
      arm = new THREE.MeshLambertMaterial({ color: 0xff8d7a }), // the racket arm stands out
      round = new THREE.SphereGeometry(1, 14, 10),
      add = (shape, paint) => {
        const m = new THREE.Mesh(shape, paint);
        this.group.add(m);
        return m;
      };
    this.bones = BONES.map(([a, b, r]) => {
      const paint = /R$/.test(a) && /elbow|hand|racket/.test(b) ? arm : body;
      return { a, b, m: add(new THREE.CylinderGeometry(r * 0.85, r, 1, 14), paint), ends: [a, b].map(() => add(round, paint)), r }; // prettier-ignore
    });
    this.head = add(round, body);
    this.head.scale.set(0.095, 0.125, 0.11);
    this.strings = add(new THREE.TorusGeometry(0.115, 0.008, 8, 30), arm);
    this.group.visible = false;
  }
  async load() {
    this.clips = await (await fetch(new URL('./expert.json', import.meta.url))).json();
  }
  // t: seconds from the hit. x, z: where they stand. hand: -1 for the mirror image.
  show(name, t, x, z, hand) {
    const clip = this.clips?.[LIKE[name]];
    this.group.visible = !!clip;
    if (!clip) return;
    const at = Math.min(clip.length - 1.001, Math.max(0, HIT + (t - LATE) * FPS)),
      i = Math.floor(at),
      p = {};
    JOINTS.forEach((n, j) => {
      const [a, b, c] = [0, 1, 2].map(
        k => (clip[i][j * 3 + k] * (1 - at + i) + clip[i + 1][j * 3 + k] * (at - i)) / 100,
      );
      p[n] = new THREE.Vector3(a * hand, b, c);
    });
    this.group.position.set(x, 0, z);
    for (const { a, b, m, ends, r } of this.bones) {
      const d = p[b].clone().sub(p[a]),
        l = d.length();
      m.position.copy(p[a]).addScaledVector(d, 0.5);
      m.scale.set(1, l, 1);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
      ends.forEach((e, k) => (e.position.copy(p[k ? b : a]), e.scale.setScalar(r * (k ? 0.85 : 1))));
    }
    this.head.position.copy(p.head).y += 0.05;
    this.strings.position.copy(p.racket);
    this.strings.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      p.racket
        .clone()
        .sub(p.handR)
        .cross(new THREE.Vector3(hand, 0, 0))
        .normalize(),
    );
  }
}
