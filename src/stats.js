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
  speed: { speed: [0.8, 1.12] }, // running and lunging
  footwork: { start: [0.85, 1.1], retreat: [0.86, 1.05], turn: [1.5, 0.75] }, // first step, going backwards, time lost turning round
  jump: { spring: [0.88, 1.08], leap: [0.78, 1.15] }, // take-off, distance covered in the air
  smash: { power: [0.78, 1.12] },
  control: { loose: [1.6, 0.7] }, // how far shots stray
  timing: { ease: [0.75, 1.3] }, // width of the perfect moment
  stamina: { tire: [1.5, 0.75] }, // cost of every effort
};
export function abilities(stats = {}) {
  const out = {};
  for (const [stat, effects] of Object.entries(RANGE)) {
    const n = Math.max(1, Math.min(10, stats[stat] ?? STANDARD));
    for (const [k, [low, high]] of Object.entries(effects))
      out[k] =
        n < STANDARD
          ? 1 + ((low - 1) * (STANDARD - n)) / (STANDARD - 1)
          : 1 + ((high - 1) * (n - STANDARD)) / (10 - STANDARD);
  }
  return out;
}
