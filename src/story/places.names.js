// Every place that is not a badminton hall: where people stand or sit in it, and good places for the camera. No graphics (places.js builds them).
// Everything is in metres from the middle of that place. You look into it from the front (z +) to the back wall (z -). Seven numbers: from, to, how wide.
const L = Math.PI / 2,
  R = -Math.PI / 2; // looking to the right of the picture, and to the left
export const PLACES = {
  shop: {
    x: 210,
    what: "Rin's string shop under the railway, at night: a wooden counter between the two of you, a stringing machine on it, one lamp, a wall of rackets, reels of string. Trains pass overhead.",
    spots: {
      me: { x: -0.85, z: -0.5, turn: L },
      rin: { x: 0.85, z: -0.5, turn: R },
      stool: { x: -0.75, z: 0.35, turn: L - 0.5, sit: true },
      door: { x: -2, z: -0.9, turn: L },
    },
    cams: {
      wide: [-0.2, 1.55, 3.3, 0, 1.15, -0.6, 40],
      counter: [0, 1.35, 0.9, 0, 0.98, -0.6, 34],
      wall: [0.2, 1.6, 1.2, 0.5, 1.7, -2.2, 36],
    },
  },
  corridor: {
    x: 240,
    what: 'The corridor of a big arena: two benches across from each other, grey concrete, strip lights, a desk with a telephone further down, a big clock over the double doors at the far end, and the light of the court under them.',
    spots: {
      me: { x: -1.12, z: -0.7, turn: L, sit: true },
      nico: { x: 1.12, z: -0.7, turn: R, sit: true },
      standme: { x: -0.7, z: -0.5, turn: L },
      standnico: { x: 0.7, z: -0.5, turn: R },
      desk: { x: -0.75, z: -3.4, turn: 0.3 },
      phone: { x: -0.35, z: -2.9, turn: -2.4 },
      far: { x: 0.3, z: -5.6, turn: 0 },
    },
    cams: {
      wide: [0, 1.5, 3.1, 0, 1.15, -2.5, 42],
      clock: [0, 1.75, -4.6, 0, 2.42, -8.8, 26],
      desk: [0.9, 1.5, -0.6, -0.6, 1.2, -3.4, 36],
      floor: [0, 0.35, 1.6, 0, 0.55, -3, 40],
    },
  },
  hospital: {
    x: 270,
    what: 'A hospital corridor at night: pale green, a row of chairs on each side, a window at the far end, one door with light behind the glass on the right.',
    spots: {
      left: { x: -1.12, z: -0.7, turn: L, sit: true },
      left2: { x: -1.12, z: -1.3, turn: L, sit: true },
      right: { x: 1.12, z: -0.7, turn: R, sit: true },
      door: { x: 0.8, z: -2.2, turn: -0.6 },
      stand: { x: -0.5, z: -0.9, turn: 0.4 },
      far: { x: 0, z: -6, turn: 0 },
    },
    cams: {
      wide: [0, 1.5, 3.1, 0, 1.1, -2.5, 42],
      chairs: [0.9, 1.3, 0.7, -0.9, 1.0, -1, 36],
      door: [-0.7, 1.5, 0.4, 0.9, 1.3, -2.4, 34],
    },
  },
  care: {
    x: 300,
    what: "The room where Coach lives from chapter 3 on: a tall window on the left with the light coming in, an armchair by it, a second chair, a bed behind, a broom in the corner, a photo turned to the wall. more: { ladder: true } puts the step ladder under the lamp (spot 'ladder' is up on it, spot 'hold' beside it). more: { bed: true } for the very end: the bed is in the middle and she is in it.",
    spots: {
      coach: { x: 0.55, z: -0.75, turn: -0.55, sit: true },
      me: { x: -0.6, z: -0.45, turn: 0.75, sit: true },
      stand: { x: -1.2, z: -0.2, turn: 0.9 },
      door: { x: 1.7, z: -0.2, turn: -1 },
      ladder: { x: -0.2, z: -0.56, y: 0.58, turn: 1 },
      hold: { x: -0.72, z: -0.3, turn: 1.9 },
      bed: { x: 0, z: -1.05, turn: 0, sit: true },
      bedside: { x: 0.85, z: -0.7, turn: -0.9, sit: true },
      bedside2: { x: -0.85, z: -0.6, turn: 0.9, sit: true },
    },
    cams: {
      wide: [0.2, 1.5, 3, 0, 1.0, -0.8, 40],
      ladder: [0.5, 1.35, 2.75, 0, 1.3, -0.75, 46],
      up: [0.75, 1.8, 1.4, -0.12, 1.98, -0.6, 38],
      window: [1.3, 1.35, 0.9, -0.9, 1.1, -1, 38],
      bed: [0, 1.45, 1.7, 0, 0.95, -1, 36],
    },
  },
  grave: {
    x: 330,
    what: 'A small cemetery on a hill on a grey Sunday: one plain stone in front, others behind, wet grass, two bare trees, the town far below.',
    spots: {
      mum: { x: -0.55, z: -0.9, turn: 0.5 },
      me: { x: 0.75, z: -0.7, turn: -0.6 },
      path: { x: 1.8, z: 0.4, turn: -2.2 },
      back: { x: -1.7, z: -1.8, turn: 0.6 },
    },
    cams: { wide: [0.4, 1.5, 3.4, 0, 0.95, -1.2, 40], stone: [0.1, 0.95, 0.75, 0, 0.45, -1.5, 32] },
  },
  street: {
    x: 360,
    what: 'A street at night: a house with a front door and one step on the right, a street lamp on the left, dark houses with a few windows lit. more: { snow: true } or { rain: true }.',
    spots: {
      door: { x: 1.05, z: -1.42, y: 0.13, turn: -0.75 },
      step: { x: 0.1, z: -0.75, turn: 2.1 },
      me: { x: -0.7, z: -0.3, turn: 0.4 },
      lamp: { x: -1.5, z: -0.6, turn: 0.7 },
      other: { x: 0.5, z: -0.35, turn: -0.5 },
      far: { x: -0.6, z: -3.4, turn: 0 },
    },
    cams: {
      wide: [-0.2, 1.5, 3.4, 0, 1.15, -1, 42],
      door: [-0.9, 1.45, 1, 0.9, 1.25, -1.2, 34],
      long: [0, 1.3, 2.4, -0.3, 1.2, -4, 30],
    },
  },
  station: {
    x: 390,
    what: 'A bus station at dawn: one bench under a roof, a timetable, an orange strip of sky, a taxi parked where it is not allowed.',
    spots: {
      left: { x: -0.42, z: -0.6, turn: 0.15, sit: true },
      right: { x: 0.42, z: -0.6, turn: -0.15, sit: true },
      stand: { x: 1.4, z: -0.2, turn: -0.9 },
      stand2: { x: -1.4, z: -0.2, turn: 0.9 },
    },
    cams: { wide: [0.3, 1.45, 3.2, 0, 1.05, -0.8, 42], bench: [0, 1.25, 1.55, 0, 0.98, -0.6, 36] },
  },
  train: {
    x: 420,
    what: 'A compartment of a slow train: a big window at the back with the land going past, two seats that face each other, a small table. more: { night: true }.',
    spots: { me: { x: -0.78, z: -0.55, turn: L, sit: true }, other: { x: 0.78, z: -0.55, turn: R, sit: true } },
    cams: { wide: [0, 1.35, 2.3, 0, 1.0, -0.7, 38], window: [-0.5, 1.3, 1, 0.4, 1.2, -1.4, 36] },
  },
  dorm: {
    x: 450,
    what: 'The kitchen of the student house (the clan): a long table, too many mugs, a string of small lamps, a list of who washes up, a night window.',
    spots: {
      a: { x: -0.95, z: -0.1, turn: 0.2, sit: true },
      b: { x: -0.32, z: -0.1, turn: 0.05, sit: true },
      c: { x: 0.32, z: -0.1, turn: -0.05, sit: true },
      d: { x: 0.95, z: -0.1, turn: -0.2, sit: true },
      sink: { x: 1.2, z: -1.5, turn: -0.4 },
      door: { x: -1.7, z: -1, turn: 0.8 },
    },
    cams: { wide: [0, 1.5, 3.1, 0, 1.02, -0.3, 42], table: [0, 1.25, 2, 0, 0.98, -0.2, 40] },
  },
  locker: {
    x: 480,
    what: 'A changing room: a bench, a row of metal lockers with numbers, one lamp. more: { white: true } is the academy: clean, cold and bright. Without it: a sports hall that has seen better days.',
    spots: {
      left: { x: -0.5, z: -0.6, turn: 0.35, sit: true },
      right: { x: 0.5, z: -0.6, turn: -0.35, sit: true },
      me: { x: -0.65, z: -0.2, turn: L },
      other: { x: 0.65, z: -0.2, turn: R },
      door: { x: 1.9, z: -0.4, turn: -1.2 },
    },
    cams: { wide: [0, 1.5, 3, 0, 1.05, -0.7, 42], bench: [0, 1.25, 1.7, 0, 0.98, -0.7, 36] },
  },
  hotel: {
    x: 510,
    what: "A hotel room high above a city at night: a wide window with a thousand lights, a bed whose edge you sit on, a lamp, a trophy or two on the floor. more: { snow: true }: it snows past the window. more: { warm: true } is Rin's flat above the shop: small, low lamp, plants, and the railway outside.",
    spots: {
      bed: { x: -0.35, z: -0.6, turn: 0.3, sit: true },
      bed2: { x: 0.4, z: -0.6, turn: -0.3, sit: true },
      window: { x: 0.7, z: -1.6, turn: PI() },
      stand: { x: 1.1, z: -0.4, turn: -0.9 },
      door: { x: -1.7, z: -0.7, turn: 1 },
    },
    cams: { wide: [0.2, 1.45, 3, 0, 1.05, -0.9, 42], window: [-0.2, 1.4, 0.7, 0.6, 1.35, -2.2, 38] },
  },
  cinema: {
    x: 540,
    what: 'A dark cinema, seen from the screen: rows of seats full of dark heads, and the light of the film moving over the faces in front.',
    spots: {
      a: { x: -1.3, z: 0, turn: 0, sit: true },
      b: { x: -0.65, z: 0, turn: 0, sit: true },
      c: { x: 0, z: 0, turn: 0, sit: true },
      d: { x: 0.65, z: 0, turn: 0, sit: true },
      e: { x: 1.3, z: 0, turn: 0, sit: true },
      back: { x: 0.5, z: -1.1, y: 0.3, turn: 0, sit: true },
      stand: { x: 0, z: 0.9, turn: 0 },
    },
    cams: { wide: [0, 1.5, 3.3, 0, 1.15, -0.8, 42], row: [0.5, 1.3, 2, 0, 1.08, -0.2, 38] },
  },
  row: {
    x: 570,
    what: 'The front row of an arena, seen from the court: six numbered seats behind a barrier, and a dark hall full of people behind them. more: { empty: true }: nobody behind either.',
    spots: {
      a: { x: -1.5, z: 0, turn: 0, sit: true },
      b: { x: -0.9, z: 0, turn: 0, sit: true },
      c: { x: -0.3, z: 0, turn: 0, sit: true },
      d: { x: 0.3, z: 0, turn: 0, sit: true },
      e: { x: 0.9, z: 0, turn: 0, sit: true },
      f: { x: 1.5, z: 0, turn: 0, sit: true },
      up: { x: 0.3, z: 0.05, turn: 0 },
      court: { x: 0, z: 1.9, turn: PI() },
    },
    cams: {
      wide: [0, 1.4, 3.9, 0, 1.15, -0.3, 42],
      seats: [0.6, 1.25, 2.3, 0, 1.05, 0, 40],
      below: [0.2, 0.7, 2.8, 0, 1.3, 0, 40],
    },
  },
  office: {
    x: 600,
    what: "Coach's office at Riverside: a desk with an old telephone and a pen on it, a window into the hall, a shelf of score books, a calendar.",
    spots: {
      me: { x: -0.65, z: -0.4, turn: L - 0.3 },
      desk: { x: 0.6, z: -1.35, turn: -0.35 },
      door: { x: -1.7, z: -0.9, turn: 1 },
    },
    cams: { wide: [0, 1.5, 2.9, 0, 1.1, -0.8, 40], phone: [-0.1, 1.35, 0.7, 0.25, 0.85, -0.6, 32] },
  },
  yard: {
    x: 630,
    what: 'Behind the house, a summer evening: a washing line with sheets on it, which is the net, grass, a wall with a window that somebody closes.',
    spots: {
      little: { x: -1.15, z: -0.5, turn: L },
      dad: { x: 1.25, z: -0.6, turn: R },
      window: { x: 2.05, z: -2.72, turn: -0.4 },
    },
    cams: {
      wide: [-2.9, 1.5, 3.3, 0.35, 1.0, -0.9, 40],
      window: [0.35, 1.5, -0.35, 1.95, 1.5, -2.8, 36],
      dad: [0.3, 1.5, 1.15, 1.2, 1.38, -0.6, 32],
      little: [-0.45, 1.15, 1.1, -1.12, 1.02, -0.5, 32],
    },
  },
  // these three are from the first chapter, and they count from the middle of the world: use inCar(who, x), inBus(x), atTable(x) for the seats
  home: {
    x: 0,
    what: 'The kitchen at home. atTable(-0.45) and atTable(0.45) are the two chairs. Standing: x 159 to 162, z -1.5 to -0.8. The window is at 159.05, 1.75, -2.3.',
    spots: {
      sink: { x: 161.35, z: -1.45, turn: -0.35 },
      window: { x: 159.3, z: -1.7, turn: 0.4 },
      by: { x: 161.05, z: -1.15, turn: -0.6 },
    },
    cams: {
      wide: [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42],
      table: [160, 1.3, 1.7, 160, 1, 0, 34],
      window: [159.6, 1.5, 0.6, 159.05, 1.6, -2.3, 36],
    },
  },
  car: {
    x: 0,
    what: 'You look in through the windscreen. inCar(id, 0.38) drives, inCar(id, -0.38) sits beside, inCar(id, -0.02, { z: -0.72 }) sits behind.',
    spots: {},
    cams: { both: [60, 1.4, 1.72, 60, 1.13, 0, 36], back: [60, 1.35, 1.2, 60, 1.15, -0.8, 34] },
  },
  bus: {
    x: 0,
    what: 'The last bus. inBus(-0.72), inBus(0.72).',
    spots: {},
    cams: { wide: [110, 1.5, 2.3, 110, 1.1, -1, 40] },
  },
};
function PI() {
  return Math.PI;
}
// spot('shop', 'rin', { do: 'cross', look: 'sen' })
export const spot = (place, name, more = {}) => ({ ...PLACES[place].spots[name], ...more });
export const CAM = Object.fromEntries(Object.entries(PLACES).map(([n, p]) => [n, p.cams]));
