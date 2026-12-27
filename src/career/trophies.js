// The trophy room: what is kept of every career, also of those that are over. No graphics.
import * as core from './core.js';
import { endingFor } from './legacy.js';
import { DIFFS, diffId } from './difficulty.js';
import { CHAPTERS } from './data/chapters.js';
import { RIVALS } from './data/people.js';
import { ENDINGS } from './data/messages.js';
import { tidyLook } from '../looks.js';

export const MOST = 20; // careers on the wall
// The best there has been of each. v: the number, and against whom it was.
export const BESTS = {
  smash: 'Your fastest smash yet: # km/h.',
  rally: 'The longest rally you have won: # shots.',
  run: 'Your best run yet: # points in a row.',
  streak: null,
};

// After a match: what was better than ever. Returns sentences about it, none for a first time.
export function markBest(c, won, foe, tally) {
  c.best ??= {};
  c.streak = won ? (c.streak ?? 0) + 1 : 0;
  const said = [];
  for (const [k, v] of Object.entries({ smash: tally.top, rally: tally.rally, run: tally.run, streak: c.streak })) {
    const old = c.best[k]?.v ?? 0;
    if (!(v > old)) continue;
    c.best[k] = { v, foe };
    if (old && BESTS[k]) said.push(BESTS[k].replace('#', v));
  }
  return said;
}

// ---- cups

const SHELVES = [
  ['School', c => c.n <= 2],
  ['College', c => c.path === 'college'],
  ['Academy', c => c.path === 'academy'],
  ['Turned pro', c => c.path === 'pro'],
  ['Breaking through', c => c.n === 4],
  ['World tour', c => c.n === 5],
];
// Every cup there is: [{label, road, cups: [{name, month}]}]. road: only one of these three can be taken in a career.
export const CUPS = SHELVES.map(([label, on]) => ({
  label,
  road: CHAPTERS.find(on).path ?? null,
  cups: CHAPTERS.filter(on).flatMap(ch =>
    ch.weeks.filter(w => w.play?.kind === 'cup').map(w => ({ name: w.play.name, month: w.month })),
  ),
}));
export const HOW_MANY = CUPS.reduce((n, s) => n + s.cups.length, 0);

// Who won a cup, over all careers: [{who, beat, score, age}]
export const wins = (all, name) =>
  all.flatMap(k => k.titles.filter(t => t.name === name).map(t => ({ who: k.name, ...t })));
export const cupsWon = all => CUPS.flatMap(s => s.cups).filter(c => wins(all, c.name).length).length;

// ---- careers

// What stays of a career. The one going on has the same shape, with now: true.
export function keepsake(c, now = false) {
  return {
    name: c.name,
    look: c.look,
    diff: diffId(c),
    ending: now ? c.ending : c.queue.some(q => q.t === 'ending') ? (c.ending ?? endingFor(c)) : c.ending,
    ch: c.ch,
    age: core.age(c),
    played: c.played,
    won: c.won,
    goals: c.scored ?? 0,
    titles: c.titles.map(({ name, beat, score }) => ({ name, beat, score })),
    h2h: Object.fromEntries(
      Object.entries(c.h2h)
        .filter(([id]) => RIVALS[id])
        .map(([id, h]) => [id, { w: h.w, l: h.l }]),
    ),
    best: c.best ?? {},
    ...(now && { now }),
  };
}
// Puts a career on the wall, the newest first. A career without a match leaves nothing behind.
export function remember(past, c) {
  if (!c?.played) return past;
  const all = [keepsake(c), ...past];
  // full: the oldest one that was never finished goes, then the oldest
  while (all.length > MOST) {
    const i = all.findLastIndex(k => !k.ending);
    all.splice(i > 0 ? i : all.length - 1, 1);
  }
  return all;
}
export const everyone = (past, c) => [...(c ? [keepsake(c, true)] : []), ...past];

// Read back from a save or a code: only what makes sense.
export function tidyPast(raw) {
  const whole = (v, most = 9999) => Math.max(0, Math.min(most, Math.round(+v) || 0)),
    text = (v, n = 40) => (typeof v === 'string' ? v.slice(0, n) : ''),
    object = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  return (Array.isArray(raw) ? raw : [])
    .filter(k => k && typeof k === 'object')
    .slice(0, MOST)
    .map(k => {
      const played = whole(k.played),
        h2h = object(k.h2h),
        best = object(k.best);
      return {
        name: text(k.name, 12) || 'You',
        look: tidyLook(object(k.look)),
        diff: Object.hasOwn(DIFFS, k.diff) ? k.diff : 'medium',
        ending: Object.hasOwn(ENDINGS, k.ending) ? k.ending : null,
        ch: Math.max(1, whole(k.ch, 5)),
        age: whole(k.age, 99),
        played,
        won: whole(k.won, played),
        goals: whole(k.goals),
        titles: (Array.isArray(k.titles) ? k.titles : [])
          .slice(0, 60)
          .filter(t => t && typeof t === 'object')
          .map(t => ({
            name: text(t.name),
            beat: text(t.beat),
            score: (Array.isArray(t.score) ? t.score : []).slice(0, 2).map(v => whole(v, 30)),
          })),
        h2h: Object.fromEntries(
          Object.keys(RIVALS)
            .filter(id => h2h[id])
            .map(id => [id, { w: whole(h2h[id].w), l: whole(h2h[id].l) }]),
        ),
        best: tidyBest(best),
      };
    });
}
export const tidyBest = raw =>
  Object.fromEntries(
    Object.keys(BESTS)
      .filter(k => Number.isFinite(raw?.[k]?.v) && raw[k].v > 0)
      .map(k => [k, { v: Math.min(999, Math.round(raw[k].v)), foe: String(raw[k].foe ?? '').slice(0, 40) }]),
  );

// ---- over all careers

export const bestOf = (all, key) =>
  all
    .filter(k => k.best[key])
    .reduce((a, k) => (a && a.v >= k.best[key].v ? a : { ...k.best[key], who: k.name }), null);
export const total = (all, key) => all.reduce((n, k) => n + k[key], 0);
export const rivalry = (all, id) =>
  all.reduce((h, k) => ({ w: h.w + (k.h2h[id]?.w ?? 0), l: h.l + (k.h2h[id]?.l ?? 0) }), { w: 0, l: 0 });
// How to come to an ending, without giving all of it away.
export const HINTS = {
  gold: 'Win the Concord Games.',
  double: 'Win the world title, and lose the Games.',
  pair: 'Lose the big ones, but not Nico.',
  coach: 'Give your time to other people.',
  tour: 'Win plenty, only not the biggest.',
  quiet: 'Not everybody makes it. Somebody has to play on Sundays.',
};
