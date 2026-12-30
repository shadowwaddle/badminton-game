// Senior year, week four: fine. A knee slides sideways, and two people see it.
import {
  w,
  say,
  tell,
  day,
  hold,
  move,
  inCar,
  ahead,
  board,
  ui,
  sound,
  sfx,
  pick,
  rest,
  clock,
  paper,
  atTable,
  hall,
} from './kit.js';
import { play, learn, like, note, clue, knows, reckon, did } from './year.js';
import { evening } from './ch2.free.js';
import { spot, CAM } from './places.names.js';
import { scene, to, pair, beats, notices, score, spoken, hush, word, KITCHEN, F } from './ch2.kit.js';

const now = () => F().place === 'now';
// ---- Monday: it touches the floor
export async function monday() {
  await day(
    0,
    'Monday',
    'March. The last eight teams in the State. Quarter-final on Wednesday, semi-final on Saturday, and the final in June, for whoever is left.',
  );
  board();
  await pair('priya', {}, { do: 'hold', racket: true, grim: !now() }, {}, ['sen', 'priya']);
  if (now()) await say('priya', 'To eleven. And do not look at me like that. I slept badly.', 'priya');
  else
    (await say('priya', 'Coach says that I have to play with you.', 'priya'),
      await tell('It is the longest sentence that you have had from her since November.', ['sen', 'priya']));
  let floor = 0;
  const r = await play('priya', 'practice', {
    target: 11,
    soft: 0.6,
    skipped: [8, 11],
    said: { mine: ['There.', 'Next.', '...'], theirs: ['Out.', '...', 'Next one.', '...'] },
    eye: (s, won) => {
      if (!won) return null;
      floor++;
      if (floor === 2) return 'It drops on her left, quite close to her. She looks at it. She does not go.';
      if (floor === 4)
        return 'On her left again. It touches the floor. In three years you have never heard that sound on her side.';
      return null;
    },
  });
  await pair('priya', { do: 'hold' }, { do: 'post', racket: true }, {}, 'priya');
  await tell(`${score(r)}. She is standing with one hand on the post, as if the post needed it.`);
  await say('sen', 'You let two of them drop.');
  await say('priya', 'They were out.', 'priya');
  await tell('They were not out. She was the one who taught you where the line is.', ['sen', 'priya']);
  await changing();
  await evening({ slots: 1, court: ['zofia', 'luca', 'daniel'] });
}
async function changing() {
  await scene(
    'locker',
    {
      priya: spot('locker', 'right', { do: 'lap', look: 'sen', away: true }),
      sen: now()
        ? spot('locker', 'left', { do: 'lap', look: 'priya' })
        : spot('locker', 'me', { do: 'pockets', look: 'priya' }),
    },
    { score: 'tense' },
    now() ? CAM.locker.bench : CAM.locker.wide,
  );
  if (now()) {
    await say('priya', 'Shut the door. It is your turn to carry something.', 'priya');
    await tell(
      'She has rolled up the leg of her trousers. The left knee looks like a knee. She puts your hand on it, flat, and bends it.',
      ['sen', 'priya'],
    );
    await tell('Something moves in there that should not move. It moves to the side, as a drawer does.', 'sen');
    await say(
      'priya',
      'It has always hurt. This is new. Since January. It only does it when I am tired. Or when I land. Or on stairs.',
      'priya',
    );
    await say(
      'priya',
      "I am going to a doctor. Monday, nine o'clock. My grandmother has it on the fridge. So. Wednesday, Saturday, and then the doctor.",
      'priya',
    );
    await say(
      'priya',
      'You told me yours, so I am telling you mine. But you do not say it to anybody. That is the price.',
      'priya',
    );
  } else {
    hold('peas', [0.47, 0.67, -0.2, -0.35, 1.45]);
    await tell(
      'You have only come for your bottle. She is sitting on the bench with her trouser leg rolled up and a bag of frozen peas on her left knee. She puts her jacket over it. She is too late.',
      CAM.locker.wide,
    );
    await say('priya', 'It is fine.', 'priya');
    await say('sen', 'Since when?');
    await say('priya', 'Ask me after.', 'priya');
    await tell('She has thought about that sentence for a long time. It fits very well.', ['sen', 'priya']);
    await say(
      'priya',
      'There is a doctor. Monday at nine. After Saturday. So now you know something, and I would like to see what you do with it.',
      'priya',
    );
  }
  // three years ago he saw it for the first time
  if (w.knee)
    await say(
      'priya',
      {
        tell: 'When we were fourteen you wanted to run to Coach with it. I was so angry. You did not do it, in the end.',
        quiet: 'When we were fourteen you promised me not to tell anybody. It was only in the mornings then.',
        ice: 'You brought me peas, the first time. We were fourteen. You did not say one word. I have bought peas ever since.',
      }[w.knee],
      'priya',
    );
  const v = await pick(
    [
      ['"You have to tell Coach."', 'She will not like that. She may stop telling you things.', 'now'],
      ['"Monday at nine."', 'It is only a week. She has to play twice in it.', 'after'],
    ],
    ['sen', 'priya'],
  );
  w.knewknee = v;
  if (v === 'now') {
    await say(
      'priya',
      now()
        ? 'And Coach writes it down, and forgets it, and tells Lindgren that a girl called Lena has a knee. No. Thank you.'
        : 'YOU are telling ME that I have to say things?',
      'priya',
    );
    await tell(
      now()
        ? 'It is not a bad argument. You wish that it were.'
        : 'You have nothing to say to that. She can hear that you have nothing to say to it.',
      'sen',
    );
  } else
    await tell(
      now()
        ? 'She lets out her breath. You had not noticed that she was holding it.'
        : 'She nods. She looks almost disappointed.',
      'priya',
    );
  note(
    'Priya',
    now()
      ? 'Her left knee slides to the side, like a drawer. She showed it to you. Doctor: Monday at nine. After Saturday.'
      : 'You saw the peas on her knee. "It is fine. Ask me after."',
  );
}

// ---- Wednesday: the baker's daughter
export async function wednesday() {
  await day(
    1,
    'Wednesday',
    'The quarter-final, at home, against Millbrook. It is played once. All of Millbrook smells of bread.',
  );
  await scene(
    'hall',
    {
      petra: { x: 0.8, z: -9.5, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'petra' },
    },
    { crowd: 0.5, score: 'tense' },
    ['sen', 'petra'],
  );
  await say(
    'petra',
    met2('petra')
      ? 'You again. You were in such a hurry last time.'
      : 'I saw you in November. You run a lot. Does it help?',
    'petra',
  );
  let long = 0;
  const r = await play('petra', 'tie', {
    target: 15,
    soft: 0.25,
    crowd: 0.55,
    skipped: [12, 15],
    eye: notices(
      {
        hold: ['petra', 'Oh. You have learned to wait. Who has time for that at your age?'],
        dive: ['priya', 'ARM FIRST! YES!'],
      },
      beats({
        6: 'She shuts her eyes, and opens them, and serves. You find that you are breathing when she breathes.',
        12: 'In the corner of your eye Priya is warming up. She is only warming up one side.',
      }),
    ),
  });
  await scene(
    'hall',
    {
      petra: { x: 0.8, z: -9.5, do: r.won ? 'worn' : 'idle', look: 'sen', racket: true },
      sen: { x: -0.8, z: -9.5, do: r.won ? 'worn' : 'tired', racket: true, look: 'petra' },
    },
    { crowd: 0.5 },
    ['sen', 'petra'],
  );
  await tell(`${score(r)}.`);
  await say(
    'petra',
    r.won
      ? 'I am going home. The dough does not care who has won.'
      : 'You see? You can come and work for us. We start at three.',
    'petra',
  );
  await tell(
    'She wins hers, Priya does, quickly, in fourteen minutes. She never lets it get long. You are the only one who knows why.',
    'sen',
  );
  await tell('Then it is two all, and the last one on court is Femi.', 'sen');
  const us = 3;
  w.ties.push({ week: 4, who: 'Millbrook', us, them: 2, mine: r.won });
  sfx.crowd('won', 0.7, true);
  await scene(
    'hall',
    {
      femi: { x: 0.5, z: -9.5, do: 'cheer', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.6, do: 'worn', look: 'femi' },
      luca: { x: 0, z: -11.2, do: 'cheer', look: 'femi' },
      bea: { x: -2.2, z: -10.4, do: 'cheer', look: 'femi' },
    },
    { crowd: 0.6 },
    'femi',
  );
  await tell('Fifteen-thirteen. His last smash goes so deep into the floor that they have to look for the cork.');
  await say(
    'femi',
    'Sorry! SORRY! Bro! One more! One more on Saturday, and then it is a State final! I will be in a STATE FINAL!',
    'femi',
  );
  await tell(
    'He says sorry to the girl from Millbrook, and to the umpire, and to the shuttle. He is crying. He does not say sorry for that.',
    'femi',
  );
  note(
    'Millbrook',
    `Three-two. You ${r.won ? 'won' : 'lost'} yours, ${score(r)}. Femi won the last one. One more, and he is in a State final.`,
  );
}
const met2 = id => w.record.some(r => r.id === id && r.ch === 2);

// ---- Friday: who plays last
export async function friday() {
  await day(
    2,
    'Friday',
    'Tomorrow. Everybody is being very careful with everybody else, like people who are carrying a wardrobe down the stairs.',
  );
  await evening({ court: ['owen', 'femi', 'carmen'] });
  await scene(
    'office',
    {
      coach: spot('office', 'desk', { do: 'study', look: 'sen' }),
      sen: spot('office', 'me', { do: 'pockets', look: 'coach' }),
      priya: spot('office', 'door', { do: 'cross', look: 'coach' }),
    },
    { night: true, score: 'tense' },
    CAM.office.wide,
  );
  await say('coach', 'Moretti, Kowal, Arai, Adeyemi. Nair plays last. She likes it when it is loud.', 'coach');
  await tell(
    'All of the names are right. She is wide awake tonight. She takes her glasses off, and looks from one of you to the other.',
    'coach',
  );
  if (w.graph)
    await tell(
      {
        coach:
          "On the wall behind her hangs Daniel's graph. She has gone on with it herself, every month, with a ruler. She does not cheat.",
        me: "In your bag there is still a piece of paper, folded, with Coach's wrong names on it. You have shown it to nobody. It would be out of date by now.",
        stop: 'Daniel has stopped counting her wrong names. He told you so in January. He also told you the number.',
      }[w.graph],
      w.graph === 'me' ? 'sen' : 'coach',
    );
  await say('coach', 'Is there something that I ought to know?', 'coach');
  await tell('Behind you Priya has stopped breathing.', ['sen', 'coach']);
  const v = await pick(
    [
      ['"Ask Priya."', 'She is standing right there.', 1],
      ['"No, Coach."', 'It is until Monday. It is two more days.', 0],
    ],
    ['sen', 'coach'],
  );
  w.asked2 = !!v;
  if (v) {
    await say('coach', 'Nair?', 'coach');
    await say('priya', 'I am wonderful, Coach.', 'priya');
    await tell(
      `She says it beautifully. If you had not ${now() ? 'had your hand on that knee' : 'seen the peas'}, you would believe it.`,
      'priya',
    );
  } else await tell('It is a very short sentence. Priya breathes out.', 'priya');
  await say('coach', 'Good. Then sleep.', 'coach');
}

// ---- Saturday: the semi-final of the State
const HALL = { crowd: 0.85, bare: true, kind: 'national' };
export async function saturday() {
  await day(
    3,
    'Saturday',
    'The eighth of March. The semi-final of the teams, Riverside against Quayside. A real arena, three thousand seats, and somebody is sitting in most of them.',
  );
  w.tired = Math.min(1, w.tired);
  await scene(
    'hall',
    {
      sam: { x: 0.85, z: -9.4, do: 'talk', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'sam' },
    },
    { ...HALL, score: 'arena' },
    ['sen', 'sam'],
  );
  await say(
    'sam',
    'You see the whole block on the left? That is my street. That is the lady from the laundry. She has closed the laundry.',
    'sam',
  );
  await say('sen', 'I have somebody in the car park.');
  await tell(
    'He looks at you to see if it is a joke. Then he turns round, and points at you, and says something to his street, and they clap for you. All of them.',
    'sam',
  );
  const r = await play('sam', 'tie', {
    target: 21,
    soft: 0.25,
    kind: 'national',
    crowd: 0.85,
    skipped: [17, 21],
    eye: notices(
      { hold: ['sam', 'You are a LIAR! I love it!'], dive: 'The whole street goes "oh". They like that here.' },
      beats({
        4: 'He sings while he runs. Three thousand people hum along, and nobody notices that he plays his best ones on the last note.',
        16: 'His street has gone quiet. The lady from the laundry has both hands over her eyes.',
      }),
    ),
    half: async s => {
      await scene(
        'hall',
        {
          priya: { x: 1.2, z: -10.6, do: 'post', racket: true, look: [-1, 1.2, -8] },
          sen: { x: -1.3, z: -9.2, do: 'worn', racket: true, look: 'priya' },
        },
        HALL,
        [-0.4, 1.5, -6.2, 0.4, 1.2, -11, 38],
      );
      await tell(
        `${spoken(s)}. You drink. Over the edge of the bottle you see Priya, behind the boards. She jumps, and lands on both feet, and puts her hand on the wall.`,
      );
      await tell('She jumps again. This time she lands on the right one.');
      to('priya', 'sen', { do: 'hold' });
      await tell('Then she sees you, and puts up her thumb.', 'priya');
    },
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.8, r.won);
  await scene(
    'hall',
    {
      sam: { x: 0.8, z: -9.4, do: r.won ? 'tired' : 'cheer', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: r.won ? 'worn' : 'tired', racket: true, look: 'sam' },
    },
    HALL,
    ['sen', 'sam'],
  );
  await tell(`${score(r)}.`);
  await say(
    'sam',
    r.won
      ? 'They are still clapping! I lost, and they are still clapping! Is that not great?'
      : 'Tell yours in the car park that you were good. Tell them that I said so.',
    'sam',
  );
  move('sam', { do: 'hold' });
  await tell(
    r.won
      ? 'Luca loses his. Zofia wins hers, and does not smile. Femi has two points for it, and hits them both into the net, and says sorry to all of you, one after the other.'
      : 'Luca wins his, and shouts. Zofia wins hers, and does not. Femi has two points for it, and hits them both into the net, and says sorry to all of you, one after the other.',
    'sen',
  );
  await tell('Two all.', 'sen');
  await knee(r);
}
// Four minutes.
async function knee(mine) {
  await ui.curtain(true);
  await scene(
    'corridor',
    {
      priya: spot('corridor', 'nico', { do: 'lap', look: [0.75, 0.2, -0.4] }),
      sen: spot('corridor', 'standme', { do: 'pockets', look: 'priya', turn: 1.3 }),
    },
    { score: 'tense', banner: ['STATE', 'SEMI-FINAL'] },
    CAM.corridor.wide,
  );
  clock.start(4);
  await tell(
    'Four minutes until the last match. She is putting on her shoes. Through the double doors you can hear three thousand people being loud.',
  );
  await scene(
    'corridor',
    {
      priya: { x: 0.35, z: -1.3, do: 'shoulder', racket: true, look: [-0.2, 1.3, 2], turn: -0.1 },
      sen: spot('corridor', 'standme', { do: 'pockets', look: 'priya', turn: 2.3 }),
    },
    { score: 'tense' },
    CAM.corridor.wide,
  );
  await tell('She gets up. She does what she always does: two quick steps, a small jump, one long step to the left.');
  sound.snap?.(0.25);
  await tell('The knee slides. It is only as far as a finger is wide. Her face does not move at all.', 'priya');
  to('priya', 'sen', { do: 'hold' });
  await tell('Then she sees that you have seen it.', ['sen', 'priya']);
  await say('priya', 'One more match. Please.', 'priya');
  if (now())
    await say(
      'priya',
      'I know what you are going to say. Say it on Monday. At nine. I will hold your hand while you say it.',
      'priya',
    );
  else await say('priya', 'You owe me one, Sen. You know that you do. You owe me exactly one.', 'priya');
  await say(
    'priya',
    'Lindgren is up there. My grandmother is up there, she has a flag. Femi has nearly been sick. It has to hold for eleven points. It only has to hold.',
    'priya',
  );
  await scene(
    'hall',
    {
      coach: { x: 0.2, z: -10.4, do: 'behind', look: 'sen' },
      priya: { x: 1.4, z: -9.9, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -1.2, z: -9.3, do: 'pockets', look: 'coach' },
      femi: { x: 2.8, z: -10.8, do: 'pray', look: 'priya' },
      umpire: { x: -2.6, z: -10.8, do: 'study', look: 'coach' },
    },
    { ...HALL, score: null, hold: { paper: 'umpire' } },
    [0.1, 1.55, -5.6, 0, 1.2, -11, 44],
  );
  await tell(
    'A man from the federation is standing at the net with a folder. He wants to write down a name. In the fourth row there is another folder. It is grey, and it is open.',
  );
  await say('coach', 'She is walking oddly. Is she all right?', 'coach');
  await tell('She is not asking Priya. She is asking you.', ['sen', 'coach']);
  await tell(
    w.asked2
      ? 'Yesterday you could still say: ask Priya. Today Priya is looking at you.'
      : 'Yesterday it was "No, Coach", and there was a night in between. Today there is a pen.',
    'sen',
  );
  const v = await pick(
    [
      [
        '"No. Her knee slides."',
        'Then she does not play, and Riverside is out. She has asked you not to. She may never forgive you.',
        'spoke',
      ],
      ['"She is fine."', 'Then she plays. It is what she has asked you for. You have seen that knee.', 'silent'],
    ],
    ['sen', 'priya'],
  );
  clock.stop();
  F().knee = v === 'spoke' ? 'spoke' : 'silent';
  reckon('2knee', v === 'spoke' ? 'now' : 'never');
  if (v === 'spoke') await spoke(mine);
  else await silent(mine);
}
async function spoke(mine) {
  await say('sen', 'No.', 'sen');
  await say('sen', 'It slides. Her left knee. She cannot play.', 'sen');
  await hush(1800);
  await tell(
    "Coach looks at Priya. She looks at the knee, for as long as it takes to read a line. Then she holds out her hand for the man's pen, and does it herself.",
    'coach',
  );
  await tell('It is a very straight line. You have not seen her write anything so firmly for a year.', 'coach');
  sound.low?.();
  await tell(
    'Quayside three, Riverside two. Somebody says it into a microphone. The people do not understand it. Then they do, and they whistle.',
    [0.1, 1.55, -5.6, 0, 1.2, -11, 44],
  );
  await tell('In the fourth row the grey folder closes. It is eleven metres away. You can hear it.', 'priya');
  await scene(
    'hall',
    {
      priya: { x: 0.65, z: -9.4, do: 'hold', racket: true, grim: true, look: 'sen' },
      sen: { x: -0.65, z: -9.5, do: 'pockets', look: 'priya' },
    },
    { ...HALL, crowd: 0.6, score: null },
    'priya',
  );
  await say(
    'priya',
    now() ? 'I put your hand on it. I put your HAND on it, Sen.' : 'So THIS is one that you can say at once.',
    'priya',
  );
  await say('sen', 'It would have gone.');
  await say(
    'priya',
    w.knewknee === 'after'
      ? 'You said it yourself. "Monday at nine." That was OUR plan, and it was two days away.'
      : 'You told me to go to Coach. I said no. It was my no, and you have taken it away from me.',
    'priya',
  );
  await say('priya', 'It is mine. It is mine to break.', 'priya');
  await say(
    'priya',
    'You were scared that we would both go. That she would take us both. And then you would have had me next to you for the rest of your life, and I am better than you.',
    'priya',
    { near: 0.9 },
  );
  await tell('It is not true. For one second you look if it is true.', 'sen', { near: 0.9 });
  await tell('She sees you look.', 'priya', { near: 0.9 });
  await say('priya', 'There.', 'priya');
  to('priya', [-6, 1.2, -9], { do: 'hold', turn: -1.3 });
  await tell(
    'She walks to the door. She walks quite straight. She does it for eleven metres, in front of three thousand people, and you know what every one of them costs.',
    [2.6, 1.5, -6.6, -0.2, 1.1, -10, 42],
  );
  like('priya', -4);
  await scene(
    'hall',
    {
      femi: { x: 0.6, z: -9.6, do: 'knees', look: [0.4, 0.1, -9] },
      sen: { x: -0.8, z: -9.7, do: 'pockets', look: 'femi' },
    },
    { ...HALL, crowd: 0.05, night: true, score: null },
    ['sen', 'femi'],
  );
  await tell('Later the arena is empty. Femi is on his knees in the middle of it, and looks at the floor.');
  await say('femi', 'Was it bad, bro?', 'femi');
  await say('sen', 'It slid.');
  await say('femi', 'Then okay.', 'femi');
  await tell('He knocks on the wood, twice, and listens.', 'femi');
  await say('femi', 'I would have liked it, though. It is such a good floor.', 'femi');
  like('femi', -1);
  w.ties.push({ week: 4, who: 'Quayside', us: 2, them: 3, mine: mine.won });
  note(
    'The semi-final',
    `Two all. "Is she all right?" You said: "No." Quayside three, Riverside two. Priya: "It is mine to break."`,
  );
}
async function silent(mine) {
  await say('sen', 'She is fine.', 'sen');
  await tell('Coach nods. The man writes down a name. It was as easy as that.', 'coach');
  await tell(
    'Priya touches your sleeve on her way past. "Thank you," she says. Nobody has ever thanked you for anything worse.',
    ['sen', 'priya'],
  );
  // she plays, and he watches
  await scene(
    'hall',
    {
      sen: { x: -2.7, z: -10.4, do: 'cross', look: [1, 1, -4], turn: 0.5 },
      femi: { x: -3.7, z: -10.8, do: 'pray', look: [1, 1, -4], turn: 0.5 },
      coach: { x: -1.6, z: -10.9, do: 'behind', look: [1, 1, -4], turn: 0.35 },
      jo: { x: -4.6, z: -10.5, do: 'film', look: [1, 1, -4], turn: 0.7 },
    },
    { ...HALL, score: 'tense', hold: { phone: 'jo' } },
    [-1.6, 1.5, -6.6, -2.8, 1.2, -11, 42],
  );
  await tell(
    'She plays as she has never played. She does not go to the left. She makes them come to her right, by pure will, and you are the only one who sees it. Jo has the camera on you, and not on the match.',
  );
  await tell('Four-two. Six all. Nine-seven. Femi is praying to several gods. He says that it is safer.~', 'femi');
  await tell('Nine all. Ten-nine.', 'sen');
  await tell('The last one goes to her left.', 'sen', { near: 0.9 });
  ui.hush();
  await rest(700);
  sound.snap(0.8);
  await rest(1500);
  await tell('It is not loud. It is as if somebody had stepped on a plastic cup.', 'sen', { near: 0.9 });
  await tell(
    'She is sitting on the floor. Her arm is still up. The shuttle goes over the net, slowly, off the frame of her racket, and it lands where nobody is.',
    'sen',
    { near: 0.9 },
  );
  sfx.crowd('won', 1, true);
  await scene(
    'hall',
    {
      priya: { x: 0.9, z: -8.6, do: 'knees', look: 'sen' },
      sen: { x: -1.5, z: -10.6, do: 'pockets', look: 'priya' },
      femi: { x: -2.9, z: -10.9, do: 'cheer', look: 'priya' },
      luca: { x: 2.7, z: -10.9, do: 'cheer', look: 'priya' },
      carmen: { x: 3.6, z: -11.2, do: 'cheer', look: 'priya' },
    },
    { ...HALL, crowd: 1, score: null },
    [1.8, 1.5, -5.2, -0.3, 1.0, -10.4, 44],
  );
  await tell(
    'Eleven-nine. Three thousand people jump up. Riverside is in the State final. Everybody whom you know is jumping.',
  );
  await tell('She is not looking at them. She has not screamed. She is looking at you.', 'priya');
  await hush(1800);
  await ui.curtain(true);
  await scene(
    'hospital',
    {
      priya: spot('hospital', 'left', { do: 'lap', look: [0.2, 0.6, -0.5] }),
      sen: spot('hospital', 'right', { do: 'head', look: [0.3, 0.2, -0.4] }),
    },
    {
      night: true,
      score: null,
      hold: {
        splint: [-0.7, 0.27, -0.6, 0],
        crutches: [-1.18, 0, -1.35, 1.57],
        flag: [-0.2, 0.02, -0.9, 0.4, -1.57],
      },
    },
    CAM.hospital.wide,
  );
  await tell(
    'A corridor. She has a leg in a splint, and two crutches that somebody has set for a taller person. She has been sitting there for ten minutes, and has not said anything.',
  );
  await say(
    'priya',
    'It has gone right through. He showed me on a skeleton. He says that I will be able to walk. He said it as if it were good news.',
    'priya',
  );
  await say('sen', 'Priya.');
  await say(
    'priya',
    'Lindgren went at ten-nine. My grandmother saw her. She went before the shuttle was down. She can hear a thing like that.',
    'priya',
  );
  await tell('Behind the door somebody is laughing about something quite different.', CAM.hospital.wide);
  await say(
    'priya',
    w.knewknee === 'now'
      ? 'On Monday you said that I have to tell Coach. And then she asks YOU, and you say that I am fine.'
      : 'Monday at nine, you said. It is only a week, you said.',
    'priya',
  );
  await say('priya', 'I asked you. I know that I asked you.', 'priya');
  await say('priya', 'You were supposed to say no.', 'priya', { near: 0.9 });
  await hush(1600);
  await tell(
    'On the floor in front of her lies the flag. It says NAIR on one side. On the other side it says SEN.',
    'priya',
  );
  like('priya', -3);
  w.ties.push({ week: 4, who: 'Quayside', us: 3, them: 2, mine: mine.won });
  note(
    'The semi-final',
    'Two all. "Is she all right?" "She is fine," you said. She won it, eleven-nine, sitting on the floor. "You were supposed to say no."',
  );
}

// ---- Sunday, the ninth of March
export async function sunday() {
  await day(4, 'Sunday', 'The ninth of March.');
  if (F().table === 'towel' || w.truth.mum === 'now') await grave();
  else await earth();
}
// close to the stone, with the hill behind them
const G = {
  two: [0.3, 1.4, 2.3, 0.08, 0.85, -0.9, 36],
  mum: [-0.1, 1.25, 1.5, -0.4, 0.85, -0.95, 34],
  coat: [0.95, 1.5, 1.7, 0.6, 1.25, -0.75, 32],
};
async function grave() {
  await scene(
    'home',
    { mum: { x: 159.75, z: -1.1, do: 'idle', look: 'coat' }, coat: atTable(0.45, { look: 'mum' }) },
    { day: true, score: null, hold: { sandwich: [160.1, 0.82, 0.45, 0.3] } },
    KITCHEN,
  );
  await tell(
    'She is wearing her good coat. There are two sandwiches on the table. You have both been awake for a long time, in different rooms.',
  );
  await say('mum', 'I go somewhere today. You can come. You do not have to.', 'mum');
  await ui.curtain(true);
  await scene(
    'grave',
    {
      mum: spot('grave', 'mum', { do: 'knees', look: [0, 0.4, -1.6], turn: 2.6 }),
      coat: spot('grave', 'me', { do: 'pockets', look: [0, 0.4, -1.6], turn: -2.3 }),
      dad: { x: -2.3, z: -4.6, do: 'behind', look: 'mum', turn: 0.4 },
    },
    { score: 'grief' },
    CAM.grave.wide,
  );
  await tell(
    'A hill above the town. Dad has driven you, and has stayed at the gate, with his cap in his hand. He never comes any further. He says that it is not his place.',
  );
  await tell(
    'A plain stone. She kneels down and begins to pull out what is growing there. She does it well. She has had practice.',
    CAM.grave.wide,
  );
  await scene(
    'grave',
    {
      mum: spot('grave', 'mum', { do: 'knees', look: [0, 0.4, -1.6], turn: 2.6 }),
      coat: spot('grave', 'me', { do: 'pockets', look: [0, 0.4, -1.6], turn: -2.3 }),
    },
    { score: 'grief' },
    CAM.grave.stone,
  );
  await tell(
    'HARU ITO. That is your grandmother. Under the name there are two dates. The second one is the ninth of March, twenty-eight years ago.',
  );
  await scene(
    'grave',
    {
      mum: spot('grave', 'mum', { do: 'knees', look: [0, 0.4, -1.6], turn: 1.6 }),
      coat: spot('grave', 'me', { do: 'pockets', look: 'mum' }),
    },
    { score: null },
    G.two,
  );
  if (knows('date'))
    await say(
      'coat',
      did('2calendar')
        ? 'I saw the ring on the calendar. I did not dare to ask.'
        : 'I read it in an old newspaper. I did not dare to ask.',
      G.coat,
    );
  await say('coat', 'It is the same day. As the final.', G.coat);
  await tell('She goes on pulling out weeds. There are none left. She pulls out grass.', G.mum);
  await hush(2000);
  await say('mum', 'Twenty minutes.', G.mum);
  await say('mum', 'I missed her by twenty minutes.', G.mum, { near: 0.9 });
  clue('date', 'It is on the stone. The ninth of March, the day of the final.');
  clue('twenty', 'Mum said it, on her knees, with grass in her hand.');
  F().grave = true;
  const v = await pick(
    [
      ['(Kneel down next to her.)', 'The grass is wet.', 'kneel'],
      ['"Who told you?"', 'Somebody must have come into the hall.', 'who'],
      ['(Say nothing.)', 'She has said more than she has ever said.', 'quiet'],
    ],
    G.two,
  );
  w.bygrave = v;
  if (v === 'kneel') {
    to('coat', 'mum', { do: 'knees', x: 0.35, z: -0.85 });
    await tell(
      'You kneel down and pull out some grass as well. She shows you which. It is the same hand that once put your thumb flat on the wide side.',
      G.two,
    );
  } else if (v === 'who') {
    await tell(
      'She looks down the hill to the gate. It is only a moment. A man with a cap is standing there, and is reading the opening hours.',
      G.mum,
    );
    await say('mum', 'Somebody who was very late as well.', G.mum);
  } else await tell('The wind has got under her collar. You could put it straight. You put it straight.', G.two);
  await say('mum', 'What about your friend?', G.mum);
  if (F().knee === 'spoke') {
    await say('coat', 'She does not talk to me any more. I said it in front of everybody.', G.coat);
    await say('mum', 'And the knee?', G.mum);
    await say('coat', 'It is still there.', G.coat);
    await say('mum', 'Then she has something to stand on, while she hates you.', G.mum);
  } else {
    await say('coat', 'It is broken. I knew it. They asked me, and I said that she was fine.', G.coat);
    await tell('Her hands stop.', G.mum);
    await say('mum', 'You knew it before?', G.mum);
    await say('coat', 'Yes.', G.coat);
    await say('mum', 'Then go to her. Today. Do not wait until you know what to say.', G.mum);
  }
  hold('sandwich', [0.3, 0.1, -1.56, 0.3]);
  await tell(
    'She unwraps one sandwich for you. She puts the second one on the stone. "She never ate anything in the morning either," she says.',
    CAM.grave.stone,
  );
  like('mum', 2);
  sound.tune?.(1, 0.12, 1);
  note('The ninth of March', '"Twenty minutes. I missed her by twenty minutes." It is the same day. As the final.');
  if (F().knee === 'silent') await fridge();
}
// It comes to the same door, whoever sends him there.
async function fridge() {
  await scene(
    'street',
    {
      priya: spot('street', 'door', { do: 'post', grim: true, look: 'coat' }),
      coat: spot('street', 'me', { do: 'pockets', look: 'priya' }),
    },
    { night: true, score: null },
    CAM.street.wide,
  );
  await tell('You go the same evening. It takes her a long time to get to the door.');
  await say('coat', 'I do not know what to say.', 'coat');
  await tell('She looks at you, and at the bicycle on the balcony, and at you.', 'priya');
  await say('priya', 'No. But you came.', 'priya');
  await tell(
    'She shuts the door. She does it quietly. There are people who would have thought that this was nothing.',
    CAM.street.door,
  );
  like('priya', 1);
}
async function earth() {
  await scene(
    'home',
    {
      mum: { x: 161.15, z: -1.4, do: 'idle', look: [161.4, 1, -2], turn: 2.6 },
      coat: { x: 159.8, z: -1, do: 'pockets', look: 'mum' },
      dad: { x: 158.75, z: -1.75, do: 'hold', look: 'coat', turn: 0.9 },
    },
    { day: true, score: null, hold: { cap: 'dad' } },
    KITCHEN,
  );
  await tell('She comes home at noon in her good coat, and washes her hands. The water in the sink goes brown.');
  await say('coat', 'Where were you?');
  await say('mum', 'Gardening.', 'mum');
  await tell(
    'There is no garden. You live on the fourth floor. Down in the yard there is a washing line, and a wall.',
    'coat',
  );
  await tell(
    'Dad is standing in the door with his cap in his hand. He looks at you, and shakes his head, very slightly, like somebody who sees a car coming.',
    KITCHEN,
  );
  const v = await pick(
    [
      ['"What is today?"', 'You know the date. That is not what you are asking.', 1],
      ['(Give her the towel.)', 'She does not have to say it. She will see that you have understood something.', 0],
    ],
    ['coat', 'mum'],
  );
  if (v) {
    await say('coat', 'What is today?', 'coat');
    await say('mum', 'Sunday.', 'mum');
  } else await tell('She takes it. She dries every finger by itself.', 'mum');
  await scene(
    'home',
    { coat: { x: 159.75, z: -1.1, do: 'idle', look: [159.4, 1.6, -2.3], turn: Math.PI + 0.3 } },
    { score: null, night: true },
    'coat',
  );
  await tell(
    'In the evening you look at the calendar. There is a ring around today, in pencil. There is no word next to it.',
  );
  clue(
    'date',
    'A ring in the kitchen calendar, and earth on her hands. The ninth of March. It is the day of the final.',
  );
  await tell(
    'He does not come down to dinner on the ninth of March. Nico said that. You look at the ring, and at the table, where nobody has eaten.',
    'coat',
  );
  await tell('You could have gone with her. Nobody told you that there was anything to go to.', 'coat');
  like('mum', -1);
  note('The ninth of March', '"Gardening," she said. There is no garden. There is a ring around the day.');
}
export const next = () =>
  F().knee === 'spoke'
    ? 'Then April, and May, and nobody sits next to you on the bus. In June there is the State championship, for those who play alone.'
    : 'Then April, and May. In June it is all in one week: the final of the teams, without Priya, and then the State championship, for those who play alone.';
