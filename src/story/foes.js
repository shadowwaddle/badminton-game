// Who you can meet, how strong they are and what they say on court. s: 1 to 9.5. Sen starts at 1.6.
import { LEVELS } from '../ai.js';
const all = (n, more = {}) =>
  Object.fromEntries(
    ['speed', 'footwork', 'jump', 'smash', 'control', 'timing', 'stamina'].map(k => [
      k,
      Math.max(1, Math.min(10, n + (more[k] ?? 0))),
    ]),
  );
export const mind = (a, b, k) =>
  Object.fromEntries(Object.keys(LEVELS[a]).map(i => [i, LEVELS[a][i] + (LEVELS[b][i] - LEVELS[a][i]) * k]));
const STEPS = [
  [1, 'Beginner'],
  [3.1, 'Club'],
  [5.4, 'County'],
  [7, 'Elite'],
];
export function mindOf(s) {
  for (let i = 1; i < STEPS.length; i++)
    if (s <= STEPS[i][0])
      return mind(STEPS[i - 1][1], STEPS[i][1], Math.max(0, (s - STEPS[i - 1][0]) / (STEPS[i][0] - STEPS[i - 1][0])));
  return { ...LEVELS.Elite };
}
export const start = all(1.6, { stamina: 1.4, control: 0.8, jump: -0.6, smash: -0.6 }); // Sen on his first day
// What he can do on his first day: go round the head. A high backhand is only a drop until somebody shows him more.
export const KNOWS = ['round'];
export const FOES = {
  nico: {
    full: 'Nico Vale',
    s: 7,
    moves: ['jump', 'round', 'load', 'hold', 'backhand'],
    mine: ['Late.', 'Watch me, not the shuttle.', 'Same corner. Same mistake.', 'You are thinking.', 'Too short.'],
    theirs: ['Hm.', 'Where did you learn that?', 'Again. Do that again.', 'Fine.', 'Do not smile.'],
  },
  priya: {
    full: 'Priya Nair',
    s: 4.8,
    has: { speed: 1.5, stamina: 1.8, smash: -1 },
    moves: ['dive', 'jump', 'round', 'backhand'],
    mine: [
      'Too slow!',
      'My cousin is six and she gets those.',
      'Breathe, Sen.',
      'It did not touch the floor. Did it? It did not.',
      'I could do this until breakfast.',
    ],
    theirs: [
      'Hey!',
      'Okay, who are you?',
      'Do it again. Do it again!',
      'That touched the floor. I hate that.',
      'I am telling my grandmother about you.',
    ],
  },
  dana: {
    full: 'Dana Reyes',
    s: 4.6,
    has: { control: 1.6, speed: -0.8 },
    wits: 0.45,
    moves: ['jump', 'round', 'hold', 'backhand'],
    who: 'Seventeen. She looks at you as if you were an exam she has already passed.',
    mine: ['You always go there when you are tired.', 'Left. I knew it.', 'Think.', 'You showed me that one already.'],
    theirs: ['Good. That was new.', 'Hm. Write that down.', 'You changed it. Good.', 'I did not see that.'],
  },
  milo: {
    full: 'Milo Baptiste',
    s: 4.4,
    has: { smash: 1.5, jump: 1.8, control: -0.8 },
    attack: 0.25,
    moves: ['jump', 'load'],
    who: 'He jumps for everything, also when he does not have to.',
    mine: ['BOOM.', 'Did you feel the wind?', 'From the ceiling!', 'I should charge for tickets.'],
    theirs: ['Okay, that was rude.', 'I was still in the air!', 'Nobody saw that. Good.', 'Low. He goes LOW.'],
  },
  greta: {
    full: 'Greta Holm',
    s: 4.2,
    has: { stamina: 2.5, control: 1, smash: -1.8 },
    attack: -0.35,
    moves: ['round', 'backhand'],
    who: 'She never attacks. She just does not stop.',
    mine: ['I have time.', 'One more.', 'And one more.', 'My bus is at nine.'],
    theirs: ['Oh.', 'That is not nice.', 'I had that.', 'You are in a hurry.'],
  },
  arjun: {
    full: 'Arjun Mehta',
    s: 4.1,
    has: { control: 1.2, stamina: -0.8 },
    holds: 0.6,
    moves: ['jump', 'hold'],
    who: 'Every shot of his looks like a different one.',
    mine: ['It was behind you.', 'Magic.', 'Look here. No, there.', 'You bought it!'],
    theirs: ['You were not supposed to see that.', 'Who told you?', 'I need new tricks.', 'Boo.'],
  },
  zofia: {
    full: 'Zofia Kowal',
    s: 3.9,
    has: { speed: 1.4, timing: -0.6 },
    moves: ['jump', 'dive'],
    who: 'Fast, cross, and never sorry.',
    mine: ['Move.', 'Ha.', 'That was mine.', 'Cry about it.'],
    theirs: ['OUT. No. Ugh.', 'Lucky frame.', 'Again. NOW.', 'I was not ready.'],
  },
  femi: {
    full: 'Femi Adeyemi',
    s: 3.8,
    has: { smash: 1.5 },
    moves: ['jump', 'load'],
    who: 'He hits it very hard, and then he says sorry.',
    mine: [
      'Sorry!',
      'Sorry, bro.',
      'Okay, not sorry.',
      'You keep coming back, though.',
      'That one hurt ME.',
      'Water? No? Okay.',
    ],
    theirs: [
      'Oh, NICE.',
      'Okay. Okay!',
      'Who taught you that?',
      'My mum is watching, bro.',
      'Do that again and I will cry.',
      'Eight is my lucky number, bro.',
    ],
  },
  daniel: {
    full: 'Daniel Kwon',
    s: 3.5,
    has: { timing: 1, jump: -1 },
    moves: ['jump'],
    who: 'He counts every point out loud, also the ones he loses.',
    mine: ['That is one more.', 'I calculated that.', 'Statistically, you go left.', 'As planned.'],
    theirs: ['Not in the plan.', 'Interesting.', 'Recalculating.', 'That is an outlier.'],
  },
  carmen: {
    full: 'Carmen Ortiz',
    s: 3.2,
    has: { speed: 0.8 },
    moves: ['dive'],
    who: 'Number ten. The last one who plays. She knows exactly how close you are.',
    mine: ['Ten is MINE.', "Go and take somebody else's.", 'No.', 'I have two brothers. I do not lose places.'],
    theirs: ['No no no.', 'That was on the line. Was it? No.', 'Please.', 'Not today.'],
  },
  owen: {
    full: 'Owen Price',
    s: 2.95,
    moves: ['jump'],
    who: 'Nervous. Beatable. Very kind.',
    mine: ['Oh! Was that in?', 'I got one!', 'Sorry.', 'I have been practising.', 'Is it hot in here?'],
    theirs: [
      'Good shot.',
      'Good shot.',
      'I think I should do chess.',
      'Good shot.',
      'How are you so fast?',
      'Good... yes.',
    ],
  },
  aoife: {
    full: 'Aoife Brennan',
    s: 2.7,
    has: { stamina: 1.2 },
    moves: [],
    who: 'She is here because her sister bet that she would give up.',
    mine: ['Still here!', 'Tell my sister.', 'That counts. That counts!', 'Ten dollars, thank you.'],
    theirs: ['Grand. Fine.', 'I felt that.', 'Do not tell my sister.', 'Ah, come on.'],
  },
  declan: {
    full: 'Declan Moss',
    s: 2.3,
    has: { smash: 1 },
    moves: [],
    who: 'He has broken three rackets this year. Not in anger. He just holds them like that.',
    mine: ['I meant that!', 'Did it go in? It went in!', 'Whoa.'],
    theirs: ['My strings!', 'Hang on.', 'This racket is broken. No. It is me.'],
  },
  jo: {
    full: 'Jo',
    s: 1,
    moves: [],
    mine: ['WHAT. Did you see that? Did anyone film that?', 'I am a genius.', 'Bow to me.', 'That was acting.'],
    theirs: [
      'I was filming!',
      'It went through my racket. There is a hole.',
      'That was in my eye.',
      'I am an artist.',
      'Rude.',
    ],
  },
  // from other schools
  hill: {
    full: 'Lukas Weber',
    s: 3.75,
    moves: ['jump', 'round', 'backhand'],
    mine: [
      'Come on!',
      'Yes!',
      'Easy!',
      'Is that all?',
      'Go back to the bench.',
      'You are slowing down.',
      'One more. One more.',
    ],
    theirs: [
      'Out! No? Okay.',
      'Lucky.',
      'How old is that racket?',
      'Who is this kid?',
      'He gets EVERYTHING.',
      'Stop it.',
      'Where is he from?',
    ],
  },
  east: {
    full: 'Kenji Mori',
    s: 4,
    has: { control: 0.6 },
    moves: ['jump', 'round', 'backhand'],
    mine: ['Thank you.', 'Thank you.', 'I am sorry. Thank you.', 'It was close.', 'Please continue.'],
    theirs: [
      'Oh, well played.',
      'Truly, well played.',
      'I will think about that tonight.',
      'Beautiful.',
      'You are very annoying. I mean that well.',
    ],
  },
  salt: {
    full: 'Ingrid Dahl',
    s: 4.1,
    has: { control: 1, speed: 0.3 },
    moves: ['jump', 'round', 'backhand'],
    mine: [
      'Left.',
      'And left.',
      'Left again.',
      'It is nothing personal.',
      'We have a film of you.',
      'Eleven minutes of it.',
      'Left.',
    ],
    theirs: [
      'Since when?',
      'That was not in the film.',
      'Who showed you that?',
      'Hm.',
      'Fine. Then right.',
      'Who ARE you?',
    ],
  },
  mei: {
    full: 'Mei Lin Zhou',
    s: 7.3,
    has: { control: 0.8 },
    wits: 0.6,
    moves: ['jump', 'round', 'load', 'hold', 'dive', 'rush', 'backhand'],
    mine: ['Predictable.', 'Next.', 'You had time. Use it.', 'No.', 'Your feet told me.'],
    theirs: ['Oh?', 'Better.', 'So it is true.', 'Again, please.', 'Who coaches you?'],
  },
};
// Later on: the same people, older, and new ones. Each chapter has a list of its own; what it does not say stays as it was.
const FIRST = structuredClone(FOES);
export const LATER = {}; // chapter: { id: {...} }, filled by foes2.js to foes5.js
let chapter = 1;
export function aged(ch) {
  chapter = ch;
  for (const id of Object.keys(FOES)) delete FOES[id];
  Object.assign(FOES, structuredClone(FIRST));
  for (let n = 2; n <= ch; n++) for (const [id, f] of Object.entries(LATER[n] ?? {})) FOES[id] = { ...FOES[id], ...f };
}
// heat: how much the world has begun to take you seriously. Win and it goes up: they have watched you, and they have prepared.
export function foe(id, { heat = 0, soft = 0, easy = false, corner = 0 } = {}) {
  if (id === 'jo') heat = 0; // nothing will ever make Jo better at this
  const f = FOES[id],
    s = Math.max(1, Math.min(10, f.s + heat * (heat > 0 ? 0.2 : chapter > 4 ? 0.65 : 0.35) - soft));
  const level = mindOf(s);
  if (f.attack) level.attack = Math.max(0.1, Math.min(1, level.attack + f.attack));
  if (f.holds) level.holds = f.holds;
  level.wits = Math.max(0, Math.min(1, (f.wits ?? 0) + heat * 0.15));
  level.corner = easy ? corner / 2 : corner; // how often they play to the one place where it hurts
  if (!easy) return { id, s, stats: all(s, f.has), level, moves: f.moves, knack: f.knack };
  return {
    id,
    s: s * 0.4,
    stats: all(s * 0.5, f.has),
    level: { ...mind('Beginner', 'Club', id === 'nico' || id === 'mei' ? 0.6 : 0.2), wits: 0, corner: corner / 2 },
    moves: [],
  };
}
// Monday: n games into the afternoon he tires, a little, and would never say so.
export function duelist(n, easy) {
  if (easy)
    return { id: 'nico', s: 2.6, stats: all(3.3), level: { ...mind('Beginner', 'Club', 0.75), wits: 0 }, moves: [] };
  return {
    id: 'nico',
    s: Math.max(4.2, 7 - n * 0.42),
    stats: all(Math.max(4.2, 7 - n * 0.42)),
    level: mind('Club', 'Elite', Math.max(0.35, 1 - n * 0.1)),
    moves: ['jump', 'round', 'load', 'backhand'],
  };
}
