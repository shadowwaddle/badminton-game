// How fast anyone can get better. One idea does the work: every season has a level, and practice counts for less the further a stat is above it
// and for more when it has fallen behind. So a career rises in a steady line, however the weeks are spent. No graphics.
import { STATS } from '../stats.js';
import { chapterFor } from './data/chapters.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const between = ([a, b], t) => a + (b - a) * clamp(t, 0, 1);
const chapter = c => chapterFor(c.ch, c.path);
// 0 at the first week of the season, 1 at the last
const through = c => clamp(c.week, 0, 99) / (chapter(c).weeks.length - 1);
// what an ordinary opponent is like by now, and how well they play
export const powerNow = c => between(chapter(c).power, through(c));
export const skillNow = c => between(chapter(c).skill, through(c));
// how much they think about you: see `wits` in ai.js. None before chapter 3.
export const witsNow = c => between(chapter(c).wits ?? [0, 0], through(c));
// what a player of your age is expected to be. A season played again starts from where the last one ended.
export const levelNow = c => (c.again ? chapter(c).power[1] + 0.2 : between(chapter(c).power, through(c) + 0.1));
// nobody gets past this before the next chapter
export const limit = c => chapter(c).limit;

export const pace = (c, stat) => {
  if (c.stats[stat] >= limit(c)) return 0;
  return clamp(0.78 - 0.55 * (c.stats[stat] + c.xp[stat] - levelNow(c)), 0.06, 1.4);
};
// Adds practice to a stat, in points before the pace is applied. Returns how many whole points it gained.
export function train(c, stat, amount) {
  let left = amount,
    gained = 0;
  // in small helpings, so that one big session slows down on the way like many small ones
  while (left > 0 && pace(c, stat) > 0) {
    c.xp[stat] += Math.min(left, 0.1) * pace(c, stat);
    left -= 0.1;
    if (c.xp[stat] >= 0.999) {
      c.xp[stat] = 0;
      c.stats[stat]++;
      gained++;
    }
  }
  if (c.stats[stat] >= limit(c)) c.xp[stat] = 0;
  return gained;
}

// ---- training camp: coins for a point, twice a season
export const CAMPS = 2;
const CAMP = [0, 70, 110, 160, 220, 290];
export const price = (c, stat) =>
  Math.round((CAMP[c.ch] * (1 + 0.3 * Math.max(0, c.stats[stat] - levelNow(c)))) / 5) * 5;
// Why a camp cannot be had now, or null.
export function campBlock(c, stat) {
  if (c.stats[stat] >= limit(c)) return 'Season limit';
  if ((c.camps ?? 0) >= CAMPS) return 'No camps left';
  if (c.stats[stat] > levelNow(c) + 1.2) return 'Ahead already';
  return c.coins < price(c, stat) ? `${price(c, stat)}c` : null;
}
export function buy(c, stat) {
  if (!(stat in STATS) || campBlock(c, stat)) return false;
  c.coins -= price(c, stat);
  c.camps = (c.camps ?? 0) + 1;
  c.stats[stat]++;
  return true;
}
