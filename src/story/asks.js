// What you know, you can ask about. One question for each visit; everybody knows something else, and some answers are lies.
import { w, say, tell, pick } from './kit.js';
import { knows, clue, like, once } from './year.js';
const TOPIC = {
  racket: ['The racket', 'An M, and a letter that is gone.'],
  rule: ['The fourth rule', 'The one under the paint.'],
  she: ['The girl who was first', 'Three years, and no name.'],
  photo: ['The missing photo', 'A clean square in a dusty cupboard.'],
  father: ["Nico's father", '"You play like somebody he knew."'],
  slip: ['Coach', 'Is she all right?'],
};
// id: [[who, words], ...], and, if it tells you something new, which clue and how you found it
const SAYS = {
  jo: {
    racket: [
      ['jo', 'M. Mystery. Murder. Mushrooms.'],
      [
        'jo',
        'Whoever scratched the other letter out was not sad. You do not go that deep when you are sad. That is angry.',
      ],
    ],
    rule: [
      ['jo', 'My guess is: four, no phones.'],
      ['jo', 'Did phones exist? How old is Coach?'],
    ],
    she: [['jo', 'A champion with no name. Sen. That is not a question. That is my next film.']],
    photo: [
      ['jo', 'If you hate a photo you throw it away. If you take it down carefully, you are hiding it from somebody.'],
    ],
    father: [['jo', 'He filmed you. On Monday, from the door. I know, because I was filming him.']],
    slip: [
      ['jo', 'She called me June last week. Who is June?'],
      ['jo', 'I said yes. It seemed rude not to.'],
    ],
  },
  priya: {
    racket: [
      [
        'priya',
        'My grandmother has a wooden one. She says they bend before they break, and that people should try it.',
      ],
    ],
    rule: [
      ['priya', 'I asked in my first week. Twenty laps.'],
      ['priya', 'I asked again in my second week. I am quite fit now.'],
    ],
    she: [
      ['priya', 'There is a name in the old score books that somebody inked over. First place, three years running.'],
      ['priya', 'You can feel it with your thumb, but you cannot read it.'],
    ],
    photo: [['priya', 'It was gone before I came. There is still a nail.']],
    father: [
      [
        'priya',
        "He has never said anything to me. I have beaten half the district in front of him. He looks at Nico's feet.",
      ],
    ],
    slip: [
      ['priya', 'She is just tired.'],
      ['priya', 'She is always just tired now.'],
    ],
  },
  coach: {
    racket: [
      ['coach', 'It works.'],
      ['sen', 'But whose...'],
      ['coach', 'It works.'],
    ],
    rule: [['coach', 'Damp.~']],
    she: [
      ['coach', 'Who told you there was a she?'],
      ['coach', 'I talk to the broom. It is a good listener. It does not ask about things.'],
    ],
    photo: [['coach', 'The glass broke.']],
    father: [
      ['coach', 'What did he say? Say it exactly.'],
      ['coach', 'Did he say it in front of the boy?'],
      ['coach', 'Do not repeat it at home.'],
    ],
    slip: [['coach', 'I am seventy-one. I forget where I put my glasses. They are on my face. What is your excuse?']],
  },
  nico: {
    racket: [
      ['nico', 'Why do you play with that?'],
      ['nico', 'My father asked me where you got it. He never asks me anything.'],
    ],
    rule: [['nico', 'Everybody asks. Nobody scrapes.']],
    she: [
      [
        'nico',
        'There is one name that nobody may say at our table. I do not know whose. That is the rule. You find out by saying it.',
      ],
    ],
    photo: [
      ['nico', 'We have the same one. He keeps it in a drawer, face down.'],
      ['sen', 'What is on it?'],
      ['nico', 'I was nine. I got as far as the frame.'],
    ],
    father: [
      ['nico', 'He did not mean it as a compliment.'],
      ['nico', 'I do not think he meant to say it at all.'],
    ],
    slip: [
      ['nico', 'She taught my father. She used to be the best there was.'],
      ['nico', 'Do not tell anyone she is slower. I will know that it was you.'],
    ],
  },
  femi: {
    racket: [['femi', 'Bro. It has killed people. I am sure of it.']],
    rule: [['femi', "I put my ear on it once. Don't laugh. It sounds like a wall."]],
    she: [
      [
        'femi',
        'My auntie came here. She says there was one girl nobody could beat, and then, one day, nobody talked about her. Like that.',
      ],
    ],
    photo: [['femi', 'I thought it was a photo of the cupboard.']],
    father: [['femi', 'That man has never eaten a crisp in his life.']],
    slip: [['femi', 'She gave me my own birthday card twice. It was nice both times.']],
  },
  owen: {
    racket: [['owen', 'My dad did the scores here for years. He would know. He gets sad if I ask, though.']],
    rule: [
      ['owen', "My dad says it was a good rule, until it wasn't."],
      ['owen', 'He would not say more. He went and mowed the lawn. It was dark.'],
    ],
    she: [
      ['owen', 'My dad says she was the best thing he ever saw. He still has a ticket from her last match.'],
      ['sen', 'What happened in it?'],
      ['owen', 'He says that nobody finished it.'],
    ],
    photo: [
      ['owen', 'Two people. A boy and a girl, with a cup. My dad took it.'],
      ['owen', 'I was not supposed to say that.'],
    ],
    father: [['owen', 'My dad does not say hello to him. My dad says hello to everyone. He says hello to dogs.']],
    slip: [['owen', "She called me by my dad's name. For a whole hour. I answered."]],
  },
  dana: {
    racket: [['dana', 'Leave it alone and play with it.']],
    rule: [
      [
        'dana',
        'My sister was in the team when it was still black. She says there was a WAITS in it. She would not tell me the rest.',
      ],
    ],
    she: [['dana', 'You are the fourth person to ask me that. The other three stopped.']],
    photo: [['dana', 'Coach took it down herself. My sister held the ladder.']],
    father: [['dana', 'He was good. Really good. People forget, because he stands there like a coat stand.']],
    slip: [
      [
        'dana',
        'I write the line-ups now. She only reads them out. Nobody is supposed to know that, so now you know how to keep a secret.',
      ],
    ],
  },
};
const TELLS = {
  'owen.photo': ['photo', "Owen's dad took it: a boy and a girl, with a cup."],
  'dana.rule': ['waits', "Dana's sister remembers one word."],
  'owen.she': ['she', "Owen's dad saw her last match. Nobody finished it."],
  'nico.photo': ['photo', "Nico's father keeps the same one face down in a drawer."],
  'jo.slip': ['slip', 'She called Jo by another name.'],
  'nico.she': ['she', "One name may not be said at Nico's table."],
  'femi.she': ['she', "Femi's aunt remembers her."],
};
export const topics = id => Object.keys(TOPIC).filter(t => knows(t) && SAYS[id]?.[t] && !w.asked[`${id}.${t}`]);
// Somebody may start on it without being asked, if you have missed it so far.
export async function hint(id, topic) {
  const key = `${id}.${topic}`;
  w.asked[key] = true;
  for (const [who, text] of SAYS[id][topic]) await say(who, text);
  if (TELLS[key]) clue(...TELLS[key]);
}
export async function curious(id) {
  const t = topics(id).slice(0, 3);
  if (!t.length) return;
  const which = await pick(
    [...t.map(k => [`Ask about: ${TOPIC[k][0]}`, TOPIC[k][1], k]), ['(Say good night.)', null, null]],
    ['sen', id],
  );
  if (which) await hint(id, which);
}
