// Freshman year, week two: Nico's bag. The same five days for everybody; what is at stake on Friday depends on where you stand.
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
  inBus,
  atTable,
  hold,
  shot,
  ahead,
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
import {
  play,
  rank,
  rankOf,
  full,
  short,
  like,
  learn,
  note,
  clue,
  knows,
  word,
  NUM,
  once,
  put,
  track,
  others,
  any,
  rng,
  saw,
} from './year.js';
import { FOES } from './foes.js';
import { evening } from './evening.js';
import { listAt, king } from './ladder.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36],
  BUS = [110, 1.62, 2.35, 110, 1.05, -0.4, 44];
const Cap = s => s.replace(/^./, c => c.toUpperCase());

export async function monday() {
  const last = w.ties.at(-1),
    t = track();
  if (last && !last.mine && rank() < 14) put('sen', rank() + 1);
  await day(
    0,
    'Monday',
    last?.mine
      ? 'On Friday you won the last point of the tie. By Monday everybody has seen it. Jo made sure of that.'
      : 'On Friday you lost the last point of the tie. By Monday everybody has been very kind about it. That is the worst part.',
  );
  board();
  await open(
    'hall',
    {
      coach: { x: 0.9, z: -10.7, turn: -0.5, do: 'behind', look: 'sen' },
      sen: { x: -0.7, z: -9.7, turn: PI - 0.7, do: 'hold', racket: true, look: 'coach' },
      nico: { x: 2.6, z: -10.2, turn: -1.2, do: 'cross', look: 'coach' },
    },
    {},
    'coach',
  );
  if (last && !last.mine) {
    shot(listAt(rank()));
    await tell(`She has moved your name down one place. You are number ${rank()}.`);
    await say(
      'coach',
      'You lost the tie. You did not lose it alone. But you were on court when it happened, and that is what the list is for.',
      'coach',
    );
  } else if (last)
    await say(
      'coach',
      'You won us a tie. Good. It is Monday. Nobody has ever won anything on a Monday by talking about Friday.',
    );
  await say('coach', 'This Friday, one game against Vale. Once. There is no again on a Friday.');
  w.stake = track();
  if (w.stake === 'top') {
    await say('coach', 'It is for first place. On the list, and for the school at the District.');
    await say('nico', 'I have been first since I was eleven.', 'nico');
    await say('sen', 'I know. It is a long time to stand still.');
    move('nico', { look: 'sen' });
    await tell('Somebody in the row breathes in.', ['sen', 'nico'], { side: -1 });
  } else if (w.stake === 'mid') {
    await say(
      'coach',
      'The District takes six of us. I have five. Arai, I want to see what you do against somebody who is better than you.',
    );
    await say('sen', 'Do I have to win?');
    await say('coach', 'To twenty-one. Fourteen would surprise me. I like being surprised.', 'coach');
    w.need = 14;
  } else {
    await say(
      'coach',
      `Number ${word(rank())}. On Friday week we drive to Saltmere. There is one seat left in the bus.`,
    );
    await say(
      'coach',
      'To fifteen. Take five points off him, and the seat is yours. You know what five points cost.',
      'coach',
    );
    await say('nico', 'That was a Monday.', 'nico');
    w.need = 5;
  }
  note(
    'Friday',
    w.stake === 'top'
      ? 'One game against Nico, for first place.'
      : w.stake === 'mid'
        ? 'One game against Nico. Fourteen points, and you go to the District.'
        : 'One game against Nico. Five points, and you get a seat in the bus.',
  );
  await evening({ quiet: true });
}
export async function tuesday() {
  await day(
    1,
    'Tuesday',
    w.stake === 'top'
      ? 'People you do not know say hello to you. People you do know look at your number.'
      : 'Three days until Friday. Two evenings.',
  );
  await king();
  await evening({});
}
// ---- Wednesday: Eastgate. Where you stand on the ladder is where you play, and who you play.
export async function wednesday() {
  const n = rank(),
    seat = n <= 5 ? n : n <= 10 ? 5 : 0;
  await day(
    2,
    'Wednesday',
    `Riverside against Eastgate. ${seat && n <= 5 ? `You are number ${word(n)}, so you play their number ${word(n)}.` : seat ? 'You play in the second five.' : 'You are not on the sheet.'} It is played once.`,
  );
  board();
  await open(
    'hall',
    {
      coach: { x: 0, z: -10.9, turn: 0, do: 'study', look: [0.2, 1, -10] },
      sen: { x: -1.3, z: -9.2, turn: PI - 0.6, do: 'hold', racket: true, look: 'coach' },
      dana: { x: 1.6, z: -10.4, turn: -0.9, do: 'behind', look: 'coach' },
    },
    { crowd: 0.3 },
    'coach',
  );
  await tell(
    'She reads out the names from a sheet of paper. You can see the back of it. The date on it is from before you were born.',
    'coach',
  );
  await say('dana', 'Coach. The other one. In your left pocket.', 'dana');
  await tell('She changes the sheet. She does it so quickly that nobody laughs.', ['sen', 'coach']);
  clue('slip', 'She read from a line-up that is older than you.');
  // the better you do, the more they send somebody who can stop you
  const power = [0, 5.4, 5.1, 4.8, 4.5, 4.2][seat],
    soft = FOES.east.s - (seat ? (n <= 5 ? power : 3.9) : 3.3);
  let r;
  if (seat && n <= 5) {
    await say('coach', `Arai. ${Cap(word(n))}.`, 'coach');
    await tell(
      n <= 2
        ? 'Their best player bows to you before the match. He has a notebook. Your name is on the page.'
        : 'He bows to you, and apologises in advance.',
      ['sen', 'coach'],
    );
    r = await play('east', 'tie', { target: 21, crowd: 0.5, soft, eye: eastgate() });
  } else if (seat) {
    await say('coach', 'Arai. Second five. Court two. It counts for the table, whatever they tell you.', 'coach');
    r = await play('east', 'tie', { target: 15, crowd: 0.2, soft, eye: eastgate() });
  } else {
    await tell('You carry the bags in. You fill the bottles. Four matches go by.', ['sen', 'coach']);
    await say(
      'coach',
      'Arai. Their spare has come two hours on a bus and has nobody to play. Neither do you.',
      'coach',
    );
    r = await play('east', 'tie', { target: 15, soft, eye: eastgate() });
  }
  const mates = others(4.4, w.list.filter(id => id !== 'sen').slice(0, seat && n <= 5 ? 4 : 5)),
    us = mates.filter(m => m.won).length + (seat && n <= 5 && r.won ? 1 : 0);
  const all = us >= 3,
    tie = { week: 2, who: 'Eastgate', us, them: 5 - us, mine: r.won };
  w.ties.push(tie);
  await open(
    'hall',
    {
      sen: { x: -0.5, z: -9.4, turn: 0.4, do: r.won ? 'hold' : 'tired', racket: true, look: 'priya' },
      priya: { x: 0.8, z: -9.5, turn: -PI / 2 + 0.3, do: all ? 'cheer' : 'cross', look: 'sen' },
    },
    { crowd: 0.2 },
    ['sen', 'priya'],
    { side: -1 },
  );
  sfx.crowd(all ? 'won' : 'lost', 0.6, all);
  const prnt = mates.find(m => m.id === 'priya');
  await tell(
    `${r.score[0]}-${r.score[1]}. ${r.won ? 'You won yours.' : 'You lost yours.'} Riverside ${us}, Eastgate ${5 - us}.`,
  );
  if (r.won && all)
    await say(
      'priya',
      prnt?.won
        ? 'You and me, both. Say it. Say PENCIL BOY AND PRIYA.'
        : 'You won, I lost, we won. I am choosing to be happy.',
    );
  else if (r.won) await say('priya', 'You won yours. Nobody is going to say it, because we lost. So I am saying it.');
  else if (all) await say('priya', 'We won. You are allowed to be sad and we still won. Both.');
  else await say('priya', 'Everybody lost. It is quite relaxing, in a way.');
  if (seat && !r.won && n < 14) {
    put('sen', n + 1);
    board();
    await tell(`On the wall, Coach swaps two names. You are number ${rank()}.`, listAt(rank()));
  } else if (!seat && r.won) {
    put('sen', n - 1);
    board();
    await say('coach', `Number ${word(rank())}. Nobody saw that match. I saw that match.`, null);
  }
  note(
    'Eastgate',
    `Riverside ${us}, Eastgate ${5 - us}. ${r.won ? 'You won your match' : 'You lost your match'}, ${r.score[0]}-${r.score[1]}.`,
  );
}
function eastgate() {
  let door = false,
    eleven = false;
  return ([a, b], won) => {
    if (!eleven && Math.max(a, b) === 11)
      return (
        (eleven = true),
        [
          'coach',
          a > b
            ? 'He has started to guess. Give him something he has not seen.'
            : 'You are playing him. Play the shuttle.',
        ]
      );
    if (!door && won && a === 6) return ((door = true), 'You look at the door. The door looks back.');
    return null;
  };
}

// ---- Thursday: the last bus
export async function thursday() {
  await day(3, 'Thursday', 'The evening before. It is raining again.');
  await evening({ slots: 1 });
  await bus();
}
export async function bus() {
  await ui.curtain(true);
  ui.rain(true);
  sound.engine(0.8);
  await open(
    'bus',
    { coat: inBus(-0.72, { do: 'lap', racket: true, look: [111.5, 1.1, 0.4] }) },
    { hold: { bag: [110.72, 0.66, 0.04, 0] } },
    BUS,
  );
  await tell('The last bus. You, and the driver, and a wet umbrella that has been going round the city since Tuesday.');
  move('coat', { look: [110.72, 0.75, 0.1] });
  await tell(
    'And a bag. White. You know whose it is before you read the name.',
    [110.1, 1.25, 1.75, 110.6, 0.8, 0.1, 34],
  );
  await tell(
    'All his rackets are in it. Without them he plays tomorrow with a loaner from the school cupboard. They have strings like wet spaghetti.',
    'coat',
  );
  await tell(
    w.stake === 'top'
      ? 'First place. Tomorrow. Nobody has seen you.'
      : w.stake === 'mid'
        ? 'You need fourteen points. Nobody has seen you.'
        : 'You need five points. Nobody has seen you.',
    BUS,
  );
  const v = await pick([
    ['Get off at the hall. Give it to him.', 'It is a long walk home in the rain. You will be tired tomorrow.', 'back'],
    ['Give it to the driver.', 'Lost property. It may reach him in time. It may not.', 'driver'],
    ['Take it home.', 'You can still decide in the morning.', 'home'],
    ['Leave it where it is.', 'You never saw it.', 'left'],
  ]);
  if (v === 'back') await giveBack();
  else if (v === 'driver') {
    await tell(
      'The driver looks at the name. "Vale. As in Vale? Huh. I will drop it at the hall in the morning, son. Probably."',
      'coat',
    );
    w.bag = rng() < 0.6 ? 'driver' : 'lost';
    note("Nico's bag", 'You gave it to the driver. You did not tell anyone.');
  } else if (v === 'left') {
    ui.rain(true);
    await tell(
      'You get off at your stop. The bus drives away with its lights on, and the bag sits in the window like a passenger.',
      BUS,
    );
    w.bag = 'left';
    note("Nico's bag", 'You left it on the bus. Nobody has seen you.');
  } else await takeHome();
  ui.rain(false);
  sound.quiet();
}
export async function giveBack() {
  ui.rain(false);
  sound.quiet();
  await open(
    'hall',
    {
      nico: { x: -4.6, z: -10.7, turn: 1.1, do: 'cross', look: 'coat' },
      coat: { x: -2.9, z: -9.9, turn: -PI / 2 - 0.3, do: 'hold', look: 'nico' },
    },
    { night: true, lamp: { x: -3.8, z: -10, r: 6 }, hold: { bag: 'coat' } },
    [-3.5, 1.15, -6.7, -3.75, 0.66, -10.4, 42],
  );
  await tell(
    'He is standing inside the door of the dark hall. He has been here for two hours. He has not rung anyone, because then he would have to say it out loud.',
  );
  await say('coat', 'You left this.', 'coat');
  hold('bag', 'nico');
  move('nico', { do: 'hold' });
  await tell(
    'He opens it. He counts the rackets. Then he looks at you, for a long time.',
    [-3, 1.35, -7.9, -4.4, 1, -10.6, 34],
  );
  await say('nico', 'You could have won tomorrow.');
  await say('coat', 'I want to beat you. Not your bag.');
  await say('nico', '... Do not tell my father that I forgot it.', 'nico');
  if (!knows('father'))
    (await say('nico', 'He has been asking about you. He says that you play like somebody he knew.'),
      clue('father', 'Nico told you, the night you gave him his bag.'));
  else if (!knows('she'))
    (await say(
      'nico',
      'There is a name that nobody may say at our table. I think it has something to do with your racket.',
    ),
      clue('she', "One name may not be said at Nico's table."));
  w.bag = 'back';
  w.tired = Math.min(4, w.tired + 1);
  like('nico', 3);
  saw('nico');
  note("Nico's bag", 'You carried it back to him through the rain. "Do not tell my father."');
}
export async function takeHome() {
  ui.rain(false);
  sound.quiet();
  await open(
    'home',
    { coat: atTable(-0.45, { look: 'mum' }), mum: { x: 161.05, z: -1.15, turn: -0.6, do: 'idle', look: 'coat' } },
    { hold: { bag: [160.5, 0.93, 0.42, 0] } },
    [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42],
  );
  await tell('Midnight. You have put it on the table, because you did not know where else to put it.');
  move('mum', { look: [160.5, 0.95, 0.5] });
  await tell('Mum comes in for a glass of water. She reads the name on the bag. She does not drink.', 'mum');
  await say('mum', 'Where is that from?');
  const v = await pick(
    [
      ['I found it on the bus.', null, 0],
      ["It's mine. For tomorrow.", 'It says VALE on it, as big as your hand.', 1],
    ],
    'coat',
  );
  if (v) await say('mum', 'No.', 'mum');
  await say('mum', 'Is there a boy who is looking for it?', 'mum');
  await say('coat', 'I play him tomorrow.');
  await tell('She looks at the bag as if it could look back.', 'mum');
  await say('mum', 'Get your coat.');
  clue('mum', 'She read the name VALE on a bag, and forgot why she had come in.');
  const go = await pick(
    [
      ['(Get your coat.)', 'She has never driven you to anybody.', 1],
      ['In the morning. Please.', 'She will not ask twice.', 0],
    ],
    ['mum', 'coat'],
  );
  if (go) {
    ui.rain(true, { wipers: true });
    await open(
      'car',
      {
        mum: inCar('mum', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
        coat: inCar('coat', -0.38, { do: 'lap', look: 'mum' }),
      },
      { night: true },
      BOTH,
    );
    await tell('She does not ask you for the address. You only notice that when you are already there.');
    ahead('parked');
    sound.engine(0.3);
    await say('mum', 'Put it by the door. Ring the bell. Come straight back.', 'mum');
    await tell('She has stopped one house too early, with the lights off.', BOTH);
    clue('mum', 'She knew where the Vales live.');
    w.bag = 'mum';
    like('nico', 1);
    note("Nico's bag", 'Mum drove you there in the middle of the night. She did not ask for the address.');
    ui.rain(false);
    sound.quiet();
  } else {
    await tell('She puts out the light over the table. You hear her stand in the corridor for a while.', 'coat');
    w.bag = 'home';
    note("Nico's bag", 'It is under your bed. Mum knows.');
  }
}

// ---- Friday: once
export async function friday() {
  const target = w.stake === 'low' ? 15 : 21,
    need = w.need ?? target;
  await day(4, 'Friday', w.stake === 'top' ? 'First place. One game.' : `One game. You need ${word(need)} points.`);
  // did he get it?
  let armed = ['back', 'mum', 'driver'].includes(w.bag),
    late = false;
  if (w.bag === 'home') {
    await open(
      'hall',
      {
        nico: { x: 0.8, z: -9.6, turn: -PI / 2, do: 'study', racket: true, look: [0.7, 1, -9.2] },
        sen: { x: -1, z: -9.6, turn: PI / 2, do: 'hold', racket: true, look: 'nico' },
      },
      { crowd: 0.35 },
      'nico',
    );
    await tell(
      'He is testing a racket from the school cupboard. One string moves when he breathes on it. He does not say anything about it to anybody.',
    );
    await tell('His bag is in your locker. It is eleven steps away.', 'sen');
    if (
      !(await pick(
        [
          ['Go and get it.', 'He will know that you had it all night.', 0],
          ['(Say nothing.)', 'The match starts in four minutes.', 1],
        ],
        ['sen', 'nico'],
      ))
    ) {
      armed = late = true;
      hold('bag', 'sen');
      move('nico', { look: 'sen' });
      await say('nico', 'You had it.', 'nico');
      await say('sen', 'Since last night.');
      hold('bag', 'nico');
      await say('nico', 'And you are telling me now.', 'nico');
      await tell('You cannot hear in his voice what he thinks about that. Neither can he.', ['sen', 'nico']);
      w.bag = 'late';
      like('nico', 1);
      note("Nico's bag", 'You kept it for a night, and gave it to him four minutes before the match.');
    }
  } else if (['left', 'lost'].includes(w.bag)) {
    await open(
      'hall',
      {
        nico: { x: 0.8, z: -9.6, turn: -PI / 2, do: 'study', racket: true, look: [0.7, 1, -9.2] },
        sen: { x: -1, z: -9.6, turn: PI / 2, do: 'hold', racket: true, look: 'nico' },
      },
      { crowd: 0.35 },
      'nico',
    );
    await tell(
      w.bag === 'lost'
        ? 'The driver said probably. He is holding a racket from the school cupboard.'
        : 'He is holding a racket from the school cupboard. One string moves when he breathes on it.',
    );
    const v = await pick(
      [
        ['Your bag was on the 14. Last night.', 'He can still ring the bus company. It will not help today.', 1],
        ['(Say nothing.)', 'He never asked.', 0],
      ],
      ['sen', 'nico'],
    );
    if (v)
      (await say('nico', 'You saw it.', 'nico'),
        await say('sen', w.bag === 'lost' ? 'I gave it to the driver.' : 'Yes.'),
        await say(
          'nico',
          w.bag === 'lost' ? 'Then it is not your fault. That is annoying.' : 'Thank you for telling me. After.',
        ),
        like('nico', w.bag === 'lost' ? 1 : -1),
        (w.said = true));
  }
  await open(
    'hall',
    {
      father: { x: -4.4, z: -10.6, turn: 1, do: 'behind', look: 'nico' },
      nico: { x: 0.9, z: -8.8, turn: -1.1, do: 'hold', racket: true, look: 'father' },
      sen: { x: -0.9, z: -8.9, turn: -1, do: 'hold', racket: true, look: 'father' },
    },
    { crowd: 0.45 },
    [2.6, 1.6, -5.4, -1.2, 1.3, -9.8, 40],
  );
  await tell(
    'A tall man in a good coat stands beside the front row. He does not sit down. There is a chair with a paper sign on it.',
  );
  if (armed && w.bag !== 'late')
    await say(
      'nico',
      w.bag === 'back'
        ? 'No gifts.'
        : w.bag === 'driver'
          ? 'The bus driver brought my bag. He says a boy gave it to him. He did not say which boy.'
          : 'Somebody rang our bell in the night. There was nobody there. Only my bag.',
      'nico',
    );
  const lineNico = armed
    ? {}
    : {
        said: {
          mine: ['Next.', '...', 'It is only a racket.', 'Serve.'],
          theirs: ['...', 'It does not matter.', 'Do not look at the racket. Look at me.', 'Fine.'],
        },
      };
  let snapped = armed,
    looked = false,
    there = false;
  const r = await play('nico', 'trial', {
    target,
    crowd: 0.55,
    soft: (w.stake === 'top' ? 1.7 : 1.1) + (armed ? 0 : 1.7),
    ...lineNico,
    skipped: w.stake === 'top' ? [17, 21] : w.stake === 'mid' ? [9, 21] : [4, 15],
    eye: ([a, b], won) => {
      if (!snapped && a + b === 5)
        return ((snapped = true), 'A string goes on his racket. He takes a second one out of the box. It is worse.');
      if (!there && w.need && a === w.need && won)
        return ((there = true), ['coach', `${Cap(word(a))}. That is what I asked for. Now play for yourself.`]);
      if (!looked && a + b === 14)
        return (
          (looked = true),
          'You look at the door. He looks at the front row. For a moment you are both doing the same thing.'
        );
      return null;
    },
  });
  const enough = r.won || (w.need && r.score[0] >= w.need);
  await after(r, armed, enough);
}
export async function after(r, armed, enough) {
  const s = `${r.score[0]}-${r.score[1]}`;
  await open(
    'hall',
    {
      sen: { x: -0.75, z: 1.4, turn: PI / 2 + 0.3, do: r.won ? 'worn' : 'tired', racket: true, look: 'nico' },
      nico: {
        x: 0.75,
        z: 0.9,
        turn: -PI / 2,
        do: r.won ? 'hold' : 'worn',
        racket: true,
        look: r.won ? [-4, 1.6, -6] : 'sen',
      },
    },
    { crowd: 0.45 },
    ['sen', 'nico'],
  );
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  w.stakeWon = !!enough;
  if (r.won) {
    await tell(`${s}. You have beaten Nico Vale. It is so loud that you cannot hear it.`);
    if (armed)
      (await say('nico', 'Again.', 'nico'),
        await tell('You know that word. You have never heard it from this side.', 'sen'),
        await say('coach', 'There is no again on a Friday.', null));
    else
      (await say('nico', 'Good match.', 'nico'),
        await tell(
          'He does not say one word about the racket. He holds it low, against his leg, so that nobody has to look at it.',
          ['sen', 'nico'],
        ));
  } else {
    await tell(`${s}.${enough && w.need ? ` You lost. You needed ${word(w.need)}.` : ''}`);
    await say(
      'nico',
      armed
        ? enough
          ? 'You are getting closer. I do not like it. Come on Monday.'
          : 'You were good until you noticed.'
        : 'I did not need them.',
      'nico',
    );
  }
  if (w.stake === 'top') r.won ? put('sen', 1) : null;
  else if (enough) put('sen', Math.max(2, Math.min(rank() - 1, w.stake === 'mid' ? 6 : 10)));
  board();
  await open(
    'hall',
    {
      father: { x: -1, z: -9.4, turn: PI / 2, do: 'behind', look: 'sen' },
      sen: { x: 0.7, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'father' },
      nico: { x: 2.7, z: -10.6, turn: -1, do: 'behind', look: 'father' },
    },
    { crowd: 0.2, hold: { paper: 'nico' } },
    'father',
  );
  await tell(
    'The man in the good coat walks past his son, and stops in front of you. He does not look at your face. He looks at the racket, for as long as a rally.',
  );
  await say(
    'father',
    r.won
      ? `${Cap(word(w.stake === 'low' ? 15 : 21))} points are a long way for people who play like that.`
      : 'You take it too early. She always...',
    'father',
  );
  await tell(r.won ? 'You do not know if he means you or his son.' : 'He stops. He closes one button of his coat.', [
    'father',
    'sen',
  ]);
  await say('sen', r.won ? 'People who play like what?' : 'Who?');
  await say('father', 'Nico. The car.');
  clue('father', 'He said it to you himself, and stopped in the middle.');
  if (!r.won) clue('she', 'Nico\'s father began a sentence with "She", and closed his coat.');
  if (r.won) move('nico', { do: 'study' });
  await tell(
    r.won
      ? 'Nico takes the paper sign off the chair, folds it twice, and puts it in his pocket.'
      : 'Nico looks back once. It is not a friendly look, but it is a look.',
    'nico',
  );
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -9.5, turn: PI / 2, do: r.won ? 'hold' : 'worn', racket: true, look: 'coach' },
      coach: { x: 0.7, z: -9.6, turn: -PI / 2, do: 'cross', look: 'sen' },
    },
    {},
    ['sen', 'coach'],
  );
  if (!enough && w.stake === 'mid')
    (await say(
      'coach',
      `I will take ${full(w.list.filter(id => id !== 'sen')[5]).split(' ')[1]} to the District. Not better than you. Readier.`,
      'coach',
    ),
      await say('sen', 'And me?'),
      await say('coach', 'You will come along to Saltmere and be angry. It is a good place for it.', 'coach'));
  else if (!enough && w.stake === 'low')
    await say(
      'coach',
      "The seat goes to somebody else. The bags do not carry themselves, though. Friday week, one o'clock.",
      'coach',
    );
  else if (enough && w.stake === 'mid')
    await say('coach', 'Six. You are the sixth. Tell your mother to pack you something warm.', 'coach');
  else if (enough && w.stake === 'low')
    await say('coach', 'The seat is yours. It is the one without a seat belt light. Do not touch the light.', 'coach');
  else if (r.won) await say('coach', 'First. In pencil. I do not own a pen, Arai. Nobody is ever in pen.', 'coach');
  else
    await say(
      'coach',
      'Second best in the hall, on a bad day. I have seen people give up on less. I have seen people give up on more.',
      'coach',
    );
  note(
    'Friday',
    r.won
      ? `You beat Nico Vale, ${s}${armed ? '' : ', and he was playing with a school racket'}.`
      : `You lost to Nico, ${s}. ${enough ? 'It was enough.' : 'It was not enough.'}`,
  );
  if (!armed && w.bag !== 'lost' && !w.said) await clip();
  await ride(r);
}
// Jo films everything.
export async function clip() {
  await open(
    'hall',
    {
      jo: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'film', look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'pockets', look: 'jo' },
    },
    { night: true, hold: { phone: 'jo' } },
    'jo',
  );
  await say('jo', 'I was on the 14 last night. At the back. I was filming the rain.');
  await tell('She turns the phone round. A wet window. A white bag. You, looking straight at it.', ['sen', 'jo']);
  await say('jo', 'I can cut that.');
  const v = await pick(
    [
      ['Cut it.', 'Nobody will ever know. Except Jo.', 'cut'],
      ['Keep it.', 'You do not know why you say that.', 'kept'],
      ['Send it to Nico.', 'All of it.', 'told'],
    ],
    ['sen', 'jo'],
  );
  w.secret = v;
  if (v === 'cut')
    (await say('jo', 'Okay. It is gone.', 'jo'),
      await tell('She does not do the thing with her thumb that you do when you delete something.', 'jo'));
  else if (v === 'kept') await say('jo', 'Okay. Then I have it. That is all. I just have it.', 'jo');
  else
    (await say('jo', 'Are you sure?'),
      await tell('You are not sure. She sends it. An answer comes at once. One word: "Monday."', ['sen', 'jo']),
      like('nico', -2));
  if (v !== 'told') like('jo', -1);
  note(
    'Jo',
    v === 'cut'
      ? 'She has started to keep your secrets.'
      : v === 'kept'
        ? 'She has a clip of you, and of the bag. She keeps it.'
        : 'You sent Nico the clip. He answered: "Monday."',
  );
}
export async function ride(r) {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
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
  await say('mum', 'Who was it today?', 'mum');
  await say('coat', 'Vale.');
  await say('mum', 'Which one?', 'mum');
  await tell('The wipers go across three times. You did not know that there was more than one.', BOTH);
  clue('mum', '"Which one?" As if there had been more than one Vale.');
  sound.engine(1);
  ahead('drive');
  await say('coat', r.won ? 'Nico. I beat him.' : 'Nico. He beat me.', 'coat');
  sound.tune(1, 0.16, 1.15);
  if (r.won)
    (await say('mum', 'And his father was there.', 'mum'),
      await tell('It is not a question.', BOTH),
      await say('mum', 'Put something warm on.', 'mum'));
  else
    (await say('mum', 'By how much?', 'mum'),
      await say('coat', `${r.score[0]}-${r.score[1]}.`, 'coat'),
      await tell('She nearly says something. You can see it. It gets as far as her hands.', 'mum'));
  await ui.wait(ui.auto.on ? 0 : 900);
}
// What comes next hangs on how it went.
export const next2 = () =>
  w.stakeWon
    ? 'Next week: Saltmere, two hours away on the coast. They have been told what your left side looks like.'
    : 'Next week: Saltmere, two hours away on the coast. You carry the bags. They have been told what your left side looks like all the same.';
