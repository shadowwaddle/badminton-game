// A career match: who you meet, what both of you play like today, the coach's goal, and what comes of the result. No graphics.
import { LEVELS } from '../ai.js';
import { STATS } from '../stats.js';
import * as core from './core.js';
import { RIVALS, STYLES, EXTRAS, extraLook } from './data/people.js';
import { powerNow, skillNow, witsNow } from './growth.js';
import { traitsOf } from './traits.js';
import * as gear from './gear.js';
import { myTie, foeIn, playRound, finishCup, playTie, roundName, targetFor, addPoints, entrant } from './cups.js';

export const average = stats => Object.keys(STATS).reduce((sum, k) => sum + stats[k], 0) / Object.keys(STATS).length;

const ORDER = ['Beginner', 'Club', 'County', 'Elite'];
export function mindAt(skill, style) {
  const i = Math.min(ORDER.length - 2, Math.max(0, Math.floor(skill))),
    u = skill - i,
    a = LEVELS[ORDER[i]],
    b = LEVELS[ORDER[i + 1]];
  const out = {};
  for (const k of Object.keys(a)) out[k] = a[k] + (b[k] - a[k]) * u + (style.mind[k] ?? 0);
  out.smart = Math.max(0, Math.min(1, out.smart));
  out.attack = Math.max(0.05, Math.min(1, out.attack));
  return out;
}

const STYLE_IDS = Object.keys(STYLES);
// How someone plays: a rival's own way, or one that comes with an unknown's place in the list.
export const styleOf = (c, id) => RIVALS[id]?.style ?? STYLE_IDS[((+id.slice(1) || 0) * 3 + c.ch) % STYLE_IDS.length];
export function opponent(c, id, bump = 0) {
  const rival = RIVALS[id],
    n = rival ? 0 : +id.slice(1),
    styleId = styleOf(c, id),
    style = STYLES[styleId];
  let power = entrant(c, id).power + bump;
  // Nico grows with you: a little of however far ahead or behind you have got
  if (id === 'nico') power += Math.max(-0.35, Math.min(0.45, (average(c.stats) - powerNow(c)) * 0.35));
  const stats = Object.fromEntries(
    Object.keys(STATS).map(k => [k, Math.max(1, Math.min(10, power + (style.stats[k] ?? 0) * 0.85))]),
  );
  return {
    id,
    name: rival?.name ?? EXTRAS[n][0],
    short: rival?.short ?? EXTRAS[n][0].split(' ')[0],
    style: styleId,
    look: rival?.look ?? extraLook(n),
    stats,
    traits: traitsOf(c, styleId),
    level: { ...mindAt(skillNow(c) + bump * 0.1, style), wits: witsNow(c) },
  };
}

// How today's body and head change the numbers for one match. Never how fast the controls answer.
export function effective(c, scouted = c.scouted) {
  const form = (c.form - 50) / 100,
    tired = c.energy < 35 ? (35 - c.energy) / 35 : 0,
    perk = core.perk(c),
    seen = scouted || c.friend >= 75 || perk === 'scout',
    kit = gear.extras(c),
    out = {},
    why = [];
  for (const k of Object.keys(STATS)) {
    let v = c.stats[k] + form + (kit[k] ?? 0);
    if (tired && ['speed', 'footwork', 'stamina'].includes(k)) v -= tired;
    if (c.injured && ['speed', 'footwork', 'jump'].includes(k)) v -= 0.8;
    if (seen && (k === 'control' || k === 'timing')) v += 0.4;
    if (perk === k) v += 0.5;
    if (perk === 'engine' && (k === 'speed' || k === 'stamina')) v += 0.33;
    out[k] = Math.max(1, Math.min(10, v));
  }
  if (Math.abs(form) >= 0.1)
    why.push(form > 0 ? `In form: all +${form.toFixed(1)}` : `Out of form: all ${form.toFixed(1)}`);
  if (tired) why.push(`Tired: legs -${tired.toFixed(1)}`);
  if (c.injured) why.push('Injured: legs -0.8');
  if (seen)
    why.push(
      scouted ? 'Scouted: touch +0.4' : perk === 'scout' ? 'Homework: touch +0.4' : 'Jo filmed them: touch +0.4',
    );
  for (const [k, v] of Object.entries(kit))
    if (v) why.push(`${STATS[k]} ${v > 0 ? '+' : ''}${+v.toFixed(1)} from your kit`);
  if (perk && perk !== 'legs' && perk !== 'scout') why.push('Coach perk');
  return { stats: out, why, seen };
}

// The match waiting to be played this week.
export function fixture(c) {
  const spec = core.nextPlay(c);
  if (!spec) return null;
  const ch = core.chapter(c);
  let id = spec.foe,
    title = spec.name,
    round = '',
    final = false,
    win = 1,
    target = ch.target,
    bump = 0;
  if (spec.kind === 'cup') {
    const m = myTie(c.cup);
    if (!m || c.cup.out || c.cup.champion) return null;
    const size = c.cup.size;
    id = foeIn(m);
    round = roundName(size, c.cup.round);
    final = round === 'Final';
    target = targetFor(c, final);
    if (final && c.cup.bo3) win = 2;
    bump = -0.15 + 0.3 * (c.cup.round / Math.log2(size));
  } else if (spec.kind === 'tie') id = foeIn(c.tie.rubbers[2]);
  else id ??= (c.oneoff ??= {})[`${c.ch}.${c.week}`] ??= `x${Math.floor(core.rand(c) * EXTRAS.length)}`;
  return { spec, id, title, round, final, win, target, bump, venue: { ...ch.venue, ...venueFor(spec, final) } };
}
function venueFor(spec, final) {
  const out = spec.venue ? { kind: spec.venue } : {};
  if (spec.tier) out.kind = 'world';
  if (final) out.crowd = 1;
  return out;
}

// What to build the Game with. The player is player 0.
export function matchSetup(c) {
  const f = fixture(c),
    foe = opponent(c, f.id, f.bump),
    mine = effective(c);
  return {
    ...f,
    foe,
    mine,
    goal: goalFor(c, foe, f.target),
    options: {
      level: foe.level,
      levels: [undefined, foe.level],
      stats: [mine.stats, foe.stats],
      traits: [c.traits, foe.traits],
      target: f.target,
      win: f.win,
      names: [c.name, foe.name],
    },
  };
}

// ---- the coach's goal, counted from the events of the match

export const GOALS = {
  net: { label: n => `Win ${n} points with a shot at the net` },
  long: { label: n => `Play ${n} rallies of 10 shots or more` },
  smash: { label: n => `Finish ${n} points with a smash` },
  clean: { label: n => `Hit ${n} winners` },
  perfect: { label: n => `Time ${n} shots perfectly` },
  run: { label: n => `Win ${n} points in a row` },
  tidy: { label: n => `Hit no more than ${n} shots out or into the net`, limit: true },
};
const PLAN = {
  smasher: ['long', 'net'],
  wall: ['smash', 'net'],
  trickster: ['tidy', 'perfect'],
  runner: ['clean', 'long'],
  allrounder: ['run', 'clean', 'net'],
};
const NUMBERS = { net: 3, long: 3, smash: 3, clean: 5, perfect: 12, run: 4, tidy: 3 };
export function goalFor(c, foe, target) {
  const list = PLAN[foe.style],
    kind = list[(c.week + c.ch) % list.length],
    big = target >= 11;
  let n = NUMBERS[kind];
  if (big && kind !== 'run') n += kind === 'perfect' ? 4 : 1;
  return { kind, n, label: GOALS[kind].label(n), coins: 6 + c.ch * 3 };
}
export function advice(c, foe) {
  const k = core.coach(c);
  return core.highTrust(c) ? k.advice[foe.style] : k.advice.low;
}

export const newTally = () => ({
  long: 0,
  perfect: 0,
  net: 0,
  smash: 0,
  clean: 0,
  run: 0,
  streak: 0,
  tidy: 0,
  last: null,
});
export function tally(t, e, game) {
  if (e.type === 'hit' && e.player === 0) {
    t.last = { name: e.name ?? '', z: Math.abs(e.pt?.z ?? 9) };
    if (!e.held && Math.abs(e.err) <= game.players[0].perfect) t.perfect++;
  } else if (e.type === 'point') {
    if (e.shots >= 10) t.long++;
    if (e.winner === 0) {
      t.streak++;
      t.run = Math.max(t.run, t.streak);
      if (e.clean && t.last) {
        t.clean++;
        if (/smash/i.test(t.last.name)) t.smash++;
        if (t.last.z < 2.2 || /net/i.test(t.last.name)) t.net++;
      } else if (t.last && t.last.z < 2.2) t.net++;
    } else {
      t.streak = 0;
      if (!e.clean && t.last) t.tidy++; // you hit the last one, and it did not go in
    }
    t.last = null;
  }
}
export const goalProgress = (goal, t) => (goal.kind === 'tidy' ? t.tidy : t[goal.kind]);
export const goalMet = (goal, t, won) =>
  goal.kind === 'tidy' ? goalProgress(goal, t) <= goal.n && (won || t.clean > 0) : goalProgress(goal, t) >= goal.n;

// ---- afterwards

// result: {won, score: [yours, theirs], tally}. A match that was quit never gets here.
export function finishMatch(c, setup, { won, score, tally: t }) {
  const ch = core.chapter(c),
    { spec, foe, goal } = setup,
    lines = [],
    notes = [],
    pay = (label, coins) => coins > 0 && lines.push({ label, coins: Math.round(coins) });
  const where = spec.name;
  c.played++;
  if (won) c.won++;
  pay(won ? 'Match won' : 'Played the match', won ? ch.pay : ch.pay * 0.4);
  pay(`Long rallies (${t.long})`, Math.min(5, t.long));
  pay(`Perfect hits (${t.perfect})`, Math.min(5, Math.floor(t.perfect / 4)));
  if (spec.purse && won) pay('Purse', spec.purse);
  const met = goalMet(goal, t, won);
  if (met) {
    pay("Coach's goal", goal.coins);
    core.addTrust(c, 9);
    c.form = core.clamp(c.form + 3);
    c.scored = (c.scored ?? 0) + 1;
  }
  // what the sponsors are counting
  gear.count(c, 'smashes', t.smash);
  gear.count(c, 'nets', t.net);
  if (won) gear.count(c, 'wins');
  if (won && RIVALS[foe.id]) gear.count(c, 'rivals');
  if (met) gear.count(c, 'goals');
  if (setup.final) gear.count(c, 'finals');
  c.started = null;
  const h = (c.h2h[foe.id] ??= { w: 0, l: 0, last: null });
  h[won ? 'w' : 'l']++;
  h.last = { won, score: [...score], where };
  if (foe.id === 'nico') c.nico = core.clamp(c.nico + (won ? 5 : 2), -100);
  c.form = core.clamp(c.form + (won ? 9 : -8));
  c.energy = core.clamp(c.energy - (core.perk(c) === 'legs' ? 6 : 10));
  if (c.energy < 25) c.strain = core.clamp(c.strain + 8);
  const nth = core.clamp(c.ch, 1, 5);
  c.rep = core.clamp(c.rep + (won ? 1 + (RIVALS[foe.id] ? 2 : 0) : 0));
  if (won) addPoints(c, 8 + nth * 2);
  if (spec.flagOnWin && spec.kind === 'match' && won) {
    c.flags[spec.flagOnWin] = true;
    c.rep = core.clamp(c.rep + 4);
    notes.push('You are on the varsity team. Reputation +4.');
  }

  const vars = { score: `${score[0]}-${score[1]}`, cup: where };
  let cupDone = false,
    champion = false;
  if (spec.kind === 'cup') {
    const cup = c.cup,
      roundsIn = cup.round,
      final = setup.final;
    playRound(c, cup, { won, score });
    if (!won) finishCup(c, cup);
    cupDone = !!cup.champion;
    champion = cup.champion === 'you';
    if (won) {
      addPoints(c, Math.round(cup.pts / Math.log2(cup.size)));
      pay(`${setup.round} prize`, (cup.prize / cup.size) * (1 << roundsIn) * (final ? 1 : 0.5));
    }
    const semi = final || setup.round === 'Semi-final';
    if (spec.flagOnSemi && won && semi) c.flags[spec.flagOnSemi] = true;
    if (champion) {
      c.titles.push({ name: cup.name, ch: c.ch, beat: foe.name, score: [...score] });
      c.rep = core.clamp(c.rep + 6 + nth * 2);
      pay(`${cup.name} title`, cup.prize * 0.5);
      if (spec.flagOnWin) c.flags[spec.flagOnWin] = true;
      core.send(c, 'title', vars);
    }
    if (spec.tier === 'Games' && !won && final) c.flags.silver = true;
  } else if (spec.kind === 'tie') {
    const team = playTie(c, c.tie, { won, score });
    notes.push(`${c.tie.us} ${team ? 'beat' : 'lost to'} ${c.tie.them}, ${c.tie.score[0]}-${c.tie.score[1]}.`);
    if (team) {
      c.rep = core.clamp(c.rep + 2);
      c.friend = core.clamp(c.friend + 3);
      pay('Team win', ch.pay * 0.3);
      if (spec.name.startsWith('Games')) c.flags.team_medal = true;
    }
  }
  const total = lines.reduce((n, l) => n + l.coins, 0);
  c.coins += total;
  if (!champion) {
    if (foe.id === 'nico') core.send(c, won ? 'beatNico' : 'lostNico', vars);
    else if (spec.kind === 'cup' && !won) core.send(c, 'out', vars);
    else core.send(c, won ? 'win' : 'loss', vars);
  }
  if (met && core.rand(c) < 0.3) core.send(c, 'goal', vars);
  // the result screen, then either the next round or on with the story
  const again = spec.kind === 'cup' && won && !c.cup.champion;
  c.queue.shift();
  const next = [
    {
      t: 'result',
      data: {
        won,
        score,
        foe: foe.id,
        lines,
        total,
        met,
        goal: goal.label,
        notes,
        champion,
        where,
        round: setup.round,
        cup: spec.kind === 'cup',
        tie: spec.kind === 'tie',
      },
    },
  ];
  if (again) next.push({ t: 'match' });
  c.queue.unshift(...next);
  return next[0].data;
}
// What a rival says before you play them, with the real score if you have met.
export function banter(c, id) {
  const r = RIVALS[id];
  if (!r) return null;
  const h = c.h2h[id];
  if (h?.last && c.week % 3 !== 2) {
    // "won" lines are the rival's to say when they won
    const list = h.last.won ? r.lines.lost : r.lines.won,
      [you, them] = h.last.score;
    const score = `${Math.max(you, them)}-${Math.min(you, them)}`;
    return list[(c.week + h.w + h.l) % list.length]
      .replaceAll('{score}', score)
      .replaceAll('{where}', `the ${h.last.where}`);
  }
  const mood =
    id === 'nico'
      ? c.nico < -30
        ? 'cold'
        : c.nico > 25
          ? 'warm'
          : 'wary'
      : h && h.w + h.l >= 3
        ? 'warm'
        : h && h.l > h.w
          ? 'cold'
          : 'wary';
  return r.lines[mood][(c.week + c.ch) % r.lines[mood].length];
}

// ---- leaving. A match can be begun again once, for a phone call or a flat battery. After that, walking off is losing.
export const STARTS = 2;
const matchKey = c => `${c.seasons}.${c.ch}.${c.week}.${c.cup?.round ?? 0}`;
export const startsUsed = c => (c.started?.key === matchKey(c) ? c.started.n : 0);
export function startMatch(c) {
  c.started = { key: matchKey(c), n: startsUsed(c) + 1 };
}
// Lost without being finished. Returns false if there is still a start left.
export function walkover(c, setup) {
  if (startsUsed(c) < STARTS) return false;
  finishMatch(c, setup, { won: false, score: [0, setup.target], tally: newTally() });
  return true;
}
