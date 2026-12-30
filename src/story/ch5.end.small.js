// Week six, for whoever never got there. The Sunday of the final, at home; then March, the old hall, and the same question from the side where Coach stood.
// Sunday: 10.00 the home rings the kitchen. 10.10 he is with her. 11.10 it is over.
// Friday in March: 5.00 they bring the old man in. 6.00 there is no van. 7.38 nine all, and the telephone in the office. The hospital is twenty minutes away.
// Lost property: they leave at once, and she is there at two minutes to eight. The pen: two points, the cup, the photos, 8.05 in the car, 8.25. It was five past eight.
import { w, say, tell, open, day, move, ui, sound, sfx, pick, rest, paper, PI } from './kit.js';
import { spot, CAM } from './places.names.js';
import { play, like, note, clue, reckon, saw, can, word } from './year.js';
import { closer } from './growth.js';
import { F, peace, mum, at, Cap } from './ch5.end.who.js';
const WALL = [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34],
  SIDE = [-0.2, 1.55, -5.4, 0.1, 1.2, -10.6, 42],
  LONG = [3.9, 1.9, 6.6, -0.3, 1, 0, 42],
  VAN = [1, 1.68, -7.7, -5.4, 1.35, -12.2, 36];
const once_ = (n, text) => {
  let on = false;
  return ([a, b]) => (!on && Math.max(a, b) === n ? ((on = true), text) : null);
};

// ---- Sunday, ten o'clock, and nothing to finish first
export async function early() {
  F().semi = false;
  await day(
    0,
    'Sunday',
    'The final of the Concord Games. First serve at ten past ten. You are in the kitchen, in your socks.',
  );
  await open(
    'home',
    {
      coat: { x: 159.55, z: -0.1, turn: 0.35, sit: true, do: 'lap', look: 'dad' },
      dad: { x: 160.45, z: -0.1, turn: -0.35, sit: true, do: 'lap', look: 'coat' },
    },
    { day: true, rain: true },
    CAM.home.table,
  );
  await tell(
    'Your mother went over to the home at six, to sit with Coach. She goes every morning now, says Dad. He drives her. He had been going to tell you.',
  );
  await tell(
    'The television is on without the sound. Two people come out of a door. One is Anton Reyk. The other one is Nico.',
    'coat',
  );
  await tell(
    peace()
      ? 'He has something written on the back of his hand. You cannot read it. You can.'
      : 'Before he takes his jacket off, he lays his telephone on the chair, face up.',
    'coat',
  );
  await say('dad', 'Shall I put the sound on?', 'dad');
  sound.phone();
  await tell("It is ten o'clock. In the hall the telephone rings.", 'coat');
  await open(
    'home',
    {
      coat: { ...spot('home', 'by'), do: 'phone', look: [160.2, 1.2, 0] },
      dad: { x: 160.45, z: -0.1, turn: 0.35, sit: true, do: 'lap', look: 'coat' },
    },
    { day: true, rain: true, score: null },
    'coat',
  );
  await say(
    'nurse',
    w.ring5 === 'after'
      ? 'It is about Mrs Okafor. She is dying. It is today. It says here that we should ring you after the match. But you are not in it, are you?'
      : 'It is about Mrs Okafor. She is dying. It is today. You should come now.',
    null,
  );
  await tell('There is no match to finish first. You look round the kitchen for one. There is a cup.', 'coat');
  await tell('Dad has the car keys in his hand. He has had them in his hand since breakfast.', 'dad');
  await open(
    'care',
    {
      coach: { ...spot('care', 'bed'), do: 'sleep', look: [0, 0.8, 1] },
      mum: { ...spot('care', 'bedside'), do: 'lap', look: 'coach' },
      coat: { ...spot('care', 'stand'), turn: 1.6, do: 'idle', look: 'coach' },
    },
    { bed: true, score: null },
    CAM.care.wide,
  );
  await tell(
    'Ten past ten. A small room with the window open. Mum is holding her hand. The good coat lies over the end of the bed.',
  );
  await tell(
    'She has been quite clear since it got light, says the nurse in the door, and does not say anything else.',
    'mum',
  );
  move('coach', { do: 'lap', look: 'coat' });
  await tell('Coach opens her eyes, and looks straight at you.', 'coach', { near: 0.85 });
  ui.hush();
  await rest(1200);
  sound.tune(3, 0.16, 1.4);
  await say('coach', 'Sen.', 'coach');
  await say('coach', "You're early.", 'coach');
  ui.hush();
  await rest(1800);
  await open(
    'care',
    {
      coach: { ...spot('care', 'bed'), do: 'lap', look: 'coat' },
      mum: { ...spot('care', 'bedside'), do: 'lap', look: 'coach' },
      coat: { ...spot('care', 'bedside2'), do: 'lap', look: 'coach' },
    },
    { bed: true, score: null, hold: { whistle: 'coach' } },
    CAM.care.bed,
  );
  await say('coach', 'Is there no match?', 'coach');
  await say('coat', 'There is. I am not in it.', 'coat');
  const l = w.record.filter(r => r.ch === 5 && !r.won && /^(cup|trial)/.test(r.kind)).at(-1);
  await say('coach', 'What was the score?', 'coach');
  await say('coat', l ? `${Cap(word(l.score[0]))}-${word(l.score[1])}.` : 'I lost.', 'coat');
  await say('coach', 'Does it hurt?', 'coach');
  await say('coat', 'Rule two, Coach.', 'coat');
  await say('coach', 'Oh, that one was not much good either.', 'coach');
  await say('coat', 'Yes. It hurts.', 'coat');
  await forgiven();
  await tell(
    'She lifts the whistle over her head. It takes a long time, and she does not want any help with it. Then it is hanging round your neck, and it is warm.',
    CAM.care.bed,
  );
  await say('coach', "Monday, four o'clock. One of them will be late. Do not send that one home.", 'coach');
  await say(
    'coach',
    w.brush5 ? 'And use the brush.' : 'And there is a white place on my wall. Write me something better.',
    'coach',
  );
  await say('coat', 'Yes, Coach.', 'coat');
  await tell(
    'Somewhere in the house there is a television, and it has the sound on. "Nine all," it says. "Would you believe it."',
    CAM.care.window,
  );
  await tell('In here nobody turns round.', CAM.care.bed);
  await tell(
    'Her right hand lies on the blanket. It is holding something that is not there. It is the right grip.',
    'coach',
    { near: 0.9 },
  );
  ui.hush();
  await rest(1500);
  await tell('Then it opens.', 'coach', { near: 0.9 });
  ui.hush();
  await rest(1800);
  like('mum', 2);
  note(
    "You're early",
    'The home rang at ten, and there was nothing to finish first. You had an hour. She gave you the whistle.',
  );
}
// what Mum and Coach have said to each other, on the last morning (also in the walk)
export async function forgiven() {
  const I = F().end === 'walk' ? 'sen' : 'coat';
  await say('mum', 'She asked me this morning if I could forgive her. I said that it was all right.', 'mum');
  await say('coach', 'And I said, somebody has told me that already. A boy. I was on the floor.', 'coach');
  await tell(
    'You had not known what you were forgiving. You had not known what to do with your arms. You still have the same arms.',
    I,
  );
}

// ---- March
export async function monday() {
  await day(1, 'March', 'Half a year later. Riverside against Hillcrest, former pupils, in aid of the heating.');
  await open(
    'hall',
    { coat: { x: -0.4, z: -10.2, turn: 0.5, do: 'behind', look: [1.6, 1.2, -5] } },
    { crowd: 0.1, score: 'warm', hold: { whistle: 'coat' } },
    'coat',
    { near: 1.3 },
  );
  await tell(
    'On the door of the office it says COACH. Under that it says ARAI, because the printer wanted a second line.',
  );
  await tell(
    'You have bought brown shoes for it. One stands so much. Dad looked at them, and did not make a joke.',
    'coat',
  );
  await tell(
    'Bea has your place in the national team. She rings on Thursdays and asks what she is doing wrong. You have her evenings, her keys, and thirteen children.',
    'coat',
  );
  await tell(
    'Three rules on the wall in black, and a white patch. "What is the fourth one?" they ask you. "Damp," you say. The brush is in the drawer. You are going to do it after the season.',
    WALL,
  );
  const pair = (mine, his) =>
    open(
      'hall',
      {
        hill: { x: 0.8, z: -9.5, turn: -PI / 2, do: his, racket: true, look: 'sen' },
        sen: { x: -0.8, z: -9.5, turn: PI / 2, do: mine, racket: true, look: 'hill' },
        finn: { x: 2.3, z: -10.8, turn: -0.95, do: 'cross', look: 'hill' },
      },
      { crowd: 0.1, score: 'warm' },
      ['sen', 'hill'],
    );
  await pair('hold', 'hold');
  await say(
    'hill',
    'Two all. And the fifth match is you and me. I looked at the sheet, and I had to sit down.',
    'hill',
  );
  await tell(
    peace()
      ? 'Nico has won the fourth. He came by bus. He has won 15-3, and has said sorry to the man.'
      : 'On the notice board behind him hangs Nico, with a gold medal. Somebody has drawn a moustache on him. You have taken it off twice.',
    'sen',
  );
  const r = await play('hill', 'open', {
    ...at('hill', 8.7),
    target: 15,
    crowd: 0.12,
    kind: 'school',
    skipped: [12, 15],
    eye: once_(
      8,
      "On the bench a girl is counting your points on her fingers. She has run out of fingers, and has started on her neighbour's.",
    ),
  });
  saw('hill');
  await pair(r.won ? 'worn' : 'tired', r.won ? 'tired' : 'worn');
  await tell(
    `${r.score[0]}-${r.score[1]}. ${r.won ? 'Riverside wins, three matches to two.' : 'Hillcrest wins, three matches to two.'} The heating has earned eighty-four.`,
  );
  await closer('hill', ['sen', 'hill']);
  await say(
    'hill',
    'This is Finn. He plays your girl on Friday, in the school final. He is better than I was. He is not as good as I say that I was.',
    'hill',
  );
  await open(
    'hall',
    {
      noor: { x: 0.65, z: -9.7, turn: -PI / 2, do: 'hold', racket: true, look: 'coat' },
      coat: { x: -0.65, z: -9.6, turn: PI / 2, do: 'behind', look: 'noor' },
    },
    { night: true },
    ['coat', 'noor'],
  );
  await tell(
    'Noor Aziz, fourteen. In September she was the last name on the list. Now she plays the fifth match.',
    'noor',
  );
  await tell(
    w.noor5
      ? "She has your mother's old racket. There is a thin line round the handle. It is the strongest place in it."
      : w.mended
        ? "She had no racket. You went to your bag. It is your mother's old one, and there is a thin line round the handle. It is the strongest place in it."
        : 'She had no racket. That week there was a parcel from Rin: your mother\'s old one, in one piece, with a thin line round the handle. "Not for finals," said the note. "Somebody could learn on it."',
    'noor',
  );
  await say('noor', 'Bea said that you look at the door after every point. You did not. I counted.', 'noor');
  await say(
    'coat',
    mum() ? 'My mother is in the kitchen, with the soup. I know where everybody is.' : 'I know who is out there.',
    'coat',
  );
  await say('noor', 'I do it.', 'noor');
  await say('coat', 'I know.', 'coat');
  await say(
    'noor',
    'My grandfather is in the van. He says that he cannot watch. He will come in when it is over.',
    'noor',
  );
  await tell('In front of the hall there is an old van with a ladder on the roof. It has its wipers on.', VAN);
  note(
    'Noor',
    'She plays the school final on Friday, with the old racket. Her grandfather waits outside, in the van. He will come in when it is over.',
  );
}

// ---- the evening before: what they gave you, you give to her
export async function thursday() {
  await day(
    2,
    'Thursday',
    'The evening before the school final. Go to bed, you told them. One of them has not gone to bed.',
  );
  const two = (mine, hers, more) =>
    open(
      'hall',
      {
        noor: { x: 0.75, z: -9.5, turn: -PI / 2, do: hers, racket: true, look: 'sen' },
        sen: { x: -0.75, z: -9.6, turn: PI / 2, do: mine, racket: true, look: 'noor' },
      },
      { night: true, lamp: { r: 9 }, ...more },
      ['sen', 'noor'],
    );
  await two('hold', 'hips');
  await say('noor', 'He is a head taller than me. Tell me one thing. Not four. One.', 'noor');
  const t = w.teacher ?? {},
    v = await pick(
      [
        [
          '"They watch your shoulder. So lie with your shoulder."',
          {
            mum: 'Your mother showed you that, with a tea towel.',
            ines: 'Ines showed you that, with a card up her sleeve.',
          }[t.hold] ?? 'You have been fooled by it often enough.',
          'hold',
        ],
        [
          '"Jump before you know."',
          {
            nico: 'Nico told you that. It was not a thank-you, he said.',
            milo: 'It took you a year to understand it. Milo never did.',
            jo: 'You wait until you are sure. Jo had it on film.',
            priya: 'And come down running. Priya told you that.',
          }[t.jump] ?? 'You waited too long for that one yourself.',
          'jump',
        ],
        [
          '"Your elbow."',
          'It came out of a kitchen window, once. It was the first thing that anybody ever taught you.',
          'elbow',
        ],
      ],
      ['sen', 'noor'],
    );
  w.gave = v;
  await tell(
    {
      hold: 'You show it to her with the towel from the kitchen, because that is how it goes. She laughs. Then she is fooled by a towel, and stops laughing.',
      jump: 'She waits, and then she jumps. "Before," you say. The next time she is in the air with her whole face, and with none of her feet.',
      elbow:
        'She lifts it. The next one goes over the scoreboard and into the lamps, and does not come down again. You both stand there and look up.',
    }[v],
    'noor',
  );
  await say('noor', 'Now play me. Properly. Bea says that you never do it properly.', 'noor');
  await say('sen', 'To eleven. You have eight.');
  await say('noor', 'That is not kind.', 'noor');
  await say('sen', 'No.');
  const r = await play('noor', 'practice', {
    ...at('noor', 6.2),
    from: [0, 8],
    target: 11,
    skipped: [9, 11],
    lamp: { r: 11 },
    kind: 'school',
    eye: ([a, b], won) =>
      !won && b === 9
        ? 'Nine. You notice that you are smiling, and try to stop, for reasons of discipline.'
        : won && a === 5
          ? ['noor', 'I am not looking at the score. What is the score?']
          : null,
  });
  saw('noor');
  await two('worn', r.won ? 'tired' : 'worn', { lamp: { r: 6 } });
  if (r.won)
    await tell(
      `${r.score[0]}-${r.score[1]}. She lies on the floor for a moment, with her arms out, and looks at the lamps.`,
      'noor',
    );
  else
    (await say('noor', 'You let me.', 'noor'),
      await say('sen', 'No.'),
      await tell('She looks for it in your face for a long time, and does not find it.', 'noor'));
  await say('noor', 'Again.', 'noor');
  sound.clunk();
  await tell('One row of lamps goes out. You have your hand on the switch. You had not decided to do that.', 'sen');
  await say('sen', 'Tomorrow.');
  await open(
    'street',
    { coat: { ...spot('street', 'lamp'), do: 'pockets', look: [0.6, 1.3, 0.4] } },
    { night: true, rain: true },
    CAM.street.wide,
  );
  await tell(
    'The old man has rolled down his window. He has a cough that he does not mention. "Is she any good?" he asks.',
  );
  await tell('He could have seen it. It is eleven steps.', 'coat');
  await say('coat', 'Come in tomorrow. Please.', 'coat');
  await tell('"I would only make her nervous," he says. "I will come in after the last point."', 'coat');
  note("Noor's grandfather", '"I will come in after the last point." It is eleven steps from the van to the door.');
}

// ---- the other nine all
export async function friday() {
  await day(
    3,
    'Friday',
    "The school final, Riverside against Hillcrest. It is six o'clock. There is a space in front of the hall where a van usually stands.",
  );
  await open(
    'hall',
    {
      noor: { x: -0.6, z: -9.2, turn: 2.6, do: 'worn', racket: true, look: 'coat' },
      coat: { x: 0, z: -10.5, turn: -0.4, do: 'behind', look: 'noor' },
      finn: { x: 2.4, z: -9, turn: 2.4, do: 'worn', racket: true, look: 'hill' },
      hill: { x: 3.1, z: -10.2, turn: -0.5, do: 'talk', look: 'finn' },
    },
    { crowd: 0.55, score: 'tense' },
    SIDE,
  );
  await tell(
    "Half past seven. Two all. The fifth match is Noor's, against Finn Baker. They have won a game each. In the last one it is five-six.",
  );
  await say('noor', 'Is the van there?', 'noor');
  const van = await pick(
    [
      ['"No. It is not there."', 'It is the truth. She will think about it at every point.', 'now'],
      ['"Look at Finn. Not at the door."', 'It is good advice. It is not an answer.', 'after'],
    ],
    ['coat', 'noor'],
  );
  reckon('5van', van);
  if (van === 'now')
    (await say('noor', 'He is never late.', 'noor'),
      await tell('She drinks. She puts the bottle down exactly on the line.', 'noor'));
  else
    (await say('noor', 'So it is not there.', 'noor'),
      await tell('She is fourteen. You had forgotten how much one hears at fourteen.', 'noor'));
  await tell(
    'She goes back out. You put your hands behind your back. From here on you can do nothing at all. Nobody has told your feet.',
    'coat',
  );
  const gift =
    {
      hold: 'He watches her shoulder. She lies to him with it.',
      jump: 'She is in the air before anybody in the hall has seen a reason for it.',
      elbow: 'You see the elbow come up, all by itself.',
    }[w.gave] ?? 'She goes left, and he goes right.';
  let shown = false,
    door = false;
  const r = await play('finn', 'tie.final', {
    me: 'noor',
    from: [5, 6],
    target: 11,
    stop: ([a, b]) => Math.max(a, b) >= 9,
    crowd: 0.6,
    kind: 'school',
    moves: ['jump', 'round', 'backhand', 'dive', 'hold'],
    eye: ([a, b], won) =>
      won && !shown
        ? ((shown = true), gift)
        : won && !door
          ? ((door = true), 'She wins a point, and looks at the door. The whole bench looks with her.')
          : !won && b === 8
            ? ['hill', 'Good, Finn! Breathe! No, breathe OUT!']
            : null,
  });
  const [a, b] = r.score;
  await open(
    'hall',
    {
      noor: { x: -0.8, z: 2.6, turn: PI - 0.3, do: 'worn', racket: true, look: 'finn' },
      finn: { x: 0.6, z: -2.6, turn: -0.35, do: 'worn', racket: true, look: 'noor' },
      coat: { x: 3.5, z: 0.2, turn: -1.1, do: 'behind', look: 'noor' },
    },
    { crowd: 0.55, score: null },
    LONG,
  );
  if (a >= 9 && b < 9)
    await tell(
      `${Cap(word(a))}-${word(b)}. Two more. Then Finn wins ${9 - b === 1 ? 'one' : word(9 - b)}${9 - b > 1 ? ' in a row' : ''}, and somebody on the bench has stood on the soup.`,
    );
  else if (b >= 9 && a < 9)
    await tell(
      `${Cap(word(a))}-${word(b)}. He needs two. She wins ${9 - a === 1 ? 'one' : word(9 - a)}${9 - a > 1 ? ' in a row' : ''}, and somebody on the bench has stood on the soup.`,
    );
  await tell('Nine all.', 'coat');
  ui.hush();
  await rest(800);
  sound.phone();
  await tell('In the office the telephone rings.', 'coat', { near: 0.9 });
  await rest(500);
  sound.phone();
  await open(
    'office',
    { coat: { ...spot('office', 'me'), do: 'phone', look: [0.3, 1, -0.7] } },
    { score: null },
    CAM.office.wide,
  );
  await say(
    'voice',
    'Is that the badminton hall? I am ringing about Noor Aziz. It is her grandfather. They brought him in at five.',
    null,
  );
  await say('voice', 'He is asking for her. She should come now.', null);
  await tell(
    'You write it down, because there is a pad, and because somebody is speaking. It is what one does.',
    CAM.office.wide,
  );
  await paper([{ text: 'Noor. Your grandfather. Come now. 7.38.', hand: 'sen' }], { kind: 'note' });
  await tell(
    'Through the window you can see the court. She is standing at the line with the shuttle in her hand. She is looking for you.',
    CAM.office.wide,
  );
  await tell('There is a pen on the desk. No. You are still holding it.', CAM.office.phone);
  const v = await pick(
    [
      [
        'Write "After" under it, and tell her after the match.',
        'It is only two points. She plays them, and does not know. He may not live that long.',
        'pen',
      ],
      [
        'Put down the pen, and tell her now.',
        'She has to leave the final at nine all. It is the match of her life.',
        'lost',
      ],
    ],
    'coat',
  );
  reckon('5pen', v === 'lost' ? 'now' : 'after');
  F().end = v;
  await (v === 'lost' ? lost() : pen());
}
const points2 = more =>
  play('finn', 'open', {
    me: 'noor',
    from: [9, 9],
    target: 11,
    skipped: [9, 11],
    soft: -0.7,
    crowd: 0.5,
    kind: 'school',
    moves: ['jump', 'round', 'backhand', 'dive', 'hold'],
    ...more,
  });
async function lost() {
  await tell(
    'You look at the pen. You think of a word. You know how it is spelled, and in which hand.',
    CAM.office.phone,
  );
  await tell('Then you walk across the court, at nine all, in your work shoes.', 'coat');
  sound.shoes(8);
  await open(
    'hall',
    {
      noor: { x: -0.6, z: 2.5, turn: 1.7, do: 'hold', racket: true, look: 'coat' },
      coat: { x: 0.6, z: 2.3, turn: -1.4, do: 'idle', look: 'noor' },
      finn: { x: 0.5, z: -2.8, turn: 0, do: 'hold', racket: true, look: 'coat' },
    },
    { crowd: 0.55, score: null },
    [0.7, 1.4, 5.8, 0.05, 0.85, 1, 40],
  );
  await tell('Nobody is ever allowed to walk there. You can hear every step. You have heard them before.');
  await say('noor', 'Is it my elbow?', 'noor');
  await say('coat', "Get your coat. I'll drive.", 'coat');
  ui.hush();
  await rest(900);
  await tell('She looks at your face. Then she runs, with the racket still in her hand.', 'noor');
  await open(
    'hall',
    {
      hill: { x: 1.1, z: -9.6, turn: -1.3, do: 'study', look: 'coat' },
      finn: { x: 1.9, z: -9.2, turn: -1.5, do: 'hold', racket: true, look: 'coat' },
      coat: { x: -0.7, z: -9.3, turn: 1.5, do: 'talk', look: 'hill' },
    },
    { crowd: 0.55, score: null, hold: { paper: 'hill' } },
    ['coat', 'hill'],
  );
  await say('hill', 'Nine all. I am writing it down. We will come back for the rest of it. The whole bus.', 'hill');
  await say('finn', 'I can wait. I am not tired.', 'finn');
  await tell('He is fifteen. His knees shake while he says it.', 'finn');
  await open(
    'hall',
    {
      dad: { x: -4.4, z: -10.6, turn: 1.1, do: 'give', look: 'noor' },
      noor: { x: -3.1, z: -9.9, turn: -1.9, do: 'worn', racket: true, look: 'dad' },
      coat: { x: -2.2, z: -9.2, turn: -2, do: 'idle', look: 'dad' },
    },
    { crowd: 0.3, score: null },
    ['dad', 'coat'],
  );
  await tell(
    'Dad is at the door with his taxi keys. He came to take you home for dinner. She is standing in front of him in the wrong coat, looking for the arm of it.',
  );
  await say('dad', 'Why are you still here?', 'dad');
  await tell('Then he goes quiet. He looks down at his shoes.', 'dad');
  ui.hush();
  await rest(1300);
  sound.tune(1, 0.15, 1.4);
  await say('dad', 'I said that to your mother once. Just like that. In these shoes.', 'dad');
  clue('driver', 'He said it to a girl in the wrong coat, at the door of the old hall, and then he heard it.');
  await say('coat', 'Drive first.', 'coat');
  await open(
    'hospital',
    {
      coat: { ...spot('hospital', 'left'), do: 'lap', look: 'dad' },
      dad: { ...spot('hospital', 'right'), do: 'lap', look: 'coat' },
    },
    { night: true, score: null },
    CAM.hospital.wide,
  );
  await tell('Two minutes to eight. She goes in by herself, with a number on her back.');
  await say(
    'dad',
    'The hospital sent me to fetch her. I was twenty-four. She knows, they told me at the door, she will come out after. So I waited. And then I could not wait any more.',
    'dad',
  );
  await say(
    'dad',
    'We were twenty minutes late. I sat with her until it was dark. On a chair like this one. That is how I met your mother.',
    'dad',
  );
  await tell(
    'You sit there. Nobody comes out of the room for a very long time. That is how you know that you were not late.',
    CAM.hospital.wide,
  );
  // two points, in April
  await open(
    'hall',
    {
      noor: { x: -0.7, z: 2.6, turn: PI - 0.3, do: 'hold', racket: true, look: 'finn' },
      finn: { x: 0.6, z: -2.6, turn: -0.35, do: 'hold', racket: true, look: 'noor' },
      coat: { x: 3.5, z: 0.2, turn: -1.1, do: 'pockets', look: 'noor' },
    },
    { crowd: 0.5, score: 'day' },
    LONG,
  );
  await tell('In April Hillcrest comes back. The whole bus, for two points.');
  await tell(
    'The van is in front of the hall. Her brother drives it now. He has come in, and he is standing where she can see him.',
    'noor',
  );
  await say(
    'noor',
    w.truth['5van'] === 'now'
      ? 'You said "no", that day. About the van. So I knew that you would tell me the other thing as well.'
      : 'I asked you about the van, that day, and you talked about Finn. Next time, just say "no".',
    'noor',
  );
  await say('noor', 'Nine all. My serve.', 'noor');
  const r = await points2({
    eye: ([a, b], won) =>
      a + b === 19
        ? won
          ? 'She does not look at the door. She looks at him.'
          : ['finn', 'Sorry. I mean, not sorry. Sorry.']
        : null,
  });
  await open(
    'hall',
    {
      noor: { x: -0.4, z: -9.3, turn: 1.4, do: r.won ? 'cheer' : 'worn', racket: true, look: 'finn' },
      finn: { x: 0.9, z: -9.3, turn: -1.4, do: r.won ? 'tired' : 'cheer', racket: true, look: 'noor' },
      coat: { x: -2.1, z: -10.6, turn: 1, do: 'pockets', look: 'noor' },
    },
    { crowd: 0.5, score: 'day' },
    SIDE,
  );
  await tell(
    `It takes ${r.score[0] + r.score[1] > 20 ? 'two minutes' : 'one minute and ten seconds'}. Then there is soup.`,
  );
  await tell('You remember the score of every match that you have ever lost. This one you have to look up.', 'coat');
  note(
    'Get your coat',
    'You walked across the court at nine all. Noor was there at two minutes to eight. In April they played the last two points.',
  );
  // a year later
  await ui.curtain(true);
  await open(
    'hall',
    {
      child: { x: 0.8, z: -10.1, turn: -PI / 2, do: 'pockets', look: 'coat' },
      coat: { x: -0.7, z: -10.3, turn: PI / 2, do: 'behind', look: 'child' },
    },
    { score: 'day', hold: { whistle: 'coat' } },
    ['coat', 'child'],
  );
  await tell(
    'A year later. Rain on the roof. It is ten past four, and the last name on the list is standing in the door, in the wrong shoes.',
  );
  await say('coat', 'Where is your racket?', 'coat');
  await say('child', 'I do not have one.', 'child');
  await tell('You go to the box.', 'coat');
  move('coat', { do: 'give', racket: true });
  ui.hush();
  await rest(900);
  await say('coat', "It's old. So am I. It works.", 'coat');
  ui.hush();
  await rest(1600);
  like('noor', 4);
}
async function pen() {
  await tell('You write one word. It is quickly done.', 'coat');
  await paper(
    [
      { text: 'Noor. Your grandfather. Come now. 7.38.', hand: 'sen' },
      { text: 'After.', hand: 'sen' },
    ],
    { kind: 'note' },
  );
  await tell('It goes into your left pocket.', 'coat');
  await open(
    'hall',
    {
      noor: { x: -0.6, z: 2.6, turn: -2.35, do: 'hold', racket: true, look: 'coat' },
      finn: { x: 0.6, z: -2.6, turn: -0.35, do: 'worn', racket: true, look: 'noor' },
      coat: { x: -3.3, z: -0.6, turn: 0.6, do: 'behind', look: 'noor' },
    },
    { crowd: 0.55, score: null },
    [-3.9, 1.9, 6.4, -0.4, 1, 0, 42],
  );
  await say('noor', 'What?', 'noor');
  ui.hush();
  await rest(900);
  await tell('You look her in the eye. Rule one.', 'coat', { near: 0.85 });
  await say('coat', 'Nothing. Elbow.', 'coat');
  await tell(
    'You watch the last points. She has never played like this. Nobody in this hall has, for thirty-three years. Ten-nine. In the middle of the last rally she laughs, once, and looks over at you.',
    'noor',
  );
  sfx.crowd?.('won', 0.8, true);
  await tell('Eleven-nine.', LONG);
  await open(
    'hall',
    {
      noor: { x: 0, z: -9.3, turn: -0.5, do: 'cheer', racket: true, look: [-5.3, 1.4, -4] },
      coat: { x: 1.7, z: -10.6, turn: -0.9, do: 'behind', look: 'noor' },
      hill: { x: -1.8, z: -10.6, turn: 0.9, do: 'talk', look: 'noor' },
    },
    { crowd: 0.55, score: null },
    SIDE,
  );
  await tell(
    'They lift her up. There is a cup, and a photo, and then another photo, because somebody had his eyes shut. She looks at the door the whole time.',
  );
  await tell('Then it is after.', 'coat');
  await open(
    'hall',
    {
      noor: { x: 0.6, z: -9.6, turn: -PI / 2, do: 'study', look: [0.2, 1, -9.6] },
      coat: { x: -0.7, z: -9.6, turn: PI / 2, do: 'behind', look: 'noor' },
    },
    { crowd: 0.2, score: null, hold: { paper: 'noor' } },
    ['coat', 'noor'],
  );
  await tell(
    'She reads the paper. She reads the second word. She looks at the clock over the door, and you can see her do the sum.',
    'noor',
  );
  await open(
    'hospital',
    {
      coat: { ...spot('hospital', 'left'), do: 'head', look: [0, 0.3, -0.6] },
      dad: { ...spot('hospital', 'right'), do: 'lap', look: 'coat' },
    },
    { night: true, score: null },
    CAM.hospital.wide,
  );
  await tell('You drive fast. It is twenty minutes. It is always twenty minutes.');
  await tell(
    'Before she goes in she turns round, and lays the old racket on the floor in front of your feet. She does it carefully.',
    'coat',
  );
  await say(
    'dad',
    'A young man at a door told me once: she knows, she will come out after. I was twenty-four. I believed him for an hour and a half.',
    'dad',
  );
  await say(
    'dad',
    'Then I went in, and asked your mother why she was still there. In these shoes. I have made a joke out of it. What else can you make out of it?',
    'dad',
  );
  clue('driver', 'He told you in a corridor, when it did not help any more.');
  await say('dad', 'You were at the telephone, they said.', 'dad');
  await tell('He is not asking. He goes and gets you a coffee.', 'dad');
  await open(
    'office',
    { coat: { ...spot('office', 'desk'), do: 'study', look: [0.2, 0.85, -0.4] } },
    { night: true, score: null, hold: { paper: 'coat' } },
    CAM.office.wide,
  );
  await tell(
    'Much later you are in the office. You take the old paper out of your wallet, the one with the two hands on it, and lay yours next to it.',
  );
  await paper(
    [
      { text: 'Lena. Your mother. Come now. 8.10.', hand: 'ruth' },
      { text: 'After.', hand: 'marco' },
      { text: 'Noor. Your grandfather. Come now. 7.38.', hand: 'sen' },
      { text: 'After.', hand: 'sen' },
    ],
    { kind: 'note' },
  );
  await tell(
    'You had always thought that it was a cold hand, the one that had written that. It was only a quick one. You have the handwriting now.',
    'coat',
  );
  sound.clunk();
  ui.hush();
  await rest(1500);
  note('The pen', 'Noor won the final, eleven-nine. You gave her the paper afterwards.');
}
