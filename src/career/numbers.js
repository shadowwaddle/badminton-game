// What stats and traits really do, in units a person can picture. Every number is worked out from the rules, so it cannot promise anything else.
import { abilities } from '../stats.js';
import { PERFECT, HOLD, REACH } from '../game.js';

const RUN = 2.96, // metres a second under the thumb for a standard player (game.js)
  up = 1,
  down = -1;
// [label, unit, which way is better, decimals, the value]
export const NUMBERS = {
  reach: ['Reach', ' m', up, 2, a => REACH * a.arm],
  run: ['Running speed', ' m/s', up, 2, a => RUN * a.speed],
  first: ['First step', ' m/s', up, 2, a => RUN * a.speed * (1 + 0.55 * a.start ** 3)],
  back: ['Backwards', ' m/s', up, 2, a => RUN * a.speed * 0.93 * a.retreat],
  leap: ['Jump height', ' cm', up, 0, a => (100 * (3.75 * a.spring) ** 2) / 19.62],
  jumpSmash: ['Jump smash', ' km/h', up, 0, a => 360 * 1.12 * a.power * a.air],
  steep: ['It lands at', ' m', down, 2, a => 4.3 * a.steep],
  air: ['Control in the air', '%', up, 0, a => 100 * a.airTouch],
  smash: ['Full smash', ' km/h', up, 0, a => 360 * a.power],
  sting: ['Control they keep', '%', down, 0, a => 100 * a.sting],
  deep: ['Longest clear', ' m', up, 2, a => 6.05 * a.depth],
  miss: ['Usual miss', ' cm', down, 0, a => 23 * a.loose],
  stretch: ['Control at stretch', '%', up, 0, a => 100 - 50 * a.reachy],
  green: ['Green window', ' ms', up, 0, a => 2000 * PERFECT * a.ease],
  hold: ['Longest hold', ' ms', up, 0, a => 1000 * HOLD * a.linger],
  guile: ['Holds that fool', '%', up, 0, a => 100 * Math.min(1, 0.63 * a.guile)],
  far: ['Runs before tiring', ' m', up, 1, a => 0.4 / (0.019 * a.tire)],
  jumpCost: ['Jump energy', '%', down, 1, a => 10 * a.tire * a.legs],
  lungeCost: ['Lunge energy', '%', down, 1, a => 6 * a.tire * a.spurt],
  smashCost: ['Smash energy', '%', down, 1, a => 3.5 * a.tire * a.swing],
  breath: ['Energy back a second', '%', up, 1, a => 6.5 * a.breath],
  span: ['Reach in the air', ' m', up, 2, a => REACH * a.span * a.arm],
  settle: ['Landing pause', ' ms', down, 0, a => 100 * a.settle],
  lob: ['Clear angle', '°', down, 0, a => (0.72 * a.lob * 180) / Math.PI],
};
// the one that says most about each stat
export const MAIN = {
  speed: 'run',
  footwork: 'first',
  jump: 'leap',
  smash: 'smash',
  control: 'miss',
  timing: 'green',
  stamina: 'far',
};
// the same in one word, for small places
export const WORD = {
  speed: 'runs',
  footwork: 'starts',
  jump: 'jumps',
  smash: 'hits',
  control: 'misses',
  timing: 'green',
  stamina: 'lasts',
};
const show = ([, unit, , digits], v) => `${v.toFixed(digits)}${unit}`;
export const number = (key, stats, traits, height) =>
  show(NUMBERS[key], NUMBERS[key][4](abilities(stats, traits, height)));
// Everything that differs between two players: [{key, label, from, to, good}], the main number of `first` leading.
export function changes(a, b, first) {
  const A = abilities(a.stats, a.traits, a.height),
    B = abilities(b.stats, b.traits, b.height);
  return Object.entries(NUMBERS)
    .map(([key, n]) => {
      const x = n[4](A),
        y = n[4](B),
        from = n[4](A).toFixed(n[3]),
        to = show(n, y);
      return show(n, x) === to ? null : { key, label: n[0], from, to, good: (y - x) * n[2] > 0 };
    })
    .filter(Boolean)
    .sort((p, q) => (q.key === first) - (p.key === first) || q.good - p.good);
}
const of = c => ({ stats: c.stats, traits: c.traits, height: c.look?.height });
// one more point in a stat
export const nextPoint = (c, stat, step = 1) =>
  changes(of(c), { ...of(c), stats: { ...c.stats, [stat]: c.stats[stat] + step } }, MAIN[stat]);
// a trait more, or one in place of another
export const withTrait = (c, id, instead) =>
  changes(of(c), { ...of(c), traits: [...c.traits.filter(t => t !== instead), id] });
