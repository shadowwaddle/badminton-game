// The break between two games: the coach offers three ways to go on. Each is a small, even trade, for the next game only. No graphics.
export const TACTICS = {
  attack: { label: 'Go after them', stats: { smash: 0.4, stamina: -0.3 }, say: 'Hit down. Make them lift.' },
  patient: {
    label: 'Make it long',
    stats: { stamina: 0.4, smash: -0.3 },
    say: 'Longer rallies. They will blink first.',
  },
  net: { label: 'Take the net', stats: { control: 0.4, speed: -0.2 }, say: 'Tight at the tape. Let them dig it out.' },
  early: { label: 'Take it early', stats: { speed: 0.3, control: -0.2 }, say: 'Get there first. Rush them.' },
  calm: { label: 'Slow it down', stats: { timing: 0.4, jump: -0.3 }, say: 'Breathe. Wait for the clean one.' },
};
// what suits whom, the coach's own pick first
const SUITS = {
  smasher: ['patient', 'net', 'calm'],
  wall: ['attack', 'net', 'patient'],
  trickster: ['calm', 'early', 'attack'],
  runner: ['net', 'attack', 'calm'],
  allrounder: ['early', 'net', 'attack'],
};
// behind, the coach changes the plan: the second idea comes first
export function tacticsFor(style, behind = false) {
  const [a, b, c] = SUITS[style] ?? SUITS.allrounder;
  return behind ? [b, a, c] : [a, b, c];
}
