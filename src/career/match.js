// A career match: who you meet, what both of you play like today, the coach's goal, and what comes of the result. No graphics.
import { LEVELS } from '../ai.js';
import { STATS } from '../stats.js';
import * as core from './core.js';
import { RIVALS, STYLES, EXTRAS, extraLook } from './data/people.js';
import { powerNow, skillNow, witsNow } from './growth.js';
import { traitsOf } from './traits.js';
import * as gear from './gear.js';
import { diffOf } from './difficulty.js';
import { TACTICS } from './tactics.js';
import { after, bondOf } from './talk.js';
import * as stake from './stakes.js';
import { markBest } from './trophies.js';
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
  const diff = diffOf(c);
  let power = entrant(c, id).power + bump + diff.power;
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
    level: { ...mindAt(diff.skill(skillNow(c)) + bump * 0.1, style), wits: diff.wits(witsNow(c)) },
  };
}

// How today's body and head change the numbers for one match. Never how fast the controls answer.
export function effective(c, scouted = c.scouted) {
  const form = (c.form - 50) / 100,
    tired = c.energy < 35 ? (35 - c.energy) / 35 : 0,
    perk = core.perk(c),
    seen = scouted || c.friend >= 75 || perk === 'scout',
    kit = gear.extras(c),
    plan = TACTICS[progress(c).tactic],
    out = {},
    why = [];
  for (const k of Object.keys(STATS)) {
    let v = c.stats[k] + form + (kit[k] ?? 0);
    if (tired && ['speed', 'footwork', 'stamina'].includes(k)) v -= tired;
    if (c.injured && ['speed', 'footwork', 'jump'].includes(k)) v -= 0.8;
    if (seen && (k === 'control' || k === 'timing')) v += 0.4;
    if (perk === k) v += 0.5;
    if (perk === 'engine' && (k === 'speed' || k === 'stamina')) v += 0.33;
    v += plan?.stats[k] ?? 0;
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
  if (plan) why.push(`${plan.label}: ${trade(plan)}`);
  return { stats: out, why, seen };
}

export const trade = plan =>
  Object.entries(plan.stats)
    .map(([k, v]) => `${STATS[k].toLowerCase()} ${v > 0 ? '+' : ''}${v}`)
    .join(', ');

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
    bump = -0.15 + 0.3 * (c.cup.round / Math.log2(size));
  } else if (spec.kind === 'tie') id = foeIn(c.tie.rubbers[2]);
  else id ??= (c.oneoff ??= {})[`${c.ch}.${c.week}`] ??= `x${Math.floor(core.rand(c) * EXTRAS.length)}`;
  const { level, why, duel } = stake.importance(c, { spec, id, round });
  if (final || duel) {
    // best of three, to the points of an ordinary game: three games to 11 would be too much for a school final
    win = 2;
    target = ch.target;
  }
  return {
    spec,
    id,
    title,
    round,
    final,
    win,
    target,
    bump,
    level,
    why,
    duel,
    venue: venueFor(ch.venue, spec, final, level),
  };
}
// People come to see what matters.
function venueFor(base, spec, final, level) {
  const out = { ...base };
  if (spec.venue) out.kind = spec.venue;
  if (spec.tier) out.kind = 'world';
  out.crowd = final ? 1 : Math.min(1, out.crowd + level * 0.15);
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
    goal: goalFor(c, foe, f.target, f.win),
    stakes: stake.stakes(c, f),
    games: progress(c).games,
    options: {
      level: foe.level,
      levels: [undefined, foe.level],
      stats: [mine.stats, foe.stats],
      traits: [c.traits, foe.traits],
      heights: [c.look.height, foe.look.height],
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
export function goalFor(c, foe, target, win = 1) {
  const list = PLAN[foe.style],
    kind = list[(c.week + c.ch) % list.length],
    big = target >= 11;
  let n = NUMBERS[kind];
  if (big && kind !== 'run') n += kind === 'perfect' ? 4 : 1;
  if (win > 1 && kind !== 'run') n *= 2; // two games at least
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
  rally: 0, // the longest one won
  top: 0, // the fastest smash that was in or was reached, km/h
  streak: 0,
  tidy: 0,
  last: null,
});
export function tally(t, e, game) {
  const fast = () => /smash/i.test(t.last?.name) && (t.top = Math.max(t.top, t.last.kmh));
  if (e.type === 'hit' && e.player === 1) fast();
  else if (e.type === 'hit') {
    t.last = { name: e.name ?? '', z: Math.abs(e.pt?.z ?? 9), kmh: e.kmh ?? 0 };
    if (!e.held && Math.abs(e.err) <= game.players[0].perfect) t.perfect++;
  } else if (e.type === 'point') {
    if (e.shots >= 10) t.long++;
    if (e.winner === 0) {
      t.streak++;
      t.run = Math.max(t.run, t.streak);
      t.rally = Math.max(t.rally, e.shots);
      fast();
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

// result: {won, score: [yours, theirs], games, tally}. The score of a best of three is in games won, and games has every one of them.
export function finishMatch(c, setup, { won, score, games = [], tally: t }) {
  const ch = core.chapter(c),
    { spec, foe, goal } = setup,
    lines = [],
    notes = [],
    pay = (label, coins) => coins > 0 && lines.push({ label, coins: Math.round(coins) });
  const where = spec.name,
    level = setup.level ?? 0,
    hit = stake.IMPACT[level],
    before = stake.picture(c, foe.id);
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
  if (setup.duel) stake.markDuel(c);
  const h = (c.h2h[foe.id] ??= { w: 0, l: 0, last: null });
  const revenge = won && RIVALS[foe.id] && h.last && !h.last.won;
  h[won ? 'w' : 'l']++;
  h.last = { won, score: [...score], where };
  if (foe.id === 'nico') c.nico = core.clamp(c.nico + (won ? 5 : 2), -100);
  c.form = core.clamp(c.form + hit.form[won ? 0 : 1]);
  if (revenge) {
    c.form = core.clamp(c.form + stake.REVENGE.form);
    c.rep = core.clamp(c.rep + stake.REVENGE.rep);
    notes.push(`Revenge on ${foe.short}: form +${stake.REVENGE.form}, reputation +${stake.REVENGE.rep}.`);
  }
  // a big one lost stings, until you win again
  if (won && c.sore) {
    c.form = core.clamp(c.form + stake.BOUNCE);
    notes.push(`Back on your feet after the ${c.sore}: form +${stake.BOUNCE}.`);
    c.sore = null;
  } else if (!won && level === stake.HUGE) c.sore = where;
  if (won && hit.trust) core.addTrust(c, hit.trust);
  if (!won && !met && hit.slip) core.addTrust(c, hit.slip);
  // the people who pay read the results of the huge ones
  if (level === stake.HUGE) {
    const [d] = gear.deals(c);
    if (d && won) pay(`${d.name} is delighted`, d.weekly * 2);
    else if (d) {
      c.deals.quiet = true;
      notes.push(`${d.name} goes quiet: no sponsor coins next week.`);
    }
  }
  notes.push(...markBest(c, won, foe.name, t));
  c.energy = core.clamp(c.energy - (core.perk(c) === 'legs' ? 6 : 10));
  if (c.energy < 25) c.strain = core.clamp(c.strain + 8);
  const nth = core.clamp(c.ch, 1, 5);
  c.rep = core.clamp(c.rep + (won ? 1 + (RIVALS[foe.id] ? 2 : 0) + hit.rep : 0));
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
        level,
        games,
        said: after(c, foe.id, won, level),
        moved: stake.moved(c, before, stake.picture(c, foe.id), foe.id),
        next: again ? null : stake.ahead(c),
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
      : Math.abs(bondOf(c, id)) >= 8 // what you have said to them counts for more than the score
        ? bondOf(c, id) > 0
          ? 'warm'
          : 'cold'
        : h && h.w + h.l >= 3
          ? 'warm'
          : h && h.l > h.w
            ? 'cold'
            : 'wary';
  return r.lines[mood][(c.week + c.ch) % r.lines[mood].length];
}

// The coach's first words in the break, from how it stands.
const BREAK = {
  up: [
    'Good. Now they change something. Watch for it.',
    'One more like that. Same feet, same patience.',
    'Do not sit on it. Start the next one fast.',
  ],
  down: [
    'That game is gone. Nobody gets it back, and nobody needs it.',
    'You are not far off. Two or three points of being braver.',
    'Drink. Breathe. Now tell me what they enjoy, and stop giving it to them.',
  ],
  level: [
    'One game each. This is what all the early mornings were for.',
    'They are as tired as you are. They hide it worse.',
    'Last one. Play the next point, not the last one.',
  ],
};
export function breakTalk(c, s) {
  const [a, b] = gamesWon(s.games),
    list = BREAK[a > b ? 'up' : a < b ? 'down' : 'level'];
  return list[(c.week + c.ch + c.seasons) % list.length];
}

// ---- leaving, and the games of a best of three.
// A game can be begun again once in a match, for a phone call or a flat battery. After that, walking off is losing. A finished game stays finished:
// it is saved the moment it ends, and stopping between two games is always allowed.
export const STARTS = 2;
const matchKey = c => `${c.seasons}.${c.ch}.${c.week}.${c.cup?.round ?? 0}`;
const FRESH = { n: 0, games: [], tactic: null, tally: null, open: false };
// n: games begun and not finished. games: the scores so far. tactic: for the next game. tally: what the coach's goal has counted so far.
export const progress = c => (c.started?.key === matchKey(c) ? { ...FRESH, ...c.started } : FRESH);
export const startsUsed = c => progress(c).n;
export function startMatch(c) {
  const p = progress(c);
  c.started = { ...p, key: matchKey(c), n: p.n + 1, open: true };
}
export const gamesWon = games => [0, 1].map(i => games.filter(g => g[i] > g[1 - i]).length);
// A game is over and the match is not.
export function finishGame(c, score, tally) {
  const p = progress(c);
  c.started = {
    ...p,
    key: matchKey(c),
    n: Math.max(0, p.n - 1),
    games: [...p.games, [...score]],
    tactic: null,
    tally: { ...tally, last: null },
    open: false,
  };
}
// between: a game is done, and the next one has not been started
export const between = c => progress(c).games.length > 0;
export function setTactic(c, id) {
  if (!between(c) || !Object.hasOwn(TACTICS, id)) return false;
  c.started.tactic = id;
  return true;
}
// Puts a new Game where the match stands. The last winner serves.
export function carryOn(game, games) {
  if (!games?.length) return game;
  game.games = gamesWon(games);
  const [a, b] = games.at(-1);
  game.server = a > b ? 0 : 1;
  game.newRally();
  return game;
}
// Lost without being finished. Returns false if there is still a start left.
export function walkover(c, setup) {
  if (startsUsed(c) < STARTS) return false;
  const { games } = progress(c),
    tally = { ...newTally(), ...progress(c).tally };
  finishMatch(c, setup, {
    won: false,
    score: setup.win > 1 ? [gamesWon(games)[0], setup.win] : [0, setup.target],
    games,
    tally,
  });
  return true;
}
// Read back from a save: only what makes sense.
export function tidyStarted(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.key !== 'string') return null;
  const whole = (v, most) => Math.max(0, Math.min(most, v | 0)),
    games = (Array.isArray(raw.games) ? raw.games : [])
      .filter(g => Array.isArray(g) && g.length === 2 && g.every(Number.isFinite) && g[0] !== g[1])
      .map(g => g.map(v => whole(v, 30)));
  const fair = games.length < 3 && Math.max(...gamesWon(games)) < 2 ? games : [];
  return {
    key: raw.key,
    n: whole(raw.n, STARTS),
    games: fair,
    tactic: Object.hasOwn(TACTICS, raw.tactic) ? raw.tactic : null,
    tally:
      raw.tally && typeof raw.tally === 'object'
        ? Object.fromEntries(Object.keys(newTally()).map(k => [k, k === 'last' ? null : whole(raw.tally[k], 999)]))
        : null,
    open: !!raw.open,
  };
}
