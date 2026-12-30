// Week 4 of chapter 4: ten minutes. The heart of the chapter: one corridor, one clock, and three answers.
//
// THE TIMES, exactly (a Sunday in November; the new arena is outside the city, an hour from the hospital, forty minutes for somebody who does not stop)
//   14.50  The desk puts the call through. Marco: "My son plays in ten minutes." The clock starts.
//   14.5x  Two or three minutes later Marco rings his son himself, on the mobile telephone, for the first time in his life. It is on silent, in the bag.
//          (w.first4: the minute hangs on how fast the player was.) After that he cannot hold it any more, and a nurse goes on ringing with it: always "Dad".
//   15.00  The final.
//   NOW    14.58 Nico at the kerb. "Get in." 15.41 at the hospital: forty-three minutes, every light red. 15.52 Marco dies. Eleven minutes to spare.
//   NEVER  15.00 to 15.21 first game. 15.23 to 15.49 second game. 15.49 it still rings, 15.51 the last call: number thirty-one. 15.51 the third game begins.
//          15.52 Marco dies: it is love all in the third. 16.14 the last point. So: it stopped BEFORE the third game.
//   HALF   15.21 you tell him, after the first game: twenty-one minutes. The taxi takes forty: 16.01. Nine minutes too late.
//          With the twenty-one minutes he would have been there at 15.40, twelve minutes before. "It was exactly you."
//          The telephone stays behind in his bag, with you. At four in the morning he rings from the hospital.
//   Mum fills up the car during the first game, every time. At 14.50 she was at the kerb. At 15.21 she was at the pump.
import {
  w,
  say,
  tell,
  open,
  day,
  move,
  hold,
  inCar,
  atTable,
  ahead,
  ui,
  sound,
  sfx,
  hall,
  paper,
  pick,
  quick,
  rest,
  clock,
  lena,
} from './kit.js';
import { play, like, note, clue, knows, did, reckon, can, word } from './year.js';
import { spot, CAM } from './places.names.js';
import { pair, clasp, after, res, seen, at, you, them, spun, CAR, KITCHEN, f, dry, joOff, hurt } from './ch4.kit.js';
const NAT = { kind: 'national', crowd: 1 },
  stayed = () => f().tight === 'stayed';
const NOTE = [
  { text: 'Lena. Your mother. Come now. 8.10.', hand: 'ruth' },
  { text: 'After.', hand: 'marco' },
];

// ---- Saturday: Rafael Costa, and his jump
async function saturday() {
  await day(
    0,
    'Saturday',
    'The semi-final. The new arena stands in a field outside the city, next to the motorway. Eight thousand seats, and the last row is so high up that they sell blankets there.',
  );
  const big = { ...NAT, crowd: 0.9 };
  await pair('rafa', {}, { do: 'cheer' }, big, ['sen', 'rafa']);
  await say(
    'rafa',
    'Do you see the last row? I have sat up there. They are nice people. They cannot see a thing. So today we play BIG.',
    'rafa',
  );
  const r = await play('rafa', 'cup.semi', {
    target: 21,
    ...big,
    soft: 0.6,
    skipped: [18, 21],
    eye: seen([
      [spun, 'It turns over the tape. In the last row somebody asks what has happened.'],
      [at(6), ['rafa', 'Bigger! They cannot see you!']],
      [you(9), 'You look at the door. It is so far away that you could not say who is standing in it.'],
      [them(15), 'He has begun to look at the spot from which he is going to jump.'],
      [at(19), 'You can hear eight thousand people not talking.'],
    ]),
    half: async s => {
      if (stayed()) {
        await open('row', { rin: spot('row', 'c', { do: 'lap', look: [0.2, 1.2, 4] }) }, {}, CAM.row.wide);
        await tell(
          `${s[0]}-${s[1]}. Rin has come down from row nine for the break. She wants to see your hand. You hold it up. She looks at it from where she is, and nods, and goes back to the seat that she has paid for.`,
        );
      } else {
        await pair('rafa', { do: 'worn' }, { do: 'worn' }, big, ['sen', 'rafa']);
        await tell(`${s[0]}-${s[1]}. You look up at row nine. There is a coat on every seat but one.`);
        await say('rafa', 'Nobody there? I will lend you some of mine. I have eight thousand.', 'rafa');
      }
    },
  });
  sfx.crowd(r.won ? 'won' : 'lost', 1, r.won);
  if (r.won) {
    await after('rafa', r, big);
    await tell(`${res(r)} You are in the final.`);
    await say(
      'rafa',
      'You have taken my jump. On the biggest evening of my life. I had bought new socks for it.',
      'rafa',
    );
    move('sen', { do: 'cheer' });
    move('rafa', { do: 'worn' });
    await tell(
      'He looks at the empty spot on the floor where he would have come down. Then he takes your arm, and holds it up, so that the last row can see it.',
      ['sen', 'rafa'],
    );
    note('The semi-final', `You beat Rafael Costa, ${r.score[0]}-${r.score[1]}. He held up your arm for the last row.`);
  } else {
    await pair('rafa', { do: 'tired' }, { do: 'cheer' }, big, ['sen', 'rafa']);
    await tell(`${res(r)} He is in the final.`);
    await tell(
      'He looks up at the last row. He bends his knees. Both fists, as high as he can, and tonight that is higher than you have ever seen anybody go.',
      'rafa',
    );
    ui.hush();
    await rest(900);
    sound.snap();
    await tell('He comes down on the side of his foot. They hear it in the last row.', null);
    await open(
      'hall',
      {
        rafa: { x: 0.6, z: -9.3, turn: -1.3, do: 'knees', look: 'sen' },
        sen: { x: -0.7, z: -9.8, turn: 1.1, do: 'worn', look: 'rafa' },
      },
      { bare: true, ...big },
      ['sen', 'rafa'],
    );
    await say('rafa', 'Did they see it? The jump?', 'rafa');
    await say('sen', 'Everybody saw it.');
    await say('rafa', 'Good. Then it was not for nothing.', 'rafa');
    await open(
      'locker',
      {
        coat: spot('locker', 'me', { do: 'pockets', look: 'rafa' }),
        rafa: spot('locker', 'right', { do: 'lap', look: 'coat' }),
      },
      { score: null },
      CAM.locker.wide,
    );
    await tell(
      'An hour later a man with a list looks for you in the changing rooms. You have already got your coat on. The final is tomorrow at three. It is yours, if you want it.',
    );
    await say('rafa', 'Take it. But take it properly. And do not jump.', 'rafa');
    await tell(
      'In the corridor somebody says it as you go past, and not quietly. "Through another man\'s ankle."',
      'coat',
    );
    note(
      'The semi-final',
      `You lost to Rafael Costa, ${r.score[0]}-${r.score[1]}. He broke his ankle in his own victory jump. You are in the final through another man's ankle.`,
    );
    w.ankle = true;
  }
}

// ---- the night before
async function night() {
  await day(
    1,
    'The night before',
    'You cannot sleep, and the arena is not locked. One lamp is on. Somebody is serving, and picking it up, and serving.',
  );
  const more = { ...NAT, crowd: -1, night: true };
  await pair('nico', { do: 'pockets', racket: false }, {}, more, ['sen', 'nico']);
  await tell(
    'A hundred serves, every night before a final. He has done it since he was eleven. You know that, because you used to count them from behind the door.',
  );
  await say(
    'nico',
    w.ankle
      ? 'I am sorry about Costa. I would rather have it from you than from his foot.'
      : 'You beat Costa. I watched it. You have a net shot now. You could have told me.',
    'nico',
  );
  await say('sen', 'Is your father coming?');
  await tell('He lines up the next shuttle. He turns it, until the feathers are right.', 'nico');
  await say('nico', 'He is in hospital. Since Tuesday. It is for tests.', 'nico');
  await say('sen', 'What tests?');
  await say(
    'nico',
    'He did not say. He wrote that it is nothing, and that they have a television, and that I should come after.',
    'nico',
  );
  if (!did('c4.card')) await say('nico', 'He never rings. He says that on the telephone people say things.', 'nico');
  if (!knows('hand')) {
    await paper(
      [
        { text: 'It is nothing. They have a television.', hand: 'marco' },
        { text: 'Play. Come after.', hand: 'marco' },
        { text: 'M. Vale', hand: 'marco' },
      ],
      { kind: 'card' },
    );
    await tell(
      'It is a card with the sea on it. He has written it very evenly, on a line that he must have drawn with a ruler. Only the A leans, as if it were walking into the wind.',
      'sen',
    );
    await tell(
      'You know that A. You have had it in your wallet since the snow. You have to sit down, and there is no chair.',
      'sen',
      { near: 0.88 },
    );
    clue('hand', "A card from Nico's father, the night before the final. The same word, and the same A.");
  } else
    await tell('He has the card with him. The sea, and on the back of it that word. By now you could forge it.', 'sen');
  const v = await pick(
    [
      ['Go to him tonight.', 'He would lose his sleep, and perhaps the final.', 'now'],
      ['Stay here. He will be watching you.', 'It is what he wants to hear.', 'after'],
    ],
    ['sen', 'nico'],
  );
  reckon('4night', v);
  if (v === 'now') {
    await say('nico', 'There is a train at ten past ten. I have looked it up.', 'nico');
    await tell('He looks at the clock. It is five to.', 'nico');
    await say('nico', 'He said after. If I come tonight, he will only ask me why I am not asleep.', 'nico');
    await tell('He says it to the shuttle. You both hear the train, some time later. It is a long one.', [
      'sen',
      'nico',
    ]);
    like('nico', 1);
  } else {
    await say('nico', 'Yes. He sees more from there, he says. He can switch me off at seventeen.', 'nico');
    await tell('It is the first joke that you have ever heard him make about it.', 'nico');
  }
  await say('nico', 'To five? Nobody will know.', 'nico');
  const r = await play('nico', 'open', {
    target: 5,
    ...more,
    lamp: { r: 13 },
    soft: 0.6,
    eye: seen([[at(3), 'No crowd, no umpire, no front row. You had forgotten that he laughs when he misses.']]),
  });
  await pair('nico', { do: 'worn' }, { do: 'worn' }, more, ['sen', 'nico']);
  await tell(`${res(r)} You both look round, to see if anybody has seen it.`);
  await say('nico', 'I have never told you this. You are the only one that I do not get bored with.', 'nico');
  await tell('He goes back to the line. He still has forty-one to go.', 'nico');
  // home
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'phone', look: [0.4, 1.2, 1.6] }) },
    { night: true },
    CAM.hotel.wide,
  );
  await say('mum', 'I will be outside.', null);
  await say('coat', 'I know. There are seats, Mum. They are blue.', 'coat');
  await say('mum', 'What time?', null);
  await say('coat', 'Three.', 'coat');
  await say(
    'mum',
    'Then I will be there at a quarter to. I will fill up in the first game. I always fill up in the first game. After that I am at the kerb.',
    null,
  );
  await tell(
    'You had not known that. You have looked at that door for seven years, and in the first game there was never even a car.',
    'coat',
  );
  note('The night before', "Nico's father is in hospital. It is for tests. He wrote: come after.");
}

// ---- Sunday
const mins = () => Math.max(1, Math.ceil(clock.left() / 60)),
  out = () => clock.left() <= 8;
const benches = (sen = {}, nico = {}, more = {}, extra = {}) =>
  open(
    'corridor',
    {
      sen: spot('corridor', 'me', { do: 'lap', racket: true, look: 'nico', ...sen }),
      nico: spot('corridor', 'nico', { do: 'study', racket: true, look: [0.7, 0.9, -0.5], ...nico }),
      ...extra,
    },
    { score: 'tense', hold: { bag: [1.14, 0.62, -1.42, -Math.PI / 2] }, ...more },
    CAM.corridor.wide,
  );
async function sunday() {
  await day(
    2,
    'Sunday',
    'The final is at three. It is raining on the arena, and on the motorway, and on nine hundred parked cars. Nobody is in the corridor yet but you and Nico.',
  );
  await benches({ do: 'study', look: [-0.8, 0.9, -0.5] });
  await tell(
    'Two benches. A big clock over the doors. Behind the doors eight thousand people are finding their seats, and it sounds like the sea in a shell.',
  );
  // the microphone
  await tell(
    'A man from the television kneels down and fastens a small microphone under your collar. "You forget it after ten minutes," he says. At the far end of the corridor stands a camera ' +
      (joOff()
        ? 'with nobody behind it. You look for the red light. It is an old habit.'
        : 'with a red light. Somebody small behind it lifts one hand. From there Jo can see everything, and hear nothing.'),
    'sen',
  );
  // ten to three
  await open(
    'corridor',
    {
      sen: spot('corridor', 'phone', { do: 'pockets', racket: false, look: 'desk' }),
      desk: spot('corridor', 'desk', { x: -1.15, z: -3.7, turn: 0.7, do: 'give', look: 'sen' }),
    },
    { score: null },
    CAM.corridor.desk,
  );
  await say(
    'desk',
    'Mr Arai? There is a call for you. He will not give his name. He says that it cannot wait.',
    'desk',
  );
  await tell('The telephone has a cord. You had not known that they still had cords.', CAM.corridor.desk);
  await open(
    'corridor',
    { sen: spot('corridor', 'phone', { do: 'phone', turn: 0.5, look: [0.6, 1.4, -0.6] }) },
    { score: null },
    CAM.corridor.desk,
  );
  await say('voice', "Is that Lena's boy?", null);
  await say('sen', 'Who is that?');
  await say('voice', 'You breathe in like her. Before you serve. I hear it on the television.', null);
  clock.start(10);
  await say('marco', 'Vale. Do not say it aloud. He is sitting behind you.', null);
  await tell('You do not turn round. You look at the cord.', 'sen');
  await say(
    'marco',
    'They say that it will be tonight. They look out of the window when they say it. So it will be sooner.',
    null,
  );
  await say(
    'marco',
    'My son plays in ten minutes. He has wanted this since he was six years old. You will not tell him. Let him have it.',
    null,
  );
  await say('marco', 'Tell him after.', null);
  ui.hush();
  await rest(1400);
  await say('sen', 'After? You want me to tell him after?');
  await tell('He says it as he writes it. It leans.', 'sen', { near: 0.88 });
  await say('sen', 'It was you.');
  await tell('You hear a machine count something. You hear him understand.', 'sen');
  await say('marco', 'So Ruth kept it.', null);
  await say(
    'marco',
    'I read it over her shoulder. A quarter past eight. I thought, if Lena goes now, it is over. If she goes after, it is two hours. What are two hours?',
    null,
  );
  await say('sen', 'She was twenty minutes too late.');
  await say('marco', 'I know what she was.', null);
  await say('marco', 'For thirty years I have told people that she choked. It was the shorter story.', null);
  clue('marcoknew', 'He told you himself, on the telephone, ten minutes before the final.');
  await say(
    'marco',
    'I was right. Or I was wrong. I have to know which. I have no more time to find it out in any other way. Promise me, boy.',
    null,
  );
  clock.skip(1);
  const p = await quick(
    [
      ['I promise.', 'You will tell Nico after the match. It is what a dying man asks of you.', 'yes'],
      ['No.', 'You say it to a dying man. What you tell Nico is up to you.', 'no'],
      ['(Say nothing.)', 'He will take it for a yes.', 'none'],
    ],
    'sen',
  );
  w.promise4 = p ?? 'none';
  if (p === 'no') await say('marco', 'No. That is Lena. That is exactly...', null);
  else
    await say(
      'marco',
      'Good. And tell him why I always go at seventeen. It is not that I am ashamed of him. I cannot look at an end.',
      null,
    );
  await tell(
    "Then there is a woman's voice, further away, and then only the hum. It takes you two tries to put the thing back on its hook.",
    'sen',
  );
  const v = await corridor();
  w.told4 = Math.max(51, Math.min(58, 60 - mins()));
  clock.stop();
  if (v === 'now') return tellhim();
  return serve(v);
}
// The clock runs. People come with small things, and each of them costs a minute.
async function corridor() {
  await benches({ do: 'study', look: [-0.8, 0.9, -0.5] });
  await tell(
    'You sit down. You take the paper out of your wallet. You have not done that in daylight for a long time.',
  );
  await paper(NOTE, { kind: 'note' });
  await tell(
    'Two hands. You have known the first one since you were fourteen. The second one has just been speaking to you.',
    'sen',
  );
  move('sen', { do: 'lap', look: 'nico' });
  move('nico', { look: 'sen' });
  await tell(
    'Across from you Nico is taping his grip. He always begins at the bottom. When he gets to the top, he is ready. He looks up.',
    'nico',
  );
  await say('nico', 'What?', 'nico');
  const a = await quick(
    [
      ['Your father is dying. Go.', 'He loses the final. He may get there in time.', 'now'],
      ['(Not yet.)', `You say nothing for now. There are ${word(mins())} minutes left.`, 'wait'],
    ],
    ['nico', 'sen'],
  );
  if (a === 'now') return a;
  if (a === null) return null;
  move('nico', { look: [0.7, 0.9, -0.5] });
  await tell('He waits for a moment longer than he has to. Then he goes on taping.', 'nico');
  for (const beat of [number, soundcheck, visitor, bag]) {
    if (out()) return null;
    if ((await beat()) === 'now') return 'now';
  }
  if (out()) return null;
  await benches({}, { do: 'lap', look: 'sen' });
  await tell(
    'He tears off the tape with his teeth. He has got to the top. He turns the racket once in his hand, and looks at you over it.',
    'nico',
  );
  await say('nico', 'What?', 'nico');
  const z = await quick(
    [
      [
        'Your father is dying. Go.',
        `He loses the final. ${word(mins()).replace(/^./, c => c.toUpperCase())} minute${mins() === 1 ? '' : 's'}.`,
        'now',
      ],
      ['Nothing.', 'He plays the final, and does not know. He will believe you.', 'nothing'],
    ],
    ['nico', 'sen'],
  );
  if (z === 'nothing') {
    await say('sen', 'Nothing.');
    await tell('He looks you in the eye for as long as it takes. Rule one. Then he believes you.', 'nico');
  }
  return z;
}
async function number() {
  clock.skip(1);
  await open(
    'corridor',
    {
      sen: spot('corridor', 'standme', { do: 'hold', racket: true, look: 'desk' }),
      desk: spot('corridor', 'standnico', { do: 'reach', look: 'sen' }),
      nico: spot('corridor', 'nico', { z: -1.6, do: 'study', racket: true, look: [0.7, 0.9, -1.4] }),
    },
    { score: 'tense' },
    ['desk', 'sen'],
  );
  await say(
    'desk',
    'Your number, Mr Arai. Stand still. You are shaking. They all shake. It was not bad news, I hope?',
    'desk',
  );
  await tell('Four pins. She takes her time over the fourth one. Behind her, Nico is a third of the way up.', 'sen');
}
async function soundcheck() {
  clock.skip(1);
  await benches({ do: 'lap', look: [0, 1.5, 3.4] });
  await tell('The man from the television calls down the corridor. He has headphones on.', 'sen');
  await say('voice', 'Say something. For the sound. Anything. Something true.', null);
  const v = await quick(
    [
      ['Nico. Your father is dying. Go.', 'It is a very good microphone. Everybody will hear it.', 'now'],
      ['One, two, three.', 'You say nothing yet. It is true enough.', 'wait'],
    ],
    ['nico', 'sen'],
  );
  if (v === 'wait') await say('sen', 'One, two, three.');
  return v ?? undefined;
}
async function visitor() {
  clock.skip(1);
  if (hurt()) {
    await open(
      'corridor',
      {
        priya: spot('corridor', 'standnico', { x: 0.15, z: -0.1, turn: -1.3, do: 'behind', grim: true, look: 'sen' }),
        sen: spot('corridor', 'me', { do: 'lap', racket: true, look: 'priya' }),
        nico: spot('corridor', 'nico', { z: -1.3, do: 'study', racket: true, look: [0.7, 0.9, -1.1] }),
      },
      { score: 'tense' },
      ['priya', 'sen'],
    );
    await tell(
      'Priya comes down the corridor with her board. You hear the knee before you see her. She has come for Nico. She stops in front of you.',
    );
    await say('priya', 'I know that face. I have seen it from the floor.', 'priya');
    await say('priya', 'What is it?', 'priya');
    const v = await quick(
      [
        ['Nico. Your father is dying. Go.', 'You would only have to say it past her.', 'now'],
        ['Nothing.', 'The last time, you said: she is fine.', 'wait'],
      ],
      ['priya', 'sen'],
    );
    if (v === 'wait')
      (await say('sen', 'Nothing.'),
        await tell(
          'She nods. She writes something on the board. Then she goes and stands behind Nico, and puts her hand on the back of his bench.',
          'priya',
        ));
    return v ?? undefined;
  }
  await open(
    'corridor',
    {
      vera: spot('corridor', 'standnico', { x: 0.2, z: -0.1, turn: -1.3, do: 'pockets', look: 'sen' }),
      sen: spot('corridor', 'me', { do: 'lap', racket: true, look: 'vera' }),
      nico: spot('corridor', 'nico', { z: -1.3, do: 'study', racket: true, look: [0.7, 0.9, -1.1] }),
    },
    { score: 'tense' },
    ['vera', 'sen'],
  );
  if (f().deal === 'signed') {
    await say(
      'vera',
      'Four words. In an hour the second half of them will be true, and I shall not have to feel bad about the first half.',
      'vera',
    );
    await tell(
      'She has the coat on, and AGAIN on the back of her hand. She sees your face, and takes her hands out of her pockets.',
      'vera',
    );
    await say('vera', 'You know something. No. Do not tell me. I would print it.', 'vera');
  } else {
    await say(
      'vera',
      'You told the truth once, in front of a red light. It has cost you two years of rent. I have wondered if you were sorry.',
      'vera',
    );
    await tell('She waits. She sees your face, and stops waiting.', 'vera');
    await say('vera', 'Oh. You have got another one. Do not tell me. I would print it. Whose is it?', 'vera');
    await tell('You do not say it. But you look across the corridor, and she looks where you are looking.', [
      'vera',
      'sen',
    ]);
  }
  await tell('Nico is almost at the top.', 'nico');
}
async function bag() {
  await benches({ look: [0.75, 0.4, -0.4] });
  const m = 60 - mins();
  w.first4 ??= `14.${Math.max(52, Math.min(58, m))}`;
  w.rang4 = true;
  ui.glow('#dfe9ff', 0.16);
  hold('phone', [1.0, 0.77, -1.42, 2.4, 0.45]);
  await tell(
    'His bag is standing open beside him. Something in it lights up, white, under a towel. It makes no sound. From where you are sitting you can read it. It is three letters long.',
    [-0.5, 1.45, 0.3, 1.05, 0.8, -1.05, 38],
  );
  await tell('He does not ring, Nico has told you. He writes. On the telephone people say things.', 'sen');
  const v = await quick(
    [
      ['Nico. Your father is dying. Go.', 'He is trying to do it himself.', 'now'],
      ['Your telephone.', 'He only has to turn round.', 'ring'],
      ['(Look away.)', 'It will stop in a moment.', 'wait'],
    ],
    ['nico', 'sen'],
  );
  ui.glow();
  hold('phone', false);
  if (v === 'ring') {
    await say('sen', 'Your telephone.');
    await tell('He does not turn round. He is on the last three centimetres.', 'nico');
    await say('nico', 'After. It is always somebody who wants a ticket.', 'nico');
    await tell('The light goes out.', 'sen');
    w.ring4 = true;
    return;
  }
  return v ?? undefined;
}

// ======== NOW
async function tellhim() {
  f().ten = 'now';
  f().final4 = 'walkover';
  f().mum = 'inside';
  reckon('4ten', 'now');
  w.first4 ??= `14.${Math.max(52, w.told4)}`;
  await benches({}, { do: 'lap', look: 'sen' }, { score: null });
  await say('sen', 'Your father is dying. Go.');
  ui.hush();
  await rest(2200);
  await tell('His face does nothing at all.', 'nico', { near: 0.85 });
  await say('nico', 'Who says that?', 'nico');
  await say('sen', 'Your father. He rang the desk, at ten to three.');
  await tell('He looks at the clock. He looks at the tape in his hand.', 'nico');
  move('nico', { racket: false, do: 'idle', look: [0, 1.6, -8] });
  await tell(
    'Then he lets go of everything that he is holding. The racket, the water, the tape. The roll runs away down the corridor, a long way, and falls over.',
    [0, 1.3, 3.3, 0, 0.75, -2.4, 44],
  );
  sound.steps(7, 0.26);
  await tell(
    'He runs to the big doors first, to the court, because that is where he has always run. He stands in front of them for one second. Then he turns round, and runs the other way.',
    CAM.corridor.clock,
  );
  // the telephone
  await open(
    'corridor',
    { sen: spot('corridor', 'standnico', { do: 'study', look: [0.4, 1, -0.3] }) },
    { score: null, hold: { phone: 'sen' } },
    'sen',
  );
  sound.buzz();
  await tell(
    'You pick up what he has dropped. In the open bag something lights up. You have it in your hand before you have thought about it. It says "Dad".',
  );
  const v = await pick(
    [
      ['(Answer it.)', 'He has never rung his son in his life.', 1],
      ['(Let it ring.)', 'It is not for you.', 0],
    ],
    'sen',
  );
  w.answered4 = !!v;
  if (v) {
    move('sen', { do: 'phone', look: [0.2, 1.4, 1.6] });
    await say('marco', 'Nico?', null);
    await say('sen', 'He is on his way.');
    await rest(1500);
    await say('marco', w.promise4 === 'yes' ? 'You promised me.' : 'You told him.', null);
    await say('sen', 'Yes.');
    await tell(
      'You hear the machine count. You wait for him to shout. He has not enough air for it, and then you understand that it is not that.',
      'sen',
    );
    await say('marco', 'I could not do it either. You see. I have rung.', null);
    await say('marco', 'Is he walking?', null);
    await say('sen', 'He is running.');
    await tell('He says the word after you, very quietly. Running. As if it were the name of a place.', 'sen');
    await say('marco', 'Then I will wait.', null);
  } else {
    await tell(
      'It lies in your hand, and rings without a sound. You count to twenty. Then it goes dark, and there is only your own face in it.',
      'sen',
    );
  }
  await kerb();
  await booed();
}
// Not seen: told. Nico is exact, and he has told it only once.
async function kerb() {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
  sound.engine(0.3);
  await open(
    'car',
    { mum: inCar('mum', 0.38, { do: 'wheel', look: [59.4, 1.25, 4] }) },
    { still: true, score: null },
    'mum',
  );
  await tell('You are not in the car. Nico told you about it much later, once, in the right order, with the times.');
  await tell(
    'Two minutes to three. ' +
      (w.told4 < 56
        ? 'All the doors to the street are locked, because nobody leaves by them before a final. This is the fifth one. '
        : '') +
      'There are no taxis. Everybody who takes taxis is sitting inside, and waiting for him. He stands in the rain in white, in indoor shoes. At the kerb there is a car with its wipers on.',
  );
  await tell(
    "She looks at him through the wet glass. Marco Vale's son. She does not know what has happened. She only knows the face. It was hers.",
    'mum',
  );
  ui.hush();
  await rest(1600);
  await tell('She leans across the seat, and opens the door.', 'mum');
  await say('mum', 'Get in.', 'mum');
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      nico: inCar('nico', -0.38, { do: 'lap', look: 'mum' }),
    },
    { score: null },
    CAR,
  );
  ahead('drive');
  sound.engine(1);
  await tell('She is driving before the door is shut. She does not say "Seatbelt". He puts it on all the same.');
  await say('nico', 'My father is...', 'nico');
  await say('mum', 'Which hospital?', 'mum');
  await say('nico', 'The old one. By the river.', 'nico');
  await say('mum', 'I know the way.', 'mum');
  await tell('She has been that way once, in the back of a taxi. She could draw it.', 'mum');
  ahead('red');
  ui.glow('#ff2a3c', 0.36);
  await say('nico', 'It is red.', 'nico');
  await say('mum', 'I know what colour it is.', 'mum');
  await tell('She does not brake.', CAR);
  sound.engine(1);
  await say('mum', 'You look left. I look right.', 'mum');
  move('nico', { look: [57.6, 1.3, 4] });
  await say('nico', 'Clear.', 'nico');
  ahead('drive');
  ui.glow();
  await tell(
    'That is all that they say for twenty minutes. Left. Clear. Right. Clear. Eleven red lights. He has counted them. They are very good at it. You would think that they had played together for years.',
    CAR,
  );
  if (f().deal === 'signed')
    await tell(
      'At the big crossing they drive under your face, ten metres high. SHE WALKED. It is red there as well. She does not look up.',
      CAR,
    );
  await tell(
    'Once she puts her hand into the bag beside her, and holds something out to him without looking. It is wrapped separately. He takes it. He does not eat it. He holds it with both hands, all the way.',
    CAR,
  );
  await say('nico', 'He told me that you choked.', 'nico');
  await say('mum', 'I know what he told you. Left.', 'mum');
  await say('nico', '... Clear.', 'nico');
  dry();
}
async function booed() {
  await open(
    'hall',
    { sen: { x: 0, z: -9.2, turn: 0, do: 'hold', racket: true, look: [0, 1.4, 0] } },
    { bare: true, ...NAT, score: null },
    [0, 1.5, -4.8, 0, 1.3, -10, 40],
  );
  await tell("Three o'clock. The doors open. You walk out into the light alone.");
  await tell(
    'The umpire waits for five minutes, because that is the rule. Eight thousand people look at the empty half of the court.',
  );
  await say('umpire', 'Vale has left the arena. The match goes to Arai.', null);
  move('sen', { do: 'cheer', look: [0, 1.5, 0] });
  await tell('He lifts your arm. They have come from all over the country, and that is what they get. An arm.', 'sen');
  sound.boo();
  await rest(1500);
  move('sen', { do: 'worn', look: [0, 1.4, 0] });
  await tell(
    'It begins in the last row. They cannot see much from up there, but they can see that. Then it comes down, row by row, until it is on the court.',
    'sen',
  );
  await tell(
    'A bottle comes out of the dark. It turns over twice and lands on the line. You catch yourself thinking that it was in.',
    [0, 1.5, -4.8, 0, 1.3, -10, 40],
  );
  await tell(
    `Somebody holds a microphone in front of you. "Did he walk off? Is he afraid of you? ${w.ankle ? 'First Costa, now Vale. Is that how you win?' : 'You were the last one who spoke to him. What did you say to him?'}"`,
    'sen',
  );
  await say('sen', 'Ask me something else.');
  await tell('It is his. You are not going to give it to them. So they boo that as well.', 'sen');
  if (stayed())
    await tell(
      'One person is standing up. Row nine. She does not clap. She looks at you, as she looks at a string that ought to have gone, and has held.',
      'sen',
    );
  else
    await tell(
      'You look up at row nine. There is one empty seat. You had not known that you could still be surprised by it.',
      'sen',
    );
  await tell('They give you the cup. It has two handles. You carry it out by one of them, like a bucket.', 'sen');
  note('The final', 'Your father is dying. Go. He ran. You won without a point, and eight thousand people booed.');
}
async function hospital() {
  await day(
    3,
    'Sunday, 15.41',
    'She stops where only ambulances may stop. Eleven red lights, forty-three minutes. He is out of the car before it stands still, with a sandwich in his hand.',
  );
  ui.rain(true, { wipers: true });
  await open(
    'car',
    { mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }) },
    { still: true, score: null },
    'mum',
  );
  await tell('She stays in the car. She always stays in the car. The wipers go across.');
  await tell(
    'She looks at the door that he ran through. It is a different door now, made of glass. It is the same step.',
    'mum',
  );
  ui.hush();
  await rest(2000);
  sound.engine(0);
  ui.rain(false);
  await tell('Then, for the first time in her life, she turns off the engine.', 'mum');
  sound.door();
  dry();
  await open(
    'hospital',
    { mum: spot('hospital', 'far', { z: -4.4, do: 'idle', look: [0.6, 1.5, -2.2] }) },
    { day: true, score: 'grief' },
    CAM.hospital.wide,
  );
  await tell(
    'The corridor is green. It was green then. On the floor behind her there is water, in the shape of two shoes. They point inwards.',
  );
  await open(
    'hospital',
    {
      nico: spot('hospital', 'door', { do: 'hold', look: 'mum', turn: -0.9 }),
      mum: spot('hospital', 'stand', { x: -0.55, z: -1.6, turn: 1.9, do: 'idle', look: 'nico' }),
    },
    { day: true, score: 'grief' },
    ['nico', 'mum'],
  );
  await tell('A door opens from the inside. He is still in white, and he is still wet.');
  await say('nico', 'He is asking who drove me.', 'nico');
  await rest(1500);
  await tell('She goes in.', CAM.hospital.wide);
  await tell(
    'Lena and Marco. Nobody knows what they said. Nico stood at the window with his back to them, and says that he did not hear it. He is a bad liar.',
    CAM.hospital.door,
  );
  await seven();
  await open(
    'hospital',
    { nurse: spot('hospital', 'door', { do: 'behind', look: [0.2, 1.3, 1.2] }) },
    { day: true, score: null },
    CAM.hospital.wide,
  );
  await tell('At eight minutes to four somebody opens the window. Marco Vale has died. Nico was with him.');
  ui.hush();
  await rest(2600);
  // evening
  await open(
    'hospital',
    {
      nico: spot('hospital', 'left', { do: 'lap', look: [0.4, 0.8, -0.4] }),
      mum: spot('hospital', 'left2', { do: 'lap', look: 'nico' }),
      coat: spot('hospital', 'stand', { x: 0.55, z: -0.3, turn: -1.4, do: 'hold', look: 'nico' }),
    },
    { night: true, hold: { bag: 'coat' } },
    CAM.hospital.wide,
  );
  await tell(
    'Seven in the evening. You have come by bus, with his bag, and his racket, and what is left of the tape. Mum is sitting beside him. Their shoulders are touching. Neither of them seems to have noticed it.',
  );
  await say('nico', 'Eleven minutes.', 'nico');
  if (w.answered4)
    await say('nico', 'He had told everybody who came in. "My son is running." As if I had won something.', 'nico');
  else
    await say(
      'nico',
      `${w.rang4 ? 'There are two calls on it. The first one is at' : 'There is one call on it. At'} ${w.first4}. It says Dad.`,
      'nico',
    );
  await say('nico', 'He never rings. And today he rang. He wanted me to come.', 'nico');
  if (w.truth['4night'] === 'now')
    await say('nico', 'Last night you said, go tonight. I had looked up the train.', 'nico');
  else if (w.truth['4night'])
    await say(
      'nico',
      'Last night I made a joke. That he can switch me off at seventeen. I told it to him. He laughed. It hurt him, and he laughed.',
      'nico',
    );
  await tell('You open your mouth. It is not the moment, you think. Then you notice what you have thought.', 'coat');
  await say(
    'nico',
    'He said that he always goes at seventeen because he cannot look at an end. And then he said: stay for this one.',
    'nico',
  );
  await rest(1500);
  await tell('So he stayed. A Vale, to the last point.', 'nico');
  await say(
    'nico',
    'You would have had me today. I was cold. You would have beaten me properly. Why did you tell me?',
    'nico',
  );
  await say('coat', 'You asked.', 'coat');
  await say('nico', 'I said "What?".', 'nico');
  await say('coat', 'Yes.', 'coat');
  move('mum', { look: 'coat' });
  await say('mum', 'He says that you have a piece of paper.', 'mum');
  await tell(
    'You take it out of your wallet. You have had it for two years, and you have not shown it to her. She reads the first line. She reads the second one. She does not have to ask whose hands they are.',
    ['coat', 'mum'],
  );
  await say('mum', 'Ten past eight.', 'mum');
  await tell('She folds it once more, and puts it into her pocket. The left one.', 'mum');
  await tell('Nico looks at the three chairs. Then he moves over by one.', CAM.hospital.wide);
  like('nico', 5);
  like('mum', 4);
  note('Nico', 'He got there with eleven minutes to spare. His father had told him: stay for this one.');
}
async function morning() {
  await day(
    4,
    'Monday',
    'It has stopped raining. Somebody has put a blanket over you. It says PROPERTY OF THE HOSPITAL, and it is the best blanket of your life.',
  );
  await open(
    'hospital',
    {
      mum: spot('hospital', 'left', { do: 'sleep', racket: true, look: [0.2, 0.8, -0.2] }),
      nico: spot('hospital', 'left2', { do: 'lap', look: 'mum' }),
      coat: spot('hospital', 'right', { do: 'lap', look: 'mum' }),
    },
    { day: true, score: 'dawn' },
    CAM.hospital.wide,
  );
  await tell(
    'The light comes in at the far end, and lies down on the floor of the corridor, a little nearer every time that you look.',
  );
  await tell(
    'Somebody has left a newspaper. VALE WALKS OFF, it says. Under it there is a picture of you, with a cup, and your mouth open.',
    'coat',
  );
  await say('coat', 'I can ring them. I can tell them why.', 'coat');
  hold('news', 'nico');
  move('coat', { do: 'lap' });
  await tell('Nico reads it from the first word to the last. He folds it into four, with sharp edges.', 'nico');
  hold('news', false);
  move('nico', { do: 'lap', look: 'coat' });
  await say('nico', 'Leave it. I did walk off. It is the best thing that I have ever done on a court.', 'nico');
  await tell(
    'Mum is asleep. An old racket lies across her knees. It was in the cupboard beside his bed, under the pyjamas. An L and an M are cut into the frame. In this one, nobody has scratched anything out.',
    'mum',
  );
  ui.hush();
  await rest(1600);
  sound.tune(2, 0.17, 1.3);
  await say('mum', 'I would like to see you play.', 'mum');
  await tell('She has not opened her eyes.', 'mum', { near: 0.86 });
  await rest(1800);
  await tell('You lift your elbow, by two centimetres. Nobody sees it.', 'coat');
  note(
    'Mum',
    '"I would like to see you play." She said it with her eyes closed, on a hospital chair, with Marco Vale\'s racket on her knees.',
  );
  await rest(1200);
}

// The old final at seven all. In black and white, as Lena.
async function seven() {
  await ui.curtain(true);
  await tell('Long ago. Your mother and Marco Vale, in their final. Seven all, in the last game.', null);
  await lena({
    from: [7, 7],
    to: 8,
    said: { theirs: ['They are tired. Look at him.', 'Again. On her.'], mine: ['Mine.', 'Leave it. It is out.'] },
    eye: ([a, b], won) =>
      won
        ? 'You turn round to him, laughing. He is looking at the door.'
        : 'You look at Marco. Between the points he does not look at you. He looks at the door, as if somebody owed him money.',
  });
  await tell('He knew, then. He was standing half a metre away from you, and he was counting.', null);
  ui.hush();
  await rest(1200);
}

// ======== the final is played
async function serve(v) {
  await open(
    'corridor',
    {
      sen: spot('corridor', 'standme', { z: -4.2, turn: 0.6, do: 'hold', racket: true, look: 'nico' }),
      nico: spot('corridor', 'standnico', { z: -4.2, turn: -0.6, do: 'hold', racket: true, look: 'sen' }),
    },
    { score: null },
    ['nico', 'sen'],
  );
  if (v === null) {
    await tell(
      'The big doors open while you are still looking for the first word. There is light, and noise. "Gentlemen," says somebody. It was only ten minutes.',
    );
    await say('nico', 'What?', 'nico');
    await say('sen', 'Nothing.');
    await tell('It is the only word that was ready.', 'sen');
  } else await tell('The big doors open. There is light, and noise. "Gentlemen," says somebody.');
  await say('nico', 'Whatever it is, leave it in here.', 'nico');
  const lit = {
    mine: ['There.', 'He is watching this.', 'Early.', 'You are not here. Come here.', 'Again.'],
    theirs: ['Yes. More of that.', 'Good. Good!', 'That one hurt. Thank you.', 'I knew that you would do that.'],
  };
  const r = await play('nico', 'trial.one', {
    target: 11,
    ...NAT,
    soft: 1,
    said: lit,
    eye: seen([
      [you(2), 'You win the point. You do not look at the door. You look at his bag.'],
      [
        at(4),
        hurt()
          ? ['priya', 'Something is wrong with him, Nico. Left side. Play to it.']
          : 'His front row is empty. There is a chair with a sign on it. He has put it there himself.',
      ],
      [
        at(6),
        'Change of ends. You walk past his chair. The bag is open. Something in it lights up, and goes out, and lights up again.',
      ],
      [at(9), 'Three letters. White on black.'],
    ]),
  });
  // the break: twenty-one minutes past three
  await open(
    'hall',
    {
      sen: { x: -0.9, z: -9.5, turn: 1.3, do: 'worn', racket: true, look: [1.5, 0.5, -9.9] },
      nico: { x: 1, z: -9.4, turn: -0.9, do: 'worn', racket: true, look: [-0.2, 1.2, -7] },
      ...(hurt() && { priya: { x: 2.3, z: -10, turn: -1.4, do: 'study', look: 'nico' } }),
    },
    { bare: true, ...NAT, score: null },
    ['sen', 'nico'],
  );
  await tell(
    `${res(r)} ${r.won ? 'The first game is yours.' : 'The first game is his.'} It has taken twenty-one minutes.`,
  );
  await tell(
    'He stands with his back to the bag, and drinks. It is shining behind him, through the towel, like a lamp in a tent. As long as it rings, somebody is alive.',
    'sen',
  );
  if (hurt()) await tell('Priya is looking at you. Not at your side. At what you are looking at.', 'priya');
  const h = await pick(
    [
      ['Nico. Your father is dying. Go.', 'He will know that you waited. He may still get there.', 'half'],
      ['(Drink, and say nothing.)', 'He plays on. You tell him after the match, as his father wants it.', 'never'],
    ],
    ['sen', 'nico'],
  );
  f().ten = h;
  f().mum = 'gone';
  if (h === 'half') return halfway(r);
  return never(r, lit);
}

// ======== NEVER
async function never(one, lit) {
  reckon('4ten', 'never');
  await pair('nico', { do: 'hold' }, {}, NAT, ['sen', 'nico']);
  await tell(
    `The second game lasts for twenty-six minutes. ${one.won ? 'He wins it, 14-12.' : 'You win it, 14-12.'} There is a rally of ninety-one shots in it. When it is over, nobody claps for a moment, because they have all forgotten that they have hands.`,
  );
  await tell(
    'It is the best badminton that either of you has ever played. You know it while it is happening. You know that you will never be able to look at it.',
    'sen',
  );
  await tell(
    'Eleven minutes to four. It is still ringing. You have never been so glad about anything. You change your shirt. You take your time over it.',
    'sen',
  );
  await tell('Nine minutes to four. When your head comes out of the collar, the bag is dark.', 'sen');
  ui.hush();
  await rest(1400);
  await tell(
    'You look for the second sleeve for longer than anybody has ever looked for a sleeve. It does not light up again.',
    'sen',
    { near: 0.86 },
  );
  move('nico', { do: 'hold' });
  await tell('Nico drops his towel into the bag, on top of it.', 'nico');
  await say('nico', 'Ready?', 'nico');
  await seven();
  const kept = can('spin');
  const r = await play('nico', 'trial.last', {
    target: 11,
    ...NAT,
    soft: 1,
    said: {
      mine: ['Did you see that?', 'For him.', 'Stay with me.', 'I am not tired. Are you tired?', 'One more like that.'],
      theirs: ['Yes!', 'I have never enjoyed anything so much.', 'Again.', 'Good. Oh, good.'],
    },
    eye: seen([
      [at(2), 'The bag is dark.'],
      [them(4), 'He looks up at the camera, and nods to it, very slightly. Somebody could see that on a television.'],
      [
        spun,
        kept && f().anton !== undefined
          ? 'You had kept it back. Use it once, he said. You use it now, and it is perfect, and you feel nothing at all.'
          : 'It turns over the tape, and dies.',
      ],
      [at(6), 'Change of ends. You do not look. You look.'],
      [
        (a, b) => a === 9 && b === 9,
        'Nine all. He does not say it. He only looks at you, for a moment, as if he wanted to take something back.',
      ],
      [
        at(10),
        'One point. You know something about everybody in this hall that they do not know. You know what time it is.',
      ],
    ]),
  });
  f().final4 = r.won ? 'won' : 'lost';
  sfx.crowd(r.won ? 'won' : 'lost', 1, r.won);
  await pair('nico', { do: 'worn' }, { do: 'worn' }, NAT, ['sen', 'nico']);
  await tell(
    `${res(r)} Fourteen minutes past four. The hall gets up, all of it, and it does not matter to them who has won.`,
  );
  if (r.won) {
    clasp('nico');
    await tell('He comes round the net. He does not shake your hand. He takes it in both of his.', ['sen', 'nico']);
    await say('nico', 'He will be angry.', 'nico');
    await say(
      'nico',
      'He will still be proud. That was... He will say it was too long. But he will have watched all of it.',
      'nico',
    );
    await tell('They give you the cup. You are holding it. You could not say with what.', 'sen');
  } else {
    move('nico', { do: 'cheer', look: [0.4, 1.7, -5] });
    await tell('He lifts the cup. He looks for the camera, and finds it, and you see him at six years old.', 'nico');
    await say('nico', 'Dad! That is for you!', 'nico');
    await tell('You are standing two metres away.', 'sen');
  }
  ui.hush();
  await rest(1800);
  note(
    'The final',
    `Three games, the best match of your life. You ${r.won ? 'won' : 'lost'} the last one, ${r.score[0]}-${r.score[1]}. In the third the bag was dark.`,
  );
}
async function calls() {
  await day(
    3,
    'Sunday, half past four',
    'A changing room with two lockers. On the table there are flowers, and nobody has thought of a vase.',
  );
  const won = f().final4 === 'won';
  await open(
    'locker',
    {
      nico: spot('locker', 'other', { do: 'study', look: [0.3, 1, 0] }),
      sen: spot('locker', 'left', { do: 'lap', look: 'nico' }),
    },
    { white: true, score: null, hold: { phone: 'nico' } },
    CAM.locker.wide,
  );
  await say('nico', 'Thirty-one.', 'nico');
  await tell('He is smiling. He still has the smile on from out there. He shows it to you.', 'nico');
  await say('nico', 'Thirty-one calls. He has never rung me in his life. He must have learned it today.', 'nico');
  await paper(
    [
      { text: '31 missed calls', hand: 'print' },
      { text: 'Dad  15.51', hand: 'print' },
      { text: 'Dad  15.49', hand: 'print' },
      { text: 'Dad  15.48', hand: 'print' },
      { text: 'Dad  15.46', hand: 'print' },
      { text: '...', hand: 'print' },
      { text: `Dad  ${(w.first4 ??= '14.56')}`, hand: 'print' },
      { text: 'Message: This is Ward 6. Please ring us.', hand: 'print' },
    ],
    { kind: 'phone' },
  );
  await tell('You watch the smile. It does not go. It is only that after a while nobody is in it any more.', 'nico', {
    near: 0.86,
  });
  move('nico', { do: 'phone', look: [1.2, 1.2, 0.8], turn: 0.6 });
  await tell('He rings. He says his name, and spells it. He listens. He says thank you.', 'nico');
  ui.hush();
  await rest(2200);
  await say('nico', 'Eight minutes to four.', 'nico');
  await say('nico', 'What was the score, at eight minutes to four?', 'nico');
  await tell('You remember every score. It is the only thing that you have always been able to do.', 'sen');
  await say('sen', 'Love all. In the third.');
  move('nico', { do: 'study', look: [0.3, 1, 0], turn: -1.57 });
  await tell(
    `He takes the telephone down. He scrolls up, a long way, to the first one. ${w.first4}. He looks at the programme on the wall. 15.00. Then he looks at you.`,
    'nico',
  );
  await say('nico', 'I asked you.', 'nico');
  await say('nico', 'I said "What?". What did you say?', 'nico');
  await say('sen', 'Nothing.');
  if (w.ring4) {
    await say('nico', 'You said, "Your telephone." You knew who it was.', 'nico');
    await say('sen', 'Yes.');
    await say('nico', 'And I said, after.', 'nico');
    await rest(1200);
  }
  if (w.truth['4night'] === 'now')
    await say('nico', 'Last night you said, go. I thought that you meant it kindly.', 'nico');
  else if (w.truth['4night'])
    await say('nico', 'Last night you said that he would be watching me. Until eight minutes to four he was.', 'nico');
  const v = await pick(
    [
      ['He rang me. He wanted me to wait.', 'It is true. It is no use to anybody.', 1],
      ['(Say nothing.)', 'You have had practice.', 0],
    ],
    ['nico', 'sen'],
  );
  if (v) {
    await say(
      'sen',
      w.promise4 === 'no'
        ? 'He rang me. He wanted me to promise. I said no. And then I did it all the same.'
        : 'He rang me. At ten to three. He said, tell him after.',
    );
    await say('nico', 'He asked you. And whom did you ask?', 'nico');
  }
  await tell('There is a man with a camera in the door. He has come for the smile.', CAM.locker.wide);
  await tell(
    'Nico bends down. He lays his racket on the floor in front of your feet, very straight, along the line between two tiles.',
    ['nico', 'sen'],
  );
  sound.steps(8, 0.6);
  await tell(
    won
      ? 'Then he goes. He does not take his bag. He does not shut the door. You hear him walk, all the way down the corridor, and he never once breaks into a run. There is nothing to run to.'
      : 'Then he goes. He does not take his bag, and he does not take the cup. You hear him walk, all the way down the corridor, and he never once breaks into a run. There is nothing to run to.',
    'sen',
  );
  await open(
    'locker',
    {
      sen: spot('locker', 'left', { do: 'head', look: [-0.3, 0.2, 0.4] }),
      ...(hurt()
        ? { priya: spot('locker', 'door', { do: 'hold', grim: true, racket: false, look: 'sen' }) }
        : !joOff()
          ? { jo: spot('locker', 'door', { do: 'pockets', grim: true, look: 'sen' }) }
          : {}),
    },
    { white: true, score: null },
    CAM.locker.wide,
  );
  if (hurt()) {
    await say(
      'priya',
      'I told him that it was your back. I saw something in your face, in the first game, and I told him that it was your back.',
      'priya',
    );
    await say('priya', 'I should have known it. I have seen it once before. From the floor.', 'priya');
    await tell('She picks up his bag. It is too heavy for her knee. She takes it all the same.', 'priya');
  } else if (!joOff()) {
    await say('jo', 'I was at the far end. I saw him look up at you. What did he ask?', 'jo');
    await say('sen', 'Nothing.');
    await tell(
      'She looks at you for as long as a red light takes. Then she goes, to look for it in her pictures. She will find it.',
      'jo',
    );
    like('jo', -1);
  }
  await tell('The roll of tape is lying under the bench. There is enough on it for one more grip.', 'sen');
  like('nico', -8);
  note('Nico', 'Thirty-one missed calls. He laid his racket at your feet, and went.');
}
async function keys() {
  const half = f().ten === 'half';
  if (half) return lighton();
  await day(
    4,
    'Monday',
    'You take the first train. You have not slept. It has been on the news since six, both halves of it, one after the other. First the match, and then the man.',
  );
  await open(
    'home',
    {
      mum: { ...spot('home', 'by'), do: 'study', look: [160.4, 0.9, 0.45] },
      dad: { x: 159.4, z: -1.5, turn: 0.9, do: 'pockets', look: 'mum' },
      coat: atTable(-0.45, { do: 'lap', look: 'mum' }),
    },
    { day: true, score: null },
    KITCHEN,
  );
  await tell(
    'There are three plates on the table. In between lies the newspaper. Dad is standing in the doorway with his shoes on. He has not decided whether he is coming or going.',
  );
  await paper(
    [
      { text: 'MARCO VALE', hand: 'print' },
      { text: 'The former international died on Sunday afternoon, at eight minutes to four.', hand: 'print' },
      { text: 'At that moment his son was on court.', hand: 'print' },
    ],
    { kind: 'news' },
  );
  await say('mum', 'You were on court, too.', 'mum');
  await say('coat', 'Yes.', 'coat');
  await say('mum', 'The boy did not know it.', 'mum');
  await say('coat', 'No.', 'coat');
  await say('mum', 'Somebody will have rung. Somebody always rings.', 'mum');
  await tell(
    'You do not say anything. You put your hand on your coat, where your wallet is. You do not notice that you do it. She does.',
    ['mum', 'coat'],
  );
  await say('mum', 'Show me.', 'mum');
  await tell('You have had it for two years. You had meant to give it to her. There was always something on.', 'coat');
  await paper(NOTE, { kind: 'note' });
  await tell('She reads the first line. She knows that hand. She learned to stand still under it.', 'mum');
  await say('mum', 'Ten past eight.', 'mum');
  await tell('She reads the second line. It is only one word, but it takes her longer.', 'mum');
  await say('mum', 'He always leaned.', 'mum');
  ui.hush();
  await rest(1500);
  await tell('Then she looks up from the paper, and looks at you, and goes on reading.', 'mum', { near: 0.86 });
  await rest(1800);
  await say('mum', 'What did he say to you?', 'mum');
  await say('coat', 'Tell him after.', 'coat');
  await say('mum', 'And what did you say to the boy?', 'mum');
  await say('coat', 'Nothing.', 'coat');
  await say('mum', 'Yes. That is how it is done.', 'mum');
  await say('mum', 'I was at the kerb, Sen. At ten to three. Forty metres from him, with the engine on.', 'mum');
  await tell(
    'She puts her hand into her pocket. She lays the car keys on the table, on top of the paper, very quietly, as you put something down in a room where somebody is asleep.',
    KITCHEN,
  );
  await open(
    'home',
    {
      dad: { x: 159.4, z: -1.5, turn: 0.5, do: 'pockets', look: [159.55, 1.2, -0.05] },
      coat: atTable(-0.45, { do: 'lap', look: [160.3, 0.85, 0.45] }),
    },
    { day: true, score: null },
    KITCHEN,
  );
  sound.door();
  sound.steps(10, 0.6, 0.22);
  await tell(
    'She has not taken a bag. You hear her on the stairs. Four floors. She does not hurry. She has only ever hurried once.',
    'coat',
  );
  await tell('You wait for the sound of the car. It takes you a while to understand why it does not come.', 'coat');
  await tell(
    'Dad sits down across from you, in his shoes. He opens his mouth. For the first time in your life he does not think of anything.',
    KITCHEN,
  );
  await open(
    'home',
    { coat: atTable(-0.45, { do: 'head', look: [160.2, 0.7, 0.45] }) },
    { day: true, score: null },
    CAM.home.table,
  );
  await tell('The keys are still warm.', 'coat');
  like('mum', -8);
  note('Mum', 'She read the note, both hands of it, and then you. She put the car keys on the table, and went.');
  await rest(1500);
}

// ======== HALF
async function halfway(r) {
  reckon('4ten', 'after');
  f().final4 = 'walkover'; // he leaves after one game; w.half4 says who had won it
  w.half4 = r.won ? 'won' : 'lost';
  move('nico', { look: 'sen' });
  await say('sen', 'Nico. Your father is dying. He rang before we started.');
  ui.hush();
  await rest(1800);
  await tell(
    'His face does nothing at all. He looks at the clock over the big doors. Twenty-one minutes past three. You watch him do the sum.',
    'nico',
    { near: 0.86 },
  );
  await say('nico', 'You knew before we started.', 'nico');
  await tell('It is not a question. You nod all the same.', 'sen');
  if (w.ring4) await say('nico', '"Your telephone."', 'nico');
  await tell('He puts his racket down on the line. He puts it down straight. And then he runs.', 'nico');
  sound.steps(9, 0.24);
  if (hurt())
    await tell(
      'Priya is at the desk before him, on one leg and a half, with the telephone in her hand. "A taxi," she says. "Now. I do not care whose."',
      'priya',
    );
  await open(
    'street',
    { nico: spot('street', 'far', { do: 'worn', look: [-0.6, 1.4, 1.5] }) },
    { rain: true, day: true, score: null },
    CAM.street.long,
  );
  ui.rain(true);
  await tell(
    'There is nobody at the kerb. There is only a dry patch on the road, in the shape of a car, and it is getting smaller. She always fills up in the first game.',
  );
  await tell(
    'The taxi stops within the minute, because Nico is standing in the middle of the road. The driver says that it is an hour. Nico gives him everything that he has in his pockets. It is a roll of tape.',
    'nico',
  );
  dry();
  await open(
    'hall',
    { sen: { x: 0, z: -9.4, turn: 0.3, do: 'lap', sit: true, racket: true, look: [0.9, 0.4, -9.2] } },
    { bare: true, ...NAT, score: null },
    'sen',
  );
  await say('umpire', 'Vale has left the court. The match goes to Arai.', null);
  sound.boo();
  await tell('They boo, but not for long. They have had one game, and it is raining. Somebody puts a cup beside you.');
  await tell(
    'His bag is still there. It lights up. It goes out. You take the telephone out from under the towel, and hold it to your ear.',
    'sen',
  );
  await say('nurse', 'Mr Vale? Thank God. How far are you?', null);
  await say('sen', 'He is on his way. He is in a taxi.');
  await say('nurse', 'How far?', null);
  await tell(
    'You do not know. You say that you do not know. She says that she will tell him that his son is in a taxi. She rings again every two minutes, to ask how far.',
    'sen',
  );
  await tell(
    'The last time is at nine minutes to four. After that you sit there with it in your hand, in an empty hall, and it stays dark.',
    'sen',
    { near: 0.86 },
  );
  await rest(1500);
  await tell('He is still on the motorway. You know it before he does. Again.', 'sen');
  note(
    'The final',
    'After one game you told him. "You knew before we started." The match was given to you. He took a taxi.',
  );
}
async function four() {
  await day(
    3,
    'Monday, four in the morning',
    'You have put his telephone on the chair beside the bed, and yours on the pillow. It is yours that rings.',
  );
  await open(
    'hospital',
    { nico: spot('hospital', 'left', { do: 'phone', look: [0.8, 1, 0.4] }) },
    { night: true, score: null },
    CAM.hospital.chairs,
  );
  await tell('He is ringing from a corridor. You can hear how long it is.');
  await say('nico', 'It is me. I have worked it out.', 'nico');
  await say('sen', 'Nico.', null);
  await say('nico', 'I am not going to shout. I only want you to have the numbers.', 'nico');
  await say(
    'nico',
    'The first game. Twenty-one minutes. The taxi, forty. He said that it could not be done in forty, and then he did it. He would not take any money.',
    'nico',
  );
  await say('nico', 'I was there at one minute past four. He had died at eight minutes to.', 'nico');
  ui.hush();
  await rest(1800);
  await say('nico', 'Nine minutes.', 'nico');
  await tell(
    'He gives you time to do it for yourself. He has always been a fair player. Twenty-one minutes earlier would have been twenty to four.',
    'nico',
  );
  await say('nico', 'So you see. It was not the traffic. It was not the rain. It was exactly you.', 'nico');
  await rest(1500);
  await say('sen', 'I am...', null);
  await say(
    'nico',
    "I know. I have been trying to hate you since five o'clock. It would not be accurate. You told me. Most people would not have told me at all.",
    'nico',
  );
  if (w.truth['4night'] === 'now')
    await say(
      'nico',
      'The night before, you said, go. I have put that into the sum as well. It is on your side.',
      'nico',
    );
  else if (w.truth['4night'])
    await say('nico', 'The night before, you said that he would be watching me. He was. The nurse told me.', 'nico');
  await say('nico', 'I only wanted you to know the number. I am going to know it, too.', 'nico');
  await tell('He does not hang up. For a while you both listen to the corridor.', CAM.hospital.wide);
  await seven();
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'head', look: [0, 0.6, 0.2] }) },
    { night: true, score: null },
    CAM.hotel.wide,
  );
  await tell(
    'It gets light at ten past seven. Beside the cup lies a telephone that belongs to somebody else. You have charged it for him.',
  );
  like('nico', -3);
  note(
    'Nico',
    'Nine minutes too late. He rang you at four in the morning, and gave you the numbers. "It was exactly you."',
  );
}
async function lighton() {
  await day(
    4,
    'Monday',
    "You take the first train. In the seat across from you somebody is reading the paper, and your name is on the back of it, and Marco Vale's is on the front.",
  );
  await open(
    'home',
    {
      dad: atTable(0.45, { do: 'lap', look: 'coat' }),
      coat: { x: 159.5, z: -1.1, turn: 1.0, do: 'pockets', look: [160.3, 1, 0.45] },
    },
    { day: true, score: null },
    KITCHEN,
  );
  await tell(
    'Eight in the morning, and the light over the kitchen table is on. Under it there are the car keys. And a sandwich, wrapped separately.',
  );
  await say(
    'dad',
    'The boy rang here. At five. He wanted to say thank you to her, for the other time. In the rain. He said that he had never said it properly.',
    'dad',
  );
  await say(
    'dad',
    'And then she asked him what time it had been. All the times. She wrote them down. She is good with times.',
    'dad',
  );
  await tell(
    'There is a piece of paper beside the keys, in her writing. 14.50. 15.00. 15.21. 16.01. Next to two of them she has written where she was.',
    'coat',
  );
  await paper(
    [
      { text: '14.50  I was at the kerb', hand: 'mum' },
      { text: '15.00', hand: 'mum' },
      { text: '15.21  at the pump', hand: 'mum' },
      { text: '15.52', hand: 'mum' },
      { text: '16.01', hand: 'mum' },
    ],
    { kind: 'note' },
  );
  move('coat', { do: 'give', look: [160.45, 1.2, -0.05] });
  await tell(
    'You take out your wallet, and give Dad the other paper, the old one. He holds it under the lamp. He reads "8.10" for a long time. It seems to you that he is doing a sum as well.',
    ['coat', 'dad'],
  );
  await say('coat', 'Where is she?', 'coat');
  await say('dad', 'She said that she had to go for a walk. She took the big coat.', 'dad');
  await tell('It is the first time that she has gone anywhere without the car.', 'coat');
  move('dad', { look: [160.3, 1.9, 0.4] });
  await say('coat', 'Shall I turn off the light?', 'coat');
  await say('dad', 'No. She said, leave it on.', 'dad');
  await rest(1600);
  await tell('You sit down under it, and wait. You unwrap the sandwich. It is for whoever comes.', KITCHEN);
  like('mum', -4);
  note('Mum', 'She has gone, without the keys. She said to leave the light on.');
  await rest(1200);
}
export const ten = {
  name: 'Ten minutes',
  rest: 'After',
  days: [
    ['Saturday', saturday],
    ['The night before', night],
    ['Sunday', sunday],
    ['After', () => (f().ten === 'now' ? hospital() : f().ten === 'half' ? four() : calls())],
    ['Monday', () => (f().ten === 'now' ? morning() : keys())],
  ],
  next: () =>
    ({ now: 'He got there with eleven minutes to spare.', half: 'Nine minutes.', never: 'Love all. In the third.' })[
      f().ten
    ],
};
