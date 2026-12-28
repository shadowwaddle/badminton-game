// The places Feather is played in. All of them are real sports halls, drawn in the same way; each has its own plan, paint and light.
// Colours: deep teal, slate, foam white and sand, with a deep red for what matters.
const INK = 0x23475a,
  TEAL = 0x4e8690,
  SAND = 0xd9c4a0,
  RED = 0xa63d45,
  FOAM = 0xf6efdf;

// How a place is lit, calm and at the height of a match. key: under the lamps. far: everywhere else. pane: what the windows let in.
// lit, shade: the light and the dark side of the people on court.
const DAY = {
  calm: { key: 0xfffaf0, far: 0xdfe8ea, pane: 0xfdf6e6, lamp: 0xfffdf6, lit: 0xfff6e6, shade: 0x8a99b4 },
  wild: { key: 0xffeed4, far: 0x324468, pane: 0x42577f, lamp: 0xfff2d8, lit: 0xffe9cf, shade: 0x55658f },
};
const NIGHT = {
  calm: { key: 0xfff6e8, far: 0x7f90aa, pane: 0x33466f, lamp: 0xfffaf0, lit: 0xfff4e4, shade: 0x7283a4 },
  wild: { key: 0xffeed8, far: 0x28375a, pane: 0x25345a, lamp: 0xfff2d8, lit: 0xffead2, shade: 0x4d5d88 },
};

// The club behind the front page: evening, the lamps over the court are on and everybody else sits in the dark.
const LATE = { key: 0xe9eefb, far: 0x2b3857, pane: 0x4b6696, lamp: 0xf4f7ff, lit: 0xeef0fa, shade: 0x56658f };
export const EVENING = { calm: LATE, wild: LATE };

const club = {
  // half the width, both ends, the height of the walls and of the roof's ridge. The highest lift there is goes up 11.5 m: all steel stays above 12.
  room: { x: 10.4, back: -14, front: 14.6, eave: 12.3, ridge: 14.2 },
  wall: { kind: 'block', top: 0xb9c7c6, low: 0x7f9ca1, rail: RED, wood: 0xb99a74, base: INK },
  roof: 0xc9cfcb,
  steel: 0x6d7f86,
  pitched: true,
  sun: true, // high windows along the sides
  floor: 0xb39670,
  mat: { in: 0x2e727a, out: 0x28626b, ink: 0xe6ecdf, text: 'FEATHER CLUB' },
  next: null, // the courts next door, if there is room for them
  gym: null, // the colour of a basketball court painted under everything
  // Where people sit. at: how far out the first row is. rows, rise: how many, and how much higher each one is. a, b: from where to where.
  // seat: the colour of the chairs, or nothing for a plank to sit on.
  stands: [
    { side: 'left', at: 6.75, rows: 3, rise: 0.36, a: -7.4, b: 6.4 },
    { side: 'right', at: 6.75, rows: 3, rise: 0.36, a: -7.4, b: 6.4 },
    { side: 'back', at: 10.1, rows: 3, rise: 0.36, a: -4.6, b: 4.6 },
  ],
  step: [0x7f9ca1, 0xc7aa82],
  lamps: { rows: [-3.9, 3.9], y: 9.8, n: 5, gap: 3.5 },
  score: { x: -5.2, y: 5.05, w: 3.5, title: '' },
  doors: [-7.4, 7.4],
  flags: { x: [3.6, 5.4, 7.2], y: 4.85, words: ['', '', ''], paint: [INK, RED, TEAL], front: [SAND, FOAM, FOAM] },
  boards: null, // low boards round the court: [ground, letters, words]
  lit: 0, // how much light of their own the boards have
  judges: false,
  chair: TEAL,
  crowd: 1,
  mood: DAY,
};
export const THEMES = {
  club,
  // A school gym: small and warm. Brick, wall bars, hoops, a bench or two, the court painted straight onto the boards.
  school: {
    ...club,
    room: { x: 9.6, back: -12.6, front: 14, eave: 12.9, ridge: 12.9 },
    wall: { kind: 'brick', top: 0xd9cdb4, low: 0xb8836a, rail: INK, wood: null, base: 0x7d4a3c },
    roof: 0xd6cdb8,
    steel: 0xe2d8c2,
    pitched: false,
    floor: 0xc29a68,
    mat: { wood: true, in: 0xad7445, out: 0xc29a68, ink: 0xf6efdf, text: 'OTTERS' },
    gym: 0x2f5f6e,
    stands: [
      { side: 'left', at: 7.2, rows: 2, rise: 0.32, a: -6.4, b: 5.2 },
      { side: 'right', at: 7.2, rows: 2, rise: 0.32, a: -6.4, b: 5.2 },
    ],
    step: [0xa87f58, 0xd0aa78],
    lamps: { rows: [-3.9, 3.9], y: 9.4, n: 4, gap: 4.4 },
    score: { x: 0, y: 4.75, w: 2.7, title: 'HOME OF THE OTTERS' },
    doors: [-7.2],
    flags: {
      x: [2.6, 3.75, 4.9],
      y: 4.7,
      small: true,
      words: ['TRACK', 'CHESS', 'SWIM'],
      paint: [INK, RED, TEAL],
      front: [SAND, FOAM, FOAM],
    },
    hoops: true,
    bars: true,
    chair: 0xc27a4a,
    crowd: 0.35,
    mood: {
      calm: { ...DAY.calm, key: 0xfff6e2, far: 0xefe4d2, shade: 0x9a9aa8 },
      wild: { ...DAY.wild, far: 0x4b4a62, shade: 0x5e6486 },
    },
  },
  // The county hall, where the college league plays: three courts side by side, and stands beyond them.
  college: {
    ...club,
    room: { x: 18, back: -14.5, front: 17, eave: 12.3, ridge: 14.8 },
    wall: { kind: 'block', top: 0xc3cbd0, low: 0x6f86a0, rail: 0xd9a24c, wood: 0xb99a74, base: 0x24395c },
    roof: 0xcdd3d6,
    steel: 0x62748a,
    floor: 0xb99f78,
    mat: { in: 0x35628f, out: 0x2c527b, ink: 0xe9e2c8, text: 'COUNTY HALL' },
    next: 0x3f6d72,
    stands: [
      { side: 'left', at: 15.1, rows: 4, rise: 0.38, a: -11.4, b: 6.4, seat: 0xd09a48 },
      { side: 'right', at: 15.1, rows: 4, rise: 0.38, a: -11.4, b: 6.4, seat: 0xd09a48 },
      { side: 'back', at: 10.6, rows: 4, rise: 0.38, a: -5, b: 5, seat: 0xd09a48 },
    ],
    step: [0x8794a0, 0x9ba7b0],
    lamps: { rows: [-14.4, -5.4, 5.4, 14.4], y: 10.4, n: 6, gap: 3.9 },
    score: { x: -9.2, y: 5.6, w: 4, title: 'COUNTY HALL' },
    doors: [-12.6, 12.6],
    flags: {
      x: [6.8, 8.5, 10.2, 11.9],
      y: 5.5,
      words: ['1998', '2009', '2017', '2022'],
      paint: [0x24395c, 0xd09a48, TEAL, 0x24395c],
      front: [SAND, FOAM, FOAM, SAND],
    },
    boards: [
      ['#24395c', '#f2dfae', 'COUNTY HALL'],
      ['#e9e4d6', '#24395c', 'GO HERONS'],
      ['#d09a48', '#1e2f4c', 'STUDENT NIGHT'],
      ['#3f6d72', '#f6efdf', 'COLLEGE LEAGUE'],
    ],
    judges: true,
    chair: 0xd09a48,
    crowd: 0.6,
  },
  // The academy: white, quiet, nobody watching but coaches. Court after court.
  academy: {
    ...club,
    room: { x: 18, back: -14.5, front: 17, eave: 13, ridge: 13 },
    wall: { kind: 'panel', top: 0xe1e6e4, low: 0xc3d0d0, rail: RED, wood: 0xcdb692, base: 0x3f5662 },
    roof: 0xe2e6e4,
    steel: 0xb3c0c3,
    pitched: false,
    floor: 0xcdb48c,
    mat: { in: 0x3f7486, out: 0x355f70, ink: 0xf2f3ea, text: 'NATIONAL ACADEMY' },
    next: 0x3b6b7b,
    stands: [
      { side: 'left', at: 15.4, rows: 2, rise: 0.36, a: -9, b: 5 },
      { side: 'right', at: 15.4, rows: 2, rise: 0.36, a: -9, b: 5 },
    ],
    step: [0xaebcbf, 0xd6c19c],
    lamps: { rows: [-14.4, -5.4, 5.4, 14.4], y: 10.4, n: 6, gap: 3.9 },
    score: { x: -5.6, y: 5.1, w: 3.2, title: 'ONE MORE' },
    doors: [-11.4, 11.4],
    flags: {
      x: [3.4, 4.9, 6.4],
      y: 4.9,
      words: ['FEET', 'TOUCH', 'NERVE'],
      paint: [INK, TEAL, RED],
      front: [FOAM, FOAM, FOAM],
    },
    chair: 0x6f8f99,
    crowd: 0.12,
    mood: { calm: { ...DAY.calm, far: 0xeaf0f0, key: 0xfffdf6 }, wild: { ...DAY.wild, far: 0x3c4e74 } },
  },
  // A national arena: the stands go dark and the court is lit.
  national: {
    ...club,
    room: { x: 15.5, back: -17, front: 18, eave: 12.6, ridge: 14.6 },
    wall: { kind: 'panel', top: 0x5a7188, low: 0x3d566e, rail: RED, wood: null, base: 0x1c3044 },
    roof: 0x3a4a5a,
    steel: 0x55687a,
    sun: false,
    floor: 0x5c6d7a,
    mat: { in: 0x2a747a, out: 0x20545f, ink: 0xe6f0ea, text: 'NATIONAL CHAMPIONSHIPS' },
    stands: [
      { side: 'left', at: 7.4, rows: 8, rise: 0.46, a: -10.6, b: 6.4, seat: 0xb85a48 },
      { side: 'right', at: 7.4, rows: 8, rise: 0.46, a: -10.6, b: 6.4, seat: 0xb85a48 },
      { side: 'back', at: 11.2, rows: 5, rise: 0.46, a: -5.4, b: 5.4, seat: 0xb85a48 },
    ],
    step: [0x44586a, 0x506578],
    lamps: { rows: [-5.2, 5.2], y: 10.6, n: 7, gap: 2.6, rig: true },
    score: { x: 0, y: 7.6, w: 5, title: 'NATIONAL CHAMPIONSHIPS' },
    doors: [-8.6, 8.6],
    flags: {
      x: [-10.4, -8.4, -6.4, 6.4, 8.4, 10.4],
      y: 7.4,
      words: ['WEST', 'COAST', 'LAKES', 'SOUTH', 'HILLS', 'CITY'],
      paint: [INK, RED, TEAL, TEAL, RED, INK],
      front: [SAND, FOAM, FOAM, FOAM, FOAM, SAND],
    },
    boards: [
      ['#1c3044', '#f6efdf', 'NATIONAL CHAMPIONSHIPS'],
      ['#a63d45', '#fff6ea', 'FEATHER SHUTTLES'],
      ['#e9e4d6', '#1c3044', 'LIGHT ON YOUR FEET'],
      ['#4e8690', '#f6efdf', 'LIVE TONIGHT'],
    ],
    lit: 0.55,
    judges: true,
    chair: 0xb85a48,
    crowd: 0.9,
    mood: NIGHT,
  },
  // The world tour: a black bowl, a screen, and one bright rectangle in the middle of it.
  world: {
    ...club,
    room: { x: 17.5, back: -20, front: 21, eave: 13, ridge: 13 },
    wall: { kind: 'drape', top: 0x22344a, low: 0x1b2b3e, rail: 0x2f8f98, wood: null, base: 0x101c2a },
    roof: 0x18222e,
    steel: 0x34465a,
    pitched: false,
    sun: false,
    floor: 0x2c3a4c,
    mat: { in: 0x1f7a80, out: 0x27456a, ink: 0xdcf0ec, text: 'WORLD TOUR' },
    stands: [
      { side: 'left', at: 7.5, rows: 10, rise: 0.56, a: -11.6, b: 6.4, seat: 0x3d6f86 },
      { side: 'right', at: 7.5, rows: 10, rise: 0.56, a: -11.6, b: 6.4, seat: 0x3d6f86 },
      { side: 'back', at: 11.4, rows: 8, rise: 0.56, a: -6, b: 6, seat: 0x3d6f86 },
      { side: 'front', at: 15, rows: 5, rise: 0.56, a: -5, b: 5, seat: 0x3d6f86 },
    ],
    step: [0x26384a, 0x2e4256],
    lamps: { rows: [-5.4, 5.4], y: 10, n: 9, gap: 2.1, rig: true },
    score: { x: 0, y: 7.75, w: 7, title: 'WORLD TOUR', big: true },
    doors: [-9.6, 9.6],
    flags: null,
    boards: [
      ['#12283c', '#8fe6dc', 'WORLD TOUR'],
      ['#17747a', '#ffffff', 'FEATHER SHUTTLES'],
      ['#a63d45', '#fff6ea', 'PLAY THE NEXT ONE'],
      ['#12283c', '#f6efdf', 'LIVE ON EVERY SCREEN'],
    ],
    lit: 0.95,
    judges: true,
    chair: 0x3d7f8c,
    crowd: 1,
    mood: {
      calm: { ...NIGHT.calm, far: 0x5f7294, shade: 0x67799c },
      wild: { ...NIGHT.wild, far: 0x33446c, shade: 0x485886 },
    },
  },
};
