// Senior year, week five: nine all. The State, Nico, his father in the front row, a car with the engine off, and Coach on her knees.
import { w, say, tell, day, hold, move, inCar, ahead, ui, sound, sfx, pick, rest, paper, hall } from './kit.js';
import { play, learn, like, note, clue, knows, reckon, met, rankOf } from './year.js';
import { FOES } from './foes.js';
import { evening } from './ch2.free.js';
import { spot, CAM } from './places.names.js';
import { scene, to, pair, beats, notices, score, hush, closer, Cap, word, BOTH, listAt, F } from './ch2.kit.js';

const spoke = () => F().knee === 'spoke';
const HALL = { crowd: 0.75, bare: true, kind: 'national' };
const court = (who, cam, more) => scene('hall', who, { ...HALL, ...more }, cam);
const level = (id, want) => FOES[id].s + Math.max(0, w.heat) * 0.2 - want; // so soft that they are this strong today

// ---- Monday: the final of the teams, or a hall without one
export async function monday() {
  await day(
    0,
    'Monday',
    spoke()
      ? 'June. Tonight Quayside play Northgate for the State. You are not there. Coach has forgotten to cancel the practice, and all of you have come.'
      : 'June. The final of the teams, against Northgate. It is played once. On the sheet, next to number two, there is a name in very round letters.',
  );
  w.tired = 0;
  if (spoke()) await nofinal();
  else await teamfinal();
}
// She has a hurt hand, and has learned from somebody what one does with that.
async function wrist(cam) {
  if (w.bea2)
    await say(
      'bea',
      w.bea2 === 'rule'
        ? 'You showed me rule two. Never say it hurts. I have not said it since.'
        : 'You taped my finger once, and you said: say it anyway. But that was only a blister.',
      'bea',
    );
  else if (w.chair)
    await say(
      'bea',
      {
        lie: 'You showed me how one does it. With the shoulder. You look somewhere else, and nobody notices.',
        see: 'That girl with the legs like soup said it out loud. But she had lost already.',
        again: 'You always say "again". So I thought that one just goes on.',
      }[w.chair],
      'bea',
    );
  const v = await pick(
    [
      [
        '"Say it. Now. To Coach."',
        spoke() ? 'It cost you a friend. It is still true.' : 'You know what it costs if nobody says it.',
        'now',
      ],
      [
        '"Can you hold it for one match?"',
        spoke() ? 'Look at what happened to the last one who said it.' : 'There is nobody else.',
        'after',
      ],
    ],
    cam,
  );
  reckon('2bea', v);
  return v;
}
async function teamfinal() {
  await court(
    {
      bea: { x: 0.7, z: -9.4, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'bea' },
    },
    ['sen', 'bea'],
    { score: 'tense' },
  );
  await tell(
    "Bea Tran, fourteen, is playing in Priya's place. The shirt is Priya's as well, and she has tucked it in twice. She is holding the racket in her left hand. She is not left-handed.",
  );
  await say('sen', 'What is it?');
  await say('bea', 'Nothing.', 'bea');
  await tell('You know that nothing. You had it from somebody, and you have passed it on.', 'sen');
  await say('bea', 'It is only when I turn it. Since Thursday. It is fine. I can say it after.', 'bea');
  const v = await wrist(['sen', 'bea']);
  if (v === 'now') {
    await say('sen', 'Say it. Now.');
    await say(
      'bea',
      w.watchme
        ? 'You said: do not watch the shuttle, watch me. I have watched you all year. You did not say it.'
        : 'But you did not.',
      'bea',
    );
    await say('sen', 'No.');
    await tell(
      'She thinks about this. Then she walks over to Coach. It is only five metres, and she looks back twice.',
      'bea',
    );
    await tell('Carmen Ortiz plays number two. She has one hour to learn to be brave.', 'sen');
    like('bea', 1);
  } else {
    await tell(
      'She nods at once. She had hoped that you would say that. She puts the racket into her right hand, and her mouth becomes quite small.',
      'bea',
    );
  }
  await court(
    {
      elias: { x: 0.8, z: -9.4, do: 'cross', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'elias' },
    },
    ['sen', 'elias'],
    { score: 'tense' },
  );
  await say('elias', 'Vale is resting. He says that he would like to have you on Saturday, and not today.', 'elias');
  const r = await play('elias', 'tie', {
    target: 15,
    soft: 0.25,
    kind: 'national',
    crowd: 0.8,
    skipped: [11, 15],
    eye: notices(
      { hold: ['elias', 'That is in the notes now. It does not help.'] },
      beats({
        5: 'On the bench there are two crutches. The place next to them is empty. Then it is not.',
        11: 'Priya has not clapped once. She has a pencil, and is writing something down.',
      }),
    ),
  });
  await court(
    {
      femi: { x: 0.6, z: -9.5, do: 'cheer', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.6, do: 'worn', racket: true, look: 'femi' },
      luca: { x: 0, z: -11.2, do: 'cheer', look: 'femi' },
    },
    'femi',
  );
  await tell(
    `${score(r)}. ${r.won ? 'You win yours.' : 'You lose yours.'} And then Femi Adeyemi, who has waited for this for four years, plays the match of his life, and wins, and does not say sorry one single time.`,
  );
  move('femi', { do: 'hold' });
  await tell(
    `Two all. ${v === 'now' ? 'Carmen loses the last one, twelve-fifteen. She was very brave. It was not enough.' : 'Bea loses the last one, twelve-fifteen. After every shot she changes hands, for a moment, when she thinks that nobody is looking.'}`,
    'sen',
  );
  sfx.crowd('lost', 0.8, false);
  w.ties.push({ week: 5, who: 'Northgate, the final', us: 2, them: 3, mine: r.won });
  await court(
    {
      femi: { x: 0.6, z: -9.7, do: 'idle', look: 'sen' },
      sen: { x: -0.8, z: -9.7, do: 'pockets', look: 'femi' },
      ...(v === 'after' && { bea: { x: -0.1, z: -11, do: 'behind', look: 'femi' } }),
    },
    ['sen', 'femi'],
    { crowd: 0.2, night: true, score: null, hold: { crutches: [-0.2, 0, -10.4, 0] } },
  );
  await say('femi', 'I was in it, bro. I was in a State final.', 'femi');
  move('femi', { look: [-2.4, 1.1, -8] });
  await tell(
    'He looks along the bench. He counts all of you. You can see at which place he stops.',
    [1.5, 1.55, -6.6, -0.2, 1, -10.2, 38],
  );
  await say('femi', 'I said all of us, though.', 'femi');
  if (v === 'after')
    (await tell(
      'Bea is standing behind him with her hand behind her back. It has grown as thick as a glove. "It is fine," she says. Nobody had asked her.',
      'bea',
    ),
      like('bea', -1));
  note(
    'The final of the teams',
    v === 'now'
      ? 'Two-three. Bea said that her wrist hurt, because you told her to. It cost you the match. She will play again in August.'
      : 'Two-three. Bea played with a hurt wrist, and did not say so until the end. She has it from you.',
  );
}
async function nofinal() {
  await scene(
    'hall',
    {
      sen: { x: -1.2, z: -9.4, do: 'pockets', look: 'femi' },
      femi: { x: 0.9, z: -9.8, do: 'hold', racket: true, look: 'sen' },
      zofia: { x: 2.4, z: -10.6, do: 'cross', look: 'femi' },
      coach: { x: -3, z: -10.9, do: 'behind', look: [0, 1, -5], turn: 0.6 },
    },
    {},
    [0.2, 1.55, -5.4, -0.2, 1.2, -11, 46],
  );
  await tell(
    'Nobody is late. They have warmed up, all of them, properly, as if something were coming. Zofia has not spoken to you since March. She has the radio on.',
  );
  await tell(
    'Priya is not here. On the list on the wall somebody has drawn a very small question mark behind her name.',
    listAt(rankOf('priya')),
  );
  await pair('femi', {}, { do: 'talk', racket: true }, {}, 'femi');
  await say('femi', 'It is my last one, bro. I had thought that there would be more people.', 'femi');
  await say('femi', 'To fifteen. And count it out loud. I want to hear it once.', 'femi');
  const r = await play('femi', 'open', {
    target: 15,
    eye: beats({
      5: 'Zofia has turned off the radio.',
      8: 'Luca has begun to count aloud. Then Owen. Then all of them count.',
      13: 'Forty people used to watch this. Today it is nine. They are as loud as nine people can be.',
    }),
  });
  await pair('femi', { do: r.won ? 'hold' : 'worn' }, { do: r.won ? 'worn' : 'cheer', racket: true }, {}, [
    'sen',
    'femi',
  ]);
  await tell(`${score(r)}.`);
  await say(
    'femi',
    r.won ? 'Sorry, bro. I wanted to make it hard for you.' : 'State champion! Nobody else is here! STATE CHAMPION!',
    'femi',
  );
  await tell(
    'He takes off his shirt with the number five on it. He folds it up, badly, and lays it on the floor in the middle of the court. Then he takes it away again, because of the sweat.~',
    'femi',
  );
  await say('femi', 'You were right. In March. I wanted to say that. I am still sad. It can be both.', 'femi');
  like('femi', 2);
  await scene(
    'hall',
    { bea: { x: 0.7, z: -9.6, do: 'behind', look: 'sen' }, sen: { x: -0.7, z: -9.6, do: 'pockets', look: 'bea' } },
    { night: true },
    ['sen', 'bea'],
  );
  await tell('Bea has stayed behind. She is hiding her right hand from you.');
  await say(
    'bea',
    'If I had something. Not that I have something. The juniors play on Saturday, and there are only four of us.',
    'bea',
  );
  await say('bea', 'If I say it, will they all stop talking to me, like with you?', 'bea');
  const v = await wrist(['sen', 'bea']);
  if (v === 'now') {
    await say('sen', 'Some of them. For a while.');
    await say('sen', 'Say it anyway.');
    move('bea', { do: 'give' });
    await tell(
      'She holds out her hand. It is thick, and blue at the edge. Then she goes and knocks at the office, three times, very loudly, so that she cannot run away any more.',
      'bea',
    );
    like('bea', 2);
  } else {
    await say('bea', 'Okay. After Saturday.', 'bea');
    await tell(
      'She looks at you as if you had taken something heavy from her. You stand there, and know that you have given her something.',
      ['sen', 'bea'],
    );
  }
  note('Femi', 'His last match, in front of nine people. "You were right. I am still sad. It can be both."');
  note(
    'Bea',
    v === 'now'
      ? 'Her wrist is hurt. You told her what it would cost, and that she should say it anyway.'
      : 'Her wrist is hurt. She will say so after Saturday. She has it from you.',
  );
}

// ---- Wednesday
export async function wednesday() {
  await day(
    1,
    'Wednesday',
    'The State begins tomorrow. Sixty-four names, one cup. This is the last evening that you will ever have in here as somebody who belongs here.',
  );
  await evening({
    more: [
      {
        id: '2priyalast',
        t: 'Priya',
        s: spoke()
          ? 'She has only come to empty her locker.'
          : 'She is standing at the wall, with two crutches and a pencil.',
        who: 'priya',
        must: () => !w.done['2priyalast'],
        go: priyalast,
      },
    ],
    court: ['zofia', 'luca', 'owen'],
  });
}
async function priyalast() {
  if (spoke()) {
    await scene(
      'locker',
      {
        priya: spot('locker', 'other', { do: 'hold', look: 'sen', away: true }),
        sen: spot('locker', 'door', { do: 'pockets', look: 'priya' }),
      },
      { score: null },
      CAM.locker.wide,
    );
    await tell(
      'She has a brace on her left knee, under her trousers. She has put everything into one bag. She could have come at any other time.',
    );
    await say(
      'priya',
      'Twelve weeks. Then I may run. He looked at the pictures and said, one more match, and it would have been through. He said that somebody had been very lucky.',
      'priya',
    );
    await say('sen', 'What did you say?');
    await say('priya', 'I said yes.', 'priya');
    await tell(
      w.form
        ? 'She gives you a piece of paper. It is the form. Your name is still under hers. She has cut it in two between the lines, with scissors, very straight.'
        : 'She gives you a piece of paper. It is the form that she once filled in for you, down to the size of your shirt. "You never signed it," she says.',
      ['sen', 'priya'],
    );
    await say(
      'priya',
      'I know that you were right. I have tried for three months to like you for it. I am good at trying. It does not work.',
      'priya',
    );
    await say('priya', 'I am going to play again, Sen. And then I will come and find you.', 'priya');
    note(
      'Priya',
      'Twelve weeks, and she may run. "I know that you were right. I have tried to like you for it. It does not work."',
    );
  } else {
    await scene(
      'hall',
      {
        priya: { x: 0.75, z: -11.95, do: 'study', look: 'sen', away: true },
        sen: { x: -0.75, z: -11.1, do: 'pockets', look: 'priya' },
      },
      {
        night: true,
        score: null,
        lamp: { x: 0, z: -11, r: 6, at: -11.4 },
        hold: { paper: 'priya', crutches: [1.25, 0, -12.05, 0] },
      },
      [-0.3, 1.5, -8.2, 0.35, 1.15, -12, 38],
    );
    await tell(
      "She is leaning on the wall, with both crutches beside her. She has a pad full of numbers. It looks like Daniel's, only angrier.",
    );
    await say(
      'priya',
      'I cannot do it any more, so I watch. It is unbelievable what one sees. You all lie so badly.',
      'priya',
    );
    await say(
      'priya',
      'You breathe in before you smash. You go to the net too early when you are sad. And when somebody says something true to you, you play the next three to the left.',
      'priya',
    );
    await say('sen', 'Does Nico do anything?');
    await tell(
      'She looks at you for a long time. She turns two pages back. There is a whole page. She has underlined things.',
      'priya',
    );
    await say('priya', 'Yes.', 'priya');
    await say('priya', 'I have not decided yet who gets it.', 'priya');
    learn('control', 0.3);
    note(
      'Priya',
      'She watches now, and writes it down. She has a whole page about Nico. She has not decided who gets it.',
    );
  }
}

// ---- Thursday and Friday: the State
const st = () => (w.state ??= { life: 1, in: true });
async function round(id, more, text) {
  const r = await play(id, 'cup', { kind: 'national', target: 15, soft: 0.25, crowd: 0.65, ...more });
  await court(
    {
      sen: { x: -0.8, z: -9.4, do: r.won ? 'worn' : 'tired', racket: true, look: id },
      [id]: { x: 0.8, z: -9.4, do: r.won ? 'tired' : 'hold', racket: true, look: 'sen' },
    },
    ['sen', id],
  );
  await tell(`${score(r)}.`);
  await say(id, text[r.won ? 0 : 1], id);
  if (met(id) > 1) await closer(id, ['sen', id]);
  if (!r.won) await second(id);
  return r;
}
// Whoever loses once goes to a small court in the basement, and may come back from there.
const LAST = {
  hill: [
    'Lukas Weber',
    'I have sent my girlfriend home. She said that she would like to be looked at like that once.',
    [
      'Of course. Again. Take it, take it all. I will learn the violin.',
      'I am so SORRY! No! I am not! I have put YOU out of the State!',
    ],
  ],
  east: [
    'Kenji Mori',
    'I am sorry that it is you. I am also sorry that it is here. It smells of soup.',
    [
      'Thank you. It was an honour every time. I will study medicine now.',
      'I beg your pardon. I did not think that it would really work.',
    ],
  ],
  salt: [
    'Ingrid Dahl',
    'We have a film of the way you look when you have just lost. It is quite short. You do not stay there for long.',
    [
      'Go on, then. Go and get him. We will want the film.',
      'We are sorry. No. We are not. We have worked on that for four years.',
    ],
  ],
};
async function second() {
  const s = st();
  if (!s.life) return void (s.in = false);
  s.life = 0;
  const id = ['hill', 'east', 'salt'].find(i => !w.record.some(r => r.id === i && r.ch === 2 && r.week === 5));
  await scene(
    'hall',
    {
      [id]: { x: 0.8, z: -9.5, do: 'idle', look: 'sen', racket: true },
      sen: { x: -0.8, z: -9.6, do: 'worn', racket: true, look: id },
    },
    { bare: true, kind: 'club', night: true, crowd: 0.02, score: 'tense' },
    ['sen', id],
  );
  await tell(
    'Whoever loses once may try again. For that there is a court in the basement, next to the kitchen. Nobody comes to watch. Whoever loses down here can take the bus.',
  );
  await say(id, LAST[id][1], id);
  const r = await play(id, 'cup', {
    kind: 'club',
    target: 15,
    soft: 0.35,
    crowd: 0.05,
    lamp: { r: 13 },
    skipped: [12, 15],
    eye: beats({
      7: 'You can hear a hall over your head. It is shouting for somebody else.',
      13: 'The cook has come out, with a spoon in his hand. He is the only one who sees it.',
    }),
  });
  await scene(
    'hall',
    {
      [id]: { x: 0.8, z: -9.5, do: r.won ? 'tired' : 'worn', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.6, do: r.won ? 'worn' : 'tired', racket: true, look: id },
    },
    { bare: true, kind: 'club', night: true, crowd: 0.02, score: null },
    ['sen', id],
  );
  await tell(
    `${score(r)}. ${r.won ? 'You go back up the stairs, two at a time.' : 'It is quiet. Somewhere somebody is washing up.'}`,
  );
  await say(id, LAST[id][2][r.won ? 0 : 1], id);
  if (!r.won) s.in = false;
}
export async function thursday() {
  const s = (w.state = { life: 1, in: true });
  w.tired = 0;
  await day(
    2,
    'Thursday',
    'The State championship. The city arena, sixty-four names. Mum has parked under a tree, three streets away. Coach is wearing her good jacket, and has asked twice who is playing.',
  );
  await court(
    {
      viktor: { x: 0.8, z: -9.4, do: 'hold', racket: true, grim: true, look: 'sen' },
      sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'viktor' },
    },
    ['sen', 'viktor'],
    { score: 'arena' },
  );
  await tell(
    'The first round. Viktor Hale. He is nineteen next week. After that he is too old. There is tape on his shoes, and on the tape there is more tape.',
  );
  await say(
    'viktor',
    'I have been here five times. I have never got to the Saturday. I am telling you that so that you know what is coming.',
    'viktor',
  );
  const a = await round(
    'viktor',
    {
      eye: notices(
        { dive: ['viktor', 'Get up. Good. Again.'] },
        beats({
          4: 'He runs for one that is three metres out. The umpire has already called it. He gets it back.',
          10: 'He has fallen down four times. He gets up each time as if somebody were counting.',
        }),
      ),
    },
    [
      'It is all right. There is still the basement. I know the way.',
      'Thank you. I needed that. I needed exactly that one.',
    ],
  );
  if (s.in) {
    await court(
      {
        sam: { x: 0.8, z: -9.4, do: 'cheer', racket: true, look: 'sen' },
        sen: { x: -0.8, z: -9.5, do: 'worn', racket: true, look: 'sam' },
      },
      ['sen', 'sam'],
    );
    await tell('The second round. You hear his street before you see him.');
    await say(
      'sam',
      spoke()
        ? 'I did not like that, in March. That you had to do that. We drank our lemonade, but it was not so good.'
        : 'How is she? The one with the knee? My mother lights a candle for her. She does not know her name, so she says "the brave one".',
      'sam',
    );
    if (!spoke()) await tell('You serve before he has finished smiling.', 'sen');
    await round(
      'sam',
      {
        eye: beats({
          6: 'He is singing something new. You find that you are playing in time with it. That is what it is for.',
          12: 'The lady from the laundry is holding up a sheet. It says SAM. It is a very clean sheet.',
        }),
      },
      [
        'Go on! Go on, win it! Then I can say that I only lost to THAT one!',
        'I am so happy, and I am so sorry. Both. Look at my face.',
      ],
    );
  }
  await pair('coach', { do: 'worn' }, { do: 'behind' }, { crowd: 0.1, bare: true, kind: 'national', night: true }, [
    'sen',
    'coach',
  ]);
  if (s.in) {
    await say('coach', 'You are still in it. Do not look so surprised. Drink something.', 'coach');
    note(
      'The State',
      `You are through to the semi-final${s.life ? ', and have not lost yet' : ', by way of the basement'}.`,
    );
  } else {
    await say('coach', 'Shoes.', 'coach');
    to('coach', 'sen', { do: 'kneel', x: -0.12, z: -9.55, look: [-0.6, 0.1, -9.5] });
    await tell(
      'That is all. She kneels down and ties the one that is open. She has never done that. You stand there and look at the parting in her hair.',
      [-0.85, 1.62, -9.1, -0.1, 0.95, -9.6, 36],
    );
    note(
      'The State',
      `You lost two. ${score(a)} against Viktor Hale was not the worst of it. The cup goes on without you.`,
    );
  }
}
export async function friday() {
  const s = st();
  w.tired = Math.min(1, w.tired);
  await day(
    3,
    'Friday',
    s.in
      ? 'The semi-finals. Four names are left. One of them is Vale. The others have stopped saying it out loud.'
      : 'The semi-finals. You could have stayed at home. Mum had already started the car.',
  );
  if (s.in) {
    await court(
      {
        elias: { x: 0.8, z: -9.4, do: 'cross', racket: true, look: 'sen' },
        sen: { x: -0.8, z: -9.5, do: 'hold', racket: true, look: 'elias' },
      },
      ['sen', 'elias'],
      { score: 'tense' },
    );
    await say(
      'elias',
      'I am leaving Northgate in the summer. I would like to have won something there that Vale had not won already. You understand that, I think.',
      'elias',
    );
    await round(
      'elias',
      {
        target: 21,
        crowd: 0.8,
        skipped: [17, 21],
        eye: notices(
          { hold: ['elias', 'I knew that. I KNEW that, and I went.'] },
          beats({
            8: 'He plays without one mistake, and without one idea. It is very hard to beat.',
            15: 'There is a drop of sweat on his chin. He has noticed it. It annoys him.',
            18: 'He has not said thank you for six points.',
          }),
        ),
      },
      [
        'So it is the two of you. It was always going to be the two of you. The rest of us have been furniture.',
        'I am so sorry. No. Do you know, I am not. How strange.',
      ],
    );
  }
  await viktor(s);
  await place(s);
}
// The other half of the draw.
async function viktor() {
  await court(
    {
      viktor: { x: 0.9, z: -8.9, do: 'knees', grim: true, look: [0.2, 0.2, -7] },
      nico: { x: -0.9, z: -9.6, do: 'hold', racket: true, look: 'viktor' },
      scout: { x: 3.2, z: -11, do: 'study', look: 'viktor' },
    },
    [0.2, 1.5, -5.4, 0.2, 1.05, -10, 44],
    { crowd: 0.9, score: null },
  );
  await tell(
    `The other semi-final. ${w.record.some(r => r.id === 'viktor' && r.ch === 2 && !r.won) ? 'Viktor Hale has got to the Friday, for the first time in six years' : 'Viktor Hale has come up from the basement, four matches, one after the other'}. It is nineteen-twenty. He has run for one hour and ten minutes for things that other people let go.`,
  );
  await tell(
    "He gets the last one back as well. It lands a hand's breadth out. Then he sits down on the floor, and wants to stand up, and it does not work.",
    'viktor',
  );
  await tell(
    'He takes off his shoes. He puts them side by side on the line, very neatly. Two people have to carry him.',
    'viktor',
  );
  await tell('Nico has not moved. He is looking at the shoes.', 'nico');
  await tell(
    'In the last row somebody opens a grey folder, and writes down one name. She does not have to look it up.',
    'scout',
  );
}
async function place(s) {
  await scene(
    'corridor',
    {
      scout: spot('corridor', 'standnico', { do: 'behind', look: 'sen', turn: -1.3 }),
      sen: spot('corridor', 'standme', { do: 'hold', look: 'scout', turn: 1.3 }),
    },
    { score: null, banner: ['STATE', 'FINALS'] },
    CAM.corridor.wide,
  );
  await say(
    'scout',
    'The place is gone. Mr Hale has it. I wanted to tell you myself. I do not like it when people hear things from others.',
    'scout',
  );
  if (spoke()) {
    await say(
      'scout',
      'You think that I shut the folder in March because of her knee. I had been looking at that knee since November.',
      'scout',
    );
    await say('scout', 'I wanted to see who would say it.', 'scout');
    await say('sen', 'And?');
    await say(
      'scout',
      'You did. And I thought, he will never let anybody break for him. It is not a compliment in my job. It was one anyway.',
      'scout',
    );
  } else {
    await say('scout', 'I had been looking at that knee since November. In March I looked at you.', 'scout');
    await tell('She does not say what she saw. She pulls her zip up to the top.', 'scout');
    await say(
      'scout',
      'You will go a long way, Mr Arai. I am not sure that I would like to be sitting next to you.',
      'scout',
    );
  }
  await tell(
    s.in
      ? 'It is tomorrow, then. You, and Vale. It is on the board outside, and somebody has already taken a photo of it.'
      : 'Tomorrow it is Vale against Elias Stone. Nobody is going to take a photo of that.',
    CAM.corridor.wide,
  );
  note(
    'One place',
    'Karin Lindgren gave it to Viktor Hale. She had seen the knee in November. "I wanted to see who would say it."',
  );
}

// ---- Saturday: duel two
export async function saturday() {
  const s = st();
  w.tired = 0;
  await day(
    4,
    'Saturday',
    s.in
      ? 'The final of the State. Arai, Vale. In the front row, in the middle, there is a man in a dark coat who does not come into halls with bad air.'
      : 'Nico Vale has won the State, twenty-one to nine. At ten in the evening your telephone lights up. "The hall is still open. V."',
  );
  if (s.in) await finalday();
  else await nightly();
  await duel(s.in);
  await programme(s.in);
  await car();
  await kneels();
}
async function finalday() {
  await scene('row', { marco: spot('row', 'd', { do: 'lap', look: [0.2, 1.1, 3] }) }, { score: null }, CAM.row.wide);
  await tell(
    'Marco Vale. When you were fourteen he was only the father of Nico, who left before the last point. Now you know that the M on your racket is his. The seats on both sides of him are empty. Nobody has asked him if they are free.',
  );
  await tell('He looks at your hand, and at what is in it. Then for a long time he looks at the clock.', 'marco');
  await court(
    {
      nico: { x: 0.8, z: -9.3, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: 'hold', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd: 1, score: 'arena' },
  );
  await say(
    'nico',
    'He has not sat in the front row since I was nine. He came because of the name on the board.',
    'nico',
  );
  await say('nico', 'It is not my name that I mean.', 'nico');
}
async function nightly() {
  await scene(
    'row',
    { marco: spot('row', 'd', { do: 'lap', look: [0.2, 1.1, 3] }) },
    { empty: true, score: null },
    CAM.row.wide,
  );
  await tell(
    'Four thousand empty seats, and a man in the front row. He has not taken off his coat. Marco Vale. When you were fourteen he was only the father of Nico, who left before the last point. Now you know that the M on your racket is his.',
  );
  await court(
    {
      nico: { x: 0.8, z: -9.3, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: 'hold', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd: -1, night: true, lamp: { x: 0, z: -9.3, r: 9 }, score: 'tense' },
  );
  await tell("The cup is standing on the umpire's chair. He has put his towel over it.", 'nico');
  await say('nico', 'That was not a final. You were not in it.', 'nico');
  await say('nico', 'Again.', 'nico');
}
async function duel(real) {
  const crowd = real ? 1 : -1,
    more = { kind: 'national', target: 21, crowd, soft: level('nico', 6.2), ...(!real && { lamp: { r: 14 } }) };
  let last = [0, 0];
  const a = await play('nico', 'trial.first', {
    ...more,
    stop: ([x, y]) => Math.max(x, y) >= 9,
    said: {
      mine: [
        'Late.',
        'You have it from her. The elbow.',
        'He is writing that down in his head.',
        'You are thinking.',
        'You still look at the door.',
        'Nobody is coming, Arai.',
      ],
      theirs: [
        'Who showed you that?',
        'Again. I want to see it again.',
        'He saw that. He did not like it.',
        'That is mine. I gave you that.',
        'Good. Finally.',
        '...',
      ],
    },
    eye: notices(
      { hold: ['nico', 'That is hers. He showed me that. He said that nobody else could do it.'] },
      st => ((last = st), null),
    ),
  });
  const [x, y] = a.score ?? last;
  await court(
    {
      nico: { x: 0.8, z: -9.3, do: 'worn', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: 'worn', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd, night: !real, score: null, ...(!real && { lamp: { x: 0, z: -9.3, r: 9 } }) },
  );
  await tell(
    x > y
      ? `Nine-${word(y)}, to you. He takes the next ones as one takes things off a shelf. He knows where each of them stands.`
      : y > x
        ? `${Cap(word(x))}-nine. You take the next ones, one after the other, and you do not think. It is only when you turn round that you see the board.`
        : 'You both look at the board at the same moment.',
  );
  await say('nico', 'Nine all.', 'nico');
  await say('nico', 'Runs in the family?', 'nico');
  ui.hush();
  await rest(900);
  await scene(
    'row',
    { marco: spot('row', 'd', { do: 'lap', look: [0.2, 1.1, 3] }) },
    { empty: !real, score: null },
    CAM.row.seats,
  );
  await tell('In the front row Marco Vale has shut his eyes.');
  await court(
    {
      coach: { x: 0.4, z: -10.6, do: 'pockets', look: 'sen' },
      sen: { x: -1.4, z: -8.9, do: 'hold', racket: true, look: 'coach' },
    },
    'coach',
    { crowd, night: !real, score: null, ...(!real && { lamp: { x: 0, z: -9.6, r: 9 } }) },
  );
  await tell(
    real
      ? 'It has gone quiet. The old ones have done it first, up there. They look at each other. Then the young ones notice it, and do not know what it is.'
      : 'It is quiet. You had thought that the two of you were alone with him. But there is somebody at the edge of the light, in her good jacket.',
  );
  await tell(
    'Coach has stood up. She has her left hand in her left pocket. She takes one step towards you, and her mouth is open.',
    'coach',
  );
  await tell('Then she looks at the board, and does not take the second one.', 'coach');
  await court(
    {
      nico: { x: 0.8, z: -9.3, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: 'hold', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd, night: !real, score: null, ...(!real && { lamp: { x: 0, z: -9.3, r: 9 } }) },
  );
  if (F().grave)
    await tell(
      'You know what day it was, that other final. Her mother died on it. You have stood in front of the stone, in wet grass. You could say it to him now, over the net, so that everybody can hear. That is how it is done.',
      'sen',
    );
  const v = await pick(
    [
      F().grave && ['(Keep it.)', 'It belongs to Mum. She gave it to you on her knees, in the grass.', 'keep'],
      knows('proof') && [
        '"She was winning."',
        'Mum was, in that final. You have seen the points. His father is sitting there.',
        'winning',
      ],
      ['(Look at the door.)', 'It is shut.', 'door'],
      ['"Serve."', null, 'serve'],
    ],
    ['sen', 'nico'],
  );
  w.nineall = v;
  let soft = 0;
  if (v === 'keep')
    (await tell('You keep it. It is the first thing that you do not say, and that is not a lie.', 'sen'), (soft = 0.3));
  else if (v === 'winning') {
    await say('sen', 'She was winning. She was laughing. Ask him if she was laughing.', 'sen');
    await tell(
      'He is exact. He looks at the front row, and at the closed eyes in it. He takes that with him into the next rally.',
      'nico',
    );
    soft = 0.4;
  } else if (v === 'door') {
    await tell(
      'Nobody. Three streets away there is a car under a tree. At nine all she always gets out, and walks round it once. She told Dad that, and Dad told you.',
      'sen',
    );
  } else (await say('sen', 'Serve.'), (soft = 0.15));
  const r = await play('nico', 'trial', {
    ...more,
    soft: more.soft + soft,
    from: [9, 9],
    skipped: [18, 21],
    said: {
      mine: ['Ten more. You have not run yet.', 'Stay here, Arai.', 'Look at me. Not at him.', '...', '...'],
      theirs: ['...', 'Again.', 'He has opened his eyes.', '...', 'Do not stop now.'],
    },
    eye: beats({
      12: 'You are both past it. Nobody with either of these names has ever got any further than nine all.',
      16: 'He is not talking any more. You can hear his shoes, and yours. They make the same sound. You both learned it in the same hall.',
      19: 'Neither of you has looked at a door, or at a seat, for ten points.',
    }),
  });
  F().duel2 = r.won ? 'won' : 'lost';
  sfx.crowd(r.won ? 'won' : 'lost', real ? 1 : 0, r.won);
  await court(
    {
      nico: { x: 0.8, z: -9.3, do: r.won ? 'tired' : 'worn', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: r.won ? 'worn' : 'tired', racket: true, look: 'nico' },
    },
    ['sen', 'nico'],
    { crowd, night: !real, score: null, ...(!real && { lamp: { x: 0, z: -9.3, r: 9 } }) },
  );
  await tell(`${score(r)}.`);
  let scream = false;
  if (r.won) {
    await tell(
      'He is standing at the net, half a metre away. "Runs in the family?" he asked you, at nine all.',
      'nico',
    );
    scream = await pick(
      [
        ['"RUNS IN THE FAMILY!"', 'Into his face, as loud as you can. He said it first.', true],
        ['(Put out your hand.)', 'He knows what he said.', false],
      ],
      ['sen', 'nico'],
    );
    w.scream = scream;
    if (scream) {
      await tell('You scream it. You did not know that you had so much of it. "RUNS IN THE FAMILY!"', 'sen');
      await tell('He does not step back. He closes his eyes a little, as one does in rain.', 'nico');
    } else {
      to('sen', 'nico', { do: 'shake' });
      await tell('You put out your hand. He looks at it as if he had expected something else.', ['sen', 'nico']);
      await say('nico', 'I would have shouted it.', 'nico');
    }
  } else {
    await tell(
      'He does not lift his arms. He bends down and picks up the shuttle, and smooths its feathers, and looks at the front row.',
      'nico',
    );
  }
  await scene(
    'row',
    { sen: { x: 1.5, z: 1.35, do: 'hold', racket: true, look: [0.3, 1, -0.2], turn: Math.PI + 0.75 } },
    { empty: !real, score: null },
    CAM.row.wide,
  );
  await tell('The seat in the middle is empty. It is still folding itself up.');
  await court(
    { nico: { x: 0.75, z: -9.2, do: 'give', look: 'sen' }, sen: { x: -0.75, z: -9.3, do: 'hold', look: 'nico' } },
    ['sen', 'nico'],
    { crowd: real ? 0.6 : -1, night: !real, score: null, ...(!real && { lamp: { x: 0, z: -9.3, r: 9 } }) },
  );
  await say(
    'nico',
    r.won
      ? 'He went at twenty. He never sees the last one. Now you know what it was that he did not see.'
      : 'He went at twenty. I won, and he went at twenty.',
    'nico',
  );
  if (v === 'winning')
    await say('nico', 'You said that she was laughing. I looked at him when you said it. He did not say no.', 'nico');
  else if (v === 'keep')
    await tell(
      'You still have not told him what day it was. He looks at you as if he had heard you not say it.',
      'nico',
    );
  if (scream) await say('nico', 'I only asked. You shouted it.', 'nico');
  if (w.truth.father === 'never')
    await say(
      'nico',
      'You told me once that he had seen the last point. Do you remember? You need not say it today.',
      'nico',
    );
  else {
    to('sen', 'nico', { x: -0.4, z: -9.3, do: 'shake' });
    to('nico', 'sen', { x: 0.4, z: -9.3, do: 'shake' });
    await tell(
      w.hand === false
        ? 'He holds out his hand. In September you left it in the air, in front of all those people. This time you take it, and neither of you looks away.'
        : 'You shake his hand. Rule one. This time neither of you looks away.',
      ['sen', 'nico'],
    );
  }
  like('nico', 1);
  if (real) {
    to('sen', 'nico', { x: -0.85, z: -9.3, do: r.won ? 'give' : 'hold' });
    to('nico', 'sen', { x: 0.75, z: -9.2, do: r.won ? 'hold' : 'give' });
  }
  if (real && !r.won) hold('cup', 'nico');
  if (real)
    await tell(
      r.won
        ? 'They give you the cup. It is heavier than it looks. You look at the door.'
        : 'They give him the cup. He holds it as if somebody had asked him to hold it for a moment.',
      r.won ? 'sen' : 'nico',
    );
  if (r.won && real) w.statecup = true;
  note(
    'Nico',
    `Nine all. "Runs in the family?" ${r.won ? 'You won' : 'He won'}, ${score(r)}${real ? '' : ', at night, in front of nobody'}. His father left before the last point.`,
  );
}
// On the way out.
async function programme(real) {
  await scene(
    'corridor',
    {
      marco: spot('corridor', 'phone', { do: 'behind', look: 'coat', turn: 0.2, x: 0.45, z: -1.7 }),
      coat: spot('corridor', 'standme', { do: 'hold', racket: true, look: 'marco', turn: 2.3 }),
    },
    { score: null, banner: ['STATE', 'FINALS'] },
    CAM.corridor.wide,
  );
  await tell('He is standing at the end of the corridor, with his gloves on. He could have been gone long ago.');
  await say('marco', 'You have her elbow.', 'marco');
  await tell('It is a warm voice. You had not expected that.', ['marco', 'coat']);
  const v = await pick(
    [
      F().table === 'towel' && ['"You always served short."', '"When he was ahead of himself," she said.', 'short'],
      ['"Why did you go?"', 'Before the last point.', 'why'],
      ['(Say nothing.)', null, null],
    ],
    ['marco', 'coat'],
  );
  if (v === 'short') {
    await say('coat', 'She says that you always served short, when you were ahead of yourself.', 'coat');
    await tell(
      'Something happens in his face. For a moment there is somebody in there who is twenty-six, and has just been laughed at, and is happy. Then he is gone.',
      'marco',
    );
    await say('marco', 'She talks about it.', 'marco');
    await say('coat', 'No. She showed me.');
  } else if (v === 'why') {
    await say('coat', 'He wanted you to see it.', 'coat');
    await say('marco', 'I have seen last points. They are very much alike.', 'marco');
  }
  hold('paper', 'marco');
  await tell(
    'He takes the programme from you. He does not ask. He writes something on the front of it, with a fountain pen, against the wall, and presses very hard on the full stop.',
    'marco',
  );
  await paper(
    [
      { text: 'STATE FINAL', hand: 'print' },
      { text: "We don't walk off. M. Vale.", hand: 'marco' },
    ],
    { kind: 'programme' },
  );
  w.programme = true;
  await say('marco', 'Give that to your mother. Or do not. She will know.', 'marco');
  await tell(
    'Outside, a thin man with a limp holds the door open for you. He puts a folded piece of paper into your hand, and does not say a word. You put it into your coat, and forget it.',
    CAM.corridor.clock,
  );
  if (!real) await tell('It is a quarter past eleven. It has begun to rain.', null);
}
// ---- the car
async function car() {
  await ui.curtain(true);
  ui.rain(true, { wipers: true });
  await scene(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: [60, 1.2, 6] }),
    },
    { night: true, still: true, score: null, hold: { paper: [59.6, 0.95, 0.3, 0.15, -1.2] } },
    BOTH,
  );
  sound.engine(0.8);
  await say('mum', 'Seatbelt.');
  await tell(
    'She sees the programme on your knees. She reads it, one line, upside down, by the light of the dashboard. She did not have to look at the name.',
    'mum',
  );
  sound.engine(0);
  ui.rain(true);
  await tell('She turns the engine off. The wipers stop in the middle.', BOTH);
  await say('mum', 'Did he speak to you?', 'mum');
  await say('coat', 'He said that I have your elbow. What did he do to you?', 'coat');
  await say('mum', 'Nothing.', 'mum');
  await say(
    'coat',
    'It was nine all. The whole hall went quiet. They all knew. Coach stood up, she wanted to say something, she had her hand in her...',
    'coat',
  );
  await say('mum', 'Stop.', 'mum');
  await say('mum', 'Tonight. I am asking you.', 'mum', { near: 0.9 });
  await tell(
    'She has never asked you for anything. She has told you to eat, and to sleep, and to fasten your seat belt.',
    'coat',
  );
  await tell('And it is in your mouth already. It has been in there since you were fourteen.', 'coat', { near: 0.9 });
  const loud = await pick(
    [
      ['"You never even came in!"', 'She has just asked you to stop. You will not be able to take it back.', true],
      ['(Keep it in your mouth.)', 'She has asked you for something. You could give it to her.', false],
    ],
    BOTH,
  );
  w.shouted = loud;
  if (loud) {
    await say('coat', 'You never even came in!', 'coat', { near: 0.88 });
    await say(
      'coat',
      w.seenmum
        ? 'One step! In four years! One step, and four points, and I had to be glad about it!'
        : 'One step, in four years, and I had to hear about it from somebody else!',
      'coat',
      { near: 0.88 },
    );
    await say(
      'coat',
      'Everybody has somebody up there! Sam has a whole STREET! And you sit out here, every time, in the dark, as if somebody had died!',
      'coat',
      { near: 0.88 },
    );
  } else {
    await tell('You say nothing. You look at the door handle. It is a very loud nothing, in a small car.', 'coat', {
      near: 0.9,
    });
    await say('mum', 'What is it? You are doing what I do.', 'mum');
    await tell('So now she has asked. You say it to the door handle, quite quietly.', 'coat', { near: 0.9 });
    await say(
      'coat',
      w.seenmum
        ? 'You came in once. One step, and four points. In four years.'
        : 'You came in once. One step, in four years, and I heard about it from Jo.',
      'coat',
      { near: 0.88 },
    );
    await say('coat', 'You sit out here every time, in the dark. As if somebody had died.', 'coat', { near: 0.88 });
  }
  if (F().grave)
    await tell(
      `You know it while it is still in the air. You have ${{ kneel: 'knelt there. You have pulled out grass.', who: 'stood there, in the wet grass, and asked her who had told her.' }[w.bygrave] ?? 'stood there. You have put her collar straight.'}`,
      'coat',
      { near: 0.88 },
    );
  await hush(2400);
  await tell('Rain on the roof.', BOTH);
  await hush(1400);
  await say('mum', 'Somebody did.', 'mum', { near: 0.9 });
  sound.engine(0.8);
  await tell('She starts the car.', BOTH);
  const v = await pick(
    [
      ['"I am sorry."', 'You will not find out any more tonight.', 'sorry'],
      [
        loud ? '"Then say it! Who told you? Who knew?"' : '"Who told you? Who knew?"',
        F().grave ? 'You know who died. You do not know the rest.' : 'You have a right to it.',
        'on',
      ],
      ['(Get out.)', 'It is raining. It is four kilometres. She will be alone with it.', 'walk'],
    ],
    BOTH,
  );
  F().car = v;
  reckon('2car', v === 'sorry' ? 'now' : v === 'on' ? 'after' : 'never');
  if (v === 'sorry') {
    await say('coat', 'I am sorry.', 'coat');
    await tell(
      'She does not answer. She leans across you, and takes the belt, and fastens it. She has not done that since you were six. She leaves her hand on the buckle until it has clicked.',
      BOTH,
    );
    like('mum', 2);
  } else if (v === 'on') {
    await say('coat', loud ? 'Then say it! Who told you? Who knew it?' : 'Who told you? Who knew it?', 'coat');
    await tell(
      'She drives. She stops at a red light, although there is nobody there, and it goes green, and she does not see it.',
      BOTH,
    );
    ahead?.('red');
    await say('mum', 'I do not know.', 'mum');
    await tell(
      'It is the truth. You can hear that. It is the worst thing that she has said all evening, and you have made her say it.',
      BOTH,
    );
    like('mum', -1);
  } else {
    await tell(
      'You are standing in the rain with the door in your hand. She looks at you. She does not say "seatbelt".',
      BOTH,
    );
    sound.door?.();
    ui.rain(false);
    await scene(
      'street',
      { coat: spot('street', 'far', { do: 'hold', racket: true, look: [-0.4, 1.2, 4], turn: 0.05, z: -2.4 }) },
      { rain: true, night: true, score: null },
      CAM.street.long,
    );
    await tell(
      'You walk. Behind you there are two lamps, very low, at the pace of somebody walking. She has it in first gear.',
    );
    await tell('Four kilometres. You do not turn round. She does not overtake you.', CAM.street.long);
    like('mum', -2);
  }
  await rest(600);
  ui.rain(false);
  sound.quiet();
  note(
    'Mum',
    `"You sit out here as if somebody had died${loud ? '!' : '.'}" "Somebody did." ${
      {
        sorry: 'You said that you were sorry. She fastened your belt.',
        on: 'You went on. "Who knew?" "I do not know," she said.',
        walk: 'You got out, and walked home. She drove behind you, in first gear.',
      }[v]
    }`,
  );
}
// ---- the last thing: a lamp that is still on
async function kneels() {
  const walk = F().car === 'walk';
  await ui.curtain(true);
  hall.venue?.({ kind: 'school', crowd: -1, night: true });
  await scene(
    'hall',
    {
      coach: { x: 0.7, z: -10.3, do: 'idle', look: [0.6, 1.2, -5], turn: 0.1 },
      coat: { x: -3.4, z: -10.6, do: 'hold', racket: true, look: 'coach' },
    },
    { night: true, lamp: { x: 0.6, z: -9.9, r: 6.5, dark: 0.95 }, score: null },
    [-0.4, 1.5, -5.6, -0.9, 1.15, -11, 42],
  );
  await tell(
    walk
      ? 'There is a light on in the hall at Riverside. You are wet to the skin. Behind you a car stops at the kerb, and stays there.'
      : 'There is a light on in the hall at Riverside. Mum stops the car. She does not say why. "I will wait outside," she says.',
  );
  if (!walk)
    await tell(
      w.shouted
        ? 'You have just shouted at her for exactly that. She says it anyway, and quite gently.'
        : 'She looks at you, to see if you will say something about that. You do not.',
      'coat',
    );
  await tell(
    'One lamp. Coach is standing under it in her good jacket. She must have taken the bus. She is standing there like somebody who has come about something.',
  );
  await scene(
    'hall',
    {
      coach: { x: 0.65, z: -9.9, do: 'reach', look: 'coat' },
      coat: { x: -0.65, z: -9.8, do: 'hold', racket: true, look: 'coach' },
    },
    { night: true, lamp: { x: 0, z: -9.8, r: 5.6, dark: 0.96 }, score: null },
    ['coat', 'coach'],
  );
  await say('coat', 'Coach. It is late.');
  await tell('She sees you. She sees the racket in your hand. Then she sees somebody.', 'coach');
  to('coach', 'coat', { do: 'kneel', x: 0.35, z: -9.75 });
  sound.steps?.(1);
  await tell(
    'She goes down on her knees. First the one, and then the other. She is seventy-four. She has never even sat down in here.',
    [0.9, 1.35, -7.3, -0.15, 0.85, -9.9, 40],
  );
  await tell('She has taken hold of your sleeves, both of them. She has a grip like a girl on a rope.', [
    'coat',
    'coach',
  ]);
  await hush(1200);
  await say('coach', 'I should have told you that morning.', 'coach', { near: 0.9 });
  await say('coach', 'I had it in my hand.', 'coach', { near: 0.88 });
  await say('coach', 'I thought, after. I thought, one more match.', 'coach', { near: 0.86 });
  clue('morning', 'She said it on her knees, in the empty hall. She did not say to whom.');
  await hush(2200);
  sound.tune(1, 0.14, 1.2);
  await tell(
    'Her left pocket is hanging out of her jacket. She has turned it inside out. There is nothing in it.',
    'coach',
  );
  await tell(
    "You are seventeen. You do not know what one does with one's arms. You are still holding the racket.",
    'coat',
  );
  const v = await pick(
    [
      ['"It is all right."', 'She is not asking you. You would be saying it for somebody else.', 'said'],
      [
        '"What should you have told me?"',
        'You could find out now. She is seventy-four, and she is on the floor.',
        'asked',
      ],
      ['(Kneel down as well.)', 'Then she is not alone down there.', 'knelt'],
    ],
    ['coat', 'coach'],
  );
  w.kneel2 = v;
  const LOW = [0.9, 1.35, -7.3, -0.15, 0.85, -9.9, 40];
  if (v === 'asked') {
    await say('coat', 'What? What should you have told me, that morning?', 'coat');
    await tell('Her mouth opens. She has it there. You can see that she has it there.', 'coach', { near: 0.9 });
    await say('coach', 'You know what it was, Lena. You know it better than anybody.', 'coach', { near: 0.86 });
    await say('coach', 'Is it all right? Say if it is all right.', 'coach', { near: 0.86 });
    await tell('She will not get up until somebody has said it. There is nobody else here.', 'coat');
  } else if (v === 'knelt') {
    to('coat', 'coach', { do: 'kneel', racket: false, x: -0.45, z: -9.75 });
    hold('offered', [-1.5, 0.03, -9.75, 0.9, 1.57]);
    await tell(
      'You put the racket down, and then you are on the floor as well. It is cold, and it smells of dust and rubber. She does not let go of your sleeves.',
      LOW,
    );
  }
  await say('coat', 'It is all right.', 'coat');
  await hush(1800);
  await tell('She nods. She nods for quite a long time.', LOW);
  await tell(
    v === 'asked'
      ? 'You have asked, and you still do not know what it was. Somebody is still waiting for that sentence, and it is not you.'
      : 'You have just forgiven something. You do not know what it was.',
    'coat',
    { near: 0.9 },
  );
  if (v === 'knelt') await tell('You help each other up. It takes a while, and neither of you says anything.', LOW);
  like('coach', v === 'knelt' ? 2 : 1);
  note(
    'Coach',
    `"I should have told you that morning. I had it in my hand. I thought, after." ${{ asked: 'You asked her what it was. She said that Lena knew.', knelt: 'You knelt down next to her.' }[v] ?? ''} You said: "It is all right."`.replace(
      '  ',
      ' ',
    ),
  );
}
export const next = () =>
  'In ink. The hall is locked up for the summer. There are places that would like to have you now. None of them would take two.';
