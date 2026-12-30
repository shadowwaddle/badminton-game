// Small things that every week of chapter 4 uses, and what there is to do on a free day at home.
import { w, say, tell, open, move, inCar, atTable, ui, sound, paper, pick, two, PI } from './kit.js';
import { play, learn, like, note, clue, knows, mine } from './year.js';
import { spot, CAM } from './places.names.js';
import { remark } from './growth.js';
export const CAR = CAM.car.both,
  KITCHEN = CAM.home.wide;
export const LEAN = [-0.05, 0.758, -1.1, 0.12]; // where Tomas's photo stands in a train
export const L = PI / 2,
  R = -PI / 2;
export const f = () => w.fate;
export const res = r => `${r.score[0]}-${r.score[1]}.`;
// Told between points, each of them once: [[(a, b, won) => true, words], ...]
export const seen = rows => {
  const done = new Set();
  return ([a, b], won, g) => {
    const i = rows.findIndex((r, n) => r && !done.has(n) && r[0](a, b, won, g));
    if (i < 0) return null;
    done.add(i);
    return typeof rows[i][1] === 'function' ? rows[i][1](a, b) : rows[i][1];
  };
};
export const at = n => (a, b) => Math.max(a, b) === n;
export const you = n => (a, b, won) => won && a === n;
export const them = n => (a, b, won) => !won && b === n;
export const spun = (a, b, won, g) =>
  won && /Spinning/.test(g?.last?.name ?? '') && g.last.player === g.players[0].index;
// They shake hands at the net: both upright, near enough that the hands meet.
export const clasp = id => {
  move('sen', { x: -0.4, z: -9.5, turn: PI / 2, do: 'shake', racket: true, look: id });
  move(id, { x: 0.4, z: -9.5, turn: -PI / 2, do: 'shake', racket: true, look: 'sen' });
};
// Two people in some other hall, face to face
export const pair = (id, me = {}, him = {}, more = {}, cam, camMore) =>
  open(
    'hall',
    {
      sen: { x: -0.75, z: -9.6, turn: L - 0.1, do: 'hold', racket: true, look: id, ...me },
      [id]: { x: 0.75, z: -9.5, turn: R + 0.1, do: 'hold', racket: true, look: 'sen', ...him },
    },
    { bare: true, kind: 'national', crowd: 0.5, ...more },
    cam ?? ['sen', id],
    camMore,
  );
export const after = (id, r, more) =>
  pair(id, { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'worn' }, more);
export const both = (rain = true) => (
  ui.rain(rain, { wipers: rain }),
  {
    mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
    coat: inCar('coat', -0.38, { do: 'lap', look: 'mum' }),
  }
);
export const dry = () => (ui.rain(false), ui.glow(), sound.quiet());
// How it is going: cups won and lost since the chapter began
export const form = () => {
  const l = mine('cup', 'tie', 'trial'),
    won = l.filter(r => r.won).length;
  return { won, lost: l.length - won, good: won * 2 > l.length || (won * 2 === l.length && !!l.at(-1)?.won) };
};
export const close = () => (f().rin ?? 0) >= 2; // Rin has let him in
export const joOff = () => f().jo === 'off';
export const hurt = () => f().knee === 'silent'; // Priya will never play again

// ---- Sundays
// The old hall, the old street. scene() for free(): where you are before you choose.
export async function sunday(slot) {
  await open(
    'home',
    {
      coat: { x: 159.6, z: -1.2, turn: 0.5, do: 'pockets', look: [160.45, 1.2, -0.05] },
      dad: atTable(0.45, { do: 'study', look: [160.4, 0.8, 0.42] }),
    },
    { night: !!slot, day: !slot },
    KITCHEN,
  );
  return slot
    ? 'It gets dark. The last train back is at ten to ten.'
    : 'A Sunday at home. Your room has an ironing board in it now. Everybody says that it is only for the moment.';
}
const lampscene = (more = {}) =>
  open(
    'care',
    {
      coat: spot('care', 'ladder', { do: 'lamp', look: [-0.05, 2.1, 0.1], ...more }),
      coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
    },
    { ladder: true, hold: { lamp: 'coat' } },
    CAM.care.ladder,
  );
async function ladder() {
  await lampscene();
  await tell(
    f().selected === false
      ? 'You have brought the small ladder, the one that folds. The nurse at the door does not ask for your name any more. She says, "That one. Again."'
      : 'You have brought the old ladder. You have never had to give your name here. Nobody asks a man with a ladder what he wants.',
  );
  await say('coach', 'You are the one who does the lamps.', 'coach');
  await say('coat', 'Yes.', 'coat');
  if (w.truth['4lamp'])
    await say(
      'coach',
      w.truth['4lamp'] === 'now'
        ? 'You came through the snow once. The ladder had a short leg. I held it.'
        : 'You were late once. I had moved my chair out of the way. I waited until five.',
      'coach',
    );
  await say(
    'coach',
    'Do not stand on the top step. People who stand on the top step are found in the morning.',
    'coach',
  );
  await tell(
    'There is nothing wrong with the lamp. You turn it out, and you turn it in again. It is a way of being in the room.',
    CAM.care.up,
  );
  if (knows('fourth')) {
    await say('coach', 'One. Look them in the eye. Two. Never say it hurts. Three. Never walk off.', 'coach');
    await tell(
      'She counts them on her fingers, to the lamp. At the fourth finger she stops, and looks at it, and closes her hand around it.',
      'coach',
    );
    await say('coat', 'I know the fourth.', 'coat');
    await say('coach', 'Then you know more than is good for you. Is it in?', 'coach');
    await tell('You say that it is in. She means the lamp.', 'coat');
  } else {
    await say(
      'coach',
      'I had a hall with forty lamps. And four rules. The children had to say them with the broom in their hand. One, look them in the eye. Two, never say it hurts. Three, never walk off.',
      'coach',
    );
    await tell('You hold on to the lamp. It is still warm.', CAM.care.up);
    await say('coach', 'Four. Bad news waits until the last point.', 'coach');
    clue('fourth', 'Coach said it to the man who does the lamps.');
    await say('coat', 'Is that a good rule?', 'coat');
    await tell('She thinks about it honestly, as you do when a workman asks you something.', 'coach');
    await say('coach', 'I painted over it. So I must have known something.', 'coach');
  }
  sound.clunk();
  await tell('The light goes on. She claps, twice, politely.', CAM.care.ladder);
  learn('control', 0.3);
  like('coach', 1);
  note('Coach', 'She likes the man who does the lamps. He never stands on the top step.');
}
async function logbook(slot) {
  await open(
    'home',
    { dad: atTable(0.45, { do: 'study', look: [160.4, 0.8, 0.42] }), coat: atTable(-0.45, { look: 'dad' }) },
    { day: !slot },
    KITCHEN,
  );
  await tell(
    'The tax office wants seven years. Dad has kept all of them. They stand on the kitchen floor in shoe boxes, one for each year, like a small town.',
  );
  await say(
    'dad',
    'Every trip I ever made. From, to, how much. You could write a novel. A very boring one, with a lot of airports.~',
    'dad',
  );
  await tell(
    'Thin green books, all the same. You do the adding up. In the oldest one his writing is young. He still made a loop on the sevens.',
    'coat',
  );
  await paper(
    [
      { text: '7.40  Station to Mill Lane. Paid.', hand: 'print' },
      { text: '8.55  Harbour to Station. Paid.', hand: 'print' },
      { text: '9.30  Hospital to the National Hall, and back.', hand: 'print' },
      { text: 'Not paid.', hand: 'print' },
    ],
    { kind: 'log' },
  );
  await tell(
    'It is the only trip in the book without a sum. After it there is nothing more for that day. And nothing for the day after.',
    'coat',
  );
  const v = await pick(
    [
      ['Who was this?', 'You know the date. You have it in your wallet.', 1],
      ['(Turn the page.)', 'He is humming.', 0],
    ],
    ['dad', 'coat'],
  );
  clue('fare', 'You added up his old books, and one line had no sum.');
  if (v) {
    await say('coat', 'Hospital to the National Hall. This one never paid.', 'coat');
    await tell('He takes off his glasses, and cleans them, and they were clean.', 'dad');
    await say('dad', 'No. That one is still running.', 'dad');
    await tell('He waits, to see if you will laugh. Then he puts the book at the very bottom of the box.', KITCHEN);
  } else {
    await tell(
      'When you look up, he has stopped humming. He is looking at the book in your hands as if you were holding a glass too close to the edge.',
      'dad',
    );
    await say('dad', 'That year does not count, for the tax.', 'dad');
  }
  note(
    'Dad',
    'One trip in more than thirty years was never paid. Hospital to the National Hall, half past nine, and back.',
  );
}
async function kitchen() {
  await open(
    'home',
    {
      mum: { ...spot('home', 'sink'), do: 'idle', look: 'coat' },
      coat: { x: 159.8, z: -1, turn: 1.6, do: 'pockets', look: 'mum' },
    },
    { night: true },
    KITCHEN,
  );
  if (f().deal === 'refused') {
    await tell(
      'There is a noise in the kitchen at night. A short one, like a bird. Then again. You know it. You have made it a hundred thousand times.',
      'coat',
    );
    await tell('Rubber soles, on a clean floor.', null);
    await say('coat', 'What are you doing?', 'coat');
    await say('mum', 'The floor.', 'mum');
    await tell(
      'She has her old shoes on. The laces are thirty years old, and one of them has just broken in her hand. Four corners, the table in the middle.',
      'mum',
    );
    await say('mum', 'Quieter. That is what she always said. Your feet are talking.', 'mum');
    await tell('You take off your own laces, and give her one.', ['mum', 'coat']);
    learn('footwork', 0.5);
    note('Mum', 'She has put on her old shoes. For the kitchen floor, at night. One lace is yours.');
  } else {
    await tell(
      'There are lighter squares on the wall of the corridor, where your school medals used to hang. She has polished around them.',
      'coat',
    );
    await say('coat', 'Where are they?', 'coat');
    await say('mum', 'In a box. It is a good box.', 'mum');
    await say('coat', 'Why?', 'coat');
    await say('mum', 'They belong to a boy who did not know anything. I wanted to keep them clean.', 'mum');
    await tell('She gives you a plate to dry. You dry it. It is not a conversation, but there is a plate in it.~', [
      'mum',
      'coat',
    ]);
    learn('timing', 0.3);
    note('Mum', 'Your old medals are in a box. "They belong to a boy who did not know anything."');
  }
  like('mum', 1);
}
async function nicocard() {
  await open(
    'locker',
    {
      nico: spot('locker', 'right', { do: 'lap', look: 'coat' }),
      coat: spot('locker', 'me', { x: -0.9, do: 'pockets', look: 'nico' }),
    },
    { white: true, hold: { card: [0.05, 0.47, -0.55, 0.2] } },
    CAM.locker.wide,
  );
  await tell(
    'The national hall, on a Sunday. Nico trains on Sundays. He says that it is quieter. He has put his bag down with the sharp edge along the bench.',
  );
  await say(
    'nico',
    f().duel2 === 'lost'
      ? 'If you have come to lose again, I have eaten.'
      : 'If you have come to win again, you will have to wait. I am having a birthday.',
    'nico',
  );
  await tell(
    'There is a card standing on the bench, between the tape and the water. It is a picture of the sea.',
    'nico',
  );
  await say(
    'nico',
    'Twenty-one. He writes one every year. He does not ring. He says that on the telephone people say things.',
    'nico',
  );
  await paper(
    [
      { text: 'Twenty-one.', hand: 'marco' },
      { text: 'Now you may lose your hair. We will go to the sea.', hand: 'marco' },
      { text: 'After.', hand: 'marco' },
      { text: 'M. Vale', hand: 'marco' },
    ],
    { kind: 'card' },
  );
  await say(
    'nico',
    'After the season. It says the same thing every year. I have eleven of them. I have not been to the sea.',
    'nico',
  );
  if (knows('hand')) {
    await tell(
      'You have looked at that word so often that you could draw it. You give the card back with two fingers.',
      'coat',
    );
  } else {
    await tell(
      'The A leans, as if it were walking into the wind. There is a paper in your wallet with one word on it that does the same.',
      'coat',
    );
    await tell('You do not take it out. You do not have to. You have looked at it every night since the snow.', 'coat');
    clue('hand', "A birthday card from Nico's father. The same word, and the same A.");
  }
  const v = await pick(
    [
      ['Go this year. Do not wait for the season.', 'It is as much as you can say without saying it.', 1],
      ['It is a nice card.', 'You say nothing about the word. It is a nice card.', 0],
    ],
    ['nico', 'coat'],
  );
  if (v)
    (await say('nico', 'He has a cough. He says it is the coat.', 'nico'),
      await tell(
        'He puts the card back exactly where it was, and turns it a little, so that the sea is straight.',
        'nico',
      ),
      await say('nico', 'After the finals. I will ask him after the finals.', 'nico'),
      like('nico', 1));
  else await say('nico', 'It is. He has a good hand. People always say so.', 'nico');
  note('Nico', 'His father writes one card a year. There is a word in it that you know.');
}
async function josroom() {
  if (joOff()) {
    await open(
      'home',
      { coat: atTable(-0.45, { do: 'study' }) },
      { night: true, hold: { phone: 'coat' } },
      CAM.home.table,
    );
    await tell(
      'You are looking for a photo for the federation. The newest film on your telephone is two years old. It is four seconds long. Snow, a red light, and somebody breathing.',
    );
    await say('jo', 'Say it once more. I was not...', null);
    await tell('Then it stops. You have never known what you were supposed to say once more.', 'coat');
    await tell('You play it again. You tell yourself that it is for the photo.', 'coat');
    note('Jo', 'Four seconds of snow. You have not deleted it.');
    return;
  }
  await open(
    'home',
    { jo: atTable(0.45, { do: 'study', look: [160.4, 0.8, 0.42] }), coat: atTable(-0.45, { look: 'jo' }) },
    { night: true, hold: { phone: 'jo' } },
    KITCHEN,
  );
  await tell('Jo has covered your kitchen table with small pieces of your life. Each of them has a number on it.');
  await say(
    'jo',
    'It is called "Eleven Minutes". You are in nine of them. In the other two I am looking for you.',
    'jo',
  );
  if (f().jo === 'same') {
    await say(
      'jo',
      'I have the thing you said in the snow. "You did right." I listen to it when I cannot sleep. It does not help.',
      'jo',
    );
    await say('coat', 'Are you going to use it?', 'coat');
    await say('jo', 'I do not know yet. I would tell you. That is the difference between us, I think.', 'jo');
  } else {
    await say(
      'jo',
      'I am going to ask you something, and you say it now. Is there anything that I am not allowed to use?',
      'jo',
    );
    await tell(
      'She has the pen in her hand. The word on the back of your own hand washed off two years ago. You still look at the place.',
      'coat',
    );
    await say('coat', 'No.', 'coat');
    await say('jo', 'That is either very brave or you have forgotten what I have.~', 'jo');
  }
  learn('timing', 0.4);
  like('jo', 1);
  note('Jo', '"Eleven Minutes", her first film. You are in nine of them.');
}
async function priyanow() {
  if (hurt()) {
    await open(
      'hall',
      {
        priya: { x: 0.9, z: -9.6, turn: -0.5, do: 'study', look: [0.6, 1, -8.8] },
        nico: { x: 2.6, z: -9, turn: -1.4, do: 'worn', racket: true, look: 'priya' },
        coat: { x: -2.8, z: -10.8, turn: 1.2, do: 'pockets', look: 'priya' },
      },
      { bare: true, kind: 'academy', night: true },
      [-0.6, 1.6, -5.4, 0.9, 1.2, -9.8, 42],
    );
    await tell(
      "Priya stands by the side of Nico's court, on her good leg, with a board on her arm. She says one word, and he plays a different match.",
    );
    await say('priya', 'Again. He does not hold it for the shuttle. He holds it for you. So do not look.', 'priya');
    await tell(
      'You taught her that. You taught her that on the steps at Riverside, with an orange juice in your hand.',
      'coat',
    );
    move('priya', { look: 'coat', turn: -1.4 });
    await tell(
      'She sees you. She looks at you exactly as long as it takes to turn over a page. Then she turns over the page.',
      'priya',
    );
    note('Priya', 'She coaches Nico now. The page she turned over had your name at the top.');
    learn('timing', 0.3);
    return;
  }
  await open(
    'hall',
    {
      priya: { x: 1, z: -9, turn: PI - 0.4, do: 'worn', racket: true, look: [0.4, 0.6, -10.6] },
      coat: { x: -3.4, z: -11, turn: 1, do: 'pockets', look: 'priya' },
    },
    { bare: true, kind: 'club', night: true },
    [-1.6, 1.6, -5.6, 0, 1.2, -10, 44],
  );
  await tell(
    'You hear her before you see her. One shuttle against a wall, very fast, two hundred, two hundred and one. A hall under a church, on a Sunday. She has a whole knee, and no sponsor.',
  );
  await tell('She counts out loud. At two hundred and twelve she sees you in the door. She misses.', 'priya');
  const v = await pick(
    [
      ['Priya.', 'It has been three years.', 1],
      ['(Pick up the shuttle.)', 'It has rolled up to your shoe.', 0],
    ],
    ['coat', 'priya'],
  );
  if (v)
    await tell(
      'She waits. You had a sentence. You have had it since you were seventeen. It turns out to be two sentences, and then a page, and you do not know where it begins.',
      'priya',
    );
  else
    await tell(
      'You throw it to her. She catches it without looking at her hand, because she is looking at you.',
      'priya',
    );
  await tell('Then she turns back to the wall. "One," she says.', ['coat', 'priya']);
  await tell('It is not a word to you. But she could have waited until you were gone.', 'coat');
  note('Priya', 'She plays against a wall, under a church. She did not speak to you. She did not stop, either.');
}
async function oldhall() {
  await two('femi', { do: 'pockets', racket: false }, { do: 'cheer' }, {}, 'femi');
  await say('femi', 'BRO. You are on a CUP. I bought a cup, and it was you.', 'femi');
  await tell(
    'The old hall at Riverside. On Sundays anybody may play. Femi bakes bread now, and still says sorry after every smash.',
    ['sen', 'femi'],
  );
  await say(
    'femi',
    'There is somebody here who has asked for you. She has been here since nine. She has eaten all of my rolls.',
    'femi',
  );
  const r = await play('salt', 'open', { target: 11, crowd: 0.1 });
  await two('salt', { do: r.won ? 'worn' : 'tired' }, { do: 'hold', racket: true });
  await tell(res(r));
  await say(
    'salt',
    r.won
      ? 'I came to see if you had turned into the poster. You have not. You still look at the door.'
      : 'Left. In the end it is always left. I will drive home now. It is nine hours.',
    'salt',
  );
  await remark('salt');
  learn('footwork', 0.3);
  note(
    'The old hall',
    `Sunday, Riverside. ${r.won ? 'You beat' : 'You lost to'} Ingrid Dahl, ${r.score[0]}-${r.score[1]}. The door still sticks.`,
  );
}
async function shop() {
  await open(
    'shop',
    {
      rin: spot('shop', 'rin', { do: 'study', look: [0.2, 1, -0.5] }),
      coat: spot('shop', 'me', { do: 'pockets', look: 'rin' }),
    },
    { night: true },
    CAM.shop.wide,
  );
  sound.train();
  await tell(
    'One in the morning. The reels of string tremble when the train goes over, and then they are quiet again.',
  );
  await say('rin', close() ? 'You have a key.' : 'It is open. It is always open. It is a character flaw.~', 'rin');
  await say('coat', close() ? 'I like it when you open.' : 'I need two by Friday. Thirty-one pounds.', 'coat');
  await tell(
    'She has your racket on the machine. She presses the strings with her thumb, and looks at you, and not at the strings.',
    'rin',
  );
  await say(
    'rin',
    'Twenty-one, when I met you. Twenty-four and a half. Twenty-nine. You think that you are getting better. You are getting louder.',
    'rin',
  );
  await say('coat', 'I win with it.', 'coat');
  await say(
    'rin',
    'Yes. That is when it goes. I told you what it sounds like, just before. It is very clean. People love it.',
    'rin',
  );
  if (close()) {
    await tell(
      'She puts her coat round your shoulders without getting up. You have given it back four times. It is always in your bag again.',
      ['rin', 'coat'],
    );
    await tell(
      'The glass with the chip is yours now. At three she writes your number on a label. 31. She writes it very small.',
      CAM.shop.counter,
    );
  } else {
    await tell(
      'She pours a second glass of tea, and puts it on your side of the counter, and goes on working as if somebody else had done it.',
      CAM.shop.counter,
    );
    await tell('You had planned to stay for five minutes. It gets light under the arches at six.', 'coat');
  }
  learn('control', 0.3);
  like('rin', 1);
  note('Rin', '"You are getting louder." Thirty-one pounds. She wrote it very small.');
}
// What there is to do on a free day at home. Each of them once.
export const HOME4 = [
  {
    id: 'c4.lamp',
    t: 'The man with the ladder',
    s: 'Coach has a lamp that flickers. Sometimes you make it flicker.',
    edge: 'On the way to the train you pass the home. In a window on the first floor a lamp goes on and off, and on and off.',
    passed: 'a lamp that went on and off on the first floor',
    go: ladder,
  },
  {
    id: 'c4.log',
    t: 'The shoe boxes',
    s: 'Dad has to do his taxes. He is afraid of the boxes.',
    edge: 'Dad has closed the shoe boxes again. One green book is lying on top, the oldest one, and he has put a cup on it.',
    passed: 'a green book under a cup',
    go: logbook,
  },
  {
    id: 'c4.card',
    t: 'Nico, on a Sunday',
    s: 'He trains when nobody is there. It is his birthday.',
    edge: 'On the platform you see Nico, with his bag, and a card in his hand. He is holding it away from the rain.',
    passed: 'a picture of the sea',
    go: nicocard,
  },
  {
    id: 'c4.kitchen',
    t: 'Mum, late',
    s: 'There is a light under the kitchen door.',
    if: () => !!w.fate.deal,
    edge: 'There was a light under the kitchen door. You were already in your coat.',
    passed: 'a light under the kitchen door',
    go: kitchen,
  },
  { id: 'c4.jo', go: josroom },
  {
    id: 'c4.priya',
    t: 'Priya',
    s: 'You know where she is on Sundays. You have always known.',
    edge: 'Somewhere under a street that you cross every Sunday, somebody is counting to two hundred.',
    passed: 'somebody who was counting',
    go: priyanow,
  },
  {
    id: 'c4.hall',
    t: 'The old hall',
    s: 'Riverside, open court. Somebody has asked for you.',
    edge: 'The lights of the old hall are on. You can hear Femi saying sorry.',
    passed: 'somebody saying sorry in the old hall',
    go: oldhall,
  },
  {
    id: 'c4.shop',
    t: 'A light under the railway',
    s: 'It is late, and Rin is still working.',
    if: slot => slot > 0,
    edge: 'From the train you see the arches. There is one light on. It is gone before you can say which one.',
    passed: 'one light under the railway',
    go: shop,
  },
];
// some of the words hang on what has happened
export const home4 = () =>
  HOME4.map(v => ({
    ...v,
    ...(v.id === 'c4.jo' &&
      (joOff()
        ? {
            t: 'Four seconds of film',
            s: 'It is the newest one you have. It is two years old.',
            edge: 'Your telephone says that its memory is full, and asks if it may delete the oldest film.',
            passed: 'four seconds of snow',
          }
        : {
            t: 'Jo, at the kitchen table',
            s: 'She is cutting a film. You are in it.',
            edge: 'Through the window you see Jo, holding a strip of paper against the light. It says SEN, and a number.',
            passed: 'your name on a strip of paper',
          })),
    ...(v.id === 'c4.priya' &&
      hurt() && {
        edge: 'The hall where Nico trains has a glass door. Behind it a chair stands next to the court, and a second one, for a leg.',
        passed: 'two chairs for one person',
      }),
  }));
export const goHome = [
  'Sleep',
  'Your legs have been abroad.',
  async () => {
    await open(
      'home',
      { dad: atTable(0.45, { look: 'coat' }), coat: atTable(-0.45, { look: 'dad' }) },
      { night: true },
      KITCHEN,
    );
    await say('dad', 'Eat something. You look like a man who has been living on small soaps.', 'dad');
    await tell(
      'You eat three plates. You sleep next to the ironing board for eleven hours, and nobody wakes you.',
      'coat',
    );
    w.tired = 0;
    note('Home', 'Three plates, eleven hours.');
  },
];
