// Week 0 of chapter 4: the long way round. Only for those who were not selected. A whole year in five days: small halls, slow trains, and a ladder.
import { w, say, tell, open, day, move, hold, atTable, sound, sfx, pick, rest } from './kit.js';
import { play, learn, like, note, clue, reckon } from './year.js';
import { spot, CAM } from './places.names.js';
import { remark } from './growth.js';
import { pair, clasp, after, res, seen, at, you, them, KITCHEN, LEAN, L, R, f } from './ch4.kit.js';
const small = (more = {}) => ({ kind: 'club', crowd: 0.12, ...more });
const knew = () => f().way === 'ronin';

async function september() {
  await day(
    0,
    'September',
    'Eleven people are in the national team. You were number twelve. You have a rail card, a list of halls that nobody has heard of, and a whole year.',
  );
  await open(
    'train',
    {
      coat: spot('train', 'me', { do: 'lap', look: 'tomas' }),
      tomas: spot('train', 'other', { do: 'lap', look: 'coat' }),
    },
    { night: false },
    CAM.train.wide,
  );
  sound.train();
  if (knew()) {
    await say('tomas', 'You. The boy with the envelope.', 'tomas');
    await say(
      'tomas',
      f().cost === 'took'
        ? 'You took it. I said no to mine, and I think of you on the first of every month, when the rent goes out.'
        : 'You said no to three months of rent. I have told my children about you. I made you taller.',
      'tomas',
    );
  } else {
    await say(
      'tomas',
      'Arai? Brandt. Tomas. We share a room. They told us that there would be two rooms. There are two pillows.',
      'tomas',
    );
    await say(
      'tomas',
      'I snore. My wife says that it sounds like somebody moving a wardrobe, and being sorry about it.~',
      'tomas',
    );
  }
  hold('photo', LEAN);
  await tell(
    'He takes a photo out of his bag and leans it against the window. Two children. One of them is holding a fish.',
    CAM.train.window,
  );
  await say(
    'tomas',
    'Ada. Pim. It is not his fish. I put them there so that they see something of the world.',
    'tomas',
  );
  await tell('Fields. A cow. The backs of houses. The children see all of it.', CAM.train.window);
  await say(
    'tomas',
    'There is one rule on the slow trains. You call home the same evening, whatever happened. In the morning it is already a secret.',
    'tomas',
  );
  await tell(
    'In your bag there is a letter from the federation. There will be one more selection, in May. After that you are too old for the list. You have had it for nine days.',
    'coat',
  );
  await open(
    'hall',
    {
      sen: { x: -0.9, z: -9.4, turn: 0.6, do: 'hold', racket: true, look: 'salt' },
      salt: { x: 1.1, z: -9.7, turn: R + 0.2, do: 'hips', racket: true, look: 'sen' },
    },
    { bare: true, ...small() },
    ['sen', 'salt'],
  );
  await tell(
    'The hall has a stage at one end. On it the church choir is practising for Christmas. It is September. They need the time.~',
  );
  await say('salt', 'House rules. If it hits the beam, we play it again. If it hits the choir, we play on.', 'salt');
  const r = await play('salt', 'cup', {
    target: 15,
    ...small(),
    soft: 0.6,
    eye: seen([
      [at(5), 'The choir has reached the part where nobody is sure.'],
      [you(9), 'An alto claps. She is told not to.'],
      [at(12), 'Ingrid counts what is in her purse with her eyes. It is the petrol home.'],
    ]),
  });
  await after('salt', r, small());
  await tell(
    `${res(r)} ${r.won ? 'The prize is forty in cash, and a ham.' : 'Second prize is a voucher for a hairdresser in a town that you will never see again.'}`,
  );
  await say(
    'salt',
    r.won
      ? 'Give me the ham, and I will drive you to the station.'
      : 'Left again. I do not even enjoy it any more. Come on. I will drive you to the station.',
    'salt',
  );
  await remark('salt');
  // the first call home
  await open(
    'station',
    { coat: spot('station', 'left', { do: 'phone', look: [0.6, 1.2, 1.6] }) },
    { night: true },
    CAM.station.bench,
  );
  await say(
    'coat',
    r.won
      ? 'I won. There were nineteen people. Eleven of them were singing.'
      : 'I lost. There were nineteen people. Eleven of them were singing.',
    'coat',
  );
  await say(
    'dad',
    'I have hung up a frame. For the photo of the team. In the corridor, next to the coats. There is only wall in it so far.',
    null,
  );
  await tell(
    'He hung it up in the week before the selection. He has never taken it down. You can hear that he is standing in front of it.',
    'coat',
  );
  const v = await pick(
    [
      [
        'Take it down, Dad. May is the last chance.',
        'They do not know that yet. It will be quiet in the corridor.',
        'now',
      ],
      ['Leave it up.', 'Do not tell them about May. You can still tell them after.', 'after'],
    ],
    'coat',
  );
  reckon('4frame', v);
  if (v === 'now') {
    await say(
      'coat',
      'There is a letter. One selection in May, and then I am too old. I have known it for nine days.',
      'coat',
    );
    await tell('Nothing for a while. Then a small noise. It is a nail, coming out of a wall.', 'coat');
    await say('dad', 'I will keep the nail.', null);
    await say('mum', 'Nine days. Then you have told us on the tenth. That is better than most people.', null);
    like('mum', 1);
    note('Home', 'You told them about May. Dad took down the empty frame, and kept the nail.');
  } else {
    await say('dad', 'I will leave it, then! It looks good. It looks like modern art.', null);
    await say('mum', 'Is there anything else?', null);
    await say('coat', 'No.', 'coat');
    await tell('The line stays open for a moment longer than it needs to.', 'coat');
    note('Home', 'There is an empty frame in the corridor. You have told nobody about May.');
  }
}
async function november() {
  await day(
    1,
    'November',
    'Two countries, seven halls, nine trains. You have learned to boil an egg in a hotel kettle. Tomas has learned it from you, and says that it was the other way round.',
  );
  await open(
    'locker',
    {
      coat: spot('locker', 'left', { do: 'lap', look: 'tomas' }),
      tomas: spot('locker', 'right', { do: 'lap', look: 'coat' }),
    },
    { hold: { paper: [0.72, 0.012, -0.02, 0.5] } },
    CAM.locker.bench,
  );
  await tell("The draw does not know who shares a room. At ten o'clock it is you against Tomas.");
  await tell('He is putting a bandage round his knee. He does it the way other people lay a table.', 'tomas');
  await say(
    'tomas',
    'I would like to beat you today. I say it now, so that it is not a surprise at breakfast. Egg?',
    'tomas',
  );
  move('coat', { look: [0.7, 0, 0] });
  await tell(
    'Under his shoe there is a sheet with his points on it. You can read it upside down. If he goes out today, he drops off the list for the big halls. He has not said so.',
    [-0.1, 1.35, 1.7, 0.25, 0.55, -0.3, 44],
  );
  const v = await pick(
    [
      ['I saw your sheet.', 'He will not want to be let off. He may want it to have been said.', 'now'],
      ['(Eat the egg.)', 'You have seen it, and you say nothing. It is a good egg.', 'never'],
    ],
    CAM.locker.bench,
  );
  reckon('4sheet', v);
  if (v === 'now') {
    await say('tomas', 'Ah.', 'tomas');
    await say(
      'tomas',
      'Then you know what it costs. Good. Now play as if you did not, or I will never boil you anything again.',
      'tomas',
    );
    like('tomas', 2);
  } else await say('tomas', 'You are very quiet. Is it the egg?', 'tomas');
  const r = await play('tomas', 'cup', {
    target: 15,
    ...small(),
    soft: 0.4,
    eye: seen([
      [you(6), 'He looks at his knee, as you look at somebody who has promised to be quiet.'],
      [
        at(8),
        v === 'now'
          ? ['tomas', 'Do not be kind. It makes you slow.']
          : 'He plays every point as if it had a price on it.',
      ],
      [at(13), 'The photo is standing on his bag, next to the court. The children see all of it.'],
    ]),
  });
  await after('tomas', r, small());
  await tell(res(r));
  if (r.won)
    (await say('tomas', 'Well. The big halls have terrible coffee.', 'tomas'),
      await tell(
        v === 'now'
          ? 'You both know what he has just said. It is easier to carry with two.'
          : 'He says it to his bag. You nod. You both wait for the other one to say it.',
        ['sen', 'tomas'],
      ));
  else
    (await say('tomas', 'One more winter! I am so sorry. I am not sorry. Come on, I am buying soup.', 'tomas'),
      await tell('He buys one soup, and two spoons.', ['sen', 'tomas']));
  await say(
    'tomas',
    'You hit it, and then you look where it went. Do not look. It does not need you any more.',
    'tomas',
  );
  learn('timing', 0.4);
  note(
    'Tomas',
    r.won
      ? 'You beat him, and he is out of the big halls.'
      : 'He beat you by knowing where you would look. One soup, two spoons.',
  );
}
async function january() {
  await day(2, 'January', 'Snow on the line. At half past one, in a hall with a tin roof, your telephone rings.');
  await open('locker', { coat: spot('locker', 'left', { do: 'phone', look: [0.6, 1.2, 1.6] }) }, {}, CAM.locker.bench);
  await say(
    'nurse',
    'It is the home. It is nothing bad. Your lady had a very good morning. She has asked for the man with the lamps.',
    null,
  );
  await say(
    'nurse',
    'She says that hers is humming. She is very clear today. I thought that you would like to know. They do not last, these mornings.',
    null,
  );
  await tell('You play Kenji Mori at four. The train takes two hours. There is one at ten to two.', 'coat');
  const v = await pick(
    [
      ['Go to Coach now.', 'Kenji wins without playing. You go home with nothing. She is clear today.', 'now'],
      [
        'Play first, and go after the match.',
        'You could be there by nine. Nobody can say if she will still be clear.',
        'after',
      ],
    ],
    'coat',
  );
  reckon('4lamp', v);
  if (v === 'now') {
    await open(
      'care',
      {
        coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
        coat: spot('care', 'stand', { do: 'pockets', look: 'coach' }),
      },
      { score: 'warm' },
      CAM.care.wide,
    );
    await say('coach', 'You took your time.', 'coach');
    await say('coat', 'There was snow.', 'coat');
    await say('coach', 'There is always snow. It hums. Listen.', 'coach');
    await tell(
      'You both listen. It does hum. It is a very small sound. Forty years of halls, and she can still hear one lamp that is not well.',
      CAM.care.wide,
    );
    await tell('Your ladder is at home. The nurse has found one in the cellar, and it has one short leg.', 'coat');
    await say('coach', 'That one limps. Then I will hold it.', 'coach');
    await open(
      'care',
      {
        coat: spot('care', 'ladder', { do: 'lamp', look: [-0.05, 2.1, 0.1] }),
        coach: spot('care', 'hold', { do: 'post', look: 'coat' }),
      },
      { ladder: true, hold: { lamp: 'coat' }, score: 'warm' },
      CAM.care.ladder,
    );
    await tell('She holds it with both hands. She used to throw you out for standing on benches.');
    await say(
      'coach',
      'You have good hands. I had a girl with hands like that. She never knew where to put them when she was not playing.',
      'coach',
    );
    await say('coat', 'What happened to her?', 'coat');
    await tell(
      'You can see her go and look for it. She goes a long way back. You stand on the ladder, with the lamp in your hand, and wait.',
      CAM.care.up,
    );
    await say('coach', 'I do not know. I was told that she drives a car.', 'coach');
    await rest(1500);
    await tell(
      "On the way back you buy a small ladder, one that folds, for the train. It is the first thing you have ever bought that is not for badminton. The conductor thinks about it, and sells you a child's ticket for it.~",
      null,
    );
    like('coach', 2);
    note('Coach', 'She had one clear afternoon. She held the ladder for you. You bought one that folds.');
  } else {
    const r = await play('east', 'cup', {
      target: 15,
      ...small(),
      soft: 0.4,
      eye: seen([
        [at(4), 'It is ten past four. The snow slides off the tin roof, all of it at once.'],
        [you(8), ['east', 'You are somewhere else today. I am sorry to win points from nobody.']],
        [at(11), 'A lamp over court two is humming. You have never noticed that they hum.'],
      ]),
    });
    await after('east', r, small());
    await tell(res(r));
    await say(
      'east',
      r.won
        ? 'Thank you. You did not look at me once. I will take it as a compliment.'
        : 'Thank you. I had expected to lose. I had written the letter already.',
      'east',
    );
    await open(
      'care',
      {
        coach: spot('care', 'coach', { do: 'sleep', look: [0.2, 1, 0.6] }),
        coat: spot('care', 'door', { do: 'pockets', look: 'coach' }),
      },
      { night: true },
      [-0.6, 1.45, 2.4, 1.15, 0.95, -0.8, 32],
    );
    await tell("Nine o'clock. The lamp does not hum. The man has been, at last, with a proper ladder.");
    await say('nurse', 'She waited until five. She had moved her chair out of the way for you.', null);
    move('coat', { look: [0, 0, -0.6] });
    await tell('The chair is still standing there. There are four marks on the floor, where it used to be.', 'coat');
    await tell(
      'The next morning you buy a small ladder, one that folds. It is much too late to need it. You carry it onto the train all the same.',
      null,
    );
    note('Coach', 'She had one clear morning. You came at nine in the evening. You own a ladder that folds now.');
  }
  clue('slip', 'She asked for the man with the lamps.');
}
async function march() {
  await day(
    3,
    'March',
    'A hall in a shopping centre, between a bank and a place that sells aquariums. The national team is on tour. One of them has asked for a match against you.',
  );
  await pair('hill', {}, { do: 'idle', racket: false, away: true }, { kind: 'club', crowd: 0.35 }, 'hill');
  await say('hill', 'ARAI! I am in the TEAM! Only for the doubles! It should be you! It is horrible!', 'hill');
  await tell(
    'Lukas Weber has the jacket on. He has had it for half a year, and he still looks down at it to see if it is there.',
    ['sen', 'hill'],
  );
  await say('hill', 'I brought you something. It is a bit strange. Play me first, or I will not dare to.', 'hill');
  const r = await play('hill', 'cup', {
    target: 21,
    kind: 'club',
    crowd: 0.35,
    soft: 0.2,
    half: async s => {
      await pair('hill', { do: 'worn' }, { do: 'worn' }, { kind: 'club', crowd: 0.35 }, ['sen', 'hill']);
      await tell(
        `${s[0]}-${s[1]}. Behind the glass a man has stopped with a goldfish in a bag. He holds it up, so that it can see.~`,
      );
      await say(
        'hill',
        s[0] > s[1]
          ? 'You see? You SEE? I told them. I said, there is one who sleeps on trains.'
          : 'You are tired. Do not be tired. I did not come here to beat somebody who is tired.',
        'hill',
      );
    },
  });
  await after('hill', r, { kind: 'club', crowd: 0.3 });
  sfx.crowd(r.won ? 'won' : 'lost', 0.4, r.won);
  await tell(res(r));
  await pair(
    'hill',
    { do: 'pockets', racket: false },
    { do: 'give', racket: false, away: true },
    { kind: 'club', crowd: 0.3, hold: { photo: 'hill' } },
  );
  await tell(
    'He goes to his bag. It is the photo of the national team. Eleven people, two rows. Between Lukas and Nico there is a gap. It is exactly one person wide.',
    'hill',
  );
  await say(
    'hill',
    'I told them to leave some air. They think that it is art. Nico said nothing. But he took one step to the left.',
    'hill',
  );
  hold('photo', 'sen');
  move('sen', { do: 'study' });
  await tell(
    'You look at the gap for the rest of the evening. You have never seen a picture of yourself that was so like you.',
    'sen',
  );
  like('nico', 1);
  note(
    'Lukas',
    `${r.won ? 'You beat him' : 'He beat you'}, ${r.score[0]}-${r.score[1]}. He gave you a photo with a gap in it. Nico had moved one step to the left.`,
  );
  learn('stamina', 0.4);
}
async function may() {
  await day(
    4,
    'May',
    'The selection. The last one. Three days of matches, and at the end of them one place, and Dmitri Orlov.',
  );
  await open(
    'hall',
    {
      dmitri: { x: 1.1, z: -9.5, turn: R, do: 'shoulder', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: L, do: 'hold', racket: true, look: 'dmitri' },
      tomas: { x: -2.8, z: -10.9, turn: 1, do: 'hold', look: 'sen' },
    },
    { bare: true, kind: 'national', crowd: 0.35 },
    ['sen', 'dmitri'],
  );
  await say(
    'dmitri',
    'I have been the reserve for six years. Do you know what that is? It is a locker, and no bed.',
    'dmitri',
  );
  await say(
    'tomas',
    'Do not listen to him. He is trying to make you like him. It works very well, he did it to me in Leeds.',
    'tomas',
  );
  await tell(
    w.truth['4frame'] === 'now'
      ? 'They know at home what day it is. Nobody has written. That is how you know that they are sitting next to the telephone.'
      : 'Nobody at home knows what day it is. Dad has written: "Good luck with the little tournament!"',
    'sen',
  );
  if (w.truth['4sheet'] === 'now')
    await say(
      'tomas',
      'In November you told me that you had seen my sheet. So I tell you something. You are as white as the wall. Eat.',
      'tomas',
    );
  else
    await tell(
      'Tomas gives you an egg. He does not ask how you slept. He knows by now that you saw his sheet in November, and said nothing. He says nothing either.',
      'tomas',
    );
  const r = await play('dmitri', 'trial', {
    target: 21,
    kind: 'national',
    crowd: 0.45,
    soft: 0.5,
    eye: seen([
      [
        you(5),
        'One year of small halls. You know what to do with a bad light, and a low beam, and a man who has time.',
      ],
      [them(8), ['tomas', 'He wants you to hurry! Be late! Be late on purpose!']],
      [
        at(11),
        'He wipes his hands. He has done it eleven times. He is as afraid as you are, and he has had longer to hide it.',
      ],
      [at(18), 'You look at the door. There is a ladder leaning against it. It is yours.'],
    ]),
  });
  await after('dmitri', r, { crowd: 0.4 });
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await tell(res(r));
  if (r.won) {
    await say('dmitri', 'So.', 'dmitri');
    await say(
      'dmitri',
      'My brother-in-law sells insurance. He has kept a chair for me for six years. I always said, after the season.',
      'dmitri',
    );
    clasp('dmitri');
    await tell('He gives you his hand, and then his locker key. He has it on him. He must have brought it in case.', [
      'sen',
      'dmitri',
    ]);
  } else {
    move('sen', { do: 'knees', racket: false });
    await tell(
      'You sit on the floor. It is a good floor. You have never sat on such a good floor.',
      [0, 1.6, -5.8, 0, 0.8, -9.6, 34],
    );
    await say(
      'dmitri',
      'Get up. I have something to say, and I do not want to say it to the top of your head.',
      'dmitri',
    );
    await say(
      'dmitri',
      'My brother-in-law sells insurance. He has kept a chair for me for six years. I said, if I win this one, then I can go. I never understood the ones who go when they lose.',
      'dmitri',
    );
    clasp('dmitri');
    await tell(
      'He takes his locker key off its string. He puts it in your hand, and closes your fingers over it, like somebody posting a letter.',
      ['sen', 'dmitri'],
    );
    await say('dmitri', 'It is the second one from the left. The door sticks. You get used to it.', 'dmitri');
  }
  await open(
    'hall',
    {
      tomas: { x: 0.9, z: -9.6, turn: R + 0.2, do: 'hips', look: 'sen' },
      sen: { x: -0.7, z: -9.5, turn: L - 0.2, do: 'worn', racket: true, look: 'tomas' },
    },
    { bare: true, kind: 'national', crowd: 0.35 },
    'tomas',
  );
  await say('tomas', 'Call them. Now. Do not shower first.', 'tomas');
  await open(
    'home',
    {
      dad: { x: 160.35, z: -1.05, turn: -0.35, do: 'study', look: 'coat' },
      coat: { x: 159.55, z: -0.95, turn: 1.1, do: 'pockets', look: 'dad' },
      mum: { x: 161.45, z: -1.35, turn: -0.7, do: 'cross', look: 'dad' },
    },
    { day: true, hold: { photo: 'dad' } },
    KITCHEN,
  );
  await tell(
    w.truth['4frame'] === 'now'
      ? 'Dad has put the nail back. It took him one minute. He has been carrying it in his shirt pocket since September.'
      : 'Dad holds the photo against the empty frame. Now you tell them about May, and that it was the last one, and that you have known it since September.',
  );
  if (w.truth['4frame'] !== 'now')
    (await say('mum', 'I found the letter in October. I was waiting to see how long you would carry it.', 'mum'),
      await tell('She says it without turning round.', 'mum'));
  else await say('mum', 'It is not straight.', 'mum');
  await tell(
    'In the photo there is a gap between Nico and Lukas. Dad looks at it for a while. Then he looks at you, and moves you with two hands until you stand in front of it, and closes one eye.',
    KITCHEN,
  );
  await say('dad', 'There.', 'dad');
  note(
    'May',
    r.won
      ? 'You won the last selection. One year late, you are in the national team.'
      : 'You lost the last selection, and Dmitri gave you his place. He sells insurance now.',
  );
}
export const lost = {
  name: 'The long way round',
  rest: 'The end of the season',
  skip: () => f().selected !== false,
  days: [
    ['September', september],
    ['November', november],
    ['January', january],
    ['March', march],
    ['May', may],
  ],
  next: () =>
    'Autumn. You are in the national team, one year late. In the first row there is a woman who does not clap. She has a photo of your mother in her bag.',
};
