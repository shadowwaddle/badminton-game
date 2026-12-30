// The clan: Ashgrove College. Eleven people, one kitchen, one light that somebody leaves on.
// What you know: Toby is not good enough, and he does not know that it has been said. The weapon: the disguised drop, from Ines. The price: a mug of tea.
import { w, say, tell, open, day, move, hold, sound, sfx, pick, rest, two, lesson, PI } from './kit.js';
import { play, learn, taught, like, note, clue, reckon, did, saw, rng, any, word, NUM } from './year.js';
import { free } from './free.js';
import { spot, CAM } from './places.names.js';
import { remark, closer } from './growth.js';
import { rin } from './ch3.night.js';
import { score, beats, write, court, dad, saturday } from './ch3.roads.js';

const HALL = { kind: 'college', bare: true },
  on = (id, me, them, more, cam, camMore) => two(id, me, them, { ...HALL, ...more }, cam, camMore);
const kitchen = (who, more = {}, cam = CAM.dorm.table) => open('dorm', who, { night: true, ...more }, cam);
const told = () => w.truth['3place'] === 'now';
// Ines at the table and Sen at the door, both with their heads on
const INES = [0.5, 1.5, 1.75, -0.7, 1.28, -0.6, 30],
  INES2 = [-1.7, 1.45, 1.5, -1.2, 1.25, -0.5, 40];
const PLATE = [0.32, 0.79, 0.52, 0]; // on the table, with another one on top of it

// ---- week one
async function monday1() {
  await day(
    1,
    'Monday',
    'Two hours by train. Ashgrove College, Mill Street, number eleven. The door is open. It turns out that it is always open.',
  );
  await kitchen(
    {
      ines: spot('dorm', 'b', { do: 'lap', look: 'coat' }),
      hana: spot('dorm', 'd', { do: 'lap', look: 'coat' }),
      toby: spot('dorm', 'sink', { x: 2, turn: -0.9, do: 'talk', look: 'coat' }),
      coat: spot('dorm', 'door', { do: 'hold', racket: true, look: 'ines' }),
    },
    { night: false, day: true },
    CAM.dorm.wide,
  );
  await tell(
    'Eleven people live in this house, and nine of them are talking. On the wall hangs the list of who washes up. Monday: ARAI. It is in ink.',
  );
  await tell('Four years ago it took you a whole year to be in ink.', 'coat');
  await say(
    'toby',
    'You are Sen. I am Toby. I am your partner. I mean, if you like. I mean, it is on the other list. Tea?',
    'toby',
  );
  const v = await pick(
    [
      ['Yes. Thank you.', null, 1],
      ['I do not drink tea.', null, 0],
    ],
    CAM.dorm.wide,
  );
  await tell(
    v
      ? 'It is in your hand before you have put down your bag.'
      : 'He nods, and makes it anyway. Everybody says that in the first week.',
    'toby',
  );
  await tell(
    'There is a word on the mug, in red nail varnish: SEN. All of them have one. They hang on eleven hooks, and somebody has just screwed a twelfth into the wall.',
    'coat',
  );
  await say('toby', "It is Hana's nail varnish. She does not know yet.", 'toby');
  await say('hana', 'She knows.~', 'hana');
  await say(
    'ines',
    'Hana came in August, to play in the first pair. The first pair is full. Hana is aware of it.',
    INES,
  );
  await say('hana', 'I am aware of it.', 'hana');
  await tell('Ines puts two mugs on the table, one behind the other.', INES);
  await say(
    'ines',
    'So that you know what you are in. Four matches, and then the pair. One pair, one score. The first of you plays to eleven. Then the second one steps on, takes the score as he finds it, and plays it to twenty-one. It is called the chain.',
    INES,
  );
  await say('coat', 'Why?', 'coat');
  await say('ines', 'In 1931 they had one court left, and a train to catch.', 'ines');
  await say('coat', 'So what Toby leaves me...');
  await say('ines', 'Is what you have.', 'ines');
  await say('toby', 'I try to leave something nice.', 'toby');

  await on('hana', {}, { do: 'hold', racket: true }, {}, 'hana');
  await tell(
    'The hall of the college has a hole in the roof. Under it stands a bucket. According to the college there is no hole, and so there can be no bucket either.',
  );
  await say('hana', 'To eleven, please. I would like to know who I am waiting behind.', 'hana');
  const r = await play('hana', 'practice', {
    target: 11,
    kind: 'college',
    eye: beats({
      6: (a, b) =>
        a > b
          ? 'She nods after each point of yours, as if she were signing for it.'
          : 'She is not showing off. This is simply how she plays.',
      10: ['toby', 'I have put the kettle on!'],
    }),
  });
  await on('hana', { do: r.won ? 'worn' : 'tired' }, { do: 'hold', racket: true });
  await tell(`${score(r)}.`);
  await say(
    'hana',
    r.won
      ? 'Good. Then it is not you who is in the wrong place.'
      : 'You will be better than me by Christmas. I am better now. The matches are now.',
    'hana',
  );
  if (!r.won) write('Hana Weiss');
  await wash1();
}
const DISHES = [0.2, 1.5, 0.95, 0.9, 1.22, -1.5, 40]; // the two of them at the sink
async function wash1() {
  await kitchen(
    {
      ines: { x: 0.45, z: -1.35, turn: 1.2, do: 'idle', look: 'coat' },
      coat: spot('dorm', 'sink', { turn: -1.2, do: 'study', look: 'ines' }),
    },
    {},
    DISHES,
  );
  await tell('Monday. You wash up after twelve people. Ines dries, and does not leave.');
  await say(
    'ines',
    "Hana has asked me for Toby's place. She asked me straight out. He had gone to fetch the sugar.",
    DISHES,
  );
  await say('coat', 'What did you say?', DISHES);
  await say(
    'ines',
    "That I would decide after the first match. It was a coward's answer. I noticed it while I was saying it.",
    'ines',
  );
  await say('coat', 'Is she better?', 'coat');
  await say(
    'ines',
    'He leaves people six points. She would leave you eleven. Everybody in this kitchen can count, and nobody has told him. He makes the tea. I think he believes that if he makes enough of it, nobody will ever say it.',
    'ines',
  );
  const v = await pick(
    [
      ['He should know it. Tonight.', 'It will hurt him. But he would have four days to do something about it.', 1],
      ['(Dry the mug, and hang it up.)', 'He plays on Friday, and everybody in the house knows it except him.', 0],
    ],
    DISHES,
  );
  reckon('3place', v ? 'now' : 'after');
  if (!v) {
    await tell('It says TOBY. The varnish is almost gone. It has been washed more often than the others.', 'coat');
    note('Toby', 'Hana has asked for his place. Everybody in the kitchen knows it, except the one who makes the tea.');
    return;
  }
  await say('coat', 'He should know it. Tonight.', DISHES);
  await say('ines', 'Then you do it. I mean that as a question.', 'ines');
  await open(
    'street',
    {
      toby: spot('street', 'step', { turn: -1, do: 'pockets', look: 'coat' }),
      coat: spot('street', 'me', { turn: 2, do: 'pockets', look: 'toby' }),
    },
    { night: true },
    ['coat', 'toby'],
  );
  await say('coat', 'Hana wants to play with me. She has asked for your place.', 'coat');
  await tell('He goes on smiling for a while. You can see that he is only waiting for it to be over.', 'toby');
  await say('toby', 'Yes. No, I thought so. I counted the chairs.', 'toby');
  await say('toby', 'Is it decided?', 'toby');
  await say('coat', 'No. After Friday.', 'coat');
  await say('toby', 'Then I have four days. That is quite a lot of days.', 'toby');
  await tell(
    'At six in the morning you wake up, because somebody is running up and down Mill Street and trying to do it quietly.',
    'coat',
  );
  like('toby', 2);
  note('Toby', 'You told him that Hana wants his place. He runs at six in the morning now, on tiptoe.');
}
async function wednesday1() {
  await day(
    2,
    'Wednesday',
    'Practice is at seven. In this house nobody goes to bed without saying so, and nobody goes to practice without being asked if he has slept.',
  );
  await on('ines', {}, { do: 'talk', racket: true }, {}, 'ines');
  await say(
    'ines',
    'To eleven. I am going to play a drop now and then. I will tell you each time. Before the serve.',
    'ines',
  );
  await say('coat', 'Why would you tell me?', null);
  await say('ines', 'So that you have something to be angry about afterwards.~', 'ines');
  const r = await play('ines', 'practice', {
    target: 11,
    kind: 'college',
    soft: -0.3,
    said: {
      mine: [
        'Drop.',
        'This one is a drop as well.',
        'I told you. I told you before the serve.',
        'Drop. Honestly.',
        'You looked at my arm.',
        'And that was the arm.',
      ],
      theirs: [
        'Good legs. In December they will be tired legs.',
        'You ran for that. You should not have to run for that.',
        'Yes. Fine. Again.',
        'That was mine.',
      ],
    },
    eye: beats({
      4: 'Her shoulder says smash. Her arm says smash. The shuttle falls over the net like something that has been put down.',
      9: (a, b) =>
        a > b
          ? 'You are ahead, and you have not read one of them. You have only outrun them.'
          : 'You knew. She told you. Your feet went back anyway.',
    }),
  });
  if (!r.won) write('Ines Duarte');
  await on('ines', { do: r.won ? 'worn' : 'tired' }, { do: 'cross', racket: true }, {}, 'ines');
  await tell(`${score(r)}.`);
  await say('sen', 'How do you do it?', ['sen', 'ines']);
  await say('ines', 'Come to the kitchen tonight. Bring coins.', 'ines');

  await kitchen({
    ines: spot('dorm', 'c', { do: 'talk', look: 'coat' }),
    coat: spot('dorm', 'b', { do: 'lap', look: 'ines' }),
    toby: spot('dorm', 'sink', { x: 2, turn: -0.6, do: 'idle', look: 'ines' }),
  });
  await say(
    'ines',
    'I have one ace. It is in this hand. I am going to put it on the bottom, and you are going to watch me do it.',
    'ines',
  );
  await tell('You watch her do it. She turns over the top card. It is the ace.', CAM.dorm.wide);
  await say('ines', 'You looked at the hand that moved. Everybody does. So I move it. I move it very nicely.', 'ines');
  await tell(
    'You lose forty cents, and then your watch. Toby puts tea next to you and gives you back the watch. He has seen this before.',
    'toby',
  );
  await say('coat', 'And if I look at the other hand?', 'coat');
  await say('ines', 'Then I move that one.', 'ines');
  note('Ines', 'She beats you with a drop that she announces before the serve. "You looked at the hand that moved."');
  await evening(1);
}
async function friday1() {
  await day(
    3,
    'Friday',
    'The first match of the league, at home. Wexcombe. They have a medical student who runs, Petra Novak from the District, and Ingrid Dahl, who sends her love to your left side.',
  );
  await open(
    'hall',
    {
      ines: { x: 0, z: -9.9, turn: 0, do: 'study', look: 'sen' },
      sen: { x: -1.2, z: -8.5, turn: PI - 0.7, do: 'hold', racket: true, look: 'ines' },
      toby: { x: 1.1, z: -8.6, turn: PI + 0.6, do: 'hold', racket: true, look: 'ines' },
      hana: { x: 2.4, z: -9.8, turn: -1.1, do: 'cross', look: 'toby' },
    },
    { ...HALL, crowd: 0.35 },
    'ines',
  );
  await tell(
    'Two all. It comes down to the pair. Up at the back, behind a pillar, you can see a pair of brown shoes and nothing else.',
  );
  const s = lead(1);
  await say(
    'toby',
    told()
      ? 'I have run for four days. I have never been so fast, or so ill.'
      : 'I will leave you something nice. Promise.',
    'toby',
  );
  move('ines', { look: 'toby' });
  await tell(
    `Toby plays the first half. You stand at the line with your racket in your hand and cannot help him. ${told() ? 'He gets to shuttles that he should not get to. You can see what they cost him.' : 'He says sorry to the shuttle twice. Every time he looks over at you, and you nod, and you are counting.'}`,
    'hana',
  );
  await tell(
    `${word(s[0]).replace(/^./, c => c.toUpperCase())}-eleven. He comes off, and holds out his racket hand, and pulls it back, because it is wet. "Sorry," he says. "It is yours."`,
    ['sen', 'toby'],
  );
  const r = await play('leila', 'tie', {
    from: s,
    target: 21,
    kind: 'college',
    crowd: 0.45,
    soft: 0.5,
    skipped: [Math.max(s[0], 15), 21],
    eye: beats({
      12: `You are not playing against Leila Haddad. You are playing against ${11 - s[0]} points.`,
      15: ['toby', 'I am sorry! I mean, come on!'],
      18: (a, b) =>
        a >= b
          ? 'You have caught them. The kitchen makes a noise that you have not heard before. It takes you a moment to see that it is for you.'
          : 'You look over. Toby has his hands on his head. He is doing the same sum as you.',
      20: (a, b) => (a > b ? ['hana', 'One.'] : ['ines', 'Run, Arai.']),
    }),
  });
  tie('Wexcombe', r);
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await on('leila', { do: r.won ? 'worn' : 'tired' }, { do: 'worn', racket: true }, { crowd: 0.3 });
  await tell(`${score(r)}. Three matches to two, ${r.won ? 'for Ashgrove' : 'for Wexcombe'}.`);
  await say(
    'leila',
    r.won
      ? 'You started with nothing, and you did not even complain. That is not healthy.'
      : 'You won your half, by the way. I counted. It is a stupid format.',
    'leila',
  );
  if (!r.won) write('Leila Haddad');
  // the light
  await open(
    'hall',
    { sen: { x: 0.2, z: -9.3, turn: 0.5, do: 'worn', racket: true, look: [1.6, 1.3, -4] } },
    { ...HALL, night: true, lamp: { x: 0.2, z: -9.4, r: 7, dark: 0.93 } },
    'sen',
  );
  await tell(
    'You stay behind and hit shuttles at the wall until the man with the keys comes. When you walk down Mill Street it is ten to one. You take off your shoes in front of the door, so as not to wake anybody.',
    'sen',
  );
  await kitchen(
    {
      ines: spot('dorm', 'a', { do: 'lap', look: 'coat' }),
      toby: spot('dorm', 'b', { do: 'lap', look: 'coat' }),
      hana: spot('dorm', 'd', { do: 'lap', look: 'coat' }),
      coat: spot('dorm', 'door', { do: 'idle', look: 'toby' }),
    },
    { hold: { plate: PLATE } },
    CAM.dorm.wide,
  );
  await tell(
    'The light is on. All of them are sitting there. Between the mugs stands a plate, with another plate on top of it.',
  );
  await say('coat', 'Has something happened?', 'coat');
  await say('ines', 'You were not home.', INES2);
  await tell(
    'She says it as if that were an answer. You look from one to the other. Nobody understands what you do not understand.',
    CAM.dorm.wide,
  );
  await say('hana', 'I was not waiting. I was awake.~', 'hana');
  await tell(
    'It is rice, and it is still warm. At home somebody waits for you outside. You had not known that it can be done indoors.',
    'coat',
  );
  note(
    'Mill Street',
    `${r.won ? 'You beat' : 'You lost to'} Wexcombe. At ten to one in the morning the light was on, and there was a plate with another plate on top of it.`,
  );
}
// What Toby leaves you.
function lead(n) {
  const base = [0, 6, 4, 5][n] + (told() ? 2 : 0) + (rng() < 0.5 ? 1 : 0);
  return [base, 11];
}
function tie(who, r) {
  w.ties.push({ week: w.week, who, us: r.won ? 3 : 2, them: r.won ? 2 : 3, mine: r.won });
}

// ---- the evenings in Mill Street
const LIST = [
  {
    id: 'cl.steps',
    if: () => w.week < 3,
    t: 'Toby, behind the house',
    s: 'He is serving shuttles into a dustbin, with a lamp on his forehead.',
    edge: 'Behind the house a small light nods between the bins, and somebody says: "Forty-one."',
    passed: 'a small light between the bins, counting',
    go: steps,
  },
  {
    id: 'cl.stairs',
    if: slot => !w.fate.cost && (slot > 0 || w.week > 1),
    t: 'Hana, who is not waiting up',
    s: 'She is standing in the door in her socks. It is one in the morning.',
    edge: "When you go up, Hana's door is open by the width of a hand. When you have passed, it closes.",
    passed: 'a door that was open by the width of a hand',
    go: stairs,
  },
  {
    id: 'cl.wash',
    if: () => !did('cl.final'),
    t: 'Wash up with Ines',
    s: 'It is not your turn. It is not hers either.',
    edge: 'Ines is washing up alone, and she has turned the radio down so that somebody could talk.',
    passed: 'a radio that was turned down for you',
    go: wash,
  },
  {
    id: 'cl.phone',
    t: 'Ring home',
    s: 'The telephone hangs in the corridor. Everybody can hear everything, and everybody pretends.',
    edge: 'The telephone in the corridor rings six times. When you get there it has stopped.',
    passed: 'a telephone that rang six times',
    go: phone,
  },
  {
    id: 'cl.hole',
    if: () => w.week > 1,
    t: 'The hall, with the lamp on the floor',
    s: 'You have the key. Your shadow is four metres high.',
    edge: 'There is a light on in the hall. You do not go and see who it is.',
    passed: 'a light in an empty hall',
    go: shadow,
  },
  {
    id: 'cl.leila',
    if: () => w.week > 1,
    t: 'The library',
    s: 'Leila Haddad from Wexcombe is in there. She is talking to an empty chair.',
    edge: 'In the library somebody is saying the same sentence to an empty chair, over and over, a little better each time.',
    passed: 'somebody who was talking to an empty chair',
    go: library,
  },
  {
    id: 'cl.grant',
    if: () => w.week > 1 && !did('cl.final'),
    t: 'A visitor from Kingsmere',
    s: 'Grant Ellery has a very clean car, and he would like a word.',
    edge: 'In front of the house stands a very clean car. After a while it drives away.',
    passed: 'a very clean car',
    go: grant,
  },
  court(
    () => (w.fate.cost === 'kept' ? ['toby', 'ines'] : ['toby', 'hana', 'ines']),
    HALL,
    'Somebody in this house always has a racket in the hand.',
  ),
];
async function evening(slots) {
  await free({
    slots,
    list: LIST,
    cam: CAM.dorm.wide,
    home: [
      'Say good night',
      'You have to say it eleven times.',
      async () => {
        w.tired = 0;
        note('Mill Street', 'You went to bed early. It took you ten minutes to say good night to everybody.');
      },
    ],
    scene: async slot => {
      await kitchen(
        {
          ines: spot('dorm', 'b', { do: 'lap', look: 'toby' }),
          toby: spot('dorm', 'sink', { do: 'idle', look: 'ines' }),
          coat: spot('dorm', 'd', { do: 'lap', look: 'ines' }),
        },
        {},
        CAM.dorm.wide,
      );
      return slot
        ? 'After midnight. The kitchen has got quieter, but it has not got emptier.'
        : any([
            'The kitchen. Somebody has burned onions, and nobody will say who.',
            'The kitchen, after dinner. Twelve chairs, none of them the same.',
            'The kitchen. The window has steamed up. Somebody has drawn a court on it.',
          ]);
    },
  });
}
async function steps() {
  await open(
    'street',
    {
      toby: spot('street', 'step', { turn: -1, do: 'hold', racket: true, look: 'coat' }),
      coat: spot('street', 'me', { turn: 2, do: 'pockets', look: 'toby' }),
    },
    { night: true },
    ['coat', 'toby'],
  );
  await say('toby', 'Forty-one out of fifty. It is quite a small bin.', 'toby');
  await say(
    'toby',
    'In my first match here I served into the net four times, and everybody said that it was the light. So now I bring my own.~',
    'toby',
  );
  await tell('He switches off the lamp on his forehead. It takes a moment until you can see his face.', 'toby');
  await say(
    'toby',
    'Those shoes behind the pillar are my father. He drives for three hours. He sits where I cannot see him, so that I do not get nervous. I have never told him that I can see the shoes.',
    'toby',
  );
  if (
    await pick(
      [
        ['Tell him.', 'It is one sentence.', 1],
        ['Mine sits in the car.', 'You have never told anybody that.', 0],
      ],
      ['coat', 'toby'],
    )
  ) {
    await say('toby', 'I will. After the season. I want to have something to show him first.', 'toby');
    await tell('He says it as if he had thought about it for a long time. You know exactly how long.', 'coat');
  } else {
    await say('toby', 'In the car? The whole time?', 'toby');
    await say('toby', 'Does she know that you can see the car?', 'toby');
    await tell('You think about that until the lamp goes on again.', 'coat');
  }
  learn('control', 0.4);
  like('toby', 2);
  note(
    "Toby's father",
    'He drives for three hours and sits behind a pillar. Toby has never told him that you can see the shoes.',
  );
}
async function stairs() {
  await kitchen(
    {
      hana: spot('dorm', 'door', { do: 'post', look: 'coat' }),
      coat: spot('dorm', 'b', { turn: -0.6, do: 'lap', look: 'hana' }),
    },
    {},
    'hana',
  );
  await say('hana', 'I am not waiting for anybody. I am awake.', 'hana');
  await say('coat', 'I did not say anything.', 'coat');
  await kitchen(
    {
      hana: spot('dorm', 'c', { do: 'lap', look: 'coat' }),
      coat: spot('dorm', 'b', { do: 'lap', look: 'hana' }),
    },
    {},
    CAM.dorm.wide,
  );
  await tell('She sits down on the edge of a chair, with her socks together, like somebody on a train.');
  await say(
    'hana',
    'At home I was in a team of twelve. In the spring they sent round the new list, by telephone, while we were on the bus. It came to all of us at once. I had put mine in my bag.',
    'hana',
  );
  await say(
    'hana',
    'So they had all read it. They watched me look for my telephone. Somebody put down his sandwich.',
    'hana',
  );
  await tell('She tells it without any colour in her voice, like something that she has weighed.', CAM.dorm.wide);
  if (
    await pick(
      [
        ['"What should they have done?"', null, 1],
        ['"And now you want Toby\'s place."', 'It is not kind. It is true.', 0],
      ],
      CAM.dorm.wide,
    )
  )
    await say('hana', 'Said it to my face. In the morning, when I could still have shouted.', 'hana');
  else
    await say(
      'hana',
      'Yes. I said so to the captain, out loud, with the door open. I do not know another way to do it that is not worse.',
      'hana',
    );
  learn('timing', 0.4);
  like('hana', 2);
  note(
    'Hana',
    'She learned that she was out of her last team on a bus. The others had already read it. "Somebody put down his sandwich."',
  );
}
async function wash() {
  await kitchen(
    {
      ines: { x: 0.45, z: -1.35, turn: 1.2, do: 'idle', look: 'coat' },
      coat: spot('dorm', 'sink', { turn: -1.2, do: 'study', look: 'ines' }),
    },
    {},
    DISHES,
  );
  await say('ines', 'Do you want to know what gives you away?', 'ines');
  await say('coat', 'No.', 'coat');
  await say('ines', 'You look at the door. Whenever you win a point. Not when you lose one. Only then.', 'ines');
  await tell('You go on drying a glass that has been dry for some time.', 'coat');
  await say(
    'ines',
    'I do not ask who should be standing in it. But for one second you are not there, and that is when I would serve. If I have seen it, Grant Ellery has seen it.',
    'ines',
  );
  await say('coat', 'What do I do about it?', DISHES);
  await say('ines', 'Look, if you have to. But let them serve first.', 'ines');
  learn('timing', 0.5);
  learn('stamina', 0.3);
  like('ines', 2);
  note(
    'Ines',
    'She has seen that you look at the door after every point you win. She did not ask who should be standing in it.',
  );
}
async function phone() {
  await kitchen(
    {
      coat: spot('dorm', 'door', { do: 'phone', look: [0.4, 1.3, 0.6] }),
      toby: spot('dorm', 'c', { do: 'lap', look: [0.3, 0.8, 0.6] }),
    },
    { hold: { phone: 'coat' } },
    'coat',
  );
  await dad([
    'Are you eating? Is it hot, what you eat? Good. Hot is good.',
    w.week > 2
      ? 'The inspection man has looked at the taxi. He made a noise with his mouth. I did not like the noise.'
      : 'I had a man in the taxi today who wanted to go to Mill Street. Another one. But I was very proud.',
  ]);
  await tell(
    'Behind him a tap is running. Then it is not running any more. Nobody is saying anything, and you can hear exactly who.',
    'coat',
  );
  await say('coat', 'Tell her that somebody here puts a plate on top of the plate.', 'coat');
  await tell('It takes a while. Then you hear a chair being pulled out, close to the telephone.', 'coat');
  await say('mum', w.fate.car === 'walk' ? 'Good.' : 'Then it stays warm.', null);
  like('mum', 1);
  w.tired = Math.max(0, w.tired - 1);
  note('Home', 'You rang. Dad talked, and Mum turned off the tap so that she could hear.');
}
async function shadow() {
  await open(
    'hall',
    { sen: { x: 0.2, z: -9.6, turn: PI - 0.2, do: 'hold', racket: true, look: [0, 2.2, -12.3] } },
    { ...HALL, night: true, lamp: { x: 0.2, z: -10, r: 6, dark: 0.95, from: [0, 0.2, 1], at: -10 } },
    'sen',
    { near: 1.3 },
  );
  await tell(
    'You put the lamp on the floor behind you, and play against the wall. Your shadow plays as well. It is four metres high, and it cannot keep a secret.',
  );
  await tell(
    'You see it at once. Before every drop your shoulder sinks by the width of a finger. Before every smash it does not.',
    'sen',
  );
  await tell(
    'Two hours. By the end the shadow says the same thing every time, and only the shuttle knows better. It is a strange thing to be proud of.',
    'sen',
    { near: 1.1 },
  );
  if (w.knack.hold) w.knack.hold.k = Math.min(1, w.knack.hold.k + 0.15);
  learn('control', 0.4);
  note('The shadow', 'You practised against your own shadow until it stopped giving you away.');
}
async function library() {
  await open(
    'office',
    {
      leila: spot('office', 'desk', { do: 'study', look: 'coat' }),
      coat: spot('office', 'me', { do: 'pockets', look: 'leila' }),
    },
    { night: true },
    CAM.office.wide,
  );
  await say(
    'leila',
    'Stand there. No, really, stand there, I need somebody to say it to. I have an examination tomorrow. I have to tell a man that it is bad news. He is an actor. He has done it nine times this week.',
    'leila',
  );
  await tell(
    'She has written it on small cards. She reads them out to you in the voice she uses for the score.',
    'leila',
  );
  await say('leila', 'One. Sit down. Two. Say it in the first sentence. Three. Then be quiet.', 'leila');
  await say('coat', 'In the first sentence?', 'coat');
  await say(
    'leila',
    'People always do the weather first. The weather is for you, not for him. While you are talking about the weather he can already see it, and he is alone with it.',
    'leila',
  );
  await tell(
    'She tries it on you. "It is bad news," she says. "You are not going to get better." Then she is quiet. It is very hard to go on standing there, and it was only a card.',
    CAM.office.wide,
  );
  await say('leila', 'Too fast?', 'leila');
  await say('coat', 'No.', 'coat');
  learn('timing', 0.4);
  like('leila', 2);
  w.cards = true;
  note(
    'Leila',
    'She is learning how to give bad news. "One. Sit down. Two. Say it in the first sentence. Three. Then be quiet."',
  );
}
async function grant() {
  await open(
    'street',
    {
      grant: spot('street', 'lamp', { turn: 1, do: 'pockets', look: 'coat' }),
      coat: spot('street', 'other', { turn: -1.6, do: 'pockets', look: 'grant' }),
    },
    { night: true },
    ['grant', 'coat'],
  );
  await say(
    'grant',
    'I will be quick, it is cold, and I am told that nobody in there ever goes to bed. We have a place in the first pair. Next to me.',
    'grant',
  );
  await say(
    'grant',
    'New courts. A physiotherapist. A room with a door. You would never again have to start from six-eleven. You must be so tired, carrying that nice boy about.',
    'grant',
  );
  const v = await pick(
    [
      ['"No."', 'It is a complete sentence.', 0],
      ['"Who would I be instead of?"', 'He has a partner already.', 1],
    ],
    ['coat', 'grant'],
  );
  if (v) {
    await say('grant', 'Oh, Peter. Peter would understand.', 'grant');
    await say('coat', 'Does he know?', 'coat');
    await tell('Grant laughs, politely. He really thinks that you have made a joke.', 'grant');
  } else await say('grant', 'Think about it. Everybody carries somebody until they see the bill.', 'grant');
  await tell(
    'He gives you a card. His name is on it, raised, so that you can read it with your thumb. In the kitchen window eleven people very quickly look at something else.',
    'coat',
  );
  learn('timing', 0.2);
  note('Grant Ellery', 'He offered you the place next to him. Somebody called Peter would have understood.');
}

// ---- week two
async function monday2() {
  await day(
    0,
    'Monday',
    'October. The bucket in the hall is emptied twice a day. You have lost four dollars, your watch and a jumper to Ines, and you still look at the hand that moves.',
  );
  await on('ines', {}, { do: 'give', racket: false }, {}, 'ines');
  await say(
    'ines',
    'Kingsmere on Friday. Grant Ellery reads people. He has read you already. You smash when your shoulder says smash. You are the most honest person I have ever played, and it is getting expensive.',
    'ines',
  );
  const who = w.teacher.hold,
    mum = who === 'mum';
  await say('coat', mum ? 'I can hold a shot.' : 'Then teach me to lie.', null);
  if (mum) {
    await say('ines', 'I have seen it. Who showed you that shoulder?', 'ines');
    await say('coat', 'My mother. With a tea towel.', null);
    await say('ines', 'Of course. The finger.', 'ines');
    await say(
      'ines',
      'She has given you the first half. You wait, and they fall over. Now the second half. They must believe the smash. You have to believe it yourself.',
      'ines',
    );
  } else
    await say(
      'ines',
      'You do not lie. That is the whole secret. You go up, and you mean it. You are going to smash. Everybody can see it, and it is true. And then, at the very end, you change your mind.',
      'ines',
    );
  await tell(
    'She puts a coin on the top of the net, on her side. "Knock it down," she says. "With a drop. While I am looking at your shoulder."',
    ['sen', 'ines'],
  );
  const k = await lesson('ines', 'hold', {
    stats: w.stats,
    moves: [...new Set([...w.moves, 'hold'])],
    knack: { ...w.knack, hold: { k: Math.max(0.45, w.knack.hold?.k ?? 0) } },
    said: [
      'You decided too early. I saw it in your shoulder.',
      'Mean it! You have to mean it!',
      'That was a drop dressed as a drop.',
      'Now you are pulling a face. Leave the face out of it.',
      'Wait. One breath. Then change your mind.',
    ],
  });
  taught('hold', 'ines', 0.45 + 0.35 * k);
  learn('control', 0.6);
  await on('ines', { do: 'worn' }, { do: 'hips' }, {}, 'ines');
  await say(
    'ines',
    k > 0.7
      ? 'There. I went back. I knew it, and I went back. That is my coin, by the way.'
      : 'Two of them were real. The others were a boy who is waving his arm. But two of them were real.',
    'ines',
  );
  // and somebody has to fall for it
  await on('toby', {}, { do: 'talk', racket: true }, {}, 'toby');
  await say('toby', 'Do it to me. No, do. Ines says that I am the best person in the county to do it to.', 'toby');
  const r = await play('toby', 'open', {
    target: 11,
    kind: 'college',
    said: {
      mine: [
        'I saw that one! I saw it!',
        'Did you let me? You did not let me.',
        'That is one for the kitchen.',
        'Oh! Sorry. No. Not sorry.',
      ],
      theirs: [
        'Ha! Where did it GO?',
        'Do it again. Do it again!',
        'I went back! I am standing at the back wall!',
        'It is like being robbed by somebody nice.',
        'Again!',
      ],
    },
    eye: beats({
      5: 'Each time you fool him he laughs out loud. You have never known anybody who enjoys it so much from that side.',
    }),
  });
  await on('toby', { do: 'hold' }, { do: r.won ? 'tired' : 'worn', racket: true });
  await tell(`${score(r)}. He was lying on the floor by the end. He is still laughing.`, ['sen', 'toby']);
  await say(
    'toby',
    'You know what is funny? You do it with your face as well now. I look at you, and I have no idea.',
    'toby',
  );
  note(
    'The drop',
    `Ines has taught you to mean a smash and change your mind. ${mum ? "Mum's shoulder, and her last second." : '"You do not lie. You change your mind."'} Toby says that you do it with your face as well.`,
  );
  await evening(1);
}
async function wednesday2() {
  await day(
    1,
    'Wednesday',
    'The League Cup, singles. A Wednesday in October, four courts, and more umpires than people who are watching.',
  );
  await on('petra', {}, { do: 'cross', racket: true }, { crowd: 0.15 }, 'petra');
  await say(
    'petra',
    'Arai. I still go through our match from the District when I cannot sleep. In my version I win it.',
    'petra',
  );
  const r = await play('petra', 'cup', {
    target: 15,
    kind: 'college',
    crowd: 0.2,
    eye: beats({
      8: (a, b) =>
        a > b
          ? 'She steps back for your smash. She has seen it before. There is a lot of room in front of her now.'
          : 'She knows the boy from the District by heart. Be somebody else.',
    }),
  });
  await on('petra', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'hold', racket: true }, { crowd: 0.15 });
  await tell(`${score(r)}.`);
  await say(
    'petra',
    r.won ? 'Well. Now I will have to go through this one as well.' : 'I am going to sleep so well tonight.',
    'petra',
  );
  if (!r.won) write('Petra Novak');
  else {
    const s = await play('salt', 'cup.two', {
      target: 15,
      kind: 'college',
      crowd: 0.25,
      corner: 0.35,
      eye: beats({ 7: ['toby', 'She is going left! She said that she was going left!'] }),
    });
    await on('salt', { do: s.won ? 'worn' : 'tired' }, { do: 'hold', racket: true }, { crowd: 0.2 });
    await tell(
      `${score(s)}. ${s.won ? 'It is a small cup. Toby carries it home, in both hands, and drinks out of it.' : 'You are out in the second round.'}`,
    );
    await say(
      'salt',
      s.won
        ? 'Your left side is closed. I will tell them to stop filming it.'
        : 'Left. In the end it is always left. It is quite restful.',
      'salt',
    );
    if (!s.won) write('Ingrid Dahl');
  }
  await kitchen(
    {
      ines: spot('dorm', 'b', { do: 'study', look: [-0.3, 0.8, 0.5] }),
      coat: spot('dorm', 'c', { do: 'lap', look: 'ines' }),
    },
    {},
    CAM.dorm.wide,
  );
  await tell('Ines keeps the numbers of the season in the drawer with the tea towels. Tonight the drawer is open.');
  await say(
    'ines',
    `Five, seven, four. That is what he has left you, in practice and for real. I have let Hana do the same thing against the wall, against Leila, against me. Ten. Eleven. Eleven.`,
    'ines',
  );
  await say('coat', told() ? 'He runs every morning.' : 'He still does not know.', 'coat');
  await say(
    'ines',
    told()
      ? 'I know. I hear him. I lie there and I hear how hard he is trying, and it makes me want to pull the blanket over my head.'
      : 'I was going to tell him after Wexcombe. Now I am going to tell him after Kingsmere. Listen to me. Is that not dreadful?',
    'ines',
  );
  await tell(
    'Two of your strings have gone. It is half past eleven, and you need them in the morning. "There is a place under the railway," says Ines. "Take the last tram. She does not open the door for people who ring twice."',
    'coat',
  );
  note(
    'The drawer',
    'Toby leaves you five points, or seven, or four. Hana would leave you eleven. Ines has it in writing.',
  );
  await rin(1);
}
async function friday2() {
  await day(
    2,
    'Friday',
    'Kingsmere, away. Six courts, a café, and a wall with everybody who has ever been captain. All of them have the same chin.',
  );
  await open(
    'hall',
    {
      hill: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'hill' },
      grant: { x: 2.5, z: -9.9, turn: -1.3, do: 'behind', look: 'sen' },
    },
    { ...HALL, crowd: 0.45 },
    ['sen', 'hill'],
  );
  await say(
    'hill',
    'I came here because of you. They asked me why badminton, and I told them about a boy with a wooden racket. They gave me a grant.',
    'hill',
  );
  await say('sen', 'Do you still have the photo?');
  await say('hill', 'It is a bigger photo.~', 'hill');
  const a = await play('hill', 'tie', {
    target: 15,
    kind: 'college',
    crowd: 0.5,
    soft: 0.3,
    eye: beats({
      5: 'He has studied you for four years. He is standing where your smash is going to be, before you have thought of it.',
      8: (x, y) =>
        x > y
          ? 'You go up. You mean it. And then you change your mind. He is still at the back when it falls.'
          : 'He knows what your shoulder says. So let it say something else.',
      12: ['ines', 'Slowly! Lie slowly!'],
    }),
  });
  await on('hill', { do: a.won ? 'worn' : 'tired' }, { do: a.won ? 'tired' : 'hold', racket: true }, { crowd: 0.4 });
  await tell(`${score(a)}.`);
  await say(
    'hill',
    a.won
      ? 'That is not in the photo. What WAS that? That is not in any of them!'
      : 'I beat you. I beat you! I have to ring somebody. I do not know who you ring.',
    'hill',
  );
  if (!a.won) write('Lukas Weber');
  const s = lead(2);
  await open(
    'hall',
    {
      toby: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'tired', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'toby' },
      grant: { x: 1.9, z: -11, turn: -0.9, do: 'shoulder', racket: true, look: 'toby' },
    },
    { ...HALL, crowd: 0.5 },
    'toby',
  );
  await tell(
    `Two all, and the chain. Toby comes off with ${word(s[0])}-eleven. They had played everything to his backhand, very politely, one after the other, like people posting letters.`,
  );
  await say('grant', 'Lovely chap, your partner.', 'grant');
  await say('grant', 'What is he for?', 'grant');
  await tell(
    'He says it to you. He does not lower his voice. Toby is standing next to you, with a towel in his hand that he had brought for you.',
    ['sen', 'toby'],
  );
  const v = await pick(
    [
      ['"He is my partner."', 'Toby hears it. So does everybody else.', 'partner'],
      ['"He makes the tea."', 'It would get a laugh. Toby is standing next to you.', 'tea'],
      ['(Take the towel. Go on court.)', 'You answer with the match. Toby hears that you have said nothing.', 'court'],
    ],
    ['sen', 'toby'],
  );
  w.towel3 = v;
  if (v === 'partner')
    (await tell(
      'Grant lifts his hands. Toby looks at you as if you had given him something that he will now have to carry very carefully.',
      'toby',
    ),
      like('toby', 2));
  else if (v === 'tea')
    (await tell(
      'It gets a laugh. Toby laughs as well. He laughs a little too long, and folds the towel, and folds it again.',
      'toby',
    ),
      like('toby', -3));
  else await tell('Behind you Toby says "Good luck," so softly that he might have said it to the towel.', 'toby');
  const r = await play('grant', 'tie.chain', {
    from: s,
    target: 21,
    kind: 'college',
    crowd: 0.55,
    soft: 0.9,
    skipped: [Math.max(s[0], 14), 21],
    eye: beats({
      12: 'He plays you as he spoke to you. He is waiting for the shoulder.',
      14: 'You give him the shoulder. All of it. Then you take back the shuttle.',
      16: (x, y) =>
        did('cl.wash')
          ? 'You win the point, and you do not look at the door. He had already lifted his racket to serve. He puts it down again.'
          : x > y
            ? 'You win the point, you look at the door, and he serves.'
            : 'You look at the door for a moment. He has seen it. He serves.',
      19: (x, y) => (x > y ? ['grant', 'Properly now.'] : ['ines', 'He is guessing! He is only guessing!']),
    }),
  });
  tie('Kingsmere', r);
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await on('grant', { do: r.won ? 'worn' : 'tired' }, { do: 'hold', racket: true }, { crowd: 0.4 });
  await tell(`${score(r)}. ${r.won ? 'You came from behind, in their hall.' : 'Three matches to two for Kingsmere.'}`);
  await say(
    'grant',
    r.won
      ? 'You won that with half a pair. Do think about what you could do with a whole one.'
      : 'You won your half of it. Do think about that on the bus.',
    'grant',
  );
  if (!r.won) write('Grant Ellery');
  await bus(v, r);
}
async function bus(v, r) {
  await open(
    'bus',
    {
      toby: { x: 110.72, z: 0, sit: true, turn: -0.4, do: 'lap', look: [109.6, 1.2, 1] },
      coat: { x: 109.28, z: 0, sit: true, turn: 0.4, do: 'lap', look: 'toby' },
    },
    { night: true, score: 'night' },
    [110, 1.5, 2.3, 110, 1.1, -1, 40],
  );
  await tell(
    'The bus home. Everybody is asleep, or is being kind. Toby is sitting next to you with the towel on his knees.',
  );
  move('toby', { look: 'coat' });
  await say(
    'toby',
    {
      partner: 'You said that I am your partner. In front of all those chins.',
      tea: 'The one about the tea was funny. I would have laughed louder if it had been about somebody else.',
      court: 'You did not say anything to him, about me. That is all right. I did not know what to say, either.',
    }[v],
    'toby',
  );
  await say('toby', 'Sen. Am I good enough?', 'toby');
  if (w.cards) await tell('Two. Say it in the first sentence.', 'coat');
  const q = await pick(
    [
      ['"No."', 'It is true, and he has asked you.', 'now'],
      ['"You leave me five points."', 'It is a fact. Then he has to say the rest himself.', 'after'],
      ['"Yes."', 'It is not true. He would sleep.', 'never'],
    ],
    [110, 1.5, 2.3, 110, 1.1, -1, 40],
  );
  reckon('3good', q);
  if (q === 'now') {
    await tell(
      'He nods. The bus goes over the bridge, and the lamps run across his face, one after the other.',
      'toby',
    );
    await say(
      'toby',
      'Thank you. I ask everybody that. They always say, you are such an important part of the team.',
      'toby',
    );
    await say('toby', 'I would like to stay anyway. For as long as I can. Is that all right?', 'toby');
    like('toby', 2);
  } else if (q === 'after') {
    await say('toby', 'Yes. I know. I count as well. I was hoping that you did not.', 'toby');
    await tell('He looks out of the window. There is nothing in it but the two of you.', CAM.bus.wide);
  } else {
    await tell('He looks at your face for a long time. It is the face that Ines has taught you.', 'coat');
    await say('toby', 'Good. Then I will tell my dad to sit at the front.', 'toby');
    like('toby', 1);
  }
  w.toby = q;
  note(
    'Kingsmere',
    `You ${r.won ? 'beat' : 'lost to'} Grant Ellery, ${score(r)}, from Toby's score. On the bus he asked you if he was good enough. You said ${{ now: '"No."', after: '"You leave me five points."', never: '"Yes."' }[q]}`,
  );
}
async function saturday2() {
  await day(
    3,
    'Saturday',
    'A free day. Ines sleeps until noon. Hana does as well, but on purpose, according to a plan.',
  );
  await kitchen(
    {
      toby: spot('dorm', 'sink', { do: 'idle', look: 'coat' }),
      coat: spot('dorm', 'b', { do: 'lap', turn: 0.5, look: 'toby' }),
    },
    { night: false, day: true },
    CAM.dorm.wide,
  );
  await tell(
    w.toby === 'now'
      ? 'Toby has made pancakes. He has put yours on a plate, with another plate on top of it. Nothing has changed, and he has made sure that you can see it.'
      : 'Toby has made pancakes for whoever is there. That is you.',
  );
  await saturday({
    go: ['Take the train home.', 'Two hours. You would be back tomorrow night.'],
    line: 'Two hours of wet fields. Toby has given you a flask for the journey. You drink out of the lid, and look for your own face in the window, and it does not tell you anything. You have practised that.',
    stay: ['Stay in Mill Street.', 'It is raining into the bucket.', () => evening(2)],
  });
}

// ---- week three
async function monday3() {
  await day(
    0,
    'Monday',
    'December. The final of the league is on Friday, against Kingsmere, in the town hall. Four hundred seats. It has been sold out since Thursday.',
  );
  const s = w.ties.at(-1);
  await on('ines', {}, { do: 'study' }, {}, 'ines');
  await tell(
    'She has the sheet for Friday on her board. The names are all there. In the line for the pair it says ARAI, and after that there is a stroke, and nothing.',
    'ines',
  );
  await say(
    'ines',
    'It is my last one. I am twenty, and in June I will be an accountant, and nobody will ever let me cheat again.',
    'ines',
  );
  await say(
    'ines',
    'You write the second name. I have thought about it for a week. It is not that I cannot. It is you who has to stand there and take what they bring you.',
    'ines',
  );
  await say('coat', 'By when?', null);
  await say(
    'ines',
    'By Wednesday evening. The sheet hangs in the kitchen from Thursday morning on. Everybody reads it at breakfast.',
    'ines',
  );
  await tell('She gives you the pen. It is a real one.', ['sen', 'ines']);
  await on('hana', {}, { do: 'hold', racket: true }, {}, 'hana');
  await say(
    'hana',
    'I want to show you something. I will play the first half, against you, as I would play it on Friday. Then you know what you are deciding about. I do not want you to have to guess.',
    'hana',
  );
  const r = await play('hana', 'practice', {
    target: 11,
    kind: 'college',
    soft: -0.5,
    said: {
      mine: [
        'That is one.',
        'He would not have had that one.',
        'I am sorry. That was unkind. It was also true.',
        'And eleven would be yours.',
        'I have waited since August.',
      ],
      theirs: ['Good. Do that to Grant.', 'Correct.', 'Then it will be ten.', 'Again, please.'],
    },
    eye: beats({ 7: 'She does not look at the score. She is showing you a room that you could live in.' }),
  });
  if (!r.won && !w.book.includes('Hana Weiss')) write('Hana Weiss');
  await on('hana', { do: 'worn' }, { do: 'worn', racket: true });
  await tell(`${score(r)}. Neither of you says what it means.`);
  await kitchen(
    { toby: spot('dorm', 'c', { do: 'study', look: 'coat' }), coat: spot('dorm', 'b', { do: 'lap', look: 'toby' }) },
    { hold: { cloth: 'toby' } },
    'toby',
  );
  await tell('In the kitchen Toby is sewing a button on a white shirt. It is not one of his.');
  await say(
    'toby',
    "It is my dad's. He has a ticket for Friday. In the third row, in the middle. I rang him. I said, I can see your shoes, you know. I have always been able to see your shoes.",
    'toby',
  );
  await say('coat', 'What did he say?', 'coat');
  await say('toby', 'Nothing. He blew his nose. Then he asked if he ought to wear a tie.', 'toby');
  await tell('He bites off the thread. You have the pen in your pocket, and you can feel it against your leg.', 'coat');
  note(
    'The sheet',
    "The final is on Friday. You write the name of your partner. Toby's father has a ticket in the third row, in the middle.",
  );
  await evening(1);
}
async function wednesday3() {
  await day(
    1,
    'Wednesday',
    'The sheet has to be finished tonight. All day long people pass you the salt very carefully.',
  );
  await tell2();
  const v = await pick(
    [
      [
        'Write WEISS.',
        'Hana plays. She leaves you eleven, and you would win. Toby is out, two days before his father comes to see him.',
        'dropped',
      ],
      [
        'Write REED.',
        'Toby plays. He leaves you five, and you may lose the league. Hana has waited since August for nothing.',
        'kept',
      ],
    ],
    'coat',
  );
  w.fate.cost = v;
  if (v === 'dropped') await dropped();
  else await kept();
}
async function tell2() {
  await kitchen({ coat: spot('dorm', 'c', { do: 'study', look: [0.4, 0.8, 0.6] }) }, { score: null }, CAM.dorm.wide);
  await tell(
    'Ten in the evening. For the first time since September there is nobody in the kitchen. They have all found something to do upstairs, and you can hear them doing it.',
  );
  await tell('ARAI, a stroke, and a line. Twelve mugs on twelve hooks. The pen writes at the first touch.', 'coat', {
    near: 0.9,
  });
}
async function dropped() {
  await tell('Five letters. You blow on it until it is dry.', 'coat');
  const v = await pick(
    [
      ['Call him down, and tell him.', 'Now, and to his face. He is upstairs, ironing.', 'now'],
      ['Pin it to the wall, and go to bed.', 'He will read it at breakfast, with everybody watching.', 'after'],
    ],
    'coat',
  );
  reckon('3toby', v);
  if (v === 'now') {
    await tell(
      'You stand at the bottom of the stairs, and say his name, not loudly. Upstairs it goes quiet in nine rooms.',
      'coat',
    );
    await kitchen(
      {
        toby: spot('dorm', 'door', { do: 'carry', look: 'coat' }),
        coat: spot('dorm', 'sink', { turn: -1.4, do: 'idle', look: 'toby' }),
      },
      { hold: { cloth: 'toby' }, score: null },
      CAM.dorm.wide,
    );
    await say('coat', 'I have written Hana.', 'coat');
    if (w.cards) await tell('Then you are quiet. It is the hardest of the three.', 'coat');
    await tell(
      'He has the white shirt over his arm. He has just ironed it. He puts his hand on the sleeve, to feel if it is still warm.',
      'toby',
    );
    await say('toby', 'Yes. I would have done the same. No. I would not have. But I know why.', 'toby');
    if (w.truth['3good'] === 'never') await say('toby', 'On the bus you said yes.', 'toby');
    if (w.truth['3good'] === 'now') await say('toby', 'You told me on the bus. So I have had some time.', 'toby');
    await say('toby', 'My dad will come anyway, you know. He has told them at work.', 'toby');
    await tell(
      'He looks at his telephone. Then he looks at you, and you can see that he is not going to ask you to stay while he does it.',
      'toby',
    );
    await say(
      'toby',
      'Would you play with me? Now? To eleven. I would like to have a last one that was not for anything.',
      'toby',
    );
    const r = await play('toby', 'open', {
      target: 11,
      kind: 'college',
      lamp: { r: 13 },
      soft: -0.8,
      said: {
        mine: ['Oh!', 'Did you see that?', 'That one was for my dad.', 'Is it not typical?', 'Ha. HA!'],
        theirs: ['That was lovely.', 'Do that one on Friday.', 'Again.', 'Yes. Well.', 'I still did not see it.'],
      },
      eye: beats({ 5: 'He has never played so well. Nobody is there who could write it down.' }),
    });
    await on('toby', { do: 'worn' }, { do: 'worn', racket: true }, { night: true });
    await tell(
      `${score(r)}. He holds the door for you, and switches off the light, and tries the handle twice, as he does every evening.`,
    );
    like('toby', 2);
    note(
      'Toby',
      "You wrote Hana's name on the sheet, called him down, and told him. He asked for one last game that was not for anything.",
    );
  } else {
    await tell(
      'You use one pin. In the night you hear somebody go down, stand still for a while, and come up again. He is trying to be quiet on the stairs.',
      'coat',
    );
    await kitchen(
      {
        hana: spot('dorm', 'b', { do: 'lap', look: 'coat' }),
        coat: spot('dorm', 'door', { do: 'idle', look: 'hana' }),
        toby: spot('dorm', 'sink', { turn: PI, do: 'idle', look: [1.2, 1.3, -2.4] }),
      },
      { night: false, day: true, score: null },
      CAM.dorm.wide,
    );
    await tell(
      'In the morning everybody is sitting there. Nobody is eating. Toby has his back to them, and is making tea. Somebody has put down his toast.',
    );
    await say('hana', 'You did it the way they did it to me.', INES);
    await tell('She has the place that she wanted. She looks at the sheet as if it had her old name on it.', INES);
    if (w.truth['3good'] === 'never')
      await tell('On the bus he asked you if he was good enough. "Yes," you said. He has not forgotten it.', 'coat');
    await say('toby', 'Milk?', 'toby');
    await tell('He asks you that every morning. This morning he does not look round.', 'toby');
    like('toby', -4);
    like('hana', -2);
    note(
      'Toby',
      'You pinned the sheet to the kitchen wall. He read it at four in the morning, and then again at breakfast, with everybody watching.',
    );
  }
}
async function kept() {
  await tell('Four letters. It takes you about as long as a serve.', 'coat');
  await open(
    'dorm',
    {
      hana: spot('dorm', 'door', { do: 'idle', look: 'coat' }),
      coat: spot('dorm', 'b', { turn: -0.7, do: 'study', look: 'hana' }),
    },
    { night: true, score: null },
    'hana',
  );
  await tell('Hana has been standing in the door, in her socks. She has read it from there. She has very good eyes.');
  await say('hana', 'May I know why?', 'hana');
  const v = await pick(
    [
      ['"You are better than he is. I want to play with him."', 'It is the truth, and it is no help to her.', 'now'],
      ['"He has been here for longer."', 'It sounds fair. It is not your reason.', 'after'],
    ],
    CAM.dorm.wide,
  );
  reckon('3hana', v);
  if (v === 'now') {
    await say('hana', 'Then I was not too short, or too late, or too quiet. I was just not him.', 'hana');
    await say('hana', 'Thank you. I can do something with that.', 'hana');
    like('hana', 1);
  } else {
    await say('hana', 'You did that very well. I nearly looked at the hand.', 'hana');
    like('hana', -2);
  }
  await tell(
    'She takes her mug from the hook, washes it, although it is clean, and carries it upstairs with her.',
    'hana',
  );
  await open(
    'street',
    {
      toby: spot('street', 'step', { turn: -1, do: 'talk', look: 'coat' }),
      coat: spot('street', 'me', { turn: 2, do: 'pockets', look: 'toby' }),
    },
    { night: true },
    ['coat', 'toby'],
  );
  await say(
    'toby',
    'Ines says the sheet is up. I have not looked. I thought, I will ask you. Was it ever a question?',
    'toby',
  );
  const q = await pick(
    [
      ['"Yes. Until ten minutes ago."', 'It is the truth, two days before he plays.', 'now'],
      ['"No."', 'It is not true. He would sleep well.', 'never'],
    ],
    ['coat', 'toby'],
  );
  reckon('3toby', q);
  if (q === 'now')
    (await tell('He leans back against the door. Then he laughs, once, at nothing.', 'toby'),
      await say('toby', 'All right. Then I will play it like somebody who was a question.', 'toby'),
      like('toby', 2));
  else (await say('toby', 'Good. Because I have told my dad which chair.', 'toby'), like('toby', 1));
  note(
    'The sheet',
    `You wrote REED. ${v === 'now' ? 'You told Hana that she is better than he is.' : 'You told Hana that he had been there for longer.'} She has taken her mug upstairs.`,
  );
}
async function friday3() {
  w.done['cl.final'] = w.day + 1;
  const hana = w.fate.cost === 'dropped',
    mate = hana ? 'hana' : 'toby';
  await day(
    2,
    'Friday',
    `The town hall. Four hundred seats, and a clock that is three minutes slow. ${hana ? 'In the third row, in the middle, a man in a white shirt is sitting with his hands on his knees.' : 'In the third row, in the middle, a man in a white shirt has put on two ties, one after the other, and kept the second.'}`,
  );
  await open(
    'hall',
    {
      ines: { x: 0, z: -9.9, turn: 0, do: 'cross', look: 'sen' },
      sen: { x: -1.2, z: -8.5, turn: PI - 0.7, do: 'hold', racket: true, look: 'ines' },
      [mate]: { x: 1.1, z: -8.6, turn: PI + 0.6, do: 'hold', racket: true, look: 'ines' },
    },
    { ...HALL, crowd: 0.7, score: 'tense' },
    'ines',
  );
  await say('ines', 'I had a speech. It was a very good one. I have bet it against Leila, and lost.~', 'ines');
  await say(
    'ines',
    'You first, against Lukas Weber. Then come back here and hold my hand while the others play.',
    'ines',
  );
  const a = await play('hill', 'tie', {
    target: 15,
    kind: 'college',
    crowd: 0.7,
    soft: 0,
    eye: beats({
      8: 'He has been practising against your drop. He must have asked somebody to do it to him for six weeks.',
      13: (x, y) =>
        x > y ? ['ines', 'Now let him have the real one!'] : ['ines', 'He is waiting for the drop. So hit him!'],
    }),
  });
  if (!a.won) write('Lukas Weber');
  await on('hill', { do: a.won ? 'worn' : 'tired' }, { do: 'worn', racket: true }, { crowd: 0.6 });
  await tell(`${score(a)}. Then Ines wins hers. She tells the other one before every drop.`);
  // the chain
  const s = hana ? [11, 6 + (rng() < 0.5 ? 1 : 0) + (w.truth['3toby'] === 'now' ? 0 : 1)] : lead(3);
  await open(
    'hall',
    {
      [mate]: { x: 0.8, z: -9.4, turn: -PI / 2, do: hana ? 'hold' : 'tired', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: mate },
      ines: { x: -2.9, z: -9.9, turn: 1.3, do: 'pray', look: mate },
      ...(hana && { toby: { x: 2.5, z: -9.9, turn: -1.3, do: 'pockets', look: 'sen' } }),
    },
    { ...HALL, crowd: 0.7, score: 'tense' },
    ['sen', mate],
  );
  if (hana) {
    move('hana', { x: 0.4, do: 'shake' });
    move('sen', { x: -0.4, do: 'shake' });
    await tell(
      `Two all, and the chain. Hana plays the first half as you would lay a table. Eleven-${word(s[1])}. She holds out her hand, dry, and you take it.`,
    );
    move('hana', { x: 0.8, do: 'hold' });
    move('sen', { x: -0.8, do: 'hold' });
    await tell('You have never stepped on with a lead. There is so much room in it.', 'sen');
    await tell(
      'Toby has come on the bus. He has brought eleven bottles of water, and he has loosened all the tops.',
      'toby',
    );
  } else {
    await tell(
      `Two all, and the chain. Toby plays the match of his life. He dives for one, and gets it, and a man in the third row stands up and does not know what to do with his arms. ${word(s[0]).replace(/^./, c => c.toUpperCase())}-eleven.`,
    );
    await say('toby', 'It is not very much. But it is all of it.', 'toby');
  }
  const r = await play('grant', 'tie.chain', {
    from: s,
    target: 21,
    kind: 'college',
    crowd: 0.8,
    soft: hana ? -0.1 : 0.9,
    skipped: hana ? [18, 21] : [Math.max(s[0], 17), 21],
    eye: beats(
      hana
        ? {
            13: 'He has read you for a whole autumn. You give him your shoulder, and your eyes, and none of it is true.',
            16: ['hana', 'Thank you.'],
            18: 'You win a point. You look round, not at the door this time. Toby is clapping. He is the only one who is clapping with both hands and looking at the floor.',
            20: (x, y) =>
              x > y ? 'One point. It is very quiet in the third row.' : 'One point left to lose. You had eleven.',
          }
        : {
            13: ['toby', 'Take your time! I had plenty!'],
            15: 'You are not tired. You ought to be. You have the whole kitchen in your legs.',
            18: (x, y) =>
              x >= y
                ? 'You have caught him. Grant Ellery wipes his hand on his shorts. He has never done that before.'
                : 'The man in the third row has taken off his tie. He is holding it with both hands.',
            20: (x, y) =>
              x > y
                ? 'One point. Toby cannot look. He is looking at his father, who is looking at him.'
                : 'One point left to lose.',
          },
    ),
  });
  tie('Kingsmere', r);
  sfx.crowd(r.won ? 'won' : 'lost', 0.9, r.won);
  await on('grant', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'hold', racket: true }, { crowd: 0.6 });
  await tell(
    `${score(r)}. ${r.won ? 'Ashgrove has won the league, for the first time since 1974.' : 'Kingsmere has won the league. They have a place ready for the cup. It has a light in it.'}`,
  );
  if (!r.won) write('Grant Ellery');
  await say(
    'grant',
    hana
      ? 'There. That is what I meant. Tell me honestly, does it not feel better?'
      : r.won
        ? 'With HIM. I will never understand it. I really would like to.'
        : 'You could have won that. You know which name you would have needed to write.',
    'grant',
  );
  if (hana) await cupNight(r);
  else await dadNight(r);
}
// The price, if you wrote WEISS.
async function cupNight(r) {
  if (!r.won)
    await open(
      'locker',
      { coat: spot('locker', 'left', { do: 'head', look: [-0.3, 0.2, 0.4] }) },
      { night: true, score: null },
      CAM.locker.wide,
    );
  await tell(
    r.won
      ? 'They lift Ines up. They lift you up as well. From up there you can see the third row. The chair in the middle has been folded, and the jacket is gone.'
      : 'You sit in the changing room with the lead that you had. When you come out the third row is empty.',
    r.won ? 'sen' : CAM.locker.wide,
  );
  await open(
    'street',
    { coat: spot('street', 'far', { do: 'idle', look: [1, 1.3, -1.25], turn: 0.6 }) },
    { night: true, score: null },
    CAM.street.long,
  );
  await tell(
    `Ten to one. You have walked home${r.won ? ', with the cup in a plastic bag' : ''}. Mill Street, number eleven. You know from the corner that something is wrong, and it takes you as far as the door to see what it is. The window is dark.`,
  );
  await kitchen(
    { coat: spot('dorm', 'door', { do: 'idle', look: [0.3, 0.8, 0.3] }) },
    { score: null, hold: { mug: [0.32, 0.83, 0.36, 0] } },
    CAM.dorm.wide,
  );
  await tell('Nobody. The chairs have been pushed in. Eleven mugs are hanging on their hooks.');
  sound.clunk();
  await tell(
    'The twelfth is standing on the table. SEN, in red. It is full to the brim, and there is a skin on it. It has been cold for hours.',
    [0.1, 1.25, 1.5, 0.3, 0.84, 0.36, 30],
  );
  await tell('He made it before the bus left. He makes tea for everybody.', 'coat', { near: 0.85 });
  await rest(1400);
  await tell(
    "Coach's book is for the people who have beaten you. You sit down in the dark, and write: Toby Reed.",
    'coat',
    { near: 0.8 },
  );
  write('Toby Reed');
  note(
    'The final',
    `${r.won ? 'You won the league with Hana.' : 'You lost the final with Hana, from a lead.'} The kitchen was dark. On the table stood your mug. He had made it before the bus left.`,
  );
}
// The price, if you wrote REED.
async function dadNight(r) {
  await open(
    'hall',
    {
      toby: { x: 0.6, z: -9.5, turn: -0.4, do: 'hold', racket: true, look: [0, 1.4, -6] },
      sen: { x: -0.7, z: -9.6, turn: 0.5, do: 'worn', racket: true, look: 'toby' },
    },
    { ...HALL, crowd: 0.3 },
    ['sen', 'toby'],
  );
  await tell(
    `A man in a white shirt is standing at the barrier. ${r.won ? '"You dived," he says to Toby. He says it three times.' : '"You dived," he says to Toby. He does not seem to have noticed who won.'} His brown shoes are very clean.`,
  );
  like('toby', 2);
  await kitchen(
    { ines: spot('dorm', 'c', { do: 'lap', look: 'coat' }), coat: spot('dorm', 'door', { do: 'idle', look: 'ines' }) },
    { score: null, hold: { plate: [-0.32, 0.79, 0.52, 0] } },
    CAM.dorm.wide,
  );
  await tell(
    'Ten to one. The light in the kitchen is on. There is a plate, with another plate on top of it. Ines is sitting there alone, with a new pack of cards.',
  );
  await say('coat', 'Where is Hana?', 'coat');
  await tell(
    'Ines looks at the wall. There are twelve hooks, and eleven mugs. On the list of who washes up somebody has drawn a line through WEISS, with a ruler.',
    'ines',
  );
  await say(
    'ines',
    'Kingsmere has a place in the first pair. She told me herself, straight out, with the door open. She took the bus that you came on.',
    'ines',
  );
  await say(
    'ines',
    w.truth['3hana'] === 'now'
      ? 'I am to tell you that you were the first one who has said it to her face. She said that it helps with the packing.'
      : 'She said, he told me that Toby had been here for longer. She said it quite politely, twice.',
    'ines',
  );
  await tell(
    'On the table, next to your plate, stands a small bottle of red nail varnish. It is almost empty. The top has been screwed on properly.',
    'coat',
    { near: 0.88 },
  );
  await rest(1200);
  if (r.won)
    await tell('In the hall they are still singing. From tonight on nobody will be awake by accident.', 'coat');
  else {
    await say('ines', 'Shall we play?', 'ines');
    await tell(
      'She deals. She does not touch her ear. It takes you three rounds to understand it: these cards are not marked. She lets you win your watch back, and says thank you, and goes to bed at half past one like anybody else.',
      'ines',
    );
  }
  await tell(
    `You take out Coach's book, and write: Hana Weiss.${w.book.includes('Hana Weiss') ? ' It is the second time. This time there is no score.' : ' There is no score behind it.'}`,
    'coat',
    { near: 0.85 },
  );
  write('Hana Weiss');
  note(
    'The final',
    `You ${r.won ? 'won the league with Toby, from behind.' : 'lost the final with Toby, by a few points.'} Hana has gone to Kingsmere. She left you the nail varnish.`,
  );
}
async function saturday3() {
  const d = w.fate.cost === 'dropped';
  await day(
    3,
    'Saturday',
    d
      ? 'There is tea on the stove. There are eleven mugs next to it. You count them, and then you go and get your own.'
      : 'Somebody has to wash up on Saturdays now. For the moment the line on the list is empty.',
  );
  await kitchen(
    {
      toby: spot('dorm', 'sink', { do: 'idle', look: 'coat' }),
      coat: spot('dorm', 'b', { do: 'lap', turn: 0.5, look: 'toby' }),
    },
    { night: false, day: true },
    CAM.dorm.wide,
  );
  if (d) {
    await say('toby', 'Good morning, Sen.', 'toby');
    await tell(
      w.truth['3toby'] === 'now'
        ? 'He is friendly. He means it. He has always said good morning with his mouth full, and today he has swallowed first.'
        : 'He is polite. In four months he has never been polite to you. You had not known that he could do it.',
      'toby',
    );
    await say('toby', 'My dad says well played. He liked the hall.', 'toby');
  } else {
    await say(
      'toby',
      'I told him that he has to sit at the front from now on. He says it is very bright at the front.',
      'toby',
    );
    await tell(
      'He takes your mug from the hook, and then he looks at the empty one next to it, and dries it with his sleeve, although nothing is on it.',
      'toby',
    );
  }
  note(
    'The selection',
    'In January they pick for the national team. There is one place. The list of names is out, and yours is on it.',
  );
  await saturday({
    go: ['Take the train home.', d ? 'Nobody asks when you are coming back.' : 'Toby has already filled the flask.'],
    line: d
      ? 'Two hours. You have forgotten the flask. No. Nobody has given you one.'
      : 'Two hours. The flask is too hot to hold. Snow is lying on the fields, thin, like something that has been wiped once.',
    stay: ['Stay in Mill Street.', 'The hall is empty.', () => evening(1)],
  });
  await tell('It is late. There is nothing wrong with your strings. You take the last tram anyway.', null);
  await rin(2);
}

const N = () => (w.book ?? []).length;
export const clan = {
  weeks: [
    [monday1, wednesday1, friday1],
    [monday2, wednesday2, friday2, saturday2],
    [monday3, wednesday3, friday3, saturday3],
  ],
  next: [
    () =>
      `October. ${told() ? 'Toby runs at six in the morning.' : 'Toby still does not know what the whole kitchen knows.'} Grant Ellery of Kingsmere reads people for pleasure, and you are easy to read. Somebody will have to teach you to lie.`,
    () => 'December. The final of the league, four hundred seats. You will write the second name yourself.',
    () => 'January. Snow. The selection: one place, and everybody who has ever beaten you wants it as well.',
  ],
  stand: () => [
    [
      'Ashgrove College',
      w.ties.length ? w.ties.map(t => `${t.who} ${t.us}-${t.them}`).join(', ') + '.' : 'You are in the first pair.',
    ],
    [
      "Coach's book",
      N() ? `${NUM[N()] ?? N()} ${N() === 1 ? 'name' : 'names'}. The last one is ${w.book.at(-1)}.` : 'Still empty.',
    ],
  ],
  people: () => [
    [
      'ines',
      w.fate.cost === 'kept' && !w.ties.at(-1)?.mine
        ? 'does not cheat when she plays with you any more'
        : 'tells you what she is going to do',
    ],
    ['toby', w.fate.cost === 'dropped' ? 'is polite to you' : 'has made tea'],
    ['hana', w.fate.cost === 'kept' ? 'plays for Kingsmere' : 'was only awake'],
  ],
  row: () => [
    'Mill Street',
    w.fate.cost === 'dropped'
      ? 'A mug of tea, made before the bus left. You drank it cold.'
      : 'Twelve hooks, eleven mugs, and a bottle of nail varnish.',
  ],
};
