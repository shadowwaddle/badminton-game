// The brush stroke that lies under whatever is chosen. It is painted by style.css as the ::before of the chosen button; here it travels:
// when another button of the same group is chosen, the stroke slides there from where it was, and words turn dark exactly where it covers them (.sliding in style.css).
const GROUPS = '.seg, #menu nav, #settings nav, .mk-opts',
  still = matchMedia('(prefers-reduced-motion: reduce)'),
  TIME = 360;
const chosen = g => g.querySelector(g.matches('#menu nav') ? '.main' : '.on'),
  place = el => el?.getBoundingClientRect();

// where box a is, seen from box b. The stroke reaches a little past its button: LEFT and TOP are those parts (see style.css)
const LEFT = 0.02,
  TOP = 0.05;
const seen = (a, b) =>
  `translate(${a.left - LEFT * a.width - (b.left - LEFT * b.width)}px, ${a.top - TOP * a.height - (b.top - TOP * b.height)}px) scale(${a.width / b.width}, ${a.height / b.height})`;

export function slide(was, el) {
  const to = place(el);
  if (!was || !to || still.matches || !was.width || !to.width) return;
  const a = was,
    b = to;
  if (Math.abs(a.left - b.left) < 1 && Math.abs(a.top - b.top) < 1) return;
  const frames = [{ transform: seen(a, b), easing: 'cubic-bezier(0.45, 0, 0.6, 0.6)' }];
  if (Math.abs(a.top - b.top) < 1) {
    // along a row the front of the stroke runs ahead and its tail catches up
    const right = b.left > a.left,
      left = right ? a.left + (b.left - a.left) * 0.45 : b.left,
      end = right ? b.right : a.right + (b.right - a.right) * 0.45;
    frames.push({
      offset: 0.42,
      transform: seen({ left, top: a.top, width: end - left, height: a.height }, b),
      easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
    });
  } else frames[0].easing = 'cubic-bezier(0.3, 0.75, 0.2, 1)';
  frames.push({ transform: 'none' });
  const g = el.closest(GROUPS),
    move = el.animate(frames, { duration: TIME, pseudoElement: '::before' });
  g.classList.add('sliding');
  g.sliding = move;
  move.onfinish = move.oncancel = () => g.sliding === move && g.classList.remove('sliding');
}
// a stroke being drawn, from left to right
export function stroke(el) {
  if (!el || still.matches) return;
  el.animate([{ clipPath: 'inset(-20% 100% -20% -5%)' }, { clipPath: 'inset(-20% -15% -20% -5%)' }], {
    duration: 420,
    easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)',
    pseudoElement: '::before',
  });
}

// Any group anywhere: look before the tap does its work, and again after it. Many screens are written anew by a tap, so the group is found by its place.
const named = g => g.className.replace(/ ?sliding/, '');
let before = null;
addEventListener(
  'click',
  e => {
    const g = e.target.closest?.(GROUPS);
    before =
      g && !g.matches('#menu nav')
        ? { g, n: [...document.querySelectorAll(GROUPS)].indexOf(g), name: named(g), was: place(chosen(g)) }
        : null;
  },
  true,
);
addEventListener('click', () => {
  if (!before) return;
  const { g, n, name, was } = before;
  before = null;
  const now = g.isConnected ? g : document.querySelectorAll(GROUPS)[n];
  if (now && named(now) === name) slide(was, chosen(now));
});

// The front page: the stroke goes to whatever the finger, the mouse or the keyboard is on, and the tap waits until it is there.
export function follow(nav, woken) {
  let busy = 0;
  const go = b => {
    if (!b || b.classList.contains('main')) return;
    const old = chosen(nav),
      was = place(old);
    old?.classList.remove('main');
    b.classList.add('main');
    slide(was, b);
    busy = performance.now() + (still.matches ? 0 : 230);
  };
  const of = e => e.target.closest('button');
  nav.addEventListener('pointerdown', e => go(of(e)));
  nav.addEventListener('pointerover', e => e.pointerType === 'mouse' && go(of(e)));
  nav.addEventListener('focusin', e => go(of(e)));
  nav.addEventListener(
    'click',
    e => {
      const b = of(e),
        left = busy - performance.now();
      if (!b || !e.isTrusted) return;
      woken(); // sound has to be woken by the tap itself
      go(b);
      if (left <= 0 && busy - performance.now() <= 0) return;
      e.stopPropagation();
      setTimeout(() => b.click(), Math.max(0, busy - performance.now()));
    },
    true,
  );
}
