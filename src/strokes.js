// The stroke bank: how each shot looks, in five ways of playing. Only looks. When the shuttle is met, and where it goes, is the match's business.
//
// The order of things follows high-speed film of world-class players (Gowitzke & Waddell). Overhead: turn away, elbow high, racket head falls behind,
// elbow leads, forearm turns over last. High backhand: the elbow snaps up as the racket head drops, the arm straightens and stops dead, and only
// the racket carries on. Below the waist the head hangs under the hand; at the waist and above it stays over it.
//
// A position is [hand, racket, elbow], in the turned body's own directions: right, up, forward. hand: from the racket shoulder, in metres (the arm is
// 0.59 long). racket: where the head points. elbow: which way the elbow sticks out.
//   prep  seen early, while the shuttle is still on its way      load  wound right up
//   lag   the elbow has gone, the racket head has not            out   just after the hit: through it      end   where it finishes and is held
// coil / through: how far the shoulders turn away, and back. arch / bow: the back bends, then folds. hold: seconds the finish stays. tilt: sideways lean.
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
};
const low = { arch: 0, bow: 0, hold: 0.1, tilt: 0, crouch: 0.05 };
const BANK = {
  // ---- over the head, forehand side
  'over.smash': {
    ...over,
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
    out: [
      [0.02, 0.36, 0.44],
      [-0.12, 0.3, 0.94],
      [0.6, 0.4, 0],
    ],
    end: [
      [-0.27, -0.12, 0.42],
      [-0.6, -0.55, 0.3],
      [0.5, 0.45, 0.5],
    ],
  },
  'over.drop': {
    // the same turn and the same arm, then all of it goes quiet
    ...over,
    through: 0.3,
    bow: 0.45,
    out: [
      [0.06, 0.38, 0.42],
      [-0.06, 0.55, 0.83],
      [0.7, 0.1, 0],
    ],
    end: [
      [-0.02, 0.12, 0.52],
      [-0.22, -0.1, 0.97],
      [0.7, -0.2, 0.1],
    ],
    hold: 0.17,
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
  // ---- taken behind the body
  late: {
    ...over,
    coil: -1.4,
    through: -0.45,
    arch: 0.6,
    bow: 0.3,
    tilt: 0.12,
    load: [
      [0.34, 0.04, -0.24],
      [0.4, 0.5, -0.75],
      [0.6, -0.2, -0.7],
    ],
    lag: [
      [0.36, 0.1, -0.16],
      [0.35, -0.45, -0.82],
      [0.6, 0.3, -0.5],
    ],
    out: [
      [0.12, 0.2, 0.46],
      [-0.25, 0.5, 0.82],
      [0.6, -0.3, 0],
    ],
    end: [
      [-0.12, 0, 0.46],
      [-0.6, 0.25, 0.72],
      [0.5, -0.5, 0.2],
    ],
  },
  // ---- high backhand: back to the net, elbow first
  highback: {
    coil: 2.05,
    through: 1.45,
    arch: 0.25,
    bow: 0,
    tilt: 0,
    crouch: 0.05,
    prep: [
      [-0.12, -0.08, 0.36],
      [-0.5, 0.72, 0.1],
      [0.45, 0.35, 0.8],
    ],
    load: [
      [-0.24, -0.14, 0.27],
      [-0.5, -0.72, 0.25],
      [0.35, 0.8, 0.7],
    ],
    lag: [
      [-0.04, 0.2, 0.32],
      [-0.35, -0.9, 0.05],
      [0.3, 1, 0.45],
    ],
    out: [
      [0.16, 0.5, 0.2],
      [0.45, 0.8, -0.25],
      [0.2, 0.2, 0.9],
    ],
    end: [
      [0.24, 0.43, 0.2],
      [0.93, 0.12, -0.32],
      [0.1, -0.2, 0.9],
    ],
    hold: 0.2,
  },
  // ---- low forehand: at the net, lifted, or driven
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
    coil: -0.6,
    through: 0.45,
    prep: [
      [0.33, -0.06, 0.12],
      [0.35, 0.82, -0.2],
      [0.5, -0.7, -0.4],
    ],
    load: [
      [0.42, -0.12, -0.05],
      [0.7, 0.3, -0.62],
      [0.4, -0.7, -0.6],
    ],
    lag: [
      [0.36, -0.36, 0.08],
      [0.4, -0.78, -0.45],
      [0.5, -0.4, -0.7],
    ],
    out: [
      [0.02, 0.12, 0.54],
      [-0.1, 0.72, 0.68],
      [0.5, -0.7, 0],
    ],
    end: [
      [-0.22, 0.32, 0.3],
      [-0.5, 0.62, -0.55],
      [0.4, -0.3, 0.8],
    ],
    hold: 0.15,
  },
  'fore.drive': {
    ...low,
    coil: -0.65,
    through: 0.25,
    prep: [
      [0.36, -0.08, 0.1],
      [0.4, 0.85, -0.15],
      [0.5, -0.7, -0.4],
    ],
    load: [
      [0.42, -0.06, -0.08],
      [0.55, 0.62, -0.55],
      [0.4, -0.7, -0.6],
    ],
    lag: [
      [0.4, -0.08, 0.12],
      [0.75, 0.3, -0.55],
      [0.4, -0.7, -0.4],
    ],
    out: [
      [0.06, -0.02, 0.56],
      [-0.2, 0.35, 0.9],
      [0.5, -0.8, 0],
    ],
    end: [
      [-0.16, 0.02, 0.45],
      [-0.8, 0.45, 0.35],
      [0.5, -0.7, 0.3],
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
    coil: 1.3,
    through: 0.2,
    prep: [
      [-0.2, -0.04, 0.34],
      [-0.45, 0.85, 0.05],
      [0.6, 0.15, 0.75],
    ],
    load: [
      [-0.32, -0.12, 0.24],
      [-0.7, 0.45, -0.5],
      [0.6, 0.35, 0.75],
    ],
    lag: [
      [-0.16, -0.26, 0.36],
      [-0.62, -0.72, 0],
      [0.65, 0.35, 0.6],
    ],
    out: [
      [0.12, 0.14, 0.53],
      [0.05, 0.75, 0.66],
      [0.6, -0.5, 0.4],
    ],
    end: [
      [0.3, 0.4, 0.26],
      [0.62, 0.74, -0.2],
      [0.5, -0.6, 0.4],
    ],
    hold: 0.18,
  },
  'back.drive': {
    ...low,
    coil: 1.3,
    through: 0.35,
    prep: [
      [-0.18, -0.04, 0.35],
      [-0.45, 0.85, 0.05],
      [0.6, 0.1, 0.75],
    ],
    load: [
      [-0.32, -0.05, 0.24],
      [-0.72, 0.5, -0.45],
      [0.6, 0.2, 0.75],
    ],
    lag: [
      [-0.1, -0.02, 0.42],
      [-0.9, 0.3, -0.05],
      [0.65, 0.1, 0.7],
    ],
    out: [
      [0.14, 0.02, 0.55],
      [0.2, 0.4, 0.88],
      [0.5, -0.7, 0.3],
    ],
    end: [
      [0.3, 0.06, 0.42],
      [0.88, 0.4, 0.12],
      [0.4, -0.8, 0.2],
    ],
    hold: 0.15,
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
        through: 1.05,
        end: [
          [0.42, 0.26, 0.18],
          [0.78, -0.35, -0.5],
          [0.1, -0.4, 0.8],
        ],
      },
      'back.drive': {
        end: [
          [0.44, 0.1, 0.24],
          [0.85, 0.1, -0.5],
          [0.3, -0.8, 0.2],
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
          [0.18, 0.47, 0.22],
          [0.72, 0.55, -0.3],
          [0.1, 0, 0.9],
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
        load: [
          [-0.2, -0.02, 0.32],
          [-0.75, -0.5, 0.4],
          [0.35, 0.85, 0.6],
        ],
        end: [
          [0.14, 0.44, 0.3],
          [0.8, -0.2, 0.5],
          [0.1, 0.2, 0.9],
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
          [0.4, 0.22, 0.26],
          [0.75, 0.65, -0.1],
          [0.4, -0.7, 0.3],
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
        tilt: 0.12,
        end: [
          [0.34, 0.4, 0.14],
          [0.9, 0.4, -0.2],
          [0.1, -0.3, 0.9],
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
// Which entry a stroke of the match is, for the shot being played.
export function entry(stroke, shot, high) {
  if (stroke === 'high backhand') return 'highback';
  if (stroke === 'round the head') return 'round';
  if (stroke === 'late forehand') return 'late';
  const kind = shot === 'drop' ? 'drop' : shot === 'clear' ? 'clear' : null;
  if (stroke === 'backhand') return `back.${kind ?? 'drive'}`;
  if (high) return `over.${kind ?? 'smash'}`;
  return `fore.${kind ?? 'drive'}`;
}
const made = {};
// A stroke as this player plays it. turn: a number from 0 to 1 that differs from hit to hit, so no two in a row are quite the same.
export function strokeOf(name, play = 'allrounder', turn = 0) {
  const v = Math.floor(turn * 4) % 4,
    key = `${name}|${play}|${v}`;
  if (made[key]) return made[key];
  const how = manner(play),
    b = { ...BANK[name], ...how.own[name] },
    vary = [0, 0.05, -0.05, 0.09][v];
  const s = { ...b };
  // A smaller or bigger wind-up lies along the line from the preparation to the full one.
  s.load = b.load.map((x, i) => toward(b.prep[i], x, how.small));
  if (how.small < 1) s.lag = b.lag.map((x, i) => toward(b.lag[i], b.load[i], (1 - how.small) * 0.35));
  s.end = [toward(b.end[0], b.out[0], vary * 2), toward(b.end[1], b.out[1], vary * 3), b.end[2]];
  for (const k of ['prep', 'load', 'lag', 'out', 'end']) s[k] = place(s[k]);
  s.coil *= how.sway * (1 + vary * 0.5);
  s.arch *= how.sway;
  s.hold *= how.hold;
  return (made[key] = s);
}
export { BANK };
