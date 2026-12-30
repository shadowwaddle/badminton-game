// Senior year, week one: the letter. Coach called you by your mother's name three years ago, and you have not asked.
import {
  w,
  say,
  tell,
  hold,
  ask,
  open,
  day,
  card,
  inCar,
  atTable,
  ahead,
  board,
  shot,
  hall,
  ui,
  sound,
  sfx,
  pick,
  rest,
  clock,
  move,
} from './kit.js';
import {
  play,
  learn,
  taught,
  can,
  like,
  saw,
  note,
  clue,
  knows,
  rank,
  rankOf,
  put,
  others,
  reckon,
  full,
  once,
} from './year.js';
import { FOES } from './foes.js';
import { evening, hurts } from './ch2.free.js';
import {
  scene,
  to,
  pair,
  beats,
  shake,
  score,
  spoken,
  threeAll,
  hush,
  remark,
  closer,
  word,
  BOTH,
  KITCHEN,
  WALL,
  listAt,
  DOOR,
  F,
} from './ch2.kit.js';

// ---- Monday: somebody is late, and has the wrong shoes
export async function monday() {
  await day(
    0,
    'Monday',
    'You are seventeen. Three years ago Coach called you Lena. You asked your mother about it once, in the car. "It is a common name," she said. You have not asked again.',
  );
  board();
  await scene(
    'hall',
    {
      coach: { x: -1.7, z: -10.6, do: 'behind', look: [1.5, 1.3, -9.4] },
      sen: { x: 1.9, z: -9.5, do: 'shoulder', racket: true, look: 'coach' },
      priya: { x: 0.9, z: -10.2, do: 'hips', racket: true, look: 'coach' },
      luca: { x: 3.1, z: -10.3, do: 'cross', racket: true, look: 'sen' },
    },
    {},
    [-1.2, 1.7, -6.6, 0.9, 1.5, -12, 44],
  );
  await tell(
    'Tryouts at four. It is ten past. Eleven children are standing in a row and are trying not to look at you.',
  );
  await tell(
    `Eleven names on the wall. Yours is ${['at the top', 'the second one', 'the third one'][rank() - 1] ?? 'near the top'}. It is still in pencil. Everybody is in pencil until June.`,
    listAt(rank()),
  );
  await scene(
    'hall',
    {
      bea: { x: -3.7, z: -10.6, do: 'worn', look: 'coach', turn: 1.4 },
      coach: { x: -1.9, z: -10.5, do: 'behind', look: 'bea' },
      sen: { x: 0.4, z: -9.7, do: 'shoulder', racket: true, look: 'bea' },
    },
    {},
    [-0.6, 1.5, -6.9, -2.2, 1.15, -11, 42],
  );
  sound.door?.();
  await tell(
    'The door. She is small, and she is wet, and she has run. She has the wrong shoes. She does not have a racket.',
  );
  await say('bea', 'Sorry I am late. I ran.', 'bea');
  await say('coach', 'Then you may be sorry. Name.', 'coach');
  await say('bea', 'Tran. Bea.');
  await say('coach', 'Where is your racket?');
  await say('bea', 'I thought that you would have one.', 'bea');
  await tell('Coach puts her arm into the lost property box, up to the shoulder. She comes out with a glove.', 'coach');
  to('coach', 'sen');
  await tell('Then she looks at you. You have two rackets in your hand. One is new. The other one has an M on it.', [
    'coach',
    'sen',
  ]);
  await tell('You give the girl the new one. You only notice that later.', 'sen');
  await say('coach', 'Court one. To five. The loser goes home.', 'coach');
  await pair('bea', { do: 'shoulder' }, { do: 'hold', racket: true }, { score: 'tense' }, ['sen', 'bea']);
  await say('priya', 'Oh no. Sen. Look at her shoes. It is you, but shorter.~', null);
  if (
    await pick(
      [
        ['"Do not watch the shuttle. Watch me."', 'Somebody said that to you, here, on this line.', 1],
        ['(Say nothing.)', 'Nobody helped you.', 0],
      ],
      ['sen', 'bea'],
    )
  ) {
    await say('sen', 'Do not watch the shuttle. Watch me. It will be quicker.');
    w.watchme = true;
    await tell('She takes it as an order. She does not look at anything else for the rest of the year.', 'bea');
  }
  const r = await play('bea', 'practice', {
    target: 5,
    skipped: [3, 5],
    eye: beats({
      1: 'She runs for everything. She runs for the ones that are out.',
      4: 'Coach is not looking at you. You had forgotten how that looks from here.',
    }),
  });
  await pair('bea', { do: 'hold' }, { do: 'tired', racket: true }, { score: 'tense' }, 'bea');
  await tell(`${score(r)}.`, ['sen', 'bea']);
  if (r.won) {
    await tell('You have already turned round. Next, you want to say.', 'sen');
    await say('bea', 'Again.', 'bea');
    await tell('It takes you a second to remember where you have heard that before.', 'sen');
  } else {
    await say('bea', 'Was that... Do I go home now?', 'bea');
    await say('coach', 'No. He does.~', null);
    await say('bea', 'Can he do it again?', 'bea');
  }
  const stay = await pick(
    [
      ['Again.', 'There are four rows of lamps. You know exactly how long they last.', 1],
      ['"Go home. Tomorrow at six."', 'Northgate is on Friday. It would be sensible.', 0],
    ],
    ['sen', 'bea'],
  );
  w.stay = !!stay;
  if (stay) await lamps();
  else await sensible();
  await seatbelt();
}
async function lamps() {
  await say('sen', 'Again.');
  let one = false;
  const r = await play('bea', 'practice', {
    target: 5,
    soft: -0.7,
    lamp: { r: 13 },
    skipped: [4, 5],
    eye: ([, b], won) =>
      !won && !one ? ((one = true), 'One. She looks round to see who has seen it. You have seen it.') : null,
  });
  await ui.curtain(true);
  hall.venue({ kind: 'school', crowd: -1, night: true });
  hall.lamp({ r: 11.5, dark: 0.95, from: [-0.25, 1, 0.3] });
  await scene(
    'hall',
    {
      bea: { x: 0.8, z: -9.5, do: 'tired', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.6, do: 'worn', racket: true, look: 'bea' },
      coach: { x: 3.6, z: -11.2, do: 'behind', look: 'bea' },
    },
    { night: true, lamp: { r: 9.4, dark: 0.95 } },
    [3.4, 1.7, -4.6, 0, 1.4, -10.4, 46],
  );
  await tell(`${score(r)}. And then again, and again. Nobody writes those down.`);
  sound.clunk();
  hall.lamp({ x: 0, z: -9.6, r: 5.4, dark: 0.96, from: [-0.45, 1, 0.55], at: -10 });
  await tell('The last row but one goes out. She does not look up. You did not look up either.', ['sen', 'bea']);
  await tell(
    'When she thinks that you are not looking, she opens her right hand, and looks into it, and closes it again.',
    'bea',
  );
  await hurts();
  sound.clunk();
  await say('coach', 'The team is ten. She is number eleven. Tomorrow at six.', 'coach');
  await say('bea', 'I can come at five.', 'bea');
  await tell('Coach looks at her, and then she looks at you, for the length of three years.', 'coach');
  like('bea', 3);
  like('coach', 1);
  learn('control', 0.25);
  w.tired = Math.min(4, w.tired + 1);
  note('Bea Tran', 'Late, in the wrong shoes, with no racket. You stayed until the lamps went out.');
}
async function sensible() {
  await say('sen', 'Go home. Tomorrow at six.');
  await tell('Nico Vale did not say it like that. He said "Next".', 'bea');
  await say('bea', 'Okay. Five?', 'bea');
  await say('sen', 'Six.');
  await scene(
    'hall',
    {
      bea: { x: 0.6, z: -9.2, do: 'hold', racket: true, look: [0.2, 1.4, -4], turn: 0 },
      sen: { x: -3.6, z: -10.8, do: 'lamp', look: 'bea' },
    },
    { night: true, lamp: { x: 0.6, z: -9.2, r: 5.4, dark: 0.96 } },
    [2.8, 1.6, -5.2, -0.6, 1.2, -10.4, 44],
  );
  hold('lamp', null);
  sound.clunk();
  await tell('You put out the lamps yourself, one row after the other. At the switch you look back.');
  await tell(
    'She is still standing there, with your racket, in the dark. She swings at something that is not there. She does not miss it by much.',
    'bea',
  );
  like('bea', 1);
  note('Bea Tran', 'Late, in the wrong shoes, with no racket. You sent her home, and put out the lamps.');
}
// The first evening without rain. There are no wipers to look at.
async function seatbelt() {
  await ui.curtain(true);
  await scene(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'mum' }),
    },
    { night: true, still: true },
    BOTH,
  );
  await say('mum', 'Seatbelt.');
  await say('coat', 'There is a new girl. She had no racket. I gave her mine.', 'coat');
  await say('mum', 'Which one?', 'mum');
  await say('coat', 'The new one.');
  await tell('She looks at the other one, in your lap. It is a dry evening. There are no wipers to look at.', 'mum');
  const v = await pick(
    [
      ['"Coach called me Lena once."', 'Three years ago. It has been lying there ever since.', 'now'],
      ['"Northgate is on Friday."', 'You could ask her afterwards. You need the car to be quiet this week.', 'after'],
    ],
    BOTH,
  );
  reckon('2name', v);
  if (v === 'now') {
    await say('coat', 'Coach called me Lena once. She was looking straight at me.', 'coat');
    await say('mum', 'You asked me that.', 'mum');
    await say('coat', 'I asked if you knew a Lena. You said that it is a common name.');
    await say('mum', 'It is.');
    await say('coat', 'It is yours.', 'coat');
    await hush(1700);
    await tell('She has both hands on the wheel. The car is not moving.', BOTH);
    await say('mum', 'Who is it on Friday?', 'mum');
    await say('coat', 'Northgate.');
    await say('mum', 'After Friday. Ask me after Friday.', 'mum');
    await tell('In three years it is the first time that she has not said no.', BOTH);
    like('mum', 1);
    note('Mum', 'You said it: "It is yours." She said: "Ask me after Friday."');
  } else {
    await say('coat', 'Northgate is on Friday.', 'coat');
    await say('mum', 'Then you should sleep.', 'mum');
    await tell(
      'You have the question ready. You have had it ready for three years. It is so old by now that it would sound like something you had stolen.',
      BOTH,
    );
    note('Mum', 'You wanted to ask her. Northgate is on Friday. You will ask her after that.');
  }
}

// ---- Tuesday: the queue
const ASK = {
  luca: {
    hello: 'I do not even want the place. I want you to be awake on Friday. And I want the place.',
    won: 'Okay. You are awake. I am going to lie down here for a bit.',
    lost: 'I DID IT! I am above SEN ARAI! Somebody ring my mother! No, wait. She is at work. Ring her at work!',
  },
  zofia: {
    hello: 'Three years I have looked at the back of your shirt. It is a boring shirt.',
    won: 'Fine. Next week. And the week after.',
    lost: 'There. Now you can look at mine.',
  },
  femi: {
    hello: 'It is nothing personal, bro. My mum would like to see my name a bit higher before June.',
    won: 'She will understand. She says that you have kind eyes. I said, you have not seen him play.',
    lost: 'Sorry. I am going to take a photo of that wall. Sorry.',
  },
};
export async function tuesday() {
  await day(
    1,
    'Tuesday',
    'In your first year nobody wanted your place, because you did not have one. Now there is a queue.',
  );
  board();
  await scene(
    'hall',
    {
      coach: { x: -2, z: -10.8, do: 'behind', look: 'sen' },
      sen: { x: -0.6, z: -9.3, do: 'hold', racket: true, look: 'coach' },
      luca: { x: 1.3, z: -10, do: 'hips', racket: true, look: 'sen' },
      zofia: { x: 2.3, z: -10.4, do: 'cross', racket: true, look: 'sen' },
      femi: { x: 3.4, z: -10.2, do: 'hold', racket: true, look: 'sen' },
    },
    {},
    [0.3, 1.55, -5.6, 0.7, 1.15, -11, 46],
  );
  await tell(
    'Luca. Zofia. Femi. They are standing in order of size, and all three of them are looking at your number.',
  );
  await say(
    'coach',
    'They want your place, Arai, and they are right to. One of them. Two, if you like trouble.',
    'coach',
  );
  await say(
    'coach',
    'If you lose, the name goes up and yours goes down. You know how that works. You did it to all of them.',
  );
  let left = ['luca', 'zofia', 'femi'];
  for (let go = 0; go < 2; go++) {
    if (go) {
      await scene(
        'hall',
        {
          sen: { x: -0.6, z: -9.3, do: 'worn', racket: true, look: left[0] },
          [left[0]]: { x: 1.2, z: -10, do: 'hips', racket: true, look: 'sen' },
          [left[1]]: { x: 2.4, z: -10.3, do: 'cross', racket: true, look: 'sen' },
        },
        {},
        ['sen', left[0]],
      );
      await tell("It is five o'clock. The queue has one name less in it, and has not become any shorter.~");
    }
    const id = await pick(
      [
        ...left.map(i => [FOES[i].full, FOES[i].who, i]),
        go && ['Enough. Tomorrow.', 'Your legs would like to be there on Friday.', null],
      ],
      go ? ['sen', left[0]] : undefined,
    );
    if (!id) {
      await say(left[0], 'He is SCARED of us. That is the best thing that has happened to me this week.', left[0]);
      break;
    }
    left = left.filter(i => i !== id);
    await pair(id, {}, { do: 'talk', racket: true }, {}, id);
    await say(id, ASK[id].hello, id);
    const r = await play(id, 'ladder', {
      target: 15,
      eye: beats({ 8: 'The others have stopped playing. It is not because of you. They want to see how it is done.' }),
    });
    if (!r.won && rankOf(id) > rank()) put(id, rank());
    await pair(id, { do: r.won ? 'hold' : 'tired' }, { do: r.won ? 'tired' : 'cheer', racket: true }, {});
    await tell(`${score(r)}.`, ['sen', id]);
    await say(id, ASK[id][r.won ? 'won' : 'lost'], id);
    await closer(id, ['sen', id]);
    if (r.won) await remark(id);
    else {
      board();
      await tell(
        `Coach does not even say anything. She rubs, and writes, and blows on it. You are number ${word(rank())}.`,
        listAt(rank()),
      );
    }
    note(
      full(id),
      r.won
        ? `Wanted your place. ${score(r)}. Did not get it.`
        : `Wanted your place, and has it. ${score(r).split('-').reverse().join('-')}.`,
    );
  }
  await evening({ court: ['carmen', 'daniel', 'aoife'] });
}

// ---- Thursday: he looks like an advertisement for himself
export async function thursday() {
  await day(2, 'Thursday', 'Northgate comes tomorrow. Somebody has swept the floor twice, and it was not Coach.');
  await evening({ slots: 1, first: 'The evening before. Nobody says his name. They say "them".' });
  await scene(
    'hall',
    {
      sen: { x: -3.2, z: -10.6, do: 'hold', look: 'owen' },
      owen: { x: -4.3, z: -10.9, do: 'talk', look: 'sen', turn: 1.2 },
    },
    { night: true, lamp: { x: -3.8, z: -10.8, r: 6 } },
    ['owen', 'sen'],
  );
  await say('owen', 'Nobody has ever taken his locker. You open it, and there it is, and you close it again.', 'owen');
  await tell(
    'Number one. A Riverside shirt, folded into four, with sharp edges. It has been lying there for three years, as if he had only gone to wash his hands.',
    'sen',
  );
  const v = await pick(
    [
      ['(Take it with you.)', 'He should have it back.', 1],
      ['(Close the locker.)', 'He knows where it is.', 0],
    ],
    ['owen', 'sen'],
  );
  w.shirt = !!v;
  if (v) await say('owen', 'He was not very nice, you know. I miss him quite a lot.', 'owen');
  await scene(
    'hall',
    { jo: { x: 0.65, z: -9.4, do: 'film', look: 'sen' }, sen: { x: -0.65, z: -9.5, do: 'pockets', look: 'jo' } },
    { night: true, hold: { phone: 'jo' } },
    'jo',
  );
  await say('jo', 'I went to Northgate. As a spy. They have a café. In the HALL, Sen.', 'jo');
  await tell(
    'Nico, on her small screen, in another white. He looks like an advertisement for himself. He hits forty shuttles into one corner, and nobody is counting them but him.',
    ['jo', 'sen'],
  );
  await say('jo', 'That is not what I wanted to show you. This. When he thinks that he is alone.', 'jo');
  await tell(
    'He sits down next to his bag, takes out something flat, and looks at it for eleven seconds. It is an old photo. It is not in its frame any more.',
    ['jo', 'sen'],
  );
  await say(
    'jo',
    'I made it bigger. That is him when he was young. The father. And there, at the edge, somebody has been cut off. There is only a hand.',
    'jo',
  );
  await say('sen', 'It is a hand.');
  await say('jo', 'It is a hand with your racket in it.', 'jo');
  note('The photo', 'Nico has taken it out of its frame. There is a hand at the edge of it, with your racket.');
}

// ---- Friday: across the net
export async function friday() {
  const mine = rank() === 1,
    t = w.truth.father;
  await day(
    3,
    'Friday',
    'Riverside against Northgate Academy, at home. It is played once. He has not been in this hall for three years.',
  );
  w.tired = Math.min(w.tired, 1);
  await scene(
    'hall',
    {
      nico: { x: -3.5, z: -10.4, do: 'shoulder', racket: true, look: 'coach', turn: 1.2 },
      elias: { x: -4.6, z: -11, do: 'cross', racket: true, look: 'nico', turn: 1.1 },
      coach: { x: -1.2, z: -10.2, do: 'behind', look: 'nico' },
      sen: { x: 0.3, z: -9.3, do: 'hold', racket: true, look: 'nico' },
    },
    { crowd: 0.4, score: 'tense' },
    [0.2, 1.55, -6.2, -2.2, 1.2, -10.8, 44],
  );
  await tell(
    'He comes in first. He is taller. He stops on the step, and looks at the wall with the four rules, and at the ladder, where he is not.',
  );
  await say('nico', 'It is smaller.', 'nico');
  await say('coach', 'It was always this size. You were short.', 'coach');
  await say('elias', 'Is there somewhere one could change?', [-1.9, 1.6, -7.4, -4.4, 1.35, -11, 30]);
  await say('coach', 'There is a corridor. It has worked for thirty years.~', 'coach');
  await pair(
    'nico',
    { do: w.shirt ? 'give' : 'hold', racket: !w.shirt },
    { do: 'shoulder', racket: true },
    { crowd: 0.4, score: 'tense' },
    ['sen', 'nico'],
  );
  if (w.shirt) {
    await tell('You hold out the shirt. He looks at the edges, and sees that nobody has unfolded it.', 'nico');
    await say('nico', 'It will not fit me any more.', 'nico');
    await tell('He takes it. He puts it at the bottom of his bag, under everything else, where the photo is.', [
      'sen',
      'nico',
    ]);
    like('nico', 1);
  }
  if (t === 'now')
    await say(
      'nico',
      'I still know when he leaves. At seventeen. You are the only person who has ever told me.',
      'nico',
    );
  else if (t === 'never')
    await say(
      'nico',
      'You told me once that he had seen the last point. Somebody from Hillcrest told me something else. I have thought about why you would do that.',
      'nico',
    );
  else
    await say('nico', 'Your mother drove me home once. I never worked out why she was so angry with my back.', 'nico');
  await say('sen', 'Is he here?');
  await say('nico', 'My father does not come into this hall any more. He says that it has bad air.', 'nico');
  if (!mine)
    await say(
      'coach',
      `You are number ${word(rank())}. He has asked for you. He has put himself down to that place on their sheet, and he has never in his life put himself down. So go and see what he wants.`,
      null,
    );

  let half = null,
    after = false;
  const r = await play('nico', 'tie', {
    target: 21,
    crowd: 0.5,
    soft: 1.05,
    skipped: [14, 21],
    eye: beats(
      { 4: 'He plays as he used to fold things.', 8: ['luca', 'He sweats! Look! He SWEATS!'] },
      (s, won, game) => {
        if (!half) return null;
        if (!after)
          return (
            (after = true),
            shake(game, 1),
            won
              ? 'The next rally. You do not hear it. You only see it land. Nobody claps.'
              : 'The next rally. You hit it as hard as you can. It goes a long way out, and nobody laughs.'
          );
        return null;
      },
    ),
    said: {
      mine: ['You have grown. It does not help.', 'You still look at the door.', 'Early.', '...', '...'],
      theirs: ['That is new.', 'I showed you that. I remember the day.', '...', '...', 'Say something, Arai.', '...'],
    },
    half: async s => {
      half = s;
      await letter(s);
    },
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.4, false);
  await afterwards(r, half);
  await home(r);
}
// The middle of the match. Everybody you know is in this room, except one.
async function letter(s) {
  const up = s[0] > s[1];
  await scene(
    'hall',
    {
      nico: { x: 0.75, z: -9.3, do: 'hold', racket: true, look: [-0.5, 0.75, -9.2] },
      sen: { x: -0.75, z: -9.4, do: 'worn', racket: true, look: 'nico' },
      luca: { x: -3.1, z: -11, do: 'talk', look: 'nico' },
    },
    { crowd: 0.5, score: 'tense' },
    ['sen', 'nico'],
  );
  await tell(
    `${spoken(s)}. You change ends, and pass each other at the post. He is not looking at the score. He is looking at your hand.`,
  );
  await say('nico', "Where did you get my father's racket?", 'nico');
  await say('sen', 'Lost property.');
  await say('luca', 'Maybe he lost it because he was LOSING!', 'luca');
  await tell('Somebody laughs. Then a lot of people laugh. It is not even a good joke.', ['sen', 'nico']);
  await tell('He has been trained for everything. Nobody has ever trained him for that.', 'nico');
  await say(
    'nico',
    'There is an M on it. He cut it himself, the night before the final. Next to it there was an L.',
    'nico',
  );
  await say('nico', 'Do you know what it stands for?', 'nico');
  const v = await pick(
    [
      ['"Lena."', 'You have never said it out loud in this hall.', 1],
      ['"No."', 'It is not true, and he can see that.', 0],
    ],
    ['sen', 'nico'],
  );
  await say('sen', v ? 'Lena.' : 'No.');
  if (v) await tell('At the edge of the court Coach shuts her eyes.', 'nico');
  sound.score?.(null);
  await say('nico', 'The national final. Lena Ito and Marco Vale. Nine all in the last game.', 'nico');
  await tell('He is not shouting. He has learned to speak so that the last row can hear him.', 'nico');
  await say(
    'nico',
    'She choked. She dropped that racket on the floor, and ran, and left him standing there in front of four thousand people.',
    'nico',
  );
  await say(
    'nico',
    'He has not slept through a night since. On the ninth of March he does not come down to dinner. We put the plate outside his door.',
    'nico',
    { near: 0.9 },
  );
  await say('nico', 'That is your mother, Arai. Your mother is a coward.', 'nico');
  await hush(1900);
  await tell(
    "Somebody's bottle falls off the bench. It rolls across the whole of court two, and nobody stops it.",
    WALL,
  );
  await scene(
    'hall',
    {
      priya: { x: 1.1, z: -10.3, do: 'hips', grim: true, look: [-0.8, 1.4, -8] },
      femi: { x: 2, z: -10.6, do: 'reach', look: 'priya' },
      coach: { x: -1.4, z: -10.8, do: 'behind', grim: true, look: [-0.2, 1.9, -12.3], turn: Math.PI - 0.7 },
      bea: { x: 3.2, z: -10.9, do: 'hold', racket: true, look: 'coach' },
    },
    { crowd: 0.5, score: null },
    [0.4, 1.5, -5.8, 0.6, 1.2, -11, 44],
  );
  await tell('Femi has Priya by the shirt. Bea has her mouth open.');
  await tell(
    'Coach shouts at people who leave a towel on the line. She has not said a word. She has turned to the wall, and she is looking at the place where the paint is.',
    'coach',
  );
  await pair('nico', { do: 'hold' }, { do: 'hold', racket: true }, { crowd: 0.5, score: null }, 'sen');
  await tell('Your mother has never run away from anything. She does not even run for the bus.', 'sen');
  const what = await pick(
    [
      ['Serve.', 'It is your serve. You can do with it what you like.', 'serve'],
      ['"Who told you that?"', null, 'who'],
      ['(Look at the door.)', 'She is thirty metres away.', 'door'],
    ],
    ['sen', 'nico'],
  );
  w.letter = what;
  if (what === 'who') {
    await say('sen', 'Who told you that?');
    await say('nico', 'He did. In the summer. I asked him. It took me three years to ask him.', 'nico');
    await tell('You both had the same three years. He used his.', 'sen');
  } else if (what === 'door') {
    await tell(
      'The door is closed. Behind it there is a car park, and in the car park there is a car, and in the car there is somebody who wants to know if you have eaten.',
      DOOR,
    );
    await say('nico', 'She is out there, is she not? She is always out there.', 'nico');
  } else {
    await tell(
      'You bounce the shuttle on the old racket. Once. Twice. You can feel the two letters under your thumb, the one that is there, and the one that is not.',
      'sen',
    );
    w.stats.smash = Math.min(w.cap, w.stats.smash + 0.3);
  }
  await tell('"Play," says Coach. It is far too quiet. She has to say it again.', ['sen', 'nico']);
  clue('marco', 'Nico saw the letter on your racket. He said it across the net, so that everybody could hear.');
  clue('nineall', 'Nico said it in front of both teams. "She choked."');
  w.behind = !up;
}
async function afterwards(r, half) {
  const mates = others(5.7, ['priya', 'luca', 'zofia', 'femi']),
    us = mates.filter(m => m.won).length + (r.won ? 1 : 0);
  w.ties.push({ week: 1, who: 'Northgate', us, them: 5 - us, mine: r.won });
  await scene(
    'hall',
    {
      sen: { x: -0.7, z: 1.4, do: r.won ? 'worn' : 'tired', racket: true, look: 'nico' },
      nico: { x: 0.7, z: 1, do: 'give', racket: false, look: 'sen' },
    },
    { crowd: 0.45, score: null },
    ['sen', 'nico'],
  );
  await tell(`${score(r)}. Riverside ${us}, Northgate ${5 - us}. People clap as you clap in a church.`);
  await tell('He holds out his hand. He has taken off his wristband for it.', 'nico');
  const v = await pick(
    [
      ['(Take it.)', 'Rule one. Look them in the eye.', 1],
      ['(Leave it there.)', 'Everybody will see that. So will he.', 0],
    ],
    ['sen', 'nico'],
  );
  w.hand = !!v;
  if (v) {
    to('sen', 'nico', { x: -0.4, z: 1.2, do: 'shake' });
    to('nico', 'sen', { x: 0.4, z: 1.2, do: 'shake' });
    await tell('You look him in the eye. It is he who looks away.', ['sen', 'nico']);
  } else await tell('The hand stays there, for longer than he would have liked, in front of all those people.', 'nico');
  to('nico', 'sen', { do: 'hold', x: 0.7 });
  to('sen', 'nico', { do: 'hold', x: -0.7 });
  await say('nico', 'I said it because it is true.', 'nico');
  await say('sen', w.behind ? 'You said it because they laughed.' : 'You said it because you were behind.');
  await tell('He is exact. He thinks about it.', 'nico');
  await say('nico', 'Yes. And it is true.', 'nico');
  like('nico', v ? 1 : -1);
  await scene(
    'hall',
    { nico: { x: 1.72, z: -11.5, do: 'lamp', look: [2.02, 1.98, -12.3], turn: Math.PI - 0.35 } },
    { crowd: 0.2, score: null },
    [0.5, 1.55, -8.4, 1.75, 1.4, -12, 36],
  );
  hold('lamp', null); // the pose is for changing a bulb; his hand is empty here
  await tell(
    'On his way out he passes the ladder. He looks at the first line of it, and lifts his hand as if to straighten something.',
  );
  note(
    'Northgate',
    `You ${r.won ? 'beat' : 'lost to'} Nico, ${score(r)}. Riverside ${us}, Northgate ${5 - us}. Nobody will remember that.`,
  );
  await scene(
    'hall',
    {
      jo: { x: 0.6, z: -9.6, do: 'pockets', grim: true, look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'jo' },
    },
    { night: true, score: null },
    'jo',
  );
  await say('jo', 'I stopped filming. When he said it.', 'jo');
  await tell('You look at her.', ['sen', 'jo']);
  await say('jo', 'I did not stop filming.', 'jo');
}

// ---- the kitchen
async function home(r) {
  await ui.curtain(true);
  await scene(
    'home',
    {
      dad: atTable(0.45, { look: 'coat' }),
      coat: { x: 159.75, z: -0.95, do: 'hold', racket: true, look: 'mum' },
      mum: { x: 161.35, z: -1.45, do: 'idle', look: [161.5, 1.0, -2], turn: 2.6 },
    },
    { score: null },
    KITCHEN,
  );
  await tell(
    'She did not ask by how much. You did not say. It was a very short drive, and it took as long as it always takes.',
  );
  await tell(
    'Dad has made rice. He looks at you, and then he looks at her back. The racket is still in your hand.',
    KITCHEN,
  );
  const v = await pick(
    [
      ['(Put the racket on the table.)', 'Between the plates. Where she has to look at it.', 'press'],
      ['(Take a tea towel.)', 'She is washing up. She does that when she cannot do anything else.', 'towel'],
    ],
    KITCHEN,
  );
  F().table = v;
  if (v === 'press') await press(r);
  else await towel(r);
}
async function press() {
  reckon('2table', 'now');
  await scene(
    'home',
    {
      dad: atTable(0.45, { look: [160, 0.8, 0.4] }),
      coat: atTable(-0.45, { look: 'mum' }),
      mum: { x: 161.05, z: -1.25, do: 'idle', look: [160, 0.8, 0.4], turn: -0.6 },
    },
    { score: null, hold: { offered: [160, 0.81, 0.35, 0.9, 1.57] } },
    KITCHEN,
  );
  sound.tune(0, 0.13, 1.2);
  await say('coat', 'Did you run?', 'coat');
  await tell('Dad stops chewing.', 'dad');
  await tell(
    'She looks at the M. Then she looks at the place beside it, where the wood is torn. She looks at it as you look at your own handwriting.',
    'mum',
  );
  await tell('Nobody scratched her out. She did that herself.', 'coat');
  await say('coat', 'Everybody knew but me. Nico knew. He said it in front of all of them.', 'coat');
  if (w.truth['2name'] === 'now')
    (await say('coat', 'You said after Friday. It is after Friday.', 'coat'), await say('mum', 'Yes.', 'mum'));
  else
    (await say('mum', 'You never asked me.', 'mum'),
      await say('coat', 'I asked you once.'),
      await say('mum', 'Once.', 'mum'));
  await say('mum', 'What did he say? Say it exactly.', 'mum');
  await say('coat', 'That you choked. That you dropped it, and ran, and left him standing there.', 'coat');
  to('dad', 'mum', { do: 'lap' });
  await say('dad', 'Lena.', 'dad');
  await say('mum', 'No.', 'mum');
  await tell('She says it to him, and not to you.', KITCHEN);
  await hush(1500);
  await say('mum', 'I will drive you there. I will wait outside. That is what I can do.', 'mum');
  await say('mum', 'Do not ever put that on my table again.', 'mum');
  await tell('She takes your plate. You have not eaten anything. She washes it.', KITCHEN);
  like('mum', -2);
  note('Mum', '"I will drive you there. I will wait outside. Do not ever put that on my table again."');
}
// Ten minutes, in socks.
async function towel() {
  reckon('2table', 'after');
  await scene(
    'home',
    {
      dad: atTable(0.45, { look: 'coat' }),
      coat: { x: 160.35, z: -1.15, do: 'talk', look: 'mum' },
      mum: { x: 161.4, z: -1.35, do: 'idle', look: 'coat', turn: -0.9 },
    },
    { score: null, hold: { cloth: 'coat' } },
    KITCHEN,
  );
  await tell(
    'She washes. You dry. Dad says that he has to look at something on the taxi. There is nothing wrong with the taxi.',
    KITCHEN,
  );
  await scene(
    'home',
    {
      coat: { x: 160.25, z: -1.1, do: 'talk', look: 'mum' },
      mum: { x: 161.3, z: -1.3, do: 'idle', look: 'coat', turn: -1 },
    },
    { score: null, hold: { cloth: 'coat' } },
    ['coat', 'mum'],
  );
  await tell('There were three plates. You are drying the seventh.');
  await say('mum', "Vale's boy.", 'mum');
  await say('coat', 'Yes.');
  await say('mum', 'What did he say? Say it exactly.', 'mum');
  await say('coat', 'Nine all. That you dropped it, and ran.', 'coat');
  await tell('She turns off the water. It is the loudest thing that has happened all evening.', 'mum');
  await say('mum', 'Give me that.', 'mum');
  hold('cloth', 'mum');
  to('coat', 'mum', { do: 'idle' });
  await tell(
    'The towel. She rolls it up, tight, and takes the end of it in her right hand. Her thumb lies down flat on the wide side, by itself, as a cat lies down.',
    'mum',
  );
  await say(
    'mum',
    'You decide, and then your shoulder tells everybody. He knew where every shuttle was going before you did.',
    'mum',
  );
  await say('coat', 'You were not there.', 'coat');
  await say('mum', 'I have heard you tell it for three years. I can hear a shoulder.', 'mum');
  sound.tune(0, 0.13, 1.2);
  to('mum', 'coat', { do: 'carry' });
  await tell(
    'She takes her shoes off. She stands on the kitchen tiles in her socks, and lifts a tea towel.',
    ['coat', 'mum'],
    { near: 1.15 },
  );
  await say('mum', 'Where does it go?', 'mum');
  const one = await pick(
    [
      ['Left.', null, 'left'],
      ['Right.', null, 'right'],
    ],
    ['coat', 'mum'],
  );
  await tell(
    `You are at the ${one === 'left' ? 'fridge' : 'door'} already when you see that the towel has not moved. Now it moves. It goes ${one === 'left' ? 'right' : 'left'}.`,
    ['coat', 'mum'],
  );
  await say('mum', 'They watch your shoulder. So lie with your shoulder.', 'mum');
  await say('mum', 'Again. Where?', 'mum');
  const two = await pick(
    [
      ['Left. This time I saw it.', null, 'left'],
      ['Right. It is right.', null, 'right'],
    ],
    ['coat', 'mum'],
  );
  await tell(
    `${two === 'left' ? 'Right' : 'Left'}. You never saw anything. She showed you something, and you bought it.`,
    'coat',
  );
  await say(
    'mum',
    'Everything in you says now. Then you wait. One breath. Let them go. Then you play it to where they were.',
    'mum',
  );
  await say('mum', 'Where?', 'mum');
  const three = await pick(
    [
      ['Left.', null, 0],
      ['Right.', null, 0],
      ['I do not know.', null, 1],
    ],
    ['coat', 'mum'],
  );
  if (three) await say('mum', 'Good. Now you are looking.', 'mum');
  else
    (to('mum', 'coat', { do: 'behind' }),
      await tell('It goes nowhere. She has it behind her back.', 'mum'),
      await say('mum', 'And now?', 'mum'),
      await say('coat', 'I do not know.'),
      await say('mum', 'Good. Now you are looking.', 'mum'));
  to('mum', 'coat', { do: 'carry' });
  await tell(
    'There is colour in her face. She is breathing through her mouth. For ten minutes, on nine square metres of tiles, she is the best player that you have ever seen, and it is not close.',
    'mum',
    { near: 1.2 },
  );
  taught('hold', 'mum', 0.35);
  learn('timing', 0.4);
  learn('control', 0.3);
  await say('coat', 'What was the score?', 'coat');
  await tell('You do not say when. She does not ask you when.', ['coat', 'mum']);
  await say('mum', 'Three all. He served short. He always served short when he was ahead of himself.', 'mum');
  await tell('She shows you. One step on the tiles, and the towel comes up.', 'mum');
  await threeAll('Mum showed you one point of it, with a tea towel. She was not afraid. She was enjoying herself.');
  await scene(
    'home',
    {
      coat: { x: 160.6, z: -0.95, do: 'idle', look: 'mum' },
      mum: { x: 159.7, z: -1.5, do: 'carry', look: [159.05, 1.6, -2.3], turn: Math.PI + 0.6 },
    },
    { score: null, hold: { cloth: 'mum' } },
    [160.7, 1.5, 0.5, 159.4, 1.4, -2.3, 38],
  );
  await tell(
    'She turns round after the point, as you do. And there is a window, and it is dark outside, and there is somebody in it with a racket in her hand.',
  );
  await hush(1900);
  await tell('She unrolls the towel. She dries her hands on it. They have been dry for a long time.', 'mum');
  await say('mum', 'It is late.', 'mum');
  like('mum', 2);
  note(
    'Mum',
    '"They watch your shoulder. So lie with your shoulder." Ten minutes, in her socks. Then she saw herself in the window.',
  );
}
export const next = () =>
  F().table === 'towel'
    ? 'Next week everybody knows whose son you are, and you know something that they do not. Hillcrest come on Friday. Coach has begun to write the sheet, and does not want any help with it.'
    : 'Next week everybody knows whose son you are. At home nobody mentions it, very carefully. Hillcrest come on Friday. Coach has begun to write the sheet, and does not want any help with it.';
