// Week six, for whoever got there: the corridor, the final, nine all. The hours of this day are in ch5.end.who.js.
import { w, say, tell, open, day, move, ui, sound, pick, quick, rest, paper, clock, shoes, PI } from './kit.js';
import { spot, CAM } from './places.names.js';
import { decider, like, note, clue, word, reckon, knows, won, lost } from './year.js';
import { F, peace, jo, all, corner, seats, names, list, at, arena, Cap } from './ch5.end.who.js';
import { row, walk, late, gold } from './ch5.end.ends.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36];
const silent = corner;

export async function sunday() {
  await day(
    0,
    'Sunday',
    `The final of the Concord Games, against Nico Vale. First serve at ten past ten. It rains.${all() ? '' : ' Coach is in the home in Riverside, two hours away, and she is very weak.'}`,
  );
  if (!all()) await kerb();
  if (await (peace() ? friend() : enemy())) return void (await walk('early'));
  await final();
  await nine();
}
async function kerb() {
  await open(
    'car',
    {
      dad: { x: 60.38, z: 0, turn: 0, sit: true, do: 'wheel', look: 'coat' },
      coat: { x: 59.62, z: 0, turn: 0, sit: true, do: 'lap', racket: true, look: 'dad' },
    },
    { still: true, rain: true, score: 'road' },
    BOTH,
  );
  await say('dad', 'I will be out here.', 'dad');
  await say('coat', 'I know.', 'coat');
  await tell('He has polished his work shoes. He has done it for a final that he is not going to see.', BOTH);
  await say('dad', 'The meter is off. Take as long as you like.', 'dad');
}

// ---- the corridor, in peace
async function friend() {
  await open(
    'corridor',
    {
      nico: { ...spot('corridor', 'nico'), do: 'study', racket: true, look: [0.7, 0.8, -0.7] },
      sen: { ...spot('corridor', 'me'), do: 'lap', racket: true, look: 'nico' },
    },
    { score: 'night' },
    CAM.corridor.wide,
  );
  await tell(
    "The same corridor. They are all the same corridor. Two benches, a desk, a clock over the doors. It is ten o'clock.",
  );
  if (all())
    await tell(
      'Dad did not drive you this morning. He was in the area, he said on the telephone. You could hear a motorway.',
      'sen',
    );
  await tell('You tape your grips, across from each other. For a while it is the only sound there is.', [
    'nico',
    'sen',
  ]);
  if (F().ten === 'now') await say('nico', 'The last time we sat here, you told me to go.', 'nico');
  else
    (await say(
      'nico',
      w.silent4 === 'late'
        ? 'The last time we sat here, you did not say anything at all.'
        : 'The last time we sat here, you told me that it was nothing.',
      'nico',
    ),
      await say(
        'nico',
        'Then you came and stood in the rain, and told me what it was. I have thought about which of the two I remember.',
        'nico',
      ),
      w.truth['5loud'] &&
        (await say(
          'nico',
          w.truth['5loud'] === 'now'
            ? 'And you said it where he had said it. I counted the cameras. There were eleven.'
            : 'You have never said it where he said it. I noticed. I am sitting here all the same.',
          'nico',
        )));
  move('nico', { do: 'give', look: 'sen' });
  await say('nico', 'Whatever happens out there. Now, not after.', 'nico');
  await tell(
    jo()
      ? 'He holds out his fist. There is a word on the back of his hand, in pen. You know the writing. Jo has been at him.'
      : 'He holds out his fist. There is a word on the back of his hand, in pen. He has written it himself, very neatly, so that it can be read from the other side.',
    'nico',
    { near: 0.85 },
  );
  await tell('NOW.', 'nico', { near: 0.8 });
  const v = await pick(
    [
      ['(Put your fist against his.)', null, 0],
      ['"Even at nine all?"', null, 1],
    ],
    ['nico', 'sen'],
  );
  if (v) await say('nico', 'What do you think it is for?', 'nico');
  else
    await tell(
      'The ink is not quite dry. When he takes his hand away, it stands on yours as well, the wrong way round.',
      ['nico', 'sen'],
    );
  reckon('5corridor', 'now');
  await tell('Players, please.', CAM.corridor.clock);
  if (all()) return false;
  sound.phone();
  await tell(
    'Behind you, when the doors are already closing, a telephone rings. It is the one on the desk. It could be for anybody.',
    CAM.corridor.wide,
  );
  return false;
}
// ---- the corridor, at war. What he has done is only ever shown. Gives back true if you have asked him again.
async function enemy() {
  const priya = silent()
    ? { priya: { x: 1.12, z: -1.75, turn: -PI / 2, sit: true, do: 'cross', away: true, look: 'nico' } }
    : {};
  const people = more => ({
    nico: { ...spot('corridor', 'nico'), do: 'study', racket: true, away: true, look: [0.7, 0.8, -0.7], grim: true },
    sen: { ...spot('corridor', 'me'), do: 'lap', racket: true, away: true, look: 'nico' },
    ...priya,
    ...more,
  });
  await open('corridor', people(), { score: 'night' }, CAM.corridor.wide);
  await tell(
    "The same corridor. They are all the same corridor. Two benches, a desk, a clock over the doors. It is ten o'clock.",
  );
  await tell('You both have the jacket of the same country on. There is no name on it, only the country.', [
    'nico',
    'sen',
  ]);
  await tell('He does not look up. He has not said a word to you today, and he has done it politely.', 'nico');
  sound.phone();
  await tell('The telephone on the desk rings. Once.', CAM.corridor.desk);
  await open(
    'corridor',
    people({ steward: { x: 0.62, z: -1.55, turn: 0.55, do: 'give', look: 'nico' } }),
    { score: null },
    CAM.corridor.wide,
  );
  await tell(
    'A steward comes round the corner, quickly, with a piece of paper. She is looking for a player of your country. There are two of them, and Nico is nearer.',
  );
  await tell('She bends down to Nico, and whispers. She has her hand on his shoulder while she does it.', [
    'nico',
    'steward',
  ]);
  move('nico', { do: 'study' });
  move('steward', { do: 'behind' });
  await tell('He reads. It is a short piece of paper. He reads it for a long time.', 'nico');
  await tell('He folds it, once.', 'nico', { near: 0.85 });
  await open('corridor', people(), { score: null }, ['nico', 'sen']);
  await say('sen', 'What?');
  move('nico', { look: 'sen', do: 'lap' });
  ui.hush();
  await rest(1200);
  await tell('He looks you in the eye. Rule one.', 'nico', { near: 0.85 });
  await say('nico', 'Nothing.', 'nico');
  clock.start(10);
  sound.tick();
  move('nico', { look: [0.7, 0.8, -0.7], do: 'study' });
  let v = await quick(
    [
      ['(Tape your grip.)', null, 'tape'],
      ['(Watch his hands.)', null, 'hands'],
      ['(Get some water from the desk.)', null, 'water'],
    ],
    CAM.corridor.wide,
  );
  if (v === 'tape') {
    clock.skip(3);
    await tell(
      'You tape your grip. When you look up, he is looking at the clock. Then he looks at the other end of the corridor, where the way out is. Then at the clock again.',
      'nico',
    );
  } else if (v === 'hands') {
    clock.skip(2);
    await tell(
      'He is winding tape round a grip that is already taped. Round, and round. His telephone lies next to him on the bench, face up, as always. He turns it over.',
      'nico',
      { near: 0.85 },
    );
  } else if (v === 'water') {
    clock.skip(4);
    await open(
      'corridor',
      people({ steward: { x: -0.3, z: -1.25, turn: -0.9, do: 'give', look: 'sen' } }),
      { score: null, hold: { bottle: 'steward' } },
      ['steward', 'sen'],
    );
    await tell(
      'The steward gives you a bottle. She does not let go of it at once. "It is very brave," she says, "that you are still going to play." You suppose that she means your ankle.',
      ['steward', 'sen'],
    );
  }
  if (v === 'water') await open('corridor', people(), { score: null, hold: { bottle: 'sen' } }, ['nico', 'sen']); // she has gone again
  if (silent()) (await say('priya', 'Nico. What is it?', 'priya'), await say('nico', 'Not now.', 'nico'));
  if (v)
    v = await quick(
      [
        ['(Do your laces.)', null, 'laces'],
        ['"Good luck."', null, 'luck'],
        ['(Ask him again.)', 'He said "nothing". You do not believe him.', 'again'],
      ],
      ['nico', 'sen'],
    );
  if (v === 'again') return askagain();
  if (v === 'laces') {
    clock.skip(3);
    await tell(
      'Left, right. From down there you can see his shoes. One of his feet has turned round, by itself, towards the way out.',
      CAM.corridor.floor,
    );
  } else if (v === 'luck') {
    clock.skip(2);
    await say('sen', 'Good luck.');
    await tell(
      'He opens his mouth. You have known him for eight years, and you have never seen him do that and then say nothing.',
      'nico',
    );
  }
  await tell('The doors open. The light comes in along the floor. "Players, please."', CAM.corridor.clock);
  await tell('He stands up, and lets you go first. He has never let anybody go first.', ['nico', 'sen']);
  v = await quick(
    [
      ['(Go out.)', null, 'go'],
      ['(Ask him again.)', 'He is keeping something from you. You know that face. You have worn it.', 'again'],
    ],
    ['nico', 'sen'],
  );
  if (v === 'again') return askagain();
  clock.stop();
  w.nothing = true;
  note('Nico', 'Somebody brought him a piece of paper. "What?" you said. "Nothing," said Nico.');
  return false;
}
async function askagain() {
  await say('sen', 'Nico. Who called?', 'nico');
  ui.hush();
  for (let i = 0; i < 4; i++) (sound.tick(), await rest(1000));
  await tell('He holds out for four seconds. You count them.', 'nico', { near: 0.85 });
  await tell('Then his face breaks, for the first time since you were fourteen.', 'nico', { near: 0.8 });
  clock.stop();
  await say('nico', 'It is your coach. It is today. They said now.', 'nico');
  await paper(
    [
      { text: 'ARAI. Coach Okafor. It is today. Come now.', hand: 'print' },
      { text: '10.00', hand: 'print' },
    ],
    { kind: 'note' },
  );
  await tell(
    'Coach Okafor is dying. She is in Riverside, two hours from here by car. The final begins in six minutes, and it lasts an hour.',
    'sen',
    { near: 0.9 },
  );
  await say('nico', 'I was not going to tell you. I wanted you to know what it is like.', 'nico');
  await say('sen', 'I know what it is like.');
  await say('nico', 'I know you do.', 'nico');
  await tell(
    'The clock over the doors says four minutes past ten. On the other side of them eight thousand people have begun to clap, slowly, all together.',
    CAM.corridor.clock,
  );
  await say('nico', 'If you go, there is no final. I will not play anybody else for it. Go. Go!', 'nico');
  const go = await pick(
    [
      ['Go to Coach.', 'You give up the final before it has begun. You will be with her at noon.', 1],
      [
        'Play the final first.',
        'It is what you have worked for since you were fourteen. She may not live that long.',
        0,
      ],
    ],
    ['nico', 'sen'],
  );
  reckon('5corridor', go ? 'now' : 'after');
  if (!go) return stay();
  w.fate.end = 'walk';
  w.asked5 = true;
  like('nico', 4);
  note('Nico', '"Who called?" He held out for four seconds. Then he was not his father any more.');
  return true;
}
// He knows it, and goes out to play all the same.
async function stay() {
  w.fate.knew = true;
  await say('sen', 'After the match.', 'sen');
  ui.hush();
  await rest(1400);
  await tell('Nico looks at you for a long time. He knows that sentence. He grew up with it.', 'nico', { near: 0.85 });
  await say('nico', 'Then I will have to be quick.', 'nico');
  await tell(
    'He asks the steward to ring back, and to say that Sen Arai has been told. Then the doors open.',
    CAM.corridor.wide,
  );
  note('Nico', '"Who called?" He told you: Coach is dying. You went out to play the final all the same.');
  return false;
}

// ---- the final. One game is played, one is told, one is played until somebody has nine.
async function final() {
  let last = [0, 0],
    third = false,
    one4 = false,
    one7 = false;
  const war = !peace();
  const eye = s => {
    last = s;
    const m = Math.max(...s);
    if (!third)
      return m === 6 && !one4
        ? ((one4 = true),
          war
            ? 'Between the points he does not look at you. He looks at the clock over the doors.'
            : 'He wins a point and says "Now." You win a point and say it back. The umpire writes something down.')
        : null;
    if (m === 4 && one4 !== 3)
      return (
        (one4 = 3),
        war
          ? silent()
            ? ['priya', 'Nico. Look at me. What is the matter with you?']
            : 'It is five minutes to eleven. You know, because he has looked again.'
          : all()
            ? 'You look at the row. Six seats, and nobody in them. You look at the door.'
            : 'You look at the door. You have done it after every point. You have only just noticed.'
      );
    if (m === 7 && !one7)
      return (
        (one7 = true),
        war
          ? 'He serves into the net. He has not done that since he was nine.'
          : all()
            ? 'The door. A man with a tray of coffee.'
            : 'Behind the glass of the big doors somebody in a brown jacket is talking to a steward. The steward shakes his head.'
      );
    return null;
  };
  const said = war
    ? {
        mine: ['...', 'Again.', 'You are slow today. You do not know why.', '...', 'Late.', '...'],
        theirs: ['...', 'Fine.', '...', 'What time is it?', '...', 'Good.'],
      }
    : {
        mine: [
          'Now!',
          'Same corner. Same mistake.',
          'He would have hated that one.',
          'Again.',
          'You are thinking.',
          'Do not be polite.',
        ],
        theirs: [
          'Hm.',
          'Where did you learn that? No, I know where.',
          'Fine.',
          'I had it. I did not have it.',
          'Again. Do that again.',
          'All right. All right.',
        ],
      };
  await decider('nico', {
    at: 9,
    ...at('nico', 8.6),
    kind: 'world',
    crowd: 1,
    said,
    eye,
    skipped: [8, 11],
    told: async one => {
      const [a, b] = one.score,
        his = one.won;
      await arena(
        {
          nico: {
            x: 0.85,
            z: -9.2,
            turn: -PI / 2,
            do: 'worn',
            racket: true,
            grim: war,
            look: war ? [-1.4, 1.9, -6] : 'sen',
          },
          sen: { x: -0.85, z: -9.3, turn: PI / 2, do: 'worn', racket: true, look: 'nico' },
          ...(silent() && { priya: { x: 2.4, z: -10.4, turn: -0.95, do: 'cross', away: true, look: 'nico' } }),
        },
        ['sen', 'nico'],
        { crowd: 1 },
      );
      await tell(
        `${a}-${b}. ${his ? 'The first game is yours.' : 'The first game is his.'} The second one goes to ${his ? 'him' : 'you'}, ${his ? '8-11' : '11-8'}, and nobody in the hall has sat down.`,
      );
      if (war) {
        await tell(
          'At the change of ends you walk past his chair. His telephone lies on it, face down. Under the telephone lies a piece of paper, folded once.',
          'sen',
        );
        await tell('You have walked past a telephone of his before.', 'nico');
        await tell('He puts a towel over it.', 'nico');
      } else {
        await tell('At the change of ends you meet at the post. You both drink. You have the same bottle.', [
          'sen',
          'nico',
        ]);
        if (w.tickets === 'names' && seats().length && !all())
          await tell(`In the front row you can see ${list(names())}. You look past them, at the door.`, 'sen');
        await say(
          'nico',
          'I keep looking at the front row. He has not sat in it for more than a year. It is a very old habit.',
          'nico',
        );
        await say('sen', 'With me it is the door.');
        await say('nico', 'I know. Everybody knows. We play to your left when you do it.~', 'nico');
      }
      last = [0, 0];
      third = true;
    },
  });
  w.last = last;
}

// ---- nine all
async function nine() {
  const [a, b] = w.last ?? [0, 0],
    n = 9 - Math.min(a, b);
  await arena(
    {
      sen: { x: -0.9, z: 3, turn: PI - 0.3, do: 'worn', racket: true, look: 'nico' },
      nico: { x: 0.5, z: -3.2, turn: -0.25, do: 'worn', racket: true, look: 'sen' },
    },
    'sen',
    { crowd: 1, score: null },
  );
  if (a >= 9 && b < 9)
    await tell(
      `${Cap(word(a))}-${word(b)}. You are two points away. He wins the next ${n === 1 ? 'one' : word(n)}${n > 2 ? ', one after the other, like somebody carrying plates' : ''}.`,
    );
  else if (b >= 9 && a < 9)
    await tell(
      `${Cap(word(a))}-${word(b)}. He is two points away. You win the next ${n === 1 ? 'one' : word(n)}${n > 2 ? '. You do not remember how' : ''}.`,
    );
  await tell('Nine all. In the last game. You have always known that it would be.', [0.2, 2.6, 9.5, 0, 0.9, -2, 44]);
  await tell('It is your serve. You turn the shuttle round in your fingers. The noise drops away.', 'sen', {
    near: 0.9,
  });
  ui.hush();
  await rest(900);
  await shoes('sen');
  await arena(
    {
      sen: { x: -0.7, z: 3, turn: 2.1, do: 'hold', racket: true, look: 'dad' },
      dad: { x: 0.65, z: 2.2, turn: -1.05, do: 'worn', look: 'sen' },
      nico: { x: 0.9, z: -2.6, turn: -0.2, do: 'hold', racket: true, look: 'dad' },
    },
    [0.25, 0.62, 4.5, 0.62, 0.16, 2.2, 32],
    { crowd: 1, score: null },
  );
  await tell(
    'A pair of brown work shoes, on a court where nobody is ever allowed to walk. One of the laces is a piece of string.',
  );
  await tell(
    'You know those shoes. You have known them all your life. They stood at the back door every evening.',
    'sen',
    { near: 0.9 },
  );
  await tell(
    'The umpire stands up. The man lifts one hand to him, the way he does it to buses, and the umpire sits down again.',
    ['sen', 'dad'],
  );
  await say('dad', "I've only ever seen one badminton match.", 'dad');
  await tell('He is out of breath.', 'dad');
  await say('dad', 'Why are you still here?', 'dad', { near: 0.85 });
  ui.hush();
  await rest(1500);
  sound.tune(1, 0.15, 1.4);
  clue('driver', 'He came out onto the court at nine all, and said it to you.');
  await tell('That is what he said to her.', ['sen', 'dad']);
  await tell('You look at your hands. They are still holding the racket. This time your hands work.', 'sen', {
    near: 0.85,
  });
  if (all()) return row();
  await say(
    'dad',
    "It's Coach. She is dying, Sen. The home in Riverside rang. It's today. The taxi is outside.",
    'dad',
  );
  if (F().knew) {
    await say('sen', 'I know. They told me before the match.', 'sen');
    await tell('He looks at you as if you had said it in another language.', 'dad', { near: 0.9 });
    await say('dad', 'I waited the last time, too. An hour and a half. I have never forgiven myself for it.', 'dad');
  } else if (peace()) {
    await say(
      'dad',
      w.ring5 === 'after'
        ? "They told me you'd come out after. They said that it is written down. They said that you told them so yourself."
        : "They told me you'd come out after. They have it at the desk. They have a rule.",
      'dad',
    );
    await say('dad', 'I waited the last time somebody told me that.', 'dad');
  } else {
    await say('dad', "They rang at ten. They told me that you knew. They told me you'd come out after.", 'dad');
    await say('dad', 'I waited the last time somebody told me that.', 'dad');
    move('sen', { look: 'nico', turn: 2.6 });
    await tell('At ten. You look across the net.', ['sen', 'nico']);
    await tell(
      'Nico is standing quite still. He looks you in the eye for as long as he can. It is not very long.',
      'nico',
    );
  }
  const v = await pick(
    [
      [
        'Lay down the racket, and go to Coach.',
        'You give up the final at nine all, and nobody can give it back to you. It is two hours by car. She may still be alive.',
        'go',
      ],
      [
        'Play the last two points.',
        'In a few minutes you could be the best in the world. Dad will not wait for you. Coach may die without you.',
        'gold',
      ],
    ],
    ['sen', 'dad'],
  );
  reckon('5nine', v === 'go' ? 'now' : 'after');
  if (v === 'gold') return gold();
  return peace() ? walk('nine') : late();
}
