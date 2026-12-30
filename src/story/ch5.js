// Chapter five, world tour: the frame. The weeks are in ch5.one.js to ch5.four.js (the tour) and ch5.end.*.js (the best in the world, nine all, the endings).
import { w } from './kit.js';
import { older, can, word } from './year.js';
import { one, two, three, four } from './ch5.tour.js';
import { five, six } from './ch5.end.js';
import { F, peace, mum, jo, out, gone, spoken, seats, names, list, Cap } from './ch5.end.who.js';
const of = (o, k, or = '') => o[k] ?? or;
const last = kind => w.record.filter(r => r.ch === 5 && r.kind === kind).at(-1);
const inMarch = () => ['lost', 'pen'].includes(F().end);

function stand() {
  const cups = w.record.filter(r => r.ch === 5 && r.week === w.week && !['open', 'practice'].includes(r.kind)),
    won = cups.filter(r => r.won).length;
  const where =
    w.week < 3
      ? [
          w.week === 1 ? 'The Harbour Open' : 'The national team',
          `${Cap(word(won).replace('no', 'nothing'))} won, ${word(cups.length - won).replace('no', 'nothing')} lost.`,
        ]
      : w.week === 3
        ? [
            'The free week',
            of(
              {
                rally: 'You spent it on Coach.',
                perfect: 'Two thousand shuttles, and every tube is full.',
                home: 'You spent it at home.',
              },
              F().free,
              'It is gone.',
            ),
          ]
        : [
            'The Concord Games',
            w.week === 4
              ? of(
                  {
                    through: 'In the last eight.',
                    playoff: 'A play-off, at eight in the morning.',
                    out: 'Out. The room is paid for until Saturday.',
                  },
                  F().group,
                )
              : out()
                ? 'You are out. The final is tomorrow, at ten past ten.'
                : 'In the final. Tomorrow, at ten past ten.',
          ];
  const s = seats();
  return [
    where,
    [
      'Four seats, in the front',
      w.tickets === 'sold'
        ? 'Sold.'
        : w.tickets === 'names' || w.week > 3
          ? `${s.length ? `${list(names(s))} would come.` : 'You do not know whose they are.'}`
          : w.week === 1 && w.lent5
            ? "Kwame's aunts have sat in them."
            : 'You bring them back at the end.',
    ],
  ];
}
function people() {
  const f = F();
  return [
    [
      'nico',
      f.ten === 'now'
        ? 'says it now, and not after'
        : f.door
          ? 'has asked, and you have answered'
          : f.ten === 'half'
            ? 'is polite'
            : 'does not say your name',
    ],
    [
      'jo',
      of(
        {
          now: 'tells you things while they are happening',
          back: 'has put the red light on again',
          same: 'films you, and does not say what she thinks',
        },
        f.jo,
        'has not spoken to you since the snow',
      ),
    ],
    [
      'mum',
      mum()
        ? w.asked5seat === 'mum'
          ? 'has stood in the door of a big hall'
          : 'would like to see you play'
        : 'does not live at home. She has asked if you eat',
    ],
    [
      'coach',
      w.week < 3
        ? gone()
          ? 'smiles at whoever comes in'
          : 'thinks that you are the man who does the lamps'
        : w.week === 5
          ? 'has put her coat on'
          : of(
              {
                rally: 'sleeps through the night',
                perfect: 'does not ask for the man with the ladder any more',
                home: 'tells Dad to hurry up',
              },
              f.free,
              'walks at night',
            ),
    ],
    ['dad', w.week > 3 ? 'is in the car park' : 'looks at the clock while you play'],
    ...(w.week < 3
      ? [['rin', f.tight === 'stayed' ? 'has a light on, under the tracks' : 'has moved, and left no address']]
      : []),
    ...(spoken() ? [['priya', 'has said more than one sentence']] : []),
  ];
}
function book() {
  const f = F(),
    end = f.end,
    nine = last('trial.nine'),
    won = nine?.won;
  const line = of(
    {
      row: `Nine all, and then ${nine ? nine.score.join('-') : 'two more points'}.`,
      walk: 'Nobody was ever given the gold medal of that year.',
      late: 'Twenty minutes.',
      gold: won ? 'Gold.' : 'Silver.',
      lost: 'Nine all, in the old hall. It was finished in April.',
      pen: 'Eleven-nine, in the old hall.',
    },
    end,
    'The year is over.',
  );
  const nico = {
    row: won
      ? 'He turned round to the front row, out of habit. They meant him as well.'
      : 'He won the Games. He holds that one of the last two points was not his.',
    walk: w.asked5
      ? '"Who called?" He held out for four seconds.'
      : 'His racket lay on the line, next to yours. He took only his telephone.',
    late: '"We\'re even." He never took the medal home.',
    gold: peace()
      ? '"It was not nothing," he said.'
      : f.knew
        ? '"I told you to go," he said.'
        : "He knew at ten o'clock. You know that now, and he knows that you do.",
  };
  const mums = {
    row: 'She stepped over every one of the lines.',
    walk: 'She held one hand, and you the other.',
    late: 'She opened her arms.',
    gold: '"You do not have to hurry."',
    lost: mum()
      ? 'She makes the soup, and stands in the door of the kitchen with it.'
      : 'She sat with Coach every morning. On the last one you were there too.',
    pen: 'She has not asked you anything. She has seen your left pocket.',
  };
  const coach = {
    row: 'She knew your name.',
    walk: '"Sen. You\'re late." It was a good hour.',
    late: f.knew
      ? 'She said that it was all right. She knew what it weighs.'
      : 'She asked who had it in his pocket. She said that it was all right.',
    gold: 'From ten until eleven she looked at the door.',
  };
  const jos = {
    now: 'Her film has no end yet. She has left some space.',
    back: 'The red light is on.',
    same: 'She has it on film, and she has never said what she thinks of it.',
  };
  const final = {
    row: ['Dad', 'He has seen two matches now. He ruined the first one. The second one he only interrupted.'],
    walk: ['Dad', 'He had a meter that was not running, and a story that was not a joke.'],
    late: ['Dad', 'He drove for two hours, and could not do it in less.'],
    gold: ['Dad', 'He walked back across the court. He left you his car, with the heating on.'],
    lost: ['Noor', 'She was there at two minutes to eight.'],
    pen: ['Noor', 'She won. She read the second word. Her racket is in the office.'],
  };
  return {
    line,
    rows: [
      [
        'Nico',
        nico[end] ??
          (peace()
            ? 'He takes the early bus to Riverside, once a month.'
            : 'He won the Games. Somebody has drawn a moustache on him.'),
      ],
      ['Mum', of(mums, end, 'She waits outside.')],
      [
        'Coach',
        of(
          coach,
          end,
          inMarch() ? '"You\'re early," she said. You have her whistle.' : 'She is waiting for the last point.',
        ),
      ],
      [
        'Jo',
        end === 'walk' || end === 'gold'
          ? f.jo === 'back' || f.jo === 'now'
            ? 'She did not film that day.'
            : of(jos, f.jo, 'She has sent you a film. It stops in the snow.')
          : of(jos, f.jo, 'She has sent you a film. It stops in the snow.'),
      ],
      final[end],
      w.girl && [
        'Anton Reyk',
        w.truth['5girl'] === 'now' ? 'He looked up.' : 'Row twenty, at the top. He found out after.',
      ],
      f.rule && ['The wall', `4. ${f.rule}`],
    ].filter(Boolean),
  };
}
// Somewhere in the middle, as it might have gone. low: lost, always waited, and week six is the small hall. mid: at war with Nico, and in the final. top: everything was said now, and everybody comes.
function pretend(how, week) {
  const top = how === 'top',
    low = how === 'low',
    f = F(),
    now = top ? 'now' : 'after',
    T = o => Object.assign(w.truth, o);
  const up = by => {
    for (const k of Object.keys(w.stats)) w.stats[k] = Math.min(w.cap, w.stats[k] + by);
  };
  const like = (id, by) => (w.bond[id] = Math.max(-5, Math.min(6, (w.bond[id] ?? 0) + by)));
  const played = (id, kind, won, score, wk, target = 21) =>
    w.record.push({ id, kind, won, score: won ? score : [...score].reverse(), target, week: wk, ch: 5 });
  if (week > 1) {
    Object.assign(w, { run5: low ? 0 : top ? 2 : 1, lent5: !low, beat5: top });
    T({ '5nico': now, '5jo': now, '5voice': now, ...(f.knee === 'spoke' && { '5priya': now }) });
    if (f.tight === 'stayed') w.mended = true;
    if (top) ((w.card5 = true), like('mum', 1));
    played('kwame', 'cup', !low, [15, 12], 1, 15);
    played(f.knee === 'spoke' ? 'priya' : 'sofia', 'cup', top, [15, 13], 1, 15);
    up(0.1);
  }
  if (week > 2) {
    for (const m of ['load', 'rush', 'spin', 'hold'])
      if (!can(m) && !low) (w.moves.push(m), (w.knack[m] = { k: 0.4 }), (w.teacher[m] = top ? 'nico' : 'tomas'));
    if (!peace()) w.vera5 = true;
    if (f.jo === 'same') T({ '5call': now });
    if (f.jo === 'off') T({ '5snow': 'after' });
    w.clues.fourth ??= { how: 'It was on the screen, in front of two thousand people.', week: 2, ch: 5 };
    played('luca', 'tie', !low, [15, 11], 2, 15);
    up(0.1);
  }
  if (week > 3) {
    f.free = low ? 'perfect' : top ? 'rally' : 'home';
    if (top) Object.assign(w, { rally5: 28, brush5: !gone(), noor5: !!w.mended, noorplayed: true });
    else T({ '5free': 'after' });
    if (f.free === 'home') (T({ '5priya': 'now' }), like('priya', 4), like('femi', 2));
    if (top) like('coach', 3);
    played('mei', 'cup.test', !low, [15, 13], 3, 15);
    up(low ? 0.3 : 0.2);
  }
  if (week > 4) {
    Object.assign(w, { group5: low ? 1 : top ? 3 : 2, asked5seat: low ? null : top ? 'mum' : 'dad', wool: top });
    f.group = low ? 'playoff' : 'through';
    T({ '5come': low ? 'after' : 'now' });
    played('hugo', 'trial.group', !low, [21, 17], 4);
    played('lin', 'trial.group', top, [21, 19], 4);
    played('sofia', 'trial.group', true, [21, 18], 4);
    up(0.1);
  }
  if (week > 5) {
    f.semi = !low;
    if (low) played('hill', 'cup.off', false, [15, 12], 5, 15);
    else {
      Object.assign(w, {
        tickets: top ? 'names' : 'paid',
        ring5: now,
        named: seats().length,
        ...(f.anton && { girl: true }),
      });
      T({ '5mei': now, '5sheet': now, ...(f.anton && { '5girl': now }) });
      played('mei', 'cup.quarter', true, [21, 18], 5);
      played('anton', 'cup.semi', true, [21, 19], 5);
    }
    up(0.1);
  }
}
export default {
  n: 5,
  name: 'World tour',
  age: 22,
  line: 'Who will come?',
  begin() {
    older({ ch: 5, base: 7.9, cap: 10 });
  },
  weeks: [one, two, three, four, five, six],
  stand,
  people,
  book,
  pretend,
};
