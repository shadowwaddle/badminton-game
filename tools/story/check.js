// Plays many whole years without a screen, to find what one person playing would never find.
// node tools/story/check.js [how many] [which chapters: 1, 2-4, all]
import fs from 'node:fs';
import { use, begin, w } from '../../src/story/kit.js';
import * as year from '../../src/story/year.js';
import { FOES } from '../../src/story/foes.js';
import { CHAPTERS, sundayOf, bookOf, jump } from '../../src/story/chapters.js';
import { PLACES } from '../../src/story/places.names.js';
const N = +(process.argv[2] ?? 200),
  nothing = new Proxy(() => {}, {
    get: (_, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : nothing),
    apply: () => nothing,
  });
import { named, LINES } from '../../src/story/props.names.js';
import { NAMES } from '../../src/story/looks.names.js';
const names = new Set(Object.keys(NAMES));
// who has a look in which chapter
const cast = await import('../../src/story/cast.js'),
  dressedIn = [0, 1, 2, 3, 4, 5].map(
    ch => (cast.grown(ch), new Set(Object.keys(cast.LOOKS).filter(k => cast.LOOKS[k]))),
  );
const [FROM, TO] = (a => (a === 'all' ? [0, 5] : a.split('-').length > 1 ? a.split('-').map(Number) : [+a, +a]))(
  process.argv[3] ?? 'all',
);
const src = fs.readFileSync(new URL('../../src/people/stand.js', import.meta.url), 'utf8'),
  poses = new Set(
    [
      ...src
        .slice(src.indexOf('POSES = {'), src.indexOf('\n};', src.indexOf('POSES = {')))
        .matchAll(/^ {2}(\w+): P\(/gm),
    ].map(m => m[1]),
  );
const bad = new Map(),
  wrong = m => bad.set(m, (bad.get(m) ?? 0) + 1),
  texts = new Set();
const good = (t, where) => {
  if (typeof t !== 'string' || /undefined|NaN|null|\[object|function/.test(t) || !t.trim())
    wrong(`${where}: ${String(t).slice(0, 90)}`);
  else texts.add(t);
};
let R,
  P,
  log,
  cut = 0,
  clocked = 600,
  where_ = '';
const people = who =>
  Object.entries(who).forEach(([id, a]) => {
    if (!names.has(id)) wrong(`nobody is called ${id}`);
    else if (!dressedIn[w.ch].has(id)) wrong(`${id} has no look in chapter ${w.ch}`);
    if (a.do && !poses.has(a.do)) wrong(`no pose ${a.do}`);
    if (![a.x, a.z].every(Number.isFinite)) wrong(`${id} stands nowhere`);
  });
let there = {},
  hall_ = false,
  met = null; // whoever has just been played
// Whoever plays, or has just played, has a racket.
const armed = (id, when) => {
  const a = there[id];
  if (hall_ && a && !a.racket && !/^(give|study|idle)$/.test(a.do) && a.do)
    wrong(`${id} (${a.do}) has no racket ${when} a match, chapter ${w.ch} week ${w.week}`);
};
const stares = (o = there) => {
  for (const [id, a] of Object.entries(o)) {
    const t = typeof a.look === 'string' ? o[a.look] : a.look && { x: a.look[0], y: a.look[1], z: a.look[2] };
    if (!t || a.sit || ![t.x, t.z].every(Number.isFinite)) continue;
    const dx = t.x - a.x,
      dz = t.z - a.z,
      d = Math.atan2(dx, dz) - (a.turn ?? 0),
      off = Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 57.3,
      up = Math.atan2((t.y ?? 1.55) - (a.do === 'tired' ? 1.2 : 1.55), Math.hypot(dx, dz)) * 57.3;
    if (off > 85)
      wrong(
        `${id} (${a.do}) looks ${Math.round(off / 5) * 5} degrees to the side, at ${a.look}; stands ${a.x},${a.z} turn ${(a.turn ?? 0).toFixed(2)} wants ${Math.atan2(dx, dz).toFixed(2)}; with ${Object.keys(o)}`,
      );
    if (up > (a.do === 'lamp' ? 55 : 30)) wrong(`${id} (${a.do}) looks ${Math.round(up)} degrees up, at ${a.look}`);
  }
};
const at = (x, m) => ({ x, z: 0, sit: true, ...m });
// What a line puts into somebody's hands: is that person there?
const used = new Set(),
  thing = t => {
    const n = named(t, id => id in there);
    if (!n) return;
    used.add(n.line);
    for (const [k, who] of Object.entries(n.things))
      if (who === null) wrong(`the ${k} is for nobody: ${t.slice(0, 60)}; there: ${Object.keys(there)}`);
  };
use({
  ...Object.fromEntries(
    'move hold offer racketIn shot ahead paintRules board clear'.split(' ').map(k => [k, () => {}]),
  ),
  move: (id, a) => {
    if (!there[id]) wrong(`${id} moves but is not there: ${JSON.stringify(a)}`);
    if (a.do && !poses.has(a.do)) wrong(`no pose ${a.do}`);
    if (there[id]) ((there = { ...there, [id]: { ...there[id], ...a } }), stares());
  },
  inCar: (_, x, m) => at(x, m),
  inBus: at,
  atTable: at,
  ui: nothing,
  sound: nothing,
  hall: nothing,
  sfx: nothing,
  look() {},
  bw() {},
  rule4: t => t && good(t, 'rule'),
  paper: async l => [].concat(l).forEach(x => good(typeof x === 'string' ? x : x.text, 'paper')),
  reel: async () => {
    there = {};
  },
  shoes: async () => {},
  clock: { start: m => (clocked = m * 60), skip: m => (clocked -= m * 60), left: () => clocked, stop() {} },
  lena: async ({ from, to = 11, eye, said, one }) => {
    if (one) return { won: null, score: R() < 0.5 ? [from[0] + 1, from[1]] : [from[0], from[1] + 1] };
    if (!Array.isArray(from)) wrong('Lena starts nowhere');
    [...(said?.mine ?? []), ...(said?.theirs ?? [])].forEach(t => good(t, 'said to Lena'));
    for (let i = 1; i < 6 && eye; i++) {
      const t = eye([from[0] + i, from[1]], true);
      if (t) good([].concat(t).at(-1), 'eye');
    }
    return { won: R() < 0.7, score: [to, from[1]] };
  },
  slow: async (id, { eye } = {}) => {
    const n = Math.floor(R() * 40);
    for (let i = 1; i <= n && eye; i++) {
      const t = eye(i);
      if (t) good([].concat(t).at(-1), 'eye');
    }
    return n;
  },
  easy: { on: false },
  fixed: { get: () => null, set() {} },
  say: async (who, t, cam) => {
    good(t, who);
    thing(t);
    if (!names.has(who)) wrong(`nobody is called ${who}`);
    if (!there[who] && cam !== null && !(who === 'sen' && (there.coat || there.robe)))
      wrong(`${who} speaks but is not there: ${t}`);
    for (const c of [].concat(cam ?? []))
      if (typeof c === 'string' && !there[c]) wrong(`camera on ${c}, who is not there: ${t}`);
  },
  tell: async (t, cam) => {
    good(t, 'told');
    thing(t);
    for (const c of [].concat(cam ?? []))
      if (typeof c === 'string' && !there[c]) wrong(`camera on ${c}, who is not there: ${t}`);
  },
  ask: async (o, cam, more) => {
    if (more?.until && R() < 0.15) {
      o.flat().forEach(t => t !== null && good(t, 'choice'));
      return null;
    }
    if (o.length < 1 || o.length > 4) wrong(`${o.length} choices: ${JSON.stringify(o).slice(0, 90)}`);
    o.flat().forEach(t => t !== null && good(t, 'choice'));
    if (++cut > 2500) throw Error('goes round in circles');
    const i = P.pick(o);
    log.push([].concat(o[i])[0]);
    return i;
  },
  open: async (where, who, more = {}, cam) => {
    if (where !== 'hall' && !PLACES[where]) wrong(`no place ${where}`);
    if (Array.isArray(cam) && typeof cam[0] === 'number' && cam.length < 6) wrong(`strange camera in ${where}`);
    people(who);
    there = who;
    hall_ = where === 'hall';
    if (met) armed(met, 'after');
    met = null;
    stares();
    for (const b of Object.values(more.hold ?? {}))
      if (typeof b === 'string' && !who[b]) wrong(`${b} holds something but is not there`);
    if (cam === undefined) wrong('no camera');
    for (const c of [].concat(cam)) if (typeof c === 'string' && !who[c]) wrong(`camera on ${c}, who is not there`);
  },
  day: async (i, name, line) => {
    good(line, name);
    w.news.forEach(n => good(n, 'news'));
  },
  card: async () => 0,
  corners: async () => R() < 0.6,
  lesson: async (id, what, { said }) => {
    if (!there[id]) wrong(`${id} teaches but is not there`);
    said.forEach(t => good(t, id));
    return R();
  },
  rally: async () => R() < 0.6,
  match: async (id, { target, foe, said, stats, eye, moves, knack, from = [0, 0], stop }) => {
    // RECORD=file: every match as it was really set, for balance3.mjs
    if (process.env.RECORD && P.hand && !stop)
      (MET[`${w.ch}.${w.week} ${id} ${target}${from[0] + from[1] ? ` from ${from.join('-')}` : ''}`] ??= []).push(
        structuredClone({
          id,
          target,
          from,
          foe: { ...foe, knack: foe.knack ?? {} },
          stats,
          moves,
          knack: Object.fromEntries(Object.entries(knack ?? {}).map(([k, v]) => [k, { ...v }])),
          heat: w.heat,
        }),
      );
    if (!FOES[id]) wrong(`no opponent ${id}`);
    armed(id, 'before');
    met = stop ? null : id;
    there = {}; // everybody has gone from the stage when a match is over
    if (
      !Object.values(stats).every(v => v >= 1 && v <= 10) ||
      !(foe.s > 0) ||
      !Object.values(foe.level).every(Number.isFinite)
    )
      wrong(`bad numbers for ${id}`);
    if (said) [...said.mine, ...said.theirs].forEach(t => good(t, id));
    const hand = P.hand,
      p = 1 / (1 + Math.exp((foe.s - hand - (Object.values(stats).reduce((a, b) => a + b) / 7 - 1.7) * 0.8) * 1.3)),
      win = P.win ?? R() < p;
    hardest = Math.max(hardest, foe.s);
    if (stop) {
      let [a, b] = from;
      for (let i = 0; i < 99 && !stop([a, b]); i++) {
        const mine = R() < 0.5;
        mine ? a++ : b++;
        const t = eye?.([a, b], mine, { players: [{ shown: 0 }, { level: {} }] });
        if (t) good([].concat(t).at(-1), 'eye');
      }
      return { won: null, score: [a, b], stopped: true };
    }
    const less = Math.max(from[win ? 1 : 0], Math.floor(R() * (target - 1)));
    const shown = moves?.includes('backhand') ? Math.floor(R() * 9) : 0;
    if (eye) {
      const g = { players: [{ shown }, { level: {} }] };
      let [a, b] = from;
      const s = win ? [target, less] : [less, target];
      while (a < s[0] || b < s[1]) {
        const mine = b >= s[1] || (a < s[0] && R() < 0.5);
        mine ? a++ : b++;
        const t = eye([a, b], mine, g);
        if (t) good([].concat(t).at(-1), 'eye');
      }
    }
    return {
      won: win,
      score: win ? [target, less] : [less, target],
      shown,
      work:
        R() < 0.3
          ? undefined
          : {
              hits: 40,
              smash: R() * 15,
              soft: R() * 15,
              sweet: R() * 40,
              ran: R() * 300,
              long: R() * 25,
              points: target,
            },
    };
  },
});
let hardest = 0;
const MET = {};
process.on('exit', () => process.env.RECORD && fs.writeFileSync(process.env.RECORD, JSON.stringify(MET)));
// what the chapters before may have left behind: when it starts in the middle, every mixture of it is tried
const FATE = {
  table: [2, 'press', 'towel'],
  promise: [2, true, false],
  place: [2, 'now', 'after'],
  knee: [2, 'spoke', 'silent'],
  grave: [2, true, undefined],
  duel2: [2, 'won', 'lost'],
  car: [2, 'sorry', 'on', 'walk'],
  way: [3, 'clan', 'castle', 'ronin'],
  rin: [3, 0, 1, 2, 3],
  grip: [3, 'open', 'later'],
  torch: [3, true, undefined],
  walked3: [3, true, undefined],
  selected: [3, true, false],
  jo: [3, 'now', 'off', 'same'],
  deal: [4, 'signed', 'refused'],
  trail: [4, 'hotels', 'trains'],
  tight: [4, 'stayed', 'went'],
  anton: [4, true, undefined],
  ten: [4, 'now', 'never', 'half'],
};
const COST = { clan: ['dropped', 'kept'], castle: ['beat', 'lost', 'let'], ronin: ['took', 'refused'] },
  of = l => l[Math.floor(R() * l.length)];
function mix(ch) {
  const f = {};
  for (const [k, [c, ...v]] of Object.entries(FATE)) if (c < ch) f[k] = of(v);
  if (ch > 3) f.cost = of(COST[f.way]);
  if (ch > 4)
    Object.assign(f, {
      final4: f.ten !== 'never' ? 'walkover' : of(['won', 'lost']),
      mum: f.ten === 'now' ? 'inside' : 'gone',
    });
  if (f.walked3) f.selected = false; // whoever walks off loses the place
  w.fate = f;
  w.seasons = ch > 3 && !f.selected ? 1 + Math.floor(R() * 2) : 0;
  for (const k of ['bag', 'road', 'sheet', 'father', 'key', 'mum']) w.truth[k] = of(['now', 'after', 'never']);
  w.seenmum = R() < 0.5;
}
const WHO = {
  'always loses': { win: false },
  'a beginner': { hand: 2.2 },
  average: { hand: 3.4 },
  'very good': { hand: 6 },
  'always wins': { win: true },
};
const chance = seed => () => ((seed = (seed * 48271) % 2147483647) - 1) / 2147483646;
for (const [name, p] of Object.entries(WHO)) {
  const sum = {
    matches: 0,
    real: 0,
    rank: [],
    stats: [],
    truth: {},
    taught: {},
    edges: 0,
    talk: 0,
    hard: 0,
    stakes: {},
    clues: {},
    how: {},
    bags: {},
    per: {},
    flags: {},
    weeks: new Set(),
    talks: 0,
    least: 99,
    most: 0,
    next: {},
  };
  for (let n = 0; n < N; n++) {
    R = chance(n * 7919 + 13);
    P = {
      hand: 3,
      ...p,
      pick: o => {
        let i;
        do i = Math.floor(R() * o.length);
        while (/very easy/.test([].concat(o[i])[0]));
        return i;
      },
    };
    log = [];
    hardest = cut = 0;
    if (FROM < 2) begin(Object.assign(year.fresh(n * 104729 + 7), { ch: FROM }));
    else
      (jump(FROM, 1, name === 'always loses' || name === 'a beginner' ? 'low' : name === 'average' ? 'mid' : 'top'),
        Object.assign(w, { seed: n * 104729 + 7 }),
        mix(FROM));
    try {
      for (let c = FROM; c <= TO; c++) {
        const C = CHAPTERS[c];
        if (c > FROM && c > 1) C.begin();
        w.ch = c;
        w.week = 1;
        for (const wk of C.weeks) {
          if (wk.skip?.()) {
            w.week++;
            continue;
          }
          if (w.week !== C.weeks.indexOf(wk) + 1) wrong(`chapter ${c}: week ${w.week} is not ${wk.name}`);
          for (const [j, [, d]] of wk.days.entries())
            (await d(), w.news.forEach(n => good(n, 'news')), year.night(j < wk.days.length - 2));
          const last = wk === C.weeks.at(-1);
          if (!last || c === 1)
            good((last ? bookOf(C) : sundayOf(C)).replace(/<[^>]*>/g, ' '), `Sunday of ${c}.${w.week}`);
          ((sum.rank[c] = [w.list.indexOf('sen') + 1]),
            (sum.stats[c] ??= []).push(Object.values(w.stats).reduce((a, b) => a + b) / 7));
          if (!last) year.weekend();
        }
        if (c > 1) good(bookOf(C).replace(/<[^>]*>/g, ' '), `book of ${c}`);
        const here = w.record.filter(r => (r.ch ?? 1) === c);
        (sum.per[c] ??= []).push([
          here.length,
          here.filter(r => r.won).length,
          here.filter(r => !['open', 'practice'].includes(r.kind)).length,
        ]);
        for (const [k, v] of [...Object.entries(w.fate).map(([k, v]) => [`fate.${k}`, v]), ...Object.entries(w)])
          if (k !== 'seasons' || 1)
            if (
              ['string', 'boolean', 'number'].includes(typeof v) &&
              ![
                'id',
                'seed',
                'day',
                'week',
                'v',
                'ch',
                'tired',
                'cap',
                'tries',
                'heat',
                'heard',
                'king',
                'beat',
                'duels',
                'seat',
                'bag',
                'stake',
                'stakeWon',
              ].includes(k)
            )
              (sum.flags[k] ??= {})[v] = (sum.flags[k][v] ?? 0) + 1 / (TO - c + 1 || 1);
      }
    } catch (e) {
      wrong(`${name} ${n}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`);
      continue;
    }
    if (FROM < 2 && TO < 2 && new Set(w.list).size !== 14) wrong('the ladder has lost somebody');
    const m = w.record.length;
    if (process.env.GROW) {
      (globalThis.G ??= []).push([
        name,
        w.lines?.length ?? 0,
        Object.keys(w.done).filter(k => k.startsWith('sign.')).length,
        w.stats,
      ]);
      if (n === 3)
        console.log(
          name,
          w.lines,
          Object.entries(w.stats)
            .map(([k, v]) => `${k} ${v.toFixed(1)}`)
            .join(', '),
        );
    }
    sum.matches += m / N;
    sum.least = Math.min(sum.least, m);
    sum.most = Math.max(sum.most, m);
    sum.real += w.record.filter(r => !['open', 'practice'].includes(r.kind)).length / N;
    sum.hard += hardest / N;

    for (const [id, c] of Object.entries(w.clues))
      ((sum.clues[id] = (sum.clues[id] ?? 0) + 100 / N), (sum.how[id] ??= new Set()).add(c.how));
    for (const [k, v] of Object.entries(w.truth)) sum.truth[`${k} ${v}`] = (sum.truth[`${k} ${v}`] ?? 0) + 1;
    for (const [k, v] of Object.entries(w.teacher)) sum.taught[`${k} ${v}`] = (sum.taught[`${k} ${v}`] ?? 0) + 1;
    sum.weeks.add(log.join('|'));
  }
  const r = v => +v.toFixed(1);
  const mean = (l, i) => r(l.reduce((a, b) => a + b[i], 0) / l.length);
  console.log(`\n${name}: ${sum.weeks.size} different careers of ${N}; hardest opponent ${r(sum.hard)}`);
  for (const [c, l] of Object.entries(sum.per))
    console.log(
      `  chapter ${c}: ${mean(l, 0)} matches (${Math.min(...l.map(i => i[0]))}-${Math.max(...l.map(i => i[0]))}), ${mean(l, 1)} won, ${mean(l, 2)} that count; he leaves it at ${r(sum.stats[c].reduce((a, b) => a + b, 0) / sum.stats[c].length)}`,
    );
  if (TO > 1)
    console.log(
      '  what is remembered:',
      Object.entries(sum.flags)
        .filter(([, v]) => Object.keys(v).length < 8)
        .map(
          ([k, v]) =>
            `${k}: ${Object.entries(v)
              .map(([a, b]) => `${a} ${Math.round(b)}`)
              .join(' ')}`,
        )
        .join(' | '),
    );
  console.log('  said:', JSON.stringify(sum.truth), ' taught:', JSON.stringify(sum.taught));
  console.log(
    '  clues:',
    Object.entries(sum.clues)
      .map(([k, v]) => `${k} ${Math.round(v)}% (${sum.how[k].size} ways)`)
      .join(', '),
  );
}
console.log(
  `\n${texts.size} different lines seen.`,
  bad.size ? `\nWRONG:\n${[...bad].map(([m, n]) => `${n}x ${m}`).join('\n')}` : 'Nothing wrong found.',
);

if (globalThis.G)
  for (const k of Object.keys(WHO)) {
    const l = G.filter(g => g[0] === k);
    console.log(
      k,
      'said',
      (l.reduce((a, g) => a + g[1], 0) / l.length).toFixed(1),
      'signs',
      (l.reduce((a, g) => a + g[2], 0) / l.length).toFixed(1),
    );
  }

if (process.env.UNUSED) for (const [l] of LINES) if (!used.has(l)) console.log('never spoken:', String(l));
