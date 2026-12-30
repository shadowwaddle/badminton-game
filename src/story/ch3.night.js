// The night: weeks four and five of chapter 3. Rin and the days at home have files of their own.
//
// THE CLOCK. Nobody in the story ever sees all of it, and every number that is said somewhere comes from here.
//   Fri 16.00  The home telephones: she has had her coat on since lunch, and wants to know when the bus for the final goes.
//       22.40  Sen gives Jo his telephone.
//   Sat 01.05  Coach goes out of the front door, in her coat and her slippers. It is Mum's number that stands on the sheet.
//       01.26  Mum calls Sen. Jo answers. "Wake him." "Yes." She stands next to his bed, and does not.
//       01.40  Sen wakes up. Jo is at the window. Mum walks, Dad drives, all night. He passes the old hall four times. It is dark.
//       08.10  Mum calls. Still nothing. "Does he know?" "He knows. He is coming after."
//       10.02  The fifth time there is a lamp on in the hall. She is inside, sweeping. Nine hours.
//       10.04  Mum calls. She is clear. She knows what year it is. "Get Sen. I have to tell him what I did."
//       10.10  The first point. (Ten o'clock, and ten minutes of names and hands.)
//       10.43  Between the second game and the third. Mum calls for the fourth time. She is still clear.
//       11.00  Eight all. The racket breaks. Thirty seconds, and a new racket.
//       11.04  She asks Mum if the lamps have been paid for. It was exactly an hour.
//       11.05  The last point.
//       11.08  He calls.
//       Whoever walks off at eight all is in the corridor at 11.01, and calls at 11.03. He has one minute of her.
//   Sun 04.00  After the last train, eleven kilometres on foot: the old hall.
import {
  w,
  say,
  tell,
  open,
  day,
  pick,
  quick,
  two,
  move,
  hold,
  atTable,
  shot,
  paper,
  clock,
  lena,
  ui,
  sound,
  sfx,
  rest,
  PI,
} from './kit.js';
import { play, decider, learn, like, note, clue, knows, reckon, met, word, straight } from './year.js';
import { FOES } from './foes.js';
import { free } from './free.js';
import { remark, closer } from './growth.js';
import { spot, CAM } from './places.names.js';
import { NOTE, proves, near } from './ch3.rin.js';
export { rin } from './ch3.rin.js';
export { HOME } from './ch3.home.js';

const CUP = { crowd: 0.35, bare: true, kind: 'national' },
  EMPTY = { crowd: -1, bare: true, kind: 'national', night: true };
const court = (who, cam, more) => open('hall', who, { ...CUP, ...more }, cam);
const face = (id, me, them, cam, more) => two(id, me, them, { ...CUP, ...more }, cam);
const Cap = s => s.replace(/^./, c => c.toUpperCase());
const num = n => (n ? word(n) : 'love');
const score = r => `${r.score[0]}-${r.score[1]}.`;
const level = (id, want) => FOES[id].s + w.heat * 0.2 - want; // so soft that they are this strong today
const chair = () => ({ clan: 'ines', castle: 'kessler', ronin: 'tomas' })[w.fate.way] ?? 'tomas'; // who sits behind you
const trust = () => w.truth.bag === 'now' || w.truth.father === 'now';
const weapon = () => ({ clan: /drop/i, castle: /jump smash/i, ronin: /kill|push/i })[w.fate.way] ?? /smash/i;
// Things that are told between points, each of them once: [when, words]
const beats = rows => {
  const gone = new Set();
  return (s, won, g) => {
    const i = rows.findIndex(([when], k) => !gone.has(k) && when(s, won, g));
    return i < 0 ? null : (gone.add(i), rows[i][1]);
  };
};
const high =
  n =>
  ([a, b]) =>
    Math.max(a, b) === n;
const used = (s, won, g) => won && g.last?.player === 0 && weapon().test(g.last?.name ?? '');

// Coach's score book: "Write down who beats you."
const beaten = name => (w.book ??= []).push(name);

// ================================================================ week four: the draw
async function monday() {
  await day(
    0,
    'Monday',
    'The selection. Sixteen names, one free place in the national team, and a glass bowl. It has begun to snow.',
  );
  const c = chair();
  await court(
    {
      sen: { x: -0.5, z: -9.4, turn: 0.5, do: 'hold', racket: true, look: 'jo' },
      jo: { x: 0.7, z: -8.4, turn: PI + 0.8, do: 'film', look: 'sen' },
      [c]: { x: -2, z: -10.2, turn: 0.9, do: c === 'kessler' ? 'behind' : 'cross', look: 'sen' },
    },
    ['sen', 'jo'],
    { hold: { camera: 'jo' }, crowd: 0.1 },
  );
  await say('jo', 'Say something. For the film.', 'jo');
  await say('sen', 'It is cold.');
  await say('jo', 'Thank you. I will put violins under it.~', 'jo');
  if (w.truth['3bea'])
    await say(
      'jo',
      w.truth['3bea'] === 'now'
        ? 'Bea says hello. She has told the others that she is moving away. They have painted her name on the bench, so that she cannot.'
        : 'Bea says hello. She has not told the others yet. She says that you do it after. She is very proud of that.',
      'jo',
    );
  await tell(
    'Every evening the names of those who have won go into the bowl, and somebody draws. So nobody knows more than one day ahead. The federation says that it is fairer like this.',
  );
  await say(
    c,
    {
      ines:
        w.fate.cost === 'dropped'
          ? 'Toby has sent you tea. I asked if there was a message. He said: no sugar.'
          : 'Toby is up there with two flasks. He is doing the whole second row. Hana Weiss is sitting in the third, in a Kingsmere jacket. He is doing her, too.',
      kessler:
        {
          beat: 'Somebody has written to ask if you are eating. I have told Mr Varga that I am not a postman.',
          lost: 'There are people who would like to know why I have kept you. On Saturday they will know. So will I.',
          let: 'If you give away one point this week, I shall see it. I saw the last one.',
        }[w.fate.cost] ?? 'You are fourteen. Here they will use your name. Do not let it go to your head.',
      tomas:
        w.fate.cost === 'took'
          ? 'I am not here for you. I am here because it is warm. But somebody has to sit in that chair, and the one in grey has a ticket for the ninth row.'
          : `You said no to three months' rent. The least I can do is carry the water. ${w.truth['3tomas'] === 'now' ? 'And you are the only one who told me which knee it was.' : 'And I know that you saw which knee it was. You could have said it. Never mind.'}`,
    }[c],
    c,
  );
  await court(
    {
      nico: { x: 0.9, z: -9.6, turn: -PI / 2, do: 'cross', look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd: 0.1 },
  );
  await tell(
    `Nico has been in the team since the summer. The three who are in it play all the same, so that the others can find out how far away they are.${w.truth.bag === 'now' ? ' He has two bags with him. You ask him why.' : ' His bag stands between his feet, with the strap around one ankle. He has done that since he was fourteen.'}`,
  );
  if (w.truth.bag === 'now') await say('nico', 'One is mine. One is for whoever has left theirs on a bus.', 'nico');
  else await say('nico', 'Arai. You are holding that too tightly. You hold everything too tightly.', 'nico');
  await say('sen', 'Is your father coming?');
  await say('nico', 'He has a cough. He says that it is the coat.', 'nico');
  if (w.fate.knee === 'spoke') {
    await court(
      {
        priya: { x: 1.4, z: -10.3, turn: PI - 0.2, do: 'hold', racket: true, grim: true, look: [1.2, 1.5, -12.3] },
        sen: { x: -0.9, z: -9.6, turn: PI - 1.1, do: 'pockets', look: 'priya' },
      },
      ['sen', 'priya'],
      { crowd: 0.1 },
    );
    await tell(
      'NAIR, P. stands on the list, three names under yours. She has her back to you. Both of us, all the way, she used to say. Here you both are.',
    );
    await tell('She still has a knee. She has never forgiven you for it.', 'priya');
  } else {
    await court({ sen: { x: -0.6, z: -9.6, turn: PI - 0.4, do: 'pockets', look: [0.2, 1.5, -12.3] } }, 'sen', {
      crowd: 0.1,
    });
    await tell(
      'There is no NAIR on the list. You read it twice. In her place stands DAHL, I., and behind it, in brackets: reserve.',
    );
  }
  await tell(
    'Then the bowl. Sixteen pieces of paper, folded into four. "Arai," reads the woman. She puts in her hand again. "Weber."',
    null,
  );
  await court(
    {
      hill: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'cheer', look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'hill' },
    },
    ['sen', 'hill'],
    { crowd: 0.1 },
  );
  await say(
    'hill',
    w.record.some(r => r.id === 'hill' && r.ch === 3)
      ? 'AGAIN! Good. I was not finished. I have made a list.'
      : 'Me! Me! I have been waiting for that since I was FIFTEEN!',
    'hill',
  );
  note(
    'The draw',
    'Every evening a new one, out of a glass bowl. First: Lukas Weber, who has a photo of you over his bed.',
  );
  await evening('The corridor under the hall. Everybody in it is pretending not to listen to everybody else.');
}
// ---- the evenings between the matches
async function rintable() {
  await open(
    'corridor',
    {
      rin: spot('corridor', 'desk', { do: 'study', look: 'coat' }),
      coat: { x: 0.25, z: -2.75, turn: -2.1, do: 'hold', racket: true, look: 'rin' },
    },
    {},
    CAM.corridor.desk,
  );
  await tell(
    'Rin has a table in the corridor, her pliers, and a queue. She strings for half of the draw. She treats all of them equally, which none of them is used to.~',
  );
  if (w.railcoat)
    (await say('rin', 'That coat looked better on the railway.', 'rin'),
      await say('coat', 'Do you want it back?'),
      await say('rin', 'Did I say that?', 'rin'));
  else await say('rin', 'You. The old wood. How much this time?', 'rin');
  const v = await pick(
    [
      ['Tighter. Twenty-six.', 'It is the selection.', 0],
      ['What would you do?', 'Nobody in this queue has asked her that.', 1],
    ],
    ['coat', 'rin'],
  );
  if (v) {
    await tell('She puts down the pliers.', 'rin');
    await say(
      'rin',
      'I would go down two. You will hate it for a day. Then you will notice that you have time.',
      'rin',
    );
    w.loose = true;
    learn('control', 0.5);
    near();
  } else {
    await say('rin', 'It is your racket.', 'rin');
    await tell(
      'She does it at twenty-four. She tells you so when she gives it back. "I am telling you now," she says, "so that you do not find out on Saturday."',
      'rin',
    );
    learn('smash', 0.4);
    like('rin', 1);
  }
  await tell(
    `She presses the end of the handle with her thumb. ${w.fate.grip === 'open' ? 'Over the hollow there is a line in the wood.' : 'Next to her tape there is a line in the wood.'} It is as long as a fingernail, and thinner than a hair.`,
    'rin',
  );
  await say('coat', 'Will it hold?');
  await say('rin', 'Until it matters. Take another one. I have eleven here that belong to people with the flu.', 'rin');
  await say('coat', 'No.');
  await say('rin', 'No. They all say that. Next.', 'rin');
  note(
    'Rin',
    w.loose
      ? 'You asked her what she would do. She went down two. And there is a line in the wood of the handle.'
      : 'She told you at once that she had not strung it as you wanted. And there is a line in the wood of the handle.',
  );
}
async function chairtalk() {
  const c = chair();
  if (c === 'ines') {
    await open(
      'hotel',
      {
        ines: spot('hotel', 'bed2', { do: 'talk', look: 'coat' }),
        coat: spot('hotel', 'bed', { do: 'lap', look: 'ines' }),
      },
      { night: true },
      CAM.hotel.wide,
    );
    await say('ines', 'I am going to give you the bad card. I am telling you now. Ready?', 'ines');
    await tell('You get the bad card. You were looking at her hands. She did it with her eyes.', CAM.hotel.wide);
    await say(
      'ines',
      'Zhou does not look at your arm. She looks at your feet. So lie with your feet. Go one step the wrong way, a small one, and mean it.',
      'ines',
    );
    if (w.knack.hold) w.knack.hold.k = Math.min(1, w.knack.hold.k + 0.15);
    learn('control', 0.4);
  } else if (c === 'kessler') {
    await court(
      {
        kessler: { x: 0.9, z: -9.5, turn: -PI / 2, do: 'behind', look: 'sen' },
        sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'worn', racket: true, look: 'kessler' },
      },
      ['sen', 'kessler'],
      EMPTY,
    );
    await say(
      'kessler',
      'You wait well now. Until about the eighth point. Then you stop. I have written down the eighth point for two months.',
      'kessler',
    );
    await say('sen', 'What do I do?');
    await say('kessler', 'You want to have it over with. That is not the same thing as wanting to win.', 'kessler');
    await tell(
      'He throws them up himself, forty of them, by hand, in his good jacket. He does not say "well done". At the fortieth he looks at his watch, and throws one more.',
      ['sen', 'kessler'],
    );
    if (w.knack.load) w.knack.load.k = Math.min(1, w.knack.load.k + 0.15);
    learn('smash', 0.4);
  } else {
    await open(
      'locker',
      {
        tomas: spot('locker', 'right', { do: 'lap', look: 'coat' }),
        coat: spot('locker', 'left', { do: 'lap', racket: true, look: 'tomas' }),
      },
      { white: true },
      CAM.locker.bench,
    );
    await tell('He is putting ice on his good knee, so that it stays the good one.~');
    await say(
      'tomas',
      'She has seen you run in behind it. All of them have, by now. So do not run in. Three times, four times. Let her get used to it. And then run.',
      'tomas',
    );
    await tell(
      'He has the photo of the two children in the lid of his bag. He looks at it while he talks, as one looks at a clock.',
      CAM.locker.bench,
    );
    if (w.knack.rush) w.knack.rush.k = Math.min(1, w.knack.rush.k + 0.15);
    learn('footwork', 0.4);
  }
  await say(
    c,
    {
      ines: 'Who is coming for you on Saturday?',
      kessler: 'Is somebody coming to fetch you on Saturday?',
      tomas: 'Have you got somebody out there on Saturday?',
    }[c],
    c,
  );
  await say(there(), 'My mother. She waits outside.');
  await say(c, { ines: 'In THAT?', kessler: 'It is eleven degrees below.', tomas: 'Outside is also coming.' }[c], c);
  note(
    FOES[c]?.full ?? 'Kessler',
    {
      ines: 'She looks at your feet. So lie with your feet.',
      kessler: 'You wait well until the eighth point. Then you want to have it over with.',
      tomas: 'Let her get used to it. And then run in.',
    }[c],
  );
}
const there = () => (chair() === 'kessler' ? 'sen' : 'coat');
async function nicolate() {
  await court(
    {
      nico: { x: 0.8, z: -9.5, turn: -PI / 2, do: 'shoulder', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: PI / 2, do: 'hold', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    EMPTY,
  );
  if (w.gift) (await say('sen', 'With that wrist?'), await say('nico', 'It is better at night.~', 'nico'));
  await say('nico', 'To eleven. Nobody is watching. I find that I like that.', 'nico');
  const r = await play('nico', 'open', { kind: 'national', target: 11, lamp: { r: 13 }, soft: 0.4 });
  await face('nico', { do: 'worn' }, { do: 'worn', racket: true }, ['sen', 'nico'], EMPTY);
  await tell(score(r));
  await closer('nico', ['sen', 'nico']);
  await say(
    'nico',
    r.won
      ? 'Good. Do that to her, and I will have to look at you every morning at six.'
      : 'You are nearly there. It is a horrible place. I was in it for years.',
    'nico',
  );
  await remark('nico');
  await face('nico', { do: 'idle', racket: false }, { do: 'give', racket: false }, 'nico', {
    ...EMPTY,
    hold: { offered: 'nico' },
  });
  await tell(
    'He holds out his hand for the old racket. He turns it over once. His thumb goes to the M, and stays away from the place next to it.',
    'nico',
  );
  await say(
    'nico',
    'He cut that himself. He told me that he was twenty-four, and that nobody could tell him anything.',
    'nico',
  );
  await say('sen', 'And now?');
  await say('nico', 'Now he coughs, and nobody can tell him anything.', 'nico');
  like('nico', 1);
  learn('timing', 0.3);
  note('Nico', `You played him in the empty hall, ${score(r)} His father has a cough that does not go away.`);
}
async function eights() {
  await court(
    {
      mei: { x: 1, z: -8.8, turn: -0.2, do: 'hold', racket: true, look: [0.6, 1.2, -4] },
      sen: { x: -1.6, z: -10.2, turn: 1.1, do: 'pockets', look: 'mei' },
    },
    ['sen', 'mei'],
    EMPTY,
  );
  await tell(
    'Mei Lin Zhou has the hall to herself. She has set the old scoreboard by hand, to eight all. She plays three points against a boy from the club, and sets it back to eight all.',
  );
  move('mei', { look: 'sen', turn: -1.5 });
  await say('mei', 'Everybody can play the first eight.', 'mei');
  const v = await pick(
    [
      ['Play them with me.', 'From eight all.', 1],
      ['(Watch.)', 'She does not mind. That is the worrying part.', 0],
    ],
    ['sen', 'mei'],
  );
  if (v) {
    const r = await play('mei', 'open', {
      kind: 'national',
      target: 11,
      from: [8, 8],
      skipped: [8, 11],
      lamp: { r: 13 },
      soft: 0.6,
    });
    await face('mei', { do: 'worn' }, { do: 'hold', racket: true }, ['sen', 'mei'], EMPTY);
    await say(
      'mei',
      r.won
        ? 'Good. Now I know what you do when it matters. Thank you.'
        : 'You went home at nine. In your head. Did you notice?',
      'mei',
    );
    learn('timing', 0.5);
  } else {
    await tell(
      'She plays it eleven times. She wins it eleven times, and not once in the same way. In the end you notice what is the same: she never looks at the score.',
      ['sen', 'mei'],
    );
    learn('control', 0.3);
  }
  note('Mei Lin Zhou', 'She practises from eight all. "Everybody can play the first eight."');
}
async function bed() {
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'lap', look: [0.9, 1.3, -3] }) },
    { night: true, snow: true },
    CAM.hotel.window,
  );
  await tell(
    'A bed, a lamp, and the snow coming down past the ninth floor without a sound. You sleep like something that has been switched off.',
  );
  w.tired = 0;
  learn('stamina', 0.2);
  note('Sleep', 'Ten hours. Your legs have forgiven you.');
}
const LIST = [
  {
    id: 'n3rin',
    t: 'Rin, in the corridor',
    s: 'She has brought her machine. There is a queue.',
    go: rintable,
    must: () => w.week === 5,
    edge: 'In the corridor somebody pulls a string, listens to it, and lets it go.',
    passed: 'one note, in a corridor',
  },
  {
    id: 'n3chair',
    get t() {
      return { ines: 'Cards with Ines', kessler: 'Kessler has asked for you', tomas: 'Tomas, in the changing room' }[
        chair()
      ];
    },
    get s() {
      return {
        ines: 'She has brought her own pack.',
        kessler: 'He has put the lights on himself.',
        tomas: 'He has something to say about Saturday, and some ice.',
      }[chair()];
    },
    go: chairtalk,
    edge: 'The chair behind your court is still standing there. Somebody has left a bottle of water next to it.',
    passed: 'an empty chair, and a bottle of water',
  },
  {
    id: 'n3nico',
    t: 'Nico, late',
    s: 'He is in the empty hall. He says that he is only counting the lamps.',
    go: nicolate,
    edge: 'Far away in the building somebody is playing against a wall, very evenly.',
    passed: 'somebody even, playing against a wall',
  },
  {
    id: 'n3mei',
    t: 'The light in the hall',
    s: 'Somebody is still in there.',
    go: eights,
    edge: 'On your way up you pass the door of the hall. The scoreboard says eight all. It said eight all before.',
    passed: 'a scoreboard that always says eight all',
  },
  { id: 'n3bed', again: true, t: 'Go to bed', s: 'It would be the sensible thing.', go: bed },
];
const evening = words =>
  free({
    slots: 1,
    list: LIST,
    cam: CAM.corridor.wide,
    scene: async () => {
      await open(
        'corridor',
        { coat: spot('corridor', 'far', { z: -3, x: -0.2, do: 'pockets', look: [0, 1.4, 3] }) },
        { night: true },
        CAM.corridor.wide,
      );
      return words;
    },
  });

// ---- and if you lose
async function back(round) {
  const had = (w.back = (w.back ?? 0) + 1);
  if (trust() && !w.gift && round < 3) {
    w.gift = true;
    await open(
      'corridor',
      {
        steward: spot('corridor', 'desk', { do: 'study', look: 'nico' }),
        nico: { x: -0.05, z: -2.65, turn: -2.4, do: 'hips', look: 'steward' },
        coat: { x: 0.85, z: -2.75, turn: -1.4, do: 'worn', look: 'nico' },
      },
      {},
      CAM.corridor.desk,
    );
    await tell("Six o'clock, at the desk with the bowl on it. Nico is standing in front of the woman with the list.");
    await say('nico', 'My wrist hurts.', CAM.corridor.desk);
    await tell(
      'Nobody has ever heard him say that. The woman has a pen in her hand, and does not know what to do with it. "Which one?" she says.',
      'steward',
    );
    await say('nico', 'Which one do you need?~', CAM.corridor.desk);
    move('nico', { turn: 1.4, do: 'idle', look: 'coat' });
    await say('coat', 'There is nothing wrong with your wrist.');
    await say(
      'nico',
      'I am in the team already. On Saturday somebody plays Zhou for the place. It should be somebody who needs it.',
      'nico',
    );
    await say('coat', 'You said that it hurts. Out loud.');
    await say(
      'nico',
      w.truth.bag === 'now'
        ? 'You gave me a bag back once. I have been carrying it for five years.'
        : 'You told me once what I had not turned round to see. Nobody else would have.',
      'nico',
    );
    await tell(
      'He takes a pencil, writes ARAI on a piece of paper, folds it into four, with sharp edges, and drops it into the bowl himself.',
      'nico',
    );
    like('nico', 2);
    note(
      'Nico',
      'You were out. He said that his wrist hurt, and put your name into the bowl. It is the first lie that anybody has heard from him.',
    );
    return;
  }
  if (round === 3) {
    await open(
      'corridor',
      {
        dmitri: spot('corridor', 'nico', { do: 'head', look: [0.5, 0.2, 0.4] }),
        coat: spot('corridor', 'me', { do: 'lap', look: 'dmitri' }),
      },
      { night: true },
      CAM.corridor.wide,
    );
    await tell(
      'At nine in the evening somebody knocks on your door and asks you to come down. Dmitri Orlov is sitting in the corridor, still in his shirt from the match. He is grey.',
    );
    await say('dmitri', "Thirty-nine and a half. Since five o'clock.", 'dmitri');
    await say('coat', 'You won.');
    await say(
      'dmitri',
      'Yes. It is my sixth selection. Every year they say: next year. This year I was there. For four hours.',
      'dmitri',
    );
    await tell(
      'He gives you something. It is the piece of paper with his name on it, out of the bowl. He has kept it for you, because otherwise you would not believe him.',
      ['coat', 'dmitri'],
    );
    await say('dmitri', 'Do not hurry against her. That is all. It is the only thing I know.', 'dmitri');
    note(
      'Dmitri Orlov',
      "He beat you. Then the flu beat him. You are in the final on another man's ticket, and he brought it to you himself.",
    );
    return;
  }
  await open(
    'corridor',
    {
      coat: spot('corridor', 'me', { do: 'head', look: [-0.6, 0.1, 0.2] }),
      [chair()]: spot('corridor', 'standnico', { do: 'cross', look: 'coat' }),
      steward: { x: 0.05, z: -2.2, turn: -0.3, do: 'study', look: [-0.2, 1, -1.6] },
    },
    {},
    CAM.corridor.wide,
  );
  await tell(
    had > 1
      ? 'You are out for the second time in one week. At six the woman comes with her list. Three more have the flu. By now it has won more matches here than anybody.~'
      : 'You are out. You sit there until six, with your shoes on. Then the woman comes with her list. Half of the draw has the flu. Three names come out of the bowl, and three that were out go in again.',
  );
  await tell('"Arai," she reads.', 'steward');
  await say(
    chair(),
    {
      ines: 'It is the back door. Wipe your feet and go in.',
      kessler: 'You did not earn that. See to it that nobody remembers.',
      tomas: 'Take it. I have waited eleven years for somebody to get the flu.',
    }[chair()],
    chair(),
  );
  note(
    'The bowl',
    'You lost, and half of the draw has the flu. Your name went back in. It is not a nice way in, but it is in.',
  );
}

async function tuesday() {
  await day(
    1,
    'Tuesday',
    'The first round. To twenty-one. There are ninety people in a hall for three thousand, and most of them have a cough.',
  );
  await face('hill', {}, { do: 'study', racket: false }, 'hill', { hold: { photo: 'hill' } });
  await tell(
    'He really has it with him. It is in a plastic cover. You are fourteen in it, and about to win the last point against Hillcrest.',
  );
  await say(
    'hill',
    'Five years I looked at it, and thought: he is so sure. And last month I saw it. You are not even looking at me. You are looking at the door.',
    'hill',
  );
  await say('sen', 'Why do you still have it?');
  await say('hill', 'Because it is the only one where you are standing still.', 'hill');
  const c = chair();
  const r = await play('hill', 'cup', {
    kind: 'national',
    target: 21,
    crowd: 0.3,
    soft: 0.3,
    skipped: [17, 21],
    eye: beats([
      [([a, b]) => b >= 4 && b > a, 'He goes where you are going to be. He has had you on his wall for five years.'],
      [
        used,
        [
          c,
          {
            ines: 'THAT is not in his photo.',
            kessler: 'Better. You waited.',
            tomas: 'And there you are, behind it. Good boy.',
          }[c],
        ],
      ],
      [
        high(11),
        [
          c,
          {
            ines: 'He knows everything you did until last summer. So do something from this winter.',
            kessler: 'He has learned you by heart. Then do not recite.',
            tomas: 'He has studied you. Lovely. Be somebody else for ten points.',
          }[c],
        ],
      ],
      [([a, b], won) => won && a === 15, 'You win the point, and you do not look at the door. He notices.'],
    ]),
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.6, r.won);
  await face('hill', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'cheer', racket: true }, [
    'sen',
    'hill',
  ]);
  await tell(score(r));
  if (r.won)
    (await say(
      'hill',
      'Eighteen things. I knew eighteen things that you were going to do, and you did nineteen.',
      'hill',
    ),
      await tell(
        'He gives you the photo. "I do not need it any more," he says. "Next time I want you with your eyes on me."',
        ['sen', 'hill'],
      ));
  else
    (await say('hill', 'I beat you. I BEAT you. And I do not know what to put over my bed now.', 'hill'),
      move('hill', { do: 'give', racket: false }),
      await tell('He looks at the photo for a while. Then he holds it out to you, a little lost.', ['sen', 'hill']));
  w.photo = true;
  note(
    'Lukas Weber',
    `The first round, ${score(r)} He gave you the photo. In it you are fourteen, and you are looking at the door.`,
  );
  if (!r.won) (beaten('Lukas Weber'), await back(1));
  await evening(
    'It is still snowing. There are lemons in a box next to the glass bowl. People are coughing into their sleeves.',
  );
}

async function wednesday() {
  const p = w.fate.knee === 'spoke';
  await day(
    2,
    'Wednesday',
    p
      ? 'Eight names were in the bowl. "Arai," she read, and then "Nair", and somebody behind you put down a cup.'
      : 'Eight names were in the bowl. "Arai," she read, and then "Dahl".',
  );
  const r = p ? await priya() : await ingrid();
  if (!r.won) {
    const before = !!w.gift;
    beaten(p ? 'Priya Nair' : 'Ingrid Dahl');
    await back(2);
    w.fourth3 = !before && w.gift ? (p ? 'priya' : 'salt') : 'flu'; // whoever beat him goes on, unless it is she who has the flu
  }
  await evening('Four names are left. The corridor has become very wide.');
}
// She says the score. She says nothing else, the whole match long.
async function priya() {
  await face('priya', { do: 'hold' }, { do: 'hold', racket: true, grim: true, look: [0.1, 1.2, -6] }, ['sen', 'priya']);
  await tell(
    'She stands at the net and looks at your left shoulder. Rule one is to look them in the eye. She has never broken a rule in her life, except this one.',
  );
  await say('sen', 'Priya.');
  await say('priya', 'Love all.', 'priya');
  let left = false;
  const extra = {};
  const r = await play('priya', 'cup', {
    kind: 'national',
    target: 21,
    crowd: 0.35,
    soft: 0.2,
    skipped: [17, 21],
    said: { mine: [], theirs: [] },
    eye: (s, won) => priyas(s, won) ?? (!won && s[1] % 3 === 0 ? ['priya', `${Cap(num(s[1]))}, ${num(s[0])}.`] : null),
    half: async s => {
      const c = chair();
      await court(
        {
          sen: { x: -0.7, z: -9.5, turn: PI / 2, do: 'worn', racket: true, look: c },
          [c]: { x: 0.8, z: -9.5, turn: -PI / 2, do: c === 'kessler' ? 'behind' : 'talk', look: 'sen' },
        },
        ['sen', c],
      );
      await say(
        c,
        {
          ines: 'You have seen it. She does not bend for the short one on her left. I am only saying what everybody can see.',
          kessler:
            'The left knee. Four times she has let one drop in front of it. You have not played there since. Why not?',
          tomas: 'Her left one. It is like mine. Short, and low, and to the left, and she is finished.',
        }[c],
        c,
      );
      const v = await pick(
        [
          ['(Play to the left.)', `It is ${s[0]}-${s[1]}, and it is allowed.`, 1],
          ['Not there.', 'You know what is in there.', 0],
        ],
        ['sen', c],
      );
      left = !!v;
      if (left) for (const k of ['smash', 'timing']) w.stats[k] += extra[k] = Math.min(0.6, 8 - w.stats[k]);
      else
        await say(
          c,
          {
            ines: 'All right. It is your funeral. I will bring the flowers.',
            kessler: 'I see.',
            tomas: 'No. I would not, either. That is why I am where I am.',
          }[c],
          c,
        );
    },
  });
  for (const k of Object.keys(extra)) w.stats[k] -= extra[k];
  sfx.crowd(r.won ? 'won' : 'lost', 0.6, r.won);
  await face('priya', { do: r.won ? 'worn' : 'tired' }, { do: 'worn', racket: true, grim: true }, ['sen', 'priya']);
  await tell(score(r));
  shaking('priya');
  await tell('She holds out her hand, as one does.');
  if (left) {
    await tell(
      r.won
        ? 'She has bent for all of them. Every short one on the left, until she could not get up without her racket. Now she looks at you. It is the first time since the spring of last year, and you would give the match back not to have seen it.'
        : 'She has bent for all of them, every short one on the left, and she has got them back. Now she looks at you. It is the first time since the spring of last year. You had wished for it for so long.',
      'priya',
    );
    like('priya', -1);
  } else {
    await tell(
      'You have not played one short one to her left. She knows. She counts everything that does not touch the floor. She holds your hand for a second longer than the rules say, and tells your shoulder the score.',
      'priya',
    );
    await say(
      'priya',
      r.won ? `${Cap(num(r.score[0]))}, ${num(r.score[1])}.` : `${Cap(num(r.score[1]))}, ${num(r.score[0])}.`,
      'priya',
    );
    like('priya', 1);
  }
  w.left3 = left;
  note(
    'Priya',
    `${r.won ? 'You beat her' : 'She beat you'}, ${score(r)} ${left ? 'You played to the knee. She looked you in the eye.' : 'You did not play to the knee. She said the score, and nothing else.'}`,
  );
  return r;
}
const priyas = beats([
  [([a, b]) => a + b === 5, 'She lets a short one drop, on her left. She does not even look at it.'],
  [([a], won) => won && a === 14, 'Both of us, all the way. You can hear her say it. She is not saying it.'],
  [
    ([a, b]) => Math.max(a, b) === 18,
    'The hall has begun to clap for her. She does not hear it. She has never heard it.',
  ],
]);
async function ingrid() {
  const c = chair();
  await face('salt', {}, { do: 'hold', racket: true }, ['sen', 'salt']);
  await say(
    'salt',
    "I was the first reserve. Somebody's knee has given me this place. I have written to her. She has not answered.",
    'salt',
  );
  await say('sen', 'She would have beaten you.');
  await say(
    'salt',
    'I know. We have a new film of you. Do you want to know which one? The state semi-final. You are not in the picture. You are at the side. She wins the point on the floor, and everybody jumps, and you do not.',
    'salt',
  );
  await court(
    {
      sen: { x: -0.4, z: -8.8, turn: PI, do: 'hold', racket: true, look: 'priya' },
      priya: { x: 0.6, z: -11.2, turn: -0.4, do: 'study', grim: true, look: [0.4, 1, -10.6] },
    },
    ['sen', 'priya'],
  );
  await tell(
    'She is sitting up there, no, she is standing: at the end of the first row, with a stick over the back of the seat and a folder in her hand. Next to her Nico puts down two cups. She is not looking at you. She is writing.',
  );
  const r = await play('salt', 'cup', {
    kind: 'national',
    target: 21,
    crowd: 0.35,
    soft: level('salt', 6.7),
    corner: 0.3,
    skipped: [17, 21],
    said: {
      mine: [
        'Left.',
        'And left.',
        'It is still nothing personal.',
        'We have eleven minutes of you now, and one of them is very quiet.',
        'Left again.',
        'She is writing that down, too.',
      ],
      theirs: ['Since when?', 'That was not in the film.', 'Hm.', 'Fine. Then right.', 'Who ARE you, this year?'],
    },
    half: async s => {
      await court(
        {
          sen: { x: -0.5, z: -9, turn: PI - 0.5, do: 'worn', racket: true, look: 'priya' },
          priya: { x: 0.6, z: -10.9, turn: -0.5, do: 'study', grim: true, look: 'sen' },
        },
        ['sen', 'priya'],
      );
      await tell(
        `${Cap(num(s[0]))}-${num(s[1])}. Two minutes. She is six steps away. It is the shortest way that you have had to her for a year.`,
      );
      const v = await pick(
        [
          ['I saw it slide. I knew.', 'You have never said it.', 'now'],
          ['(Drink. Go back.)', 'There is a match.', 'after'],
        ],
        ['sen', 'priya'],
      );
      reckon('3priya', v);
      if (v === 'now') {
        await say('sen', 'I saw it slide. In the warm-up. She asked me, and I said that you were fine. I knew.');
        await rest(1000);
        await tell(
          'She nods, once, as one nods at a score that has been called correctly. Then she turns the page, and writes the date on the new one.',
          'priya',
        );
      } else await tell('When you look up from the bottle she has turned the page.', 'priya');
    },
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.6, r.won);
  await face('salt', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'hold', racket: true }, ['sen', 'salt']);
  await tell(score(r));
  await say(
    'salt',
    r.won
      ? 'Take the place, then. I was only keeping it warm for somebody.'
      : 'It was left. In the end it is always left. I will write to her again.',
    'salt',
  );
  await tell('The end of the first row is empty. On the seat lies a pencil. It has been sharpened at both ends.', null);
  note(
    'Priya',
    w.truth['3priya'] === 'now'
      ? 'She was there, with a stick and a folder. You told her that you knew. She nodded, and wrote down the date.'
      : 'She was there, with a stick and a folder, and Nico brought her a coffee. She has begun to write about you.',
  );
  note('Ingrid Dahl', `${r.won ? 'You beat her' : 'You lost to her'}, ${score(r)} She had Priya's place in the draw.`);
  return r;
}

async function thursday() {
  const other = { priya: 'Nair', salt: 'Dahl' }[w.fourth3] ?? (w.gift ? 'Stone' : 'Vale');
  await day(
    3,
    'Thursday',
    `Four names. "Arai," she read. "Orlov." The other two were ${other} and Zhou.${w.fourth3 === 'flu' ? ` ${w.fate.knee === 'spoke' ? 'Nair' : 'Dahl'} is in bed, with a temperature. You are standing in her place, and everybody can count.` : ' Everybody knew what that would look like.'}`,
  );
  const c = chair();
  await face('dmitri', {}, { do: 'hold', racket: true }, ['sen', 'dmitri']);
  if (w.left3 !== undefined && !w.fourth3)
    await tell(
      w.left3
        ? 'Priya is sitting in the second row, with ice on her left knee. When Dmitri comes in, she claps for him. She does it for you to see.'
        : 'Priya is sitting in the second row. When you come in, she does not clap. She moves her bag off the seat next to her, so that she can see better.',
    );
  await say(
    'dmitri',
    'It is my sixth selection. I am always second. Afterwards they come and say: next year.',
    'dmitri',
  );
  await say('sen', 'And then?');
  await say('dmitri', 'Then it is next year.', 'dmitri');
  const r = await play('dmitri', 'cup', {
    kind: 'national',
    target: 21,
    crowd: 0.45,
    soft: 0.3,
    skipped: [18, 21],
    eye: beats([
      [([, b], won) => !won && b === 3, 'He has not hit one winner. He has three points. You gave him all of them.'],
      [
        used,
        [
          c,
          {
            ines: 'Oh, he did not like that. He had the kettle on.',
            kessler: 'Yes. When it is ripe. Not before.',
            tomas: 'Now he has to think. He came here not to have to.',
          }[c],
        ],
      ],
      [
        high(11),
        [
          c,
          {
            ines: 'He is not playing you. He is waiting for you. There is a difference. Make it nice and long, and then be rude.',
            kessler: 'You are in a hurry again. Where do you have to be?',
            tomas: 'He waits. So wait longer. It is boring. That is the whole secret of my career.',
          }[c],
        ],
      ],
      [
        ([, b], won) => !won && b === 14,
        "A rally of fifty-three. You lose it by a finger's breadth. He looks sorry for you.",
      ],
    ]),
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.7, r.won);
  await face('dmitri', { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'worn' : 'hold', racket: true }, [
    'sen',
    'dmitri',
  ]);
  await tell(score(r));
  if (r.won) {
    await say('dmitri', 'Seven, then.', 'dmitri');
    await tell(
      'Two men in jackets are already on their way to him. You can see their mouths. Next year, they are saying. He nods, very politely, at both words.',
      ['sen', 'dmitri'],
    );
    like('dmitri', 1);
    note('Dmitri Orlov', `The semi-final, ${score(r)} He is second again. "Seven, then."`);
  } else {
    await say('dmitri', 'Thank you. You were better. But you had an appointment.', 'dmitri');
    beaten('Dmitri Orlov');
    await back(3);
  }
  await court(
    {
      mei: { x: 0.9, z: -9.4, turn: -PI / 2, do: 'cross', look: 'sen' },
      sen: { x: -0.9, z: -9.4, turn: PI / 2, do: 'worn', racket: true, look: 'mei' },
    },
    ['sen', 'mei'],
    { crowd: -1, night: true },
  );
  await tell(
    other === 'Nair'
      ? 'On the other court Mei Lin Zhou has beaten Priya. She played to the left knee, because that is where the points were, and she has not thought about it since. She is standing at the net as if she were waiting for a lift.'
      : other !== 'Vale'
        ? `On the other court Mei Lin Zhou has beaten ${other === 'Dahl' ? 'Ingrid Dahl' : 'Elias Stone'} in twenty-two minutes. She is not wet. She is standing at the net as if she were waiting for a lift.`
        : 'On the other court Mei Lin Zhou has beaten Nico, 21-19. He has shaken her hand, and folded his shirt. She is standing at the net as if she were waiting for a lift.',
  );
  await say(
    'mei',
    met('mei')
      ? 'So it is you. I once drove two hours to find out if you were a waste of fuel. On Saturday I will know.'
      : 'So it is you. The one with the wooden racket. I have watched you all autumn. I had hoped for you.',
    'mei',
  );
  await say('sen', 'When?');
  await say('mei', 'Ten. Finals always begin at ten. Did nobody ever tell you that?', 'mei');
  note('Saturday', "Ten o'clock. Mei Lin Zhou, for the last place in the national team.");
}

// ================================================================ week five: the last three points
// ---- Friday. She has her coat on
async function friday() {
  await day(0, 'Friday', 'No match today. It has snowed for five days, and it is not doing it for fun any more.');
  await open(
    'corridor',
    { coat: spot('corridor', 'phone', { do: 'phone', look: [-1.2, 1.4, -3.6] }) },
    {},
    CAM.corridor.desk,
  );
  sound.phone();
  await tell('Four in the afternoon. Your telephone. It is the home.');
  await say(
    'nurse',
    'Your mother is not picking up, so I thought I would try you. It is nothing. It is only that she has had her coat on since lunch.',
    null,
  );
  await say('coat', 'Why?');
  await say(
    'nurse',
    'She says that the bus for the final goes at six, and that the girl is waiting. She is quite sure. What shall I tell her?',
    null,
  );
  const v = await pick(
    [
      ['"There is no bus."', 'Somebody has to tell her that. Every time.', 'now'],
      ['"It goes tomorrow."', 'Then she will sleep.', 'after'],
      w.fate.grip === 'open' && [
        '"Give her to me."',
        w.tried8 ? 'You were one second away from it, once.' : 'You have something in your wallet that she wrote.',
        'ask',
      ],
    ],
    CAM.corridor.desk,
  );
  w.bus = v;
  if (v === 'ask') {
    await tell('Steps. A door. Somebody breathes, close to the receiver, upright.', 'coat');
    await say('coat', 'Coach. It is Sen. Ten past eight. Somebody rang the hall. You wrote it down.');
    await rest(1300);
    await say('coach', 'Not now.', null);
    await say('coach', 'She is warming up.', null);
    sound.clunk();
    await tell('She has hung up. She has done it quietly, so as not to disturb somebody.', 'coat', { near: 0.85 });
    reckon('3note', 'now');
    note('Coach', 'You asked her about ten past eight, on the telephone. "Not now. She is warming up."');
  } else if (v === 'now') {
    await say('nurse', 'I will tell her.', null);
    await tell(
      'You hear her walk away, and a door. After a while she comes back. "She took it very well," she says. "She asked who is going to tell the girl."',
      'coat',
    );
    reckon('3bus', 'now');
    if (w.fate.grip === 'open') reckon('3note', 'after');
    note(
      'Coach',
      'She has had her coat on since lunch, for a bus to a final. You had them tell her that there is no bus. "Then who is going to tell the girl?"',
    );
  } else {
    await say('nurse', 'That is a good idea. That is kind.', null);
    await tell(
      'You hear her call it across the room. "Tomorrow, Ruth! It goes tomorrow!" And a voice that you know, very clear: "Early?"',
      'coat',
    );
    await tell('"Early," says the nurse.', 'coat');
    reckon('3bus', 'after');
    if (w.fate.grip === 'open') reckon('3note', 'after');
    note(
      'Coach',
      'She has had her coat on since lunch, for a bus to a final. You had them tell her that it goes tomorrow. "Early?" she asked.',
    );
  }
  await evening(
    'The snow has closed the airport, and one of the two railway lines. In here somebody has turned the heating up.',
  );
  await open(
    'hotel',
    { coat: spot('hotel', 'window', { do: 'phone', look: [1, 1.3, -4] }) },
    { night: true, snow: true },
    CAM.hotel.window,
  );
  if (w.fate.car === 'walk') {
    await say('dad', 'She is standing next to me. She says that she will be outside.', null);
    await say('coat', 'Is she saying that, or are you?', ATWINDOW);
    await say('dad', 'She has put a blanket in the car. And a shovel. That is how she says it.', null);
  } else if (w.fate.car === 'on') {
    await say('mum', 'We leave at six. I will be outside at nine.', null);
    await say('coat', 'It is snowing.', ATWINDOW);
    await say('mum', 'I have a windscreen.~', null);
  } else {
    await say('mum', 'Have you eaten?', null);
    await say('coat', 'Yes. You do not have to come. The roads are bad.', ATWINDOW);
    await say('mum', 'I will be outside.', null);
    await tell(
      'She has said it before every match since you were fourteen. You have never been so glad of it.',
      ATWINDOW,
    );
  }
  if (w.truth['3home'])
    await tell(
      w.truth['3home'] === 'now'
        ? 'Behind her Dad calls out that you are in the book for Sunday. In ink.'
        : 'Behind her Dad calls out that you are still in the book in pencil, and that he has sharpened it.',
      ATWINDOW,
    );
  note('Mum', 'She will be outside. In this.');
}
// ---- The night before
async function before() {
  await day(
    1,
    'The night before',
    'Twenty to eleven. A room with two beds, on the ninth floor. Jo has taken the one by the window, because of the light.',
  );
  await open(
    'hotel',
    { coat: spot('hotel', 'bed', { do: 'lap', look: 'jo' }), jo: spot('hotel', 'bed2', { do: 'talk', look: 'coat' }) },
    { night: true, snow: true },
    CAM.hotel.wide,
  );
  await say('jo', 'I have a title. "The Boy Who Looked at the Door." No? "Elbow."', 'jo');
  await say('coat', 'Go to sleep.');
  await say('jo', '"Go to Sleep." It is a bit slow, but the French will like it.~', 'jo');
  move('coat', { do: 'give' });
  hold('phone', 'coat');
  await say('coat', 'Take my telephone. If I have it, I look at it.');
  await say('jo', 'And if it rings?', 'jo');
  const v = await pick(
    [
      ['"Wake me. Whatever it is."', 'You would play tired. But you would know.', 'now'],
      ['"Not until it is over."', 'You would sleep. She would have to carry it alone until the last point.', 'after'],
    ],
    CAM.hotel.wide,
  );
  w.order = v;
  if (w.wish && w.wish !== v)
    await say(
      'jo',
      v === 'now' ? 'When we were fourteen you said: after the match.' : 'When we were fourteen you said: now. Always.',
      'jo',
    );
  else await say('jo', v === 'now' ? 'Whatever it is.' : 'Okay.', 'jo');
  if (w.wish && w.wish !== v) await say('coat', 'I was fourteen.');
  await tell(
    'You shake hands on it, because that is funny. She puts the telephone into the pocket of her pyjamas, and buttons it.',
    CAM.hotel.wide,
  );
  ui.hush();
  await ui.curtain(true);
  sound.score(null);
  await rest(1200);
  sound.buzz();
  await rest(1500);
  sound.buzz();
  await rest(900);
  await open(
    'hotel',
    {
      jo: spot('hotel', 'window', { do: 'phone', look: [1, 1.3, -4] }),
      coat: spot('hotel', 'bed', { do: 'lap', look: 'jo' }),
    },
    { night: true, snow: true, lamp: null, score: null },
    CAM.hotel.window,
  );
  await tell(
    'You wake up, and you do not know why. The clock beside the bed says twenty to two. Jo is standing at the window with a telephone at her ear. It is yours.',
  );
  await tell(
    'She is not talking. She is listening. Then she says "Yes," and "Yes, I will," and takes it down.',
    ATWINDOW,
  );
  move('jo', { do: 'idle' });
  const q = await pick(
    [
      [
        '"Who was that?"',
        w.order === 'now' ? 'You shook hands on it.' : 'You told her that you did not want to know.',
        1,
      ],
      ['(Shut your eyes.)', 'You have a final in eight hours.', 0],
    ],
    CAM.hotel.window,
  );
  w.asks = q;
  if (q) {
    move('jo', { turn: -0.9, look: 'coat' });
    await say('jo', 'My mother. She wants to know if it is snowing.', 'jo');
    await say('coat', 'At this time?');
    move('jo', { turn: PI, look: [1, 1.3, -4] });
    await tell('She looks out of the window. It is snowing.', ATWINDOW);
    await say('jo', 'Sleep, Sen. It is nothing.', ATWINDOW);
  }
  await ui.curtain(true);
  ui.hush();
  await rest(1600);
  await tell(
    'Later, in the dark, somebody is standing next to your bed. You hear a hand on the switch of the lamp.',
    null,
  );
  await rest(1400);
  await tell('The lamp does not go on.', null);
  await rest(900);
  note(
    'Jo',
    q
      ? 'Somebody rang at twenty to two. She said that it was her mother, and that it was nothing.'
      : 'Somebody rang at twenty to two. You shut your eyes.',
  );
}

// ---- The final
async function final() {
  const c = chair(),
    open_ = w.fate.grip === 'open',
    lent = w.truth.bag === 'now';
  await day(
    2,
    'Saturday',
    'Every final begins at ten. The one who wins today gets the last free place in the national team. The other one waits for a year.',
  );
  await open(
    'corridor',
    {
      coat: spot('corridor', 'me', { do: 'lap', look: 'jo' }),
      jo: spot('corridor', 'nico', { do: 'film', look: 'coat' }),
    },
    { hour: 9 * 60 + 40, hold: { phone: 'jo' } },
    CAM.corridor.wide,
  );
  await tell(
    'Half past nine. Jo has not made a joke since you got up. You notice it the way you notice that a clock has stopped.',
  );
  const v = await pick(
    [
      ['Is Mum outside?', 'She is always outside.', 0],
      ['Did anybody ring?', 'She has your telephone.', 1],
    ],
    ['coat', 'jo'],
  );
  w.asks += 1;
  move('jo', { do: 'lap', look: [0.6, 0.6, -0.2] });
  if (v)
    (await say('jo', 'Everybody rang. Everybody wishes you luck.', 'jo'),
      await tell('She counts something on her fingers, and then she looks at the fingers.', 'jo'));
  else
    (await say('jo', 'The roads are closed, up there. There are cars standing across.', 'jo'),
      await tell(
        'It is true. You heard it on the radio at breakfast. She has never missed one, not one, in five years.',
        'coat',
      ));
  await open(
    'corridor',
    {
      rin: spot('corridor', 'standnico', { do: 'give', look: 'sen' }),
      sen: spot('corridor', 'standme', { do: 'idle', look: 'rin' }),
    },
    { hour: 9 * 60 + 55, hold: { offered: 'rin' } },
    ['sen', 'rin'],
  );
  await tell('Rin brings you the racket. She plucks it once with her fingernail, next to your ear.');
  await say('sen', 'It sounds very clean.');
  await say('rin', 'Yes.', 'rin');
  await tell(
    knows('grip') && (w.fate.rin ?? 0) > 0
      ? 'She does not let go of it at once.'
      : 'She looks as if she had wanted to hear something else.',
    ['sen', 'rin'],
  );
  // the net
  await court(
    {
      mei: { x: 0.8, z: -9.4, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'mei' },
    },
    ['sen', 'mei'],
    { crowd: 0.8 },
  );
  await tell(
    'Two thousand people have come through the snow. Names, hands, a photo. Over the double doors hangs a clock. When you walk to the line it says nine minutes past ten.',
  );
  await tell(
    'You look at the door. You look up at Jo, in the first row, with the camera and two telephones. She is looking at the other one.',
    'sen',
  );
  await say('mei', 'Do not look over there. I am here.', 'mei');
  let leg = 1,
    now = [0, 0];
  const say1 = beats([
      [([a], won) => won && a === 2, 'You look at the door. The clock over it says a quarter past.'],
      [([a, b]) => a + b === 7, 'You look up. Jo looks away.'],
      [
        used,
        [
          c,
          {
            ines: 'With the FEET! Did you see that? He did it with the feet!',
            kessler: 'There. That is what I kept you for.',
            tomas: 'Now she knows that you know when. Lovely.',
          }[c],
        ],
      ],
      [
        high(9),
        [
          c,
          {
            ines: 'She is counting your steps. Give her a wrong one.',
            kessler: 'You have time.',
            tomas: 'Breathe, boy. It is only the rest of your life.',
          }[c],
        ],
      ],
    ]),
    say3 = beats([
      [([a, b]) => a + b === 3, 'Jo has the camera on her knee. It is running. It is filming the floor.'],
      [([a, b]) => a + b === 6, 'You look up. Jo is looking straight at you. Then she looks away.'],
      [([a, b]) => Math.max(a, b) === 7, ['mei', 'Now it begins.']],
      [([a, b]) => a + b === 10, 'It is very loud in here. You have never minded that.'],
    ]);
  await decider('mei', {
    at: 8,
    kind: 'national',
    crowd: 0.8,
    soft: 1,
    skipped: [8, 11],
    eye: (s, won, g) => ((now = [...s]), (leg === 1 ? say1 : say3)(s, won, g)),
    told: async r => {
      leg = 2;
      await court(
        {
          jo: { x: 1.2, z: -10.35, turn: -0.9, do: 'study', grim: true, look: [0.9, 1, -9.8] },
          sen: { x: -0.7, z: -9.6, turn: PI - 1.1, do: 'worn', racket: true, look: 'jo' },
        },
        ['sen', 'jo'],
        { crowd: 0.8 },
      );
      await tell(
        r.won
          ? `${score(r)} The first game is yours. The second is hers, 11-7. She has looked at your feet for one game, and now she knows them.`
          : `${score(r)} The first game is hers. The second is yours, 11-8, and you do not know how. You have stopped asking your legs.`,
      );
      await tell(
        "One all. You change ends. It is seventeen minutes to eleven. The way goes past the first row. In Jo's hand a telephone lights up, and it is yours. She turns it over, and it lights up her glove.",
      );
      const q = await pick(
        [
          ['Jo. What?', 'You have ninety seconds.', 1],
          ['(Drink.)', 'There is one game left.', 0],
        ],
        ['sen', 'jo'],
      );
      w.asks += q;
      if (q) {
        move('jo', { look: 'sen' });
        await say('jo', 'Nothing.', 'jo');
        await say('jo', 'Play. You are playing so well.', 'jo');
        await tell('She says it to the bottle in your hand.', 'jo');
      } else
        await tell(
          'You drink, and look at her over the bottle. She shakes her head, although you have not asked anything.',
          'jo',
        );
    },
  });
  await broken(now, open_, lent);
}
const ATWINDOW = [-0.75, 1.5, -1.25, 0.7, 1.42, -1.62, 36], // beside whoever looks out of the hotel window
  INCHAIR = [1.05, 1.35, 1.1, 0.5, 0.95, -0.75, 28]; // Coach, past the ladder
const BREATH = {
  later: ['Come now.', 'Your mother.', 'Ten past eight.', 'Come now.', 'Come now.'],
  open: ['After the final.', 'There was always something first.', 'Two weeks.', 'After the final.', 'After.'],
  ask: ['Not now.', 'She is warming up.', 'Not now.', 'Two weeks.', 'Not now.'],
};
async function broken([a, b], open_, lent) {
  await court({ sen: { x: -0.2, z: -9.2, turn: 0.2, do: 'hold', racket: true, look: [0.4, 1.4, -4] } }, 'sen', {
    crowd: 0.8,
  });
  if (a >= b)
    await tell(
      b > 6
        ? 'Eight-seven. She puts the shuttle on her racket, and looks at it, and serves.'
        : `Eight-${num(b)}. Then she does what she does at eight. She comes back, one after the other, without any hurry, and the hall counts with her. Eight-seven.`,
    );
  else
    await tell(
      a > 6
        ? 'Seven-eight. Everybody can play the first eight. You bounce the shuttle once, and serve.'
        : `${Cap(num(a))}-eight. Everybody can play the first eight. You do not think about it. You take one, and then the next, until it says seven-eight.`,
    );
  await tell('A long one. Then she lifts it over your left shoulder, high and deep.', 'sen');
  await tell('You go round it, and up, and you hit it with everything that anybody has ever shown you.', 'sen');
  ui.hush();
  sound.score(null);
  sound.snap();
  await rest(1900);
  await court({ sen: { x: -0.2, z: -9.2, turn: 0.2, do: 'idle', look: [0.3, 0.1, -8] } }, 'sen', {
    crowd: 0.8,
    score: null,
    hold: { stub: 'sen', head: [0.45, 0, -8.3, 2.2] },
  });
  await tell(
    a >= b
      ? 'The shuttle drops into the net. The head of the racket goes over it, and slides, and lies still at her feet. You are holding a handle.'
      : 'The shuttle lands on her line. It is in. The head of the racket lands beside it, and slides, and lies still at her feet. You are holding a handle.',
    [1.7, 1.2, -5.9, 0.1, 0.78, -8.9, 42],
  );
  await tell('Eight all. The clock over the door says eleven.', 'sen');
  await say('umpire', 'Thirty seconds, Mr Arai.', null);
  clock.start(0.5);
  if (!open_) {
    hold('roll', [0.12, 0, -8.75, 0]);
    move('sen', { do: 'knees', look: [0.1, 0.02, -8.7] });
    await tell(
      'The wood has opened where Rin put the tape. Something has fallen out of it. It is lying on the line. A roll of paper, as thin as a match.',
      [0.95, 1.05, -6.7, 0, 0.6, -9, 48],
    );
    ui.hush();
    await paper(NOTE, { kind: 'note' });
    sound.low(33);
    await rest(1500);
    proves();
    w.fate.grip = 'later';
    await tell(
      "Your mother's final began at ten, too. Somebody knew it for two hours, and wrote underneath: after.",
      'sen',
      { near: 0.85 },
    );
  } else {
    await tell(
      'The wood has opened where the paper was. Nothing falls out. You look into a hollow that is as long as a finger.',
      'sen',
    );
    ui.hush();
    await rest(1500);
    await tell(
      w.bus === 'ask'
        ? 'You asked her once, yesterday, on the telephone. When she hung up you were glad.'
        : 'You were going to ask her after the final.',
      'sen',
      { near: 0.85 },
    );
    await tell(
      'You look up. Jo has her hand flat on a telephone. You know that face. You have been shaving it for two weeks.',
      'sen',
      { near: 0.85 },
    );
  }
  const q = await quick(
    [
      ['Run to Jo, and ask her.', 'She has your telephone, and she has stood up.', 1],
      ['Look for another racket.', 'You cannot go on with a handle.', 0],
    ],
    'sen',
  );
  clock.stop();
  if (q) {
    w.asks++;
    await court(
      {
        jo: { x: 0.9, z: -10.2, turn: -1.1, do: 'face', grim: true, look: 'sen' },
        sen: { x: -0.6, z: -9.5, turn: PI - 1.1, do: 'worn', look: 'jo' },
      },
      ['sen', 'jo'],
      { crowd: 0.8, score: null },
    );
    await say('sen', 'What is it?');
    move('jo', { do: 'idle' });
    await say('jo', 'After.', 'jo');
    ui.hush();
    await rest(1300);
    await tell(
      open_
        ? 'She does not know what she has just said to you. She has never seen the paper.'
        : 'It is in your hand. She does not know that. She has never seen it.',
      'sen',
      { near: 0.85 },
    );
    w.saidafter = true;
  } else
    await tell(
      q === null
        ? 'You are still standing there. Thirty seconds are very short, and you will remember every one of them.'
        : 'Up in the first row Jo has opened her mouth. You turn round to the umpire.',
      'sen',
    );
  if (lent) {
    await court(
      {
        nico: { x: 1.6, z: -10.2, turn: -1.2, do: 'give', look: 'sen' },
        sen: { x: -0.5, z: -9.4, turn: PI - 1.2, do: 'hold', racket: true, look: 'nico' },
      },
      ['sen', 'nico'],
      { crowd: 0.8, score: null },
    );
    await say('nico', 'Arai.', 'nico');
    await tell(
      'Something white comes over the barrier, handle first. You catch it without thinking. It is one of his own. You threw a bag at him once, and he has never said a word about it.',
    );
    await say('nico', 'Do not hold back.', 'nico');
    w.nicoracket = true;
  } else {
    await court({ sen: { x: -0.2, z: -9.2, turn: 0.2, do: 'study', racket: true, look: [0, 1, -8.6] } }, 'sen', {
      crowd: 0.8,
      score: null,
    });
    await tell(
      "A man in a yellow vest comes running with a racket out of the lost property. It is old. There is somebody's name on it, and it is not yours. It works.",
    );
  }
  await say('umpire', 'Mr Arai. Time. Do you play?', null);
  ui.hush();
  await tell(
    `Somebody has been ringing you since last night. Jo knows why, and ${q ? 'she says that she will tell you after' : 'she cannot look at you'}. And it is eight all. Three more points, and one of you two is in the national team.`,
    'sen',
  );
  const stay = await pick(
    [
      [
        'Play the last three points.',
        'You can still win the place. Jo tells you afterwards what it is. It may not wait for that.',
        1,
      ],
      [
        'Walk off, and hear it now.',
        'Mei Lin Zhou gets the place, and nobody has beaten you. The next one is a year away.',
        0,
      ],
    ],
    'sen',
  );
  if (!stay) return void (await walked(open_, q));
  await say('sen', 'Yes. I play.');
  await tell(
    open_
      ? 'You put the handle down on your bag. You go back to the line.'
      : 'You put the paper into your pocket. You go back to the line.',
    'sen',
  );
  ui.hush();
  sound.breath();
  await rest(1800);
  // the last three: no hall, no voices, only what is written on the paper
  let n = 0;
  const words = BREATH[!open_ ? 'later' : w.bus === 'ask' ? 'ask' : 'open'];
  const r = await play('mei', 'trial', {
    kind: 'national',
    target: 11,
    from: [8, 8],
    skipped: [8, 11],
    crowd: 0.8,
    soft: 0.8,
    mute: true,
    said: { mine: [], theirs: [] },
    eye: () => (sound.breath(), words[n++ % words.length]),
  });
  w.fate.selected = r.won;
  if (!r.won) (w.seasons++, beaten('Mei Lin Zhou'));
  await over(r, open_);
}
// The other way out of eight all: he lays the racket on the line. He loses the place, and has one minute of her.
async function walked(open_, q) {
  w.fate.walked3 = true;
  w.fate.selected = false;
  w.seasons++;
  w.record.push({ id: 'mei', kind: 'trial', won: false, score: [8, 11], target: 11, week: w.week, ch: 3 });
  await court(
    {
      mei: { x: 1, z: -9.3, turn: -PI / 2, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.4, turn: PI / 2, do: 'knees', look: [0, 0.1, -9.3] },
    },
    [-1.7, 1.35, -5.4, 0.1, 0.9, -9.4, 40],
    { crowd: 0.8, score: null },
  );
  await tell('You lay the racket on the line. It makes a very small noise.');
  move('sen', { do: 'idle', look: 'mei' });
  await say('mei', 'It is eight ALL.', 'mei');
  await say('sen', 'I know. I have to ask somebody something.');
  await say('mei', 'Then ask her after.', 'mei');
  await say('sen', 'No.', 'sen', { near: 0.9 });
  await tell(
    'Rule three. Never walk off. You have swept the floor under that sentence for a whole year. Two thousand people are quiet, and then all of them talk at once. Behind you the umpire says a name, and it is not yours.',
    'sen',
  );
  sound.steps(6, 0.4);
  note(
    'The final',
    "At eight all you laid the racket on the line, and walked off. The place is Mei Lin Zhou's. It will be a year until the next one.",
  );
  // one minute past eleven
  await open(
    'corridor',
    {
      jo: spot('corridor', 'far', { x: 0.55, z: -2.2, turn: -0.5, do: 'face', grim: true, look: 'sen' }),
      sen: spot('corridor', 'standme', { z: -0.9, turn: PI - 0.75, do: 'worn', racket: false, look: 'jo' }),
    },
    { hour: 11 * 60 + 11, score: null, hold: { phone: null } },
    ['sen', 'jo'],
  );
  await tell(
    'You run. Jo has come down the stairs three at a time. She is standing in the corridor, and she is already crying.',
  );
  await say('jo', 'What are you doing? It is eight all! I was going to tell you after!', 'jo');
  await say('sen', q ? 'You said that. Tell me now.' : 'Tell me now.');
  move('jo', { do: 'wipe' });
  await say(
    'jo',
    "Coach. She walked out last night. At one o'clock, in her slippers. Your mum rang at half past one, and I said that I would wake you. They looked for her for nine hours.",
    'jo',
  );
  await say('sen', 'Is she dead?');
  move('jo', { do: 'idle' });
  await say(
    'jo',
    'No. She is in the old hall. She was sweeping. And she is clear, Sen. Completely clear. Since ten. She said: Get Sen. I have to tell him what I did.',
    'jo',
  );
  move('jo', { do: 'give' });
  await tell('She unbuttons her pocket, and gives you your telephone. Your mother has rung four times.', ['sen', 'jo']);
  await open(
    'corridor',
    {
      sen: spot('corridor', 'phone', { z: -2.4, do: 'phone', look: [-1.2, 1.4, -3.2] }),
      jo: spot('corridor', 'nico', { do: 'head', look: [0.6, 0.1, -0.2] }),
    },
    { hour: 11 * 60 + 13, score: null },
    ['sen'],
  );
  await tell('Three minutes past eleven. It rings once.', 'sen');
  await say('sen', 'Is she still there?');
  await say('mum', 'Yes. Wait. Yes.', null);
  sound.steps(5, 0.3);
  await tell(
    'Steps, on a floor that you know. They are running. Then somebody takes the telephone out of her hand.',
    'sen',
  );
  await say(
    'coach',
    'Arai. It is Saturday, and it has just struck eleven. You are in a final. Why are you on the telephone?',
    null,
  );
  await tell('It is her voice. It is the one from the court. You had thought that it was gone for good.', 'sen', {
    near: 0.9,
  });
  await say('sen', 'I walked off.');
  await rest(1100);
  await say('coach', 'What is the score?', null);
  await say('sen', 'Eight all.');
  ui.hush();
  await rest(1900);
  await tell('You can hear her breathe out. It takes a long time, as if she had put down something heavy.', 'sen');
  await say('coach', 'Good. Then there is one of us who can do it.', null);
  await rest(900);
  await say(
    'coach',
    'Your elbow is still late. You are not. Now listen to me, Sen, before it goes. I have to tell you what I',
    null,
  );
  ui.hush();
  await rest(2600);
  await say('coach', 'Have the lamps been paid for?', null);
  shot(CAM.corridor.clock);
  await rest(2400);
  await say('sen', 'Coach. It is Sen.', 'sen');
  await say('coach', 'Who?', null);
  await say('sen', 'Sen Arai.');
  await say('coach', 'I have thirteen names. The list is full. Tell him to come back next year.', null);
  ui.hush();
  await rest(2200);
  await say('mum', 'She has given it back to me. It is gone, Sen. It was an hour. It was exactly an hour.', null);
  await say('mum', 'Jo said that you knew. She said that you were coming after the match. Have you won?', null);
  await say('sen', 'I walked off. At eight all.');
  await rest(1600);
  await say('mum', 'At eight all.', null);
  await say('mum', 'Then you know how long that corridor is.', null);
  await answer();
  note(
    'Coach',
    'You had one minute of her. "Good. Then there is one of us who can do it." Then she asked if the lamps had been paid for.',
  );
}
// the handshake after a match
const shaking = id => (
  move('sen', { x: -0.4, z: -9.45, turn: PI / 2, do: 'shake', look: id }),
  move(id, { x: 0.4, z: -9.45, turn: -PI / 2, do: 'shake', look: 'sen' })
);
async function over(r, open_) {
  await court(
    {
      mei: { x: 0.8, z: -9.4, turn: -PI / 2, do: r.won ? 'worn' : 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, turn: PI / 2, do: 'worn', racket: true, look: 'mei' },
    },
    ['sen', 'mei'],
    { crowd: 0.8, score: null },
  );
  await tell(
    `${score(r)} They are all on their feet. You can see their hands. It takes a while until there is a sound to it.`,
  );
  await say(
    'mei',
    r.won
      ? 'Who was that? The last three. That was not you. You were not even here.'
      : 'You had me. At eight all you had me. And then you were not here any more.',
    'mei',
  );
  if (!r.won) shaking('mei');
  await tell(
    r.won
      ? 'Somebody puts a shirt over your shoulders. It has a flag on it, and a name. ARAI. In ink. The clock over the door says five past eleven.'
      : 'She holds your hand and looks at you, and she is not pleased. She would have liked to win against somebody. The clock over the door says five past eleven.',
    r.won ? 'sen' : ['sen', 'mei'],
  );
  note(
    'The final',
    r.won
      ? `Eight all, and then ${score(r)} You are in the national team.`
      : `Eight all, and then ${score(r)} The place is Mei Lin Zhou's. It will be a year until the next one.`,
  );
  await asked(r, open_);
}
// ---- "She asked for you"
async function asked(r, open_) {
  await open(
    'corridor',
    {
      jo: spot('corridor', 'far', { x: 0.55, z: -2.2, turn: -0.5, do: 'face', grim: true, look: 'sen' }),
      sen: spot('corridor', 'standme', { z: -0.9, turn: PI - 0.75, do: 'worn', racket: false, look: 'jo' }),
    },
    { hour: 11 * 60 + 16, score: null },
    ['sen', 'jo'],
  );
  await tell(
    open_
      ? 'You run. She has not come down to the court. She is standing in the corridor, and she is already crying.'
      : 'You run, with the paper in your hand. She has not come down to the court. She is standing in the corridor, and she is already crying.',
  );
  move('jo', { do: 'wipe' });
  await say('jo', 'I was going to tell you after. I have known it since last night.', 'jo');
  await rest(1200);
  await tell(
    open_
      ? 'You have the word in your wallet. You have had it there for two weeks.'
      : 'You are holding the word in your hand.',
    'sen',
    { near: 0.85 },
  );
  await say('sen', 'Tell me what?');
  move('jo', { do: 'idle' });
  await say(
    'jo',
    "Coach. She walked out last night. At one o'clock, in her slippers. They looked for her for nine hours.",
    'jo',
  );
  await say('sen', 'Is she dead?');
  await say(
    'jo',
    'No. No. She was in the hall. Your father saw a lamp. She was sweeping, Sen. And she was clear.',
    'jo',
  );
  await say('jo', 'Completely clear. She knew what year it is. She knew your mum. She did not ask for Lena.', 'jo');
  await rest(700);
  await say('jo', 'She said: Get Sen. I have to tell him what I did.', 'jo');
  await say('sen', 'When?');
  move('jo', { do: 'give' });
  await tell('She unbuttons her pocket, and gives you your telephone.', ['sen', 'jo']);
  ui.hush();
  await paper(
    [
      { text: 'MUM  01.26', hand: 'print' },
      { text: 'MUM  08.10', hand: 'print' },
      { text: 'MUM  10.04', hand: 'print' },
      { text: 'MUM  10.43', hand: 'print' },
    ],
    { kind: 'phone' },
  );
  await rest(1300);
  await open(
    'corridor',
    {
      sen: spot('corridor', 'phone', { z: -2.4, do: 'phone', look: [-1.2, 1.4, -3.2] }),
      jo: spot('corridor', 'nico', { do: 'head', look: [0.6, 0.1, -0.2] }),
    },
    { hour: 11 * 60 + 17, score: null },
    ['sen'],
  );
  await tell('It rings once.', 'sen');
  await say('sen', 'Give her to me.');
  await say('mum', 'Sen.', null);
  await say('mum', 'It is gone. She was here for an hour. Then she asked me if the lamps had been paid for.', null);
  await say('sen', 'When?');
  await say('mum', 'Just now. Four minutes past.', null);
  ui.hush();
  shot(CAM.corridor.clock);
  await rest(2600);
  await tell(
    'You know where you were at four minutes past. You were standing on the line, and the umpire had asked you if you were going to play, and you had said yes.',
    'sen',
    { near: 0.9 },
  );
  await say('sen', 'Give her to me anyway.', null);
  await tell(
    'Steps, on a floor that you know. Your mother stops at a door. You hear your father say something gentle. Then somebody is breathing into the telephone.',
    'sen',
  );
  await say('sen', 'Coach. It is Sen.');
  await say('coach', 'Who?', null);
  await say('sen', 'Sen Arai.');
  await say('coach', 'I have thirteen names. The list is full.', null);
  await say('coach', 'Tell him to come back next year.', null);
  ui.hush();
  await rest(2200);
  await say('mum', 'She has given it back to me.', null);
  await say(
    'mum',
    w.fate.car === 'walk' || w.fate.car === 'on'
      ? 'Jo said that you knew. She said that you were coming after. I thought, well. I know that one.'
      : 'Jo said that you knew. She said that you were coming after. I did not think that you would.',
    null,
  );
  await answer();
}
// "Jo said that you knew."
async function answer() {
  const v = await pick(
    [
      ['"I did not know."', 'It is true. Jo is sitting three metres away, and hears it.', 'now'],
      [
        '"I knew that there was something."',
        w.asks > 2
          ? 'You asked, and you asked, and you took "nothing" for an answer.'
          : 'You looked up, and you did not ask.',
        'half',
      ],
      ['(Say nothing.)', null, 'after'],
    ],
    'sen',
  );
  reckon('3call', v === 'after' ? 'after' : 'now');
  w.call3 = v;
  if (v === 'now')
    (await tell('Behind you Jo makes a small sound.', ['sen', 'jo']), await say('mum', 'No. All right.', null));
  else if (v === 'half')
    (await rest(700),
      await say(
        'mum',
        w.fate.walked3
          ? 'Yes. There is always something. But you did go and ask.'
          : 'Yes. There is always something, and one never asks.',
        null,
      ));
  else await tell('She waits for as long as a red light takes. Jo has lifted her head, and is waiting, too.', 'sen');
  await say('mum', 'Come home.', null);
  await ui.curtain(true);
  await firstpoint();
}
// the very first point, as Lena
async function firstpoint() {
  ui.hush();
  await rest(1200);
  await tell("Ten o'clock, long ago. Another hall. It is your mother's final, and nobody has told her anything.", null);
  await lena({
    from: [0, 0],
    to: 3,
    eye: ([a, b]) =>
      ({
        1: 'Coach is standing at the line. She has one hand in her pocket.',
        2: 'You look over to her for an order. There is none.',
        3: 'She claps. With one hand on her leg. The other one stays where it is.',
        4: 'Marco says that you are wonderful. He has never said that at the beginning.',
      })[a + b] ?? null,
    said: { mine: [], theirs: ['Go on. Go on, Lena.', 'Do not look over there.', 'Look at me.'] },
  });
  await ui.curtain(true);
  await rest(900);
  await tell('She does not look at you. In the whole of that first game she does not look at you once.', null);
}

// ---- The night, on foot
async function road() {
  await day(3, 'The night', 'There is one train. Neither of you says that you are taking the same one.');
  await open(
    'corridor',
    {
      rin: spot('corridor', 'standnico', { do: 'hold', look: 'coat' }),
      coat: spot('corridor', 'standme', { do: 'pockets', look: 'rin' }),
    },
    { night: true, score: null, hold: { cloth: 'rin', stub: 'rin' } },
    ['coat', 'rin'],
  );
  await tell('Rin was on the court before the man with the broom. She has both halves of the racket in a cloth.');
  await say('rin', 'I can mend it. It will never be tight again.', 'rin');
  await say(
    'coat',
    w.fate.grip === 'open' ? 'You left the hollow. I said leave it.' : 'You said that it would go there.',
  );
  await say('rin', 'I would rather have been wrong.', 'rin');
  if ((w.fate.rin ?? 0) > 1) {
    await tell('She does up the top button of the railway coat, the one that you always forget.', ['coat', 'rin']);
    await say(
      'rin',
      'I would come with you. But this is not a thing with three people in it. The shop is open at night.',
      'rin',
    );
  } else await say('rin', 'Go home. The shop is open at night.', 'rin');
  await open(
    'train',
    {
      coat: spot('train', 'me', { do: 'lap', look: [0.2, 1.2, -3] }),
      jo: spot('train', 'other', { do: 'lap', look: [0.6, 0.6, -0.4] }),
    },
    { night: true, score: null },
    CAM.train.wide,
  );
  await tell(
    `Two hours. ${w.fate.selected ? 'The shirt with the flag lies on the seat between you, folded. Nobody has asked you to fold it.' : 'Your bag stands on the seat between you.'} Outside it is white, and then black, and then white.`,
  );
  move('coat', { do: 'study' });
  await tell(
    `You have Coach's book with you. Write down who beats you. ${w.fate.selected || w.fate.walked3 ? 'Nobody has beaten you today. You sit in front of the empty line for two stations.' : 'You write: Mei Lin Zhou. You look at it for two stations.'} Then you write: Sen Arai.`,
    'coat',
    { near: 1.2 },
  );
  beaten('Sen Arai');
  await tell(
    'A voice says that this is the end of the line today. The rails are under the snow. Hillcrest. All change. It is eleven kilometres from here.',
    CAM.train.window,
  );
  await open(
    'street',
    {
      coat: spot('street', 'me', { do: 'pockets', look: [-0.6, 1.4, 4] }),
      jo: spot('street', 'far', { do: 'pockets', look: 'coat' }),
    },
    { snow: true, night: true, score: null },
    CAM.street.long,
  );
  await tell(
    'It is the road through the woods. Five years ago your mother stopped here for a boy in white. Tonight nobody stops. She is sitting at the end of the number nine, across the road from a window.',
  );
  await tell(
    'For the first four kilometres Jo walks ten metres behind you. You can hear her shoes. When you stop, they stop.',
    CAM.street.long,
  );
  await shout();
}
const evidence = () =>
  [
    w.fate.knee === 'silent' &&
      'You saw her knee slide. "She is fine," you said. I have it on film, Sen. I have your FACE on film.',
    w.fate.place === 'after' && 'You knew for a week that there was one place. You let Priya play for two.',
    w.fate.cost === 'took' &&
      'You lost a match for money. You told me so yourself, on the train, as if it had happened to somebody.',
    w.fate.cost === 'dropped' &&
      "You took Toby's place away two days before a final, because somebody was better. You told me that yourself.",
    w.truth.bag &&
      w.truth.bag !== 'now' &&
      'You sat on that bus and looked at his bag. That was the first thing I ever had to keep for you.',
  ].filter(Boolean)[0];
async function shout() {
  await open(
    'street',
    {
      coat: spot('street', 'me', { turn: 0.9, do: 'worn', look: 'jo' }),
      jo: spot('street', 'other', { turn: -1.4, do: 'idle', grim: true, look: 'coat' }),
    },
    { snow: true, night: true, score: null },
    ['coat', 'jo'],
  );
  await tell('At the fifth kilometre you turn round.');
  const a = await pick(
    [
      w.order === 'now'
        ? ['"I said, wake me."', 'You shook hands on it.', 'order']
        : ['"You saw me. You could have said something."', 'You had told her not to.', 'order'],
      [
        '"She was there for an hour, Jo."',
        w.fate.walked3 ? 'You had one minute of it.' : 'You had nothing of it.',
        'hour',
      ],
      ['"You told my mother that I knew."', 'She lied to her, in your name.', 'mum'],
    ],
    ['coat', 'jo'],
  );
  if (a === 'order') {
    if (w.order === 'now')
      (await say(
        'jo',
        'I know what you said! I stood next to your bed! I had my hand on the lamp for ten MINUTES!',
        'jo',
      ),
        await say('jo', 'You were asleep. You had your mouth open. You looked about nine.', 'jo'));
    else
      (await say('jo', 'You SAID. You said, not until it is over. I did what you said!', 'jo'),
        await say(
          'jo',
          'I stood next to your bed all the same. I had my hand on the lamp. And I thought, he said. He said.',
          'jo',
        ));
  } else if (a === 'hour') {
    await say(
      'jo',
      'I know how long it was! I had it in my HAND! It lit up, and you were hitting the best shots of your life, and it lit up again, and I was the only person in the world who knew both!',
      'jo',
    );
  } else {
    await say(
      'jo',
      'She said, does he know. And I heard myself. He knows. He is coming after. I do not even know where I had that from.',
      'jo',
    );
    await tell('You know where she had it from. You have it on paper.', 'coat');
  }
  if (w.tells)
    await say(
      'jo',
      'I told you in the middle once. When we were fourteen. Your mum was in the door. You played as if somebody had put all the lamps on, and four points later she was gone, and I was the one who had to watch your face. I thought, not again. Not today.',
      'jo',
    );
  else
    await say(
      'jo',
      'When we were fourteen I told you after. About your mum, in the door. You did not say anything. You went and stood in the wet. I thought that was how you wanted it.',
      'jo',
    );
  await say('coat', 'She asked for ME.', 'coat');
  await tell('It comes back from the trees. Some snow falls off a branch.', CAM.street.long);
  await rest(900);
  const off = w.fate.walked3;
  if (off) {
    await say('jo', 'You walked off, Sen. At eight all. I did not know that you could do that. I was so sure.', 'jo');
    await say('jo', 'And if I had told you before? At half past nine? Would you have gone out there at all?', 'jo');
  } else await say('jo', 'You would have played anyway.', 'jo');
  const v = await pick(
    off
      ? [
          ['"I would have gone home."', 'You want it to be true.', 'no'],
          ['"I do not know."', null, 'maybe'],
          ['"I would have played."', 'You want to be honest with her, once.', 'yes'],
        ]
      : [
          ['"No."', 'You want it to be true.', 'no'],
          ['"I do not know."', null, 'maybe'],
          ['"Yes."', 'She is right. You have thought so since the train.', 'yes'],
        ],
    ['coat', 'jo'],
  );
  const e = evidence();
  if (v === 'no' && off) {
    await say('jo', 'Yes. Now I believe that. Last night I did not.', 'jo');
    await say('jo', 'I decided what you are like, Sen. I stood there in my pyjamas, and I decided it for you.', 'jo');
  } else if (v === 'no') {
    if (e) await say('jo', e, 'jo');
    else
      (await say(
        'jo',
        'No. You would not. You always say it, and then you stand there, and it costs you everything. I have filmed it for five years.',
        'jo',
      ),
        await say('jo', 'I thought, once. Once let somebody else pay for it.', 'jo'));
  } else if (v === 'maybe') {
    await say('jo', 'That is what I was keeping from you. Not the news. That.', 'jo');
  } else {
    await tell('She had been ready for everything but that.', 'jo');
    if (off)
      (await say('jo', 'Then why did you walk off?', 'jo'),
        await say('coat', 'Because I had read what happens if one does not.', 'coat'));
    else await say('jo', 'Then why are you shouting at me?', 'jo');
  }
  if (w.rule3)
    await say(
      'coat',
      w.rule3 === 'worst'
        ? 'We stood in front of it. You said that it was not the worst rule.'
        : 'We stood in front of it. I said that it was not the worst rule.',
    );
  if (w.rule3) await say('jo', 'I know what we said.', 'jo');
  await tell(
    'You go on. After the seventh kilometre you are walking next to each other. It is not peace. It is only that one of you has to break the snow, and it is easier to take turns.',
    CAM.street.wide,
  );
  await slippers();
}
// the old hall, four in the morning
async function slippers() {
  await open(
    'hall',
    {
      coat: { x: -0.7, z: -9.2, turn: PI + 0.1, do: 'pockets', look: [0.2, 0.2, -11.6] },
      jo: { x: 1.4, z: -8.6, turn: PI + 0.35, do: 'film', look: 'coat' },
    },
    {
      night: true,
      score: null,
      lamp: { x: 0.2, z: -10.8, r: 5.5, dark: 0.94 },
      hold: { camera: 'jo', slippers: [0.2, 0, -12.1, Math.PI] },
    },
    ['coat', 'jo'],
  );
  await tell('Four in the morning. The door is not locked. One lamp is on. Nobody has thought of putting it out.');
  await tell(
    'The floor is clean. You have never seen it so clean. She has done all four corners, and gone back to the middle every time. You can see it in the shine.',
    [0.3, 1.9, -4.2, 0.1, 0.4, -10.4, 44],
  );
  await tell(
    "Under the white patch, against the wall, stand two slippers, side by side and still wet, the way you leave your shoes at the door of somebody's house.",
    [1.05, 0.62, -10.9, 0.2, 0.1, -12.1, 30],
  );
  await tell('She did it barefoot.', 'coat', { near: 0.85 });
  ui.hush();
  await rest(2200);
  await tell(
    'When you turn round, there is a small red light in the dark. Jo has the camera up. You do not know how long it has been running. Perhaps for five years.',
    ['coat', 'jo'],
  );
  move('coat', { turn: 0.9, look: 'jo' });
  const v = await pick(
    [
      [
        '"From now on we tell each other. At once."',
        'Bad news, too, and in the middle of a match. You would be promising it as well.',
        'now',
      ],
      ['"Turn it off."', 'You do not forgive her. She will go, and take the film with her.', 'off'],
      [
        '"You did right."',
        w.fate.walked3
          ? 'It cost you the place, and you got one minute for it. Next time she is to keep it to herself again.'
          : 'Winning comes first. Next time she is to keep it to herself again.',
        'same',
      ],
    ],
    ['coat', 'jo'],
  );
  w.fate.jo = v;
  if (v === 'now') {
    await say('coat', 'From now on we tell each other. Now. Not after. Even at nine all.', 'coat');
    await say('jo', 'Even if it is horrible?', 'jo');
    await say('coat', 'Then first.');
    move('jo', { do: 'give' });
    hold('camera', [1.05, 0.06, -9.1, 0.6]);
    hold('pen', 'jo');
    await tell(
      'She puts the camera on the floor. She has a pen. She takes your hand and writes on the back of it, three letters, large, like a child. It takes a long time, because both hands are shaking. It is only the cold.',
      ['coat', 'jo'],
    );
    await say(
      'jo',
      `I have a place. At the film school. I have known it since October.${w.letter ? ' I had my elbow on it.' : ''}`,
      'jo',
    );
    await rest(800);
    await say('jo', 'That was the first one.', 'jo');
    move('coat', { do: 'give' });
    hold('pen', null);
    await tell(
      'Then it is your turn. You give her the paper. She reads the first line, and then the second, and then she sits down on the clean floor.',
      ['coat', 'jo'],
    );
    move('jo', { do: 'knees', look: [0.9, 0.4, -9] });
    await rest(900);
    if (w.saidafter) await say('jo', 'I said that. At eight all. I said that word to you.', 'jo');
    else await say('jo', 'I nearly said that. At eight all. I had my mouth open, and it was that word.', 'jo');
    like('jo', 3);
    note(
      'Jo',
      'NOW. It is on the back of your hand, in pen. She has a place at the film school. That was the first one.',
    );
  } else if (v === 'off') {
    await say('coat', 'Turn it off.', 'coat');
    await tell(
      'She looks for the button. She has pressed it ten thousand times, and now she has to look for it. The red light goes out.',
      'jo',
    );
    move('jo', { do: 'idle' });
    await say(
      'jo',
      w.fate.walked3
        ? 'I would have told you any news. I thought that I knew what you would do. I did not want you to find it out.'
        : 'Not the news. I would have told you any news. I did not want you to find out what you would do.',
      'jo',
    );
    await tell(
      'She lays your telephone on the bench. You hear the door, and then her steps in the snow. For a while you can still hear them, and then you are only listening.',
      'coat',
    );
    like('jo', -4);
    note('Jo', '"Turn it off." She did. "I did not want you to find out what you would do."');
  } else {
    await say('coat', 'You did right.', 'coat');
    await tell(
      'You say it very quietly. Jo takes her eye away from the camera. She looks at you as if somebody else had walked in, in your coat.',
      'jo',
    );
    await say('jo', 'Okay.', 'jo');
    await rest(900);
    await tell('She lifts it again. The red light has not gone out.', 'jo');
    await say('jo', 'Say that once more.', 'jo');
    await say(
      'coat',
      w.fate.walked3
        ? 'You did right. I should have stayed on the court.'
        : 'You did right. I would have wanted to win.',
      'coat',
      { near: 0.85 },
    );
    learn('smash', 0.4);
    learn('timing', 0.3);
    like('jo', 1);
    note('Jo', '"You did right." She has it on film. Twice.');
  }
  await rest(1200);
}

// ---- Sunday: three mornings
async function morning() {
  const jo = w.fate.jo;
  await day(
    4,
    'Sunday',
    {
      now: 'You have slept for an hour, on the bench in the hall, under one coat. The pen has not come off.',
      off: 'You have not slept. At seven it stops snowing. It is so quiet that you can hear it stop.',
      same: 'You have slept for two hours, and very well. That frightens you a little, and then it passes.',
    }[jo],
  );
  await kitchen(jo);
  await box();
  await lamp(jo);
}
// all four in the kitchen; the left half of the table with Jo behind it, the right half with Dad
const ALL4 = [160.2, 1.5, 2.5, 160.3, 1.2, -0.5, 35],
  ATLEFT = [160.2, 1.45, 1.9, 159.2, 1.3, -0.4, 30],
  ATRIGHT = [160.7, 1.45, 2, 160.9, 1.27, -0.4, 30];
async function kitchen(jo) {
  const who = {
    mum: atTable(0.45, { do: 'head', look: [160.3, 0.8, 0.4] }),
    coat: atTable(-0.45, { look: 'mum' }),
    dad: { x: 161.75, z: -1.25, turn: -0.6, do: 'post', look: 'mum' },
  };
  if (jo === 'now') who.jo = { x: 158.95, z: -0.55, turn: 0.95, do: 'pockets', look: [160.45, 1.2, 0] };
  await open('home', who, { day: true }, CAM.home.wide);
  await tell(
    'Mum has not taken her coat off. There is snow on her shoes, and it has made a map on the floor. Dad has made eggs for four people, and nobody has touched them.',
  );
  if (jo === 'now') {
    await say('jo', 'Mrs Arai. I told you that he knew. He did not know. I told him nothing.', ATLEFT);
    move('mum', { do: 'lap', look: 'jo' });
    await rest(1100);
    await say('mum', 'Why are you telling me that?', ATRIGHT);
    await tell('Jo looks at your hand. Mum looks at it, too. She reads the word, and she reads it again.', ATRIGHT);
    await say('mum', 'Sit down. There are eggs.', ATRIGHT);
    like('mum', 1);
  } else if (jo === 'off') {
    await say('mum', 'Where is Jo?', ATRIGHT);
    await say('coat', 'She has gone home.', ATLEFT);
    await tell('Mum moves the fourth fork a little to one side. She does not take it away.', ATRIGHT);
  } else {
    await say('mum', w.fate.selected ? 'You won.' : w.fate.walked3 ? 'You walked off.' : 'You lost.', ATRIGHT);
    await say('coat', w.fate.selected ? 'Yes.' : 'Yes. It will not happen again.');
    await tell('She looks at you for a while, as she looks at the road when there is ice under the snow.', ATRIGHT);
  }
  await say(
    'mum',
    {
      now: 'The nurse says that somebody had told her that there was no bus. So she walked.',
      after:
        'The nurse says that somebody had told her that the bus was going early in the morning. She did not want to be late.',
      ask: 'The nurse says that somebody had asked her something on the telephone. After that she did not take her coat off any more.',
    }[w.bus] ?? 'The nurse says that she had had her coat on since lunch.',
    ATRIGHT,
  );
  if (w.bus) await tell('It was you. You had said it to the nurse on Friday, standing in a corridor.', ATLEFT);
  move('dad', { look: 'coat' });
  await say(
    'dad',
    'Four times I drove past that hall, and it was dark. The fifth time there was a lamp on, and somebody was sweeping.',
    'dad',
  );
  await say(
    'dad',
    'And then the girl says: he knows, he is coming after. I had to stop the car. Somebody told me that once, at a door. I waited much too long.',
    'dad',
  );
  move('mum', { do: 'lap', look: 'dad' });
  await say('mum', 'Eat.', ATRIGHT);
  await tell('She says it to him, and it is the gentlest thing that you have heard in this kitchen.', CAM.home.wide);
  move('mum', { look: 'coat' });
  await say(
    'mum',
    'She knew me. She stood there with the broom, and I stood in the door, and she knew exactly who I was. I said: you can tell me. She said: no. Not you.',
    ATRIGHT,
  );
  if (w.truth['3washing'])
    await say(
      'mum',
      w.truth['3washing'] === 'now'
        ? 'You had told me what she calls you. She said it to me. Lena. You were right. She is glad when she says it.'
        : 'You had told me that she only talks about the lamps. She called me by my name, Sen.',
      ATRIGHT,
    );
  await say(
    'mum',
    `${w.fate.walked3 ? 'She had begun to say it, on the telephone. ' : ''}What did she want to tell you?`,
    ATRIGHT,
  );
  await tell('It is in your wallet. It has her name on it.', ATLEFT);
  const v = await pick(
    [
      [
        '"There is something that I have to show you."',
        jo === 'now'
          ? 'The note is hers. And you have it on your hand: now.'
          : 'The note was written to her, thirty years ago.',
        'now',
      ],
      ['"I do not know."', 'It is not true. She has not slept for two nights.', 'never'],
      ['"Later, Mum."', 'She would know that there is something, and have to wait for it.', 'after'],
    ],
    ALL4,
  );
  reckon('3mum', v);
  if (v === 'now') {
    move('mum', { do: 'give', turn: -0.7 });
    await tell('She puts her hand on yours, on top of the wallet.', ALL4);
    await say('mum', 'Is somebody dying?', ATRIGHT);
    await say('coat', 'No.', ATLEFT);
    await say('mum', 'Then let me sit for five minutes. I have been on my feet since one.', ATRIGHT);
    move('mum', { do: 'sleep', turn: -0.2 });
    await tell(
      'She is asleep before you have opened it. She sleeps sitting up, in her coat, with her hand on yours. You wait for five minutes. Then you wait for an hour. You put it back.',
      ALL4,
    );
  } else if (v === 'never') {
    await tell('She nods. She has asked questions like that herself, and has been given answers like that.', ATRIGHT);
  } else {
    await say('mum', 'Later.', ATRIGHT);
    await tell('She says it as if she were trying on a glove that she used to have.', ATRIGHT);
  }
  note(
    'Mum',
    {
      now: 'You wanted to show her the note. She asked if somebody was dying, and fell asleep with her hand on yours.',
      never: 'She asked what Coach had wanted to tell you. "I do not know," you said. The note has her name on it.',
      after: 'She asked what Coach had wanted to tell you. "Later," you said. The note has her name on it.',
    }[v],
  );
}
// Whoever kept the programme of the state final may lay it next to the note.
async function box() {
  await open(
    'home',
    { coat: { x: 160.4, z: -1.1, turn: 0.1, do: 'study', look: [160.4, 0.9, 0.2] } },
    { day: true },
    'coat',
    {
      near: 1.1,
    },
  );
  await tell(
    {
      now: 'Mum is asleep in the next room now. Dad has carried her over, and has not switched on the meter.',
      never: 'You can hear Mum walking up and down in the next room. She does that when an answer does not fit.',
      after:
        'On the calendar, next to today, Mum has written: LATER. She writes down everything that somebody owes her.',
    }[w.truth['3mum']],
    'coat',
    { near: 1.1 },
  );
  const v = await pick(
    [
      [
        'Open the box with your school things.',
        'It is on top of the wardrobe. You wanted to put the photo of Lukas away.',
        1,
      ],
      ['(Take the ladder, and go.)', 'The first number nine goes at twenty to eight.', 0],
    ],
    'coat',
  );
  if (!v) return;
  await tell(
    'Medals, a key that nobody has asked for back, a towel. And a programme. You kept it because you were angry.',
    'coat',
  );
  await paper(
    [
      { text: 'STATE FINAL', hand: 'print' },
      { text: "We don't walk off. M. Vale.", hand: 'marco' },
    ],
    { kind: 'programme' },
  );
  await tell('You are going to put it back. Then you see a t that you know. It leans, like somebody at a bar.', 'coat');
  const q = await pick(
    [
      ['(Lay the note next to it.)', 'Then you would know who wrote "After".', 1],
      ['(Shut the box.)', 'You have seen the t. You can still say that you have not.', 0],
    ],
    'coat',
  );
  if (!q) return void (await tell('You shut it. It does not shut very well.', 'coat'));
  await paper(
    [
      { text: 'After.', hand: 'marco' },
      { text: "We don't walk off. M. Vale.", hand: 'marco' },
    ],
    { kind: 'note' },
  );
  sound.low(31);
  await rest(1700);
  clue('hand', 'You laid the note next to the programme of the state final, on the kitchen table.');
  await tell('The same t. The same full stop, pressed in hard, as if somebody were closing a door with it.', 'coat', {
    near: 0.85,
  });
  await tell(
    'Marco Vale wrote both of them. He read that note before the final had even begun. He wrote "After" under it, and then he went out and played with her, and told her nothing.',
    'coat',
    { near: 0.85 },
  );
  await tell('He told everybody that she choked. He told his son.', 'coat', { near: 0.85 });
  note('The hand', 'The word under the note and the line on your programme were written by the same man.');
}
// The lamp, and who holds the ladder.
async function lamp(jo) {
  const more = { ladder: true, score: jo === 'now' ? 'dawn' : 'grief' },
    who = {
      coat: spot('care', 'ladder', { do: 'lamp', look: [-0.05, 2.1, 0.1] }),
      coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
    };
  await open(
    'care',
    {
      coat: spot('care', 'door', { do: 'pockets', look: 'coach' }),
      coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
      ...(jo !== 'off' && {
        jo: { x: -1.3, z: -0.85, turn: 1.2, do: jo === 'now' ? 'pockets' : 'film', look: 'coach' },
      }),
    },
    { ...more, ladder: false },
    CAM.care.wide,
  );
  await tell(
    'She is sitting at the window. Somebody has put thick socks on her, two pairs. She looks at you, and then at what you have under your arm.',
  );
  await say('coach', 'You are the man who does the lamps.', 'coach');
  await rest(1300);
  await say('coat', 'Yes.');
  await say(
    'coach',
    w.lamp
      ? 'Next time, you said. I have been waiting.'
      : 'It has been blinking for weeks. I have written to the school.',
    'coach',
  );
  if (jo === 'now') who.jo = spot('care', 'hold', { do: 'post', look: 'coat' });
  else if (jo === 'same') who.jo = { x: 1.5, z: 0.4, turn: PI + 1.1, do: 'film', look: 'coat' };
  const below = { ...who, coat: { x: 1.55, z: -0.35, turn: -1.5, do: 'idle', look: 'coach' } };
  await open('care', jo === 'now' ? below : who, more, CAM.care.ladder);
  if (jo === 'now') {
    await tell(
      'You put up the ladder. It is an old one. Jo holds it, with both hands and one foot, and looks at nothing else.',
    );
    await say('coach', 'What have you got there? On your hand.', INCHAIR);
    move('coat', { do: 'give' });
    await tell(
      'You hold it out. She takes your wrist, as she used to take it when you held your racket wrong. She reads it.',
      CAM.care.ladder,
    );
    await say('coach', 'Now.', INCHAIR);
    await say('coach', 'Now what?', INCHAIR);
    await say('coat', 'I do not know yet.');
    await say('coach', 'Then do the lamp.', INCHAIR);
    await open('care', who, more, CAM.care.ladder);
  } else if (jo === 'off') {
    await tell(
      'You put up the ladder. It is an old one, and there is nobody to hold it. You go up all the same. On the fourth step it begins to shake.',
    );
    await rest(800);
    await open('care', { ...who, coach: spot('care', 'hold', { do: 'post', look: 'coat' }) }, more, CAM.care.ladder);
    await tell(
      'Then it stops shaking. You look down. She has got up out of her chair. She is standing there in two pairs of socks, and she has both hands on it.',
      CAM.care.ladder,
    );
    await say('coach', 'Somebody has to hold this. Were there not two of you, last time?', CAM.care.ladder);
    await say('coat', 'Yes.');
    await say('coach', 'Hm.', CAM.care.ladder);
  } else {
    await tell(
      'You put up the ladder. It is an old one, and it shakes. Nobody is holding it. Jo needs both hands for the camera. You have very good balance by now.',
    );
    move('coach', { look: 'jo' });
    await say('coach', 'Who is that for?', INCHAIR);
    await say('jo', 'For after, Mrs Okafor.', [0.95, 1.4, -1.0, 1.48, 1.28, 0.4, 36]);
    await tell(
      'Coach looks into the camera, straight into it. Look them in the eye. For a moment you think that she is going to say something. Then she sits up, and does her collar.',
      INCHAIR,
    );
    move('coach', { look: 'coat' });
  }
  const her = jo === 'off' ? CAM.care.ladder : INCHAIR; // or she is standing at the ladder
  const v = await pick(
    [
      ['What did you want to tell me? Yesterday.', 'You know what it was. You want to hear it.', 1],
      ['(Give her the score book.)', 'She wanted to know who beats you.', 0],
    ],
    CAM.care.ladder,
  );
  if (v) {
    await say(
      'coat',
      w.fate.walked3
        ? 'Yesterday, on the telephone. You had begun to tell me something.'
        : 'Yesterday. You wanted to tell somebody something.',
      'coat',
    );
    await say('coach', 'I was not here yesterday.', her);
    await rest(1500);
  } else {
    move('coach', { do: 'study' });
    await tell(
      `She reads the names from the top, with her finger under each of them${w.book.length > 2 ? ', and nods at some' : ''}. She stops at the last one.`,
      her,
    );
    await say('coach', 'This one. Arai. Is he any good?', her);
    await say('coat', 'I do not know yet.');
    await say('coach', 'He writes like somebody who is in a hurry.', her);
    await rest(1200);
  }
  sound.clunk();
  await tell('You turn it, and it catches. It does not blink any more. It is only a lamp.', CAM.care.up);
  await end(jo);
}
async function end(jo) {
  // the ladder is down again, and he is on his way out
  const down = () =>
    open(
      'care',
      {
        coat: spot('care', 'door', { do: 'pockets', look: 'coach' }),
        coach: spot('care', 'coach', { do: 'lap', look: 'coat' }),
        ...(jo !== 'off' && { jo: { x: -1.3, z: -0.85, turn: 1.2, do: 'pockets', look: 'coat' } }),
      },
      { score: jo === 'now' ? 'dawn' : 'grief' },
      CAM.care.wide,
    );
  if (w.fate.selected)
    await tell(
      'On Monday the team trains at six. There is a shirt in your bag, and you have not tried it on.',
      CAM.care.ladder,
    );
  else
    await tell(
      'There is no Monday. There is a year. It is lying there like the snow outside, and nobody has walked on it.',
      CAM.care.ladder,
    );
  if (jo === 'now') {
    await say('coach', 'You will come again. It is never only one lamp.', INCHAIR);
    await down();
    await tell(
      'Jo folds up the ladder. On the bus you both look at the back of your hand, and neither of you says anything, because there is nothing that the other one does not know.',
    );
  } else if (jo === 'off') {
    await say('coach', 'You will come again. It is never only one lamp.', CAM.care.ladder);
    await tell('She holds the ladder until you are down, and a little longer.', CAM.care.ladder);
    await down();
    await tell(
      "On the bus the ladder slides across the aisle at every bend, and takes a man's hat off, twice. It is the funniest thing that has happened for a month. Nobody films it.",
    );
  } else {
    await tell('"Got it," says Jo.', 'jo');
    await down();
    await tell(
      'On the way out you hear Coach tell somebody that the man was here about the lamps. He was very good, she says. He did not say much. He was in a hurry.',
    );
  }
  ui.hush();
  await rest(1600);
  await ui.curtain(true);
}

export const four = {
  name: 'The draw',
  rest: 'Thursday night',
  days: [
    ['Monday', monday],
    ['Tuesday', tuesday],
    ['Wednesday', wednesday],
    ['Thursday', thursday],
  ],
  next: () =>
    `Saturday, ten o'clock: Mei Lin Zhou, for the last free place. ${w.fate.grip === 'open' ? 'You have a piece of paper in your wallet. You will ask Coach about it after the final.' : 'There is something under the grip of the old racket. That is for after the final, too.'} Mum will be outside. It is still snowing.`,
};
export const five = {
  name: 'The last three points',
  days: [
    ['Friday', friday],
    ['The night before', before],
    ['Saturday', final],
    ['The night', road],
    ['Sunday', morning],
  ],
  next: () => 'It has stopped snowing.',
};
