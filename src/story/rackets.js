// What everybody plays with. The old one is of wood, with leather and a copper ring; the others are lacquer and steel.
const OLD = 0x9a5a34,
  WOODEN = {
    racketHead: 'oval',
    racketStyle: 'plain',
    racketFinish: 'wood',
    racketMetal: 'copper',
    racketWrap: 'leather',
  },
  blade = (racketStyle, racketFinish, racketMetal, racketWrap, frame, frame2, grip) => ({
    racketHead: 'square',
    racketStyle,
    racketFinish,
    racketMetal,
    racketWrap,
    ...(frame !== undefined && { frame, frame2, grip }),
  });
const OWN = {
  nico: blade('temper', 'steel', 'silver', 'tape', 0x9aa4b4, 0xf3eee0, 0xf3eee0),
  mei: blade('temper', 'lacquer', 'gold', 'tape', 0x0f1116, 0xd23b34, 0x0f1116),
  anton: blade('plain', 'matte', 'black', 'leather', 0x0f1116, 0x0f1116, 0x20242f),
  kwame: blade('flecks', 'lacquer', 'gold', 'tape', 0x0f1116, 0xc9a24a, 0x2a8a62),
  marco: blade('temper', 'lacquer', 'silver', 'tape', 0xf3eee0, 0x9aa4b4, 0x20242f),
};
const SOME = [
  blade('plain', 'lacquer', 'silver', 'tape'),
  blade('tip', 'matte', 'gold', 'tape'),
  blade('fade', 'lacquer', 'gold', 'tape'),
  blade('rings', 'steel', 'silver', 'tape'),
  blade('temper', 'lacquer', 'silver', 'tape'),
  blade('plain', 'matte', 'copper', 'tape'),
];
export function armed(id, look) {
  const [a] = look.racket,
    n = [...id].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 997, 7),
    l = {
      ...look,
      ...(a === OLD ? WOODEN : id === 'sen' ? blade('temper', 'lacquer', 'silver', 'tape') : (OWN[id] ?? SOME[n % SOME.length])), // prettier-ignore
    };
  return { ...l, racket: a === OLD ? [OLD, OLD] : [l.frame, l.frame2], grip: a === OLD ? 0x4a2f20 : l.grip };
}
// The one that was Lena's, wherever it lies and whoever holds it
export const OLD_ONE = { ...WOODEN, racket: [OLD, OLD], grip: 0x4a2f20, stringMark: 'none' };
