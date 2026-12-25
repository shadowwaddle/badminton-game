// The ready-made players of an online match. Every one adds up to the same total, close to the standard player, so neither side
// brings a better body to the court. Both phones look the numbers up here from the name of the style: they are never sent.
import { STATS } from '../stats.js';

const s = (speed, footwork, jump, smash, control, timing, stamina) => ({
  speed,
  footwork,
  jump,
  smash,
  control,
  timing,
  stamina,
});
export const TOTAL = 42;
export const STYLES = {
  allrounder: { label: 'All-rounder', note: 'No favourite, no weakness.', stats: s(6, 6, 6, 6, 6, 6, 6) },
  smasher: { label: 'Smasher', note: 'Hits harder than anyone. Tires sooner.', stats: s(6, 6, 6, 7, 6, 6, 5) },
  wall: { label: 'Wall', note: 'Quick feet, never tired. Light on power.', stats: s(6, 7, 5, 5, 6, 6, 7) },
  trickster: { label: 'Trickster', note: 'Fine touch and timing. Not much of a smash.', stats: s(6, 6, 5, 5, 7, 7, 6) },
  runner: { label: 'Runner', note: 'First to everything. Shots stray a bit more.', stats: s(7, 7, 6, 5, 5, 6, 6) },
};
export const statsOf = style => (STYLES[style] ?? STYLES.allrounder).stats;
export const strengths = style => Object.keys(STATS).filter(k => statsOf(style)[k] > 6);
