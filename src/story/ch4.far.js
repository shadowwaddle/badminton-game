// Week 2 of chapter 4: hotels, or slow trains. The same half year and the same opponents, seen from two windows.
// Hotels: more people know you, and fewer call. Trains: Tomas, who said "after the season". Both: Amara, who beats you with a shot that turns.
import { w, say, tell, open, day, move, hold, sound, sfx, paper, pick, lesson } from './kit.js';
import { play, learn, like, note, reckon, taught } from './year.js';
import { spot, CAM } from './places.names.js';
import { free } from './free.js';
import {
  pair,
  after,
  res,
  seen,
  at,
  you,
  them,
  spun,
  KITCHEN,
  LEAN,
  f,
  dry,
  sunday,
  home4,
  goHome,
  close,
  joOff,
} from './ch4.kit.js';
const far = () => f().trail === 'hotels',
  signed = () => f().deal === 'signed';
const knew = () => f().way === 'ronin' || f().selected === false;
const big = { kind: 'world', crowd: 0.7 },
  small = { kind: 'club', crowd: 0.15 };

// ---- one: January
async function first() {
  if (far()) await room614();
  else await train552();
}
async function room614() {
  await day(
    0,
    'Room 614',
    'January. You put the plastic key into a slot beside the door, and the whole room comes on at once, as if it had been waiting for you.',
  );
  await open(
    'hotel',
    { coat: spot('hotel', 'window', { do: 'pockets', look: [0.7, 1.4, -4] }) },
    { night: true, snow: true },
    CAM.hotel.wide,
  );
  await tell('On the pillow there is a chocolate, and a card. "Welcome, Mr Aria."~');
  await tell('Fourteen floors of other people. Far below, a city is doing something without you.', CAM.hotel.window);
  const r = await play('east', 'cup', {
    target: 15,
    ...big,
    soft: 0.1,
    eye: seen([
      [at(5), 'The hall is dark up to the roof. There is one lit court, and you are on it. You cannot see a door.'],
      [you(8), 'You look for the door. There are eleven, and all of them say EXIT.'],
      [at(12), ['east', 'It is a great honour to be this frightened.']],
    ]),
  });
  await after('east', r, big);
  sfx.crowd(r.won ? 'won' : 'lost', 0.6, r.won);
  await tell(res(r));
  await say(
    'east',
    r.won
      ? 'You had already gone home before the last point. I saw it. Where is it that you go?'
      : 'I am so sorry. The hotel is paid until Sunday. The breakfast is very good.',
    'east',
  );
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'study', look: [0, 0.9, 0.2] }) },
    { night: true, hold: { phone: 'coat' } },
    CAM.hotel.wide,
  );
  await paper(
    [
      { text: '212 new messages', hand: 'print' },
      { text: signed() ? "HE WON'T!!!" : 'We cried at breakfast. God bless.', hand: 'print' },
      { text: 'My son has your haircut. Is that all right?', hand: 'print' },
      {
        text: signed() ? 'Vera: Monday, 8.00. Bring your face.' : 'Vera: Not a business message. Eat something.',
        hand: 'print',
      },
      { text: 'Dad: voice message, 3 min.', hand: 'print' },
    ],
    { kind: 'phone' },
  );
  await say(
    'dad',
    signed()
      ? 'It is me. It is nothing. The new brakes are wonderful. I brake all the time. I brake for birds.'
      : "It is me. It is nothing. I drive nights now, for Harlan. It is beautiful. You see the baker's light go on. I have the window open.",
    null,
  );
  await say(
    'dad',
    'On the ninth of May I am sixty. It is nothing special. There will be a cake. I am making it myself. So. It is really nothing special.~',
    null,
  );
  await tell('You play it twice. Then you answer eleven people whom you do not know, because that is quicker.', 'coat');
  note(
    'Room 614',
    `You ${r.won ? 'beat' : 'lost to'} Kenji Mori, ${r.score[0]}-${r.score[1]}. Two hundred and twelve messages. One was from Dad.`,
  );
  learn('timing', 0.3);
}
async function meet() {
  const son = f().cost === 'took' && f().way === 'ronin';
  await open(
    'train',
    {
      coat: spot('train', 'me', { do: 'lap', look: 'tomas' }),
      tomas: spot('train', 'other', { do: 'lap', look: 'coat' }),
    },
    { night: true },
    CAM.train.wide,
  );
  sound.train();
  if (f().selected === false) {
    await say(
      'tomas',
      'The national team! In second class! I have told the whole carriage. There is nobody in it, but I have told them.',
      'tomas',
    );
  } else if (f().way === 'ronin') {
    await say(
      'tomas',
      son
        ? 'The boy with the envelope. Sit down. I have two loaves, and I do not ask where people get their money.'
        : 'The boy who said no to the envelope. Sit down. I have two loaves. One is for a man of character.',
      'tomas',
    );
  } else {
    await say(
      'tomas',
      'Arai? Brandt. Tomas. The federation has told me to look after you. I think that they told you the same thing about me.',
      'tomas',
    );
    await say('tomas', 'Thirty-one. One good knee. It is not always the same one.~', 'tomas');
  }
  hold('photo', LEAN);
  await tell(
    'He takes a photo out of his bag, and leans it against the window. Two children. One of them is holding a fish.',
    CAM.train.window,
  );
  if (f().selected === false)
    await tell('Ada and Pim have seen a great deal of the world by now. Mostly its cows.', CAM.train.window);
  else {
    await say(
      'tomas',
      'Ada. Pim. It is not his fish. I put them there so that they see something of the world.',
      'tomas',
    );
    await say(
      'tomas',
      'I have one rule on the slow trains. You call home the same evening, whatever happened. In the morning it is already a secret.',
      'tomas',
    );
  }
}
async function train552() {
  await day(
    0,
    'The 5.52',
    'January. It stops at every station, and at some fields. There is ice on the inside of the window.',
  );
  await meet();
  const r = await play('east', 'cup', {
    target: 15,
    ...small,
    soft: 0.5,
    eye: seen([
      [at(4), 'The heating comes on with a bang. Both of you say sorry to it.'],
      [you(9), ['tomas', 'He is being polite! Do not be polite back!']],
      [at(12), 'Seven people are watching. One of them is waiting for the hall to be free, for judo.'],
    ]),
  });
  await after('east', r, small);
  await tell(res(r));
  await say(
    'east',
    r.won
      ? 'Thank you. I shall have to change my notebook.'
      : 'Thank you. It was close, and I am ashamed of how glad I am.',
    'east',
  );
  await open(
    'station',
    {
      coat: spot('station', 'left', { do: 'lap', look: 'tomas' }),
      tomas: spot('station', 'right', { do: 'phone', look: [0.8, 1.2, 1.6] }),
    },
    { night: true },
    CAM.station.wide,
  );
  await tell(
    'Tomas calls home. He has lost in the first round. He tells it so well that you can hear them laughing at the other end.',
  );
  await say(
    'tomas',
    'No, Pim. I was not tired. The other man was twenty-two. It is an illness. It goes away.',
    'tomas',
  );
  await tell(
    'Then somebody at the other end asks him something. He looks at the timetable. "We will see, after the season," he says, and he is not laughing.',
    'tomas',
  );
  await say('tomas', 'Bread?', 'tomas');
  like('tomas', 1);
  note(
    'The 5.52',
    `You ${r.won ? 'beat' : 'lost to'} Kenji Mori, ${r.score[0]}-${r.score[1]}, before seven people. Tomas has two loaves, and a rule.`,
  );
  learn('stamina', 0.3);
}

// ---- two: March, Amara, and the shot that turns
const amaraEye = () =>
  seen([
    [
      them(2),
      'It drops over the net, and then it turns, and falls away from your racket like something that has thought better of it.',
    ],
    [them(6), 'You were there. You were in time. You hit the place where it had been.'],
    [at(11), ['amara', 'You come to the net as if you wanted to arrest somebody.']],
    [you(13), 'You play it deep, and deep again. Back there she only pays rent.'],
    [
      at(18),
      'She has not smashed once. Your shoes have left a black patch in front of the net. Hers have left nothing.',
    ],
  ]);
async function second() {
  if (far()) await room1109();
  else await train1114();
}
const SPIN = {
  rin: [
    'Too hard. You are closing a door.',
    'Under it. Not at it.',
    'Do not look at me. Listen to it.',
    'That was a clean hit. I do not want a clean hit.',
    'Later. It has to nearly touch the floor.',
  ],
  tomas: [
    'That one landed in the soup.',
    'You are hitting it. Stop hitting it.',
    'Like a spoon! Under the skin of the milk!',
    'My daughter does it better, and she does it with a pancake.',
    'Slow. Slow is the whole trick.',
  ],
};
async function spin(id) {
  const k = await lesson(id, 'spin', {
    stats: w.stats,
    moves: [...w.moves, 'spin'],
    knack: { ...w.knack, spin: { k: 0.2 } },
    said: SPIN[id],
  });
  taught('spin', id, 0.2 + 0.2 * k);
  learn('control', 0.4);
  return k;
}
async function room1109() {
  await day(
    1,
    'Room 1109',
    'March. Another card in another slot. You have begun to leave the lights off, because then it could be any room.',
  );
  await open(
    'hall',
    {
      rin: { x: 1.1, z: -10.4, turn: -0.9, do: 'study', look: [0.5, 1, -9.8] },
      sen: { x: -0.7, z: -9.8, turn: 1.9, do: 'hold', racket: true, look: 'rin' },
    },
    { bare: true, ...big, crowd: 0.3 },
    ['sen', 'rin'],
  );
  await tell(
    'Behind the curtain, between the ice machine and the lost children, somebody has put up a table with a lamp. A van with a string machine in it drives to every big cup. You had forgotten whose it is.',
  );
  await say('rin', "Forty-one since eight o'clock. This is the only one that frightens me.", 'rin');
  await tell(
    'It is yours. She flicks a string with her nail. It rings for a long time, very high, and very clean.',
    'rin',
  );
  await say('sen', 'Thirty.');
  await say('rin', 'You play Diallo at six. You are going to bring a hammer to somebody who picks locks.', 'rin');
  const r = await play('amara', 'cup', { target: 21, ...big, soft: 0.2, eye: amaraEye() });
  await after('amara', r, big);
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await tell(res(r));
  await say(
    'amara',
    r.won
      ? 'You beat me from the back. Very well. Next time I will move my things.'
      : 'You are quick, and you are strong, and your hands are made of wood. Somebody should have told you. I am telling you.',
    'amara',
  );
  await pair('rin', { do: 'worn' }, { do: 'cross', racket: false }, { kind: 'world', crowd: -1, night: true }, [
    'sen',
    'rin',
  ]);
  await tell(
    'Midnight. They have turned off everything but one lamp, for the cleaners. Rin has taken a racket off the wall of the van. The strings on it are so loose that you can hear them breathe.',
  );
  await say(
    'rin',
    'It is not her hand. Everybody thinks that it is her hand. Twenty-two pounds. She lets the string do it.',
    'rin',
  );
  await say(
    'rin',
    'You do not hit it. You go under it, and you cut, and the string holds on to it for a moment longer than it should. Then it lets go of it sideways.',
    'rin',
  );
  await say('sen', 'And if I string it tight?');
  await say('rin', 'Then it cannot hold on to anything.', 'rin');
  const k = await spin('rin');
  await pair('rin', { do: 'worn' }, { do: 'hips', racket: false }, { kind: 'world', crowd: -1, night: true }, 'rin');
  await tell(
    k > 0.7
      ? 'The last one goes over the net, and turns, and turns, and drops, and makes no sound at all.'
      : 'Two of them turned. The others fell into the net, one beside the other, like washing.',
  );
  await say(
    'rin',
    k > 0.7
      ? 'There. That was the first quiet thing that you have ever done on a court.'
      : 'Two is enough. Two means that you can. The rest is only being bad at it for a while.',
    'rin',
  );
  if (close())
    await tell(
      'She sleeps in the van, because of the machine. You sit on the step until three, with one coat over two pairs of shoulders. She asks what number your room has. You have to look at the key.',
      ['sen', 'rin'],
    );
  else await tell('She packs the lamp away. "Eat something," she says, to the lamp.', ['sen', 'rin']);
  like('rin', 1);
  note(
    'Room 1109',
    `You ${r.won ? 'beat' : 'lost to'} Amara Diallo, ${r.score[0]}-${r.score[1]}. At midnight Rin showed you what she does. You do not hit it. You let it go.`,
  );
}
async function train1114() {
  await day(
    1,
    'The 11.14',
    'March. Another country. The money is a different colour, and the tea is the same. Tomas has taught you to sleep with one arm through the strap of your bag.',
  );
  await pair('amara', {}, { do: 'cross' }, small, 'amara');
  await tell(
    'Amara Diallo has come here for one week, because a doctor has told her to play against people who do not matter. She says so to your face, and you find that you like her for it.',
  );
  const r = await play('amara', 'cup', { target: 21, ...small, soft: 0.5, eye: amaraEye() });
  await after('amara', r, small);
  await tell(res(r));
  await say(
    'amara',
    r.won
      ? 'I shall have to tell my doctor that you matter.'
      : 'You are quick, and you are strong, and your hands are made of wood. The old man over there has better hands. Ask him, before he goes.',
    'amara',
  );
  await pair('tomas', { do: 'worn' }, { do: 'cross', racket: false }, { ...small, crowd: -1, night: true }, [
    'sen',
    'tomas',
  ]);
  await say('tomas', 'She said "old man". Did you hear? I am going to have it put on a cup.', 'tomas');
  await tell('He has a spoon in his shirt pocket. He always has one, because of the soup.', 'tomas');
  await say(
    'tomas',
    'When milk is hot it has a skin. You want the skin, and not the milk. So. Under it. Very slowly. And then a little sideways.',
    'tomas',
  );
  await say(
    'tomas',
    'You are in a hurry, all of you. This is the only shot in the game that you cannot do in a hurry. That is why I am still here.',
    'tomas',
  );
  const k = await spin('tomas');
  await pair(
    'tomas',
    { do: 'worn' },
    { do: k > 0.7 ? 'cheer' : 'hips', racket: false },
    { ...small, crowd: -1, night: true },
    'tomas',
  );
  await say(
    'tomas',
    k > 0.7
      ? 'THAT! That is my retirement! You have it! Take it, I have no more use for it!'
      : 'Two of them turned over. My first one took me a winter. I was going out with a girl who hated badminton. I married her.',
    'tomas',
  );
  await tell('He puts the spoon back into his pocket. He pats it, as you pat a dog that is not coming along.', 'tomas');
  like('tomas', 1);
  note(
    'The 11.14',
    `You ${r.won ? 'beat' : 'lost to'} Amara Diallo, ${r.score[0]}-${r.score[1]}. Tomas showed you how the shuttle turns, with a spoon.`,
  );
}

// ---- three: May. Jun, who says nothing. And something that should be said today.
const junEye = () =>
  seen([
    [
      spun,
      () =>
        w.teacher.spin === 'tomas'
          ? ['tomas', 'THE MILK! THE MILK!']
          : 'It turns over the tape and drops. Behind the curtain somebody has stopped stringing.',
    ],
    [them(5), 'He was already there. You have not seen him run. You have only seen him be there.'],
    [
      at(9),
      'He does not speak, and you do not speak. It is the quietest match that you have ever played. You can hear four shoes.',
    ],
    [
      you(14),
      'Short, and turning. For the first time today he looks at the shuttle as if it had said something to him.',
    ],
    [at(18), ['jun', 'Hot.']],
  ]);
async function third() {
  if (far()) await room407();
  else await train2240();
}
async function room407() {
  await day(
    2,
    'Room 407',
    "The ninth of May. You are good at hotels now. You can find the switch for the bathroom in the dark, and it is always somebody else's bathroom.",
  );
  const r = await play('jun', 'cup', { target: 21, ...big, crowd: 0.8, soft: 0.2, eye: junEye() });
  await after('jun', r, big);
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await tell(`${res(r)} He bows. You bow. There is nothing to add.`);
  await open(
    'corridor',
    {
      coat: spot('corridor', 'standme', { do: 'pockets', look: 'child' }),
      child: spot('corridor', 'standnico', { do: 'give', look: 'coat' }),
    },
    {},
    ['child', 'coat'],
  );
  await say('child', 'Are you him?', 'child');
  await tell(
    'You open your mouth to say yes, and nothing comes out. You have to cough. It is eight in the evening, and you have not spoken a word aloud since you got up.',
    'coat',
  );
  if (signed()) {
    await tell(
      'It has the shirt on, down to the knees. It turns round, so that you can write on its back. Your hand stops over the first two words.',
      ['child', 'coat'],
    );
    await say('child', 'Where did she walk to?', 'child');
    const v = await pick(
      [
        ['To her mother.', 'It is the first thing that you say today.', 1],
        ['Away.', 'That is what it says on the shirt.', 0],
      ],
      ['child', 'coat'],
    );
    if (v) {
      await say('coat', 'To her mother. Her mother was ill.', 'coat');
      await say('child', 'Oh. Then why is that not on the shirt?', 'child');
      await tell(
        'You write your name, very small, under the hem, where it does not touch anything. You use the black pen.',
        'coat',
      );
    } else {
      await say('child', 'My mum says that you should always say where.', 'child');
      await tell('You sign it. It is the pen that is so good. You could do it without looking.', 'coat');
    }
  } else {
    await say('child', 'My mum read me page eleven. She had to stop in the middle. What was she called?', 'child');
    await say('coat', 'Who?', 'coat');
    await say('child', 'Your grandma. It did not say.', 'child');
    await tell(
      'The ticket is held up to you to be written on. You take out the black pen, and you do not write your own name. A small voice reads it aloud, letter by letter. It is the second time this year that somebody has said it.',
      ['child', 'coat'],
    );
  }
  // ten to midnight
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'head', look: [0, 0.8, 0.2] }) },
    { night: true, hold: { phone: 'coat' } },
    CAM.hotel.wide,
  );
  sound.tick();
  await tell('Ten to midnight. The ninth of May. You knew that there was something about the ninth of May.');
  await tell('A cake. He was going to make it himself.', 'coat');
  const v = await pick(
    [
      ['Ring Dad now.', 'He gets up at four. You will wake him, and he will know that you forgot.', 'now'],
      [
        'Ring him tomorrow, after the match.',
        'You will have a proper excuse by then. It will not be his birthday.',
        'after',
      ],
    ],
    'coat',
  );
  reckon('4birthday', v);
  if (v === 'now') {
    move('coat', { do: 'phone' });
    await say('dad', 'Yes?', null);
    await say('coat', 'I forgot it. I have just remembered. I am not going to say that I was busy.', 'coat');
    await say(
      'dad',
      'There are eight minutes left! That is a very long birthday! Wait. Wait. I have kept a candle.',
      null,
    );
    await tell(
      'You hear a drawer. You hear a match. "On three," says Dad, and at two different ends of a continent two men blow at a telephone.',
      'coat',
    );
    await say('dad', 'What did you wish for? No. Do not say it. After. Ha.', null);
    like('dad', 1);
    note('Dad', 'You forgot his birthday, and rang him eight minutes before it was over. He had kept a candle.');
  } else {
    const n = 'You ring the next evening. "Which birthday?" says Dad. "Oh, that. That was yesterday."';
    await tell(n, 'coat');
    await tell(
      'He has put a piece of the cake into the freezer. He has written on it, so that nobody else takes it. SEN. He tells you that it is fine, and asks what the weather is like. There is no weather in room 407.',
      'coat',
    );
    note(
      'Dad',
      'You forgot his birthday, and rang him the day after. There is a piece of cake in the freezer with your name on it.',
    );
  }
}
async function train2240() {
  await day(
    2,
    'The 22.40',
    'May. A hall behind a brewery. It is the last cup of the spring, and there is a sheet on the door with the names of those who may come back in the autumn.',
  );
  const r = await play('jun', 'cup', { target: 21, ...small, soft: 0.4, eye: junEye() });
  await after('jun', r, small);
  await tell(`${res(r)} He bows. You bow. There is nothing to add.`);
  await open(
    'hall',
    {
      tomas: { x: 0.5, z: -9.2, turn: 0.4, do: 'knees', racket: true, look: [0.9, 0.1, -7.6] },
      sen: { x: -1.8, z: -10.9, turn: 0.9, do: 'worn', racket: true, look: 'tomas' },
    },
    { bare: true, ...small },
    [1.6, 1.5, -5.6, -0.2, 1, -9.8, 38],
  );
  await tell(
    'On court two Tomas is playing a boy of nineteen for the last place on the sheet. You get there for the end. He uses everything. The spoon, the shoulder, the old joke about the shoelace. He runs for the last one, on both knees, the good one and the other one, and does not get it.',
  );
  sound.rain(0.45);
  await open('locker', { coat: spot('locker', 'left', { do: 'lap', look: [2, 1.3, -0.4] }) }, {}, CAM.locker.wide);
  await tell(
    'The shower is running. It has been running for twenty minutes. In this hall there is hot water for four.',
  );
  await tell(
    'Under the water there is another sound. He has turned it on so that nobody hears it. You hear it.',
    'coat',
  );
  const v = await pick(
    [
      ['(Say his name.)', 'He is crying, and he does not want anybody to know. Now he knows that you know.', 'now'],
      [
        '(Turn on the second shower.)',
        'You stay, and say nothing. Then there are two people who have not heard anything.',
        'after',
      ],
      ['(Go and hold the train.)', 'You leave him alone with it. The train goes at 22.40.', 'never'],
    ],
    'coat',
  );
  reckon('4tomas', v);
  if (v === 'now') {
    await say('coat', 'Tomas.', 'coat');
    sound.rain(0);
    await tell('The water stops. For a while there is only dripping.', CAM.locker.wide);
    await say('tomas', 'It is the soap. It is a very strong soap.', null);
    await say('coat', 'I know.', 'coat');
  } else if (v === 'after') {
    await tell(
      'You stand under the cold water in your kit, and look at the tiles. After ten minutes the other one stops. Then you stop yours.',
      'coat',
    );
    sound.rain(0);
  } else {
    sound.rain(0);
    await tell(
      'You stand in the door of the last carriage with one foot on the platform. The conductor looks at your foot. At 22.44 Tomas comes, with wet hair, and says that he could not find his other sock.',
      null,
    );
  }
  await open(
    'train',
    {
      coat: spot('train', 'me', { do: 'lap', look: 'tomas' }),
      tomas: spot('train', 'other', { do: 'lap', look: [0.2, 1.2, -1.5] }),
    },
    { night: true, score: 'night', hold: { photo: LEAN } },
    CAM.train.wide,
  );
  await say(
    'tomas',
    'In March they offered me a school. Gym, and a little geography. I said, let me think about it, after the season.',
    'tomas',
  );
  await say('tomas', 'They have taken a man called Bernd.~', 'tomas');
  await tell(
    'He looks at the photo. There is nothing behind it now but the dark, and both of your faces in the glass.',
    CAM.train.window,
  );
  await say(
    'tomas',
    'My wife does not know. About the school. She asks me every evening if there is anything new.',
    'tomas',
  );
  await say('coat', 'The same evening. Whatever happened.', 'coat');
  await tell(
    'He looks at you as if you had taken something out of his bag. It is a good while before he laughs.',
    'tomas',
  );
  await say('tomas', 'You should not teach people things. They keep them.', 'tomas');
  await tell(
    'He goes out into the corridor with his telephone. He is away for eleven stations. When he comes back he is a different colour, and he weighs less.',
    'coat',
  );
  await say('tomas', 'She knew. Bernd is her cousin.', 'tomas');
  move('tomas', { do: 'give', look: 'coat' });
  hold('photo', 'tomas');
  await tell(
    'At his station he gives you the photo. "Take it," he says. "Let them see the rest. I am going home to the originals."',
    CAM.train.wide,
  );
  w.photo4 = true;
  like('tomas', 2);
  learn('timing', 0.4);
  note('Tomas', 'He has stopped. In March he had said: after the season. You have the photo with the fish.');
}

// ---- four: the last cup of the half year, and Rafael Costa, who jumps
const rafaEye = () =>
  seen([
    [
      spun,
      'It turns over the tape. He goes down on one knee for it, and stays there for a moment, for the people on the left.',
    ],
    [them(4), 'He points at the last row. In the last row a woman drops her drink.'],
    [at(8), ['rafa', 'You are allowed to enjoy this. It is not forbidden!']],
    [you(13), 'You look for the door. He sees it. He looks as well, and waves, in case it is somebody nice.'],
    [at(18), 'He is limping a little on the left. When he notices that you see it, he turns it into a dance step.'],
  ]);
async function jumper(r, more) {
  await after('rafa', r, more);
  sfx.crowd(r.won ? 'won' : 'lost', 0.8, r.won);
  await tell(res(r));
  if (r.won) {
    await say('rafa', 'You have taken my jump! Look at them. They have been waiting for it all evening.', 'rafa');
    await open(
      'corridor',
      {
        rafa: spot('corridor', 'standnico', { do: 'cheer', look: [0.2, 1.8, 2] }),
        sen: spot('corridor', 'standme', { do: 'worn', racket: true, look: 'rafa' }),
      },
      {},
      ['rafa', 'sen'],
    );
    await tell(
      'He does it anyway, in the corridor, for the cleaners. Both fists up, as high as he can. You hear him come down. His coach shuts her eyes every time.',
      ['rafa', 'sen'],
    );
  } else {
    move('rafa', { do: 'cheer' });
    await tell(
      'Then he jumps. Both fists up, as high as he can, and that is higher than anybody else in the world. He lands on one foot. Behind the barrier his coach has shut her eyes.',
      'rafa',
    );
    await say(
      'rafa',
      'It is nothing against you. It is for the last row. They can see nothing else from up there.',
      'rafa',
    );
  }
}
async function fourth() {
  if (far()) await room212();
  else await home();
}
async function room212() {
  await day(
    3,
    'Room 212',
    joOff()
      ? 'June. The final of a real cup. In the lift there is a little screen with the news of the city. You read it because it is easier than looking at the mirror.'
      : 'June. The final of a real cup. In your wallet there is a ticket for this evening, for something else, nine hundred kilometres away.',
  );
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'study', look: [0, 0.9, 0.2] }) },
    { hold: joOff() ? {} : { phone: 'coat' } },
    CAM.hotel.wide,
  );
  if (joOff())
    await tell(
      '"Tonight. Short films by young people. Number four: Eleven Minutes." There was a picture. A door, seen from the inside. You know that door. The lift had stopped, and somebody was waiting for you to get out.',
    );
  else {
    await paper(
      [
        { text: 'ELEVEN MINUTES', hand: 'print' },
        { text: 'a film by Jo', hand: 'print' },
        { text: 'Row 3, seat 8. That is you. Do not be late. J.', hand: 'jo' },
      ],
      { kind: 'programme' },
    );
    await tell(
      'You had said that you would come if you went out early. You had not noticed how that sounded. "Then I hope that you win," said Jo, after a moment.',
      'coat',
    );
    await tell('Now you are in the final. The film begins at eight. So do you.', 'coat');
    const v = await pick(
      [
        [
          'Ring Jo now. Tell her that you are not coming.',
          'It will hurt her before her big evening. But she will know, and somebody else can sit there.',
          'now',
        ],
        ['Write to her after the match.', 'She will keep the seat free until the light goes out.', 'after'],
      ],
      'coat',
    );
    reckon('4seat', v);
    if (v === 'now') {
      move('coat', { do: 'phone', look: [0.8, 1.2, 1.6] });
      await say('coat', 'I am in the final. I will not be there tonight.', 'coat');
      await tell('Behind her somebody is trying out a microphone. One, two. One, two.', 'coat');
      await say('jo', 'Okay. That is not nice. But it is nice that you say it before.', null);
    } else
      await tell('You put the telephone into the bag, under the towel. It hums once while you tie your shoes.', 'coat');
  }
  const r = await play('rafa', 'cup', {
    target: 21,
    ...big,
    crowd: 0.9,
    soft: 0.3,
    eye: rafaEye(),
    half: async s => {
      await pair('rafa', { do: 'worn' }, { do: 'worn' }, { ...big, crowd: 0.9 }, ['sen', 'rafa']);
      await tell(
        `${s[0]}-${s[1]}. Eight o'clock. ${joOff() ? 'Somewhere a door that you know is six metres high, on a wall, and people are looking at it in the dark.' : w.truth['4seat'] === 'now' ? 'In a small cinema the light goes out now. In your seat sits the woman who sells the tickets. She has never been asked before.' : 'In a small cinema the light goes out now. There is a seat in the third row with a coat on it, to keep it free.'}`,
      );
    },
  });
  await jumper(r, big);
  await open(
    'hotel',
    { coat: spot('hotel', 'bed2', { do: 'lap', look: [0, 0.4, 0.3] }) },
    { night: true },
    CAM.hotel.wide,
  );
  await tell(
    r.won
      ? 'The cup does not fit into the bag. You put it on the floor beside the other one. In the dark they look like two people who have nothing to say to each other.'
      : 'The cup is in room 214. You can hear it through the wall. They are singing to it.',
  );
  if (joOff())
    await tell(
      'You look for the film on your telephone. "Not available in your country." You are not sure which country they mean.',
      'coat',
    );
  else if (w.truth['4seat'] === 'now') {
    await tell(
      'One message from Jo. A picture of the third row, with the lights on. In seat 8 a woman in a blue apron is laughing with her whole face.',
      'coat',
    );
    await say('jo', 'That was your seat. She laughed at the bathrobe. You would have hated it.', null);
    like('jo', 1);
  } else {
    await tell(
      'One message from Jo. A picture of the third row, afterwards, with the lights on. Seat 8 has a coat on it.',
      'coat',
    );
    await say('jo', 'It is okay. They laughed at the bathrobe. You would have hated it.', null);
    like('jo', -1);
  }
  note(
    'Room 212',
    `You ${r.won ? 'beat' : 'lost to'} Rafael Costa in the final, ${r.score[0]}-${r.score[1]}. ${joOff() ? 'Jo has made a film. You read it in a lift.' : w.truth['4seat'] === 'now' ? "Jo's first film was that evening. You told her before that you were not coming." : "Jo's first film was that evening. Seat 8 had a coat on it."}`,
  );
}
async function home() {
  await day(
    far() ? 4 : 3,
    far() ? 'A Sunday in July' : 'A Sunday in June',
    far()
      ? 'Four days off. You wake up in your own room, and put out your hand for the slot with the plastic key.'
      : 'You are home on Sundays now. The slow trains all go through here. It is the best thing about them.',
  );
  const list = home4().map(v => (v.id === 'c4.lamp' && !far() ? { ...v, must: true } : v));
  await free({ slots: 2, list, scene: sunday, home: goHome, cam: KITCHEN });
}
async function last() {
  if (far()) return home();
  await day(
    4,
    'The 7.05',
    'July. A compartment for six, and you. The photo leans against the window. They have never seen this part.',
  );
  await open(
    'train',
    { coat: spot('train', 'me', { do: 'lap', look: [0.4, 1.2, -1.5] }) },
    { night: false, hold: { photo: LEAN } },
    CAM.train.wide,
  );
  sound.train();
  await tell('You have cut the bread into two halves before you notice it.');
  await tell(
    'A small cup, on a lake. The hall is full, because it rains, and because Rafael Costa owed somebody a favour.',
    'coat',
  );
  const r = await play('rafa', 'cup', { target: 21, kind: 'club', crowd: 0.6, soft: 0.5, eye: rafaEye() });
  await jumper(r, { kind: 'club', crowd: 0.6 });
  note(
    'The 7.05',
    `You ${r.won ? 'beat' : 'lost to'} Rafael Costa, ${r.score[0]}-${r.score[1]}, in the rain, on a lake.`,
  );
  await arches();
}
// The night train comes in over her roof.
async function arches() {
  dry();
  await open(
    'shop',
    {
      rin: spot('shop', 'rin', { do: 'study', look: 'coat' }),
      coat: spot('shop', 'me', { do: 'pockets', look: 'rin' }),
    },
    { night: true },
    CAM.shop.wide,
  );
  await tell(
    'The last train comes in over the arches at ten past one. From the third carriage you can see if there is a light on. There is a light on.',
  );
  await say('rin', 'I heard it slow down. It only does that when somebody is standing in the door.', 'rin');
  move('coat', { do: 'give' });
  await tell(
    'You give her the spoon that Tomas left on the seat, and the racket. She hangs one of them on the wall.',
    CAM.shop.wide,
  );
  if (close())
    await tell(
      'She takes your hand, turns it over, and looks at the hard place under the second finger. She does not say anything about it. She keeps the hand.',
      [-0.5, 1.5, 2.1, 0, 1.2, -0.7, 38],
    );
  else
    await tell(
      'She pushes a glass of tea across to you, and goes on working, and after a time she says the names of the stations that you came through, in the right order.',
      [-0.5, 1.5, 2.1, 0, 1.2, -0.7, 38],
    );
  like('rin', 1);
}
export const farweek = {
  name: 'Hotels or slow trains',
  rest: 'The end of the summer',
  days: [
    ['January', first],
    ['March', second],
    ['May', third],
    ['June', fourth],
    ['July', last],
  ],
  next: () =>
    'The national championships are in November. Before that there is a qualifier, on a Saturday. And under the railway somebody is packing a bag.',
};
