// Chapter 5, week two: the premiere. You and Nico in the same shirt, a telephone to look after, and two thousand people who turn round.
import { w, say, tell, day, move, hold, lesson, ui, sound, pick, rest, paper } from './kit.js';
import { play, like, note, clue, knows, reckon, taught, did } from './year.js';
import { CAM } from './places.names.js';
import { remark } from './growth.js';
import {
  f,
  peace,
  brother,
  friend,
  home,
  rin,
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
  NATION,
} from './ch5.kit.js';
const CINEMA = CAM.cinema,
  told = () => (brother() ? w.truth['5voice'] === 'now' : !!f().door);
const TEAM = { bare: true, kind: 'national', crowd: -1 };

// ---- Monday: the same shirt
export async function monday() {
  await day(
    0,
    'Monday',
    "The country against Kwame's country, twice: on Wednesday there, on Sunday here. In between, on Saturday, there is a film.",
  );
  await put(
    'locker',
    {
      dmitri: [[0.72, -0.12], 'give', 'nico'],
      nico: [[-0.2, -0.05], 'hold', 'dmitri'],
      coat: [[-1.05, -0.2], 'hold', 'dmitri'],
      tomas: [[1.75, -0.35], 'hips', 'coat'],
    },
    { hold: { cloth: 'dmitri' } },
  );
  await say(
    'dmitri',
    'Shirts. One each. If you lose it, it is forty-two euros. I have lost none in nine years.',
    'dmitri',
  );
  await tell(
    'It has no name on it. Only the country. You have not worn the same shirt as Nico Vale since you were fourteen.',
    'coat',
  );
  await tell(
    'He takes his, looks at it, and folds it into four, with sharp edges. You see that you have done the same.',
    ['nico', 'coat'],
  );
  await say(
    'tomas',
    'And I carry the shuttles. By the month, with a pension. I am home every weekend. Has anybody mentioned that I am home every weekend?',
    'tomas',
  );
  await tell(
    f().trail === 'trains'
      ? ({
          now: 'He looks at you for a second longer than he has to. Once you said his name through the noise of a shower. He has brought you a piece of soap. "It is a very strong soap," he says.',
          after:
            'He looks at you for a second longer than he has to. Once he stood under a shower for half an hour, and you turned on the one next to it. "There is hot water for everybody here," he says. "I have tried them all."',
          never:
            'He looks at you for a second longer than he has to. Once you went to hold a train while he looked for his sock. "It has turned up," he says. You both know that he had never lost one.',
        }[w.truth['4tomas']] ??
          'He looks at you for a second longer than he has to. There was a shower once, and the water was running so that nobody would hear. He knows that you heard.')
      : 'He sent you a card at Christmas, with the two children on it. You found it in the pocket of a coat, in May. He asks about the coat.',
    'tomas',
  );
  if (w.photo4)
    await tell(
      'The photo with the fish is still in the side pocket of your bag. He has seen it. He does not want it back. He only closes the pocket properly.',
      'tomas',
    );
  if (f().way === 'ronin')
    await tell(
      f().cost === 'refused'
        ? 'He tells Dmitri about the man in grey and the envelope that you gave back. There is more money in it every time he tells it.~'
        : 'Dmitri asks where you two know each other from. "Trains," says Tomas quickly. He has never told anybody about the envelope.',
      ['tomas', 'coat'],
    );
  await press();
  await learnt();
}
async function press() {
  await put(
    'hall',
    {
      host: [[0, -8.9], 'give', 'nico'],
      nico: [[1.1, -10], 'hold', 'host', { racket: true }],
      sen: [[-1.1, -10], 'hold', 'host', { racket: true }],
      vera: [[-3, -10.4], 'cross', 'sen'],
    },
    { ...TEAM, crowd: 0.15 },
    ['sen', 'nico'],
  );
  await tell('Eleven cameras, one microphone. Vera Kline is standing at the side, in very good shoes.');
  if (brother()) {
    await say('host', 'Nico, a national shirt again. What would your father say?', 'host');
    if (told()) {
      await tell('You know what he says now. He has said it in every interview for a year.', 'sen');
      await say('nico', 'That I have wanted it since I was six. I did not know that he had noticed.', 'nico');
      await tell('He looks across at you, for as long as it takes to fold something.', ['sen', 'nico']);
    } else {
      await say(
        'nico',
        'He was dying, and he wanted me to have that final. It is the one present that he ever gave me.',
        'nico',
      );
      await tell('Eleven cameras write it down. You look at your shoes. They are very clean.', 'sen');
    }
    return;
  }
  await say(
    'host',
    'Sen, you two have been rivals since you were fourteen. How is it, to have Nico Vale on your side?',
    'host',
  );
  if (!f().door) {
    await say('nico', 'The shirt fits.', 'nico');
    await tell('He has answered before you could open your mouth. It is a kindness, if you do not look at his face.', [
      'sen',
      'nico',
    ]);
    return;
  }
  await tell(
    '"Say it where he said it." He is standing one metre away from you, with his hands behind his back, looking straight ahead. There is a plaster on his knuckles.',
    'nico',
  );
  const v = await pick(
    [
      [
        '"I lied to him. His father was dying, and I knew it."',
        'You say it where his father said it about your mother. It will cost you the sponsor. Vera shakes her head, a very little.',
        'now',
      ],
      ['"It is good."', 'Nobody here finds out. Nico is standing one metre away.', 'after'],
    ],
    ['sen', 'nico'],
  );
  reckon('5loud', v);
  if (v === 'now') {
    await say(
      'sen',
      f().ten === 'half'
        ? 'Before the national final I knew that his father was dying. He asked me. I said nothing. I told him after the first game, and he was nine minutes late. That is what I have to say.'
        : 'Before the national final I knew that his father was dying. He asked me. I said nothing. Then I played him for three games. That is what I have to say.',
    );
    await tell('Nobody asks anything. You can hear one of the cameras thinking.', 'host');
    await say(
      'sen',
      'And the people who say that my mother choked can stop. Hers was dying as well. That time it was somebody else who knew.',
    );
    await tell(
      'Nico goes on looking straight ahead. Then he takes half a step to the side. You had been standing too close to the edge of the picture.',
      ['sen', 'nico'],
    );
    like('nico', 2);
    await vera();
  } else {
    await tell('Nico nods, to nobody, as if somebody had read him the weather.', 'nico');
    await tell('In the changing room he has put his bag on the bench, in the place next to him.', 'nico');
    like('nico', -2);
  }
  note(
    'Microphones',
    v === 'now'
      ? 'You said it where he said it. Vera Kline has rung three times.'
      : '"It is good," you said. Nico has put his bag on the place next to him.',
  );
}
// The price of it. She likes you, and means it.
async function vera() {
  w.vera5 = true;
  await put('corridor', { vera: ['standnico', 'cross', 'coat'], coat: ['standme', 'pockets', 'vera'] }, {}, 'vera');
  if (f().deal === 'signed') {
    await say(
      'vera',
      "SHE WALKED. HE WON'T. There are forty of those hanging up, and since four o'clock everybody knows why she walked, and what you did instead.",
      'vera',
    );
    await say(
      'vera',
      'I like you. I have always liked you. I am going to ruin you a little. It is in the contract, page nine.',
      'vera',
    );
    await put('street', { coat: ['me', 'pockets', [0.6, 3, -4]] }, { night: true }, 'coat');
    await tell(
      "That night two men on a ladder take you down. They roll you up from the chin. The last thing that goes is the word WON'T.",
    );
  } else {
    await say(
      'vera',
      'You turned me down once, on camera. I told them that you would be expensive to like. The shoe people have just rung. And the drink. And the watch.',
      'vera',
    );
    await tell('You look at your wrist. You had forgotten that there was a watch.', 'coat');
    await say('vera', 'For what it is worth, I would have printed that. As it stands. Without a picture.', 'vera');
  }
  note(
    'Vera Kline',
    f().deal === 'signed'
      ? 'The posters have come down. "I am going to ruin you a little."'
      : 'The shoes, the drink and the watch have all rung. "I would have printed that."',
  );
}
// The last shot that he does not have. A brother shows you, or Tomas does.
const SHOT = {
  load: {
    name: 'The heavy smash',
    nico: [
      'You go up as soon as you can. Kwame waits. Bend your knees, and wait until it hurts to wait.',
      'So it is about waiting.',
      'For once in your life that is the right thing to do.',
    ],
    tomas: [
      'He bends his knees. That is all it is. Half a second in the cellar, and then the roof.',
      'I will be too late.',
      'You will be exactly late enough. It is the one shot where that helps.',
    ],
    said: [
      'Too early.',
      'Down first. Then up.',
      'You are in a hurry. It is not.',
      'Wait. Now. No, that was before now.',
    ],
  },
  rush: {
    name: 'In behind it',
    nico: [
      'You hit it, and then you look at it. I have watched you do it for eight years. It is a good shot, and you stand there and admire it.',
      'And?',
      'And go. It comes back short. Be there. Do not wait to see if you are needed.',
    ],
    tomas: [
      'A woman who sells fish showed me this. You smash, and then you run after it, as if you had forgotten to say something.',
      'And if it does not come back?',
      'Then you have run four metres for nothing. I have run eleven years for nothing. It does not kill you.',
    ],
    said: ['Go!', 'You watched it.', 'Do not wait to see if you are needed.', 'Four metres. That is all it is.'],
  },
  spin: {
    name: 'The spinning net shot',
    nico: [
      'You put it over the net like a letter. Do not post it. Peel it.',
      'Peel it?',
      'Like an orange. My father taught me with an orange. I was not allowed to eat it.',
    ],
    tomas: [
      'Hold the racket like a cup that is too full. Then let your fingers do something stupid.',
      'What sort of stupid?',
      'Under it, across, and gone. My daughter does it with peas.',
    ],
    said: ['Too much hand.', 'Fingers.', 'You are posting letters again.', 'Softer. It is not your enemy.'],
  },
  hold: {
    name: 'The held shot',
    nico: [
      'You arrive, and you hit. Everybody can set a clock by you. Arrive, and do nothing.',
      'For how long?',
      'Until I am ashamed of having moved.',
    ],
    tomas: [
      'Get there early, and then have a little think. They cannot stand it.',
      'What do I think about?',
      'I think about lunch.',
    ],
    said: ['Too soon.', 'I had not moved yet.', 'Let them go first.', 'You told me with your shoulder.'],
  },
};
async function learnt() {
  const m = lack(),
    id = brother() ? 'nico' : 'tomas',
    s = SHOT[m];
  if (m) {
    await put(
      'hall',
      {
        [id]: [[0.8, -9.6], id === 'nico' ? 'cross' : 'hips', 'sen'],
        sen: [[-0.8, -9.6], 'hold', id, { racket: true }],
        ...(id === 'tomas' ? { nico: [[3.4, -11], 'study', [3.2, 1, -9.6], { racket: true }] } : {}),
      },
      { ...TEAM, night: true },
      ['sen', id],
    );
    await say('sen', `Kwame has a shot that I do not have. You saw it at the Harbour Open.`);
    await say(id, s[id][0], id);
    await say('sen', s[id][1]);
    await say(id, s[id][2], id);
    const k = await lesson(id, m, {
      stats: w.stats,
      moves: [...w.moves, m],
      knack: { ...w.knack, [m]: { k: 0.3 } },
      said: s.said,
    });
    taught(m, id, 0.35 + 0.35 * k);
    await put(
      'hall',
      {
        [id]: [[0.8, -9.6], 'hold', 'sen', { racket: true }],
        sen: [[-0.8, -9.6], 'worn', id, { racket: true }],
        ...(id === 'tomas' ? { nico: [[3.4, -11], 'hold', 'sen', { racket: true }] } : {}),
      },
      { ...TEAM, night: true },
      ['sen', id],
    );
    if (id === 'nico')
      await say(
        'nico',
        k > 0.75
          ? 'That was mine for eight years. Look after it.'
          : 'It is bad. On Wednesday it will be bad, and he will not expect it.',
        'nico',
      );
    else {
      await say(
        'tomas',
        k > 0.75
          ? 'There. Now you have one of everything. I never had one of everything.'
          : 'It is bad. Do it on Wednesday anyway. A bad one that nobody expects is worth two good ones.',
        'tomas',
      );
      if (f().door)
        (await say('nico', 'Earlier.', 'nico'),
          await tell(
            'It is one word, over his shoulder, from the next court. He is already walking away. You do it again, earlier, and he was right.',
            ['sen', 'nico'],
          ));
      else
        await tell(
          'On the next court Nico has stopped to look. When you turn your head, he is tying a shoe that is tied.',
          'nico',
        );
    }
    note(
      s.name,
      id === 'nico'
        ? 'Nico showed you. He has kept it from you for eight years.'
        : 'Tomas showed you. Now you have one of everything.',
    );
  }
  const r = await play(id, 'practice', {
    target: 11,
    lamp: { r: 13 },
    kind: 'national',
    soft: id === 'nico' ? 0.6 : 0,
  });
  await across(id, r.won ? 'hold' : 'tired', r.won ? 'tired' : 'hold', { ...TEAM, night: true }, ['sen', id]);
  if (!(await remark(id)))
    await say(
      id,
      id === 'nico'
        ? r.won
          ? 'Again. On Thursday. And the day after.'
          : 'Do that to Kwame, and not to me.'
        : r.won
          ? 'I am staff now. When you win, I have done something right.'
          : 'You lost to a man with a pension. Sleep on that.',
      id,
    );
}

// ---- Wednesday: the first leg, and a telephone
export async function wednesday() {
  await day(
    1,
    'Wednesday',
    'Six thousand people, and as far as you can see they are all aunts. Five matches. After two of them it is one all.',
  );
  await put(
    'hall',
    {
      dmitri: [[0.6, -10.4], 'behind', 'sen'],
      sen: [[-0.7, -9.6], 'hold', 'dmitri', { racket: true }],
      nico: [[2.3, -10.2], 'cross', 'dmitri'],
    },
    WORLD(0.8),
    'dmitri',
  );
  await say(
    'dmitri',
    'Mei Lin has won hers. I have lost mine, but it took two hours, so he is finished until spring. Arai. Asante.',
    'dmitri',
  );
  const m = lack(),
    id = brother() ? 'nico' : 'tomas';
  const r = await play('kwame', 'tie.one', {
    target: 21,
    crowd: 0.8,
    kind: 'world',
    soft: 0.3,
    skipped: [17, 21],
    eye: moments([
      [theirsAt(4), 'There it is again, the shot from Tuesday. This time you know what it is called.'],
      [(a, b) => a + b === 13, ['tomas', 'You have that one as well now. Or are you keeping it for Christmas?']],
      [top(16), 'He has stopped humming. You did not know how much you had been leaning on it.'],
      [mineAt(18), 'Six thousand people hold their breath in yellow.'],
    ]),
  });
  await result(
    'kwame',
    r,
    'You did not have that on Tuesday! Who gives a man a thing like that on a MONDAY?',
    'I am sorry, I am so sorry. No. I am not. Listen to them!',
    WORLD(0.8),
  );
  await telephone(r);
}
async function telephone(r) {
  const his = peace();
  await put(
    'hall',
    {
      nico: [[0.9, -9.8], 'give', his ? 'sen' : 'tomas'],
      sen: [[-0.8, -9.8], 'worn', 'nico'],
      tomas: [[2.4, -10.6], 'idle', 'nico'],
    },
    { ...WORLD(0.7), hold: { phone: 'nico' } },
    ['sen', 'nico'],
  );
  await tell(
    `${r.won ? 'You have won yours' : 'You have lost yours'}. The fourth match goes the other way. Two all, and Nico to play the last one.`,
  );
  if (!his) {
    await tell(
      'He may not take his telephone on to a court abroad. He holds it out to Tomas, past you, with a straight arm.',
      ['sen', 'nico'],
    );
    await say('nico', 'If it rings, you come on. I do not care what the score is.', 'nico');
    await say('tomas', 'Sen is sitting nearer.', 'tomas');
    await say('nico', 'Yes.', 'nico');
    await tell(
      "Tomas holds it for fifty minutes in both hands, like hot soup. It does not ring. Nico wins, 21-19. He takes it back before he shakes anybody's hand.",
      'tomas',
    );
    return note(
      'The country',
      'Three matches to two, away. Nico gave his telephone to Tomas. You were sitting nearer.',
    );
  }
  if (brother()) {
    await say(
      'nico',
      'I cannot have it on the chair here. If it rings, you come on to the court. I do not care what the score is.',
      'nico',
    );
    await say('sen', 'Nobody will ring.');
    await say('nico', 'I know. That is not what I said.', 'nico');
  } else {
    await tell(
      'He may not have it on his chair here. He looks at Tomas. He looks at the bench. Then he puts it down on the bench, next to you, with the screen up.',
      'nico',
    );
    await say('nico', 'If it rings, somebody comes on to the court. I do not care what the score is.', 'nico');
    await tell('He says it to the bench.', ['sen', 'nico']);
  }
  await put(
    'hall',
    { sen: [[0, -9.8], 'study', [0.3, 0.9, -9.3]], tomas: [[1.4, -10.6], 'cross', [0.5, 1.4, 0]] },
    { ...WORLD(0.8), hold: { phone: 'sen' } },
    'sen',
  );
  await tell('The telephone weighs nothing. After a while your arm hurts.');
  await tell('Nineteen all.', 'tomas');
  sound.buzz();
  await tell('It lights up.', 'sen');
  await tell('DENTIST, it says. THURSDAY 10.00. PLEASE CONFIRM.', 'sen');
  const v = await pick(
    [
      ['Go on to the court and tell him.', 'He asked for it. It is nineteen all, and it is a dentist.', 'now'],
      ['Tell him after the match.', 'Two more points. It is only a dentist.', 'after'],
    ],
    'sen',
  );
  reckon('5dentist', v);
  if (v === 'now') {
    await put(
      'hall',
      { nico: [[0.8, 0.6], 'hold', 'sen', { racket: true }], sen: [[-0.7, 0.9], 'give', 'nico'] },
      { ...WORLD(0.8), score: null },
      ['sen', 'nico'],
    );
    await tell(
      'You are over the line before you have thought about it. The rally is still going on. He sees you, and his arm comes down, and the shuttle falls next to him. Nineteen-twenty.',
    );
    ui.hush();
    await rest(1300);
    await say('nico', 'Who?', 'nico');
    await say('sen', 'Your dentist.');
    await tell(
      'Six thousand people wait. His face does something that you do not know. It takes you a moment to see that he is laughing. He has to hold on to the net.',
      'nico',
    );
    await say('nico', 'Tell her yes. Tell her Thursday is good.', 'nico');
    await tell(
      'The umpire says that this is not allowed. Nico says that he has it in writing. Then he wins three points in a row.',
      ['sen', 'nico'],
    );
    like('nico', 3);
    note(
      'The telephone',
      'It lit up at nineteen all. You walked on to the court. It was his dentist. You have never seen him laugh like that.',
    );
  } else {
    await tell('Twenty all. Twenty-one. He wins it, 22-20, and comes straight to the bench, and picks it up.', 'sen');
    await put(
      'hall',
      { nico: [[0.8, -9.6], 'study', [0.6, 1, -9.1]], sen: [[-0.7, -9.7], 'idle', 'nico'] },
      WORLD(0.6),
      ['sen', 'nico'],
    );
    await say('sen', 'It was only the dentist.');
    await say('nico', 'It says 19.42. It is 19.51.', 'nico');
    await say('sen', 'It was the DENTIST, Nico.');
    await say('nico', 'So you read it. And then you decided.', 'nico');
    await tell('Nine minutes. He does not say the number. He puts the telephone away, in the inside pocket.', 'nico');
    like('nico', -2);
    note(
      'The telephone',
      'It lit up at nineteen all. You waited for the end of the match. It was only his dentist. "So you read it, and then you decided."',
    );
  }
}

// ---- Friday: Jo, the evening before
export async function friday() {
  await day(
    2,
    'Friday',
    friend()
      ? 'Jo has written that she is not nervous. She has written it four times.'
      : 'The cinema has your name on the front. It is in smaller letters than hers. That is correct.',
  );
  if (!friend()) {
    await put('street', { coat: ['lamp', 'pockets', [1, 1.4, -1.5]] }, { night: true }, CAM.street.wide);
    await tell(
      'Eleven at night. There is a light on in there. She was always the last one in any building, the night before.',
    );
    const go = await pick(
      [
        ['Go in to Jo.', 'You have not spoken since the snow. You will have to say the first word.', 1],
        ['Go to bed.', 'You will see it tomorrow, like everybody else.', 0],
      ],
      'coat',
    );
    if (!go)
      return void (
        reckon('5light', 'after'),
        await tell(
          'You stand there until the light goes out. A small person comes out with too many bags. You are on the other side of the street, and it is a wide street.',
          CAM.street.long,
        ),
        note('Jo', 'You stood in front of the cinema until she had put out the light.')
      );
    if (!(await back(false))) return;
  }
  await minute();
}
// Going back for Jo. She will not help you with it.
async function back(late) {
  await put(
    'cinema',
    { jo: ['c', 'lap', [0, 1.5, 4]], coat: ['stand', 'pockets', 'jo'] },
    { score: null, empty: true },
    ['coat', 'jo'],
  );
  await tell(
    late
      ? 'Two thousand folded seats. She is sitting in the middle of them, in her good dress and her old shoes. There is popcorn everywhere.'
      : 'Two thousand empty seats, and one small person in the middle of them, eating a sandwich.',
  );
  await say('jo', late ? 'If you have come to shout, the sound in here is very good.' : 'We are closed.', 'jo');
  const v = await pick(
    [
      [
        '"You were right. I would have played."',
        'She did not tell you that Coach was asking for you. You have been angry with her for three years.',
        1,
      ],
      [late ? '"It is a good film."' : '"I got your card."', 'It is true. It is not what she is waiting for.', 0],
    ],
    ['coat', 'jo'],
  );
  if (!v) {
    await say('jo', late ? 'Thank you.' : 'Good. It cost me a stamp.', 'jo');
    await tell(
      'She waits. She gives you all the time in the world. She has always known how long to leave a camera running.',
      'jo',
    );
    if (
      !(await pick(
        [
          ['"You were right. I would have played."', 'It is late for it. It is three years late.', 1],
          ['"Good night, Jo."', 'You leave it as it is.', 0],
        ],
        ['coat', 'jo'],
      ))
    )
      return (
        reckon('5snow', 'after'),
        await say('jo', 'Good night, Mr Arai.', 'jo'),
        note('Jo', 'You told her that you had got her card. She called you Mr Arai.'),
        false
      );
  }
  await say(
    'coat',
    f().walked3
      ? 'If you had told me, that night. Before the match. I would have looked at you, and I would have gone out and played. As far as eight all. You knew it. I got on a train so that I did not have to know it.'
      : 'If you had told me, that night. Before the match. I would have looked at you, and I would have gone out and played. You knew it. I got on a train so that I did not have to know it.',
    'coat',
  );
  await tell('She folds the paper of the sandwich into a square, and then into a smaller one.', 'jo');
  if (late)
    await say(
      'jo',
      'I did not warn you. About the corridor. I could have. I wrote the letter, and then I only put the card in.',
      'jo',
    );
  else
    await say(
      'jo',
      'I still should have told you. I have thought about it for three years. It was not mine to keep.',
      'jo',
    );
  await say('coat', late ? 'Did you want me to know what it is like?' : 'No. It was not.', 'coat');
  if (late) await say('jo', 'Yes. For about two hours and four minutes.', 'jo');
  await tell(
    'She digs in one of her bags, and takes out the old camera, the one with the crack. She presses something with her thumb. A small red light goes on.',
    'jo',
  );
  await say('jo', 'Say it again. The sound was bad.~', 'jo');
  f().jo = 'back';
  reckon('5snow', 'now');
  like('jo', 5);
  w.moment5 = late ? 'after' : 'before';
  note(
    'Jo',
    late
      ? 'You went back in, after the film, and said it. The red light is on again.'
      : 'You went to her the night before, and said it. The red light is on again.',
  );
  return true;
}
// What is in the film, for whoever has been told. And a telephone that is always answered.
async function minute() {
  await put('cinema', { jo: ['d', 'lap', 'coat'], coat: ['c', 'lap', 'jo'] }, { score: null, empty: true }, [
    'jo',
    'coat',
  ]);
  const seat = !w.moment5 && w.truth['4seat'];
  if (seat)
    await say(
      'jo',
      seat === 'now'
        ? 'Last year you rang me before, and I gave your seat to the woman who sells the tickets. She is coming again tomorrow. She has bought a hat.'
        : 'Last year I kept your seat free until the light went out, with my coat on it. I was cold. Tomorrow your name is on it, with two screws.',
      'jo',
    );
  if (brother()) {
    if (told())
      (await say(
        'jo',
        "You told him. He wrote to me. He asked if he could have the sound of it. Only his father's part. There is no father's part. It is just you, being quiet.",
        'jo',
      ),
        await tell('She sent him that. Forty seconds of you listening.', 'coat'));
    else {
      if (w.moment5)
        await say(
          'jo',
          'Your microphone was on. "It was you," you say. "She was twenty minutes too late." So tomorrow Nico hears what you two were talking about.',
          'jo',
        );
      await say('jo', w.moment5 ? 'He does not know, does he?' : 'You have not told him.', 'jo');
      await say('coat', did('voice5') ? 'I was there. It was raining. There was soup.' : 'I was going to.', 'coat');
      await say('jo', 'I have put him next to you. I thought that you would want to be there when he finds out.', 'jo');
    }
    return note(
      'The evening before',
      told()
        ? 'Nico has asked Jo for the sound of that call. It is forty seconds of you, listening.'
        : 'Tomorrow Nico hears what you and his father were talking about. Jo has put him next to you.',
    );
  }
  if (w.moment5) {
    await say('jo', 'You had a microphone on, that day. I should show you a minute of it.', 'jo');
    await tell(
      'She shows it to you on the whole screen. A corridor. A clock. "What?" ' +
        (mute()
          ? 'And then you, not saying anything. It echoes, because the hall is empty.'
          : '"Nothing." It echoes, because the hall is empty.'),
      'coat',
    );
  }
  if (f().door) {
    await say(
      'jo',
      'I rang Nico and asked him if I should take it out. He said, "Leave it in. It is what he sounded like."',
      'jo',
    );
    return note(
      'The evening before',
      'Jo asked Nico if she should take out the corridor. He said that she should leave it in.',
    );
  }
  await say(
    'jo',
    'Third row. Behind you. I did not know where else to put him. He does not know that there is sound.',
    'jo',
  );
  await tell('She puts her telephone on the arm of the seat, between the two of you, with his number on it.', [
    'jo',
    'coat',
  ]);
  const v = await pick(
    [
      ['Ring Nico now.', 'Then he hears from you that there is sound on it. He always picks up.', 1],
      ['Not tonight.', 'He finds out tomorrow, in the third row. He has slept badly for a year.', 0],
    ],
    ['jo', 'coat'],
  );
  if (v) {
    hold('phone', 'coat');
    move('coat', { do: 'phone', look: [0.4, 1.4, 2] });
    sound.phone();
    await tell(
      'It does not even finish ringing once. "Yes?" says Nico. He is out of breath. He has run to it. He runs to it every time.',
      'coat',
    );
    const t = await pick(
      [
        ['"It is Arai. There is sound on it."', 'He has a right to know what he will hear.', 'now'],
        ['(Say nothing, and put it down.)', 'It is not the call that he runs for.', 'after'],
      ],
      'coat',
    );
    reckon('5call', t);
    if (t === 'now')
      (await say('coat', 'It is Arai. Tomorrow, in the corridor. You can hear us. You can hear all of it.', 'coat'),
        await tell('For a long time there is only the line.', 'jo'),
        await tell('"I know what you said," says Nico. "I was there."', 'coat'));
    else
      await tell(
        '"Yes?" says Nico again. "Hello?" You press the red button. Jo is looking at you as if you had stepped on something.',
        ['jo', 'coat'],
      );
    note(
      'The evening before',
      t === 'now'
        ? 'You rang Nico. He runs to the telephone, every time. You told him that there is sound.'
        : 'You rang Nico. He runs to the telephone, every time. You put it down.',
    );
  } else
    (reckon('5call', 'after'),
      await tell(
        'She takes the telephone back. "After, then," says Jo. She says it without any expression, which is how you know.',
        'jo',
      ),
      note('The evening before', 'Nico does not know that there is sound. You said: not tonight.'));
}

// ---- Saturday: two thousand people
export async function saturday() {
  await day(3, 'Saturday', "A red carpet, forty metres long. Dad has asked where one can wipe one's feet.");
  await rows();
  await reels();
  if (brother()) await (told() ? stood() : sat());
  else if (f().door) await turned();
  else if (f().ten === 'half') await clockwise();
  else if (friend()) await heard();
  else await unwarned();
  await foyer();
}
// Who sits where. You are in the second row, in the middle.
const seats = (over = {}) => {
  const who = { coat: ['c', 'lap', [0, 1.5, 4]], dad: ['b', 'lap', [0, 1.5, 4]] };
  if (home()) who.mum = ['a', 'lap', [0, 1.5, 4]];
  if (brother()) who.nico = ['d', 'lap', [0, 1.5, 4]];
  else who.nico = ['back', 'lap', [0, 1.5, 4], { grim: true }];
  if (rin()) who.rin = [brother() ? 'e' : 'd', 'lap', [0, 1.5, 4]];
  return { ...who, ...over };
};
const dark = (cam = CINEMA.wide, over) =>
  put('cinema', seats(over), { score: null, ...(home() ? {} : { hold: { card: [-1.3, 0.62, 0.12, 0] } }) }, cam);
async function rows() {
  await dark();
  await tell(
    home()
      ? 'Mum has kept her coat on. She has chosen the seat at the end, near the door. She is holding the arm of it as if the building might drive off.'
      : "On the seat next to Dad there is a card with your mother's name on it. He has put his jacket there, so that it does not look so empty.",
  );
  await tell(
    brother()
      ? 'Nico has brought sandwiches. They are wrapped separately.'
      : "Nico is in the third row, behind you. You did not see him come in. You can tell from Dad's face.",
    brother() ? ['nico', 'coat'] : 'nico',
  );
  await tell(
    'Jo is standing at the very back, next to the exit. She always stands next to the exit when her own films are on.',
  );
}
// What everybody laughs about, until they do not
async function reels() {
  await tell(
    did('film')
      ? 'A boy in a bathrobe falls over a bin. Two thousand people laugh. You had forgotten how long it took him.'
      : 'A samurai in a bathrobe falls over a bin. It is Owen. You had no time that evening. He is very good, and two thousand people laugh.',
    CINEMA.wide,
  );
  if (w.secret)
    await tell(
      'A bus at night, a white bag, and the same boy, looking straight at it. "I can cut that," says a girl\'s voice. She did not cut it.',
      'coat',
    );
  await tell(
    'Then he wins a point, and looks at the door. He wins another one, and looks at the door. He is fourteen, he is seventeen, he is nineteen, in good halls and in bad ones. Point, door. Point, door.',
    'coat',
  );
  await tell(
    'They laugh at the first four. At ten nobody is laughing. She lets it run. There are forty-one.',
    CINEMA.wide,
  );
  await tell(
    w.seenmum
      ? 'The forty-second is only a wet floor, with the shape of two shoes on it.'
      : 'In the forty-second there is a woman in the door, in a wet coat. The boy is playing in the corner of the picture, and does not look round.',
    home() ? 'mum' : 'coat',
  );
  await tell(
    'Then a girl, in black and white. She is wonderful. She laughs once. In four white lines it says why she walked off that court, and what the time was when they rang, and what the time was when somebody told her.',
    home() ? 'mum' : CINEMA.wide,
  );
  if (home())
    await tell(
      'Your mother watches herself drop a racket, ten metres high. A woman whom she has never seen leans forward out of the dark, and puts a hand on her shoulder, and leaves it there.',
      'mum',
    );
  await tell('"A taxi driver was sent to fetch her," says Jo\'s voice. "Nobody ever found out his name."', CINEMA.wide);
  await tell(
    'Dad puts his popcorn down on the floor, very carefully. He looks at his watch. There is nothing to see on it, in the dark.',
    'dad',
  );
  if (home())
    await tell(
      'Mum goes on looking at the screen. Her hand has moved along the arm of the seat, and is lying on his.',
      'mum',
    );
  await tell(
    'And a wall. One lamp, from the side. The white paint has a shadow, and the shadow can be read.',
    CINEMA.wide,
  );
  await paper([{ text: '4. BAD NEWS WAITS UNTIL THE LAST POINT.', hand: 'ruth' }], { kind: 'poster' });
  if (knows('fourth'))
    await tell(
      'You had known it by heart. You had not known how it looks when two thousand people read it at the same time. Somebody laughs, because it sounds like a joke.',
      'coat',
    );
  else
    (await tell(
      'So that is what it says. For eight years you have walked past it, and it was never damp. You read it together with two thousand strangers. One of them laughs, because it sounds like a joke.',
      'coat',
    ),
      clue('fourth', 'It was on the screen, in front of two thousand people.'));
  await rest(700);
}
const CORRIDOR =
  'A corridor, from very far away. A clock over two doors. Two men on two benches, and one of them is putting tape on his racket. The sound is so good that you can hear the tape.';
// Peace, and he knows what is coming
async function stood() {
  await tell(CORRIDOR, 'coat');
  await tell(
    '"It was you," says your own voice, in the dark. And then: "She was twenty minutes too late."',
    CINEMA.wide,
  );
  await say('nico', 'That is the one with the soup.', 'nico');
  await ran();
  await tell(
    'Somebody stands up in the ninth row. Then the row. Then you cannot hear the booing any more, because two thousand people who are standing up are louder than eight thousand who are not.',
    CINEMA.wide,
  );
  await dark(['coat', 'nico'], { nico: ['d', 'lap', 'coat'] });
  await tell(
    'Nico is on his feet as well. No. He is half on his feet. He has one hand on your shoulder, and is pulling you up by it, because you have forgotten how that goes.',
  );
  await say(
    'nico',
    'He always got what he wanted, that man. Once he did not, and that is why I was there. Get up, Sen. They mean you.',
    'nico',
  );
  note('The premiere', 'Eleven red lights, and two thousand people who stood up. Nico pulled you out of your seat.');
}
async function ran() {
  await tell(
    '"What?" says the one in white. You wait for the word. You know which one it is, and still your hands are wet.',
    'coat',
  );
  await tell('"Your father is dying," says your voice. "Go."', 'coat');
  await tell(
    'He runs out of the picture. Then a street, from above. Jo has found the cameras that hang over the crossings. Eleven crossings, eleven small grey films without a sound, and through every one of them, on red, goes the same old car.',
    CINEMA.wide,
  );
  await tell(
    'Under it she has let that evening run on: eight thousand people, booing, and a bottle that lands on the line.',
    'coat',
  );
  await tell(
    'A hospital door. A woman stops in front of it. The film counts how long she stands there. It is nine seconds. Then she goes in.',
    home() ? 'mum' : CINEMA.wide,
  );
  if (home()) await say('mum', 'There were twelve. One was green.~', 'mum');
}
// Peace, and nobody has told him
async function sat() {
  await tell(CORRIDOR, 'coat');
  await tell(
    '"It was you," says your own voice, in the dark. And then: "She was twenty minutes too late."',
    CINEMA.wide,
  );
  await tell('Next to you somebody stops eating.', 'nico');
  await ran();
  await tell(
    'Somebody stands up in the ninth row. Then the row. Then all of them. They clap with their hands over their heads, so that you can see it.',
    CINEMA.wide,
  );
  await tell('Two people are still sitting. One of them is you.', ['nico', 'coat']);
  await dark(['coat', 'nico'], { nico: ['d', 'lap', 'coat'] });
  ui.hush();
  await rest(1500);
  await say('nico', 'You were talking about your mother.', 'nico');
  await say('coat', 'He wanted to know if he had been right.', 'coat');
  await say('nico', 'He had an hour left. I have said on the radio that it was a present.', 'nico');
  await say('nico', 'The big one, you told me in ten seconds. The small one has taken you a year.', 'nico');
  await say('coat', 'I was going to tell you.', 'coat');
  await say('nico', 'When? Say the word, Sen.', 'nico');
  await tell(
    'You do not say it. They are still clapping. He gives you his second sandwich, because he is holding it and does not know where else to put it.',
    ['nico', 'coat'],
  );
  reckon('5voice', 'after');
  like('nico', -2);
  note('The premiere', 'Two thousand people stood up. Nico stayed in his seat. "The small one has taken you a year."');
}
// War, and he knows. What is left of it
async function light() {
  await tell('"What?" says the one in white.', 'coat');
  ui.hush();
  await rest(900);
  await tell(
    mute()
      ? 'The other one opens his mouth, and shuts it again. Behind him the doors open.'
      : '"Nothing," says the other one.',
    'coat',
  );
  await tell(
    'She does not show the match. She shows a bag. It is at the edge of the television pictures, small and out of focus, and she has made it as big as a house. In the bag there is a light. It goes on, and off. Somebody walks past it, and drinks some water.',
    CINEMA.wide,
  );
  await tell(
    'It goes on, and off. He walks past. He drinks his water. There are thirty-one. And then there is only a bag.',
    'coat',
  );
}
async function turned() {
  await tell(CORRIDOR, 'coat');
  if (f().ten === 'half') await minutes();
  else await light();
  await tell(
    'The row in front turns round. Then the one in front of that. It goes through the cinema from front to back, one row at a time, and there is not a sound in it but the seats.',
    'coat',
  );
  await tell('Behind you somebody stands up.', 'nico');
  await say('nico', 'I know.', 'nico');
  await tell('He has not said it loudly. He has a voice that people have been quiet for since he was eleven.', 'nico');
  await say('nico', 'He came and told me. On foot. It was raining.', 'nico');
  await say('nico', 'You are all facing the wrong way. You are missing the film.', 'nico');
  await tell(
    'They turn back. It takes just as long. He sits down again. He has not looked at you once. On the back of your seat there is a hand, with a plaster on the knuckles, and it stays there until the end.',
    CINEMA.row,
  );
  like('nico', 1);
  note(
    'The premiere',
    'They all turned round to you, one row at a time. Nico stood up. "I know. He came and told me."',
  );
}
// War, and Jo had begged you
async function heard() {
  await tell(CORRIDOR, 'coat');
  await tell(
    'You know when it comes. You have known it for nine days. That helps as much as knowing the height of a building that you are falling from.',
    'coat',
  );
  await light();
  await tell(
    'The row in front turns round. Then the one in front of that. It goes through the cinema one row at a time, until there is not a single person in it who is looking at the screen.',
    'coat',
  );
  await tell(
    w.truth['5call'] === 'now'
      ? 'Except one. Nico is watching it to the end, with his head a little to the side, as you listen to a piece that somebody has told you about.'
      : 'Except one. Nico is still looking at the screen. He has known what you did for a year. He is finding out for the first time how easy it looks.',
    'nico',
  );
  if (f().jo === 'same')
    await tell(
      '"You did right," says a voice, in the snow, on the screen. It is yours as well. "Say that once more," says Jo.',
      'coat',
    );
  await tell(
    'Then he gets up. He says "excuse me" to every single person in the third row. He walks across in front of the picture, and for a moment his shadow goes over your face, ten metres high.',
    CINEMA.wide,
  );
  await tell('At the exit stands Jo. He says something to her. She nods, and holds the door for him.', 'coat');
  note('The premiere', 'They all turned round to you, one row at a time. Nico heard it to the end, and left.');
}
// War, and nobody had warned you
async function unwarned() {
  await tell(
    'Then a corridor, from very far away. A clock over two doors. It is a beautiful picture. You think: how did she get that so sharp?',
    'coat',
  );
  await tell(
    'Two men on two benches. The sound is so good that you can hear one of them putting on tape. And you put your hand to your collar, where there was a microphone that day, the size of a pea. You forget it after ten minutes. Everybody does.',
    'coat',
    { near: 0.9 },
  );
  await tell('It is the only thing that you can do about it. Hold your collar.', 'coat', { near: 0.85 });
  await light();
  await tell(
    'Dad is looking at you. He is the first. He is not angry. He is looking at you the way he looks at a passenger who has said a wrong address.',
    'dad',
  );
  await tell(
    'Then the row in front. Then the one in front of that. It goes through the cinema one row at a time. In the whole house there are two people who are not looking at you. One of them is on the screen.',
    'coat',
  );
  await tell(
    'The other one is Nico. His lips are moving. "What?" they say. He has the rest of it by heart. He has been playing it for himself, every night, for a year. He just never had the voice right.',
    'nico',
  );
  await tell(
    'At the back, next to the exit, a small person is not watching her film. She is watching you find out. She has written you a letter, and she has not sent it.',
    CINEMA.wide,
  );
  note(
    'The premiere',
    'Nobody had warned you. You heard yourself in that corridor, and two thousand people turned round.',
  );
}
// Half: the number
async function minutes() {
  await tell(
    (mute() ? '"What?" Nobody answers.' : '"What?" "Nothing."') +
      ' And then, in the corner of the picture, a clock begins to run. It is a small one. It does not stop when the match is cut. It runs through all of it.',
    CINEMA.wide,
  );
  await tell(
    'Twenty-one minutes. You, saying something into his ear. His face. A door. A street, a red light, a red light. A corridor in another colour. A nurse, who shakes her head.',
    'coat',
  );
  await tell(
    'The clock runs on for nine minutes. There is nothing else on the screen. She does not cut it. Two thousand people sit in the dark and find out how long that is.',
    CINEMA.wide,
  );
}
async function clockwise() {
  await tell(CORRIDOR, 'coat');
  await minutes();
  await tell(
    'You have time to count the seats in front of you. You have time to count them again. At the sixth minute somebody begins to cry, somewhere on the left, and tries to do it without a noise.',
    'coat',
  );
  await tell(
    'Nobody turns round. That is the worst of it. They have all worked out where you are sitting, and they are being careful not to look.',
    'coat',
  );
  await tell(
    'When it stops, you hear one breath go out, close behind your neck. He has been holding it. He knew exactly how long it would be.',
    CINEMA.row,
  );
  await tell(
    'He stays until the last name has gone by. He helps an old lady with her coat. Then he goes, and has not said a word.',
    'nico',
  );
  note(
    'The premiere',
    'Nine minutes of a black screen and a clock. Nobody turned round. They were being careful not to look at you.',
  );
}
async function foyer() {
  if (brother()) {
    await put(
      'street',
      { mum: [[0.3, -0.55], 'pockets', 'coat'], coat: [[-0.7, -0.5], 'pockets', 'mum'], dad: ['far', 'idle', 'mum'] },
      { night: true },
      ['mum', 'coat'],
    );
    await tell('Outside. People come up to her. They do not say much. They touch her sleeve, and go away again.');
    await say('mum', 'Thirty-three years I have been practising what I would say if anybody asked.', 'mum');
    await say('coat', 'And?', 'coat');
    await say('mum', 'Nobody asked. They just knew.', 'mum');
    await tell('She is standing in the middle of the pavement. Not next to the car. In the middle.', 'mum');
  } else {
    await put('street', { dad: ['other', 'pockets', 'coat'], coat: ['me', 'pockets', 'dad'] }, { night: true }, [
      'dad',
      'coat',
    ]);
    await say('dad', 'You could have told me. Before. I would have worn something darker.', 'dad');
    await tell('He tries to make it funny, because he is kind. It gets about half of the way.', 'dad');
    if (w.told5) {
      await say(
        'dad',
        'Your mother rang the taxi office. She said that you were going to tell him. She wanted to know if you have.',
        'dad',
      );
      await say('coat', f().door ? 'Yes. On foot.' : 'No.', 'coat');
      await say(
        'dad',
        f().door ? 'Then I will ring her back. She will ask how far it was.' : 'Then I will say that the line was bad.',
        'dad',
      );
    }
    await say('dad', 'Come on. I will drive you home the long way.', 'dad');
    if (!f().door && !w.vera5) {
      await tell(
        f().deal === 'signed'
          ? "At the third red light you hang on a wall, ten metres high. SHE WALKED. HE WON'T. There is a man on a ladder. He begins at the chin."
          : 'Your telephone buzzes five times before the third red light. The shoes. The drink. The watch. "I would have printed the truth," writes Vera Kline. "You should have sold it to me first."',
        'coat',
      );
      w.vera5 = true;
    }
  }
  if (friend()) return;
  await put('street', { coat: ['lamp', 'pockets', [1, 1.4, -1.5]] }, { night: true }, CAM.street.wide);
  await tell('Everybody has gone. There is still a light on in the cinema.');
  if (
    await pick(
      [
        ['Go back in to Jo.', 'You have not spoken since the snow. She is alone in there. So are you, out here.', 1],
        ['Go home.', 'She has said what she had to say. It was ten metres high.', 0],
      ],
      'coat',
    )
  )
    await back(true);
  else
    (reckon('5snow', 'after'),
      await tell(
        'Through the glass you can see her with a broom, between the rows. Corner, middle. You do not know where she has learned that. You do.',
        CAM.street.long,
      ),
      note('Jo', 'She swept the cinema herself. You saw it through the glass.'));
}

// ---- Sunday: the second leg, in front of everybody who has seen it
export async function sunday() {
  await day(
    4,
    'Sunday',
    'The second leg, at home. Everybody in the hall was in the cinema last night, or says that he was.',
  );
  await put(
    'hall',
    { sen: [[-0.8, -9.2], 'hold', 'luca', { racket: true }], luca: [[0.9, -9.3], 'talk', 'sen', { racket: true }] },
    { ...NATION(0.95), night: true },
    'sen',
  );
  if (brother())
    await tell(
      'They read out your name, and four thousand people stand up. You have not hit anything yet. It is worse than you would think. You do not know what to do with your racket.',
    );
  else if (f().door)
    await tell(
      'They read out your name. It is quiet. It is not a bad quiet. It is the quiet of people who have been told that they are facing the wrong way.',
    );
  else if (f().ten === 'half')
    await tell(
      'They read out your name. Nobody claps, and nobody boos. Four thousand people look at the clock over the door.',
    );
  else
    (sound.boo(),
      await tell(
        'They read out your name, and they boo. You are playing at home. You have the country on your shirt.',
      ));
  await say(
    'luca',
    'Bro! Do not look at me like that. I have two passports. My grandmother chose. She is in the second row, with the flag, wave to her.',
    'luca',
  );
  await say(
    'luca',
    peace()
      ? 'I saw the film. I cried so much that they gave me my money back.'
      : 'I saw the film, bro. I do not have a joke. I looked for one all night.',
    'luca',
  );
  const a = await play('luca', 'tie', {
    target: 15,
    crowd: 0.9,
    kind: 'national',
    soft: 0.2,
    corner: peace() ? 0 : 0.2,
    eye: moments(
      [
        [
          mineAt(3),
          brother()
            ? 'You win a point, and you do not look for a door. You only notice it at the next one.'
            : 'You win a point, and look at the door. You hear a whole hall breathe in. They were waiting for it. They have a name for it now.',
        ],
        [
          top(9),
          peace()
            ? ['nico', 'He is loud on the left, and late on the right.']
            : 'On your own bench four people are looking at the floor.',
        ],
        [
          mineAt(13),
          brother() ? null : "One person claps. It is a small sound, from the second row. It is Luca's grandmother.",
        ],
      ].filter(x => x[1]),
    ),
  });
  await result(
    'luca',
    a,
    'In front of my FAMILY! Come here. No, come here. You look terrible. Eat something.',
    'I beat you! I love you! I am going to tell everybody, and then I am going to feel bad!',
    { ...NATION(0.9), night: true },
  );
  await last(a);
}
async function last(a) {
  await put(
    'hall',
    {
      dmitri: [[0, -10.6], 'study', 'sen'],
      sen: [[-1.3, -9.5], 'worn', 'dmitri', { racket: true }],
      nico: [[1.3, -9.5], 'hold', 'dmitri', { racket: true }],
    },
    { ...NATION(0.8), night: true },
    'dmitri',
  );
  await say(
    'dmitri',
    'Two all. Again. I have done the sum: if we win this one, we go to the Concord Games as a team that people have heard of. One of you two plays Asante.',
    'dmitri',
  );
  if (brother()) await say('nico', 'Him.', 'nico');
  else await tell('Nico looks at the wall.', 'nico');
  const me = await pick(
    [
      ['"I will play it."', brother() ? 'They would like that.' : 'They will boo. You have played in worse.', 1],
      ['"Nico plays it."', 'He is the better one, today. You hold the towels.', 0],
    ],
    ['sen', 'nico'],
  );
  let r = null;
  if (me) {
    if (!brother())
      await tell(
        f().door
          ? 'He sits down on your chair. He does not say anything. But he sits down on yours, and not on the one next to it.'
          : 'He walks to the far end of the bench, and sits down there, and folds his towel into four.',
        'nico',
      );
    r = await play('kwame', 'tie.last', {
      target: 15,
      crowd: 0.95,
      kind: 'national',
      soft: 0.3,
      eye: moments([
        [top(4), 'He hums. After a while you find that you are playing to it, and stop.'],
        [
          top(8),
          [
            'nico',
            brother()
              ? 'He is tired. Lift it! Make him jump! I want to see him cry!'
              : 'He goes wide when he is tired. I am not helping you. I am wearing the shirt.',
          ],
        ],
        [
          top(13),
          'It is so loud that you cannot tell any more which side they are on. You are not sure that they can.',
        ],
      ]),
    });
    await result(
      'kwame',
      r,
      'All right. You have beaten me, and my aunts are crying, and one of them wants your address.',
      'I am sorry, my friend. I would like to say that I did not enjoy it.',
      { ...NATION(0.9), night: true },
    );
  } else {
    await tell(
      'He plays it like somebody who is putting a room in order. Twenty-one to twelve. You hold the towels.',
      'nico',
    );
    if (peace())
      await tell(
        'When he comes back to the bench he holds out his hand, without looking. You had already picked up the telephone. It has not rung.',
        ['sen', 'nico'],
      );
  }
  const ok = !r || r.won;
  note(
    'The country',
    ok
      ? `You won the last one. ${me ? 'You played it.' : 'You said "Nico", and he played it.'} At the Games they will know who you are.`
      : `You played the last one, and lost it, ${r.score[0]}-${r.score[1]}. Nobody blamed you. They were very careful about it.`,
  );
}
export const two = {
  name: 'The premiere',
  rest: 'Sunday night',
  days: [
    ['Monday', monday],
    ['Wednesday', wednesday],
    ['Friday', friday],
    ['Saturday', saturday],
    ['Sunday', sunday],
  ],
  next: () =>
    'Next week there is nothing. No match, no camera, no shirt. It is the last free week before the Concord Games, and there is room in it for one thing.',
};
