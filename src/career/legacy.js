// How it all turned out, and reading a save back. No graphics.
import { STATS } from '../stats.js';
import * as core from './core.js';
import { ENDINGS, LEGACY } from './data/messages.js';
import { RIVALS, COACHES } from './data/people.js';

export function endingFor(c) {
  const f = c.flags,
    games = c.titles.length;
  if (f.gold) return 'gold';
  if (f.world_champ) return 'double';
  if (c.nico >= 60) return 'pair';
  // you gave time to people: someone you taught, or a coach who became a friend
  const taught = f.helped_sam || f.mentor,
    close = c.family + c.friend;
  if ((taught && close >= 60) || (close >= 110 && (c.trust[c.coach] ?? 0) >= 70)) return 'coach';
  return games >= 3 || f.silver || f.team_medal ? 'tour' : 'quiet';
}
export function legacy(c) {
  c.ending ??= endingFor(c);
  const nico = c.h2h.nico;
  return {
    ...ENDINGS[c.ending],
    id: c.ending,
    played: c.played,
    won: c.won,
    titles: c.titles,
    coach: COACHES[c.coach].name,
    goals: c.scored ?? 0,
    rivals: Object.entries(c.h2h)
      .filter(([id]) => RIVALS[id])
      .map(([id, h]) => ({ name: RIVALS[id].name, w: h.w, l: h.l })),
    nico: nico
      ? c.nico >= 40
        ? 'Friends, against all advice.'
        : c.nico <= -30
          ? 'Still not speaking.'
          : 'Civil. Mostly.'
      : '',
    moments: LEGACY.filter(([flag]) => c.flags[flag]).map(([, line]) => line),
  };
}

// The career mode before this one was a ladder of five stages. Each stage lands in the chapter at the same level.
export function fromOld(old) {
  if (!old || typeof old !== 'object' || !old.stats) return null;
  if (old.v === 2) return old;
  const c = core.newCareer({ name: String(old.name ?? 'You'), kit: old.kit });
  for (const k of Object.keys(STATS))
    c.stats[k] = Math.max(1, Math.min(10, Math.round(+old.stats[k] || core.START[k])));
  c.coins = Math.max(0, old.coins | 0) + 30;
  c.played = Math.max(0, old.played | 0);
  c.won = Math.max(0, Math.min(c.played, old.won | 0));
  const stage = old.champion ? 4 : Math.max(0, Math.min(4, old.stage | 0));
  // school hall, club, county (the choice after school), national, world tour
  if (stage) core.jumpTo(c, [1, 2, 'crossroads', 4, 5][stage], stage * 9);
  return c;
}

// A career read back from the save, or null if there is none worth keeping.
export function restore(data) {
  if (!data || typeof data !== 'object' || data.v !== 2 || !data.stats || !Array.isArray(data.queue)) return null;
  const c = data;
  for (const k of Object.keys(STATS)) c.stats[k] = Math.max(1, Math.min(10, Math.round(+c.stats[k] || core.START[k])));
  c.coins = Math.max(0, c.coins | 0);
  return c;
}
