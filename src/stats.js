import { TRAITS } from './traits.js';
import { heightOf, sizeOf } from './heights.js';
// What makes one player better than another. Each stat runs from 1 to 10; 6 is the standard player, who plays exactly as the constants in game.js say.
// A weak player is slower, wilder and tires sooner, but always answers the controls just as fast.
export const STATS = {
  speed: 'Speed',
  footwork: 'Footwork',
  jump: 'Jump',
  smash: 'Smash',
  control: 'Control',
  timing: 'Timing',
  stamina: 'Stamina',
};
export const STANDARD = 6;
export const evenStats = (n = STANDARD) => Object.fromEntries(Object.keys(STATS).map(k => [k, n]));

// [at 1, at 10], as a multiple of standard
const RANGE = {
  speed: { speed: [0.83, 1.11] }, // running and lunging
  footwork: { start: [0.85, 1.1], retreat: [0.86, 1.05], turn: [1.5, 0.75] }, // first step, going backwards, time lost turning round
  // take-off, distance covered in the air, what a jump costs, the pace, reach and accuracy of a shot met off the floor, and how
  // readily the computer goes up (hops; only above standard)
  jump: {
    spring: [0.86, 1.1],
    leap: [0.75, 1.18],
    legs: [1.5, 0.7],
    air: [0.75, 1.25],
    span: [0.85, 1.15],
    airTouch: [0.5, 1],
    airSting: [1.15, 0.48],
    hops: [1, 1.8],
  },
  // smash pace, how hard a smash is to send back, and how deep a clear or lift can be sent
  smash: { power: [0.7, 1.2], sting: [1.25, 0.65], depth: [0.84, 1.02] },
  control: { loose: [1.6, 0.7] }, // how far shots stray
  timing: { ease: [0.68, 1.32] }, // width of the perfect moment
  stamina: { tire: [1.5, 0.75] }, // cost of every effort
};
// what only traits change: energy for bursts and for smashes, control kept at full stretch, how soon a jump smash comes down, the pause after
// landing, how long a shot can be held and how often that fools them, how high clears go, and how fast breath comes back
const PLAIN = { spurt: 1, swing: 1, reachy: 1, steep: 1, settle: 1, linger: 1, guile: 1, lob: 1, breath: 1 };
// arm: how far and how high they reach beside somebody of medium height (heights.js)
export function abilities(stats = {}, traits = [], height) {
  const out = { ...PLAIN, arm: sizeOf(height), guard: heightOf(height).guard },
    { stats: grown, does = {} } = heightOf(height);
  for (const [stat, effects] of Object.entries(RANGE)) {
    const n = Math.max(1, Math.min(10, stats[stat] ?? STANDARD)) + (grown[stat] ?? 0);
    for (const [k, [low, high]] of Object.entries(effects))
      out[k] =
        n < STANDARD
          ? 1 + ((low - 1) * (STANDARD - n)) / (STANDARD - 1)
          : 1 + ((high - 1) * (n - STANDARD)) / (10 - STANDARD);
  }
  for (const [k, v] of Object.entries(does)) out[k] *= v;
  for (const t of traits) for (const [k, v] of Object.entries(TRAITS[t].does)) out[k] *= v;
  return out;
}
