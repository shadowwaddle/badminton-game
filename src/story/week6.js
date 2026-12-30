// Week six: the last page. One match in ink. This time somebody knows something about you.
import {
  w,
  say,
  tell,
  ask,
  open,
  day,
  move,
  inCar,
  atTable,
  shot,
  ahead,
  board,
  ui,
  sound,
  sfx,
  hall,
  lesson,
  pick,
  two,
  PI,
} from './kit.js';
import {
  play,
  rank,
  rankOf,
  like,
  learn,
  note,
  clue,
  word,
  reckon,
  saw,
  straight,
  can,
  taught,
  put,
  short,
  once,
} from './year.js';
import { FOES } from './foes.js';
import { evening } from './evening.js';
import { king } from './ladder.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36],
  KITCHEN = [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42],
  DOOR = { x: -5.3, z: -11.3 };
const Cap = s => s.replace(/^./, c => c.toUpperCase());
// Your year has made this: whom you let down, or whom you have caught up with, or who is leaving.
export const rival = () => (w.sheet !== 'told' ? 'priya' : w.truth.bag !== 'now' || rank() <= 3 ? 'nico' : 'dana');

export async function monday() {
  w.rival = rival();
  await day(
    0,
    'Monday',
    'The last week. On Friday everybody plays one match, and then Coach writes the ladder in ink. It hangs there until next year.',
  );
  board();
  const id = w.rival;
  await open(
    'hall',
    {
      coach: { x: 0, z: -10.9, turn: 0, do: 'behind', look: 'sen' },
      sen: { x: -1.2, z: -9.3, turn: PI - 0.6, do: 'hold', racket: true, look: 'coach' },
      [id]: { x: 1.3, z: -9.4, turn: PI + 0.6, do: 'cross', grim: true, look: 'sen' },
    },
    {},
    'coach',
  );
  await say('coach', 'One match. You do not choose it. Somebody asks for you.');
  move(id, { do: 'hold' });
  if (id === 'priya') {
    await say('priya', 'Arai.', 'priya');
    await tell('She has never called you by your last name.', ['sen', 'priya']);
    if (w.ice !== undefined)
      await say(
        'priya',
        w.ice
          ? 'You got me the ice, on Saturday, and you did not say why I needed it. We both knew why.'
          : 'You said it out loud, on Saturday. That it should have been my second match. Thank you for that. It does not help.',
        'priya',
      );
    await say('priya', 'I have slept for a week. So now we are even, and I want to know.', 'priya');
  } else if (id === 'nico') {
    await say('nico', 'Him.', 'nico');
    await say(
      'nico',
      w.truth.bag === 'now'
        ? 'There is nobody else in here that I have to think about.'
        : 'I still do not know how that match goes when nobody has hidden anything.',
      'nico',
    );
  } else {
    await say('dana', 'Arai. I am leaving in June. I would like the last one to be difficult.', 'dana');
    await say('coach', 'You will get your wish.');
  }
  await two('dana', { do: 'hold' }, { do: 'study' }, { hold: { book: 'dana' } }, 'dana');
  await say(
    'dana',
    id === 'dana' ? 'I should not tell you this, since it is me. I have counted.' : 'I have counted something for you.',
    'dana',
  );
  await say(
    'dana',
    'Since September you have lost a hundred and twelve points to people who were in the air. You have won none from there.',
  );
  await say('sen', 'I do not jump.');
  await say('dana', 'I know. That is what I have counted.', 'dana');
  note('Friday', `One match, in ink, against ${FOES[id].full}.`);
  await evening({ quiet: true });
}
export async function tuesday() {
  await day(
    1,
    'Tuesday',
    can('jump')
      ? 'You have bruises on both knees. You keep pressing them to see if they are still there.'
      : 'Everybody jumps. You have begun to see it everywhere, like a word that you have just learned.',
  );
  await king();
  await evening({});
}
// ---- Wednesday: the key
export async function wednesday() {
  await day(2, 'Wednesday', 'You come early, to be alone in the hall. It is ten to seven, and you are not alone.');
  await open(
    'hall',
    {
      coach: { x: -3.9, z: -10.8, turn: -2.2, do: 'reach', look: [-4.6, 1, -11.8] },
      coat: { x: -2.2, z: -11, turn: -1.4, do: 'pockets', look: 'coach' },
    },
    { night: true, lamp: { x: -3.4, z: -10.4, r: 5, dark: 0.94 }, hold: { key: 'coach' } },
    ['coach', 'coat'],
  );
  await tell(
    'Coach is standing in front of the store room with her keys. She tries one, and then the next, and then the first one again.',
  );
  await say('coach', 'They have changed the lock.', 'coach');
  await tell('The store room is open. It has been open the whole time.', ['coach', 'coat']);
  await say('coat', 'The District is over, Coach.', 'coat');
  await tell('She knows what you mean. That is almost the worst part.', 'coach');
  await say(
    'coach',
    'After the finals. There is one week left. You do not leave in the last week. After the finals, Arai.',
    'coach',
  );
  const v = await pick(
    [
      [
        '"No. Now."',
        w.promise ? 'You promised not to say a word. You are about to say several.' : 'You have said it once already.',
        1,
      ],
      ['"After the finals."', 'She has given you everything you can do.', 0],
    ],
    ['coach', 'coat'],
  );
  reckon('key', v ? 'now' : 'after');
  if (v) {
    await say(
      'coat',
      'You said after the District. Now you say after the finals. There is always something. There is a telephone in the office.',
      'coat',
    );
    await tell('She looks at the wall, at the white patch, for a long time.', 'coach');
    await say('coach', '... Will you come with me?', 'coach');
    await open(
      'office',
      {
        coach: { x: 0.6, z: -1.35, turn: -0.35, do: 'phone', look: [0.2, 1, 0] },
        coat: { x: -0.65, z: -0.9, turn: 1.1, do: 'pockets', look: 'coach' },
      },
      { night: true },
      [0, 1.5, 2.1, 0, 1.15, -0.9, 38],
    );
    await tell(
      'You stand next to her while she calls. She spells her own name twice, and gets it right both times. Monday, at nine. She writes it on her hand. Then she gives you the pen, and you write it on yours.',
    );
    like('coach', 2);
    note('Coach', "Monday, nine o'clock. It is written on her hand, and on yours.");
  } else {
    await say('coach', 'Good boy.', 'coach');
    await tell(
      'She has never called anybody that. She walks into the store room, and stands there, and you can see that she does not know what she came for.',
      'coat',
    );
    note('Coach', '"After the District" is now "after the finals".');
  }
  await evening({ slots: 1, quiet: true });
}
export async function thursday() {
  await day(3, 'Thursday', 'The evening before. Somebody has put new tape on all the lines.');
  await evening({ slots: 1, roof: true });
  if (!can('jump')) await joFilm();
  await open(
    'home',
    {
      dad: atTable(0.45, { look: 'coat' }),
      coat: atTable(-0.45, { look: 'mum' }),
      mum: { x: 161.35, z: -1.45, turn: -1.2, do: 'idle', look: [159.4, 1.6, -2.3] },
    },
    {},
    KITCHEN,
  );
  await say('dad', 'Tomorrow is the big one? I would come. But I bring bad luck to badminton. It is proven.', 'dad');
  await tell('Mum is looking out of the window. There is nothing in it but the kitchen.', 'mum');
  const v = await pick(
    [
      ['Come in tomorrow. Please.', 'You have never said it like that.', 1],
      ['(Say nothing.)', 'You have asked her before.', 0],
    ],
    ['mum', 'coat'],
  );
  w.asked6 = !!v;
  if (v) {
    await say('coat', 'Come in tomorrow. Not for the whole match. Please.', 'coat');
    await tell('Dad stops chewing.', KITCHEN);
    await say('mum', 'I will be outside.', 'mum');
    await say('coat', 'I know. You are always outside.', 'coat');
    await tell('She turns the water on. It runs for a long time, and she is not washing anything.', 'mum');
  } else {
    await open(
      'home',
      { mum: { x: 161.2, z: -0.95, turn: -0.35, do: 'both', look: [161, 0.9, 0] } },
      { night: true, hold: { cloth: 'mum' } },
      [160.75, 1.55, 1.35, 161.2, 1.1, -0.95, 38],
    );
    await tell(
      'You hang the towel from your bag over the chair to dry. When you come back for it later, she is standing there in the dark, and she has it in her hands.',
    );
  }
}
// Whoever has asked nobody works it out alone, from Jo's film.
async function joFilm() {
  await open(
    'hall',
    {
      jo: { x: 0.5, z: -9.6, turn: -0.5, do: 'film', look: 'sen' },
      sen: { x: -0.5, z: -9.5, turn: 0.5, do: 'worn', racket: true, look: 'jo' },
    },
    { night: true, hold: { phone: 'jo' } },
    ['sen', 'jo'],
    { side: -1 },
  );
  await say(
    'jo',
    'You have been trying to jump for an hour. By yourself. In the dark. Do you want to see something?',
    'jo',
  );
  await tell(
    'It is you, very slowly. The shuttle is already on its way down when your feet leave the floor.',
    ['sen', 'jo'],
    { side: -1 },
  );
  await say('jo', 'You wait until you are sure. And then you jump. And then it is too late.', 'jo');
  await say('jo', 'You do that with other things as well, by the way.');
  const k = await lesson('jo', 'jump', {
    stats: w.stats,
    moves: [...w.moves, 'jump'],
    knack: { ...w.knack, jump: { k: 0.2 } },
    said: ['You waited.', 'Late!', 'Before! Before you are sure!', 'That was a very nice hop.'],
  });
  taught('jump', 'jo', 0.2 + 0.2 * k);
  await two('jo', { do: 'worn' }, { do: 'cheer' });
  await say(
    'jo',
    k > 0.75
      ? 'THERE. That one. I have that one. You looked like somebody else.'
      : 'Two of them were good. I will cut out the others. That is what film is for.',
    'jo',
  );
  note('The jump', 'You worked it out from Jo\'s film. "You wait until you are sure, and then it is too late."');
}

// ---- Friday: in ink
export async function friday() {
  const id = (w.rival ??= rival()),
    t = rank() <= 4 ? 'top' : rank() <= 10 ? 'mid' : 'low';
  // somebody who says things at once is told things at once; the last word on it is his own, in the interval
  w.tells = w.wish === 'now' ? !['sheet', 'road', 'father', 'key'].every(k => w.truth[k] !== 'now') : straight();
  await day(
    4,
    'Friday',
    `The last match of the year. ${FOES[id].full}. Coach has a pen in her pocket. It is a real one.`,
  );
  await open(
    'hall',
    {
      [id]: { x: 1, z: -8.9, turn: -0.2, do: 'hold', grim: true, racket: true, look: 'sen' },
      sen: { x: -1, z: -8.9, turn: 0.2, do: 'hold', racket: true, look: id },
      jo: { x: -3, z: -10.6, turn: 0.8, do: 'film', look: 'sen' },
    },
    { crowd: 0.55, hold: { phone: 'jo' } },
    ['sen', id],
    { side: -1 },
  );
  await tell(
    'Everybody has stayed. Milo is standing on a bench. Owen has brought his father, who is holding an old score book, and has not opened it.',
  );
  if (w.slice)
    await tell(
      w.slice === 'yes'
        ? 'Right at the back Declan is holding up a pizza box. SEN is written on it, in felt pen. Aoife is clapping already, and nothing has happened yet.'
        : 'Declan and Aoife are sitting right at the back. You once told them that you were not one of them. They have come all the same. They are not clapping.',
      'sen',
    );
  await say(
    id,
    {
      priya: 'No knee. No sheet. No nothing. Only this.',
      nico: 'My father is not coming. I told him not to.',
      dana: 'I have eleven pages about you. I am going to need all of them.',
    }[id],
    id,
  );
  const want = { top: 6.2, mid: 5, low: 4.2 }[t],
    soft = FOES[id].s + w.heat * 0.2 - want;
  let half = null,
    up = false;
  const r = await play(id, 'trial', {
    target: 21,
    crowd: 0.65,
    soft,
    skipped: [17, 21],
    said: {
      priya: {
        mine: ['That is for Monday.', 'And Tuesday.', 'Run.', 'I slept for a WEEK.', 'Come on, Sen. Come ON.'],
        theirs: ['Good.', 'GOOD. Again.', 'There you are.', 'I missed this. I hate that I missed this.'],
      },
      nico: {
        mine: ['Early.', 'You were nearly there.', 'Up. Go up for it.', 'Do not look at the door.', 'Again.'],
        theirs: ['Hm. Yes.', 'Who taught you that?', 'That was mine. That was MY shot.', 'Again.'],
      },
      dana: {
        mine: ['Page four.', 'Page six.', 'You always do that at the end.', 'I will miss this.'],
        theirs: ['That is not in here.', 'New page.', 'Good. I have nothing left to teach you.', 'Oh, well done.'],
      },
    }[id],
    eye: ([a, b], won, game) => {
      const p = game.players[0];
      if (!up && won && /jump smash/i.test(game.last?.name ?? '') && game.last?.player === p.index)
        return ((up = true), 'For half a second there is nobody in the hall but you.');
      return null;
    },
    half: async s => {
      half = s;
      await interval(s, id);
    },
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.9, r.won);
  if (r.won && rankOf(id) < rank()) put('sen', rankOf(id));
  else if (!r.won && rankOf(id) > rank()) put('sen', rankOf(id));
  await two(id, { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'worn', racket: true }, { crowd: 0.5 });
  await tell(`${r.score[0]}-${r.score[1]}.`);
  await say(
    id,
    {
      priya: r.won
        ? 'Okay. Okay! Both of us. I said both of us, and I meant it, and I am still angry.'
        : 'HA! That is for all of it. Now we can start again. Spit.',
      nico: r.won
        ? 'Next year I will be better. That is not a threat. It is just what you do to people.'
        : 'You jumped. I had to jump higher. I did not know that I could.',
      dana: r.won
        ? 'Here. The sheets. Somebody has to write them, and you can read her writing.'
        : 'I am glad. I did not want to leave on a loss. Here. The sheets. You can read her writing.',
    }[id],
    id,
  );
  if (id === 'dana') w.sheets = true;
  if (id === 'priya') like('priya', 3);
  note('The last match', `You ${r.won ? 'beat' : 'lost to'} ${FOES[id].full}, ${r.score[0]}-${r.score[1]}.`);
  board(true);
  const line = 2.055 - ((76 + (rank() - 1) * 35) / 560) * 0.87;
  await open(
    'hall',
    {
      coach: { x: 1.2, z: -11.2, turn: PI - 0.4, do: 'post', look: [2.05, 1.6, -12.3] },
      sen: { x: -0.2, z: -10.2, turn: PI - 0.7, do: 'worn', racket: true, look: [2.05, 1.6, -12.3] },
    },
    { crowd: 0.2 },
    [1.75, line + 0.1, -11.1, 2.02, line, -12.4, 34],
  );
  await tell(
    `She writes the names in ink. It takes a long time. Number ${word(rank())}: ARAI. She blows on it until it is dry.`,
  );
  if (w.tells) await gone();
  else await after();
  await lastcar(r);
}
// The middle of the match. If you have been somebody who says things, Jo says it to you. If not, she says that it can wait. You decide.
async function interval(s, id) {
  const nil = n => (n ? word(n) : 'nil'),
    at = `${Cap(nil(s[0]))}-${nil(s[1])}.`,
    told = w.tells;
  await two(
    'jo',
    { do: 'worn' },
    { do: told ? 'talk' : 'film', grim: true },
    { crowd: 0.5, hold: { phone: 'jo' } },
    'jo',
  );
  await tell(
    'Water. Two minutes. Jo is standing at the line with her phone, and she has stopped filming. You have never seen her stop.',
  );
  if (told) {
    await say(
      'jo',
      w.wish === 'after'
        ? 'You said after the match. In open week I asked you, and you said after. But this will not be there after.'
        : 'Something is happening. Now, in this hall. It will not be there after the match.',
      'jo',
    );
    await say('jo', 'I know that you have a match. Do you want to know?', 'jo');
  } else {
    await say('sen', 'What?');
    await say(
      'jo',
      w.wish === 'after'
        ? 'There is something. But you said: after the match. It is after the match that you want to know things.'
        : 'There is something. It can wait. With you, things can always wait until after the match.',
      'jo',
    );
  }
  w.tells = await pick(
    [
      [
        '"Tell me. Now."',
        `The score is ${at.toLowerCase().slice(0, -1)}, and you will play the rest with it in your head.`,
        true,
      ],
      ['"After. I have a match."', 'You will hear it. Whatever it is may be over by then.', false],
    ],
    ['sen', 'jo'],
  );
  if (!w.tells) {
    await say('sen', 'After. I have a match.');
    await tell('She looks at something behind you, by the door, and then at you. She does not say it twice.', 'jo');
    await say('jo', `Okay. After. ${at} Go. Go!`, 'jo');
    return;
  }
  await say('sen', 'Tell me. Now.');
  await say('jo', 'The door, Sen. Look at the door.', 'jo');
  await open(
    'hall',
    {
      mum: { ...DOOR, turn: 0.9, do: 'idle', look: 'sen' },
      sen: { x: -0.6, z: -8.2, turn: -2.3, do: 'hold', racket: true, look: 'mum' },
    },
    { crowd: 0.4 },
    [1.1, 1.65, -5.6, -3.6, 1.15, -10.6, 34],
  );
  await tell('There is somebody in the doorway.');
  await tell(
    'She is inside. One step. Her coat is dripping on the floor, and one of her hands is still on the frame of the door, as if the building might drive off.',
    'mum',
    { near: 1.5 },
  );
  sound.tune(2, 0.17, 1.15);
  await tell(
    w.asked6
      ? 'Your mother. You have looked at that door after every point since the first week. Last night you said please.'
      : 'Your mother. You have looked at that door after every point since the first week. You do not know what to do with your face.',
    'sen',
  );
  await tell(
    'She does not wave. She looks at your racket, and at your arm. Then she lifts her own elbow, by two centimetres.',
    'mum',
    { near: 1.2 },
  );
  await tell('You lift yours.', 'sen');
  clue('mum', 'She came one step into the hall, and showed you your elbow.');
  w.seenmum = true;
  w.stats.timing = Math.min(8, w.stats.timing + 0.5);
  w.stats.smash = Math.min(8, w.stats.smash + 0.5);
}
async function gone() {
  await open(
    'hall',
    { sen: { x: -3.9, z: -10.2, turn: -2.4, do: 'hold', racket: true, look: [-5.3, 0.1, -11.3] } },
    { night: true, lamp: { x: -4.6, z: -10.9, r: 5 } },
    'sen',
  );
  await tell(
    'When you turn round to the door there is nobody in it. There is water on the floor, in the shape of two shoes. They point inwards.',
  );
  note('Mum', 'She stood in the door for one step and four points. You wanted to know it at once. So you saw her.');
}
async function after() {
  await two('jo', { do: 'worn' }, { do: 'give', grim: true }, { night: true, hold: { phone: 'jo' } }, 'jo');
  await say('jo', 'It is after.', 'jo');
  await say('sen', 'Tell me what it was.');
  await tell(
    'She turns the phone round. The door of the hall. Your mother, in a wet coat, one step inside, with one hand on the frame. She stays for four points. You are playing in the corner of the picture, and you do not look round.',
    ['sen', 'jo'],
  );
  await say('sen', 'Why did you not tell me?');
  await say('jo', 'I asked you. She was still standing there. You said after.', 'jo');
  await tell(
    w.asked6
      ? 'Last night you asked her to come in. She came in. She will think that you did not want to look.'
      : 'She has never come in before. She may never do it again.',
    'sen',
  );
  sound.tune(0, 0.15, 1.2);
  await open(
    'hall',
    { sen: { x: -3.9, z: -10.2, turn: -2.4, do: 'worn', racket: true, look: [-5.3, 0.1, -11.3] } },
    { night: true, lamp: { x: -4.6, z: -10.9, r: 5 } },
    'sen',
  );
  await tell('There is water on the floor, in the shape of two shoes. They point inwards.');
  await tell('You put your own feet next to them. You do not know why.', 'sen');
  clue('mum', 'She came one step into the hall. You were told after.');
  note('Mum', 'She stood in the door for one step and four points. You wanted to hear it after the match. So you did.');
}
async function lastcar(r) {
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
  await tell('Her coat is on the back seat. The heating is on. Neither of you says anything about the heating.', BOTH);
  const v = await pick(
    [
      ['You were inside.', 'She will not like it.', 'now'],
      [r.won ? 'I won.' : 'I lost.', 'As always.', 'after'],
    ],
    BOTH,
  );
  reckon('mum', v);
  if (v === 'now') {
    move('mum', { look: 'coat' });
    await tell('The wipers go across. For the first time she does not look at the road.', BOTH);
    await say('mum', 'It was raining.', 'mum');
    await say('coat', 'It is always raining.', 'coat');
    if (w.asked6) await say('mum', 'You said please.', 'mum');
    await say('mum', '... Your elbow was better.', 'mum');
    await tell('It is the longest conversation about badminton that you have ever had with her.', BOTH);
    like('mum', 1);
  } else {
    await say('mum', r.won ? 'Good.' : 'By how much?', 'mum');
    await tell('You both know. You drive home with it, between you, like a third person on the seat.', BOTH);
  }
  await ui.wait(ui.auto.on ? 0 : 900);
  ui.rain(false);
  sound.quiet();
  await last();
}
// ---- the last evening
async function last() {
  await ui.curtain(true);
  ui.week(-1);
  await ui.card(
    '<h1>Saturday</h1><div class="line"></div><p>The year is over. You still have the key, and nobody has asked for it back.</p>',
  );
  await open(
    'hall',
    { sen: { x: 0.2, z: -9.2, turn: PI - 0.3, do: 'hold', racket: true, look: [0, 2.4, -12.3] } },
    { night: true, lamp: { x: 0.2, z: -9, r: 5.2, dark: 0.975 } },
    'sen',
    { near: 1.3 },
  );
  await tell(
    'One lamp. You play a shuttle up into the dark, and wait for it to come back. You have done it a hundred times. You have stopped counting, which is new.',
  );
  if (w.moves.includes('jump')) await tell('You jump for the last one, for nobody.', 'sen', { near: 1.3 });
  await tell('The door. Slow steps. You know them.', 'sen');
  await open(
    'hall',
    {
      coach: { x: -1.9, z: -10.6, turn: 1, do: 'idle', look: 'sen' },
      sen: { x: 0.2, z: -9.2, turn: -2.2, do: 'hold', racket: true, look: 'coach' },
    },
    { night: true, lamp: { r: 9, dark: 0.9 } },
    ['sen', 'coach'],
    { side: -1 },
  );
  await tell(
    'She stops at the edge of the light. She sees somebody under the last lamp, late, alone, with that racket. And her whole face goes soft.',
    'coach',
  );
  await tell('You have never seen her look like that. Not at you. Not at anybody.', 'coach', { near: 0.85 });
  sound.tune(3, 0.16, 1.3);
  await say('coach', 'Lena.', 'coach');
  await say('coach', "You're late.", 'coach');
  ui.hush();
  await ui.wait(ui.auto.on ? 0 : 1800);
  await tell("Lena is your mother's name.", 'sen', { near: 0.85 });
  await tell('Your mother, who does gardening on the fourth floor. Who says that she has never held a racket.', 'sen', {
    near: 0.8,
  });
  sound.clunk();
  await tell(
    'Behind you, by itself, the old scoreboard comes on. It hums. Nobody has touched it for years.',
    ['sen', 'coach'],
    { side: -1 },
  );
  await tell('Nine all.', null);
  sound.clunk();
  await ui.curtain(true);
  clue('lena', 'Coach looked at you, and saw her.');
  await ui.wait(ui.auto.on ? 0 : 1500);
}
