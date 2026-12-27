// How much a match matters, what it can bring or cost, and what it did. No graphics.
import * as core from './core.js';
import { RIVALS } from './data/people.js';
import { deals } from './gear.js';
import { startsUsed } from './match.js';

export const ORDINARY = 0,
  BIG = 1,
  HUGE = 2;
export const LEVEL_NAMES = ['', 'Big match', 'Huge match'];

// What a result does besides the points and the money. An ordinary match is as it always was.
// form: won, lost. trust: the coach's, for a win. slip: for a loss with the coach's goal missed too. rep: for a win.
export const IMPACT = [
  { form: [9, -8], trust: 0, slip: 0, rep: 0 },
  { form: [11, -9], trust: 1, slip: -2, rep: 0 },
  { form: [14, -12], trust: 3, slip: -4, rep: 1 },
];
export const REVENGE = { form: 3, rep: 1 }, // beating a rival who won the last one
  BOUNCE = 5; // form from the first win after a big one was lost: the way back

const season = c => `${c.seasons}.${c.ch}`;
// A rival you have met often and who is level with you. One such duel a season, so that it stays an occasion.
export function duel(c, id) {
  const h = c.h2h[id];
  return !!RIVALS[id] && !!h && h.w + h.l >= 3 && Math.abs(h.w - h.l) <= 1 && c.duel !== season(c);
}
export const markDuel = c => (c.duel = season(c));

export const lastPlay = c => !core.chapter(c).weeks.some((w, i) => i > c.week && w.play);
// Points for the ranking from winning this one.
export const winPoints = (c, spec) =>
  8 + core.clamp(c.ch, 1, 5) * 2 + (spec.kind === 'cup' ? Math.round(spec.pts / Math.log2(spec.size)) : 0);
export function placeWith(c, more = 0) {
  const mine = c.table.find(r => r.id === 'you').pts + more;
  return c.table.filter(r => r.id !== 'you' && r.pts > mine).length + 1;
}
// The last chance to finish high enough, with a whole season to play again if it goes.
export function mustWin(c) {
  const { need } = core.chapter(c);
  return !!need && c.again < need.most && lastPlay(c) && core.rankOf(c) > need.rank;
}

// f: the fixture {spec, id, round, final}. Returns {level, why, duel}: 0 ordinary, 1 big, 2 huge, and the reason in a few words.
export function importance(c, f) {
  const { spec, id, round } = f,
    rival = RIVALS[id],
    duo = spec.kind !== 'tie' && round !== 'Final' && duel(c, id);
  const is = (level, why) => ({ level, why, duel: duo });
  if (round === 'Final') return is(HUGE, 'Final');
  if (duo) return is(HUGE, `The decider with ${rival.short}`);
  if (mustWin(c)) return is(HUGE, 'Win or start the season again');
  if (spec.flagOnWin && spec.kind === 'match') return is(BIG, 'A place in the team');
  if (round === 'Semi-final') return is(BIG, 'Semi-final');
  if (id === 'nico') return is(BIG, 'Nico again');
  if (rival && c.h2h[id]?.last && !c.h2h[id].last.won) return is(BIG, `${rival.short} won the last one`);
  if (spec.purse) return is(BIG, 'Prize money');
  return is(ORDINARY, '');
}

export const nth = n => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;

// One short line each for a win and a loss, with the numbers the rules will use.
export function stakes(c, f) {
  const { spec, id, round, level } = f,
    rival = RIVALS[id],
    { need } = core.chapter(c),
    here = core.rankOf(c),
    pts = winPoints(c, spec),
    there = placeWith(c, pts),
    last = c.h2h[id]?.last,
    hit = IMPACT[level],
    win = [],
    lose = [];
  if (round === 'Final') win.push(`the ${spec.name} title`);
  else if (round) win.push(round === 'Semi-final' ? 'a place in the final' : 'the next round');
  if (spec.kind === 'match' && spec.flagOnWin) win.push('a varsity place');
  win.push(there < here ? `${nth(here)} to ${nth(there)} in the table` : `+${pts} ranking points`);
  if (rival && last && !last.won) win.push(`even the score with ${rival.short}`);
  else if (spec.purse) win.push(`${spec.purse} coins`);
  else if (level && win.length < 3) win.push(`form +${hit.form[0]}`);
  if (level === HUGE && mustWin(c)) lose.push(`below the top ${need.rank}, and the season starts again`);
  else if (round === 'Final') lose.push('second place');
  else if (round) lose.push('out of the cup');
  lose.push(`form ${hit.form[1]}`);
  if (level === HUGE && deals(c).length) lose.push('a week without sponsor coins');
  else if (hit.slip && lose.length < 3) lose.push('coach trust slips if you miss the goal');
  const say = list => {
    const s = list.slice(0, 3).join(', ');
    return s[0].toUpperCase() + s.slice(1) + '.';
  };
  return { win: say(win), lose: say(lose) };
}

// ---- what a result moved: a picture before and one after

export const picture = (c, id) => ({
  place: core.rankOf(c),
  pts: c.table.find(r => r.id === 'you').pts,
  form: Math.round(c.form),
  rep: Math.round(c.rep),
  trust: Math.round(c.trust[c.coach] ?? 0),
  nico: Math.round(c.nico),
  deals: deals(c).map(d => [d.name, d.done, d.of, d.task]),
  h: { w: 0, l: 0, ...c.h2h[id] },
});
// Rows for the result screen: [label, from, to, good].
export function moved(c, a, b, id) {
  const rows = [],
    row = (label, x, y, good) => rows.push([label, x, y, good]);
  if (a.place !== b.place) row('Ranking', nth(a.place), nth(b.place), b.place < a.place);
  else row('Ranking', `${nth(a.place)}, ${b.pts > a.pts ? `+${b.pts - a.pts}` : 'no'} points`, null, b.pts > a.pts);
  if (a.form !== b.form) row('Form', a.form, b.form, b.form > a.form);
  if (a.trust !== b.trust) row('Coach trust', a.trust, b.trust, b.trust > a.trust);
  if (a.rep !== b.rep) row('Reputation', a.rep, b.rep, b.rep > a.rep);
  if (RIVALS[id]) row(`You v ${RIVALS[id].short}`, `${a.h.w}-${a.h.l}`, `${b.h.w}-${b.h.l}`, b.h.w > a.h.w);
  b.deals.forEach(([name, done, of], i) => {
    const was = a.deals[i]?.[1] ?? done;
    if (done !== was && was < of) row(name, `${was}/${of}`, `${Math.min(of, done)}/${of}`, true);
  });
  return rows;
}

// Where that leaves you, and what is next. Read after the result.
export function ahead(c) {
  const ch = core.chapter(c),
    here = core.rankOf(c),
    later = ch.weeks.findIndex((w, i) => i > c.week && w.play),
    line = [];
  if (ch.need)
    line.push(
      here <= ch.need.rank
        ? `${nth(here)} in the table: the top ${ch.need.rank} move on.`
        : `${nth(here)} in the table. You need the top ${ch.need.rank}.`,
    );
  else line.push(`${nth(here)} in the ${ch.table.toLowerCase()}.`);
  if (later > 0) {
    const n = later - c.week;
    line.push(`Next: ${ch.weeks[later].play.name}, ${n === 1 ? 'next week' : `in ${n} weeks`}.`);
  } else line.push(ch.n < 5 ? 'That was the last event of the season.' : 'That was the last one of all.');
  return line.join(' ');
}

// Is there a walk to the court to show, and which one? Every huge match has one; a big one only if there was none this week or the last.
// Never when a match is picked up again. n: how many there have been, so that they take turns.
export function walkFor(c, s) {
  if (!s.level || s.games.length || startsUsed(c)) return null;
  const now = `${c.seasons}.${c.ch}.${c.week}`,
    was = c.walks?.key?.split('.').map(Number);
  if (s.level < HUGE && was && was[0] === c.seasons && was[1] === c.ch && c.week - was[2] < 2) return null;
  const n = c.walks?.n ?? 0;
  c.walks = { n: n + 1, key: now };
  return { full: s.level === HUGE, n };
}
