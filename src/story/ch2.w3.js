// Senior year, week three: one place. The scout tells you, and not Priya.
import { w, say, tell, day, hold, move, inCar, ahead, board, ui, sound, sfx, pick, rest } from './kit.js';
import { play, learn, like, note, clue, knows, rank, reckon, did } from './year.js';
import { evening } from './ch2.free.js';
import { spot, CAM } from './places.names.js';
import { scene, to, pair, beats, notices, score, spoken, hush, closer, BOTH, sheetNow, F } from './ch2.kit.js';

// ---- Monday: the last row
export async function monday() {
  await day(
    0,
    'Monday',
    'November. The District is on Friday. In the last row of the hall sits a woman in a grey coat, with a grey folder. She is the only one who does not clap.',
  );
  board();
  await scene(
    'hall',
    {
      coach: { x: 0.9, z: -9.8, do: 'behind', look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'coach' },
      zofia: { x: 2.3, z: -10.4, do: 'hips', racket: true, look: 'sen' },
    },
    {},
    ['sen', 'coach'],
  );
  await say(
    'coach',
    'That is Lindgren. She looks for the federation. She comes when she smells something. Do not play to her.',
    'coach',
  );
  await say('zofia', 'I am going to play to her.', 'zofia');
  const r = await play('zofia', 'practice', {
    target: 11,
    soft: 0.2,
    skipped: [8, 11],
    said: {
      mine: [
        'Is she looking?',
        'She wrote something down. That was me.',
        'Too late.',
        'Smile, Sen. It is an audition.',
      ],
      theirs: [
        'Do NOT write that down.',
        'She turned the page. That was you. I hate you.',
        'No.',
        'That was the lamp.',
      ],
    },
    eye: notices({
      hold: 'The woman in the last row lifts her pen. She does not write. She looks at your shoulder.',
      dive: 'You hit the floor. The woman in the last row looks at how you get up.',
    }),
  });
  await pair('zofia', { do: 'worn' }, { do: r.won ? 'worn' : 'hold', racket: true }, {});
  await say(
    'zofia',
    r.won
      ? 'She did not look at me once. She did not look at you either. She looked at your face when you had missed one.'
      : 'I beat you, and she looked at YOU. At how you were losing. What is wrong with that woman?',
    'zofia',
  );
  await lindgren();
  await evening({ slots: 1, court: ['luca', 'daniel', 'carmen'] });
}
async function lindgren() {
  await scene(
    'office',
    {
      scout: spot('office', 'desk', { do: 'study', look: 'sen' }),
      sen: spot('office', 'me', { do: 'hold', racket: true, look: 'scout' }),
    },
    { hold: { paper: 'scout' }, score: 'tense' },
    CAM.office.wide,
  );
  await tell("She has borrowed Coach's office. The grey folder lies on the desk, exactly parallel to its edge.");
  await say('scout', 'Do sit down. No. You people never sit.', 'scout');
  await say(
    'scout',
    'I see two hundred of you in a year. Everybody can hit it. So I have stopped writing that down. I write down how they carry things. Bags. Defeats. Each other.',
    'scout',
  );
  await say('sen', 'And?');
  await say('scout', 'I have two names from this hall. Yours, and Nair.', 'scout');
  await tell('Something goes up in your chest. You think of a girl with a list, and nine names on it.', 'sen');
  await say('scout', 'I have one place. From the summer. Everything paid. One.', 'scout');
  await tell('A door goes in the corridor. Somebody is laughing out there. It is Priya.', ['sen', 'scout']);
  await say('sen', 'Does she know?');
  await say('scout', 'She thinks that there are two. She has asked me if the rooms have a lake.', 'scout');
  await say('sen', 'Why are you telling me? And not her?', 'sen');
  await say('scout', 'I like to know how people carry things.', 'scout');
  await tell('She closes the folder. It makes a very small sound.', 'scout');
  note('The grey folder', 'Karin Lindgren has two names, and one place. She has told you, and not Priya.');
  await decide('mon');
}
// Until somebody has said it. The last time that you are asked is on Friday, at eleven.
async function decide(when) {
  if (F().place) return;
  const v = await pick([
    [
      'Go to Priya.',
      {
        mon: 'She is standing out there in the corridor.',
        wed: 'She is in such a good mood.',
        thu: 'She has opened the door. She is standing in front of you.',
      }[when],
      1,
    ],
    when === 'thu'
      ? ['"Good luck tomorrow."', 'Let her sleep. You will tell her after the District.', 0]
      : ['Not yet.', { mon: 'It is only Monday.', wed: 'She plays best when she is happy.' }[when], 0],
  ]);
  if (v) await tellher(when);
}
async function tellher(when) {
  F().place = 'now';
  reckon('2place', 'now');
  const out = when === 'thu',
    cam = out ? ['coat', 'priya'] : ['sen', 'priya'],
    me = out ? 'coat' : 'sen';
  if (!out) await pair('priya', { do: 'pockets' }, { do: 'hold', racket: true }, { night: true, score: 'tense' }, cam);
  await say(me, 'There is one place. Not two.', cam);
  await say('priya', 'What place?', 'priya');
  await say(me, 'Lindgren. The folder. She has both our names, and one place.');
  await tell('She is still smiling. It has not got as far as her face yet.', 'priya');
  await say('priya', 'Which of us?', 'priya');
  await say(me, 'She does not know.');
  await say('priya', 'And she told YOU.', 'priya');
  await say(me, 'On Monday.');
  if (when === 'mon') await say('priya', 'It IS Monday.', 'priya');
  else if (when === 'wed')
    await say('priya', 'It is Wednesday. So for two days you have let me talk about lakes.', 'priya');
  else await say('priya', 'It is Thursday, Sen. I have packed. I have packed a towel for a LAKE.', 'priya');
  if (!sheetNow() && when !== 'mon')
    await say('priya', 'It is always Monday with you. Do you know that? It was Monday the last time as well.', 'priya');
  await tell(
    'She walks to the end of the light and comes back. She does it twice. She runs hot. You can almost hear it.',
    cam,
  );
  await say(
    'priya',
    `Okay. Okay. If we meet ${out ? 'tomorrow' : 'on Friday'}, you do not hold back. Not one point. If you give me one, Sen, one, I will know it, and I will never forgive you.`,
    'priya',
  );
  await say(me, 'I know.');
  await say(
    'priya',
    'And the thing with "or neither". I am taking it back. Not the "both". Only the "neither".',
    'priya',
  );
  await say(
    'priya',
    'I want it. I want it so much that I would take it away from you. I did not know that until just now.',
    'priya',
  );
  await tell('It is the most honest thing that anybody has said to you this year. It is not a comfortable one.', me);
  like('priya', when === 'mon' ? 2 : when === 'wed' ? 1 : 0);
  note(
    'Priya',
    when === 'mon'
      ? 'One place, not two. You told her within the hour. "I would take it away from you."'
      : `One place, not two. You told her on ${when === 'wed' ? 'Wednesday' : 'Thursday'}. "I would take it away from you."`,
  );
}

export async function tuesday() {
  await day(
    1,
    'Tuesday',
    F().place
      ? 'Priya has torn the list with the nine names in half. Then she has stuck it together again. She says that she is thinking.'
      : 'Priya is singing. She has found out that one of the nine places has a lake with a hall next to it.',
  );
  await evening({ court: ['zofia', 'femi', 'aoife'] });
}

// ---- Wednesday: somebody else's chair
export async function wednesday() {
  await day(
    2,
    'Wednesday',
    "The juniors play Eastgate at five. It is Bea's first match with a number on her back. It is your old one. Fourteen.",
  );
  await scene(
    'hall',
    {
      bea: { x: 0.7, z: -9.4, do: 'worn', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.6, do: 'cross', look: 'bea' },
      priya: { x: 2.6, z: -10.7, do: 'cheer', look: 'bea' },
    },
    { crowd: 0.2 },
    ['sen', 'bea'],
  );
  await tell(
    'Eight-ten. She has run so much that she has gone grey. Coach has put you in the chair behind her. In the pause she comes over, and stands in front of you, and waits.',
  );
  await tell(
    w.stay
      ? 'In September you played with her until the last lamp was out. She has been the last to leave every evening since then. She will do exactly what you say. It is a little frightening.'
      : 'In September you sent her home, tomorrow at six. She has been here at six every single day since then. She will do exactly what you say. It is a little frightening.',
    'sen',
  );
  const v = await pick(
    [
      ['"Lie to her. With the shoulder."', 'She has practised it in front of the mirror.', 'lie'],
      [
        '"Look at how she breathes. She is more tired than you are."',
        'It is true. Bea has not looked at anybody but you.',
        'see',
      ],
      ['"Again."', 'It is all that anybody ever told you.', 'again'],
    ],
    ['sen', 'bea'],
  );
  w.chair = v;
  if (v === 'lie') {
    await tell(
      'She does it three times. The girl from Eastgate runs into the post, and then into the other post. Eleven-ten.',
      'bea',
    );
    await tell(
      "The girl from Eastgate is crying. She is twelve. Bea looks at her, and then at you, to see what one does with one's face now.",
      ['bea', 'sen'],
    );
    await say('bea', 'Was that right?', 'bea');
  } else if (v === 'see') {
    await tell(
      'For the first time she looks across the net, and not at you. She sees something there. She plays three long ones, high, and to the back, and waits.',
      'bea',
    );
    await tell(
      'Eleven-ten. She goes under the net and helps the other girl up. You had not said anything about that.',
      'bea',
    );
    await say('bea', 'She said that her legs were like soup. She said it OUT LOUD.', 'bea');
  } else {
    await say('bea', 'Again.', 'bea');
    await tell('She nods, and goes back, and runs exactly as she has run before. Eight-eleven.', 'bea');
    await tell(
      'She does not cry. She stands on the line and looks at the wall with the rules, as if she had to hand something in.',
      'bea',
    );
  }
  like('bea', 1);
  note(
    'Bea',
    {
      lie: 'You sat in the chair behind her. She lied with the shoulder, three times, and won. "Was that right?"',
      see: 'You sat in the chair behind her. She looked at the other one for the first time, and won.',
      again: 'You sat in the chair behind her. "Again," you said. It was not much help.',
    }[v],
  );
  await pair('priya', { do: 'pockets' }, { do: 'talk' }, { crowd: 0.1 }, 'priya');
  if (F().place) await say('priya', 'You are a terrible coach. I like it. You should be bad at more things.', 'priya');
  else {
    await say(
      'priya',
      'You are a terrible coach. That is all right. You will be busy being famous. I want the bed by the window, by the way. In the summer. I am only telling you now, so that there is no fighting.',
      'priya',
    );
    await tell('High up, in the last row, somebody turns a page.', ['sen', 'priya']);
    await decide('wed');
  }
  await evening({ slots: 1, court: ['femi', 'luca', 'declan'] });
}

// ---- Thursday: a front door
export async function thursday() {
  await day(3, 'Thursday', 'The evening before. You go to bed early. You get up again. You put on your coat.');
  await evening({
    slots: 1,
    home: false,
    first: 'The last ones are going home to sleep. There is time for one thing, and then for one front door.',
  });
  await scene(
    'street',
    {
      priya: spot('street', 'door', { do: 'idle', look: 'coat' }),
      coat: spot('street', 'me', { do: 'pockets', look: 'priya' }),
    },
    { night: true, score: 'night' },
    CAM.street.wide,
  );
  await tell(
    'It is the house with the bicycle on the balcony. In the window sits a very small old woman. She lifts something to the glass and shows it to you. It is a train ticket. It is laminated.',
  );
  if (F().place) {
    await say('priya', 'I cannot sleep either. I keep beating you. In different ways.', 'priya');
    await say('coat', 'Do I ever win?');
    await say('priya', 'Once. I woke up at once and drank some water.', 'priya');
    await tell(
      'You stand there for a while. It is cold. Neither of you wants to be the first one to say good night to somebody whom he has to beat.',
      ['priya', 'coat'],
    );
  } else {
    await say('priya', 'Are you all right? You look like somebody who wants to sell me something.', 'priya');
    await say(
      'priya',
      'I have told her that you are coming with me in the summer. She wants to know what you eat.',
      'priya',
    );
    await decide('thu');
    if (!F().place) {
      await say('coat', 'Good luck tomorrow.', 'coat');
      await say('priya', 'I do not need luck. I have a sandwich and a grandmother.', 'priya');
      await scene(
        'street',
        { coat: spot('street', 'me', { do: 'pockets', look: [-2.2, 1.3, 2], turn: -0.8 }) },
        { night: true },
        CAM.street.wide,
      );
      await tell(
        'The door closes. The light on the step stays on until you have reached the corner. Somebody is standing behind the curtain, so that you can see where you are going.',
      );
      note('Priya', 'You stood in front of her door, and wished her luck.');
    }
  }
  w.tired = 0;
}

// ---- Friday: the District
const HALL = { crowd: 0.55, bare: true, kind: 'national' };
const court = (who, cam, more) => scene('hall', who, { ...HALL, ...more }, cam);
async function round(id, more, text) {
  const r = await play(id, 'cup', { kind: 'national', target: 15, soft: 0.25, crowd: 0.45, ...more });
  await court(
    {
      sen: { x: -0.8, z: -9.4, do: r.won ? 'worn' : 'tired', racket: true, look: id },
      [id]: { x: 0.8, z: -9.4, do: r.won ? 'tired' : 'hold', racket: true, look: 'sen' },
    },
    ['sen', id],
  );
  await tell(`${score(r)}. ${r.won ? 'You are through.' : 'You are out.'}`);
  await say(id, text[r.won ? 0 : 1], id);
  await closer(id, ['sen', id]);
  return r;
}
export async function friday() {
  await day(
    4,
    'Friday',
    'The District. Northgate have sent their number two. Nico Vale does not have to play this one. He is already where everybody else wants to go.',
  );
  await court(
    {
      priya: { x: 0.7, z: -9.4, do: 'talk', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'priya' },
      scout: { x: 3, z: -11, do: 'study', look: [3.2, 1, -9] },
    },
    ['sen', 'priya'],
  );
  await tell(
    'The draw is on the wall. You are in the same half, you and Priya. If you both win twice, it is the semi-final.',
  );
  await say(
    'priya',
    F().place
      ? 'If you lose before that, I will kill you. I want to do it myself.'
      : 'If you lose before that, I will kill you. I have told my grandmother that she will see both of us at once.',
    'priya',
  );
  let seen = 0;
  const one = await round(
    'east',
    {
      eye: notices({
        hold: ['east', 'You looked me in the eye and lied. Well done.'],
        dive: 'The boy bows to the place on the floor where you have been lying.',
      }),
    },
    [
      'You have become terrible to play against. I would like you to know that I am proud of it.',
      'I beg your pardon. I have trained for this since you were fourteen. I did not want to tell you before the match.',
    ],
  );
  if (one.won) seen = 1;
  const two =
    one.won &&
    (await round(
      'petra',
      {
        eye: beats({
          3: 'She shuts her eyes before she serves. You wait. The whole hall waits. She opens them when she is ready.',
          9: 'It has never taken you so long to win a point. She yawns. It is not rude. She has been up since three.',
        }),
      },
      [
        'Good. Now I can go home and sleep. Do you want a roll? They are from this morning.',
        'You hit it so hard. Every time. I only gave it back to you. Here, have a roll.',
      ],
    ));
  if (two?.won) seen = 2;
  await meet(seen === 2);
}
// You and Priya. In the draw, or behind it.
async function meet(real) {
  const now = F().place === 'now';
  if (!real) {
    await court({ sen: { x: -1.1, z: -10.8, do: 'cross', look: [1, 1.2, -5], turn: 0.4 } }, 'sen', { score: null });
    await tell(
      'You watch from the back. She wins the quarter-final. She wins the semi-final, which was meant to be yours. She loses the final to Elias Stone by two points, and says to him: "Thank you, that was horrible."',
    );
    await scene(
      'hall',
      {
        priya: { x: 0.8, z: -9.4, do: 'worn', racket: true, look: 'sen' },
        sen: { x: -0.7, z: -9.5, do: 'hold', racket: true, look: 'priya' },
        scout: { x: 3.4, z: -11, do: 'cross', look: 'priya' },
      },
      { bare: true, kind: 'club', crowd: -1, score: 'tense' },
      ['sen', 'priya'],
    );
    await tell(
      'There is a small hall behind the big one, for warming up. Half of the lamps work. She is standing there in her wet shirt.',
    );
    await say(
      'priya',
      'It was in the draw. You and me. I have been looking forward to it all week, and you went and lost to somebody else.',
      'priya',
    );
    await say('priya', 'Now. To twenty-one. My legs are finished, so it is fair.', 'priya');
    await tell('In the door stands a woman in a grey coat.', 'scout');
  } else {
    await court(
      {
        priya: { x: 0.8, z: -9.3, do: 'hold', racket: true, look: 'sen' },
        sen: { x: -0.8, z: -9.4, do: 'hold', racket: true, look: 'priya' },
      },
      ['sen', 'priya'],
      { score: 'tense' },
    );
    await tell(
      'The semi-final. Riverside against Riverside. In the third row a very small old woman does not know for whom she should clap, so she claps all the time.',
    );
    await say('priya', now ? 'Not one point, Sen.' : 'Look at us. LOOK at us. We are the semi-final.', 'priya');
  }
  let half = null;
  const r = await play('priya', real ? 'trial' : 'trial.behind', {
    target: 21,
    kind: real ? 'national' : 'club',
    crowd: real ? 0.6 : -1,
    soft: real ? 0.35 : 0.8,
    skipped: [16, 21],
    said: now
      ? {
          mine: [
            'Mine.',
            'I want it more.',
            'Do not give me that look. Play.',
            'MINE.',
            'Was that a present? It had better not be a present.',
          ],
          theirs: [
            'Good.',
            'GOOD. Do that again. Do it properly.',
            'So you want it too.',
            'That is right. Do not be sorry.',
            '...',
          ],
        }
      : {
          mine: [
            'Both of us!',
            'I can hear my grandmother!',
            'By the window! I am going to sleep by the WINDOW!',
            'Again! This is so much fun!',
            'She is writing! Look! She is writing!',
          ],
          theirs: [
            'Oh, you are so good. I am so angry.',
            'They have to take us both. They would be stupid.',
            'Again!',
            'You are quiet today.',
            'What? What is it? Serve!',
          ],
        },
    eye: beats(
      {
        5: now
          ? null
          : 'She smiles at you across the net after every point. It is like being hit by somebody who is waving.',
        17: 'She throws herself at one, far out on her left. She gets it. She gets up one beat later than she used to.',
      },
      (s, won, game) => {
        if (half?.told && !half.done)
          return (
            (half.done = true),
            shake(game),
            'She does not say anything any more. She has never played like this. Nobody has.'
          );
        return null;
      },
    ),
    half: async s => {
      half = { s, told: await eleven(s, now) };
    },
  });
  await over(r, real, now);
}
// told in the middle of it, she plays better. Not everybody does.
const shake = game => {
  const l = game?.players?.[1]?.level;
  if (l?.react) ((l.react *= 0.86), (l.timing *= 0.85));
};
async function eleven(s, now) {
  await scene(
    'hall',
    {
      priya: { x: 0.7, z: -9.4, do: 'worn', racket: true, look: 'sen' },
      sen: { x: -0.7, z: -9.5, do: 'worn', racket: true, look: 'priya' },
    },
    { ...HALL, score: null, hold: { bottle: 'sen' } },
    ['sen', 'priya'],
  );
  await tell(`${spoken(s)}. There is only one bottle. You have shared one bottle since you were fourteen.`);
  if (now) {
    await say('priya', 'Are you holding back?', 'priya');
    await say('sen', 'No.');
    await say('priya', 'Good. I hate you. Do not stop.', 'priya');
    hold('bottle', 'priya');
    await tell('She wipes the bottle before she gives it back to you. She has never done that before.', [
      'sen',
      'priya',
    ]);
    return false;
  }
  await say(
    'priya',
    'My grandmother has bought me a towel. For the lake. She has sewn my name into it, and then she asked how one writes Sen.',
    'priya',
  );
  const v = await pick(
    [
      ['"There is one place."', 'In the middle of a match. Now, and not after.', 1],
      ['(Drink.)', 'Ten more points. Then you will tell her.', 0],
    ],
    ['sen', 'priya'],
  );
  if (!v) return (await tell('You drink. It takes a long time. She waits for the bottle, and hums.', 'priya'), false);
  F().place = 'now';
  w.toldat = 'eleven';
  reckon('2place', 'now');
  await say('sen', 'There is one place. Not two. Lindgren told me on Monday.');
  await tell('The bottle stays where it is, in the air, halfway between you.', ['sen', 'priya']);
  await say('priya', 'You are telling me that NOW?', 'priya');
  await say('sen', 'I wanted to tell you after.', 'sen');
  await tell(
    'She looks at you. She looks up into the last row. You can see her taking down a whole summer, bed, window, lake.',
    'priya',
  );
  await say('priya', 'Serve.', 'priya');
  return true;
}
async function over(r, real, knew) {
  sfx.crowd('won', real ? 0.7 : 0, true);
  const now = F().place === 'now';
  await scene(
    'hall',
    {
      priya: { x: 0.75, z: -9.4, do: r.won ? 'tired' : 'worn', racket: true, look: 'sen' },
      sen: { x: -0.75, z: -9.5, do: r.won ? 'worn' : 'tired', racket: true, look: 'priya' },
      ...(!now && { scout: { x: 0.05, z: -11, do: 'behind', look: 'priya' } }),
    },
    { ...HALL, score: null },
    ['sen', 'priya'],
  );
  await tell(
    `${score(r)}. ${r.won ? 'You have won.' : 'She has won.'}${real ? ' The old woman in the third row is clapping for both of you.' : ''}`,
  );
  if (knew) {
    await say(
      'priya',
      r.won
        ? 'You did not give me one. I was looking for it the whole time. I wanted to find one so much.'
        : 'You did not give me that. Did you? Say it. Say that you did not.',
      'priya',
    );
    if (!r.won) await say('sen', 'I wanted every one of them.', 'sen');
    to('priya', [-0.8, 1.15, -9.4], { x: -0.15, z: -9.35, do: 'post' });
    move('sen', { do: 'worn' });
    await tell(
      'She puts her forehead against your shoulder, for as long as it takes to breathe in. It is wet and hot. Then she hits you on the arm, quite hard.',
      ['sen', 'priya'],
    );
    like('priya', 2);
  } else if (now) {
    await say('priya', 'You told me at eleven.', 'priya');
    await say('sen', 'Yes.');
    await say(
      'priya',
      'You could have waited. I would have been so happy for ten more points. I would have been so STUPID.',
      'priya',
    );
    await say('priya', 'I hate that you did that. Thank you. I hate it.', 'priya');
    like('priya', 1);
  } else {
    await say(
      'scout',
      'That was good to watch. I shall need some more time, then, before I decide between you.',
      'scout',
    );
    await say('priya', 'Between us?', 'priya');
    await say('scout', 'There is one place. I told your friend on Monday.', 'scout');
    await tell('She does not look at the woman. She looks at you. She is waiting for you to be surprised.', 'priya');
    await hush(1700);
    await say(
      'priya',
      sheetNow() ? 'You let me talk about the bed.' : 'Monday. It is always Monday with you.',
      'priya',
    );
    await say('sen', 'I was going to tell you after.', 'sen');
    await say(
      'priya',
      sheetNow()
        ? 'You told me at once, when we were fourteen. That was over a piece of paper. What happened to him?'
        : 'After what? It is after. It is always after, and there I am, and I am the last one who knows.',
      'priya',
    );
    F().place = 'after';
    reckon('2place', 'after');
    like('priya', -3);
  }
  note(
    'The District',
    `${real ? 'The semi-final' : 'In the small hall behind the big one'}: you ${r.won ? 'beat' : 'lost to'} Priya, ${score(r)}. ${now ? (knew ? 'Neither of you gave the other one anything.' : 'You told her at eleven. "Thank you. I hate it."') : 'Then somebody else told her that there is one place.'}`,
  );
  if (real && r.won) await final();
  else if (real)
    await tell(
      'She plays the final against Elias Stone. She loses it by two points. You clap until your hands hurt, and you do not know which of the two things you are clapping for.',
      'sen',
    );
  await folder(now);
  await drivehome(now);
}
async function final() {
  await court(
    {
      elias: { x: 0.8, z: -9.3, do: 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: 'worn', racket: true, look: 'elias' },
    },
    ['sen', 'elias'],
    { score: 'tense' },
  );
  await say(
    'elias',
    'Vale sends you his regards. No. He does not. He asked me which racket you are playing with. I said, the ugly one.',
    'elias',
  );
  const r = await play('elias', 'cup', {
    kind: 'national',
    target: 21,
    crowd: 0.7,
    soft: 0.35,
    skipped: [15, 21],
    eye: notices(
      { hold: ['elias', 'Interesting. It was not in the notes.'], dive: ['elias', 'Is one allowed to do that?'] },
      beats({ 11: 'He takes his towel, dries his hands, dries the grip, folds the towel. You have already served.' }),
    ),
  });
  sfx.crowd(r.won ? 'won' : 'lost', 0.8, r.won);
  await court(
    {
      elias: { x: 0.8, z: -9.3, do: r.won ? 'worn' : 'hold', racket: true, look: 'sen' },
      sen: { x: -0.8, z: -9.4, do: r.won ? 'hold' : 'tired', racket: true, look: 'elias' },
    },
    ['sen', 'elias'],
  );
  await tell(`${score(r)}.`);
  await say(
    'elias',
    r.won
      ? 'We had a man for you. I shall have to speak to that man.'
      : 'Thank you. He said that you would be better than this. Perhaps it was the semi-final. I heard that it was somebody you like.',
    'elias',
  );
  if (r.won)
    (await tell(
      w.cup
        ? 'It is the same small cup, with the same dent in it. Your name is on it already, from three years ago. They have to look for a free place.'
        : 'It is a small cup, with a dent in it. You look at the door before you have even got hold of it.',
      'sen',
    ),
      (w.cup2 = true));
  note('The final', r.won ? `You won the District, ${score(r)}.` : `You lost the final to Elias Stone, ${score(r)}.`);
}
async function folder(now) {
  await court(
    { scout: { x: 0.8, z: -10, do: 'study', look: 'sen' }, sen: { x: -0.7, z: -9.6, do: 'pockets', look: 'scout' } },
    'scout',
    { crowd: 0.1, hold: { paper: 'scout' } },
  );
  await tell('The hall is emptying. She is writing something, and does not cover it up.');
  await say('sen', 'Which of us?');
  await say('scout', 'I do not know yet. I shall come again in March, when it is heavier.', 'scout');
  if (w.toldat)
    await say('scout', 'I have never seen anybody do that at eleven. I have written down the score.', 'scout');
  else
    await say(
      'scout',
      now
        ? 'You told her. I had put money on Friday. It is not often that I lose.'
        : 'Most people wait. I only write it down.',
      'scout',
    );
}
async function drivehome(now) {
  await ui.curtain(true);
  await scene(
    'car',
    {
      mum: inCar('mum', 0.38, { do: 'wheel', look: [60.2, 1.3, 6] }),
      coat: inCar('coat', -0.38, { do: 'lap', racket: true, look: 'mum' }),
    },
    { night: true, still: true },
    BOTH,
  );
  await say('mum', 'Seatbelt.');
  await say('mum', 'Your friend came past. She always knocks on the roof.', 'mum');
  await say('coat', 'And today?');
  await say('mum', now ? 'She knocked twice.' : 'Today she walked round the other side.', 'mum');
  await rest(700);
}
export const next = () =>
  `Then it is winter, and then it is March. ${F().place === 'now' ? 'Priya sits next to you on the bus again. She has not mentioned the lake.' : 'Priya sits in front in the bus now, next to Coach.'} Riverside is among the last eight teams in the State. ${w.front ? 'You came in by the front door.' : 'You came in by the back door. Femi won that one in January, and said sorry to everybody.'}`;
