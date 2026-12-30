// Rin, under the railway. Two evenings (weeks one to three call them), and what she does with the grip.
// w.fate.rin: how far she lets you in. 0 a customer, 1 the stool, 2 the coat, 3 a hand.
import { w, say, tell, open, pick, move, hold, paper, ui, sound, rest, PI } from './kit.js';
import { learn, like, note, clue, knows, reckon, won, can } from './year.js';
import { spot, CAM } from './places.names.js';

const closer = by => (w.fate.rin = Math.max(0, Math.min(3, (w.fate.rin ?? 0) + by)));
export const near = (by = 1) => (closer(by), like('rin', by));
// The note, as it was written: one line in a hard hand, one word in an easy one.
export const NOTE = [
  { text: 'Lena. Your mother. Come now. 8.10.', hand: 'ruth' },
  { text: 'After.', hand: 'marco' },
];
// What the note proves, for whoever has not found it out in another way.
export function proves() {
  clue(
    'note',
    w.fate.grip === 'open'
      ? "It was rolled up under the grip. You opened it in Rin's light."
      : 'The racket broke at eight all, and it fell out on the line.',
  );
  clue('after', 'It stands under the first line, in a hand that you have seen somewhere.');
  if (!knows('date')) clue('date', 'It is on the note. Her mother, and the time.');
  if (!knows('proof')) clue('proof', 'Nobody who reads that note can go on saying that she choked.');
}
const COUNTER = [-0.05, 1.5, 2, 0, 1.2, -0.6, 40]; // both of them, with the counter between them
const shop = (me, rin, cam = CAM.shop.wide, more = {}) =>
  open(
    'shop',
    {
      coat: spot('shop', 'me', { do: 'pockets', look: 'rin', ...me }),
      rin: spot('shop', 'rin', { do: 'study', look: 'coat', ...rin }),
    },
    { night: true, ...more },
    cam,
  );
const sit = (me, rin, cam = CAM.shop.wide, more = {}) =>
  open(
    'shop',
    {
      coat: spot('shop', 'stool', { do: 'lap', look: 'rin', ...me }),
      rin: spot('shop', 'rin', { do: 'study', look: 'coat', ...rin }),
    },
    { night: true, ...more },
    cam,
  );

export async function rin(n) {
  if (n === 2) return second();
  return first();
}

// ---- one: the light under the tracks
async function first() {
  const way = w.fate.way ?? 'ronin';
  w.fate.rin ??= 0;
  await shop({ do: 'hold', racket: true });
  await tell(
    `One in the morning. ${{ clan: 'You have taken the last tram to the place where it turns round.', castle: 'The gate of the academy shuts at nine. The wall beside it is two metres high.', ronin: 'The last bus has gone, and the changing room is cold.' }[way]} Under the railway there is a light.`,
  );
  await say('rin', 'We are closed.', 'rin');
  await say('coat', 'There is a light on.');
  await say('rin', 'So that I can see that we are closed.~', 'rin');
  await tell(
    'Reels of string up to the ceiling. Rackets on the wall, with names on them that you know from posters. She has not looked up from the one in the machine.',
    CAM.shop.wall,
  );
  await say('coat', 'Two are gone. In the middle. I play at ten.');
  await shop({ do: 'idle' }, { do: 'study' }, COUNTER, { hold: { offered: 'rin' } });
  await tell('She holds out her hand. You put the old racket in it. Now she looks up: at the racket.');
  await say('rin', 'You play with this. Against people.', 'rin');
  await say('coat', 'Every day.');
  await say('rin', 'How tight?', 'rin');
  await tell(
    'That was the first time. You have been back four times since then. She has never asked for your name. She has written it down.',
    COUNTER,
  );
  await paper(
    [
      { text: 'ARAI. Old wood. 21', hand: 'print' },
      { text: 'ARAI. 22', hand: 'print' },
      { text: 'ARAI. 23, he says', hand: 'print' },
      { text: 'ARAI. 24 and a half. Did not sleep', hand: 'print' },
    ],
    { kind: 'log' },
  );
  await shop({ do: 'pockets' }, { do: 'study' }, 'rin', { hold: { offered: 'rin' } });
  await say('rin', 'You string this tighter every week.', 'rin');
  await say('coat', 'It is faster.');
  await say('rin', 'You know what happens to things that you string tighter every week?', 'rin');
  await say('coat', 'They break.');
  await say('rin', 'No. They sound wonderful. For weeks. Then they break.', 'rin');
  // she reads people from their strings
  await tell('She turns your racket to the lamp and looks at the strings as other people look at a face.', 'rin');
  await say(
    'rin',
    won() && w.record.at(-1)?.won
      ? 'You won yesterday. You did not enjoy it. All the marks are in one place, and they are all late.'
      : 'You lost yesterday. It was close, and it was at the end. The marks go up the frame. You stopped waiting for it.',
    'rin',
  );
  await say('coat', 'You can see that?');
  await say('rin', 'I can see it. It does not interest me very much.', 'rin');
  await tell(
    'Then she lays the racket across one finger, to find the middle of it. She frowns, and does it again.',
    'rin',
  );
  sound.low(38);
  await say('rin', 'It is heavy in the wrong place.', 'rin');
  move('rin', { do: 'give' });
  await tell(
    'She holds the handle to her ear and turns it. You hear it too: something very light, going from one side to the other.',
    COUNTER,
  );
  await say('rin', 'There is something rolled up under this grip.', 'rin');
  await say('coat', 'Open it.');
  await say('rin', 'It is not mine to open. And you play at ten. Do not open things when you play at ten.', 'rin');
  clue('grip', 'Rin laid the racket across one finger, and it was heavy in the wrong place.');
  if (w.coachgrip)
    await tell(
      'Nobody changes that grip. Not while I am alive. You had thought that she was talking about badminton.',
      'coat',
    );
  move('rin', { do: 'study' });
  const v = await pick(
    [
      ['"How long does it take?"', 'You could stay.', 1],
      ['"What do I owe you?"', 'You pay, and go to bed. You play at ten.', 0],
    ],
    COUNTER,
  );
  if (!v) {
    await say('rin', 'Twelve. And your number is stupid.', 'rin');
    await tell(
      'You put the money on the counter. She strings it at twenty-four and a half, exactly, and does not say what she thinks of it. She has already said it.',
      COUNTER,
    );
    note('Rin', 'She strings rackets at night, under the railway. There is something under the grip of yours.');
  } else {
    await say('rin', 'Forty minutes. There is a stool. It is not comfortable. That is on purpose.', 'rin');
    await sit({}, { do: 'study' });
    await tell(
      'It is not comfortable. You stay on it for forty minutes. She pulls every string twice, listens to it, and goes on.',
    );
    await say('rin', 'Shut your eyes. Which one is tighter?', 'rin');
    await tell('Two notes. A high one, and one that is almost the same.', 'coat');
    const e = await pick(
      [
        ['The first one.', null, 0],
        ['The second one.', null, 1],
        ['It is the same string.', 'You heard her hand not move.', 2],
      ],
      CAM.shop.wide,
    );
    await say('rin', e === 2 ? 'Hm.' : 'It was the same string. You wanted there to be a tighter one.', 'rin');
    if (e === 2) await tell('It is the first time that she has looked at you instead of the racket.', 'rin');
    await say(
      'rin',
      'You will hear it before it goes. Everybody can. It gets very clean, just before. People love that sound.',
      'rin',
    );
    learn('control', 0.4);
    learn('timing', 0.3);
    near();
    sound.train();
    await rest(900);
    await tell(
      'A train goes over. Every racket on the wall begins to hum, each on its own note, a hundred of them. Yours is the highest.',
      CAM.shop.wall,
    );
    note(
      'Rin',
      'She strings rackets at night, under the railway. You stayed until it was done. There is something under the grip.',
    );
  }
  await rest(700);
}

// ---- two: nothing is broken
const PAID = {
  dropped: ['I had a partner. I took somebody better.', 'Did you win?', 'I do not know if that is the question.'],
  kept: [
    'I kept my partner. He is not good enough. I knew it, and I kept him.',
    'Then what are you doing here?',
    'I still wanted to win.',
  ],
  beat: [
    'There was a boy who shared his food. It was him or me.',
    'And here you are.',
    'I know his name now. It was on his bag.',
  ],
  lost: [
    'I lost to somebody, and they sent him home, and kept me.',
    'Did you ask why?',
    'I was afraid that they would notice.',
  ],
  let: ['I let somebody win. Somebody saw it.', 'Are you proud of it?', 'I have not decided.'],
  took: [
    "I lost a match. For three months' rent.",
    'Was it hard to do?',
    'No. That is what I cannot get off my hands.',
  ],
  refused: [
    "Somebody offered me three months' rent to lose. I said no.",
    'Good for you.',
    'I still do not have the rent.',
  ],
};
async function second() {
  const lent = (w.fate.rin ?? 0) > 0;
  await shop({ do: 'hold', racket: true });
  await tell('The light is on. She takes the old racket, looks at both sides of it, and gives it back.', COUNTER);
  await say('rin', 'There is nothing wrong with this.', 'rin');
  await say('coat', 'No.');
  await say('rin', 'Then what is it?', 'rin');
  const p = PAID[w.fate.cost] ?? ['I did something this week, and it worked.', 'And?', 'That is all. It worked.'];
  const t = await pick(
    [
      [`"${p[0]}"`, 'You have not said it to anybody.', 1],
      ['"Nothing. I was in the area."', 'Then you go on carrying it alone. Dad says that, too.', 0],
    ],
    COUNTER,
  );
  if (t) {
    await say('coat', p[0]);
    await say('rin', p[1], 'rin');
    await say('coat', p[2]);
    await tell(
      'She does not say that it is all right. She pushes the stool out from under the counter with her foot.',
      'rin',
    );
    near();
  } else {
    await say('rin', 'Nobody is in this area.~', 'rin');
    await tell('She lets you sit down anyway.', CAM.shop.wide);
  }
  await sit({ racket: true, do: 'lap' }, { do: 'idle' });
  await tell(
    lent
      ? 'Tea, in a glass with a chip in it. You know which side to drink from by now.'
      : 'There is a second glass on the counter. She looks at it as if she would like to know who put it there.',
  );
  await say('rin', 'I have been thinking about your grip. Every night. Do not take that personally.', 'rin');
  await say('coat', 'My mother held it before I left. She said that it used to be thinner.');
  await say('rin', 'Then somebody has wound it again. After her.', 'rin');
  const v = await pick(
    [
      ['Open the grip now.', 'You will know what is in there, and take it with you into the selection.', 'open'],
      [
        'Leave it closed until after the selection.',
        `${knows('morning') ? 'You think you know whose hand it was in.' : 'It has waited for thirty years.'} You want to win first.`,
        'later',
      ],
    ],
    CAM.shop.wide,
  );
  w.fate.grip = v;
  if (v === 'open') await opened();
  else await closed();
}
async function closed() {
  await say('coat', 'Later. There is the selection. After that.');
  await tell(
    'She nods. She takes a roll of thin tape out of a drawer and goes once round the end of the handle, very neatly, as if she were closing a letter.',
    'rin',
  );
  await say(
    'rin',
    'It is wood, and it is hollow there. That is where it will go, when it goes. Not at the strings. Everybody always looks at the strings.',
    'rin',
  );
  await say('coat', 'When will it go?');
  await say('rin', 'At the worst moment. That is not bad luck. That is when you hit hardest.', 'rin');
  reckon('3grip', 'after');
  note('The grip', 'You left it closed. "That is where it will go, when it goes."');
  await coatlent();
}
async function opened() {
  reckon('3grip', 'now');
  await tell(
    'She puts out the big lamp and leaves the small one. She lays a clean cloth on the counter. She washes her hands.',
    COUNTER,
  );
  await say('rin', 'You do it. I will tell you where to pull.', 'rin');
  await open(
    'shop',
    {
      coat: spot('shop', 'me', { do: 'study', racket: true, look: [-0.3, 1.1, -0.4] }),
      rin: spot('shop', 'rin', { do: 'post', look: 'coat' }),
    },
    { night: true, score: null },
    COUNTER,
  );
  await tell(
    "White tape. Under it leather, dark from somebody's hand. Under the leather a layer that is meant for ankles, and it has been put on by somebody who has bandaged a great many of them.",
  );
  await tell('And then a piece of paper, rolled as thin as a match.');
  await rest(900);
  await open(
    'shop',
    {
      coat: spot('shop', 'me', { do: 'study', look: [-0.3, 1.1, -0.4] }),
      rin: spot('shop', 'rin', { do: 'post', look: 'coat' }),
    },
    { night: true, score: null, hold: { paper: 'coat' } },
    CAM.shop.wide,
  );
  await tell('Rin turns the lamp round to you, and herself to the wall.', CAM.shop.wide);
  move('rin', { turn: PI, do: 'cross', look: [0.85, 1.6, -2.2] });
  ui.hush();
  await rest(1200);
  await paper(NOTE, { kind: 'note' });
  sound.low(33);
  await rest(1800);
  proves();
  await tell('The first line is Coach. You would know that hand anywhere. It has written your name on a wall.', 'coat');
  await tell(
    'Ten past eight. And every final begins at ten. It was your grandmother who was dying. Coach knew it for two hours before your mother played, and your mother was not told.',
    'coat',
    { near: 0.85 },
  );
  await tell('The second line is one word, in another hand. It leans, like somebody at a bar.', 'coat', { near: 0.85 });
  sound.train();
  await rest(1400);
  await say('rin', 'Is it bad?');
  const v = await pick(
    [
      ['(Give it to her.)', 'She would be the first one who knows it.', 1],
      ['"She did not choke."', 'You are not really talking to Rin.', 2],
      ['"It is old."', 'Then she asks nothing more.', 0],
    ],
    CAM.shop.wide,
  );
  move('rin', { turn: -PI / 2, do: v === 1 ? 'study' : 'idle', look: 'coat' });
  if (v === 1) {
    await tell('She reads it as she reads strings: once, slowly, and then the other side.', 'rin');
    await say('rin', 'Who is Lena?', 'rin');
    await say('coat', 'My mother.');
    await say('rin', 'Did she get this?', 'rin');
    await say('coat', 'It was under the grip.', 'coat');
    near();
  } else if (v === 2) {
    await say('coat', 'Everybody says that she choked. At nine all. She did not choke.');
    await say('rin', 'Somebody knew it at ten past eight.', 'rin');
    near();
  } else {
    await say('rin', 'Old things are the ones that are still going on.', 'rin');
  }
  await say('rin', 'The one who wrote the first line. Is she alive?', 'rin');
  await say('coat', 'Some days.');
  await say('rin', 'Then ask her on one of those.', 'rin');
  await say('coat', 'It is two weeks to the selection. I will ask her after the final.');
  await tell('She does not say anything. She looks at the paper, at the last line of it, and then at you.', 'rin');
  await rest(1100);
  await tell(
    'You fold it once and put it into your wallet, behind the rail card. She winds the grip back on. There is nothing under it now.',
    COUNTER,
  );
  await say('rin', 'There is a hollow where it was. I could fill it.', 'rin');
  await say('coat', 'Leave it.');
  note(
    'The note',
    '"Lena. Your mother. Come now. 8.10." Under it, one word: "After." It is in your wallet. You will ask Coach after the final.',
  );
  await coatlent();
}
async function coatlent() {
  const k = w.fate.rin ?? 0;
  if (!k) {
    await say('rin', 'I have to work.', 'rin');
    await tell(
      'At the door you turn round. She is listening to a racket that belongs to somebody else.',
      CAM.shop.wide,
    );
    return void (await rest(600));
  }
  await sit({ do: 'lap' }, { do: 'idle' });
  await say('rin', 'It is four below, and you have come in that.', 'rin');
  await tell(
    "She takes a coat off a hook. A man's, from the railway, with a number on the collar. It weighs as much as a child.",
    CAM.shop.wide,
  );
  await say('coat', 'I will bring it back.');
  await say('rin', 'I did not ask.', 'rin');
  w.railcoat = true;
  if (k > 1) {
    sound.train();
    await rest(1200);
    await tell(
      'A goods train goes over. The glasses walk a little way along the counter. She puts out a hand to stop yours, and the hand stays where it is, on your hand.',
      CAM.shop.counter,
    );
    ui.hush();
    await rest(1800);
    await tell(
      'It has fifty-one wagons. You both know it afterwards, because neither of you had anything else to do.~',
      CAM.shop.wide,
    );
    note('Rin', 'Fifty-one wagons. And you have her coat.');
  } else {
    await tell(
      'It smells of oil and oranges. You walk to the first train in it, and for once you do not look at the clock.',
      'coat',
    );
    note('Rin', 'She has lent you a coat, and has not asked for it back.');
  }
  await rest(800);
}
