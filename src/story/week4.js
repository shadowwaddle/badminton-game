// Week four: the sheet. No matches that count. The loser tells the truth, and there is something you have not told Priya.
import {
  w,
  say,
  tell,
  ask,
  open,
  day,
  move,
  inCar,
  atTable,
  shot,
  ahead,
  board,
  ui,
  sound,
  hall,
  pick,
  two,
  PI,
} from './kit.js';
import { play, rank, like, learn, note, clue, word, reckon, saw, knows } from './year.js';
import { evening } from './evening.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36];
export const six = () => rank() <= 6;

export async function monday() {
  await day(0, 'Monday', 'Open week. Nothing counts. The court is lit until nine, and anybody may ask anybody.');
  board();
  await open(
    'hall',
    {
      coach: { x: 0, z: -10.9, turn: 0, do: 'behind', look: 'sen' },
      sen: { x: -1.2, z: -9.2, turn: PI - 0.6, do: 'hold', racket: true, look: 'coach' },
      priya: { x: 1.1, z: -9.3, turn: PI + 0.5, do: 'hold', racket: true, look: 'coach' },
      milo: { x: 2.4, z: -10.4, turn: -1.2, do: 'cross', look: 'coach' },
    },
    {},
    'coach',
  );
  await say(
    'coach',
    'You know how open week goes. Play whom you like. The loser tells the truth. One question. Then it is forgotten.',
  );
  await say('priya', 'It is never forgotten. Last year Milo told us about the hamster.', 'priya');
  await say('milo', 'We said we would not talk about the hamster.', 'milo');
  await dana();
  await evening({ quiet: true, slots: 1 });
}
async function dana() {
  await open(
    'hall',
    {
      dana: { x: 0.7, z: -10.2, turn: -PI / 2, do: 'give', look: 'sen' },
      sen: { x: -0.7, z: -10.2, turn: PI / 2, do: 'hold', racket: true, look: 'dana' },
    },
    { night: true, hold: { paper: 'dana' } },
    ['sen', 'dana'],
  );
  await say('dana', 'You sat in front. In the bus.', 'dana');
  await say('sen', 'Yes.');
  await say('dana', 'Then you can read this.');
  await tell(
    "The sheet for the District. Six names, in Coach's writing, with a stamp on it. Vale. Reyes. Four more. You read it twice.",
    'dana',
  );
  await tell('Where it should say NAIR, P., it says ITO, L.', 'sen');
  await say('sen', 'Who is Ito?');
  await say('dana', 'Nobody. I have been through every list we have. There is no Ito in this school.', 'dana');
  clue('ito', 'On the sheet for the District, where Priya should be. Coach wrote it.');
  await tell('An L. You look at the racket in your hand, at the place where the wood is torn.', 'sen');
  await say(
    'dana',
    'It can be changed until Thursday at noon. Coach has to sign it. After that, Priya is not in the District.',
  );
  if (six())
    await say(
      'dana',
      'And if somebody says it out loud, they will ask how it got there. Then it is over for Coach. She has asked me for the same thing as you. Not a word.',
      'dana',
    );
  else
    await say(
      'dana',
      'There is a first reserve, if somebody does not turn up. It is you. I thought that you should hear that from me and not from the wall.',
      'dana',
    );
  await say('sen', 'Why are you telling me?');
  await say(
    'dana',
    "Because I have known since eight o'clock, and I have not told anybody, and I do not like who that is.",
    'dana',
  );
  note('The sheet', "ITO, L. stands where Priya's name should be. It can be changed until Thursday at noon.");
  await decide('mon');
}
// The same question until somebody has answered it: you, or the clock.
async function decide(when) {
  if (w.sheet) return;
  const v = await pick(
    [
      [
        'Go to Priya.',
        when === 'noon'
          ? 'Ten to twelve. She will ask how long you have known.'
          : 'She will be angry with somebody she loves.',
        'priya',
      ],
      ['Go to Coach, alone.', 'Nobody else has to know. She only has to sign it, and not forget it.', 'coach'],
      when === 'noon'
        ? [
            'Let it be twelve.',
            six() ? 'Priya does not play, and nobody asks Coach anything.' : 'Priya does not play. You do.',
            'no',
          ]
        : ['Not yet.', 'It is only ' + { mon: 'Monday', wed: 'Wednesday' }[when] + '.', null],
    ],
    when === 'mon' ? ['sen', 'dana'] : undefined,
  );
  if (v === 'priya') await toPriya(when);
  else if (v === 'coach') await toCoach(when);
  else if (v === 'no') {
    w.sheet = 'passed';
    reckon('sheet', 'after');
    note('The sheet', 'Thursday, noon. You knew, and you said nothing.');
  }
}
async function toPriya(when) {
  w.sheet = 'told';
  reckon('sheet', 'now');
  await two('priya', { do: 'hold' }, { do: 'hold', racket: true, grim: true }, {}, 'priya');
  await say('sen', 'You are not on the sheet.');
  await say('priya', 'Which sheet?');
  await say('sen', 'The District. There is another name there. It was a mistake.');
  await tell('She does not shout. She puts her racket down on the floor, very gently, as if it were asleep.', 'priya');
  if (when !== 'mon') {
    await say('priya', 'How long have you known?', 'priya');
    await say('sen', 'Since Monday.');
    await say('priya', 'It is ' + (when === 'wed' ? 'Wednesday' : 'Thursday') + ', Sen.');
    like('priya', when === 'wed' ? -1 : -2);
  } else like('priya', 2);
  await open(
    'hall',
    {
      coach: { x: 1, z: -10.4, turn: -PI / 2 - 0.2, do: 'study', look: [0.6, 1, -10] },
      priya: { x: -0.6, z: -10, turn: PI / 2, do: 'cross', grim: true, look: 'coach' },
      sen: { x: -1.6, z: -9.4, turn: PI / 2 + 0.3, do: 'pockets', look: 'coach' },
    },
    {},
    'coach',
  );
  await tell('Coach reads the sheet. She reads the name on it as you would read a letter.', 'coach');
  await say('priya', 'That is my place. Who is that?', 'priya');
  await say('coach', 'She was never late for a District. Not once.', 'coach');
  await say('priya', 'But who IS she?');
  await tell(
    'Coach crosses it out. She writes NAIR, and then P, and signs it. Her hand is not quite steady on the P.',
    'coach',
  );
  await say('coach', 'I am sorry, Priya.');
  await tell('Nobody in this hall has ever heard her say that.', ['priya', 'coach']);
  like('coach', -1);
  note(
    'Priya',
    when === 'mon'
      ? 'You told her at once. She is on the sheet. She knows something about Coach now, and wishes that she did not.'
      : 'You told her in time, but not at once. She has noticed the difference.',
  );
}
async function toCoach() {
  w.sheet = 'pocket';
  reckon('sheet', 'now');
  await two('coach', { do: 'give', racket: false }, { do: 'idle' }, { night: true, hold: { paper: 'sen' } }, [
    'sen',
    'coach',
  ]);
  await say('sen', 'You wrote the wrong name.');
  await tell('She takes the sheet. She holds it further away, and then nearer.', 'coach');
  await say('coach', 'Ito.', 'coach');
  await tell('She says it as if somebody might answer.', 'coach');
  await say('sen', 'It should be Priya.');
  await say('coach', 'I know what it should be.');
  await tell('She crosses it out, writes the right name, and signs. She folds it twice.', ['sen', 'coach']);
  await say('coach', 'I will post it tomorrow. Not a word to the girl.', 'coach');
  await tell('She puts it in her pocket. The left one.', 'coach');
  like('coach', 1);
  note('Coach', 'She has signed the right name. She will post it tomorrow. She put it in her left pocket.');
}
export async function tuesday() {
  await day(
    1,
    'Tuesday',
    w.sheet
      ? 'Open week, the second day. Milo has lost four times and has told four truths. One of them was about you.'
      : 'Open week, the second day. Priya has asked you twice if something is wrong.',
  );
  await evening({});
}
export async function wednesday() {
  await day(
    2,
    'Wednesday',
    'Priya has beaten everybody she has played this week. She says that she knows enough now to rule the school.',
  );
  await two('priya', {}, { do: 'talk', racket: true }, {}, 'priya');
  await say('priya', 'You have been hiding from me. To eleven. You know the rule.');
  const r = await play('priya', 'open', { target: 11 });
  saw('priya');
  await two('priya', { do: r.won ? 'hold' : 'tired' }, { do: r.won ? 'tired' : 'hips', racket: true });
  if (r.won) {
    await say('priya', 'Ask.', 'priya');
    const q = await pick(
      [
        ['What is wrong with your knee?', null, 'knee'],
        ['What do you want most?', null, 'want'],
      ],
      ['sen', 'priya'],
    );
    if (q === 'knee')
      (await say('priya', 'It slides. Like a drawer. Only a little, and only when I am tired.', 'priya'),
        await say(
          'priya',
          'If I have a day to rest, it is fine. If I play three in a row, it is not fine. Now you know. Forget it.',
        ));
    else
      await say(
        'priya',
        'My grandmother has bought a train ticket. For the District. She has never been on a train. She has laminated it.',
        'priya',
      );
    await tell('She drinks half of your water without asking, and gives it back.', ['sen', 'priya']);
    w.grandma = q === 'want';
  } else {
    await say('priya', 'So. One question.', 'priya');
    await say('priya', 'Is there something that you are not telling me?', 'priya');
    if (w.sheet !== 'told') {
      const v = await pick(
        [
          ['Yes.', 'You lost. That is the rule.', 1],
          ['No.', 'It is only one word.', 0],
        ],
        ['sen', 'priya'],
      );
      if (!v) {
        await say('priya', 'Okay.', 'priya');
        await tell('She believes you. That is the bad part.', 'priya');
        reckon('asked', 'never');
        w.lied = true;
      } else if (w.sheet === 'pocket') {
        await say('sen', 'Your name was wrong on the sheet for the District. Coach has fixed it.');
        await say('priya', 'Has she posted it?', 'priya');
        await tell('You open your mouth. You do not know.', 'sen');
        await say('priya', 'Come on. Now. Which pocket?', 'priya');
        await tell(
          'It is the left one. It is still there. Coach looks at the two of you, and at the sheet, and gives it to Priya as if it burned. Priya runs all the way to the post office with her racket in her hand.',
          ['sen', 'priya'],
        );
        w.sheet = 'told';
        like('priya', 2);
        note('Priya', 'She asked, and you told her. The sheet was still in the left pocket. She posted it herself.');
      } else return void (await toPriya('wed'), await evening({ slots: 1, quiet: true }));
    } else
      (await say('sen', 'I think you are better than me.'),
        await say('priya', 'That is not a secret. That is the ladder.', 'priya'));
  }
  if (!w.sheet) await decide('wed');
  await evening({ slots: 1, quiet: true });
}
export async function thursday() {
  await day(
    3,
    'Thursday',
    w.sheet === 'told'
      ? 'Noon comes and goes. The sheet is in.'
      : w.sheet
        ? 'Noon comes and goes. Coach has not said anything about the post.'
        : 'Ten to twelve. There is a clock over the door of the hall, and you have never noticed how loud it is.',
  );
  if (!w.sheet) {
    sound.tick();
    await open('hall', { sen: { x: -0.4, z: -10.2, turn: 0.3, do: 'pockets', look: [-3, 3, -6] } }, {}, 'sen');
    await tell(
      'Priya is on the court. She is laughing at something. You can see her through the door of the corridor, and she can see you, and she waves.',
      'sen',
    );
    await decide('noon');
  }
  await evening({ slots: 1 });
  if (w.sheet === 'pocket') await pocket();
  await jo();
}
async function pocket() {
  await two('coach', { do: 'hold' }, { do: 'behind' }, { night: true }, ['sen', 'coach']);
  await say('sen', 'Did you post it?');
  await say('coach', 'Post what?', 'coach');
  await tell(
    'You look at her left pocket. She looks at you, and then she puts her hand in it, and you watch her find out.',
    'coach',
  );
  await tell('Eight in the evening. It had to be there by noon.', ['sen', 'coach']);
  await say(
    'coach',
    '... There is a play-in. At eight in the morning, before the first round. Three matches, for whoever forgot. She can still play.',
    'coach',
  );
  await say('sen', 'Three.');
  await say(
    'coach',
    'You told me. You did what you should. You told me, and I am the one you should not have told.',
    'coach',
  );
  note(
    'The sheet',
    'It was still in her left pocket. Priya must win three matches in the morning, before the District begins.',
  );
}
// Everybody answers this one. It comes back in week six.
async function jo() {
  const front = [0, 1.5, -6.5, 0, 1.18, -9.2, 34];
  await open(
    'hall',
    {
      sen: { x: -0.6, z: -9.2, turn: 0.35, do: 'hold', look: 'jo' },
      jo: { x: 0.6, z: -9.2, turn: -0.4, do: 'pockets', look: [0, 1, -4] },
    },
    { night: true },
    front,
  );
  await say('jo', 'We have not played. It is open week, and we have not played.');
  await say('sen', 'I would win.');
  await say('jo', 'So I will just ask. As if I had won.', 'jo');
  await say(
    'jo',
    'If I knew something. Something big, about you. And you were in the middle of a match. Would you want to know?',
    'jo',
  );
  const v = await pick(
    [
      ['Now. Always.', 'Whatever it is. Even if it costs you the match.', 'now'],
      ['After the match.', 'She would know it, and watch you play, and say nothing.', 'after'],
    ],
    front,
  );
  w.wish = v;
  if (v === 'now')
    await say(
      'jo',
      w.truth.sheet === 'now' ? 'Okay. Yes. I thought you would say that.' : 'Huh. It is not what you do, though.',
      'jo',
    );
  else await say('jo', 'Okay. After.', 'jo');
  await two('jo', { racket: false }, { do: 'study' }, { night: true, hold: { phone: 'jo' } }, 'jo');
  await tell('She types something into her phone. You think that it is for the film.', 'jo');
}

// ---- Friday: Priya's match
export async function friday() {
  const out = w.sheet !== 'told';
  await day(
    4,
    'Friday',
    out
      ? 'The District has put up its list. It is on the wall by nine. By five past nine everybody has read it.'
      : "The District has put up its list. The last game of open week is yours and Priya's. She has decided that.",
  );
  board();
  if (out) {
    await open(
      'hall',
      {
        priya: { x: 1, z: -10.7, turn: PI - 0.2, do: 'idle', grim: true, racket: true, look: [2.05, 1.6, -12.3] },
        sen: { x: -0.7, z: -9.7, turn: PI - 0.6, do: 'pockets', look: 'priya' },
      },
      {},
      [-1.7, 1.7, -7.4, 1.1, 1.35, -11.6, 36],
    );
    await tell(
      'She is standing in front of the wall. She reads the list from the top, and then from the bottom, in case that helps.',
    );
    await say('priya', 'There is an Ito where I am.', 'priya');
    if (w.sheet === 'passed' && !six()) await tell('Below it, in the same type: FIRST RESERVE, ARAI, S.', 'priya');
    move('priya', { look: 'sen', turn: -PI / 2 });
    await say(
      'priya',
      w.lied ? 'I asked you. On Wednesday. I asked you.' : 'You are not surprised. Why are you not surprised?',
      'priya',
    );
    await say('priya', 'To twenty-one. If I win, you tell me when you knew. And I am going to win.');
  } else {
    await two('priya', {}, { do: 'talk', racket: true }, { crowd: 0.35 }, 'priya');
    await say(
      'priya',
      w.truth.sheet === 'now' && w.truth.asked !== 'never'
        ? 'You told me something horrible, and I slept very well. I have been thinking about that.'
        : 'I am on the sheet. So. Thank you. Kind of.',
    );
    await say('priya', 'To twenty-one. If we are going to go all the way, I need to know who is coming with me.');
  }
  let mid = false;
  const r = await play('priya', 'trial', {
    target: 21,
    crowd: 0.45,
    soft: -0.3,
    skipped: [15, 21],
    said: out
      ? {
          mine: [
            'When.',
            'When did you know?',
            'Was it funny?',
            'I would have told you.',
            'I would have told YOU.',
            'That is Monday. That is Tuesday.',
          ],
          theirs: ['...', 'Do not say good shot.', 'Again.', 'You do not get to be tired.', '...'],
        }
      : undefined,
    eye: ([a, b]) =>
      !mid && Math.max(a, b) === 11
        ? ((mid = true),
          out
            ? 'She does not drink. She stands at the line and waits for you to come back.'
            : ['coach', 'Look at the two of you. I should sell tickets.'])
        : null,
  });
  await two('priya', { do: r.won ? 'worn' : 'tired' }, { do: 'worn', racket: true, grim: out }, { crowd: 0.3 });
  await tell(`${r.score[0]}-${r.score[1]}.`);
  if (out) await outcome(r);
  else {
    await say(
      'priya',
      r.won
        ? 'I am not crying. Next week I am going to be on the other side of the draw from you, and I am going to be so rested.'
        : 'Ha! And I have a whole week to sleep!',
      'priya',
    );
    await say('priya', 'Both of us. All the way. Say it.');
    await say('sen', 'Or neither.');
    like('priya', 2);
    note(
      'Priya',
      `You ${r.won ? 'beat her' : 'lost to her'}, ${r.score[0]}-${r.score[1]}. She goes to the District with a week of sleep in her legs.`,
    );
  }
  await form();
}
async function outcome(r) {
  if (r.won) await say('priya', 'You won. So ask. Go on. Ask me something.', 'priya');
  else await say('priya', 'When.', 'priya');
  const v = await pick(
    [
      ['Monday.', 'It is the truth.', 1],
      ['"I did not know."', 'She would have to believe you.', 0],
    ],
    ['sen', 'priya'],
  );
  if (v) {
    await say('sen', 'Monday. I have known since Monday.');
    if (w.sheet === 'pocket')
      (await say('sen', 'I told Coach. She signed it. She forgot to post it.'),
        await say('priya', 'You told HER. You did not tell me.', 'priya'));
    else
      (await tell('She nods a few times. It looks as if she were counting the days.', 'priya'),
        await say('priya', six() ? 'For her? You did it for her?' : 'For my place.', 'priya'));
    if (w.lied) reckon('asked', 'after');
    like('priya', w.sheet === 'pocket' ? 0 : -1);
  } else {
    await say('priya', 'Okay.', 'priya');
    await tell(
      'Dana is standing by the wall. She has heard it. She looks at you for as long as it takes to turn a page.',
      ['sen', 'priya'],
    );
    reckon('asked', 'never');
    like('priya', -2);
    like('dana', -2);
  }
  await say(
    'priya',
    'There is a play-in. Eight in the morning, three matches, and then the real ones. I looked it up while you were standing there.',
    'priya',
  );
  await tell('She walks off. She is not limping. She is being very careful about not limping.', 'priya');
  note(
    'Priya',
    v
      ? 'She has to win three matches before the District even starts. You told her when you knew.'
      : 'She has to win three matches before the District even starts. You told her that you did not know.',
  );
}
// ---- the form
async function form() {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', look: 'mum' }),
    },
    { night: true, still: true },
    BOTH,
  );
  await say('mum', 'Seatbelt.');
  await say('coat', 'You have to sign something. For the District.', 'coat');
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.38, 1.05, 0.4] }),
      coat: inCar('coat', -0.38, { do: 'lap', look: 'mum' }),
    },
    { night: true, still: true, hold: { paper: [60.38, 1.04, 0.33, 0, -0.62] } },
    'mum',
  );
  await tell(
    'She puts the form on the steering wheel. Name. Address. Name of the mother. She writes quickly, and then she stops.',
    'mum',
  );
  await say('coat', 'You missed one. "Family name before marriage."', 'coat');
  await say('mum', 'They do not need that.', 'mum');
  await say('coat', 'It has a star next to it.');
  await tell('She gives you the form back. The line is empty.', BOTH);
  const v = await pick(
    [
      ['What does Ito mean?', 'You do not know why you ask.', 1],
      ['(Put it in your bag.)', 'She does not want to talk about it. That is easy to see.', 0],
    ],
    'coat',
  );
  if (v) {
    move('mum', { look: 'coat' });
    sound.tune(1, 0.16, 1.15);
    await tell('The wipers go across three times.', BOTH);
    await say('mum', 'It is a word. It means thread.', 'mum');
    move('mum', { look: [60.2, 1.3, 6] });
    await say('mum', 'Where did you hear it?', 'mum');
    await say('coat', 'On a list.', 'coat');
    clue('mum', '"It means thread." And she left one line empty on the form.');
  }
  sound.engine(1);
  ahead('drive');
  await tell('She drives. At every red light she looks at your bag, where the form is.', BOTH);
  note(
    'Mum',
    v
      ? 'You asked her what Ito means. "It means thread." She left one line on the form empty.'
      : 'She signed your form for the District, and left one line empty.',
  );
  await ui.wait(ui.auto.on ? 0 : 900);
  ui.rain(false);
  sound.quiet();
}
export const next4 = () =>
  `Next week: the District. ${w.sheet === 'told' ? 'Priya is rested, and in a very good mood, which is frightening.' : 'Priya has to win three matches before breakfast.'} ${six() ? 'You are in it.' : w.sheet === 'passed' ? 'You are in it, in her place.' : 'You play in the second draw, for those who are not in the six.'} Nico's father has bought a ticket.`;
