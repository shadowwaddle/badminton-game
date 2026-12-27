// The sums behind the effects and sound, kept apart from the page and the graphics so that they can be tested.
export const EFFECTS = ['Off', 'Low', 'Full'];
export const amount = level => ({ Off: 0, Low: 0.5, Full: 1 })[level] ?? 1;
const clamp01 = v => Math.max(0, Math.min(1, v));
// Volume is set in steps from 0 to 4. Loudness is heard roughly as a square.
export const STEPS = 4;
export const volumeGain = step => clamp01(step / STEPS) ** 2;
export const nextStreak = (streak, perfect) => (perfect ? streak + 1 : 0);
// The ping climbs a major pentatonic scale, two octaves at most.
export const pingPitch = streak => {
  const k = Math.max(0, Math.min(10, streak - 1));
  return 880 * 2 ** ((Math.floor(k / 5) * 12 + [0, 2, 4, 7, 9][k % 5]) / 12);
};
// How heavy a smash looks and feels, 0 to 1. It grows faster and faster with the pace, so only the very hardest get everything.
// A stick smash is another thing altogether, however quick: crisp, thin and gone.
export const smashPower = kmh => clamp01((kmh - 200) / 190) ** 1.6;
export const smashKind = name =>
  /kill/i.test(name) ? 'kill' : /stick/i.test(name) ? 'stick' : /mash/.test(name) ? 'full' : null;
export const crowdLevel = shots => clamp01((shots - 2) / 22);
// Who is one point from the match: 0, 1 or -1 for nobody.
export function matchPoint(score, games, target, win = 2) {
  const cap = target === 21 ? 30 : 15;
  return [0, 1].findIndex(i => {
    const next = score[i] + 1;
    return games[i] === win - 1 && ((next >= target && next - score[1 - i] >= 2) || next >= cap);
  });
}
// One of n versions of a sound, never the same one twice running.
export const pickVariant = (n, last, r = Math.random()) => {
  if (!(last >= 0)) return Math.floor(r * n);
  return (last + 1 + Math.floor(r * (n - 1))) % n;
};
// The drawn players hang back for a moment after a big hit, then catch up a little faster than life. Seconds behind, t seconds after.
export const HOLD_FOR = 0.045,
  CATCH_UP = 0.7;
export const holdLag = (t, hold = HOLD_FOR) => (t < 0 ? 0 : t < hold ? t : Math.max(0, hold - (t - hold) * CATCH_UP));
// How long that moment is for a hit of this weight.
export const holdFor = power => 0.02 + 0.04 * power;
