// The beginning: a final, long ago, and a washing line. Two minutes, two points, and nothing is explained.
import { w, say, tell, open, lena, shoes, rest, sound, ui, PI } from './kit.js';
import { spot, CAM } from './places.names.js';
const NIGHT = { night: true, kind: 'national', crowd: 0.95, bare: true, score: null, bw: true };
async function final() {
  await ui.curtain(true);
  ui.showWeek(false);
  await ui.card(
    '<p class="kicker">The National Hall. A Sunday in March.</p><h1 style="font-size:clamp(1.7rem,8vh,3rem)">Eight nine</h1><div class="line"></div><p>The third game of the final. You are Lena Ito, you are twenty-two, and you serve.</p>',
  );
  // One point, and it comes to nine all: that is what everybody remembers. If it goes wrong, it did not count
  for (let i = 0; i < 4; i++) {
    const r = await lena({ from: [8, 9], to: 11, one: true, said: { mine: [], theirs: [] } });
    if (r.score[0] === 9) break;
    if (i === 3)
      await ui.card('<p>You serve. Rossi leaves it. He is quite sure that it is out.</p><p>It is on the line.</p>');
    else
      await ui.card(
        [
          '<p>Rossi has put his arms up. The umpire has not.</p><p>"Let. There was a shuttle on the court. Play it again."</p>',
          '<p>The line judge looks at the floor, and then at the umpire. Then she shakes her head.</p><p>"Let. Again."</p>',
          '<p>He was over the net with his racket. He knows it. He is already walking back.</p><p>"Fault. Eight nine. Play."</p>',
        ][i],
      );
  }
  sound.heart(5, 0.8);
  await ui.card('<h1 style="font-size:clamp(2.2rem,12vh,4.4rem)">9 : 9</h1>');
  await shoes('lena');
  await open(
    'hall',
    {
      shoes: { x: 0.62, z: -9.6, turn: -1.3, do: 'worn', look: 'lena' },
      lena: { x: -0.35, z: -9.6, turn: 1.3, do: 'hold', racket: true, look: 'shoes' },
      young: { x: -2.6, z: -11.4, turn: 0.9, do: 'hips', look: 'lena' },
    },
    NIGHT,
    ['shoes', 'lena'],
  );
  await tell(
    'A man in work shoes. He is out of breath. He has a cap in his hand, and he has never been in a place like this before.',
    [-0.5, 1.5, -6.5, 0.35, 0.95, -9.6, 38],
  );
  await tell('He says something. You can see it. In here nobody can hear it.', 'lena');
  await rest(900);
  sound.snap();
  await open(
    'hall',
    {
      lena: { x: -0.35, z: -9.6, turn: 1.3, do: 'idle', look: 'shoes' },
      shoes: { x: 0.62, z: -9.6, turn: -1.3, do: 'idle', look: 'lena' },
      young: { x: -2.6, z: -11.4, turn: 0.9, do: 'hips', look: 'lena' },
    },
    { ...NIGHT, hold: { offered: [-0.5, 0.03, -8.9, 0.9, 1.57] } },
    [0.5, 1.6, -7, -0.4, 0.35, -9.2, 40],
  );
  await tell('Your racket lies on the floor. You do not remember letting go of it.');
  await say('young', 'Lena.', 'young');
  await open(
    'hall',
    {
      lena: { x: 0.3, z: -7.4, turn: 0.15, do: 'idle', look: [0.6, 1.5, 0] },
      young: { x: -0.9, z: -11.2, turn: 0.45, do: 'hips', look: 'lena' },
    },
    NIGHT,
    [0.5, 1.45, -4.6, 0, 1.2, -9, 38],
  );
  await say('young', 'Lena! It is nine all!', 'young');
  await tell('Four thousand people watch you walk. It is a long way to a door, when it is quiet.', 'lena');
  sound.door();
  await ui.curtain(true);
  ui.hush();
  await rest(1200);
}
async function yard() {
  await ui.card('<h1 style="font-size:clamp(1.9rem,9vh,3.4rem)">Eighteen years later</h1><div class="line"></div>');
  const two = {
    little: spot('yard', 'little', { do: 'hold', racket: true, look: 'dadyard' }),
    dadyard: spot('yard', 'dad', { do: 'hold', racket: true, look: 'little' }),
  };
  await open('yard', two, { score: 'dawn' }, CAM.yard.wide);
  await tell('The net is a washing line. The line is wherever Dad says it is.', CAM.yard.wide);
  await say('dadyard', 'Nine all! The whole stadium is on its feet!', CAM.yard.dad);
  await say('little', 'It is only Mrs. Pell, and she is watering.', CAM.yard.little);
  await say('dadyard', 'Mrs. Pell is on her feet.~', CAM.yard.dad);
  await tell(
    'You throw it up and hit it. It goes into the pillowcases. It always goes into the pillowcases.',
    CAM.yard.little,
  );
  await open(
    'yard',
    { ...two, mumthen: spot('yard', 'window', { do: 'idle', look: 'little' }) },
    { score: 'dawn' },
    CAM.yard.window,
  );
  await say('mumthen', 'Elbow.', 'mumthen');
  await tell(
    'She has not raised her voice. She has a plate in her hand. She does not look as if she had said anything.',
    [0.9, 1.5, -0.9, 1.98, 1.36, -2.8, 34],
  );
  await tell('You lift your elbow. You hit it again.', CAM.yard.little);
  sound.sting('pick', 2);
  await tell('It goes over the line, and over Dad, and over the hedge.', CAM.yard.dad);
  await say('dadyard', 'How did you know that?', CAM.yard.dad);
  sound.door();
  await open('yard', two, { closed: true, score: null }, CAM.yard.window);
  await tell('The window is shut.', CAM.yard.window);
  await say('little', 'Dad? What is wrong with my elbow?', CAM.yard.little);
  await say('dadyard', 'Nothing. Not any more.', CAM.yard.dad);
  await rest(900);
}
export default {
  n: 0,
  name: 'The beginning',
  age: 0,
  line: '',
  begin() {},
  weeks: [
    {
      name: 'Nine all',
      days: [
        ['The final', final],
        ['The washing line', yard],
      ],
      next: () => '',
    },
  ],
  people: () => [],
  book: () => ({ line: '', rows: [] }),
  pretend() {},
};
