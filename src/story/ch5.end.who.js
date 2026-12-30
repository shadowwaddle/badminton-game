// What the last two weeks need to know about the years before, and who comes for him.
import { w, open } from './kit.js';
import { FOES } from './foes.js';

// THE LAST DAY, hour by hour. The arena is two hours by car from Riverside. Coach lives five minutes from the old hall.
//   10.00  The home rings the arena: Coach Okafor, it is today, come now. (In the "row" version nobody rings: she is on the road herself, in her good coat.
//          In the small hall it rings the kitchen, because he is there. 10.10 he is with her. 11.10 it is over, and at the arena it is nine all.)
//          War: a steward looks for Sen and gives the paper to the other man in the same jacket. He folds it once.
//          Peace: the desk holds it, because in the last ten minutes before a match the desk holds everything.
//   10.10  First serve.
//   11.05  Nine all in the last game. Dad has heard it from the door, and has waited as long as he could.
//   11.10  The taxi leaves (peace, or war and he runs).            13.10  It arrives.
//          Peace: nobody has told her anything until Mum says "he is on the road" into her ear at ten past eleven. She waits for that. From 13.10 to 14.10: the hour.
//          War: at ten the home was told that he knew. So from twelve o'clock she looked at the door. She stopped at 12.50. He is twenty minutes late.
//   10.05  The taxi leaves (war, "Who called?").                   12.05  It arrives. From 12.05 to 13.05: the hour.
//   11.15  The final is over (gold).                               12.00  The medal, the anthem, the corridor, the kerb. He would be there at two.
//          Dad has rung at eleven: he is not coming. Then she stops waiting. 12.02: "You do not have to hurry."
// And in the other story, 33 years before: 8.10 the call, 9.30 the taxi, 10.00 the serve, 11.35 nine all, 12.00 twenty minutes too late.

export const F = () => w.fate;
export const peace = () => F().ten === 'now' || !!F().door;
export const jo = () => ['now', 'back'].includes(F().jo); // Jo is a friend again, or has always been one
export const mum = () => F().mum === 'inside';
// everybody can be in the row on the last day
export const all = () => F().free === 'rally' && F().ten === 'now' && jo() && mum();
// out of the Games: the last week is another one
export const out = () => F().group === 'out' || F().semi === false;
// at the end: is it mended? What the endings heal counts as well
export const mended = () => {
  const { end } = F(),
    healed = end === 'walk' || end === 'late';
  return (peace() || healed) && jo() && (mum() || healed) && !['gold', 'pen'].includes(end);
};
// Priya and you have said it. If not, and her knee is what you kept quiet about, she sits behind Nico
export const spoken = () => w.truth['5priya'] === 'now' || F().free === 'home';
export const corner = () => F().knee === 'silent' && !spoken();
// Who sits in the four seats. Dad never does: he is in the car park.
export function seats() {
  const f = F(),
    l = [];
  if (f.jo && f.jo !== 'off') l.push('jo');
  if (spoken()) l.push('priya');
  if (f.tight === 'stayed') l.push('rin');
  if (f.free === 'home') l.push('femi'); // the van
  const old = { kept: 'toby', lost: 'nine', let: 'nine', refused: 'tomas' }[f.cost];
  if (old) l.push(old);
  return l.slice(0, 4);
}
export const CALLED = {
  jo: 'Jo',
  priya: 'Priya',
  rin: 'Rin',
  femi: 'Femi',
  toby: 'Toby',
  nine: 'Emil',
  tomas: 'Tomas',
};
export const gone = () => (w.seasons ?? 0) >= 2; // too many years: Coach does not even know the rules any more
export const names = (l = seats()) => l.map(id => CALLED[id]);
export const list = (l, and = 'and') =>
  l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} ${and} ${l.at(-1)}`;
// Somebody at the strength that this evening needs, whatever chapter they were written for.
export const at = (id, s) => ({ soft: FOES[id].s - s });
export const arena = (who, cam, more = {}, camMore) =>
  open('hall', who, { kind: 'world', bare: true, crowd: 0.9, ...more }, cam, camMore);
export const Cap = s => s.replace(/^./, c => c.toUpperCase());
