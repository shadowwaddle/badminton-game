// Week 3 of chapter 4: too tight. One weekend without a racket, or a qualifier. Four empty seats. And a man who is called to the telephone, and goes.
import { w, say, tell, open, day, move, ui, sound, sfx, paper, pick, rest, lesson } from './kit.js';
import { play, learn, like, note, reckon, taught, can, word } from './year.js';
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
  spun,
  KITCHEN,
  f,
  dry,
  sunday,
  home4,
  goHome,
  close,
  hurt,
} from './ch4.kit.js';
const flat = (who, cam = CAM.hotel.wide, more = {}) =>
  open('hotel', who, { night: true, warm: true, score: 'warm', ...more }, cam);

async function thursday() {
  await day(
    0,
    'Thursday',
    'October. Rain on the arches. On Saturday there is a qualifier. Whoever wins it goes into the national championships with a number in front of his name.',
  );
  if (close()) {
    await flat({
      rin: spot('hotel', 'stand', { do: 'pockets', look: 'coat' }),
      coat: spot('hotel', 'door', { do: 'hold', racket: true, look: 'rin' }),
    });
    await tell(
      "Her flat is above the shop. When a train goes over, the plants tremble. Rin's bag is standing in the hallway. It is a small bag, and it is closed.",
    );
    await say('rin', 'You came home on Tuesday. You said hello to the racket.', 'rin');
    await say('coat', 'I said hello.', 'coat');
    await say('rin', 'Yes. And then you put it down.', 'rin');
  } else {
    await open(
      'shop',
      {
        rin: spot('shop', 'rin', { do: 'cross', look: 'coat' }),
        coat: spot('shop', 'me', { do: 'hold', racket: true, look: 'rin' }),
      },
      { night: true },
      CAM.shop.wide,
    );
    await tell(
      'There is a small bag on the counter, and it is closed. There is a sheet of paper on the door. CLOSED UNTIL MONDAY. The shop has never been closed.',
    );
    await say(
      'rin',
      'You come here at one in the morning with things that are not broken. I have been meaning to say something about that.',
      'rin',
    );
    await say('coat', 'Am I in the way?', 'coat');
    await say('rin', 'You are the only one who asks. The answer is no.', 'rin');
  }
  await tell('She is not angry. It would be easier if she were.', 'rin');
  await say('rin', 'I string things for a living. I know the sound just before it goes.', 'rin');
  move('coat', { racket: false, do: 'idle' });
  move('rin', { racket: true, do: 'study' });
  await tell(
    'She takes the racket out of your hand, and taps it once against her knee. It rings. You had thought that it was a beautiful sound.',
    ['rin', 'coat'],
  );
  await say('rin', 'Thirty-one. The rackets are fine. I am not talking about the rackets.', 'rin');
  await say(
    'rin',
    `My aunt has a house by the sea. There is a stove, and no telephone. ${close() ? 'One weekend. No racket. Can you do that?' : 'It has two rooms. I say that as a fact about the house. One weekend, no racket. Can you do that?'}`,
    'rin',
  );
  await say('coat', 'There is a qualifier on Saturday.', 'coat');
  await say('rin', 'I know. I have strung half of it.', 'rin');
  await tell('A train goes over. Everything in the room waits until it is past.', ['rin', 'coat']);
  const v = await pick(
    [
      [
        'Yes. The racket stays here.',
        'You miss the qualifier. They cross out your name, and in November it will be harder.',
        'stayed',
      ],
      [
        'After Saturday. We go on Sunday.',
        'You play the qualifier. She does not ask for much, and she does not ask twice.',
        'went',
      ],
    ],
    ['rin', 'coat'],
  );
  f().tight = v;
  reckon('4rin', v === 'stayed' ? 'now' : 'after');
  if (v === 'stayed') {
    await tell(
      'She puts out her hand, palm up. It takes you a moment. You give her the racket. She hangs it on the wall between two others, and puts out the light over it.',
      ['rin', 'coat'],
    );
    await say('rin', 'It will not cry.~', 'rin');
    like('rin', 2);
    note('Rin', '"One weekend. No racket." You said yes. The racket stayed on the wall.');
  } else {
    await say('rin', 'After.', 'rin');
    if (f().grip === 'open')
      await say(
        'rin',
        'You carry that word around with you in your wallet. I have seen it. I would not have thought that you were learning it by heart.',
        'rin',
      );
    else await tell('She says it the way you read out a label, to see what is in the bottle.', 'rin');
    await tell(
      'She strings it at thirty-one. She does it twice as carefully as usual. On Friday morning, when you leave, she is still asleep, or the shop is still dark. You leave her a note, with the black pen.',
      ['rin', 'coat'],
    );
    like('rin', -1);
    note('Rin', '"One weekend. No racket." You said: after Saturday.');
  }
}

// ---- Saturday
async function saturday() {
  if (f().tight === 'stayed') await sea();
  else await qualifier();
}
async function sea() {
  await day(
    1,
    'Saturday',
    "Ten o'clock. In a hall two hours away somebody reads out your name, and waits, and reads it out again.",
  );
  await flat(
    {
      coat: spot('hotel', 'window', { do: 'pockets', look: [0.7, 1.4, -4] }),
      rin: spot('hotel', 'bed', { do: 'lap', look: 'coat' }),
    },
    CAM.hotel.wide,
    { night: false, day: true },
  );
  await tell(
    'A stove, a table, a window with grey water in it. You have washed the cups. You have washed them again. You do not know what people do with their hands.',
  );
  await say('rin', 'What do you do, when you are not playing?', 'rin');
  move('coat', { turn: -0.6, look: 'rin' });
  await tell('You think about it. It is a serious question, and you want to get it right.', 'coat');
  await say('coat', 'I wait until I am playing.', 'coat');
  await say('rin', 'Now they are crossing you out.', 'rin');
  await tell(
    'It is a quarter past ten. You both look at the clock. Nothing happens. The stove clicks. A gull walks along the roof in what sounds like shoes.',
    CAM.hotel.wide,
  );
  await say('rin', 'Did it hurt?', 'rin');
  await say('coat', 'Not as much as I had planned.', 'coat');
  await tell(
    'In the afternoon she lays a cloth on the table, and on the cloth two pieces of old wood. An M. And next to it a place where somebody was very angry once. She has kept them in a drawer since the snow.',
    'rin',
  );
  await say('coat', 'You said no racket.', 'coat');
  await say('rin', 'This is not a racket. This is wood. Hold it there. And there.', 'rin');
  await flat(
    {
      coat: spot('hotel', 'bed', { do: 'both', look: 'rin', turn: 0.9 }),
      rin: spot('hotel', 'bed2', { do: 'both', look: 'coat', turn: -0.9 }),
    },
    [0.05, 1.25, 1.5, 0.02, 0.95, -0.6, 32],
    { night: false, day: true, hold: { stub: 'rin' } },
  );
  await tell('Glue. She puts the two ends together. She lays your hands around it, and hers around yours.');
  await say('coat', 'How long?', 'coat');
  await say('rin', 'Until it is dry.', 'rin');
  ui.hush();
  await rest(2400);
  await tell(
    'The light goes from the window to the wall, and from the wall to the floor. You feel each of her fingers. You could say which is which. Nobody wins anything.',
    'coat',
  );
  await say('rin', 'Thirty pounds it will never take again. Twenty, perhaps. For somebody with small hands.', 'rin');
  await rest(900);
  await tell(
    'Only on Sunday, when she locks up, do you notice it. The room had a door. You had not looked at it once.',
    ['rin', 'coat'],
  );
  learn('control', 0.5);
  learn('timing', 0.4);
  learn('stamina', 0.3);
  like('rin', 2);
  w.tired = 0;
  w.mended = true;
  note(
    'The sea',
    'They read out your name twice, and crossed you out. You held two pieces of old wood together until they were one. It took all afternoon.',
  );
}
const ARM = {
  load: [
    'oskar',
    'the jump that waits',
    [
      'Not yet. Not yet. Excuse me. Now.',
      'Bend. More. Your knees are for free.',
      'You went up like a cork. Go up like a door.',
      'I was reading the paper in the time that you left me.',
      'Again. Later. Then harder.',
    ],
  ],
  rush: ['jun', 'the run in behind it', ['Go.', 'Late.', 'Do not look. Go.', 'Before it lands.', 'Hm. No.']],
};
async function qualifier() {
  await day(
    1,
    'Saturday',
    'It begins on Friday evening, as these things do. There is an empty court, and somebody who can do something that you cannot do.',
  );
  const lack = ['load', 'rush'].filter(m => !can(m));
  const m =
    lack.length > 1
      ? await (async () => {
          await open(
            'hall',
            {
              oskar: { x: 1.3, z: -9.8, turn: -1.1, do: 'study', look: 'sen' },
              sen: { x: -0.8, z: -9.2, turn: 1.9, do: 'hold', racket: true, look: 'oskar' },
              jun: { x: 2.8, z: -10.8, turn: -1.2, do: 'hold', racket: true, look: 'sen' },
            },
            { bare: true, kind: 'academy', crowd: -1, night: true },
            ['sen', 'oskar'],
          );
          await tell(
            'Oskar has a jump that hangs in the air until you give up. Jun has already arrived at the net by the time that his smash comes back. There is one evening, and you have one pair of legs.',
          );
          return pick(
            [
              ['Oskar. The jump that waits.', 'Heavier than anything you have. It costs a lot of leg.', 'load'],
              ['Jun. The run in behind it.', 'You smash, and you are at the net before it is.', 'rush'],
            ],
            ['sen', 'oskar'],
          );
        })()
      : lack[0];
  if (m) {
    const [id, , said] = ARM[m];
    await pair(id, {}, { do: 'cross' }, { kind: 'academy', crowd: -1, night: true }, ['sen', id]);
    await say(
      id,
      id === 'jun'
        ? 'Smash. Run.'
        : 'You jump as if the floor were hot. It is a good floor. Push yourself off it, and then wait. I read once that a heron does it.',
      id,
    );
    if (id === 'jun') await tell('It is the longest talk that anybody in the team has ever had out of him.~', 'jun');
    const k = await lesson(id, m, {
      stats: w.stats,
      moves: [...w.moves, m],
      knack: { ...w.knack, [m]: { k: 0.2 } },
      said,
    });
    taught(m, id, 0.2 + 0.2 * k);
    await pair(id, { do: 'tired' }, { do: 'hold' }, { kind: 'academy', crowd: -1, night: true }, ['sen', id]);
    await say(
      id,
      id === 'jun'
        ? k > 0.7
          ? 'Yes.'
          : 'Tomorrow. Yes.'
        : k > 0.7
          ? 'There. My wife would say, "Oskar, do not teach him that." She worries about the others.'
          : 'It is in there now. It will come out at the wrong moment a few times. Then at the right one.',
      id,
    );
    await tell('It is after eleven. By now she would have lit the stove.', 'sen');
  }
  const r1 = await play('salt', 'cup', {
    target: 15,
    kind: 'national',
    crowd: 0.35,
    soft: 0,
    eye: seen([
      [at(4), 'Thirty-one pounds. Every hit rings through the hall like a glass at a wedding.'],
      [you(10), 'You look at the door. You wonder what the weather is like at the sea.'],
    ]),
  });
  await after('salt', r1, { crowd: 0.35 });
  await tell(res(r1));
  await say(
    'salt',
    r1.won
      ? 'Hard. Everything you hit is hard now. I liked you better when you had to think.'
      : 'You were in such a hurry. Is somebody waiting for you?',
    'salt',
  );
  let r2 = null;
  if (r1.won) {
    r2 = await play('hill', 'cup', {
      target: 21,
      kind: 'national',
      crowd: 0.45,
      soft: 0.1,
      eye: seen([
        [at(6), ['hill', 'You are never at the parties! There are parties!']],
        [
          at(11),
          'A string goes, in the middle of a clear. It was very clean, just before. You take the next racket. It rings in the same way.',
        ],
        [you(18), 'It is ten to six. At the sea it is dark by now, and somebody would have lit a stove.'],
      ]),
    });
    await after('hill', r2, { crowd: 0.45 });
    sfx.crowd(r2.won ? 'won' : 'lost', 0.6, r2.won);
    await tell(res(r2));
    await say(
      'hill',
      r2.won
        ? 'Go home. You have won. Why are you standing here? GO HOME!'
        : 'I WON! I am going to ring everybody! Whom are you going to ring?',
      'hill',
    );
  }
  w.seed4 = !!r2?.won;
  note(
    'The qualifier',
    r2?.won
      ? 'You won it. There is a number in front of your name.'
      : r2
        ? `You lost the last match of it to Lukas Weber, ${r2.score[0]}-${r2.score[1]}.`
        : 'You lost to Ingrid Dahl in the first round, and it was not yet noon.',
  );
}

async function monday() {
  if (f().tight === 'stayed') {
    await day(
      2,
      'Monday',
      'There are two letters under the door of the shop. One is from the gas company. The other one is from the federation, and it is shorter.',
    );
    await open(
      'shop',
      {
        rin: spot('shop', 'rin', { do: 'study', look: [0.2, 1, -0.5] }),
        coat: spot('shop', 'stool', { do: 'lap', look: 'rin' }),
      },
      { score: 'warm' },
      CAM.shop.wide,
    );
    await tell('"Unseeded." It is a word that you would use for a field in winter.', 'coat');
    await say('rin', 'What does it cost?', 'rin');
    await say('coat', 'One more match. And Mei Lin Zhou.', 'coat');
    await say('rin', 'Cheap. For a table with a cloth on it.', 'rin');
    await tell(
      'She takes your racket off the wall, cuts out all of the strings with one movement, and starts again from the beginning. You hear the first one. It is lower than you remember.',
      'rin',
    );
    await say(
      'rin',
      'Twenty-five. You will hate it for a week. And I have bought a ticket for November. Row nine. I paid for it myself, so do not look at me as if I were a present.',
      'rin',
    );
    learn('control', 0.3);
    note('Rin', 'Twenty-five pounds. She has bought a ticket for November, row nine, with her own money.');
  } else {
    await day(
      2,
      'Sunday night',
      w.seed4
        ? 'You have a cup in your bag, and bread, and a bottle that is supposed to be good. The last bus has let you out at the arches.'
        : 'You have bread in your bag, and a bottle that is supposed to be good. The last bus has let you out at the arches.',
    );
    ui.rain(true);
    await open(
      'street',
      { coat: spot('street', 'step', { do: 'pockets', look: [1.2, 1.5, -1.8] }) },
      { rain: true, night: true, score: null },
      CAM.street.wide,
    );
    await tell('The shop under the railway is dark. It has never been dark. You had not known that it had shutters.');
    await tell(
      'There is a sheet of paper on the door. You think that it is from her. It is from you.',
      CAM.street.door,
    );
    await paper(
      [
        { text: 'Back on Sunday. We will go to the sea.', hand: 'sen' },
        { text: 'After.', hand: 'sen' },
        { text: 'S.', hand: 'sen' },
      ],
      { kind: 'note' },
    );
    await tell(
      'Somebody has drawn a line under one word. It is a thin line, very straight, as if along a string.',
      CAM.street.door,
    );
    move('coat', { turn: 0.5, look: [0.7, 1.2, 1.4] });
    await tell(
      'You know that word in another hand. You have it in your wallet. You do not take it out to compare. The A leans a little.',
      'coat',
      { near: 0.86 },
    );
    move('coat', { do: 'phone' });
    sound.phone();
    await tell('You ring her. You hear it ring, on the other side of the door, in the dark.', 'coat');
    await rest(1800);
    move('coat', { do: 'idle' });
    await tell(
      'On the step there is a parcel. Two pieces of old wood, in a cloth. And a label, in very small writing: "It would have needed four hands."',
      'coat',
    );
    like('rin', -2);
    dry();
    learn('smash', 0.4);
    note('Rin', 'The shop is dark. Your own note is on the door, with a line under one word.');
  }
  await free({ slots: 1, list: home4(), scene: sunday, home: goHome, cam: KITCHEN });
}

// ---- Wednesday: Anton Reyk
async function wednesday() {
  await day(
    3,
    'Wednesday',
    'A gala. The best player in the world, one evening, one guest from every country. Nico was asked. He has let them know that he does not play for fun. So it is you.',
  );
  await open(
    'row',
    { sen: spot('row', 'c', { do: 'lap', racket: true, look: [0.2, 1.2, 4] }) },
    { empty: true },
    CAM.row.wide,
  );
  await tell('You are too early. You sit down in the first row, in the middle, to look at the court from there.');
  await tell(
    'Two men are laying programmes on the seats. They stop in front of you. "Not there," one of them says. "Those four are taken."',
    'sen',
  );
  await tell(
    'You stand up. There is a small card on each of them, with a ribbon. PAID. Nobody else has a ribbon.',
    CAM.row.seats,
  );
  const r = await play('anton', 'open', {
    target: 21,
    kind: 'world',
    crowd: 0.95,
    soft: 0.6,
    stop: ([a, b]) => Math.max(a, b) >= 7,
    eye: seen([
      [at(2), 'He has not moved yet. You are running, and he is looking at you as you look at a timetable.'],
      [at(4), ['anton', 'And the other corner? Thank you.']],
      [you(5), 'It is loud. They would like you to win. It is that kind of evening.'],
      [spun, ['anton', 'Oh. That one is new. Who gave you that?']],
    ]),
  });
  const mine = r.stopped ? r.score[0] : 7,
    his = r.stopped ? r.score[1] : 5,
    end = Math.min(9, mine + 1);
  await pair('anton', { do: 'worn' }, { do: 'hold' }, { kind: 'world', crowd: 0.95 }, ['sen', 'anton']);
  await tell(
    `${mine}-${his}. ${mine > his ? 'You are in front. The hall is on its feet.' : 'You are still there. The hall is on its feet.'} Then he nods, only to himself, like somebody who has come to the end of a page.`,
  );
  await tell(
    `You win ${word(end - mine)} more point${end - mine === 1 ? '' : 's'}. It is not that he hits it harder. It is only that he is already there, every time, with his racket up, waiting for you to do what you do.`,
    'sen',
  );
  await tell(`21-${end}. It takes eight minutes.`, ['sen', 'anton']);
  await say(
    'anton',
    'You showed me everything you have in the first seven points. That was polite of you. Do not do it again.',
    'anton',
  );
  await say('sen', 'What should I do?');
  await say('anton', 'Keep one thing back. Something that nobody has seen. And when you use it, use it once.', 'anton');
  learn('timing', 0.5);
  learn('control', 0.3);
  // the four seats
  await open(
    'corridor',
    {
      anton: spot('corridor', 'nico', { do: 'lap', look: 'sen' }),
      sen: spot('corridor', 'me', { do: 'lap', racket: true, look: 'anton' }),
    },
    {},
    CAM.corridor.wide,
  );
  await tell(
    'In an hour he plays the champion of the other half of the world. He is sitting on the bench across from you, and eating a banana as if somebody had told him to.',
  );
  const v = await pick(
    [
      ['The four seats with the ribbon. Who are they for?', 'He may say that it is none of your business.', 1],
      ['Good luck.', 'You do not ask about the seats. He does not need luck.', 0],
    ],
    ['anton', 'sen'],
  );
  if (v) {
    f().anton = true;
    await tell('He looks at the banana. He puts it down.', 'anton');
    await say('anton', 'Nobody has asked me that. They ask about my knees.', 'anton');
    await say('anton', 'My wife. My two girls. And one for the coats. In case they change their mind.', 'anton');
    await say('sen', 'How long have they been empty?');
    await say('anton', 'Six years.', 'anton');
    await say('sen', 'Do you look up, when you play? To see?');
    await say('anton', 'You are the one who looks at the door. Tell me. Does it help?', 'anton');
    await tell('You have no answer. It seems to do him good.', ['anton', 'sen']);
    await say(
      'anton',
      'As long as they buy their own tickets, you are all right. It is when you begin to buy them that you should be careful.',
      'anton',
    );
    like('anton', 2);
    note(
      'Anton Reyk',
      '"My wife. My girls. In case they change their mind." The seats have been empty for six years. He says that nobody had asked.',
    );
  } else {
    await say('anton', 'Thank you.', 'anton');
    await tell(
      'He finishes the banana. He folds the skin into four, like a letter, and does not know what to do with it.',
      'anton',
    );
    w.edges.push('c4.anton');
    (w.passed ??= {})['c4.anton'] = 'four seats with a ribbon on them';
    note(
      'Anton Reyk',
      'He beat you in eight minutes. In the first row there are four seats with a ribbon. You did not ask.',
    );
  }
  await open('row', { coat: spot('row', 'f', { do: 'lap', look: [0, 1.2, 4] }) }, {}, CAM.row.wide);
  await tell(
    'He goes out and wins, 21-9, 21-7. Four seats, four programmes, four ribbons. Not once, in the whole of it, does he look up.',
  );
}

// ---- Friday: the national championships, first days
async function friday() {
  const stayed = f().tight === 'stayed',
    spare = f().selected === false ? 'east' : 'dmitri';
  await day(
    4,
    'Friday',
    stayed
      ? 'November. The national championships. Two groups, and two go on from each. Without a number in front of your name you play three matches, and one of them is Mei Lin Zhou.'
      : `November. The national championships. Two groups, and two go on from each. ${w.seed4 ? 'You have a number in front of your name, so you play twice.' : 'You came close enough in the qualifier. You play twice.'} One of them is Mei Lin Zhou.`,
  );
  const list = [...(stayed ? ['hill'] : []), spare, 'mei'],
    national = { kind: 'national', crowd: 0.65 };
  let won = 0;
  for (const id of list) {
    const r = await play(id, 'cup.group', {
      target: id === 'mei' ? 21 : 15,
      ...national,
      soft: id === 'mei' ? 0.5 : 0.1,
      eye:
        id === 'mei'
          ? seen([
              [
                at(5),
                stayed
                  ? 'You find row nine without looking for it. She is not clapping. She is listening to your strings.'
                  : 'Your racket rings. You wait for the crack in it, at every hit, as you wait for a step on the stairs.',
              ],
              [spun, ['mei', 'Since when do you have hands?']],
              [at(11), ['mei', 'I drove two hours to see you once. Look what became of it.']],
              [you(17), () => 'Something that nobody has seen, he said. You nearly use it. You keep it.'],
              [them(17), 'She does not hurry. She has beaten everybody in this hall at least once.'],
            ])
          : id === 'hill'
            ? seen([
                [at(7), ['hill', 'You are different. What is it? You are not in such a hurry. It is awful!']],
                [you(12), 'Twenty-five pounds. It goes where you send it, and it takes its time.'],
              ])
            : seen([
                [at(6), 'It is the early match. The hall is still putting out its chairs.'],
                [
                  at(12),
                  id === 'dmitri'
                    ? 'His legs know the way, and yours know a shorter one.'
                    : ['east', 'We have played each other so often that I miss you in between.'],
                ],
              ]),
    });
    won += r.won;
    await after(id, r, national);
    await tell(res(r));
    if (id === 'mei')
      await say(
        'mei',
        r.won
          ? 'Good. If you beat me again, I will have to begin to like you, and I have no time for it.'
          : 'You had something in your hand at the end, and you did not play it. I saw your shoulder. Are you keeping it for somebody?',
        'mei',
      );
    else await closer(id, ['sen', id]);
  }
  await remark('mei');
  const own = won * 2 > list.length || (!stayed && won > 0);
  await oskar(own);
  note(
    'The group',
    `${word(won).replace(/^./, c => c.toUpperCase())} of ${word(list.length)} won. ${own ? 'You are in the semi-final.' : 'It was not enough. Then Oskar Lund went home, and you are in the semi-final in his place.'}`,
  );
}
// The telephone rings for somebody else, and this is how long it takes him.
async function oskar(own) {
  await open(
    'locker',
    {
      oskar: spot('locker', 'right', { do: 'study', look: [0.3, 0.8, 0.1] }),
      sen: spot('locker', 'left', { do: own ? 'lap' : 'head', racket: own, look: own ? 'oskar' : [-0.4, 0.4, 0.2] }),
    },
    { white: true },
    CAM.locker.wide,
  );
  await tell(
    own
      ? 'You are through. So is Oskar Lund. He has won the other group, and has got as far as the weather.'
      : 'You are out. You are looking at your shoes. Oskar Lund has won the other group, and has got as far as the weather.',
  );
  await tell(
    'A boy from the desk puts his head round the door. "Mr Lund? Telephone. It is your wife\'s sister. She says, now."',
    CAM.locker.wide,
  );
  await open(
    'locker',
    {
      oskar: spot('locker', 'other', { do: 'hold', look: [2.4, 1.4, -0.4], turn: 1.2 }),
      sen: spot('locker', 'left', { do: 'lap', look: 'oskar' }),
    },
    { white: true, score: null },
    CAM.locker.wide,
  );
  await tell('He stands up. He puts the newspaper down, open, any old way.');
  await say('sen', 'You play in an hour.', 'sen');
  await say('oskar', 'Do I?', 'oskar');
  await tell(
    'Then the door is swinging, and he is gone, in his kit, in one shoe and one slipper. It is raining outside. His coat is still on its hook.',
    'sen',
  );
  await tell('Nine seconds. You have counted, because you count everything.', 'sen');
  await rest(900);
  await tell('You pick up the paper, and fold it to the page that he had got to.', 'sen');
  if (own)
    await tell(
      'His place goes to Rafael Costa, who is already at the station. They say that he jumped, on platform four, with his suitcase in his hand.',
      'sen',
    );
  else
    await tell(
      'An hour later somebody comes in with a list. A place in the semi-final has become free. He looks at the list, and then he looks at you.',
      'sen',
    );
  if (hurt())
    await tell(
      'In the other semi-final it is Nico. Priya is sitting beside the court with her leg on a second chair. She has two boards. One of them is new, and she turns it round when you walk past.',
      'sen',
    );
  else
    await tell(
      'In the other semi-final it is Nico. On his way there he has beaten Priya, by three points. She walks past you with ice on her wrist. She looks at your shoes, and at your hands, and at the floor in front of you, like somebody who checks a room before she locks it.',
      'sen',
    );
}
export const tight = {
  name: 'Too tight',
  rest: 'The evening before the semi-final',
  days: [
    ['Thursday', thursday],
    ['Saturday', saturday],
    ['Monday', monday],
    ['Wednesday', wednesday],
    ['Friday', friday],
  ],
  next: () =>
    `Oskar Lund has a daughter. Three and a half kilos. Tomorrow is the semi-final, and on Sunday at three the final. ${f().tight === 'stayed' ? 'Row nine is taken.' : 'You have bought a ticket for row nine, and sent it to a shop that is closed.'}`,
};
