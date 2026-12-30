// Week five of the tour: the best in the world. A paper that came too late, a girl on the top row, and a hand at the net.
// Whoever is out plays as well: for places that nobody wants, as somebody else, and at night.
import { w, say, tell, open, day, move, ui, sound, sfx, pick, rest, paper, PI } from './kit.js';
import { spot, CAM } from './places.names.js';
import { play, like, learn, note, word, reckon, saw } from './year.js';
import { FOES } from './foes.js';
import { free } from './free.js';
import { closer } from './growth.js';
import { F, peace, mum, all, out, corner, seats, names, list, at, arena, Cap } from './ch5.end.who.js';
const ELEVEN = text => {
  let on = false;
  return ([a, b]) => (!on && Math.max(a, b) === 11 ? ((on = true), text) : null);
};
const BOTH = CAM.car.both,
  NET = [0.2, 1.5, -5.2, 0.2, 1.2, -10.4, 40];
// two people on the court of a big hall, after a match
const face = (id, r, more, cam, them = {}) =>
  arena(
    {
      sen: { x: -0.75, z: -9.4, turn: PI / 2, do: r.won ? 'worn' : 'tired', racket: true, look: id },
      [id]: { x: 0.75, z: -9.4, turn: -PI / 2, do: r.won ? 'worn' : 'hold', racket: true, look: 'sen', ...them },
    },
    cam ?? ['sen', id],
    more,
  );

// ---- Wednesday
export async function wednesday() {
  if (F().group === 'out') {
    F().semi = false;
    return places();
  }
  if (F().group === 'playoff') {
    await day(
      0,
      'Wednesday',
      'The play-off. Eight in the morning, court six. The winner goes into the quarter-final. The loser goes to breakfast.',
    );
    if (!(await lukas())) return;
    return void (await village(1));
  }
  await day(0, 'Wednesday', 'Eight are left. All day long you can hear suitcases on the stairs of the village.');
  await village(2);
}
async function lukas() {
  await arena(
    {
      hill: { x: 0.8, z: -9.5, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'hill' },
    },
    ['sen', 'hill'],
    { crowd: 0.1, kind: 'national' },
  );
  await tell('There are nine people in the stands. Six of them are cleaning it.');
  await say('hill', 'My daughter wanted to know who is going to win. I said, I will ring you at breakfast.', 'hill');
  await say('sen', 'What does she think?');
  await say('hill', 'She has your photo in her room, Arai. What do you think that she thinks?', 'hill');
  const r = await play('hill', 'cup.off', {
    ...at('hill', 8),
    target: 15,
    crowd: 0.1,
    kind: 'national',
    skipped: [12, 15],
    eye: ELEVEN(
      'He has written something on the tape round his wrist. It says FIFTH MATCH. It was the first one that you ever played for a team.',
    ),
  });
  await face('hill', r, { crowd: 0.1, kind: 'national' });
  await tell(`${r.score[0]}-${r.score[1]}. One of the cleaners claps.`);
  await closer('hill', ['sen', 'hill']);
  if (r.won) {
    await tell('He takes his telephone out of his bag, and looks at it, and puts it back.', 'hill');
    await say('hill', 'I will ring her after the cereal.', 'hill');
    note('The play-off', `You beat Lukas Weber, ${r.score[0]}-${r.score[1]}. He had to ring his daughter.`);
    return true;
  }
  F().semi = false;
  await tell(
    'He lifts both arms. Then he looks round, at nine people and a bucket, and takes them down again.',
    'hill',
  );
  await say('hill', 'I have waited for that since I was fifteen. I thought that it would be louder.', 'hill');
  await tell(
    'He rings home at once, on the court, with his hand over the other ear. "I beat him," he says. "The one on your wall." He listens for a while.',
    'hill',
  );
  await say('hill', 'She is crying.~', 'hill');
  note(
    'The play-off',
    `Lukas Weber beat you, ${r.score[0]}-${r.score[1]}. He had waited for it since he was fifteen. His daughter cried.`,
  );
  return false;
}
// nobody in the group was kind: a match for the places
async function places() {
  await day(
    0,
    'Wednesday',
    'You are out. There is still a match for the places nine to sixteen. It has to be played, because somebody has printed it.',
  );
  await arena(
    {
      salt: { x: 0.8, z: -9.5, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'salt' },
    },
    ['sen', 'salt'],
    { crowd: 0.1, kind: 'national' },
  );
  await say(
    'salt',
    'We still have a film of you, at Saltmere. It is eight years old. I looked at it last night.',
    'salt',
  );
  await say('sen', 'And?');
  await say(
    'salt',
    'You look at the door after every point. Nobody had written that down. We only wrote: left.',
    'salt',
  );
  const r = await play('salt', 'cup.places', {
    ...at('salt', 7.8),
    target: 15,
    crowd: 0.1,
    kind: 'national',
    skipped: [12, 15],
    said: {
      mine: [
        'Left.',
        'For old times.',
        'Left again. I could not help it.',
        'It is nothing personal. It never was.',
        'You looked.',
        'Ninth is better than tenth.',
      ],
      theirs: [
        'That is not in the film.',
        'Fine. Then right.',
        'Hm. New.',
        'You did not look at the door that time.',
        'I am going to have to throw that film away.',
        'Eight years. Well.',
      ],
    },
    eye: ELEVEN('Somebody in the stands is asleep, with a flag.'),
  });
  await face('salt', r, { crowd: 0.1, kind: 'national' });
  await tell(
    `${r.score[0]}-${r.score[1]}. ${r.won ? 'That makes you ninth in the world. There is no medal for it. There is a towel.' : 'That makes you tenth in the world. There is a smaller towel.'}`,
  );
  await say(
    'salt',
    r.won
      ? 'Ninth. Say it to somebody at home. They will be prouder than you are.'
      : 'I was tenth last time. It is not so bad. You get to go home, and people have saved you some food.',
    'salt',
  );
  note(
    'The places',
    `${r.won ? 'Ninth' : 'Tenth'} in the world. ${r.score[0]}-${r.score[1]} against Ingrid Dahl. She has thrown the film away.`,
  );
}
// the free day: what is there to be done around a big match
const village = slots =>
  free({
    slots,
    court: ['kwame', 'sofia', 'lin'].filter(id => FOES[id]?.who),
    scene: async slot => {
      await arena(
        { sen: { x: -0.4, z: -9.4, turn: 0.35, do: 'hold', racket: true, look: [1.5, 1.4, -4] } },
        'sen',
        {
          crowd: -1,
          night: slot > 0,
          lamp: slot ? { x: -0.4, z: -8, r: 9 } : undefined,
          score: slot ? 'night' : 'day',
        },
        { near: 1.35 },
      );
      return slot === 0
        ? 'The practice hall has eight courts, and for the first time in two weeks seven of them are dark.'
        : slot === 1
          ? 'It is evening. Somebody has begun to take down the flags of the countries that have gone home.'
          : null;
    },
    list: [
      {
        id: '5dad',
        must: true,
        t: 'Dad, in the car park',
        s: 'He has come with the taxi. He will not come in.',
        go: carpark,
        edge: 'Dad is sitting in the taxi, outside the gate where taxis may not stand. He is eating a sandwich and looking at the clock on the dashboard.',
        passed: 'a taxi with its light off, and a clock',
      },
      {
        id: '5tickets',
        t: 'The ticket office',
        s: 'Four seats, with your name on them.',
        go: tickets,
        edge: 'Through the glass of the ticket office you see a drawer full of envelopes. They have not all been fetched.',
        passed: 'a drawer full of envelopes that nobody has fetched',
      },
      {
        id: '5spar',
        if: () => peace(),
        t: 'Nico',
        s: 'He wants to hit. He has already put your side in order.',
        go: spar,
        edge: 'On court three Nico is hitting against nobody. He has swept your side as well.',
        passed: 'a court with one player, and both sides swept',
      },
      {
        id: '5chair',
        if: () => !peace(),
        t: 'Court three',
        s: 'Nico is on it. He has not seen you.',
        go: chair,
        edge: 'One racket, one shuttle, behind the wall of court three. You know the sound. You go the other way round.',
        passed: 'one racket and one shuttle, behind a wall',
      },
    ],
  });
async function carpark() {
  await open(
    'car',
    {
      dad: { x: 60.38, z: 0, turn: 0, sit: true, do: 'lap', look: 'coat' },
      coat: { x: 59.62, z: 0, turn: 0, sit: true, do: 'lap', look: 'dad' },
    },
    { still: true },
    BOTH,
  );
  await say('dad', 'Two hours, door to door. One hour and fifty, if your mother does not ask.', 'dad');
  await say('coat', 'You could come in. They have seats.', 'coat');
  await say('dad', 'I bring bad luck to badminton. It is proven.', 'dad');
  await tell(
    'He has come straight from the night shift. He is still wearing his brown work shoes. One of the laces is a piece of string.',
    BOTH,
  );
  await say('coat', 'Why do you keep looking at the clock?', 'coat');
  await tell('He puts his hand over it, as you put your hand over a cup when you do not want any more.', 'dad');
  await say('dad', 'I like to know how long they have been in there.', 'dad');
  await tell('Between the seats there is a second sandwich. It is wrapped separately.', BOTH);
  like('dad', 1);
  note(
    'Dad',
    'He sits in the taxi outside the arena, in his work shoes. It is two hours to Riverside. He will not come in.',
  );
}
async function tickets() {
  const l = names();
  await open(
    'corridor',
    {
      desk: { ...spot('corridor', 'desk'), do: 'study', look: 'coat' },
      coat: { ...spot('corridor', 'phone'), x: 0.35, z: -2.6, turn: -2.2, do: 'pockets', look: 'desk' },
    },
    { score: 'day', hold: { envelope: 'desk' } },
    CAM.corridor.desk,
  );
  await say(
    'desk',
    'Four, in the name of Arai. For Thursday, Saturday and Sunday. I need names for the envelopes.',
    'desk',
  );
  await say('desk', 'Whatever has not been fetched by noon, we sell. People ask me all day.');
  const v = await pick(
    [
      l.length > 0 && [
        'Write the names.',
        `${list(l)}. They would come.${l.length < 4 ? ' The rest can be sold.' : ''}`,
        'names',
      ],
      [
        'Keep all four, and pay for them.',
        'Nobody has said that they are coming. The seats are there, in case somebody does.',
        'paid',
      ],
      ['Sell them.', 'Strangers will sit there. You do not look up when you play. You might as well.', 'sold'],
    ],
    ['coat', 'desk'],
  );
  w.tickets = v;
  if (v === 'names') {
    await tell(
      `You write ${list(l)}. ${l.length < 4 ? 'It does not take long.' : 'Your hand is not quite steady on the fourth one.'}`,
      'coat',
    );
    await say('desk', 'That is a nice short list. Some of them bring me two hundred.', 'desk');
  } else if (v === 'paid') {
    await tell(
      'She takes a second card out of the drawer and lays it next to yours. It says the same thing, in an older ink: REYK. FOUR. EVERY DAY. PAID.',
      'desk',
    );
    await say('desk', 'We only have one other gentleman who does that.', 'desk');
  } else await tell('She crosses out your name four times. She does it with a ruler.', 'desk');
  note(
    'Four seats',
    {
      names: `You wrote names on the envelopes: ${list(l)}.`,
      paid: 'You keep all four, and pay for them. Only one other man does that.',
      sold: 'You told them to sell your four seats.',
    }[v],
  );
}
async function spar() {
  await arena(
    {
      nico: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'shoulder', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd: -1 },
  );
  await say(
    'nico',
    'You are in one half, and I am in the other. I have looked at it for so long that it has stopped looking like a draw.',
    'nico',
  );
  await say('sen', 'What does it look like?');
  await say('nico', 'A road with two people on it. To eleven?', 'nico');
  const r = await play('nico', 'open', {
    target: 11,
    kind: 'world',
    crowd: -1,
    eye: ELEVEN(null),
    said: {
      mine: [
        'Late.',
        'You are thinking about Anton. Think about me.',
        'Same corner. Same mistake. After eight years.',
        'Do not be polite.',
        'Again.',
        'There. That is what he will do to you.',
      ],
      theirs: [
        'Good. Do that to him.',
        'Hm.',
        'You would not have dared that when you were fourteen.',
        'Yes, you would.',
        'Fine.',
        'Keep that one for Sunday.',
      ],
    },
  });
  saw('nico');
  await arena(
    {
      nico: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'worn', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'worn', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd: -1 },
  );
  await tell(
    `${r.score[0]}-${r.score[1]}. He picks up all the shuttles, his and yours, and puts them back into the tube one by one.`,
  );
  await say(
    'nico',
    F().ten === 'now'
      ? 'If it is the two of us on Sunday, I will not hold back.'
      : 'I still do not know if I like you. I would like to find that out on Sunday, in front of people.',
    'nico',
  );
  if (w.truth['5dentist'])
    await say(
      'nico',
      w.truth['5dentist'] === 'now'
        ? 'And I was at the dentist. She has heard about you. She says that you may run on to a court for her any time.'
        : 'And I was at the dentist. She asked why I had answered nine minutes late. I said, ask Arai.',
      'nico',
    );
  await say('sen', F().ten === 'now' ? 'You never have held back.' : 'And if you do not like me?');
  if (F().ten !== 'now') await say('nico', 'Then I will have played you, at least.', 'nico');
  learn('timing', 0.3);
  note('Nico', 'He is in the other half of the draw. "A road with two people on it."');
}
// war: he is seen through a door, and somebody sees you
async function chair() {
  const p = corner();
  await arena(
    {
      nico: { x: 1.6, z: -4, turn: PI, do: 'hold', racket: true, look: [1.6, 0.6, -8] },
      ...(p && { priya: { x: 3, z: -9.8, turn: -0.9, do: 'cross', away: true, look: 'coat' } }),
      coat: { x: p ? 1.6 : -1.4, z: -10.6, turn: p ? 1.05 : 0.5, do: 'pockets', look: p ? 'priya' : 'nico' },
    },
    p ? ['priya', 'coat'] : NET,
    { crowd: -1, night: true, lamp: { x: 1.6, z: -5, r: 9 } },
  );
  await tell(
    'He plays one serve, two hundred times. After each one he looks at the chair behind him. His telephone is lying on it, face up, with the sound on.',
    [-0.4, 1.7, -10.4, 1.5, 1, -4, 28],
  );
  if (p) {
    await say('priya', 'He is better when he is angry. You did that. I only tidy up.', 'priya');
    await say('coat', 'How is your knee?');
    await tell('She lifts it, and puts it down again. It makes a noise like a drawer.', 'priya');
    await say('priya', 'It tells me the weather. Go away, Sen, before he turns round. I need him to sleep.', 'priya');
  } else {
    await tell(
      'You could say something. You have said it to the wall of the hotel, and to a mirror, and once to a man who sold you a ticket.',
      'coat',
    );
    move('nico', { do: 'sweep', racket: false, look: [1.2, 0.3, -5.2] });
    await tell(
      'He picks up the shuttles. He sweeps his own side of the court. Then he stands at the net for a while, with the broom, and looks at yours.',
      [-0.4, 1.7, -10.4, 1.5, 1, -4, 28],
    );
  }
  note('Nico', 'You watched him from the door. After every serve he looked at his telephone.');
}

// ---- Thursday
export async function thursday() {
  if (out()) return void (await being());
  await day(1, 'Thursday', "The quarter-final. Two o'clock. Mei Lin Zhou.");
  await open(
    'corridor',
    {
      mei: { ...spot('corridor', 'nico'), do: 'lap', racket: true, look: 'sen' },
      sen: { ...spot('corridor', 'me'), do: 'lap', racket: true, look: 'mei' },
    },
    { score: 'tense' },
    CAM.corridor.wide,
  );
  await say('mei', 'I once drove two hours to see a boy with a wooden racket.', 'mei');
  await say('sen', 'You told me not to be a waste of fuel.');
  await say('mei', 'I am still working it out.~', 'mei');
  await tell('She looks at the racket on your knees. It is a new one. She is looking for the other one.', 'mei');
  let told = null;
  const r = await play('mei', 'cup.quarter', {
    ...at('mei', 8.3),
    target: 21,
    kind: 'world',
    crowd: 0.8,
    skipped: [17, 21],
    half: async s => {
      await arena(
        {
          mei: { x: 0.8, z: -9.3, turn: -PI / 2, do: 'worn', racket: true, look: 'sen' },
          sen: { x: -0.8, z: -9.3, turn: PI / 2, do: 'worn', racket: true, look: 'mei' },
        },
        'mei',
        { crowd: 0.8 },
      );
      await tell(`${s[0]}-${s[1]}. One minute. She does not go to her bag. She comes to the net.`);
      await say(
        'mei',
        F().grip === 'open'
          ? `Eight all. The snow. Your racket broke, and you looked into the handle, and you went white${F().walked3 ? ', and you walked off' : ''}.`
          : `Eight all. The snow. Your racket broke, and you stood there with a piece of paper, and you went white${F().walked3 ? ', and you walked off' : ''}.`,
        'mei',
      );
      await say(
        'mei',
        F().walked3
          ? 'They lifted my arm. I stood there with the shuttle in my hand. I have never counted it. What was it?'
          : 'I have never counted the points after that. I do not know whom I played. What was it?',
        'mei',
      );
      told = await pick(
        [
          ['"Somebody was dying."', 'You tell her about the note. You have never told anybody on a court.', 'now'],
          ['"Nothing."', 'It is a lie, and she knows it. There are ten points left to play.', 'never'],
          [
            '"I will tell you after the match."',
            'She has waited three years for it. She can play ten more points.',
            'after',
          ],
        ],
        ['sen', 'mei'],
      );
      reckon('5mei', told);
      if (told === 'now') {
        await say(
          'sen',
          'A note. That my mother should come at once, because hers was dying. It was thirty years old. Somebody had written "After" under it.',
        );
        await tell(
          'She does not say that she is sorry. She looks at the floor on your side of the net, as if it were still lying there.',
          'mei',
        );
        await say('mei', 'Then I have never played you. Good. Your serve.', 'mei');
      } else if (told === 'never') {
        await say('mei', F().walked3 ? 'You walked off over nothing.' : 'You went white over nothing.', 'mei');
        await say('mei', 'Two hours there, and two hours back. Do not be a waste of fuel, Arai.', 'mei');
      } else {
        await tell(
          'She looks at you for a long time. "Fine," she says. She walks back to her line, and you can see her counting how often she has heard that.',
          'mei',
        );
      }
    },
  });
  F().semi = r.won ? undefined : false;
  sfx.crowd?.(r.won ? 'won' : 'lost', 0.8, r.won);
  await face('mei', r, { crowd: 0.8 });
  await tell(
    `${r.score[0]}-${r.score[1]}. ${r.won ? 'You are in the semi-final of the Games.' : 'She is in the semi-final. You are in the way of the people with the brooms.'}`,
  );
  if (told === 'after') await say('sen', 'It was a note. It said that somebody was dying. Come now, it said.');
  await say(
    'mei',
    told === 'after'
      ? 'And you kept that for ten points, so that I would not go soft. You are all the same, where you come from.'
      : told === 'never'
        ? 'I will find out, you know. I have a car.'
        : 'So that is over. I have been standing at eight all for years.',
    'mei',
  );
  if (!r.won) await say('mei', 'Go home, Arai. It is not an insult. Somebody should.', 'mei');
  note(
    'The quarter-final',
    `You ${r.won ? 'beat' : 'lost to'} Mei Lin Zhou, ${r.score[0]}-${r.score[1]}. ${told === 'now' ? 'She knows now what was on the paper.' : told === 'after' ? 'You told her what was on the paper, afterwards.' : 'She asked what was on the paper. "Nothing," you said.'}`,
  );
  await held();
}
// how a big arena treats a piece of paper
async function held() {
  await open(
    'corridor',
    {
      steward: { ...spot('corridor', 'standnico'), do: 'give', look: 'sen' },
      sen: { ...spot('corridor', 'standme'), do: 'worn', racket: true, look: 'steward' },
    },
    {},
    ['steward', 'sen'],
  );
  await say('steward', 'Mr Arai? There is a message for you. From your father, I think.', 'steward');
  await paper(
    [
      { text: 'EAT SOMETHING. DAD.', hand: 'print' },
      { text: '13.52', hand: 'print' },
    ],
    { kind: 'note' },
  );
  await say('sen', 'That is eight minutes before the match.');
  await say(
    'steward',
    'Yes. In the last ten minutes we do not give anything to a player. The desk keeps it until the last point.',
    'steward',
  );
  await say('sen', 'Who made that rule?');
  await tell('She has to think about it. She has never been asked.', 'steward');
  await say('steward', 'I do not know. I think it is on a wall somewhere.', 'steward');
  note(
    'The desk',
    'In the last ten minutes before a match they give a player no messages. The desk keeps them until the last point.',
  );
}
// out, and useful: somebody has to be Anton
async function being() {
  const id = peace() ? 'nico' : 'mei';
  await day(
    1,
    'Thursday',
    id === 'nico'
      ? 'You have a ticket for the train at four. At nine Nico knocks on your door. He has two rackets with him.'
      : 'You have a ticket for the train at four. At nine somebody knocks on your door. It is Mei Lin Zhou, and she does not come in.',
  );
  await arena(
    {
      [id]: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'shoulder', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: id },
    },
    ['sen', id],
    { crowd: -1 },
  );
  await say(
    id,
    id === 'nico'
      ? 'On Sunday I might have to play Reyk. You are going to be him.'
      : 'My semi-final would be Reyk. Nobody will practise with me for it. They all have a cold. You are out, so you have time. You are going to be him.',
    id,
  );
  await say('sen', 'How is he?');
  await say(
    id,
    id === 'nico'
      ? 'He does not look at you. Not out of rudeness. He looks at the place where you will be.'
      : 'Bored. Be bored, and hit the lines.',
    id,
  );
  const r = await play(id, 'open', {
    ...at(id, 8.6),
    target: 15,
    kind: 'world',
    crowd: -1,
    said: {
      mine: [
        'You smiled. He never smiles.',
        'Again. Colder.',
        'He would not have run for that. He would have been there.',
        'You are being you again.',
        'Worse. Be worse. I mean better.',
        'No.',
      ],
      theirs: [
        'Yes. Horrible. Like that.',
        'That was him.',
        'Good. Now do not be pleased about it.',
        'I looked for your face, and there was nobody in it.',
        'Again.',
        'That is what I am afraid of.',
      ],
    },
  });
  saw(id);
  await face(id, r, { crowd: -1 });
  await tell(
    `${r.score[0]}-${r.score[1]}. For an hour you did not look at anybody, you did not look at the door, and you did not say a word.`,
  );
  await say(
    id,
    r.won
      ? 'That was very like him. You should be careful with it.'
      : 'It was good. You looked at the door once. He does not even know where it is.',
    id,
  );
  await tell('At four the train goes without you. You had stopped looking at the clock as well.', 'sen');
  note(
    FOES[id].full,
    `You were Anton Reyk for an hour, ${r.score[0]}-${r.score[1]}. It was easier than you had thought.`,
  );
}

// ---- Friday
export async function friday() {
  if (out()) return void (await nightcourt());
  await day(
    2,
    'Friday',
    'The day before Anton Reyk. In two years nobody has taken a game from him. The papers have stopped writing how he won. They write how long it took.',
  );
  await ring();
  await row();
}
// the home, on the telephone
async function ring() {
  await open(
    'corridor',
    { coat: { ...spot('corridor', 'phone'), turn: 0.5, do: 'phone', look: [0.3, 1.5, -1] } },
    { score: 'night', hour: 21 * 60 + 45 },
    CAM.corridor.desk,
  );
  await tell(
    `You ring the home from the desk, because there is no picture on that one. ${mum() ? 'Mum is there. She is there every day now.' : 'The night nurse answers. She says that your mother has just gone, and that she comes every day now.'}`,
  );
  await say('nurse', 'The doctor was here. It is her heart. He says that it is a matter of days.', null);
  await say(
    'nurse',
    'She got up this morning, by herself, and put on her coat. Now she sits in the chair by the door. She says that she is waiting for the last point.',
    null,
  );
  await say('coat', 'Which match?', null);
  await say('nurse', 'I asked her that. She said, it does not matter which.', null);
  await say(
    'nurse',
    'I am filling in the sheet for the weekend. If there is something with her. Do we ring you, also if you are playing?',
    null,
  );
  const v = await pick(
    [
      [
        '"Ring me at once. Even at nine all."',
        'It sounds like somebody you would like to be. You may have to walk off a court for it.',
        'now',
      ],
      [
        '"Ring me after the match."',
        'Nobody disturbs you while you play. You hear it when it is over, whatever it is.',
        'after',
      ],
    ],
    'coat',
  );
  reckon('5sheet', v);
  w.ring5 = v;
  if (v === 'now') await tell('You can hear the pen. It is a short word.', 'coat');
  else await tell('You can hear the pen. She says the word aloud while she writes it. It has five letters.', 'coat');
  note(
    'The home',
    v === 'now'
      ? 'Coach is waiting for the last point. You told them to ring you, even at nine all.'
      : 'Coach is waiting for the last point. On the sheet for the weekend, next to your name, it says: after.',
  );
}
// Anton's four seats, at night
// he stands in front of the seats: from the side, with the seats behind him
const KID = [0.15, 1.8, 1.7, -0.3, 0.86, 0, 34];
const BESIDE = [-0.9, 1.5, 3.2, 0.7, 1.35, 1.5, 34];
async function row() {
  const empty = { empty: true, night: true, score: 'night' };
  if (!F().anton) {
    await open(
      'row',
      { coat: { ...spot('row', 'court'), x: 0.85, z: 1.6, turn: PI + 0.5, do: 'pockets', look: [-0.3, 0.9, 0] } },
      empty,
      CAM.row.wide,
    );
    await tell(
      'Half past ten at night. You cannot sleep, so you go and look at the court. In the front row there are four seats with the same card on them. REYK. REYK. REYK. REYK.',
    );
    await tell('You had always thought that it was a company.~', BESIDE);
    await tell('One of the four is folded down. You put your hand on it. It is still warm.', CAM.row.wide);
    note('Four seats', 'In the front row there are four seats in the name of Reyk. One of them was still warm.');
    return;
  }
  await open(
    'row',
    {
      child: { ...spot('row', 'c'), do: 'lap', look: 'coat' },
      coat: { ...spot('row', 'court'), x: 0.85, z: 1.6, turn: PI + 0.5, do: 'pockets', look: 'child' },
    },
    empty,
    CAM.row.wide,
  );
  await tell(
    "Half past ten at night. You cannot sleep, so you go and look at the court. There is one lamp on. And there is somebody in Anton's seats.",
  );
  await say('child', 'I am not touching anything.', KID);
  await tell(
    'She is about eleven. She sits very straight, with her hands under her knees. You have seen somebody stand like that.',
    KID,
  );
  await say(
    'child',
    'They send us the tickets. Every time. My mother puts them in a drawer. I took this one out.',
    KID,
  );
  await say('coat', 'Where is your mother?', BESIDE);
  await say('child', 'In the car. She says that she will wait outside.', KID);
  await tell('It is another car, in another town. You know exactly what it smells like in there.', BESIDE);
  await say('child', 'I am coming tomorrow. Not here. Right at the top, at the back. Please do not tell him.', KID);
  await say('coat', 'Why not?', BESIDE);
  await say('child', 'Because then he would look up. And then he would lose, and it would be because of me.', KID);
  sound.low?.(38);
  await say('child', 'You can tell him after.', KID);
  await tell('She says it very politely. She has thought about it for a long time.', CAM.row.wide);
  w.girl = true;
  note(
    'The top row',
    'Anton\'s daughter has taken a ticket out of a drawer. She will sit right at the top, at the back. "You can tell him after."',
  );
}
// out: the best in the world has nobody to play with
async function nightcourt() {
  await day(2, 'Friday', 'You are still here. You have told three people three different reasons.');
  await arena(
    {
      anton: { x: 0.9, z: -9.6, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'pockets', look: 'anton' },
    },
    ['sen', 'anton'],
    { crowd: -1, night: true, lamp: { x: 0, z: -7, r: 9 } },
  );
  await tell(
    'Eleven at night, the last court. Anton Reyk is thirty-eight, and he is putting a plaster on his own heel.',
  );
  await say(
    'anton',
    'My practice partner has gone to bed. He has a bedtime. He has a wife who knows what it is.',
    'anton',
  );
  await say('anton', 'You are Arai. You lost. So it does not matter if I hurt you. To eleven?', 'anton');
  const r = await play('anton', 'open', { ...at('anton', 9.3), target: 11, kind: 'world', crowd: -1, lamp: { r: 13 } });
  saw('anton');
  await arena(
    {
      anton: { x: 0.4, z: -9.5, turn: -PI / 2, do: 'shake', racket: true, look: 'sen' },
      sen: { x: -0.4, z: -9.5, turn: PI / 2, do: 'shake', racket: true, look: 'anton' },
    },
    ['sen', 'anton'],
    { crowd: -1, night: true, lamp: { x: 0, z: -7, r: 9 } },
  );
  await tell(`${r.score[0]}-${r.score[1]}. He gives you his hand, and then he does not take it back. It is too tight.`);
  await say('anton', 'Who is waiting for you at home? No. Say their names to me.', 'anton');
  await say('sen', saidnames());
  await say(
    'anton',
    w.named
      ? 'That is a match. What are you doing here at eleven at night, with me?'
      : 'Then find one. I will tell you something that they do not write in the papers. It is possible to win everything.',
    'anton',
  );
  await tell(
    'He lets go. There is a plaster on the floor between you. He picks it up, and looks for a bin, and there is none.',
    'anton',
  );
  learn('control', 0.4);
  note('Anton Reyk', `You played him at night, ${r.score[0]}-${r.score[1]}. "Say their names to me."`);
}
// Whoever is left, in his own words. w.named: how many
export function saidnames() {
  const l = [...names(), mum() && 'My mother', F().ten === 'now' && 'Nico', 'my father, in a car park'].filter(Boolean);
  w.named = l.length - 1;
  return l.length > 1
    ? `${Cap(l.slice(0, -1).join('. '))}. And ${l.at(-1)}.`
    : 'My father. He is in the car park. He will not come in.';
}

// ---- Saturday
export async function saturday() {
  if (out()) return void (await road());
  await day(
    3,
    'Saturday',
    'The semi-final. Anton Reyk. Your hands are quite steady. You look at them, and wonder whose they are.',
  );
  await open(
    'corridor',
    {
      anton: { ...spot('corridor', 'nico'), do: 'lap', racket: true, look: [-0.3, 0.6, -0.7] },
      sen: { ...spot('corridor', 'me'), do: 'lap', racket: true, look: 'anton' },
    },
    { score: 'tense' },
    CAM.corridor.wide,
  );
  await tell('He tapes his grip. He does it like a man who locks a door at night. He does not look up.');
  let told = null;
  if (w.girl) {
    told = await pick(
      [
        [
          '"Your daughter is here. The top row, at the back."',
          'She asked you not to tell him. He has paid for her seat for eight years.',
          'now',
        ],
        [
          '(Say nothing. Tape your own grip.)',
          'She asked you to wait until after. And you would like to win. You cannot tell which of the two it is.',
          'after',
        ],
      ],
      ['anton', 'sen'],
    );
    if (told === 'now') await tellanton();
    else await tell('You tape your grip. It takes you three goes.', 'sen');
  }
  const who = seats();
  const r = await play('anton', 'cup.semi', {
    ...at('anton', told === 'now' ? 8.8 : 8.6),
    target: 21,
    kind: 'world',
    crowd: 1,
    skipped: [17, 21],
    eye: ([a, b], won) =>
      won && a === 9
        ? `Nine. In two years nobody has had nine against him${b > 9 ? ', except the ones who had them by accident' : ''}.`
        : a === 15 && won
          ? who.length
            ? 'You look at your four seats. Then you look at his.'
            : 'You do not look at the seats. You know what is in them. You know what is in his.'
          : null,
    half: async s => {
      if (w.girl && told !== 'now') {
        await open(
          'row',
          {
            anton: { ...spot('row', 'court'), x: 0.65, turn: -0.1, do: 'worn', racket: true, look: [0.4, 1.2, 6] },
            sen: { ...spot('row', 'court'), x: -0.7, turn: 0.9, do: 'worn', racket: true, look: 'anton' },
          },
          { score: 'tense' },
          CAM.row.wide,
        );
        await tell(
          `${s[0]}-${s[1]}. He drinks. He stands with his back to the four most expensive empty seats in the country. On the other side of the court, right up under the roof, there is a very small person who sits very straight.`,
        );
        const v = await pick(
          [
            [
              'Tell him that his daughter is up there.',
              `It is ${s[0]}-${s[1]}. It is not too late, and it is not a good moment. There is no good moment.`,
              1,
            ],
            ['(Say nothing, and drink.)', 'After. It is only ten points.', 0],
          ],
          ['anton', 'sen'],
        );
        if (v) {
          told = 'now';
          await say('sen', 'The top row. At the back. She did not want me to tell you.');
          move('anton', { look: [1.2, 4.2, 7] });
          await looksup();
        }
      } else if (told === 'now') {
        await arena(
          {
            anton: { x: 0.8, z: -9.3, turn: 0.1, do: 'worn', racket: true, look: [0.6, 3.6, 2] },
            sen: { x: -0.8, z: -9.3, turn: PI / 2, do: 'worn', racket: true, look: 'anton' },
          },
          ['sen', 'anton'],
          { crowd: 1 },
        );
        await tell(`${s[0]}-${s[1]}. He does not drink. He uses the whole minute.`);
        await looksup(true);
      } else {
        await arena(
          {
            anton: { x: 0.8, z: -9.3, turn: -0.4, do: 'worn', racket: true, look: [-0.4, 1, -5] },
            sen: { x: -0.8, z: -9.3, turn: PI / 2, do: 'worn', racket: true, look: 'anton' },
          },
          ['sen', 'anton'],
          { crowd: 1 },
        );
        await tell(
          `${s[0]}-${s[1]}. He drinks half a glass of water, and wipes the glass, and puts it back exactly where it stood. He does not look at one single person in the hall.`,
        );
        await say('sen', 'Does it help, not to look up?');
        await say('anton', 'It helps with the badminton.', 'anton');
      }
    },
  });
  if (w.girl) reckon('5girl', told);
  F().semi = r.won;
  sfx.crowd?.(r.won ? 'won' : 'lost', 1, r.won);
  await hand(r, told);
  await evening(r);
}
async function tellanton() {
  await say('sen', 'She did not want me to tell you.');
  await tell('He stops taping. The end of the tape hangs down from his hand.', 'anton');
  await say('anton', 'Which one?', 'anton');
  await say('sen', 'The small one.');
  await say('anton', 'How tall is she?', 'anton');
  await tell(
    'You stand up, and hold out your hand, flat, just under your ribs. He looks at the height of your hand. He looks at it for so long that your arm begins to hurt.',
    ['anton', 'sen'],
  );
  await say('anton', 'You should have waited until after. I would have.', 'anton');
  await say('anton', 'I am going to be very good today. I am sorry.', 'anton');
}
async function looksup(before = false) {
  await tell('Anton Reyk looks up.', 'anton', { near: 0.85 });
  ui.hush();
  await rest(900);
  await tell(
    'It is the first time that anybody has seen it. Eight thousand people turn round to see what is up there. It is a girl in a yellow raincoat, and she would like to die, and she waves.',
    'anton',
  );
  await say(
    'anton',
    before ? "She has my mother's chin." : 'Thank you. Now I have to play well. She has come by car.',
    'anton',
  );
}
async function hand(r, told) {
  await arena(
    {
      sen: { x: -0.4, z: -9.4, turn: PI / 2, do: 'shake', racket: true, look: 'anton' },
      anton: { x: 0.4, z: -9.4, turn: -PI / 2, do: 'shake', racket: true, look: 'sen' },
    },
    ['sen', 'anton'],
    { crowd: 1 },
  );
  await tell(
    `${r.score[0]}-${r.score[1]}. ${r.won ? 'For a second nobody in the hall does anything, as if they were waiting for somebody to correct it.' : r.score[0] > 16 ? 'Nobody has been so close to him for two years.' : 'It took him forty minutes. He is breathing. The papers will write that he was breathing.'}`,
  );
  if (w.girl && told !== 'now') {
    await say('sen', 'She was here. The top row, at the back. She asked me to tell you after.');
    await tell(
      'He turns round. The seat is empty. She had to be in the car before the last point, so that nobody would ask where she had been.',
      'anton',
    );
    await say('anton', 'How long have you known?', 'anton');
    await say('sen', 'Since last night.');
    await say('anton', 'I would have done the same.', 'anton');
    await tell('It is not a compliment. He is still holding your hand.', ['sen', 'anton']);
  } else if (F().anton)
    await tell('At the net you give him your hand. He holds on to it. It is too tight, and it goes on for too long.', [
      'sen',
      'anton',
    ]);
  if (F().anton) {
    await say('anton', r.won ? 'Who is coming for you tomorrow?' : 'Who is waiting for you out there?', 'anton');
    await say(
      'sen',
      w.tickets === 'paid' ? 'I have four seats.' : w.tickets === 'sold' ? 'I sold them.' : 'I do not know yet.',
    );
    await say('anton', 'No. Say their names to me.', 'anton');
    await say('sen', saidnames());
    await say(
      'anton',
      w.named ? 'Learn them. It is harder than the backhand.' : 'Then win. It is what there is.',
      'anton',
    );
  } else
    await say(
      'anton',
      r.won ? 'Good. Tomorrow, eat before nine.' : 'Good. You will be here again. I will be older.',
      'anton',
    );
  if (!r.won)
    await say(
      'anton',
      "There is no shame in this one. I have looked for it on people's faces for years. It is only there if they bring it.",
      'anton',
    );
  if (w.girl && told === 'now')
    (move('anton', { x: 2.6, z: -11, turn: 2.5, do: 'idle', look: [3.4, 2.4, -13] }),
      move('sen', { look: 'anton', turn: 2.2 }),
      await tell(
        'Then he goes, not to the microphones, but up the stairs. He takes two at a time. She is coming down. They meet at row twenty, and neither of them knows what to do with their arms.',
        'sen',
      ));
  note(
    'The semi-final',
    `You ${r.won ? 'beat' : 'lost to'} Anton Reyk, ${r.score[0]}-${r.score[1]}.${w.girl ? (told === 'now' ? ' You told him who was sitting on the top row, and he looked up.' : ' You told him afterwards who had been there.') : ''}`,
  );
}
// the evening before the final, or the last evening
async function evening(r) {
  if (!r.won) {
    await drive();
    await say(
      'dad',
      `${Cap(word(r.score[0]))}. Off THAT man. I had it on the radio. They could not pronounce you.`,
      'dad',
    );
    return void (await homeward());
  }
  if (all()) {
    // They are going to fetch her. Jo has promised never to say "after" again, and it nearly kills her.
    await arena(
      {
        jo: { x: 0.7, z: -9.6, turn: -PI / 2, do: 'pockets', look: 'coat' },
        coat: { x: -0.7, z: -9.6, turn: PI / 2, do: 'pockets', look: 'jo' },
      },
      ['coat', 'jo'],
      { crowd: -1, night: true, lamp: { x: 0, z: -8, r: 8 } },
    );
    await say(
      'jo',
      'I will not be in my seat tomorrow at ten. Nor will the others. There is something that I am not telling you.',
      'jo',
    );
    await say('coat', 'Jo.');
    await say(
      'jo',
      'We said: now, not after. So I am telling you, now, that I am not telling you. It is not a bad thing. That is the most that I can do.',
      'jo',
    );
    await tell('She has the keys of the taxi in her hand. She sees you see them, and puts them in her pocket.', 'jo');
    await say('jo', 'And do not look at the door the whole time. I have you on film. It is not a good side.', 'jo');
    note('Jo', '"I am telling you now that I am not telling you." Tomorrow at ten the seats will be empty.');
  } else if (peace()) {
    await arena(
      {
        nico: { x: 0.75, z: -9.5, turn: -PI / 2, do: 'behind', away: true, look: 'coat' },
        coat: { x: -0.75, z: -9.6, turn: PI / 2, do: 'pockets', look: 'nico' },
      },
      ['coat', 'nico'],
      { crowd: -1, night: true, lamp: { x: 0, z: -8, r: 8 } },
    );
    await tell('Nico has won the other half. The posters are already up: two boys from the same bus stop.');
    await say('nico', 'Ten past ten. In the morning. They have sold the evening to a cooking programme.', 'nico');
    await say('coat', 'Hers was at ten as well.');
    await say('nico', 'I know. He told me the time of every single thing on that day, except one.', 'nico');
    note(
      'Nico',
      'He has won the other half. The final is yours and his, at ten past ten in the morning. Hers was at ten.',
    );
  } else {
    await arena(
      {
        nico: { x: 1.1, z: -9.2, turn: 0.4, do: 'behind', away: true, look: [3, 1.4, -6] },
        coat: { x: -0.9, z: -10.2, turn: 0.9, do: 'pockets', look: 'nico' },
      },
      ['coat', 'nico'],
      { crowd: -1, night: true, lamp: { x: 0.4, z: -8.6, r: 7 } },
    );
    await tell(
      'Nico has won the other half. The posters are already up: two boys from the same bus stop, and from the same country.',
    );
    await tell(
      F().ten === 'half'
        ? 'He passes you in the doorway. He says good evening. He is always polite. He looks at the clock over your head when he says it.'
        : 'He passes you in the doorway. He stops until there is room for him to go by without touching you.',
      'nico',
    );
    await say('nico', 'Ten past ten, they say. I will be on time. I have always been on time when I was told.', 'nico');
    note(
      'Nico',
      'He has won the other half. The final is at ten past ten in the morning. "I have always been on time when I was told."',
    );
  }
}
// ---- out: the way home
async function road() {
  await day(3, 'Saturday', 'The semi-finals. You have a very good seat.');
  await open(
    'row',
    {
      coat: { ...spot('row', 'e'), do: 'lap', look: [0.6, 1, 4] },
      ...(seats().includes('jo') && { jo: { ...spot('row', 'd'), do: 'lap', look: [0.6, 1, 4] } }),
    },
    { score: 'arena' },
    CAM.row.seats,
  );
  await tell(
    'Anton Reyk wins the first one, 21-9, 21-7. He does not look up once. Nico wins the second one, in three games, and does not sit down at any of the breaks.',
  );
  await tell(
    peace()
      ? 'After the last point he turns round to the front row. He finds you. He holds up one finger, and then points to the floor of the hall. You were supposed to be here, it means.'
      : 'After the last point he turns round to the front row, out of habit. There is nobody in it but you.',
    'coat',
  );
  await tell(
    'On the seat next to you somebody has left a bag of oranges. You eat one. It is very good. You had forgotten that you can just sit in a hall.',
    CAM.row.seats,
  );
  await drive();
  await say('dad', 'You do not want to stay for the final?', 'dad');
  await say('coat', 'I know how it goes.', 'coat');
  await homeward();
}
const drive = () =>
  open(
    'car',
    {
      dad: { x: 60.38, z: 0, turn: 0, sit: true, do: 'drive', look: [60.2, 1.3, 6] },
      coat: { x: 59.62, z: 0, turn: 0, sit: true, do: 'lap', look: 'dad' },
    },
    { night: true, score: 'road' },
    BOTH,
  );
async function homeward() {
  await tell(
    'Two hours. He does not switch the meter on. He drives past the home, as he always does, and slows down, as he always does. On the first floor there is a light.',
    BOTH,
  );
  await say(
    'dad',
    'She has her coat on. She has had it on since yesterday. They have stopped asking her to take it off.',
    'dad',
  );
  await say('coat', 'It is late. I will go tomorrow.', 'coat');
  await tell('He says nothing. He has not switched the radio on, so there is nothing to cover it.', 'dad');
  await tell(
    mum()
      ? 'At home the light in the kitchen is on.'
      : 'At home the light in the kitchen is on. He left it on himself, this morning, so that there would be one.',
    BOTH,
  );
  note('Home', 'You are home for the final. Coach has had her coat on since Friday. "I will go tomorrow," you said.');
}

export const five = {
  name: 'The best in the world',
  rest: 'Saturday night',
  days: [
    ['Wednesday', wednesday],
    ['Thursday', thursday],
    ['Friday', friday],
    ['Saturday', saturday],
  ],
  next: () =>
    out()
      ? 'Tomorrow, ten past ten: the final of the Concord Games. You will be in the kitchen.'
      : 'Tomorrow, ten past ten: the final of the Concord Games. Arai against Vale.',
};
