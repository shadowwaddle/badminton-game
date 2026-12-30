// Chapter two, senior year: "What would you break to win?" This is the frame. The weeks are in ch2.w1.js to ch2.w5.js, the evenings in ch2.free.js.
import { w } from './kit.js';
import { older, rank, rankOf, full, word, feel } from './year.js';
import * as w1 from './ch2.w1.js';
import * as w2 from './ch2.w2.js';
import * as w3 from './ch2.w3.js';
import * as w4 from './ch2.w4.js';
import * as w5 from './ch2.w5.js';

const Cap = s => s.replace(/^./, c => c.toUpperCase());
// Those who were above you have left school. What you were in the first year decides where you begin in the last one.
function begin() {
  const was = rank();
  older({ ch: 2, base: 5.2, cap: 7 });
  w.list = ['priya', 'luca', 'zofia', 'femi', 'daniel', 'carmen', 'owen', 'aoife', 'declan', 'bea'];
  w.list.splice(was <= 4 ? 0 : was <= 8 ? 1 : 2, 0, 'sen');
  for (const [id, n] of [
    ['bea', 0],
    ['luca', 1],
    ['mum', w.truth.mum === 'now' ? 2 : 0],
  ])
    w.bond[id] ??= n;
  for (const k of [
    'state',
    'form',
    'graph',
    'bea2',
    'letter',
    'nineall',
    'early',
    'programme',
    'kneel2',
    'shouted',
    'scream',
  ])
    delete w[k];
}
const DAYS = {
  1: [
    ['Monday', 'monday'],
    ['Tuesday', 'tuesday'],
    ['Thursday', 'thursday'],
    ['Friday', 'friday'],
  ],
  2: [
    ['Monday', 'monday'],
    ['Tuesday', 'tuesday'],
    ['Wednesday', 'wednesday'],
    ['Thursday', 'thursday'],
    ['Friday', 'friday'],
  ],
  3: [
    ['Monday', 'monday'],
    ['Tuesday', 'tuesday'],
    ['Wednesday', 'wednesday'],
    ['Thursday', 'thursday'],
    ['Friday', 'friday'],
  ],
  4: [
    ['Monday', 'monday'],
    ['Wednesday', 'wednesday'],
    ['Friday', 'friday'],
    ['Saturday', 'saturday'],
    ['Sunday', 'sunday'],
  ],
  5: [
    ['Monday', 'monday'],
    ['Wednesday', 'wednesday'],
    ['Thursday', 'thursday'],
    ['Friday', 'friday'],
    ['Saturday', 'saturday'],
  ],
};
const week = (n, name, m, more) => ({ name, days: DAYS[n].map(([d, fn]) => [d, m[fn]]), next: m.next, ...more });

const stand = () => [
  [
    'The ladder',
    `Number ${word(rank())} of eleven${w.week < 5 ? ', in pencil' : ', in ink'}.${
      rank() > 1
        ? ` Above you: ${w.list
            .slice(0, rank() - 1)
            .map(full)
            .join(' and ')}.`
        : ''
    }`,
  ],
  ...(w.ties.length ? [['Riverside', `${w.ties.map(t => `${t.who} ${t.us}-${t.them}`).join(', ')}.`]] : []),
];
const people = () => {
  const f = w.fate,
    list = ['jo'];
  if (w.week >= 4)
    list.push([
      'priya',
      f.knee === 'spoke'
        ? 'does not speak to you'
        : f.knee === 'silent'
          ? 'walks with two crutches'
          : 'lets some of them drop',
    ]);
  else list.push(['priya', w.week === 3 && f.place === 'after' ? 'sits in front, next to Coach' : feel('priya')]);
  list.push(
    ['bea', w.week === 1 ? 'came late, in the wrong shoes' : 'does everything that you do'],
    ['nico', w.week === 1 ? 'said it so that everybody could hear' : feel('nico')],
  );
  list.push([
    'mum',
    f.car === 'walk'
      ? 'drives behind you, in first gear'
      : f.table === 'press'
        ? 'waits outside, and says so'
        : 'waits outside',
  ]);
  return list;
};
function book() {
  const f = w.fate;
  return {
    line: `Number ${word(rank())}, in ink.`,
    rows: [
      [
        'Priya',
        f.knee === 'spoke'
          ? 'She has a knee, and no State final, and no friend called Sen. She says that she will come and find you.'
          : 'She was supposed to have one more match. You knew it, and they asked you.',
      ],
      [
        'Coach',
        `${f.promise ? 'You promised not to tell your mother.' : 'You told your mother.'} On the last evening she went down on her knees${{ asked: '. You asked her what for, and she could not say it', knelt: ', and you knelt down as well' }[w.kneel2] ?? ''}, and you said that it was all right.`,
      ],
      [
        'Mum',
        {
          sorry: '"Somebody did," she said. Then she fastened your belt.',
          on: '"Somebody did," she said. You asked her who had known. She does not know.',
          walk: '"Somebody did," she said. You walked home, and she drove behind you.',
        }[f.car] ?? 'She waits outside.',
      ],
      [
        'Nico',
        `Nine all. ${f.duel2 === 'won' ? 'You won it' : 'He won it'}. Nobody was sitting in the front row any more.`,
      ],
      [
        'Bea',
        w.truth['2bea'] === 'now'
          ? 'She said that it hurt, although it is on the wall that one does not. She has that from you.'
          : 'She said that it was nothing. She has that from you.',
      ],
      [
        'Jo',
        w.joopen
          ? 'Eleven people, and she is one of them.'
          : 'She has a letter in her jacket. She is waiting for the right moment. You have all got that from somewhere.',
      ],
    ],
  };
}

// Somewhere in the middle, for trying things out: how it stands before that week. how: 'low' has lost a lot and always waited, 'top' has won and always said it.
function pretend(how, upto) {
  const low = how === 'low',
    top = how === 'top',
    f = w.fate,
    past = n => upto > n,
    by = top ? 0.3 : low ? 0.12 : 0.2;
  const tie = (week, who, us, id, score) => (
    w.ties.push({ week, who, us, them: 5 - us, mine: score[0] > score[1] }),
    rec(week, id, 'tie', score)
  );
  const rec = (week, id, kind, score) =>
    w.record.push({ id, kind, won: score[0] > score[1], score, target: Math.max(...score), week, ch: 2 });
  const know = (id, how) => (w.clues[id] ??= { how, week: 1, ch: 2 });
  for (const k of Object.keys(w.stats)) w.stats[k] = Math.min(w.cap, w.stats[k] + by * Math.min(5, upto - 1));
  if (past(1)) {
    f.table = low ? 'press' : 'towel';
    Object.assign(w.truth, { '2name': low ? 'after' : 'now', '2table': low ? 'now' : 'after' });
    w.letter = top ? 'who' : 'serve';
    know('marco', 'Nico said it across the net.');
    know('nineall', 'Nico said it in front of both teams.');
    if (!low) know('proof', 'Mum showed you one point of it, with a tea towel.');
    tie(1, 'Northgate', low ? 1 : 3, 'nico', top ? [21, 18] : [15, 21]);
    rec(1, 'luca', 'ladder', low ? [11, 15] : [15, 10]);
    w.bond.bea = 3;
    w.bond.mum = (w.bond.mum ?? 0) + (low ? -2 : 2);
  }
  if (past(2)) {
    f.promise = !top;
    w.truth['2coach'] = top ? 'now' : 'after';
    for (const [m, who] of [
      ['hold', low ? 'daniel' : 'mum'],
      ['dive', 'priya'],
    ]) {
      if (!w.moves.includes(m)) w.moves.push(m);
      w.knack[m] = { ...w.knack[m], k: low ? 0.35 : 0.55 };
      w.teacher[m] = who;
    }
    tie(2, 'Saltmere', low ? 2 : 4, 'salt', low ? [11, 15] : [15, 11]);
    tie(2, 'Hillcrest', low ? 2 : 3, 'hill', low ? [16, 21] : [21, 17]);
    w.front = !low;
  }
  if (past(3)) {
    f.place = top ? 'now' : 'after';
    w.truth['2place'] = f.place;
    know('date', 'A ring in the kitchen calendar, every year, with no word next to it.');
    rec(3, 'east', 'cup', low ? [10, 15] : [15, 9]);
    if (!low) rec(3, 'petra', 'cup', [15, 13]);
    rec(3, 'priya', 'trial', top ? [21, 19] : [18, 21]);
    if (top) rec(3, 'elias', 'cup', [21, 19]);
    w.bond.priya = (w.bond.priya ?? 0) + (top ? 3 : -3);
  }
  if (past(4)) {
    f.knee = top ? 'spoke' : 'silent';
    w.truth['2knee'] = top ? 'now' : 'never';
    tie(4, 'Millbrook', 3, 'petra', low ? [12, 15] : [15, 12]);
    tie(4, 'Quayside', top ? 2 : 3, 'sam', low ? [16, 21] : [21, 18]);
    if (f.table === 'towel' || w.truth.mum === 'now') {
      f.grave = true;
      know('twenty', 'Mum said it, on her knees, with grass in her hand.');
    }
    w.bond.priya = -3;
  }
  if (past(5)) {
    f.duel2 = low ? 'lost' : 'won';
    f.car = top ? 'sorry' : low ? 'walk' : 'on';
    Object.assign(w.truth, { '2bea': low ? 'after' : 'now', '2car': top ? 'now' : low ? 'never' : 'after' });
    know('morning', 'She said it on her knees, in the empty hall.');
    rec(5, 'viktor', 'cup', low ? [11, 15] : [15, 13]);
    rec(5, low ? 'hill' : 'sam', 'cup', low ? [13, 15] : [15, 12]);
    if (!low) rec(5, 'elias', 'cup', [21, 19]);
    rec(5, 'nico', 'trial', low ? [17, 21] : [21, 19]);
    Object.assign(w, { state: { life: low ? 0 : 1, in: !low }, programme: true, statecup: !low, joopen: top });
  }
}

export default {
  n: 2,
  name: 'Senior year',
  age: 17,
  line: 'What would you break to win?',
  begin,
  weeks: [
    week(1, 'The letter', w1),
    week(2, 'The wrong names', w2),
    week(3, 'One place', w3),
    week(4, 'Fine', w4, { rest: 'The ninth of March' }),
    week(5, 'Nine all', w5),
  ],
  stand,
  people,
  book,
  pretend,
};
