// Traits: one for each stat, three at most, each with something gained and something given up. The numbers are multiples of what the player can
// already do (abilities in stats.js), so 1.1 is 10% more. tools/traits.js measures what each is worth. No graphics.
export const MOST = 3;
// play: how somebody known for it moves (strokes.js). does: what changes. good, bad: how to say it, with the change as a number.
export const TRAITS = {
  sprinter: {
    stat: 'speed',
    name: 'Sprinter',
    tag: 'Explodes off the mark, and pays for it.',
    play: 'runner',
    does: { start: 1.08, spurt: 1.2 },
    good: ['start', 'faster first step'],
    bad: ['spurt', 'more energy for every push, lunge and dive'],
  },
  wall: {
    stat: 'footwork',
    name: 'Wall',
    tag: 'Everything comes back. Nothing ends the rally.',
    play: 'wall',
    does: { reachy: 0.5, power: 0.97 },
    good: ['reachy', 'less control lost at full stretch'],
    bad: ['power', 'slower smashes'],
  },
  flyer: {
    stat: 'jump',
    name: 'High Flyer',
    tag: 'Hits down from higher up. Has to land first.',
    play: 'smasher',
    does: { steep: 0.86, air: 1.1, span: 1.1, settle: 1.2 },
    good: ['steep', 'steeper jump smashes, and more reach'],
    bad: ['settle', 'longer pause after a jump'],
  },
  heavy: {
    stat: 'smash',
    name: 'Heavy Hitter',
    tag: 'Ends rallies early, or runs out of breath.',
    play: 'smasher',
    does: { power: 1.08, sting: 0.88, swing: 1.6 },
    good: ['power', 'faster smashes, harder to return'],
    bad: ['swing', 'more energy for every smash'],
  },
  sharp: {
    stat: 'control',
    name: 'Sharpshooter',
    tag: 'Paints the lines. Takes the scenic route.',
    play: 'trickster',
    does: { loose: 0.9, lob: 1.08 },
    good: ['loose', 'smaller misses'],
    bad: ['lob', 'higher clears, which give them time'],
  },
  trickster: {
    stat: 'timing',
    name: 'Trickster',
    tag: 'Waits, and lets them guess wrong.',
    play: 'trickster',
    does: { linger: 1.4, guile: 1.3, ease: 0.98 },
    good: ['linger', 'longer holds, which fool them more'],
    bad: ['ease', 'smaller green window'],
  },
  engine: {
    stat: 'stamina',
    name: 'Engine',
    tag: 'Still fresh when they are not.',
    play: 'runner',
    does: { breath: 2.2, speed: 0.992 },
    good: ['breath', 'more energy back between shots'],
    bad: ['speed', 'lower top speed'],
  },
};
export const tidyTraits = list =>
  [...new Set(Array.isArray(list) ? list : [])].filter(t => Object.hasOwn(TRAITS, t)).slice(0, MOST);
const percent = v => `${+(Math.abs(v - 1) * 100).toFixed(1)}%`;
// [what you get, what it costs], in words with the real numbers
export const says = id =>
  [TRAITS[id].good, TRAITS[id].bad].map(([k, text]) => `${percent(TRAITS[id].does[k])} ${text}`);
