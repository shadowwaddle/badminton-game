// Chapter 5, week one: everybody walks in. Eight players, one lit court, four seats for your people, and a door in the rain.
import { w, say, tell, day, open, move, hold, atTable, inCar, ui, sound, pick, rest, paper, PI } from './kit.js';
import { play, like, note, reckon, word, saw, did } from './year.js';
import { free } from './free.js';
import { CAM } from './places.names.js';
import { closer } from './growth.js';
import { NICO, PRIYA } from './foes5.js';
import {
  f,
  brother,
  friend,
  home,
  rin,
  plays,
  lack,
  mute,
  put,
  across,
  result,
  moments,
  top,
  mineAt,
  theirsAt,
  WORLD,
  KITCHEN,
  clasp,
} from './ch5.kit.js';

// ---- Tuesday: the first court
export async function tuesday() {
  w.run5 = 0;
  await day(
    0,
    'Tuesday',
    brother() || f().final4 === 'walkover'
      ? 'The Harbour Open. Eleven thousand seats, eight players, one lit court. The paper says that you are national champion. It puts the word in quotation marks.'
      : f().final4 === 'won'
        ? 'The Harbour Open. Eleven thousand seats, eight players, one lit court. You are national champion. You have not opened the box with the cup in it.'
        : 'The Harbour Open. Eleven thousand seats, eight players, one lit court. You are here because two better people have a cold.',
  );
  await put(
    'corridor',
    { desk: ['desk', 'give', 'coat'], coat: [[0.35, -2.9], 'pockets', 'desk'], kwame: [[1.05, -2.1], 'hips', 'desk'] },
    {},
    CAM.corridor.desk,
  );
  await say(
    'desk',
    'Arai. Your pass. Your number. And four seats, in the front, for your people. They are good for the whole tour.',
    'desk',
  );
  await tell('It is a white envelope. There are four cards in it, and your name is on every one of them.', 'coat');
  await say('coat', 'I have nobody with me.', 'coat');
  await say('desk', 'You bring them back at the end, then. Most people bring them back.', 'desk');
  move('kwame', { do: 'talk', look: 'coat', turn: -1.9 });
  await say(
    'kwame',
    'Kwame Asante. You are my first round. Forgive me, this is not a trick. I have brought eleven aunts, and I have four seats.',
    'kwame',
  );
  const v = await pick(
    [
      ['Give him the four seats.', 'You have nobody to put in them. His aunts could sit down.', 1],
      ['"They are for somebody."', 'They are for nobody. He will ask for whom.', 0],
    ],
    ['kwame', 'coat'],
  );
  w.lent5 = !!v;
  if (v)
    await say(
      'kwame',
      'You are a good man. You get them back when my aunts go home. They will still scream. I cannot do anything about that.',
      'kwame',
    );
  else {
    await say('kwame', 'Of course. Who is coming?', 'kwame');
    await tell('You put the envelope into your left pocket. He is very kind, and does not ask again.', [
      'kwame',
      'coat',
    ]);
  }
  const m = lack();
  const how = {
    load: 'He bends his knees before he goes up. It takes him half a second longer, and it comes down twice as hard. You have never had that one.',
    rush: 'He smashes, and before you have it back he is standing at the net, waiting for it. You have never had that one.',
    spin: 'He does not lift it from the net. He turns it over, and it falls off the tape spinning like a coin. You have never had that one.',
    hold: 'He is under it in time, and he does nothing. You go. Then he hits it to where you were. You have never had that one.',
  }[m];
  const r = await play('kwame', 'cup', {
    target: 15,
    crowd: 0.45,
    kind: 'world',
    soft: 0.6,
    eye: moments([
      [mineAt(2), 'You win a point, and look for a door. There are thirty-two. They are all dark.'],
      [
        theirsAt(5),
        how ?? 'He hums while he waits for you to pick it up. It is the same tune as yesterday in the lift.',
      ],
      [
        top(11),
        v
          ? 'Four women in yellow are standing on your seats. One of them claps for you by mistake, and is spoken to.'
          : 'Your four seats are in the light, because they are in front. You can read the numbers on them.',
      ],
    ]),
  });
  w.run5 += r.won;
  await result(
    'kwame',
    r,
    'My aunts say that you are too thin, and that you may come to dinner. All eleven of them say it. It is not an invitation. It is a date.',
    'You had me. You had me until I stopped thinking about it. My friend, do you ever stop?',
  );
  if (m && !r.won)
    await tell(
      `You lost ${word(Math.min(9, 4 + (r.score[1] % 4)))} of them to the same shot. On the way out you do it with an empty hand, next to the lift, and it is not the same.`,
      'sen',
    );
  else if (m)
    await tell(
      'You won. But the shot that you do not have went past you every time, and he knows it, and by tomorrow the whole tour will.',
      'sen',
    );
  note(
    'The Harbour Open',
    r.won
      ? `You beat Kwame Asante, ${r.score[0]}-${r.score[1]}.`
      : `You lost to Kwame Asante, ${r.score[0]}-${r.score[1]}. Now you play for the plate. It is a real plate.`,
  );
}

// ---- Thursday: Priya, on one side of the net or the other
export async function thursday() {
  const main = w.run5 > 0,
    where = main ? 'The semi-final.' : 'The plate, at nine in the morning. The cleaners are still in the third row.';
  await day(
    1,
    'Thursday',
    `${where} ${plays() ? 'There is a name on the sheet that you know how to spell in your sleep.' : 'Sofia Vasile. She is at the net before the umpire has finished your name.'}`,
  );
  await (plays() ? priyaPlays(main) : priyaReads(main));
  await night();
}
async function priyaPlays(main) {
  await put(
    'corridor',
    {
      priya: ['nico', 'study', [0.8, 0.55, -0.55]],
      coat: ['standme', 'hold', 'priya', { racket: true }],
    },
    { hold: { tape: 'priya' } },
    CAM.corridor.wide,
  );
  await tell(
    'She is winding tape around her left knee. She does it the way other people lock a door: twice, and then she tries it.',
  );
  await tell(
    'The last time you stood next to that knee, you said something about it in front of a whole hall. That was five years ago.',
    ['priya', 'coat'],
  );
  move('priya', { look: 'coat' });
  await tell('She looks up, sees who it is, and goes on winding.', 'priya');
  const r = await play('priya', 'cup', {
    target: 15,
    crowd: main ? 0.6 : -1,
    kind: 'world',
    soft: 0.5,
    said: PRIYA.spoke,
    eye: moments([
      [
        top(4),
        'A lunge to her left. You hold your breath. She gets up, and looks at you as if you had said something.',
      ],
      [top(9), 'Nobody has let it fall for forty shots. You both know how old that game is. Neither of you smiles.'],
      [
        top(13),
        'She stands with her hand on the knee for one second. Then she takes the hand away, because you have seen it.',
      ],
    ]),
  });
  w.run5 += r.won;
  await result('priya', r, null, null, WORLD(main ? 0.6 : 0.1));
  clasp('priya');
  await tell('She gives you her hand over the net. She does not let go of it at once.', ['sen', 'priya']);
  await say('priya', 'I tell them about the knee myself now, before every match, and it takes four seconds.', 'priya');
  await tell('It is the first whole sentence in five years.', 'sen');
  const v = await pick(
    [
      [
        '"You were right. About me."',
        'You told a whole hall about her knee. She said that you did it because you were scared of her. For one second it was true.',
        'now',
      ],
      ['"Good."', 'You keep the other thing to yourself.', 'after'],
    ],
    ['sen', 'priya'],
  );
  reckon('5priya', v);
  if (v === 'now') {
    await say(
      'sen',
      'In the hall. You said that I was scared that we would both go. I have thought about it. For one second it was true.',
    );
    await tell('She looks at you for exactly as long as it takes. You count. It is four.', 'priya');
    like('priya', 3);
  } else {
    await tell('She nods. She was waiting for something else, and now she is not.', 'priya');
    like('priya', 1);
  }
  note(
    'Priya',
    v === 'now'
      ? 'She said one sentence, the first in five years. You gave her one back.'
      : 'She said one sentence, the first in five years. You said "Good."',
  );
}
async function priyaReads(main) {
  await put(
    'hall',
    {
      priya: [[1.4, -10.3], 'cross', 'sofia', { grim: true, away: true }],
      sofia: [[0.4, -9.8], 'hold', 'priya', { racket: true }],
      sen: [[-1.6, -9], 'hold', 'priya', { racket: true }],
    },
    WORLD(main ? 0.6 : 0.1),
    ['sen', 'priya'],
  );
  await tell(
    'Somebody comes down the steps to the chair behind Sofia. One step at a time, the same leg first on every one of them.',
  );
  await tell(
    'Priya. On her jacket it says COACH. She works for Nico, and lends herself out when he has a free day.',
    'priya',
  );
  await tell('She does not look at you. She holds two fingers against her own left shoulder, and Sofia nods.', [
    'priya',
    'sofia',
  ]);
  const r = await play('sofia', 'cup', {
    target: 15,
    crowd: main ? 0.6 : -1,
    kind: 'world',
    soft: 0.5,
    eye: moments([
      [theirsAt(3), ['priya', 'Left.']],
      [mineAt(4), 'You look for a door. There are thirty-two.'],
      [mineAt(5), ['priya', 'He looks at the door. Then he always serves short. Go in.']],
      [theirsAt(8), ['priya', 'He is breathing out. Now.']],
      [top(12), 'She calls it before you have decided. It is like playing with somebody who is reading your letters.'],
    ]),
  });
  w.run5 += r.won;
  await result(
    'sofia',
    r,
    'She told me everything that you would do. You did it, and it still went past me. She will be unbearable.',
    'I did not play you. I only did what the chair said.',
    WORLD(main ? 0.6 : 0.1),
  );
  await put(
    'corridor',
    { priya: ['standnico', 'pockets', 'coat', { away: true }], coat: ['standme', 'hold', 'priya'] },
    {},
    'priya',
  );
  await tell(
    'She is waiting for the lift, because of the stairs. The lift is slow. You have never been so close to asking somebody to take the stairs.',
  );
  await say('priya', 'What did it sound like, from where you were?', 'priya');
  await tell('In five years she has never asked you that. You both know which hall she means, and which point.', [
    'priya',
    'coat',
  ]);
  const v = await pick(
    [
      ['"Like a plank."', 'You heard her knee go, and said nothing. You have never told anybody.', 'now'],
      ['"I did not hear it."', 'It is a lie. Everybody in that hall heard it.', 'never'],
    ],
    ['priya', 'coat'],
  );
  reckon('5priya', v);
  if (v === 'now') {
    await say(
      'coat',
      'Like somebody stepping on a plank. And then you won the point, and they cheered, and I was the only one who had been waiting for it.',
      'coat',
    );
    await tell('The lift comes. She holds the door open with her good foot.', 'priya');
    await say('priya', 'From the inside it was very quiet.', 'priya');
    like('priya', 3);
  } else {
    await tell('She looks at your ear, as if she were checking that it is there.', 'priya');
    await say('priya', 'Okay.', 'priya');
    like('priya', -1);
  }
  note(
    'Priya',
    v === 'now'
      ? 'She asked what it sounded like. You told her.'
      : 'She asked what it sounded like. You said that you had not heard it.',
  );
}
// The night after it: what is coming, and who tells you
async function night() {
  if (friend()) {
    await put('hotel', { coat: ['bed', 'lap', 'jo'], jo: ['bed2', 'study', 'coat'] }, {}, ['jo', 'coat']);
    await tell(
      'Midnight. Jo has taken two trains to sit on the edge of your bed with a computer on her knees. She has not taken off her coat.',
    );
    await say(
      'jo',
      'It is finished. "Nine All." Two hours and four minutes. Two thousand people, on Saturday week.',
      'jo',
    );
    await say('coat', 'Is it good?', 'coat');
    await say('jo', 'It is the best thing that I will ever do. That is not why I am here.', 'jo');
    if (brother()) {
      await say(
        'jo',
        'You had a microphone on, that day. For the television, for the walk-in. You had forgotten it. So had I, until I put the sound under the picture.',
        'jo',
      );
      await tell(
        'A corridor, from far away. You, with a telephone at your ear. "It was you," says your own voice. And then: "She was twenty minutes too late."',
        'coat',
      );
      await say('jo', 'Does Nico know what the two of you were talking about?', 'jo');
      await say('coat', 'He knows that I was supposed to wait. He thinks that it was a present.', 'coat');
      await say('jo', 'I know. He says it in every interview. He says it in mine.', 'jo');
      await say(
        'jo',
        'Then tell him. Before two thousand people do. I am begging you. I have never begged anybody for anything, apart from the lottery fund.~',
        'jo',
      );
    } else {
      await say(
        'jo',
        'You had a microphone on, that day. For the television, for the walk-in. You had forgotten it. So had I, until I put the sound under the picture.',
        'jo',
      );
      await tell(
        'A corridor, from far away. A clock. Somebody is taping a racket. "What?" says a voice. ' +
          (mute()
            ? 'You know that voice. You wait for the other one, and there is only the tape.'
            : '"Nothing," says another one. You know both of them.'),
        'coat',
      );
      await say(
        'jo',
        f().ten === 'half'
          ? 'Nico knows what you did. He knows it to the minute. He does not know what it sounded like.'
          : 'Nico knows what you did. He has thirty-one calls that say so. He does not know what it sounded like.',
        'jo',
      );
      await say(
        'jo',
        'He is coming. He bought a ticket. He paid for it, Sen. Go and see him before it does. I am begging you. I have never begged anybody for anything, apart from the lottery fund.~',
        'jo',
      );
    }
    if (f().jo === 'same')
      await say(
        'jo',
        'And you are in it telling me that I did right. In the snow. I asked you to say it a second time, remember? I had a feeling about it.',
        'jo',
      );
    const v = await pick(
      [
        ['"I will tell him."', 'You will have to stand in front of Nico and say it.', 'now'],
        ['"Cut it out of the film."', 'Then nobody hears it. Nico does not, either.', 'never'],
        ['"After Saturday."', 'First your match. Then, perhaps, Nico.', 'after'],
      ],
      ['jo', 'coat'],
    );
    reckon('5jo', v);
    if (v === 'now') {
      await say('jo', 'Say a day.', 'jo');
      await say('coat', 'Sunday.', 'coat');
      await tell('She takes your hand and turns it over, looks for a free place, and writes it on.', ['jo', 'coat']);
      like('jo', 1);
    } else if (v === 'never') {
      await say(
        'jo',
        w.secret === 'cut'
          ? 'I said that to you once. About a bus. We were fourteen, and I never cut it, and look how big it has got.'
          : 'We were fourteen when I started to say that. Look how big it has got.',
        'jo',
      );
      await say('jo', 'No.', 'jo');
    } else {
      await tell(
        'She does not answer. She takes the hotel pencil, writes something on the hotel paper, and lays it on your pillow on her way out.',
        'jo',
      );
      await paper([{ text: 'After.', hand: 'jo' }], { kind: 'note' });
    }
    note(
      'Jo',
      {
        now: 'Her film opens on Saturday week. The corridor is in it. You said Sunday.',
        never: 'Her film opens on Saturday week. The corridor is in it, with sound. You asked her to cut it.',
        after: 'Her film opens on Saturday week. The corridor is in it, with sound. You said "after".',
      }[v],
    );
  } else {
    await put('hotel', { coat: ['bed', 'study', [0, 0.9, 0.4]] }, {}, 'coat');
    await tell(
      'Midnight. There is a card in your post. NINE ALL. A FILM. Two seats, Saturday week. No letter with it. You turn it over twice, to be sure.',
    );
    await tell(
      'There is a trailer. A boy in a bathrobe falls over a bin, and you laugh out loud, by yourself, on the fourteenth floor.',
      'coat',
    );
    await tell(
      'You have not spoken to her since the snow. She must have bought the later pictures from the television. They have a small number in the corner.',
    );
    await tell(
      'A bus. A door. A long corridor, from very far away, with a clock over the doors at the end. It is there for two seconds.',
      'coat',
    );
    await tell('You play it again. You know that clock.', 'coat');
    await say('coat', 'There is no sound on it.', 'coat');
    await tell('Nobody answers. It is a hotel room.', CAM.hotel.window);
    note(
      'Jo',
      'Her film opens on Saturday week. She sent a card, and no letter. There is a corridor in the trailer, for two seconds.',
    );
  }
}

// ---- Saturday: Nico, for the cup, or from one of your own four seats
export async function saturday() {
  const final = w.run5 === 2;
  await day(
    2,
    'Saturday',
    final
      ? brother()
        ? 'The final. You and Nico. You have been in a final with him before. It is in all the books, and it was never played.'
        : 'The final. You and Nico. Yesterday somebody asked him about it, and he said that he was looking forward to playing "him".'
      : 'Nico plays the final at eight. You play for the plate at noon.',
  );
  if (final) await nico();
  else await plate();
  if (brother()) await rang();
}
const TELEPHONE =
  'His telephone is lying on his chair, on a folded towel, with the screen up. The sound is on. It is the only one in the hall that is allowed to be. He has it in writing from the umpires.';
async function nico() {
  const her = plays() ? {} : { priya: [[2.6, -10.8], 'cross', 'sen', { grim: !brother(), away: true }] };
  await put(
    'hall',
    {
      nico: [[0.9, -9.3], 'hold', 'sen', { racket: true }],
      sen: [[-0.9, -9.3], 'hold', 'nico', { racket: true }],
      ...her,
    },
    WORLD(0.85),
    ['sen', 'nico'],
  );
  if (brother()) {
    await say('nico', 'We owe these people a match.', 'nico');
    await say('sen', 'We are a year late.');
    await say('nico', 'Do not hold back.', 'nico');
  } else
    await tell(
      'He looks at your racket, your shoes, and the place next to your head. He has found a way to look at everything but you, and it seems to cost him nothing.',
      'nico',
    );
  const r = await play('nico', 'cup.final', {
    target: 21,
    crowd: 0.85,
    kind: 'world',
    soft: 0.8,
    skipped: [17, 21],
    said: brother() ? NICO.peace : NICO.war,
    half: async s => {
      await put(
        'hall',
        {
          nico: [[1.3, -10], 'worn', [2.1, 0.5, -10.4], { racket: true }],
          sen: [[-1.1, -9.4], 'worn', 'nico', { racket: true }],
          ...(plays() ? {} : { priya: [[2.6, -10.8], 'talk', 'nico', { away: true }] }),
        },
        WORLD(0.85),
        ['sen', 'nico'],
      );
      await tell(`${s[0]}-${s[1]}. One minute.`);
      await tell(TELEPHONE, 'nico');
      await tell('He looks at it before he looks at the water. It has not rung during a match for a year.', 'nico');
      if (brother())
        (await say('nico', 'I know that there is nobody left who would ring. I like it on.', 'nico'),
          await tell('You drink. He offers you his towel, sees what is lying on it, and offers you the other one.', [
            'sen',
            'nico',
          ]));
      else
        (await tell(
          'You have looked at it as well. He sees that. He turns it by two centimetres, so that you have a better view.',
          ['sen', 'nico'],
        ),
          !plays() && (await say('priya', 'He will look for a door. Then he serves short.', 'priya')));
    },
    eye: moments([
      [
        mineAt(7),
        brother()
          ? 'Somebody in the ninth row shouts that this is what they paid for last time.'
          : 'You win the point. He gives the shuttle to the umpire, for him to give to you.',
      ],
      [
        top(17),
        brother()
          ? 'Seventeen. He does not look at the front row. He has not done that for a year. You notice, because you did.'
          : 'Seventeen. The hall is waiting for the telephone. So are you. So is he.',
      ],
    ]),
  });
  w.beat5 = r.won;
  if (brother()) {
    await result(
      'nico',
      r,
      'Hold it up. Higher. The last time, nobody let you.',
      'Now it is fair. Now I can stop thinking about it. Give me that thing.',
      WORLD(0.8),
    );
    if (r.won)
      await tell(
        'It is a glass boat. Eleven thousand people clap for you, and nobody throws anything. You had not known that you were waiting for that.',
        'sen',
      );
  } else {
    await result('nico', r, null, null, WORLD(0.8), true);
    clasp('nico');
    await tell('He gives you his hand the way you give back a key.', ['sen', 'nico']);
    await open(
      'hall',
      {
        host: { x: 0, z: -9.8, turn: 0.3, do: 'talk', look: 'nico' },
        nico: { x: 1.2, z: -9.3, turn: -PI / 2 - 0.2, do: 'hold', racket: true, look: 'host' },
        sen: { x: -1.7, z: -9.6, turn: PI / 2, do: 'worn', racket: true, look: 'nico' },
      },
      WORLD(0.8),
      ['host', 'nico'],
    );
    await say(
      'host',
      r.won
        ? 'Nico, a hard one to lose. What do you say to Sen Arai?'
        : 'Nico, congratulations! What do you say to Sen Arai?',
      'host',
    );
    await say('nico', 'He played well.', 'nico');
    move('nico', { do: 'study', racket: false });
    hold('phone', 'nico');
    await tell(
      'He has already picked up his telephone. He looks at it for longer than you need to read that nobody has called.',
      'nico',
    );
  }
  await closer('nico', ['sen', 'nico']);
  note(
    'Nico',
    `${r.won ? 'You beat him in the final of the Harbour Open' : 'You lost the final of the Harbour Open to him'}, ${r.score[0]}-${r.score[1]}. His telephone lies on his chair with the sound on.`,
  );
}
async function plate() {
  await put(
    'hall',
    { hill: [[0.9, -9.3], 'talk', 'sen', { racket: true }], sen: [[-0.9, -9.3], 'hold', 'hill', { racket: true }] },
    WORLD(0.15),
    'hill',
  );
  await say(
    'hill',
    'Arai! Eight years! I had to take the photo down! I have a daughter now, and it is in her room, and she says good night to it. To YOU. It is horrible.',
    'hill',
  );
  await say('hill', 'I am going to beat you and take the plate home, and she is going to eat off it.', 'hill');
  const r = await play('hill', 'cup.plate', {
    target: 15,
    crowd: 0.1,
    kind: 'world',
    soft: 0.2,
    eye: moments([
      [top(8), 'Four hundred people. One of them is asleep. It is a good hall to sleep in.'],
      [
        mineAt(12),
        w.lent5
          ? 'Somebody shouts your name. It is one of the aunts. She has stayed.'
          : 'You look for a door. A man comes in, sees that it is the wrong hall, and goes out again.',
      ],
    ]),
  });
  await result(
    'hill',
    r,
    'She will ask me who won. I am going to have to tell a child the truth.',
    'YES! It is a PLATE! It has a BOAT on it!',
    WORLD(0.1),
  );
  await closer('hill', ['sen', 'hill']);
  await put('row', { coat: ['c', 'lap', [0, 1, 4]] }, {}, CAM.row.wide);
  await tell(
    'Eight in the evening. You are sitting in one of your own four seats. You have put the envelope on the one next to you, so that it looks taken.',
  );
  await tell(`Nico plays Mei Lin Zhou. ${TELEPHONE}`, 'coat');
  await tell(
    plays()
      ? 'At every change of ends he looks at it before he looks at the water. It has not rung during a match for a year.'
      : 'At every change of ends he looks at it before he looks at Priya, and she lets him, and then she talks.',
    'coat',
  );
  await tell('He wins. He does not lift anything up. He walks to the chair first.', 'coat');
  if (!brother())
    await tell(
      'On his way out he passes you. He sees four seats, one man, and an envelope. For the first time in a year you wish that he would say something.',
      'coat',
    );
  note(
    'The plate',
    `${r.won ? 'You won it' : 'You lost it'} against Lukas Weber, ${r.score[0]}-${r.score[1]}. Then you watched Nico win the final. His telephone lies on his chair with the sound on.`,
  );
}
// Peace: the thing that he has built the whole year on
async function rang() {
  await put(
    'corridor',
    { nico: ['nico', 'study', [0.8, 0.9, -0.6], { racket: true }], coat: ['me', 'lap', 'nico'] },
    {},
    ['nico', 'coat'],
  );
  await tell(
    'Midnight. The arena is dark, and you two are still sitting in the corridor, because neither of you likes hotels. He is taking the tape off his racket.',
  );
  move('nico', { look: 'coat' });
  await say('nico', 'They always ask me how I do it. With him. I say: he wanted me to have that final.', 'nico');
  await say(
    'nico',
    'He was dying, and he told you to wait, so that I could play. It was wrong. But he did it for me. I can live on that. Some days I do.',
    'nico',
  );
  sound.low();
  await rest(1400);
  await tell('You have known for a year what else he said.', 'coat');
  await tell('You pass him the scissors.', ['nico', 'coat']);
  like('nico', 1);
}

// ---- Sunday: home, in the rain. The door is there late, and nobody tells you to go.
export async function sunday() {
  await day(3, 'Sunday', 'You are home for one night. It is raining on Riverside as if it had been waiting for you.');
  const corner = async words => {
    ui.rain(true);
    await put('street', { coat: ['lamp', 'pockets', [1, 1, -1]] }, { night: true, rain: true });
    return words;
  };
  await free({
    slots: 1,
    list: LIST,
    court: ['bea', 'femi'],
    scene: slot =>
      corner(
        slot
          ? null
          : 'Six in the evening. Your bus stop, your street lamp. There is time for something, and then for one thing more.',
      ),
  });
  await tell(await corner('Nine. The last bus has gone.'));
  const other = LIST.filter(v => !did(v.id)).slice(0, 2),
    it = brother() ? VOICE : DOOR;
  const what = await pick([
    [it.t, it.s, it],
    ...other.map(v => [v.t, v.s, v]),
    ['Go to bed.', 'You have a team to meet in the morning.', null],
  ]);
  if (what) w.done[what.id] = w.day + 1;
  if (what === it) await it.go();
  else {
    if (what) await what.go();
    (w.edges ??= []).push(it.id);
    (w.passed ??= {})[it.id] = it.passed;
    await tell(await corner(it.edge));
    reckon(brother() ? '5voice' : '5nico', 'after');
  }
  ui.rain(false);
  sound.quiet();
}
// The one that nobody tells you to choose
const DOOR = {
  id: 'door5',
  t: "Nico's door",
  s: 'It is eleven kilometres. Nobody has asked you to.',
  go: door,
  edge: 'You look at the timetable. Out towards the big houses nothing goes before six. It is eleven kilometres. You know that number.',
  passed: 'eleven kilometres, in the rain',
};
const VOICE = {
  id: 'voice5',
  t: "Nico's door",
  s: "He is at his father's house. He has soup, he writes, and nobody to complain to.",
  go: voice,
  edge: 'Your telephone buzzes. It is a picture of a pan. "Too much soup," writes Nico. "He never taught me quantities."',
  passed: 'too much soup',
};
const LIST = [
  {
    id: 'rin5',
    t: 'Under the railway',
    s: 'It is late. If anybody is up, it is Rin.',
    go: shop,
    edge: 'A train goes over the arches, and the light of it runs along a row of shop fronts. One of them has a lamp in it, or the reflection of one.',
    passed: 'a lamp under the arches',
  },
  {
    id: 'mum5',
    t: 'Mum',
    s: 'She has said nothing about the Harbour Open. She has said nothing.',
    go: mum,
    edge: 'A car goes past with its wipers on. You are on the kerb before you have read the number. It is a different one.',
    passed: 'a car with its wipers on',
  },
  {
    id: 'dad5',
    t: "Dad's taxi",
    s: 'He was in the area.',
    go: dad,
    edge: 'There is a taxi at the corner with its light off. When you look again it is gone.',
    passed: 'a taxi with its light off',
  },
];
async function shop() {
  ui.rain(false);
  if (rin()) {
    await put('shop', { rin: ['rin', 'study', 'coat'], coat: ['me', 'hold', 'rin'] }, { night: true });
    await say('rin', 'You lost weight, or you won something. Your face does the same for both.', 'rin');
    await tell(
      'You put the white envelope on the counter. She opens it, counts four cards, and closes it.',
      CAM.shop.counter,
    );
    await say('rin', 'Who is coming?', 'rin');
    await say('coat', 'Nobody knows that I have them.', 'coat');
    await say('rin', 'That is one way to have four seats and be alone.', 'rin');
    await tell(
      "The old racket hangs behind her, on its own nail, between two that cost more than your father's taxi. You can see the line round the handle, if you know where to look.",
      CAM.shop.wall,
    );
    await say('coat', 'Is it dry?', 'coat');
    await say('rin', 'It has been dry for a year. You never asked for it, so I have been charging it rent.~', 'rin');
    await say('rin', 'Take it. Not for a final. Somebody could learn on it.', 'rin');
    await tell(
      "A train goes over. You hold each other's hands on the counter until it has passed, because nobody can talk then anyway.",
      ['rin', 'coat'],
    );
    like('rin', 1);
    note(
      'Rin',
      'You have the old racket back. "Somebody could learn on it." She asked who is coming. You did not know.',
    );
  } else {
    await put('street', { coat: [[-0.5, -1.05], 'pockets', [1.3, 1.2, -1.1]] }, { night: true, rain: true }, 'coat');
    await tell(
      'The shop has been dark for a year. Tonight there is a lamp in it, and for as long as it takes to cross a street you are the happiest man in the city.',
    );
    await tell(
      'It is the landlord. He is measuring the counter. "Arai?" he says. "She left something for an Arai. I nearly burned it."',
      'coat',
    );
    await tell(
      'It is the stool. The one that was never comfortable. There is a label on it, in very small writing.',
      'coat',
    );
    await paper([{ text: 'For waiting on. R.', hand: 'print' }], { kind: 'note' });
    await tell('You carry it home through the rain, for eleven stops. At every stop you could sit down.', 'coat');
    note('Rin', 'The shop is empty. She has left you the stool. "For waiting on," says the label.');
  }
}
async function mum() {
  if (home()) {
    ui.rain(false);
    await open(
      'home',
      { coat: atTable(-0.45, { look: 'mum' }), mum: { x: 161.05, z: -1.15, turn: -0.6, do: 'cross', look: 'coat' } },
      { night: true },
      KITCHEN,
    );
    await tell('She has the match on, on the small screen by the bread. The sound is off. She watches the feet.');
    await say('mum', 'You were late on the left at four all.', 'mum');
    await say('coat', 'You could have come.', 'coat');
    await tell(
      'She has said it once, with her eyes closed, in a hospital: I would like to see you play. That was a year ago. Neither of you has mentioned it since.',
      'mum',
    );
    const v = await pick(
      [
        ['Put the four seats on the table.', 'You ask her to come, without saying it. She may give them back.', 1],
        ['(Say nothing.)', 'She will say it when she is ready. She may never be.', 0],
      ],
      ['mum', 'coat'],
    );
    if (v) {
      await tell(
        'She takes out one of the cards. She holds it by the edges. ROW ONE, SEAT THREE. GUEST OF ARAI.',
        'mum',
      );
      await say('mum', 'I do not know what to do with my hands in there.', 'mum');
      await say('coat', 'Nobody does. You hold a cup.', 'coat');
      await tell(
        'She puts the card behind the calendar, where the bills are. She pays all of those, in the end.',
        'mum',
      );
      like('mum', 2);
      w.card5 = true;
    } else
      await tell(
        'She winds the match back to four all, and plays it again, and lifts her own elbow by two centimetres.',
        'mum',
      );
    note(
      'Mum',
      v
        ? 'She has put one of your four seats behind the calendar, with the bills.'
        : 'She watches your matches without the sound. She has not said that she would like to come.',
    );
  } else {
    await put('street', { coat: ['me', 'phone', [0.4, 1.1, 1.8]] }, { night: true, rain: true }, 'coat');
    sound.phone();
    await tell(
      'It rings eleven times. You always let it ring eleven times. On most evenings that is all that happens.',
    );
    sound.phone();
    await tell('Tonight it stops ringing. Somebody has picked it up. Nobody speaks.', 'coat');
    ui.hush();
    await rest(1600);
    await tell(
      'You can hear rain on a roof. You can hear wipers. She is in the car, somewhere, with the engine off. In the spring she came and took the keys from the kitchen table, when nobody was at home.',
      'coat',
    );
    const v = await pick(
      [
        ['"I am playing better on the left."', 'It is the only language you have in common.', 0],
        [
          '"I am going to tell Nico."',
          brother()
            ? 'What his father really wanted to know, that day. She is the only one who would understand it.'
            : 'That you knew, and said nothing. She is the first person who hears it.',
          1,
        ],
        ['(Listen.)', null, 2],
      ],
      'coat',
    );
    if (v === 1)
      (await tell('The wipers go across, and stop in the middle. She has switched them off, to hear better.', 'coat'),
        (w.told5 = true),
        like('mum', 1));
    else if (v)
      await tell(
        'You listen to her wipers for four minutes. It costs nothing. It is a local call, then. She is in town.',
        'coat',
      );
    else await tell('Something moves against the telephone. It might be a coat. It might be an elbow.', 'coat');
    note('Mum', 'She picked up, and said nothing. You could hear her wipers. It was a local call.');
  }
}
async function dad() {
  ui.rain(true, { wipers: true });
  await open(
    'car',
    {
      dad: inCar('dad', 0.38, { do: 'drive', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', look: 'dad' }),
    },
    { night: true, meter: true },
    CAM.car.both,
  );
  await say(
    'dad',
    'I saw it! In the taxi office. We have it on over the coffee machine. I look at the machine.',
    'dad',
  );
  await say('coat', 'You look at the coffee machine?', 'coat');
  await say(
    'dad',
    'There is a clock on it. I cannot look at the court. I look at the clock, and the others tell me what happens.',
    'dad',
  );
  await tell('He laughs, and then for a whole street he does not.', 'coat');
  await tell(
    'You hold out one of the four cards. He looks at it at the next red light, and gives it back.',
    CAM.car.both,
  );
  await say('dad', 'I bring bad luck to badminton. I have only ever seen one match.', 'dad');
  await say('coat', 'I know. You ruined the end.', 'coat');
  await say('dad', 'Is there a clock in that hall? A big one, that you can see from the seats?', 'dad');
  await say('coat', 'Why?', 'coat');
  await say('dad', 'No reason. Then I would not have to ask anybody.', 'dad');
  if (w.truth['4birthday'] === 'after')
    await say(
      'dad',
      'And there is still a piece of my cake in the freezer. It has your name on it. It is more than a year old. It is a very good freezer.~',
      'dad',
    );
  else if (w.truth['4birthday'] === 'now')
    await say('dad', 'And this May you rang one minute after midnight. I was up. I had thought, perhaps.', 'dad');
  note(
    'Dad',
    'He cannot watch you play. He looks at the clock on the coffee machine, and the others tell him the score.',
  );
}

// ---- the door
async function walk() {
  ui.rain(true);
  sound.steps(8, 0.6);
  await put('street', { coat: ['far', 'pockets', [0, 1.4, 2]] }, { night: true, rain: true }, CAM.street.long);
  await tell(
    'There are no lamps on the road through the woods. You walk in the middle of your lane, with a straight back, because that is how you once saw somebody do it.',
  );
  await tell(
    'At the seventh kilometre a car slows down behind you. You turn round. It is nobody. It drives on.',
    'coat',
  );
}
async function door() {
  const half = f().ten === 'half',
    kept = !half;
  await walk();
  await put(
    'street',
    {
      coat: [[-0.12, -1.12], 'hold', 'nico', kept ? { racket: true } : {}],
      nico: ['door', 'post', 'coat', { grim: true }],
    },
    { night: true, rain: true, score: null },
    ['nico', 'coat'],
  );
  await tell(
    'A big house with one light on. He opens the door himself. He looks at you, and then past you, for the car. There is no car.',
  );
  await say('nico', 'You walked.', 'nico');
  await tell("He does not step back from the door. The water runs out of your sleeves, on to his father's step.", [
    'nico',
    'coat',
  ]);
  if (kept)
    await tell(
      'You have his racket in your hand. He laid it at your feet a year ago, and you have never known where to put it.',
      'coat',
    );
  let v,
    held = false;
  for (;;) {
    v = await pick(
      [
        [
          half ? '"I knew before the first serve."' : '"I knew, and I said nothing."',
          'It was you, and nobody else. He may shut the door.',
          'said',
        ],
        [
          w.promise4 === 'yes' ? '"Your father made me promise."' : '"Your father asked me to say nothing."',
          'It is true. It puts it on a man who is dead.',
          'excuse',
        ],
        kept && !held && ['(Hold out his racket.)', 'You say nothing yet. Perhaps it will say it for you.', 'racket'],
        half && !held && ['"I am sorry."', 'It is what people say.', 'racket'],
      ],
      ['nico', 'coat'],
    );
    if (v !== 'racket') break;
    held = true;
    if (half)
      (await say('nico', 'What for?', 'nico'),
        await tell(
          'He really wants to know. He is standing there with his hand on the frame, waiting for the rest of the sentence.',
          'nico',
        ));
    else
      (move('coat', { do: 'give' }),
        await say('nico', 'What is that?', 'nico'),
        await say('coat', 'It is yours.', 'coat'),
        await say('nico', 'I can see that it is mine. What is it instead of?', 'nico'),
        move('coat', { do: 'hold' }));
  }
  if (v === 'excuse') {
    await say('nico', w.promise4 === 'yes' ? 'He made you.' : 'He asked you.', 'nico');
    await tell(
      'There is no voice in it at all. The door closes. It makes no noise. He has always closed doors like that.',
      'nico',
    );
    await put(
      'street',
      { coat: [[-0.12, -1.12], 'hold', [1.6, 1.35, -1.1], kept ? { racket: true } : {}] },
      { night: true, rain: true, score: null },
      'coat',
    );
    if (
      !(await pick(
        [
          ['Stay in front of the door.', 'It may be hours. There is no bus until six in any case.', 1],
          ['Go home.', 'You can say that you have tried. He will hear the rest in the cinema.', 0],
        ],
        'coat',
      ))
    ) {
      reckon('5nico', 'after');
      await tell(
        'It is eleven kilometres back. Behind you a light goes out, on the first floor, and then the one over the door.',
        CAM.street.long,
      );
      return note('Nico', 'You walked eleven kilometres to his door, and told him whose fault it was.');
    }
    sound.clunk();
    await tell(
      'The light over the door goes out. You stand there. You count the cars on the big road. There are four in the first hour, and one in the second.',
      'coat',
    );
    await rest(1500);
    await put(
      'street',
      {
        coat: [[-0.12, -1.12], 'hold', 'nico', kept ? { racket: true } : {}],
        nico: ['door', 'post', 'coat', { grim: true }],
      },
      { night: true, rain: true, score: null },
      ['nico', 'coat'],
    );
    await say('nico', 'You are still here.', 'nico');
    await say(
      'coat',
      half
        ? 'I knew before the first serve. Nobody made me.'
        : 'I knew. You asked me, and I said nothing. Nobody made me.',
      'coat',
    );
  } else {
    if (half)
      (await say(
        'coat',
        'I knew before the first serve. You asked me, and I said nothing, and then I played you.',
        'coat',
      ),
        await say(
          'coat',
          'I did not tell you because you had a right to know. I told you because I could not stand it any longer. That was nine minutes too late. Nobody made me.',
          'coat',
        ));
    else
      (await say('coat', 'Your father was dying, and I knew it. You asked me, and I said nothing.', 'coat'),
        await say(
          'coat',
          'I saw it light up. At every change of ends. I walked past it, and I drank my water. Nobody made me.',
          'coat',
        ));
  }
  ui.hush();
  await rest(1800);
  sound.clunk();
  await tell(
    'He hits the door frame next to your head, very hard. Somewhere inside the house something falls off a shelf.',
    'nico',
  );
  await tell('You did not move. You would like to say that this was courage.', 'coat');
  await rest(900);
  if (half) {
    await say(
      'nico',
      'The first game took twenty-one minutes. I was nine minutes late. Nine minutes is about eleven points. I have tried to work out which ones.',
      'nico',
    );
    await say('nico', 'When did you decide?', 'nico');
    if (
      await pick(
        [
          ['"At every point."', 'That is how it was.', 0],
          ['"At the end of the game."', 'That is when you opened your mouth.', 1],
        ],
        ['nico', 'coat'],
      )
    )
      await say('nico', 'No. That is when you said it.', 'nico');
    await say('coat', 'At every one of them. I thought, after this one. And then after this one.', 'coat');
    await tell('He nods. It is the answer to the sum. It is all eleven.', 'nico');
  } else {
    await say('nico', 'Did it stop ringing before the third game or after?', 'nico');
    if (
      await pick(
        [
          ['"Before."', 'You saw it go dark.', 0],
          ['"I do not know."', 'You do know.', 1],
        ],
        ['nico', 'coat'],
      )
    )
      (await say('nico', 'You know the score of every match that you have ever lost. Try again.', 'nico'),
        await say('coat', '... Before.', 'coat'));
    await say('coat', 'I was changing my shirt. It was lit, and then it was not.', 'coat');
    await tell(
      f().final4 === 'won'
        ? 'He nods. He is putting it in its place, between the second game and the third. "Then I lost it to you with nobody ringing," he says.'
        : 'He nods. He is putting it in its place, between the second game and the third. "Then I won it for nobody," he says.',
      'nico',
    );
  }
  await rest(1100);
  await say(
    'nico',
    'You have said that to me in the dark, in the rain, where there is nobody. My father said it about your mother in front of everybody, for thirty years.',
    'nico',
  );
  await say('nico', 'Say it where he said it.', 'nico');
  await say('nico', 'Now get out.', 'nico');
  await tell('You are already outside. Neither of you mentions it.', ['nico', 'coat']);
  f().door = true;
  reckon('5nico', 'now');
  like('nico', 3);
  saw('nico');
  w.tired = Math.min(4, w.tired + 1);
  if (kept) await tell('You lean the racket against the wall, next to the door, where it is dry.', 'coat');
  await put(
    'street',
    { coat: ['far', 'pockets', [1, 1.6, -1.4]] },
    { night: true, rain: true, score: null },
    CAM.street.long,
  );
  await tell(
    kept
      ? 'At the corner you look back. The light over the door is still on. The place by the wall is empty.'
      : 'At the corner you look back. The light over the door is still on. It stays on until you cannot see it any more.',
  );
  note(
    'Nico',
    half
      ? 'You walked eleven kilometres, and told him that it was every point. "Say it where he said it."'
      : 'You walked eleven kilometres, and told him when it stopped ringing. "Say it where he said it."',
  );
}
async function voice() {
  await walk();
  await put(
    'street',
    { coat: [[-0.12, -1.12], 'hold', 'nico'], nico: ['door', 'hips', 'coat'] },
    { night: true, rain: true },
    ['nico', 'coat'],
  );
  await say('nico', 'You walked? You have a telephone. I have a car. I have SOUP.', 'nico');
  await say('coat', 'I have to tell you something, and then I will eat the soup.', 'coat');
  await tell(
    'He comes out and pulls the door shut behind him. He does not like talking in that house. You stand next to each other on the step, and get wet.',
    ['nico', 'coat'],
  );
  const v = await pick(
    [
      [
        'Tell him what his father really wanted.',
        'He thinks that the call was a present. He has lived on that for a year.',
        'now',
      ],
      [
        '"It is good soup weather."',
        'You say nothing. He looks well. On Saturday he hears it in a cinema, with two thousand people.',
        'after',
      ],
    ],
    ['nico', 'coat'],
  );
  reckon('5voice', v);
  if (v === 'after') {
    await say('nico', 'That is what you walked eleven kilometres for?', 'nico');
    await say('coat', 'I was hungry.', 'coat');
    await tell(
      'It is very good soup. He gives you the plate with the gold edge. "That was his," he says. "He would have liked it that you finished it."',
      ['nico', 'coat'],
    );
    like('nico', 1);
    return note('Nico', 'You walked eleven kilometres to tell him something. You told him that the soup was good.');
  }
  await say(
    'coat',
    'That call, last year. It was not only for you. He wanted you to have the final. But he wanted to find something out as well. If he had been right, that time, with my mother. He said: I have to know which.',
    'coat',
  );
  move('nico', { do: 'idle' });
  await tell('His face does nothing. You had hoped that you would never see it do that again.', 'nico');
  ui.hush();
  await rest(1800);
  await say('nico', 'So he tried it out on me.', 'nico');
  await say('coat', 'Yes.', 'coat');
  await say('nico', 'And the final? What did he say about that? The words.', 'nico');
  await say('coat', '"He has wanted this since he was six years old. Let him have it."', 'coat');
  await tell(
    'The rain comes off the roof in one place, on to one stone. It must have done that for thirty years. There is a hole in the stone.',
    CAM.street.door,
  );
  await say('nico', 'He said six?', 'nico');
  await say('coat', 'Yes.', 'coat');
  await say('nico', 'I asked him once when I started. He told me that he did not remember.', 'nico');
  await tell(
    'He stands there with that for a while. You can see him take away the one thing, and look at what is left, and find that it is a different thing, and that he can lift it.',
    'nico',
  );
  await say(
    'nico',
    'That is the worst present that he ever gave me. And he gave me a racket bag for my tenth birthday.~',
    'nico',
  );
  await say('nico', 'You could have kept that for ever.', 'nico');
  await say('coat', 'It is in the film.', 'coat');
  await say('nico', '... You could have let me have the soup first.', 'nico');
  like('nico', 3);
  saw('nico');
  await tell('He opens the door. He holds it for you until you are inside.', ['nico', 'coat']);
  note(
    'Nico',
    'You told him what else his father had said. "He said six?" He had never known that anybody remembered.',
  );
}
export const one = {
  name: 'Everybody walks in',
  rest: 'Sunday night',
  days: [
    ['Tuesday', tuesday],
    ['Thursday', thursday],
    ['Saturday', saturday],
    ['Sunday', sunday],
  ],
  next: () =>
    `Next week you and Nico wear the same shirt, for the country. On Saturday two thousand people see Jo's film. ${brother() ? (w.truth['5voice'] === 'now' ? 'He is bringing soup.' : 'He has told everybody what his father did for him.') : f().door ? 'And there is something that you have to say with a microphone in front of you.' : 'He has a seat in the third row.'}`,
};
