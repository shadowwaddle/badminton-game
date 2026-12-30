// The three roads: weeks one to three of chapter 3. Here: the last evening at home, the choice, and what the roads have in common.
// The roads themselves are in ch3.clan.js, ch3.castle.js and ch3.ronin.js. Each is a film of its own.
// What they share: Coach's empty score book (w.book). "Write down who beats you." What stands in it on the last page is the price.
import { w, say, tell, open, day, move, atTable, sound, pick, rest, paper, two as face } from './kit.js';
import { note, like, reckon, did, play, saw } from './year.js';
import { FOES } from './foes.js';
import { remark, closer } from './growth.js';
import { free } from './free.js';
import { spot, CAM } from './places.names.js';
import { HOME } from './ch3.night.js';
import { clan } from './ch3.clan.js';
import { castle } from './ch3.castle.js';
import { ronin } from './ch3.ronin.js';

export const score = r => `${r.score[0]}-${r.score[1]}`;
// Something that is told once somebody has so many points: { 6: words, 11: ['toby', words], 16: (a, b) => words }
export function beats(map) {
  const left = Object.keys(map)
    .map(Number)
    .sort((a, b) => a - b);
  return ([a, b], won) => {
    if (!left.length || Math.max(a, b) < left[0]) return null;
    const v = map[left.shift()];
    return typeof v === 'function' ? v(a, b, won) : v;
  };
}
// Somebody who has beaten you goes into the book, and on Sundays the book is read.
export const write = name => (w.book ??= []).push(name);
// Somebody is on the court, at any hour. ids: a list, or a function that gives one. hall: { kind, bare }
export function court(ids, hall, s) {
  return {
    id: 'court3',
    again: true,
    t: 'The court',
    s,
    go: async slot => {
      const id = await pick(
          (typeof ids === 'function' ? ids() : ids).slice(0, 4).map(i => [FOES[i].full, FOES[i].who, i]),
        ),
        r = await play(id, 'open', { target: 11, kind: hall.kind, lamp: slot ? { r: 13 } : null });
      saw(id);
      await face(
        id,
        { do: r.won ? 'hold' : 'tired' },
        { do: r.won ? 'worn' : 'hold', racket: true },
        { ...hall, night: !!slot },
      );
      await tell(`${score(r)}.`);
      if (!['nine', 'six'].includes(id)) await closer(id, ['sen', id]);
      await remark(id);
    },
  };
}
// Dad on the telephone. He is not good at it: he holds it too far away, and he says everything twice.
export async function dad(more) {
  await say(
    'dad',
    w.fate.car === 'sorry'
      ? 'Your mother is standing next to me. She says that she is not standing next to me.~'
      : 'Your mother is in the kitchen. The door is open. I am only saying where the door is.~',
    null,
  );
  for (const t of more) await say('dad', t, null);
  if (!did('h3dad'))
    await say(
      'dad',
      'Me, I am no good at waiting. I once waited at a door too long. Since then I ring twice, and I go in.',
      null,
    );
}

// How the year before was, for those who send letters.
const year2 = () => w.record.filter(r => r.ch === 2 && !['open', 'practice'].includes(r.kind));
const fair = () => {
  const l = year2();
  return l.length ? l.filter(r => r.won).length / l.length >= 0.4 : w.fate.duel2 === 'won';
};
const good = () => {
  const l = year2();
  return w.fate.duel2 === 'won' || (l.length > 3 && l.filter(r => r.won).length / l.length >= 0.62);
};

// ---- the last evening
async function kitchen() {
  await day(
    0,
    'The last evening',
    'The end of August. You are eighteen. Tomorrow you leave, and nobody has decided where to. This morning you have to carry a box.',
  );
  await box();
  await offers();
  await packing();
}
async function box() {
  await open(
    'care',
    {
      coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
      coat: spot('care', 'stand', { do: 'worn', look: 'coach' }),
    },
    { score: 'grief' },
    CAM.care.wide,
  );
  await tell(
    'They found her in June, at four in the morning, at the bus stop, with her whistle around her neck. She was waiting for the bus to a final. It was played twenty-eight years ago.',
  );
  await tell(
    'Now she has a window, a chair, a bed and a broom. You have carried up the box. It says CUPS on it, in her own handwriting.',
    CAM.care.window,
  );
  await say('coach', 'Under the bed. I do not want them looking at me.');
  await tell('There is one photo in the room. It hangs with its face to the wall.', 'coat');
  await say('coat', 'Why is it the wrong way round?');
  await say('coach', 'Damp.~');
  await say('coach', 'You are Arai.', 'coach');
  await tell('She says it the way you put your foot on ice.', 'coach');
  await say('coat', 'Yes, Coach.');
  await say('coach', 'I know that. I am telling you, so that you can see that I know it.');
  move('coach', { look: [-1.2, 1.2, -1.6] });
  await tell(
    'She looks out of the window. Down in the street there is a car with somebody in it. Mum drove you here, with the box on the back seat. She has not got out. She is looking up at this window.',
    CAM.care.window,
  );
  await say('coach', 'Who is that down there?', 'coach');
  const v = await pick(
    [
      [
        'My mother.',
        w.fate.promise
          ? 'You promised Coach that Mum would never know. The town told her in June.'
          : 'She has been sitting there for twenty minutes.',
        1,
      ],
      ['Somebody who is waiting for me.', 'It is also true.', 0],
    ],
    ['coach', 'coat'],
  );
  reckon('3window', v ? 'now' : 'after');
  if (v) {
    await tell(
      'Coach gets up. It takes her a long time. She does her top button up, and then she stands there with her hand on it.',
      'coach',
    );
    move('coach', { sit: false, do: 'idle', look: 'coat' });
    await say('coach', 'Is she warmed up?', 'coach');
    await tell(
      'When you look down again, the car has gone once round the block. Now it is standing with its back to the window.',
      'coat',
    );
  } else {
    await say('coach', 'Then go. Nobody should have to sit in a car.', 'coach');
    await tell(
      'She lifts one hand to the glass, as you do for a stranger on a train. Down there, a hand comes up from the steering wheel, and stops halfway.',
      CAM.care.window,
    );
  }
  move('coach', { look: 'coat' });
  await tell(
    'At the door she calls you back. She has taken something out of the drawer: a score book. It is the old kind, with a string in it, and every page is empty.',
    'coat',
  );
  await say(
    'coach',
    'Wherever you go. Write down who beats you. Not the others. The others you will remember by yourself.',
    'coach',
  );
  w.book = [];
  note('Coach', 'She has a room with a window now. She gave you an empty score book. "Write down who beats you."');
}
async function offers() {
  const spoke = w.fate.knee === 'spoke',
    sofa = !spoke && !fair(),
    letter = good();
  await open(
    'home',
    {
      ines: atTable(-0.45, { do: 'lap', look: 'dad' }),
      dad: atTable(0.45, { look: 'ines' }),
      mum: { ...spot('home', 'sink'), do: 'idle', look: 'dad' },
      coat: { x: 159.3, z: -0.9, turn: 1, do: 'pockets', look: [160, 1.2, 0.2] },
    },
    { night: true, score: 'warm' },
    CAM.home.wide,
  );
  await tell('There is a stranger on your chair. She has eaten your dinner, and she has won eleven dollars from Dad.');
  await say('dad', 'She told me that she was going to cheat. She told me how. And I still did not see it!', 'dad');
  await say('ines', 'When I touch my ear, I have nothing. He looks at the ear every time.', 'ines');
  await say('mum', 'She holds the last card with the wrong finger.', 'mum');
  await tell('It goes quiet. The stranger looks at her own hand, and then at Mum, for longer than is polite.', [
    'ines',
    'mum',
  ]);
  await say('ines', 'Nobody has ever seen that. How did you see that?', 'ines');
  await say('mum', 'Gardening.', 'mum');
  await tell(
    w.fate.car === 'sorry'
      ? 'Four years ago that was a lie. Tonight she looks at you while she says it, and one corner of her mouth moves.'
      : 'She says it to the tap. It used to be a lie. You do not know what it is now.',
    'coat',
  );
  move('ines', { look: 'coat' });
  await say(
    'ines',
    'Ines Duarte. Ashgrove College. I am the captain there, because nobody else wanted to write the lists.',
    'ines',
  );
  if (spoke) {
    await say(
      'ines',
      'I was in the hall in the spring. When they asked if your friend was all right, and you said it, and the whole place hated you. I drove home and thought, I want that one.',
      'ines',
    );
    await say('coat', 'We lost.');
    await say('ines', 'I know. I have enough people who win and say nothing.', 'ines');
  } else {
    await say(
      'ines',
      "I was in the hall in the spring. When your friend's knee went, everybody jumped up. You did not. You were the only one in there who was not surprised.",
      'ines',
    );
    await tell(
      'Dad has stopped shuffling. She has said it quite softly, to you, and she does not say it again.',
      'coat',
    );
    await say(
      'ines',
      sofa
        ? 'You lost a lot this year, and I have no money for you. There is a sofa, until Christmas. Come anyway. I think you should live with people for a while.'
        : 'I have not told anybody. I am telling you. Come anyway.',
      'ines',
    );
  }
  await say(
    'ines',
    'In January they pick for the national team. There is one place left. You can come at it from any side you like. From ours you will not be alone.',
    'ines',
  );
  await say(
    'dad',
    'Nico Vale has been in it since July. It was in the paper. He looked as if somebody had ironed him.~',
    'dad',
  );
  if (letter) {
    await tell(
      'The other letter has no stamp on it. It has been lying next to the bread since Saturday, and everybody has walked around it.',
      'coat',
    );
    await paper(
      [
        {
          text: "S. Arai. There is a bed. It has been empty since Friday. Monday, six o'clock. No telephones.",
          hand: 'print',
        },
        { text: 'Kessler. National Academy.', hand: 'print' },
      ],
      { kind: 'note' },
    );
    await say('dad', 'It is the best hall in the country. It is an honour, no?', 'dad');
    await say('mum', 'Who was in the bed until Friday?', 'mum');
  } else
    await tell(
      'Nobody says the word Academy. They have not written. You can see that all of them have looked in the letterbox.',
      'mum',
    );
  await tell(
    'And in your coat there is a piece of paper, folded small. A thin man with a limp put it into your hand after the state final, without a word, and then he held the door for you.',
    'coat',
  );
  await paper(
    [
      { text: 'HARBOUR HALL. OPEN COURT, MON WED FRI.', hand: 'print' },
      { text: 'No club. No coach. No names. Bring cash.', hand: 'print' },
    ],
    { kind: 'poster' },
  );
  await say(
    'dad',
    'I have put a rail card in the drawer. All trains, second class, one year. In case you do not like any of it.',
    'dad',
  );
  const v = await pick(
    [
      ['College, with Ines.', 'Eleven people, one kitchen. You would have a partner.', 'clan'],
      letter && ['The Academy.', 'The best halls there are. They take your telephone at the door.', 'castle'],
      ['Alone.', 'A bag, a rail card, and a hall where they play for money.', 'ronin'],
    ],
    'coat',
  );
  w.fate.way = v;
  if (v === 'clan') {
    await say('ines', 'Good. Bring a mug. No, do not. Toby will want to do that.', 'ines');
    await tell('She gives Dad his eleven dollars back. He counts them. There are twelve.', ['ines', 'dad']);
  } else if (v === 'castle') {
    await tell('Ines puts her cards together. She is not offended. That would be easier.', 'ines');
    await say(
      'ines',
      'They will make you very good. When you get there, ask them what the last one was called.',
      'ines',
    );
  } else {
    await say('ines', 'Nobody to wait for. Nobody to lie to. I see it.', 'ines');
    await say('ines', 'Nobody who waits up, either. You will notice that later. It takes about three weeks.', 'ines');
  }
}
async function packing() {
  const { car, table } = w.fate;
  await open(
    'home',
    {
      mum: { x: 160.4, z: -1.1, turn: 0.1, do: 'study', racket: true, look: [160.5, 0.9, 0] },
      coat: { x: 159.2, z: -1.2, turn: 1.4, do: 'idle', look: 'mum' },
    },
    { night: true, score: 'night' },
    [159.8, 1.45, 2.1, 160.1, 1.15, -1, 40],
  );
  await tell(
    'Half past eleven. You come down for a glass of water. Mum is packing your bag. You had already packed it.',
  );
  await tell(
    car === 'walk'
      ? 'Your shoes from June are in it, the ones you walked home in. They are full of newspaper. They must have been dry for two months. She has never said that she did that.'
      : car === 'sorry'
        ? 'She has ironed your practice shirts. Nobody irons a practice shirt. She does it as if it were an answer.'
        : 'She does not look up. Since June the two of you have been polite to each other, like people in a lift.',
    'mum',
  );
  await tell(
    table === 'press'
      ? 'The old racket is leaning against the chair. She has not put it on the table. She takes it by the handle to put it in.'
      : 'The old racket has been rolled up in a tea towel. It is that tea towel. She takes the handle to put it in.',
    'mum',
  );
  sound.tune(1, 0.16, 1.2);
  await tell(
    'And she holds it one second too long. She closes her hand around the grip, opens it, and closes it again, as you do with a key that has always fitted.',
    'mum',
    { near: 0.88 },
  );
  await say('mum', 'It was thinner.', 'mum');
  move('mum', { look: 'coat', turn: -1 });
  await say('coat', 'What was?');
  await say('mum', 'Nothing. I had smaller hands.', 'mum');
  move('mum', { do: 'idle' });
  await tell('She pulls the zip. She goes round the corners twice, so that nothing can fall out.', ['mum', 'coat']);
  if (w.fate.way === 'castle')
    await say('mum', 'They will take your telephone. I will ring anyway. Then it has rung.', 'mum');
  else if (w.fate.way === 'clan')
    await say('mum', 'Eleven people. Then somebody will see it if you do not eat.', 'mum');
  else await say('mum', 'When you are somewhere, you say where. Not how it was. Only where.', 'mum');
  await say('mum', 'What time is the train?', 'mum');
  await say('coat', 'Ten to six.');
  await tell('At half past five the car is standing in front of the house, with the engine running.', 'coat');
  like('mum', car === 'sorry' ? 1 : 0);
  note(
    'Mum',
    'She packed the old racket herself. She held the handle as if something about it were wrong. "It was thinner."',
  );
  await rest(700);
}

// ---- a Saturday: home, or not
const ready = () => HOME.some(v => (v.again || !did(v.id)) && (!v.if || v.if(0)));
// line: what he sees on the way. stay: [words, small print, async () => {...}]
export async function saturday({ go, line, stay, cam, slots = 2 }) {
  const v = ready()
    ? await pick(
        [
          [...go, 1],
          [stay[0], stay[1], 0],
        ],
        cam,
      )
    : 0;
  return v ? home(line, slots) : stay[2]();
}
export async function home(line, slots = 2) {
  w.homes = (w.homes ?? 0) + 1;
  if (line) {
    await open(
      'train',
      { coat: spot('train', 'me', { do: 'lap', look: [0.4, 1.2, -1.4] }) },
      { score: 'road' },
      CAM.train.window,
    );
    await tell(line);
  }
  if (!ready()) return;
  await free({
    slots,
    list: [...HOME],
    cam: CAM.street.wide,
    home: [
      'Take the early train back.',
      'Nobody has to know that you were here.',
      async () => {
        note('Home', 'You stood in your own street for a while, and took the early train back.');
      },
    ],
    scene: async slot => {
      await open(
        'street',
        { coat: spot('street', 'me', { turn: 1.9, do: 'pockets', look: [1, 1.3, -1.25] }) },
        { night: slot > 0 },
        CAM.street.wide,
      );
      return slot
        ? 'It has got dark. The last train goes at ten. There is time for one more thing.'
        : 'Your own street. Everything in it is a little smaller, and it has not noticed that you were away.';
    },
  });
}

// ---- the frame
const ROADS = { clan, castle, ronin },
  on = () => ROADS[w.fate.way] ?? clan,
  go = (wk, d) => () => on().weeks[wk][d](),
  next = n => () => on().next[n]();
export const one = {
  name: 'Three roads',
  rest: 'Sunday',
  days: [
    ['The last evening', kitchen],
    ['Monday', go(0, 0)],
    ['Wednesday', go(0, 1)],
    ['Friday', go(0, 2)],
  ],
  next: next(0),
};
export const two = {
  name: 'What it takes',
  rest: 'Sunday',
  days: [
    ['Monday', go(1, 0)],
    ['Wednesday', go(1, 1)],
    ['Friday', go(1, 2)],
    ['Saturday', go(1, 3)],
  ],
  next: next(1),
};
export const three = {
  name: 'What it costs',
  rest: 'Sunday',
  days: [
    ['Monday', go(2, 0)],
    ['Wednesday', go(2, 1)],
    ['Friday', go(2, 2)],
    ['Saturday', go(2, 3)],
  ],
  next: next(2),
};
// For the chapter file: what the Sunday page and the last page may say about the road.
export const stand = () => on().stand();
export const people = () => on().people();
export const row = () => on().row();
