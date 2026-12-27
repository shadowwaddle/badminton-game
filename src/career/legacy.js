// How it all turned out, and reading a save back. No graphics.
import { STATS } from '../stats.js';
import * as core from './core.js';
import { tidyTalk } from './talk.js';
import { tidyStarted } from './match.js';
import { DIFFS, diffId, playedOn } from './difficulty.js';
import { offer, missed } from './traits.js';
import { tidyTraits } from '../traits.js';
import { tidyExtras } from './extras.js';
import { newBag, newDeals } from './gear.js';
import { CLOTH, SKINS, HAIRS, tidyLook } from '../looks.js';
import { tidyBest } from './trophies.js';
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
    diff: playedOn(c),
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

// Careers from before the character maker had a kit, a skin and a hairstyle.
const KITS = { blue: 0, green: 2, gold: 4, violet: 8, black: 9, white: 11 },
  OLD_SKINS = [0xf2c9a0, 0xe0ac7e, 0xd6956a, 0xb5754a, 0x8d5534, 0x5e3823],
  OLD_HAIRS = [0x1a1210, 0x3f2117, 0x7a4a22, 0xb9863c, 0x8c3b22, 0x9aa0ac];
const lookFrom = c =>
  tidyLook({
    woman: c.woman,
    hairStyle: c.hairStyle,
    skin: SKINS[OLD_SKINS.indexOf(c.skin)],
    hair: HAIRS[OLD_HAIRS.indexOf(c.hair)],
    shirt: CLOTH[KITS[c.kit]],
    second: c.kit === 'white' ? CLOTH[0] : CLOTH[11],
    shorts: ['gold', 'black', 'white'].includes(c.kit) ? CLOTH[9] : CLOTH[11],
  });

// The career mode before this one was a ladder of five stages. Each stage lands in the chapter at the same level.
export function fromOld(old) {
  if (!old || typeof old !== 'object' || !old.stats) return null;
  if (old.v === 2) return old;
  const c = core.newCareer({ name: String(old.name ?? 'You'), look: lookFrom(old) });
  for (const k of Object.keys(STATS))
    c.stats[k] = Math.max(1, Math.min(10, Math.round(+old.stats[k] || core.START[k])));
  c.coins = Math.max(0, old.coins | 0) + 30;
  c.played = Math.max(0, old.played | 0);
  c.won = Math.max(0, Math.min(c.played, old.won | 0));
  const stage = old.champion ? 4 : Math.max(0, Math.min(4, old.stage | 0));
  // school hall, club, county (the choice after school), national, world tour
  if (stage) core.jumpTo(c, [1, 2, 'crossroads', 4, 5][stage], stage * 9);
  return catchUp(c);
}

// A career from before there were traits picks the ones it has earned, one after the other.
function catchUp(c) {
  c.traits = [];
  c.queue.unshift(...Array.from({ length: missed(c) }, () => offer(false)));
  return c;
}

// A career read back from the save, or null if there is none worth keeping.
export function restore(data) {
  if (!data || typeof data !== 'object' || data.v !== 2 || !data.stats || !Array.isArray(data.queue)) return null;
  const c = data;
  for (const k of Object.keys(STATS)) c.stats[k] = Math.max(1, Math.min(10, Math.round(+c.stats[k] || core.START[k])));
  c.coins = Math.max(0, c.coins | 0);
  c.bag ??= newBag();
  c.deals ??= newDeals();
  c.extras = tidyExtras(c.extras);
  c.camps ??= 0;
  c.again ??= 0;
  c.seasons ??= c.record.length;
  for (const r of c.record) r.next ??= 'on';
  c.grown = c.grown === true;
  c.look = c.look ? tidyLook(c.look) : lookFrom(c);
  c.swapped = !!c.swapped;
  // from before there was a choice, everybody is on medium
  c.diff = diffId(c);
  for (const r of c.record) if (r.diff && !Object.hasOwn(DIFFS, r.diff)) r.diff = 'medium';
  c.started = tidyStarted(c.started);
  c.deals.quiet = !!c.deals.quiet;
  const bond = c.bond && typeof c.bond === 'object' ? c.bond : {};
  c.bond = Object.fromEntries(
    Object.keys(RIVALS)
      .filter(id => id !== 'nico' && Number.isFinite(bond[id]))
      .map(id => [id, Math.round(core.clamp(bond[id], -100))]),
  );
  c.told = (Array.isArray(c.told) ? c.told : []).filter(t => typeof t === 'string').slice(0, 30);
  c.talk = tidyTalk(c.talk);
  const text = v => (typeof v === 'string' ? v.slice(0, 40) : null);
  c.sore = text(c.sore);
  c.best = tidyBest(c.best);
  c.streak = Math.max(0, c.streak | 0);
  if (c.duel !== undefined) c.duel = text(c.duel);
  const walks = c.walks;
  c.walks = walks && typeof walks === 'object' ? { n: Math.max(0, walks.n | 0), key: text(walks.key) } : null;
  if (!c.traits) catchUp(c);
  c.traits = tidyTraits(c.traits);
  return c;
}
