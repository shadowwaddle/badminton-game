// How anyone gets better. Two ideas do the work. Every season has a level: practice counts for less the further the player as a whole is above it,
// and for more below it, so a career rises in a steady line however the weeks are spent. And every chapter has a budget: so many stat points in all,
// never enough for everything, so that what goes into one stat is missing from another. No graphics.
import { STATS } from '../stats.js';
import { chapterFor } from './data/chapters.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const between = ([a, b], t) => a + (b - a) * clamp(t, 0, 1);
const chapter = c => chapterFor(c.ch, c.path);
const KEYS = Object.keys(STATS);
// 0 at the first week of the season, 1 at the last
const through = c => clamp(c.week, 0, 99) / (chapter(c).weeks.length - 1);
// what an ordinary opponent is like by now, and how well they play
export const powerNow = c => between(chapter(c).power, through(c));
export const skillNow = c => between(chapter(c).skill, through(c));
// how much they think about you: see `wits` in ai.js. None before chapter 3.
export const witsNow = c => between(chapter(c).wits ?? [0, 0], through(c));
// what a player of your age is expected to be, on average. A season played again starts from where the last one ended.
export const levelNow = c => (c.again ? chapter(c).power[1] + 0.2 : between(chapter(c).power, through(c) + 0.1));
// nobody gets a stat past this before the next chapter
export const limit = c => chapter(c).limit;

// ---- the budget
export const budget = c => chapter(c).budget;
export const spent = c => KEYS.reduce((n, k) => n + c.stats[k], 0);
export const room = c => Math.max(0, budget(c) - spent(c));
const standing = c => KEYS.reduce((n, k) => n + c.stats[k] + c.xp[k], 0) / KEYS.length;

// Why a stat cannot grow now, or null.
export const growBlock = (c, stat) =>
  c.stats[stat] >= limit(c) ? `At this chapter's ${limit(c)}` : room(c) < 1 ? 'No points left' : null;
export const pace = (c, stat) => (growBlock(c, stat) ? 0 : clamp(0.78 - 0.55 * (standing(c) - levelNow(c)), 0.06, 1.4));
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
// With every point spent, one can be given up to make room for another. The practice that went into it is gone.
export const FLOOR = 2;
export const canDrop = (c, stat) => room(c) < 1 && c.stats[stat] > FLOOR;
export function drop(c, stat) {
  if (!(stat in STATS) || !canDrop(c, stat)) return false;
  c.stats[stat]--;
  c.xp[stat] = 0;
  return true;
}

// ---- training camp: coins for a point, twice a season
export const CAMPS = 2;
const CAMP = [0, 70, 110, 160, 220, 290];
export const price = (c, stat) =>
  Math.round((CAMP[c.ch] * (1 + 0.3 * Math.max(0, c.stats[stat] - levelNow(c)))) / 5) * 5;
// Why a camp cannot be had now, or null.
export function campBlock(c, stat) {
  if (growBlock(c, stat)) return c.stats[stat] >= limit(c) ? 'Chapter limit' : 'No points';
  if ((c.camps ?? 0) >= CAMPS) return 'No camps left';
  if (standing(c) > levelNow(c) + 0.6) return 'Ahead already';
  return c.coins < price(c, stat) ? `${price(c, stat)}c` : null;
}
export function buy(c, stat) {
  if (!(stat in STATS) || campBlock(c, stat)) return false;
  c.coins -= price(c, stat);
  c.camps = (c.camps ?? 0) + 1;
  c.stats[stat]++;
  return true;
}
