// The whole career, in order. One save goes through all of it.
import { LATER } from './foes.js';
import * as one from './week1.js';
import * as two from './week2.js';
import * as three from './week3.js';
import * as four from './week4.js';
import * as five from './week5.js';
import * as six from './week6.js';
import { w, begin } from './kit.js';
import { fresh, as } from './year.js';
import { sunday, yearbook, page, book } from './pages.js';
import zero from './ch0.js';
import second from './ch2.js';
import third from './ch3.js';
import fourth from './ch4.js';
import fifth from './ch5.js';
import FOES2 from './foes2.js';
import FOES3 from './foes3.js';
import FOES4 from './foes4.js';
import FOES5 from './foes5.js';
Object.assign(LATER, { 2: FOES2, 3: FOES3, 4: FOES4, 5: FOES5 });
const NAMES = ['The list', 'The bag', 'The road', 'The sheet', 'The District', 'In ink'];
const first = {
  n: 1,
  name: 'Freshman year',
  age: 14,
  line: 'Why will she never come in?',
  weeks: [one, two, three, four, five, six].map((m, i) => ({
    name: NAMES[i],
    days: [
      ['Monday', m.monday],
      ['Tuesday', m.tuesday],
      ['Wednesday', m.wednesday],
      ['Thursday', m.thursday],
      ['Friday', m.friday],
    ],
  })),
  sunday,
  book: yearbook,
};
// A chapter: { n, name, age, line, begin(), weeks: [{ name, days: [[name, fn], ...], next(), skip() }], stand(), people(), book(), pretend(how, week) }
export const CHAPTERS = [zero, first, second, third, fourth, fifth];
export const sundayOf = c => (c.sunday ? c.sunday() : page(c));
export const bookOf = c => (c.n === 1 ? c.book() : book(c));
// Somewhere in the middle, for trying things out. how: 'low' has lost a lot and always waited, 'top' has won and always said it, 'mid' is in between.
export function jump(ch, week, how) {
  if (ch < 1) return begin(Object.assign(fresh(), { ch: 0 }));
  if (ch === 1) return begin(week > 1 ? as(how, week) : fresh());
  begin(as(how, 6));
  first.pretend(how);
  for (const c of CHAPTERS.slice(2, ch + 1)) {
    c.begin();
    c.pretend(how, c.n === ch ? week : 99);
  }
  w.week = week;
  w.day += (week - 1) * 5;
  Object.assign(w, { told: { ...w.stats }, was: { ...w.stats } });
}
// the last week of the first year, as it might have gone
first.pretend = how => {
  const top = how === 'top',
    now = top ? 'now' : 'after';
  Object.assign(w.truth, { key: now, mum: how === 'low' ? 'after' : 'now' });
  Object.assign(w, { week: 6, tells: how !== 'low', seenmum: how !== 'low' });
  if (!w.moves.includes('jump')) w.moves.push('jump');
  w.knack.jump = { k: 0.6 };
  w.teacher.jump = top ? 'nico' : 'jo';
  for (const id of ['she', 'photo', 'father', 'slip', 'ito', 'lena'])
    w.clues[id] ??= { how: 'In the first year.', week: 6 };
  for (const k of Object.keys(w.stats)) w.stats[k] = Math.min(8, w.stats[k] + (top ? 0.5 : 0.3));
};
