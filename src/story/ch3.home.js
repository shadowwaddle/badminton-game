// Chapter three: a free day at home. He has come by train, and he will go back by train. For the free() of all three roads.
import {
  w,
  say,
  tell,
  open,
  pick,
  move,
  inCar,
  atTable,
  paper,
  paintRules,
  rule4,
  shot,
  ui,
  sound,
  hall,
  hold,
  rest,
  two,
  PI,
} from './kit.js';
import { play, learn, like, note, clue, knows, reckon, straight } from './year.js';
import { FOES } from './foes.js';
import { remark } from './growth.js';
import { spot, CAM } from './places.names.js';

const CAR = CAM.car.both,
  KITCHEN = CAM.home.wide;
// The second visit of a Saturday is after dark (set in ch3.roads.js).
export const hour = { late: false };
const PLACE = () => ({ clan: 'that house', castle: 'that place', ronin: 'all those halls' })[w.fate.way] ?? 'there';

// ---- Coach. Things that are put down here: the lamp, the sheet on the door, the photo, the grip
const WALLWARD = [1.45, 1.6, -1.9];
async function coach() {
  await open(
    'care',
    {
      coat: spot('care', 'stand', { do: 'pockets', look: 'coach' }),
      coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
    },
    { night: hour.late },
    CAM.care.wide,
  );
  await tell(
    'The home is at the end of the number nine. The cups are still under the bed. She is sitting at the window, very straight, with her whistle around her neck.',
  );
  await say('coach', 'You are late.', 'coach');
  await say('coat', 'For what?');
  await say('coach', 'For everything. Sit down, Arai.', 'coach');
  await tell('So it is one of the good days. You sit down quickly, before it can change.', CAM.care.wide);
  await open(
    'care',
    {
      coat: spot('care', 'me', { do: 'lap', racket: true, look: 'coach' }),
      coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
    },
    { night: hour.late },
    CAM.care.wide,
  );
  await say('coach', `What are they teaching you in ${PLACE()}?`, 'coach');
  await say(
    'coat',
    { clan: 'To lie with my arm.', castle: 'To wait before I hit it.', ronin: 'To run in behind it.' }[w.fate.way] ??
      'To win.',
  );
  await say(
    'coach',
    {
      clan: 'Your mother could do that before breakfast. And with your feet you tell the truth again. Show me.',
      castle: 'I told you that for four years. He wears a better jacket. Show me.',
      ronin: 'And who stands at the back when you have run in? Exactly. Show me.',
    }[w.fate.way] ?? 'Anybody can teach that. Show me.',
    'coach',
  );
  await tell(
    'Four teacups on the carpet, one for each corner. She calls them out from the armchair, with a rolled newspaper. You break one. She says that it was out.~',
    CAM.care.wide,
  );
  learn('footwork', 0.5);
  learn('timing', 0.4);
  await open(
    'care',
    {
      coat: spot('care', 'me', { do: 'lap', look: 'coach' }),
      coach: spot('care', 'coach', { do: 'study', look: 'coat' }),
    },
    { night: hour.late, hold: { offered: 'coach' } },
    'coach',
  );
  await tell(
    'Then she wants the racket. She does not look at the frame, or at the two letters. Her thumb goes straight to the grip, and along it, and stops.',
    'coach',
  );
  await say('coach', 'Who has been at this?', 'coach');
  await say('coat', w.fate.grip === 'open' ? 'Rin. She strings it for me.' : 'Nobody.');
  if (w.fate.grip === 'open') {
    await tell(
      'She presses the grip where the paper was. It gives a little. She looks at you, and you can see that she knows exactly which year it is.',
      'coach',
    );
    const v = await pick(
      [
        ['"Coach. Ten past eight."', 'You have her note in your wallet. She might tell you.', 1],
        ['(Take the racket back.)', 'It is one of the good days. You do not want to spoil it.', 0],
      ],
      CAM.care.wide,
    );
    if (v) {
      await say('coat', 'Coach. Ten past eight.', 'coat');
      await rest(900);
      await tell(
        'Her mouth opens. The lamp over the bed blinks. You both look at it, because it is easier.',
        CAM.care.wide,
      );
      await say('coach', 'Is that the time? They will be waiting for the bus.', 'coach');
      await tell('It was one second. You had been one second away from it.', 'coat');
      w.tried8 = true;
    } else await say('coach', 'It is lighter.', 'coach');
  } else {
    await say('coach', 'Good. Nobody changes that grip. Not while I am alive.', 'coach');
    await say('coat', 'Why?');
    await say('coach', 'Because it holds.', 'coach');
    w.coachgrip = true;
  }
  hold('offered', null);
  move('coach', { do: 'lap' });
  move('coat', { look: WALLWARD, turn: 1.6 });
  const v = await pick(
    [
      ['(Turn the photo round.)', 'It hangs with its face to the wall.', 'photo'],
      ['"Shall I look at that lamp?"', 'The one over the bed blinks.', 'lamp'],
    ],
    CAM.care.wide,
  );
  if (v === 'photo') {
    await tell(
      'You know the size of it. You know the shape that it left on the wood of a cupboard. A girl, a tall boy, and a woman of forty with a whistle, in front of a hall full of flags. Somebody has written on the back: "9.50".',
      'coat',
    );
    await tell(
      'The girl is laughing at the boy. The boy is looking at the camera. Coach is looking at the girl, and she has her left hand in her pocket.',
      'coat',
      { near: 0.85 },
    );
    move('coach', { look: [-1.6, 1.4, 0.4] });
    await say('coach', 'Put that back.', 'coach');
    await tell('You put it back, the way it was.', CAM.care.wide);
    w.photo950 = true;
  } else {
    await say('coach', 'It has been blinking for weeks. The man comes when it suits him.', 'coach');
    await say('coat', 'I will do it. Next time I will bring a ladder.');
    await say('coach', 'Next time.', 'coach');
    await tell('She says it the way you say the name of somebody who owes you money.~', 'coach');
    w.lamp = true;
  }
  await open(
    'care',
    {
      coat: spot('care', 'door', { do: 'pockets', look: [2.6, 1.45, 0.6], turn: 0.85 }),
      coach: spot('care', 'coach', { do: 'lap', look: [-1.6, 1.4, 0.4] }),
    },
    { night: hour.late },
    'coat',
  );
  await tell(
    'On the inside of the door hangs a sheet for the nurses. IN CASE OF ANYTHING, CALL. Under it, in her upright hand, stands one name: LENA. She had left the number empty. In the summer you wrote it in yourself.',
  );
  like('coach', 2);
  note('Coach', 'One of the good days. Her sheet on the door says whom to call, and it is Mum.');
}

// ---- Mum. She does the washing
async function mum() {
  const cold = w.fate.car === 'walk' || w.fate.table === 'press';
  await open(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', look: 'mum' }),
    },
    { still: true },
    CAR,
  );
  await tell(
    'There is a bag of washing on the back seat. It is not yours, and it is not hers. She has asked you to come along, and has not said where.',
  );
  await say('mum', 'Seatbelt.', 'mum');
  await tell('She stops at the end of the number nine, across the road from the home, and leaves the engine on.', CAR);
  await say('mum', 'The machines in there ruin everything. So I do it. You can carry it in.', 'mum');
  await say('coat', 'Every week?');
  await say('mum', 'It is only washing.', 'mum');
  await tell(
    'In every collar there is a name. OKAFOR, R. It is sewn in with red thread, in very small, very straight letters.',
    'coat',
  );
  await say('coat', 'Does she know that it is you?');
  await say('mum', 'They tell her that it is a service.', 'mum');
  move('mum', { look: [58.6, 1.5, 5] });
  await tell(
    'There is somebody at a window on the first floor, sitting very straight. From here you could not say who. Mum could.',
    'mum',
  );
  await say('mum', 'Does she ever say anything? About me.', 'mum');
  const v = await pick(
    [
      ['"She calls me Lena."', 'It will hurt her. She has asked you.', 'now'],
      ['"She talks about the lamps."', 'That is true, too. It is not what she asked.', 'never'],
    ],
    CAR,
  );
  reckon('3washing', v);
  if (v === 'now') {
    await say('coat', 'She calls me Lena. She says that I am late.');
    move('mum', { look: 'coat' });
    await rest(1100);
    await say('mum', 'I was never late.', 'mum');
    await say('coat', 'I know. She told somebody that, too.');
    await tell(
      'She looks for something in the pocket of the door. It takes her some time. There is nothing in there but a map.',
      'mum',
    );
    like('mum', 1);
    if (cold) await say('mum', 'You could have told me that in the summer.', 'mum');
    else await say('mum', 'Is she angry, when she says it?', 'mum');
    if (!cold) (await say('coat', 'No. She looks as if somebody had come home.'), await rest(700));
  } else {
    await say('mum', 'The lamps.', 'mum');
    await tell('She nods a few times. She had her hand on the door. You only see it because she takes it away.', 'mum');
  }
  await open('car', { mum: inCar('mum', 0.38, { do: 'drive', look: [58.6, 1.4, 5] }) }, { still: true }, CAR);
  await tell(
    'You carry the bag across the road. When you turn round, the car is where it was, with its wipers on. It is not raining.',
    [60, 1.35, 1.6, 60.2, 1.15, 0, 34],
  );
  note(
    'Mum',
    v === 'now'
      ? 'She washes Coach\'s clothes and sews her name into them. You told her what Coach calls you. "I was never late."'
      : "She washes Coach's clothes and sews her name into them. She asked if Coach ever speaks of her. You talked about the lamps.",
  );
}

// ---- Dad, and his log book
async function dad() {
  await open(
    'home',
    { dad: { x: 161.75, z: -1.25, turn: -0.7, do: 'post', look: 'coat' }, coat: atTable(-0.45, { look: 'dad' }) },
    { night: hour.late, day: !hour.late },
    KITCHEN,
  );
  await say('dad', 'Sit. I have made the soup. Do not ask what kind.', 'dad');
  await say('coat', 'What kind?');
  await say('dad', 'It was going to be tomato.~', 'dad');
  await tell(
    `He wants to know everything about ${PLACE()}. ${{ clan: 'He likes Ines very much, from what you say. He would like to know who washes up.', castle: 'He says fourteen is a good number. He once drove fourteen dentists.', ronin: 'He looks at your shoes, and says nothing about them, and puts more bread on your plate.' }[w.fate.way] ?? 'You tell him the good half.'}`,
    KITCHEN,
  );
  await tell(
    'There is a pile of books beside the bread, thin and green, all the same. He writes down every trip. From, to, how much. He has done it since the first day.',
    KITCHEN,
  );
  await say('coat', 'Did everybody pay?');
  await say('dad', 'Thirty years. All of them but one.', 'dad');
  move('dad', { look: [160, 0.95, 0.3] });
  await tell('He straightens the pile, although it is straight.', 'dad');
  if (w.fate.way !== 'ronin') {
    await say(
      'dad',
      'You know what I learned from it? Never wait at a door because somebody tells you to. I did that once. I waited too long.',
      'dad',
    );
    await say('coat', 'Who was behind the door?');
    await say('dad', 'Eat. It is getting cold, and that does not help it.', 'dad');
  } else {
    await say('coat', 'The one at the door? Where you waited too long?');
    await say('dad', 'Did I tell you that? At five in the morning a man will say anything.', 'dad');
  }
  move('dad', { look: 'coat' });
  await say('dad', 'When are you coming home? I mean, so that you unpack.', 'dad');
  const v = await pick(
    [
      ['"Next Sunday."', 'You would have to mean it.', 1],
      ['"After the selection."', 'It is true. It is also what you always say.', 0],
    ],
    KITCHEN,
  );
  await tell(
    v
      ? 'He opens the newest of the books and writes it in. In ink, among the trips: Sen, station to here. Under "how much" he puts a line.'
      : 'He opens the newest of the books and writes it in, in pencil. "After" takes up very little room.',
    'dad',
  );
  reckon('3home', v ? 'now' : 'after');
  learn('stamina', 0.3);
  w.tired = 0;
  note(
    'Dad',
    v
      ? 'He has written you into his log book, in ink. Every trip since the first day is in it. One was never paid.'
      : 'He has written you into his log book, in pencil. Every trip since the first day is in it. One was never paid.',
  );
}

// ---- Bea, who copies everything
async function bea() {
  await open(
    'hall',
    {
      bea: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'bea' },
    },
    {},
    ['sen', 'bea'],
  );
  await tell(
    'Riverside. Bea Tran has the key now. She has your backhand, your way of standing at the line, and she looks at the door after every point, because she thinks that it belongs to it.',
  );
  await say(
    'bea',
    'To eleven. I have a list of things that I am going to do better than you. It has two things on it.',
    'bea',
  );
  const r = await play('bea', 'open', { target: 11 });
  await two('bea', { do: r.won ? 'hold' : 'tired' }, { do: 'worn', racket: true }, {}, 'bea');
  await tell(`${r.score[0]}-${r.score[1]}.`);
  await remark('bea');
  await say('bea', 'We are moving away. In the spring. My mum has a new job. The others do not know yet.', 'bea');
  await say('sen', 'When will you tell them?');
  await say('bea', 'After the District. That is how you do it. Right?', 'bea');
  const v = await pick(
    [
      ['"No. Tell them now."', 'She would have to say it before a big match. She has learned it from you.', 'now'],
      [
        '"Yes. After the match."',
        'She would carry it alone until the spring. You hear how sensible that sounds.',
        'after',
      ],
    ],
    ['sen', 'bea'],
  );
  reckon('3bea', v);
  if (v === 'now') {
    await say('bea', 'But you did not. With the scout and everything. Luca told me.', 'bea');
    await say(
      'sen',
      w.fate.place === 'now' ? 'I did, that time. It was horrible. Do it anyway.' : 'I know what I did. Tell them now.',
    );
    await tell(
      'She goes across the hall to the others, in her enormous shoes. You see their backs, and then you see them all sit down on the floor around her.',
      ['sen', 'bea'],
    );
  } else {
    await say('bea', 'That is what I thought.', 'bea');
    await tell('She bounces the shuttle twice before she serves. That is yours, too.', 'bea');
  }
  learn('control', 0.3);
  like('bea', v === 'now' ? 2 : 0);
  note(
    'Bea',
    v === 'now'
      ? 'She is moving away in the spring. You sent her across the hall to say so.'
      : 'She is moving away in the spring. She will tell the others after the District. She has it from you.',
  );
}

// ---- Jo, and what she cannot cut
async function jo() {
  await open(
    'home',
    { jo: atTable(0.45, { do: 'study', look: 'coat' }), coat: atTable(-0.45, { look: 'jo' }) },
    { night: true, hold: { laptop: [160.5, 0.79, 0.36, 0.1] } },
    CAM.home.table,
  );
  await say('jo', 'Two hundred and twelve.', 'jo');
  await say('coat', 'Two hundred and twelve what?');
  hold('laptop', [160.15, 0.79, 0.36, -0.5]);
  await tell(
    'She turns the screen round. It is you, five years of you, one second each. You win a point, and you look at the door. You are fourteen. You are sixteen. You have a different shirt on. You look at the door.',
    CAM.home.table,
    { side: -1 },
  );
  await say(
    'jo',
    'I wanted to cut a rally, and I could not find the end of it. Every time you win one, you leave.',
    'jo',
  );
  const v = await pick(
    [
      ['Cut it out.', 'Nobody was meant to see that.', 0],
      ['Leave it in.', 'It is what happened.', 1],
    ],
    CAM.home.table,
  );
  if (v)
    (await say('jo', 'Yes?', 'jo'), await tell('She saves it before you can change your mind.', 'jo'), like('jo', 2));
  else
    (await say('jo', 'Then you win two hundred and twelve points, and it means nothing.', 'jo'),
      await tell('She cuts one. She looks at the hole in it, and puts it back.', 'jo'),
      like('jo', 1));
  await tell(
    'Under the computer there is a letter, with a good stamp on it. She puts her elbow on it when you look.',
    'jo',
  );
  await say('coat', 'What is that?');
  await say('jo', 'Nothing.', 'jo');
  await tell(
    'She looks out of the window while she says it. She has never been able to do both at once.',
    CAM.home.table,
    { side: -1 },
  );
  w.letter = true;
  learn('timing', 0.3);
  note(
    'Jo',
    `Two hundred and twelve times you win a point and look at the door. ${v ? 'It stays in the film.' : 'She could not cut it out.'} And there is a letter that is "nothing".`,
  );
}

// ---- the wall, by torchlight
export async function torch() {
  await open(
    'hall',
    {
      jo: { x: 1.2, z: -8.8, turn: PI - 0.2, do: 'lamp', look: [0.3, 1.9, -12.3] },
      coat: { x: -0.4, z: -8.7, turn: PI + 0.1, do: 'pockets', look: [0, 1.9, -12.3] },
    },
    { night: true, lamp: { x: 0, z: -9, r: 6, dark: 0.97 }, hold: { lamp: 'jo' } },
    ['coat', 'jo'],
  );
  await tell(
    "The window of the girls' changing room has never closed. Everybody knows it except the school. The hall is dark, and it smells of being fourteen.",
  );
  await say('jo', 'Five years ago I had one lamp and a bathrobe. Now I have the right light.', 'jo');
  move('jo', { do: 'lamp', x: 1.8, z: -11.2, turn: -2.5, look: [0, 2.3, -12.3] });
  hold('lamp', 'jo');
  hall.lamp({ x: 1.3, z: -11.5, r: 5, dark: 0.97, from: [1, 0.22, 0.2], at: -10 });
  await tell(
    'She lays it flat against the wall. It has to come from the side, almost along the paint. The brush strokes come up first.',
    [0.2, 2.25, -9.3, 0.15, 2.3, -12.4, 32],
  );
  for (let k = 0; k <= 1.001; k += 0.1) (paintRules(k), await ui.wait(ui.auto.on ? 5 : 110));
  await say('jo', 'Waits. We had that one.', null);
  await say('jo', 'Higher. No. Hold still, wall.~', null);
  rule4('BAD NEWS WAITS UNTIL THE LAST POINT.');
  ui.hush();
  sound.low(36);
  await rest(2600);
  await tell('Bad news waits until the last point.', null);
  clue('fourth', 'You read it by the light of a camera, flat against the wall, with Jo.');
  w.fate.torch = true;
  hold('lamp', null);
  await open(
    'hall',
    {
      jo: { x: 0.8, z: -9.6, turn: -PI / 2 + 0.3, do: 'pockets', look: 'coat' },
      coat: { x: -0.7, z: -9.7, turn: PI / 2 - 0.2, do: 'pockets', look: 'jo' },
    },
    { night: true, lamp: { x: 0, z: -9.6, r: 5.5, dark: 0.96 } },
    ['coat', 'jo'],
    { side: -1 },
  );
  await tell('For a while nobody says anything. Then Jo puts the light out, and it is easier.');
  await say('jo', 'It is not the worst rule.', 'jo');
  const v = await pick(
    [
      [
        'It is the worst one up there.',
        knows('morning') ? 'You are thinking of Coach, on her knees.' : 'That is why somebody has painted over it.',
        'worst',
      ],
      [
        'No. It is not.',
        straight() ? 'You are not sure that you believe it.' : 'You have lived by it for years.',
        'fine',
      ],
    ],
    ['coat', 'jo'],
  );
  w.rule3 = v;
  if (v === 'worst')
    (await say(
      'jo',
      'You get one more hour in which everything is all right. Somebody gives you that. I do not know. I would take it.',
      'jo',
    ),
      await say('coat', 'I would not.'),
      await tell('"No," says Jo. She sounds as if she were writing it down.', 'jo'));
  else
    (await say('jo', 'Somebody carries it for you. For an hour. That is not nothing.', 'jo'),
      await tell('You climb out through the window again. She goes first, and holds it open for you.', ['coat', 'jo']));
  rule4(null);
  paintRules(0.25);
  like('jo', 1);
  note(
    'The wall',
    'The fourth rule, whole. "Bad news waits until the last point." Jo says that it is not the worst rule.',
  );
}

const early = slot => !slot,
  late = slot => slot > 0;
export const HOME = [
  {
    id: 'h3coach',
    t: 'Coach, in her room',
    s: 'The end of the number nine. Sundays are better than other days.',
    if: early,
    must: true,
    go: coach,
    edge: 'The number nine goes past, almost empty. You know where it ends.',
    passed: 'a bus with a number nine on it',
  },
  {
    id: 'h3mum',
    t: 'Go with Mum',
    s: 'She has a bag in the car, and she has not said where she is taking it.',
    go: mum,
    edge: 'Mum comes home with an empty bag, and folds it, and says that there was a lot of traffic.',
    passed: 'an empty washing bag, folded very small',
  },
  {
    id: 'h3dad',
    t: 'Help Dad with the soup',
    s: 'Somebody should.',
    go: dad,
    edge: 'There is soup on the stove, with a plate over it. On the plate stands a note: STILL WARM. It is not.',
    passed: 'a plate on a pot, to keep it warm',
  },
  {
    id: 'h3bea',
    t: 'Play Bea',
    s: 'She has the key to the hall now. She has been waiting for this since the summer.',
    if: () => !!FOES.bea,
    go: bea,
    edge: 'There is a lamp on in the hall at Riverside. Somebody small is playing against the wall.',
    passed: 'somebody small, playing against a wall',
  },
  {
    id: 'h3jo',
    t: 'Jo, at the kitchen table',
    s: 'She wants to show you a number.',
    go: jo,
    edge: "There is a light in Jo's window. She is talking to somebody who is on a screen, and it is you, at fourteen.",
    passed: 'a light in a window, and you in it, aged fourteen',
  },
  {
    id: 'h3torch',
    t: 'The old hall, at night',
    s: 'Jo has a camera light, and she knows a window that does not close.',
    if: slot => late(slot) && (w.bond.jo ?? 0) > 0,
    must: true,
    go: torch,
    edge: 'Jo is sitting on the wall outside the hall with a lamp in her bag. She waits for a bit, and then she goes home.',
    passed: 'a lamp in a bag, on a wall, at night',
  },
];
