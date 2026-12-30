// How Sen gets better, and who notices. It happens a little at a time, from what you do on court, whether you win or lose.
// Nobody says it on the day it happens: they say it when it has added up. And nobody ever says it when it is not true.
import { w, say, tell } from './kit.js';
import { once, short } from './year.js';
import { start } from './foes.js';
import { STATS } from '../stats.js';

// ---- what a match was made of. look() is called ten times a second.
export function watcher() {
  const o = { hits: 0, smash: 0, soft: 0, sweet: 0, ran: 0, long: 0, points: 0 };
  let last = null,
    at = null,
    was = null;
  return {
    work: o,
    look(g) {
      const p = g.players[0];
      if (g.last && g.last !== last && g.last.player === 0) {
        o.hits++;
        if (/mash|kill|Push|Drive|drive/.test(g.last.name)) o.smash++;
        if (/et shot|rop/.test(g.last.name)) o.soft++;
        if (g.last.q > 0.9) o.sweet++;
      }
      last = g.last;
      if (g.phase === 'rally')
        (at && (o.ran += Math.min(1.5, Math.hypot(p.x - at[0], p.z - at[1]))),
          (at = [p.x, p.z]),
          (o.long = Math.max(o.long, g.shots)));
      else at = null;
      if (g.phase === 'point' && was !== 'point') o.points++;
      was = g.phase;
    },
  };
}
// So much to learn from one match, shared out by what you did in it: hit hard and your smash grows, run and your feet do, keep it alive and you last longer.
export function shares(o) {
  if (!o || o.hits < 6) return null;
  const of = {
    smash: (1.6 * o.smash) / o.hits,
    control: (1.5 * o.soft) / o.hits,
    timing: (0.7 * o.sweet) / o.hits,
    footwork: Math.min(0.6, o.ran / Math.max(1, o.points) / 40),
    speed: Math.min(0.25, o.ran / Math.max(1, o.points) / 95),
    stamina: Math.min(0.45, o.long / 45),
  };
  const sum = Object.values(of).reduce((a, b) => a + b) || 1;
  return Object.fromEntries(Object.entries(of).map(([k, v]) => [k, v / sum]));
}

// ---- what they say. Four ages: early, on the way, good, and very good.
const age = stat => (w.stats[stat] < 3.6 ? 0 : w.stats[stat] < 5.4 ? 1 : w.stats[stat] < 7.2 ? 2 : 3);
const THEM = {
  speed: [
    'You are quicker than you were. Not quick. Quicker.',
    'I used to have time to look where you were. I do not any more.',
    'I looked for your slow side. Somebody has taken it away.',
    'I have stopped running for some of them. It is quicker to walk to the net and shake your hand.~',
  ],
  footwork: [
    'When I look up, you are standing in the middle. You never used to be.',
    'I could not hear your feet. I always hear your feet.',
    'I sent you to all four corners, and you came back from all four.',
    'I watched your feet for a whole game. I forgot to play.',
  ],
  smash: [
    'Your smash has started to make a noise.',
    'I stepped back for your smash. I did not decide to. My legs did.',
    'My hand still hurts from that last one. I am not complaining. I am complaining.~',
    'You hit it, and I heard it land. There was nothing in between.',
  ],
  control: [
    'You used to give me free points. I miss them.',
    'I keep thinking that yours are going out. They keep landing in.',
    'You are aiming at the line now. I thought it was luck. It is not luck.',
    'There is a coin of floor in every corner, and you own four of them.',
  ],
  timing: [
    'You are not late any more. Not every time.',
    'It sounds different off your racket. Cleaner.',
    'You wait now. I had already gone, and then you hit it.',
    'You looked at me before you hit it. There was enough time for that.',
  ],
  stamina: [
    'You are still standing. I had planned for you not to be.~',
    'I was waiting for you to get tired. Then I got tired.',
    'Do you breathe at all? I have been looking.',
    'Third game, and you look as if somebody has just woken you up.',
  ],
  jump: [
    'You stay up there longer. It is rude.~',
    'I have seen people come down from there more slowly, but they had a rope.~',
  ],
};
const COACH = {
  speed: [
    'You were there before I said it.',
    'I have had to feed you faster. You did not notice. I did.',
    'You get there now. What you do there is another conversation.~',
    'That is as quick as legs go. From here it is eyes.',
  ],
  footwork: [
    'You went back to the middle. I had not told you to.',
    'Your left foot has begun to listen.',
    'I have looked at your feet for an hour, and I have nothing to say.',
    'I taught somebody to move like that, once. It took her years as well.',
  ],
  smash: [
    'That was a smash. The ones before it were opinions.~',
    'People turn round now when you hit it.',
    'It is hard enough. Now use it half as often.',
    'You do not need it, and they know that you have it. That is what it is for.',
  ],
  control: [
    'Fewer of them in the net. I count.',
    'You aimed that. Do not look so surprised.',
    'You put it on the line, and then you put it there again. Good.',
    'You could put that through a letterbox.',
  ],
  timing: [
    'You were early. I had begun to think that I would not live to see it.~',
    'You let it come to you. In your first week you ran at it.',
    'You have time now. Nobody can give you that. You made it.',
    'You wait until they have told you everything. Good. Then you hit it.',
  ],
  stamina: [
    'You lasted. Write down the date.',
    'You played the last one on the same legs as the first.',
    'They play you, and then they sit down. Have you noticed? You are still standing.',
    'You are at your best when everybody would like to go home.',
  ],
  jump: ['Higher. And you came down quietly.', 'You are up there long enough to change your mind.'],
};
const NICO = {
  speed: 'You got to that one. I had already turned away.',
  footwork: 'You do not trip over yourself now. It was easier when you did.',
  smash: 'That was hard.~',
  control: 'I was waiting for you to give me one. You did not.',
  timing: 'You held it, and I moved. I do not move.',
  stamina: 'You should be finished by now.',
  jump: 'Higher. Hm.',
};
const JO = [
  'I put two films next to each other. You in the first week, and you today. My mum thought that it was two people.',
  'I used to wait an hour for one good shot. Now I have to choose.',
  'I cannot keep you in the picture any more. You keep leaving it.~',
  'I slowed you down to a quarter, to see how you do it. I still do not know. It is only beautiful, slower.',
];
// those who look at him with other eyes
const MUM = {
  speed: 'You came up the stairs, and I only heard the door.',
  footwork: 'You do not bump into my kitchen any more. You used to have a bruise from every corner of it.',
  smash: 'The neighbours asked me what fell down. It was you, against the garage wall.',
  control: 'You put the keys on the hook from the door. You did not even look.',
  timing: 'You wait now. You never used to wait for anything.',
  stamina: 'You have eaten for three, and you are not tired. I had forgotten what that is like.',
  jump: 'You can reach the top shelf. Good. The big pot, please.~',
};
const RIN = {
  speed: 'Your soles are worn on the inside edge. That is somebody who turns quickly.',
  footwork: 'I did not hear you come in. The third board always creaks. It did not.',
  smash: 'You break them lower down now. That is more speed, not more temper.',
  control: 'All the wear is in one place, as big as a coin. It used to be all over.',
  timing: 'The strings are worn in the middle. You are meeting it in front of you.',
  stamina: 'You have played on these for eleven hours. I can see it. They are more tired than you are.',
  jump: 'There is a mark on my lamp. It is at the height of your head, when you are pleased.~',
};
// And the ones that nobody else sees.
const SIGNS = {
  speed: 'You run for the bus, and you catch it. You have sat down before you notice what you did.',
  footwork: 'Somebody opens a door in the corridor, and you are already round it. You did not think about it.',
  smash: 'There is a hard place on your palm. It has stopped hurting.',
  control: 'You throw a ball of paper at the bin, from the back row. You do not look to see if it goes in.',
  timing: 'A glass falls off the kitchen table. Then you are holding it. Dad claps.',
  stamina: 'Four floors, with the shopping. At the top you are still talking.',
  jump: 'On the way out you touch the top of the door frame. You could not do that before.',
};
const LATER = {
  speed: [
    'A child lets go of a balloon outside the station. You have the string before the mother has turned round.',
    'The lift doors are closing. You are in it. The others look at you as if you had been in it all the time.',
  ],
  footwork: [
    'It has rained on the steps, and everybody holds on to the rail. You notice at the bottom that you did not.',
    'You cross a full station with two bags, and touch nobody.',
  ],
  smash: [
    'You throw the bag onto the rack. The whole rack moves.',
    'You close a taxi door as you always do, and the driver says, "Careful!"',
  ],
  control: [
    'You throw the key to somebody without looking, and it lands in their pocket.~',
    'You sign your name forty times, on forty things. It looks the same on every one.',
  ],
  timing: [
    'The kettle is about to whistle. You take it off the heat, and only then ask yourself how you knew.',
    'Somebody is going to say something. You see it a whole second before they do.',
  ],
  stamina: [
    'You wake up, the day after, and nothing hurts. You lie there for a while and look for it.',
    'You have carried your bag up to the ninth floor, because the lift was full. It is only when you are there that you count.',
  ],
  jump: [
    'You change the bulb in the hallway without the chair.',
    'There is a paper aeroplane stuck on top of the lockers. You bring it down for somebody, and go on talking.',
  ],
};
const ENOUGH = 0.65; // so much has to have changed before anybody can see it
// what has changed since somebody last spoke of it, most first
function grown() {
  w.told ??= { ...start };
  return Object.keys(STATS)
    .map(k => [k, w.stats[k] - (w.told[k] ?? 0)])
    .filter(([, by]) => by >= ENOUGH)
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k);
}
const heard = stat => ((w.told[stat] = w.stats[stat]), (w.heard = w.day));
const words = (id, stat) =>
  id === 'mum' || id === 'dad'
    ? MUM[stat]
    : id === 'rin'
      ? RIN[stat]
      : id === 'jo' && !w.lines.includes(JO[age(stat)])
        ? JO[age(stat)]
        : id === 'nico'
          ? NICO[stat]
          : (l => l[Math.min(l.length - 1, age(stat))])((id === 'coach' ? COACH : THEM)[stat]);
// What somebody has seen, if there is something to see; once a day at most, and nobody says the same thing twice.
export function noticed(id) {
  if (w.heard === w.day) return null;
  w.lines ??= [];
  const stat = grown().find(k => !w.lines.includes(words(id, k)));
  if (!stat) return null;
  const text = words(id, stat);
  w.lines.push(text);
  heard(stat);
  return text;
}
export async function remark(id) {
  const t = noticed(id);
  if (t) await say(id, t, id);
  return !!t;
}
// In the morning, when nobody has said anything for a while.
export function sign() {
  if (w.day - (w.heard ?? 0) < 2) return null;
  const n = w.ch < 2 ? 0 : w.ch < 4 ? 1 : 2,
    key = k => (n ? `sign.${n}.${k}` : `sign.${k}`),
    stat = grown().find(k => !w.done[key(k)]);
  return stat && once(key(stat)) ? (heard(stat), n ? LATER[stat][n - 1] : SIGNS[stat]) : null;
}
// The same person, some time ago. Only when it is true, and only when it is a real step.
export async function closer(id, cam) {
  const all = w.record.filter(r => r.id === id && r.target >= 11),
    now = all.at(-1),
    old = all.slice(0, -1),
    before = old.at(-1),
    n = w.record.filter(r => r.id === id).length;
  if (!before) return;
  const num = k => NUMS[k] ?? String(k),
    pts = k => `${num(k)} point${k === 1 ? '' : 's'}`;
  if (now.won && !w.record.some(r => r !== now && r.id === id && r.won))
    await tell(`You have played ${short(id)} ${TIMES[n] ?? `${num(n)} times`}. That was the first one you won.`, cam);
  else if (!now.won && !before.won && before.target === now.target && now.score[0] - before.score[0] >= 2)
    await tell(`Last time you got ${pts(before.score[0])} off ${short(id)}. Today it was ${num(now.score[0])}.`, cam);
}
const NUMS = [
  'no',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
  'twenty',
];
const TIMES = { 2: 'twice' };

// ---- Sunday: where it has got to, and where it came from
const STATE = {
  speed: [
    'You still chase it, but you catch more of it.',
    'You get to most of them.',
    'You get there with time to look up.',
    'You are there before it is.',
  ],
  footwork: [
    'You come back to the middle. Most of the time.',
    'Your feet know the way without you.',
    'Nobody hears you move.',
    'You are where it will come down. It looks as if you had not moved.',
  ],
  smash: [
    'It has some weight in it now.',
    'People step back when you lift your arm.',
    'They hear it on the next court.',
    'They hear it, and turn round to see where it landed.',
  ],
  control: [
    'Fewer of them in the net.',
    'You miss when you are tired, and not much before that.',
    'You aim at the lines.',
    'It goes where you looked. Often it goes where you did not look.',
  ],
  timing: [
    'You meet it a little earlier.',
    'It sounds clean more often than not.',
    'You let it come, and you still have time.',
    'You see what they will do while they are still thinking about it.',
  ],
  stamina: [
    'You last until the end of practice.',
    'The last game feels like the first.',
    'It is the others who get tired now.',
    'The longer it takes, the better you are.',
  ],
  jump: [
    'You leave the floor. Sometimes on purpose.',
    'You stay up a little longer.',
    'You stay up a little longer.',
    'You stay up there long enough to choose.',
  ],
};
const FROM = {
  practice: 'From practice, mostly.',
  matches: 'From the matches, mostly.',
  people: 'Somebody showed you.',
};
export function better() {
  const was = w.was ?? start;
  return Object.keys(STATS)
    .map(k => [k, w.stats[k] - was[k]])
    .filter(([, by]) => by >= 0.35)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([k]) => {
      const most = Object.entries(w.gain?.[k] ?? {}).sort((a, b) => b[1] - a[1])[0]?.[0];
      return [STATS[k], `${STATE[k][age(k)]}${most ? ` <i style="color:var(--mist)">${FROM[most]}</i>` : ''}`];
    });
}
export function grownup() {
  const [k] = Object.keys(STATS)
    .filter(i => i !== 'jump')
    .sort((a, b) => w.stats[b] - start[b] - (w.stats[a] - start[a]));
  return `It never happened on a day that you could point at. ${STATE[k][age(k)]}`;
}
