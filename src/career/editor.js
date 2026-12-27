// The career editor: go anywhere, be anyone. It works on a career of its own, so nothing here can reach the real one. No graphics.
import { STATS } from '../stats.js';
import * as core from './core.js';
import { matchSetup, finishMatch, finishGame, startMatch, gamesWon, newTally } from './match.js';
import { DIFFS } from './difficulty.js';
import { TRAITS, MOST } from '../traits.js';
import { HEIGHTS } from '../heights.js';
import { offer, offered, takeTrait } from './traits.js';
import { COACHES } from './data/people.js';
import { PATHS, chapterFor } from './data/chapters.js';
import { ENDINGS } from './data/messages.js';

// what can be set, with its smallest and largest value
export const METERS = {
  coins: ['Coins', 0, 2000],
  energy: ['Energy', 0, 100],
  form: ['Form', 0, 100],
  strain: ['Strain', 0, 100],
  rep: ['Reputation', 0, 100],
  grades: ['Grades', 0, 100],
  family: ['Family', 0, 100],
  friend: ['Jo', 0, 100],
  nico: ['Nico', -100, 100],
};
export const PLACES = [
  { id: '1', ch: 1, label: '1 Freshman' },
  { id: '2', ch: 2, label: '2 Senior' },
  { id: '3college', ch: 3, path: 'college', label: '3 College' },
  { id: '3academy', ch: 3, path: 'academy', label: '3 Academy' },
  { id: '3pro', ch: 3, path: 'pro', label: '3 Pro' },
  { id: '4', ch: 4, label: '4 Circuit' },
  { id: '5', ch: 5, label: '5 World tour' },
];
export const placeOf = c => PLACES.find(p => p.ch === c.ch && (!p.path || p.path === c.path)).id;

const whole = (v, a, b) => Math.round(core.clamp(+v || 0, a, b));
export function set(c, key, value) {
  if (key in STATS) {
    c.stats[key] = whole(value, 1, 10);
    c.xp[key] = 0;
  } else if (key in METERS) c[key] = whole(value, METERS[key][1], METERS[key][2]);
  else if (key === 'trust') c.trust[c.coach] = whole(value, 0, 100);
  else if (key === 'coach' && COACHES[value]) {
    c.coach = value;
    c.trust[value] ??= 10;
  } else if (key === 'diff' && Object.hasOwn(DIFFS, value)) c.diff = value;
  else if (key === 'height' && Object.hasOwn(HEIGHTS, value)) c.look.height = value;
  else if (key === 'trait' && TRAITS[value])
    // on or off; a fourth pushes out the first
    c.traits = c.traits.includes(value) ? c.traits.filter(t => t !== value) : [...c.traits, value].slice(-MOST);
}
export const setAll = (c, n) => Object.keys(STATS).forEach(k => set(c, k, n));
// about as good as the people you meet there
export const usual = place => {
  const p = PLACES.find(x => x.id === place);
  const [a, b] = chapterFor(p.ch, p.path ?? 'academy').power;
  return whole((a + b) / 2, 1, 10);
};

// To the start of any week of any chapter. You arrive as you are: stats, coins and the rest do not change on the way.
export function goTo(c, place, week = 0) {
  const p = PLACES.find(x => x.id === place);
  if (!p) return;
  const kept = Object.fromEntries(Object.keys(METERS).map(k => [k, c[k]]));
  c.queue = [];
  c.seen = {}; // so that stories can be read again
  c.oneoff = {};
  c.ending = null;
  c.injured = c.again = 0;
  c.started = null;
  if (p.path || (p.ch > 3 && !c.path)) c.path = p.path ?? 'academy';
  if (p.ch < 3) c.path = null;
  for (const id of Object.keys(PATHS)) delete c.flags[`path_${id}`];
  if (c.path) c.flags[`path_${c.path}`] = true;
  c.ch = p.ch;
  core.enterChapter(c);
  if (week > 0) {
    c.queue = [];
    c.week = Math.min(week, core.chapter(c).weeks.length - 1) - 1;
    core.current(c);
    Object.assign(c, kept, { injured: 0, used: 0, did: [] });
  }
}
export function goToEnding(c, id) {
  if (!ENDINGS[id]) return;
  c.ending = id;
  c.queue = [{ t: 'ending' }];
}
export function goToCrossroads(c) {
  goTo(c, '2');
  c.week = core.chapter(c).weeks.length;
  c.queue = [{ t: 'crossroads' }];
}
// The choice of a trait, from the stats you have now. With three already, the last one is given back first.
export function goToTrait(c) {
  c.traits = c.traits.slice(0, MOST - 1);
  if (c.queue[0]?.t !== 'trait') c.queue.unshift(offer(false));
}

const PAGES = ['title', 'recap', 'crossroads', 'ending'];
export const canSkip = c => !['crossroads', 'ending', 'trait'].includes(core.current(c).t);
// Straight to next week, or past the page on screen.
export function skipWeek(c) {
  if (!canSkip(c)) return;
  if (PAGES.includes(core.current(c).t)) core.advance(c);
  else {
    c.queue = [];
    core.current(c);
  }
}
// Forward to the next match still to be played in this chapter. False if there is none left.
export function toMatch(c) {
  if (!canSkip(c) || core.current(c).t === 'recap') return false;
  const weeks = core.chapter(c).weeks;
  if (!c.queue.some(x => x.t === 'match')) {
    const next = weeks.findIndex((w, i) => i > c.week && w.play);
    if (next < 0) return false;
    c.queue = [];
    c.week = next - 1;
    core.current(c);
  }
  while (c.queue[0].t !== 'match') c.queue.shift();
  return true;
}
// To the next final: every round before it is won.
export function toFinal(c) {
  for (let guard = 0; guard < 12; guard++) {
    if (!toMatch(c)) return false;
    if (matchSetup(c).win > 1) return true;
    settle(c, true);
    core.advance(c);
  }
  return false;
}
// The same, into the next season or chapter if this one has no more.
export function findFinal(c) {
  for (let guard = 0; guard < 30; guard++) {
    if (toFinal(c)) return true;
    const { t, few } = core.current(c);
    if (t === 'trait') takeTrait(c, offered(c, few ? 2 : 3)[0]);
    else if (t === 'crossroads') Object.keys(PATHS).some(id => core.takePath(c, id));
    else if (t === 'ending') return false;
    else skipWeek(c);
  }
  return false;
}
// One game each in a best of three, and in the break before the third.
export function toDecider(c) {
  const waiting = core.current(c).t === 'match' && matchSetup(c).win > 1;
  if (!waiting && !findFinal(c)) return false;
  const { target } = matchSetup(c);
  c.started = null;
  for (const score of [
    [target, target - 4],
    [target - 3, target],
  ]) {
    startMatch(c);
    finishGame(c, score, newTally());
  }
  return true;
}
// Settle the match on screen without playing it.
export function settle(c, won) {
  if (core.current(c).t !== 'match') return false;
  const setup = matchSetup(c),
    top = setup.target,
    low = Math.floor(top * 0.6);
  const game = won ? [top, low] : [low, top],
    games =
      setup.win > 1
        ? [...setup.games, game, game].filter((_, i, all) => gamesWon(all.slice(0, i)).every(n => n < 2))
        : [];
  finishMatch(c, setup, {
    won: games.length ? gamesWon(games)[0] === 2 : won,
    score: games.length ? gamesWon(games) : game,
    games,
    tally: newTally(),
  });
  return true;
}
