// Knockouts, team ties and ranking tables. The results you do not play are simulated. No graphics.
import { rand, choose, chapter } from './core.js';
import { RIVALS, EXTRAS } from './data/people.js';
import { powerNow } from './growth.js';

// Someone who can be in a draw: a rival, or a face you meet once.
export function entrant(c, id) {
  if (id === 'you') return { id, name: c.name, power: average(c.stats) };
  if (RIVALS[id]) return { id, name: RIVALS[id].name, power: powerNow(c) + RIVALS[id].edge };
  const [name] = EXTRAS[+id.slice(1)];
  return { id, name, power: powerNow(c) - 0.35 + ((+id.slice(1) * 7) % 10) / 14 };
}
const average = s => Object.values(s).reduce((a, b) => a + b, 0) / Object.values(s).length;
export function extras(c, n, skip = []) {
  const all = EXTRAS.map((_, i) => `x${i}`).filter(id => !skip.includes(id)),
    out = [];
  while (out.length < n) out.push(all.splice(Math.floor(rand(c) * all.length), 1)[0]);
  return out;
}

// A scoreline for a game between two people who are not you.
function score(c, target, gap) {
  const close = Math.max(0, 1 - Math.abs(gap) / 2),
    low = Math.floor(target * (0.35 + 0.5 * close * rand(c) + 0.15 * rand(c)));
  if (low >= target - 1) return [target + 1, target - 1];
  return [target, low];
}
export function simulateMatch(c, a, b, target) {
  const A = entrant(c, a),
    B = entrant(c, b),
    p = 1 / (1 + Math.exp(-(A.power - B.power) * 2.2)),
    first = rand(c) < p,
    [w, l] = score(c, target, A.power - B.power);
  return { winner: first ? a : b, score: first ? [w, l] : [l, w] };
}

export const roundName = (size, round) => {
  const left = size >> round;
  return left === 2 ? 'Final' : left === 4 ? 'Semi-final' : left === 8 ? 'Quarter-final' : 'Round of 16';
};
export const targetFor = (c, final) => (final ? (chapter(c).finalTarget ?? chapter(c).target) : chapter(c).target);

// The draw. Nico is at the far end of it: if you both keep winning you meet in the final.
export function makeCup(c, spec) {
  const size = spec.size,
    seeds = spec.seeds.filter(id => id !== 'nico'),
    hasNico = spec.seeds.includes('nico'),
    slots = Array(size).fill(null);
  slots[0] = 'you';
  if (hasNico) slots[size - 1] = 'nico';
  // the others go where they are met late
  const places = size === 16 ? [8, 4, 3, 11] : [4, 2, 5];
  seeds.forEach((id, i) => (slots[places[i]] ??= id));
  const rest = extras(c, slots.filter(x => !x).length);
  for (let i = 0; i < size; i++) slots[i] ??= rest.pop();
  const first = [];
  for (let i = 0; i < size; i += 2) first.push({ a: slots[i], b: slots[i + 1], winner: null, score: null });
  return { ...spec, rounds: [first], round: 0, out: false, champion: null };
}
export const myTie = cup => cup.rounds[cup.round]?.find(m => m.a === 'you' || m.b === 'you') ?? null;
export const foeIn = m => (m.a === 'you' ? m.b : m.a);

// Plays out the round, after yours. result: {won, score} with your points first.
export function playRound(c, cup, result) {
  const round = cup.rounds[cup.round],
    final = round.length === 1;
  for (const m of round) {
    if (m.winner) continue;
    if (result && (m.a === 'you' || m.b === 'you')) {
      m.winner = result.won ? 'you' : foeIn(m);
      m.score = m.a === 'you' ? result.score : [result.score[1], result.score[0]];
    } else {
      Object.assign(m, simulateMatch(c, m.a, m.b, targetFor(c, final)));
      // finals are best of three: a close one went to the third game
      if (final) {
        const close = Math.min(...m.score) > targetFor(c, final) * 0.6 ? 1 : 0;
        m.score = m.score[0] > m.score[1] ? [2, close] : [close, 2];
      }
      // Nico gets to the final if you are still in it
      if (!cup.out && (m.a === 'nico' || m.b === 'nico') && !final && m.winner !== 'nico') {
        m.winner = 'nico';
        m.score = [...m.score].reverse();
      }
    }
  }
  if (result && !result.won) cup.out = true;
  if (final) cup.champion = round[0].winner;
  else {
    const next = [];
    for (let i = 0; i < round.length; i += 2)
      next.push({ a: round[i].winner, b: round[i + 1].winner, winner: null, score: null });
    cup.rounds.push(next);
    cup.round++;
  }
}
// Once you are out the rest is played without you.
export function finishCup(c, cup) {
  while (!cup.champion) playRound(c, cup, null);
}

// A school tie: five rubbers, the third one yours.
export function makeTie(c, spec) {
  const foe = spec.foe ?? extras(c, 1)[0],
    others = extras(c, 8, [foe]);
  const rubbers = [0, 1, 2, 3, 4].map(i =>
    i === 2 ? { a: 'you', b: foe } : { a: others[i > 2 ? i - 1 : i], b: others[4 + (i > 2 ? i - 1 : i)] },
  );
  return { name: spec.name, them: spec.them, us: c.ch >= 5 ? 'National team' : chapter(c).place, rubbers, done: false };
}
export function playTie(c, tie, result) {
  let us = 0;
  tie.rubbers.forEach(m => {
    if (m.a === 'you') {
      m.winner = result.won ? 'you' : m.b;
      m.score = result.score;
    } else {
      // your side are a touch better than you would expect when you have led them well
      const r = simulateMatch(c, m.a, m.b, chapter(c).target);
      if (c.flags.captain && r.winner === m.b && rand(c) < 0.25)
        Object.assign(r, { winner: m.a, score: [r.score[1], r.score[0]] });
      Object.assign(m, r);
    }
    if (m.winner === m.a) us++;
  });
  tie.done = true;
  tie.score = [us, 5 - us];
  return us >= 3;
}

// The ranking table of the chapter: you start at nothing, the others have a head start.
export function makeTable(c, rivals) {
  const names = [...rivals, ...extras(c, 9 - rivals.length)];
  return [{ id: 'you', pts: 0 }, ...names.map(id => ({ id, pts: Math.round(rand(c) * 25) + (RIVALS[id] ? 20 : 0) }))];
}
export function tickTable(c) {
  for (const row of c.table) {
    if (row.id === 'you') continue;
    row.pts += Math.round(rand(c) * (row.id === 'nico' ? 12 : RIVALS[row.id] ? 8 : 5));
  }
  choose(c, c.table.slice(1)).pts += 8;
}
export const standings = c => [...c.table].sort((a, b) => b.pts - a.pts || (a.id === 'you' ? -1 : 1));
export const addPoints = (c, n) => {
  c.table.find(r => r.id === 'you').pts += n;
};
