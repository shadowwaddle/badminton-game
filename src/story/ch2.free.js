// The evenings of the last school year. Everybody in here wants a little of your time, and there is less of it than there used to be.
import {
  w,
  say,
  tell,
  day,
  hold,
  atTable,
  inCar,
  corners,
  lesson,
  ahead,
  hall,
  ui,
  sound,
  pick,
  rest,
  paper,
} from './kit.js';
import {
  play,
  learn,
  taught,
  can,
  like,
  saw,
  note,
  clue,
  knows,
  did,
  once,
  rank,
  rng,
  word,
  reckon,
  any,
} from './year.js';
import { free } from './free.js';
import { spot, CAM } from './places.names.js';
import {
  scene,
  to,
  pair,
  eleven,
  threeAll,
  hush,
  remark,
  closer,
  score,
  Cap,
  KITCHEN,
  BOTH,
  WIDE,
  WALL,
  DATE,
  F,
} from './ch2.kit.js';

const weeks = (a, b) => () => w.week >= a && w.week <= b;
const NIGHT = { night: true };

// ---- Bea. Whatever you say to her, she will do.
export async function hurts() {
  const v = await pick(
    [
      ['"Rule two."', 'It is on the wall. It has always worked.', 'rule'],
      ['"Does it hurt? Then say it."', 'Nobody has ever said that to you.', 'truth'],
    ],
    ['sen', 'bea'],
  );
  w.bea2 = v;
  if (v === 'rule') {
    await say('sen', 'Rule two.');
    to('bea', [0, 2.4, -12.3], { turn: Math.PI - 0.5 });
    await tell('She turns round and reads the wall. Her lips move. Never say it hurts.', WALL);
    to('bea', 'sen');
    await say('bea', 'Okay.', 'bea');
    await tell(
      'She says it as if you had given her something. She takes her hand out from behind her back, and goes on.',
      'bea',
    );
  } else {
    await say('sen', 'Does it hurt?');
    await tell('She looks at the wall, where it says that she may not answer that.', 'bea');
    await say('sen', 'Say it anyway.');
    await say('bea', 'It hurts.', 'bea');
    await say('sen', 'Good. Hand.');
    await tell('You put tape on it. Then you put a piece on the finger next to it as well.', ['sen', 'bea']);
    await say('bea', 'That one does not hurt.');
    await say('sen', 'It will come there next.');
    await tell('You hear yourself say it, and you know whose sentence that is.', 'sen');
    like('bea', 1);
  }
}
async function beawall() {
  await scene(
    'hall',
    {
      bea: { x: 0.8, z: -10.6, do: 'hold', racket: true, look: [0.6, 1.4, -12.3], turn: Math.PI - 0.3 },
      sen: { x: -1.1, z: -9.6, do: 'pockets', look: 'bea' },
    },
    NIGHT,
    ['bea', 'sen'],
  );
  await tell(
    'One shuttle, one wall. She has been at it since four. There is a grey mark on the paint as big as a plate.',
  );
  to('bea', 'sen');
  await tell('When she sees you, she puts her right hand behind her back. There is a red stripe on the grip.', 'bea');
  await hurts();
  const r = await play('bea', 'open', { target: 7, lamp: { r: 13 }, skipped: [5, 7] });
  await pair('bea', { do: 'hold' }, { do: 'worn', racket: true });
  await say(
    'bea',
    r.won
      ? `${Cap(word(r.score[1]))}. Yesterday I would have had ${r.score[1] ? 'none' : 'less'}.`
      : 'I won. Did you let me? You did not. You have the wrong face for it.',
    'bea',
  );
  learn('control', 0.3);
  note(
    'Bea',
    w.bea2 === 'rule'
      ? 'Her hand was bleeding. You showed her rule two. She was glad to have it.'
      : 'Her hand was bleeding. You made her say so, and taped the finger that did not hurt yet.',
  );
}
async function beadoor() {
  await scene(
    'hall',
    {
      bea: { x: 0.9, z: -9.2, do: 'hold', racket: true, look: [-5.3, 1.5, -11.3], turn: -1.5 },
      declan: { x: 2.6, z: -10.4, do: 'cross', racket: true, look: 'bea' },
      sen: { x: -0.8, z: -9.9, do: 'cross', look: 'bea' },
    },
    NIGHT,
    'bea',
  );
  await tell(
    'She is playing Declan. She wins a point, and then she looks at the door. She wins another one, and looks at the door.',
  );
  await say('sen', 'Who is coming?');
  to('bea', 'sen');
  await say('bea', 'Nobody. My aunt works until ten.', 'bea');
  await say('sen', 'Then what are you looking at?');
  await say('bea', 'I do not know. You do it. I thought that it was part of it.', 'bea');
  const v = await pick(
    [
      ['It is not part of it.', 'Then you will have to say what it is.', 1],
      ['Stop doing it.', null, 0],
    ],
    ['sen', 'bea'],
  );
  if (v) {
    await say('sen', 'My mother is outside. In the car. She does not come in.');
    await tell('Bea thinks about this. She is fourteen. It takes her about as long as a serve.', 'bea');
    await say('bea', 'Have you gone out and fetched her?', 'bea');
    await tell('Declan is suddenly very interested in his strings.', ['bea', 'sen']);
    like('bea', 1);
  } else {
    await say('bea', 'Okay. Do you stop?', 'bea');
    await tell('Declan serves. Bea wins the point. You both look at the door.', ['bea', 'sen']);
  }
  note(
    'Bea',
    v
      ? 'She looks at the door because you do. "Have you gone out and fetched her?"'
      : 'She looks at the door after every point. She thought that it was part of it.',
  );
}
// ---- Priya
async function priyaopen() {
  await pair('priya', {}, { do: 'hips', racket: true });
  await say(
    'priya',
    any([
      'To eleven. You are buying. I have already chosen.',
      'I have been nice all day. I need to beat somebody.',
      'Nobody else in here makes me run. It is making me fat and happy.',
    ]),
    'priya',
  );
  const r = await eleven('priya', {});
  await say(
    'priya',
    r.won
      ? any([
          'Tomorrow I am going to be horrible.',
          'You waited for me there. You waited, and I went. Since when do you wait?',
        ])
      : any(['Orange. With bits. I have grown up.', 'You were nearly good for a moment. I got worried.']),
    'priya',
  );
  await remark('priya');
  learn('stamina', 0.35);
  like('priya', 1);
  note(
    'Priya',
    r.won
      ? 'You beat her with nobody watching. She has asked for a list of witnesses.'
      : 'She beat you with nobody watching, and has told everybody.',
  );
}
async function priyalist() {
  await scene(
    'hall',
    { priya: { x: 0.7, z: -9.5, do: 'study', look: 'sen' }, sen: { x: -0.7, z: -9.5, do: 'pockets', look: 'priya' } },
    { night: true, hold: { paper: 'priya' } },
    ['sen', 'priya'],
  );
  await say(
    'priya',
    'I have made a list. Every place in the country that would take two of us. There are nine.',
    'priya',
  );
  await say(
    'priya',
    'This one has a hall that is open all night. This one has a hall and a lake. This one has only a hall, but the woman on the telephone laughed at my joke.',
    'priya',
  );
  await tell('She gives you a form. It is already filled in. Name, address, date of birth, the size of your shirt.', [
    'sen',
    'priya',
  ]);
  await say('sen', 'You have filled in my form.');
  await say('priya', 'You would have forgotten. You only have to sign.', 'priya');
  const v = await pick(
    [
      ['(Sign it.)', 'There is a line for her name, and under it a line for yours.', 1],
      ['After the season.', 'It is only October.', 0],
    ],
    ['sen', 'priya'],
  );
  w.form = !!v;
  if (v) {
    await tell('You sign under her name. She blows on it, as if it were ink. It is ink.~', 'priya');
    like('priya', 1);
  } else {
    await say('priya', 'After the season. Everybody says after.', 'priya');
    await tell(
      'She folds the form and puts it into her bag, next to her own, so that they do not get lost separately.',
      'priya',
    );
  }
  note(
    'Priya',
    v
      ? 'Nine places would take you both. You have signed under her name.'
      : 'Nine places would take you both. The form is in her bag. You will sign it after the season.',
  );
}
// ---- Femi
async function femibet() {
  await pair('femi', {}, { do: 'hold', racket: true });
  await say(
    'femi',
    'Bro. In July I start with my uncle. Floors. He does sports floors, actually. I will be lying on my stomach in halls like this one, with a small hammer.',
    'femi',
  );
  await say('sen', 'Is that bad?');
  await say('femi', 'No. I like floors. But I will never be in one again with a number on my back.', 'femi');
  await say(
    'femi',
    'So I want one thing. One State final. With all of us. I do not have to win it. I just want to have been in it.',
    'femi',
  );
  await say('femi', 'Now hit me something. I am getting sad.');
  const r = await eleven('femi', { set: { rage: true } });
  await say(
    'femi',
    r.won ? 'Yes. Like that. In June. All of us.' : 'Sorry, bro. It is all this feeling. It goes into the arm.',
    'femi',
  );
  await remark('femi');
  learn('smash', 0.35);
  like('femi', 1);
  w.floors = true;
  note('Femi', 'It is his last year. He wants to have been in a State final once, with all of you.');
}
// ---- Luca, who made it happen, and knows it
async function lucamouth() {
  await scene(
    'hall',
    {
      luca: { x: 0.8, z: -9.7, do: 'shoulder', racket: true, grim: true, look: 'sen' },
      sen: { x: -0.8, z: -9.6, do: 'hold', racket: true, look: 'luca' },
    },
    NIGHT,
    'luca',
  );
  await tell('Luca Moretti is standing in an empty hall, and is not saying anything. It looks like hard work.');
  await say(
    'luca',
    'I am practising. You can stand there, and somebody says a thing, and you do not say a thing. How do you do that?',
    'luca',
  );
  await say('sen', 'I think it. Then I wait.');
  await say('luca', 'For what?', 'luca');
  await tell('Nobody has ever asked you that.', ['sen', 'luca']);
  await say('luca', 'And the thing? If you do not say it. Where does it go?', 'luca');
  const v = await pick(
    [
      ['Into the next match.', 'It is nearly true.', 0],
      ['Nowhere. It stays there.', 'It is quite true.', 1],
    ],
    ['sen', 'luca'],
  );
  await say(
    'luca',
    v ? 'That sounds awful. I am going to stay loud.' : 'Oh! So that is why you hit it like that.',
    'luca',
  );
  const r = await eleven('luca', {});
  await say(
    'luca',
    r.won ? 'I did not say ONE word. Did you notice? I nearly died.' : 'I WON! Sorry. I won. Quietly. I WON!',
    'luca',
  );
  await remark('luca');
  learn('smash', 0.3);
  like('luca', 1);
  note('Luca', '"If you do not say it. Where does it go?"');
}
// ---- Daniel, who counts
async function danielist() {
  await scene(
    'hall',
    {
      daniel: { x: 0.75, z: -9.6, do: 'study', look: 'sen' },
      sen: { x: -0.75, z: -9.5, do: 'pockets', look: 'daniel' },
    },
    { night: true, hold: { paper: 'daniel' } },
    'daniel',
  );
  await say(
    'daniel',
    'In September Coach called somebody by a wrong name twelve times. Last month it was thirty-one. I have made a graph. I wish that I had not.',
    'daniel',
  );
  await tell('It is a very tidy graph. It only goes in one direction.', ['daniel', 'sen']);
  await say(
    'daniel',
    'I count things because then they are finished. This one is not finished. Who do I give it to?',
    'daniel',
  );
  const v = await pick(
    [
      ['Give it to me.', 'Then two of you know, and nobody else.', 'me'],
      ['To Coach.', 'It is hers.', 'coach'],
      ['Stop counting.', null, 'stop'],
    ],
    ['sen', 'daniel'],
  );
  w.graph = v;
  if (v === 'coach') {
    await scene(
      'office',
      {
        coach: spot('office', 'desk', { do: 'study', look: 'daniel' }),
        daniel: spot('office', 'me', { do: 'behind', look: 'coach' }),
        sen: spot('office', 'door', { do: 'pockets', look: 'coach' }),
      },
      NIGHT,
      CAM.office.wide,
    );
    await tell('She holds it far away, and then near. She reads it to the end, as she reads a score sheet.', 'coach');
    await say('coach', 'You have mixed up October and November.', 'coach');
    await tell('He looks. He has.', 'daniel');
    await say('coach', 'Leave it here. It is good work, Daniel.');
    await tell('It is the right name. He does not know where to look.', ['coach', 'daniel']);
    like('coach', 1);
  } else if (v === 'me') {
    await tell(
      'He gives it to you. He looks two years younger at once. You put it into your bag, and your bag is heavier than a piece of paper can explain.',
      ['daniel', 'sen'],
    );
  } else {
    await say('daniel', 'I can stop counting. It will not stop.', 'daniel');
    await tell('He folds the paper until it cannot be folded any more. Seven times. He counts them.', 'daniel');
  }
  like('daniel', 1);
  note(
    'Daniel',
    {
      me: "He has counted Coach's wrong names. You have the graph now.",
      coach: 'He gave Coach the graph of her own mistakes. She found one in it.',
      stop: 'He has counted Coach\'s wrong names. "I can stop counting. It will not stop."',
    }[v],
  );
}
// ---- Coach
async function corn1() {
  await scene(
    'hall',
    {
      coach: { x: 0.8, z: -9.7, do: 'behind', look: 'sen' },
      sen: { x: -0.8, z: -9.6, do: 'hold', racket: true, look: 'coach' },
    },
    NIGHT,
    ['sen', 'coach'],
  );
  await say('coach', 'You come back to the middle as if you lived there. Now do it when you are frightened.', 'coach');
  const ok = await corners(w.stats, 0.12);
  await pair('coach', { do: 'worn' }, { do: 'cross' });
  await say(
    'coach',
    ok
      ? 'Quiet feet. I had to look, to see if you were still there.'
      : 'You are quick, and you are late. That is an achievement.',
    'coach',
  );
  if (w.truth.key === 'now') {
    await say('sen', 'You went. On that Monday, three years ago. You never told me what he said.');
    await say('coach', 'He asked me to draw a clock. So I drew him a clock. I drew him a very good clock.', 'coach');
    await tell('She looks at the one over the door.', 'coach');
    await say('coach', 'He said, what time does it show? And do you know, there was no such time.', 'coach');
  } else {
    await say('sen', 'You said that you would see somebody. After the finals.');
    await say('coach', 'Yes.', 'coach');
    await say('sen', 'There have been three finals.');
    await say('coach', 'Then it is after the fourth.', 'coach');
    await tell(
      'She picks up the shuttles, one after the other, and counts them under her breath. She gets a different number from you.',
      ['sen', 'coach'],
    );
  }
  learn('footwork', 0.45);
  learn('speed', 0.2);
  like('coach', 1);
  await remark('coach');
  note(
    'Coach',
    w.truth.key === 'now'
      ? '"He asked me to draw a clock. There was no such time."'
      : '"After the finals." There have been three.',
  );
}
async function corn2() {
  await scene(
    'hall',
    { coach: { x: 0.7, z: -9.8, do: 'post', look: 'sen' }, sen: { x: -0.8, z: -9.5, do: 'pockets', look: 'coach' } },
    { night: true, hold: { broom: 'coach' } },
    'coach',
  );
  await tell(
    'She has swept the hall. She has swept it in lanes, very straight, and in the middle there is a square that she has left out.',
  );
  await say('sen', 'You missed a bit.');
  await say('coach', 'I did not miss it. Somebody is standing there.', 'coach');
  await tell('She says it so calmly that you walk round it.', ['sen', 'coach']);
  await say('coach', 'What? Do not stand about. Corners.');
  const ok = await corners(w.stats, 0.15);
  await pair('coach', { do: 'worn' }, { do: 'behind' });
  await say(
    'coach',
    ok
      ? 'Good. You did not look at your feet once. Do you know who else...'
      : 'Again tomorrow. Your left foot has an opinion.',
    'coach',
  );
  await tell(
    'She stops. She looks at the square on the floor, and there is nobody in it now, and you can see her notice that.',
    'coach',
  );
  await say('coach', 'I would like to sit down, Arai.');
  learn('footwork', 0.4);
  learn('stamina', 0.2);
  like('coach', 1);
  note('Coach', 'She swept round somebody who was not there.');
}
// what she wrote down that day, in her own shorthand
async function notebook() {
  await scene(
    'office',
    { sen: spot('office', 'me', { do: 'idle', look: [0.45, 0.85, -0.6] }) },
    { ...NIGHT, hold: { book: [0.5, 0.8, -0.6, 0.25] } },
    CAM.office.wide,
  );
  await tell(
    'The office is open. She is in the hall, shouting at somebody about a towel. On the desk lies a notebook with a rubber band around it. The band is old. It breaks when you touch it.',
    CAM.office.phone,
  );
  await tell(
    'It is her shorthand. You have had her for a teacher for four years, and you can read it like your own.',
    'sen',
  );
  await paper(
    [
      { text: 'NAT. FINAL, 9 MARCH', hand: 'ruth' },
      { text: '11-8 (L 7, M 4).  9-11 (L 6, M 3).', hand: 'ruth' },
      { text: 'Third: 1-0 L*  2-1 L*  3-3 M', hand: 'ruth' },
      { text: '4-3 L*  5-3 L*  6-3 L*  6-4', hand: 'ruth' },
    ],
    { kind: 'log' },
  );
  await tell(
    'L, L, L. Next to each of them she has drawn a small star. You put your finger on three all, and read on from there, and you can see it.',
    'sen',
  );
  await threeAll("Coach wrote down every point of that final. Most of them were Lena's, and each of those has a star.");
  await scene(
    'office',
    {
      sen: spot('office', 'me', { do: 'study', look: [0.3, 0.9, -0.9] }),
      coach: spot('office', 'door', { do: 'behind', look: 'sen' }),
    },
    { ...NIGHT, hold: { book: 'sen' } },
    'sen',
  );
  await tell('On the last line stands 9-9. Behind it the pencil has gone through the paper.');
  await tell('That is not how somebody plays who is about to break.', 'sen');
  await say('coach', 'That is private.', 'coach');
  await say('sen', 'She was winning.');
  await tell(
    'She takes the notebook out of your hand. She looks for the rubber band, and finds the two ends of it on the desk.',
    ['sen', 'coach'],
  );
  await say('coach', 'She was dancing, child.', 'coach');
  learn('timing', 0.3);
  note('The notebook', 'Coach wrote down every point of the old final. Lena was not breaking. She was winning.');
}
// ---- Jo
async function joten() {
  await scene(
    'hall',
    {
      jo: { x: 0.7, z: -9.4, do: 'film', look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'jo' },
    },
    { night: true, hold: { phone: 'jo' } },
    ['sen', 'jo'],
  );
  await say(
    'jo',
    'There is a film school. They take eleven people. I have to send them ten minutes, by Christmas, and it has to be true.',
    'jo',
  );
  await say('sen', 'What have you got?');
  await say(
    'jo',
    'I have got you. I have four years of you. You win, you look at a door. You lose, you look at a door. I have cut it together, and it is unbearable. It is really good.',
    'jo',
  );
  if (knows('marco')) {
    await say('jo', 'And I have got that Friday. When he said it. I have your face.', 'jo');
    const v = await pick(
      [
        ['Use it.', 'It is true, and it is yours.', 'use'],
        ['Not that.', 'She will not ask why.', 'not'],
        ['Ask my mother.', 'You would not dare to do that yourself.', 'mum'],
      ],
      ['sen', 'jo'],
    );
    w.jofilm = v;
    if (v === 'use')
      await say(
        'jo',
        'Okay. Then I will do it properly. I will make it so good that nobody dares to say coward again.',
        'jo',
      );
    else if (v === 'not')
      (await say('jo', 'Okay. It is out.', 'jo'),
        await tell(
          'She writes something on her hand. She has never deleted anything in her life, and you both know that.',
          'jo',
        ));
    else
      (await say('jo', 'I did.', 'jo'),
        await say('sen', 'You did what?'),
        await say(
          'jo',
          'I knocked on the window of the car. She rolled it down, by this much. I asked. She said: is his elbow in it? And then she rolled it up again.',
          'jo',
        ));
    note(
      'Jo',
      {
        use: 'She needs ten true minutes for a film school. You said that she may use that Friday.',
        not: 'She needs ten true minutes for a film school. You asked her to leave out that Friday.',
        mum: 'She asked your mother if she may use that Friday. "Is his elbow in it?"',
      }[v],
    );
  } else {
    await say('sen', 'What is it about?');
    await say('jo', 'I do not know yet. It is missing the bit where something happens.', 'jo');
    note('Jo', 'She needs ten true minutes for a film school. It is still missing the bit where something happens.');
  }
  w.tired = Math.max(0, w.tired - 1);
  learn('timing', 0.2);
  like('jo', 1);
}
async function jotape() {
  await scene(
    'hall',
    { jo: { x: 0.6, z: -9.7, do: 'talk', look: 'sen' }, sen: { x: -0.7, z: -9.6, do: 'pockets', look: 'jo' } },
    NIGHT,
    'jo',
  );
  await say('jo', 'I have done something. You can shout at me afterwards.', 'jo');
  await say(
    'jo',
    'There is a man on the coast who filmed every final for thirty years. He still has the machine. I wrote to him. I said that it was for a school project. It came this morning.',
    'jo',
  );
  await say('sen', 'Which final?');
  await tell('She does not answer that.', 'jo');
  await say(
    'jo',
    'The end is missing. He ran out of tape. He says that he has been sorry about it for twenty-eight years. But there is this.',
    'jo',
  );
  await scene(
    'office',
    {
      jo: spot('office', 'desk', { do: 'pockets', look: [-0.1, 1, -0.2], turn: -0.6 }),
      sen: spot('office', 'me', { do: 'cross', look: [0.2, 1, 0], turn: 0.9 }),
    },
    { night: true, score: null },
    CAM.office.wide,
  );
  await tell(
    'The picture is grey, and it jumps. A full hall. A young woman bounces a shuttle on her racket, once, twice. You know the racket.',
    ['sen', 'jo'],
  );
  await tell('You know the elbow.', 'sen');
  await threeAll('Jo found a tape of the old final. The end is missing. The rest of it is wonderful.');
  await scene(
    'office',
    {
      jo: spot('office', 'desk', { do: 'pockets', look: 'sen' }),
      sen: spot('office', 'me', { do: 'cross', look: [0.2, 1, 0], turn: 0.9 }),
    },
    { night: true, score: null },
    'sen',
  );
  await tell(
    'She turns round to the man beside her, and says something, and he laughs too. Then the picture goes white.',
  );
  await say('jo', 'Sen. Does she look scared to you?', 'jo');
  await say('sen', 'No.');
  await say('jo', 'Then why did she go?', 'jo');
  await tell('You play the last ten seconds again. Not to see it better. She is laughing in them.', ['sen', 'jo']);
  learn('timing', 0.35);
  like('jo', 1);
  note('The tape', 'Your mother, twenty-eight years ago, at three all. She was not scared. She laughed.');
}
// ---- Owen's father, who used to do the scores
async function owenbox() {
  await scene(
    'hall',
    { owen: { x: 0.7, z: -9.5, do: 'hold', look: 'sen' }, sen: { x: -0.7, z: -9.5, do: 'pockets', look: 'owen' } },
    { night: true, hold: { news: 'owen' } },
    'owen',
  );
  await say(
    'owen',
    'My dad has been clearing out the garage. He says that this is yours. He wanted to bring it himself. He got as far as the car park, twice.',
    'owen',
  );
  await tell('A newspaper. It has been folded for so long that it opens by itself, at the sports page.', [
    'sen',
    'owen',
  ]);
  await paper(
    [
      { text: 'NINE ALL, AND NOBODY LEFT TO PLAY', hand: 'print' },
      {
        text: 'The national final ended yesterday without a winner. At 11.35, with the score at nine all in the last game, L. Ito of Riverside let her racket fall and left the hall. "She choked," said her partner, M. Vale. "Ask her."',
        hand: 'print',
      },
      { text: 'Nobody could.', hand: 'print' },
    ],
    { kind: 'news' },
  );
  await say('owen', 'He says that you should turn the page. He says that nobody ever turns the page.', 'owen');
  await paper(
    [
      { text: 'DEATHS', hand: 'print' },
      {
        text: 'ITO, Haru, aged 58. On the ninth of March, at twenty minutes to twelve, in the City Hospital. She leaves one daughter.',
        hand: 'print',
      },
    ],
    { kind: 'news' },
  );
  await hush(1400);
  await tell('You turn back to the first page. 11.35. You turn it over again. Twenty minutes to twelve.', 'sen');
  await tell('It is one sheet of paper. It is on both sides of it.', 'sen');
  clue('date', 'An old newspaper. The final is on one side of the sheet, and your grandmother on the other.');
  await say(
    'owen',
    'Dad wrote to the paper. He said, you have to print it together. They said that it was a private matter.',
    'owen',
  );
  hold('chess', 'owen');
  await say('owen', 'Do you want to play chess? We do not have to talk. I will lose. It takes me ages.', 'owen');
  w.tired = Math.max(0, w.tired - 1);
  like('owen', 2);
  note(
    'A newspaper',
    'She let her racket fall at 11.35. Her mother died at twenty minutes to twelve. Nobody ever turned the page.',
  );
}
// ---- home
const kitchen = (more = {}, cam = KITCHEN, set = {}) =>
  scene('home', { dad: atTable(0.45, { look: 'coat' }), coat: atTable(-0.45, { look: 'dad' }), ...more }, set, cam);
async function calendar() {
  await scene(
    'home',
    { dad: { x: 160.95, z: -1.35, do: 'talk', look: 'coat' }, coat: { x: 159.75, z: -1.1, do: 'idle', look: 'dad' } },
    {},
    KITCHEN,
  );
  await say('dad', 'I am cooking. Do not tell anybody. I want to see if they notice.', 'dad');
  await tell(
    'The calendar is from his taxi firm. There is a taxi for every month. The old ones hang under the new one, on the same nail, because he likes the pictures.',
    'coat',
  );
  to('coat', [159.4, 1.6, -2.3], { turn: Math.PI + 0.3 });
  await tell(
    `You lift the pages to see when the State is. March. There is a ring around the ninth, in pencil. There is no word next to it.`,
    'coat',
  );
  await tell(
    'You lift the whole year. Under it hangs the last one. The same ring. Under that, the one before. It goes on until the nail.',
    'coat',
  );
  to('coat', 'dad');
  await say('coat', 'What is on the ninth of March?');
  await tell('He turns the gas down. Then he looks at the door, to see where she is.', 'dad');
  await say('dad', 'Your grandmother.', 'dad');
  await say('coat', 'Her birthday?');
  await say('dad', 'No.', 'dad');
  await say('dad', 'I drive a lot on that day. Your mother likes the flat to be quiet.', 'dad');
  await hush(1100);
  await tell(
    'He does not come down to dinner on the ninth of March. Nico said that, over a net. There are two houses in this town where nobody eats together on that day.',
    'coat',
  );
  clue('date', 'A ring in the kitchen calendar, every year, with no word next to it. "Your grandmother," said Dad.');
  await tell('Something is burning. He looks at it with real interest.~', 'dad');
  w.tired = 0;
  note(
    'The calendar',
    'There is a ring around the ninth of March, every year. Your grandmother died on the day of that final.',
  );
}
async function dadride() {
  await ui.curtain(true);
  await scene(
    'car',
    {
      dad: inCar('dad', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'dad' }),
    },
    { night: true, meter: true },
    BOTH,
  );
  ahead('drive');
  await say(
    'dad',
    'I had a man today who wanted to go to the airport, and then he did not want to go to the airport. We looked at some aeroplanes through the fence. He paid for all of it.',
    'dad',
  );
  await say('coat', 'How long do you wait? If somebody does not come out?');
  await tell(
    'It is only a question. He takes his foot off the gas a little, as if there were something on the road.',
    'dad',
  );
  await say('dad', 'Ten minutes. Then you ring the bell. That is the rule of the firm.', 'dad');
  await say('coat', 'And if they still do not come?');
  await say(
    'dad',
    'You learn to see it, after a while. Some of them only need longer. And some of them do not know that you are there.',
    'dad',
  );
  await tell('He turns on the radio. It is the traffic news. He listens to it as if he were in it.', BOTH);
  await say('dad', 'Always ring the bell, Sen. Nobody has ever been cross about the bell.', 'dad');
  w.tired = Math.max(0, w.tired - 2);
  note('Dad', '"Always ring the bell. Nobody has ever been cross about the bell."');
}
async function mumlate() {
  const towel = F().table === 'towel';
  await scene(
    'home',
    {
      mum: { x: 161.2, z: -1.35, do: towel ? 'hold' : 'study', look: 'coat' },
      coat: { x: 159.8, z: -1.05, do: 'pockets', look: 'mum' },
    },
    { night: true },
    KITCHEN,
  );
  if (towel) {
    await tell(
      'She is standing at the sink with a rolled-up towel in her hand. She has not noticed it yet. When she does, she looks at it as you look at a cat that has got in.',
    );
    await say('mum', 'Your shoulder is still honest.', 'mum');
    await say('coat', 'I fooled eleven people with it this week.');
    await say('mum', 'Children.', 'mum');
    await tell(
      'Twice across the kitchen, and back. You believe her every time. At the end you do not look at the towel any more. You look at the tiles, and at where her weight is.',
      ['coat', 'mum'],
    );
    if (w.knack.hold) w.knack.hold.k = Math.min(1, w.knack.hold.k + 0.18);
    learn('timing', 0.35);
    await say('coat', 'Who showed you?');
    await say('mum', 'Somebody who never said well done. She said again.', 'mum');
    await tell('She hangs the towel over the oven, and pulls it straight.', 'mum');
    like('mum', 1);
    note('Mum', '"Your shoulder is still honest." She had a towel in her hand, and had not noticed it.');
  } else {
    await tell(
      'It is after midnight. She is writing something on the back of an envelope. When you come in, she turns it over. Then she turns it back.',
    );
    await tell(
      'It is a drawing of the streets around the hall of the State championship. There is a small cross on it.',
      'mum',
    );
    await say('coat', 'What is the cross?');
    await say('mum', 'You can stand there for three hours without a ticket. It is under a tree.', 'mum');
    await say('coat', 'There is a car park. In front of the door.');
    await say('mum', 'I know where the door is.', 'mum');
    learn('stamina', 0.2);
    note('Mum', 'She has found a place where she can wait for three hours. It is not near the door.');
  }
  w.tired = Math.max(0, w.tired - 1);
}
// ---- a number that you have never deleted
async function nicophone() {
  await scene(
    'home',
    { coat: atTable(-0.45, { do: 'study', look: [159.6, 0.9, 0.5] }) },
    { night: true },
    [159.95, 1.3, 1.7, 159.6, 1.05, -0.1, 34],
  );
  sound.buzz?.();
  await tell(
    'Half past eleven. The telephone moves on the table by itself. It is a number that you have never deleted.',
  );
  await paper(
    [
      {
        text:
          {
            serve: 'Vale: You did not say one word. On that Friday. You just served.',
            who: 'Vale: You asked me who told me. On that Friday. Nobody has told YOU, have they?',
            door: 'Vale: You looked at the door. On that Friday. She was out there, was she not?',
          }[w.letter] ?? 'Vale: You did not answer me. On that Friday.',
        hand: 'print',
      },
      { text: 'Vale: Did you ask her?', hand: 'print' },
    ],
    { kind: 'phone' },
  );
  const v = await pick(
    [
      ['Yes. She did not say no.', null, 'asked'],
      ['Why do you want to know?', null, 'why'],
      ['(Turn it over.)', 'He can wait.', null],
    ],
    'coat',
  );
  if (!v) {
    await tell(
      'It moves once more, at ten to twelve. In the morning there is nothing on it. He has taken it back.',
      'coat',
    );
    like('nico', -1);
    return void note('Nico', 'He wrote to you in the night. In the morning it was gone again.');
  }
  await paper(
    v === 'asked'
      ? [
          { text: 'You: I asked. She did not say no.', hand: 'print' },
          {
            text: 'Vale: He does not say yes either. He tells it every time in exactly the same words. People only do that with things they have learned by heart.',
            hand: 'print',
          },
        ]
      : [
          { text: 'You: Why do you want to know?', hand: 'print' },
          {
            text: 'Vale: Because he tells it every time in exactly the same words. People only do that with things they have learned by heart.',
            hand: 'print',
          },
        ],
    { kind: 'phone' },
  );
  await tell('You look at it for a long time. He is writing. He stops. He is writing.', 'coat');
  await paper([{ text: 'Vale: I should not have said it in front of the small one.', hand: 'print' }], {
    kind: 'phone',
  });
  await tell('It is Bea that he means. It is the nearest thing to sorry that has ever come out of that house.', 'coat');
  like('nico', 1);
  w.wrote = true;
  note(
    'Nico',
    '"He tells it every time in exactly the same words. People only do that with things they have learned by heart."',
  );
}
// ---- the last weeks
async function dana() {
  await scene(
    'hall',
    {
      dana: { x: 0.8, z: -9.6, do: 'shoulder', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'dana' },
    },
    NIGHT,
    'dana',
  );
  await say(
    'dana',
    'I count for the federation now. I sit at a table with a clicker. They pay me in vouchers.',
    'dana',
  );
  await say('dana', 'I came to look at your left side. It is gone. I do not know what to do with my evening.~', 'dana');
  await tell('Then she looks over at the office. There is light under the door.', ['sen', 'dana']);
  await say('dana', 'Did she go? After the finals?', 'dana');
  await say('sen', w.truth.key === 'now' ? 'Once. He asked her to draw a clock.' : 'She says after the next ones.');
  await say(
    'dana',
    'I was seventeen, and I knew it, and I left it to you. You were fourteen. I think about that when I click.',
    'dana',
  );
  const r = await eleven('dana', { set: { soft: -0.9 } });
  await say(
    'dana',
    r.won
      ? 'Yes. I had written that down, that you would. In my first week.'
      : 'Three years, and you still smash when you are scared. I am quite touched.',
    'dana',
  );
  learn('control', 0.3);
  like('dana', 1);
  note('Dana', '"I knew it, and I left it to you. You were fourteen."');
}
async function jolast() {
  await scene(
    'hall',
    {
      jo: { x: 0.6, z: -9.3, do: 'pockets', look: [0, 1.2, -4], turn: -0.2 },
      sen: { x: -0.6, z: -9.3, do: 'hold', look: 'jo', turn: 0.8 },
    },
    { ...NIGHT, hold: { letter: 'jo' } },
    ['sen', 'jo'],
    { side: -1 },
  );
  await say('jo', 'They have written. The film school.', 'jo');
  await say('sen', 'And?');
  await say('jo', 'I have not opened it. It is only Wednesday. I thought, after your State.', 'jo');
  const v = await pick(
    [
      ['Open it now.', null, 1],
      ['After the State.', 'It is only three days.', 0],
    ],
    ['sen', 'jo'],
  );
  if (v) {
    await tell('She opens it with her teeth. She reads it. She reads it again, from the bottom.', 'jo');
    await say(
      'jo',
      'Eleven people. Eleven, Sen. I am one of the eleven. They want to know what happens to the boy.',
      'jo',
    );
    if (w.jofilm)
      await say(
        'jo',
        {
          use: 'They write about that Friday. About your face, when he said it. They say that they had to stop the film there and go for a walk.',
          not: 'They write that there is a hole in it, in September. I left it out, as you said. They ask what was in there.',
          mum: 'And they ask about the elbow. I told them that I had asked permission for the elbow.',
        }[w.jofilm],
        'jo',
      );
    await say('sen', 'What did you tell them?');
    await say('jo', 'I said that he is still looking at the door.', 'jo');
    like('jo', 2);
  } else {
    await say('jo', 'Yes. After.', 'jo');
    await tell(
      'She puts the letter back into her jacket, and all evening she keeps one hand on it, as if it might ring.',
      'jo',
    );
  }
  w.joopen = !!v;
  w.tired = Math.max(0, w.tired - 1);
  note(
    'Jo',
    v
      ? 'The film school has taken her. "They want to know what happens to the boy."'
      : 'There is a letter in her jacket. She will open it after your State.',
  );
}

// id, words, who is standing there, when, what you see of it if you went past
const LIST = [
  {
    id: '2beawall',
    t: 'Bea',
    s: "One shuttle, one wall, since four o'clock.",
    who: 'bea',
    if: () => weeks(1, 2)() && !w.bea2,
    go: beawall,
    edge: 'You can hear a shuttle hit the wall, and hit the wall, and hit the wall. When you put your head round the door, she hides her hand.',
    passed: 'a grey mark on a wall, as big as a plate',
  },
  {
    id: '2beadoor',
    t: 'Bea against Declan',
    s: 'She has won two points. She keeps looking at something.',
    who: 'bea',
    if: weeks(3, 3),
    go: beadoor,
    edge: 'Bea wins a point against Declan. Then she looks at the door, where you are standing. She is disappointed, and does not know why.',
    passed: 'somebody small, looking at a door',
  },
  {
    id: '2priyaopen',
    again: true,
    t: 'Priya',
    s: 'To eleven. Loser buys the drinks.',
    who: 'priya',
    if: () => w.week < 4 && (w.bond.priya ?? 0) > -3,
    go: priyaopen,
  },
  {
    id: '2priyalist',
    t: 'Priya has a list',
    s: 'It has nine names on it, and a form.',
    who: 'priya',
    if: weeks(2, 2),
    go: priyalist,
    edge: 'Priya is filling in a form on the back of a bench. She has filled in one already. You did not see whose name is on it.',
    passed: 'two forms, one of them yours',
  },
  {
    id: '2femibet',
    t: 'Femi',
    s: 'He is lying on the floor with his ear to it.',
    who: 'femi',
    if: weeks(1, 3),
    go: femibet,
    edge: 'Femi is knocking on the floor of the hall, here and there, and listening. "Good floor," he says to nobody.',
    passed: 'somebody saying goodbye to a floor',
  },
  {
    id: '2luca',
    t: 'Luca',
    s: 'He is not saying anything. That is new.',
    who: 'luca',
    if: weeks(2, 3),
    go: lucamouth,
    edge: 'Luca is standing in front of the mirror in the changing room with his mouth shut. He lasts eleven seconds.',
    passed: 'somebody practising silence',
  },
  {
    id: '2daniel',
    t: 'Daniel has made a graph',
    s: 'He would rather not have made it.',
    who: 'daniel',
    if: weeks(2, 3),
    go: danielist,
    edge: 'Coach calls across the hall for Kenneth. Nobody is called Kenneth. Daniel makes a small mark on a piece of paper.',
    passed: 'a graph that only goes in one direction',
  },
  {
    id: '2corn1',
    t: 'Coach',
    s: 'Four corners. She has moved them closer together in time.',
    who: 'coach',
    if: weeks(1, 2),
    go: corn1,
    edge: 'Coach is drawing something on the back of a score sheet. It is round, and it has numbers in it. She rubs it out, and draws it again.',
    passed: 'a clock with no such time on it',
  },
  {
    id: '2corn2',
    t: 'Coach, with a broom',
    s: 'She has left out one square.',
    who: 'coach',
    if: weeks(3, 4),
    go: corn2,
    edge: 'Coach is sweeping. She stops, lets somebody pass, and goes on. There is nobody there.',
    passed: 'a floor swept all but one square',
  },
  {
    id: '2notebook',
    t: 'The office',
    s: 'The door is open, and she is not in it.',
    if: () => weeks(2, 4)() && !knows('proof'),
    go: notebook,
    edge: 'There is light in the office. On the desk lies a notebook with a rubber band around it. Then she comes back, and closes the door.',
    passed: 'a notebook with a rubber band around it',
  },
  {
    id: '2joten',
    t: 'Jo',
    s: 'She needs ten minutes that are true.',
    who: 'jo',
    if: weeks(1, 2),
    go: joten,
    edge: 'Jo is looking at a small screen. It is you, four years long, and you are looking at a door.',
    passed: 'ten true minutes',
  },
  {
    id: '2jotape',
    t: 'Jo has got something',
    s: 'She has locked the office behind her, and is waving at you through the window.',
    who: 'jo',
    if: () => weeks(3, 3)() && !knows('proof'),
    must: () => !did('2jotape') && rng() < 0.7,
    go: jotape,
    edge: 'There is a grey light in the window of the office. It jumps. Jo is sitting in front of it with both hands over her mouth.',
    passed: 'a grey picture, jumping',
  },
  {
    id: '2owenbox',
    t: 'Owen',
    s: 'He has something from his father. He is holding it with two hands.',
    who: 'owen',
    if: () => weeks(3, 4)() && !knows('date'),
    go: owenbox,
    edge: "Owen's father is sitting in his car outside the hall, with a newspaper on his knees. He starts the engine when he sees you.",
    passed: 'a page that nobody turned',
  },
  {
    id: '2calendar',
    t: 'Go home early. Dad is cooking',
    s: 'Somebody should be there when that happens.',
    if: () => weeks(2, 4)() && !knows('date'),
    go: calendar,
    edge: 'When you come home there is a smell of burning, and the calendar is hanging crooked. Somebody has been looking at it.',
    passed: 'a ring around a day',
  },
  {
    id: '2dad',
    t: 'A taxi with its light off',
    s: 'He was in the area.',
    if: weeks(3, 5),
    go: dadride,
    edge: 'There is a taxi outside the hall. It waits for ten minutes. Then you hear it ring, once, and drive away.',
    passed: 'a taxi that waited for ten minutes',
  },
  {
    id: '2mum',
    t: 'The kitchen, after midnight',
    s: 'The light is on.',
    if: slot => weeks(2, 4)() && slot > 0,
    go: mumlate,
    edge: 'When you come home there is light under the kitchen door. It goes out while you are taking your shoes off.',
    passed: 'a light under a door',
  },
  {
    id: '2nico',
    t: 'A message',
    s: 'It is a number that you have never deleted.',
    if: slot => weeks(2, 4)() && slot > 0,
    go: nicophone,
    edge: 'In your bag the telephone lights up, and goes dark. When you look at it on the bus, there is nothing there.',
    passed: 'a message that somebody took back',
  },
  {
    id: '2dana',
    t: 'Somebody you know',
    s: 'She is looking at your left side.',
    who: 'dana',
    if: weeks(5, 5),
    go: dana,
    edge: 'Dana Reyes is standing in the corridor in a jacket with a badge on it. She knocks at the office. Nobody opens. She does not knock again.',
    passed: 'somebody who knocked only once',
  },
  {
    id: '2jolast',
    t: 'Jo has a letter',
    s: 'It is thin. She does not know if thin is good.',
    who: 'jo',
    if: weeks(5, 5),
    go: jolast,
    edge: 'Jo is standing outside, next to the step. She holds an envelope up to the lamp, and tries to read it through the paper.',
    passed: 'an envelope, held up to a lamp',
  },
];
const SPOTS = [
  [-2.0, -10.4, 'hold'],
  [1.7, -10.7, 'talk'],
  [3.2, -11.1, 'cross'],
  [-3.4, -11.2, 'pockets'],
];
const WORDS = {
  1: [
    'The lamps are on until nine. Everybody waits until you have come in before they start. You used to be the one who waited.',
    'It is late. Most of them have gone. They said goodbye to you by name.',
  ],
  2: [
    "Six o'clock. People stop talking when you come in, and then they talk about something else, all at once.",
    'It is late. Half of the lamps are off. There is time for one more thing.',
  ],
  3: [
    'November. It is dark before school is over. The hall is the only warm place in it.',
    'It is late. Somebody has breathed on the window and drawn a small racket.',
  ],
  4: [
    'March. There is still light outside at six, and nobody goes out to look at it.',
    'It is late. You can hear the clock over the door. You could not do that in September.',
  ],
  5: [
    'June. There are fewer of you now. Nobody says so. They put out fewer bottles.',
    'It is late. Coach has forgotten to put out the lamps, and nobody reminds her.',
  ],
};

// What you see of somebody on the way out, if you went to somebody else: [where, who, more, camera]
const PAST = [-0.6, 1.5, -5.6, 0.3, 1.1, -10.6, 34];
const one = (id, a, more, cam = PAST) => ['hall', { [id]: { x: 0.4, z: -10.4, turn: -0.6, ...a } }, more, cam];
const glimpse = () => ({
  '2beawall': one('bea', { do: 'behind', look: [-2, 1.5, -5] }),
  '2beadoor': [
    'hall',
    {
      bea: { x: -0.2, z: -9.8, turn: -0.5, do: 'hold', racket: true, look: [-2, 1.5, -5] },
      declan: { x: 1.7, z: -10.8, turn: -0.9, do: 'cross', racket: true, look: 'bea' },
    },
    {},
    PAST,
  ],
  '2priyalist': one('priya', { do: 'study', look: [0.2, 0.9, -9.6] }, { hold: { paper: 'priya' } }),
  '2femibet': one('femi', { do: 'knees', look: [0.1, 0.1, -9.6] }),
  '2luca': [
    'locker',
    { luca: spot('locker', 'me', { do: 'cross', grim: true, look: [0.6, 1.5, 2] }) },
    {},
    CAM.locker.wide,
  ],
  '2daniel': [
    'hall',
    {
      coach: { x: -1, z: -10.8, turn: -0.4, do: 'talk', look: [-4, 1.5, -6] },
      daniel: { x: 1.2, z: -9.9, turn: -0.5, do: 'study', look: [0.9, 0.9, -9.2] },
    },
    { hold: { paper: 'daniel' } },
    PAST,
  ],
  '2corn1': one('coach', { do: 'study', look: [0.2, 0.9, -9.6] }, { hold: { board: 'coach' } }),
  '2corn2': one('coach', { do: 'sweep', look: [0, 0.1, -9.6] }, { hold: { broom: 'coach' } }),
  '2notebook': [
    'office',
    { coach: spot('office', 'desk', { do: 'study', look: [0.3, 0.9, -0.6] }) },
    { hold: { book: 'coach' } },
    CAM.office.wide,
  ],
  '2joten': one('jo', { do: 'kneel', look: [0.1, 0.7, -9.6] }, { hold: { laptop: 'jo' } }),
  '2jotape': ['office', { jo: spot('office', 'desk', { do: 'face', look: [0, 1, 0] }) }, {}, CAM.office.wide],
  '2calendar': ['home', { dad: { x: 160.6, z: -1.3, turn: -0.8, do: 'hips', look: [159.4, 1.6, -2.3] } }, {}, KITCHEN],
  '2dad': ['car', { dad: inCar('dad', 0.38, { do: 'wheel', look: [59.4, 1.25, 4] }) }, { still: true }, BOTH],
  '2mum': ['home', { mum: { x: 161.2, z: -1.35, turn: -0.5, do: 'idle', look: [160.4, 0.9, 0.4] } }, {}, KITCHEN],
  '2nico': one('sen', { do: 'study', look: 'phone' }, { hold: { phone: 'sen' } }),
  '2dana': one('dana', { do: 'pockets', look: [-3, 1.5, -8] }),
  '2jolast': [
    'street',
    { jo: spot('street', 'lamp', { do: 'give', look: [-1.2, 1.9, 0] }) },
    { hold: { letter: 'jo' } },
    CAM.street.wide,
  ],
});

// An evening. first: words of its own for the beginning. court: who is on the open court
export async function evening({ slots = 2, first, court = [], home = true, more = [] } = {}) {
  const list = [...LIST, ...more],
    cam = [...WIDE],
    show = async (slot, on) => {
      const past = slot >= slots && !on.length && glimpse()[w.edges?.at(-1)];
      if (past) {
        cam.splice(0, 7, ...past[3]);
        await scene(past[0], structuredClone(past[1]), { night: true, ...past[2] }, past[3]);
        return null;
      }
      const who = {
        sen: { x: 0, z: -8.9, do: w.tired > 2 ? 'worn' : 'hold', racket: true, look: [1, 1.5, 0], turn: 0 },
      };
      const there = [...new Set(on.map(v => v.who).filter(Boolean))].slice(0, 3);
      if (!there.length && court.length) there.push(court[0]);
      there.forEach(
        (id, i) =>
          (who[id] = {
            x: SPOTS[i][0],
            z: SPOTS[i][1],
            do: { coach: 'behind', luca: 'shoulder', daniel: 'study' }[id] ?? SPOTS[i][2],
            racket: ['bea', 'zofia', 'luca', 'owen', 'femi', 'dana', w.week < 3 && 'priya'].includes(id),
            look: 'sen',
          }),
      );
      await scene('hall', who, { night: slot > 0 }, WIDE);
      if (!on.length) return null;
      const words = first ?? WORDS[w.week][Math.min(1, slot)];
      first = null;
      return words;
    };
  await free({
    slots,
    list,
    court: court.filter(id => (w.bond[id] ?? 0) > -3),
    scene: show,
    cam,
    home: home && [
      'Go home',
      w.tired > 1 ? 'Your legs are finished.' : 'An early night. You do not have many of them.',
      early,
    ],
  });
}
async function early() {
  await kitchen({ mum: { x: 161.35, z: -1.45, do: 'idle', look: 'coat', turn: -0.6 } });
  const lines = [
      [
        'A woman left a cello in the taxi today. I drove round the block for an hour. I did not want it to think that nobody was coming.',
        'You eat, and you are asleep before you know what happened to the cello.',
      ],
      [
        'I had two people today who were not speaking. They both told me the way. It was not the same way.',
        'You laugh with your mouth full. Mum puts another spoonful on your plate without asking.',
      ],
      [
        'Somebody paid me in coins. All of it. He said that he had been saving for the trip.',
        'You sleep for ten hours. In the morning your shoes are standing side by side. You had not left them like that.',
      ],
    ],
    i = (w.early = (w.early ?? 0) + 1) - 1;
  await say('dad', lines[i % 3][0], 'dad');
  await tell(lines[i % 3][1], 'coat');
  w.tired = 0;
  note('Home', 'You went home early. Your legs are new.');
}
