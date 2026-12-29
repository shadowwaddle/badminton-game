// What two phones may say to each other, and the check on everything that arrives. Nothing from the other side is trusted: a message
// is rebuilt field by field from numbers in range and words we know, or dropped. Each phone sees itself on the near side (player 0),
// so everything about the court is turned half a turn here, on the way in.
import { clamp } from '../physics.js';
import { cleanLook } from './look.js';
import { HEIGHTS, MIDDLE } from '../heights.js';
import { STYLES } from './styles.js';

export const VERSION = 4; // raise it whenever the messages change: two different versions do not play each other
export const PREFIX = `feather-v${VERSION}-`;
export const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I/L
export const CODE = 5,
  NAME = 12;
export const newCode = (random = n => crypto.getRandomValues(new Uint32Array(n))) =>
  Array.from(random(CODE), n => LETTERS[n % LETTERS.length]).join('');
export const cleanCode = s =>
  [...String(s ?? '').toUpperCase()]
    .filter(c => LETTERS.includes(c))
    .slice(0, CODE)
    .join('');
export const cleanName = s =>
  [
    ...String(s ?? '')
      .slice(0, 80)
      .normalize('NFKC')
      .replace(/[^\p{L}\p{N} _.'-]/gu, '')
      .trim(),
  ]
    .slice(0, NAME)
    .join('') || 'Player';

export const SHOTS = ['drop', 'clear', 'smash', 'drive'];
export const STROKES = ['jump forehand', 'forehand', 'round the head', 'late forehand', 'high backhand', 'backhand'];
export const STEPS = ['step', 'lunge', 'dive', 'jump'];
export const SWINGS = ['hit', 'back', 'fore', 'feed', 'miss', 'flick']; // a shot, two serves, sending it over between points, air, a flicked serve
export const EMOTES = ['Nice shot!', 'So close!', 'Good game!', 'Well played!'];
const RESTS = ['down', 'pick', 'held', 'wind', 'over'];
const NAMES = [
  ...['Short serve', 'High serve', 'Flick serve', 'Drive serve', 'Net kill', 'Stick smash', 'Jump smash', 'Smash'],
  ...['Push', 'Drive', 'Net shot', 'Drop', 'Block', 'Punch clear', 'Clear', 'Lift'],
];
const KNOWN = new Set(NAMES);
for (const n of NAMES) for (const l of ['Round-the-head', 'Late', 'Backhand']) KNOWN.add(`${l} ${n.toLowerCase()}`);
for (const n of [...KNOWN]) KNOWN.add(`Held ${n.toLowerCase()}`);
export const shotName = s => (KNOWN.has(s) ? s : 'Shot');
const WHY = ['Net', 'Short', 'Out', 'Service fault', 'Ace'];
export const TOP_SPEED = 140; // metres a second: a little above the hardest smash there is

// Any bad field throws, and the whole message is dropped.
const bad = () => {
  throw new Error('bad message');
};
const num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : bad()),
  int = (v, lo, hi) => (Number.isInteger(v) && v >= lo && v <= hi ? v : bad()),
  one = (v, list) => list[int(v, 0, list.length - 1)],
  arr = (v, n) => (Array.isArray(v) && v.length === n ? v : bad()),
  when = v => num(v, -1e7, 1e7);
const spot = (v, x = 7, z = 9.5) => {
  const [a, b, c] = arr(v, 3);
  return { x: -num(a, -x, x), y: num(b, 0, 9), z: -num(c, -z, z) };
};
const speed = v => {
  const [x, y, z] = arr(v, 3).map(n => num(n, -999, 999)),
    l = Math.hypot(x, y, z),
    k = l > TOP_SPEED ? TOP_SPEED / l : 1;
  return { x: -x * k, y: y * k, z: -z * k };
};

const EVENTS = {
  me: e => ({
    name: cleanName(e.name),
    look: cleanLook(e.look),
    style: Object.hasOwn(STYLES, e.style) ? String(e.style) : 'allrounder',
    want: int(e.want, 0, 1e6),
    target: e.target === 21 ? 21 : 11,
  }),
  start: e => ({
    match: int(e.match, 1, 1e6),
    target: e.target === 21 ? 21 : 11,
    server: 1 - int(e.server, 0, 1),
    // [host's, guest's], so that both sides start from the very same pair
    styles: arr(e.styles, 2).map(x => (Object.hasOwn(STYLES, x) ? String(x) : 'allrounder')),
    heights: arr(e.heights, 2).map(x => (Object.hasOwn(HEIGHTS, x) ? String(x) : MIDDLE)),
  }),
  hit: e => ({
    r: int(e.r, 1, 1e10),
    s: int(e.s, 1, 1e5),
    t: when(e.t),
    p: spot(e.p, 4.5, 8.5),
    v: speed(e.v),
    name: shotName(e.name),
    kmh: Math.round(num(e.kmh, 0, TOP_SPEED * 3.6)),
    q: num(e.q, 0, 1),
    err: num(e.err, -1, 1),
    held: num(e.held, 0, 1),
    air: e.air === 1,
    serve: e.serve === 1,
  }),
  miss: e => ({ r: int(e.r, 1, 1e10), s: int(e.s, 1, 1e5) }),
  point: e => ({
    r: int(e.r, 1, 1e10),
    s: int(e.s, 1, 1e5),
    winner: 1 - int(e.winner, 0, 1),
    clean: e.clean === true,
    why: WHY.includes(e.why) ? e.why : shotName(e.why),
    spot: spot(e.spot, 40, 40),
    score: arr(e.score, 2)
      .map(n => int(n, 0, 30))
      .reverse(),
    games: arr(e.games, 2)
      .map(n => int(n, 0, 2))
      .reverse(),
  }),
  rest: e => ({
    r: int(e.r, 1, 1e10),
    t: when(e.t),
    stage: one(e.stage, RESTS),
    p: e.p == null ? null : spot(e.p, 40, 40),
    v: e.v == null ? null : speed(e.v),
  }),
  rally: e => ({
    r: int(e.r, 1, 1e10),
    server: 1 - int(e.server, 0, 1),
    score: arr(e.score, 2)
      .map(n => int(n, 0, 30))
      .reverse(),
    games: arr(e.games, 2)
      .map(n => int(n, 0, 2))
      .reverse(),
    walked: e.walked === true,
    again: e.again === true,
  }),
  emote: e => ({ text: one(e.i, EMOTES) }),
  bye: () => ({}),
};
export function cleanEvent(e) {
  try {
    return Object.hasOwn(EVENTS, e?.k) ? { k: e.k, ...EVENTS[e.k](e) } : null;
  } catch {
    return null;
  }
}

const r3 = n => Math.round(n * 1e3) / 1e3,
  r4 = n => Math.round(n * 1e4) / 1e4;
// How a player is moving, for the other side to draw. Times are on the shared clock.
export function packState(g) {
  const p = g.players[0],
    s = p.step,
    w = p.swing && g.now - p.swing.at < 1 ? p.swing : null,
    key = p.pending?.key ?? p.key,
    lunge = p.lungeDir && g.now < p.lungeUntil + 0.3;
  return {
    r: g.rally,
    t: r4(g.now),
    p: [r3(p.x), r3(p.y), r3(p.z)],
    v: [r3(p.vx), r3(p.vy), r3(p.vz)],
    f: r3(p.face),
    b: r3(p.stamina),
    k: SHOTS.indexOf(key) + 1,
    ka: r4(p.keyAt),
    h: p.key && g.holding(p) > 0 ? r4(p.sweet.t) : 0,
    sp: r4(p.splitAt),
    st: p.stance === 'square' ? 1 : 0,
    i: p.idle > 0.3 ? 1 : 0,
    c: p.load ? r4(p.load.at) : 0, // knees bent for a big jump since, and how big the one they are in is
    j: p.y > 0 ? r3(p.lift) : 0,
    w: w
      ? [
          r4(w.from),
          r4(w.at),
          w.feed ? 3 : w.serve ? SWINGS.indexOf(w.serve) : w.pt ? 0 : 4,
          Math.max(0, STROKES.indexOf(w.stroke)),
          ...(w.pt ? [r3(w.pt.x), r3(w.pt.y), r3(w.pt.z)] : [0, 0, 0]),
        ]
      : 0,
    m: s ? [STEPS.indexOf(s.kind), r4(s.t0), r3(s.T), r3(s.len), r3(s.x), r3(s.z), s.dash ? 1 : 0] : 0,
    l: lunge ? [r4(p.lungeUntil), r3(p.lungeDir.x), r3(p.lungeDir.z), p.diving ? 1 : 0] : 0,
  };
}
export function cleanState(s) {
  try {
    const t = when(s.t),
      near = v => (Math.abs(when(v) - t) < 12 ? v : t - 9),
      [vx, vy, vz] = arr(s.v, 3).map(n => num(n, -12, 12)),
      p = spot(s.p, 6, 9);
    p.y = Math.min(p.y, 1.5);
    // Always on the far side of the net.
    p.z = Math.min(p.z, -0.4);
    const w = s.w === 0 ? null : arr(s.w, 7),
      m = s.m === 0 ? null : arr(s.m, 7),
      l = s.l === 0 ? null : arr(s.l, 4),
      kind = w && one(w[2], SWINGS);
    return {
      r: int(s.r, 1, 1e10),
      t,
      ...p,
      vx: -vx,
      vy,
      vz: -vz,
      face: num(s.f, -7, 7),
      stamina: num(s.b, 0, 1),
      key: int(s.k, 0, 4) ? SHOTS[s.k - 1] : null,
      keyAt: near(s.ka),
      hold: s.h === 0 ? 0 : near(s.h),
      splitAt: near(s.sp),
      idle: s.i === 1 ? 9 : 0,
      load: s.c === 0 ? 0 : near(s.c),
      lift: num(s.j, 0, 1),
      stance: s.st === 1 ? 'square' : 'long',
      swing: w && {
        from: near(w[0]),
        at: near(w[1]),
        pt: kind === 'miss' ? null : spot(w.slice(4)),
        ...(kind === 'hit' ? { stroke: one(w[3], STROKES) } : kind === 'feed' ? { feed: true } : {}),
        ...(['back', 'fore', 'flick'].includes(kind) ? { serve: kind } : {}),
      },
      step: m && {
        kind: one(m[0], STEPS),
        t0: near(m[1]),
        T: num(m[2], 0.05, 2),
        len: num(m[3], 0, 4),
        x: -num(m[4], -1, 1),
        z: -num(m[5], -1, 1),
        k: 1,
        dash: m[6] === 1,
      },
      lunge: l && { until: near(l[0]), x: -num(l[1], -1, 1), z: -num(l[2], -1, 1), dive: l[3] === 1 },
    };
  } catch {
    return null;
  }
}
