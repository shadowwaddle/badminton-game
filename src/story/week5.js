// Week five: the District. Three matches in one day, a chair in the front row, and eleven kilometres in the rain.
import {
  w,
  say,
  tell,
  ask,
  open,
  day,
  move,
  hold,
  inCar,
  atTable,
  shot,
  ahead,
  board,
  ui,
  sound,
  sfx,
  pick,
  two,
  PI,
} from './kit.js';
import { play, rank, like, learn, note, clue, word, reckon, saw, knows } from './year.js';
import { evening } from './evening.js';
import { king, points } from './ladder.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36],
  KITCHEN = [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42];
const main = () => rank() <= 6 || w.sheet === 'passed';

export async function monday() {
  w.main = main();
  await day(0, 'Monday', 'The draw is up. Lines, boxes and names. It looks like something that has already happened.');
  board();
  await open(
    'hall',
    {
      nico: { x: 1.2, z: -10.6, turn: PI - 0.3, do: 'cross', look: [2.05, 1.6, -12.3] },
      sen: { x: -0.4, z: -10.2, turn: PI - 0.4, do: 'hold', racket: true, look: 'nico' },
    },
    {},
    ['sen', 'nico'],
  );
  if (w.main) {
    await tell('Your name is in the same half as his. If you both win once, you meet before the final.');
    await say('nico', 'My father is coming. He has taken the day off. He has never taken a day off.', 'nico');
  } else {
    await tell(
      'Your name is on the second sheet, the one for everybody else. It is the same hall and the same day, on court four, next to the toilets.',
    );
    await say('nico', 'My father is coming. He has taken the day off. He has never taken a day off.', 'nico');
  }
  await say('sen', 'Is that good?');
  await tell('He thinks about it for longer than you expected.', 'nico');
  await say('nico', 'He is bringing his own chair.');
  note(
    'The District',
    w.main ? 'Friday. You are in the same half as Nico.' : 'Friday. You play in the second draw, on court four.',
  );
  await evening({ quiet: true });
}
export async function tuesday() {
  await day(
    1,
    'Tuesday',
    w.truth.sheet === 'now' && w.sheet === 'told'
      ? 'Priya sleeps in the lunch break, on two chairs, with a note on her: DO NOT WAKE. CHAMPION.'
      : 'Priya is in the hall before school. She plays three matches in a row against anyone she can find, and looks at the clock.',
  );
  await king();
  await evening({});
}
export async function wednesday() {
  await day(
    2,
    'Wednesday',
    'The last ladder day before the District. Nobody wants to get hurt, and everybody wants to be one higher.',
  );
  board();
  await points({ first: false });
}
export async function thursday() {
  await day(3, 'Thursday', 'The evening before. Go to bed, says Coach. Nobody goes to bed.');
  await evening({ slots: 1, roof: true });
  await open(
    'home',
    {
      mum: { x: 161.05, z: -1.15, turn: -0.6, do: 'idle', look: [160.5, 0.95, 0.5] },
      coat: atTable(-0.45, { look: 'mum' }),
      dad: atTable(0.45, { look: 'coat' }),
    },
    { hold: { sandwich: 'mum' } },
    KITCHEN,
  );
  await tell('Mum is making sandwiches for tomorrow. She makes two of everything, and wraps them separately.');
  await say('coat', 'I cannot eat two.');
  await say('mum', 'Then you will eat one.', 'mum');
  await say('dad', 'Who is the other one for?', 'dad');
  await say('mum', 'There is always somebody.', 'mum');
  await tell('She says it the way other people say that it might rain.', KITCHEN);
  w.tired = 0;
}

// ---- Friday
const court = (who, cam, more) => open('hall', who, { crowd: 0.6, bare: true, kind: 'national', ...more }, cam);
const lines = { won: 'You are through.', lost: 'You are out.' };
export async function friday() {
  const paid = w.sheet !== 'told'; // Priya plays in the morning
  await day(4, 'Friday', 'The District. One loss, and you are a spectator.');
  await court(
    {
      coach: { x: 0.4, z: -10.6, turn: 0, do: 'behind', look: 'sen' },
      dana: { x: 1.5, z: -10.3, turn: -0.5, do: 'study', look: 'coach' },
      sen: { x: -0.9, z: -9.4, turn: PI - 0.5, do: 'hold', racket: true, look: 'coach' },
      priya: { x: -2.6, z: -8.6, turn: 0.9, do: paid ? 'worn' : 'cheer', racket: true, grim: paid, look: [0, 1.3, -5] },
    },
    'priya',
    { hold: { book: 'dana' } },
  );
  if (paid) {
    await tell(
      "Ten o'clock. Priya has already won three matches. Her shirt is dark with it. She is standing on her right leg, and she looks up when you look away.",
    );
    if (w.sheet === 'passed' && rank() > 6)
      await tell('On your back there is a paper number. Under the glue you can still read whose it was.', 'sen');
  } else
    await tell(
      "Ten o'clock. Priya is jumping on the spot. In the third row there is a very small old woman with a laminated ticket around her neck.",
    );
  await say('coach', 'I have nothing to tell you today that I have not told you with a broom.', 'coach');
  w.main ??= main();
  const beat = w.main ? await mainDraw() : await second();
  await priyas(paid);
  await ending(beat);
}
async function mainDraw() {
  const r1 = await play('hill', 'tie', {
    kind: 'national',
    target: 15,
    crowd: 0.5,
    soft: -0.5,
    eye: once11('He has a new racket. He bought it because of you. He told his whole school.'),
  });
  await score(
    'hill',
    r1,
    r1.won
      ? 'I trained for you for five weeks. FIVE WEEKS.'
      : 'I have a photo of you over my bed. It is not a compliment. It is a target.',
  );
  if (!r1.won) return watch();
  await court(
    {
      nico: { x: 0.9, z: -9.3, turn: 1, do: 'hold', racket: true, look: 'father' },
      sen: { x: -0.9, z: -9.3, turn: PI / 2, do: 'worn', racket: true, look: 'nico' },
      father: { x: 3.4, z: -10.6, turn: -0.9, do: 'behind', look: 'nico' },
    },
    ['sen', 'nico'],
  );
  await tell(
    'The semi-final. He has put the sign on the chair again, and this time there is somebody next to it. The man does not sit.',
  );
  move('nico', { look: 'sen', turn: -PI / 2 });
  await say('nico', 'Do not hold back.', 'nico');
  await say('sen', 'I never have.');
  let gone = false;
  const r = await play('nico', 'trial', {
    kind: 'national',
    target: 21,
    crowd: 0.65,
    soft: 1.3,
    skipped: [16, 21],
    eye: ([a, b]) =>
      !gone && Math.max(a, b) >= 17
        ? ((gone = true),
          'The man in the good coat looks at his watch. He picks up his chair and leaves. Nico has his back to him.')
        : null,
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await court(
    {
      nico: { x: 0.9, z: -9.3, turn: 1, do: r.won ? 'worn' : 'hold', racket: true, look: [3.4, 1, -10.6] },
      sen: { x: -0.9, z: -9.3, turn: PI / 2, do: r.won ? 'hold' : 'tired', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
  );
  await tell(
    `${r.score[0]}-${r.score[1]}. ${r.won ? 'You have beaten him, and there is nothing to excuse it with.' : 'He is in the final.'}`,
  );
  await tell(
    'He turns round to the front row. There is a sign, and a square on the floor where a chair has been.',
    'nico',
  );
  note(
    'The semi-final',
    `You ${r.won ? 'beat' : 'lost to'} Nico, ${r.score[0]}-${r.score[1]}. His father left at seventeen.`,
  );
  if (!r.won) {
    await say('nico', 'He will be getting the car.', 'nico');
    await tell(
      'The final takes twenty minutes. Nico plays it against Mei Lin Zhou, and against a chair. She wins 21-9.',
      ['sen', 'nico'],
    );
    return 'semi';
  }
  await court(
    {
      mei: { x: 0.9, z: -9.3, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.3, turn: PI / 2, do: 'worn', racket: true, look: 'mei' },
    },
    'mei',
  );
  await say(
    'mei',
    w.done.stranger
      ? 'You again. I told them not to waste my fuel, and here you are.'
      : 'You are the one with the wooden racket. I have driven past your school.',
    'mei',
  );
  const f = await play('mei', 'trial2', {
    kind: 'national',
    target: 21,
    crowd: 0.75,
    soft: 1.1,
    eye: once11('Your legs have played three matches. She looks as if she had just got out of bed.'),
  });
  sfx.crowd(f.won ? 'won' : 'lost', 0.8, f.won);
  await score(
    'mei',
    f,
    f.won
      ? 'Well. Somebody had to, some time. I am glad it was somebody strange.'
      : 'Come and find me when you can jump. You are playing on one floor. I am playing on two.',
  );
  if (f.won)
    (await tell(
      'It is a small cup. It has a dent in it. It is the most beautiful thing that you have ever held, and you look at the door.',
      'sen',
    ),
      (w.cup = true));
  note(
    'The final',
    f.won
      ? `You won the District, ${f.score[0]}-${f.score[1]}.`
      : `You lost the final to Mei Lin Zhou, ${f.score[0]}-${f.score[1]}. "You are playing on one floor."`,
  );
  return 'beat';
}
async function second() {
  await tell(
    'Court four. The door of the toilets squeaks. You are playing in front of eleven people, and four of them are waiting.',
    'sen',
  );
  let won = 0;
  for (const [id, soft, text] of [
    [
      'east',
      0.8,
      ['It was an honour. Really. I will write to you.', 'Thank you. You were very close. I was very frightened.'],
    ],
    ['hill', 0, ['Second draw. Me. Because of YOU. In week one. Do you know that?', 'Ha! HA! That is for week one!']],
    [
      'salt',
      -0.3,
      ['Your left side is fine now. I will tell them to throw the film away.', 'Left. In the end it was left again.'],
    ],
  ]) {
    const r = await play(id, 'tie2', {
      kind: 'national',
      target: 15,
      crowd: 0.2,
      soft,
      corner: id === 'salt' ? 0.4 : 0,
    });
    await score(id, r, text[r.won ? 0 : 1]);
    if (!r.won) break;
    won++;
  }
  if (won === 3)
    (await tell(
      'You win the second draw. They have not made a cup for it. They give you a voucher for shuttles, and you keep it for the rest of your life.',
      'sen',
    ),
      (w.voucher = true));
  note(
    'The District',
    won === 3
      ? 'You won the second draw, on court four.'
      : `You won ${word(won).replace('no', 'nothing')} on court four${won ? ', and then you lost' : ''}.`,
  );
  return watch();
}
const once11 = text => {
  let on = false;
  return ([a, b]) => (!on && Math.max(a, b) === 11 ? ((on = true), text) : null);
};
async function score(id, r, text) {
  await court(
    {
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: r.won ? 'worn' : 'tired', racket: true, look: id },
      [id]: { x: 0.8, z: -9.4, turn: -PI / 2, do: r.won ? 'tired' : 'hold', racket: true, look: 'sen' },
    },
    ['sen', id],
  );
  await tell(`${r.score[0]}-${r.score[1]}. ${r.won ? lines.won : lines.lost}`);
  await say(id, text, id);
}
// Whoever is out sits down behind a man who does not sit down.
async function watch() {
  await court(
    {
      father: { x: 1.2, z: -9.9, turn: 0, do: 'behind', look: [0, 1.4, 0] },
      sen: { x: -0.9, z: -10.8, turn: 0.4, do: 'cross', look: 'father' },
    },
    [2.8, 1.65, -6.6, 0, 1.3, -10.4, 40],
  );
  await tell(
    'You watch the final from the back. Nico and Mei Lin Zhou. In front of you stands a man in a good coat, next to a chair that he has brought and does not use.',
  );
  await tell(
    'Seventeen all. Nico is playing better than you have ever seen anybody play. He does not look round. He is saving it for the end.',
    'father',
  );
  await tell('The man looks at his watch. He folds the chair. He walks past you, and he smells of rain already.', [
    'sen',
    'father',
  ]);
  await tell(
    'Nico loses, 19-21. He turns round to the front row. You see his face before he has time to put it away.',
    'sen',
  );
  note('Nico', 'He lost the final by two points. His father left at seventeen all. Only you saw it.');
  return 'watched';
}
async function priyas(paid) {
  await court(
    {
      priya: { x: 0.7, z: -9.4, turn: -PI / 2, do: paid ? 'tired' : 'cheer', grim: paid, racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.4, turn: PI / 2, do: 'worn', look: 'priya' },
    },
    ['sen', 'priya'],
  );
  if (paid) {
    await tell(
      "Priya's fifth match of the day. She was two points up when her leg stopped listening. She lost by two.",
    );
    await say('priya', 'Do not say anything nice.', 'priya');
    const v = await pick(
      [
        ['It should have been your second match.', 'It is true, and it is your fault.', 1],
        ['(Get the ice.)', 'You say nothing about the sheet. She knows anyway.', 0],
      ],
      ['sen', 'priya'],
    );
    w.ice = !v;
    if (v)
      (await say('priya', 'Yes. It should.', 'priya'),
        await tell('She looks a little better. You would not have thought that the truth could do that.', 'priya'),
        like('priya', 2));
    else
      (await court(
        {
          priya: { x: 0.45, z: -9.4, turn: -0.5, do: 'post', grim: true, look: [0.2, 2.6, -6.4] },
          sen: { x: -0.1, z: -9.2, turn: 1.6, do: 'kneel', look: [0.4, 0.5, -9.3] },
        },
        [-0.5, 1.5, -6.3, 0, 0.95, -9.4, 38],
        { hold: { peas: [0.4, 0.52, -9.24, 0.7] } },
      ),
        await tell(
          'She lets you put it on her knee. She looks at the ceiling. "My grandmother thought that it was wonderful," she says. "She has never seen anybody lose before."',
          [-0.5, 1.5, -6.3, 0.1, 0.9, -9.4, 36],
        ),
        like('priya', 1));
    note('Priya', 'Five matches in one day. She lost the last one by two points, on one leg.');
  } else {
    await say('priya', 'SEMI-FINAL! I was in a SEMI-FINAL! She beat me, and then she asked for my NAME!', 'priya');
    await tell('In the third row, a very small old woman is showing her ticket to everybody around her.', [
      'sen',
      'priya',
    ]);
    like('priya', 1);
    note('Priya', 'She reached the semi-final. Her grandmother is having the ticket framed.');
  }
}
async function ending() {
  await rainroad();
}
// ---- "Get in."
async function rainroad() {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
  sound.engine(0.7);
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'mum' }),
    },
    { night: true },
    BOTH,
  );
  ahead('drive');
  await say('mum', w.cup ? 'That is a cup.' : 'Seatbelt.', 'mum');
  await tell(
    'The road from the District goes through the woods. There are no lamps on it. It rains as if it had been told to.',
    BOTH,
  );
  const drive = (how, more = {}) =>
    open(
      'car',
      {
        mum: inCar('mum', 0.38, { do: how, look: [59.7, 1.2, 6] }),
        coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'mum' }),
      },
      { night: true, ...more },
      BOTH,
    );
  move('mum', { look: [59.7, 1.2, 6] });
  await open(
    'street',
    { nico: { x: -0.5, z: -2.6, turn: PI, do: 'post', look: [-0.5, 1.5, -20], away: false } },
    { rain: true, night: true, hold: { bag: 'nico' } },
    [0.1, 1.6, 2.6, -0.4, 1.15, -4, 32],
  );
  await tell(
    'There is somebody on the road. White. All in white, with a bag on one shoulder. He walks exactly in the middle of his lane, with a straight back, and he does not turn round for the lights.',
  );
  await drive('drive');
  await say('coat', 'That is Nico.', 'coat');
  sound.engine(0.25);
  await drive('wheel');
  ahead('red');
  await tell(
    'She brakes. She sits there with both hands on the wheel, and looks at his back. She looks at it for a second too long.',
    'mum',
  );
  ui.hush();
  await ui.wait(ui.auto.on ? 0 : 1200);
  await tell('She leans across you, and opens the door.', BOTH);
  await say('mum', 'Get in.', 'mum');
  // he sits in front, next to her
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      nico: inCar('nico', -0.38, { do: 'lap', look: [59.8, 1.2, 6] }),
      coat: inCar('coat', -0.02, { z: -0.72, do: 'lap', look: 'nico' }),
    },
    { night: true },
    BOTH,
  );
  ahead('drive');
  await tell('He sits in front. The water runs out of his sleeves, and he says sorry to the seat.');
  await tell('Eleven kilometres. Nobody speaks for the first four.', BOTH);
  hold('sandwich', 'mum');
  move('mum', { do: 'reach' });
  await tell(
    'Mum puts one hand into the bag beside her, and holds something out to him, without looking. It is a sandwich. It is wrapped separately.',
    BOTH,
  );
  move('mum', { do: 'drive' });
  await say('nico', 'Thank you. My father had to go. There was something at work.', 'nico');
  await tell('It is Friday evening. Nobody says so.', BOTH);
  move('nico', { look: [59.85, 1.2, 1] });
  await say('nico', 'Arai. You could see the front row. Did he see the last point?', 'nico');
  await tell('Mum looks into the mirror. You can see her eyes in it, and nothing else.', 'mum');
  const v = await pick(
    [
      ['No. He left at seventeen.', 'He asked you.', 'now'],
      ['Yes. He saw all of it.', 'It would be kind.', 'never'],
      ['(Say nothing.)', 'Then somebody else will have to tell him.', 'after'],
    ],
    BOTH,
  );
  reckon('father', v);
  if (v === 'now') {
    await tell('He nods. He looks out of the window for a kilometre.', 'nico');
    await say('nico', 'He always goes at seventeen. I thought, if I never turn round, then I do not know it.', 'nico');
    await say('nico', 'Thank you for saying it.');
    like('nico', 3);
  } else if (v === 'never') {
    await say('nico', 'Good.', 'nico');
    await tell(
      'He sits up a little straighter. He eats the sandwich in very small bites, as if it were a prize.',
      'nico',
    );
    like('nico', 1);
  } else {
    await tell('The wipers go across four times.', BOTH);
    await say('mum', 'He drove past me at ten to five.', 'mum');
    await tell('Nico looks at her. His match was over at five.', BOTH);
    await say('nico', '... Thank you.', 'nico');
    like('nico', 1);
  }
  ahead('parked');
  sound.engine(0.2);
  await tell('A big house with one light on. He gets out, and closes the door so that it makes no noise.', BOTH);
  await say('nico', 'Thank you, Mrs Arai.', 'nico');
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [59.4, 1.25, 4] }),
      coat: inCar('coat', -0.02, { z: -0.72, do: 'lap', look: 'mum' }),
    },
    { night: true, still: true, hold: { paper: [59.62, 0.57, 0.08, 0.2, -1.35] } },
    'mum',
  );
  await tell('She waits until he has gone in. Then she waits a little longer.');
  await say('mum', "He has his father's back.", 'mum');
  await say('coat', "How do you know his father's back?", BOTH);
  sound.tune(2, 0.17, 1.2);
  if (v === 'never')
    (await say('mum', 'That was kind, what you told him.', 'mum'),
      await say('mum', 'Do not do it again. Somebody else will have to tell him, and it will be worse.', 'mum'));
  else if (v === 'now')
    (await say('mum', 'You told him.', 'mum'),
      await say('coat', 'He asked.', BOTH),
      await tell(
        'She puts her hand on the back of your neck for a moment. She has not done that since you were small.',
        BOTH,
      ));
  else
    (await say('mum', 'When somebody asks you a thing like that, you answer.', 'mum'),
      await tell('She says it to the windscreen, and not to you.', BOTH));
  await tell(
    "On the seat in front of you lies a piece of paper. It is the sign from his father's chair. He has folded it into four, with sharp edges.",
    [59.95, 1.55, 0.95, 59.62, 0.55, 0.05, 34],
  );
  clue('mum', '"He has his father\'s back." She would not say how she knew.');
  note(
    'Get in',
    {
      now: 'Mum stopped for Nico in the rain. He asked, and you told him the truth.',
      never: 'Mum stopped for Nico in the rain. He asked, and you told him something kind.',
      after: 'Mum stopped for Nico in the rain. He asked, and you left it to her.',
    }[v],
  );
  await ui.wait(ui.auto.on ? 0 : 1200);
  ui.rain(false);
  sound.quiet();
}
export const next5 = () =>
  'Next week is the last one. One match each, and then Coach writes the ladder in ink. Everybody who has beaten you this year has done it from the air. You are still standing on the floor.';
