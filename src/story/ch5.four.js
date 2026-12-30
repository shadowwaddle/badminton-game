// Chapter 5, week four: the group of the Concord Games. Three matches, four seats, one telephone call, and a man with a stopwatch.
import { w, say, tell, day, open, move, ui, sound, pick, rest, paper } from './kit.js';
import { play, like, learn, note, reckon, word } from './year.js';
import { free } from './free.js';
import { CAM } from './places.names.js';
import { closer } from './growth.js';
import {
  f,
  peace,
  brother,
  friend,
  home,
  rin,
  plays,
  put,
  across,
  result,
  moments,
  top,
  mineAt,
  theirsAt,
  WORLD,
  BOTH,
  Cap,
} from './ch5.kit.js';
const spoken = () => w.truth['5priya'] === 'now' || f().free === 'home'; // Priya and you have said it
const by = o => o[f().free];
const DESK = CAM.corridor.desk,
  HALL = (crowd = 0.7) => WORLD(crowd);

// ---- Monday: the village. Everybody gets a bed, a towel, and a shelf for letters
export async function monday() {
  w.group5 = 0;
  w.asked5seat = null;
  await day(
    0,
    'Monday',
    'The Concord Games. Forty countries, one village, two hours by car from Riverside. Everybody is given a bed, a towel, and a shelf for letters.',
  );
  await put(
    'corridor',
    {
      steward: ['desk', 'give', 'coat'],
      coat: [[0.35, -2.7], 'pockets', 'steward'],
      kwame: [[1.1, -2], 'hold', 'steward'],
    },
    {},
    DESK,
  );
  await tell(
    "The shelves go all the way up to the ceiling. Kwame's has come off the wall. Eleven aunts, and one of them has sent a cake.",
  );
  await say('kwame', 'They have written to the umpire as well. In advance.', 'kwame');
  await tell('She climbs up to the letter A, and comes down again with yours.', 'steward');
  const post = [
    { text: 'DAD. "Is there a clock in the hall?"', hand: 'print' },
    home() && { text: 'MUM. A list. "Socks. Elbow."', hand: 'mum' },
    friend() && {
      text: 'JO. "The film has been sold to a country that has no badminton. They think it is about buses."',
      hand: 'print',
    },
    rin() && { text: 'RIN. No letter. One string, rolled up, and a number: 25.', hand: 'print' },
    spoken() && { text: 'PRIYA. "Do not breathe out before you smash. The whole world can see it."', hand: 'print' },
    f().free === 'home' && { text: 'RIVERSIDE. Eleven signatures, and a drawing of a van.', hand: 'print' },
    f().free === 'perfect' && { text: 'THE HOME. "You wanted to ring us after your test."', hand: 'print' },
    f().free === 'rally' && {
      text: 'BEA. "The little ones do not believe that she taught you. I said: look at his feet."',
      hand: 'print',
    },
  ].filter(Boolean);
  await paper(post.slice(0, 5), { kind: 'note' });
  if (!home())
    await tell(
      'Nothing from your mother. But the envelope from Dad has been addressed by somebody who makes her sevens with a line through them. It is not Dad.',
      'coat',
    );
  else if (!rin())
    await tell(
      'And a bill for strings, two years old. It has been sent on from the shop under the railway. The shop under the railway has no new address.',
      'coat',
    );
  else await tell('You read them standing up. Then you read them again, sitting down.', 'coat');
  await tell(
    'Next to yours is the letter R. One shelf there is quite empty. It is the only one without dust. Somebody must keep looking.',
    DESK,
  );
  await say(
    'steward',
    'And four seats, in the front, for all of your matches. There is a telephone in the corner. One call each, please. There are eight hundred of you.',
    DESK,
  );
  move('coat', { do: 'study', look: [-0.7, 1, -3.6] });
  const who = [
    [
      'mum',
      'Ask Mum to come.',
      home()
        ? 'She has not been inside a hall for thirty-three years. She would not know what to do with her hands.'
        : 'She will say that she cannot leave the car.',
      true,
    ],
    ['priya', 'Ask Priya to come.', 'She would come on one leg.', spoken()],
    ['rin', 'Ask Rin to come.', 'She closes the shop for funerals. She has said so.', rin()],
    ['jo', 'Ask Jo to come.', 'She has never seen you play without a camera in front of her face.', friend()],
    ['dad', 'Ask Dad to come.', 'He brings bad luck to badminton. He has told you.', true],
  ]
    .filter(v => v[3])
    .slice(0, 3);
  const v = await pick(
    [
      ...who.map(([id, t, s]) => [t, s, id]),
      ['Ask nobody.', 'Four empty seats. They all know when it is. It is in the paper.', null],
    ],
    'coat',
  );
  w.asked5seat = v;
  if (v) {
    move('coat', { do: 'phone' });
    await tell('It rings four times. You have played in front of eleven thousand people, and your ear is wet.', 'coat');
    await say('coat', 'It is me. No, nothing has happened. I have four seats, and I wanted to ask...', 'coat');
    await tell(
      'It is one word, and it has four letters. You have never said it to any of them. You had always only told them when it was.',
      'coat',
    );
    await say('coat', 'Come.', 'coat');
    ui.hush();
    await rest(1500);
    await tell(
      {
        mum: 'You hear her put something down. "Sunday," says Mum. "I have to look at the oil."',
        priya: '"Say that again," says Priya. You say it again. "I heard you the first time," she says.',
        rin: '"Row one," says Rin. "Is that near the strings?"',
        jo: 'It is the first time since you have known her that Jo does not say anything. Then she says: "Without a camera?"',
        dad: '"I might be in the area," says Dad. It is two hours by motorway.',
      }[v],
      'coat',
    );
    reckon('5come', 'now');
  } else {
    await tell(
      'You hold the receiver until it begins to make that noise. Behind you there is a queue. You tell the next one that there was nobody at home.',
      'coat',
    );
    reckon('5come', 'after');
  }
  note(
    'Four seats',
    v
      ? `You had one telephone call. You rang ${{ mum: 'Mum', priya: 'Priya', rin: 'Rin', jo: 'Jo', dad: 'Dad' }[v]}, and said: come.`
      : 'You had one telephone call. You did not know whom you could ask, or you did.',
  );
  await eggs();
}
async function eggs() {
  await put(
    'dorm',
    { anton: ['c', 'lap', [0.4, 0.8, 0.6]], coat: ['door', 'pockets', 'anton'] },
    { night: true, hold: { plate: 'anton' } },
    CAM.dorm.wide,
  );
  await tell(
    'The kitchen on your floor, at midnight. Forty countries have brought their own mugs. At the long table sits the best player in the world, and he is peeling an egg.',
  );
  await tell(
    'He peels a second one. And a third, and a fourth. He does it very neatly. He puts them in a row.',
    'anton',
  );
  if (f().anton) {
    await say('anton', 'You. You asked me about the seats. Sit down. Not opposite. I have opposite all day.', 'anton');
    await put('dorm', { anton: ['c', 'lap', 'coat'], coat: ['a', 'lap', 'anton'] }, { night: true }, CAM.dorm.table);
    await say('coat', 'Are you so hungry?', 'coat');
    await say('anton', 'I eat one.', 'anton');
    await tell('He looks at the other three. He seems to see them for the first time.', 'anton');
    await say('anton', 'It is a habit of the hands. Two of them wanted no salt.', 'anton');
    ui.hush();
    await rest(1300);
    await say('anton', 'Take one. Please. It is stupid to throw it away every night.', 'anton');
    await tell(
      'You eat it. It is a very good egg. Neither of you says another word, and it is the best company that you have had for a month.',
      CAM.dorm.table,
    );
    like('anton', 1);
    note(
      'Anton Reyk',
      'He peels four eggs every night, and eats one. "It is a habit of the hands." You ate the second.',
    );
  } else {
    await say('coat', 'Good evening.', 'coat');
    await tell(
      'He nods. He eats one. He washes the plate, dries it, and puts it back. Then he carries the other three to the bin, one after the other.',
      'anton',
    );
    await tell('You could ask. You get yourself a glass of water.', 'coat');
    note('Anton Reyk', 'He peels four eggs, and eats one. You did not ask.');
  }
}

// whoever stands in front of the four seats, from the side, with the people behind him
const ASIDE = [1.2, 1.5, 3.1, -0.6, 1.3, 1.5, 34];
// ---- Wednesday: Hugo, who is never tired, and his mother
export async function wednesday() {
  await day(
    1,
    'Wednesday',
    'The first match of the group. Hugo Marchand, nineteen. When he was eleven he had you on his wall. He mentions it as you would mention a grandfather.',
  );
  await put(
    'hall',
    { hugo: [[0.9, -9.4], 'cheer', 'sen', { racket: true }], sen: [[-0.9, -9.4], 'hold', 'hugo', { racket: true }] },
    HALL(),
    ['sen', 'hugo'],
  );
  await say('hugo', 'I ran here. From the village. It is only nine kilometres. Did you take the BUS?', 'hugo');
  await tell(
    'In the front row a woman in a brown cardigan has put her handbag on the next seat, as one does on a train. She is knitting.',
    'hugo',
  );
  const r = await play('hugo', 'trial.group', {
    target: 21,
    kind: 'world',
    crowd: 0.7,
    soft: by({ rally: 0.4, perfect: 0.7, home: 0.2 }),
    eye: moments([
      [top(4), 'He jumps for everything. He jumps for the ones that he could hit with his feet on the floor.'],
      [
        mineAt(7),
        by({
          rally:
            'He is in a hurry. You are not. You learned that last week, in the dark, from somebody who did not know the score.',
          perfect: 'It goes to the spot. It is the same floor everywhere.',
          home: 'Your legs are heavy. It is a good kind of heavy. It is pizza.',
        }),
      ],
      [theirsAt(9), 'He looks at his mother. She is counting stitches.'],
      [mineAt(14), 'She has looked up. Only for a second. It was for the drop shot.'],
      [top(18), ['hugo', 'Are you not tired? You CANNOT not be tired!']],
    ]),
    half: async s => {
      await put(
        'row',
        {
          hugo: [[0.6, 1.5], 'worn', [0.9, 1, 0], { racket: true }],
          sen: [[-0.7, 1.7], 'worn', [0.9, 1.1, 0], { racket: true }],
        },
        { score: 'tense' },
        CAM.row.wide,
      );
      await tell(
        `${s[0]}-${s[1]}. One minute. His mother leans over the barrier with half a sleeve, and holds it against his arm. "He is always cold afterwards," she tells you.`,
      );
      await say('hugo', 'MAMAN.', ASIDE);
      await tell(
        'She looks at your four seats. Then she looks at you, over her glasses. "Does yours come?" she says.',
        ASIDE,
      );
      const v = await pick(
        home()
          ? [
              ['"She does not know what to do with her hands."', null, 1],
              ['"She watches at home. Without the sound."', null, 0],
            ]
          : [
              ['"She waits outside."', null, 1],
              ['"She has work."', null, 0],
            ],
        ASIDE,
      );
      await tell(
        v
          ? home()
            ? '"That can be helped," says Hugo\'s mother.'
            : '"In this weather," says Hugo\'s mother.'
          : 'She nods. She does not believe a word of it. She has a son as well.',
        ASIDE,
      );
      w.wool = !!v;
    },
  });
  w.group5 += r.won;
  await result(
    'hugo',
    r,
    'I am not tired. I am only lying down inside.',
    'I am sorry! I am not sorry. Can I have your shirt? It is for my wall.',
    HALL(),
  );
  if (r.won)
    await tell(
      'He sits down on the floor. His mother climbs over the barrier, in her cardigan, before three stewards, and pulls half a sleeve over his arm.',
      'hugo',
    );
  else
    (await say('sen', 'Do you still have the old picture?'),
      await say('hugo', 'My mother has it. She says that you look as if you had not eaten.', 'hugo'));
  await closer('hugo', ['sen', 'hugo']);
  note(
    'Hugo',
    `${r.won ? 'You beat Hugo Marchand' : 'You lost to Hugo Marchand'}, ${r.score[0]}-${r.score[1]}. "Does yours come?" asked his mother.`,
  );
}

// ---- Friday: Lin Wei counts
export async function friday() {
  await day(
    2,
    'Friday',
    `The second match. Lin Wei. He taught mathematics for six years, and then he noticed that he was better at angles than at children.`,
  );
  await put(
    'hall',
    { lin: [[0.9, -9.4], 'study', 'sen', { racket: true }], sen: [[-0.9, -9.4], 'hold', 'lin', { racket: true }] },
    HALL(),
    ['sen', 'lin'],
  );
  await say('lin', 'I have prepared for you. I hope that you do not mind. It was very interesting.', 'lin');
  const r = await play('lin', 'trial.group', {
    target: 21,
    kind: 'world',
    crowd: 0.7,
    soft: by({ rally: 0.3, perfect: 0.6, home: 0.2 }),
    eye: moments([
      [top(3), 'He waits until you have moved. Then he hits it to where you were. He does not even look pleased.'],
      [
        mineAt(6),
        'You win a point. You look at the door. On the other side of the net he presses something in his left hand.',
      ],
      [theirsAt(8), ['lin', 'The same mistake as at four all. Do you see it?']],
      [
        mineAt(13),
        'You do something that you had not planned. He tilts his head, as if you had written it on the board.',
      ],
      [
        top(18),
        by({
          rally:
            'He holds it. You wait. He holds it. You wait. It is almost like last Friday, only that this one wants something from you.',
          perfect: 'You play what is right. He plays what is right. It is like two clocks in a room.',
          home: 'You are laughing. He makes a small note of it, in the air, with one finger.',
        }),
      ],
    ]),
    half: async s => {
      await across('lin', 'worn', 'hold', HALL(), 'lin');
      await tell(`${s[0]}-${s[1]}. He opens his left hand. There is a stopwatch in it.`);
      await say(
        'lin',
        'After every point you look at the door. Eight tenths of a second. I have measured it in all of your matches that I could find, and estimated the others.',
        'lin',
      );
      await say('lin', 'It comes to eleven hours. You have looked at doors for eleven hours, Mr Arai.', 'lin');
      ui.hush();
      await rest(1400);
      await say('lin', 'I do not say it to disturb you. I would only like to know what is behind it.', 'lin');
      const v = await pick(
        [
          ['"My mother."', 'You have never said it in one breath.', 1],
          ['"I do not know any more."', null, 2],
          ['"The way out."', null, 0],
        ],
        ['sen', 'lin'],
      );
      await say(
        'lin',
        {
          1: 'Ah. Then it is not a mistake. It is a remainder.',
          2: 'That is a good place to begin. I used to tell them that.',
          0: 'No. People who look for the way out look for less than half a second.',
        }[v],
        'lin',
      );
    },
  });
  w.group5 += r.won;
  await result(
    'lin',
    r,
    'Correct. I would like to see your working. I had proved that this could not happen.',
    'Good work. A few careless mistakes. You were thinking about eleven hours.',
    HALL(),
  );
  await closer('lin', ['sen', 'lin']);
  note(
    'Lin Wei',
    `${r.won ? 'You beat him' : 'He beat you'}, ${r.score[0]}-${r.score[1]}. He has a stopwatch. In eight years you have looked at doors for eleven hours.`,
  );
  await free({
    slots: 2,
    list: LIST,
    court: ['kwame', 'mei'],
    scene: async slot => {
      await put('street', { coat: ['me', 'pockets', [1.2, 1.4, -2]] }, { night: true }, CAM.street.long);
      return slot
        ? null
        : 'The village at night. Behind every window somebody is lying on his back with his eyes open. You are not the only one who is walking about.';
    },
  });
}
const LIST = [
  {
    id: 'wash5',
    t: 'The laundry',
    s: 'One machine is running. You know that shirt.',
    go: laundry,
    edge: 'In the cellar one machine is still turning. In front of it stands a pair of shoes, side by side, exactly parallel.',
    passed: 'a pair of shoes in front of a washing machine',
  },
  {
    id: 'cost5',
    t: 'The night bus',
    s: 'It goes round the village, with nobody in it. It has stopped for you.',
    go: bus,
    edge: 'The night bus drives past, empty and lit up. Somebody in it lifts a hand, and you do not see who it is until it is round the corner.',
    passed: 'a lit bus, and a hand',
  },
  {
    id: 'home5',
    t: 'Ring the home',
    s: "There is still light in the porter's lodge. He has a telephone.",
    go: ring,
    edge: "The porter puts down his receiver, looks out, and pulls down the blind. It is ten o'clock. The telephone is behind it.",
    passed: 'a telephone behind a blind',
  },
];
async function laundry() {
  await put(
    'locker',
    { nico: ['other', 'hold', 'coat', { grim: !peace() }], coat: ['me', 'hold', 'nico'] },
    { white: true, night: true, place: 'The laundry, at night', hold: { cloth: 'nico' } },
    CAM.locker.wide,
  );
  if (peace()) {
    await tell('Nico is waiting for his shirts. He has brought a book, and his own soap.');
    await say('nico', 'You put white with red.', 'nico');
    await say('coat', 'It was one sock.', 'coat');
    await say('nico', 'It is always one sock.', 'nico');
    await tell(
      'He takes your shirt out. It is pink. He holds it up against the light, and folds it into four. His father folded like that.',
      'nico',
    );
    await say(
      'nico',
      brother()
        ? 'Eleven minutes. Do you know what he used one of them for? He asked if I had eaten.'
        : 'He used to do the washing himself. I found that out from the bill. I had always thought that it was somebody who was paid.',
      'nico',
    );
    await tell('You wait until the machine has stopped. There is nothing in there of yours any more.', [
      'nico',
      'coat',
    ]);
    like('nico', 1);
    note('Nico', 'The laundry, at eleven at night. He folds shirts into four. So did his father.');
  } else {
    await tell(
      'Nico is standing in front of a machine with his arms full. He sees you. He moves his basket, so that there is room for yours.',
    );
    await tell(
      'Your machine wants a coin. You turn out both pockets. You have four seats in there, and no coin.',
      'coat',
    );
    await tell(
      'Something clicks on the metal next to you. When you look round, he is folding. A shirt, into four. The next one, into four.',
      'nico',
    );
    await say('coat', 'Thank you.', 'coat');
    await tell(
      'He nods, as one nods to somebody who has held a lift. Thirty-eight minutes, cotton, forty degrees. Nobody has ever listened to a machine so hard.',
      ['nico', 'coat'],
    );
    note(
      'Nico',
      'The laundry, at eleven at night. He put a coin on your machine, and did not say a word for thirty-eight minutes.',
    );
  }
}
// What it cost, three years ago: somebody else paid for it, and he has a job here
async function bus() {
  const c = f().cost,
    way = f().way;
  if (way === 'castle') {
    await open(
      'bus',
      {
        nine: { x: 110.72, z: 0, turn: 0, sit: true, do: 'wheel', look: 'coat' },
        coat: { x: 109.28, z: 0, turn: 0, sit: true, do: 'lap', look: 'nine' },
      },
      { night: true },
      CAM.bus.wide,
    );
    await tell(
      'The driver has a badge on his jacket. EMIL VARGA, it says. You lived next door to him for a whole autumn, and you called him Number nine.',
    );
    await say('nine', 'It is called a shuttle bus. I have heard the joke.~', 'nine');
    await say('coat', 'I did not know that you drive.', 'coat');
    await say(
      'nine',
      {
        beat: 'I learned it the week after they sent me home. Do not make that face. It was a Friday. On Fridays it was always somebody.',
        lost: 'I beat you, do you remember? And then they sent ME home. I was not supposed to be able to do that. I still tell people on the bus. Not the second part.',
        let: 'You let me win. I saw your knees. If you had beaten me, I would be somebody who lost to Sen Arai. Do you know what that is worth on a bus, this week?',
      }[c] ?? 'I learned it the week after they sent me home.',
      'nine',
    );
    await tell('He opens the doors at a stop with nobody at it. He waits, and closes them again.', 'nine');
    await say(
      'nine',
      'At the academy nobody was ever pleased when I came. Here they stand in the rain, and wave.',
      'nine',
    );
    like('nine', 1);
    note('Emil Varga', 'He drives the bus in the village. "Here they stand in the rain, and wave."');
  } else if (way === 'ronin') {
    await open(
      'bus',
      {
        quill: { x: 110.72, z: 0, turn: 0, sit: true, do: 'lap', look: 'coat' },
        coat: { x: 109.28, z: 0, turn: 0, sit: true, do: 'lap', look: 'quill' },
      },
      { night: true },
      CAM.bus.wide,
    );
    await tell(
      'There is somebody on it after all. A grey coat, a grey hat, and a programme for Sunday in which he has underlined something.',
    );
    if (c === 'took') {
      await say(
        'quill',
        'Mr Arai. You have gone up in the world. I always tell people: I knew him when he was reasonable.',
        'quill',
      );
      await tell(
        'He counts out his fare. He puts the coins on the seat between you, one by one, and stops at a sum that you know. Then he laughs, and picks them up again.',
        'quill',
      );
      await say(
        'quill',
        'I am only joking. Nobody could pay for you now. That is the nice thing about it: nobody has to know what you used to cost.',
        'quill',
      );
      await tell('He gets off at the next stop. He lifts his hat to the driver. Not to you.', 'coat');
      note('The man in grey', '"I knew him when he was reasonable." He remembers the sum. So do you.');
    } else {
      await tell('He sees you, and takes off his hat. He keeps it on his knees.', 'quill');
      await say(
        'quill',
        'In thirty years there have been four who gave it back to me. One is a priest. One is dead. One sells carpets.',
        'quill',
      );
      await say('coat', 'And the fourth?', 'coat');
      await say(
        'quill',
        'I have put some money on the fourth for Sunday. My own, this time. I would be obliged if you did not tell anybody that I have feelings.~',
        'quill',
      );
      note(
        'The man in grey',
        'You once gave him his envelope back. He took off his hat to you, and he has put his own money on Sunday.',
      );
    }
  } else {
    await put(
      'bus',
      {
        toby: [[110.72, 0], 'give', 'coat', { sit: true, away: true }],
        coat: [[109.28, 0], 'lap', 'toby', { sit: true }],
      },
      { night: true, hold: { flask: 'toby' } },
      CAM.bus.wide,
    );
    await tell(
      'Toby is sitting in it, with two flasks and a badge. HELPER. He has taken two weeks off work for it. They have given him a hat.',
    );
    if (c === 'dropped') {
      await say('toby', 'You had no sugar. Is it still no sugar?', 'toby');
      await tell(
        'You took his place away, two days before a final, for somebody who was better. He pours, and he does not spill any.',
        'coat',
      );
      if (w.truth['3toby'] === 'now') {
        await say(
          'toby',
          'I still tell people how you did it. You called me down, and you said it to my face. I had just ironed that shirt.',
          'toby',
        );
        await say('coat', 'It was horrible.', 'coat');
        await say(
          'toby',
          'It was. I would do it like that. I am a foreman now, I have to tell people things. I think of you, and then I go to the bottom of the stairs.',
          'toby',
        );
        note(
          'Toby',
          'He is a helper here, with two flasks. "You said it to my face." He does it like that himself now.',
        );
      } else {
        await say('coat', 'Toby, I never...', 'coat');
        await say('toby', 'No. You never did.', 'toby');
        await say(
          'toby',
          'She was better, you know. You were quite right. I only thought that you would tell me yourself. I had to read it off the wall, at four in the morning, in my socks.',
          'toby',
        );
        ui.hush();
        await rest(1300);
        const v = await pick(
          [
            ['"I heard you on the stairs."', 'You have never told him that.', 1],
            ['"I am sorry."', null, 0],
          ],
          ['coat', 'toby'],
        );
        await say(
          'toby',
          v
            ? 'Did you? And I was trying to be so quiet. So that you could sleep.'
            : 'I know. Everybody always is. Drink that, it is getting cold.',
          'toby',
        );
        note('Toby', 'He is a helper here, with two flasks. "I only thought that you would tell me yourself."');
      }
    } else {
      await say(
        'toby',
        'Captain! I am staff! I can go through any door that says STAFF. There is nothing behind any of them.',
        'toby',
      );
      await tell(
        'You had somebody better for that final. All of Mill Street knew it, and he most of all. You wrote his name.',
        'toby',
      );
      await say(
        'toby',
        'My dad still says it. At breakfast. "You dived," he says. He passes me the butter, and he says, "You dived."',
        'toby',
      );
      await tell('He pours you a tea. It is much too sweet. You drink it to the bottom.', ['coat', 'toby']);
      note(
        'Toby',
        'He is a helper here, with two flasks and a hat. You once wrote his name on a sheet. His father still says at breakfast: "You dived."',
      );
    }
    like('toby', 1);
  }
}
async function ring() {
  await put(
    'office',
    { coat: ['desk', 'phone', [0.25, 1.1, 0.4]] },
    { night: true, place: "The porter's lodge" },
    CAM.office.wide,
  );
  await tell('The porter goes outside to smoke, although he does not smoke.', 'coat');
  await say(
    'nurse',
    {
      rally: 'She sleeps through the night now. I am not sure that I like it. I had got used to the footsteps.',
      perfect:
        'Ah. The man with the ladder. She does not ask for you any more, if that is what you wanted to know. She has stopped with the lamp.',
      home: 'Your father was here on Sunday. He changed the lamp for her. There was nothing wrong with it. They were at it for an hour.',
    }[f().free],
    null,
  );
  await say('coat', 'Can I speak to her?', 'coat');
  await tell('It takes a while. You hear slippers, and a chair. Then somebody breathes.', 'coat');
  await say('coat', 'Coach? I have a match on Sunday.', 'coat');
  await tell(
    {
      rally:
        'She says nothing. But at the other end something begins to knock, softly, on wood. Corner, middle. Corner, middle.',
      perfect:
        'She says nothing. You say something about the hall. You hear the nurse whisper: "Say hello." You hear that nobody says hello.',
      home: 'She says nothing. Then, quite close to the receiver: "Tell your father that he was quicker the last time."',
    }[f().free],
    'coat',
    { near: 0.9 },
  );
  await tell(
    f().free === 'perfect'
      ? 'You go on listening until the porter knocks on the glass.'
      : 'You put down the receiver as you would put down something that is asleep.',
    'coat',
  );
  note(
    'Coach',
    {
      rally: 'She does not speak on the telephone. She knocked on the wood: corner, middle.',
      perfect: 'She does not ask for the man with the ladder any more.',
      home: 'Dad has changed her lamp. There was nothing wrong with it.',
    }[f().free],
  );
}

// ---- Sunday: Sofia, and one of the four seats
export async function sunday() {
  const n = w.group5,
    who = w.asked5seat;
  await day(
    3,
    'Sunday',
    [
      'The third match. You have lost both of the others. If you win today, there is a play-off. If you do not, there is a bus.',
      'The third match. One won, one lost. It is the same for Sofia Vasile. Whoever wins today goes on.',
      'The third match. You have won both of the others, and you are through already. Sofia Vasile is not.',
    ][n],
  );
  await put(
    'corridor',
    { sofia: ['nico', 'lap', 'sen', { racket: true }], sen: ['me', 'lap', 'sofia', { racket: true }] },
    { score: 'tense' },
    CAM.corridor.wide,
  );
  if (n === 2) {
    await say('sofia', 'They will have told you to rest your legs today.', 'sofia');
    await say('sen', 'Yes. Dmitri has.');
    await say(
      'sofia',
      'If you give me one point, I will notice which one. I come from a big family. I know when somebody has left me the last piece on purpose.',
      'sofia',
    );
  } else if (n === 1) {
    await say('sofia', 'Six children, and one cake. My mother always cut it into seven. Do you know why?', 'sofia');
    await say('sen', 'For herself?');
    await say(
      'sofia',
      'For whoever came. Nobody ever came. We fought over that one. That is how I got so fast.',
      'sofia',
    );
  } else {
    await say('sofia', 'You have nothing to lose. I hate those. I would rather play somebody who is in love.', 'sofia');
    await say('sen', 'I have a play-off to win.');
    await say('sofia', 'Good. Then you are nervous. That is better for both of us.', 'sofia');
  }
  await tell(
    'The doors open. Four seats, in the front, left of the middle. You look before you want to look.',
    CAM.corridor.clock,
  );
  const r = await play('sofia', 'trial.group', {
    target: 21,
    kind: 'world',
    crowd: 0.8,
    soft: by({ rally: 0.4, perfect: 0.7, home: 0.25 }),
    eye: moments([
      [top(3), 'She is at the net again. You have not seen her go there. You have only seen her be there.'],
      who === 'rin'
        ? [mineAt(6), 'In the front row somebody sits with her eyes closed. She is listening to your strings.']
        : who === 'priya'
          ? [theirsAt(6), ['priya', 'You BREATHED OUT!']]
          : who === 'jo'
            ? [mineAt(6), 'Jo has made a frame with her fingers. She sees you see it, and sits on her hands.']
            : who === 'mum' && home()
              ? [
                  mineAt(6),
                  'You win a point. You look at the door. It is open, by about the width of a hand. It has never been open before.',
                ]
              : [
                  mineAt(6),
                  'You win a point. You look at the door. Somebody goes out, and somebody comes in, and it is nobody.',
                ],
      [theirsAt(12), ['sofia', 'The seventh piece!']],
      [
        mineAt(16),
        by({
          rally: 'You could hurry. You go back to the middle first.',
          perfect: 'Not one mistake since the break. It is so quiet in you that you can hear the lamps.',
          home: 'You catch yourself enjoying it. You hope that nobody has noticed. Everybody has noticed.',
        }),
      ],
      [
        top(19),
        n === 1
          ? 'Nobody in the hall is sitting properly any more. There is one more piece, and there are two of you.'
          : 'She has stopped talking. She only does that when it is serious.',
      ],
    ]),
    half: s => seat(who, s),
  });
  w.group5 += r.won;
  await result(
    'sofia',
    r,
    n === 1
      ? 'Eat it. I mean it. If I see you leave half of it, I will come back.'
      : 'Good. That was not a present. I can always tell.',
    n === 1 ? 'Mine! I am so sorry. Mine!' : 'I looked for the one that you gave me. There was none. Thank you.',
    HALL(0.8),
  );
  await closer('sofia', ['sen', 'sofia']);
  const g = w.group5;
  f().group = g >= 2 ? 'through' : g === 1 ? 'playoff' : 'out';
  note(
    'The group',
    `${Cap(word(g))} of three. ${{ through: 'You are in the last eight.', playoff: 'It is not enough, and it is not nothing. There is a play-off.', out: 'You are out.' }[f().group]}`,
  );
  await watch(who);
  await board(g);
}
// The break of the third match: whoever has come
async function seat(who, s) {
  const S = `${s[0]}-${s[1]}. One minute.`,
    me = (look, x = -0.75) => [[x, 1.8], 'worn', look, { racket: true }];
  if (who === 'mum' && home()) {
    await put(
      'corridor',
      { mum: ['far', 'reach', 'sen', { z: -4.2 }], sen: [[-0.5, -2.2], 'worn', 'mum', { racket: true }] },
      { score: null },
      CAM.corridor.wide,
    );
    await tell(
      `${S} Mum is standing in the corridor, close to the door. She holds both hands out in front of her, and round them there are forty metres of brown wool. It goes through the gap, and into the hall.`,
    );
    await say('mum', 'A woman gave it to me. She said that I am not to move.', 'mum');
    await say('sen', 'You could sit down. There are four seats.');
    await say('mum', 'I can hear it from here.', 'mum');
    await tell(
      'Somebody in the hall is winding. The wool runs from her hands, a little at a time, over the line where the floor changes colour.',
      'mum',
    );
    await say('mum', 'You are late on the left. I can hear that too.', 'mum');
    like('mum', 2);
  } else if (who === 'mum') {
    await put('row', { sen: me([-0.3, 1, 0]) }, { score: 'warm' }, CAM.row.wide);
    await tell(
      `${S} All four seats are empty. Hugo's mother is just climbing back into the row next to them. There is rain on her cardigan, and she has a flask under her arm.`,
    );
    await tell(
      '"There is a woman in a car out there," she says, "with the wipers on. I took her some tea. She wanted to know the score. I said, go in and look."',
      ASIDE,
    );
    await say('sen', 'What did she say?', ASIDE);
    await tell(
      '"That she will wait until it is over." She sits down, and looks for her needles. "I left her the wool. She was doing something terrible to the steering wheel."',
      ASIDE,
    );
    like('mum', 1);
  } else if (who === 'priya') {
    await put('row', { priya: ['c', 'cross', 'sen'], sen: me('priya') }, { score: 'warm' }, CAM.row.wide);
    await tell(`${S} Priya has taken two seats. One of them is for the leg.`);
    await say(
      'priya',
      plays()
        ? 'She goes to the net because you look at the net. Look at the back. Lie to her a bit. You are good at that when you are not talking.'
        : 'She goes to the net because you look at the net. Look at the back. I would do it for you, but there are stairs.',
      'priya',
    );
    await say('sen', 'You came by train? With the knee?', ASIDE);
    await say(
      'priya',
      'You said "come". You did not say "if it is no trouble". I have waited years for you to be rude.',
      'priya',
    );
    learn('timing', 0.2);
  } else if (who === 'rin') {
    await put('row', { rin: ['c', 'lap', 'sen'], sen: me('rin') }, { score: 'warm' }, CAM.row.wide);
    await tell(
      `${S} Rin holds out her hand over the barrier. You give her your racket. She plucks one string with her thumbnail, and listens.`,
    );
    await say('rin', 'The third one from the left. Six more minutes. Take the other racket.', 'rin');
    await tell(
      'A steward says that this is not allowed. She looks at him as if he were a machine from a catalogue.',
      'rin',
    );
    await say('rin', 'I have closed the shop. The sign says: funeral. So please.', 'rin');
    learn('control', 0.2);
  } else if (who === 'jo') {
    await put('row', { jo: ['c', 'lap', 'sen'], sen: me('jo') }, { score: 'warm' }, CAM.row.wide);
    await tell(`${S} Jo is sitting on her hands. She has no camera, no bag, and no sandwich.`);
    await say(
      'jo',
      'You are so SMALL. In there you always fill the picture. And there is so much round you that is not you.',
      'jo',
    );
    await say('sen', 'Is it good?', ASIDE);
    await say(
      'jo',
      'I do not know. Nobody has told me where to look. I have been looking at your face when you LOSE a point. I always cut that.',
      'jo',
    );
    like('jo', 1);
  } else if (who === 'dad') {
    await put('row', { steward: [[0.5, 1.4], 'give', 'sen'], sen: me('steward') }, { score: 'warm' }, CAM.row.wide);
    await tell(
      `${S} All four seats are empty. A steward gives you something in silver paper. It is a sandwich, and it is still warm from somebody's pocket.`,
    );
    await say(
      'steward',
      'From a gentleman in the car park. I told him that there is a seat for him. He asked me if there is a clock in there.',
      'steward',
    );
    await say('sen', 'What did you say?', ASIDE);
    await say('steward', 'I said yes. A big one. And he said, then he would rather not.', 'steward');
    await tell('You eat half of it. It is the wrong moment for a sandwich. You eat the other half as well.', ASIDE);
    like('dad', 1);
  } else {
    await put('row', { steward: [[0.5, 1.4], 'talk', 'sen'], sen: me('steward') }, { score: 'tense' }, CAM.row.wide);
    await tell(`${S} All four seats are empty.`);
    await say(
      'steward',
      'Mr Arai? There is a school class up at the back. They cannot see anything. If you do not need these...',
      'steward',
    );
    await tell(
      'You do not need them. Four children come down the steps, on their toes, because it is so grand.',
      ASIDE,
    );
    await tell('They sit down under your name, all four of them. They are here for Sofia. They have a banner.', ASIDE);
  }
}
// Lin Wei has gone on measuring
async function watch(who) {
  const in_ = who && who !== 'dad' && who !== 'mum';
  await put(
    'corridor',
    { lin: ['standnico', 'study', 'sen'], sen: ['standme', 'worn', 'lin', { racket: true }] },
    { score: null },
    ['lin', 'sen'],
  );
  await tell('Lin Wei is waiting in the corridor. He is holding the stopwatch as if he wanted to give it back.', 'lin');
  if (in_) {
    await say('lin', 'Nought. All afternoon. I thought that it was broken. I tried it out on an umpire.', 'lin');
    await say('sen', 'What does that mean?');
    await say('lin', 'You did not look at the door today. Not once.', 'lin');
    ui.hush();
    await rest(1600);
    await tell('You had not noticed.', 'sen', { near: 0.88 });
  } else if (who) {
    await say('lin', 'You looked at it as often as always. But not for so long. Four tenths.', 'lin');
    await say('lin', 'As if you had only wanted to see if it was still there.', 'lin');
    ui.hush();
    await rest(1400);
    await tell(
      who === 'mum' && home()
        ? 'It is still there. On the floor, on this side of it, lies a piece of brown wool, about as long as an arm.'
        : who === 'mum'
          ? 'Behind that door there are two hundred cars. One of them has its wipers on.'
          : 'Behind that door there are two hundred cars. One of them has a light on its roof.',
      'sen',
    );
  } else if (f().free === 'perfect') {
    await say('lin', 'Nought.', 'lin');
    await say('sen', 'That is good.');
    await say(
      'lin',
      'I thought so too. Then I looked at what you do instead. You look at the floor, at the spot where the next one is going to land. You did not look at one single person today. Not at her. Not at the children.',
      'lin',
    );
    await say('lin', 'I know only one other player with a nought. He has four seats as well.', 'lin');
    ui.hush();
    await rest(1500);
  } else {
    await say('lin', 'Eight tenths. Every time. I had hoped for a different result.', 'lin');
    await say('sen', 'So did I.');
    await say('lin', 'It is eleven hours and one minute now.', 'lin');
    ui.hush();
    await rest(1400);
  }
}
async function board(g) {
  await put(
    'corridor',
    {
      steward: ['desk', 'study', [-0.2, 1.4, -4.4]],
      coat: [[0.45, -2.6], 'pockets', 'steward'],
      nico: [[1.15, -1.9], 'behind', peace() ? 'coat' : 'steward', { grim: !peace() }],
    },
    { score: null },
    DESK,
  );
  await tell(
    {
      through: 'She takes the names down one after the other. She stops before yours, and leaves it where it is.',
      playoff:
        'She takes the names down one after the other. She takes yours down as well, and does not put it into the box. She puts it on the edge of the desk.',
      out: 'She takes the names down one after the other. ARAI. She lays it in the box with the others, face up, quite gently.',
    }[f().group],
    DESK,
  );
  if (f().group === 'through')
    await (peace()
      ? say('nico', 'Eight. Do not grin. You put white with red.', 'nico')
      : tell(
          'Nico stands there and reads. His name, and yours. There is one name between them. He looks at the gap for a while, and goes.',
          'nico',
        ));
  else if (f().group === 'playoff')
    await (peace()
      ? say('nico', 'Wednesday, at eight. I will wake you. You do not hear alarm clocks, you never have.', 'nico')
      : tell(
          'Nico looks at the name on the edge of the desk. He puts out one finger, and pushes it a little further in, so that it cannot fall off. Then he goes.',
          'nico',
        ));
  else
    await (peace()
      ? tell(
          "Nico does not say anything. He picks up your bag, and carries it. He has never carried anybody's bag in his life. He has it upside down.",
          'nico',
        )
      : tell(
          'Nico reads the names that are left. He reads them twice. He looks as if somebody had taken away the wall that he was leaning on.',
          'nico',
        ));
}
export const four = {
  name: 'The group',
  rest: 'Sunday night',
  days: [
    ['Monday', monday],
    ['Wednesday', wednesday],
    ['Friday', friday],
    ['Sunday', sunday],
  ],
  next: () =>
    ({
      through: 'Next week: the last eight. Every match could be the last one.',
      playoff: 'Next week: a play-off, at eight in the morning. The winner is in the last eight.',
      out: 'Next week the others play. You have a room until Saturday, and it is paid for.',
    })[f().group],
};
