// How tall somebody is, and what that is worth on court. A choice, not a prize: tools/heights.js plays them against each other to keep them level.
// Tall: reaches further, meets the shuttle higher and hits harder, but is slower off the mark. Short: first to everything, with a little less behind the
// smash, and down there already when one comes back. guard: how fast, how wide and how steadily they meet somebody else's smash (guard() in game.js).
// does: a light body is cheap to throw about; the same names as in stats.js, times what they would be.
// stats: points on the scale of ten, on top of what has been trained, even past the ends of it. No graphics.
export const HEIGHTS = {
  short: {
    cm: 160,
    name: 'Short',
    tag: 'Jumps and dashes all day without tiring, and hard to smash past.',
    guard: 1.2,
    does: { legs: 0.6, spurt: 0.75, leap: 1.1, settle: 0.75 },
    stats: { speed: 1.5, footwork: 1.5, stamina: 1, smash: -0.5 },
  },
  compact: {
    cm: 168,
    name: 'Compact',
    tag: 'Light feet, easy jumps, a good guard, and still a proper smash.',
    guard: 1.1,
    does: { legs: 0.8, spurt: 0.88, leap: 1.05, settle: 0.88 },
    stats: { speed: 0.5, footwork: 1, smash: -0.5 },
  },
  medium: { cm: 176, name: 'Medium', tag: 'No weak side.', guard: 1, stats: {} },
  tall: {
    cm: 184,
    name: 'Tall',
    tag: 'Long arms and a heavy smash. Slower to get going, and to get down.',
    guard: 0.94,
    stats: { smash: 0.25, speed: -0.5, footwork: -0.5 },
  },
  towering: {
    cm: 192,
    name: 'Very tall',
    tag: 'Hits down from the ceiling. Hates a smash at the body.',
    guard: 0.88,
    stats: { smash: 0.5, speed: -1, footwork: -1.5 },
  },
};
export const MIDDLE = 'medium';
export const ORDER = Object.keys(HEIGHTS);
export const heightOf = id => HEIGHTS[Object.hasOwn(HEIGHTS, id ?? '') ? id : MIDDLE];
// beside somebody of medium height: how big the body is, and so how far and how high the racket goes
export const sizeOf = id => heightOf(id).cm / HEIGHTS[MIDDLE].cm;
// 1 to 10, as reach is shown beside the stats
export const reachOf = id => 6 + (heightOf(id).cm - HEIGHTS[MIDDLE].cm) / 8;
// the same for keeping out a smash
export const guardOf = id => 6 + Math.round((heightOf(id).guard - 1) * 30) / 2;
// how many sizes the first is above the second
export const taller = (a, b) => (heightOf(a).cm - heightOf(b).cm) / 8;
export const inFeet = cm => {
  const n = Math.round(cm / 2.54);
  return `${Math.floor(n / 12)}'${n % 12}"`;
};
export const said = id => `${heightOf(id).cm} cm (${inFeet(heightOf(id).cm)})`;
