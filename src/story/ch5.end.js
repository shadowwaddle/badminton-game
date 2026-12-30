// The end: weeks five and six of chapter 5, and everything after.
// ch5.end.who.js: what counts, and the hours of the last day. five: the best in the world. final: the corridor and nine all. ends: row, walk, late, gold. small: the Sunday at home, March, lost, pen. wall: the fourth rule, the film, the secret match.
import { w } from './kit.js';
import { out } from './ch5.end.who.js';
import { sunday } from './ch5.end.final.js';
import { early, monday, thursday, friday } from './ch5.end.small.js';
import { wall, nineall } from './ch5.end.wall.js';
export { five } from './ch5.end.five.js';
const FINAL = [
  ['Sunday', sunday],
  ['After', wall],
  ['An evening in June', nineall],
];
const SMALL = [
  ['Sunday', early],
  ['March', monday],
  ['Thursday', thursday],
  ['Friday', friday],
  ['After', wall],
  ['An evening in June', nineall],
];
export const six = {
  get name() {
    return w?.fate && out() ? 'The other nine all' : 'Nine all';
  },
  get days() {
    return w?.fate && out() ? SMALL : FINAL;
  }, // it does not change in the middle of the week
  rest: 'The end',
  next: () => 'There is nothing after this.',
};
