// The free hours of the later chapters. There is always more to do than there is time for; what you do not choose, you see the edge of on the way out.
import { w, say, tell, open, pick, move, sound } from './kit.js';
import { play, rng, did, saw, like, short } from './year.js';
import { FOES } from './foes.js';
import { remark, closer } from './growth.js';
// list: [{
//   id: once done it never comes again (again: true, and it may),
//   t: 'Priya, on the steps', s: 'She has two bottles of water.',   // the words on the button
//   if: slot => true,      // when it can be chosen at all. slot: 0 early, 1 late
//   must: true or a function,   // comes before the others
//   edge: 'What you see of it in passing, if you went somewhere else.',   // one line, told
//   passed: 'two bottles, one of them full',   // the same in a few words, for the last page of the chapter
//   go: async slot => {...},
// }]
// scene(slot, offered): draws where you are before you choose. It must call open(). Gives back the words for it, or nothing.
// court: [ids...]: somebody is always playing. It takes none of your time, once an evening. at(id): draws the two of you afterwards.
// home: [words, small print, async () => {...}]: goes home early.
export async function free({ slots = 2, list, scene, court = [], home, cam }) {
  let played = false,
    seen = [];
  for (let slot = 0; slot < slots; slot++) {
    const can = list
      .filter(v => (v.again || !did(v.id)) && (!v.if || v.if(slot)))
      .map(v => [v, (typeof v.must === 'function' ? v.must() : v.must) ? 2 : rng() + (v.again ? -1 : 0)])
      .sort((a, b) => b[1] - a[1])
      .map(([v]) => v);
    const open_ = !played && court.length > 0,
      on = can.slice(0, 4 - open_ - !!home);
    const words = await scene(slot, on);
    if (words) await tell(words, cam);
    const what = await pick(
      [
        ...on.map(v => [v.t, v.s, v]),
        open_ && ['The open court', 'There is always somebody on it. It takes none of your time.', 'court'],
        home && [home[0], home[1], 'home'],
      ],
      cam,
    );
    if (what === 'home') return void (await home[2]());
    if (what === 'court') {
      const id = await pick(
        [...court.slice(0, 3).map(i => [FOES[i].full, FOES[i].who, i]), ['Not now.', null, null]],
        cam,
      );
      if (id) {
        played = true;
        const r = await play(id, 'open', { target: 11, lamp: slot ? { r: 13 } : null });
        saw(id);
        await open(
          'hall',
          {
            sen: { x: -0.7, z: -9.4, turn: Math.PI / 2, do: r.won ? 'hold' : 'tired', racket: true, look: id },
            [id]: { x: 0.8, z: -9.4, turn: -Math.PI / 2, do: r.won ? 'worn' : 'hold', racket: true, look: 'sen' },
          },
          { night: !!slot },
          ['sen', id],
        );
        await tell(`${r.score[0]}-${r.score[1]}.`);
        await closer(id, ['sen', id]);
        await remark(id);
      }
      slot--;
      continue;
    }
    seen.push(...on.filter(v => v !== what));
    if (!what.again) w.done[what.id] = w.day + 1;
    await what.go(slot);
  }
  const left = seen.find(v => v.edge && !did(v.id));
  if (left) {
    (w.edges ??= []).push(left.id);
    if (left.passed) (w.passed ??= {})[left.id] = left.passed;
    await scene(slots, []);
    await tell(left.edge, cam);
  }
}
