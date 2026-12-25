// When a trait is offered, which ones, and what other players have. The traits themselves are in ../traits.js. No graphics.
import { TRAITS, MOST } from '../traits.js';
import { STATS } from '../stats.js';
import { chapterFor } from './data/chapters.js';

export { TRAITS, MOST, says } from '../traits.js';
// the chapters that end with a choice
export const CHECKPOINTS = [1, 2, 4];
const ORDER = Object.keys(STATS),
  traitOf = stat => Object.keys(TRAITS).find(t => TRAITS[t].stat === stat);
// Your best stats decide what you are offered: the traits of the three highest that you do not have yet. Two after a wildcard.
export const offered = (c, n = 3) =>
  [...ORDER]
    .sort((a, b) => c.stats[b] + c.xp[b] - c.stats[a] - c.xp[a] || ORDER.indexOf(a) - ORDER.indexOf(b))
    .map(traitOf)
    .filter(t => !c.traits.includes(t))
    .slice(0, n);
export const offer = few => ({ t: 'trait', few: !!few });
export function takeTrait(c, id) {
  const item = c.queue[0];
  if (item?.t !== 'trait' || c.traits.length >= MOST || !offered(c, item.few ? 2 : 3).includes(id)) return false;
  c.traits.push(id);
  c.queue.shift();
  return true;
}
// One change of mind in a career, from chapter 4 on.
export const canSwap = c => c.ch >= 4 && !c.swapped && c.traits.length > 0;
export function swapTrait(c, from, to) {
  const i = c.traits.indexOf(from);
  if (i < 0 || !canSwap(c) || !offered(c).includes(to)) return false;
  c.traits[i] = to;
  c.swapped = true;
  return true;
}
// how you move: the way of your first trait
export const playOf = c => TRAITS[c.traits[0]]?.play ?? c.play;
// checkpoints already behind a career that never saw them
export const missed = c => CHECKPOINTS.filter(n => n < c.ch || (n === c.ch && c.queue[0]?.t === 'crossroads')).length;

// ---- the others: as many as you could have by now, by their way of playing
const THEIRS = {
  smasher: ['heavy', 'flyer', 'engine'],
  wall: ['wall', 'engine', 'sharp'],
  trickster: ['trickster', 'sharp', 'sprinter'],
  runner: ['sprinter', 'engine', 'wall'],
  allrounder: ['sharp', 'sprinter', 'engine'],
};
export const traitsOf = (c, style) => THEIRS[style].slice(0, chapterFor(c.ch, c.path).traits);
