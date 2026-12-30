// The endings of the final: the full row, the walk, twenty minutes, gold. (The small hall is in ch5.end.small.js.)
import { w, say, tell, open, move, ui, sound, sfx, pick, rest, paper, PI } from './kit.js';
import { spot, CAM } from './places.names.js';
import { play, like, note, clue, reckon } from './year.js';
import { F, peace, mum, gone, corner, seats, names, list, at, arena } from './ch5.end.who.js';
import { forgiven } from './ch5.end.small.js';
const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36],
  NET = [0.2, 1.5, -5, 0.2, 1.15, -10.4, 42];
// The last points. They are played with play() and not with points(), so that it stays the big hall.
const lastpoints = (soft, more) =>
  play('nico', 'trial.nine', {
    target: 11,
    from: [9, 9],
    skipped: [9, 11],
    kind: 'world',
    crowd: 1,
    ...at('nico', soft),
    ...more,
  });

// ---- the row
// Sen stands at the end of the row, and one sees his face from the middle
const RUTH = [0.5, 1.5, 2.3, 0.72, 1.3, 0, 38];
const FACE = [0.1, 1.5, 2.8, 1.35, 1.38, 1.5, 32];
export async function row() {
  F().end = 'row';
  const why = await pick(
    [
      ['"Because there are two points left."', 'You stay, and finish the final.', 0],
      [
        '(Lay down the racket, and go with him.)',
        'He would only come in here if Coach was dying. You give up the final.',
        1,
      ],
    ],
    ['sen', 'dad'],
  );
  if (why) {
    await tell('You lay the racket on the line. "Is it Coach?" you say. You are already walking.', 'sen');
    await tell('Dad takes hold of your sleeve, and starts to grin.', 'dad');
    await say('dad', 'No! Pick that up. Nobody is dying. Everybody is late, that is all.', 'dad');
  } else {
    await tell('It hurts to say it. You had not known that it would.', 'sen', { near: 0.85 });
    await tell('Dad starts to grin.', 'dad');
  }
  await say('dad', 'No. I mean, why are you still down here looking at the door? Look up.', 'dad');
  ui.hush();
  await rest(700);
  sound.tune(2, 0.17, 1.3);
  await open(
    'row',
    {
      jo: { ...spot('row', 'a'), do: 'lap', look: 'sen' },
      priya: { ...spot('row', 'b'), do: 'lap', look: 'sen' },
      rin: { ...spot('row', 'c'), do: 'lap', racket: F().tight === 'stayed', look: 'sen' },
      mum: { ...spot('row', 'up'), do: 'pray', look: 'sen' },
      coach: { ...spot('row', 'e'), do: 'lap', look: 'sen' },
      sen: { ...spot('row', 'court'), x: 1.4, z: 1.5, turn: PI + 0.6, do: 'hold', racket: true, look: 'mum' },
    },
    { score: null, hold: { camera: [-1.5, 0.66, 0.28, 0] } },
    CAM.row.wide,
  );
  await tell('The row is full.');
  await tell(
    w.asked5seat === 'jo'
      ? 'Jo. This time she has a camera with her. It is in her lap, and it is off.'
      : 'Jo. She has a camera in her lap, and she is not filming. You have never seen that.',
    'jo',
  );
  await tell(
    corner()
      ? 'Priya. She should be sitting on a chair behind Nico. She has climbed over, on one leg, in the middle of a final.'
      : 'Priya, on the edge of her seat, on a knee and a half.',
    'priya',
  );
  await tell(
    F().tight === 'stayed'
      ? 'Rin, with a spare racket across her knees. It is strung exactly as tight as it should be, and no tighter.'
      : 'Rin. She has closed the shop. She was in the area, she says.',
    'rin',
  );
  await tell(
    'Coach, with her good coat folded on her knees. That is why they are late. They were half way here, and she made them turn round for the coat. The nurse has written on the form: she insists.',
    RUTH,
  );
  if (w.tickets === 'sold')
    await tell('You had sold those seats. They have bought them back, from five men with a trumpet.~', CAM.row.seats);
  await tell('And Mum. Inside. On her feet, with one hand over her mouth.', 'mum');
  if (w.card5)
    await tell('In the other hand she has a white card. ROW ONE, SEAT THREE. It was behind the calendar.', 'mum');
  ui.hush();
  await rest(1600);
  await tell('Eight thousand people are completely silent. An old voice cuts right through them.', CAM.row.wide);
  await say('coach', 'Sen! ELBOW!', RUTH);
  await rest(900);
  move('sen', { turn: -1.7, look: [-1.6, 1.35, 1.3] });
  await tell('She knows your name.', FACE);
  await tell('You lift your elbow.', FACE);
  await arena(
    {
      sen: { x: -0.7, z: 3, turn: PI - 0.35, do: 'hold', racket: true, look: 'nico' },
      nico: { x: 0.45, z: -2.6, turn: -0.25, do: 'hold', racket: true, look: 'sen' },
    },
    ['sen', 'nico'],
    { crowd: 1, score: null },
  );
  await tell(
    'Dad says sorry to the umpire, and to a line judge, and to the shuttle. He walks round the court this time. There is one seat left, at the end.',
  );
  await say('nico', 'Now?', 'nico');
  await say('sen', 'Now.');
  const r = await lastpoints(8.4, {
    said: {
      mine: ['Hm. That one was for him.', 'Again.', 'She is right about your elbow.'],
      theirs: ['Fine. Fine!', 'Do not smile. All right. Smile.', 'Yes.'],
    },
    eye: ([a, b]) =>
      a === 10 && b === 9
        ? ['mum', 'Your left! He is going to your left!']
        : b === 10 && a === 9
          ? ['dad', 'I am not saying anything!']
          : a === b && a === 10
            ? "Ten all. Mum has sat down. She has hold of Rin's sleeve, and does not know it."
            : null,
  });
  sfx.crowd?.('won', 1, true);
  await arena(
    {
      sen: { x: -0.5, z: -9.1, turn: PI / 2, do: 'worn', racket: true, look: 'nico' },
      nico: { x: 0.7, z: -9.1, turn: -PI / 2, do: 'worn', racket: true, look: 'sen' },
    },
    ['sen', 'nico'],
    { crowd: 1, score: null },
  );
  await tell(
    r.won
      ? `${r.score[0]}-${r.score[1]}. You have won the Concord Games. It takes you a moment to remember that this was what it was about.`
      : `${r.score[0]}-${r.score[1]}. Nico has won the Concord Games. He turns round to the front row, out of habit. There are six people in it, and they are on their feet, and they mean him as well.`,
  );
  await tell('Then the whole row comes over the barrier.');
  await arena(
    {
      sen: { x: -0.6, z: -9.2, turn: 1.4, do: 'worn', racket: true, look: 'mum' },
      mum: { x: 0.35, z: -9.1, turn: -1.5, do: 'idle', look: 'sen' },
      nico: { x: 1.9, z: -9.7, turn: -1.1, do: 'worn', racket: true, look: 'mum' },
      jo: { x: -2.1, z: -10.2, turn: 1, do: 'cheer', look: 'sen' },
      priya: { x: -1.5, z: -11, turn: 0.45, do: 'cheer', look: 'sen' },
      dad: { x: 2.6, z: -10.8, turn: -0.9, do: 'hips', look: 'mum' },
    },
    NET,
    { crowd: 1, score: 'warm' },
  );
  await tell(
    'Jo first, then Priya, then a security man who is trying to stop them, and then Mum. She walks. She looks down at the lines while she does it, and steps over every one of them.',
  );
  await say('sen', 'You came in.', 'sen');
  await say('mum', 'It was raining.', 'mum');
  await say('sen', 'It is always raining.', 'sen');
  move('mum', { x: -0.02, do: 'shake' });
  await tell(
    'She takes hold of your elbow, with two fingers, and puts it where it belongs. She does not let go of it again.',
    ['mum', 'sen'],
  );
  move('mum', { x: 0.2, do: 'idle' });
  await tell(
    'Nico is standing by himself, next to his bag. Mum looks into hers. She holds something out to him without looking. It is wrapped separately.',
    ['mum', 'nico'],
    { side: -1 },
  );
  await say('dad', 'So now I have seen two of them. I only interrupted this one.~', 'dad');
  await arena(
    {
      coach: { x: 0.75, z: -9.5, turn: -PI / 2, do: 'behind', look: 'sen' },
      sen: { x: -0.65, z: -9.4, turn: PI / 2, do: 'hold', racket: true, look: 'coach' },
    },
    ['sen', 'coach'],
    { crowd: 0.6, score: 'warm' },
  );
  await tell(
    'Coach has not climbed over anything. She has gone round by the gate. She looks at the court, and at the lamps, and at you.',
  );
  if (gone()) {
    // the rules have left her, but not what they did
    await say('coach', 'There was a girl. Did somebody tell her?', 'coach');
    await tell('You do not know what to say. Mum does. She has come round by the gate as well.', 'sen');
    await say('mum', 'Yes, Coach. Somebody told her.', null);
    await say('coach', 'In time?', 'coach');
    ui.hush();
    await rest(1300);
    await say('mum', 'She is here.', null);
    await tell('Coach nods, slowly. It takes her a while to put it away.', 'coach');
    await say('coach', 'Good. Then we can put out the lamps.', 'coach');
  } else {
    await say('coach', 'Was that the last point?', 'coach');
    await say('sen', 'Yes, Coach.');
    await say('coach', 'Then you can tell me. What is the bad news?', 'coach');
    await tell('You look at them. All of them are here. You go through the row twice, to be sure.', 'sen');
    await say('sen', 'There is none.');
    await tell('She nods, slowly. It takes her a while to put it away.', 'coach');
    await say('coach', 'I always hoped that there would be a match like that.', 'coach');
  }
  ui.hush();
  await rest(1200);
  await tell(
    'The big door is open, and it is raining in. You do not see it. You see it much later, in the film, in a corner of the picture, behind everybody.',
    NET,
  );
  note(
    'The full row',
    `${r.won ? 'You beat Nico' : 'Nico beat you'}, ${r.score[0]}-${r.score[1]}. They were all there. Coach knew your name.`,
  );
  for (const id of ['mum', 'coach', 'nico', 'jo']) like(id, 2);
}

// ---- what the driver has never told anybody
async function story(more = {}) {
  await say('dad', 'The hospital sent me. I was twenty-four. It was my third week with the taxi.', 'dad');
  await say(
    'dad',
    'There was a young man at the door of the hall, very elegant. She knows, he said. She will come out after.',
    'dad',
  );
  if (more.nico) {
    await tell('Nobody speaks for a while. Then somebody does, from the back.', BOTH);
    await say('nico', 'That was my father.', 'nico');
    await say('dad', 'I know, son. You have his back.', 'dad');
  }
  await say(
    'dad',
    'So I waited. An hour and a half. I had a newspaper. I know what was in it, I can tell you every page. And then I thought: there is somebody lying in a room, and looking at a door.',
    'dad',
  );
  await say(
    'dad',
    'I asked her why she was still there. That was how she found out. I thought that she knew, you see. I have only ever wanted to say that it was the wrong question.',
    'dad',
  );
  await tell('He has told it as a joke for as long as you can remember. You have laughed at it every time.', 'sen');
}
const taxi = (nico, more) =>
  open(
    'car',
    {
      dad: { x: 60.38, z: 0, turn: 0, sit: true, do: 'drive', look: [60.2, 1.3, 6] },
      sen: { x: 59.62, z: 0, turn: 0, sit: true, do: 'lap', look: 'dad' },
      ...(nico && { nico: { x: 59.98, z: -0.72, turn: 0, sit: true, do: 'lap', look: 'dad' } }),
    },
    { rain: true, score: 'road', ...more },
    BOTH,
  );

// ---- the walk: before the first serve ('early'), or at nine all ('nine')
export async function walk(when) {
  F().end = 'walk';
  const early = when === 'early',
    nico = !early;
  if (early) {
    await tell('You leave your racket on the bench. There will be no final. You run.', CAM.corridor.wide);
    await taxi(false, { still: true, score: null });
    await tell(
      'You run past the desk, down the stairs, and through a door that you are not allowed to open. It is raining. The taxi is standing at the kerb with its engine on.',
    );
    await say('dad', 'Why are you still here?', 'dad');
    await say('sen', 'I have only just heard.', 'sen');
    await tell('He looks at you, and at the wheel. He has gone quite white.', 'dad');
    await say(
      'dad',
      'That is what I said to your mother. In those words. She was standing at nine all, and I walked out onto the court, in these shoes.',
      'dad',
    );
    clue('driver', 'He told you in the taxi, at five past ten, with the engine on.');
    await say('sen', 'Drive.', 'sen');
  } else {
    await tell(
      'You lay the racket on the line. The final is over, and nobody has won it. It makes a very small noise, and eight thousand people hear it.',
      'sen',
    );
    await say('umpire', 'Mr Arai. Play, please.', null);
    await tell(
      F().walked3
        ? 'Never walk off. You have done it once before, in the snow, for the sake of one sentence. It is not easier the second time. You still only have to put one foot in front of the other.'
        : 'Never walk off. You have looked at that sentence for eight years. It turns out that you only have to put one foot in front of the other.',
      ['sen', 'dad'],
    );
    sound.steps(6, 0.5);
    await tell('There are second footsteps behind you.', 'nico');
    await tell('Nico has laid his racket down next to yours. A Vale walks off a court for the first time.', 'nico', {
      near: 0.9,
    });
    await arena({}, [0.9, 1.5, 6.2, 0, 0.1, 3.2, 42], { hold: { laid: [0, 0.03, 3.6, 0.5, 1.57] } });
    await tell(
      'The two rackets lie there all day. Nobody wants to be the one who picks them up. The gold medal of that year is never given to anyone.',
    );
    await taxi(false, { still: true, score: null });
    await tell(
      'He stops at the kerb. He is all in white, and it is raining, and he does not know if he is allowed to come. He stands very straight.',
    );
    await tell('Dad leans back, and opens the door behind you.', BOTH);
    await say('dad', 'Get in.', 'dad');
  }
  await taxi(nico);
  await say('dad', "The meter's running.", 'dad');
  await tell('He wipes his face with his sleeve. It is not.', 'dad');
  await story({ nico });
  if (nico)
    (await tell('Nico has his telephone in his hand. It is the only thing that he has taken with him.', BOTH),
      await say('nico', 'Mine was on. I had it in writing. They could have rung mine.', 'nico'));
  await say('dad', 'Ring your mother. Tell her that you are on the road. Tell her now.', 'dad');
  await tell(
    'She answers before it has rung. You say it. You hear her bend down, and say it to somebody else: "He is on the road." And then, a little further away: "Yes. He walked off."',
    'sen',
  );
  await tell('Somebody laughs, very quietly, a hundred and sixty kilometres away.', BOTH);
  if (early)
    await tell(
      'On the radio they say that Vale has come out alone, looked over the net, and sat down on the floor. There is nobody to play against, he says. They ask him if he knows what he is doing. The gold medal of that year is never given to anyone.',
      'dad',
    );
  await tell(
    early
      ? 'Two hours later you are in Riverside. It is five past twelve. Coach is still alive.'
      : 'Two hours later you are in Riverside. It is ten past one. Coach is still alive. She has waited for you.',
    BOTH,
  );
  // the room
  await open(
    'care',
    {
      coach: { ...spot('care', 'bed'), do: 'sleep', look: [0, 0.8, 1] },
      mum: { ...spot('care', 'bedside'), do: 'lap', look: 'coach' },
      sen: { ...spot('care', 'stand'), turn: 1.6, do: 'worn', away: false, look: 'coach' },
      ...(nico && { nico: { ...spot('care', 'door'), turn: -1.6, do: 'worn', away: false, look: 'coach' } }),
    },
    { bed: true, score: null },
    CAM.care.wide,
  );
  await tell('A small room with the window open. Mum is holding her hand.');
  if (!mum()) await tell('There is a second chair. She has put her bag on it, so that nobody would take it.', 'mum');
  await tell('You are out of breath, in your kit, with the number still on your back.', 'sen');
  move('coach', { do: 'lap', look: 'sen' });
  await tell('Coach opens her eyes, and looks straight at you.', 'coach', { near: 0.85 });
  ui.hush();
  await rest(1200);
  sound.tune(3, 0.16, 1.4);
  await say('coach', 'Sen.', 'coach');
  await say('coach', "You're late.", 'coach');
  ui.hush();
  await rest(1800);
  await tell('You get an hour. It is a good hour.', CAM.care.wide);
  await open(
    'care',
    {
      coach: { ...spot('care', 'bed'), do: 'lap', look: 'sen' },
      mum: { ...spot('care', 'bedside'), do: 'lap', look: 'coach' },
      sen: { ...spot('care', 'bedside2'), do: 'lap', away: false, look: 'coach' },
      ...(nico && { nico: { ...spot('care', 'door'), turn: -1.6, do: 'behind', away: false, look: 'coach' } }),
    },
    { bed: true, score: null },
    CAM.care.bed,
  );
  await say('coach', 'What was the score?', 'coach');
  await say('sen', early ? 'Nothing all.' : 'Nine all.');
  if (nico)
    (await say('coach', 'Who walked?', 'coach'),
      await say('nico', 'Both of us.', 'nico'),
      await say('coach', 'Then there were two bad rules on that wall. I only had paint for one.', 'coach'));
  else {
    await say('coach', 'Before the first serve. Yes. That is how it should have been done.', 'coach');
    await tell('She is looking at Mum when she says it.', ['mum', 'coach']);
  }
  await forgiven();
  await say(
    'coach',
    w.brush5 ? 'Have you written it?' : 'The fourth one is still white. Write me a better one.',
    'coach',
  );
  await say('sen', w.brush5 ? 'Not yet.' : 'What should it say?');
  await say(
    'coach',
    w.brush5 ? 'Take your time. But now.' : 'You have walked off a court for it. You know what it should say.',
    'coach',
  );
  await tell(
    'They talk about shoes, she and Mum. About a bus that broke down in the snow, with the whole team in it. About somebody called June, who could not serve. You hear your mother laugh, and you have to look out of the window.',
    CAM.care.window,
  );
  await tell('She has got hold of your sleeve, as she did that time. The curtain moves.', CAM.care.bed);
  ui.hush();
  await rest(1600);
  await tell(
    `At ${early ? 'five past one' : 'ten past two'} you notice that it is only you who is holding on. Coach has died.`,
    'sen',
    { near: 0.9 },
  );
  ui.hush();
  await rest(1800);
  note(
    "Sen, you're late",
    `${early ? 'You left before the first serve' : 'You laid the racket on the line at nine all'}. You had an hour. It was a good hour.`,
  );
  like('mum', 3);
  like('nico', 2);
}

// ---- at war, and he runs: twenty minutes
export async function late() {
  F().end = 'late';
  await tell('You lay the racket on the line. You give up the final at nine all, and you run.', ['sen', 'dad']);
  move('nico', { do: 'cheer', racket: false, look: [0.9, 2, -0.9] });
  await tell(
    "Behind you somebody lifts Nico Vale's arm. He lets them do it. He looks at his own hand, up there, as if he were waiting for it to come down.",
    [0.1, 1.7, 0.4, 0.85, 1.65, -2.6, 36],
  );
  await taxi(false);
  await say('dad', "The meter's running.", 'dad');
  await tell('He wipes his face with his sleeve. It is not.', 'dad');
  if (F().knew) await say('sen', 'I knew at ten. I went out and played.', 'sen');
  else await say('sen', 'Nico knew at ten. He had it on a piece of paper, and he did not tell me.', 'sen');
  await story();
  await tell(
    'It is two hours by car to Riverside, and to Coach. He does it in two hours. There are things that you cannot do faster.',
    BOTH,
  );
  await open(
    'hospital',
    {
      mum: { x: 0.3, z: -1.7, turn: -0.3, do: 'idle', look: 'sen' },
      sen: { x: -0.35, z: 0.2, turn: 2.75, do: 'worn', look: 'mum' },
    },
    { day: true, score: null, place: "The home, in front of Coach's room" },
    CAM.hospital.wide,
  );
  await tell(
    'Riverside, ten past one. The corridor in front of the room where Coach lies. Mum is standing in it. The door is open, and nobody is speaking in there.',
  );
  await say('mum', 'She died at ten to one, Sen.', 'mum');
  await tell('She looks at her watch. She does not mean to. It is only what one does.', 'mum');
  await say('mum', 'Twenty minutes ago.', 'mum');
  ui.hush();
  await rest(1500);
  await tell(
    'She knows exactly what your face is doing. She has seen it in a window, thirty-three years ago, in a corridor like this one.',
    'sen',
    { near: 0.85 },
  );
  move('mum', { do: 'hug' });
  await tell(
    mum() ? 'She opens her arms.' : 'She opens her arms. It is the first time that she has touched you in a year.',
    'mum',
  );
  await open(
    'hospital',
    {
      mum: { ...spot('hospital', 'left'), do: 'lap', look: 'sen' },
      sen: { ...spot('hospital', 'left2'), do: 'head', look: [0, 0.2, -1] },
    },
    { day: true, score: null, place: "The home, in front of Coach's room" },
    CAM.hospital.chairs,
  );
  await say('mum', "At ten they told her that you knew. So from twelve o'clock on she looked at the door.", 'mum');
  if (F().knew) {
    await say('sen', 'I did know. I thought that there was time.', 'sen');
    await say('mum', 'Yes. That is what one thinks.', 'mum');
  } else {
    await say('sen', 'I did not know.', 'sen');
    await say(
      'mum',
      'I know. Your father rang me from the road, and I told her that too. I said, he has only just heard.',
      'mum',
    );
  }
  move('sen', { look: 'mum', do: 'lap' });
  if (F().knew) await say('mum', 'She was quite clear. She said, then he has it in his pocket now.', 'mum');
  else await say('mum', 'She was quite clear. She said, then who had it in his pocket?', 'mum');
  await tell(
    'In your wallet there is an old paper with two handwritings. You have carried it for years, and you had stopped feeling it.',
    'sen',
  );
  await say('mum', 'She said, tell him that it is all right. Tell him that I know what it weighs.', 'mum');
  ui.hush();
  await rest(1200);
  // that night
  await open(
    'hospital',
    {
      sen: { ...spot('hospital', 'left'), do: 'head', look: [1, 0.4, -0.6] },
      nico: { x: 0.3, z: -5.4, turn: 0, do: 'idle', grim: true, look: [0, 1.4, 0] },
    },
    { night: true, score: 'grief', place: 'The home, late that night' },
    CAM.hospital.wide,
  );
  await tell(
    'Late that night somebody comes along the corridor. He is still in white. He has driven himself, and he has not put the wipers on. His hair is wet from the car park.',
  );
  await open(
    'hospital',
    {
      sen: { ...spot('hospital', 'left'), do: 'lap', look: 'nico' },
      nico: { ...spot('hospital', 'right'), do: 'lap', look: [0, 0.5, -0.6], grim: true },
    },
    { night: true, score: 'grief', place: 'The home, late that night' },
    CAM.hospital.wide,
  );
  await tell(
    'He has the gold medal in his hand, and he does not know what to do with it. He sits down against the other wall.',
    'nico',
  );
  if (F().knew)
    await say('nico', 'I kept it for five minutes. You kept it for an hour. You ran, and I took this.', 'nico');
  await say('nico', "We're even.", 'nico');
  await tell('And then he cannot speak.', 'nico', { near: 0.85 });
  const v = await pick(
    [
      ['"She left you a message."', 'Now. He can hardly breathe, and it will not get easier.', 'now'],
      ['(Let him sleep first.)', 'He has had enough for one day.', 'after'],
    ],
    ['nico', 'sen'],
  );
  reckon('5even', v);
  if (v === 'now') {
    await say(
      'sen',
      F().knew
        ? 'She said, tell them that it is all right. She knows what it weighs.'
        : 'She asked who had it in his pocket. She said, tell him that it is all right. She knows what it weighs.',
      'sen',
    );
    move('nico', { do: 'face' });
    await tell(
      'He puts his hands over his face. The medal falls on the floor, and rolls, and lies down under a chair. Neither of you gets up to look for it.',
      'nico',
    );
  } else {
    await tell('He sleeps there, sitting up, with his head against the wall.', CAM.hospital.wide);
    await open(
      'hospital',
      { sen: { ...spot('hospital', 'left'), do: 'lap', look: [-1.1, 0.5, -1.3] } },
      { day: true, score: null, hold: { medal: [-1.1, 0.5, -1.3, 0] }, place: 'The home, the next morning' },
      CAM.hospital.chairs,
    );
    await tell('In the morning there is only the medal. It is lying on the chair next to yours.');
    sound.steps(8, 0.32);
    await open(
      'street',
      {
        nico: { ...spot('street', 'other'), do: 'worn', look: 'sen' },
        sen: { ...spot('street', 'me'), turn: 1.4, do: 'give', look: 'nico' },
      },
      { rain: true, score: null, place: 'The car park, before it is light' },
      CAM.street.wide,
    );
    await tell(
      'You run. You catch him in the car park, with his key in the door, and you say it, all of it, much too fast. "It is all right, she said. She said it yesterday. I should have told you yesterday."',
      'sen',
    );
    await tell('He stands there in the rain and holds on to the key.', 'nico');
  }
  await tell('Nobody has won anything. But it stops here. It stops with the two of you.', ['nico', 'sen']);
  note(
    'Twenty minutes',
    `${F().knew ? 'You both knew at ten.' : 'Nico knew at ten.'} Coach died twenty minutes before you came. "We're even," he said. It stops with the two of you.`,
  );
  like('mum', 3);
  like('nico', 4);
}

// ---- gold
const here = () =>
  w.tickets === 'names' && seats().length
    ? ` ${list(names())} ${seats().length > 1 ? 'were' : 'was'} there until nine all.`
    : '';
export async function gold() {
  F().end = 'gold';
  await say('sen', 'After.', 'sen');
  ui.hush();
  await rest(1600);
  await tell(
    'You hear the word come out of your own mouth. It does not sound like you. It sounds like a very old, very sensible person.',
    'sen',
    { near: 0.85 },
  );
  await tell(
    'Dad nods slowly. He looks as if he had always known what the answer was, and had only hoped that it was a different one.',
    'dad',
  );
  await tell('He turns round, and walks back across the court.', 'dad');
  ui.hush();
  sound.shoes(9);
  await rest(4200);
  await tell('You can hear every single step.', 'sen');
  await arena(
    {
      sen: { x: -0.5, z: 1.6, turn: PI - 0.5, do: 'hold', racket: true, look: 'nico' },
      nico: { x: 0.35, z: -1.1, turn: -0.3, do: 'hold', racket: true, look: 'sen' },
    },
    ['sen', 'nico'],
    { crowd: 1, score: null },
  );
  if (peace()) {
    await tell('Nico comes to the net. The word on his hand has begun to run.', 'nico');
    await say('nico', 'What did he want?', 'nico');
    ui.hush();
    await rest(900);
    await tell('You look him in the eye. Rule one.', 'sen', { near: 0.85 });
    await say('sen', 'Nothing.', 'sen');
    await tell(
      'He knows that word. He knows that face. He could ask again. He looks at the word on his hand, and at the score, and goes back to his line.',
      'nico',
    );
  } else if (F().knew) {
    await tell('Nico looks after the brown shoes until the doors have closed. Then he looks at you.', 'nico');
    await say('nico', 'I told you to go.', 'nico');
  } else {
    await tell(
      'Nico looks after the brown shoes until the doors have closed. He could say it now. He could still have said it.',
      'nico',
    );
    await say('nico', 'Your serve.', 'nico');
  }
  const r = await lastpoints(8.6, {
    said: { mine: ['...', '...', '...'], theirs: ['...', '...', '...'] },
    eye: ([a, b]) => {
      sound.shoes(3);
      return a + b === 19
        ? 'A step. A step. He has got to the big doors.'
        : a + b === 20
          ? 'Down the stairs. You can hear the piece of string.'
          : 'The wet stones outside. A step. A step.';
    },
  });
  sfx.crowd?.(r.won ? 'won' : 'lost', 1, r.won);
  await arena(
    {
      sen: { x: 0, z: -9.3, turn: 0, do: 'idle', look: [0, 1.6, 2] },
      nico: { x: 1.5, z: -9.5, turn: 0, do: 'idle', grim: true, look: [0.4, 1.6, 2] },
    },
    [0, 1.3, -6.4, 0.3, 1.35, -10.4, 40],
    { crowd: 1 },
  );
  if (r.won)
    await tell(
      `${r.score[0]}-${r.score[1]}. Gold. There is confetti, and an anthem, and four empty seats${w.tickets === 'paid' ? ', all of them paid for' : ''}.${here()}`,
    );
  else
    await tell(
      `${r.score[0]}-${r.score[1]}. They play the anthem. It is the same one, but it is for him. You have neither the gold nor the hour.${here()}`,
    );
  if (peace()) await say('nico', 'It was not nothing.', 'nico');
  else
    await tell(
      'They play it for nine minutes, or that is how long it seems. Nico does not sing. He looks at the clock over the doors.',
      'nico',
    );
  await open(
    'corridor',
    {
      anton: { ...spot('corridor', 'standnico'), do: 'pockets', look: 'sen' },
      sen: { ...spot('corridor', 'standme'), do: 'hold', racket: true, look: 'anton' },
    },
    { score: null, hour: 11 * 60 + 40 },
    CAM.corridor.wide,
  );
  await tell('Anton Reyk nods at you across the corridor.');
  if (w.girl && w.truth['5girl'] === 'now')
    await tell(
      'Somebody small in a yellow raincoat is calling him, from the end of the corridor. He does not let her wait.',
      'anton',
    );
  await tell('You are one of them now.', 'sen');
  // the kerb. The driver's seat is empty for the first time.
  await open(
    'car',
    { sen: { x: 59.62, z: 0, turn: 0, sit: true, do: 'lap', look: [60.38, 1.1, 0.1] } },
    { still: true, rain: true, score: null },
    BOTH,
  );
  await tell('Outside stands a car with the wipers on. For the first time there is nobody in it.');
  await tell(
    "He has gone with somebody else's taxi. He has left you his. The heating is on, so that it is warm. His log book lies open on the seat.",
    'sen',
  );
  await paper(
    [
      { text: '11.10  Arena to Riverside.', hand: 'print' },
      { text: '1 passenger. Waited. He did not come out.', hand: 'print' },
      { text: 'Not paid.', hand: 'print' },
    ],
    { kind: 'log' },
  );
  sound.buzz();
  await tell('Two minutes past twelve. Coach is two hours away. Your telephone. It is a message from Mum.', 'sen');
  await paper([{ text: 'You do not have to hurry.', hand: 'mum' }], { kind: 'phone' });
  ui.hush();
  await rest(1800);
  await tell('Coach has died. The wipers go across.', BOTH);
  // and as long as you like
  const it = r.won ? 'gold' : 'silver';
  await open(
    'hotel',
    { sen: { ...spot('hotel', 'bed'), do: 'lap', look: [0, 0.75, 0.4] } },
    { night: true, score: null },
    CAM.hotel.wide,
  );
  await tell(
    `There is a bed, a lamp, and a window full of lights. You have the medal in your hand. It is ${it}. It is yours.`,
  );
  const LOOK = [
    `It has a feather on one side, and the date on the other.`,
    'There is a line for your name. They will do that after, they said.',
    'It is warm now, because you have been holding it.',
    'It is exactly as heavy as it was.',
  ];
  for (let i = 0; ; i++) {
    if (
      await pick(
        [
          ['(Look at it.)', null, 0],
          ['(Put out the lamp.)', null, 1],
        ],
        'sen',
      )
    )
      break;
    await tell(LOOK[i] ?? `It is ${it}.`, 'sen', { near: 0.9 });
  }
  sound.clunk();
  await ui.curtain?.(true);
  await rest(1200);
  note(
    r.won ? 'Gold' : 'Silver',
    `${r.score[0]}-${r.score[1]}. "After," you said. He walked back across the court, and you heard every step.`,
  );
}
