// Freshman year, week one.
import {
  w,
  say,
  tell,
  ask,
  open,
  day,
  match,
  move,
  inCar,
  hold,
  offer,
  racketIn,
  shot,
  ahead,
  paintRules,
  board,
  ui,
  sound,
  hall,
  sfx,
  easy,
  pick,
  two,
  PI,
} from './kit.js';
import { play, challenge, rank, rankOf, full, short, like, learn, note, clue, NUM, times, word, once } from './year.js';
import { FOES, duelist } from './foes.js';
import { evening } from './evening.js';
import { points, king } from './ladder.js';
const WALL = [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34],
  LIST = [1.8, 1.45, -10.95, 2.02, 1.21, -12.4, 36];

export async function monday() {
  await day(0, 'Monday', 'Riverside High. Tryouts at four. It is ten past.');
  board();
  await open(
    'hall',
    {
      sen: { x: 0.9, z: -10.3, turn: PI, look: [2.05, 1.6, -12.3] },
      coach: { x: -1.7, z: -10.6, turn: PI / 2, do: 'behind', look: 'sen' },
    },
    {},
    [-1.2, 1.7, -6.6, 0.5, 1.75, -12, 42],
  );
  await tell('You are late. You have the wrong shoes. You do not have a racket.');
  await tell('Thirteen names in ink. Yours is at the bottom, in pencil.', LIST);
  move('sen', { look: 'coach', turn: -PI / 2 - 0.2 });
  await say('coach', 'Arai.');
  const late = await ask(["Sorry I'm late.", '(Say nothing.)'], ['coach', 'sen']);
  if (late) await say('coach', 'Good. No excuse. Where is your racket?');
  else await say('coach', 'Sorry is for people who ran. Where is your racket?');
  await say('sen', "I don't have one.");
  move('coach', { do: 'give' });
  offer('coach');
  await tell('She digs in the lost property box and holds something out without looking at it.', ['coach', 'sen']);
  offer(null);
  move('coach', { do: 'behind' });
  move('sen', { do: 'study', racket: true });
  racketIn('sen');
  await say('coach', "It's old. So am I. It works.");
  move('sen', { look: [0.6, 1.2, -10.4] });
  await tell(
    'There is an M cut into the frame. Next to it was another letter. Somebody has scratched it out so hard that the wood is torn.',
    'sen',
    { near: 0.86 },
  );
  move('sen', { look: 'coach' });
  await say('sen', 'Whose was it?');
  await say('coach', "Nobody's. That is what lost property means.");
  await tell('She said that too fast.', ['coach', 'sen']);
  clue('racket', 'Coach threw it at you.');
  await tell('Four rules on the wall. The fourth one is under white paint.', WALL);
  clue('rule', 'It is on the wall.');
  if (!(await ask(["What's the fourth one?", '(Leave it.)']))) {
    move('sen', { look: [0, 2.6, -12.3] });
    await say('sen', "What's the fourth one?");
    move('sen', { look: 'coach' });
    await say('coach', 'Damp.~');
  }
  await open(
    'hall',
    {
      sen: { x: 0.7, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'nico' },
      nico: { x: 2.5, z: -9.2, turn: -PI / 2, do: 'shoulder', racket: true, look: 'coach' },
      coach: { x: 1.5, z: -11.2, turn: 0, do: 'cross', look: 'nico' },
    },
    { score: 'tense' },
    'nico',
  );
  await say('nico', 'Is this the last one? Good. I have a lesson at five.');
  move('nico', { look: 'sen' });
  await tell('Nico Vale. All in white. First on the list for as long as there has been a list.', ['sen', 'nico'], {
    side: -1,
  });
  await say('coach', 'Court one. First to eleven. The loser goes home.');
  await say('nico', "Don't watch the shuttle. Watch me. It'll be quicker.");
  await duel();
}
// Which lamps are left when so many games have been played.
const LAMPS = [null, { r: 19 }, { r: 14.5 }, { r: 11.5 }, { r: 9.4 }],
  lampsAt = n => LAMPS[Math.min(n, 4)];
// One more row goes out: the whole hall is seen, a switch falls at the other end, and there is a little less of everything.
async function rowOut(n) {
  if (n > 4) return;
  const last = n === 4,
    was = lampsAt(n - 1) ?? { r: 30 },
    at = { from: [-0.25, 1, 0.3], dark: 0.95 };
  await ui.curtain(true);
  ui.hush();
  hall.venue({ kind: 'school', crowd: -1, night: true });
  hall.lamp({ ...at, ...was, dark: n === 1 ? 0 : 0.95 });
  shot([3.4, 1.7, 12.9, -0.3, 3.3, -3, 58]);
  await ui.curtain(false);
  await ui.wait(ui.auto.on ? 50 : 1000);
  sound.clunk();
  hall.lamp({ ...at, ...lampsAt(n) });
  await ui.wait(ui.auto.on ? 50 : last ? 1500 : 1100);
}
async function duel() {
  const SAID = [
    {
      mine: [
        'Next.',
        'Wrong shoes.',
        'Too short.',
        'You wait for it. Go and get it.',
        'Boring.',
        'Are you even trying?',
      ],
      theirs: ['Lucky.', 'That was out. Fine. In.', 'Do that once more. I dare you.'],
    },
    {
      mine: ['I said next.', 'Same corner. Same mistake.', 'Better. Still out.', 'I could do this with my eyes shut.'],
      theirs: ['Fine.', 'Stop running at me.'],
    },
    {
      mine: ['Go home, Arai.', 'You are bleeding. Your knee.', 'It does not hurt? Liar.'],
      theirs: ['How are you still standing?', '...'],
    },
    { mine: ['Why?', 'Why are you smiling?', 'Stop smiling.'], theirs: ['No.', 'NO.'] },
    { mine: ['Stay down.', 'My lesson started an hour ago.', 'Just stay down.'], theirs: ['...', 'Who are you?'] },
  ];
  let five = false,
    left = false;
  const who = (n, sen = 'tired') => ({
    sen: { x: -0.75, z: 2.5, turn: PI - 0.6, do: sen, racket: true, look: 'nico' },
    nico: { x: 0.4, z: 1.2, turn: -0.7, do: n > 2 ? 'worn' : 'shoulder', racket: true, look: 'sen' },
    coach: { x: 3.4, z: -0.4, turn: -1.2, do: 'behind', look: 'sen' },
  });
  for (;;) {
    const n = w.duels++,
      more = {
        night: n > 0,
        score: 'tense',
        lamp: n ? { x: 0, z: 0, from: [0.55, 0.9, -0.25], ...lampsAt(n) } : undefined,
      };
    let high = 0;
    const r = await match('nico', {
      target: 11,
      lamp: lampsAt(n),
      stats: w.stats,
      foe: duelist(n, easy.on),
      said: SAID[Math.min(n, 4)],
      skipped: [n < 2 ? n + 1 : 5, 11],
      eye: ([me, him], won) => {
        if (!won || me <= high) return null;
        high = me;
        if (five || !n) return me === 5 && !five ? 'Five. Coach writes something down.' : null;
        return me === 3 ? 'Three. He has stopped talking.' : me === 4 ? 'Four. One more.' : me === 5 ? 'FIVE.' : null;
      },
    });
    const had = r.score[0],
      now = had >= 5 && !five;
    five ||= had >= 5;
    await open('hall', who(n), more, n > 2 ? 'nico' : ['sen', 'nico']);
    if (r.won) {
      w.beat++;
      w.heat = 1;
      sound.tune(0);
      await tell(`${had}-${r.score[1]}. The hall is so quiet that you can hear the lamps.`, 'sen');
      await say('nico', 'That was to eleven. Play me to twenty-one some time.');
      await open(
        'hall',
        {
          nico: { x: -1.7, z: -10, turn: -2, do: 'hold', racket: true, look: 'father' },
          father: { x: -4.5, z: -11.2, turn: 0.8, do: 'study', look: 'watch' },
        },
        {
          night: n > 0,
          hold: { watch: 'father' },
          lamp: n ? { x: -3.6, z: -10.4, r: 7, from: [0.55, 0.9, 0.4], dark: 0.93 } : undefined,
        },
        [-0.6, 1.6, -7.3, -4, 1.25, -11, 36],
      );
      await tell(
        'He looks at the doorway. A tall man in a good coat has been standing there. The man looks at his watch, and goes.',
      );
      break;
    }
    if (now) {
      // five points: the name stays on the wall
      sound.low(38);
      await tell(
        `${had}-${r.score[1]}. You lost. But you took ${NUM[had]?.toLowerCase() ?? had} points off Nico Vale, and nobody here has done that this year.`,
        'sen',
      );
      await say('nico', n ? 'What is wrong with you?' : 'Beginner. Lucky beginner.', 'nico');
      await say('coach', 'The name stays.', 'coach');
      if (
        await ask(
          [
            ['Again.', 'Five is not eleven.'],
            ['Enough.', 'You can hardly hold the racket.'],
          ],
          ['sen', 'nico'],
        )
      )
        break;
    } else if (five) {
      await say('nico', ['Enough.', 'Please go home.', 'You are not normal.'][n % 3]);
      if (
        await ask(
          [
            ['Again.', 'He is tired too. He would never say so.'],
            ['Enough.', 'You can hardly hold the racket.'],
          ],
          ['sen', 'nico'],
        )
      )
        break;
    } else {
      await say(
        'nico',
        [
          'Next.',
          'I said next. That means you go home.',
          "Everybody has gone. She's turning off the lights.",
          'What is wrong with you?',
          'You lost. You keep losing. Do you not notice?',
        ][Math.min(n, 4)],
      );
      if (!n) {
        await say('coach', `${NUM[had] ?? had} point${had === 1 ? '' : 's'}.`, 'coach');
        await say('coach', 'Five. Take five off him in one game, and your name stays on that wall.', 'coach');
      }
      const go = [
        [
          'Again.',
          [
            'Nobody asks twice.',
            'One more row of lamps goes out.',
            'There is one lamp left.',
            'You needed five. You had ' + (NUM[had]?.toLowerCase() ?? had) + '.',
          ][Math.min(n, 3)],
        ],
      ];
      if (!left) go.push(['Go home.', 'Then your name comes off the wall.']);
      if (n > 3 && !easy.on) go.push(['Make it very easy.', 'For everything. You can change it back at the start.']);
      const what = go[await ask(go, ['sen', 'nico'])][0];
      if (what === 'Go home.') {
        left = true;
        move('sen', { do: 'hold', turn: -2.2, look: [-7, 1.4, -8] });
        sound.steps(6, 0.55);
        await tell('You get as far as the door. The racket is still in your hand.', 'sen');
        await say('nico', 'Forgot something?', 'nico');
        move('sen', { turn: PI - 0.6, look: 'nico' });
      }
      if (what.startsWith('Make')) easy.on = true;
    }
    move('sen', { do: 'hold' });
    if (n > 1) sound.tune(n);
    await say('sen', 'Again.');
    await rowOut(n + 1);
  }
  await open(
    'hall',
    {
      sen: { x: -0.3, z: -9.9, turn: 0.5, do: 'worn', racket: true, look: 'coach' },
      coach: { x: 0.9, z: -9.1, turn: -PI / 2 - 0.5, do: 'hips', look: 'sen' },
    },
    { night: true, lamp: { r: 5.2, dark: 0.97 } },
    ['sen', 'coach'],
  );
  await say('coach', 'How many?');
  await say('sen', w.duels > 6 ? 'I stopped counting.' : `${NUM[w.duels]}.`);
  await say(
    'coach',
    w.beat
      ? 'And you won one. In those shoes.'
      : w.duels > 2
        ? 'Most people stop at one. People with friends stop at one.'
        : w.duels > 1
          ? 'Most people stop at one.'
          : 'Five points in one game. Sensible, to stop there. I did not ask for sensible.',
  );
  await say('coach', "The team is ten. You are number fourteen. Tomorrow, six o'clock.");
  shot(['sen', 'coach']);
  await ui.wait(ui.auto.on ? 0 : 500);
  sound.clunk();
  hall.lamp({ x: -0.3, z: -9.6, r: 5, dark: 1, from: [-1, 0.5, -0.4], at: -10 });
  hall.lamp({ x: 40, z: 40, r: 1, dark: 0.93, from: [-1, 0.5, -0.4], at: -10 });
  await tell('She turns off the last lamp while you are still standing under it.');
  like('nico', w.beat ? 2 : 1);
  w.tired = Math.min(3, w.duels - 1);
  w.changed.push([
    'Nico Vale',
    w.beat
      ? `You beat him. It took you ${w.duels} game${w.duels > 1 ? 's' : ''} and most of the lamps.`
      : `You lost to him ${times(w.duels)}. Your name is still on the wall.`,
  ]);
}

export async function tuesday() {
  await day(
    1,
    'Tuesday',
    'From now on the evenings are yours. There is time for two things. You cannot be everywhere.',
  );
  await king();
  await evening({ first: "Six o'clock. Everybody wants something, and the lamps are on until nine." });
}
export async function wednesday() {
  await day(
    2,
    'Wednesday',
    'Ladder day. Point at a name. Win, and the place is yours. Lose, and that name is closed to you until Monday.',
  );
  board();
  await points({ first: true });
}
export async function thursday() {
  await day(3, 'Thursday', 'No practice. The court is open, and the lamps are on.');
  await evening({ first: 'The open court. Anyone can play anyone. Only the ladder counts.' });
  await taxi();
}
async function taxi() {
  ui.lights(0);
  await open(
    'car',
    {
      dad: inCar('dad', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'dad' }),
    },
    { night: true, meter: true },
    [60, 1.4, 1.72, 60, 1.13, 0, 36],
  );
  await tell('There is a taxi outside the hall with its light off. You know the taxi.');
  await say('dad', 'I was in the area.', 'dad');
  await tell('The area is four bus stops in the other direction.~', 'coat');
  const v = await ask(['It was good today.', 'How did you know I was here?'], [60, 1.4, 1.72, 60, 1.13, 0, 36]);
  if (v) await say('dad', 'You are fourteen and there is a lamp on. Where else would you be?', 'dad');
  else await say('dad', 'Good good, or good like your mother says good?', 'dad');
  await say('dad', "You know, I've only ever seen one badminton match in my life.", 'dad');
  await ui.speak('sen', 'Who won?');
  await say('dad', 'I ruined the end.', 'dad');
  await tell('He laughs so much that he has to take off his glasses at the lights.', [60, 1.4, 1.72, 60, 1.13, 0, 36]);
  await tell(
    'You tell it again at dinner, and it is still funny. Mum gets up and washes a plate that is already clean.',
    'coat',
  );
  clue('dad', 'He told you himself, in the taxi.');
  w.changed.push(['Dad', '"I\'ve only ever seen one badminton match. I ruined the end."']);
}

export async function friday() {
  await day(4, 'Friday', 'Riverside against Hillcrest. A team match is played once. Win or lose, it stays.');
  const inTeam = rank() <= 10,
    four = w.list.filter(id => id !== 'sen').slice(0, 4);
  await open(
    'hall',
    {
      coach: { x: 0, z: -10.9, turn: 0, do: 'behind', look: 'sen' },
      sen: { x: -1.2, z: -9.2, turn: PI - 0.6, do: 'hold', racket: true, look: 'coach' },
      priya: { x: 1.1, z: -9.3, turn: PI + 0.5, do: 'hold', racket: true, look: 'coach' },
      nico: { x: 2.4, z: -10.9, turn: -PI / 2, do: 'cross', look: 'coach' },
    },
    { crowd: 0.35 },
    'coach',
  );
  await say('coach', `${four.map(id => full(id).split(' ')[1]).join('. ')}. In that order. Fifth match...`);
  await tell(
    inTeam
      ? 'She looks at the ladder. Then at you.'
      : 'Number five has a cold. She looks along the whole row, and stops at you.',
    ['coach', 'sen'],
    { side: -1 },
  );
  await say('coach', 'Arai.');
  await say('nico', 'Him?');
  await say(
    'coach',
    w.duels > 2
      ? `He lost to you ${w.beat ? 'and then he beat you' : times(w.duels)} on Monday. Nobody else asked for a second one.`
      : w.beat
        ? 'He took one from you on Monday. Shall I tell your father?'
        : inTeam
          ? 'He is on the ladder. In pencil. But he is on it.'
          : 'He is here.',
  );
  await tell('Four matches go by. You see none of them. Two all.', ['sen', 'coach']);
  await say('priya', "It's two all. No pressure. There's loads of pressure.~");
  let looked = 0,
    rest = false,
    late = false;
  const r = await play('hill', 'tie', {
    target: 21,
    crowd: 0.5,
    eye: ([a, b], won) => {
      if (!rest && Math.max(a, b) === 11)
        return (
          (rest = true),
          [
            'coach',
            a > b
              ? 'Eleven. He is scared of you. Do not tell him that you are too.'
              : 'Eleven. You are hitting it where he is. Hit it where he was.',
          ]
        );
      if (won && looked < 2 && (a === 1 || a === 13))
        return (looked++, looked === 1 ? 'You look at the door. Nobody.' : 'You look at the door again. Rain.');
      if (a === 16 && won) return ['priya', 'PENCIL BOY!'];
      if (!late && a >= 18 && b >= 18) return ((late = true), 'Nobody in the hall is sitting.');
      if (a === 20 && b < 20) return 'One point. Riverside is two all, and it is on your racket.';
      if (b === 20 && a < 20) return 'One point left to lose. Nico has stopped pretending not to look.';
      return a === b && a >= 20 ? `${a} all.` : null;
    },
  });
  w.ties.push({ week: 1, who: 'Hillcrest', us: r.won ? 3 : 2, them: r.won ? 2 : 3, mine: r.won });
  for (const id of ['priya', 'coach']) like(id, r.won ? 1 : 0);
  await open(
    'hall',
    {
      sen: {
        x: 0,
        z: -9.4,
        turn: r.won ? 0.8 : 0.2,
        do: r.won ? 'hold' : 'tired',
        racket: true,
        look: r.won ? 'priya' : [0.4, 0.9, -7],
      },
      priya: { x: 1, z: -9.7, turn: -PI / 2 + 0.3, do: r.won ? 'cheer' : 'talk', look: 'sen' },
      jo: { x: -1.2, z: -9.8, turn: PI / 2 - 0.3, do: 'film', look: 'sen' },
    },
    { crowd: 0.35, hold: { phone: 'jo' } },
    ['jo', 'priya'],
    { side: -1, near: 1.05 },
  );
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  if (r.won) {
    await tell(
      `${r.score[0]}-${r.score[1]}. Riverside wins, three matches to two. Somebody whose name you do not know hits you on the back. He means it kindly.`,
    );
    await say('priya', 'PENCIL BOY!');
  } else {
    await tell(`${r.score[0]}-${r.score[1]}. Hillcrest wins, three matches to two. The last one was yours.`);
    await say('priya', 'I lost mine too, you know. Everybody forgets number two.');
  }
  move('sen', { look: [-7, 1.5, -12], turn: -2.2, do: 'hold' });
  await tell(
    'You look at the door. Nobody has come in. You know what is behind it: a car, with its wipers on.',
    [1, 1.68, -7.7, -5.4, 1.35, -12.2, 36],
  );
  w.changed.push([
    'The first tie',
    r.won
      ? 'You won the fifth match. Riverside 3, Hillcrest 2.'
      : 'You lost the fifth match. You remember every point of it.',
  ]);
  await car(r);
}
async function car(r) {
  const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36];
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
  ui.film(true);
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'mum' }),
    },
    { night: true, still: true },
    BOTH,
  );
  await tell('She has been here for two hours. She is always here. She has never once come in.');
  await say('mum', 'Seatbelt.');
  sound.engine(1);
  ahead('drive');
  const v = await ask(
    [r.won ? 'We won. I won.' : 'I lost it. The last one.', 'It was fine.', 'You could come in, you know.'],
    'coat',
  );
  if (v === 0) {
    await tell('You tell her about every point. You leave out that you looked at the door after each one.', BOTH);
    await say('mum', 'And your elbow?');
    await ui.speak('sen', 'What about my elbow?');
    await say('mum', 'Nothing. Something on the radio.', 'mum');
    clue('mum', 'She asked about your elbow, and said it was the radio. The radio was off.');
    await tell('The radio is off.', BOTH);
  } else if (v === 1) {
    await say('mum', 'Fine is good.');
    await tell(
      'Neither of you says anything for two streets. She turns the wipers up, although it is not raining harder.',
      BOTH,
    );
  } else {
    move('mum', { look: 'coat' });
    await tell('The wipers go across four times.', BOTH);
    move('mum', { look: [60.2, 1.3, 6] });
    await say('mum', 'Next time.');
    await ui.speak('sen', 'You said that last time.');
    await say('mum', 'I know what I said.', 'mum');
  }
  move('mum', { look: [59.7, 0.9, 0.35] });
  await say('mum', 'Where did you get that racket?');
  shot('coat', { near: 0.95 });
  await ui.speak('sen', 'Lost property.');
  ahead('red');
  ui.glow('#ff2a3c', 0.36);
  sound.engine(0.45);
  sound.tick();
  await ui.wait(ui.auto.on ? 0 : 900);
  move('mum', { do: 'reach' });
  sound.tune(0, 0.15, 1.15);
  await tell('A red light. She puts out her hand. Her thumb finds the scratched letter without looking for it.', BOTH);
  clue('mum', 'Her thumb found the scratched letter without looking for it.');
  await say('sen', "It's old.", null);
  await say('mum', 'It works.');
  await ui.wait(ui.auto.on ? 0 : 700);
  ahead('green');
  ui.glow('#35e39a', 0.28);
  // the rain steps back, and there is only the tune
  sound.rain(0.3);
  sound.engine(0.2);
  sound.tune(2, 0.17, 1.2);
  await ui.wait(ui.auto.on ? 0 : 1300);
  move('mum', { look: [59.62, 1.0, 0.3] });
  await tell('The light turns green. She does not drive.', BOTH);
  ui.hush();
  await ui.wait(ui.auto.on ? 0 : 1600);
}
