// Chapter four: breaking through. The frame. The weeks are in ch4.lost.js, ch4.offer.js, ch4.far.js, ch4.tight.js and ch4.ten.js; what they share is in ch4.kit.js.
// The question of the chapter: what do you do with ten minutes? Everybody in it has said "after" to somebody: Tomas, Dmitri, Marco, you on a piece of paper.
// One man is told "now", and goes in nine seconds (Oskar). What it leaves behind, besides w.fate: see the end of this file.
import { w } from './kit.js';
import { older, can } from './year.js';
import { form, close, joOff, hurt } from './ch4.kit.js';
import { lost } from './ch4.lost.js';
import { offer } from './ch4.offer.js';
import { farweek } from './ch4.far.js';
import { tight } from './ch4.tight.js';
import { ten } from './ch4.ten.js';
const f = () => w.fate;
export default {
  n: 4,
  name: 'Breaking through',
  age: 20,
  line: 'What do you do with ten minutes?',
  begin() {
    older({ ch: 4, base: 6.9, cap: 9 });
  },
  weeks: [lost, offer, farweek, tight, ten],
  stand: () => {
    const o = form(),
      t = f().tight;
    return [
      [
        'The national team',
        w.week === 1
          ? 'You are number twelve of eleven until May.'
          : `${o.won} won and ${o.lost} lost, of those that count.`,
      ],
      [
        'Your strings',
        t === 'stayed'
          ? 'Twenty-five pounds. She says that they are listening.'
          : t
            ? 'Thirty-one pounds. They ring.'
            : w.week > 2
              ? 'Thirty pounds.'
              : 'Twenty-nine pounds.',
      ],
    ];
  },
  people: () => [
    [
      'mum',
      f().deal === 'signed'
        ? 'waits outside. She takes another road, without the bank'
        : f().deal
          ? 'waits outside. She has said a name aloud'
          : 'waits outside',
    ],
    [
      'rin',
      f().tight === 'went'
        ? 'has closed the shop'
        : f().tight
          ? 'has bought her own ticket'
          : close()
            ? 'leaves a light on'
            : 'is open at night',
    ],
    [
      'jo',
      joOff()
        ? 'is four seconds long, on your telephone'
        : f().jo === 'now'
          ? 'tells you things now'
          : 'films you. She does not say much',
    ],
    f().trail === 'trains' || f().selected === false
      ? ['tomas', f().trail === 'trains' ? 'is at home, with the originals' : 'is on a train']
      : ['nico', undefined],
  ],
  book() {
    const { ten: t, final4, deal, tight: g, anton, trail } = f();
    return {
      line: { now: 'Eleven minutes.', never: 'Love all, in the third.', half: 'Nine minutes.' }[t] ?? '',
      rows: [
        [
          'Nico',
          {
            now: 'He ran. He got there. His father told him to stay for the end, and he stayed.',
            never:
              final4 === 'won'
                ? 'He took your hand in both of his. An hour later he laid his racket at your feet.'
                : 'He held the cup up to the camera. An hour later he laid his racket at your feet.',
            half: 'He gave you the numbers. He does not hate you. It would not be accurate.',
          }[t],
        ],
        [
          'Mum',
          {
            now: 'She would like to see you play.',
            never: 'She read the note, and then she read you. The keys are on the table.',
            half: 'She has gone for a walk. She said to leave the light on.',
          }[t],
        ],
        [
          'Marco Vale',
          w.answered4
            ? '"Then I will wait." He did.'
            : 'He wanted to know if he had been right. He rang his son himself, before the first serve.',
        ],
        [
          'Rin',
          g === 'stayed'
            ? 'Two pieces of old wood, and four hands. It holds.'
            : 'The shop was dark. Your own note was on the door, with a line under one word.',
        ],
        [
          'Jo',
          joOff()
            ? 'She has made a film. There was a camera at the end of the corridor, and nobody behind it.'
            : t === 'now'
              ? 'She stood at the far end of the corridor. She has the picture of him running.'
              : 'She stood at the far end of the corridor. She has the picture. She has not put the sound to it yet.',
        ],
        deal === 'signed'
          ? ['Vera', "She walked. He won't. Four words, ten metres high."]
          : ['Vera', 'Page eleven. Nobody can sell a racket with it.'],
        trail === 'trains'
          ? ['Tomas', 'After the season, he had said. They took Bernd.']
          : [
              'Dad',
              w.truth['4birthday'] === 'now'
                ? 'He kept a candle, and you rang him with eight minutes to go.'
                : 'There is a piece of cake in the freezer with your name on it.',
            ],
        anton && ['Anton Reyk', 'Four seats, six years. You were the first one who asked.'],
      ]
        .filter(Boolean)
        .slice(0, 7),
    };
  },
  // As it might have gone. low: lost a lot, always waited. top: won, always said it.
  pretend(how, week) {
    const top = how === 'top',
      low = how === 'low',
      say = top ? 'now' : 'after',
      up = by => {
        for (const k of Object.keys(w.stats)) w.stats[k] = Math.min(w.cap, w.stats[k] + by);
      };
    const played = (id, kind, won, score, wk) => w.record.push({ id, kind, won, score, target: 21, week: wk, ch: 4 });
    if (week > 1 && f().selected === false)
      (Object.assign(w.truth, { '4frame': say, '4lamp': say }),
        played('dmitri', 'trial', !low, low ? [17, 21] : [21, 18], 1));
    if (week > 2) {
      Object.assign(f(), { deal: low ? 'signed' : 'refused', trail: low ? 'trains' : 'hotels' });
      w.truth['4offer'] = say;
      played('oskar', 'tie', !low, low ? [15, 21] : [21, 17], 2);
      played('mei', 'tie', top, top ? [21, 19] : [16, 21], 2);
      w.bond.mum = Math.max(-5, Math.min(6, (w.bond.mum ?? 0) + (low ? -2 : 2)));
      up(0.2);
    }
    if (week > 3) {
      if (!can('spin')) w.moves.push('spin');
      w.knack.spin = { k: low ? 0.3 : 0.5 };
      w.teacher.spin = low ? 'tomas' : 'rin';
      Object.assign(w.truth, low ? { '4tomas': 'after' } : { '4birthday': say });
      if (low) ((w.photo4 = true), (w.bond.tomas = 3));
      if (!low) w.clues.fourth ??= { how: 'Coach said it to the man who does the lamps.', week: 3, ch: 4 };
      if (top) w.clues.fare ??= { how: 'You added up his old books, and one line had no sum.', week: 3, ch: 4 };
      played('rafa', 'cup', top, top ? [21, 18] : [17, 21], 3);
      up(0.25);
    }
    if (week > 4) {
      Object.assign(f(), { tight: low ? 'went' : 'stayed', ...(top && { anton: true }) });
      w.truth['4rin'] = low ? 'after' : 'now';
      if (low) {
        const m = ['load', 'rush'].find(i => !can(i));
        if (m) (w.moves.push(m), (w.knack[m] = { k: 0.3 }), (w.teacher[m] = m === 'load' ? 'oskar' : 'jun'));
      } else w.mended = true;
      w.bond.rin = low ? 0 : 5;
      up(0.25);
    }
    if (week > 5) {
      const t = top ? 'now' : low ? 'never' : 'half';
      Object.assign(f(), {
        ten: t,
        final4: top ? 'walkover' : low ? 'lost' : 'walkover',
        mum: top ? 'inside' : 'gone',
      });
      w.truth['4ten'] = top ? 'now' : low ? 'never' : 'after';
      for (const [id, text] of [
        ['hand', "A birthday card from Nico's father. The same word, and the same A."],
        ['marcoknew', 'He told you himself, on the telephone, ten minutes before the final.'],
      ])
        w.clues[id] ??= { how: text, week: 5, ch: 4 };
      w.first4 = '14.54';
      if (top) w.answered4 = true;
      w.bond.nico = top ? 6 : low ? -5 : -2;
      w.bond.mum = top ? 6 : low ? -5 : -2;
      if (low) played('nico', 'trial.last', false, [9, 11], 5);
      up(0.2);
    }
  },
};
// For chapter 5, besides w.fate: w.first4 (when Marco first rang his son himself, '14.5x'), w.answered4 (Sen spoke to him again, "Then I will wait"),
// w.ring4 (he said "Your telephone", and Nico said "After"), he always said "Nothing", also when the clock ran out,
// w.ankle (he was in that final through Rafael Costa's ankle), w.half4 (who had won the first game when Nico ran), w.mended (the old racket is glued; it takes twenty pounds, in small hands),
// w.photo4 (Tomas's photo). The telephone stopped at 15.51, BEFORE the third game. The microphone (the television's) was under his collar the whole time, and nobody took it off. After 'now' Nico does not know what his father rang for.
