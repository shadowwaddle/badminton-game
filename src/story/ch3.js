// Chapter three: the frame. The weeks are in ch3.roads.js (one to three) and ch3.night.js (four and five).
import { w } from './kit.js';
import { older, taught, like, word } from './year.js';
import { one, two, three, stand as where, people as who, row } from './ch3.roads.js';
import { four, five } from './ch3.night.js';

const Cap = s => s.replace(/^./, c => c.toUpperCase());
const beatBy = ch => w.record.filter(r => r.ch === ch && !['open', 'practice'].includes(r.kind) && !r.won).length;
const rin = () =>
  [
    'strings your racket, and has an opinion about it',
    'has a stool that is not comfortable',
    'has lent you a coat, and has not asked for it back',
    'does up the top button of your coat',
  ][w.fate.rin ?? 0];
function stand() {
  if (w.week < 4) return where();
  const lost = beatBy(3),
    r = w.record.filter(i => i.ch === 3 && i.week === 4 && i.kind.startsWith('cup'));
  return [
    [
      'The selection',
      `In the final. ${w.back ? `${Cap(word(r.filter(i => i.won).length).replace('no', 'nothing'))} won on the court, and ${word(w.back)} given back by ${w.gift ? (w.back > 1 ? 'a friend and the flu' : 'a friend') : 'the flu'}.` : 'You have won all three.'}`,
    ],
    [
      "Coach's book",
      w.book?.length
        ? `${Cap(word(w.book.length))} name${w.book.length === 1 ? '' : 's'}. The last one is ${w.book.at(-1)}.`
        : lost
          ? 'You have not written them all down.'
          : 'Still empty.',
    ],
  ];
}
function people() {
  if (w.week < 4) return [...who(), ...(w.done.h3jo || w.fate.torch ? ['jo'] : [])];
  return [
    ['jo', 'is filming, and has a train ticket for Sunday in her bag'],
    ['rin', rin()],
    ['nico', w.gift ? 'has a wrist that hurts, on paper' : 'is in the team, and lost to Mei Lin Zhou by two points'],
    ['mum', 'will be outside'],
  ];
}
function book() {
  const f = w.fate,
    now = f.jo === 'now';
  return {
    line: f.selected
      ? 'You are in the national team. The clock over the door said five past eleven.'
      : f.walked3
        ? 'At eight all you walked off, and gave the last place away. You had one minute of her for it. There is a year now, and it is empty.'
        : 'You lost the last place by the last three points. There is a year now, and it is empty.',
    rows: [
      row(),
      [
        'Jo',
        now
          ? 'NOW. It took four days until it had come off your hand.'
          : f.jo === 'off'
            ? 'The red light went out at four in the morning. She has the last picture of you, and you do not know what is in it.'
            : 'She stays. She has you on film saying it, twice.',
      ],
      [
        'Coach',
        f.walked3
          ? 'She was there for an hour, and you had the last minute of it. "Then there is one of us who can do it." Somebody does her lamps now.'
          : 'She was there for an hour. She asked for you. Somebody does her lamps now.',
      ],
      [
        'Mum',
        w.truth['3mum'] === 'now'
          ? 'You wanted to show her the note. She fell asleep. It is still in your wallet, and it has her name on it.'
          : 'She asked what Coach had wanted to tell you. The note is still in your wallet, and it has her name on it.',
      ],
      [
        'Rin',
        (f.rin ?? 0) > 1
          ? 'She is mending the racket. It will never be tight again. She says that this is the point.'
          : 'She has the two halves of the racket, in a cloth, on a shelf of its own.',
      ],
    ],
  };
}
// Somewhere in the middle, as it might have gone. 'low' has lost a lot and always waited, 'top' has won and always said it.
function pretend(how, week) {
  const top = how === 'top',
    low = how === 'low',
    f = w.fate,
    say = (id, how_, wk) => (w.clues[id] ??= { how: how_, week: wk, ch: 3 });
  const up = (o, k = 1) => Object.entries(o).forEach(([s, by]) => (w.stats[s] = Math.min(8, w.stats[s] + by * k))),
    past = (id, kind, ok, score, wk) =>
      w.record.push({ id, kind, won: ok, score: ok ? score : [...score].reverse(), target: 21, week: wk, ch: 3 });
  const now = top ? 'now' : 'after';
  w.book ??= [];
  if (week > 1) {
    f.way ??= top ? 'castle' : low ? 'ronin' : 'clan';
    f.rin = low ? 0 : 1;
    say('grip', 'Rin laid the racket across one finger, and it was heavy in the wrong place.', 1);
    up({ timing: 0.4, control: 0.4, stamina: 0.3, smash: 0.3, footwork: 0.3 });
    if (!top) w.book.push(low ? 'Mags Doyle' : 'Grant Ellery');
  }
  if (week > 2) {
    const [move, by] = { clan: ['hold', 'ines'], castle: ['load', 'kessler'], ronin: ['rush', 'mags'] }[f.way];
    taught(move, by, top ? 0.6 : 0.4);
    up({ timing: 0.4, control: 0.3, smash: 0.4, stamina: 0.3, speed: 0.3 });
    if (!low)
      (say('fourth', 'You read it by the light of a camera, flat against the wall, with Jo.', 2),
        (f.torch = true),
        (w.rule3 = top ? 'worst' : 'fine'),
        (w.done.h3torch = w.day),
        (w.done.h3jo = w.day),
        (w.letter = true));
  }
  if (week > 3) {
    f.cost ??= { clan: 'dropped', castle: top ? 'beat' : 'lost', ronin: low ? 'took' : 'refused' }[f.way];
    f.rin = low ? 1 : top ? 3 : 2;
    f.grip = top ? 'open' : 'later';
    w.railcoat = !low;
    w.truth['3grip'] = now;
    if (top)
      (say('note', "It was rolled up under the grip. You opened it in Rin's light.", 3),
        say('after', 'It stands under the first line, in a hand that you have seen somewhere.', 3));
    if (f.cost !== 'beat') w.book.push({ clan: 'Hana Weiss', castle: 'Emil Varga', ronin: 'Bruno Falk' }[f.way]);
    for (const [id, by] of [
      ['rin', low ? 1 : 3],
      [{ clan: 'ines', castle: 'nine', ronin: 'tomas' }[f.way], 2],
    ])
      like(id, by);
    up({ timing: 0.3, control: 0.3, footwork: 0.4, stamina: 0.3, jump: 0.3 });
  }
  if (week > 4) {
    const spoke = f.knee === 'spoke';
    past('hill', 'cup', !low, [21, 17], 4);
    past(spoke ? 'priya' : 'salt', 'cup', true, [21, 18], 4);
    past('dmitri', 'cup', true, [21, 19], 4);
    if (low) ((w.back = 1), w.book.push('Lukas Weber'));
    Object.assign(w, { photo: true, loose: !low });
    for (const id of ['n3rin', 'n3chair']) w.done[id] = w.day;
    if (!spoke) w.truth['3priya'] = now;
    up({ timing: 0.2, control: 0.3, smash: 0.2 });
  }
  if (week > 5) {
    f.selected ??= !low;
    if (!f.selected) (w.seasons++, w.book.push('Mei Lin Zhou'));
    f.jo ??= top ? 'now' : low ? 'off' : 'same';
    past('mei', 'trial', f.selected, [11, 9], 5);
    w.book.push('Sen Arai');
    say(
      'note',
      f.grip === 'open'
        ? "It was rolled up under the grip. You opened it in Rin's light."
        : 'The racket broke at eight all, and it fell out on the line.',
      5,
    );
    say('after', 'It stands under the first line, in a hand that you have seen somewhere.', 5);
    for (const id of ['date', 'proof']) say(id, 'It is on the note.', 5);
    if (top) say('hand', 'You laid the note next to the programme of the state final, on the kitchen table.', 5);
    Object.assign(w.truth, { '3call': now, '3mum': now });
    Object.assign(w, { order: now, asks: top ? 4 : low ? 0 : 2 });
    like('jo', f.jo === 'now' ? 3 : f.jo === 'off' ? -4 : 1);
  }
}

export default {
  n: 3,
  name: 'Crossroads',
  age: 18,
  line: 'Who knew?',
  begin() {
    older({ ch: 3, base: 6, cap: 8 });
  },
  weeks: [one, two, three, four, five],
  stand,
  people,
  book,
  pretend,
};
