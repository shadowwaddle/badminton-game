// The rules of the year. The calendar is fixed; everything in it hangs on what you did. Nothing in here is drawn.
import { w, match, easy, fixed, sound, look } from './kit.js';
import { FOES, foe, start, KNOWS, aged } from './foes.js';
import { shares, sign } from './growth.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const LADDER = [
  'nico',
  'priya',
  'dana',
  'milo',
  'greta',
  'arjun',
  'zofia',
  'femi',
  'daniel',
  'carmen',
  'owen',
  'aoife',
  'declan',
];
export const fresh = (seed = (Math.random() * 2 ** 31) | 0) => ({
  v: 3,
  id: `y${seed}`,
  seed,
  ch: 1,
  week: 1,
  day: 0,
  cap: 8, // ch: which chapter; week counts from one in each of them. cap: nobody is better than this at that age
  past: {},
  fate: {},
  seasons: 0, // what is left of the chapters before; how many whole years were lost on the way; fate: what one chapter leaves to the next, see SPINE2.md
  stats: { ...start },
  duels: 0,
  beat: 0, // Nico on the first day
  list: [...LADDER, 'sen'],
  heat: 0,
  tired: 0,
  bond: { jo: 3, priya: 0, nico: 0, coach: 0, femi: 0, owen: 0, dana: 0, carmen: 0 },
  seen: {}, // the day you last did something with them
  clues: {},
  done: {},
  asked: {},
  tried: {}, // tried: whom you have already challenged this week
  record: [],
  ties: [],
  changed: [],
  news: [],
  bag: null,
  secret: null,
  seat: null,
  moves: [...KNOWS],
  knack: {},
  teacher: {}, // what he can do, how well by now, and who showed him
  truth: {}, // what he knew about somebody, and when he said it: now, after or never. See SPINE.md
});
export function rng() {
  w.seed = (w.seed + 0x6d2b79f5) | 0;
  let t = Math.imul(w.seed ^ (w.seed >>> 15), 1 | w.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const any = list => list[Math.floor(rng() * list.length)];
export const full = id => (id === 'sen' ? 'S. Arai' : FOES[id].full);
export const short = id => full(id).split(' ')[0];
export const rankOf = id => w.list.indexOf(id) + 1;
export const rank = () => rankOf('sen');
export const track = () => (rank() <= 4 || (rank() <= 6 && w.heat >= 4) ? 'top' : rank() <= 10 ? 'mid' : 'low');
export const NUM = [
  'No',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
  'Twenty',
  'Twenty-one',
];
export const word = n => (NUM[n] ?? String(n)).toLowerCase();
export const times = n =>
  ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times'][n] ?? 'all afternoon';
export const put = (id, to) => {
  const l = w.list.filter(o => o !== id);
  l.splice(clamp(to - 1, 0, l.length), 0, id);
  w.list = l;
};
export const note = (title, text) => w.changed.push([title, text]);
// from: 'people' who showed you, 'practice' or 'matches'. Sunday tells you which
export function learn(stat, by, from = 'people') {
  const was = w.stats[stat],
    g = ((w.gain ??= {})[stat] ??= {});
  w.stats[stat] = Math.max(was, Math.min(w.cap ?? 8, was + by));
  g[from] = (g[from] ?? 0) + w.stats[stat] - was;
}
const grow = (move, by) => (w.knack[move].k = Math.min(1, w.knack[move].k + by));
export const can = move => w.moves.includes(move);
export function taught(move, who, k, more = {}) {
  if (!can(move)) w.moves.push(move);
  w.knack[move] = { k: Math.max(k, w.knack[move]?.k ?? 0), ...more };
  w.teacher[move] = who;
}
// You knew something about somebody. When did you say it?
export const reckon = (what, when) => (w.truth[what] = when);
const count = when => Object.values(w.truth).filter(t => t === when).length;
export const straight = () => count('now') > count('after') + count('never');
export const like = (id, by) => (w.bond[id] = clamp((w.bond[id] ?? 0) + by, -5, 6));
export const saw = id => ((w.seen[id] = w.day), like(id, 1));
export const once = id => (w.done[id] ? false : (w.done[id] = w.day + 1));
export const did = id => !!w.done[id];
export const CLUES = {
  racket: 'An old racket with an M in the frame, and a letter that somebody scratched out.',
  rule: 'A fourth rule on the wall, under white paint. "Damp."',
  waits: 'One word of the fourth rule: WAITS.',
  she: 'There was a girl who was first for three years. Nobody says her name.',
  photo: 'One photo is missing from the trophy cupboard. Somebody took it down with care.',
  father: "Nico's father says that you play like somebody he knew.",
  mum: 'Mum knows things about badminton that she should not know.',
  dad: 'Dad has seen one match in his life. He ruined the end.',
  slip: 'Coach sometimes seems to be in another year.',
  ito: 'ITO, L. A name on the sheet for the District that nobody at Riverside knows.',
  lena: '"Lena. You\'re late." Lena is your mother\'s name.',
  letters: 'Two letters with a ring around them, in the old hall at Saltmere: L and M.',
  // senior year
  marco: "M is for Marco. Marco Vale: Nico's father, and your mother's partner.",
  nineall: 'The national final, Lena and Marco. At nine all she dropped the racket and walked out.',
  proof: 'She was winning. Somebody who is about to break does not play like that.',
  date: 'Your grandmother died on the day of that final.',
  twenty: 'She missed her by twenty minutes.',
  morning: 'Coach had something in her hand that morning. She thought: after.',
  // crossroads
  grip: 'There is something rolled up under the grip of the old racket.',
  note: '"Lena. Your mother. Come now. 8.10." The final began at ten.',
  after: 'Under the note, in another hand, stands one word: "After."',
  fourth: 'The fourth rule: "Bad news waits until the last point."',
  // breaking through
  hand: 'The same hand wrote "After." and "We don\'t walk off. M. Vale."',
  marcoknew: 'Marco Vale read the note at a quarter past eight. He told everybody that she choked.',
  fare: "In Dad's old log book there is one trip that nobody ever paid for. To the hospital, on that day.",
  // the tour
  driver: 'The driver who was sent to fetch her could not wait any longer. "Why are you still here?" It was Dad.',
};
export const clue = (id, how) => {
  if (w.clues[id]) return false;
  w.clues[id] = { how, week: w.week, ch: w.ch };
  sound?.clue();
  return true;
};
export const knows = id => !!w.clues[id];
export const won = kind => w.record.filter(r => r.won && (!kind || r.kind === kind)).length;
export const lost = kind => w.record.filter(r => !r.won && (!kind || r.kind === kind)).length;
export const met = id => w.record.filter(r => r.id === id).length;

// What they say on court: never the same start twice.
function lines(id) {
  const n = met(id),
    turn = l => l.map((_, i) => l[(i + n * 2) % l.length]);
  return { mine: turn(FOES[id].mine), theirs: turn(FOES[id].theirs) };
}
// The moments when a match holds its breath.
export const tense = (target, more) => {
  let deep = false,
    one = false;
  return (score, mine, game) => {
    const own = more?.(score, mine, game);
    if (own) return own;
    const [a, b] = score;
    if (!deep && a === target - 1 && b === target - 1)
      return ((deep = true), `${NUM[a] ?? a} all. Two points in a row, or nothing.`);
    if (!one && !deep && Math.max(a, b) === target - 1)
      return ((one = true), a > b ? 'One point.' : 'One point left to lose.');
    return null;
  };
};
// kind: 'open' and 'practice' (nothing counts), 'ladder', 'tie' or 'trial'. The last three are played once, and what happens, happens.
// stop(score): from here on it is told, not played. Nothing is written down for it, and the score comes back with stopped: true.
export async function play(
  id,
  kind,
  { rage = false, soft = 0, corner = 0, eye, target = 11, half, stop, ...more } = {},
) {
  const real = !['open', 'practice'].includes(kind),
    stats = { ...w.stats };
  stats.stamina = Math.max(1, stats.stamina - w.tired * 0.5);
  stats.speed = Math.max(1, stats.speed - w.tired * 0.12);
  // A team match is played once. Whoever leaves in the middle comes back to the same score (today.js).
  const key = /^(tie|trial|cup)/.test(kind) ? `${w.id}.${w.ch > 1 ? `${w.ch}.` : ''}${w.week}.${kind}.${id}` : null,
    before = key && fixed.get(key);
  let r = before?.score ? before : null;
  const set = {
    stats,
    foe: foe(id, { heat: w.heat * (real ? 1 : 0.5), soft: soft + (real ? 0 : 0.7), easy: easy.on, corner }),
    moves: w.moves,
    knack: w.knack,
    said: lines(id),
    ...more,
  };
  if (rage) Object.assign(set.foe.level, { attack: 1, wits: 0 });
  let from = more.from;
  if (!r && half) {
    // up to eleven, a break in which something happens, and then the rest of it
    const one = await match(id, { ...set, target: 11, eye, skipped: [8, 11] });
    from = one.score;
    await half(from);
    set.stats = { ...stats, timing: w.stats.timing, smash: w.stats.smash };
  }
  r ??= await match(id, { ...set, from, target, stop, eye: stop ? eye : tense(target, eye) });
  if (key) fixed.set(key, { won: r.won, score: r.score, stopped: r.stopped });
  if (r.stopped) return r;
  w.record.push({ id, kind, won: r.won, score: r.score, target, week: w.week, ...(w.ch > 1 && { ch: w.ch }) });
  if (real) w.heat = clamp(w.heat + (r.won ? 1 : -1), w.ch > 1 ? -4 : 0, 6);
  w.tired = Math.min(4, w.tired + 1);
  // a new shot gets better by being played, and a little by itself
  if (w.knack.backhand) grow('backhand', 0.02 + 0.03 * Math.min(6, r.shown ?? 2));
  for (const m of ['jump', 'hold', 'dive', 'load', 'rush', 'spin']) if (w.knack[m]) grow(m, m === 'jump' ? 0.08 : 0.06);
  // and he gets a little better, won or lost, at what he did most. A match that was skipped teaches one thing, by luck
  const much = real ? 0.25 : 0.15,
    by = shares(r.work) ?? { [any(['timing', 'control', 'footwork', 'smash'])]: 1 };
  for (const [stat, k] of Object.entries(by)) learn(stat, much * k, kind === 'practice' ? 'practice' : 'matches');
  return r;
}
// Win, and the place is yours; everybody in between moves down one.
export async function challenge(id, more) {
  const r = await play(id, 'ladder', { target: 15, ...more });
  w.tried[id] = true;
  w.tries = (w.tries ?? 0) + 1;
  const was = w.list.slice(0, 10);
  if (r.won) put('sen', rankOf(id));
  r.out = r.won && !was.includes('sen') && rank() <= 10 ? was[9] : null; // who has just lost a place in the team
  return r;
}
// Somebody is always playing somebody else.
const NEWS = [
  (a, b) => `${a} beat ${b}. They are not speaking.`,
  (a, b) => `${a} is above ${b} now. ${b} says it was the shoes.`,
  (a, b) => `${b} lost to ${a} and ate a whole cake about it.`,
  (a, b) => `${a} took a place off ${b} before school. Who plays before school?`,
];
// morning: the evening before an ordinary day, when there is room for something small
export function night(morning = false) {
  if (w.ch !== 1 && w.ch !== 2)
    return void ((w.day++, (w.tired = Math.max(0, w.tired - 1))), (w.news = [morning && sign()].filter(Boolean)));
  w.day++;
  w.tired = Math.max(0, w.tired - 1);
  w.news = [];
  const felt = morning && sign();
  if (felt) w.news.push(felt);
  else if (rng() < 0.45) {
    const i = 1 + Math.floor(rng() * (w.list.length - 3)),
      [a, b] = [w.list[i], w.list[i + 1]];
    if (a && b && a !== 'sen' && b !== 'sen' && a !== 'priya')
      (put(b, i + 1), w.news.push(any(NEWS)(short(b), short(a))));
  }
}
export function weekend() {
  night();
  Object.assign(w, {
    week: w.week + 1,
    tired: 0,
    tried: {},
    tries: 0,
    changed: [],
    news: [],
    was: { ...w.stats },
    gain: {},
  });
}
// The last game of a big final. One game is played, the second is told (it goes to whoever lost the first), and the third is played until somebody has
// `at` points. How it gets from there to `at` all is told as well: it always comes to that. Then something happens, and `points` plays the rest.
export async function decider(id, { at = 9, told, ...more }) {
  const one = await play(id, 'trial.one', { target: 11, ...more });
  await told(one);
  // at: null: the last game is played to its end, and that is the result
  const last = await play(id, 'trial.last', {
    target: 11,
    ...more,
    ...(at && { stop: ([a, b]) => Math.max(a, b) >= at }),
  });
  return at ? one : last;
}
export const points = (id, { at = 9, kind = 'trial', quiet = true, ...more } = {}) =>
  play(id, kind, { quiet, target: 11, from: [at, at], skipped: [at, 11], ...more });
// Your matches in this chapter
export const mine = (...kinds) =>
  w.record.filter(r => (r.ch ?? 1) === w.ch && (!kinds.length || kinds.some(k => r.kind.startsWith(k))));
// A new chapter: he is older, and everybody has started to take him seriously again from the beginning.
export function older({ ch, base, cap, by = 0.4 }) {
  w.past[w.ch] = { week: w.week, won: won(), lost: lost(), rank: w.list.indexOf('sen') + 1 };
  for (const k of Object.keys(w.stats)) w.stats[k] = Math.min(cap, Math.max(w.stats[k], base - 0.7) + by);
  Object.assign(w, {
    ch,
    week: 1,
    cap,
    tired: 0,
    heat: Math.min(2, w.heat),
    tried: {},
    tries: 0,
    king: 0,
    changed: [],
    news: [],
    edges: [],
    ties: [],
    heard: w.day,
    told: { ...w.stats },
    was: { ...w.stats },
    gain: {},
  });
  aged(ch);
  look?.(ch);
}
// The other four matches of a tie. Those you left alone and those who play above you bring what they have.
export function others(strength, seats) {
  return seats.map(id => ({ id, won: rng() < 1 / (1 + Math.exp((strength - FOES[id].s) * 1.1)) }));
}
// For trying week two without playing week one: how it might have gone.
export function as(kind, week = 2) {
  const s = fresh();
  Object.assign(s, { week: 2, day: 5, duels: kind === 'top' ? 2 : 4, beat: kind === 'top' ? 1 : 0 });
  const at = { low: 13, mid: 9, top: 4 }[kind],
    ok = kind !== 'low';
  s.list = LADDER.toSpliced(at - 1, 0, 'sen');
  s.heat = { low: 0, mid: 2, top: 4 }[kind];
  s.ties.push({ week: 1, who: 'Hillcrest', us: ok ? 3 : 2, them: ok ? 2 : 3, mine: ok });
  s.record.push({ id: 'hill', kind: 'tie', won: ok, score: ok ? [21, 17] : [15, 21], week: 1 });
  if (!ok)
    s.record.push(
      { id: 'owen', kind: 'ladder', won: false, score: [11, 15], week: 1 },
      { id: 'femi', kind: 'ladder', won: false, score: [7, 15], week: 1 },
    );
  Object.assign(s.done, ok ? { film: 2, pact: 2 } : { film: 2, broom: 2 });
  for (const [id, how] of [
    ['racket', 'Coach threw it at you.'],
    ['rule', 'It is on the wall.'],
    ['waits', "Jo's lamp, from the side."],
    ['dad', 'He told you himself, in the taxi.'],
    ['mum', 'Her thumb found the scratched letter without looking for it.'],
  ])
    s.clues[id] = { how, week: 1 };
  for (const [stat, by] of Object.entries(
    kind === 'top'
      ? { timing: 2.2, control: 2, stamina: 1.5, footwork: 1.2, speed: 0.6, smash: 0.6 }
      : { timing: 1.9, control: 1, footwork: 1.2, stamina: 0.6 },
  ))
    s.stats[stat] += by;
  s.bond.priya = ok ? 2 : 0;
  s.bond.coach = ok ? 1 : 2;
  // and for the later weeks: the rest of the way there. 'low' has waited every time, 'top' has said it every time.
  const up = (o, by) => Object.entries(o).forEach(([k, v]) => (s.stats[k] = Math.min(8, s.stats[k] + v * by))),
    now = kind === 'top' ? 'now' : 'after',
    move = to => (s.list = s.list.filter(i => i !== 'sen').toSpliced(to - 1, 0, 'sen'));
  if (week > 2)
    (Object.assign(s, { bag: kind === 'top' ? 'back' : kind === 'mid' ? 'driver' : 'left', stake: kind, stakeWon: ok }),
      up({ timing: 0.6, control: 0.6, footwork: 0.5, stamina: 0.4 }, 1),
      (s.bond.nico = kind === 'top' ? 4 : 0),
      move({ low: 12, mid: 8, top: 3 }[kind]));
  if (week > 3)
    (Object.assign(s, {
      road: kind === 'top' ? 'quiet' : 'wait',
      promise: kind !== 'top',
      truth: { bag: kind === 'top' ? 'now' : 'never', road: now, coach: now },
    }),
      s.moves.push('backhand'),
      (s.knack.backhand = { k: 0.6, way: 'high' }),
      (s.teacher.backhand = ok ? 'coach' : 'mum'),
      up({ timing: 0.6, control: 0.7, footwork: 0.9, smash: 0.8, speed: 0.4, stamina: 0.5 }, 1));
  if (week > 4)
    (Object.assign(s, {
      sheet: { low: 'passed', mid: 'pocket', top: 'told' }[kind],
      wish: kind === 'top' ? 'now' : 'after',
    }),
      (s.truth.sheet = kind === 'low' ? 'after' : 'now'),
      up({ control: 0.6, timing: 0.7, smash: 0.9, footwork: 0.5, stamina: 0.5 }, 1),
      move({ low: 11, mid: 7, top: 2 }[kind]));
  if (week > 5)
    ((s.truth.father = now),
      (s.main = ok),
      up({ timing: 0.7, stamina: 0.7, footwork: 0.8, smash: 0.7, control: 0.5, speed: 0.4 }, 1));
  Object.assign(s, { week, day: (week - 1) * 5, told: { ...s.stats }, was: { ...s.stats } });
  return s;
}
export const feel = id => {
  const b = w.bond[id] ?? 0,
    ago = w.day - (w.seen[id] ?? -9);
  if (b < 0 && !['mum', 'dad', 'rin'].includes(id)) return 'does not want to talk to you';
  if (id === 'jo')
    return ago > 6
      ? 'has stopped asking if you are coming'
      : b > 5
        ? 'would jump off a roof for you, and film it'
        : 'is your best friend';
  if (id === 'mum')
    return b >= 4
      ? 'tells you things now, one at a time'
      : b >= 2
        ? 'leaves the kitchen light on for you'
        : b >= 0
          ? 'says that everything is fine'
          : 'has gone quiet';
  if (id === 'dad') return 'is outside, with the engine on';
  if (id === 'rin')
    return b >= 4
      ? 'has not asked for the coat back'
      : b >= 2
        ? 'leaves the light on until one'
        : 'strings your racket, and sees more than she says';
  return b >= 4
    ? 'trusts you'
    : b >= 2
      ? 'is getting used to you'
      : b >= 1
        ? 'knows your name'
        : 'does not know what to make of you';
};
