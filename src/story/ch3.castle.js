// The castle: the National Academy. White walls, numbers instead of names, and a sheet of paper on a door every Friday.
// What you know: number nine is there to make the others better, and he will be sent home. The weapon: the loaded smash, from Kessler. The price: a label on a bag.
import { w, say, tell, open, day, move, paper, sound, pick, rest, two, lesson, PI } from './kit.js';
import { play, learn, taught, like, note, reckon, did, any, word, NUM } from './year.js';
import { free } from './free.js';
import { spot, CAM } from './places.names.js';
import { remark } from './growth.js';
import { rin } from './ch3.night.js';
import { score, beats, write, court, dad, saturday } from './ch3.roads.js';

const HALL = { kind: 'academy', bare: true },
  on = (id, me, them, more, cam, camMore) => two(id, me, them, { ...HALL, ...more }, cam, camMore);
const room = (who, more = {}, cam = CAM.locker.wide) => open('locker', who, { white: true, score: null, ...more }, cam);
const glass = (extra = {}) => ({ x: 3.1, z: -12.3, turn: -0.7, ...extra }); // where people stand who are not there to play
const knewNine = () => w.truth['3nine'] === 'now';
// Fridays, in pencil, on the inside of the door. Seven of them are somebody else's.
const stroke = () => (w.fridays = (w.fridays ?? 0) + 1);
// at locker fourteen, the last one on the right
const ATDOOR = (pose, more) => ({ x: 2.2, z: -0.95, turn: -2.7, do: pose, look: [2, 1.15, -1.45], ...more }),
  DOOR14 = [0.55, 1.5, 0.95, 1.95, 1.22, -1.35, 34];

// ---- week one
async function monday1() {
  await day(
    1,
    'Monday',
    'A train, a bus, and then a road that is not on the map. The gate opens at six in the morning. At one minute past six it is shut again.',
  );
  await room({
    kessler: spot('locker', 'other', { do: 'behind', look: 'coat' }),
    coat: spot('locker', 'me', { do: 'hold', racket: true, look: 'kessler' }),
    six: { x: -1.9, z: -0.8, turn: 1.2, do: 'cross', look: 'coat' },
  });
  await tell(
    'White walls, white lockers, white light. There is no dust. You look for some, and after a while you notice that you are doing it.',
  );
  await say('kessler', 'Good morning. You are fourteen.', 'kessler');
  await say('coat', 'Arai.');
  await say(
    'kessler',
    'I know. We do not use them here. It is meant as a kindness. In a few weeks you will see why.',
    'kessler',
  );
  await tell(
    'He speaks so softly that everybody in the room has stopped moving. He holds out a hand. It takes you a moment to understand that he wants your telephone.',
    CAM.locker.wide,
  );
  await say(
    'kessler',
    'From nine to ten in the evening it is yours. At all other times it is in there, and you are here. There are fourteen of you. On Fridays there is a sheet on this door. The one at the bottom of it goes home. That is all. There are no other rules.',
    'kessler',
  );
  const v = await pick(
    [
      ['"What was the last one called?"', 'Ines said that you should ask.', 1],
      ['(Give him the telephone.)', null, 0],
    ],
    CAM.locker.wide,
  );
  if (v) {
    await say('kessler', 'Fourteen.~', 'kessler');
    await tell('Somebody behind you laughs, very briefly, and turns it into a cough.', 'six');
  } else
    await tell(
      'It is a small grey door with a small grey key. Your telephone lies in there with thirteen others, all face down.',
      'kessler',
    );
  await room({ sen: ATDOOR('idle') }, {}, DOOR14);
  await tell(
    'Locker fourteen has been wiped out. They have missed one thing. On the inside of the door, low down, somebody has made strokes in pencil. One for every Friday. There are seven. There is no eighth.',
  );

  await open(
    'hall',
    {
      elias: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'elias' },
      kessler: glass({ do: 'study', look: 'sen' }),
    },
    HALL,
    ['sen', 'elias'],
  );
  await say('sen', 'Stone? Northgate. We played you.');
  await say('elias', 'Two.', 'elias');
  await say('sen', 'Elias. I know you.');
  await say('elias', 'Two, please. It is easier afterwards.', 'elias');
  await on('six', {}, { do: 'hold', racket: true }, {}, 'six');
  await say('six', 'You are playing me. Do not look at the glass.', 'six');
  await tell(
    'One wall of the hall is made of glass. Behind it there are chairs. Today they are empty. Nobody has looked at them so far, very carefully.',
    'sen',
  );
  const r = await play('six', 'practice', {
    target: 11,
    kind: 'academy',
    soft: -0.2,
    eye: beats({
      3: 'The shuttle comes down. She stands under it with bent knees, and does nothing. You have time to think that she has forgotten. Then the whole hall hears it.',
      7: (a, b) =>
        a > b
          ? 'You are quicker than she is. She does not seem to be in a race.'
          : 'You hit everything as soon as you can. She hits everything as late as she likes.',
    }),
  });
  if (!r.won) write('Number six');
  await open(
    'hall',
    {
      six: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: 1.2, do: r.won ? 'worn' : 'tired', racket: true, look: 'kessler' },
      kessler: { x: 1.9, z: -10.5, turn: -0.9, do: 'study', look: 'sen' },
    },
    HALL,
    'kessler',
  );
  await tell(`${score(r)}. Kessler has written down one word. He has very small handwriting.`);
  await say('kessler', 'How many breaths do you take before a smash?', 'kessler');
  await say('sen', 'None.');
  await say('kessler', 'Yes. That is what I have written.', 'kessler');
  note(
    'The Academy',
    'You are number fourteen. On Fridays the last one on the sheet goes home. Number six waits before she smashes, and you have never waited for anything.',
  );
  await supper1();
}
async function supper1() {
  await room(
    {
      nine: spot('locker', 'right', { do: 'talk', look: 'sen' }),
      sen: spot('locker', 'left', { do: 'lap', look: 'nine' }),
    },
    { score: 'night' },
    CAM.locker.bench,
  );
  await tell(
    'Supper is weighed. Two hundred grams of this, eighty of that. By eight you are so hungry that you can hear it. Somebody sits down next to you on the bench. On his shirt there is a nine.',
  );
  await say('nine', 'Do you like poppy seed? Say yes. Please say yes.', 'nine');
  await tell(
    'He looks at the door, and takes a piece of cake out of a sock. He breaks it in two behind his back, and then he holds out his hand, turned so that you cannot see that yours is the bigger half.',
    CAM.locker.bench,
  );
  await say(
    'nine',
    'My mother sends it. It is not allowed. Six says that it is the only smell in the whole building.',
    'nine',
  );
  await say('nine', 'What are you called? Really, I mean.', 'nine');
  const v = await pick(
    [
      ['Sen.', null, 1],
      ['Fourteen.', 'It is easier afterwards.', 0],
    ],
    CAM.locker.bench,
  );
  await say(
    'nine',
    v
      ? 'Sen. Good. I will not say it out loud. I only like to know it.'
      : 'All right. But if you talk in your sleep, I am going to listen.',
    'nine',
  );
  await say('sen', 'And you?');
  await say('nine', 'I will tell you at the end. If I tell you now, it gets sad.~', 'nine');
  like('nine', 1);
  await nineoclock(1);
}
// The hour in which there is a telephone.
async function nineoclock(n) {
  await room(
    { sen: spot('locker', 'left', { do: 'phone', look: [0.2, 1, 0.6] }) },
    { hold: { phone: 'sen' }, score: 'night' },
    'sen',
  );
  if (n === 1) {
    await tell(
      "Nine o'clock. Fourteen people in a white room have their backs to each other, and talk quietly to somewhere else.",
    );
    await paper([{ text: 'MUM. 18.10. Missed.', hand: 'print' }], { kind: 'phone' });
    await tell(
      'She said that she would ring anyway. You ring back at two minutes past nine. It rings five times.',
      'sen',
    );
    await say(
      'dad',
      'She has just gone to bed. She gets up at five, you know. She said, he will ring at nine. And then she said, he will be tired. And then she went.',
      null,
    );
    await say('dad', 'Tomorrow?', null);
    note('Ten past six', 'Mum rings every day at ten past six. You get your telephone at nine. By then she is asleep.');
  }
}
async function wednesday1() {
  await day(2, 'Wednesday', 'You get up at half past five. Nobody says good morning. They tell each other the score.');
  await open(
    'hall',
    {
      nine: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'talk', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'nine' },
      kessler: glass({ do: 'study', look: 'nine' }),
    },
    HALL,
    ['sen', 'nine'],
  );
  await say(
    'nine',
    'It is you and me today. It goes on the sheet. I just want to say that I hope you win, and that I am going to try to stop you.',
    'nine',
  );
  const r = await play('nine', 'trial', {
    target: 15,
    kind: 'academy',
    eye: beats({
      6: 'He gets everything. He does not know what to do with it when he has got it, but he gets it.',
      11: (a, b) =>
        a > b
          ? ['nine', 'Good! That was good! Sorry. We do not say that here.']
          : 'Kessler has not written anything for ten minutes. He is watching you, and not him.',
    }),
  });
  if (!r.won) write('Number nine');
  await on('nine', { do: r.won ? 'worn' : 'tired' }, { do: 'worn', racket: true });
  await tell(`${score(r)}.`);
  await say(
    'nine',
    r.won
      ? 'You see? Now you are not last. That is something. Do you want the other half of the cake?'
      : 'I am so sorry. Are you angry? Nobody here is ever angry. I think that they are all angry.',
    'nine',
  );
  await tell(
    r.won
      ? 'You are the only one here who has ever been congratulated by the person he has just pushed down a list.'
      : 'He means it. He really is sorry, and he really did win.',
    ['sen', 'nine'],
  );
  note(
    'The sheet',
    `You ${r.won ? 'beat' : 'lost to'} number nine, ${score(r)}. Afterwards he shared his cake with you.`,
  );
  await evening(1);
}
async function friday1() {
  await day(3, 'Friday', 'At breakfast nobody takes the last roll.');
  await room(
    {
      six: { x: -0.35, z: -0.9, turn: 0.7, do: 'talk', look: 'sen' },
      sen: { x: 0.45, z: -0.5, turn: -1.9, do: 'idle', look: 'six' },
    },
    {},
    CAM.locker.wide,
  );
  await tell(
    'The sheet has been hanging there since six. It hangs with its face to the door. At noon he turns it round.',
  );
  await say(
    'six',
    'I will show you something, because you did not cry on Monday. Stand here. The light has to come from the side.',
    'six',
  );
  await tell(
    'She is right. He presses harder on the last line than on the others. If you stand with your cheek against the wall, you can read it from behind, the wrong way round.',
    'sen',
  );
  await tell('Eleven.', 'sen');
  await say('six', 'Now you know it every Friday at six. I am not sure if that is a present.', 'six');
  await tell(
    "At breakfast number eleven is sitting next to you. He is telling somebody about his sister's wedding. It is next month. He asks you for the salt.",
    null,
  );
  const v = await pick(
    [
      ['"It is you. Today."', 'He would know it before everybody else does. He would know it from you.', 1],
      ['(Pass him the salt.)', 'He has six more hours in which he does not know it.', 0],
    ],
    CAM.locker.wide,
  );
  reckon('3eleven', v ? 'now' : 'after');
  await tell(
    v
      ? 'He looks at the salt. "Oh," he says. "Thank you." You are not sure if he means the salt. He gets up and goes to pack, and when the sheet is turned round, he has already gone. Nobody has watched him read it.'
      : 'At noon he stands in front of the door and reads it from the top. It takes him a long time to get to the bottom. Then he shakes hands with everybody, once round the room, like a guest. He thanks you for the salt.',
    'sen',
  );
  await open(
    'hall',
    {
      elias: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'elias' },
      kessler: glass({ do: 'behind', look: 'sen' }),
    },
    HALL,
    'elias',
  );
  await tell('In the afternoon there is practice. It is as if somebody had closed a book.');
  await say('elias', 'We are thirteen today. Two courts will have a rest. You are with me.', 'elias');
  const r = await play('elias', 'trial', {
    target: 15,
    kind: 'academy',
    soft: 0.2,
    eye: beats({
      5: 'He never hurries. He is always just where it is coming down, like somebody who has read the timetable.',
      9: ['elias', 'You are thinking about number eleven. Do not.'],
      13: (a, b) =>
        a > b
          ? 'He looks at his racket for a moment. It is not the racket.'
          : 'He does not say anything when he wins a point. He waits for you to pick it up.',
    }),
  });
  if (!r.won) write('Elias Stone');
  await on('elias', { do: r.won ? 'worn' : 'tired' }, { do: 'hold', racket: true });
  await tell(`${score(r)}.`);
  await say(
    'elias',
    r.won
      ? 'Vale said that you do that. He said, when he is empty, he goes on. I thought that it was a figure of speech.'
      : 'You will be last in about three weeks, if nothing changes. I say so because nobody else will.',
    'elias',
  );
  await room({ sen: ATDOOR('study') }, { night: true, hold: { pen: 'sen' } }, DOOR14);
  stroke();
  await tell(
    'In the evening you make a stroke on the inside of the door, under the seven. You try to remember what number eleven looked like. You can remember his backhand.',
  );
  note(
    'Friday',
    v
      ? 'Number eleven went home. You had told him at breakfast. He packed before anybody could watch.'
      : 'Number eleven went home. You had known it since six, and you passed him the salt.',
  );
}

// ---- the evenings behind the wall
const LIST = [
  {
    id: 'ca.names',
    if: () => !w.fate.cost,
    t: 'Number six, with ice on both knees',
    s: 'She is writing something. She does not stop when you come in.',
    edge: 'Number six closes an exercise book when somebody walks past, and puts it under the ice.',
    passed: 'an exercise book, under a bag of ice',
    go: names,
  },
  {
    id: 'ca.roof',
    if: () => !w.fate.cost,
    t: 'The roof, with number nine',
    s: 'He says that you can see the sea from there. You are four hundred kilometres from the sea.',
    edge: 'Somebody is walking about on the roof, to and fro, quickly, as if he were being timed.',
    passed: 'footsteps on a roof',
    go: roof,
  },
  {
    id: 'ca.elias',
    t: 'Number two plays chess',
    s: 'He has put out both sides.',
    edge: 'On the bench by the lockers there is a chess board. It is your move. It has been your move for two days.',
    passed: 'a chess board that was waiting for a move',
    go: chess,
  },
  {
    id: 'ca.phone',
    t: "Nine o'clock",
    s: 'It has rung at ten past six again.',
    edge: 'In a small grey locker something buzzes against metal. Then it stops, and you know what time it is.',
    passed: 'something that buzzed in a locker at ten past six',
    go: phone,
  },
  {
    id: 'ca.kessler',
    if: () => w.week > 1,
    t: "Kessler's door is open",
    s: 'He has two cups on his desk. He is looking at them.',
    edge: 'Kessler sits in his room with two cups in front of him, and drinks from neither.',
    passed: 'two cups of tea that somebody let go cold',
    go: tea,
  },
  {
    id: 'ca.glass',
    if: slot => slot > 0 || w.week > 1,
    t: 'The room behind the glass',
    s: 'Nobody has ever said that you may not go in.',
    edge: 'There is a light on behind the glass. When you look again it is off.',
    passed: 'a light behind the glass',
    go: behind,
  },
  court(
    () => (w.fate.cost ? ['six', 'elias'] : ['nine', 'six', 'elias']),
    HALL,
    'The lamps here never go out. It counts for nothing, and he writes it down.',
  ),
];
async function evening(slots) {
  await free({
    slots,
    list: LIST,
    cam: CAM.locker.wide,
    home: [
      'Lie down',
      'The bed is good. That is the worst thing about it.',
      async () => {
        w.tired = 0;
        note('Bed fourteen', "You slept for nine hours in a very good bed that was somebody else's in August.");
      },
    ],
    scene: async slot => {
      await room(
        {
          sen: spot('locker', 'left', { do: 'lap', look: [0.4, 1, 0.6] }),
          six: { x: 2.1, z: -0.4, turn: -1.1, do: 'cross', look: [0.2, 1.1, 0.2] },
        },
        { night: true, score: 'night' },
      );
      return slot
        ? "Ten o'clock. The telephones are back behind their door. Now it is quieter than before, although nobody has said anything loud."
        : any([
            "Seven o'clock. Everybody has washed, and nobody knows what to do with his hands.",
            "Seven o'clock. Somebody is running a bath of ice.",
            'After supper. In here you can hear people being hungry.',
          ]);
    },
  });
}
async function names() {
  await room(
    {
      six: spot('locker', 'right', { do: 'study', look: 'sen' }),
      sen: spot('locker', 'left', { do: 'lap', look: 'six' }),
    },
    { night: true },
    CAM.locker.bench,
  );
  await say(
    'six',
    'Do you know how to stay here for two years? Never be last. That is all. It does not say anywhere that you have to be good.',
    'six',
  );
  await tell(
    'She moves the ice. Under it lies a school exercise book, and it has become wet at one corner. There are names in it, one under the other. Behind each stands a number.',
    CAM.locker.bench,
  );
  await say(
    'six',
    'There are sixty-one of them. I ask them at the gate, when they have the bag on their shoulder. Then they are allowed to say it.',
    'six',
  );
  await say('sen', 'Why?');
  await say('six', 'Somebody has to be able to send them a card.', 'six');
  await tell(
    w.week > 1 ? 'Not far from the end stands Hale, V. Fourteen.' : 'The last one on the page is Hale, V. Fourteen.',
    'six',
  );
  learn('smash', 0.4);
  like('six', 2);
  w.sixty = true;
  note(
    'Number six',
    'She has an exercise book with sixty-one names in it. "Somebody has to be able to send them a card."',
  );
}
async function roof() {
  await open(
    'hall',
    {
      nine: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'worn', look: 'sen' },
      sen: { x: -0.7, z: -9.5, turn: PI / 2, do: 'worn', look: 'nine' },
    },
    { ...HALL, night: true, lamp: { x: 0, z: -9.5, r: 6, dark: 0.95 } },
    ['sen', 'nine'],
  );
  await tell(
    'You did not see the sea. You ran up and down the stairs to the roof eleven times, because he had bet that you could not, and now you are both lying in the hall and cannot speak.',
  );
  await say('nine', 'I ring my mother at nine. She asks what I can see from my window. I tell her: the sea.', 'nine');
  await say('sen', 'There is a car park.');
  await say(
    'nine',
    'She has never seen the sea. She asks every evening what colour it was. It is quite a lot of work.~',
    'nine',
  );
  const v = await pick(
    [
      ['Tell her about the car park.', null, 1],
      ['What colour was it today?', null, 0],
    ],
    ['sen', 'nine'],
  );
  await say(
    'nine',
    v ? 'I will. When I go home. Then it does not matter any more.' : 'Grey. A very bright grey. With one white van.',
    'nine',
  );
  learn('stamina', 0.5);
  learn('footwork', 0.3);
  like('nine', 2);
  w.sea = true;
  note(
    'Number nine',
    'Every evening he tells his mother what colour the sea is. From his window you can see a car park.',
  );
}
async function chess() {
  await room(
    {
      elias: spot('locker', 'right', { do: 'lap', look: 'sen' }),
      sen: spot('locker', 'left', { do: 'lap', look: 'elias' }),
    },
    { night: true, hold: { chess: [0, 0.49, -0.56, Math.PI / 2] } }, // on the bench, between them
    CAM.locker.bench,
  );
  await say('elias', 'Vale was here in July. They offered him the first bed.', 'elias');
  await say('sen', 'Nico?');
  await say(
    'elias',
    'We do not use them. Yes. He looked at the bed, and he asked who had slept in it. Kessler said that it was not important. Vale folded the blanket, put it back, and walked to the station. It is eleven kilometres.',
    'elias',
  );
  await tell('He moves a knight for you, since you are not doing it.', [0, 1.5, 1.2, 0, 0.86, -0.62, 43]);
  await say(
    'elias',
    'He writes to me. He asks how you are. I write back that I am not allowed to say, and he can see from that that you are still here.',
    'elias',
  );
  await say(
    'elias',
    w.truth.father === 'now' || w.truth.bag === 'now'
      ? 'He says that you once told him something in a car. He did not say what.'
      : 'I once asked him what you were like. He said: "He knows more than he says." I do not think that it was praise.',
    'elias',
  );
  learn('control', 0.3);
  learn('timing', 0.3);
  like('elias', 2);
  note(
    'Number two',
    'Nico was offered the first bed in the Academy. He asked who had slept in it, and walked to the station.',
  );
}
async function phone() {
  await nineoclock(2);
  await paper(
    Array.from({ length: 4 }, () => ({ text: 'MUM. 18.10. Missed.', hand: 'print' })),
    { kind: 'phone' },
  );
  await tell(
    'Every day the same minute. You have worked out why. At ten past six she turns into your street, and the car is standing at the red light.',
    'sen',
  );
  await dad([
    'Fourteen is a good number. I once lived at number fourteen. The heating did not work.',
    w.week > 2
      ? 'The inspection man has looked at the taxi. He made a noise with his mouth. I did not like the noise.'
      : 'Do they give you enough? You sound thin. Can a person sound thin? You sound thin.',
  ]);
  const v = await pick(
    [
      ['Tell her that I heard it ring.', 'You did not.', 0],
      ['Tell her that it rings in a locker.', null, 1],
    ],
    'sen',
  );
  await say(
    'dad',
    v
      ? 'I will tell her. She knows. She says that it does not matter where it rings.'
      : 'She will like that. She will not say so. She will wash something.',
    null,
  );
  like('mum', 1);
  w.tired = Math.max(0, w.tired - 1);
  note('Home', 'Mum rings from the red light at the corner, every day at ten past six. It rings in a locker.');
}
async function tea() {
  await open(
    'office',
    {
      kessler: spot('office', 'desk', { do: 'pockets', look: 'sen' }),
      sen: spot('office', 'me', { do: 'pockets', look: 'kessler' }),
    },
    { score: null },
    CAM.office.wide,
  );
  await tell(
    'Two cups. He has poured them ten minutes ago. He puts one finger against the first one, and takes it away again.',
  );
  await say('kessler', 'Not yet.', 'kessler');
  await tell('You wait. It is astonishing how long a cup of tea takes when nobody is talking.', 'sen');
  await say(
    'kessler',
    'You do not like me. That is all right. You think that people should be told things.',
    'kessler',
  );
  await say(
    'kessler',
    'I played as well. I was in a final once, and a quarter of an hour before it somebody told me that my brother had been taken to hospital. He was a very honest man. I lost, eleven-two, eleven-one. On Monday my brother rang. It had been his appendix. He asked if I had won.',
    'kessler',
  );
  const v = await pick(
    [
      ['And if he had died?', null, 1],
      ['(Drink the tea.)', null, 0],
    ],
    CAM.office.wide,
  );
  if (v) {
    await tell('He thinks about it. He really does. It is the thing about him that frightens you most.', 'kessler');
    await say('kessler', 'Then I would have lost for a better reason.', 'kessler');
  } else
    await say(
      'kessler',
      'Now it is right. Do you taste it? Five minutes ago it would have burned you, and you would have said that it was the tea.',
      'kessler',
    );
  learn('timing', 0.5);
  if (w.knack.load) w.knack.load.k = Math.min(1, w.knack.load.k + 0.12);
  note(
    'Kessler',
    'Somebody once told him the truth a quarter of an hour before a final. He lost. His brother was well again on Monday.',
  );
}
async function behind() {
  await open(
    'hall',
    { sen: { x: 2.8, z: -10.8, turn: 0.2, do: 'behind', look: [0.5, 1, -2] } },
    { ...HALL, night: true, lamp: { r: 9, dark: 0.9 } },
    'sen',
    { near: 1.2 },
  );
  await tell(
    'Eleven chairs, and one of them has arms. From here the court is small and very clear, like something in a shop. You cannot hear anything. You see people open their mouths.',
  );
  await tell(
    'On the chair with the arms lies a sheet from the summer. Somebody has written notes on it, in a hand that does not lift the pen. "14: hits everything at once. Afraid of the pause. So was I. A. R."',
    'sen',
  );
  await tell('That is the old fourteen. You read it again. It would do for both of you.', 'sen');
  learn('timing', 0.4);
  note(
    'Behind the glass',
    'Anton Reyk was here in the summer. "14: hits everything at once. Afraid of the pause. So was I."',
  );
}

// ---- week two
async function monday2() {
  await day(
    0,
    'Monday',
    `October. There is a new number eleven. He is sixteen, and he has asked you where the salt is. ${
      w.truth['3eleven'] === 'now'
        ? 'The old one has sent you a card, from a wedding. "Thank you for the salt."'
        : 'You pass it to him, and you do not look at him while you do it.'
    }`,
  );
  await open(
    'hall',
    {
      kessler: { x: 0.9, z: -9.5, turn: -PI / 2, do: 'behind', look: 'sen' },
      sen: { x: -0.9, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'kessler' },
    },
    HALL,
    'kessler',
  );
  await say('kessler', 'I am going to throw a shuttle up. You will hit it when I say so.', 'kessler');
  move('kessler', { do: 'idle', look: [-0.9, 2.5, -9.5] });
  move('sen', { do: 'cheer', look: [0.9, 2.5, -9.5] });
  await tell(
    'He throws it up. You stand under it with your racket in the air. He does not say anything. It lands on your foot.',
    ['sen', 'kessler'],
  );
  move('kessler', { do: 'behind', look: 'sen' });
  move('sen', { do: 'hold', look: 'kessler' });
  await say('kessler', 'Again.', 'kessler');
  await tell('Again. It lands on your foot. After the ninth one you understand that he is not going to say it.', [
    'sen',
    'kessler',
  ]);
  await say(
    'kessler',
    'Wait. You have been in a hurry since you were born. Somebody was waiting for you in a car, I suppose. Nobody is waiting for you here.',
    'kessler',
  );
  await tell(
    'He puts two fingers against your knee, as you would test a door. "Down. Stay there. It is coming to you anyway. Let it. And only when you cannot bear it any longer, go."',
    'sen',
  );
  const k = await lesson('kessler', 'load', {
    stats: w.stats,
    moves: [...new Set([...w.moves, 'load'])],
    knack: { ...w.knack, load: { k: Math.max(0.3, w.knack.load?.k ?? 0) } },
    said: [
      'Too early. You were afraid that it might go away.',
      'You bent your knees, and then you did not trust them.',
      'Wait.',
      'You are waiting politely. Do not be polite. Wait.',
      'That was a jump with an apology in it.',
    ],
  });
  taught('load', 'kessler', 0.3 + 0.35 * k);
  learn('smash', 0.6);
  await open(
    'hall',
    {
      kessler: { x: 0.9, z: -9.5, turn: -PI / 2, do: 'behind', look: 'sen' },
      sen: { x: -0.9, z: -9.5, turn: PI / 2, do: 'worn', racket: true, look: 'kessler' },
      six: { x: 2.4, z: -10.7, turn: -1.1, do: 'shoulder', racket: true, look: 'sen' },
    },
    HALL,
    'kessler',
  );
  await say(
    'kessler',
    k > 0.7
      ? 'That one was heard in the kitchen. Thank you. That is what one pause weighs.'
      : 'It is ugly, and it is in time. In that order it can be mended.',
    'kessler',
  );
  await say('six', 'Mine is higher.~', 'six');
  const r = await play('six', 'practice', {
    target: 11,
    kind: 'academy',
    eye: beats({
      4: 'It comes down. Everything in you wants to go. Not yet. Not yet.',
      8: (a, b) =>
        a > b
          ? 'She steps back before you have even left the floor. Nobody has ever stepped back for you here.'
          : 'You go up together with the shuttle, and it has gone past. She was still standing there.',
    }),
  });
  await on('six', { do: r.won ? 'worn' : 'tired' }, { do: 'hold', racket: true });
  await tell(`${score(r)}.`);
  await remark('six');
  note(
    'The pause',
    'Kessler taught you to bend your knees under it and wait. "You have been in a hurry since you were born."',
  );
  await secret();
}
async function secret() {
  await open(
    'office',
    {
      kessler: spot('office', 'desk', { do: 'behind', look: 'sen' }),
      sen: spot('office', 'me', { do: 'idle', look: 'kessler' }),
    },
    { score: null },
    CAM.office.wide,
  );
  await say('kessler', 'You eat with number nine.', 'kessler');
  await say('sen', 'He has cake.');
  await say(
    'kessler',
    'I would like you to stop. I say it for your sake. He is very good for the others: he is quick, and he is kind, and everybody runs more when he is there. He will not get any better than he is. I need him until the snow comes, for the rest of you.',
    'kessler',
  );
  await tell(
    'He says it without lowering his voice. It is not a secret to him. It is a fact about the building, like the thickness of a wall.',
    'kessler',
  );
  await say('sen', 'Does he know that?');
  await say('kessler', 'He would run less.', 'kessler');
  const v = await pick(
    [
      ['Go and tell him.', 'He believes that he has a chance. After that he will not.', 1],
      ['(Say nothing.)', 'He is happy, and he runs for nothing. Now there are two who know it.', 0],
    ],
    CAM.office.wide,
  );
  reckon('3nine', v ? 'now' : 'after');
  await room(
    {
      nine: spot('locker', 'right', { do: 'lap', look: 'sen' }),
      sen: spot('locker', 'left', { do: 'lap', look: 'nine' }),
    },
    { night: true, score: 'night' },
    CAM.locker.bench,
  );
  if (v) {
    await say('sen', 'They are not going to keep you. You are here so that we run more.');
    await tell('He has a piece of cake in his hand. He looks at it for a while.', 'nine');
    await say('nine', 'I know. Since August.', 'nine');
    await say(
      'nine',
      'My mother cannot bake. She would not know which way round to hold a spoon. I buy this at the station. I thought, as long as I have got something that they want, nobody is going to say it.',
      'nine',
    );
    await tell(
      'He breaks it in two, in front of you this time. He holds the halves next to each other, and bites a bit off one, until they are the same.',
      CAM.locker.bench,
    );
    await say('nine', 'You are the first one who has said it. It is quite nice, in a horrible way.~', 'nine');
    like('nine', 3);
    note(
      'Number nine',
      'You told him that he is only there to make the others run. He has known it since August. He buys the cake at the station.',
    );
  } else {
    await tell(
      'He tells you what he is going to do in the spring, when he has a place in the first six. He has worked out what his mother will wear. Then he holds out his hand, turned so that you cannot see that yours is the bigger half.',
      'nine',
    );
    await tell('You eat it. It is very good.', 'sen');
    note(
      'Number nine',
      'Kessler needs him until the snow comes, so that the others run more. You did not tell him. You ate the cake.',
    );
  }
}
const HALE = [1.15, 1.4, 1.1, 1.95, 0.95, -0.95, 36], // Viktor, in front of the open locker
  WALL = [-0.3, 1.5, 2.4, -0.3, 0.95, -0.5, 40]; // at the foot of the wall
async function wednesday2() {
  await day(
    1,
    'Wednesday',
    "Visitors. Twice a year people from outside may come in and play. They are given a visitor's number, with a V in front of it.",
  );
  await open(
    'hall',
    {
      sam: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'cheer', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'sam' },
      kessler: glass({ x: 2.4, z: -12.4, do: 'study', look: 'sam' }),
    },
    HALL,
    'sam',
  );
  await say(
    'sam',
    'Arai! ARAI! Look at you! Why is it so quiet? Has somebody died? Do they know that this is a game?',
    'sam',
  );
  await tell(
    'It is the first time in seven weeks that anybody has said your name in this hall. Thirteen heads turn round. You feel as if somebody had switched on a lamp in your bedroom.',
    'sen',
  );
  const r = await play('sam', 'cup', {
    target: 15,
    kind: 'academy',
    eye: beats({
      5: 'He laughs when he misses. It echoes. Nobody knew that this hall has an echo.',
      9: 'You stand under it. You wait until you cannot bear it any longer, and then you wait once more.',
      13: (a, b) => (a > b ? ['sam', 'What do they FEED you?'] : ['sam', 'Come on, Arai! Smile! It is allowed!']),
    }),
  });
  if (!r.won) write('Samuel Boateng');
  await on('sam', { do: 'worn' }, { do: 'worn', racket: true });
  await tell(`${score(r)}.`);
  await open(
    'hall',
    {
      sam: { x: 0.2, z: -9.4, turn: -PI / 2, do: 'hug', look: 'sen' },
      sen: { x: -0.2, z: -9.4, turn: PI / 2, do: 'hug', look: 'sam' },
      kessler: glass({ x: 2.4, z: -12.4, do: 'behind', look: [1.6, 0, -11.2] }),
    },
    HALL,
    ['sen', 'sam'],
  );
  await tell('He puts both arms around you at the net. Kessler looks at his shoes until it is over.');
  await on('sam', { do: r.won ? 'worn' : 'tired' }, { do: 'worn', racket: true }, {}, 'sam');
  await say(
    'sam',
    'You are twice as good as in the spring, and half as much fun. Ring me if you want to get out. I have a brother with a van.',
    'sam',
  );
  // the one who was fourteen
  await room(
    {
      viktor: { x: 2.05, z: -0.95, turn: PI, do: 'knees', look: [2, 0.8, -1.45] },
      sen: { x: 0.35, z: -0.25, turn: 2.2, do: 'worn', racket: true, look: 'viktor' },
    },
    {},
    [1.5, 1.5, 2.6, 1.2, 1, -0.9, 38],
  );
  await tell(
    'In the changing room somebody is kneeling in front of locker fourteen. He has found the strokes on the inside of the door. He is counting them with his finger.',
  );
  await say('viktor', 'Seven. I did the seven. I thought that they would have painted over it.', HALE);
  await tell(
    'Viktor Hale. In the spring he left everything that he had on the court in the state championships, and had to be carried. In June they gave him a bed.',
    HALE,
  );
  await say('sen', 'You were fourteen.');
  move('viktor', { do: 'idle', look: 'sen', turn: -0.9 });
  await say(
    'viktor',
    'I was fourteen. You are the first one here who has not told me that it does not matter. I have asked for a match, against whoever has the bed. Do you mind?',
    'viktor',
  );
  const q = await play('viktor', 'cup', {
    target: 15,
    kind: 'academy',
    soft: 0.2,
    eye: beats({
      6: 'He plays as if somebody were holding a door shut from the other side.',
      12: (a, b) =>
        a > b
          ? 'Kessler has got up from his chair. He is not looking at you.'
          : 'Behind the glass Kessler takes the cap off his pen, and puts it on again.',
    }),
  });
  if (!q.won) write('Viktor Hale');
  await on('viktor', { do: 'worn' }, { do: q.won ? 'tired' : 'worn', racket: true });
  await tell(`${score(q)}.`);
  await say(
    'viktor',
    q.won
      ? 'Good. Then it was right. No. It was not right. But it was not wrong because of you.'
      : 'There. That was all. I only wanted to know if it was me or the bed.',
    'viktor',
  );
  await say('viktor', 'My name is Viktor. In case nobody asks.', 'viktor');
  like('viktor', 2);
  note(
    'The last fourteen',
    `He is called Viktor Hale. The seven strokes on your locker are his. You ${q.won ? 'beat' : 'lost to'} him, ${score(q)}.`,
  );
  // over the wall
  await open(
    'street',
    {
      nine: spot('street', 'step', { turn: -1, do: 'kneel', look: 'sen' }),
      sen: spot('street', 'me', { turn: 2, do: 'hold', racket: true, look: 'nine' }),
    },
    { night: true },
    WALL,
  );
  await tell(
    "Two strings have gone. Kessler's man comes for the rackets on Fridays. You play at ten. Number nine knows somebody who knows a place, and he is kneeling at the foot of the wall with his hands folded, like a step.",
  );
  await say(
    'nine',
    'I stay here. I will say that you are in the bath. If it takes long, I will say that you are very dirty.~',
    WALL,
  );
  const below = () =>
    open(
      'street',
      { nine: spot('street', 'step', { turn: -0.2, do: 'cross', look: [-0.5, 2.4, 2] }) },
      { night: true },
      [-0.5, 3, 1.4, 0.1, 1.05, -0.75, 38], // from the top of the wall
    );
  await below();
  await tell(
    'From the top of the wall you look down. He has pushed his hands up into his sleeves, and waves with an elbow.',
  );
  await rin(1);
  await below();
  await tell(
    'At four in the morning he is still standing there. He has frost in his hair. "I had to say it twice," says number nine.',
  );
}
async function friday2() {
  await day(
    2,
    'Friday',
    'You wake at half past five, and stand with your cheek against the wall. The light comes from the side. It is number three.',
  );
  await room(
    {
      six: { x: 0.7, z: -0.7, turn: -1.4, do: 'cross', look: 'sen' },
      sen: { x: -0.6, z: -0.5, turn: 1.5, do: 'idle', look: 'six' },
    },
    {},
    CAM.locker.wide,
  );
  await say('sen', 'Three? He beat me on Tuesday. He beats everybody.');
  await say('six', 'Yes. He beats everybody in the same way since August.', 'six');
  await open(
    'hall',
    {
      kessler: { x: 0.9, z: -9.8, turn: -PI / 2, do: 'behind', look: 'sen' },
      sen: { x: -0.9, z: -9.6, turn: PI / 2, do: 'hold', racket: true, look: 'kessler' },
    },
    HALL,
    'kessler',
  );
  await say(
    'kessler',
    'You are wondering. I do not send home the worst one, fourteen. I send home the one who is finished. It is not the same thing, and it is much harder to see.',
    'kessler',
  );
  await say('sen', 'And if you are wrong?');
  await say('kessler', 'Then I read about it in the newspaper. It has happened twice.', 'kessler');
  const r = await play('elias', 'trial', {
    target: 21,
    kind: 'academy',
    soft: 0.5,
    eye: beats({
      6: 'He is where it is coming down. But he has read the old timetable.',
      11: 'Behind the glass somebody has sat down in the chair with the arms. You do not look at the glass.',
      15: (a, b) =>
        a > b
          ? 'You wait. Elias waits as well. You see him understand it, and his feet leave a moment too early.'
          : 'You are in a hurry again. You can hear it: two steps too many before every smash.',
      19: (a, b) => (a > b ? ['elias', 'So that is what it is like from this side.'] : ['nine', 'Wait for it!']),
    }),
  });
  if (!r.won) write('Elias Stone');
  await open(
    'hall',
    {
      elias: { x: 0.9, z: -9.4, turn: -PI / 2, do: r.won ? 'tired' : 'worn', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: r.won ? 'worn' : 'tired', racket: true, look: 'elias' },
      anton: glass({ do: 'cross', look: 'sen' }),
    },
    HALL,
    ['sen', 'elias'],
  );
  await tell(`${score(r)}. Thirteen people are looking past you.`);
  await tell(
    `The man behind the glass has got up. You know his face from the wall over your bed, from every wall over every bed. Anton Reyk, the best in the world. He looks at your knees, and then at the clock, and goes.`,
    'anton',
  );
  await say(
    'elias',
    r.won
      ? 'I shall be number two for a while longer. But I shall sleep badly. Thank you, I think.'
      : 'You were better than I was for six points. It is a strange feeling. I did not dislike it.',
    'elias',
  );
  if (r.won) like('elias', 1);
  await room({ sen: ATDOOR('study') }, { night: true, hold: { pen: 'sen' } }, DOOR14);
  w.fridays = 7;
  await tell(
    'Number three has left his bed so tidy that it looks as if nobody had ever slept in it. You make a stroke. It is your seventh. That makes you as old as Viktor Hale.',
  );
  note(
    'The sheet',
    `"I do not send home the worst one. I send home the one who is finished." You ${r.won ? 'beat' : 'lost to'} number two, ${score(r)}, and Anton Reyk was behind the glass.`,
  );
}
async function saturday2() {
  await day(
    3,
    'Saturday',
    'One weekend in the month the gate stays open. Your telephone is lying on a table with your number on it, as if you had won it.',
  );
  await room(
    {
      nine: spot('locker', 'right', { do: 'lap', look: 'sen' }),
      sen: spot('locker', 'me', { turn: 1.4, do: 'pockets', look: 'nine' }),
    },
    {},
    CAM.locker.wide,
  );
  await say('sen', 'Are you not going home?');
  await say(
    'nine',
    w.sea
      ? 'It is a long way. And then I would have to describe the sea to her while she looks at my face.'
      : 'It is a long way. And somebody has to run about here, or they will all freeze.',
    'nine',
  );
  await saturday({
    cam: CAM.locker.wide,
    go: ['Take the train home.', 'You could be there at ten past six.'],
    line: [
      'Three hours. You have not told them that you are coming.',
      'At ten past six you are walking down your own street. The car is standing at the red light at the corner. In your pocket the telephone rings. You see her through the windscreen, with hers at her ear, looking straight ahead.',
    ],
    stay: ['Stay behind the wall.', 'The hall will be empty.', () => evening(2)],
  });
}

// ---- week three
async function monday3() {
  await day(
    0,
    'Monday',
    'December. It smells of snow, and it does not come. There are twelve of you now. For the last two weeks nobody new has arrived.',
  );
  await open(
    'hall',
    {
      dmitri: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'dmitri' },
      kessler: glass({ do: 'study', look: 'sen' }),
    },
    HALL,
    'dmitri',
  );
  await say(
    'dmitri',
    'I am here to see how one is made. In January I have to play one of you, for the place in the team. I would like to get used to the smell.~',
    'dmitri',
  );
  await tell(
    'Dmitri Orlov. He has never been in an academy. He learned it in a gymnasium with one lamp, from a dentist.',
    'dmitri',
  );
  const r = await play('dmitri', 'cup', {
    target: 15,
    kind: 'academy',
    eye: beats({
      4: 'He sends everything back. You smash, and he sends it back. It is like throwing stones into a pond.',
      8: 'You wait. He waits. Somewhere behind the glass Kessler stops writing.',
      12: (a, b) =>
        a > b
          ? 'You do not want to finish it any more. That is why it is finishing.'
          : ['dmitri', 'You wanted to finish it. I could see it.'],
    }),
  });
  if (!r.won) write('Dmitri Orlov');
  await on('dmitri', { do: r.won ? 'worn' : 'tired' }, { do: 'idle', racket: true });
  await tell(`${score(r)}.`);
  await say(
    'dmitri',
    r.won
      ? 'So it can be learned. That is bad news for me. Thank you for letting me know in December.'
      : 'You waited well. But you were waiting for me to make a mistake. I was only waiting.',
    'dmitri',
  );
  await say(
    'dmitri',
    'The boy with the nine. Who is he? He carried my bag, and he told me that I looked tired. In this place!',
    'dmitri',
  );
  note(
    'Dmitri Orlov',
    `He is playing for the place in January as well. You ${r.won ? 'beat' : 'lost to'} him, ${score(r)}.`,
  );
  await evening(1);
}
async function wednesday3() {
  await day(
    1,
    'Wednesday',
    'On Friday Anton Reyk is coming, officially. Somebody has polished the glass from both sides.',
  );
  await on('six', {}, { do: 'hold', racket: true }, {}, 'six');
  await say(
    'six',
    'Kessler has said that I should warm you up. For what, he has not said. He never says for what. Come.',
    'six',
  );
  const r = await play('six', 'trial', {
    target: 15,
    kind: 'academy',
    eye: beats({
      7: 'You go up, and she goes up. For a moment you are both waiting in the air, and one of you has to come down first.',
      12: (a, b) => (a > b ? ['six', 'Yes. Fine. FINE.'] : ['six', 'Not yet, fourteen. Not yet.']),
    }),
  });
  if (!r.won && !w.book.includes('Number six')) write('Number six');
  await on('six', { do: 'worn' }, { do: 'worn', racket: true });
  await tell(`${score(r)}.`);
  await say('six', 'On Friday it is not to eleven. They will tell you that it is to eleven. It is to the gate.', 'six');
  await open(
    'office',
    { sen: spot('office', 'me', { do: 'idle', look: [0.3, 0.85, -0.7] }) },
    { score: null },
    CAM.office.phone,
  );
  await tell(
    'Kessler has sent you to fetch the tape. It is lying on his desk. Next to it lies the sheet for Friday. He has not turned it over. He never forgets such things.',
  );
  await paper(
    [
      { text: 'Friday. Court one. To 11. The one who loses goes.', hand: 'print' },
      { text: '9', hand: 'print' },
      { text: '14', hand: 'print' },
    ],
    { kind: 'note' },
  );
  await rest(700);
  await tell('You put the tape back where it was, so that it looks as if you had not been here.', 'sen');
  await room(
    {
      nine: spot('locker', 'right', { do: 'talk', look: 'sen' }),
      sen: spot('locker', 'left', { do: 'lap', look: 'nine' }),
    },
    { night: true, score: null },
    CAM.locker.bench,
  );
  await say(
    'nine',
    'Everybody says that there will be two on Friday, on court one, in front of Reyk. Who do you think it is?',
    'nine',
  );
  await tell('He has cake. He has already broken it behind his back.', 'nine');
  const v = await pick(
    [
      ['"It is us."', 'He has asked you. He would have two days to get used to it.', 'now'],
      ['"Eat your cake."', 'He would hear it all the same, and be alone with it.', 'after'],
      ['"I do not know."', 'It is a lie. He sleeps tonight, and finds out on the court.', 'never'],
    ],
    CAM.locker.bench,
  );
  reckon('3friday', v);
  if (v === 'now') {
    await tell('He chews for a long time. It is quite a small piece.', 'nine');
    await say('nine', 'Then I have got two days. Good. I have to do some washing.', 'nine');
    await say(
      'nine',
      'You will not let me win, will you? Promise. I would see it. I always look at your knees.',
      'nine',
    );
    const p = await pick(
      [
        ['"I promise."', 'Then you have to play properly against him.', 1],
        ['(Say nothing.)', 'You are not sure that you will.', 0],
      ],
      CAM.locker.bench,
    );
    w.promised9 = !!p;
    await tell(
      p
        ? 'He holds out his hand, and there is poppy seed on it. You shake it.'
        : 'He looks at your knees, and then at you, and then he nods as if you had answered.',
      CAM.locker.bench,
    );
    like('nine', 2);
  } else if (v === 'after') {
    await tell(
      'He stops with his hand in the air. You can see how he works it out. He does it as he does everything, quickly, and with his whole face.',
      'nine',
    );
    await say('nine', 'Oh.', 'nine');
    await tell(
      'He gives you the cake. He forgets to turn his hand. You can see that yours is the bigger half. It has always been the bigger half.',
      'nine',
    );
  } else {
    await say('nine', 'I think that it is two and six. That would be a match! I shall sit at the front.', 'nine');
    await tell('He holds out his hand. You take the bigger half.', 'sen');
  }
  note(
    'Friday',
    {
      now: 'It is number nine and you, to eleven, and the one who loses goes. He asked, and you told him.',
      after: 'It is number nine and you, to eleven. He asked, and he read it in your face.',
      never: 'It is number nine and you, to eleven. He asked. You said that you did not know.',
    }[v],
  );
}
async function friday3() {
  const f = w.truth['3friday'];
  await day(
    2,
    'Friday',
    'It has begun to snow. Number nine against number fourteen, to eleven points. The one who loses goes home today, for good. In the chair with the arms, behind the glass, somebody is sitting.',
  );
  await open(
    'hall',
    {
      kessler: { x: 0, z: -10.9, turn: 0, do: 'behind', look: 'nine' },
      nine: { x: 1.1, z: -9.4, turn: PI + 0.5, do: 'hold', racket: true, look: 'kessler' },
      sen: { x: -1.1, z: -9.4, turn: PI - 0.5, do: 'hold', racket: true, look: 'kessler' },
      anton: { x: 3.4, z: -11.2, turn: -0.9, do: 'cross', look: 'sen' },
    },
    { ...HALL, score: null },
    'kessler',
  );
  await say('kessler', 'Nine. Fourteen. To eleven. Thank you.', 'kessler');
  move('nine', { look: 'sen', turn: -PI / 2 });
  await tell(
    f === 'never'
      ? 'He turns to you. He had been looking for number six. You see him go back in his head to Wednesday, to the bench, to the cake.'
      : 'He has washed his shirt. You can smell the soap across the net.',
    'nine',
  );
  await say(
    'nine',
    f === 'never'
      ? 'You could have said.'
      : f === 'after'
        ? 'I have slept quite well. That is odd, is it not?'
        : 'Do not look at the glass.',
    'nine',
  );
  let one = false;
  const a = await play('nine', 'trial.one', {
    target: 11,
    kind: 'academy',
    stop: ([x, y]) => Math.max(x, y) >= 8,
    soft: 0.2,
    skipped: [8, 7],
    said: {
      mine: ['Sorry.', 'In.', 'I am quick today.', 'I am so quick today.', '...'],
      theirs: ['Good.', 'That was good.', 'Again.', 'Yes.', '...'],
    },
    eye: ([x, y]) =>
      !one && Math.max(x, y) >= 4
        ? ((one = true), 'It is so quiet that you can hear his shoes, and the pen, and the snow.')
        : null,
  });
  await open(
    'hall',
    {
      nine: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'tired', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'worn', racket: true, look: 'nine' },
      anton: glass({ do: 'cross', look: 'sen' }),
    },
    { ...HALL, score: null },
    ['sen', 'nine'],
  );
  await tell(
    `${score(a)}. A minute, for water. He stands bent over at the net, so that the glass cannot see his face.`,
  );
  await say(
    'nine',
    w.sea
      ? 'I told her that there would be a party tonight. I do not know why. She asked if you can see the sea from there.'
      : 'I told my mother that there would be a prize today. I do not know why. She is going to ring at nine.',
    'nine',
  );
  await say('nine', 'I am all right. I am all right. Go and stand over there.', 'nine');
  const at = a.score.map(n => Math.min(8, n)),
    ahead = at[0] > at[1];
  const v = await pick(
    [
      [
        'Play to win.',
        `${ahead ? 'You are ahead.' : 'He is ahead.'} If you beat him, he goes home at four o'clock.`,
        1,
      ],
      [
        'Let him win.',
        w.promised9
          ? 'Then it is you who goes home. You promised him that you would not do it.'
          : 'Then it is you who goes home. Nobody would be able to prove it.',
        0,
      ],
    ],
    ['sen', 'nine'],
  );
  if (v) {
    const r = await play('nine', 'trial', {
      target: 11,
      from: at,
      kind: 'academy',
      soft: 0.3,
      skipped: [at[0], 11],
      said: { mine: ['...', 'Sorry.', '...'], theirs: ['Good.', '...', 'Good.'] },
      eye: beats({
        9: (x, y) =>
          x >= y
            ? 'You stand under it, with bent knees. He is running back already. He has always been quicker than you. It will not help him.'
            : 'He gets everything. You did not know that somebody could run like that for eleven points. You wait, and wait, and it has gone.',
        10: (x, y) =>
          x > y
            ? 'One point. He wipes his hand on the nine.'
            : 'One point. He is crying already, and he does not know which kind it is.',
      }),
    });
    w.fate.cost = r.won ? 'beat' : 'lost';
    await (r.won ? beat : lostIt)(r);
  } else {
    w.fate.cost = 'let';
    w.record.push({ id: 'nine', kind: 'trial', won: false, score: [at[0], 11], target: 11, week: w.week, ch: 3 });
    await letHim(at[0]);
  }
}
async function beat(r) {
  await open(
    'hall',
    {
      nine: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'worn', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'worn', racket: true, look: 'nine' },
      kessler: { x: 2.4, z: -10.8, turn: -1.1, do: 'behind', look: 'nine' },
      anton: glass({ x: 3.6, do: 'idle', look: 'sen' }),
    },
    { ...HALL, score: null },
    ['sen', 'nine'],
  );
  await tell(`${score(r)}. Nobody claps. It is not done here.`);
  await say(
    'nine',
    'That was the best one that you have ever hit. The last one. I heard it before I saw it. I am glad that it was that one.',
    'nine',
  );
  await say('kessler', 'Thank you, nine. There is a bus at four.', 'kessler');
  await tell(
    'Behind the glass Anton Reyk nods to you. It is a very small nod. It is how somebody at a bus stop nods when he sees that you have the same ticket.',
    'anton',
  );
  await gate(false);
  note('Friday', `You beat number nine, ${score(r)}, and he went home. His name was Emil Varga. It was on his bag.`);
}
async function lostIt(r) {
  await open(
    'hall',
    {
      nine: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'cheer', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'tired', racket: true, look: 'nine' },
      kessler: { x: 2.4, z: -10.8, turn: -1.1, do: 'behind', look: 'nine' },
      anton: glass({ x: 3.6, do: 'idle', look: 'sen' }),
    },
    { ...HALL, score: null },
    ['sen', 'nine'],
  );
  await tell(
    `${score(r)}. He has beaten you. He stands there with his racket in the air, in a hall in which nobody has ever lifted an arm. Then he sees your face, and takes it down again.`,
  );
  await say('nine', 'I am sorry. I am so sorry. I won! I am sorry.', 'nine');
  await say(
    'kessler',
    'That was very fine, nine. I have never seen you play like that. Would you fetch your bag, please? There is a bus at four.',
    'kessler',
  );
  await rest(900);
  await tell('He laughs. He thinks that it is a slip. He looks at you, so that you can laugh as well.', 'nine');
  move('nine', { do: 'idle' });
  await say('nine', 'But I won.', 'nine');
  await say(
    'kessler',
    'Yes. And I do not think that you will ever do it better. I would like you to go home on a good day. Fourteen lost, because he waited once too often. That can be trained.',
    'kessler',
  );
  await tell('He says it to be kind. That is what you will not get out of your head.', 'kessler');
  await gate(false);
  note(
    'Friday',
    `You lost to number nine, ${score(r)}, and Kessler sent him home, and kept you. His name was Emil Varga.`,
  );
}
async function letHim(n) {
  await open(
    'hall',
    { sen: { x: -0.4, z: -9.2, turn: 0.2, do: 'hold', racket: true, look: [0.2, 1.4, -4] } },
    { ...HALL, score: null },
    'sen',
    { near: 0.9 },
  );
  await tell(
    'It is not difficult. You play one out, by the width of a hand. You play one into the tape. You have become so good here that you can miss exactly where you like.',
  );
  await tell(
    `At ten you stand under a high one, with bent knees, and wait. You wait until it is too late. It drops behind you. ${NUM[n]}-eleven.`,
    'sen',
  );
  await open(
    'hall',
    {
      nine: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'nine' },
      kessler: { x: 2.4, z: -10.8, turn: -1.1, do: 'behind', look: 'sen' },
      anton: { x: -2.6, z: -10.6, turn: 1.1, do: 'pockets', look: 'sen' },
    },
    { ...HALL, score: null },
    ['sen', 'nine'],
  );
  await tell('He does not lift his arms. He is looking at your knees.', 'nine');
  await say(
    'nine',
    w.promised9 ? 'You promised.' : 'You do not jump like that. You have not jumped like that since October.',
    'nine',
  );
  await tell(
    'The door beside the glass opens. In all these months nobody has ever come through it. Anton Reyk walks across the court in his socks, with his shoes in his hand, and stops in front of you.',
    'anton',
  );
  await say(
    'anton',
    'The last one. I have played that shot as well. It was at a school party. My daughter was six.',
    'anton',
  );
  await say('anton', 'She noticed.', 'anton');
  await tell(
    'He goes out through the other door. It is snowing in. Kessler has not taken his eyes off you.',
    'kessler',
  );
  await say('kessler', 'You have given him something that he cannot keep. I will leave it to him.', 'kessler');
  await say('nine', 'I will get my bag.', 'nine');
  like('nine', -2);
  await gate(true);
  note(
    'Friday',
    'You let number nine win. He saw it, and Anton Reyk saw it, and he fetched his bag himself. His name was Emil Varga.',
  );
}
// The price: a label, and the bigger half.
async function gate(given) {
  await open(
    'street',
    {
      nine: spot('street', 'other', { turn: -1.2, do: 'shoulder', racket: true, look: 'sen' }),
      sen: spot('street', 'me', { turn: 1.5, do: 'idle', look: 'nine' }),
    },
    { snow: true, score: 'grief' },
    ['sen', 'nine'],
  );
  await tell(
    'Ten to four. The gate is open. It is snowing on his hair. The changing room has a window onto this road. There are ten people standing at it, and all of them are looking at something else.',
  );
  if (given) {
    await say('nine', 'I would rather have lost, you know. If you beat me, I am somebody who lost to you.', 'nine');
    await say('nine', 'What am I now?', 'nine');
  } else if (!knewNine()) {
    await say('nine', 'I could have done it, could I not? In the spring. If I had had until the spring.', 'nine');
    const v = await pick(
      [
        ['"No. Kessler told me in October."', 'It is late for that. But he has asked you.', 'now'],
        ['"Yes."', 'It is not true. He is going home anyway.', 'never'],
      ],
      ['sen', 'nine'],
    );
    reckon('3nine', v === 'now' ? 'after' : 'never');
    if (v === 'now')
      (await tell('He stands there with his mouth a little open. Snow falls into it.', 'nine'),
        await say('nine', 'October. Then all that running was for you.', 'nine'));
    else
      (await say('nine', 'I thought so.', 'nine'),
        await tell('He is a very bad liar, and he can see that you are a good one.', 'nine'));
  } else {
    await say(
      'nine',
      'You said it to me in October. Nobody else did. They have all wished me good luck, every Friday.',
      'nine',
    );
    await say('nine', 'It was better to know what I was running for. I ran more. Tell him that.', 'nine');
  }
  await tell('The bus is coming. It has its lamps on. He holds out his hand, and then he remembers, and laughs.', [
    'sen',
    'nine',
  ]);
  await say('nine', 'I was going to tell you what I am called. At the end.', 'nine');
  await tell(
    'But the driver has opened the door, and is waving, and he runs. He has always been quick. You see the bag on his back, and on it a label, the plastic kind that is made for children.',
    'nine',
  );
  await paper(
    [
      { text: 'EMIL VARGA', hand: 'print' },
      { text: 'If found, please send home.', hand: 'print' },
    ],
    { kind: 'note' },
  );
  await rest(1600);
  await room({ sen: ATDOOR('idle') }, { night: true }, DOOR14);
  await tell(
    'In locker fourteen, on top of your clean shirts, there is a sock. In it is a piece of cake. It has been broken in two, and he has put in the bigger half.',
  );
  await rest(900);
  await room(
    { sen: spot('locker', 'right', { do: 'study', look: [0.4, 0.8, 0.2] }) },
    { night: true, hold: { book: 'sen' } },
    CAM.locker.bench,
  );
  await tell("You sit down on the bench with Coach's book, and write: Emil Varga. You write it out in full.");
  write('Emil Varga');
  if (w.sixty) {
    await room(
      {
        six: spot('locker', 'other', { do: 'study', look: 'sen' }),
        sen: spot('locker', 'left', { turn: 1, do: 'study', look: 'six' }),
      },
      { night: true },
      CAM.locker.wide,
    );
    await say('six', 'I missed him at the gate. I was not quick enough. How do you spell it?', 'six');
    await tell('You spell it for her. She blows on it until it is dry.', 'six');
  }
}
async function saturday3() {
  await day(
    3,
    'Saturday',
    'It has snowed all night. The gate is open for the weekend. There is one line of footprints on the road, going away from here, and it is almost full.',
  );
  await room(
    {
      kessler: spot('locker', 'other', { do: 'behind', look: 'sen' }),
      sen: spot('locker', 'me', { do: 'idle', look: 'kessler' }),
    },
    {},
    CAM.locker.wide,
  );
  await say(
    'kessler',
    'The selection is in two weeks. One place. Your name is on the list. I have written "Arai" on it. They insist on names.',
    'kessler',
  );
  await say(
    'kessler',
    {
      beat: 'You waited. Three times, at nine and at ten. I counted. I do not often see that.',
      lost: 'You are asking yourself why it was him and not you. Go on asking. It is good for the footwork.',
      let: 'Do not ever do that to anybody again. I do not say that as a director.',
    }[w.fate.cost],
    'kessler',
  );
  await tell(
    'On the bench where you always sit there is a boy of fifteen with a new shirt. There is a nine on it. It still has the folds from the packet. He asks you if this seat is free.',
    'sen',
  );
  note('The selection', 'It is in two weeks, for one place. There is a new number nine. He is fifteen.');
  await saturday({
    cam: 'sen',
    go: ['Take the train home.', 'It rings at ten past six.'],
    line: 'Three hours of white. You take the cake out of its sock, and look at it, and put it back. At every station people get on who have names, and shout them.',
    stay: ['Stay behind the wall.', 'Somebody should show the boy where the salt is.', () => evening(1)],
  });
  await tell(
    'It is late. Nothing is wrong with your strings. You go over the wall alone. It is much higher without a step.',
    null,
  );
  await rin(2);
}

const N = () => (w.book ?? []).length;
export const castle = {
  weeks: [
    [monday1, wednesday1, friday1],
    [monday2, wednesday2, friday2, saturday2],
    [monday3, wednesday3, friday3, saturday3],
  ],
  next: [
    () =>
      'October. Seven weeks are a long time here. Number two gives you three. Somebody will have to teach you the one thing that you have never been able to do, which is nothing.',
    () =>
      'December. Fewer beds, and the same sheet every Friday. When the snow comes, Kessler will not need number nine any more.',
    () =>
      'January. The selection: one place. You will be playing under your own name again. You will have to get used to it.',
  ],
  stand: () => [
    [
      'The Academy',
      `Number fourteen. ${NUM[w.fridays ?? 0] ?? w.fridays} ${w.fridays === 1 ? 'stroke' : 'strokes'} on the inside of the door.`,
    ],
    [
      "Coach's book",
      N() ? `${NUM[N()] ?? N()} ${N() === 1 ? 'name' : 'names'}. The last one is ${w.book.at(-1)}.` : 'Still empty.',
    ],
  ],
  people: () => [
    ['nine', w.fate.cost ? 'was called Emil Varga' : 'shares his food'],
    ['six', w.sixty ? 'writes down the names' : 'is never last'],
    ['mum', 'rings at ten past six'],
  ],
  row: () => [
    'Number nine',
    w.fate.cost === 'let'
      ? 'You gave him something that he could not keep.'
      : w.fate.cost === 'lost'
        ? 'He beat you, and he was sent home for it.'
        : 'You beat him, and then you learned what he was called.',
  ],
};
