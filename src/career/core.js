// The career itself: state, the week, activities and decisions. No graphics and no page. Everything random comes from the seed kept in the save.
import { STATS } from '../stats.js';
import { CHAPTERS, PATHS, chapterFor, TABLE_RIVALS } from './data/chapters.js';
import { EVENTS, EVENT } from './data/events.js';
import { COACHES, RIVALS, FOLK } from './data/people.js';
import { tidyLook, dressed } from '../looks.js';
import { taller, MIDDLE } from '../heights.js';
import { train } from './growth.js';
import { CHECKPOINTS, offer, playOf } from './traits.js';
import { newBag, newDeals, inHand, item, deals, allowance, settleDeals } from './gear.js';
import { newExtras, kitOn, paintOn, gymBoost, physioWeek } from './extras.js';
import { DIFFS, diffId } from './difficulty.js';
import { MESSAGES } from './data/messages.js';
import { makeCup, makeTie, makeTable, tickTable, standings } from './cups.js';

export const START = { speed: 3, footwork: 3, jump: 2, smash: 2, control: 2, timing: 3, stamina: 3 };
export const SLOTS = 2;
// points of a stat from one session, before the pace of the season
export const TRAIN = 0.62,
  LESSON = 0.95,
  STORY = 0.7;
export const RANK_REP = 8,
  RANK_COINS = 60;
export const INJURY_WEEKS = 2;

export const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export function rand(c) {
  c.seed = (c.seed + 0x6d2b79f5) | 0;
  let t = Math.imul(c.seed ^ (c.seed >>> 15), 1 | c.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const choose = (c, list) => list[Math.floor(rand(c) * list.length)];

export function newCareer({ name = 'You', look, seed, diff = 'medium' } = {}) {
  const c = {
    v: 2,
    name: name.trim().slice(0, 12) || 'You',
    look: tidyLook(look),
    grown: true, // how tall they are is settled when the career begins
    play: 'allrounder', // how they move, until the first trait; looks only
    traits: [],
    swapped: false,
    seed: seed ?? (Math.random() * 2 ** 31) | 0,
    stats: { ...START },
    xp: Object.fromEntries(Object.keys(STATS).map(k => [k, 0])),
    coins: 25,
    bag: newBag(),
    deals: newDeals(),
    extras: newExtras(),
    camps: 0,
    again: 0, // seasons of this chapter played before this one
    seasons: 0,
    energy: 80,
    form: 50,
    rep: 0,
    grades: 65,
    strain: 5,
    injured: 0,
    family: 60,
    friend: 60,
    nico: -10,
    trust: {},
    coach: 'ruth',
    path: null,
    ch: 1,
    week: -1,
    used: 0,
    did: [],
    flags: {},
    seen: {},
    feed: [],
    h2h: {},
    record: [], // one per chapter finished
    titles: [],
    played: 0,
    won: 0,
    queue: [],
    cup: null,
    tie: null,
    table: null,
    scouted: false,
    ending: null,
    diff: Object.hasOwn(DIFFS, diff) ? diff : 'medium', // difficulty.js
    bond: {}, // how the rivals other than Nico feel about you
    talk: null, // what was said about the match that is waiting: talk.js
    told: [], // lines said lately, so that nobody repeats themselves
    started: null, // a match begun: match.js
    sore: null, // the big match you lost last
    walks: null, // the last walk-on that was shown
    best: {}, // records: trophies.js
    streak: 0, // matches won in a row
  };
  enterChapter(c);
  send(c, 'start');
  return c;
}

// A career from before there were heights may still choose one, once.
export const grown = c => c.grown || c.look.height !== MIDDLE;
export const chapter = c => chapterFor(c.ch, c.path);
export const coach = c => COACHES[c.coach];
// seasons played again make you older, except in school, where there was time
export const age = c =>
  chapter(c).age +
  c.again +
  c.record.filter(r => r.next === 'again' && r.ch > 1 && r.ch < c.ch).length +
  (c.ch === 5 && c.week > 6 ? 1 : 0);
export const speaker = (c, id) =>
  id === 'nico' ? RIVALS.nico : (RIVALS[id] ?? COACHES[id] ?? FOLK[id] ?? { name: id });
export const playerLook = c => ({
  ...dressed(
    { ...c.look, ...kitOn(c) },
    { name: c.name.split(' ')[0], play: playOf(c), racket: paintOn(c) ?? item('racket', inHand(c)).paint },
  ),
  logo: deals(c).find(d => d.kind === 'shirt')?.logo ?? null,
});

// ---- messages

export function send(c, kind, vars = {}) {
  const pool = MESSAGES[kind];
  if (!pool) return;
  // never the same words twice in a short while: better to say nothing
  const fresh = pool.filter(([, t]) => !c.feed.slice(0, 10).some(m => m.raw === t));
  if (!fresh.length) return;
  let [from, text] = choose(c, fresh);
  const raw = text;
  if (from === 'coach') {
    const k = coach(c);
    from = c.coach;
    text = text === 'praise' ? k.praise : text === 'scold' ? k.scold : text === 'low' ? k.advice.low : text;
  }
  if (from === 'nico' && c.nico < -40 && kind !== 'beatNico') return;
  text = text.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
  c.feed.unshift({ from, text, raw, ch: c.ch, week: c.week, new: true });
  c.feed.length = Math.min(c.feed.length, 24);
}

// ---- growing

export const highTrust = c => (c.trust[c.coach] ?? 0) >= 60;
export const addTrust = (c, n) => (c.trust[c.coach] = clamp((c.trust[c.coach] ?? 0) + n));
export const perk = c => (highTrust(c) ? coach(c).perk.key : null);

// Why a coach will not have you yet, or null.
export function coachBlock(c, id) {
  const need = COACHES[id].need;
  if (need.flag && !c.flags[need.flag]) return 'You have not met them';
  if (need.ch && !need.ch.includes(c.ch)) return need.ch.includes(1) ? 'Retired to the coast' : 'Later on';
  if (need.path && c.path !== need.path && !(need.rep && c.rep >= need.rep + 25))
    return need.path === 'college' ? 'Only at Halden' : `Academy, or reputation ${need.rep + 25}`;
  if (need.rep && !need.path && c.rep < need.rep) return `Needs reputation ${need.rep}`;
  if (need.grades && c.grades < need.grades && c.coach !== id) return `Needs grades ${need.grades}`;
  return null;
}
export function hire(c, id) {
  if (!COACHES[id] || coachBlock(c, id)) return false;
  c.coach = id;
  c.trust[id] ??= 10;
  return true;
}

// ---- the week

const DRAIN = c => chapter(c).drain ?? 1;
export const ACTIVITIES = {
  train: { label: 'Train', energy: -20, note: 'Progress towards a stat' },
  lesson: { label: 'Lesson', energy: -16, note: 'Bigger gain, costs coins' },
  rest: { label: 'Rest', energy: 30, note: 'Energy up, strain down' },
  physio: { label: 'Physio', energy: 10, cost: 30, note: 'Strain right down' },
  study: { label: 'Study', energy: -8, note: 'Grades up', school: true },
  work: { label: 'Work', energy: -15, note: 'Earn coins', school: false },
  friends: { label: 'See Jo', energy: 8, note: 'Friendship and form' },
  family: { label: 'Call home', energy: 12, note: 'Family and energy' },
  scout: { label: 'Scout', energy: -6, note: 'Read your next opponent', match: true },
};
export const DRILL_FOR = { smash: 'smash', speed: 'footwork', footwork: 'footwork', control: 'net', timing: 'net' };

export const lessonPrice = c => Math.round(coach(c).price * (c.ch >= 4 ? 1.3 : 1));
export const workPay = c => Math.round((14 + c.ch * 3) * (chapter(c).work ?? 1));
// what comes in and goes out every week, whatever you do
export const weekly = c => (chapter(c).stipend ?? 0) + allowance(c) - (chapter(c).travel ?? 0);
export const nextPlay = c => chapter(c).weeks[c.week]?.play ?? null;

export function available(c) {
  const ch = chapter(c);
  return Object.entries(ACTIVITIES)
    .filter(([, a]) => a.school === undefined || a.school === !!ch.school)
    .filter(([, a]) => !a.match || nextPlay(c))
    .map(([id, a]) => {
      let why = null;
      const cost = id === 'lesson' ? lessonPrice(c) : (a.cost ?? 0);
      if (c.used >= SLOTS) why = 'Week is full';
      else if (cost > c.coins) why = `Needs ${cost} coins`;
      else if (a.energy < 0 && c.energy < 10) why = 'Too tired';
      else if (id === 'scout' && c.scouted) why = 'Done';
      return { id, ...a, cost, why };
    });
}

// Do one thing with a slot of the week. choice: the stat to work on. drill: how the drill went, 0 to 1, or null if it was skipped.
// Returns a line that says what happened.
export function act(c, id, { stat, drill = null } = {}) {
  const a = available(c).find(x => x.id === id);
  if (!a || a.why) return null;
  if ((id === 'train' || id === 'lesson') && !(stat in STATS)) return null;
  const tiredness = c.energy < 40 ? 0.75 : 1,
    twice = c.did.includes('train') || c.did.includes('lesson') ? 0.75 : 1; // the second session of a week sinks in less
  c.used++;
  c.did.push(id);
  c.coins -= a.cost;
  c.energy = clamp(c.energy + (a.energy < 0 ? a.energy * DRAIN(c) : a.energy));
  if (id === 'train' || id === 'lesson') {
    const k = coach(c),
      mine = k.spec.includes(stat),
      boost =
        (mine ? (highTrust(c) ? 1.4 : 1.25) : 1) * (chapter(c).xp ?? 1) * tiredness * twice * (c.injured ? 0.6 : 1);
    const amount =
      (id === 'lesson' ? LESSON : TRAIN) *
      boost *
      (id === 'train' && drill !== null ? 1 + 0.35 * clamp(drill, 0, 1) : 1) *
      (id === 'train' ? gymBoost(c) : 1);
    const up = train(c, stat, amount);
    addTrust(c, id === 'lesson' ? 7 : mine ? 3 : 1);
    c.strain = clamp(c.strain + (tiredness < 1 ? 16 : twice < 1 ? 10 : 6));
    return up
      ? `${STATS[stat]} is now ${c.stats[stat]}.`
      : `${STATS[stat]}: ${Math.round(c.xp[stat] * 100)}% of the way to ${c.stats[stat] + 1}.`;
  }
  if (id === 'rest') {
    c.strain = clamp(c.strain - 25);
    return 'You do very little, expertly.';
  }
  if (id === 'physio') {
    c.strain = clamp(c.strain - 55);
    c.injured = Math.max(0, c.injured - 1);
    return 'Strain eased. Something clicked, in a good way.';
  }
  if (id === 'study') {
    c.grades = clamp(c.grades + 14);
    return `Grades ${c.grades}.`;
  }
  if (id === 'work') {
    const pay = workPay(c);
    c.coins += pay;
    return `A shift at the sports centre: ${pay} coins.`;
  }
  if (id === 'friends') {
    c.friend = clamp(c.friend + 16);
    c.form = clamp(c.form + 7);
    return 'Chips with Jo. You talk about nothing for two hours.';
  }
  if (id === 'family') {
    c.family = clamp(c.family + 16);
    c.form = clamp(c.form + 3);
    return 'Home. Somebody keeps putting food near you.';
  }
  c.scouted = true;
  return 'You watch them warm up, and take notes.';
}

// ---- decisions

export function eligible(c, e) {
  if (c.seen[e.id] || !e.ch.includes(c.ch)) return false;
  const n = e.need ?? {};
  if (n.flag && !c.flags[n.flag]) return false;
  if (n.not && c.flags[n.not]) return false;
  if (n.path && c.path !== n.path) return false;
  if (n.rep && c.rep < n.rep) return false;
  if (n.coins && c.coins < n.coins) return false;
  if (n.rank && rankOf(c) > n.rank) return false;
  if (n.tall !== undefined && Math.sign(taller(c.look.height, MIDDLE)) !== n.tall) return false;
  if (n.under && !Object.entries(n.under).every(([k, v]) => c[k] < v)) return false;
  return true;
}
export const rankOf = c => standings(c).findIndex(r => r.id === 'you') + 1;
function drawEvent(c) {
  const can = EVENTS.filter(e => e.pool && eligible(c, e));
  if (!can.length) return null;
  // things that come of what you did earlier go first
  const due = can.filter(e => e.need?.flag || e.need?.under);
  return choose(c, due.length && rand(c) < 0.65 ? due : can).id;
}
export function canChoose(c, e, i) {
  const fx = e.choices[i]?.[2];
  return !!fx && !(fx.c < 0 && c.coins < -fx.c);
}
// Applies a choice. Returns what happened and what changed, for the screen.
export function decide(c, id, i) {
  const e = EVENT[id];
  const item = c.queue[0];
  if (!e || !canChoose(c, e, i) || item?.done) return null;
  const [, outcome, fx] = e.choices[i],
    changes = [];
  c.seen[id] = i + 1;
  const bump = (key, label, v) => {
    if (!v) return;
    const was = c[key];
    c[key] = key === 'coins' ? c[key] + v : clamp(c[key] + v, key === 'nico' ? -100 : 0);
    if (c[key] !== was) changes.push([label, c[key] - was]);
  };
  bump('energy', 'Energy', fx.e);
  bump('form', 'Form', fx.f);
  bump('coins', 'Coins', fx.c);
  bump('rep', 'Reputation', fx.r);
  if (chapter(c).school) bump('grades', 'Grades', fx.g);
  bump('strain', 'Strain', fx.k);
  bump('family', 'Family', fx.fam);
  bump('friend', 'Jo', fx.fr);
  bump('nico', 'Nico', fx.n);
  if (fx.tr) {
    addTrust(c, fx.tr);
    changes.push(['Coach trust', fx.tr]);
  }
  for (const [stat, amount] of Object.entries(fx.xp ?? {})) {
    const up = train(c, stat, amount * STORY);
    changes.push([up ? `${STATS[stat]} up to ${c.stats[stat]}` : `${STATS[stat]} training`, 1]);
  }
  for (const f of [fx.flag ?? []].flat()) c.flags[f] = true;
  if (fx.coach) {
    c.coach = fx.coach;
    c.trust[fx.coach] ??= 30;
    changes.push([`Coach: ${COACHES[fx.coach].name}`, 1]);
  }
  const result = { outcome, changes };
  if (item?.id === id) item.done = result; // saved, so reloading cannot choose twice
  return result;
}

// ---- moving through time

export function enterChapter(c) {
  const ch = chapter(c);
  c.week = -1;
  c.cup = c.tie = null;
  c.points = 0;
  c.camps = 0;
  c.wins0 = { played: c.played, won: c.won, titles: c.titles.length };
  if (ch.coach && c.ch === 3) hire(c, ch.coach) || (c.coach = ch.coach);
  if (coachBlock(c, c.coach)) c.coach = c.ch >= 3 ? 'mori' : 'ruth';
  c.trust[c.coach] ??= 10;
  c.table = makeTable(c, TABLE_RIVALS[c.ch]);
  c.queue.push({ t: 'title' });
}

function startWeek(c) {
  const ch = chapter(c),
    w = ch.weeks[c.week];
  c.used = 0;
  c.did = [];
  c.scouted = false;
  c.cup = c.tie = null;
  if (c.week > 0 || c.ch > 1) {
    // time passes
    c.energy = clamp(c.energy + 24);
    c.form = Math.round(c.form + (50 - c.form) * 0.15);
    c.family = clamp(c.family - 4);
    c.friend = clamp(c.friend - 4);
    c.strain = clamp(c.strain - 4);
    if (ch.school) c.grades = clamp(c.grades - 5);
    c.coins = Math.max(0, c.coins + weekly(c));
    c.deals.quiet = false;
    physioWeek(c);
    if (c.family >= 70) c.coins += 8;
    if (c.friend < 30) {
      c.form = clamp(c.form - 4);
      send(c, 'friendLow');
    }
    if (c.family < 30) {
      c.form = clamp(c.form - 4);
      send(c, 'familyLow');
    }
    if (ch.school && c.grades < 35) {
      c.used = 1;
      c.did = ['study'];
      c.grades = clamp(c.grades + 14);
      send(c, 'grades');
    }
    if (c.injured) c.injured--;
    else if (c.strain > 35 && rand(c) < (c.strain - 35) / 110) {
      c.injured = INJURY_WEEKS;
      c.strain = 25;
      send(c, 'injury');
    }
    if (c.energy < 30) send(c, 'tired');
    tickTable(c);
  }
  const play = w.play;
  if (play?.kind === 'cup') c.cup = makeCup(c, play);
  if (play?.kind === 'tie') c.tie = makeTie(c, play);
  // a week may name one story, or several of which the first that fits is told
  const event = [w.event ?? []].flat().find(id => eligible(c, EVENT[id])) ?? drawEvent(c);
  if (event) c.queue.push({ t: 'event', id: event });
  // a second story some training weeks, so that each chapter has more to it than matches
  if (!play && !w.event && rand(c) < 0.5) {
    const other = drawEvent(c);
    if (other && other !== event) c.queue.push({ t: 'event', id: other });
  }
  c.queue.push({ t: 'plan' });
  if (play) c.queue.push({ t: 'match' });
}

function endChapter(c) {
  const rank = rankOf(c),
    need = chapter(c).need,
    through = !need || rank <= need.rank,
    wildcard = !through && c.again >= need.most;
  // finishing near the top of the table is noticed
  if (rank <= 3) {
    c.rep = clamp(c.rep + RANK_REP);
    c.coins += RANK_COINS;
  }
  c.seasons++;
  c.record.push({
    ch: c.ch,
    played: c.played - c.wins0.played,
    won: c.won - c.wins0.won,
    titles: c.titles.slice(c.wins0.titles),
    rank,
    deals: settleDeals(c),
    diff: diffId(c),
    next: through ? 'on' : wildcard ? 'wildcard' : 'again',
  });
  c.queue.push({ t: 'recap' });
}

// Drop an old career into a later chapter.
export function jumpTo(c, ch, rep) {
  c.queue = [];
  c.feed = [];
  c.rep = rep;
  c.wins0 = { played: c.played, won: c.won, titles: 0 };
  if (ch === 'crossroads') {
    c.ch = 2;
    c.week = chapter(c).weeks.length;
    c.queue.push({ t: 'crossroads' });
    return;
  }
  c.ch = ch;
  if (ch > 3) c.path = 'academy';
  enterChapter(c);
}

// The thing on screen now.
export function current(c) {
  if (!c.queue.length) {
    if (c.ending) c.queue.push({ t: 'ending' });
    else if (++c.week < chapter(c).weeks.length) startWeek(c);
    else endChapter(c);
  }
  return c.queue[0];
}

// Done with the thing on screen.
export function advance(c) {
  if (['match', 'trait'].includes(c.queue[0]?.t)) return current(c); // a match is played and a trait chosen, not skipped
  const item = c.queue.shift();
  if (item?.t === 'recap') {
    if (c.record.at(-1).next === 'again') {
      c.again++;
      enterChapter(c);
      return current(c);
    }
    if (CHECKPOINTS.includes(c.ch)) c.queue.push(offer(c.record.at(-1).next === 'wildcard'));
    if (c.ch === 2) c.queue.push({ t: 'crossroads' });
    else if (c.ch < 5) {
      c.ch++;
      c.again = 0;
      enterChapter(c);
    } else c.queue.push({ t: 'ending' });
  }
  return current(c);
}

export function pathBlock(c, path) {
  if (path === 'college' && c.grades < 55) return `Your grades are ${c.grades}`;
  if (path === 'academy' && c.rep < 22 && !c.flags.state_run) return `Your reputation is ${c.rep}`;
  return null;
}
export function takePath(c, path) {
  if (c.queue[0]?.t !== 'crossroads' || !PATHS[path] || pathBlock(c, path)) return false;
  c.queue.shift();
  c.path = path;
  c.flags[`path_${path}`] = true;
  c.ch = 3;
  c.again = 0;
  c.coins += path === 'pro' ? 60 : 0;
  enterChapter(c);
  return true;
}
