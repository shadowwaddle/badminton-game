// An evening: time for two things. You decide what they are; some things come to you without being asked.
import {
  w,
  say,
  tell,
  ask,
  open,
  day,
  atTable,
  paintRules,
  shot,
  ui,
  sound,
  hall,
  sfx,
  easy,
  pick,
  two,
  move,
  PI,
} from './kit.js';
import {
  play,
  learn,
  like,
  note,
  clue,
  knows,
  once,
  did,
  saw,
  rank,
  rankOf,
  short,
  full,
  any,
  rng,
  word,
  lost,
  won,
  track,
  put,
  can,
} from './year.js';
import { visit, next, cupboard, edge } from './visits.js';
import { names, canClimb, choose, against, defend } from './ladder.js';
import { hint } from './asks.js';

// Who is there. Some come early, some stay late.
function here(slot) {
  const third = w.week === 6 && !can('jump') ? 'milo' : ['femi', 'owen', 'dana'][(w.day + (w.seed & 1)) % 3],
    late = slot > 0 || (w.week === 3 && !can('backhand') && w.day % 2 === 0);
  const list = late ? ['nico', 'coach', w.day % 2 ? 'priya' : 'jo', third] : ['jo', 'priya', 'coach', third];
  return list.filter(id => (w.bond[id] ?? 0) > -3 && !w.tonight.includes(id));
}
const SPOTS = [
  [-2.1, -10.4, 0.6, 'hold'],
  [1.7, -10.7, -0.6, 'talk'],
  [3.2, -11.1, -0.9, 'cross'],
  [-3.6, -11.3, 0.8, 'pockets'],
];
async function scene(slot, list) {
  const who = { sen: { x: 0, z: -8.9, turn: 0, do: w.tired > 2 ? 'worn' : 'hold', racket: true, look: [1, 1.5, 0] } };
  list.slice(0, 3).forEach(
    (id, i) =>
      (who[id] = {
        x: SPOTS[i][0],
        z: SPOTS[i][1],
        turn: SPOTS[i][2],
        do: id === 'coach' ? 'behind' : id === 'nico' ? 'cross' : SPOTS[i][3],
        racket: SPOTS[i][3] === 'hold' && !['coach', 'nico'].includes(id),
        look: i ? 'sen' : [1, 1.2, -6],
      }),
  );
  await open('hall', who, { night: slot > 0 }, [0.2, 1.5, -4.6, 0.6, 1.15, -11, 46]);
}
// ---- small things, on the way in. Most of them mean nothing.
// Each of them is about something you have done, or something that is coming.
const SMALL = [
  ['carmen', 'I can see you counting. Everybody who is not in the ten counts. Stop it.', () => rank() > 10],
  ['carmen', 'Do not look at me like that. I had it for two years.', () => rank() <= 10 && rankOf('carmen') > 10],
  [
    'aoife',
    'My sister says you are the one who would not go home. She says it like a compliment. I think.',
    () => w.week < 3 && w.duels > 2,
  ],
  ['jo', 'I am changing the title. The Second-to-last Samurai. More mystery.', () => did('film')],
  ['priya', 'I dreamed that it touched the floor. I woke up on the floor.', () => did('pact')],
  [
    'femi',
    'They were talking about you at Hillcrest, bro. By name. I did not know that you had a name yet.',
    () => w.week < 3 && w.heat >= 2,
  ],
  ['dana', 'Two people were filming you on Friday. One of them was not Jo.', () => w.week === 2],
  ['owen', 'You could just come and sit with us, you know. You do not have to win anything for it.', () => lost() >= 3],
  [
    'daniel',
    'I have a table of all your matches. They play to your left sixty-one times in a hundred. I did not want to be the one who tells you.',
    () => w.week === 3 && !can('backhand'),
  ],
  [
    'milo',
    'Bro, the backhand. I never learned it. I just jump. It is the only plan I have ever had.',
    () => w.week === 3 && !can('backhand'),
  ],
  [
    'greta',
    'I waited a year for my backhand. One day it came. It was a Tuesday.',
    () => w.week === 3 && can('backhand'),
  ],
  [
    'femi',
    'I am playing first on Friday. Number one match. Well, the first one. I have not slept since Monday.',
    () => w.week === 3,
  ],
  [
    'zofia',
    'So the bag was on the bus. And the boy who was on the bus was you. I can add, you know.',
    () => w.week === 3 && w.truth.bag !== 'now',
  ],
  [
    'zofia',
    'It is open week, and you are walking around with a face like a locked door. Everybody can see that it is locked.',
    () => w.week === 4 && !w.sheet,
  ],
  [
    'greta',
    'Priya told me about the sheet. She said that you came to her yourself. I made you a sandwich. It is a whole one.',
    () => w.week === 4 && w.sheet === 'told',
  ],
  [
    'carmen',
    'My brother says that nobody remembers who won the District. They only remember who cried.',
    () => w.week === 5,
  ],
  [
    'arjun',
    "Pick a card. Is it the one with a hole in the middle? No? Then that is Priya's knee. I am not good with sad things. Sorry.",
    () => w.week === 5 && w.sheet !== 'told',
  ],
  [
    'femi',
    'Nico said hello to me today, bro. HELLO. With the word. What did you do to him?',
    () => w.week === 6 && w.truth.father === 'now',
  ],
  [
    'daniel',
    'Nico asked me what time his father left. I said that I had not looked. I always look. I thought that you should know that he is asking.',
    () => w.week === 6 && w.truth.father === 'never',
  ],
  ['aoife', 'Ink on Friday. I am going to be last in ink. I have asked for a photo.', () => w.week === 6],
  [
    'arjun',
    'He told Milo about the bag, you know. Nico. He never tells anybody anything. He said your name and did not make a face.',
    () => w.week === 3 && w.truth.bag === 'now',
  ],
];
async function passing() {
  const list = SMALL.map((s, i) => [...s, i]).filter(
    s => !w.done[`s${s.at(-1)}`] && (typeof s[2] !== 'function' || s[2]()),
  );
  if (!list.length) return;
  // the ones that are about you come first
  const about = list.filter(s => typeof s[2] === 'function'),
    s = any(about.length && rng() < 0.7 ? about : list);
  w.done[`s${s.at(-1)}`] = w.day + 1;
  await two(s[0], { do: 'idle' }, { do: 'talk' }, {}, s[0]);
  await say(s[0], s[1], s[0]);
}
// What you have not found by the second week finds you: from somebody else, and with less in it.
async function missed() {
  if (w.week < 2) return false;
  const [id, topic] =
    [
      ['photo', 'owen'],
      ['waits', 'dana'],
      ['she', 'femi'],
    ]
      .filter(([c]) => !knows(c))
      .map(([c, who]) => [who, { photo: 'photo', waits: 'rule', she: 'she' }[c]])[0] ?? [];
  if (!id) return false;
  await two(id, { do: 'idle' }, { do: 'talk' }, {}, id);
  await say(
    id,
    {
      owen: 'You keep walking past the trophy cupboard. Did you never notice the hole?',
      dana: 'You are looking at the fourth rule again. Everybody does, sooner or later.',
      femi: 'Bro. Somebody asked me if you are related to the girl. I said, what girl?',
    }[id],
    id,
  );
  await hint(id, topic);
  return true;
}
// ---- things that come to you
export async function stranger() {
  await open(
    'hall',
    {
      mei: { x: 0.9, z: -9.2, turn: -PI / 2, do: 'shoulder', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'mei' },
    },
    { night: true },
    'mei',
  );
  await tell(
    'A girl you have never seen is waiting at the net, next to her own bag. She has brought her own shuttles, and her own lamp for the ones that are broken.',
  );
  await say(
    'mei',
    'Three schools have told me about a boy with a wooden racket. I drove two hours. Please do not be a waste of fuel.',
  );
  await say('sen', 'Who are you?');
  await say('mei', 'State champion. Under eighteen. To fifteen.');
  if (
    await pick(
      [
        ['Serve.', 'You have never seen anyone hold a racket like that.', 0],
        ['Another time.', 'She drove two hours.', 1],
      ],
      ['sen', 'mei'],
    )
  ) {
    await say('mei', 'There is no other time. That is what the badge says.');
    note('A stranger', 'The state champion came to play you. You said no.');
    return;
  }
  const r = await play('mei', 'open', { target: 15, lamp: { r: 13 } });
  await two('mei', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'worn' : 'hips', racket: true });
  await say(
    'mei',
    r.won
      ? 'Huh.'
      : `${word(r.score[0]).replace(/^./, c => c.toUpperCase())} points. The last one from your school took three.`,
    'mei',
  );
  if (r.won) await say('mei', 'Do not tell anybody for a week. I would like to tell them myself.');
  learn('timing', 0.8);
  learn('smash', 0.6);
  w.heat = Math.min(6, w.heat + (r.won ? 2 : 0.5));
  await two('mei', { do: 'hold' }, { do: 'study' }, { night: true, hold: { book: 'mei' } }, 'mei');
  await tell(
    'She writes something down and does not show you. Then she looks at the racket for a while. "Who used to play with that?" She asks it as if she knew.',
    'mei',
  );
  clue('racket', 'It is known in other towns.');
  note(
    'A stranger',
    r.won
      ? 'You beat the state champion in an empty hall, and nobody saw it.'
      : `The state champion drove two hours to play you. You took ${word(r.score[0])} points off her.`,
  );
}
// for those at the bottom of the ladder: a league of their own
export async function pizza() {
  const four = w.list
    .slice(-5)
    .filter(id => id !== 'sen')
    .slice(-3);
  await open(
    'hall',
    {
      sen: { x: -1.2, z: -9.4, turn: 1.2, do: 'pockets', look: 'declan' },
      declan: { x: 0.6, z: -9.6, turn: -1, do: 'talk', look: 'sen' },
      aoife: { x: -0.2, z: -7.5, turn: PI + 0.2, do: 'shoulder', racket: true, look: 'sen' },
    },
    { night: true, hold: { pizza: 'declan' } },
    ['sen', 'declan'],
  );
  await say('declan', 'So. We have a league. The bottom of the ladder. It is on the back of a pizza box.');
  await say('aoife', 'Three games, to seven. The winner gets the last slice. It is from Tuesday.');
  if (
    await pick(
      [
        ['I am in.', 'Three quick games. Nothing counts, except the slice.', 0],
        ["I'm not one of you.", 'You heard yourself say it.', 1],
      ],
      ['sen', 'declan'],
    )
  ) {
    await tell(
      'It goes quiet. Aoife folds the box up, carefully, the way you fold something when you do not want to show your face.',
      'aoife',
    );
    for (const id of ['declan', 'aoife', 'owen']) like(id, -2);
    w.slice = 'no';
    note('The pizza league', 'You said that you were not one of them. It went round the hall in an hour.');
    return;
  }
  let n = 0;
  for (const id of four) n += (await play(id, 'open', { target: 7, lamp: { r: 13 } })).won;
  w.tired = Math.max(0, w.tired - 2);
  await open(
    'hall',
    {
      sen: { x: -1.2, z: -9.4, turn: 1.2, do: 'worn', racket: true, look: 'aoife' },
      declan: { x: 0.6, z: -9.6, turn: -1, do: 'cheer', racket: true, look: 'sen' },
      aoife: { x: -0.2, z: -7.7, turn: PI + 0.2, do: 'talk', racket: true, look: 'sen' },
    },
    { night: true, ...(n > 1 && { hold: { slice: 'sen' } }) },
    ['sen', 'aoife'],
  );
  await say(
    'aoife',
    n > 1
      ? 'He gets the slice. Oh no. He is eating it.'
      : 'You came last! In the last league! Do you know how special that is?',
  );
  await say('declan', 'You know the thing about down here? Everybody tells you things. Nobody is afraid of you.');
  if (!knows('she'))
    (await say(
      'declan',
      'Like, the one nobody talks about. First on the list, three years. Then somebody took her off it. In one day.',
    ),
      clue('she', 'Declan told you, over cold pizza.'));
  else if (!knows('slip'))
    (await say('aoife', "Coach asked me on Tuesday how my dad's exams went. My dad is fifty."),
      clue('slip', "She asked about Aoife's father's exams. He is fifty."));
  else await say('aoife', 'Coach never laughs at us, you know. Up there she shouts. Down here she brings biscuits.');
  learn('control', 0.9);
  learn('timing', 0.7);
  for (const id of ['declan', 'aoife', 'owen']) like(id, 2);
  w.slice = 'yes';
  note(
    'The pizza league',
    `${n} of three. ${n > 1 ? 'You won the slice. It was from Tuesday.' : 'Nobody has laughed like that with you since you started here.'}`,
  );
}
// ---- places
export async function wallAlone() {
  await open(
    'hall',
    { sen: { x: 0.2, z: -9.8, turn: PI, do: 'hold', racket: true, look: [0, 2.5, -12.3] } },
    { night: true, lamp: { x: 1.4, z: -11, r: 5, dark: 0.95, from: [1, 0.3, 0.3], at: -10 } },
    [0.2, 2.25, -9.3, 0.15, 2.3, -12.4, 32],
  );
  for (let k = 0; k <= 1.001; k += 0.1) (paintRules(k), await ui.wait(ui.auto.on ? 5 : 90));
  await tell(
    'Everybody has gone. There is one lamp left, low, from the side. The paint has a shape that you never saw by day. There is a word in it.',
    null,
  );
  await tell('WAITS.', null);
  clue('waits', 'You saw it alone, under the last lamp.');
  paintRules(0.25);
  note('The wall', 'One word of the fourth rule: WAITS.');
}
export async function cups() {
  await open(
    'hall',
    { sen: { x: -2.4, z: -10.4, turn: PI + 0.4, do: 'behind', look: [-3.6, 1.35, -12.2] } },
    { night: true },
    'sen',
  );
  await cupboard();
  await tell(
    'Two cups stand in front of the hole. National Finals. Runner-up. The names have been polished until they are gone.',
    'sen',
  );
  note('The trophy cupboard', 'One photo is missing. Two cups, and somebody has polished the names away.');
}
export async function book() {
  await open(
    'hall',
    { sen: { x: 0.8, z: -10.6, turn: 0.4, do: 'study', racket: false, look: [0.9, 1, -10] } },
    { night: true },
    'sen',
    { near: 0.92 },
  );
  await tell(
    "The old score books live under the umpire's chair. Three years of first place. The same name every time, and every time somebody has gone over it with a pen.",
  );
  await tell('Whoever kept the scores drew a small star beside her. They forgot to cross out the stars.');
  clue('she', 'The score books: first for three years, and inked over.');
  learn('timing', 0.3);
  note('The score books', 'A girl was first for three years. Somebody crossed her out, and forgot the stars.');
}
const PLACES = [
  ['cups', 'The trophy cupboard', 'A stuffed otter, and a lot of dust.', cups, () => !did('tapes')],
  ['book', "Under the umpire's chair", 'Old score books. Nobody has moved them for years.', book],
  [
    'wall',
    'The fourth rule',
    'Wait until everybody has gone, and look at it.',
    wallAlone,
    slot => slot > 0 && !knows('waits'),
  ],
];
const places = slot => PLACES.filter(p => !did(p[0]) && (!p[4] || p[4](slot)));
// ---- home
const TAPE = [159.7, 1.42, 1.9, 159.35, 1.17, -0.6, 38];
export async function home() {
  const first = once('dinner');
  await open(
    'home',
    {
      dad: atTable(0.45, { look: 'coat' }),
      coat: atTable(-0.45, { look: 'dad' }),
      mum: { x: 161.35, z: -1.45, turn: -0.35, do: 'idle', look: 'coat' },
    },
    {},
    [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42],
  );
  if (first) {
    await say('dad', 'My advice is: hit it where the other one is not.', null);
    await say('coat', 'Where did you get that from?');
    await say('dad', 'A biscuit tin.', 'dad');
    await open(
      'home',
      {
        dad: atTable(0.45, { look: 'coat' }),
        coat: atTable(-0.45, { look: 'mum' }),
        mum: { x: 158.85, z: -0.75, turn: 1.1, do: 'give', look: [159.5, 1.1, -0.4] },
      },
      { hold: { tape: 'mum' } },
      TAPE,
    );
    await tell(
      'Mum looks at your hand. She takes a roll of tape from the drawer and puts a piece on your second finger.',
    );
    await say('coat', 'The blister is on the other one.', TAPE);
    await say('mum', 'It will come there next.', 'mum');
    await say('coat', 'How do you know?', TAPE);
    await say('mum', 'Gardening.');
    await tell('You live on the fourth floor.', TAPE);
    clue('mum', 'She knew where the next blister would come. "Gardening." You live on the fourth floor.');
    note('Home', 'Mum taped the finger that did not hurt yet.');
  } else {
    await say(
      'dad',
      any([
        'A man left a tuba in the taxi today. How do you forget a tuba?',
        'I drove a bride. She changed her mind at a red light. I turned the meter off.',
        'Eleven hours, and nobody said thank you. One dog looked at me nicely.',
      ]),
      null,
    );
    await tell('You eat three plates. You are asleep before he has finished the story.', 'coat');
    note('Home', 'You slept for ten hours. Your legs are new.');
  }
  w.tired = 0;
}
// ---- the evening itself
export async function evening({ first, slots = 2, quiet = false, roof = false }) {
  w.tonight = [];
  if (!quiet && w.day > 1) (await missed()) || (rng() < 0.75 && (await passing()));
  let left = [];
  for (let slot = 0; slot < slots; slot++) {
    // somebody is waiting for you
    if (w.week > 1 && rank() <= 7 && once(`defend${w.week}`) && (await defend())) continue;
    if (w.week > 1 && w.heat >= 3 && once('stranger')) (await stranger(), (first = null));
    else if (w.day >= 3 && rank() >= 12 && lost() - won('ladder') >= 1 && once('pizza'))
      (await pizza(), (first = null));
    else {
      const list = (left = here(slot)),
        looks = places(slot);
      await scene(slot, list);
      await tell(
        first ??
          any(
            slot
              ? [
                  'It is late. Half of the lamps are off. There is time for one more thing.',
                  'Most of them have gone. The ones who are left have a reason.',
                ]
              : ['The lamps are on. You have the evening.', "Six o'clock. The hall smells of rubber and rain."],
          ),
        [0.2, 1.5, -4.6, 0.6, 1.15, -11, 46],
      );
      first = null;
      const what = await pick([
        ['Go to somebody', `${list.map(short2).join(', ')}.`, 'who'],
        canClimb() && [
          'The ladder',
          `You are number ${rank()}. ${(w.tries ?? 0) ? 'It counts, every time.' : 'Point at a name.'}`,
          'ladder',
        ],
        looks.length && ['Look around', 'There are things in this hall that nobody talks about.', 'look'],
        !roof && [
          'Go home',
          w.tired > 1 ? 'Your legs are finished. Sleep would help.' : 'Dinner, and an early night.',
          'home',
        ],
      ]);
      if (what === 'home') return void (await home());
      if (what === 'who') {
        const id = await pick(list.map(i => [{ coach: 'Coach' }[i] ?? short2(i), next(i)[2], i]));
        w.tonight.push(id);
        await visit(id);
      } else if (what === 'look') {
        const p = looks.length > 1 ? await pick(looks.map(l => [l[1], l[2], l])) : looks[0];
        once(p[0]);
        await p[3]();
      } else {
        const id = await choose(false);
        if (!id) {
          slot--; // looking at a list takes no time
          continue;
        }
        await two(id, {}, { racket: true }, { night: slot > 0 }, id);
        await against(id, { night: slot > 0 });
      }
    }
  }
  await edge(left.filter(id => !w.tonight.includes(id)));
  w.tonight = [];
}
const short2 = id => ({ coach: 'Coach', jo: 'Jo' })[id] ?? short(id);
