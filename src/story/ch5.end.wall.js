// After every ending: the wall, Jo's film, and, if everything is mended, two points that were never played.
import { w, say, tell, open, day, move, ui, sound, pick, rest, lena, rule4, reel, PI } from './kit.js';
import { spot, CAM } from './places.names.js';
import { note, did, knows } from './year.js';
import { F, jo, mended } from './ch5.end.who.js';
const HERS = 'BAD NEWS WAITS UNTIL THE LAST POINT.';
const WALL = [0.3, 2.1, -8.2, 0.1, 2.4, -12.4, 34],
  AT = { x: 0.9, z: -11.2 };
const small = () => ['lost', 'pen'].includes(F().end);
const me = () => 'coat';

export async function wall() {
  const { end } = F(),
    I = me();
  await day(
    small() ? 4 : 1,
    'After',
    {
      row: 'It is summer. The school is painting the old hall, and somebody has asked what to do about the wall.',
      walk: 'The funeral of Coach Okafor. Thirty-three years of teams have come. They stood in the rain in rows, and nobody had told them to, but it was the order of the ladder.',
      late: 'The funeral of Coach Okafor. Thirty-three years of teams have come. They stood in the rain in rows, and nobody had told them to, but it was the order of the ladder.',
      gold: 'They want to call the old hall after you. There is a letter from the school. Would you be so kind as to write something on the wall?',
      lost: 'It is the end of the year. The children have gone home. You have borrowed a ladder.',
      pen: 'It is the end of the year. Noor has not come back to practice. You have borrowed a ladder.',
    }[end] ?? 'The year is over.',
  );
  const by = {
    row: ['coach', { x: -1.5, z: -10.3, turn: 1.9, do: 'behind', look: I }],
    walk: ['mum', { x: -1.2, z: -10.4, turn: 1.9, do: 'pockets', look: I }],
    late: ['nico', { x: -1.2, z: -10.4, turn: 1.9, do: 'hold', away: true, look: I }],
    lost: ['noor', { x: -1.2, z: -10.4, turn: 1.9, do: 'hips', look: I }],
  }[end];
  await rule4(); // the white patch
  await open(
    'hall',
    { [I]: { ...AT, turn: -2.6, do: 'post', look: [0, 1.7, -12.3] }, ...(by && { [by[0]]: by[1] }) },
    {
      night: true,
      lamp: { x: 0.4, z: -10.6, r: 5.5, dark: 0.96, at: -10 },
      score: 'night',
      hold: { brush: I, ...(end === 'walk' && { photo: 'mum' }) },
    },
    WALL,
  );
  await tell('The old hall, at night. Three rules in black. A white patch. A pot of black paint.');
  await tell(
    w.brush5
      ? 'You have the brush that she gave you, as hard as wood. It has been in turpentine since Tuesday, and it has begun to remember.'
      : 'The brush was in the store room. It is still stiff at the edges, from the white.',
    I,
  );
  if (end === 'row') await say('coach', 'What are you waiting for? Paint does not get any better.', 'coach');
  if (end === 'late') await say('nico', 'I do not want to choose it. I only want to hold the pot.', 'nico');
  if (end === 'lost') await say('noor', 'So it was never damp.', 'noor');
  const rule = await pick(
    [
      [
        'NOW, NOT AFTER.',
        jo() ? 'It stood on the back of a hand first, in pen.' : 'You were told so often enough.',
        'NOW, NOT AFTER.',
      ],
      ['GO WHEN THEY CALL.', 'It would have been enough. For all of you.', 'GO WHEN THEY CALL.'],
      ['WIN FIRST.', end === 'gold' ? 'It is what you did.' : 'It is what everybody has always meant.', 'WIN FIRST.'],
      ['(Scrape off the white paint.)', 'Leave hers, where everybody can see what it did.', HERS],
    ],
    WALL,
  );
  F().rule = rule;
  ui.hush();
  await rule4(rule);
  await rest(900);
  if (rule === HERS) {
    if (end === 'row')
      (await say('coach', 'That was mine.', 'coach'),
        await say(I, 'Yes, Coach.', I),
        await say('coach', 'It is a very tidy piece of writing.', 'coach'),
        await tell(
          'She looks at it until the lamp hums. "Leave it there," she says. "Somebody ought to be afraid of it."',
          'coach',
        ));
    else
      await tell(
        'Under the white it is still quite black. You put the scraper away. Somebody will ask about it on their first day. This time somebody will answer.',
        I,
      );
  } else if (rule === 'WIN FIRST.')
    await tell(
      end === 'gold'
        ? 'You step back. It is a good, clear hand. There is only one rule on this wall that you have never broken, and you have just written it.'
        : end === 'row'
          ? 'Coach reads it. "First," she says. "And second?" She waits for the answer, with her head on one side.'
          : 'You step back. It fits in between the others as if the place had been kept free for it.',
      I,
    );
  else if (rule === 'NOW, NOT AFTER.')
    await tell(
      end === 'row'
        ? 'Coach reads it aloud, one word with each nod. "The second N is crooked," she says. "But I would have run for that one."'
        : end === 'gold'
          ? 'You step back. The second N is crooked. It is good advice. You wish that somebody had given it to somebody.'
          : 'You step back. The second N is crooked. It looks as if it had been written by somebody who had to go.',
      I,
    );
  else
    await tell(
      end === 'row'
        ? 'Coach reads it. "That is not about badminton," she says. Then she says, "No. Mine was not either."'
        : end === 'gold'
          ? 'You step back. In your pocket is the key of a taxi that you have never given back.'
          : 'You step back. It is not about badminton. The old one was not either.',
      I,
    );
  if (end === 'walk')
    await tell(
      'Mum has brought the photo. The one that was missing. She hangs it up in the cupboard herself, where the wood is still clean.',
      'mum',
    );
  if (end === 'late')
    await tell(
      `Nico puts the lid on the pot. He presses it down all the way round, with his thumb. On the bench behind him lies a gold medal. ${w.truth['5even'] === 'now' ? 'Somebody at the home has found it under a chair, and posted it.' : 'It has been in your coat since that morning.'} Neither of you takes it home.`,
      'nico',
    );
  if (end === 'pen')
    await tell('The old racket lies on the desk in the office. You have written on the tag: lost property.', I);
  note('The wall', `4. ${rule}`);
  await film();
}
// Jo's film: not the one for two thousand people. reel() shows it: rallies that were really played.
async function film() {
  const I = me(),
    begins = did('film')
      ? 'It begins with a light that slides along a wall, and with a boy in a bathrobe who is dying of honour.'
      : 'It begins with a boy who is late, from behind, in the rain, in the wrong shoes.';
  const back = () =>
    jo()
      ? open(
          'hall',
          {
            jo: { x: 0.75, z: -9.4, turn: -1.4, do: 'lamp', look: I },
            [I]: { x: -0.7, z: -9.6, turn: 1.4, do: 'pockets', look: 'jo' },
          },
          { night: true, hold: { lamp: 'jo' }, lamp: { x: 0, z: -9, r: 6, dark: 0.95 }, score: 'warm' },
          [I, 'jo'],
        )
      : open(
          'office',
          { [I]: { ...spot('office', 'me'), turn: 1.9, do: 'study', look: [0.3, 1, -0.7] } },
          { night: true, score: null, hold: { paper: I } },
          CAM.office.wide,
        );
  if (jo()) {
    await back();
    await say(
      'jo',
      'The other one was for two thousand people. This is the rest of it. It took me eight years, and it is for you. Sit down. No, not there. That is the good chair, and it is mine.',
      'jo',
    );
    await tell('She has hung a bed sheet over the scoreboard. She puts out the lamp.', 'jo');
  } else {
    await back();
    await tell(
      F().jo === 'same'
        ? 'There is a parcel on the desk. A film, and a card. "You said that I should go on filming. So I did. J."'
        : 'There is a parcel on the desk, without a letter. On the film it says, in handwriting that you would know anywhere: FOR SEN. NOT FINISHED.',
    );
    await tell("Coach's old television takes a minute to get warm.", [-0.2, 1.45, 1.35, -0.6, 1.35, -0.5, 34]);
  }
  await tell(begins, null);
  await reel();
  await back();
  if (jo())
    await tell(
      mended()
        ? 'When the lamp goes on again, Jo is not looking at the sheet. She has been looking at you. "It has no end," she says. "I have left some space."'
        : 'When the lamp goes on again, Jo is not looking at the sheet. She has been looking at you.',
      'jo',
    );
  else if (F().jo === 'same')
    await tell(
      'The last picture is from the snow. You are nineteen. "Say that once more," says a voice behind the camera. "You did right," you say. She holds on to your face until the film runs out.',
      I,
    );
  else
    await tell(
      'And then the snow, and a boy of nineteen who is very sure of himself. "Turn it off," he says. The red light goes out. The rest of the film is black. She has left it as long as it would have been.',
      I,
    );
}

// ---- from nine all
export async function nineall() {
  if (!mended()) return;
  const { end } = F(),
    alive = end === 'row',
    years = small() ? 'thirty-four' : 'thirty-three',
    racket = w.noor5 || small();
  const chair = alive ? { coach: { x: -4.62, y: 1.05, z: 0, turn: PI / 2, sit: true, do: 'lap', look: 'mum' } } : {},
    UP = [-1.5, 1.9, 2.6, -4.62, 2.05, 0, 34],
    NEAR = [0.3, 1.8, 7.6, 0.2, 1, 0.6, 42];
  await day(small() ? 5 : 2, 'An evening in June', 'Somebody has left the lamps on in the old hall. All of them.');
  await open(
    'hall',
    {
      mum: { x: -0.7, z: -9.4, turn: 0.5, do: 'hold', racket: true, look: [0.2, 0.3, -5] },
      sen: { x: 0.8, z: -10, turn: -0.9, do: 'hold', racket: true, look: 'mum' },
      jo: { x: 2, z: -9.3, turn: -1.4, do: 'hold', racket: true, look: 'mum' },
    },
    { score: 'warm', hold: { box: [-1.3, 0.2, -9.9] } },
    ['mum', 'sen'],
    { side: -1 },
  );
  await tell(
    'Mum has brought the box from under the bed. She has put on the shoes. They are white, with a blue line, and they still have the dust of another hall in them.',
    'mum',
  );
  await tell(
    `She has her own racket. ${racket ? "Noor has lent it to her, until ten o'clock." : 'Rin has brought it. There is a thin line round the handle.'} There is an M on it. Next to it, where somebody once scratched something out, there is an L.`,
    'mum',
  );
  await tell(
    `She stands at the edge of the court with her toes just behind the line. The line is four centimetres wide. It has taken her ${years} years.`,
    'mum',
  );
  await say('sen', 'You do not have to.', 'sen');
  await say('mum', 'I know what I have to.', 'mum');
  await tell('She steps over it.', 'mum');
  await open(
    'hall',
    {
      mum: { x: -0.7, z: 3.2, turn: 1.75, do: 'hold', racket: true, look: 'nico' },
      nico: { x: 2.7, z: 4.6, turn: -2.2, do: 'hold', racket: true, look: [0.7, 0.5, 2.6] },
      ...chair,
    },
    { score: 'warm' },
    NEAR,
  );
  if (alive)
    await tell(
      "Coach is sitting in the umpire's chair. She has no idea what year it is. The nurse says that none of this makes any sense, medically.~",
      UP,
    );
  await tell('On the court there is a place beside Mum. It has been empty for as long as she has been away.', NEAR);
  await tell('Nico looks at it for a while.', 'nico');
  move('nico', { x: 0.7, z: 2.6, turn: PI, look: [0.6, 1.4, -4] });
  move('mum', { turn: 2.5 });
  await tell('Then he goes, and stands in it.', NEAR);
  await tell('She looks at his back. She looks at it for a second too long.', 'mum');
  await say('nico', 'Ready, Mrs Arai.', 'nico');
  await say('mum', 'Lena.', 'mum');
  await open(
    'hall',
    {
      sen: { x: -0.7, z: -3, turn: 0.9, do: 'hold', racket: true, look: 'jo' },
      jo: { x: 0.8, z: -3.4, turn: -1.1, do: 'talk', racket: true, look: 'sen' },
      mum: { x: -0.7, z: 3.2, turn: PI, do: 'hold', racket: true, look: 'sen' },
      nico: { x: 0.8, z: 2.6, turn: PI, do: 'hold', racket: true, look: 'jo' },
      ...chair,
    },
    { score: null },
    ['sen', 'jo'],
  );
  await say(
    'jo',
    'I would like it to be written down somewhere that I am terrible at this. I have only ever watched.',
    'jo',
  );
  await say('sen', 'Hit it back. That is all.', 'sen');
  await say('jo', 'That is all, he says.', 'jo');
  if (alive) {
    await tell('It goes quiet. Even the lamps.', UP);
    await say('coach', 'Nine all.', 'coach');
    await say('coach', 'Lena to serve.', 'coach');
    await tell('Clear as a bell.', 'mum');
  } else {
    sound.clunk();
    await tell(
      'Behind you, by itself, the old scoreboard comes on. It hums. Nobody has touched it for years.',
      [0, 1.9, -4, 0, 2.2, -12, 40],
    );
    await tell('Nine all.', 'mum');
    await say('mum', 'Yes, Coach.', 'mum');
  }
  ui.hush();
  await rest(900);
  const r = await lena({
    from: [9, 9],
    to: 11,
    foe: 'sen',
    partner: 'nico',
    other: 'jo',
    colour: true,
    said: {
      mine: ['Elbow, Mum.', 'Sorry. Not sorry.', 'That was Jo. I do not know how that was Jo.'],
      theirs: ['Where have you been keeping that?', 'I saw it. I saw it, and I went the other way.', 'Yes. All right.'],
    },
    eye: ([a, b]) =>
      a === 10 && b === 9
        ? ['jo', 'I was WATCHING! Everybody was watching her!']
        : b === 10 && a === 9
          ? ['nico', 'My mistake. I was thinking.']
          : a === 10 && b === 10
            ? ['nico', 'Yours.']
            : null,
  });
  await open(
    'hall',
    {
      mum: { x: -0.4, z: 1.5, turn: 2.9, do: 'worn', racket: true, look: [-0.2, 0.2, -1.6] },
      nico: { x: 0.9, z: 2.3, turn: -2.2, do: 'worn', racket: true, look: 'mum' },
      sen: { x: -0.5, z: -1.6, turn: 0.1, do: 'worn', racket: true, look: 'mum' },
      jo: { x: 1.1, z: -2.6, turn: -0.4, do: 'tired', racket: true, look: 'mum' },
      ...chair,
    },
    { score: null },
    [2.9, 1.7, 5.2, -0.2, 1, 0.2, 42],
  );
  await tell(
    r.won
      ? 'The last one comes down between you and Jo. Neither of you has moved.'
      : 'The last one goes past her, by a hand. She turns round, and looks at the place where it has landed, as if it were a nice place.',
  );
  await tell('That is all. Two points. It took less than a minute.', 'mum');
  await tell('She stands at the net and gets her breath back, and looks at the edge of the court.', 'mum');
  ui.hush();
  await rest(1100);
  sound.shoes(5);
  await open(
    'hall',
    {
      dad: { x: 3.6, z: 1.6, turn: -1.5, do: 'hips', look: 'mum' },
      mum: { x: -0.2, z: 1.3, turn: 1.3, do: 'worn', racket: true, look: 'dad' },
      nico: { x: -1, z: 2.5, turn: 1.6, do: 'worn', racket: true, look: 'dad' },
      sen: { x: -0.7, z: -1.5, turn: 0.5, do: 'worn', racket: true, look: 'mum' },
      ...chair,
    },
    { score: null },
    [0.6, 1.3, 5.5, 2.2, 0.75, 1.5, 42],
  );
  await tell('Brown shoes. They stop exactly in front of the line. He does not step over it.');
  await say('dad', "Why are you still here? It is ten o'clock. The food is cold.", 'dad');
  ui.hush();
  await rest(1400);
  await tell('And she laughs.', 'mum');
  await tell('It begins somewhere in the shoes. She has to hold on to the net.', 'mum', { near: 0.85 });
  sound.tune(2, 0.17, 1.3);
  await tell(
    knows('proof')
      ? 'You know that laugh. You have heard it once before, in black and white.'
      : 'You have never heard it before. You would have known it anywhere.',
    'sen',
    { near: 0.9 },
  );
  ui.hush();
  await rest(2600);
  await ui.curtain(true);
  note('From nine all', 'Two points that had never been played. And she laughed.');
}
