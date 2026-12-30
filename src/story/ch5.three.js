// Chapter 5, week three: one free week, and room in it for one thing. Coach and a slow rally, or four hundred shuttles a day, or home.
import { w, say, tell, day, open, move, atTable, inCar, slow, ui, sound, pick, rest, paper } from './kit.js';
import { play, like, learn, note, word, reckon } from './year.js';
import { CAM } from './places.names.js';
import { closer } from './growth.js';
import {
  f,
  friend,
  home,
  plays,
  gone,
  put,
  across,
  result,
  moments,
  top,
  mineAt,
  theirsAt,
  NATION,
  KITCHEN,
  Cap,
  clasp,
} from './ch5.kit.js';
const OLD = { night: true, lamp: { r: 7, dark: 0.92 } },
  TEAM = { bare: true, kind: 'national', crowd: -1, night: true };
const by = o => o[f().free];

// ---- Monday: one thing, not three
export async function monday() {
  await day(
    0,
    'Monday',
    'Seven days without a match, before the Concord Games. You have not had seven days since you were fourteen.',
  );
  await put('locker', { dmitri: ['other', 'cross', 'coat'], coat: ['me', 'pockets', 'dmitri'] });
  await say(
    'dmitri',
    'On Sunday I test everybody. To fifteen, against Mei Lin. Until then I do not want to know where you are.',
    'dmitri',
  );
  await tell('He gives you a sheet of paper on which you can write where you are.~', 'dmitri');
  await tell('There are three messages on your telephone. You have had them since Saturday.', 'coat');
  await paper(
    [
      {
        text: `THE HOME. "She does not sleep. At night she walks. We thought that somebody should see it."`,
        hand: 'print',
      },
      { text: 'TOMAS. "The hall is empty all week. The key is under the mat. I did not say that."', hand: 'print' },
      { text: 'DAD. "I am cooking tonight. It is not a threat."', hand: 'print' },
    ],
    { kind: 'phone' },
  );
  const v = await pick(
    [
      [
        'Go to Coach.',
        gone()
          ? 'She does not sleep, and she may not know what you are for. You lose a week of training.'
          : 'She does not sleep, and she thinks that you are the man who does the lamps. You lose a week of training.',
        'rally',
      ],
      ['Stay, and train.', 'Four hundred shuttles a day, and nobody else. Coach and Dad will have to wait.', 'perfect'],
      [
        'Go home.',
        'Eleven nights this year. Dad has counted them, in a friendly way. You lose a week of training.',
        'home',
      ],
    ],
    ['dmitri', 'coat'],
  );
  f().free = v;
  await by({ rally: carpet, perfect: key, home: dinner })();
}
export async function wednesday() {
  await day(
    1,
    'Wednesday',
    by({
      rally: "Riverside, six o'clock. You still have the key. Nobody has ever asked for it back.",
      perfect: 'Eight hundred. You have started to hear it in the shower.',
      home: 'Priya has told you where to be, and when, and what to bring. Two bottles of water.',
    }),
  );
  await by({ rally: school, perfect: clockwork, home: steps })();
}
export async function friday() {
  await day(
    2,
    'Friday',
    by({
      rally:
        'The last lesson at Riverside is over at eight. At ten past eight there is a taxi in front of the hall, with the meter off.',
      perfect: 'Sixteen hundred. You have not said a word since Wednesday, and you only notice it now.',
      home: 'Somebody has told somebody that you are in town.',
    }),
  );
  await by({ rally, perfect: steps6, home: evening })();
}

// ================ Coach
async function carpet() {
  await put(
    'care',
    {
      nurse: ['door', 'talk', 'coat'],
      coat: ['stand', 'pockets', 'nurse'],
      coach: ['coach', 'lap', [-0.9, 1.2, -1.4]],
    },
    {},
    CAM.care.wide,
  );
  await say('nurse', 'We have had this floor polished twice. Look at it.', 'nurse');
  await tell(
    'It is a good floor, of oak. It is worn pale in four places, one near each corner. There is a fifth one, in the middle.',
    CAM.care.wide,
  );
  await say(
    'nurse',
    'Every night, from about four. Corner, middle. We have asked her what she is looking for.',
    'nurse',
  );
  await say('coat', 'She is not looking for anything.', 'coat');
  move('coat', { look: 'coach', turn: 1.6 });
  await tell(
    'She is sitting by the window with her hands in her lap. Her whistle is round her neck. She sees you, and looks up at the lamp.',
    'coach',
  );
  if (gone())
    await tell(
      'Last year she used to tell you that it flickered. Now she only smiles at you, politely, as you smile at somebody who holds a door.',
      'coach',
    );
  else {
    await say('coach', 'It flickers.', 'coach');
    await put(
      'care',
      { coat: ['ladder', 'lamp', null, { look: [-0.05, 2.1, 0.1] }], coach: ['coach', 'lap', 'coat'] },
      { ladder: true },
      CAM.care.up,
    );
    await tell(
      'You get the ladder from the corridor. There is nothing wrong with the lamp. You take it out, and put it in again.',
    );
    await say('coach', 'There. You are the only one who does it properly.', CAM.care.ladder);
    await put('care', {
      nurse: ['door', 'talk', 'coat'],
      coat: ['stand', 'pockets', 'nurse'],
      coach: ['coach', 'lap', [-0.9, 1.2, -1.4]],
    });
  }
  await say(
    'nurse',
    'It goes in the order in which it came. Backwards. What they learned last goes first. What they learned first stays, until the end.',
    'nurse',
  );
  await tell('You look at the floor.', 'coat');
  await say('coat', 'Can I take her out? For one evening.', 'coat');
  await say(
    'nurse',
    'You can. She will pay for it afterwards. There is not much left in that purse, and I would like you to know that before, and not after.',
    'nurse',
  );
  await tell('There is a form. Your name. Hers. And one line that says RELATIONSHIP.', 'coat');
  const v = await pick(
    [
      ['"Player."', null, 'PLAYER'],
      ['"Family."', null, 'FAMILY'],
      ['"Lamps."', null, 'LAMPS'],
      ['(Leave it empty.)', 'Your mother once left a line empty. It had a star next to it.', null],
    ],
    'coat',
  );
  await tell(
    v
      ? `You write ${v}. The nurse reads it, and stamps it, and does not ask.`
      : 'The nurse looks at the empty line for a while. Then she stamps it all the same.',
    'nurse',
  );
  note(
    'Coach',
    'She walks at night: four corners, and back to the middle. On Friday you may take her out for one evening. "She will pay for it afterwards."',
  );
}
async function school() {
  await put(
    'hall',
    { bea: [[0.9, -9.6], 'hips', [2.5, 1.2, -6], { racket: true }], coat: [[-0.9, -10.2], 'pockets', 'bea'] },
    { crowd: -1 },
    ['bea', 'coat'],
  );
  await say('bea', 'You are late. You have the wrong shoes. Where is your racket?', 'bea');
  await tell(
    'She has not turned round. She has heard the door, at ten past six, and at ten past six it is always a child.',
    'coat',
  );
  await say('coat', 'Sorry, Coach.', 'coat');
  move('bea', { look: 'coat', turn: -1.7 });
  await tell(
    'Bea Tran, nineteen. She has run the evenings here since Coach left. She goes red from the neck up, like a thermometer.',
    'bea',
  );
  await say(
    'bea',
    'I have got the words from her. I have not got the voice yet. To fifteen, Arai? I have waited for that since I was fourteen.',
    'bea',
  );
  const r = await play('bea', 'open', {
    target: 15,
    eye: moments([
      [theirsAt(2), 'She wins a point, and looks at the door.'],
      [theirsAt(5), 'She wins a point, and looks at the door. There is nobody at the door.'],
      [top(9), 'She drops her shoulder before the cross-court one. So do you. You have never seen it from here.'],
      [mineAt(12), ['bea', 'Again. Same corner. I will get it.']],
    ]),
  });
  await across('bea', r.won ? 'hold' : 'tired', r.won ? 'tired' : 'worn', { crowd: -1 }, ['sen', 'bea']);
  await tell(`${r.score[0]}-${r.score[1]}.`);
  await say('sen', 'Who are you looking for? At the door. After your points.');
  await say('bea', 'Nobody. You always did it. I thought that it was part of the shot.', 'bea');
  await rest(900);
  move('bea', { look: [0.3, 2.3, -12.3], turn: -2.6 });
  await tell('On the wall there are three rules, and a white patch.', [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34]);
  await say('bea', 'The little ones ask me what the fourth one was. What do I tell them?', null);
  const v = await pick(
    [
      ['"That it was a mistake."', 'It is the truth. It is not all of it.', 1],
      ['"I will ask her on Friday."', 'If she still has it.', 0],
    ],
    ['sen', 'bea'],
  );
  if (v) await say('bea', 'I did. They want to know whose.', null);
  else
    await say(
      'bea',
      'Then ask her if I am allowed to say "Again" as well. I have been saying it without a permit.~',
      null,
    );
  note(
    'Riverside',
    'Bea looks at the door after every point. She has it from you. She thought that it was part of the shot.',
  );
  like('bea', 2);
  learn('footwork', 0.3);
}
// ---- the slow rally
const BACK = [
  [3, 'Her feet have moved. Nobody has told them to.'],
  [6, 'She has gone back to the middle. By herself.'],
  [9, ['coach', 'Elbow.']],
  [12, ['coach', 'Ito. Vale. Court one.']],
  [15, ['coach', 'Vale. Nair. Reyes. Adeyemi. Price.']],
  [17, 'She has stopped at the last name. There is one missing, and she looks at you.'],
  [19, ['coach', 'One. Look them in the eye.']],
  [22, ['coach', 'Two. Never say it hurts.']],
  [25, ['coach', 'Three. Never walk off.']],
  [28, 'She draws breath for the next one.'],
];
const SMILE = [
  [3, 'Her feet have moved. Nobody has told them to.'],
  [6, 'She has gone back to the middle. By herself.'],
  [10, 'She smiles. Not politely.'],
  [14, 'She has sent you to the left, and to the right, and she is looking to see if you mind.'],
  [18, ['coach', 'Oh, nice.']],
  [22, 'You have never heard her laugh. It is quite a high laugh. It belongs to somebody of about nineteen.'],
  [27, 'You do not want to be the one who lets it fall.'],
];
async function rally() {
  await put(
    'street',
    { dad: ['lamp', 'give', 'coach'], coach: ['step', 'idle', 'coat', {}], coat: ['other', 'give', 'coach'] },
    { night: true },
    CAM.street.wide,
  );
  await tell(
    'Friday, eleven at night, the door of the old hall. She has dressed by herself, for training. She has let you tie her shoes. You have tied them twice.',
  );
  await say(
    'dad',
    'I will wait out here. Somebody always has to wait outside. It is the most important job in badminton.',
    'dad',
  );
  await tell('You turn the key. It is the same key, and it still has to be lifted a little.', CAM.street.door);
  await open(
    'hall',
    {
      coach: { x: 0.7, z: -9.4, turn: -0.4, do: 'idle', look: [0, 1.3, 0] },
      sen: { x: -0.9, z: -9.4, turn: 1.2, do: 'give', racket: true, look: 'coach' },
    },
    { ...OLD, score: null },
    ['sen', 'coach'],
    { side: -1 },
  );
  await tell('One lamp. She stands at the edge of it, as you stand at the edge of water.');
  await say('sen', 'Would you like to hit a few?');
  move('coach', { do: 'hold', racket: true, look: 'sen', turn: -0.9 });
  await tell(
    'She looks at the racket. She looks at her hand. The hand goes out by itself, and closes, and it is the right grip.',
    'coach',
  );
  await tell('There is no score. You only have to keep it in the air.', 'sen');
  const list = gone() ? SMILE : BACK,
    heard = new Set();
  let best = 0;
  sound.tune(1);
  for (let go = 0; go < 3; go++) {
    const n = await slow('coach', {
      eye: s => {
        const l = list.find(([k]) => k === s && !heard.has(k));
        if (l) heard.add(l[0]);
        return l?.[1];
      },
    });
    best = Math.max(best, n);
    if (best >= 28 || go === 2) break;
    await open(
      'hall',
      {
        coach: { x: 0.8, z: -9.4, turn: -1.1, do: go ? 'worn' : 'hold', racket: true, look: 'sen' },
        sen: { x: -0.8, z: -9.4, turn: 1.1, do: 'hold', racket: true, look: 'coach' },
      },
      { ...OLD, score: null },
      ['sen', 'coach'],
    );
    if (go)
      (await tell(
        'It has fallen again. She is out of breath. There is some red in her face, and it suits her.',
        'coach',
      ),
        await say('coach', 'Last one.', 'coach'));
    else
      (await tell(
        'It falls. She does not bend down. She lifts it off the floor with the edge of the racket, a small turn of the wrist, as if she were picking a flower.',
        'coach',
      ),
        await say('coach', 'Again.', 'coach'));
  }
  w.rally5 = best;
  await (gone() ? smiles(best) : brush(best));
}
const LATE = { ...OLD, score: null };
const end = (pose, cam) =>
  open(
    'hall',
    {
      coach: { x: 0.7, z: -9.6, turn: -1, do: pose, racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.5, turn: 1.1, do: 'worn', racket: true, look: 'coach' },
    },
    LATE,
    cam,
  );
async function brush(n) {
  await end('hold', 'coach');
  if (n >= 28) {
    await tell(
      'It comes to her, high and slow. She does not hit it. She puts up her left hand, and takes it out of the air like an apple.',
    );
    ui.hush();
    await rest(2200);
    await say('coach', 'Bad news waits until the last point.', 'coach');
    await rest(900);
    await say('coach', 'The others I had from my own coach. That one was mine.', 'coach');
    await tell('She is looking at a place on the court, a little to the left of the middle.', 'coach');
    await say(
      'coach',
      'She laughed. At three all. She had never played like that, and she looked over at me, and she laughed. And I had it in my pocket.',
      'coach',
    );
    await say('coach', 'I broke a girl with that rule. And I was standing right there.', 'coach');
    ui.hush();
    await rest(2000);
  } else if (n >= 19) {
    await tell('It falls between you. Neither of you looks at it.', ['sen', 'coach']);
    await say('coach', 'There is another one.', 'coach');
    await tell(
      'Her lips are moving. She goes back to the beginning, under her breath, and comes to the end of three, and there is a step missing.',
      'coach',
    );
    move('coach', { look: [0.3, 2.3, -12.3], turn: 3 });
    await tell('Then she sees the white patch on the wall.', [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34]);
    await say('coach', 'I did that.', null);
    await say('coach', 'It was the only sensible thing that I did that day, and I did it at night.', null);
    ui.hush();
    await rest(1500);
  } else {
    await tell(
      'It falls. She has one hand on the net. She has given you what she had, and it was not many, and every one of them was right.',
      'coach',
    );
    move('coach', { look: [0.3, 2.3, -12.3], turn: 3 });
    await say('coach', 'Who has made that mess on my wall?', null);
    await say('sen', 'You did, Coach.');
    await say('coach', 'Then I will have had a reason.', null);
    await tell(
      'She says it quite calmly. But she goes on looking, and her hand has gone to her left pocket. It is empty. It has been empty for years.',
      [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34],
    );
    ui.hush();
    await rest(1500);
  }
  await open(
    'hall',
    {
      coach: { x: -3.6, z: -10.8, turn: 0.9, do: 'give', look: 'sen' },
      sen: { x: -2, z: -9.9, turn: -2, do: 'hold', racket: true, look: 'coach' },
    },
    { night: true, lamp: { x: -2.8, z: -10.4, r: 5, dark: 0.94 }, score: null },
    ['sen', 'coach'],
  );
  await tell(
    'The store room has never been locked. She goes in, in the dark, and does not touch anything on the way. She comes out with a brush.',
  );
  await tell('It is as hard as wood. There is white paint in it that is thirty-three years old.', 'coach');
  await say('coach', 'Write me a better one.', 'coach');
  await tell(
    'She puts it into your hand, and closes your fingers round it, one after the other, as you do with a child and a coin.',
    ['sen', 'coach'],
  );
  w.brush5 = true;
  await tell(
    'Then she looks at you. She looks for a long time. You can see that it is on its way. It has reached her eyes, and her mouth has already got the shape of the first letter.',
    'coach',
    { near: 0.85 },
  );
  ui.hush();
  await rest(2600);
  if (n >= 28) {
    await say('coach', 'You are the one who would not go home.', 'coach');
    await say('sen', 'Yes, Coach.');
    await tell(
      'It is not your name. It is the next thing to it. She nods, and is content, and has forgotten what she was looking for.',
      'coach',
    );
  } else if (n >= 19)
    (await say('coach', 'S...', 'coach'),
      await tell(
        'It is only breath. It might have been a name, and it might have been the start of a sentence. She pulls her sleeves straight, first the left one, then the right one.',
        ['sen', 'coach'],
      ));
  else
    (await say('coach', 'You do the lamps.', 'coach'),
      await say('sen', 'Yes, Coach.'),
      await say('coach', 'It is dark in here.', 'coach'));
  await home5(n);
  note(
    'The slow rally',
    n >= 28
      ? `${Cap(word(n))} shots, and all four rules. "That one was mine." She gave you a brush. "Write me a better one."`
      : n >= 19
        ? 'Three rules, out loud, one with each shot. The fourth she could only see. "Write me a better one."'
        : 'It was a short one, and every shot was right. She gave you a brush. "Write me a better one."',
  );
}
async function home5(n) {
  await put(
    'street',
    { dad: ['lamp', 'hold', 'coach'], coach: ['step', 'idle', 'dad'], coat: ['other', 'pockets', 'coach'] },
    { night: true, score: null },
    CAM.street.wide,
  );
  await tell(
    'Dad is standing exactly where you left him. He opens the back door of the taxi for her, and takes off a hat that he is not wearing.',
  );
  await say('coach', 'You were quicker the last time.', 'coach');
  await tell(
    'She says it to Dad. He laughs. Then he looks at her, and does not laugh, and holds the door until she is inside.',
    'dad',
  );
  learn('timing', n >= 28 ? 0.6 : 0.4);
  learn('control', n >= 28 ? 0.6 : 0.4);
  like('coach', 3);
}
// Too many seasons have gone by. There is nothing left of it, not even the rule.
async function smiles(n) {
  await end('worn', ['sen', 'coach']);
  await tell(
    n >= 22
      ? 'She has let it fall, because she was laughing. She wipes her eyes with the back of her hand.'
      : 'It falls. She looks at it as if it had made a joke.',
  );
  await say('coach', 'Who taught you to play like that?', 'coach');
  const v = await pick(
    [
      ['"You did."', 'It is true.', 1],
      ['"A woman I know."', 'It is also true.', 0],
    ],
    ['sen', 'coach'],
  );
  if (v) await say('coach', 'I? No. I never could play.', 'coach');
  await say(
    'coach',
    v
      ? 'She must have been very strict, whoever it was. One can see it in your feet.'
      : 'She must have been very strict. One can see it in your feet.',
    'coach',
  );
  await say('sen', 'She was. She had four rules.');
  await say('coach', 'What were they?', 'coach');
  ui.hush();
  await rest(1200);
  await tell(
    'She really does not know. You look at the white patch. There is nobody left in the world who has to carry it, except you.',
    [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34],
  );
  await say('sen', 'One of them was wrong. She found that out, and it made her very unhappy.');
  await say('coach', 'The poor thing. Did she say that she was sorry?', 'coach');
  await tell(
    'An empty hall, five years ago. She was on her knees, and she was holding on to your sleeves. You said something, because you did not know what to do with your arms.',
    'sen',
  );
  await say('sen', 'Yes. She did.');
  await say('coach', 'And what did they say?', 'coach');
  await say('sen', 'That it was all right.');
  await say('coach', 'Well, then.', 'coach');
  ui.hush();
  await rest(2400);
  await tell(
    'She bends her knees a little. She holds the shuttle out in front of her, by one feather, as it is done.',
    'coach',
  );
  await say('coach', 'Again?', 'coach');
  await tell(
    'You used to say that word in here until they put the lamps out. You had never thought that it was a question.',
    'sen',
  );
  await slow('coach', { eye: s => ({ 4: 'Nobody counts.', 12: 'Nobody is late.' })[s] });
  await end('worn', ['sen', 'coach']);
  await tell(
    'Outside, Dad has turned off the engine, and later the headlights. He has all night. He never once looks at the clock.',
    'coach',
  );
  note(
    'The slow rally',
    'She did not know you, and she did not know the rules any more. "Did she say that she was sorry?" You said that it was all right. This time you knew what.',
  );
  learn('timing', 0.5);
  learn('control', 0.5);
  like('coach', 3);
}

// ================ Perfect
async function key() {
  await put('hall', { sen: [[0, -9.4], 'hold', [0.3, 1.3, 0], { racket: true }] }, TEAM, 'sen');
  await tell('The key is under the mat. The hall is so empty that it answers.');
  if (f().way === 'castle')
    await tell(
      'White walls, one lamp, and a telephone in a locker. You have done this before. They called you Fourteen, and you slept very well.',
      'sen',
    );
  else
    await tell(
      'You put your telephone into locker number nine, and turn the key. It is only for the day. You will look at it after.',
      'sen',
    );
  await tell('You lay four hundred shuttles out in rows of ten.');
  await four();
  note('Four hundred', 'You have the hall to yourself for a week. Your telephone is in a locker.');
}
async function four() {
  const v = await pick([
    ['Four hundred smashes.', 'Until it is not a decision any more.', 'smash'],
    ['Four hundred at the net.', 'Two centimetres above the tape. Then one.', 'control'],
    ['Four hundred to the back.', 'There, and home. There, and home.', 'footwork'],
    ['Four hundred, and look.', 'You hit nothing that you have not seen first.', 'timing'],
  ]);
  learn(v, 0.55, 'practice');
  learn('stamina', 0.25, 'practice');
  await tell(
    {
      smash:
        'At two hundred it hurts, and at three hundred it stops. The last ten go to the same spot. There is a mark on the floor.',
      control:
        'You hang a thread over the tape and play under it. At midnight you take away the net, because you do not need it any more.',
      footwork: 'You draw a line round your own feet in the middle. When you have finished, there is only one line.',
      timing: 'By the end you can read the number on the cork before you hit it. It says 77. They all say 77.',
    }[v],
    'sen',
  );
}
async function clockwork() {
  await put(
    'hall',
    { dmitri: [[0.8, -9.5], 'hold', 'sen', { racket: true }], sen: [[-0.8, -9.5], 'hold', 'dmitri', { racket: true }] },
    TEAM,
    ['sen', 'dmitri'],
  );
  await say('dmitri', 'I do not know that you are here. I have brought my racket by accident.', 'dmitri');
  const r = await play('dmitri', 'practice', {
    target: 15,
    kind: 'national',
    lamp: { r: 13 },
    soft: -0.7,
    eye: moments([
      [(a, b) => a + b === 6, 'Sixty-one shots, that one. He is smiling. He does it with one side of his mouth.'],
      [top(12), ['dmitri', 'You do not hum. You do not swear. It is like playing against a very good clock.']],
    ]),
  });
  await across('dmitri', r.won ? 'hold' : 'worn', r.won ? 'tired' : 'hold', TEAM, 'dmitri');
  await say(
    'dmitri',
    r.won
      ? 'I have nothing to tell you. That has not happened to me before. You do not make mistakes.'
      : 'You made three mistakes. I had to wait two hours for them.',
    'dmitri',
  );
  await say(
    'dmitri',
    'My father was a dentist. He was very good. On his birthday he used to go to the surgery, and polish things.',
    'dmitri',
  );
  await tell('He looks at the rows of ten on the floor.', 'dmitri');
  await say('dmitri', 'I do not know why I say that.', 'dmitri');
  await four();
  note(
    'Eight hundred',
    `You played Dmitri, ${r.score[0]}-${r.score[1]}. "It is like playing against a very good clock."`,
  );
}
async function steps6() {
  const r = await (async () => {
    await put(
      'hall',
      { hill: [[0.8, -9.5], 'talk', 'sen', { racket: true }], sen: [[-0.8, -9.5], 'hold', 'hill', { racket: true }] },
      TEAM,
      'hill',
    );
    await say(
      'hill',
      'Tomas rang me. He said, there is a man in there who needs somebody to talk to, so take a racket. I have to be home for the bath.',
      'hill',
    );
    return play('hill', 'practice', {
      target: 15,
      kind: 'national',
      lamp: { r: 13 },
      soft: -0.5,
      eye: moments([
        [mineAt(6), 'It goes to the same spot. There is a mark there.'],
        [top(11), ['hill', 'Say something, Arai! Say "lucky"! Say ANYTHING!']],
      ]),
    });
  })();
  await across('hill', r.won ? 'hold' : 'worn', r.won ? 'tired' : 'worn', TEAM, ['sen', 'hill']);
  await say(
    'hill',
    r.won
      ? "You are the best that I have ever seen. I wanted to say that to somebody's face once."
      : 'I beat you, and you did not even look annoyed. I would have liked you to look annoyed.',
    'hill',
  );
  await say('hill', 'Come and eat with us. There are fish fingers. She would fall off her chair.', 'hill');
  const go = await pick(
    [
      ['"I have two hundred left."', 'You stay in the hall, by yourself.', 0],
      ['"Save me one."', 'You stay as well. But you say it as if you could come.', 1],
    ],
    ['sen', 'hill'],
  );
  await say('hill', go ? 'I will put it on a plate for you. She will guard it.' : 'Sure. Yes. Of course.', 'hill');
  await open(
    'hall',
    { sen: { x: 0.2, z: -9.2, turn: 0.2, do: 'hold', racket: true, look: [0.3, 1.2, 0] } },
    { ...TEAM, lamp: { x: 0.2, z: -9, r: 5.2, dark: 0.97 }, score: null },
    'sen',
    { near: 1.2 },
  );
  await tell(
    'Two hundred. One hundred. You are hitting them as they are hit in dreams. You have never been this good. Nobody has ever told you what you are supposed to do with your face then.',
  );
  sound.steps(6, 0.6);
  await tell('Footsteps, behind you, in the corridor. Somebody has come.', 'sen');
  move('sen', { turn: -2.2, look: [-6, 1.5, -13] });
  await tell('You turn round, and you are smiling.', 'sen');
  await rest(1100);
  await say('voice', 'We lock at ten, sir.', null);
  await tell('He is a nice man. He asks if you have far to go.', 'sen');
  await put('locker', { coat: ['left', 'study', [0, 0.9, 0.3]] }, { white: true, score: null }, CAM.locker.bench);
  await paper(
    [
      { text: 'THE HOME. Wednesday, 4.10. Missed call.', hand: 'print' },
      {
        text: 'THE HOME. Wednesday, 4.35. "She was asking for the man with the ladder. She was quite clear. No need to ring back, she is asleep now."',
        hand: 'print',
      },
      { text: 'DAD. "It was fish. It is a sort of charcoal now. I have kept you the inside."', hand: 'print' },
      { text: friend() ? 'JO. "Are you alive? Send me a picture of a thumb."' : 'No more messages.', hand: 'print' },
    ],
    { kind: 'phone' },
  );
  await tell(
    'She was quite clear. On Wednesday, for twenty-five minutes, while you were hitting the same spot.',
    'coat',
  );
  await tell(
    'You think: I will ring them after the test. You have already put the telephone away before you hear what word was in that.',
    'coat',
  );
  reckon('5free', 'after');
  learn('smash', 0.3, 'practice');
  note(
    'Sixteen hundred',
    'You heard footsteps, and turned round, happy. It was the man who locks up. On Wednesday Coach had been clear for twenty-five minutes. Your telephone was in the locker.',
  );
}

// ================ Home
async function dinner() {
  await put('street', { priya: ['door', 'hips', 'coat'], coat: ['step', 'hold', 'priya'] }, { night: true }, [
    'priya',
    'coat',
  ]);
  await tell('Priya opens the door. It is your door. She has a tea towel over her shoulder.');
  await say('priya', 'You are late. It has burned already.', 'priya');
  const T = home() ? { mum: { x: 161.35, z: -1.45, turn: -0.35, do: 'cross', look: 'dad' } } : {};
  await open(
    'home',
    {
      coat: atTable(-0.45, { look: 'dad' }),
      dad: atTable(0.45, { look: 'coat' }),
      priya: home()
        ? { x: 159.35, z: -1.35, turn: 0.95, do: 'idle', away: true, look: 'mum' }
        : { x: 161.35, z: -1.45, turn: -0.35, do: 'idle', away: true, look: 'dad' },
      ...T,
    },
    { night: true },
    KITCHEN,
  );
  await tell(
    home()
      ? 'Four plates. The window is open, because of the smoke. Mum looks at the pan as she would look at a bad line call.'
      : 'Four plates. Dad looks at the fourth one, and puts it back in the cupboard. Nobody says anything about the chair by the window. There is a cushion on it, very straight.',
  );
  await say('dad', 'It is a kind of fish. It was a kind of fish.', 'dad');
  await say('coat', 'Why is Priya here?', 'coat');
  await tell('They look at each other. It is a look that has been used before.', ['priya', 'dad']);
  await say('dad', 'It is Monday. On Mondays I drive her.', 'dad');
  await say(
    'priya',
    plays()
      ? 'Early training, on the other side of town. There is no bus. He has done it for four years. He does not put the meter on.'
      : 'To the hospital. For the knee. There is no bus. He has done it for five years. He does not put the meter on.',
    'priya',
  );
  await say('coat', 'You never told me.', 'coat');
  await say('dad', 'I was going to. But there was always a match.', 'dad');
  ui.hush();
  await rest(1200);
  await tell('He has said it quite lightly. He is scraping something black off a fork.', KITCHEN);
  await tell(
    home()
      ? 'In the hall there is a box with your school medals in it. It is open. Two of them are back on the wall. They are hanging where nobody has had to look for the nails.'
      : 'In the hall there is a box with your school medals in it. It is open. Somebody has taken one out, and polished it, and put it back.',
    'coat',
  );
  note('Home', 'Dad has driven Priya every Monday for years. "I was going to tell you. But there was always a match."');
}
async function steps() {
  await put(
    'hall',
    { priya: [[0.7, -9.3], 'shoulder', 'sen', { racket: true }], sen: [[-0.7, -9.4], 'give', 'priya'] },
    { night: true },
    ['sen', 'priya'],
  );
  await tell(
    'The old hall. Two bottles of water. There is a place on this floor where two people once lay on their backs and looked at the lamps.',
  );
  await say('priya', 'You have the face of somebody who has practised a sentence.', 'priya');
  const v = await pick(
    plays()
      ? [
          ['"I should have said it to you first."', 'You told a whole hall about her knee, and not her.', 1],
          ['"I would say it again."', 'It is true as well. It is not what you came for.', 0],
        ]
      : [
          ['"I saw your knee go, and I said that you were fine."', 'You have never said it to her.', 1],
          ['"You asked me to lie."', 'It is true as well. It is not what you came for.', 0],
        ],
    ['sen', 'priya'],
  );
  if (!v)
    (await say('priya', 'I know that. That is not the one that you have practised.', 'priya'),
      await tell('She waits. She has always been able to wait longer than you.', 'priya'));
  if (plays()) {
    await say(
      'sen',
      'There was a corridor. I had four minutes with you, in the corridor, before she asked me. I could have said it there. I let you put your shoes on. And then I said it in front of the man with the folder.',
    );
    await say('sen', 'It was right, and I did it so that I would not have to look at you.');
  } else {
    await say(
      'sen',
      'She asked me if you were all right. I knew that you were not. I said "She is fine." I wanted you to have the scout. And I wanted to win. I have tried to find out which one came first.',
    );
    await say('sen', 'I do not think that I will like it when I find out.');
  }
  await tell('She lets you finish. She drinks half of your water without asking, and gives it back.', ['sen', 'priya']);
  await say('priya', 'I know. I was there.', 'priya');
  ui.hush();
  await rest(1700);
  await say(
    'priya',
    plays()
      ? 'I would have talked you out of it. In the corridor. I was very good at that.'
      : 'I asked you to lie for me. You did. We were seventeen. I have been angry with you for five years, because with me I would have had to live.',
    'priya',
  );
  reckon('5priya', 'now');
  like('priya', 4);
  let r;
  if (plays()) {
    await say(
      'priya',
      'To twenty-one. And if you go easy on the left side, I will put this bottle somewhere.',
      'priya',
    );
    r = await play('priya', 'open', {
      target: 21,
      lamp: { r: 13 },
      soft: 0.2,
      eye: moments([
        [top(7), 'It does not touch the floor. It does not touch the floor. It does not touch the floor.'],
        [top(14), 'She is laughing. You had forgotten that this is what it is for.'],
        [top(18), ['priya', 'My cousin was six then. She is fourteen now, and she would STILL get those!']],
      ]),
    });
    await across('priya', r.won ? 'worn' : 'tired', r.won ? 'tired' : 'worn', { night: true });
    await tell(`${r.score[0]}-${r.score[1]}.`);
    await say(
      'priya',
      r.won
        ? 'Orange. Not the one with bits. You still know where the machine is.'
        : 'HA! Thirty-first in the world! I am telling my grandmother about you. She has asked every year.',
      'priya',
    );
  } else {
    await say('priya', 'Bea! Come over here and be useful. To fifteen. I am in his chair, not in yours.', 'priya');
    r = await play('bea', 'open', {
      target: 15,
      soft: -0.6,
      lamp: { r: 13 },
      eye: moments([
        [top(3), ['priya', 'She will go cross. She goes cross when she is happy.']],
        [mineAt(6), ['priya', 'Do not look at the door. Look at me. Yes. Like that.']],
        [top(10), ['priya', 'Breathe in, and THEN hit it. I have wanted to say that to you for five years.']],
        [mineAt(13), 'She has hit nothing, and run nowhere, and her shirt is wet through.'],
      ]),
    });
    await across('bea', r.won ? 'hold' : 'tired', r.won ? 'tired' : 'worn', { night: true });
    await tell(`${r.score[0]}-${r.score[1]}.`);
    await say('bea', r.won ? 'That is not fair. That was two people.' : 'I beat BOTH of you.', 'bea');
    learn('timing', 0.5);
  }
  await put('hall', { priya: [[0.6, -9.3], 'give', 'sen'], sen: [[-0.6, -9.3], 'worn', 'priya'] }, { night: true }, [
    'sen',
    'priya',
  ]);
  await say('priya', 'Both of us, all the way, or neither. That was a stupid thing to spit on.', 'priya');
  await say('sen', 'Yes.');
  await say(
    'priya',
    plays()
      ? 'Neither did not work. I did not get there, and you did not get there. So I would like to try both.'
      : 'I got all the way. I just did it sitting down. So now you.',
    'priya',
  );
  clasp('priya');
  await tell('She holds out her hand. It is disgusting. So is yours.', ['sen', 'priya']);
  learn('stamina', 0.3);
  note(
    'Priya',
    plays()
      ? 'You said what you should have said in the corridor. "I know. I was there." Then she ran you into the ground.'
      : 'You said what you should have said at seventeen. "I know. I was there." Then she sat down in your chair.',
  );
}
async function evening() {
  await put(
    'hall',
    {
      femi: [[0.9, -9.6], 'talk', 'sen', { racket: true }],
      sen: [[-0.8, -9.3], 'hold', 'femi', { racket: true }],
      owen: [[2.5, -10.6], 'pockets', 'sen'],
      priya: [[-2.5, -10.5], 'cross', 'femi'],
    },
    { crowd: 0.1 },
    ['sen', 'femi'],
  );
  await say(
    'femi',
    'BRO. They said that you were in town, and I said, no, he is never in town, he is a person on a wall!',
    'femi',
  );
  await tell(
    "There are eleven of them. Owen has brought chess and his father. Somebody has brought a pizza, and says that it is from Tuesday, for old times' sake.",
    'owen',
  );
  await say('femi', 'To eleven. The loser carries both bags to the bus.', 'femi');
  const r = await play('femi', 'open', {
    target: 11,
    crowd: 0.15,
    eye: moments([
      [theirsAt(3), 'The whole bench says sorry together.'],
      [
        mineAt(7),
        'You win a point. You forget to look at the door. You only notice because Owen has turned round, to look for you.',
      ],
      [top(9), ['owen', 'Good shot. Good shot. Both of you. Good shot.']],
    ]),
  });
  await across('femi', r.won ? 'idle' : 'worn', r.won ? 'worn' : 'cheer', { crowd: 0.1 }, ['sen', 'femi']);
  await say(
    'femi',
    r.won
      ? 'I will carry them. I like carrying things. Hey. Do you have seats, for the Games? We have a van.'
      : 'Careful with the front pocket. There is soup. Hey. Do you have seats, for the Games? We have a van.',
    'femi',
  );
  await tell(
    'You have never once been asked that. You find that you cannot answer at once, and pretend to look for your bottle.',
    'sen',
  );
  await put(
    'street',
    { dad: ['other', 'cheer', 'coat', { racket: true }], coat: ['me', 'hold', 'dad', { racket: true }] },
    { night: true },
    CAM.street.wide,
  );
  await tell(
    'Midnight, behind the house. The washing line is still there. Dad has found the plastic racket. It is much too small for him, and he still has his work shoes on.',
  );
  await tell('You miss three in a row. It is dark, and you are laughing.', ['dad', 'coat']);
  if (home()) {
    await tell('Above you a window opens.', CAM.street.door);
    await say('mum', 'Elbow.', null);
    await tell(
      'You lift your elbow. The shuttle goes over the roof. When you turn round, she is still there. She has put both arms on the window sill.',
      'coat',
    );
  } else {
    await tell(
      'You lift your elbow, for no reason. The shuttle goes over the roof. You turn round to the window. It is dark. It has a flower pot in it.',
      'coat',
    );
    await say(
      'dad',
      'She rang on Tuesday. She asked if you eat. I said that I had been cooking. She was very worried.~',
      'dad',
    );
  }
  learn('control', 0.3);
  like('femi', 2);
  note(
    'Riverside',
    `${r.won ? 'Femi carries both bags' : 'You carry both bags'}. They have a van. They want to know if you have seats.`,
  );
}

// ================ Sunday: what it was worth, on a court
export async function sunday() {
  await day(
    3,
    'Sunday',
    by({
      rally:
        'The home has rung at seven. You have to run to the telephone. You notice who else you know that does that.',
      perfect: 'Two thousand. You put the shuttles back into their tubes, and every tube is full.',
      home: 'Dad has made sandwiches for the train. They are inside out.',
    }),
  );
  if (f().free === 'rally') {
    await put(
      'care',
      {
        nurse: ['door', 'pockets', 'coat'],
        coat: ['stand', 'pockets', 'nurse'],
        coach: ['coach', 'lap', [-0.9, 1.2, -1.4]],
      },
      {},
      ['nurse', 'coat'],
    );
    await say(
      'nurse',
      'She has slept since Friday night. She ate a little soup, and went on sleeping. The floor has had two nights off.',
      'nurse',
    );
    await say('coat', 'Is that good?', 'coat');
    await say(
      'nurse',
      'It is what I told you. She had that much left, and she did not spend it on Christmas. She spent it on you, in one go.',
      'nurse',
    );
    await tell(
      "Coach's eyes are closed. Her right hand is lying on the blanket. It is holding something that is not there, and it is the right grip.",
      'coach',
    );
    await say('coat', 'I should not have...', 'coat');
    await say('nurse', 'I did not say that. I said that it is spent.', 'nurse');
    if (gone()) {
      move('nurse', { do: 'give' });
      await say('nurse', 'And this was in her coat, in the left pocket. Do you know where she has it from?', 'nurse');
      await tell(
        'It is a brush. It is as hard as wood. There is white paint in it that is thirty-three years old.',
        'coat',
      );
      await tell(
        'You had been with her the whole evening. You had not seen her go anywhere near the store room.',
        'coach',
      );
      w.brush5 = true;
    }
    note(
      'Coach',
      gone()
        ? 'She has slept since Friday. There was a brush in the left pocket of her coat, with old white paint in it.'
        : 'She has slept since Friday. "She had that much left, and she spent it on you, in one go."',
    );
  } else if (f().free === 'home') {
    await open(
      'car',
      {
        dad: inCar('dad', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
        coat: inCar('coat', -0.38, { do: 'lap', look: 'dad' }),
      },
      {},
      CAM.car.both,
    );
    await tell(
      'He drives the long way to the station, past the home. There is a light in a window on the first floor. Somebody is walking up and down behind the curtain: across, and back to the middle, and across.',
    );
    await say('dad', 'I look in on Sundays. She tells me to hurry up.', 'dad');
    await say('coat', 'I should have gone to see her.', 'coat');
    await say('dad', 'There is always next week.', 'dad');
    await tell('He switches on the radio. He has heard it as well.', CAM.car.both);
    reckon('5free', 'after');
  }
  await put(
    'hall',
    {
      mei: [[0.9, -9.4], 'cross', 'sen', { racket: true }],
      sen: [[-0.9, -9.4], 'hold', 'mei', { racket: true }],
      dmitri: [[2.6, -10.8], 'study', 'sen'],
    },
    NATION(0.1),
    'mei',
  );
  await say(
    'mei',
    by({
      rally:
        'You have not trained. I can see it from here. But something has happened to your shoulders. They have come down.',
      perfect: 'You have been in here all week. I drove past at night. There was one lamp. I nearly came in.',
      home: 'You have eaten. You have a face. I am not used to you with a face.',
    }),
    'mei',
  );
  if (f().free === 'perfect') await say('sen', 'Why did you not?');
  if (f().free === 'perfect') await say('mei', 'You looked busy.', 'mei');
  const r = await play('mei', 'cup.test', {
    target: 15,
    crowd: 0.1,
    kind: 'national',
    soft: by({ rally: 0.5, perfect: 0.5, home: 0.3 }),
    corner: f().free === 'home' ? 0.15 : 0,
    eye: moments([
      [
        mineAt(4),
        by({
          rally: 'You hear yourself count under your breath. It is not points. Corner, middle.',
          perfect: 'It goes to the spot. You did not even decide it.',
          home: 'You are out of breath already. It was the pizza from Tuesday.',
        }),
      ],
      [
        top(8),
        by({
          rally: 'You could hurry. You find that you have time.',
          perfect: 'You do not miss. Dmitri has stopped writing. He has nothing to write.',
          home: 'Priya is standing in the door, with her thumbs up, and is shouting at the wrong moment.',
        }),
      ],
      [
        mineAt(12),
        by({
          rally: ['mei', 'Who have you been playing with? It is as if you were listening to something.'],
          perfect: ['mei', 'That is horrible. That is perfect. Where are you?'],
          home: ['mei', 'You smiled. I have eight years of film of you, and there are four smiles.'],
        }),
      ],
    ]),
  });
  await result(
    'mei',
    r,
    by({
      rally: 'You did not play better. You played as if nobody could take it away from you.',
      perfect: 'I have nothing to say against any of that. I would not like to have it.',
      home: 'You were slower, and I still lost. I shall have to think about that in the car.',
    }),
    by({
      rally: 'Your legs are a week behind you. I would keep the rest.',
      perfect: 'You made no mistakes. I had to be better than no mistakes. That is new.',
      home: 'You were too slow on the left. It is your own fault. I hope that it was good.',
    }),
    NATION(0.1),
  );
  await closer('mei', ['sen', 'mei']);
  await put(
    'hall',
    {
      dmitri: [[0.8, -9.9], 'idle', 'sen', { away: true }],
      sen: [[-0.8, -9.6], 'worn', 'dmitri', { racket: true }],
    },
    { ...NATION(0.1), score: null, hold: { book: 'dmitri' } },
    ['sen', 'dmitri'],
  );
  await say(
    'dmitri',
    by({
      rally: 'So. I do not know where you were. Go there again some time.',
      perfect: 'So. In my whole life I have not seen anybody so ready.',
      home: 'So. You are not ready. You look well.',
    }),
    'dmitri',
  );
  if (f().free === 'perfect')
    await tell(
      'He closes his book. He does not look pleased. He looks like somebody who has polished something on a birthday.',
      'dmitri',
    );
  await missed();
  note(
    'The test',
    `${r.won ? 'You beat Mei Lin' : 'You lost to Mei Lin'}, ${r.score[0]}-${r.score[1]}. ${by({ rally: 'Your legs were a week behind. The rest of you was not.', perfect: 'You did not make a mistake. "Where are you?"', home: 'You were slow, and she says that you smiled.' })}`,
  );
}
// The edge of the two that you did not choose
async function missed() {
  await put('hotel', { coat: ['bed', 'study', [0, 0.9, 0.4]] }, { night: true }, CAM.hotel.wide);
  const out = {
    rally:
      'There is a message from Bea Tran. "Coach was at the hall on Friday. By herself, in a nightdress, in front of the locked door. She was early, she said. We took her home."',
    perfect:
      'There is a message from Tomas. "All week I put the key under the mat. All week it was there in the morning. I am proud of you. Do not tell Dmitri."',
    home: 'There is a photo from Dad. A table, four plates, and something black in the middle. "We waited a little," it says. "It did not get better."',
  };
  for (const k of ['perfect', 'home', 'rally']) if (k !== f().free) await tell(out[k], 'coat');
  (w.passed ??= {})[`free5${f().free}`] = {
    rally: 'four plates, and something black',
    perfect: 'an old woman in front of a locked door',
    home: 'an old woman in front of a locked door',
  }[f().free];
  (w.edges ??= []).push(`free5${f().free}`);
}
export const three = {
  name: 'One free week',
  rest: 'Sunday night',
  days: [
    ['Monday', monday],
    ['Wednesday', wednesday],
    ['Friday', friday],
    ['Sunday', sunday],
  ],
  next: () =>
    `Next week: the Concord Games. Three matches in the group. Win two, and you are through. It is two hours by car from Riverside. ${coach()}`,
};
const coach = () =>
  by({
    rally: 'There is a brush in your bag, as hard as wood.',
    perfect: 'You have never been so good. You have nobody to tell.',
    home: 'There is a van.',
  });
