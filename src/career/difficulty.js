// Easy, medium or hard. It changes how well opponents play and think, and nothing else: not the speed of the game, not how the controls answer,
// not what you earn or learn. No graphics.
// power: added to all their stats. skill: 0 Beginner, 1 Club, 2 County, 3 Elite. wits: see ai.js.
export const DIFFS = {
  easy: {
    label: 'Easy',
    note: 'Opponents leave gaps and make mistakes. For learning the shots.',
    power: -0.3,
    skill: s => Math.max(0, s - 0.35),
    wits: w => w * 0.4,
  },
  medium: {
    label: 'Medium',
    note: 'Opponents grow as you do. You win some and lose some.',
    power: 0,
    skill: s => s,
    wits: w => w,
  },
  hard: {
    label: 'Hard',
    note: 'County to expert level in every match, from the first one.',
    power: 0,
    skill: s => 2 + Math.max(0, s - 0.6) * 0.6,
    wits: w => Math.max(0.4, w),
  },
};
export const diffId = c => (Object.hasOwn(DIFFS, c.diff) ? c.diff : 'medium');
export const diffOf = c => DIFFS[diffId(c)];
// Only before a season begins, on its title page: never to get out of a match that is waiting.
export const canSetDiff = c => c.queue[0]?.t === 'title' && c.week < 0;
export function setDiff(c, id) {
  if (!Object.hasOwn(DIFFS, id) || !canSetDiff(c)) return false;
  c.diff = id;
  return true;
}
// For the last page: what the seasons were played on.
export function playedOn(c) {
  const n = {};
  for (const r of c.record) n[r.diff ?? 'medium'] = (n[r.diff ?? 'medium'] ?? 0) + 1;
  const ids = Object.keys(DIFFS).filter(id => n[id]);
  if (ids.length < 2) return `Played on ${DIFFS[ids[0] ?? diffId(c)].label}`;
  return `Seasons: ${ids.map(id => `${n[id]} on ${DIFFS[id].label}`).join(', ')}`;
}
