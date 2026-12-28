// Poses for looking at clothes. Only for this page.
import * as THREE from 'three';

const V = a => new THREE.Vector3(...a),
  UP = [0, 1, 0];
// Which way every limb points: their left is +x, they look along +z. hips and trunk: the direction of the spine.
export const POSES = {
  stand: {
    arms: [[[0.22, -1, 0.02], [0.16, -1, 0.3]], [[-0.22, -1, 0.02], [-0.1, -0.7, 0.75]]],
    legs: [[[0.1, -1, 0.04], [0.06, -1, -0.04]], [[-0.1, -1, 0.04], [-0.06, -1, -0.04]]],
  },
  ready: {
    trunk: [0, 1, 0.3],
    arms: [[[0.5, -0.8, 0.45], [-0.1, 0.1, 1]], [[-0.4, -0.7, 0.5], [0.1, 0.5, 1]]],
    legs: [[[0.35, -1, 0.5], [0.1, -1, -0.4]], [[-0.35, -1, 0.5], [-0.1, -1, -0.4]]],
  },
  up: {
    trunk: [0, 1, -0.06],
    arms: [[[0.35, 1, 0.15], [0.1, 1, 0.2]], [[-0.35, 1, 0.05], [0.1, 1, 0.1]]],
    legs: [[[0.2, -1, 0.1], [0.1, -1, -0.1]], [[-0.2, -1, 0.05], [-0.1, -1, -0.1]]],
  },
  lunge: {
    hips: [0, 1, 0.12],
    trunk: [0, 1, 0.42],
    arms: [[[0.75, 0.05, -0.6], [0.7, 0.2, -0.5]], [[-0.3, 0.05, 1], [-0.05, 0.25, 1]]],
    legs: [[[0.12, -0.75, -0.75], [0.05, -0.45, -0.9]], [[-0.12, -0.3, 1], [-0.02, -1, 0.05]]],
  },
  side: {
    trunk: [-0.45, 1, 0.2],
    arms: [[[0.8, 0.2, 0.1], [0.6, 0.6, 0.2]], [[-0.9, -0.5, 0.3], [-0.9, -0.2, 0.4]]],
    legs: [[[0.75, -1, 0.05], [0.5, -1, -0.1]], [[-0.85, -0.75, 0.35], [-0.05, -1, -0.15]]],
  },
  bend: {
    hips: [0, 1, 0.45],
    trunk: [0, 0.55, 1],
    arms: [[[0.4, -1, 0.4], [0, -0.6, 1]], [[-0.4, -0.9, 0.6], [0, -0.7, 0.9]]],
    legs: [[[0.25, -0.8, 0.75], [0.05, -1, -0.45]], [[-0.25, -0.8, 0.75], [-0.05, -1, -0.45]]],
  },
  back: { // reaching behind on tiptoe, twisted
    trunk: [0.15, 1, -0.28],
    turn: -0.6,
    arms: [[[0.7, 0.6, 0.5], [0.4, 0.9, 0.3]], [[-0.7, 0.75, -0.35], [-0.2, 1, -0.5]]],
    legs: [[[0.3, -1, 0.45], [0.1, -1, -0.3]], [[-0.3, -1, -0.35], [-0.1, -0.8, -0.65]]],
  },
}; // prettier-ignore

// The same as a pose of the match: where every joint is, in metres, the way makePose tells it.
export function joints(pose) {
  const p = POSES[pose] ?? POSES.stand,
    dir = a => V(a).normalize(),
    turn = new THREE.Quaternion().setFromAxisAngle(V(UP), p.turn ?? 0),
    trunk = dir(p.trunk ?? UP),
    fwd = V([0, 0, 1]).applyQuaternion(turn),
    left = V([1, 0, 0]).applyQuaternion(turn),
    hip = V([0, 1.02, 0]),
    hips = [V([0.085, 1.02, 0]), V([-0.085, 1.02, 0])],
    go = (from, way, far) => from.clone().addScaledVector(dir(way), far),
    knees = p.legs.map(([thigh], i) => go(hips[i], thigh, 0.45)),
    feet = p.legs.map(([, shin], i) => go(knees[i], shin, 0.46)),
    chest = hip.clone().addScaledVector(trunk, 0.38),
    shoulders = [0.2, -0.2].map(x => chest.clone().addScaledVector(left, x)),
    elbows = p.arms.map(([upper], i) => go(shoulders[i], upper, 0.28)),
    hands = p.arms.map(([, fore], i) => go(elbows[i], fore, 0.32)),
    head = chest.clone().addScaledVector(V(UP).lerp(trunk, 0.4).normalize(), 0.3).addScaledVector(fwd, 0.05),
    down = Math.min(...feet.map(f => f.y)) - 0.075;
  for (const j of new Set([hip, chest, head, ...hips, ...knees, ...feet, ...shoulders, ...elbows, ...hands]))
    j.y -= down;
  return {
    hip, chest, head, hips, shoulders, knees, feet, elbows, hands, fwd,
    racket: dir(p.racket ?? [0.1, 0.5, 0.9]),
    hipFwd: V([0, 0, 1]),
    toes: [dir([0.25, 0, 1]), dir([-0.25, 0, 1])],
    pitch: feet.map(f => Math.min(1, Math.max(0, f.y - 0.075) * 2.2)),
    look: head.clone().add(V([0, 0.05, 4])),
  }; // prettier-ignore
}
