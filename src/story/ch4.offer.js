// Week 1 of chapter 4: the offer. Somebody wants to buy half of a story, and you have the other half in your wallet.
// Put down here: Vera's pen, the small microphone, a red light with nobody at it, Nico's father who does not come any more.
import { w, say, tell, open, day, move, atTable, ahead, ui, sound, sfx, paper, pick, rest } from './kit.js';
import { play, learn, like, note, clue, knows, reckon } from './year.js';
import { spot, CAM } from './places.names.js';
import { free } from './free.js';
import { remark, closer } from './growth.js';
import {
  pair,
  after,
  res,
  seen,
  at,
  you,
  them,
  CAR,
  KITCHEN,
  f,
  both,
  dry,
  form,
  sunday,
  home4,
  goHome,
  clasp,
} from './ch4.kit.js';

async function friday() {
  await day(
    0,
    'October',
    f().selected === false
      ? 'The national league. It took you one year longer than the others. You have a locker with your name on it, and the door sticks.'
      : 'The national league. Two thousand seats, a tracksuit that fits, and a locker with your name on it.',
  );
  await open(
    'locker',
    {
      sen: spot('locker', 'left', { do: 'study', racket: true, look: [0.2, 0.8, 0] }),
      oskar: spot('locker', 'right', { do: 'study', look: [0.4, 0.8, 0.1] }),
    },
    { white: true },
    CAM.locker.wide,
  );
  await tell(
    'Oskar Lund is two metres tall, and he is reading the newspaper. In ten minutes he is going to hit a shuttle at your head at four hundred kilometres an hour.',
  );
  await say('oskar', 'It is going to rain on Sunday. I had wanted to paint.', 'oskar');
  await say('sen', 'Are you nervous?');
  await say(
    'oskar',
    'We have painted the small room yellow. It is not for anybody yet. Everything else is only sport.',
    'oskar',
  );
  await tell('He folds the paper so carefully that you can see which page he will go on with.', 'oskar');
  const r = await play('oskar', 'tie', {
    target: 21,
    kind: 'national',
    crowd: 0.6,
    soft: 0.3,
    eye: seen([
      [
        at(4),
        "In the first row there is a woman in a man's coat. Everybody else follows the shuttle. She follows you.",
      ],
      [you(8), 'You look at the door. The woman in the coat turns round, to see what is there.'],
      [at(11), ['oskar', 'Eleven. You are very good. I am only saying it because I am out of breath.']],
      [
        at(17),
        'You say "Again" to yourself. You do not know that you do it. The woman in the coat writes one word on her hand.',
      ],
    ]),
  });
  await after('oskar', r);
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  clasp('oskar');
  await tell(
    `${res(r)} ${r.won ? 'He bends down a long way to shake your hand.' : 'He says sorry to you, and then to your racket.'}`,
  );
  await remark('oskar');
  await vera();
}
async function vera() {
  await open(
    'corridor',
    {
      sen: spot('corridor', 'standme', { do: 'hold', racket: true, look: 'vera' }),
      vera: spot('corridor', 'standnico', { do: 'pockets', look: 'sen' }),
    },
    {},
    ['vera', 'sen'],
  );
  await say('vera', 'Vera Kline. I sell rackets. That is to say, I sell people who hold them.', 'vera');
  await say(
    'vera',
    'I have watched you for half a year. When you lose a point you say "Again". You are the only one who says it as if it were good news.',
    'vera',
  );
  move('vera', { do: 'cross' });
  await tell('On the back of her hand it says AGAIN, in blue. She does not hide it.', 'vera');
  await say('vera', 'I like you. That has nothing to do with the work. It makes the work a little worse.', 'vera');
  move('vera', { do: 'give' });
  await tell('She gives you a page from a newspaper, in a plastic cover. It is older than you are.', ['vera', 'sen']);
  await paper(
    [
      { text: 'NINE ALL', hand: 'print' },
      {
        text: 'Miss L. Ito lets her racket fall and leaves the court of the National Hall. Her partner, M. Vale, remains alone on the line.',
        hand: 'print',
      },
      { text: '"She choked," says Vale. "It happens."', hand: 'print' },
    ],
    { kind: 'news' },
  );
  await tell('There is a picture. A racket on the floor. A back. You know the back. It stands at the sink.', 'sen');
  await say('vera', 'Is that her?', 'vera');
  await say('sen', 'Yes.');
  await say('vera', 'Then this is what I would like to put next to your face. Four words.', 'vera');
  await paper(
    [
      { text: 'SHE WALKED.', hand: 'print' },
      { text: "HE WON'T.", hand: 'print' },
    ],
    { kind: 'poster' },
  );
  await tell(
    'She tells you what they pay for it. It is more than your parents make in three years. She says the number as others say good morning.',
    'vera',
  );
  await say('vera', 'Do you know why she did it?', 'vera');
  await tell('It is in your wallet, folded once, behind the rail card. You open your mouth.', 'sen');
  await say('vera', 'No. Stop. If you know it, do not tell me. I mean that. I would print it.', 'vera');
  move('vera', { do: 'give' });
  await tell('She holds out a pen. It is black, and heavier than it looks.', ['vera', 'sen']);
  await say('vera', 'Thursday week. Keep the pen until then. People should get used to the weight.', 'vera');
  note('The offer', '"She walked. He won\'t." It is more than your parents make in three years. You have a pen.');
}
async function home() {
  await day(
    1,
    'Sunday',
    'Slow train, last stop. The contract is in the inside pocket of your coat. It crackles when you breathe in.',
  );
  await open(
    'home',
    {
      dad: atTable(0.45, { do: 'study', look: [160.4, 0.8, 0.42] }),
      coat: atTable(-0.45, { look: 'dad' }),
      mum: { ...spot('home', 'sink'), do: 'idle', look: 'dad' },
    },
    { day: true },
    KITCHEN,
  );
  await tell('The taxi has failed its inspection. Dad is reading the letter out, like a report from school.');
  await say('dad', 'Brakes, left. Brakes, right. I mean, at least they agree with each other.~', 'dad');
  await say('dad', '"General condition." That is not a fault. That is an opinion.', 'dad');
  await tell(
    'He turns the letter over, and there is a number on the back. He turns it back again. He looks at the page without the number for a long time.',
    'dad',
  );
  await say('mum', 'You could drive nights for Harlan. He has a car standing about.', 'mum');
  await say('dad', 'Harlan smokes in it.', 'dad');
  await say('mum', 'Then you open the window.', 'mum');
  move('mum', { look: 'coat' });
  await say('mum', 'What is in your coat?', 'mum');
  await tell('Dad looks at the coat as well. It crackles.', ['mum', 'coat']);
  const v = await pick(
    [
      ['They want my face. And your name.', 'Tell her now. She has earned the right to hear it from you.', 'now'],
      [
        'A contract. I will tell you when I know more.',
        'You know everything there is to know. You keep it from her.',
        'after',
      ],
    ],
    ['mum', 'coat'],
  );
  reckon('4offer', v);
  if (v === 'now') {
    await say('coat', 'They want my face. And your name.', 'coat');
    await tell('She goes on drying the same plate.', 'mum');
    await say('mum', 'Which one?', 'mum');
    await say('coat', 'Ito.', 'coat');
    await tell(
      'It is the first time that you have said it in this kitchen. Dad puts the letter down without a sound.',
      KITCHEN,
    );
    await say('mum', 'And what do they want it for?', 'mum');
    await say('coat', 'There is a line. "She walked. He won\'t."', 'coat');
    await rest(1100);
    await say('mum', 'It is well put. It has no commas.', 'mum');
    await say('coat', 'I can say no.', 'coat');
    await say('mum', 'It is your face, Sen. Do what you would do if I were not in the room.', 'mum');
    await tell(
      'She puts the plate into the cupboard, and stays in front of the cupboard. She is still in the room.',
      'mum',
    );
    like('mum', 1);
    note('Mum', 'You told her the line. "It is well put. It has no commas."');
  } else {
    await say('coat', 'A contract. For rackets. I will tell you when I know more.', 'coat');
    await say('mum', 'Good. Somebody should earn something with it.', 'mum');
    await say(
      'dad',
      'Rackets! They pay you for the thing that you would do for nothing! I should have learned that. I drove a man once who ate cheese for a living.',
      'dad',
    );
    await tell('He is so glad that he forgets the letter for a minute. You let him.', 'coat');
    note('Mum', 'She asked what was in your coat. You said: a contract. You did not say what was in it.');
  }
  await free({ slots: 2, list: home4(), scene: sunday, home: goHome, cam: KITCHEN });
}
async function tuesday() {
  await day(
    2,
    'Tuesday',
    'The national hall, six in the morning. Two courts are lit. On the other one Nico has already been here for an hour.',
  );
  const kind = w.truth.bag === 'now' || w.truth.father === 'now';
  await pair('nico', {}, { do: 'shoulder' }, { kind: 'academy', crowd: -1, night: true }, ['sen', 'nico']);
  await say('nico', 'Kline asked me first.', 'nico');
  await say('sen', 'For what?');
  await say(
    'nico',
    'I was to say it on film. What I said to you across the net, when I was seventeen. She had the exact words.',
    'nico',
  );
  await say('sen', 'And?');
  if (kind) await say('nico', 'I told her that I had said it once, and that this had been once too often.', 'nico');
  else
    await say(
      'nico',
      'I told her that I do not repeat myself. She walked. It is in the book. What more is there to film?',
      'nico',
    );
  await say('sen', 'She had a reason.');
  await say('nico', 'My father says that everybody has a reason. He says that is what is wrong with reasons.', 'nico');
  await tell('He says it without any force, like a telephone number that he has known since he was small.', 'nico');
  const r = await play('nico', 'practice', {
    target: 11,
    kind: 'academy',
    crowd: -1,
    eye: seen([
      [at(6), 'His front row is empty. He does not look at it. He looks at it as little as anybody can.'],
      [you(8), ['nico', 'You are hitting it as if it owed you money.']],
    ]),
  });
  await pair('nico', { do: 'worn' }, { do: 'worn' }, { kind: 'academy', crowd: -1, night: true }, ['sen', 'nico']);
  await tell(res(r));
  await closer('nico', ['sen', 'nico']);
  await say('sen', 'Your father used to come at six.');
  await say('nico', 'He does not come any more. He says that he is nearer on television.', 'nico');
  await tell(
    'He takes the paper sign from the chair in the first row. RESERVED. He folds it into four, with sharp edges. He has brought it all the same.',
    'nico',
  );
  learn('smash', 0.3);
  note(
    'Nico',
    'Vera Kline asked him first. His father does not come any more. "He says that he is nearer on television."',
  );
}
async function thursday() {
  await day(
    3,
    'Thursday week',
    'A hall without windows. One court, one lamp, eleven people to hold it. They have painted a line where you are to stand.',
  );
  await open(
    'hall',
    {
      vera: { x: 1.2, z: -9.2, turn: -1.77, do: 'cross', look: 'sen' },
      sen: { x: -0.7, z: -9.8, turn: 0.9, do: 'hold', racket: true, look: 'vera' },
    },
    { bare: true, kind: 'world', night: true, lamp: { x: -0.7, z: -9.6, r: 5, dark: 0.97 } },
    ['sen', 'vera'],
  );
  await tell(
    'Somebody fastens a small microphone to your collar. "You forget it after ten minutes," he says. "Everybody does."',
    'sen',
  );
  await say('vera', 'You look at the lens. You say the line. If it is good, you sign, and we all have lunch.', 'vera');
  await tell(
    "In your pocket there is her pen, and Dad's letter from the inspection. You had put it in to remember the number.",
    'sen',
  );
  await tell('The red light goes on. It is very quiet for eleven people.', 'sen', { near: 0.9 });
  ui.glow('#ff2a3c', 0.18);
  const v = await pick(
    [
      [
        `"She walked. He won't." (Say it, and sign.)`,
        'New brakes for Dad. A coach of your own. Your mother will see it on every bus.',
        'signed',
      ],
      [
        '"Her mother was dying. Print that." (Do not sign.)',
        'No money, and nobody will offer you any soon. Everybody will know what happened to her.',
        'refused',
      ],
    ],
    'sen',
  );
  f().deal = v;
  ui.glow();
  if (v === 'signed') {
    await say('vera', 'Good. Again. A little less sad.', 'vera');
    await say('vera', 'Again. You are not sorry for her. You have forgotten her.', 'vera');
    await tell(
      'You say it fourteen times. After the sixth it is only a noise. The fourteenth is so good that the man with the lamp gets goose pimples, and pulls up his sleeve to show you.',
      'sen',
    );
    await tell('You sign on the bonnet of a car that they have brought in for the picture.', ['sen', 'vera']);
    await say('vera', 'It is not true, is it.', 'vera');
    await say('sen', 'She walked. That is true.');
    await say('vera', 'You are quick. I saw it at number three. You know why, and you did not tell me.', 'vera');
    await say('vera', 'That was kind of you. I am not sure to whom.', 'vera');
    await tell('She lets you keep the pen. "It is yours now," she says. "It has done something for you."', 'sen');
    note('The offer', 'You said the line fourteen times, and signed. The pen is yours.');
    like('mum', -2);
  } else {
    await say(
      'sen',
      'Her mother was dying. It was ten past eight in the morning. The final was at ten. There were people in that hall who knew it, and nobody told her.',
    );
    await say(
      'sen',
      'She played until nine all. Then somebody told her, and she ran. She was twenty minutes too late. Print that.',
    );
    ui.hush();
    await rest(1600);
    await tell(
      'You take the contract and tear it, once down and once across. In the microphone it sounds like a tree.',
      'sen',
    );
    await say('vera', 'Is it still running?', 'vera');
    await tell('It is still running.', 'vera');
    await say(
      'vera',
      'That is the best thing that anybody has ever said in this room. And nobody can sell a racket with it.',
      'vera',
    );
    if (w.truth['4offer'] === 'now') await say('vera', 'Does she know that you were going to say it?', 'vera');
    else await say('vera', 'Does she know that we had this conversation at all?', 'vera');
    await say('sen', 'No.');
    await say('vera', 'Then ring her. Before I do it for you. I told you, I would print it.', 'vera');
    await tell(
      'You ring her from the car park. It rings nine times. You say it to the machine, and it cuts you off in the middle. You ring again, and say the other half.',
      'sen',
    );
    await tell('Vera has not asked for the pen. You find it in your pocket on the train.', 'sen');
    note('The offer', '"Her mother was dying. Print that." It cost you the contract, and the two who came after it.');
    like('mum', 1);
  }
}
const red = async words => (
  ahead('red'),
  ui.glow('#ff2a3c', 0.34),
  sound.engine(0.4),
  await rest(700),
  await tell(words, CAR)
);
async function november() {
  const no = f().deal === 'refused';
  await day(
    4,
    'November',
    no
      ? 'It was on page eleven, between a recipe and the tides. Two other firms have written to say that they wish you all the best.'
      : 'It went up on a Monday. On buses, on the backs of magazines, on the side of a bank. You go to the dentist, and you are already there.',
  );
  const id = f().selected === false ? 'hill' : 'dmitri';
  await pair(id, {}, { do: 'cross' }, { crowd: 0.7 }, ['sen', id]);
  if (id === 'dmitri') {
    await say(
      'dmitri',
      no
        ? 'My mother has cut you out. Page eleven. She has put you next to her own mother, on the fridge.'
        : 'My wife asked me who the boy at the bus stop is. I have been the reserve of this team for six years. I have never been at a bus stop.',
      'dmitri',
    );
  } else
    await say(
      'hill',
      no
        ? 'I read it. Page eleven. I rang my mum. She thought that something had happened.'
        : 'You are TEN METRES HIGH! At home I have a photo of you, and it is ten CENTIMETRES! I do not know which of you to believe!',
      'hill',
    );
  const r = await play(id, 'tie', {
    target: 21,
    kind: 'national',
    crowd: 0.75,
    soft: no ? 0.1 : -0.1,
    eye: seen(
      no
        ? [
            [
              at(5),
              'There is a strip of tape over the name on your racket. They wanted it back. You have paid for it yourself.',
            ],
            [
              them(8),
              'It is quiet when you miss. They have all read it. They are being careful with you, as if you had a bandage on.',
            ],
            [
              at(11),
              'An old man in the third row stands up. He has a programme in his hand, and it is yellow. He takes his hat off. Then he sits down again.',
            ],
            [at(18), 'Nobody in here has ever clapped so softly.'],
          ]
        : [
            [at(4), '"HE WON\'T!" They have learned it by heart. They shout it whenever you do not lose a point.'],
            [you(8), 'You look at the door. Your own face is hanging next to it.'],
            [
              at(11),
              'A boy in the first row has the shirt on. SHE WALKED, it says on the back. He is about seven. His mother helped him to put it on.',
            ],
            [them(17), '"HE WON\'T!" You catch yourself thinking: who?'],
          ],
    ),
  });
  await after(id, r, { crowd: 0.7 });
  sfx.crowd(r.won ? 'won' : 'lost', 0.8, r.won);
  await tell(res(r));
  await remark(id);
  note(
    'The league',
    `You ${r.won ? 'beat' : 'lost to'} ${id === 'hill' ? 'Lukas Weber' : 'Dmitri Orlov'}, ${r.score[0]}-${r.score[1]}.`,
  );
  await light(no);
}
// She waits outside, as always. First a light with nobody at it. Then the one that everybody looks at.
async function light(no) {
  await ui.curtain(true);
  await open('car', both(), { night: true }, CAR);
  sound.engine(0.8);
  ahead('drive');
  await say('mum', 'Seatbelt.', 'mum');
  await tell(
    'It is after midnight. The wipers go. You drive through a part of the city where the shops sleep behind iron shutters.',
    CAR,
  );
  await red(
    'A red light. She stops. There is no car behind you, and none in front of you, and nobody on foot. You wait.',
  );
  await say('coat', 'There is nobody.', 'coat');
  await say('mum', 'It is red.', 'mum');
  await tell(
    'She has never in her life driven through a red light. She has been late for things because of it, and has said so, and has not been sorry.',
    'mum',
  );
  ahead('green');
  ui.glow('#35e39a', 0.2);
  await rest(700);
  ahead('drive');
  ui.glow();
  if (no) {
    await say('mum', 'Page eleven.', 'mum');
    await say('coat', 'Yes.', 'coat');
    await tell('Three streets.', CAR);
    await say('mum', 'They left out her name. They wrote "her mother". She had one.', 'mum');
    await say('coat', 'What was it?', 'coat');
    sound.tune(0, 0.16, 1.2);
    await tell(
      'She tells you. You have never asked before. You say it once, aloud, and she nods, as if you had held a door for somebody.',
      CAR,
    );
    dry();
    await open(
      'hotel',
      { coat: spot('hotel', 'bed', { do: 'study', look: [0, 0.9, 0.2] }) },
      { night: true, hold: { phone: 'coat' } },
      CAM.hotel.wide,
    );
    await tell(
      'Three days later, in a hotel, your telephone hums once. It is from Mum. She has never sent you a message. She says that they are for people who are afraid of each other.',
    );
    await paper(
      [
        { text: 'Mum', hand: 'print' },
        { text: 'Photo, 23.12', hand: 'print' },
      ],
      { kind: 'phone' },
    );
    await tell(
      'No words. A box under a bed, with the lid off. In it a pair of white shoes, thin ones, with a crack across the left toe. Somebody has just wiped the dust off them.',
      'coat',
    );
    await tell('In the corner of the picture you can see her thumb.', 'coat');
    if (!knows('mum')) clue('mum', 'She sent you a photo of her old shoes.');
    note('Mum', 'A message without words. A box under her bed, and in it her old shoes.');
  } else {
    await tell(
      w.truth['4offer'] === 'now'
        ? 'You had told her the line. You had not told her how big it would be.'
        : 'You had wanted to tell her. You had wanted to do it on Sunday, and it was already Monday.',
      'coat',
    );
    await red(
      'The big crossing. Red. You see it before she does. It takes up the whole side of the bank, and they have put lamps under it.',
    );
    await paper(
      [
        { text: 'SHE WALKED.', hand: 'print' },
        { text: "HE WON'T.", hand: 'print' },
      ],
      { kind: 'poster' },
    );
    move('mum', { look: [60.3, 2, 6] });
    await tell(
      'Your face, ten metres high. The rain runs down it. She looks at it, from the first word to the last.',
      'mum',
    );
    ahead('green');
    ui.glow('#35e39a', 0.28);
    ui.hush();
    await rest(1800);
    await tell('Green. She does not drive.', CAR);
    await tell(
      'Somebody behind you honks. Then somebody else. They honk for the whole of the green, and she sits there with both hands on the wheel, and it turns red again.',
      CAR,
    );
    ui.glow('#ff2a3c', 0.34);
    await rest(900);
    await say('coat', 'Mum.', 'coat');
    await say('mum', 'It is red.', 'mum');
    dry();
    await open(
      'home',
      {
        mum: { x: 160.8, z: -1.05, turn: -0.5, do: 'carry', look: [160.5, 0.95, 0.5] },
        coat: { x: 159.5, z: -1.1, turn: 1.4, do: 'pockets', look: 'mum' },
      },
      { night: true, hold: { box: 'mum' } },
      KITCHEN,
    );
    await tell(
      "At home she takes your school medals down from the wall of the corridor. There are eleven of them. She wraps each one in a piece of kitchen paper, and lays them in a box, as if they belonged to somebody else's son.",
    );
    await tell('She never says a word about it. On Monday the taxi passes its inspection.', 'coat');
    note(
      'Mum',
      'The light was green, and she did not drive. She has put your medals into a box. The taxi has new brakes.',
    );
  }
  const o = form();
  f().trail = o.good ? 'hotels' : 'trains';
}
export const offer = {
  name: 'The offer',
  rest: 'The end of November',
  days: [
    ['October', friday],
    ['Sunday', home],
    ['Tuesday', tuesday],
    ['Thursday week', thursday],
    ['November', november],
  ],
  next: () =>
    f().trail === 'hotels'
      ? 'You have won more than you have lost. They send you to the big halls now. A room number, a key made of plastic, and a view.'
      : 'You have lost as often as you have won. The federation sends you the long way: small halls, slow trains, second class. At the station a man is waving with two loaves of bread.',
};
