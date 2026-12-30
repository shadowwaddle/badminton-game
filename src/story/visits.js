// People you can spend an evening with. Each has a few things that happen once, in order, and then something that can happen any time.
import {
  w,
  say,
  tell,
  ask,
  open,
  move,
  hold,
  offer,
  rally,
  corners,
  lesson,
  paintRules,
  shot,
  ui,
  sound,
  hall,
  easy,
  pick,
  two,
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
  any,
  word,
  met,
  track,
  put,
  can,
  taught,
} from './year.js';
import { remark, closer } from './growth.js';
import { FOES } from './foes.js';
import { curious } from './asks.js';

async function film() {
  await open(
    'hall',
    {
      robe: { x: -0.5, z: -10.4, turn: 0.75, do: 'idle', look: 'jo' },
      jo: { x: 1, z: -8.9, turn: PI + 0.75, do: 'film', look: 'robe' },
    },
    { night: true, hold: { phone: 'jo' }, lamp: { r: 6 } },
    ['robe', 'jo'],
  );
  await say('jo', 'The Last Samurai of Riverside. Scene one. You are dying.');
  if (await ask(['Of what?', '(Die.)'], 'robe'))
    await tell('You fall over. It takes you a long time and you knock over a bin.', ['robe', 'jo']);
  else {
    await ui.speak('sen', 'Of what?');
    await say('jo', 'Honour. Fall over.');
  }
  await say('jo', 'Cut. That was beautiful. You looked really, really tired.');
  await ui.speak('sen', 'I am.');
  await tell('You laugh until it hurts. You had forgotten that you do that.', ['robe', 'jo'], { side: -1 });
  move('jo', { do: 'lamp', look: [0, 2.6, -12.3], x: 1.8, z: -11.3, turn: -2.5 });
  hold('phone', null);
  hold('lamp', 'jo');
  hall.lamp({ x: 1.2, z: -11.4, r: 5, dark: 0.95, from: [1, 0.35, 0.25], at: -10 });
  await say('jo', 'Last shot. Light from the side. More drama.', ['robe', 'jo']);
  move('robe', { look: [0, 2.4, -12.3], turn: PI });
  shot([0.2, 2.25, -9.3, 0.15, 2.3, -12.4, 32]);
  for (let k = 0; k <= 1.001; k += 0.1) (paintRules(k), await ui.wait(ui.auto.on ? 5 : 90));
  await ui.speak(
    null,
    'The light slides along the wall. There are letters under the white paint. You can read one word.',
  );
  await say('jo', 'Waits. Who waits?');
  await ui.speak('sen', 'Damp.~');
  await say('jo', 'I filmed you at practice too. Look. You close your eyes when you hit it. Every time.');
  learn('timing', 1.8);
  clue('waits', "Jo's lamp, from the side.");
  paintRules(0.25);
  w.changed.push(
    ['Jo', 'She showed you that you close your eyes. You stopped. The green moment is a little longer now.'],
    ['The wall', 'One word of the fourth rule: WAITS.'],
  );
}
async function pact() {
  await open(
    'hall',
    {
      sen: { x: -0.8, z: -9.6, turn: PI / 2, do: 'hold', racket: true, look: 'priya' },
      priya: { x: 0.9, z: -9.5, turn: -PI / 2, do: 'talk', racket: true, look: 'sen' },
    },
    { night: true },
    'priya',
  );
  await say('priya', "One rule. It doesn't touch the floor. Twenty in a row, then we go home.");
  await say('sen', 'And if we get nineteen?');
  await say('priya', 'Then it was zero.~');
  const ok = await rally(20, w.stats),
    floor = [0.05, 1.5, -5.9, 0.05, 0.98, -9.4, 36];
  await open(
    'hall',
    {
      sen: { x: -0.45, z: -9.4, turn: 0.3, do: 'knees', look: [-0.3, 2.2, -6.4] },
      priya: { x: 0.55, z: -9.3, turn: -0.5, do: 'knees', look: [0.2, 2.2, -6.4] },
    },
    { night: true },
    floor,
  );
  await tell(
    ok
      ? 'You did it. You both let yourselves drop where you are, and look up at the lamps.'
      : "You never get there. At nine o'clock she sits down on the court and looks at the lamps, and you sit down too.",
  );
  await say('priya', "I'm going to go all the way, you know. I'm not being funny.");
  await say('priya', 'Both of us. All the way, or neither. Spit on it.');
  const shake = await ask(['(Spit. Shake.)', "That's a long way."], floor);
  if (shake) (await say('sen', "That's a long way."), await say('priya', 'So we start now.'));
  await open(
    'hall',
    {
      sen: { x: -0.33, z: -9.5, turn: PI / 2, do: 'shake', look: 'priya' },
      priya: { x: 0.33, z: -9.5, turn: -PI / 2, do: 'shake', look: 'sen' },
    },
    { night: true },
    ['sen', 'priya'],
  );
  await tell('Her hand is disgusting. So is yours. It is the kind of thing you say when you are fourteen.');
  learn('control', 1.4);
  learn('stamina', 1.5);
  like('priya', 1);
  w.tired++;
  w.changed.push(
    ['Priya', 'You learned to keep it on the court. Your shots stray less, and you last longer.'],
    ['The pact', 'Both of us, all the way, or neither. She will remember.'],
  );
}
async function broom() {
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -9.6, turn: PI / 2, do: 'pockets', look: 'coach' },
      coach: { x: 0.8, z: -9.7, turn: -PI / 2, do: 'post', look: 'sen' },
    },
    { night: true, hold: { broom: 'coach' } },
    ['sen', 'coach'],
  );
  await say('coach', 'The floor.');
  await say('sen', 'I came to play.');
  await say(
    'coach',
    'Four corners. You hit it to me, every time. Then back to the middle. When it is clean, you can go home.',
  );
  for (let go = 0; go < 3; go++) {
    if ((await corners(w.stats)) || easy.on || ui.auto.on) break;
    if (go < 2)
      (await open(
        'hall',
        {
          sen: { x: -0.7, z: -9.6, turn: PI / 2, do: 'worn', racket: true, look: 'coach' },
          coach: { x: 0.8, z: -9.7, turn: -PI / 2, do: 'post', look: 'sen' },
        },
        { night: true, hold: { broom: 'coach' } },
        'coach',
      ),
        await say('coach', ['Not clean. Again.', 'Cleaner. Again.'][go]));
  }
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -9.6, turn: PI / 2, do: 'sweep', look: 'coach' },
      coach: { x: 0.9, z: -9.7, turn: -PI / 2, do: 'cross', look: [-0.6, 0.1, -9.5] },
    },
    { night: true, hold: { broom: 'sen' } },
    'sen',
  );
  await tell(
    'Corner, middle. Corner, middle. After an hour you notice that your feet are doing it without you. The broom was the lesson.',
  );
  await say('coach', 'She never wanted to sweep either.');
  move('sen', { do: 'post' });
  await say('sen', 'Who?');
  move('coach', { look: [3, 1.2, -6], turn: -0.2 });
  await tell('Coach looks at the court as if somebody were standing on it.', 'coach');
  await say('coach', 'Sweep.', 'coach');
  learn('footwork', 2.2);
  learn('speed', 0.8);
  clue('she', 'Coach said it to the broom: "She never wanted to sweep either."');
  w.changed.push(
    ['Coach', 'Your first step is quicker, and you come back to the middle by yourself.'],
    ['A question', 'She never wanted to sweep either. Who?'],
  );
}

// ---- Jo
async function tapes() {
  await two('jo', { do: 'pockets', racket: false }, { do: 'talk' }, { night: true }, 'jo');
  await say('jo', 'Come and look at a cupboard with me.');
  await say('sen', 'That is the worst offer I have had all day.');
  await say('jo', 'I am filming the cups for the opening shot. And something is wrong with them.');
  await cupboard();
  await say('jo', 'Every year has a photo. Every single year. Except one.', 'jo');
  await say('sen', 'Maybe it was a bad year.');
  await say('jo', 'There are two cups for it, Sen. It was the best one.');
  note('Jo', 'She found a gap in the trophy cupboard. Two cups, and no photo.');
}
async function joplay() {
  await two('jo', {}, { do: 'talk', racket: true }, { night: true }, 'jo');
  await say(
    'jo',
    any([
      'Teach me. No, wait. Do not teach me. Just play.',
      'If I lose I want it to look good from the left.',
      'I have a new serve. It is secret. It is mostly secret from me.',
    ]),
  );
  const r = await play('jo', 'open', { lamp: { r: 13 } });
  w.tired = Math.max(0, w.tired - 2); // an hour with Jo is a rest
  await two('jo', { do: 'idle' }, { do: 'worn', racket: true });
  await say(
    'jo',
    r.won
      ? any(['I let you. For the story.', 'Eleven to art.', 'My knee is making a noise. Is that a badminton noise?'])
      : 'I BEAT YOU. Nobody will believe me. I did not FILM it.',
  );
  await remark('jo');
  note('Jo', any(['An hour of nonsense. Your legs feel better.', 'You and Jo. Nobody kept score. You kept score.']));
}
// ---- Priya
async function knee() {
  await two('priya', {}, { do: 'hold', racket: true }, { night: true }, 'priya');
  await say('priya', 'Match. No talking. If I talk, I lose.');
  const r = await play('priya', 'open', { lamp: { r: 13 }, target: 11 });
  await two('priya', { do: 'worn' }, { do: 'tired', racket: true });
  await tell(
    `${r.score[0]}-${r.score[1]}. She stays bent over for longer than she is out of breath. Her hand is on her left knee.`,
    'priya',
  );
  await say('sen', 'Does it hurt?');
  await say('priya', 'Rule two.');
  const v = await pick(
    [
      ["I won't tell anyone.", 'She asked you without asking.', 1],
      ['Tell Coach.', 'She will hate that.', 0],
      ['(Get the ice.)', 'Say nothing. Do something.', 2],
    ],
    ['sen', 'priya'],
  );
  if (v === 2)
    (await tell(
      'You come back with a bag of frozen peas from the canteen. She laughs, and then she holds it there for twenty minutes.',
      ['sen', 'priya'],
    ),
      like('priya', 2));
  else if (v) (await say('priya', 'Good. It is nothing. It is only in the mornings.'), like('priya', 1));
  else
    (await say(
      'priya',
      'Do not. I mean it, Sen. I will be out for a month, and somebody will be standing in my place. Maybe you.',
    ),
      like('priya', -1));
  w.knee = ['tell', 'quiet', 'ice'][v];
  note(
    'Priya',
    v === 2
      ? 'Her knee hurts. You found the peas.'
      : v
        ? 'Her knee hurts. You promised to say nothing.'
        : 'Her knee hurts. You think Coach should know.',
  );
}
async function priyaplay() {
  await two('priya', {}, { do: 'talk', racket: true }, { night: true }, 'priya');
  await say(
    'priya',
    any([
      'To eleven. Loser buys the drinks. I am very thirsty.',
      'I had a bad day. Run for me.',
      'I have worked out how to beat you. Again.',
    ]),
  );
  const r = await play('priya', 'open', { lamp: { r: 13 } });
  learn('stamina', 0.4);
  await two('priya', { do: 'worn' }, { do: r.won ? 'worn' : 'hips', racket: true });
  await say(
    'priya',
    r.won
      ? any(['Again. Tomorrow. And the day after.', 'Do not tell my grandmother.'])
      : any(['Orange. Not the one with bits.', 'You were closer. I hate it.']),
  );
  await closer('priya', ['sen', 'priya']);
  await remark('priya');
  note(
    'Priya',
    r.won
      ? 'You beat her on the open court. She wants a rematch, daily, for ever.'
      : 'She ran you into the ground. You last a little longer now.',
  );
}
// the place you took from her
async function passed() {
  await two('priya', { do: 'idle' }, { do: 'cross', grim: true }, { night: true }, ['sen', 'priya']);
  await say('priya', 'I am not angry.');
  await tell('She is putting tape on a racket that does not need tape.', 'priya');
  await say('priya', 'We said both of us. All the way. I just thought that I would be in front.');
  const v = await pick(
    [
      ['You will be. Next week.', null, 0],
      ["I'm not going to say sorry.", null, 1],
      ['(Give her your water.)', null, 2],
    ],
    ['sen', 'priya'],
  );
  if (v === 1) (await say('priya', 'Good. If you had, I would have thrown this at you.'), like('priya', 2));
  else if (v)
    (await say('priya', 'It has bits in it.'), await tell('She drinks it anyway.', ['sen', 'priya']), like('priya', 2));
  else (await say('priya', 'Do not be nice about it. That is worse.'), like('priya', 1));
  note('Priya', 'You stand above her on the ladder. You talked about it. That helped a bit.');
}
// ---- Coach
async function heater() {
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -9.6, turn: PI / 2, do: 'hold', racket: true, look: 'coach' },
      coach: { x: 0.8, z: -9.7, turn: -PI / 2, do: 'cross', look: [-4, 1, -3] },
    },
    { night: true },
    ['sen', 'coach'],
  );
  await say('coach', 'Put the heater on, will you. They will be here in ten minutes.');
  await say('sen', 'Who?');
  await say('coach', 'And your shoes. Your mother will have my head if you play in those.');
  await tell(
    'There is no heater. There is a pale patch on the wall where one used to be. And Coach has never met your mother.',
    'sen',
  );
  clue('slip', 'She asked you to put on a heater that is not there any more.');
  if (
    await pick(
      [
        ['There is no heater, Coach.', null, 1],
        ['(Go and look for it.)', null, 0],
      ],
      ['sen', 'coach'],
    )
  ) {
    await tell('She looks at the wall. It takes her a second too long.', 'coach');
    await say('coach', 'I know that. I was testing you. Four corners.');
  } else {
    await tell('You walk to the wall and stand there for a while. When you come back, she is herself again.', 'sen');
    await say('coach', 'What are you standing about for? Four corners.');
  }
  const ok = await corners(w.stats, 0.05);
  await two('coach', { do: 'worn' }, { do: 'behind' });
  await say('coach', ok ? 'Your feet have stopped asking you where to go.' : 'Untidy. Better than last week. Untidy.');
  learn('footwork', 1.1);
  learn('smash', 0.8);
  note('Coach', 'She thought somebody else was coming. For a moment she thought that you were somebody else.');
}
async function drill() {
  await two('coach', {}, { do: 'cross' }, { night: true }, 'coach');
  await say(
    'coach',
    any([
      'Four corners. A little quicker than you would like.',
      'You are here again. Good. Corners.',
      'Nobody ever got worse by doing this.',
    ]),
  );
  const ok = await corners(w.stats, 0.05);
  await two('coach', { do: 'worn' }, { do: 'behind' });
  await say(
    'coach',
    ok
      ? any(['Clean.', 'Hm. Yes.'])
      : any(['Your left foot is lazy. Speak to it.', 'Tomorrow it will be better. Or it will not. Come anyway.']),
  );
  learn('footwork', 0.8);
  learn('speed', 0.4);
  await remark('coach');
  w.tired++;
  note('Coach', 'Four corners again. Your first step is a little quicker.');
}
// ---- Nico
async function nicoalone() {
  await two('nico', {}, { do: 'hold', racket: true, look: [3, 1.5, 0], turn: -0.6 }, { night: true }, 'nico');
  await tell('He is here alone. He has already put your side of the net in order, as if somebody might come.', [
    'sen',
    'nico',
  ]);
  move('nico', { look: 'sen', turn: -PI / 2 + 0.1 });
  await say('nico', 'No.');
  await tell('He is already walking to the other side.', ['sen', 'nico']);
  const r = await play('nico', 'open', { lamp: { r: 13 }, soft: 1.2 });
  await two('nico', { do: 'worn' }, { do: 'shoulder', racket: true });
  await tell(`${r.score[0]}-${r.score[1]}.`, ['sen', 'nico']);
  await say('nico', 'My father says you play like somebody he knew.', 'nico');
  await say('sen', 'Who?');
  await say('nico', 'He was already in the car.');
  clue('father', 'Nico told you, on the open court.');
  learn('control', 0.6);
  note('Nico', '"My father says you play like somebody he knew."');
}
async function frontrow() {
  await open(
    'hall',
    {
      nico: { x: 1.6, z: 3.4, turn: PI, do: 'hold', racket: true, look: [3.6, 0.9, -1] },
      sen: { x: -2.6, z: 6.4, turn: PI - 0.4, do: 'hold', racket: true, look: 'nico' },
    },
    { night: true, lamp: { x: 0.8, z: 2.6, r: 9 } },
    ['sen', 'nico'],
    { side: -1 },
  );
  await tell(
    'Nico is serving, by himself, to an empty hall. After every serve he looks at one chair in the front row.',
    'nico',
  );
  const v = await pick(
    [
      ['Who sits there?', null, 0],
      ['(Sit down in it.)', null, 1],
    ],
    ['sen', 'nico'],
  );
  if (v) {
    await open(
      'hall',
      {
        nico: { x: 1.6, z: 3.4, turn: PI, do: 'hold', racket: true, look: 'sen' },
        sen: { x: 4.4, z: 1.9, turn: -1.2, do: 'cross', look: 'nico' },
      },
      { night: true, lamp: { x: 2.4, z: 2.6, r: 9 } },
      'nico',
    );
    await say('nico', "Get off. That is somebody's.");
    await say('sen', 'He is not here.');
    await say('nico', '... Your foot is on the line. If you are going to sit there, at least look.');
    like('nico', 2);
  } else {
    await say('nico', 'Nobody.');
    await tell('It has a paper sign on it. RESERVED. It is his handwriting.', 'nico');
    like('nico', 1);
  }
  await say('nico', 'Well? Are you playing, or are you furniture?');
  const r = await play('nico', 'open', { lamp: { r: 13 }, soft: 0.8 });
  await two('nico', { do: 'worn' }, { do: 'shoulder', racket: true });
  await say(
    'nico',
    r.won
      ? 'That does not count. Do not write it on a wall.'
      : 'You got to the ones on your left tonight. You did not on Monday.',
  );
  if (!knows('father'))
    (await say('nico', 'My father says you play like somebody he knew.'),
      clue('father', 'Nico told you, under the last lamp.'));
  learn('control', 0.6);
  note('Nico', 'There is a chair in the front row that he keeps free. Nobody has sat in it for a long time.');
}
async function nicoplay() {
  await two('nico', {}, { do: 'shoulder', racket: true }, { night: true }, 'nico');
  await say('nico', any(['Fine. Eleven.', 'You again.', 'Do not talk. Serve.']));
  const r = await play('nico', 'open', { lamp: { r: 13 }, soft: 0.6 });
  await two('nico', { do: 'worn' }, { do: 'worn', racket: true });
  await say(
    'nico',
    r.won
      ? 'Hm. Tomorrow I will be better.'
      : any(['You think too long at the back.', 'Seven of those were gifts. Stop giving me things.']),
  );
  await closer('nico', ['sen', 'nico']);
  await remark('nico');
  learn('control', 0.4);
  note(
    'Nico',
    r.won
      ? 'You beat him with nobody watching. He did not say that it did not count.'
      : 'He beat you, and then he told you why. He does not do that for people.',
  );
}
// ---- the others
async function bet() {
  await two('femi', {}, { do: 'talk', racket: true }, { night: true }, 'femi');
  await say('femi', 'Bro. A bet. Eleven points. The loser carries both bags to the bus for a week.');
  const yes = await pick(
    [
      ['Deal.', 'His bag is enormous.', 1],
      ['What is in your bag?', null, 0],
    ],
    ['sen', 'femi'],
  );
  if (!yes) (await say('femi', 'Lunch. Second lunch. A small racket.'), await say('sen', 'Deal.', 'sen'));
  const r = await play('femi', 'open', { lamp: { r: 13 } });
  learn('smash', 0.7);
  await two('femi', { do: r.won ? 'idle' : 'worn' }, { do: r.won ? 'worn' : 'cheer', racket: true });
  await say(
    'femi',
    r.won
      ? 'It is okay. I like carrying things. Do you want a sandwich?'
      : 'Be careful with the front pocket. There is soup.',
  );
  await closer('femi', ['sen', 'femi']);
  await remark('femi');
  like('femi', 1);
  note(
    'Femi',
    r.won
      ? 'He carries your bag for a week, and tells everyone why.'
      : 'You carry his bag for a week. There is soup in it.',
  );
}
async function chess() {
  await two(
    'owen',
    {},
    { do: 'both' },
    { night: true, hold: { chess: 'owen' } },
    [-0.45, 1.55, -7.6, 0.6, 1.3, -9.6, 38],
  );
  await say('owen', 'Do you ever want to be bad at this? Only for a day. To see what it is like.');
  await say('sen', 'I was bad at it on Monday.');
  await say('owen', 'No. You lost. That is not the same thing.');
  hold('chess', null);
  move('owen', { do: 'hold', racket: true });
  await tell(
    'You play until the caretaker coughs. He laughs every time he loses a point. You try it once. It feels strange.',
    ['sen', 'owen'],
  );
  await play('owen', 'open', { lamp: { r: 13 } });
  await two('owen', { do: 'idle' }, { do: 'idle', racket: true });
  if (!knows('she')) {
    await say(
      'owen',
      'My dad used to do the scores here. He says there was a girl who was first for three years, and then it was as if she had never been here.',
      'owen',
    );
    clue('she', "Owen's dad did the scores. He remembers her.");
  } else
    await say('owen', 'My dad wants to meet you. He saw the racket through the window. He went very quiet.', 'owen');
  like('owen', 1);
  note('Owen', 'He is not very good, and he is happy. You thought about that on the bus.');
}
async function exam() {
  await two('dana', {}, { do: 'shoulder', racket: true }, { night: true }, 'dana');
  await say('dana', 'I will show you what you do. It will not be fun.');
  const r = await play('dana', 'open', { lamp: { r: 13 } });
  await two('dana', { do: 'worn' }, { do: 'talk', racket: true });
  await say(
    'dana',
    'When you are behind, you smash. When you are in front, you smash. When you are scared, you smash.',
    'dana',
  );
  await say('sen', 'And when I am tired?');
  await say('dana', 'Then you play well. Think about that.');
  learn('timing', 0.8);
  learn('control', 0.5);
  like('dana', 1);
  note('Dana', 'She told you what you do when you are scared. You see the shuttle a little earlier now.');
}
async function other(id) {
  await two(id, {}, { do: 'hold', racket: true }, { night: true }, id);
  await say(id, any(['Eleven?', 'I was hoping somebody would ask.', 'Go on, then.']));
  const r = await play(id, 'open', { lamp: { r: 13 } });
  await two(id, { do: 'worn' }, { do: 'worn', racket: true });
  await say(
    id,
    r.won ? any(['You are getting annoying.', 'Fair enough.']) : any(['Same time tomorrow?', 'I needed that.']),
  );
  await closer(id, ['sen', id]);
  await remark(id);
  like(id, 1);
  note(short(id), r.won ? 'You won on the open court.' : 'You lost on the open court. Nobody wrote it down.');
}

// ---- the backhand. Three people closed the same hole in three ways, and you will play it the way you learned it.
async function shown(id, way, said, fine, poor) {
  const k = await lesson(id, 'backhand', {
    stats: w.stats,
    moves: [...w.moves, 'backhand'],
    knack: { backhand: { k: 0.3, way } },
    said,
  });
  taught('backhand', id, 0.25 + 0.3 * k, { way });
  await two(id, { do: 'worn' }, { do: id === 'coach' ? 'behind' : 'hold', racket: id !== 'coach' });
  await say(id, k > 0.75 ? fine : poor, id);
}
async function bhcoach() {
  await two('coach', {}, { do: 'cross', look: [0, 1.5, -13] }, { night: true }, ['sen', 'coach']);
  await tell('She is standing with her back to the net, and does not turn round when you come in.', 'coach');
  await say('coach', 'Where am I looking?');
  await say('sen', 'At the wall.');
  await say('coach', 'Where is the net?');
  await say('sen', 'Behind you.');
  await say(
    'coach',
    'It will still be there in a second. You keep turning round to check. Nobody has ever stolen a net.',
    'coach',
  );
  await say(
    'coach',
    'Thumb flat on the wide side. High, and all the way to the back. It does not have to win. It has to give you time to come home.',
    'coach',
  );
  await shown(
    'coach',
    'high',
    ['Do not look at the net.', 'Thumb. Flat.', 'Higher. You want time.', 'You turned round again. It is still there.'],
    'It goes up, and you go home. That is all it is.',
    'It is ugly, and it is short. On Friday it will be ugly, and longer.',
  );
  await say('coach', 'She cried for a week over that shot. Then nobody ever played to her left again.');
  if (!knows('she')) clue('she', 'Coach: "She cried for a week over that shot."');
  await tell('This time you do not ask who.', ['sen', 'coach']);
  note('The backhand', "Coach's way: high, and all the way to the back. It gives you time to get home.");
}
async function bhnico() {
  await two('nico', {}, { do: 'hold', racket: true, look: [-2, 1, 4] }, { night: true }, 'nico');
  if (w.truth.bag !== 'now') {
    await say('nico', 'You want something. You have the face.', 'nico');
    await say('sen', 'Your backhand.');
    await say('nico', 'I wanted my bag.', 'nico');
    await say('nico', 'Five points off me. Then I will show you one time.');
    const r = await play('nico', 'open', { lamp: { r: 13 }, soft: 0.6 });
    await two('nico', { do: 'worn' }, { do: 'shoulder', racket: true });
    if (!r.won && r.score[0] < 5) {
      await say('nico', `${word(r.score[0]).replace(/^./, c => c.toUpperCase())}. No.`, 'nico');
      w.done.bhnico = 0; // he will still be there tomorrow
      return void note(
        'Nico',
        'You asked him for his backhand. He asked you for five points, and you did not have them.',
      );
    }
    await say('nico', 'Hm. One time.', 'nico');
  } else {
    await say('nico', 'I saw it. On Monday. Dana was not even trying.', 'nico');
    await say('nico', 'You carried a bag for me. I do not like owing people.');
  }
  await say(
    'nico',
    'Everybody will tell you to clear it high. That is for people who need a rest. I hit it flat and early, and they are the ones who have no time.',
    'nico',
  );
  await shown(
    'nico',
    'punch',
    ['Earlier.', 'Flat. It is not a present.', 'You waited. Why did you wait?', 'Late. Late is a habit.'],
    'Good. Now I have to find something else against you. That is annoying.',
    'Now you know how. Being able to is your problem.',
  );
  await say('sen', 'Who showed you?');
  await say('nico', 'My father. I was six. He did not let me go in for dinner until I had ten.', 'nico');
  await tell('He says it the way other people tell you about a holiday.', ['sen', 'nico']);
  note('The backhand', "Nico's way: flat and early. It takes their time away, but it leaves you none either.");
}
async function bhpriya() {
  await two('priya', {}, { do: 'hips', racket: true }, { night: true }, 'priya');
  await say(
    'priya',
    'Okay. I am small, and everybody plays to my left as well. Since I was nine. Do you know what I do?',
    'priya',
  );
  await say('sen', 'You run.');
  await say(
    'priya',
    'I run, and then I hit it to where they are not. They are always standing in the corner they came from. So: across. Every time. The long way.',
    'priya',
  );
  await shown(
    'priya',
    'cross',
    [
      'Across!',
      'She is standing right there. The other side!',
      'Turn your back. All of it. The whole back.',
      'You are being polite to it.',
    ],
    'Oh, that is horrible. I would hate to play you. I am going to hate playing you.',
    'Half of them went across. That is half more than yesterday.',
  );
  await say('priya', 'And if you use it against me I will cry, and then I will win.', 'priya');
  like('priya', 1);
  note(
    'The backhand',
    "Priya's way: across the court, the long way. They have to run, but if it is short, it is a present.",
  );
}
const hole = () => !can('backhand');
// ---- the jump, in the last week
async function jumped(id, said, fine, poor) {
  const k = await lesson(id, 'jump', {
    stats: w.stats,
    moves: [...w.moves, 'jump'],
    knack: { ...w.knack, jump: { k: 0.3 } },
    said,
  });
  taught('jump', id, 0.3 + 0.35 * k);
  await two(id, { do: 'worn' }, { do: 'hold', racket: true });
  await say(id, k > 0.75 ? fine : poor, id);
}
async function jnico() {
  await two('nico', {}, { do: 'cross', look: 'sen' }, { night: true }, ['sen', 'nico']);
  await tell(
    'He is standing on your side of the net. He has a basket of shuttles. You had not arranged anything.',
    'nico',
  );
  await say('nico', 'Your mother drove me eleven kilometres.', 'nico');
  await say('sen', 'That is all right.');
  await say('nico', 'It is not a thank-you. It is a jump.', 'nico');
  await say('nico', 'You jump when you see it. By then it is on its way down, and so are you. Jump before.');
  await say('sen', 'Before what?');
  await say('nico', 'Before you know.', 'nico');
  await jumped(
    'nico',
    [
      'You waited until you knew.',
      'Before!',
      'That was a hop. I said jump.',
      'You are looking at your feet. They are still there.',
    ],
    'There. Now you are going to beat me with it some day, and I will have to say that I showed you.',
    'Three out of ten. I had one out of ten on my first day. He counted.',
  );
  learn('timing', 0.6);
  like('nico', 1);
  note('The jump', 'Nico showed you. "Jump before you know." It is not a thank-you, he says.');
}
async function jmilo() {
  await two('milo', {}, { do: 'talk', racket: true }, { night: true }, 'milo');
  await say('milo', 'You want to JUMP? You have come to the right man. You have come to the ONLY man.', 'milo');
  await say(
    'milo',
    'Everybody thinks it is the legs. It is not the legs. You have to be a little bit annoyed with the ceiling.',
  );
  await say('sen', 'How do you land?');
  await say('milo', 'That is a very good question, and nobody has ever asked me.', 'milo');
  await jumped(
    'milo',
    [
      'HIGHER.',
      'The ceiling is laughing at you!',
      'You landed. Great. That is half of it.',
      'BOOM! No. Not boom. Nearly boom.',
    ],
    'BOOM! Did you HEAR that? Somebody ring his mother!',
    'You are going to hurt tomorrow, bro. It is a good kind of hurt. It is mostly the other kind.',
  );
  learn('jump', 1.2);
  learn('smash', 0.6);
  note('The jump', 'Milo showed you. It is very high and rather wild. "Be a little bit annoyed with the ceiling."');
}
async function jpriya() {
  await two('priya', {}, { do: 'hips', racket: true }, { night: true }, 'priya');
  await say(
    'priya',
    'I cannot jump high. I have jumped with a bad knee since I was twelve. So I know the only part that matters.',
    'priya',
  );
  await say('sen', 'What part?');
  await say(
    'priya',
    'Coming down. Everybody goes up. Then they stand there and admire it. Come down on the back foot and already be running.',
    'priya',
  );
  await jumped(
    'priya',
    ['And run!', 'You are admiring it.', 'Back foot. Then go. Then go!', 'You were in the air for a week.'],
    'You came down running. Did you feel that? You were already leaving.',
    'You fell over twice, and you got up running both times. That is the lesson, actually.',
  );
  learn('footwork', 0.7);
  learn('stamina', 0.7);
  like('priya', 1);
  note('The jump', 'Priya showed you. Not how to go up, but how to come down and already be running.');
}
const floor = id => () => w.week >= 6 && !can('jump') && w.rival !== id;
// ---- open week: the loser tells the truth. Every one of them has a rule of their own.
async function truth(id, hello, set, qs, theirs) {
  await two(id, {}, { do: 'talk', racket: true }, { night: true }, id);
  for (const t of hello) await say(id, t, id);
  const r = await play(id, 'open', { lamp: { r: 13 }, ...set });
  await two(id, { do: r.won ? 'hold' : 'tired' }, { do: r.won ? 'tired' : 'hold', racket: true });
  await tell(`${r.score[0]}-${r.score[1]}. ${r.won ? 'You may ask.' : 'You lost. You have to answer.'}`, ['sen', id]);
  if (r.won) {
    const list = qs().filter(Boolean),
      [, answer, after] =
        list[
          await pick(
            list.map((q, i) => [q[0], null, i]),
            ['sen', id],
          )
        ];
    for (const [who, text] of answer) who ? await say(who, text, who) : await tell(text, id);
    after?.();
    note(short(id), 'You won, and got one true answer.');
  } else await theirs();
}
async function tnico() {
  await truth(
    'nico',
    ['I give you five points. If you still lose, you answer.', 'If I lose, I will answer. That has not happened yet.'],
    { from: [5, 0], soft: 0.9 },
    () => [
      [
        'What does your father say in the car?',
        [
          ['nico', 'The score. He says the score, and then he puts the news on.'],
          ['sen', 'And if you win?'],
          ['nico', 'Then he says the score, and then he puts the news on.'],
        ],
      ],
      [
        'Whose photo is face down in the drawer?',
        [
          [
            'nico',
            'His. And somebody has been cut off at the edge. You can see a hand. It is holding a racket like yours.',
          ],
        ],
        () => clue('photo', "In the photo at Nico's there is a hand at the edge, with a racket like yours."),
      ],
    ],
    async () => {
      await say('nico', 'Why do you look at the door? You win a point, and you look at the door. Every time.', 'nico');
      const v = await pick(
        [
          ['My mother is outside. She never comes in.', 'You have never said it out loud.', 1],
          ['I do not look at the door.', null, 0],
        ],
        ['sen', 'nico'],
      );
      if (!v)
        return void (
          await say('nico', 'Fine. That was a lie, and the game is stupid.', 'nico'),
          like('nico', -1),
          note('Nico', 'He asked why you look at the door. You said that you do not.')
        );
      await tell('He thinks about it. He bounces the shuttle on his racket, four times.', 'nico');
      await say('nico', 'Mine comes in.', 'nico');
      await say('nico', 'It is not what you think it is.');
      like('nico', 2);
      note('Nico', 'You told him why you look at the door. "Mine comes in. It is not what you think it is."');
    },
  );
}
async function tdana() {
  await truth(
    'dana',
    ['To three. I do not need more than that to know somebody.'],
    { target: 3, soft: 0.3 },
    () => [
      [
        'Why do you keep her secret?',
        [
          [
            'dana',
            'Because the day I say it, somebody takes her keys away, and then she sits in a chair next to a window.',
          ],
          ['dana', 'I am leaving in June. I have decided to be a coward about it until June.'],
        ],
      ],
      [
        'What did your sister see?',
        [
          [
            'dana',
            'Coach, at night, with a pot of white paint. She painted the rule, and the wall, and some of the floor.',
          ],
          ['dana', 'My sister thought that she was laughing. Then she went closer.'],
        ],
        () => clue('waits', "Dana's sister saw Coach paint over it, at night."),
      ],
    ],
    async () => {
      await say('dana', 'What did she make you promise? In the bus.', 'dana');
      const v = await pick(
        [
          ['Not a word, until after the District.', null, 1],
          ['Nothing.', null, 0],
        ],
        ['sen', 'dana'],
      );
      if (v)
        (await say('dana', 'She said the same to me. Last year. After the District.', 'dana'),
          await tell('You both do the sum. It is not a difficult one.', ['sen', 'dana']),
          like('dana', 2),
          note('Dana', 'Coach asked her for the same thing. Last year.'));
      else
        (await say('dana', 'Hm. You looked to the left.', 'dana'),
          note('Dana', 'She asked what you had promised. She did not believe the answer.'));
    },
  );
}
async function tjo() {
  await truth(
    'jo',
    ['I start with eight points. It is only fair. I am an artist.', 'If I win I may ask you ANYTHING.'],
    { from: [0, 8], soft: -2.6 },
    () => [
      [
        'What is your film about?',
        [
          ['jo', 'You.'],
          ['sen', 'I thought it was about a samurai.'],
          [
            'jo',
            'You win a point, and then you look at the door. I have it forty-one times. I have never known what to do with it.',
          ],
        ],
      ],
      [
        'Is there something you are not telling me?',
        [
          [
            'jo',
            w.secret === 'cut'
              ? 'I never deleted it. The bus. I said that I had. I am sorry. I look at it sometimes.'
              : 'There is always something. I wait for a good moment. There is never a good moment.',
          ],
        ],
      ],
    ],
    async () => {
      await say('jo', 'I WON. Okay. Okay. Serious. Who do you play for?', 'jo');
      await pick(
        [
          ['For me.', null, 0],
          ['I do not know.', null, 1],
        ],
        ['sen', 'jo'],
      );
      await tell('She looks at you through the phone, although it is switched off.', 'jo');
      await say('jo', 'I have forty-one pictures that say something else.', 'jo');
      note('Jo', 'She started with eight points and won. She has you on film, looking at the door, forty-one times.');
    },
  );
}
async function tfemi() {
  await truth(
    'femi',
    ['To seven, bro. But I only smash. Everything. Also when it is stupid.'],
    { target: 7, soft: -0.7, rage: true },
    () => [
      w.road === 'wait' && [
        'Are you angry about Saltmere?',
        [
          ['femi', 'I had not slept for four days, bro. And then I did not even get to lose.'],
          ['femi', 'Were you awake? In front? Did you see the tower?'],
          [null, 'You won. You do not have to answer. You notice that you are looking at the floor.'],
        ],
      ],
      ['Why do you always say sorry?', [['femi', 'I am big. If I do not say it first, people think that I meant it.']]],
      ['What scares you?', [['femi', 'That I am only loud. That one day it is quiet, and then there is nothing.']]],
    ],
    async () => {
      await say('femi', 'Do you like us, bro? Not the badminton. Us.', 'femi');
      const v = await pick(
        [
          ['Yes.', 'It takes you a second.', 1],
          ['I had not thought about it.', 'It is true.', 0],
        ],
        ['sen', 'femi'],
      );
      await say(
        'femi',
        v
          ? 'Okay. You can say it, you know. We do not charge.'
          : 'That is fair. Think about it, though. We think about you.',
        'femi',
      );
      like('femi', 2);
      note('Femi', 'He asked if you like them. Not the badminton. Them.');
    },
  );
}
const openweek = () => w.week === 4;
// ---- what you see of it before you go over to them
const DECK = {
  jo: [
    ['tjo', 4, 'She wants to start with eight points.', tjo, openweek],
    ['film', 1, 'She has a lamp, a bathrobe and no script.', film],
    ['tapes', 1, 'She has found something in a cupboard.', tapes],
    [null, 1, 'She is terrible. It is the best hour of the week.', joplay],
  ],
  priya: [
    ['jpriya', 6, 'She jumps, lands, and is gone before you can look.', jpriya, floor('priya')],
    ['bhpriya', 3, 'She is running backwards, on purpose.', bhpriya, hole],
    ['passed', 1, 'She has not looked at you all evening.', passed, () => rank() < rankOf('priya')],
    ['pact', 1, 'She does not let it touch the floor.', pact],
    ['knee', 2, 'She is stretching one leg, again and again.', knee],
    [null, 1, 'She will make you run.', priyaplay],
  ],
  coach: [
    ['bhcoach', 3, 'She is standing with her back to the net.', bhcoach, hole],
    ['broom', 1, 'She is holding out a broom.', broom],
    ['heater', 2, 'She is looking at a wall.', heater],
    [null, 1, 'Four corners. She has all night.', drill],
  ],
  nico: [
    [
      'jnico',
      6,
      'He is on your side of the net, with a basket.',
      jnico,
      () => floor('nico')() && (w.truth.father === 'now' || w.bond.nico >= 3),
    ],
    ['tnico', 4, 'Five points start, he says. The loser answers.', tnico, openweek],
    ['bhnico', 3, 'He is hitting one shuttle into one corner, again and again.', bhnico, hole],
    ['nicoalone', 1, 'He is here alone. He will say no. He will play.', nicoalone],
    ['frontrow', 2, 'He is serving to nobody.', frontrow],
    [null, 1, 'He would never ask you.', nicoplay],
  ],
  milo: [
    ['jmilo', 6, 'He is in the air. He is often in the air.', jmilo, floor('milo')],
    [null, 1, 'He will show you something, whether you want it or not.', () => other('milo')],
  ],
  femi: [
    ['tfemi', 4, 'He will only smash. The loser tells the truth.', tfemi, openweek],
    ['bet', 1, 'He wants to bet about something.', bet],
    [null, 1, 'Loud, and glad to see you.', () => other('femi')],
  ],
  owen: [
    ['chess', 1, 'He is alone with a pocket chess set.', chess],
    [null, 1, 'He always has time.', () => other('owen')],
  ],
  dana: [
    ['tdana', 4, 'To three, she says. That is enough to know somebody.', tdana, openweek],
    ['exam', 1, 'She is writing something down about you.', exam],
    [null, 1, 'She does not waste her evenings.', () => other('dana')],
  ],
};
export const next = id =>
  DECK[id].find(([key, week, , , when]) => (!key || !did(key)) && w.week >= week && (!when || when()));
export async function visit(id) {
  const [key, , , go] = next(id);
  if (key) once(key);
  await go();
  saw(id);
  await curious(id);
}
// The trophy cupboard is seen by two ways into it: Jo's, and your own.
export async function cupboard() {
  await tell(
    'Cups, ribbons, a stuffed otter. Every year has its photo. Between two of them the dust has a clean, square hole in it.',
    [-2.75, 1.62, -9.6, -3.35, 1.42, -12.2, 38],
  );
  clue('photo', 'You saw the clean square in the dust.');
}

// What you did not choose tonight: the edge of it, on your way out. Each is seen once.
const EDGE = {
  film: 'Through the side door you see a light sliding along a wall, and somebody in a bathrobe who is not you.',
  tapes:
    'Jo is kneeling on the floor in front of the trophy cupboard. She holds up two fingers, and then one. You do not know what she is counting.',
  pact: 'Priya is keeping a shuttle in the air by herself. She is talking to it.',
  knee: 'Priya is standing in a dark corner with something frozen in her hand. When she sees you she puts it behind her back.',
  passed: 'Priya is taping a racket that does not need tape. She does not look up.',
  broom: 'Coach is sweeping a floor that is already clean. She is telling it something.',
  heater: 'Coach is standing in front of an empty piece of wall with her hands out, as if it were warm.',
  nicoalone: 'You can hear one racket and one shuttle until you are round the corner. He is the last one there.',
  frontrow: 'There is a paper sign on a chair in the front row. You are too far away to read it.',
  exam: 'Dana closes her notebook when you walk past. You have seen your own name in it.',
  chess: 'Owen is playing chess against himself. He turns the board round, and is pleased for the other one.',
  bhcoach: 'Coach is standing with her back to the net. She plays a shot with no shuttle, and it is beautiful.',
  bhnico:
    'Nico is hitting one shuttle into one corner. Next to the line lies a row of ten. He counts them, and starts again.',
  tnico: 'Nico is waiting on the court with the score already set: five to nothing, for whoever comes. Nobody comes.',
  tdana:
    'Dana has just beaten Greta, three-nothing. Greta is telling her something, very quietly, and Dana has not written it down.',
  tjo: 'Jo is showing Owen something on her phone. When she sees you she turns it over.',
  tfemi:
    'Femi has lost to Aoife. Whatever he had to say, they are both down on the floor now, and she is the one who is talking.',
  jnico: 'There is a basket of shuttles on your side of the net. Nico is standing next to it. He looks at the clock.',
  jmilo: 'There is a bang from the hall, and then a small one. "I AM FINE," says Milo to nobody.',
  jpriya: 'Priya jumps, and lands, and is already running, and there is nobody there to see it.',
  bhpriya: 'Priya is running backwards in the dark. She waves without turning round.',
};
// Who is seen in it, a little way off: [people, what they hold, camera]
const FAR = [-0.6, 1.5, -5.6, 0.3, 1.1, -10.6, 34];
const alone = (id, a, hold, cam = FAR) => [{ [id]: { x: 0.4, z: -10.4, turn: -0.6, ...a } }, hold, cam];
const GLIMPSE = {
  film: [
    {
      owen: { x: 1.3, z: -10.9, turn: -0.9, do: 'hold', racket: true, look: 'jo' },
      jo: { x: -0.6, z: -10, turn: 1.8, do: 'film', look: 'owen' },
    },
    { phone: 'jo' },
    FAR,
  ],
  tapes: alone(
    'jo',
    { x: -2.6, z: -11.2, turn: -2.6, do: 'knees', look: [-3.3, 1.2, -12.3] },
    null,
    [-0.6, 1.5, -6.6, -2.4, 1.1, -11.6, 36],
  ),
  pact: alone('priya', { do: 'give', look: [-0.6, 1.9, -8.4] }, { shuttle: 'priya' }),
  knee: alone('priya', { do: 'hold', look: [-0.6, 1.3, -8] }, { peas: 'priya' }),
  passed: alone('priya', { do: 'study', look: 'racket' }, { tape: 'priya' }),
  broom: alone('coach', { do: 'sweep', look: [0, 0.1, -9.6] }, { broom: 'coach' }),
  heater: alone('coach', { x: -1.2, z: -11.3, turn: PI + 0.5, do: 'reach', look: [-1.4, 1.2, -12.4] }),
  nicoalone: alone('nico', { do: 'hold', racket: true, look: [3, 1.5, -4], turn: 0.5 }),
  exam: alone('dana', { do: 'study', look: 'book' }, { book: 'dana' }),
  chess: alone('owen', { do: 'both', look: [0.1, 0.9, -9.4] }, { chess: 'owen' }),
  bhcoach: alone('coach', { do: 'hold', racket: true, turn: -2.2, look: [-3, 1.6, -12] }),
  bhnico: alone('nico', { do: 'hold', racket: true, look: [-2, 0.4, -7] }),
  tnico: alone('nico', { do: 'hips', racket: true, look: [-3, 1.4, -6] }),
  tdana: [
    {
      dana: { x: 0.7, z: -10.4, turn: -1.2, do: 'hold', racket: true, look: 'greta' },
      greta: { x: -0.5, z: -10.5, turn: 1.2, do: 'talk', racket: true, look: 'dana' },
    },
    null,
    FAR,
  ],
  tjo: [
    {
      jo: { x: 0.7, z: -10.4, turn: -1.1, do: 'phone', look: 'owen' },
      owen: { x: -0.2, z: -10.6, turn: 1, do: 'pockets', look: 'jo' },
    },
    { phone: 'jo' },
    FAR,
  ],
  tfemi: [
    {
      femi: { x: 0.8, z: -10.5, turn: -0.5, do: 'knees', look: [0.3, 0.3, -9.4] },
      aoife: { x: 0, z: -10.6, turn: 0.7, do: 'knees', look: 'femi' },
    },
    null,
    FAR,
  ],
  jnico: alone('nico', { do: 'cross', look: [-3, 2.4, -8] }),
  jmilo: alone('milo', { do: 'hips', racket: true, look: [-0.4, 0.4, -9.4] }),
  jpriya: alone('priya', { do: 'worn', racket: true }),
  bhpriya: alone('priya', { do: 'reach', racket: true, look: [-4, 1.4, -4] }),
};
export async function edge(ids) {
  const seen = ids.map(id => next(id)[0]).filter(k => EDGE[k] && !w.done[`e${k}`]);
  if (!seen.length) return;
  const k = seen[w.day % seen.length];
  w.done[`e${k}`] = w.day + 1;
  (w.edges ??= []).push(k);
  const [who, hold, cam] = GLIMPSE[k] ?? [{}, null, [0.2, 1.5, -4.6, 0.6, 1.15, -11, 46]];
  await open('hall', who, { night: true, lamp: { x: 0.2, z: -10.4, r: 9 }, ...(hold && { hold }) }, cam);
  await tell(EDGE[k], cam);
}
