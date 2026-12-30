// The career, played in the browser. The rules are in year.js, the chapters in chapters.js, the scenes in week*.js and ch*.js.
import { S, save, keep as keepSave } from '../state.js';
import { unlock, sfx } from '../audio.js';
import { hall } from '../stage.js';
import * as set from './set.js';
import { match, rally, corners, lesson, tools, easy, forget } from './play.js';
import { memory, Left, Changed } from './today.js';
import { sofar } from './sofar.js';
import { bw, lena, slow, shoes } from './moments.js';
import { reel, remember } from './reel.js';
import * as ui from './ui.js';
import * as sound from './sound.js';
import * as kit from './kit.js';
import { NAMES } from './looks.names.js';
import { use, begin, w } from './kit.js';
import { fresh, as, night, weekend, full, knows } from './year.js';
import { aged } from './foes.js';
import { CHAPTERS, sundayOf, bookOf, jump } from './chapters.js';

let turns = 0; // now and then past a shoulder
const { stage, shot, paintList, clear, wallOn } = set;
// What is played under a scene, unless the scene says so itself.
const FRIENDS = ['jo', 'owen', 'femi', 'milo', 'dad', 'ines', 'toby', 'nine', 'tomas', 'mags', 'bea', 'noor'];
const PLACE = {
  hospital: 'grief',
  grave: 'grief',
  care: 'road',
  corridor: 'arena',
  row: 'arena',
  shop: 'night',
  hotel: 'night',
  station: 'dawn',
  street: 'road',
  train: 'road',
  dorm: 'warm',
  home: 'warm',
  office: 'day',
  locker: 'road',
  cinema: 'night',
};
let weekday = 0;
const under = (where, who, more = {}) => {
  const with_ = id => id in who;
  if ('score' in more) return more.score;
  if (where !== 'hall') return PLACE[where] ?? (FRIENDS.some(with_) ? 'warm' : 'road');
  if (with_('father') || (w.ch === 1 && weekday === 4)) return 'tense';
  if (FRIENDS.some(with_) && Object.keys(who).length < 4) return 'warm';
  return more.night ? 'night' : 'day';
};
let wet = false,
  shown_ = null; // the last place that was named
// A line that says where this is, whenever it is somewhere else than before.
const WHERE = {
  home: 'At home',
  car: 'In the car',
  bus: 'On the bus',
  train: 'On the train',
  station: 'The station',
  hospital: 'The hospital',
  care: "Coach's room, in the home",
  corridor: 'Behind the court',
  locker: 'The changing room',
  hotel: 'A hotel room',
  shop: "Rin's shop",
  grave: 'The hill above the town',
  office: 'The office',
  cinema: 'The cinema',
  row: 'The front row',
  street: 'Outside',
  dorm: 'The kitchen',
};
const placed = (where, more = {}) => {
  const name =
    more.place ??
    WHERE[where] ??
    (where !== 'hall'
      ? null
      : (more.kind ?? 'school') === 'school' && !more.bare && !more.elsewhere
        ? 'The hall at Riverside'
        : more.kind === 'national' || more.kind === 'world'
          ? 'The arena'
          : null);
  return name && (more.night && !/room|bus|night/.test(name) ? `${name}, at night` : name);
};
// what hangs behind the court
const banner = () =>
  w.ch === 5 && w.week === 1
    ? ['HARBOUR', 'OPEN']
    : w.ch === 5 && w.week > 3
      ? ['CONCORD', 'GAMES']
      : w.ch === 4 && w.week === CHAPTERS[4].weeks.length
        ? ['NATIONAL', 'FINALS']
        : undefined;
// what its clock runs towards, where the text says what time it is
const HOURS = { '4-5': 15 * 60, '5-5': 14 * 60, '5-6': 10 * 60 + 10 },
  hour = () => HOURS[`${w.ch}-${w.week}`];
const open = async (where, who, more, cam, camMore) => {
  await ui.curtain(true);
  ui.hush();
  ui.film(true);
  bw(more?.bw); // long ago
  await stage(where, who, where === 'corridor' ? { banner: banner(), hour: hour(), ...more } : more);
  // rain is asked for by the scene; whoever switched it on by hand switches it off as well
  if (more?.rain)
    ((wet = true),
      ui.rain(true, {
        engine: where === 'car' || where === 'bus',
        inside: !['car', 'bus', 'street', 'grave', 'yard', 'station'].includes(where),
      }));
  else if (wet) ((wet = false), ui.rain(false));
  ui.showWeek(false);
  const at = placed(where, more);
  if (at !== shown_) ui.place((shown_ = at));
  sound.place(where === 'hall' ? (more?.night ? 'night' : 'day') : where);
  sound.score(under(where, who, more));
  shot(cam ?? Object.keys(who), camMore);
  await ui.curtain(false);
};
const board = ink => paintList(w.list.map(full), ink === true || w.ch > 1 ? null : full('sen')); // his name is in pencil until the very last day of the first year
const names = () => CHAPTERS[w.ch]?.weeks[w.week - 1]?.days.map(d => d[0]);
// the days of this week, along the top
const strip = () => {
  if (w.ch === 1) ui.week(weekday, w.week);
  else
    ui.week(
      weekday,
      w.week,
      names(),
      CHAPTERS[w.ch].weeks.length > 1
        ? `${CHAPTERS[w.ch].name}, ${CHAPTERS[w.ch].weeks[w.week - 1].name}`
        : CHAPTERS[w.ch].name,
    );
};
ui.clock.wall = set.wallClock;
// The save. Written whenever something has happened; how one comes back to the same line is in today.js.
let kept_ = { w: null, i: 0 }; // everything as it was on the morning of this day
const today = memory(day => {
  const { part } = day;
  save.story = {
    ...kept_,
    easy: easy.on,
    day,
    part: part && `${part.score.join('\u2013')} against ${ui.SHORT(part.id === 'lena' ? 'rossi' : part.id)}`,
    fixed: save.story?.fixed ?? {},
  };
  keepSave();
});
const real = {
  ...set,
  ui,
  sound,
  hall,
  sfx,
  easy,
  match,
  rally,
  corners,
  lesson,
  board,
  open,
  card: ui.card,
  bw,
  lena,
  slow,
  shoes,
  reel,
  paper: ui.paper,
  clock: ui.clock,
  say: async (who, text, cam) => {
    set.speaks(who);
    set.things(text);
    const me = ['sen', 'coat', 'robe'],
      as_ = me.includes(who) && !set.actors[who]?.on ? me.find(i => set.actors[i]?.on) : null; // he has several coats, but he is one person
    if (as_ && !cam) ((who = as_), (cam = as_));
    if (cam !== null && set.actors[cam ?? who]?.on !== false && (cam || set.actors[who]))
      shot(cam ?? who, { side: ['sen', 'coat', 'robe'].includes(who) ? -1 : 1, over: turns++ % 3 === 1 });
    await ui.speak(who, text);
  },
  tell: async (text, cam, more) => {
    set.speaks(null);
    set.things(text);
    if (cam) shot(cam, more);
    await ui.speak(null, text);
  },
  ask: async (options, cam, more) => {
    if (cam) shot(cam);
    return ui.choose(options, more);
  },
  // what was played once stays as it was
  fixed: {
    get: k => save.story?.fixed?.[k] ?? null,
    set: (k, r) => (((save.story ??= {}).fixed ??= {})[k] = r),
  },
  today: i => {
    weekday = i;
    strip();
    w.news = [];
  },
  day: async (i, name, line) => {
    await ui.curtain(true);
    ui.hush();
    ui.lights(0);
    ui.rain(false);
    ui.clock.stop();
    sound.dim(1);
    sound.quiet();
    bw(false);
    weekday = i;
    sound.sting('day', 1.2);
    strip();
    ui.showWeek(true);
    await ui.card(
      `<h1>${name}</h1><div class="line"></div><p>${line}</p>${w.news.map(n => `<p class="news">${n}</p>`).join('')}`,
    );
    w.news = [];
  },
};
use(today.wrap(real));

const named = (ch, week, i) =>
  [ch ? CHAPTERS[ch].name : 'The beginning', ch && CHAPTERS[ch].weeks[week - 1]?.days[i]?.[0]]
    .filter(Boolean)
    .join(', ');
// day: what was already done of it
const morning = (i, day) => {
  kept_ = { w: JSON.parse(JSON.stringify(w)), i, where: named(w.ch, w.week, i) };
  today.begin(day);
};
export const kept = () => {
  const s = save.story;
  return s?.w?.v === 3 && CHAPTERS[s.w.ch] ? { ...s, w: { ...fresh(), ...structuredClone(s.w) } } : null;
};
const COUNT = ['', 'Chapter one', 'Chapter two', 'Chapter three', 'Chapter four', 'Chapter five'],
  AGE = {
    14: 'Fourteen',
    17: 'Seventeen',
    18: 'Eighteen',
    19: 'Nineteen',
    20: 'Twenty',
    21: 'Twenty-one',
    22: 'Twenty-two',
  };
async function title(c) {
  if (!c.n) return;
  sound.quiet();
  sound.sting('curtain', 1);
  await ui.card(
    `<p class="kicker">${COUNT[c.n]}</p><h1>${c.name}</h1><div class="line"></div><p>${AGE[c.age] ?? c.age}. ${c.line}</p>`,
  );
}
// Everything as it is at this age: faces, opponents, the wall
function dress() {
  aged(w.ch);
  set.look(w.ch);
  board();
  set.paintRules(knows('waits') || knows('fourth') ? 0.25 : 0); // it stays under its paint until the last day
}
const end = async () => {
  await ui.curtain(true);
  ui.rain(false);
  ui.glow();
  ui.clock.stop();
  bw(false);
  sound.dim(1);
  sound.quiet();
  ui.hush();
  ui.week(-1);
};
async function play(from, day) {
  let fresh_ = !!ui.trying.on; // somebody who jumps in has not seen what came before
  let i = from;
  for (;;) {
    const c = CHAPTERS[w.ch];
    if (!c) return;
    dress();
    if (w.week === 1 && !i && !day) await today.live(title(c));
    if (!day && !i && (w.week === 1 || fresh_) && c.n > (fresh_ ? 0 : 1)) await today.live(ui.card(sofar()));
    fresh_ = false;
    for (; w.week <= c.weeks.length;) {
      const wk = c.weeks[w.week - 1],
        last = w.week === c.weeks.length;
      if (wk.skip?.()) {
        w.week++;
        i = 0;
        continue;
      }
      for (; i < wk.days.length; i++) {
        morning(i, day);
        day = null;
        try {
          await wk.days[i][1]();
        } catch (e) {
          if (!(e instanceof Changed)) throw e;
          // the story is not what it was: from this morning on
          begin(structuredClone(kept_.w));
          await end();
          today.begin();
          await wk.days[i][1]();
        }
        today.finish();
        night(i < wk.days.length - 2);
      }
      await end();
      i = 0;
      if (last) break;
      const n = c.n ? await today.live(ui.card(sundayOf(c), [`${c.weeks[w.week].name}`, 'Stop here'])) : 0;
      weekend();
      morning(0);
      if (n) return;
    }
    const next = CHAPTERS[w.ch + 1];
    if (c.n) {
      const n = await today.live(
        ui.card(bookOf(c), next ? [`${COUNT[next.n]}: ${next.name}`, 'Stop here'] : ['The end']),
      );
      remember(w);
      if (!next) return ((save.story = null), keepSave());
      next.begin?.();
      Object.assign(w, { ch: next.n, week: 1 });
      morning(0);
      if (n) return;
    } else begin(fresh());
  }
}
// Back to the menu, from anywhere. Everything is already written down.
export const leave = () => today.leave();
ui.leaves(leave);
const DIFFICULTY = [
  ['hard', 'Hard', 'As it is meant to be'],
  ['easy', 'Very easy', 'For the story'],
];
const line = (cls, list, on) =>
  `<div class="pick ${cls}">${list.map(([v, a, b]) => `<button data-set="${v}" class="${v === on ? 'on' : ''}">${a}${b ? `<small>${b}</small>` : ''}</button>`).join('')}</div>`;
// The first page. Gives back the day to go on with, or null for the menu.
async function door() {
  for (;;) {
    const s = kept();
    if (s) easy.on = !!s.easy;
    const far = s?.w.ch > 0 ? 1 : 0;
    ui.auto.set = v => (easy.on = v === 'easy');
    const n = await ui.card(
      `<h1>Nine all</h1><div class="line"></div><p>${s ? `${s.where}${s.part ? `. ${s.part}` : ''}` : 'A boy, a borrowed racket, and a match that nobody finished.'}</p>${line('', DIFFICULTY, easy.on ? 'easy' : 'hard')}`,
      s ? ['Go on', ...(far ? ['The story so far'] : []), 'Start again', 'Menu'] : ['Start', 'Menu'],
    );
    if (n === (s ? 2 + far : 1)) return null;
    if (far && n === 1) {
      begin(s.w);
      await ui.card(sofar(), ['Back']);
      continue;
    }
    if (s && n === 0) return (begin(s.w), s);
    if (
      s &&
      (await ui.card(`<h1>From the start?</h1><div class="line"></div><p>${s.where} will be gone.</p>`, [
        'Keep it',
        'Start again',
      ])) === 0
    )
      continue;
    save.story = null;
    begin(Object.assign(fresh(), { ch: 0 }));
    return { i: 0 };
  }
}
// The whole of it, until somebody goes back to the menu.
export async function start(t) {
  tools(t);
  document.body.classList.add('wkon');
  try {
    unlock();
    const s = await door();
    if (!s) return;
    S.story = true;
    ui.film(true);
    await play(s.i, s.day);
  } catch (e) {
    if (!(e instanceof Left)) throw e;
  } finally {
    away();
  }
}
function away() {
  today.finish();
  ui.gone();
  sound.dim(1);
  shown_ = null;
  bw(false);
  clear();
  wallOn(false);
  forget();
  document.body.classList.remove('wkover', 'wkfilm', 'wkon', 'wkrain');
  Object.assign(S, { story: false, stage: null });
}
// For trying things out: any chapter, any week, and by itself (tools/story, only while developing).
export const lab = {
  play,
  jump,
  open,
  kept,
  away,
  CHAPTERS,
  line,
  DIFFICULTY,
  get w() {
    return w;
  },
  names: NAMES,
  ui,
  as,
  set,
  sound,
  kit,
  today,
};
