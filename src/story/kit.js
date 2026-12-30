// Everything a scene may use. The browser fills it with the real thing, check.mjs with pretend ones, so that the story itself can run without a screen.
export let w,
  say,
  tell,
  ask,
  open,
  day,
  card,
  match,
  rally,
  corners,
  lesson,
  move,
  hold,
  offer,
  racketIn,
  shot,
  inCar,
  inBus,
  atTable,
  ahead,
  paintRules,
  board,
  clear,
  ui,
  sound,
  hall,
  sfx,
  easy,
  fixed,
  look,
  paper,
  clock,
  bw,
  shoes,
  lena,
  rule4,
  reel,
  slow;
export const use = k =>
  ({
    say,
    tell,
    ask,
    open,
    day,
    card,
    match,
    rally,
    corners,
    lesson,
    move,
    hold,
    offer,
    racketIn,
    shot,
    inCar,
    inBus,
    atTable,
    ahead,
    paintRules,
    board,
    clear,
    ui,
    sound,
    hall,
    sfx,
    easy,
    fixed,
    look,
    paper,
    clock,
    bw,
    shoes,
    lena,
    rule4,
    reel,
    slow,
  } = k);
export const begin = state => (w = state); // w: what has happened so far, see year.js
export const PI = Math.PI;
// rows of [words, small print, value]; empty ones are left out. Gives back the value.
export const pick = async (rows, cam) => {
  const on = rows.filter(Boolean);
  return on[
    await ask(
      on.map(([a, b]) => (b ? [a, b] : a)),
      cam,
    )
  ][2];
};
// two people in the hall, face to face
export const two = (id, me = {}, them = {}, more = { night: true }, cam, camMore) =>
  open(
    'hall',
    {
      sen: { x: -0.75, z: -9.6, turn: PI / 2 - 0.1, do: 'hold', racket: true, look: id, ...me },
      [id]: { x: 0.75, z: -9.5, turn: -PI / 2 + 0.1, do: 'idle', look: 'sen', ...them },
    },
    more,
    cam ?? ['sen', id],
    camMore,
  );
// The same, but the clock on the wall runs out: then the answer is null.
export const quick = async (rows, cam) => {
  const on = rows.filter(Boolean),
    i = await ask(
      on.map(([a, b]) => (b ? [a, b] : a)),
      cam,
      { until: clock },
    );
  return i === null ? null : on[i][2];
};
export const rest = ms => ui.wait(ui.auto?.on ? 0 : ms); // a silence
