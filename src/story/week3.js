// Week three: the road. Everybody on the coast knows about your left side, and you know something about Coach.
import {
  w,
  say,
  tell,
  ask,
  open,
  day,
  move,
  inCar,
  inBus,
  atTable,
  shot,
  ahead,
  board,
  ui,
  sound,
  sfx,
  hall,
  pick,
  two,
  PI,
  easy,
} from './kit.js';
import {
  play,
  rank,
  full,
  short,
  like,
  learn,
  note,
  clue,
  knows,
  word,
  NUM,
  put,
  others,
  reckon,
  can,
  taught,
  times,
} from './year.js';
import { evening } from './evening.js';
import { king, points } from './ladder.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36],
  BUS = [110, 1.62, 2.35, 110, 1.05, -0.4, 44],
  KITCHEN = [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42];
const Cap = s => s.replace(/^./, c => c.toUpperCase());

export async function monday() {
  reckon(
    'bag',
    {
      back: 'now',
      mum: 'now',
      late: 'now',
      driver: 'never',
      lost: w.said ? 'after' : 'never',
      home: 'never',
      left: w.said ? 'after' : 'never',
    }[w.bag] ?? 'never',
  );
  if (w.secret === 'told') reckon('bag', 'after');
  await day(
    0,
    'Monday',
    'On Friday you drive to Saltmere. It is two hours to the coast, and they beat Riverside 5-0 last year.',
  );
  board();
  await open(
    'hall',
    {
      dana: { x: 0.8, z: -9.6, turn: -PI / 2 + 0.1, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.6, turn: PI / 2, do: 'hold', racket: true, look: 'dana' },
      coach: { x: 0.1, z: -7.3, turn: PI, do: 'behind', look: 'sen' },
    },
    {},
    ['sen', 'dana'],
  );
  await say('dana', 'Saltmere have a film of you. Eleven minutes. Somebody stood in the doorway and held a phone.');
  await say('sen', 'And?');
  await say('dana', 'They wrote one word on it. My cousin plays there.', 'dana');
  await say('sen', 'What word?');
  await say('dana', 'Left.', 'dana');
  await say('coach', 'Show him, Dana. To seven.', 'coach');
  const r = await play('dana', 'practice', { target: 7, corner: 0.8 });
  await two('dana', { do: 'tired' }, { do: 'hold', racket: true }, {}, 'dana');
  await say(
    'dana',
    r.won
      ? 'You ran. You ran for every single one, and you won, and on Friday it goes to twenty-one.'
      : 'Every one of them to the same place. I was not even trying to be nasty.',
    'dana',
  );
  if (!can('backhand')) {
    await say(
      'dana',
      'You can get there. Then you push it over the net like a letter under a door, and I am already standing there.',
    );
    await open(
      'hall',
      {
        coach: { x: 0.8, z: -9.7, turn: -PI / 2, do: 'cross', look: 'sen' },
        sen: { x: -0.8, z: -9.6, turn: PI / 2, do: 'worn', racket: true, look: 'coach' },
      },
      {},
      ['sen', 'coach'],
    );
    await say('sen', 'How do I stop it?');
    await say(
      'coach',
      'You hit it back as far as it came. With your back to the net. It is an ugly shot, and it takes people a year.',
    );
    await say('sen', 'I have four days.', 'sen');
    await say(
      'coach',
      'Then do not ask only me. Everybody in this hall had the same hole once, and everybody closed it in a different way.',
      'coach',
    );
  }
  note('Your left side', 'Saltmere have a film of you with one word on it: LEFT.');
  await evening({ quiet: true });
}
export async function tuesday() {
  await day(
    1,
    'Tuesday',
    can('backhand')
      ? 'Your back hurts in a place you did not know about. That is where the new shot lives.'
      : 'Three days. The hole is still there.',
  );
  await king();
  await evening({});
}
export async function wednesday() {
  await day(2, 'Wednesday', 'Ladder day. Tonight Coach writes the sheet for Saltmere, from the wall, as it stands.');
  board();
  await points({ first: false });
  if (!can('backhand')) {
    await open(
      'hall',
      {
        dana: { x: 0.9, z: -9.6, turn: -PI / 2, do: 'cross', look: 'sen' },
        sen: { x: -0.8, z: -9.6, turn: PI / 2, do: 'pockets', look: 'dana' },
      },
      {},
      'dana',
    );
    await say(
      'dana',
      'You have not asked anybody. I know what that is. You think it counts less if somebody helps.',
      'dana',
    );
    await say('sen', 'Does it?');
    await say('dana', 'You will find out on Friday. From the side where you have no answer.');
  }
}

// ---- Thursday: a napkin
export async function thursday() {
  await day(3, 'Thursday', 'The evening before. Coach is checking the tyres. She checks them three times.');
  await evening({ slots: 1, roof: true });
  await napkin();
}
export async function napkin() {
  await open(
    'home',
    {
      dad: atTable(0.45, { look: [160.4, 0.8, 0.42] }),
      coat: atTable(-0.45, { look: 'dad' }),
      mum: { x: 161.35, z: -1.45, turn: -0.35, do: 'idle', look: 'dad' },
    },
    { hold: { paper: [160.34, 0.79, 0.46, 0.25, -1.5], pen: 'dad' } },
    KITCHEN,
  );
  await say('dad', 'Saltmere! I drove a man there once. He cried the whole way. Lovely man.', 'dad');
  await tell(
    'He draws the road for you on a napkin. He cannot help it. He draws roads for people in shops.',
    [160, 1.55, 2, 160.42, 1.16, -0.4, 42],
  );
  await say('dad', 'There is a water tower. The big road goes right, so everybody goes right. You go left.', 'dad');
  await say('coat', 'What is on the right?');
  await say(
    'dad',
    'The old road. It goes to the old hall. They shut that when they built the new one. Fifteen years ago? You drive and drive, and then there is the sea.',
  );
  await say('coat', 'Coach knows the way. She has driven it for thirty years.');
  await say('mum', 'Of course she knows the way.', 'mum');
  await tell('She has said it a little too quickly, and to the sink.', KITCHEN);
  await say('dad', 'Take it anyway. Nobody has ever died of a napkin.', 'dad');
  const near = [159.7, 1.42, 1.9, 159.35, 1.17, -0.6, 38];
  await open(
    'home',
    {
      dad: atTable(0.45, { look: 'coat' }),
      coat: atTable(-0.45, { look: 'mum' }),
      mum: { x: 158.85, z: -0.75, turn: 1.1, do: 'give', look: [159.5, 1.1, -0.4] },
    },
    { hold: { paper: [160.34, 0.79, 0.46, 0.25, -1.5] } },
    near,
  );
  if (!can('backhand')) {
    await tell(
      'You are holding your fork. Mum looks at your hand for a while. Then she takes hold of your thumb with two fingers, and moves it by one centimetre.',
      near,
    );
    await say('mum', 'Flat. Not round it. Flat, along the wide side.', 'mum');
    await say('coat', 'It is a fork.', near);
    await say('mum', 'It is the same with forks.', 'mum');
    taught('backhand', 'mum', 0.25, { way: 'high' });
    clue('mum', 'She moved your thumb on a fork, by one centimetre. The next day your backhand worked.');
    note(
      'The backhand',
      'Nobody in the hall showed you. Mum moved your thumb on a fork. It is not a good shot yet, but it is a shot.',
    );
  } else {
    await tell(
      'Mum sees the new blister. It is on the side of your thumb. There is only one shot that puts one there.',
      near,
    );
    await say('mum', 'On the thumb. Good.', 'mum');
    await say('coat', 'Why is that good?', near);
    await say('mum', 'Good that it is not worse.', 'mum');
    clue('mum', 'She saw a blister on your thumb and said "good".');
  }
  await tell('You put the napkin in your pocket.', near);
}

// ---- Friday: the water tower
const van = (more = {}) =>
  open(
    'car',
    {
      coach: inCar('coach', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'coach' }),
    },
    { place: 'On the bus', ...more },
    BOTH,
  );
export async function friday() {
  const n = rank(),
    seat = n <= 5 ? n : n <= 10 ? 5 : 0;
  await day(4, 'Friday', 'Saltmere, away. The minibus, two hours, and Coach at the wheel. It is played once.');
  sound.engine(0.8);
  await open(
    'bus',
    {
      priya: inBus(-0.72, { do: 'talk', look: 'jo' }),
      jo: inBus(0.72, { do: 'film', look: 'priya' }),
      femi: inBus(-0.72, { z: -0.95, look: 'jo' }),
      nico: inBus(0.72, { z: -0.95, look: [112, 1.2, 1] }),
    },
    { hold: { phone: 'jo' } },
    BUS,
  );
  await tell(
    'They sing. They have been singing since the ring road. Femi knows one line of the song, and it is not the line with the words.',
  );
  await say('priya', 'Tell the film where we are going!', 'priya');
  await say('jo', 'To our deaths! Five-nil! At sea!', 'jo');
  await tell(
    'You sit in front, next to Coach, because you feel sick in the back. You have never told anyone that it is the singing.',
  );
  ahead('drive');
  await van();
  await say('coach', 'There is a bakery soon. We always stop. He eats three, and then he cannot run.', 'coach');
  await say('coat', 'Who eats three?');
  await tell(
    'She smiles at the road, and does not answer. There has been no bakery. There has been a petrol station, and a field.',
    BOTH,
  );
  sound.tune(0, 0.12, 1.1);
  await tell('Then the water tower comes up on the hill. The big road goes right.', [60, 1.4, 1.72, 60, 1.13, 0, 36]);
  await tell('She puts the indicator on. Right.', 'coach');
  await tell('Behind you they are on the second verse. Nobody has noticed. The napkin is in your pocket.', 'coat');
  const v = await pick(
    [
      ['"Coach. It was left."', 'Now. Everybody will hear it.', 'loud'],
      ['"Can we stop? I feel sick."', 'A lie. Then you can show her where nobody sees.', 'quiet'],
      [
        '(Say nothing.)',
        'She has driven this road for thirty years. If she is wrong, all of you will be late.',
        'wait',
      ],
    ],
    BOTH,
  );
  w.road = v;
  reckon('road', v === 'wait' ? 'after' : 'now');
  if (v === 'loud') await loud();
  else if (v === 'quiet') await quietly();
  else await old();
  await tie(n, seat);
}
async function loud() {
  await say('coat', 'Coach. It was left. At the tower.', 'coat');
  sound.engine(0.2);
  await tell('The singing stops in the middle of a word.', BOTH);
  await say('coach', 'I have been driving to Saltmere since before your mother could walk.', 'coach');
  await say('coat', 'I know. It was left.', 'coat');
  await tell(
    'She brakes. She looks at the road in front of her, and it is a small road, with grass in the middle. Somebody in the back laughs, and then does not.',
    'coach',
  );
  await say('coach', 'So it was.');
  await tell('She turns the bus round in a gateway. It takes her five goes. Nobody sings after that.', BOTH);
  like('coach', -1);
  note('The road', 'You told her in front of everybody. You were on time. Nobody sang any more.');
}
async function quietly() {
  await say('coat', 'Can we stop? I feel sick.', 'coat');
  await tell('She stops. The others groan. You stand behind the bus, in the wind, with a napkin.', BOTH);
  await open(
    'hall',
    {
      coach: { x: 0.6, z: -9.6, turn: -PI / 2, do: 'behind', look: 'coat' },
      coat: { x: -0.5, z: -9.6, turn: PI / 2, do: 'give', look: 'coach' },
    },
    { night: true, bare: true, lamp: { r: 4.5, dark: 0.985, from: [1, 0.5, 0.2], at: -10 } },
    ['coat', 'coach'],
  );
  await tell(
    'She reads it for a long time. There are two roads on it, a tower, and a small fish, because Dad always draws a small fish.',
    'coach',
  );
  await say('coach', 'You are not sick.');
  await say('coat', 'No.');
  await say('coach', '...', 'coach');
  await say('coach', 'Get in. And be pale. They have to believe it.', 'coach');
  like('coach', 2);
  w.tired = Math.min(4, w.tired + 1);
  note(
    'The road',
    'You showed her the napkin where nobody could see. It cost you the warm-up, and they think you get sick in cars.',
  );
}
async function old() {
  await tell(
    'You say nothing. The road gets smaller. The song gets longer. After half an hour there is grass in the middle of the road, and then there is the sea.',
    BOTH,
  );
  sound.engine(0);
  await open(
    'hall',
    {
      coach: { x: 0.9, z: -9.9, turn: PI + 0.4, do: 'behind', look: [0, 2, -12.3] },
      coat: { x: -0.9, z: -9, turn: PI - 0.4, do: 'pockets', look: 'coach' },
    },
    { night: true, bare: true, lamp: { x: 0, z: -9.6, r: 5, dark: 0.97, from: [1, 0.35, 0.3], at: -10 } },
    ['coat', 'coach'],
  );
  await tell(
    'A hall with boards on the windows. The door is not even locked. She walks in ahead of you, and stops in the middle of the floor.',
  );
  await say('coach', 'They have taken the chairs away.', 'coach');
  await tell('It is not a complaint. She says it as if it had happened since this morning.', ['coat', 'coach']);
  const frame = [-3.5, 1.5, -9.2, -5.05, 0.95, -12, 36];
  await open(
    'hall',
    {
      coat: { x: -4.95, z: -11.7, turn: -2.7, do: 'kneel', look: [-5.2, 0.7, -12.3] },
      coach: { x: -1.6, z: -10.6, turn: -1.4, do: 'behind', look: 'coat' },
    },
    { night: true, bare: true, lamp: { x: -4.8, z: -11, r: 7, dark: 0.45, from: [0.8, 0.5, 0.6], at: -10 } },
    frame,
  );
  await tell(
    'On the frame of the door people have cut their letters into the wood, year after year. Low down there are two that somebody has put a ring around. An L and an M.',
    frame,
  );
  clue('letters', 'In the old hall at Saltmere, with a ring around them. An L, and an M like the one on your racket.');
  move('coat', { do: 'idle', turn: 1.2, look: 'coach' });
  await say('coach', 'The road was closed. That is what we tell them.', 'coach');
  await tell("You are forty minutes late. Saltmere have been given the first match. It was Femi's. He had not slept.", [
    'coat',
    'coach',
  ]);
  w.tired = Math.min(4, w.tired + 1);
  like('femi', -1);
  note('The road', 'You knew, and you waited. The first match was lost before anybody had touched a racket.');
}
async function tie(n, seat) {
  const late = w.road === 'wait',
    power = [0, 5.6, 5.3, 5, 4.7, 4.4][seat],
    soft = 4.1 - (seat ? (n <= 5 ? power : 4.1) : 3.5);
  await open(
    'hall',
    {
      salt: { x: 1, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'salt' },
      dana: { x: 0.1, z: -7.4, turn: PI, do: 'study', look: 'salt' },
    },
    { crowd: 0.5, bare: true, kind: 'academy', hold: { book: 'dana' } },
    ['sen', 'salt'],
  );
  await say(
    'salt',
    seat
      ? late
        ? 'We thought you were not coming. We ate your sandwiches.'
        : 'You are smaller than in the film.'
      : 'They said I should play you too. For practice.',
  );
  await say('sen', 'Which side do I look better from?');
  move('salt', { look: 'dana' });
  await tell('She looks at your left arm. She does not notice that she is doing it.', 'salt');
  const target = seat && n <= 5 ? 21 : 15;
  let shut = false,
    told = false,
    open_ = false;
  const r = await play('salt', 'tie', {
    target,
    kind: 'academy',
    crowd: seat ? 0.55 : 0.25,
    soft,
    corner: 0.62,
    eye: ([a, b], won, game) => {
      const p = game.players;
      if (!shut && p[0].shown >= 4) {
        shut = true;
        p[1].level.corner = 0.12;
        return won
          ? ['salt', 'That was not in the film.']
          : 'She looks across at her bench. The bench is looking at the film.';
      }
      if (!open_ && !shut && b >= 6 && b > a)
        return (
          (open_ = true),
          [
            'coach',
            w.teacher.backhand
              ? 'You have the shot. It is ugly. Play it ugly.'
              : 'All the way back, Arai. As far as it came.',
          ]
        );
      if (!told && Math.max(a, b) === Math.ceil(target / 2))
        return (
          (told = true),
          [
            'coach',
            a > b
              ? 'Now she will think of something else. Think of it before she does.'
              : 'Breathe. Then left. Then breathe.',
          ]
        );
      return null;
    },
  });
  const mates = others(4.7, w.list.filter(id => id !== 'sen').slice(0, seat && n <= 5 ? 4 : 5));
  if (late) mates.at(-1).won = false;
  const us = mates.filter(m => m.won).length + (seat && n <= 5 && r.won ? 1 : 0),
    all = us >= 3;
  w.ties.push({ week: 3, who: 'Saltmere', us, them: 5 - us, mine: r.won });
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -9.5, turn: PI / 2, do: r.won ? 'hold' : 'tired', racket: true, look: 'salt' },
      salt: { x: 0.9, z: -9.5, turn: -PI / 2, do: r.won ? 'worn' : 'hold', racket: true, look: 'sen' },
    },
    { crowd: 0.4, bare: true, kind: 'academy' },
    ['sen', 'salt'],
  );
  sfx.crowd(r.won ? 'lost' : 'won', 0.5, false);
  await tell(`${r.score[0]}-${r.score[1]}. Riverside ${us}, Saltmere ${5 - us}.`);
  const who = { coach: 'an old woman', nico: 'a boy in white', priya: 'somebody who runs backwards', mum: 'a fork' }[
    w.teacher.backhand
  ];
  if (shut)
    (await say('salt', 'Who showed you that? It was not there two weeks ago.'), await say('sen', `${Cap(who)}.`));
  else if (r.won)
    await say('salt', 'You never closed it. You just ran. Do you know how strange that is to play against?');
  else await say('salt', 'Come back when there is something on your left.');
  if (late && us === 2)
    await tell(
      'Two all, if there had been a first match. Femi is counting it out on his fingers. He gets there. He does not say anything, because he is Femi.',
      ['sen', 'salt'],
    );
  if (seat && !r.won && n < 14)
    (put('sen', n + 1),
      await tell(`Dana writes something on her sheet. On Monday you will be number ${rank()}.`, 'sen'));
  else if (!seat && r.won)
    (put('sen', n - 1),
      await tell(`Dana writes something on her sheet. On Monday you will be number ${rank()}.`, 'sen'));
  note(
    'Saltmere',
    `Riverside ${us}, Saltmere ${5 - us}${late ? ', and one of theirs was a present from you' : all ? '. Last year it was 0-5' : ''}. You ${r.won ? 'won' : 'lost'} yours, ${r.score[0]}-${r.score[1]}${shut ? '. After four backhands she stopped going there' : ''}.`,
  );
  await back(r);
}
// ---- the way home. The same tower, from the other side.
async function back(r) {
  await ui.curtain(true);
  sound.engine(0.7);
  await van({ night: true, place: 'On the bus, at night' });
  ahead('drive');
  await tell('Everybody in the back is asleep. Only the engine is talking.');
  await tell('The water tower comes up in the headlights. She slows down. She does not look at you.', BOTH);
  await say('coach', 'Left. Or right.', 'coach');
  await say('coat', 'Right.', 'coat');
  await say('coach', 'It was left this morning.');
  await say('coat', 'We were going the other way.');
  await say('coach', '... Of course we were.', 'coach');
  await tell('She drives for ten minutes with both hands on the wheel.', BOTH);
  if (w.road === 'loud')
    (await say('coach', 'You said it in front of all of them.'),
      await say('coat', 'I know.'),
      await say('coach', 'Good. It was right. It was also horrible. I want you to know that it can be both.', 'coach'));
  else if (w.road === 'quiet')
    (await say('coach', 'You lie well. I am not sure that I like that.'),
      await say('coat', 'It was for you.'),
      await say('coach', 'That is the kind I mean.', 'coach'));
  else
    (await say('coach', 'You had a napkin in your hand. The whole way.'),
      await say('coat', 'I thought you knew.'),
      await say('coach', 'No. You thought that somebody else would say it.', 'coach'));
  await say(
    'coach',
    'I am seventy-one. It is a long season. After the District I will go and see somebody about it. Until then, not a word.',
    'coach',
  );
  const v = await pick(
    [
      ['Not a word.', 'She has asked you. Nobody else.', 1],
      ['You should go now. Not after.', 'Two weeks is a long road.', 0],
    ],
    BOTH,
  );
  w.promise = !!v;
  reckon('coach', v ? 'after' : 'now');
  if (v) {
    await tell(
      'She nods. She turns on the radio, and it is a song that you do not know, and she knows all of it.',
      BOTH,
    );
    like('coach', 1);
    note('Coach', 'She lost the road, and she knows it. "After the District." You promised.');
  } else {
    await say('coach', 'And who takes nine children to the District? You?', 'coach');
    await say('coat', 'Dana already writes the sheets.');
    move('coach', { look: 'coat' });
    await tell('She takes her eyes off the road for exactly as long as it takes.', BOTH);
    move('coach', { look: [60.2, 1.3, 6] });
    await say(
      'coach',
      'You see a great deal for somebody who shuts his eyes when he hits it. After the District, Arai.',
      'coach',
    );
    note('Coach', 'She lost the road, and she knows it. You told her to go now. She said: after the District.');
  }
  await mumcar(r);
}
async function mumcar(r) {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
  sound.engine(0.2);
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'mum' }),
    },
    { night: true, still: true },
    BOTH,
  );
  await say('mum', 'Seatbelt.');
  await say('coat', r.won ? 'I won.' : 'I lost.', 'coat');
  await say('mum', 'And the road?', 'mum');
  await say('coat', w.road === 'wait' ? 'It was closed.' : 'It was long.', 'coat');
  await tell('She starts the car. She gets as far as the corner.', BOTH);
  await say('mum', 'Did she stop at the bakery?', 'mum');
  await say('coat', 'There is no bakery.', 'coat');
  sound.tune(1, 0.16, 1.15);
  await tell('The wipers go across, and back, and across.', BOTH);
  await say('mum', 'No. I suppose there is not.', 'mum');
  clue(
    'mum',
    '"Did she stop at the bakery?" There has not been a bakery on that road for years. Coach thought so too.',
  );
  await ui.wait(ui.auto.on ? 0 : 1000);
  ui.rain(false);
  sound.quiet();
}
export const next3 = () =>
  `Next week there are no matches. ${w.promise ? 'You have promised to say nothing.' : 'You know something, and it is not getting smaller.'} Then the sheet for the District goes up, and there is a name on it that nobody knows.`;
