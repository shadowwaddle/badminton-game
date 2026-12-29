// The stroke bank: how each shot looks, in five ways of playing. Only looks. When the shuttle is met, and where it goes, is the match's business.
//
// The order of things follows high-speed film of world-class players (Gowitzke & Waddell). Overhead: turn away, elbow high, racket head falls behind,
// elbow leads, forearm turns over last. High backhand: the elbow snaps up as the racket head drops, the arm straightens and stops dead, and only
// the racket carries on. Below the waist the head hangs under the hand; at the waist and above it stays over it.
//
// A position is [hand, racket, elbow], in the turned body's own directions: right, up, forward. hand: from the racket shoulder, in metres (the arm is
// 0.59 long). racket: where the head points. elbow: which way the elbow sticks out.
//   prep  seen early, while the shuttle is still on its way      load  wound right up
//   lag   the elbow has gone, the racket head has not            pre   on the way up to the shuttle, the head still trailing
//   out   just after the hit: through it      end   where the swing runs out      fall   and where the arm sinks to after that
// The times, the high forehand and the low backhand are measured: motion capture of two expert players, from MultiSenseBadminton (Seong, Kim and others,
// 2024, CC0, doi.org/10.6084/m9.figshare.c.6725706.v1). The others are built on those two. In all of them the hand slows down before the hit and the
// racket overtakes it, and in a low backhand the shoulder stays behind the shot while the arm does the work.
// coil / through: how far the shoulders turn away, and back. arch / bow: the back bends, then folds. hold: seconds the finish stays. tilt: sideways lean.
// near: before the hit, how much the hand goes to where the shuttle will be met, 0 to 1, instead of where this list has it. stay: how much of that is
// left in the finish: 1 and the racket never leaves the spot. after: where the shoulders go on to. fall: the arm comes down after it. slow: how long the finish takes, 1 is a full swing.
// Seconds before the hit at which the arm passes each of them:
export const WHEN = { load: 0.25, lag: 0.105, pre: 0.042 };
const over = {
  coil: -1.05,
  through: 0.5,
  arch: 1,
  bow: 1,
  hold: 0.1,
  tilt: 0,
  crouch: 0,
  prep: [
    [0.27, 0.06, -0.14],
    [-0.12, 0.95, 0.12],
    [0.7, -0.35, -0.6],
  ],
  load: [
    [0.24, 0.16, -0.25],
    [-0.25, 0.42, -0.85],
    [0.8, 0.15, -0.6],
  ],
  lag: [
    [0.17, 0.33, -0.03],
    [0.05, -0.8, -0.58],
    [0.45, 0.9, 0.3],
  ],
  pre: [
    [0.22, 0.45, 0.1],
    [-0.12, -0.3, -0.92],
    [0.5, 0.1, 0.8],
  ],
  fall: [
    [-0.15, -0.46, 0.18],
    [-0.35, -0.75, -0.4],
    [0.8, -0.35, 0.1],
  ],
};
const low = {
  arch: 0,
  bow: 0,
  hold: 0.1,
  tilt: 0,
  crouch: 0.02,
  fall: [
    [0.1, -0.36, 0.33],
    [-0.35, 0.45, 0.8],
    [0.55, -0.6, -0.5],
  ],
};
// At the net the racket is held out in front and kept there, head up and quiet, the same whatever is coming. Nothing goes back: the stroke is a tap.
const netFore = {
  ...low,
  fall: null,
  coil: 0.3,
  through: 0.3,
  near: 0.9,
  prep: [
    [0.08, -0.04, 0.5],
    [0.05, 0.66, 0.75],
    [0.5, -0.85, 0],
  ],
  load: [
    [0.08, -0.05, 0.5],
    [0.06, 0.62, 0.78],
    [0.5, -0.85, 0],
  ],
  lag: [
    [0.08, -0.05, 0.52],
    [0.06, 0.36, 0.93],
    [0.5, -0.85, 0],
  ],
};
const netBack = {
  ...low,
  fall: null,
  coil: 0.7,
  through: 0.66,
  near: 0.9,
  prep: [
    [0, -0.03, 0.5],
    [-0.12, 0.66, 0.74],
    [0.6, -0.6, 0.4],
  ],
  load: [
    [0, -0.04, 0.5],
    [-0.14, 0.62, 0.77],
    [0.6, -0.6, 0.4],
  ],
  lag: [
    [0.01, -0.04, 0.52],
    [-0.14, 0.45, 0.88],
    [0.6, -0.65, 0.35],
  ],
};
// In defence the same, a little lower, and square to the net.
const blockFore = {
  ...netFore,
  fall: null,
  coil: -0.12,
  through: 0.02,
  crouch: 0.11,
  hold: 0.12,
  prep: [
    [0.14, -0.1, 0.47],
    [0.12, 0.5, 0.85],
    [0.5, -0.85, 0],
  ],
  load: [
    [0.14, -0.1, 0.47],
    [0.22, 0.12, 0.95],
    [0.5, -0.85, 0],
  ],
  lag: [
    [0.14, -0.15, 0.48],
    [0.28, -0.06, 0.95],
    [0.5, -0.85, 0],
  ],
};
const blockBack = {
  ...netBack,
  fall: null,
  coil: 0.35,
  through: 0.25,
  crouch: 0.11,
  hold: 0.12,
  prep: [
    [-0.04, -0.08, 0.47],
    [-0.3, 0.5, 0.8],
    [0.65, -0.4, 0.5],
  ],
  load: [
    [-0.06, -0.14, 0.45],
    [-0.45, 0.12, 0.86],
    [0.65, -0.4, 0.5],
  ],
  lag: [
    [-0.05, -0.13, 0.47],
    [-0.5, -0.06, 0.86],
    [0.65, -0.45, 0.45],
  ],
};
const BANK = {
  // ---- over the head, forehand side
  'over.smash': {
    ...over,
    slow: 0.75,
    through: 0.75,
    bow: 1.35,
    out: [
      [-0.02, 0.12, 0.54],
      [-0.1, -0.35, 0.93],
      [0.5, 0.6, -0.2],
    ],
    end: [
      [-0.3, -0.42, 0.3],
      [-0.45, -0.72, -0.35],
      [0.4, 0.3, 0.6],
    ],
    hold: 0.13,
  },
  'over.clear': {
    ...over,
    slow: 0.65,
    hold: 0.05,
    through: 0.35,
    after: 0.6,
    out: [
      [0.05, 0.3, 0.46],
      [-0.3, 0.1, 0.92],
      [0.8, 0.1, 0],
    ],
    end: [
      [-0.16, -0.1, 0.47],
      [-0.55, -0.62, 0.45],
      [0.8, 0.1, 0.2],
    ],
  },
  // the same turn and the same arm, then all of it goes quiet: the racket is only carried on in front, and stays up
  'over.drop': {
    ...over,
    through: 0.2,
    after: 0.35,
    bow: 0.35,
    slow: 1.45,
    hold: 0.17,
    out: [
      [0.1, 0.4, 0.38],
      [-0.06, 0.62, 0.78],
      [0.7, 0.1, 0],
    ],
    end: [
      [0.03, 0.16, 0.51],
      [-0.2, 0.12, 0.97],
      [0.7, -0.2, 0.1],
    ],
    fall: [
      [0.06, -0.18, 0.45],
      [-0.25, 0.45, 0.85],
      [0.6, -0.6, -0.2],
    ],
  },
  // ---- round the head: bent well over to the left, arm wrapped behind it
  round: {
    ...over,
    coil: -0.8,
    through: 0.75,
    tilt: -0.3,
    load: [
      [0.12, 0.27, -0.2],
      [-0.62, 0.3, -0.72],
      [0.8, 0.5, -0.3],
    ],
    lag: [
      [0.02, 0.38, -0.05],
      [-0.4, -0.62, -0.68],
      [0.6, 0.9, 0.2],
    ],
    out: [
      [-0.12, 0.2, 0.5],
      [0.1, -0.2, 0.97],
      [0.6, 0.6, 0],
    ],
    end: [
      [0.1, -0.36, 0.42],
      [0.5, -0.78, 0.3],
      [0.7, 0.1, 0.2],
    ],
  },
  // ---- taken behind the body: no time and no balance for a big one. Upright, quiet shoulders, a short stroke that ends in front and stays there
  late: {
    ...over,
    fall: null,
    pre: null,
    coil: -1.1,
    through: -0.6,
    arch: 0.2,
    bow: 0.05,
    tilt: 0.04,
    near: 0.65,
    stay: 0.1,
    slow: 1.9,
    load: [
      [0.3, 0.1, -0.2],
      [0.15, 0.8, -0.55],
      [0.7, -0.2, -0.6],
    ],
    lag: [
      [0.31, 0.2, -0.13],
      [0.12, 0.6, -0.75],
      [0.6, 0.2, -0.5],
    ],
    out: [
      [0.2, 0.36, 0.34],
      [-0.05, 0.8, 0.6],
      [0.6, -0.3, 0],
    ],
    end: [
      [0.07, 0.13, 0.5],
      [-0.2, 0.62, 0.76],
      [0.6, -0.5, 0.1],
    ],
    hold: 0.2,
  },
  // ---- high backhand: back to the net, elbow first, the racket head never far from the hand's own path; the arm stops and all of it stands still
  highback: {
    coil: 1.8,
    through: 1.6,
    arch: 0.1,
    bow: 0,
    tilt: 0,
    crouch: 0.03,
    near: 0.35,
    stay: 0.2,
    slow: 1.05,
    after: 0.7,
    prep: [
      [-0.05, -0.1, 0.26],
      [-0.5, 0.84, 0.1],
      [0.62, -0.62, 0.42],
    ],
    load: [
      [-0.12, -0.06, 0.24],
      [-0.72, 0.55, 0.05],
      [0.7, -0.3, 0.55],
    ],
    lag: [
      [-0.04, 0.12, 0.26],
      [-0.75, -0.45, 0.1],
      [0.6, 0.6, 0.45],
    ],
    pre: [
      [0.1, 0.36, 0.24],
      [-0.8, -0.3, -0.35],
      [0.6, 0.5, 0.5],
    ],
    out: [
      [0.2, 0.51, 0.14],
      [0.25, 0.95, 0],
      [0.45, 0, 0.6],
    ],
    end: [
      [0.28, 0.4, 0.14],
      [0.62, 0.72, -0.2],
      [0.5, -0.45, 0.4],
    ],
    fall: [
      [0.36, -0.3, 0.14],
      [0.6, -0.55, 0.3],
      [0.4, -0.7, -0.5],
    ],
    hold: 0.05,
  },
  // the same arm, but it only leans on the shuttle: the strings stay up and follow it over
  'highback.drop': {
    coil: 1.8,
    through: 1.6,
    arch: 0.1,
    bow: 0,
    tilt: 0,
    crouch: 0.03,
    near: 0.35,
    stay: 0.2,
    slow: 1.5,
    after: 0.7,
    prep: [
      [-0.05, -0.1, 0.26],
      [-0.5, 0.84, 0.1],
      [0.62, -0.62, 0.42],
    ],
    load: [
      [-0.12, -0.06, 0.24],
      [-0.72, 0.55, 0.05],
      [0.7, -0.3, 0.55],
    ],
    lag: [
      [-0.04, 0.12, 0.26],
      [-0.75, -0.45, 0.1],
      [0.6, 0.6, 0.45],
    ],
    pre: [
      [0.1, 0.36, 0.24],
      [-0.8, -0.3, -0.35],
      [0.6, 0.5, 0.5],
    ],
    out: [
      [0.15, 0.42, 0.3],
      [0.02, 0.8, 0.6],
      [0.5, 0, 0.6],
    ],
    end: [
      [0.18, 0.24, 0.42],
      [0.1, 0.62, 0.78],
      [0.6, -0.45, 0.3],
    ],
    fall: [
      [0.24, -0.2, 0.38],
      [0.05, 0.6, 0.8],
      [0.6, -0.7, -0.2],
    ],
    hold: 0.12,
  },
  // ---- at the net. The big lift is not here: see `strokeOf`
  'net.fore.drop': {
    ...netFore,
    stay: 0.94,
    slow: 1.6,
    out: [
      [0.08, 0.04, 0.56],
      [0, 0.5, 0.86],
      [0.5, -0.85, 0],
    ],
    end: [
      [0.08, 0.05, 0.55],
      [-0.1, 0.58, 0.8],
      [0.5, -0.85, 0],
    ],
    hold: 0.26,
  },
  'net.fore.drive': {
    ...netFore,
    stay: 0.25,
    out: [
      [0.05, 0.02, 0.56],
      [-0.1, -0.12, 0.98],
      [0.5, -0.8, 0],
    ],
    end: [
      [0.0, -0.04, 0.53],
      [-0.42, -0.02, 0.9],
      [0.5, -0.8, 0],
    ],
    hold: 0.16,
  },
  'net.fore.clear': {
    ...netFore,
    stay: 0.3,
    slow: 1.2,
    out: [
      [0.06, 0.12, 0.54],
      [-0.04, 0.72, 0.68],
      [0.5, -0.8, 0],
    ],
    end: [
      [-0.06, 0.25, 0.44],
      [-0.34, 0.9, 0.08],
      [0.5, -0.7, 0.2],
    ],
    hold: 0.16,
  },
  'net.back.drop': {
    ...netBack,
    stay: 0.94,
    slow: 1.6,
    out: [
      [0.03, 0.04, 0.56],
      [-0.08, 0.5, 0.86],
      [0.55, -0.75, 0.3],
    ],
    end: [
      [0.04, 0.05, 0.55],
      [0.04, 0.58, 0.8],
      [0.55, -0.75, 0.3],
    ],
    hold: 0.26,
  },
  'net.back.drive': {
    ...netBack,
    stay: 0.25,
    out: [
      [0.05, 0.02, 0.56],
      [0.05, -0.12, 0.98],
      [0.5, -0.75, 0.3],
    ],
    end: [
      [0.13, -0.03, 0.52],
      [0.42, -0.02, 0.9],
      [0.5, -0.75, 0.3],
    ],
    hold: 0.16,
  },
  'net.back.clear': {
    ...netBack,
    stay: 0.3,
    slow: 1.2,
    out: [
      [0.06, 0.12, 0.54],
      [0, 0.72, 0.68],
      [0.55, -0.7, 0.3],
    ],
    end: [
      [0.2, 0.26, 0.42],
      [0.36, 0.9, 0.05],
      [0.55, -0.6, 0.3],
    ],
    hold: 0.16,
  },
  // ---- a smash or a drive coming at them: chest to the net, the racket held out in the way of it, a squeeze of the fingers, and back to ready
  'block.fore.drop': {
    ...blockFore,
    stay: 0.45,
    out: [
      [0.14, -0.06, 0.52],
      [0.1, 0.3, 0.94],
      [0.5, -0.85, 0],
    ],
    end: [
      [0.13, -0.08, 0.48],
      [0, 0.55, 0.83],
      [0.5, -0.85, 0],
    ],
  },
  'block.fore.drive': {
    ...blockFore,
    after: 0.3,
    stay: 0.1,
    out: [
      [0.06, 0, 0.56],
      [-0.12, 0.2, 0.97],
      [0.5, -0.8, 0],
    ],
    end: [
      [-0.12, 0.0, 0.47],
      [-0.74, 0.42, 0.4],
      [0.5, -0.75, 0.25],
    ],
  },
  'block.fore.clear': {
    ...blockFore,
    after: 0.3,
    stay: 0.12,
    out: [
      [0.08, 0.08, 0.55],
      [0, 0.72, 0.68],
      [0.5, -0.8, 0],
    ],
    end: [
      [-0.13, 0.28, 0.4],
      [-0.5, 0.82, -0.2],
      [0.5, -0.6, 0.35],
    ],
  },
  'block.back.drop': {
    ...blockBack,
    stay: 0.45,
    out: [
      [-0.06, -0.06, 0.53],
      [-0.3, 0.3, 0.9],
      [0.6, -0.55, 0.4],
    ],
    end: [
      [-0.04, -0.08, 0.48],
      [-0.1, 0.58, 0.8],
      [0.6, -0.55, 0.4],
    ],
  },
  'block.back.drive': {
    ...blockBack,
    after: -0.05,
    stay: 0.1,
    out: [
      [0.02, 0, 0.56],
      [0.02, 0.2, 0.97],
      [0.55, -0.65, 0.3],
    ],
    end: [
      [0.27, 0.0, 0.42],
      [0.72, 0.42, 0.42],
      [0.5, -0.7, 0.2],
    ],
  },
  'block.back.clear': {
    ...blockBack,
    after: -0.1,
    stay: 0.12,
    out: [
      [0.02, 0.08, 0.55],
      [0, 0.75, 0.66],
      [0.55, -0.65, 0.3],
    ],
    end: [
      [0.29, 0.3, 0.34],
      [0.55, 0.8, -0.2],
      [0.5, -0.6, 0.3],
    ],
  },
  // ---- low forehand: blocked, lifted, or driven
  'fore.drop': {
    ...low,
    coil: -0.3,
    through: -0.1,
    prep: [
      [0.24, 0, 0.36],
      [0.12, 0.86, 0.45],
      [0.4, -0.9, 0],
    ],
    load: [
      [0.22, -0.03, 0.42],
      [0.2, 0.72, 0.6],
      [0.4, -0.9, 0],
    ],
    lag: [
      [0.22, -0.05, 0.46],
      [0.18, 0.5, 0.8],
      [0.4, -0.9, 0],
    ],
    out: [
      [0.12, 0.02, 0.55],
      [-0.12, 0.35, 0.92],
      [0.4, -0.9, 0],
    ],
    end: [
      [0.1, 0.05, 0.54],
      [-0.3, 0.42, 0.85],
      [0.4, -0.9, 0],
    ],
    hold: 0.24,
  },
  'fore.clear': {
    ...low,
    coil: -0.7,
    through: 0.15,
    after: 0.5,
    prep: [
      [0.33, -0.1, 0.12],
      [0.35, 0.82, -0.2],
      [0.5, -0.7, -0.4],
    ],
    load: [
      [0.4, -0.12, -0.03],
      [0.5, 0.5, -0.68],
      [0.4, -0.7, -0.6],
    ],
    lag: [
      [0.36, -0.28, 0.12],
      [0.5, -0.42, -0.75],
      [0.35, -0.75, 0.3],
    ],
    pre: [
      [0.27, -0.34, 0.33],
      [0.42, -0.85, -0.2],
      [0.5, -0.7, 0.2],
    ],
    out: [
      [0.06, 0.08, 0.55],
      [-0.12, 0.78, 0.6],
      [0.5, -0.75, 0],
    ],
    end: [
      [-0.16, 0.3, 0.36],
      [-0.5, 0.8, -0.15],
      [0.5, -0.55, 0.55],
    ],
    hold: 0.12,
  },
  'fore.drive': {
    ...low,
    coil: -0.7,
    through: 0.05,
    after: 0.35,
    prep: [
      [0.35, -0.1, 0.12],
      [0.4, 0.85, -0.15],
      [0.5, -0.7, -0.4],
    ],
    load: [
      [0.4, -0.08, -0.02],
      [0.4, 0.7, -0.6],
      [0.4, -0.75, -0.55],
    ],
    lag: [
      [0.4, -0.06, 0.1],
      [0.62, 0.1, -0.78],
      [0.3, -0.85, 0.2],
    ],
    pre: [
      [0.31, -0.03, 0.33],
      [0.85, 0.08, -0.5],
      [0.4, -0.85, 0.2],
    ],
    out: [
      [0.1, 0.03, 0.55],
      [-0.45, 0.45, 0.77],
      [0.5, -0.8, 0],
    ],
    end: [
      [-0.1, 0.08, 0.48],
      [-0.8, 0.55, 0.2],
      [0.5, -0.75, 0.3],
    ],
  },
  // ---- low backhand: hand across the body with the elbow pointing at the shuttle, then opened like a door
  'back.drop': {
    ...low,
    coil: 0.8,
    through: 0.6,
    prep: [
      [-0.02, -0.03, 0.42],
      [-0.35, 0.86, 0.35],
      [0.55, -0.35, 0.7],
    ],
    load: [
      [-0.02, -0.04, 0.45],
      [-0.45, 0.7, 0.5],
      [0.55, -0.4, 0.7],
    ],
    lag: [
      [0.02, -0.04, 0.5],
      [-0.42, 0.45, 0.75],
      [0.55, -0.6, 0.5],
    ],
    out: [
      [0.08, 0.02, 0.56],
      [-0.1, 0.35, 0.93],
      [0.5, -0.8, 0.2],
    ],
    end: [
      [0.1, 0.04, 0.55],
      [0.18, 0.42, 0.88],
      [0.5, -0.8, 0.2],
    ],
    hold: 0.24,
  },
  'back.clear': {
    ...low,
    coil: 0.95,
    through: 0.8,
    after: 0.25,
    prep: [
      [-0.1, -0.16, 0.32],
      [-0.5, 0.85, 0.05],
      [0.7, -0.55, 0.3],
    ],
    load: [
      [-0.2, -0.2, 0.29],
      [-0.6, 0.72, -0.3],
      [0.7, -0.6, 0.2],
    ],
    lag: [
      [-0.14, -0.26, 0.36],
      [-0.72, -0.1, -0.68],
      [0.8, -0.3, 0.45],
    ],
    pre: [
      [0.0, -0.28, 0.45],
      [-0.6, -0.78, -0.15],
      [0.8, -0.1, 0.4],
    ],
    out: [
      [0.18, 0.1, 0.53],
      [0.02, 0.84, 0.54],
      [0.65, -0.6, 0.2],
    ],
    end: [
      [0.28, 0.27, 0.4],
      [0.3, 0.94, 0.05],
      [0.6, -0.65, 0],
    ],
    hold: 0.14,
  },
  'back.drive': {
    ...low,
    coil: 0.85,
    through: 0.85,
    after: 0.35,
    prep: [
      [-0.08, -0.18, 0.33],
      [-0.58, 0.8, 0.1],
      [0.68, -0.6, 0.1],
    ],
    load: [
      [-0.18, -0.16, 0.31],
      [-0.6, 0.74, -0.28],
      [0.68, -0.7, 0],
    ],
    lag: [
      [-0.13, -0.08, 0.36],
      [-0.68, 0.2, -0.7],
      [0.85, -0.4, 0.25],
    ],
    pre: [
      [0.06, 0.02, 0.46],
      [-0.88, -0.05, -0.45],
      [0.9, -0.35, 0],
    ],
    out: [
      [0.24, 0.05, 0.52],
      [-0.05, 0.72, 0.69],
      [0.7, -0.65, 0],
    ],
    end: [
      [0.3, -0.02, 0.48],
      [0.12, 0.82, 0.56],
      [0.7, -0.65, -0.2],
    ],
    hold: 0.08,
  },
};

// Ways of playing. small: how much of the wind-up they use (1 is the book). early: how soon they get the racket back, against the book.
// float: they wait with everything wound up, longer. hold: how long they admire it. sit: how low. air: free arm out wide or tucked in. sway: how much
// the shoulders do. own: strokes they simply play their own way. twist: a second finish they use now and then.
const PLAY = {
  allrounder: { small: 1, early: 1, hold: 1, sit: 0, air: 1, sway: 1, own: {} },
  smasher: {
    // tall and heavy: everything big, the body thrown after the shuttle
    small: 1.2,
    early: 1.05,
    hold: 1.25,
    sit: -0.02,
    air: 1.15,
    sway: 1.22,
    own: {
      'fore.drive': {
        load: [
          [0.46, 0, -0.2],
          [0.5, 0.35, -0.8],
          [0.5, -0.4, -0.8],
        ],
        end: [
          [-0.34, 0.1, 0.26],
          [-0.8, 0.1, -0.55],
          [0.4, -0.5, 0.7],
        ],
      },
      'fore.clear': {
        end: [
          [-0.3, 0.38, 0.14],
          [-0.35, 0.3, -0.88],
          [0.3, 0.2, 0.9],
        ],
      },
      'over.smash': {
        arch: 1.5,
        bow: 1.8,
        load: [
          [0.26, 0.2, -0.34],
          [-0.35, 0.05, -0.94],
          [0.9, 0.25, -0.6],
        ],
        end: [
          [-0.34, -0.48, 0.16],
          [-0.3, -0.62, -0.72],
          [0.4, 0.4, 0.7],
        ],
      },
      highback: {
        through: 1.45,
        end: [
          [0.24, 0.43, 0.22],
          [0.72, 0.62, -0.2],
          [0.5, -0.45, 0.4],
        ],
      },
      'back.drive': {
        end: [
          [0.38, 0.1, 0.38],
          [0.52, 0.8, 0.15],
          [0.6, -0.7, -0.1],
        ],
      },
      'back.clear': {
        end: [
          [0.34, 0.46, 0.05],
          [0.4, 0.6, -0.7],
          [0.6, -0.3, 0.4],
        ],
      },
    },
  },
  wall: {
    // sits low, racket always in front, short firm punches and straight back to guard
    small: 0.5,
    early: 1.2,
    hold: 0.55,
    sit: 0.07,
    air: 0.7,
    sway: 0.8,
    own: {
      // the racket never leaves the front: out, and back to guard
      'over.clear': {
        end: [
          [0, 0.08, 0.5],
          [-0.25, 0.1, 0.96],
          [0.6, -0.2, 0.2],
        ],
      },
      'over.smash': {
        bow: 0.8,
        end: [
          [-0.1, -0.15, 0.5],
          [-0.3, -0.7, 0.65],
          [0.6, 0.1, 0.2],
        ],
      },
      highback: {
        end: [
          [0.13, 0.48, 0.25],
          [0.35, 0.92, 0],
          [0.5, -0.45, 0.4],
        ],
      },
      'back.drive': {
        end: [
          [0.14, 0.03, 0.52],
          [0.35, 0.72, 0.6],
          [0.5, -0.8, 0.2],
        ],
      },
      'fore.drive': {
        end: [
          [0.06, 0, 0.53],
          [-0.35, 0.7, 0.62],
          [0.5, -0.8, 0.1],
        ],
      },
      'back.clear': {
        end: [
          [0.18, 0.22, 0.46],
          [0.3, 0.92, 0.25],
          [0.6, -0.6, 0.3],
        ],
      },
      'fore.clear': {
        end: [
          [-0.02, 0.22, 0.48],
          [-0.25, 0.92, 0.3],
          [0.5, -0.6, 0.2],
        ],
      },
    },
  },
  trickster: {
    // loose wrist, nothing shows until the last moment, then the strings are wiped across the shuttle
    small: 0.8,
    early: 0.85,
    hold: 1.5,
    float: 0.05,
    sit: -0.01,
    air: 1,
    sway: 0.9,
    own: {
      // held out in front as if for a net shot, then a flick of the wrist and the strings wiped across
      'back.drive': {
        coil: 0.75,
        prep: [
          [0, 0.02, 0.44],
          [-0.2, 0.93, 0.3],
          [0.55, -0.4, 0.6],
        ],
        load: [
          [-0.04, 0.02, 0.44],
          [-0.75, 0.6, 0.15],
          [0.6, -0.1, 0.7],
        ],
        lag: [
          [0.02, 0, 0.48],
          [-0.95, 0.1, 0.2],
          [0.6, -0.2, 0.6],
        ],
        end: [
          [0.1, 0.05, 0.54],
          [0.9, -0.3, 0.3],
          [0.5, -0.7, 0.2],
        ],
      },
      'fore.drive': {
        coil: -0.3,
        load: [
          [0.26, 0.02, 0.38],
          [0.75, 0.6, 0.1],
          [0.5, -0.8, 0],
        ],
        lag: [
          [0.24, 0, 0.44],
          [0.95, 0.1, 0.25],
          [0.5, -0.8, 0],
        ],
        end: [
          [0.12, 0.05, 0.54],
          [-0.88, -0.3, 0.35],
          [0.5, -0.7, 0.1],
        ],
      },
      'over.drop': {
        end: [
          [0.2, 0.16, 0.46],
          [0.72, 0.1, 0.68],
          [0.8, -0.2, 0],
        ],
        through: 0.1,
      }, // sliced the other way
      'over.clear': {
        out: [
          [0.08, 0.42, 0.36],
          [0, 0.72, 0.68],
          [0.7, 0.2, 0],
        ],
        end: [
          [0.02, 0.2, 0.46],
          [-0.75, 0.3, 0.55],
          [0.7, 0, 0.1],
        ],
      },
      highback: {
        end: [
          [0.14, 0.45, 0.3],
          [0.6, 0.65, 0.35],
          [0.5, -0.45, 0.4],
        ],
      },
      // the strings are wiped across it, and that is all that moves
      'net.fore.drop': {
        stay: 0.75,
        end: [
          [0.1, 0.03, 0.55],
          [-0.85, 0.35, 0.55],
          [0.5, -0.85, 0],
        ],
      },
      'net.back.drop': {
        stay: 0.75,
        end: [
          [0.02, 0.03, 0.56],
          [0.8, 0.35, 0.55],
          [0.55, -0.75, 0.3],
        ],
      },
      'back.drop': {
        end: [
          [0.02, 0.02, 0.57],
          [0.75, 0.15, 0.62],
          [0.5, -0.8, 0.2],
        ],
      },
      'fore.drop': {
        end: [
          [0.16, 0.02, 0.55],
          [-0.78, 0.12, 0.6],
          [0.4, -0.9, 0],
        ],
      },
      'back.clear': {
        lag: [
          [0, -0.16, 0.48],
          [-0.6, -0.55, 0.55],
          [0.6, 0.1, 0.6],
        ],
        end: [
          [0.14, 0.2, 0.5],
          [0.8, 0.55, 0.1],
          [0.6, -0.5, 0.3],
        ],
      }, // a flick from the net-shot position
      'fore.clear': {
        lag: [
          [0.26, -0.16, 0.42],
          [0.45, -0.55, 0.65],
          [0.5, -0.7, 0],
        ],
        end: [
          [0.02, 0.18, 0.5],
          [-0.8, 0.55, 0.05],
          [0.5, -0.6, 0.1],
        ],
      },
    },
  },
  runner: {
    // light on the feet: racket up early, arms wide for balance, already leaving as the shuttle goes
    small: 0.9,
    early: 1.3,
    hold: 0.7,
    sit: 0.01,
    air: 1.3,
    sway: 1.1,
    own: {
      'back.drive': {
        tilt: -0.1,
        prep: [
          [-0.16, 0.08, 0.36],
          [-0.35, 0.92, 0.1],
          [0.6, 0.3, 0.7],
        ],
        end: [
          [0.34, 0.16, 0.42],
          [0.4, 0.88, 0.2],
          [0.6, -0.7, 0],
        ],
      },
      'fore.drive': {
        tilt: 0.1,
        end: [
          [-0.26, 0.24, 0.3],
          [-0.75, 0.65, 0.05],
          [0.4, -0.5, 0.6],
        ],
      },
      'over.clear': {
        end: [
          [-0.3, 0, 0.36],
          [-0.85, -0.2, -0.2],
          [0.4, 0.5, 0.6],
        ],
      },
      'over.smash': {
        arch: 1.3,
        end: [
          [-0.36, -0.24, 0.24],
          [-0.8, -0.45, -0.4],
          [0.3, 0.6, 0.6],
        ],
      },
      highback: {
        tilt: 0.04,
        end: [
          [0.22, 0.45, 0.2],
          [0.62, 0.78, -0.1],
          [0.5, -0.45, 0.4],
        ],
      },
      'back.drop': {
        end: [
          [0.12, 0.12, 0.54],
          [0.05, 0.85, 0.5],
          [0.5, -0.8, 0.2],
        ],
      },
      'back.clear': {
        end: [
          [0.38, 0.36, 0.16],
          [0.85, 0.5, -0.1],
          [0.5, -0.6, 0.3],
        ],
      },
    },
  },
};
export const PLAYS = Object.keys(PLAY);
export const manner = play => PLAY[play] ?? PLAY.allrounder;

const unit = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(x => x / l);
  },
  toward = (a, b, u) => a.map((x, i) => x + (b[i] - x) * u);
const place = ([hand, racket, elbow]) => {
  const l = Math.hypot(...hand);
  return [l > 0.575 ? hand.map(x => (x * 0.575) / l) : hand, unit(racket), unit(elbow)];
};
// Which entry a stroke of the match is, for the shot being played. held: 'net' when it is met close to the net, where even a high one is only tapped, or
// 'block' against a smash or a drive.
export function entry(stroke, shot, high, held) {
  if (held)
    return `${held}.${stroke.includes('backhand') ? 'back' : 'fore'}.${shot === 'drop' || shot === 'clear' ? shot : 'drive'}`;
  if (stroke === 'high backhand') return shot === 'drop' ? 'highback.drop' : 'highback';
  if (stroke === 'round the head') return 'round';
  if (stroke === 'late forehand') return 'late';
  const kind = shot === 'drop' ? 'drop' : shot === 'clear' ? 'clear' : null;
  if (stroke === 'backhand') return `back.${kind ?? 'drive'}`;
  if (high) return `over.${kind ?? 'smash'}`;
  return `fore.${kind ?? 'drive'}`;
}
const made = {};
// A stroke as this player plays it. turn: a number from 0 to 1 that differs from hit to hit, so no two in a row are quite the same.
// big: how much of a lift from the net, or off a smash, is the full swing, 0 to 1. late: a low one taken behind them or deep in the back court, so kept short and steady.
export function strokeOf(name, play = 'allrounder', turn = 0, big = 0, late = false) {
  const v = Math.floor(turn * 4) % 4,
    full = /^(net|block)\..*clear/.test(name) ? Math.round(big * 4) / 4 : 0,
    key = `${name}|${play}|${v}|${full}|${late}`;
  if (made[key]) return made[key];
  const how = manner(play),
    b = { stay: 0, near: 0, slow: 1, ...BANK[name], ...how.own[name] },
    vary = [0, 0.05, -0.05, 0.09][v];
  if (full) {
    // the same racket out in front, and then all of the usual lift
    const lift = name.replace(/^\w+\./, ''),
      all = { ...BANK[lift], ...how.own[lift] };
    for (const k of ['out', 'end']) b[k] = b[k].map((x, i) => toward(x, all[k][i], full));
    for (const [k, to] of [
      ['through', all.through],
      ['hold', all.hold],
      ['stay', 0],
      ['slow', 1],
    ])
      b[k] += (to - b[k]) * full;
  }
  if (late) {
    b.coil *= 0.75;
    b.through = b.coil + (b.through - b.coil) * 0.4;
    b.load = b.load.map((x, i) => toward(b.prep[i], x, 0.5));
    b.lag = b.lag.map((x, i) => toward(b.load[i], x, 0.25));
    b.end = b.end.map((x, i) => toward(b.out[i], x, 0.45));
    Object.assign(b, { near: 0.75, stay: 0.2, slow: 1.8, hold: b.hold + 0.1, tilt: b.tilt * 0.3 });
  }
  const s = { ...b };
  // A smaller or bigger wind-up lies along the line from the preparation to the full one.
  s.load = b.load.map((x, i) => toward(b.prep[i], x, how.small));
  // Not wound up as far, the racket has less of a way to trail. What is held out in front has no way at all.
  s.pre = b.near > 0.8 ? b.lag : (b.pre ?? b.lag.map((x, i) => toward(x, b.out[i], 0.45)));
  if (how.own[name]?.lag) s.pre = b.lag.map((x, i) => toward(x, b.out[i], 0.35));
  if (how.small < 1) s.lag = b.lag.map((x, i) => toward(b.lag[i], b.load[i], (1 - how.small) * 0.35));
  s.end = [toward(b.end[0], b.out[0], vary * 2), toward(b.end[1], b.out[1], vary * 3), b.end[2]];
  for (const k of ['prep', 'load', 'lag', 'pre', 'out', 'end', 'fall']) if (s[k]) s[k] = place(s[k]);
  s.coil *= b.slow > 1.5 ? 1 : how.sway * (1 + vary * 0.5); // nobody throws their shoulders into a steady one
  s.arch *= how.sway;
  s.hold *= how.hold;
  return (made[key] = s);
}
export { BANK };
