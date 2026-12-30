// Senior year, week two: the wrong names. Coach is forgetting, and nobody says it, and everybody is very kind about it.
import { w, say, tell, day, lesson, hold, inCar, ahead, board, ui, sound, sfx, pick, rest } from './kit.js';
import { play, learn, taught, can, like, note, clue, knows, rank, others, reckon } from './year.js';
import { evening } from './ch2.free.js';
import { spot, CAM } from './places.names.js';
import { scene, to, pair, beats, notices, score, spoken, hush, closer, word, BOTH, F } from './ch2.kit.js';

// ---- Monday: the shoulder
export async function monday() {
  await day(
    0,
    'Monday',
    'October. Everybody knows whose son you are. They have stopped asking about the score, and that is how you can tell.',
  );
  board();
  await scene(
    'hall',
    {
      bea: { x: 0.7, z: -9.4, do: 'give', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'pockets', look: 'bea' },
    },
    {},
    ['sen', 'bea'],
  );
  await say('bea', 'I have done something to your racket. I did it with a key. Are you angry?', 'bea');
  await tell('There is a B in the frame. She has cut it very carefully. Next to it she has left a space.', 'sen');
  await say('sen', 'What is the space for?');
  await say('bea', 'I do not know yet. Yours has two.', 'bea');
  await tell('She is the only person in the school who has said anything to you about it.', ['sen', 'bea']);
  w.space = true;
  if (can('hold')) await liar();
  else await fooled();
  await evening({ slots: 1, court: ['zofia', 'femi', 'carmen'] });
}
// He has been lied to by a tea towel for ten minutes, and now it is his turn.
async function liar() {
  await scene(
    'hall',
    {
      daniel: { x: 1.1, z: -9.8, do: 'study', look: 'sen' },
      bea: { x: 2.4, z: -10.6, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'daniel' },
    },
    {},
    ['sen', 'daniel'],
  );
  await say(
    'daniel',
    'I have you at seventy-one in a hundred. To the left. You decide, and your shoulder tells me. I only have to stand there and read.',
    'daniel',
  );
  await tell('You think of a kitchen. You think of a pair of socks.', 'sen');
  const k = await lesson('bea', 'hold', {
    stats: w.stats,
    moves: [...w.moves],
    knack: { ...w.knack },
    said: [
      'I saw that one.',
      'You looked at it!',
      'Was that the lie? I did not believe it.',
      'Your shoulder was too late.',
    ],
  });
  taught('hold', 'mum', 0.4 + 0.2 * k);
  await scene(
    'hall',
    {
      bea: { x: 0.9, z: -9.4, do: 'worn', racket: true, look: 'sen' },
      daniel: { x: 2.2, z: -10.4, do: 'shoulder', racket: true, look: 'bea' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'bea' },
    },
    {},
    'bea',
  );
  await say('bea', k > 0.75 ? 'That is lying.' : 'That is lying. A bit slowly.', 'bea');
  await say('sen', 'With the shoulder.');
  await say('bea', 'Am I allowed to do that? With the shoulder?', 'bea');
  await tell('She asks as if there were a list somewhere of what one may lie with.', ['sen', 'bea']);
  const r = await play('daniel', 'practice', {
    target: 7,
    soft: 0.2,
    skipped: [5, 7],
    eye: notices({ hold: ['daniel', 'You went... No. You did not. Where did you go?'] }),
  });
  await pair('daniel', { do: 'hold' }, { do: 'study' }, {}, 'daniel');
  await say(
    'daniel',
    `${score(r)}. You waited. Since when do you wait? I will have to throw away four years of you.`,
    'daniel',
  );
  await say('sen', 'Sorry.');
  await say(
    'daniel',
    'No, no. It is the nicest thing that has happened to the table for months. Who showed you?',
    'daniel',
  );
  await tell('You could say it. He would write it down, and put a number next to it.', 'sen');
  await say('sen', 'Somebody at home.');
  note('The shoulder', 'You tried it on Bea, and then on Daniel. He has thrown away four years of numbers.');
}
// He has nobody at home who would show him. So he learns it from the wrong side.
async function fooled() {
  await scene(
    'hall',
    {
      daniel: { x: 0.8, z: -9.6, do: 'hold', racket: true, look: 'sen' },
      femi: { x: 2.7, z: -10.6, do: 'cross', look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'daniel' },
    },
    {},
    ['sen', 'daniel'],
  );
  await say('daniel', 'To seven. I would like to show you something. You will not enjoy it.', 'daniel');
  const r = await play('daniel', 'practice', {
    target: 7,
    soft: -0.6,
    skipped: [4, 7],
    said: {
      mine: [
        'You went left.',
        'Left again. There was no shuttle there.',
        'Four out of four.',
        'I have not moved yet. You have.',
        'Point three of a second.',
      ],
      theirs: ['That was luck. I have a column for luck.', 'Interesting.', 'You guessed. It counts.'],
    },
  });
  await scene(
    'hall',
    {
      daniel: { x: 0.8, z: -9.6, do: 'talk', racket: true, look: 'sen' },
      femi: { x: 2.5, z: -10.4, do: 'cheer', look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'tired', racket: true, look: 'daniel' },
    },
    {},
    'femi',
  );
  await say('femi', 'Bro! You ran into the bench! The shuttle was still on his RACKET!', 'femi');
  await tell(
    'He is laughing so much that he has to sit down. You have not heard anybody laugh in here since that Friday. It is almost worth it.',
    ['sen', 'daniel'],
  );
  await say(
    'daniel',
    'You decide after point three of a second. You have done that since you were fourteen. So I do everything as always, and then I wait point four.',
    'daniel',
  );
  await say('sen', 'That is all?');
  await say('daniel', 'It is very hard to do nothing for a tenth of a second. It took me a year.', 'daniel');
  const k = await lesson('daniel', 'hold', {
    stats: w.stats,
    moves: [...w.moves, 'hold'],
    knack: { ...w.knack, hold: { k: 0.2 } },
    said: [
      'Too early. You wanted to have it finished.',
      'Your shoulder told me.',
      'Wait. No. Longer.',
      'Point two. Nearly.',
    ],
  });
  taught('hold', 'daniel', 0.2 + 0.22 * k);
  learn('timing', 0.3);
  await scene(
    'hall',
    {
      bea: { x: 0.8, z: -9.4, do: 'hips', racket: true, look: 'sen' },
      daniel: { x: 2, z: -10.3, do: 'study', look: 'bea' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'bea' },
    },
    {},
    ['sen', 'bea'],
  );
  await tell(
    'You try it on Bea. She is already running when you have not even begun. She stops, and looks at the shuttle, which is still on your strings.',
  );
  await say('bea', 'That is lying.', 'bea');
  await say('sen', 'With the shoulder.');
  await say('bea', 'Am I allowed to do that? With the shoulder?', 'bea');
  await say(
    'daniel',
    `${r.won ? 'Eleven' : 'Twelve'} out of fourteen. She believes everything you do. I would be careful with that.`,
    'daniel',
  );
  note(
    'The shoulder',
    'Daniel fooled you, and then he showed you how. "She believes everything you do. I would be careful with that."',
  );
}

// ---- Tuesday: the floor
export async function tuesday() {
  await day(1, 'Tuesday', "Nothing touches the floor on Priya's side of the net. This year she has begun to mean it.");
  await pair('priya', {}, { do: 'hips', racket: true }, {}, 'priya');
  await say(
    'priya',
    'You stop. When it is too far away, you stop, and you watch it fall. You look like somebody who has missed a bus.',
    'priya',
  );
  await say('sen', 'It was too far away.');
  await say('priya', 'It was one metre too far away. You are longer than one metre. Lie down.~', 'priya');
  await tell(
    'She shows you. The arm goes first, then the rest of her, flat, along the floor. The shuttle comes back up from a place where no shuttle comes back from.',
    ['sen', 'priya'],
  );
  await tell(
    'She is on her feet again before it is over the net. She has landed on the left knee. She wipes it, as if it were a spot of dirt.',
    'priya',
  );
  const k = await lesson('priya', 'dive', {
    stats: w.stats,
    moves: [...w.moves, 'dive'],
    knack: { ...w.knack, dive: { k: 0.2 } },
    said: [
      'It TOUCHED THE FLOOR!',
      'Arm first. Then you. You are not a sack.',
      'You were being careful. Do not be careful.',
      'And up! Up! Nobody has finished yet!',
    ],
  });
  taught('dive', 'priya', 0.22 + 0.25 * k);
  learn('footwork', 0.25);
  await scene(
    'hall',
    {
      sen: { x: -0.45, z: -9.3, do: 'worn', look: 'priya' },
      priya: { x: 0.55, z: -9.3, do: 'idle', look: [0, 1.5, -3], turn: 0 },
    },
    {},
    ['sen', 'priya'],
    { side: -1 },
  );
  await say(
    'priya',
    k > 0.75
      ? 'You have burned your elbow. Congratulations. That is where it lives now.'
      : 'You fell on everything you have. Tomorrow you will know what it is all called.',
    'priya',
  );
  await scene(
    'hall',
    {
      sen: { x: -0.45, z: -9.3, do: 'knees', look: [-0.3, 2.3, -6.6], turn: 0.1 },
      priya: { x: 0.5, z: -9.3, do: 'knees', look: [0.3, 2.3, -6.6], turn: -0.1 },
    },
    {},
    [0, 1.45, -6.3, 0, 0.75, -9.3, 34],
  );
  await tell('You sit on the floor and look at the lamps, the two of you, as you did when you were fourteen.');
  await say('priya', 'Both of us. All the way. You have not forgotten.', 'priya');
  await say('sen', 'Or neither.');
  await say('priya', 'I was fourteen. I said "neither" because it sounded good.', 'priya');
  await tell(
    'She laughs. When you hold out your hand to pull her up, she says that she is still looking at the lamps. She looks at them for a little longer than you would.',
    'priya',
  );
  like('priya', 1);
  note('Priya', 'She showed you how to throw yourself at it. Afterwards she stayed on the floor a little too long.');
  await evening({ court: ['luca', 'zofia', 'owen'] });
}

// ---- Wednesday: the road again
export async function wednesday() {
  await day(
    2,
    'Wednesday',
    'Saltmere, away. Two hours to the coast. It is played once. Since last winter Dad drives the team bus. Nobody ever decided that. One day he was in the area.',
  );
  sound.engine(0.7);
  await scene(
    'car',
    {
      dad: inCar('dad', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coach: inCar('coach', -0.38, { do: 'lap', look: [59.8, 1.2, 6] }),
      coat: inCar('coat', -0.02, { z: -0.72, do: 'lap', racket: true, look: 'dad' }),
    },
    { score: 'road' },
    BOTH,
  );
  ahead('drive');
  await tell('They are singing in the back. It is the same song. Femi knows two lines of it now.');
  await say(
    'dad',
    'My wife says that you always stop at a bakery. I have looked. There is no bakery. So she has packed something.',
    'dad',
  );
  hold('sandwich', 'coach');
  await tell(
    'He gives Coach a paper bag. She looks into it. Four rolls. She takes one, and folds the bag over the other three.',
    'coach',
  );
  await say('coach', 'Those are his.', 'coach');
  await tell('Dad does not ask whose. He is a very good driver.', BOTH);
  await say('coach', 'Are those the shoes you drive in?', 'coach');
  await tell('They are brown, and old, and he has had the soles done twice.', 'dad');
  await say('dad', 'Always. They are good shoes.');
  await say('coach', 'You should not walk on a court in them. It leaves marks.', 'coach');
  await tell('The water tower comes up on the hill. The indicator goes, left, before anybody has said anything.', BOTH);
  await say('dad', 'No. I know that.', 'dad');
  const r = await play('salt', 'tie', {
    target: 15,
    soft: 0.25,
    kind: 'academy',
    crowd: 0.45,
    skipped: [11, 15],
    eye: notices(
      {
        hold: ['salt', 'Your shoulder said something else.'],
        dive: 'You get up with half of the floor of Saltmere on your shirt. Their coach is looking for the film.',
      },
      beats({
        7: 'She has tried your left side four times. She has the face of somebody whose key does not fit any more.',
      }),
    ),
  });
  const mates = others(5.3, ['priya', 'luca', 'zofia', 'femi']),
    us = mates.filter(m => m.won).length + (r.won ? 1 : 0);
  w.ties.push({ week: 2, who: 'Saltmere', us, them: 5 - us, mine: r.won });
  sfx.crowd(r.won ? 'lost' : 'won', 0.4, false);
  await pair(
    'salt',
    { do: r.won ? 'hold' : 'tired' },
    { do: r.won ? 'worn' : 'hold', racket: true },
    { crowd: 0.4, bare: true, kind: 'academy' },
  );
  await tell(`${score(r)}. Riverside ${us}, Saltmere ${5 - us}.`);
  await say(
    'salt',
    {
      mum: 'You showed me something, and I went and bought it. Who teaches you things like that?',
      daniel: 'You showed me something, and I went and bought it. I hope that it was expensive.',
    }[w.teacher.hold] ?? 'You showed me something, and I bought it.',
    'salt',
  );
  await closer('salt', ['sen', 'salt']);
  await say(
    'salt',
    'My grandfather says that he saw your mother play here. In the old hall. He says that nobody has made that much noise with so little racket since.',
    'salt',
  );
  await say('sen', 'Does he say why she stopped?');
  await say(
    'salt',
    'He says that he has heard why. And that he was there, and that it did not look like that.',
    'salt',
  );
  await ui.curtain(true);
  await scene(
    'car',
    {
      dad: inCar('dad', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coach: inCar('coach', -0.38, { do: 'sleep', look: [59.75, 0.9, 2] }),
      coat: inCar('coat', -0.02, { z: -0.72, do: 'lap', racket: true, look: 'coach' }),
    },
    { night: true, score: 'road' },
    BOTH,
  );
  ahead('drive');
  await tell('On the way home there are still three rolls in the bag. Coach is asleep, with both hands on it.');
  note(
    'Saltmere',
    `Riverside ${us}, Saltmere ${5 - us}. You ${r.won ? 'won' : 'lost'} yours, ${score(r)}. An old man there has seen your mother play. "It did not look like that."`,
  );
}

// ---- Thursday: the sheet
export async function thursday() {
  await day(
    3,
    'Thursday',
    'Hillcrest tomorrow. Whoever wins it goes to the State by the front door. The other one may knock at the back.',
  );
  await evening({ slots: 1, court: ['daniel', 'priya', 'declan'] });
  await scene(
    'office',
    {
      coach: spot('office', 'desk', { do: 'study', look: 'sen' }),
      sen: spot('office', 'door', { do: 'pockets', look: 'coach' }),
    },
    { night: true },
    CAM.office.wide,
  );
  await tell(
    `She is writing the sheet for tomorrow. ${w.sheets ? 'Since Dana left you have done that. This week she has taken the pad out of your drawer.' : 'Since Dana left Daniel has done that. This week she has told him that she does not need him.'} When you come in, she puts her arm over it, as you do in an exam.`,
  );
  await say('coach', 'I have written nine hundred of these.', 'coach');
  const v = await pick(
    [
      ['"Can I see it?"', 'She will know why you ask.', 1],
      ['"Good night, Coach."', 'It is five names. She has known them for years.', 0],
    ],
    ['coach', 'sen'],
  );
  w.sawsheet = !!v;
  if (v) {
    await tell('She takes her arm away. She watches your face while you read.', 'coach');
    await tell('Arai. Nair. Moretti. Kowal. Adeyemi. Every letter stands up straight. It is all correct.', 'sen');
    await say('coach', 'Well?', 'coach');
    await say('sen', 'It is right.');
    await say('coach', 'I know that it is right. Now I also know what you were looking for.', 'coach');
    like('coach', -1);
  } else {
    await say('coach', 'Arai.', 'coach');
    await tell('You turn round. She has her pen in the air. She looks at you for quite a long time.', ['coach', 'sen']);
    await say('coach', 'Nothing. I wanted to see if you would turn round.', 'coach');
  }
}

// ---- Friday: she reads out a team
export async function friday() {
  await day(4, 'Friday', 'Riverside against Hillcrest, at home. The biggest tie of the autumn. It is played once.');
  w.tired = Math.min(1, w.tired);
  await scene(
    'hall',
    {
      coach: { x: -0.2, z: -11, do: 'study', look: 'sen', turn: 0 },
      sen: { x: -2, z: -9.1, do: 'hold', racket: true, look: 'coach' },
      priya: { x: -0.9, z: -8.9, do: 'hold', racket: true, look: 'coach' },
      luca: { x: 0.8, z: -8.9, do: 'cross', racket: true, look: 'coach' },
      carmen: { x: 1.9, z: -9.2, do: 'hips', racket: true, look: 'coach' },
    },
    { crowd: 0.4, hold: { paper: 'coach' }, score: 'tense' },
    'coach',
  );
  await say('coach', 'Hillcrest think that we are tired. Good. Look tired. Then do not be.', 'coach');
  await tell(
    'She is on form. Everybody stands up a little straighter. She puts on her glasses, and takes a sheet of paper out of her pocket. The left one.',
    'coach',
  );
  await say('coach', 'First pair on court.', 'coach');
  await say('coach', 'Lena. Marco.', 'coach');
  await hush(1500);
  await tell('Nobody moves.', ['coach', 'sen']);
  await tell(
    w.sawsheet
      ? 'Your mother, and his father. You read the sheet last night, and it was right. This is another sheet.'
      : 'Your mother, and his father. Last night she put her arm over the sheet, and you said good night.',
    'sen',
  );
  await tell(
    "Carmen laughs. She thinks that it is about Northgate. She thinks that Coach has made a joke, and that it is a brave one. Then she sees Coach's face, and stops.",
    'carmen',
  );
  await say('coach', 'Lena. Marco. You are on first. Where is she? She is never late for this.', 'coach');
  await tell('The paper has gone brown along the folds. You can see from here that it was typed on a machine.', 'sen');
  const v = await pick(
    [
      ['"Here."', 'Somebody has to answer.', 'here'],
      ['"Coach. The other pocket."', 'Quietly. Everybody will hear it.', 'pocket'],
      ['(Look at the floor.)', 'Somebody else will say it.', 'floor'],
    ],
    ['coach', 'sen'],
  );
  w.row = v;
  if (v === 'here') {
    await say('sen', 'Here.');
    await say('coach', 'There you are. And Marco?', 'coach');
    await tell('It is so quiet that you can hear Hillcrest unpacking.', 'coach');
    to('priya', 'coach', { x: -0.6, z: -9.7, do: 'hold' });
    await say('priya', 'Here.', 'priya');
    await tell('She has stepped forward and stands next to you. She does not look at you. Her chin is shaking a bit.', [
      'sen',
      'priya',
    ]);
    await say('coach', 'Then get warm. What are you all looking at?', 'coach');
    like('priya', 1);
    like('coach', 1);
  } else if (v === 'pocket') {
    await say('sen', 'Coach. The other pocket.');
    await tell(
      'Her hand goes to the right one. There is a sheet in it. It is white, and it is correct, and she looks from one to the other.',
      'coach',
    );
    await say('coach', 'Arai. Nair. Moretti. Kowal. Adeyemi.', 'coach');
    await say('coach', 'That is what I said.', 'coach');
    await say('luca', 'Yes, Coach.', 'luca');
    await tell('Nobody has ever heard Luca say something so quietly.', ['coach', 'sen']);
  } else {
    await tell(
      'You look at the floor. There are nine pairs of shoes in a row. All of them are pointing at her, and nobody is saying anything.',
      [0, 1.1, -6.6, -0.2, 0.2, -9.4, 44],
    );
    await tell('She reads it out a third time. Louder, and slower, as you do for foreigners.', 'coach');
    await say('priya', 'Coach. They are not here. It is us.', 'priya');
    await tell('You see it arrive in her face. It takes about as long as a clear from one end to the other.', 'coach', {
      near: 0.9,
    });
    like('priya', -1);
  }
  clue('slip', 'She read out Lena and Marco, in front of everybody.');
  const h = await match();
  await corridor(h);
  await wipers(h);
}
async function match() {
  await pair('hill', {}, { do: 'hold', racket: true }, { crowd: 0.45, score: 'tense' }, ['sen', 'hill']);
  await say('hill', 'I still have the photo. It is over my bed. My girlfriend has asked me to choose.~', 'hill');
  let there = false,
    half = null,
    n = 0;
  const r = await play('hill', 'tie', {
    target: 21,
    soft: 0.25,
    crowd: 0.5,
    skipped: [15, 21],
    half: async s => {
      half = s;
      there = await advice(s);
    },
    eye: notices(
      { hold: ['hill', 'WHERE did you go? You were THERE!'], dive: ['priya', 'YES! ARM FIRST! THAT IS MY ELBOW!'] },
      beats({ 5: 'Coach is sitting in her chair. She is watching the wrong half of the court.' }, (s, won) => {
        if (!half || !won || !there || n > 1 || s[0] < 13) return null;
        return ++n === 1
          ? 'You go up to the net as if somebody were standing behind you. It works.'
          : n === 2
            ? 'You go up again. There is nobody behind you. You have never been so quick.'
            : null;
      }),
    ),
  });
  const mates = others(5.2, ['priya', 'luca', 'zofia', 'femi']),
    us = mates.filter(m => m.won).length + (r.won ? 1 : 0);
  w.ties.push({ week: 2, who: 'Hillcrest', us, them: 5 - us, mine: r.won });
  w.front = us >= 3;
  sfx.crowd(us >= 3 ? 'won' : 'lost', 0.6, us >= 3);
  await pair('hill', { do: r.won ? 'hold' : 'tired' }, { do: r.won ? 'tired' : 'worn', racket: true }, { crowd: 0.4 });
  await tell(`${score(r)}. Riverside ${us}, Hillcrest ${5 - us}. ${us >= 3 ? 'The front door.' : 'The back door.'}`);
  await closer('hill', ['sen', 'hill']);
  await say(
    'hill',
    r.won
      ? 'I will keep the photo. I was going to take it down if I won. Now I have to talk to my girlfriend.'
      : 'I won. I WON. I do not know what to do now. I had not planned for this part.',
    'hill',
  );
  await tell('Then he stops smiling. He is a nice boy. He has always been a nice boy.', 'hill');
  await say('hill', 'Is she all right, your coach? She shook my hand before the match. She called me Rossi.', 'hill');
  await say('sen', 'She is tired.');
  await say('hill', 'My grandfather was tired as well.', 'hill');
  note(
    'Hillcrest',
    `She read out Lena and Marco. Then Riverside ${us}, Hillcrest ${5 - us}. You ${r.won ? 'won' : 'lost'} yours, ${score(r)}.`,
  );
  return { r, us };
}
// Advice for somebody who has a partner.
async function advice(s) {
  await scene(
    'hall',
    {
      coach: { x: 0.75, z: -9.6, do: 'talk', look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'worn', racket: true, look: 'coach' },
    },
    { crowd: 0.45, score: 'tense' },
    ['sen', 'coach'],
  );
  await tell(
    `${spoken(s)}. She gives you your water. She stands close to you, and she is quick and clear, as she always was.`,
  );
  await say(
    'coach',
    'You are holding back, because you think that you have to do it all. You do not. He takes the back. You go to the net, and you stay there.',
    'coach',
  );
  await say(
    'coach',
    'If it goes over your left shoulder, do not turn round. He will be there. He is always there. That is what he is for.',
    'coach',
  );
  await tell('You look over your left shoulder. There is a white line, and a wall.', 'sen');
  const v = await pick(
    [
      ['"Yes, Coach."', 'It is the best thing that she has told you for months. It is only not for you.', 1],
      ['"It is singles, Coach."', 'She would want to know.', 0],
    ],
    ['sen', 'coach'],
  );
  if (v) {
    await tell('She pats you on the arm. It is not a thing that she does.', 'coach');
    learn('speed', 0.25);
    learn('control', 0.2);
  } else {
    await tell('She looks at the court. You can see her count the people on it.', 'coach');
    await say('coach', 'I know what it is.', 'coach');
    await tell('She sits down. She drinks your water.', ['sen', 'coach']);
    learn('footwork', 0.3);
  }
  return !!v;
}
// ---- the hand on the arm
async function corridor() {
  await scene(
    'office',
    {
      coach: spot('office', 'desk', { do: 'idle', look: 'sen' }),
      sen: spot('office', 'me', { do: 'pockets', look: 'coach' }),
    },
    { night: true, score: null },
    CAM.office.wide,
  );
  await tell(
    'She has shut the door of the office behind you. She has never done that. The two sheets lie next to each other on the desk, the brown one and the white one.',
  );
  await say('coach', 'How many of them heard it?', 'coach');
  await say('sen', 'All of them.');
  await tell('She nods, as you nod at a price.', 'coach');
  if (w.row)
    await say(
      'coach',
      {
        here: 'And you said "here". I heard that. I heard it, and I was so glad that she had come.',
        pocket: 'And you said, the other pocket. You knew which pocket. So you have known it for a while.',
        floor: 'And you looked at the floor. I saw that. I have taught you to look people in the eye.',
      }[w.row],
      'coach',
    );
  if (w.truth.key === 'now') {
    await say('sen', 'What did he call it? The doctor. With the clock.');
    await say('coach', 'He told me the name of it. I have forgotten the name.', 'coach');
    await tell('It takes you a moment to see that it is a joke. It takes her a moment as well.', ['coach', 'sen']);
  } else {
    await say('sen', 'You said after the finals. That was three years ago.');
    await say('coach', 'There were always finals.', 'coach');
  }
  to('coach', 'sen', { x: 0.05, z: -0.55, do: 'reach' });
  await tell(
    'Then she has your arm. It is a strong hand. It hurts, and you do not say so, because it is on the wall.',
    ['coach', 'sen'],
  );
  await say('coach', 'Do not tell your mother.', 'coach');
  await say('sen', 'Why would my mother care?', 'sen');
  await hush(2100);
  await tell(
    'You can hear the clock over the door of the hall. She looks at you, and you look at her.',
    ['coach', 'sen'],
    { near: 0.9 },
  );
  await tell('You know why. She can see that you know. Neither of you says it.', null);
  await say('coach', 'Promise me.', 'coach');
  const v = await pick(
    [
      [
        '"I promise."',
        'Your mother will not hear it from you, even if she asks. It is the second secret of hers that you carry.',
        1,
      ],
      ['"No."', 'Then you are free to tell your mother. Coach will know that you may.', 0],
    ],
    ['coach', 'sen'],
  );
  F().promise = !!v;
  reckon('2coach', v ? 'after' : 'now');
  if (v) {
    await say('sen', 'I promise.');
    await tell(
      'She lets go. There are four white marks on your arm. By the time you get to the car they have gone. You look for them.',
      'sen',
    );
    like('coach', 1);
  } else {
    await say('sen', 'No.');
    await say(
      'coach',
      'She will come in here. She will come through that door, and she will see me like this. I would rather that she hated me.',
      'coach',
    );
    await say('sen', 'Why should she hate you?', 'sen');
    await tell('Her mouth is already open. You can see the first word in it.', 'coach', { near: 0.9 });
    await say('coach', 'After the season, Arai.', 'coach');
    like('coach', -1);
  }
}
async function wipers() {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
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
  await tell('She does not start the car. The others are coming out. Nobody is singing.', BOTH);
  await say('mum', 'Is she still shouting? Your coach.', 'mum');
  if (F().promise) {
    await tell('It is the first time that she has ever asked. You have promised it eleven minutes ago.', 'coat');
    await say('coat', 'She is fine.', 'coat');
    await say('mum', 'Fine is good.', 'mum');
    sound.engine(1);
    ahead('drive');
    await tell(
      'She drives. At the corner she looks into the mirror, at the window of the office, until it is gone.',
      BOTH,
    );
    note('Coach', '"Do not tell your mother." You promised. Then your mother asked, and you said: "Fine."');
  } else {
    await say('coat', 'She read out the wrong names today.', 'coat');
    await say('mum', 'Which names?', 'mum');
    await say('coat', 'Yours.', 'coat');
    await tell('The wipers go across, and back, and across.', BOTH);
    await say('mum', 'And the other one.', 'mum');
    await say('coat', 'Yes.');
    await say('mum', 'Since when is she like that?', 'mum');
    await say('coat', 'Since I was fourteen. I had promised not to say it.', 'coat');
    await say('mum', 'Yes. She is good at that.', 'mum');
    sound.engine(1);
    ahead('drive');
    await tell(
      'On Monday there is a sandwich on the desk in the office. It is wrapped separately. Nobody has seen who put it there.',
      BOTH,
    );
    note(
      'Coach',
      '"Do not tell your mother." You did not promise, and you told her. On Monday there was a sandwich on Coach\'s desk.',
    );
  }
  await rest(900);
  ui.rain(false);
  sound.quiet();
}
export const next = () =>
  `Next week is the District. Somebody with a grey folder has written to the school, and has asked for a chair in the last row. ${F().promise ? 'You have promised one thing. It is not going to be the last one.' : 'There is a sandwich on the desk of the office, every morning.'}`;
