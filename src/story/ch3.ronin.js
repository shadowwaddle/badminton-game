// Alone: Harbour Hall. No club, no coach, no names. Money on a table, a board with chalk marks, and a room above a fish shop.
// What you know: Tomas tells his children every evening that he has won, and they know that it is not true. The weapon: running in behind your own smash, from Mags. The price: a clean board, or the wrong knee.
import { w, say, tell, open, day, move, paper, sound, sfx, pick, rest, two, lesson, PI } from './kit.js';
import { play, learn, taught, like, note, reckon, did, any, NUM } from './year.js';
import { free } from './free.js';
import { spot, CAM } from './places.names.js';
import { remark, closer } from './growth.js';
import { rin } from './ch3.night.js';
import { score, beats, write, court, saturday, home } from './ch3.roads.js';

const HALL = { kind: 'club', bare: true },
  on = (id, me, them, more, cam, camMore) => two(id, me, them, { ...HALL, night: true, ...more }, cam, camMore);
const bench = (who, { hold: h, ...more } = {}, cam = CAM.locker.wide) =>
  open('locker', who, { night: true, ...more, hold: { ...(who.tomas && { photo: LEANS }), ...h } }, cam);
// the photo of his two: against the foot of the bench, looking at him; or turned round, looking at the lockers
const LEANS = [0.86, 0, -0.33, -0.12],
  TURNED = [0.86, 0, -0.4, Math.PI - 0.12],
  ATPHOTO = [0.7, 0.62, 1.05, 0.72, 0.36, -0.4, 36];
// Money. There is never much of it, and it is never quite gone.
function cash(by) {
  w.purse = (w.purse ?? 90) + by;
  if (w.purse >= 5) return false;
  w.purse = 5;
  return true;
}
const pay = async (r, n) => {
  const broke = cash(r.won ? n : -n);
  await tell(
    r.won
      ? `${n} dollars. ${any(['They are warm, and they smell of fish.', 'Mostly in coins. It takes some time to count.', 'Nobody shakes your hand. Somebody nods.'])}`
      : broke
        ? 'You turn out your pockets on the table. There is a five left, and somebody pushes it back to you with one finger.'
        : `You put ${n} dollars on the table. A hand takes them away before you have let go of them.`,
    null,
  );
};
// Before every match he looks at them, as Tomas has taught him. Whoever looks well has an easier evening.
async function look(what, rows, cam) {
  await tell(what, cam);
  const v = await pick(rows, cam);
  if (v) learn('timing', 0.15);
  w.read = (w.read ?? 0) + (v ? 1 : 0);
  return v ? 0.45 : 0;
}

// ---- week one
async function monday1() {
  w.purse = 90;
  w.board = 41;
  await day(
    1,
    'Monday',
    'A night train, and a morning train, and then you walk until you can smell it. You have a bag, two rackets, and ninety dollars from the summer.',
  );
  await open(
    'hall',
    {
      tomas: { x: -1.9, z: -9.2, turn: 1.2, do: 'cross', look: 'sen' },
      quill: { x: 3.4, z: -9.3, turn: -0.9, do: 'study', look: [1, 1, -8] },
      sen: { x: 0.1, z: -8.8, turn: -1.9, do: 'hold', racket: true, look: [-5.3, 1.6, -12.3] },
      silvio: { x: 1.9, z: -9.2, turn: -1.2, do: 'shoulder', racket: true, look: 'sen' },
    },
    { ...HALL, night: true, crowd: 0.25 },
    [0.4, 1.5, -5, 0.2, 1.2, -11, 46],
  );
  await tell(
    "Harbour Hall used to be a store for rope. The lines on the floor have been painted with ship's paint. There is a table with a cash box on it, and nobody asks you what you are called.",
  );
  await tell(
    'Next to the door hangs a board. MAGS, it says, and after that forty-one marks in chalk, in bundles of five. There is no other name on it.',
  );
  move('sen', { look: 'tomas' });
  await say('tomas', 'So you can read.', 'tomas');
  await tell('It is the thin man with the limp. He gave you the piece of paper after the state final.', 'tomas');
  await say('sen', 'Why did you give it to me?');
  await say('tomas', 'Somebody gave it to me when I was twenty. I was angry with him for eleven years.~', 'tomas');
  await say(
    'tomas',
    'It is quite simple. You put money on the table. Somebody puts the same money next to it. Then you play, and then there is only one of you who still has any. The one in the good scarf is Silvio. He is going to ask you if you are tired from the journey.',
    'tomas',
  );
  move('sen', { look: 'silvio', turn: 2.1 });
  await say('silvio', 'You must be tired from the journey.', 'silvio');
  await tell('He has a cigarette behind his ear. It has gone soft with age.', 'silvio');
  const r = await play('silvio', 'cup', {
    target: 11,
    kind: 'club',
    crowd: 0.3,
    eye: beats({
      3: 'He does not run. He stands in the middle like a man in his own kitchen, and you do the running for both of you.',
      7: ['tomas', 'He looks where he is not going to hit it! Every time!'],
      10: (a, b) =>
        a > b
          ? 'Somebody at the table says a word that you do not know, and pushes a coin across.'
          : 'He takes the cigarette from behind his ear, looks at it, and puts it back.',
    }),
  });
  if (!r.won) write('Silvio');
  await on('silvio', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'worn' : 'hips', racket: true }, { crowd: 0.2 });
  await tell(`${score(r)}.`);
  await pay(r, 20);
  await say(
    'silvio',
    r.won ? 'He is not tired. Somebody ought to have told me that he is not tired.' : 'You see? The journey.',
    'silvio',
  );
  await bench(
    {
      tomas: spot('locker', 'right', { do: 'lap', look: [0.05, 0.6, 0.1] }),
      coat: spot('locker', 'left', { do: 'lap', look: 'tomas' }),
    },
    {},
    CAM.locker.bench,
  );
  await tell(
    'You may sleep in the changing room, if you do not say that you are sleeping there. Tomas shows you how. The bag under your head. The shoes in the bag. Your feet towards the door.',
  );
  await tell(
    'Then he takes a photo out of his jacket, and leans it against the foot of the bench, where he will see it when he wakes up. A girl with a gap in her teeth, and a small boy who is holding a fish as if it might explode.',
    ATPHOTO,
  );
  await say('tomas', 'Ada is eight. Pim is five. They think that this is a hotel.', 'tomas');
  await tell(
    'At seven he goes out to the telephone. You can hear him through the wall. "Papa has won," he says. He did not play today.',
    'coat',
  );
  note(
    'Harbour Hall',
    `${r.won ? 'You won' : 'You lost'} your first twenty dollars. Nobody has beaten Mags since the spring. You sleep in the changing room, with your feet towards the door.`,
  );
}
async function wednesday1() {
  await day(
    2,
    'Wednesday',
    'Your back hurts in the shape of a bench. On Wednesdays the ships are paid, and the table is fuller.',
  );
  await open(
    'hall',
    {
      tomas: { x: -0.8, z: -8.3, turn: 1.7, do: 'cross', look: 'bruno' },
      sen: { x: -1.9, z: -9, turn: 1.5, do: 'hold', racket: true, look: 'bruno' },
      bruno: { x: 1.7, z: -9.1, turn: 0.1, do: 'hips', racket: true, look: [3, 1.2, -8] },
    },
    { ...HALL, night: true, crowd: 0.4 },
    ['sen', 'tomas'],
  );
  await say(
    'tomas',
    'You look at rackets. Everybody who comes from a school looks at rackets. A racket tells you what somebody would like to be. Look at the shoes. Look at the hands. Look at what he does when he thinks that it does not count.',
    'tomas',
  );
  const soft = await look(
    'Bruno Falk. He unloads ships. He is warming up with somebody. He hits six smashes, all of them so hard that the table shakes. After the sixth one he laughs loudly, puts his hands on his hips, and looks at the exit.',
    [
      ['He is strong.', 'Stay out of the way.', 0],
      ['He is out of breath.', 'After six. Make him hit forty.', 1],
      ['He wants to go home.', 'Be quick.', 0],
    ],
    'bruno',
  );
  await say(
    'tomas',
    soft
      ? 'Yes. That is worth more than your backhand. Go on.'
      : 'He is out of breath. After six. People laugh when they need air. But you will notice it by yourself.',
    'tomas',
  );
  const r = await play('bruno', 'cup', {
    target: 15,
    kind: 'club',
    crowd: 0.45,
    soft,
    eye: beats({
      4: 'It is like standing in front of a door that somebody keeps kicking in.',
      8: (a, b) =>
        soft
          ? 'You send everything back to him, high and long. He is laughing more and more.'
          : 'He is laughing. Now you hear it, too: he is laughing in order to breathe.',
      13: (a, b) => (a > b ? ['bruno', 'Wait. WAIT. My shoe.'] : ['bruno', 'Pay the man!']),
    }),
  });
  if (!r.won) write('Bruno Falk');
  await on('bruno', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'hips', racket: true }, { crowd: 0.35 });
  await tell(`${score(r)}.`);
  await pay(r, 25);
  await say(
    'bruno',
    r.won
      ? 'I like you. I do not want to. Next time I am going to break something of yours.'
      : 'You hit me like a letter, son. Hit me like a bill.',
    'bruno',
  );
  note(
    'Reading',
    'Tomas says that you should not look at rackets. "Look at what he does when he thinks that it does not count."',
  );
  await evening(1);
}
async function friday1() {
  await day(
    3,
    'Friday',
    'The table has been moved nearer to the court. A woman of fifty-two in rubber boots is sitting on a crate, and is changing her shoes.',
  );
  await on('mags', {}, { do: 'hold', racket: true }, { crowd: 0.4 }, 'mags');
  await tell(
    'She sells fish. She has been up since three. She has not lost since the spring, and there are no more than two people in here who will still bet against her, and one of them is drunk.',
  );
  await say('mags', 'You are the boy who sleeps next door and thinks that nobody knows. Have you eaten?', 'mags');
  await say('sen', 'Yes.');
  await say('mags', 'No, you have not. To fifteen. Try not to fall over.', 'mags');
  const r = await play('mags', 'cup', {
    target: 15,
    kind: 'club',
    crowd: 0.5,
    soft: -0.1,
    eye: beats({
      3: 'You smash. It is a good one. She gets her racket to it, and it comes back over the net, short, and small, and slow. You look at it. She has already walked in behind it.',
      7: ['mags', 'Do not stand there. It is not a painting.'],
      11: (a, b) =>
        a > b
          ? 'You are winning with your legs. She is winning with hers, but she takes only half as many steps.'
          : 'She smashes, softly, and runs in after it. Whatever you do, she is standing there already, like the next person in a queue.',
    }),
  });
  await on('mags', { do: r.won ? 'worn' : 'tired' }, { do: 'worn', racket: true }, { crowd: 0.4 });
  await tell(`${score(r)}.`);
  await pay(r, 30);
  if (r.won) {
    w.board = 0;
    w.wiped = true;
    sfx.crowd('won', 0.5, true);
    await tell(
      'Somebody takes a cloth, goes to the board, and wipes away forty-one marks. It takes him some time. Nobody knows where to look.',
      'mags',
    );
    await say(
      'mags',
      'Well. The spring is over. You did that with your legs, love. You will not always have those. Come on Monday, at four, to the market. In the morning.',
      'mags',
    );
  } else {
    write('Mags Doyle');
    w.board++;
    await say(
      'mags',
      'You hit it, and then you stand there and look at it. Like a man who has hung up a picture.~',
      'mags',
    );
    await open(
      'hall',
      {
        mags: { x: -5.3, z: -11.3, turn: PI, do: 'reach', look: [-5.3, 1.6, -12.3] },
        sen: { x: -3.4, z: -10.3, turn: -1.9, do: 'worn', racket: true, look: 'mags' },
      },
      { ...HALL, night: true, crowd: 0.4, hold: { chalk: 'mags' } },
      ['mags', 'sen'],
    );
    await tell(
      'She goes to the board and makes a mark. It is number forty-two. She makes it neatly, as if she were writing an address.',
    );
    await on('mags', { do: 'worn' }, { do: 'hold', racket: true }, { crowd: 0.4 }, 'mags');
    await say(
      'mags',
      'Behind every big one there is a small one. Everybody forgets the small one. If you want to know how it is done, I am at the market at four. In the morning.',
      'mags',
    );
  }
  await tell(
    'She gives you something wrapped in newspaper. It is a fish. It is wrapped in Nico Vale, page eleven, in the shirt of the national team.',
    ['sen', 'mags'],
  );
  note(
    'Mags Doyle',
    r.won
      ? 'You beat her, and somebody wiped forty-one marks off the board. She said that you had done it with your legs.'
      : 'She is fifty-two, and she beat you from the net. "You hit it, and then you stand there and look at it."',
  );
}

// ---- the evenings by the water
const LIST = [
  {
    id: 'ro.ella',
    must: () => w.week > 1 && !did('ro.told'),
    if: () => !did('ro.told'),
    t: 'The telephone in the corridor',
    s: 'It is ringing. It is five to seven, and Tomas is under the shower.',
    edge: 'The telephone in the corridor rings, and Tomas runs to it with wet hair. "Papa has won," he says.',
    passed: 'a telephone that rang at five to seven',
    go: ella,
  },
  {
    id: 'ro.silvio',
    t: 'Silvio, on the quay',
    s: 'He has taken the cigarette down from behind his ear, and is holding it.',
    edge: 'On the quay somebody is holding a cigarette that is not burning.',
    passed: 'a cigarette that was not burning',
    go: cigarette,
  },
  {
    id: 'ro.market',
    t: 'Carry crates for Mags',
    s: 'Twelve dollars, and you may keep one eye shut.',
    edge: 'At four in the morning somebody is dragging crates over cobblestones, alone, and is singing something rude.',
    passed: 'somebody singing, at four in the morning',
    go: market,
  },
  {
    id: 'ro.card',
    t: 'Write a postcard',
    s: 'She wanted to know where you are. Not how it was. Only where.',
    edge: 'In the station there is a stand with postcards. All of them show the same ship.',
    passed: 'a postcard with a ship on it, not sent',
    go: postcard,
  },
  {
    id: 'ro.crane',
    t: 'Bruno, in the crane',
    s: 'He has asked you if you are afraid of heights. He did not wait for the answer.',
    edge: 'High up over the harbour there is a small light in a crane, and in it somebody is eating a sandwich.',
    passed: 'a light in a crane',
    go: crane,
  },
  {
    id: 'ro.soup',
    if: () => w.week > 1 && !w.fate.cost,
    t: 'The man in grey would like to buy you some soup',
    s: 'He has never spoken to you. He knows what kind you like.',
    edge: 'In the bar by the harbour the man in grey is sitting in front of two plates of soup.',
    passed: 'a plate of soup, in front of an empty chair',
    go: soup,
  },
  court(() => ['silvio', 'bruno', 'tomas'], HALL, 'For nothing. They hate that, and they do it every night.'),
];
async function evening(slots) {
  await free({
    slots,
    list: LIST,
    cam: [0.2, 1.5, -4.8, 0.2, 1.2, -11, 46],
    home:
      w.week > 1
        ? ['Go up to your room', 'It is above the fish. You get used to it. It gets used to you.', sleep]
        : ['A bed for a night', "The Seamen's Home. Fifteen dollars, and a window.", sleep],
    scene: async slot => {
      await open(
        'hall',
        {
          sen: { x: 0, z: -8.9, turn: 1.6, do: 'hold', racket: true, look: 'silvio' },
          silvio: { x: 1.9, z: -9.2, turn: -1.4, do: 'shoulder', racket: true, look: 'sen' },
          bruno: { x: -2.2, z: -9.3, turn: 0.9, do: 'cross', look: [0.6, 1, -7] },
        },
        { ...HALL, night: true, crowd: slot ? -1 : 0.15 },
        [0.2, 1.5, -4.8, 0.2, 1.2, -11, 46],
      );
      return slot
        ? 'They have locked up the cash box. The ones who are still here have nowhere else to be, or do not want to say where.'
        : any([
            'The hall, after the last match. You can hear the water under the floor.',
            "Six o'clock. Outside a ship is saying something, very low, to another ship.",
            'The lamps swing a little when the big ones come in. So the lines swing as well.',
          ]);
    },
  });
}
async function sleep() {
  if (w.week < 2) cash(-15);
  w.tired = 0;
  note(
    'A bed',
    w.week > 1
      ? 'You slept above the fish shop, until Mags banged on the ceiling with a broom.'
      : 'Fifteen dollars, a bed and a window. You looked out of it for a while, because it was included.',
  );
}
async function ella() {
  w.done['ro.told'] = w.day + 1;
  await bench(
    { coat: spot('locker', 'door', { do: 'phone', look: [0.2, 1, 0.6] }) },
    { hold: { phone: 'coat' } },
    'coat',
  );
  await tell('You pick it up, because nobody else does. Somebody is breathing, close to the telephone.', 'coat');
  await tell('"Is that the hall?" says a girl. "This is Ada. Has he lost?"', 'coat');
  await say('coat', 'Who?', 'coat');
  await tell(
    '"Papa. He always says that he has won. But we can read. Mama shows us on the computer. He has lost eleven times since the holidays." In the background a small boy is asking if it is Papa. "Do not tell him that we know," says Ada. "He is so happy when he tells it."',
    'coat',
    { near: 0.9 },
  );
  await bench(
    {
      tomas: spot('locker', 'other', { do: 'worn', look: 'coat' }),
      coat: spot('locker', 'me', { do: 'idle', look: 'tomas' }),
    },
    {},
    CAM.locker.wide,
  );
  await say('tomas', 'Was that for me?', 'tomas');
  const v = await pick(
    [
      ['"Ada. They know it when you lose."', 'She asked you not to tell him. He would have to stop pretending.', 1],
      ['"Wrong number."', 'He is about to ring them up and be happy. They will let him.', 0],
    ],
    CAM.locker.wide,
  );
  reckon('3ella', v ? 'now' : 'never');
  if (v) {
    await say('coat', 'They can read. Their mother shows it to them.', 'coat');
    await tell('He stands there with wet hair. He looks at the photo, as if one of the two had moved.', 'tomas');
    await say('tomas', 'All eleven?', 'tomas');
    await say('coat', 'She has counted.', 'coat');
    await tell(
      'He laughs. It takes a while until you can see what kind of laughing it is. Then he goes out to the telephone. You can hear him through the wall. "Papa," he says, and then nothing for a long time. "Papa has lost," he says.',
      'tomas',
    );
    like('tomas', 3);
    note(
      'Tomas',
      'His children know that he loses. You told him. That evening, for the first time, he said it to them himself.',
    );
  } else {
    await tell(
      'At seven you hear him through the wall. "Eleven-four," he says. "He cried!" You lie on the bench, and know how quiet it is at the other end.',
      'coat',
    );
    like('tomas', 1);
    note(
      'Tomas',
      'He tells his children every evening that he has won. They know that it is not true, and you know that they know.',
    );
  }
}
async function cigarette() {
  await open(
    'street',
    {
      silvio: spot('street', 'lamp', { turn: 1, do: 'idle', look: 'coat' }),
      coat: spot('street', 'other', { turn: -1.6, do: 'pockets', look: 'silvio' }),
    },
    { night: true },
    ['silvio', 'coat'],
  );
  await say('coat', 'Why do you never light it?', 'coat');
  await say(
    'silvio',
    'My wife wanted me to stop. Every day. I said: after the season. I was still a real player then. We had long seasons.',
    'silvio',
  );
  await tell('A ship goes past. You can only see it by the lights that it covers up.', 'coat');
  await say(
    'silvio',
    'I stopped on the day after the funeral. This is the one that I would have smoked that evening.',
    'silvio',
  );
  await tell('He puts it back behind his ear. He finds the place without looking.', 'silvio');
  await say('silvio', 'It is very good for the backhand. You keep your head still.~', 'silvio');
  learn('control', 0.5);
  like('silvio', 2);
  note(
    'Silvio',
    'He promised his wife that he would stop after the season. The cigarette behind his ear is the one that he did not smoke that evening.',
  );
}
async function market() {
  await open(
    'street',
    {
      mags: spot('street', 'step', { turn: -1, do: 'hips', look: 'coat' }),
      coat: spot('street', 'me', { turn: 2, do: 'both', look: 'mags' }),
    },
    { night: true, rain: true, hold: { parcel: 'coat' } },
    ATSHOP,
  );
  await tell(
    'Four in the morning. The cobblestones are wet, and there is ice on them, and guts. You carry forty crates. After the tenth you take shorter steps. After the twentieth you have stopped slipping.',
  );
  await say(
    'mags',
    'Look at that. That is how I learned to walk to the net. Short steps, and never look at your feet, they get shy.',
    'mags',
  );
  cash(12);
  learn('footwork', 0.5);
  learn('stamina', 0.3);
  like('mags', 2);
  note('The market', 'Forty crates over wet cobblestones. Twelve dollars, and shorter steps.');
}
async function postcard() {
  await open(
    'station',
    { coat: spot('station', 'left', { do: 'study', look: [-0.35, 0.8, 0.2] }) },
    { night: true },
    CAM.station.bench,
  );
  await tell(
    'There is a ship on it. You have written the address, and now you have four lines, and she only wants one word.',
  );
  const v = await pick(
    [
      ['HARBOUR HALL.', 'Only where.', 'where'],
      ['HARBOUR HALL. It is loud here. Nobody waits outside.', null, 'more'],
      ['HARBOUR HALL. I eat.', 'It is what she would ask.', 'eat'],
    ],
    'coat',
  );
  w.post = v;
  await paper(
    [
      {
        text: {
          where: 'Harbour Hall.',
          more: 'Harbour Hall. It is loud here. Nobody waits outside.',
          eat: 'Harbour Hall. I eat.',
        }[v],
        hand: 'sen',
      },
    ],
    { kind: 'card' },
  );
  await tell(
    'The stamp costs more than the card. From then on you send one from every place where you have slept.',
    'coat',
  );
  like('mum', 1);
  w.tired = Math.max(0, w.tired - 1);
  note('Mum', 'You send her a postcard from every place where you sleep. She asked for where, and not for how it was.');
}
async function crane() {
  await open(
    'hotel',
    {
      bruno: spot('hotel', 'stand', { z: -1, turn: -1.2, do: 'pockets', look: 'coat' }),
      coat: spot('hotel', 'window', { x: 0.3, turn: 1.2, do: 'idle', look: 'bruno' }),
    },
    { night: true, place: 'The cabin of a crane, at night' },
    CAM.hotel.window,
  );
  await tell(
    'Forty metres. The cabin is as big as a cupboard, and from here you see all of it: the hall, the market, the last train, the city with its thousand lamps, and how small the road is on which you came.',
  );
  await say(
    'bruno',
    'I was in the junior team, you know. For the whole country. Nobody believes me. I have a jacket.',
    'bruno',
  );
  await say('coat', 'What happened?', 'coat');
  await say(
    'bruno',
    'Nothing. That is what nobody tells you. You wait for the day on which it is over, and it does not come. One day you are just a man with a jacket.',
    'bruno',
  );
  await tell(
    'He lets you pull the lever. Somewhere below, nine tonnes go up into the dark as if they had been waiting for you.',
    CAM.hotel.window,
  );
  learn('smash', 0.4);
  learn('timing', 0.2);
  like('bruno', 2);
  note('Bruno', 'He was in the junior team once. "You wait for the day on which it is over, and it does not come."');
}
async function soup() {
  await open(
    'station',
    {
      quill: spot('station', 'right', { do: 'lap', look: 'coat' }),
      coat: spot('station', 'left', { do: 'lap', look: 'quill' }),
    },
    { night: true },
    CAM.station.bench,
  );
  await tell(
    'He has had it put into two paper cups, because the bar is too loud for him. He is all in grey, and very clean. He has a pencil, and it is always sharp.',
  );
  await say(
    'quill',
    'I do not bet. People think that I bet. I find it exciting to know how something is going to end.',
    'quill',
  );
  await say('coat', 'How do you know it?', 'coat');
  await say(
    'quill',
    'I find out what people need. It is never very much. You would be surprised. A tooth. A winter coat for a child. You are rather expensive, because you do not know it yet.',
    'quill',
  );
  await tell('The soup is good. It is exactly the kind that you like. You put it down.', 'coat');
  learn('timing', 0.3);
  w.soup = true;
  note('The man in grey', '"I find out what people need. It is never very much."');
}

// ---- week two
async function monday2() {
  await day(
    0,
    'Monday',
    'October. Four in the morning, the fish market. A crate, a lamp, and a net that is really a net.',
  );
  await open(
    'hall',
    {
      mags: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'mags' },
    },
    { ...HALL, night: true, lamp: { x: 0, z: -9.4, r: 6, dark: 0.95 } },
    'mags',
  );
  await say('mags', 'I have twenty minutes before the hotels come. Hit me one. As hard as you like.', 'mags');
  await tell(
    'You hit her one. It is very hard. She holds her racket in its way, no more than that, and it drops over the net, small and lazy.',
    ['sen', 'mags'],
  );
  await say('mags', 'Where are you?', 'mags');
  await say('sen', 'Here.');
  await say('mags', 'Yes. Still. And where is it?', 'mags');
  await tell('It is lying on the floor, on your side, two metres in front of your feet.', 'sen');
  await say(
    'mags',
    'The harder you hit it, the shorter it comes back. It has to. Nobody has arms for anything else. So you know where it is going before I do. Why are you standing there and waiting for me to tell you?',
    'mags',
  );
  const k = await lesson('mags', 'rush', {
    stats: w.stats,
    moves: [...new Set([...w.moves, 'rush'])],
    knack: { ...w.knack, rush: { k: Math.max(0.3, w.knack.rush?.k ?? 0) } },
    said: [
      'You looked at it. It was nice. Run.',
      'Hit, and go! Not hit, look, go!',
      'I could have sold a crab in that time.',
      'Short steps! It is a net, not a train!',
      'You were still at the back, love.',
    ],
  });
  taught('rush', 'mags', 0.3 + 0.35 * k);
  learn('speed', 0.4);
  learn('footwork', 0.3);
  const r = await play('mags', 'practice', {
    target: 11,
    kind: 'club',
    lamp: { r: 13 },
    eye: beats({
      4: 'You smash, and you go. You do not see where it lands. You are already there when it comes back.',
      9: (a, b) => (a > b ? ['mags', 'You came in! He came in!'] : ['mags', 'And there I am again.']),
    }),
  });
  await on('mags', { do: 'worn' }, { do: r.won ? 'worn' : 'hips', racket: true });
  await tell(`${score(r)}. It is getting light. The first cooks are standing at the door with their arms crossed.`);
  await closer('mags', ['sen', 'mags']);
  await say(
    'mags',
    'You smell like my husband, and he has been dead for six years. There is a room above the shop. Three hundred a month. You pay when you can. I write it down.',
    'mags',
  );
  await tell('She writes it on the wall, next to the price of cod.', 'mags');
  w.rent = true;
  note(
    'The small one',
    'Mags showed you how to run in behind your own smash. "The harder you hit it, the shorter it comes back." You have a room above the fish shop now, for three hundred a month, when you can.',
  );
  await evening(1);
}
async function wednesday2() {
  await day(
    1,
    'Wednesday',
    'There is somebody new at the table. He is selling one of his rackets, to have something to put down.',
  );
  await on('viktor', {}, { do: 'hold', racket: true }, { crowd: 0.35 }, 'viktor');
  await tell(
    'Viktor Hale. In the spring he left everything that he had on the court in the state championships, and had to be carried.',
  );
  await say(
    'viktor',
    'In June the Academy gave me a bed. In August they gave it to somebody else. I have told my parents that I am still there. They send the parcels there.',
    'viktor',
  );
  const soft = await look(
    'You look at him as Tomas has taught you. New shoes. The laces have been tied twice. When he thinks that nobody is looking, he wipes his palm on his shirt, before every serve, and not after it.',
    [
      ['He is afraid of the serve.', 'Make it a long evening.', 1],
      ['His shoes are too big.', 'Make him turn.', 0],
      ['He has got money again.', 'Let him attack.', 0],
    ],
    'viktor',
  );
  const r = await play('viktor', 'cup', {
    target: 15,
    kind: 'club',
    crowd: 0.4,
    soft,
    eye: beats({
      5: 'He plays as if somebody were holding a door shut from the other side.',
      8: 'You smash, and you run. He gets it back, just, and looks up, and you are standing in front of his face.',
      13: (a, b) => (a > b ? 'He wipes his palm on his shirt. He wipes it again.' : ['viktor', 'Come ON!']),
    }),
  });
  if (!r.won) write('Viktor Hale');
  await on('viktor', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'worn', racket: true }, { crowd: 0.3 });
  await tell(`${score(r)}.`);
  await pay(r, 25);
  if (r.won) {
    const v = await pick(
      [
        ['Buy his racket back for him.', 'It costs twenty of the twenty-five that you have just won from him.', 1],
        ['(Put the money away.)', 'It is yours. He will have to play with the only one that he has left.', 0],
      ],
      ['sen', 'viktor'],
    );
    w.viktor3 = v;
    if (v)
      (cash(-20),
        await tell(
          "You put it on his bag, and he does not say thank you. He says his parents' address, very quickly, like somebody who is practising.",
          'viktor',
        ),
        like('viktor', 3));
    else await tell('It is his last twenty-five. You can tell from how carefully he has folded it.', 'viktor');
  } else await say('viktor', 'I am going to ring them tomorrow. Now that I have won one. Tomorrow.', 'viktor');
  note(
    'Viktor Hale',
    `The Academy sent him home in August. He has not told his parents. You ${r.won ? 'beat him' : 'lost to him'}, ${score(r)}.`,
  );
  await tell(
    'In the last rally two of your strings went. There is somebody under the railway, says Silvio, who works at night, because then nobody talks to her.',
    null,
  );
  await rin(1);
}
async function friday2() {
  await day(
    2,
    'Friday',
    'The big night of the autumn. Eight people, one pot, and the winner takes it. Two hundred dollars. Tomas has polished his shoes.',
  );
  await bench(
    {
      tomas: spot('locker', 'right', { do: 'head', look: [0.4, 0.3, 0.2] }),
      coat: spot('locker', 'left', { do: 'lap', look: 'tomas' }),
    },
    {},
    CAM.locker.bench,
  );
  await tell(
    'He is winding a bandage around his knee. It is the left one. The left one is the bad one, everybody knows that. The right one is what he has lived on for eleven years.',
  );
  await say(
    'tomas',
    'Two hundred is the heating until March. If you get as far as me tonight, do not be nice.',
    'tomas',
  );
  const soft = await look(
    'First you have Silvio. He is limping a little, for the table. He limps on the right when he comes in, and on the left when he goes to the bar.',
    [
      ['He is ill.', 'Play short, and be kind.', 0],
      ['He wants me to play short.', 'So play long.', 1],
      ['He is drunk.', 'Just keep it in.', 0],
    ],
    'tomas',
  );
  const a = await play('silvio', 'cup', {
    target: 15,
    kind: 'club',
    crowd: 0.5,
    soft: soft + 0.1,
    eye: beats({
      6: (x, y) =>
        soft
          ? 'You play long. After three rallies the limp has gone.'
          : 'You play short, to be kind. The limp has gone.',
      11: 'He puts one over the net like a man who is posting a letter. This time you are already standing at the letterbox.',
    }),
  });
  if (!a.won) write('Silvio');
  await on('silvio', { do: a.won ? 'worn' : 'tired' }, { do: a.won ? 'worn' : 'hips', racket: true }, { crowd: 0.45 });
  await tell(`${score(a)}.`);
  await say(
    'silvio',
    a.won ? 'You have become a very unpleasant young man. Bravo.' : 'It comes and goes, the leg. It is the sea air.',
    'silvio',
  );
  if (!a.won) return void (await watchTomas());
  await open(
    'hall',
    {
      tomas: { x: 0.9, z: -9.3, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'tomas' },
      quill: { x: 3.2, z: -9.4, turn: -1.4, do: 'study', look: 'tomas' },
    },
    { ...HALL, night: true, crowd: 0.55 },
    ['sen', 'tomas'],
  );
  await tell(
    'And then there are two of you, and two hundred dollars. When he turns to the left, he does it in three small steps, and hides it in a joke. You are the only one in here who knows why.',
  );
  const v = await pick(
    [
      [
        'Play to the bad knee.',
        'You would probably win. He told you not to be nice. He needs the money for the heating.',
        1,
      ],
      ['Leave the knee alone.', 'It will be harder to win. He would see that, too.', 0],
    ],
    ['sen', 'tomas'],
  );
  w.kneeplay = !!v;
  const r = await play('tomas', 'cup.final', {
    target: 15,
    kind: 'club',
    crowd: 0.6,
    soft: v ? 0.8 : -0.1,
    eye: beats(
      v
        ? {
            4: 'Left. He gets there in three small steps. Left again.',
            8: ['tomas', 'So you did see it. Good. Go on.'],
            12: 'You have heard this before, in another hall: a shoe that does not slide, but drags.',
          }
        : {
            4: 'You play everything to the right. He looks at you over the net.',
            8: ['tomas', 'I said, do not be nice.'],
            12: (x, y) =>
              x > y
                ? 'You smash, and you go, and you are there, and it is not to the left. He shakes his head. He is smiling.'
                : 'He has understood that you will not play to the left. So he stands on the right, and waits for you.',
          },
    ),
  });
  if (!r.won) write('Tomas Brandt');
  if (r.won) cash(200);
  await on('tomas', { do: 'worn' }, { do: r.won ? 'tired' : 'worn', racket: true }, { crowd: 0.5 });
  await tell(
    `${score(r)}. ${r.won ? 'They push the pot over to you. It is mostly coins.' : 'He holds the pot in both arms, like a cat.'}`,
  );
  if (v)
    (await say(
      'tomas',
      r.won
        ? 'I told you not to be nice. You listen well.'
        : 'You played to the knee. I would have done it as well. I would only have waited until eleven.',
      'tomas',
    ),
      like('tomas', -1));
  else
    (await say(
      'tomas',
      r.won
        ? 'You gave me the whole right side, and you still won. Do you know how that feels? Do not tell me.'
        : 'You had two hundred dollars, and it was standing on my left. I will not forget that. I will also not give it back.',
      'tomas',
    ),
      like('tomas', 2));
  note(
    'The pot',
    `You ${r.won ? 'won two hundred dollars from' : 'lost the final to'} Tomas, ${score(r)}. ${v ? 'You played to his bad knee.' : 'You did not play to his bad knee, and he saw it.'}`,
  );
}
async function watchTomas() {
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -9.4, turn: 0.4, do: 'cross', look: [0.4, 1.3, -3] },
      quill: { x: 0.7, z: -9.4, turn: -0.2, do: 'study', look: [0.4, 1.3, -3] },
    },
    { ...HALL, night: true, crowd: 0.5 },
    ['sen', 'quill'],
  );
  await tell(
    'You watch the final from the wall. Tomas and Bruno. When Tomas turns to the left, he does it in three small steps, and hides it in a joke. You think that nobody else can see it.',
  );
  await say('quill', 'The left one.', 'quill');
  await tell(
    'The man in grey has said it to his pencil. He writes something down. Tomas wins, fifteen-thirteen, and holds the pot in both arms, like a cat.',
    'quill',
  );
  note(
    'The pot',
    'You were out in the first round. Tomas won two hundred dollars on one and a half knees, and the man in grey wrote something down.',
  );
}
async function saturday2() {
  await day(
    3,
    'Saturday',
    'Ten to five. You have not slept. You are sitting at the bus station, because it has a roof, and because at this hour nobody asks what for.',
  );
  sound.car();
  await open(
    'station',
    {
      coat: spot('station', 'left', { do: 'lap', look: 'dad' }),
      dad: spot('station', 'stand', { do: 'pockets', look: 'coat' }),
    },
    { night: true },
    CAM.station.wide,
  );
  await tell('A taxi drives up, and parks where nobody is allowed to park. Its light is off. You know that taxi.');
  await say('dad', 'I was in the area.', 'dad');
  await tell('It is four hours away.', 'coat');
  await say('dad', 'It is a big area.~', 'dad');
  await open(
    'station',
    {
      coat: spot('station', 'left', { do: 'lap', look: 'dad' }),
      dad: spot('station', 'right', { do: 'lap', look: 'coat' }),
    },
    { night: true, hold: { sandwich: 'coat' } },
    CAM.station.bench,
  );
  await tell(
    'He has a bag with him. In it there are two sandwiches, and they are wrapped separately. He has not made them. He says that he has made them.',
  );
  if (w.post)
    await say(
      'dad',
      'She has bought a map. For your cards. She puts a pin into it. Then she stands there and looks at how far it is, and then she says that the map is crooked.',
      'dad',
    );
  else
    await say(
      'dad',
      'She said, you say where you are. You have not said where you are. So I drove to the sea, and then along it.',
      'dad',
    );
  await tell(
    'You eat. He watches you do it. A bus comes, and nobody gets off, and it leaves again on time.',
    CAM.station.wide,
  );
  await say('coat', 'How long have you been driving?', 'coat');
  await say('dad', 'I left at one. I lay there, and I thought, he will ring tomorrow. Then I thought, no.', 'dad');
  move('dad', { look: [0.4, 0.9, 1.6] });
  await say(
    'dad',
    'I waited at a door once. A man said to me, just wait. I was young, so I waited. I waited too long. Since then I am no good at it.',
    'dad',
  );
  await say('coat', 'What was behind the door?', 'coat');
  await tell(
    'He looks at his shoes. They are his work shoes, the brown ones. He wipes the left one on the back of his trousers.',
    'dad',
  );
  await say('dad', 'Is there tea here? Somebody told me that there is always tea at stations.', 'dad');
  note('Dad', 'He was "in the area". It is four hours away. He said that he once waited at a door too long.');
  const v = await pick(
    [
      ['Go home with him.', 'Four hours in the warm. He will not ask you anything.', 1],
      ['Stay here.', 'You play again on Monday. He has driven for four hours, and drives back alone.', 0],
    ],
    CAM.station.bench,
  );
  w.dad3 = v ? 'home' : 'alone';
  if (v) {
    await open(
      'car',
      {
        dad: { x: 60.38, z: 0, sit: true, do: 'drive', look: [60.2, 1.3, 6] },
        coat: { x: 59.62, z: 0, sit: true, do: 'sleep', look: [59.8, 0.8, 4] },
      },
      { night: false, meter: true },
      CAM.car.both,
    );
    await tell(
      '"The meter is running," says Dad. It is not. You are asleep before the first red light, and you wake up in your own street, with his jacket on top of you.',
    );
    await home(null, 1);
  } else {
    await say('dad', 'Good. Yes. Then I will drive back. It is on my way.', 'dad');
    await tell(
      'He leaves you the second sandwich. When the taxi has gone, you see that he had never switched off the engine.',
      'coat',
    );
    await evening(1);
  }
}

// ---- week three
async function monday3() {
  w.board = w.wiped ? 17 : 58;
  await day(
    0,
    'Monday',
    `December. ${w.wiped ? 'There are seventeen new marks on the board' : 'There are fifty-eight marks on the board'}. On the wall in the fish shop, next to the price of cod, it says: ARAI. 900.`,
  );
  await open(
    'train',
    { coat: spot('train', 'me', { do: 'sleep', look: [0.2, 0.9, 0.2] }) },
    { night: true, score: 'road' },
    CAM.train.wide,
  );
  if (w.dad3)
    await tell(
      w.dad3 === 'home'
        ? "You are wearing Dad's jacket. He said that he had another one. He does not."
        : "Dad's second sandwich has lasted until today. He had written your name on the paper, so that nobody else would eat it.",
      'coat',
    );
  await tell(
    'The hall is closed today. There are bananas in it, until a lorry comes. So you go where there is a net. A slow train along the coast, twelve dollars. Saltmere has an open evening, with a prize.',
  );
  await on('salt', {}, { do: 'cross', racket: true }, { crowd: 0.2 }, ['sen', 'salt']);
  await say('salt', 'Arai. You have come without a team. Who carries your water?', 'salt');
  await say('sen', 'Me.');
  await say(
    'salt',
    'I have seen a film of you, from the harbour. You run in behind it now. I have thought about what to do against that. I hit it over your head.',
    'salt',
  );
  const r = await play('salt', 'cup', {
    target: 15,
    kind: 'school',
    crowd: 0.25,
    corner: 0.3,
    eye: beats({
      5: 'You run in, and it goes over your head. She has thought about it.',
      9: (a, b) =>
        a > b
          ? 'You hit it harder. Then it does not get high enough to go over anybody.'
          : 'You are half a step too late, and you know why. You did not sleep. You did not eat. There is nobody else to blame.',
      13: ['salt', 'And left.'],
    }),
  });
  if (!r.won) write('Ingrid Dahl');
  await on('salt', { do: r.won ? 'worn' : 'tired' }, { do: 'hold', racket: true }, { crowd: 0.15 });
  await tell(
    `${score(r)}. ${r.won ? 'The prize is a hamper. You eat most of it on the platform.' : 'The last train goes at ten. You sit in it with wet hair.'}`,
  );
  if (r.won) cash(20);
  await bench(
    { coat: spot('locker', 'door', { do: 'idle', turn: -1.3, look: [0, 1, -0.6] }) },
    { score: null },
    CAM.locker.wide,
  );
  await tell(
    'Half past one. You have left your key in the changing room. You switch on the lamp. Nobody has waited up.',
  );
  await say('coat', 'I am back.', 'coat');
  await tell('You only wanted to know what it sounds like. Ines had said that it would take three weeks.', 'coat');
  note(
    'Saltmere',
    `You ${r.won ? 'beat' : 'lost to'} Ingrid Dahl, ${score(r)}. When you came back at half past one, you said "I am back" to a row of lockers.`,
  );
}
async function wednesday3() {
  await day(
    1,
    'Wednesday',
    'It is so cold that the shuttles fly short. On Friday you play against Mags. It has been written on the wall for a week, and the table has never been so full.',
  );
  const soft = await (async () => {
    await on('bruno', {}, { do: 'hips', racket: true }, { crowd: 0.35 }, 'bruno');
    return look(
      'Bruno has bandaged his right hand. He shows it to everybody. He carries his bag with it.',
      [
        ['Hit it hard.', 'He cannot hold it.', 0],
        ['There is nothing wrong with the hand.', 'Play as always.', 1],
        ['Ask him about it.', null, 0],
      ],
      'bruno',
    );
  })();
  const r = await play('bruno', 'cup', {
    target: 15,
    kind: 'club',
    crowd: 0.4,
    soft: soft + 0.1,
    eye: beats({
      5: ['bruno', 'Ow. My hand. Pay the man!'],
      9: 'You smash, and you go. He kicks the door in, and you are already standing in the hall.',
      13: (a, b) => (a > b ? 'He is laughing. He is laughing a great deal.' : ['bruno', 'Lift with the legs, son!']),
    }),
  });
  if (!r.won && !w.book.includes('Bruno Falk')) write('Bruno Falk');
  await on('bruno', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'hips', racket: true }, { crowd: 0.3 });
  await tell(`${score(r)}.`);
  await pay(r, 25);
  await say(
    'bruno',
    'Half the harbour has money on you for Friday. The other half has money on her. Nobody has talked about anything else for a week. It is better than Christmas.',
    'bruno',
  );
  if (w.viktor3 !== undefined)
    await tell(
      w.viktor3
        ? 'Behind the cash box there is a card for you. "I am at home. I have told them. They were not even angry. V. Hale." He is standing on it with his racket.'
        : "Viktor Hale has not been here since October. His racket is hanging behind the cash box, with a price on it. Nobody knows where he is. His parents' parcels still go to the Academy.",
      null,
    );
  // the envelope
  await bench(
    {
      quill: { x: 1.5, z: -0.5, turn: -1.2, do: 'give', look: 'coat' },
      coat: spot('locker', 'left', { turn: 1, do: 'lap', look: 'quill' }),
      tomas: { x: -1.5, z: -1.1, turn: 1.4, do: 'study', look: [-0.9, 0.8, -0.9] },
    },
    { score: null, hold: { photo: [-0.86, 0, -0.33, 0.12], envelope: [0.05, 0.49, -0.6, 0] } },
    CAM.locker.wide,
  );
  await tell(
    'He knocks, although it is a changing room. The envelope is grey as well. He puts it on the bench beside you, exactly parallel to the edge.',
  );
  await say(
    'quill',
    'Nine hundred dollars, if you lose to Mags on Friday. It is a sum that you know from a wall.',
    'quill',
  );
  await say(
    'quill',
    'You do not have to do anything. That is what is nice about it. You only have to be the boy who came here in September. He hit it, and then he stood there and looked at it.',
    'quill',
  );
  await tell(
    'At the other end of the bench Tomas is packing his bag. He has been putting the same shirt into it for a minute. The photo is leaning against the foot of the bench. He does not look up, and he hears everything.',
    'tomas',
  );
  await say(
    'quill',
    'You would give it to her. She would have her rent, and her marks on the board. Nobody would lose anything.',
    'quill',
  );
  const v = await pick(
    [
      [
        'Leave it lying there, and keep it.',
        `Your rent would be paid. You owe Mags nine hundred, and you have ${w.purse}. He will expect you to lose on Friday.`,
        'took',
      ],
      [
        '"Take it with you."',
        'You play for real, and your debt stays on the wall. He will offer it to somebody else.',
        'refused',
      ],
    ],
    CAM.locker.wide,
  );
  if (v === 'took') {
    await tell(
      'He nods, as if you had said something. When he has gone, it is still lying there. After a while you put your towel over it, and later the towel is in your bag.',
      'quill',
    );
    await say(
      'tomas',
      'I have not seen anything. I only want to say that. I have not seen anything for eleven years.',
      'tomas',
    );
    note(
      'The envelope',
      'Nine hundred dollars, if you lose to Mags on Friday. You did not say yes. You put a towel over it.',
    );
  } else {
    await tell(
      'He puts it back in his jacket. He is not annoyed. He turns his head a little, like somebody in a shop who is looking for the next shelf.',
      'quill',
    );
    await say('quill', 'Then somebody else will be warm this winter. Good night.', 'quill');
    await say('tomas', 'That was very fine.', 'tomas');
    await tell('He says it without looking at you. He says it to the photo.', 'tomas');
    note(
      'The envelope',
      'Nine hundred dollars, if you lost to Mags on Friday. You gave it back. Tomas had heard all of it.',
    );
  }
  w.envelope = v;
  if (!did('ro.told')) await ella();
}
async function friday3() {
  await day(
    2,
    'Friday',
    `Harbour Hall, eight o'clock. They are standing on the crates. ${w.wiped ? 'You have beaten her once. She has not lost since.' : 'She has not lost since the spring.'} Somebody has written the odds on the wall, and for the first time the two numbers are the same.`,
  );
  const took = w.envelope === 'took';
  await open(
    'hall',
    {
      mags: { x: 0.9, z: -9.3, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'mags' },
      quill: { x: 3.2, z: -9.4, turn: -1.4, do: 'behind', look: 'sen' },
    },
    { ...HALL, night: true, crowd: 0.8 },
    ['sen', 'mags'],
  );
  await say(
    'mags',
    'I have closed the shop. For the first time since the funeral. I have put on lipstick, look. So give me something for it.',
    'mags',
  );
  const a = await play('mags', 'trial.one', {
    target: 21,
    kind: 'club',
    crowd: 0.8,
    soft: 0.3,
    skipped: [11, 9],
    stop: ([x, y]) => Math.max(x, y) >= 11,
    eye: beats({
      3: 'You smash, and you go. You meet at the net, both of you, like two people who want to go through the same door.',
      6: ['mags', 'He came in! Did you see that? I showed him that!'],
      9: (x, y) =>
        x > y
          ? 'It is the best that you have ever played. You know it while you are doing it.'
          : 'She is fifty-two, and has been up since three, and is standing at the net again.',
    }),
  });
  const s = a.score.map(n => Math.min(11, n));
  await open(
    'hall',
    {
      mags: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'worn', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'worn', racket: true, look: 'mags' },
      quill: { x: 3.2, z: -9.4, turn: -1.4, do: 'study', look: 'sen' },
      tomas: { x: -2.6, z: -9.4, turn: 1.5, do: 'cross', look: 'sen' },
    },
    { ...HALL, night: true, crowd: 0.8 },
    ['sen', 'mags'],
  );
  await tell(`${s[0]}-${s[1]}. Water. She drinks out of your bottle, wipes it, and gives it back.`);
  await say('mags', 'I have not had so much fun since he died. Do not tell anybody.', 'mags');
  let fix = false;
  if (took) {
    await tell(
      'At the side the man in grey is sharpening his pencil. His envelope is in your bag. He is waiting for you to lose.',
      'quill',
    );
    fix = await pick(
      [
        [
          'Stand still, and lose.',
          'You keep the nine hundred. She has closed her shop for this, and will think that she has won.',
          1,
        ],
        [
          'Run in, and play for real.',
          'He gets the envelope back, now, in front of everybody. You still owe the rent.',
          0,
        ],
      ],
      ['sen', 'mags'],
    );
    if (!fix)
      (await tell(
        'You go to your bag, in front of everybody, take out something that is wrapped in a towel, and put it on his knees. He looks at it as if it were a bill for somebody else.',
        'quill',
      ),
        await say('quill', 'As you like. There is another match after this one.', 'quill'));
  }
  if (fix) return void (await stoodStill(s));
  w.fate.cost = 'refused';
  const r = await play('mags', 'trial', {
    target: 21,
    from: s,
    kind: 'club',
    crowd: 0.85,
    soft: 0.3,
    skipped: [Math.max(17, s[0]), 21],
    eye: beats({
      14: "You hit, and you go. You no longer hear the hall. You hear two pairs of shoes on ship's paint.",
      17: (x, y) => (x > y ? ['mags', 'Come on, old girl. COME ON.'] : ['silvio', 'Run! I cannot look at it! Run!']),
      20: (x, y) =>
        x > y
          ? 'One point. She is laughing. She has lipstick on her sleeve.'
          : 'One point left to lose. She is laughing. She has lipstick on her sleeve.',
    }),
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.9, r.won);
  await on('mags', { do: 'worn' }, { do: 'worn', racket: true }, { crowd: 0.7 });
  await tell(
    `${score(r)}. ${r.won ? 'She takes the cloth herself. She wipes the board clean with three long strokes, and writes your name on it, and spells it wrong.' : 'She goes to the board and makes a mark. Then she draws a small fish next to it. That is you.'}`,
  );
  if (!r.won) write('Mags Doyle');
  w.board = r.won ? 0 : w.board + 1;
  await say(
    'mags',
    r.won
      ? 'That was real. Do you know how seldom I can say that? Your rent is still nine hundred.'
      : 'That was real. You nearly had me. Your rent is still nine hundred.',
    'mags',
  );
  like('mags', 3);
  await wrongKnee(r);
}
// The price, if you took it.
async function stoodStill(s) {
  w.fate.cost = 'took';
  const n = Math.max(17, s[0]);
  w.record.push({ id: 'mags', kind: 'trial', won: false, score: [n, 21], target: 21, week: w.week, ch: 3 });
  await open(
    'hall',
    { sen: { x: -0.3, z: -9, turn: 0.2, do: 'hold', racket: true, look: [0.2, 1.2, -3] } },
    { ...HALL, night: true, crowd: 0.8, score: null },
    'sen',
    { near: 0.9 },
  );
  await tell(
    'It is very easy. You smash as hard as you can. Nobody will be able to say that you did not hit it. And then you stand there, and look at it.',
  );
  await tell(
    'It comes back short. It always comes back short. She is there, and puts it away, and you hear how they cheer for her.',
    'sen',
  );
  await tell(
    'The fourth time she does not cheer. She stands at the net, with her racket still up, and looks past the shuttle, at your feet.',
    'sen',
    { near: 0.85 },
  );
  await open(
    'hall',
    {
      mags: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'hold', grim: true, racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'mags' },
    },
    { ...HALL, night: true, crowd: 0.7, score: null },
    ['sen', 'mags'],
  );
  await tell(`${n}-21. They lift her up. She is the only one in there who is not shouting.`);
  await say('mags', 'You stood still.', 'mags');
  const v = await pick(
    [
      ['"Yes."', 'She taught you to run. She has seen it anyway.', 'now'],
      ['"I was tired."', 'It is a lie, and she has been up since three.', 'never'],
    ],
    ['sen', 'mags'],
  );
  reckon('3mags', v);
  if (v === 'now')
    (await say('mags', 'How much?', 'mags'),
      await say('sen', 'Nine hundred.'),
      await tell('She thinks of the wall in the shop. You can see her thinking of it.', 'mags'));
  else await say('mags', 'Yes. That happens.', 'mags');
  await open(
    'hall',
    {
      mags: { x: -5.3, z: -11.3, turn: PI, do: 'reach', grim: true, look: [-5.3, 1.6, -12.3] },
      sen: { x: -3.2, z: -10.5, turn: -1.9, do: 'pockets', look: 'mags' },
    },
    { ...HALL, night: true, crowd: -1, score: 'grief' },
    ['mags', 'sen'],
  );
  await tell(
    `Later, when they have all gone, she is standing in front of the board. ${w.wiped ? 'Seventeen' : 'Fifty-eight'} marks, in bundles of five. She has the chalk in her hand. She does not make one.`,
  );
  await rest(900);
  await tell(
    `She takes the cloth that she uses for the counter, and wipes. She begins at the left, with ${w.wiped ? 'September' : 'the spring'}. She wipes until there is nothing on it but MAGS.`,
    'mags',
  );
  await say('mags', 'Now I do not know which ones.', 'mags');
  w.board = 0;
  await bench(
    {
      tomas: spot('locker', 'right', { do: 'lap', look: [0.05, 0.6, 0.1] }),
      coat: spot('locker', 'left', { do: 'study', look: 'tomas' }),
    },
    { score: null, hold: { photo: TURNED } },
    CAM.locker.bench,
  );
  await tell(
    'In the changing room Tomas moves up to make room for you. Then he turns the photo round, so that it is looking at the lockers. He does it very gently, and says nothing about it.',
    ATPHOTO,
  );
  await tell(
    `The envelope is in your bag, and it is still closed. You take out Coach\'s book, and write: Mags Doyle, ${n}-21. It is the first lie in it.`,
    'coat',
  );
  write('Mags Doyle');
  like('mags', -4);
  like('tomas', -2);
  note(
    'Friday',
    `You stood still, and lost to Mags, ${n}-21, for nine hundred dollars. She wiped every mark off the board. "Now I do not know which ones."`,
  );
}
// The price, if you did not.
async function wrongKnee(r) {
  await open(
    'hall',
    {
      tomas: { x: 0.5, z: -9.1, turn: -0.35, do: 'knees', look: [0.3, 0.4, -8] },
      bruno: { x: 2.1, z: -9.4, turn: -1.4, do: 'hold', racket: true, look: 'tomas' },
      sen: { x: -1.5, z: -9.3, turn: 1.5, do: 'worn', racket: true, look: 'tomas' },
      quill: { x: 3.4, z: -9.4, turn: -1.5, do: 'study', look: 'tomas' },
    },
    { ...HALL, night: true, crowd: 0.6, score: null },
    [0.5, 1.5, -5.2, 0.6, 0.95, -9.3, 42],
  );
  await tell(
    'After you there is Tomas, against Bruno. He plays wonderfully. At nineteen all he turns, cries out, and goes down. The hall gets to its feet. He is lying there, and is holding his knee with both hands.',
  );
  await rest(900);
  await tell('It is the right one.', [0.35, 1.2, -6.9, 0.48, 0.72, -9.1, 34]);
  await rest(1100);
  await tell(
    'Nobody else sees it. They carry him out, and somebody collects for him in a hat. The man in grey puts his pencil away.',
    'sen',
  );
  await bench(
    {
      tomas: spot('locker', 'right', { do: 'lap', look: [0.4, 0.6, 0.3] }),
      coat: spot('locker', 'left', { do: 'lap', look: 'tomas' }),
    },
    { score: null, hold: { photo: null } },
    CAM.locker.bench,
  );
  await tell(
    'He is sitting on the bench. The photo is no longer leaning against the foot of it. A corner of it is showing out of his jacket, with the white side out.',
  );
  await say('tomas', 'It is the whole winter. And a coat for Pim.', 'tomas');
  if (w.kneeplay !== undefined)
    await say(
      'tomas',
      w.kneeplay
        ? 'In October you played to the left one. So you know which one it is.'
        : 'In October you would not play to the left one. So you know which one it is.',
      'tomas',
    );
  await say('tomas', 'Did you see anything?', 'tomas');
  const v = await pick(
    [
      ['"It was the wrong knee."', 'Then he knows that you know. But he would not be alone with it.', 'now'],
      ['"No."', 'It is a lie. He would not have to say anything more.', 'never'],
      ['"Is it all right again?"', 'You both pretend a little longer.', 'after'],
    ],
    CAM.locker.bench,
  );
  reckon('3tomas', v);
  if (v === 'now') {
    await tell(
      'He looks down at himself, first at the one and then at the other. Then he begins to laugh, with one hand over his eyes.',
      'tomas',
    );
    await say('tomas', 'Eleven years. And then I take the wrong one.', 'tomas');
    move('tomas', { do: 'face' });
    await tell(
      'You sit next to him until it is over. It is not laughing any more for quite some time.',
      CAM.locker.bench,
    );
    like('tomas', 2);
  } else if (v === 'never') {
    await say('tomas', 'Good. Then everything is all right.', 'tomas');
    await tell(
      'He gets up. He limps to the door, on the right leg, and there he remembers, and limps on the left.',
      'tomas',
    );
  } else {
    await say('tomas', 'Oh yes. It comes and goes. It is the sea air.', 'tomas');
    await tell('It is what Silvio says. Neither of you can look at the other.', CAM.locker.bench);
  }
  await tell(
    w.truth['3ella'] === 'now'
      ? 'At seven the next evening he goes out to the telephone. "Papa has lost," you hear, and then, after a while: "No. This one I would like to tell you about later."'
      : 'The telephone rings in the corridor, late, long after seven. He lets it ring.',
    'coat',
  );
  write('Tomas Brandt');
  await tell(
    "You have said no, and he has said yes. You sit there with Coach's book on your knees. She only wanted the ones who have beaten you. You write: Tomas Brandt.",
    'coat',
  );
  note(
    'Friday',
    `You played Mags for real, and ${r.won ? 'won' : 'lost'}, ${score(r)}. Then the man in grey went to Tomas. He went down holding his right knee. It was the wrong one.`,
  );
}
const ATSHOP = [-0.5, 1.5, 2.9, 0.25, 1.15, -0.8, 38]; // the two of them in front of her door
async function saturday3() {
  const took = w.fate.cost === 'took';
  await day(
    3,
    'Saturday',
    took
      ? 'There is nobody singing at the market. You carry down your bag. The envelope makes a noise at every step.'
      : 'It has snowed. The boats are white, and for one morning the harbour smells of nothing.',
  );
  await open(
    'street',
    {
      mags: spot('street', 'door', { turn: -0.9, do: 'cross', grim: took, look: 'coat' }),
      coat: spot('street', 'me', { turn: 2, do: took ? 'give' : 'pockets', look: 'mags' }),
    },
    { night: false, day: true, snow: true, hold: took ? { envelope: 'coat' } : {} },
    ATSHOP,
  );
  if (took) {
    await tell(
      'She is standing in the door of the shop. You hold it out to her. Nine hundred. It is exactly what it says on her wall.',
    );
    await tell(
      'She looks at it. Then she takes a sheet of newspaper, wraps the envelope up in it, as she wraps everything, neatly, with the ends tucked in, and gives it back to you.',
      'mags',
    );
    await say(
      'mags',
      w.truth['3mags'] === 'now'
        ? 'You said it to my face. That is the only reason why I have opened the door.'
        : 'Are you less tired today?',
      'mags',
    );
    await say('mags', 'I do not sell what I would not eat.', 'mags');
    await tell(
      'She goes in. Through the window you see her draw a line through ARAI, on the wall. You can still read it.',
      'coat',
    );
    note(
      'The envelope',
      'Mags would not take it for the rent. She wrapped it in newspaper and gave it back. It is in your bag, and it is still closed.',
    );
  } else {
    await say('mags', 'You are going. You have got your winter face on.', 'mags');
    await say('coat', 'There is the selection. In two weeks.');
    await say(
      'mags',
      'Then you owe me nine hundred, and you will come back and pay it. I am not being kind. I want to see how it ends.',
      'mags',
    );
    await tell(
      'She gives you something wrapped in newspaper. It is warm. This time it is not a fish. It is her lunch.',
      ATSHOP,
    );
    note('Nine hundred', 'You still owe it to Mags. It says so on her wall. "I want to see how it ends."');
  }
  note(
    'The selection',
    'In two weeks, for one place in the national team. Anybody may enter who has beaten enough people. You have.',
  );
  await saturday({
    cam: ATSHOP,
    slots: 1,
    go: ['Take the train home.', 'Four hours, with the rail card.'],
    line: took
      ? 'Four hours. It lies in the rack over your head, in its newspaper. At every curve it slides a little to one side, and then a little to the other.'
      : 'Four hours along the snow. At every halt somebody gets on who is carrying something for somebody.',
    stay: [
      'Stay at the harbour.',
      took ? 'You do not know where else.' : 'One more night above the fish.',
      () => evening(1),
    ],
  });
  await tell(
    'It is late. There is nothing wrong with your strings. You go under the railway anyway. There is a light.',
    null,
  );
  await rin(2);
}

const N = () => (w.book ?? []).length;
export const ronin = {
  weeks: [
    [monday1, wednesday1, friday1],
    [monday2, wednesday2, friday2, saturday2],
    [monday3, wednesday3, friday3, saturday3],
  ],
  next: [
    () =>
      `October. ${w.wiped ? 'The board is empty, and Mags has invited you to the market at four in the morning.' : 'Forty-two marks. Mags knows something that you do not, and she gives it away at four in the morning.'} You have ${w.purse} dollars.`,
    () =>
      'December. You owe Mags nine hundred dollars, and it says so on a wall that everybody can read. Also a man in grey.',
    () => 'January. The selection: one place. They will want to know which club you are from.',
  ],
  stand: () => [
    [
      'Harbour Hall',
      `${w.purse} dollars in your pocket. ${w.week > 2 ? (w.fate.cost === 'took' ? 'Nine hundred more, in a closed envelope.' : 'You owe Mags nine hundred.') : w.board ? `${w.board} marks on the board.` : 'There is nothing on the board.'}`,
    ],
    [
      "Coach's book",
      N() ? `${NUM[N()] ?? N()} ${N() === 1 ? 'name' : 'names'}. The last one is ${w.book.at(-1)}.` : 'Still empty.',
    ],
  ],
  people: () => [
    [
      'tomas',
      w.fate.cost === 'took'
        ? 'has turned the photo round'
        : w.fate.cost
          ? 'is limping, now on the left again'
          : 'says good night to a photo',
    ],
    ['mags', w.fate.cost === 'took' ? 'does not know which ones' : 'gets up at three'],
    ['dad', w.week > 1 ? 'was in the area' : 'has given you a rail card'],
  ],
  row: () => [
    'Harbour Hall',
    w.fate.cost === 'took'
      ? 'An envelope, still closed. She wiped the board, because she did not know which ones.'
      : 'You said no, so he went to Tomas. It was the wrong knee.',
  ],
};
