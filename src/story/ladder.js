// The ladder on the wall. You point at a name; if you win, you are above it. A loss is a loss.
import { w, say, tell, ask, open, board, pick, two, shot, sound, sfx, PI } from './kit.js';
import {
  challenge,
  play,
  rank,
  rankOf,
  full,
  short,
  like,
  note,
  word,
  NUM,
  put,
  saw,
  once,
  track,
  learn,
} from './year.js';
import { FOES } from './foes.js';
import { remark, closer } from './growth.js';
// The list on the wall, seen so that place n stands above the words.
export const listAt = (n, wide = 30) => {
  const y = 2.055 - ((76 + (n - 1) * 35) / 560) * 0.87;
  return [1.8, y + 0.08, -10.95, 2.02, y - wide / 220, -12.4, wide];
};
const HELLO = {
  femi: ['Me? Bro. Are you sure?~', 'I like him. I am going to feel bad about this.'],
  owen: ['Oh. Okay. Is it... do we just start?', 'Good luck. I mean, not too much.'],
  carmen: ['Ten? No. Ten is mine.', 'I had to beat both my brothers for this.'],
  daniel: ['I expected you on Thursday.', 'You win thirty-one percent of these.'],
  zofia: ['Finally. I was bored.', 'Be quick.'],
  arjun: ['Watch my hand. Which one? Exactly.', 'Let us have some fun.'],
  greta: ['Have you eaten?', 'You should have eaten.'],
  milo: ['Stand back a bit. More. More.', 'You will want to remember this.'],
  dana: ['You. Already?', 'I have watched four of your matches. Come on, then.'],
  priya: ['Oh. It is like that.', 'No mercy. If you go easy on me I will know.'],
  aoife: ['Me? What did I do?', 'My sister is going to love this.'],
  declan: ['Sure. Has anyone got a spare racket?', 'Mind your toes.'],
};
const LOST = {
  femi: 'Good game, bro. Seriously.',
  owen: 'I won? I won. Do I have to tell someone?',
  carmen: 'Ten. Is. Mine.',
  daniel: 'As calculated.',
  zofia: 'Next time bring somebody.',
  arjun: 'You were very close to the fourth one.',
  greta: 'Are you hungry now?',
  milo: 'Did anyone film that?',
  dana: 'You will be good. Not today.',
  priya: 'You are not allowed to be sad. I run faster when I am scared, and you scared me.',
  aoife: 'I WON ONE. Tell my sister!',
  declan: 'Huh. Was that the last point?',
};
const BEAT = {
  femi: 'Eight was my lucky number, bro. Look after it.',
  owen: 'Honestly? That is a relief.~',
  carmen: 'Take it. I will have it back by Christmas.',
  daniel: 'Then the model is wrong.',
  zofia: "Don't. Say. Anything.",
  arjun: "Which one gave me away? No, don't tell me.",
  greta: 'Well. That was a long one. Good.',
  milo: 'I am going to say it was the lights.',
  dana: 'I am seventeen. I started before you could read. Do you know what that feels like? No. Good.',
  priya: 'Number two was mine. I am not crying, I am sweating.',
  aoife: 'I owe my sister ten dollars.',
  declan: 'Good for you, man. Is this your string or mine?',
};
const both = (id, who, them, more = {}) =>
  open(
    'hall',
    {
      sen: { x: -0.4, z: 2.4, turn: PI - 0.5, do: who, racket: true, look: id },
      [id]: { x: 0.6, z: 1, turn: -0.7, do: them, racket: true, look: 'sen' },
    },
    more,
    ['sen', id],
  );

// One challenge, from the first word to the pencil.
export async function against(id, { night = false } = {}) {
  const was = rank(),
    no = rankOf(id);
  await say(id, HELLO[id][0], id);
  await say('sen', no <= 3 ? 'Now.' : 'Yes.');
  await say(id, HELLO[id][1], id);
  const r = await challenge(id, { lamp: night ? { r: 13 } : null });
  saw(id);
  await both(id, r.won ? 'hold' : 'tired', r.won ? 'worn' : 'hips', { night });
  await tell(`${r.score[0]}-${r.score[1]}.`, ['sen', id]);
  await say(id, (r.won ? BEAT : LOST)[id], id);
  await closer(id, ['sen', id]);
  if (!r.won || !['priya', 'dana', 'carmen'].includes(id)) await remark(id); // those three have just lost something they wanted
  if (r.won) {
    board();
    shot(listAt(rank()));
    await tell(`Coach rubs out your name and writes it again, higher up. Number ${rank()}. Still in pencil.`);
    note('The ladder', `You beat ${full(id)}. Number ${was} to number ${rank()}.`);
    if (id === 'priya') like('priya', -2);
    if (r.out) {
      note(`${full(r.out)}`, 'Out of the first ten. That was your doing.');
      if (once('firstout'))
        await tell(
          `Ten names are the team. ${short(r.out)} is number eleven now. Nobody says anything. You had not thought about that part.`,
          listAt(11),
        );
    }
  } else
    note(
      'The ladder',
      `You lost to ${full(id)}, ${r.score[0]}-${r.score[1]}. That name is closed to you for the rest of the week.`,
    );
  return r;
}
// Nico is never asked: what is between you is settled on Mondays and Fridays.
// Whom you may ask: the next one up, somebody three places up, and somebody who should be too much for you.
export function names(first) {
  const me = rank(),
    at = [...new Set([me - 1, me - 3, me - (first ? 6 : 5)])]
      .filter(n => n >= 2)
      .map(n => w.list[n - 1])
      .filter(id => !w.tried[id] && id !== 'nico');
  if (at.length < 2)
    for (let n = me - 1; n >= Math.max(2, me - 5) && at.length < 3; n--)
      if (!w.tried[w.list[n - 1]] && w.list[n - 1] !== 'nico' && !at.includes(w.list[n - 1])) at.push(w.list[n - 1]);
  return at.sort((a, b) => rankOf(b) - rankOf(a));
}
export const canClimb = () => (w.tries ?? 0) < 3 && names().length > 0;
export async function choose(first, none = ['Not today.', 'The ladder will still be there.']) {
  const id = await pick(
    [
      ...names(first).map(id => [
        `${full(id)}, number ${rankOf(id)}`,
        FOES[id].who ?? 'She will make you run for every single point.',
        id,
      ]),
      [...none, null],
    ],
    listAt(rank() - 1, 36),
  );
  return id;
}
// Wednesday of the first week: two chances.
export async function points({ first }) {
  await open(
    'hall',
    {
      sen: { x: 1.1, z: -10.8, turn: PI - 0.3, do: 'hold', racket: true, look: [2.05, 1.6, -12.3] },
      femi: { x: 3.4, z: -10.9, turn: -1.9, do: 'cross', look: 'sen' },
      owen: { x: -0.6, z: -11.2, turn: 0.7, do: 'pockets', look: 'sen' },
    },
    {},
    listAt(rank()),
  );
  await tell(
    rank() === 14
      ? 'You are last. The first ten are the team.'
      : `You are number ${rank()}. The first ten are the team.`,
  );
  let won = 0,
    last = null;
  for (let go = 0; go < 2; go++) {
    if (!names(first).length) break;
    if (go) {
      await open(
        'hall',
        { sen: { x: 1.1, z: -10.8, turn: PI - 0.3, do: 'worn', racket: true, look: [2.05, 1.6, -12.3] } },
        {},
        listAt(rank() - 1, 36),
      );
      await tell(
        won
          ? "It is only five o'clock. There are more names above yours."
          : "It is only five o'clock. That was one name. There are others.",
      );
    }
    const id = await choose(
      first,
      go
        ? ['Enough for today.', 'Your legs are heavy.']
        : ['Nobody. Watch the others.', 'You learn something, but you stay where you are.'],
    );
    if (!id) break;
    last = id;
    await two(id, {}, { racket: true }, {}, id);
    won += (await against(id)).won;
  }
  await open(
    'hall',
    {
      sen: { x: 1.3, z: -10.7, turn: PI - 0.4, do: won ? 'hold' : 'worn', racket: true, look: [2.05, 1.6, -12.3] },
      coach: { x: 3.3, z: -10.9, turn: -PI / 2 - 0.4, do: 'behind', look: 'sen' },
    },
    {},
    ['sen', 'coach'],
  );
  if (rank() <= 10)
    (await say('coach', `Number ${word(rank())}. You swung at everything. Most people wait to be asked.`),
      await say('sen', "I didn't know you could wait."));
  else if (won)
    (await say('coach', `Number ${word(rank())}. Ten play.`),
      await say('sen', 'I can count.'),
      await say('coach', 'Then count to ten.'));
  else if (last)
    (await say('coach', 'Why that name?'),
      await say('sen', 'I thought I would win.'),
      await say('coach', 'Next time ask for somebody you think you will lose to.'));
  else
    (await say('coach', 'You watched for two hours. What did you see?'),
      await say('sen', 'Everybody serves short when they are scared.'),
      await say('coach', 'Hm. Then you did not waste the day.'),
      (w.stats.timing += 0.6));
}
// Practice: short games, and the winner stays on. You begin with somebody near you and work your way up. Two losses and you sit down.
export async function king() {
  const tired = w.tired,
    best = w.king ?? 0;
  await open(
    'hall',
    {
      coach: { x: 2.7, z: -10.6, turn: -0.9, do: 'behind', look: 'sen' },
      sen: { x: -0.8, z: -9.5, turn: 0.4, do: 'hold', racket: true, look: 'coach' },
      zofia: { x: 0.9, z: -10.2, turn: 0.8, do: 'hips', racket: true, look: 'coach' },
    },
    {},
    'coach',
  );
  await say(
    'coach',
    best
      ? 'Winner stays on. To five.'
      : 'Practice. Games to five. The winner stays on, the loser sits down. You may sit down twice. Then you stay down.',
  );
  if (!best)
    await say(
      'coach',
      'If you stay on, you play more. If you play more, you get better. You will not feel it. I will.',
    );
  if (best) await tell(`Last time you won ${word(best)}.`, ['sen', 'coach']);
  const queue = [...w.list].reverse().filter(id => id !== 'sen' && id !== 'nico'),
    from = Math.max(0, 14 - rank() - 2);
  let i = Math.min(from, queue.length - 6),
    wins = 0,
    sat = 0;
  while (sat < 2 && i < queue.length && wins < 7) {
    const id = queue[i],
      r = await play(id, 'practice', { target: 5 });
    r.won ? wins++ : sat++;
    i += r.won ? 1 : 0;
    w.tired = tired;
    if (sat > 1 || i >= queue.length || wins > 6) break;
    if (!r.won) i++;
  }
  w.king = Math.max(best, wins);
  w.tired = Math.min(4, tired + 1);
  await open(
    'hall',
    {
      coach: { x: 0.9, z: -9.7, turn: -PI / 2, do: 'cross', look: 'sen' },
      sen: { x: -0.7, z: -9.5, turn: PI / 2, do: wins > 2 ? 'worn' : 'tired', racket: true, look: 'coach' },
    },
    {},
    ['sen', 'coach'],
  );
  await say(
    'coach',
    wins > 6
      ? 'Sit down. You are blocking the court.~'
      : wins > 3
        ? `${NUM[wins]}. The others are beginning to do their shoelaces when it is their turn.`
        : wins
          ? `${NUM[wins]}. You play the first point as if it were the last, and the last as if it were the first. Turn it round.`
          : 'None. Good. Now you know exactly how long five points are.',
  );
  note(
    'Practice',
    `Winner stays on: you won ${word(wins).replace('no', 'none')}${wins > best && best ? ', more than last time' : ''}.`,
  );
  learn('footwork', 0.3, 'practice');
  await remark('coach');
  if (wins > 3) like('coach', 1);
}
// Whoever stands just below you wants the place back.
export async function defend() {
  const id = w.list[rank()];
  if (!id || !HELLO[id] || w.tried[id]) return false;
  await two(id, { do: 'hold' }, { do: 'hips', racket: true }, {}, id);
  await say(
    id,
    any2([
      'That is my place you are standing on.',
      'You. Me. Now. Before I have time to think about it.',
      'I have been awake since four, thinking about that last point.',
    ]),
  );
  const yes = await pick(
    [
      ['Come on, then.', `If you lose, ${short(id)} goes above you.`, 1],
      ['Not tonight.', 'Everybody in the hall hears you say it. You drop one place.', 0],
    ],
    ['sen', id],
  );
  if (yes) {
    const r = await play(id, 'ladder', { target: 15 });
    w.tried[id] = true;
    saw(id);
    if (!r.won) put('sen', rank() + 1);
    await both(id, r.won ? 'hold' : 'tired', r.won ? 'worn' : 'hold');
    await tell(
      r.won
        ? `${r.score[0]}-${r.score[1]}. The place is still yours. It is heavier than it was this morning.`
        : `${r.score[0]}-${r.score[1]}. You swap places on the wall. It takes Coach four seconds.`,
      ['sen', id],
    );
    note(full(id), r.won ? 'Wanted your place, and did not get it.' : 'Took a place from you.');
  } else {
    put('sen', rank() + 1);
    like(id, -1);
    await say(id, 'Seriously? Okay. Then it is mine.');
    note(full(id), 'You said no to a challenge. It cost you a place, and people talk.');
  }
  board();
  return true;
}
const any2 = l => l[w.day % l.length];
