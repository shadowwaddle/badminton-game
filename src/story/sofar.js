// What has happened up to here, in plain words: at the beginning of a chapter, and for whoever has been away for a while.
import { w } from './kit.js';
import { peace, mum, jo, out } from './ch5.end.who.js';
const FAR = {
  1: () => [
    'Long ago somebody walked off the court in the last game of the national final, at nine all. Nobody has said why.',
    'You are Sen Arai, fourteen, and new at Riverside High.',
  ],
  2: () => [
    'Coach Okafor gave you an old wooden racket. There is an M cut into it. The letter beside the M has been scratched out.',
    'Your mother never comes into the hall. She waits outside, in the car. Once, for four points, she stood in the door.',
    'One night Coach looked at you and said "Lena". That is your mother\'s name. Coach has begun to forget things.',
    'Nico Vale is the best player here. His father, Marco, was once the best in the country.',
  ],
  3: () => [
    'Your mother played in the national final, with Marco Vale as her partner. At nine all she walked off the court. He tells everybody that she choked.',
    'Her own mother died on that day. Coach knew something about it, and has never said what.',
    'Priya cannot play any more, because of her knee. Jo is making a film about you.',
    'Coach lives in a home now. On some days she knows who you are.',
  ],
  4: () => [
    'The old racket broke in your last match. In its handle was a note to your mother, from Coach: "Your mother. Come now. 8.10." Somebody else had written under it: "After."',
    'So she played on, and did not know. When she was told, at nine all, she ran. She was twenty minutes too late.',
    w.fate.walked3
      ? 'While you played that match, Coach was clear for one hour, and asked for you. At eight all you walked off the court to hear it. You heard one sentence, and then it was gone.'
      : 'While you played that match, Coach was clear for one hour, and asked for you. You were told after.',
    w.fate.selected
      ? 'You have a place in the national team. It sends you from one small tournament to the next, on slow trains, with an old player called Tomas.'
      : 'You were not chosen for the national team. You play in small halls, for very little money. In May there is one last place.',
  ],
  5: () => [
    'It was Marco Vale who wrote "After" on that note. Ten minutes before the national final he rang you: he was dying, and you were to tell his son after the match.',
    w.fate.ten === 'now'
      ? 'You told Nico at once. He ran, your mother drove him, and he was in time.'
      : `You did not tell Nico at once.${peace() ? ' Later you did, and he has forgiven you.' : ' He has not forgiven you.'}`,
    w.fate.final4 === 'won'
      ? 'You played the final and won it. You are the national champion.'
      : w.fate.final4 === 'lost'
        ? 'You played the final and lost it. Nico is the national champion.'
        : 'You are the national champion, because Nico left to go to his father.',
    w.week > 3 && !out()
      ? `Now it is the Concord Games, the biggest tournament there is. ${jo() ? 'Jo is on your side.' : 'You and Jo hardly speak.'} ${mum() ? 'Your mother has come into a hall again.' : 'Your mother still waits outside.'}`
      : 'Now you play against the best in the world. In the front row there are four seats for your people.',
    w.week > 4 && 'Coach is very weak. The home is in Riverside, two hours by car from the arena.',
  ],
};
export const sofar = () =>
  `<h1>So far</h1><div class="line"></div><ul>${(FAR[w.ch]?.() ?? [])
    .filter(Boolean)
    .map(l => `<li>${l}</li>`)
    .join('')}</ul>`;
