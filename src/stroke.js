// The thin brush stroke under whatever is chosen. style.css paints it as the ::before of the chosen button (on the front page: of its word);
// here it travels: when another button of the same group is chosen, the stroke slides there from where it was.
const GROUPS = '.seg, #menu nav, #settings nav, .mk-opts',
  still = matchMedia('(prefers-reduced-motion: reduce)'),
  TIME = 380;
const chosen = g => g.querySelector(g.matches('#menu nav') ? '.main span' : '.on');
// where the stroke of a chosen button is
function place(el) {
  if (!el) return null;
  const box = el.getBoundingClientRect(),
    own = getComputedStyle(el, '::before');
  return { x: box.left + parseFloat(own.left), y: box.top + parseFloat(own.top), w: parseFloat(own.width) };
}

export function slide(a, el) {
  const b = place(el);
  if (!a?.w || !b?.w || still.matches || Math.hypot(a.x - b.x, a.y - b.y) < 1) return;
  const at = (x, y, w) => `translate(${x - b.x}px, ${y - b.y}px) scaleX(${w / b.w})`,
    frames = [{ transform: at(a.x, a.y, a.w), easing: 'cubic-bezier(0.3, 0.75, 0.2, 1)' }, { transform: 'none' }];
  if (Math.abs(a.y - b.y) < 1) {
    // along a row its front runs ahead and its tail catches up
    const right = b.x > a.x,
      from = right ? a.x + (b.x - a.x) * 0.4 : b.x,
      to = right ? b.x + b.w : a.x + a.w + (b.x + b.w - a.x - a.w) * 0.4;
    frames[0].easing = 'cubic-bezier(0.45, 0, 0.6, 0.6)';
    frames.splice(1, 0, {
      offset: 0.42,
      transform: at(from, a.y, to - from),
      easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
    });
  }
  el.animate(frames, { duration: TIME, pseudoElement: '::before' });
}
// a stroke being drawn, from left to right
export function stroke(group) {
  const el = chosen(group);
  if (!el || still.matches) return;
  el.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], {
    duration: 480,
    easing: 'cubic-bezier(0.3, 0.7, 0.3, 1)',
    pseudoElement: '::before',
  });
}

// Any group anywhere: look before the tap does its work, and again after it. Many screens are written anew by a tap, so the group is found by its place.
let before = null;
addEventListener(
  'click',
  e => {
    const g = e.target.closest?.(GROUPS);
    before =
      g && !g.matches('#menu nav')
        ? { g, n: [...document.querySelectorAll(GROUPS)].indexOf(g), name: g.className, was: place(chosen(g)) }
        : null;
  },
  true,
);
addEventListener('click', () => {
  if (!before) return;
  const { g, n, name, was } = before;
  before = null;
  const now = g.isConnected ? g : document.querySelectorAll(GROUPS)[n];
  if (now?.className === name) slide(was, chosen(now));
});

// The front page: the stroke goes to whatever the finger, the mouse or the keyboard is on, and the tap waits until it is there.
export function follow(nav, woken) {
  let busy = 0;
  const go = b => {
    if (!b || b.classList.contains('main')) return;
    const was = place(chosen(nav));
    nav.querySelector('.main')?.classList.remove('main');
    b.classList.add('main');
    slide(was, chosen(nav));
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
