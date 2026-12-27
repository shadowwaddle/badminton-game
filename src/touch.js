// Two thumbs: a stick on the left half moves, a stick on the right half hits.
import { nudge } from './between.js';
const REACH = 72; // travel of the movement stick
const FLICK = 28,
  STILL = 16, // a thumb this near the middle, and not moving, is resting: see prime() in game.js
  AWAY = 24, // and has left it again out here
  TWICE = 480; // pixels that make a second swipe, and how soon a repeat must follow to be a dive
const SOFT_PUSH = 0.55; // same line as SOFT in game.js: inside it soft steps, outside a push
export const RADIUS = 92,
  SOFT = 54;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Turn a drag (pixels, y down the screen) into a shot. Up sends it up, down sends it down, sideways is flat, short is soft.
// `was` is the current shot: each one is a little sticky, so a wobbling thumb does not flip between them.
export function readShot(dx, dy, was) {
  const len = Math.hypot(dx, dy);
  if (len < (was && was !== 'drop' ? SOFT - 10 : SOFT))
    return { key: 'drop', aim: { x: Math.abs(dx) < 8 ? 0 : clamp(dx / 42, -1, 1), y: clamp(-dy / 48, -1, 1) } };
  const nx = dx / len,
    ny = dy / len,
    flat = was === 'drive' ? 0.42 : was === 'clear' || was === 'smash' ? 0.2 : 0.3;
  if (Math.abs(ny) < flat) return { key: 'drive', aim: { x: Math.sign(nx) * clamp(len / RADIUS, 0.5, 1), y: 0 } };
  const x = Math.abs(nx) < 0.18 ? 0 : clamp((nx - Math.sign(nx) * 0.18) / 0.68, -1, 1); // small wobble still goes straight
  return { key: ny < 0 ? 'clear' : 'smash', aim: { x, y: 0 } };
}

const LABEL = { drop: 'Soft', drive: 'Drive', clear: 'Clear', smash: 'Smash' };

export class Touch {
  // hooks: active(), player(), game()
  constructor(root, hooks) {
    this.hooks = hooks;
    this.move = null;
    this.shot = null;
    this.seen = false;
    this.count = 0;
    this.left = this.stick(root, 'left');
    this.right = this.stick(root, 'right');
    root.addEventListener('pointerdown', e => this.down(e));
    root.addEventListener('pointermove', e => this.drag(e));
    root.addEventListener('pointerup', e => this.up(e, false));
    root.addEventListener('pointercancel', e => this.up(e, true));
  }
  stick(root, side) {
    const el = document.createElement('div');
    el.className = `stick ${side}`;
    el.innerHTML = '<i></i><b></b>';
    root.append(el);
    return { el, knob: el.firstChild, label: el.lastChild };
  }
  place(s, t, R = RADIUS) {
    s.el.classList.toggle('on', !!t);
    if (!t) {
      s.el.classList.remove('charge', 'full');
      s.label.textContent = '';
      return;
    }
    const l = Math.hypot(t.dx, t.dy),
      k = l > R ? R / l : 1;
    s.el.style.left = `${t.x}px`;
    s.el.style.top = `${t.y}px`;
    s.knob.style.transform = `translate(${t.dx * k}px, ${t.dy * k}px)`;
  }
  down(e) {
    if (e.pointerType === 'mouse' || !this.hooks.active()) return;
    e.preventDefault();
    const t = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, at: performance.now(), live: false };
    if (e.clientX < innerWidth / 2) {
      if (!this.move) {
        this.move = Object.assign(t, {
          sx: t.x,
          sy: t.y,
          far: 0,
          last: { x: t.x, y: t.y, t: t.at },
          from: null,
          dir: null,
          armed: false,
          still: { x: t.x, y: t.y, t: t.at },
        });
        this.place(this.left, t, REACH);
      }
    } else if (!this.shot) {
      nudge(this.hooks.game(), this.hooks.player());
      this.shot = t;
      this.place(this.right, t);
      this.tick();
    }
  }
  drag(e) {
    const t = this.find(e);
    if (!t) return;
    t.dx = e.clientX - t.x;
    t.dy = e.clientY - t.y;
    if (t === this.move) {
      const l = Math.hypot(t.dx, t.dy);
      t.far = Math.max(t.far, l);
      this.watch(t, e.clientX, e.clientY);
      if (l > REACH) {
        const k = 1 - REACH / l;
        t.x += t.dx * k;
        t.y += t.dy * k;
        t.dx = e.clientX - t.x;
        t.dy = e.clientY - t.y;
      } // the base trails the thumb, so turning back is instant
      this.place(this.left, t, REACH);
    } else {
      this.place(this.right, t);
      this.tick();
    }
  }
  // The first swipe is a push: it bursts, and holding keeps running. The next one, held or lifted in between, jumps out to a high shuttle.
  watch(t, x, y) {
    const now = performance.now(),
      dt = now - t.last.t,
      dx = x - t.last.x,
      dy = y - t.last.y,
      l = Math.hypot(dx, dy),
      v = l / Math.max(4, dt);
    t.last = { x, y, t: now };
    if (Math.hypot(x - t.still.x, y - t.still.y) > 6) t.still = { x, y, t: now };
    const out = Math.hypot(t.dx, t.dy);
    if (!t.dir) {
      if (out > REACH * 0.55) {
        t.dir = { x: t.dx / out, y: t.dy / out };
        if (now - t.at < 170) t.done = this.again(t.dx, t.dy, this.before);
      }
      return;
    }
    const along = l ? (dx * t.dir.x + dy * t.dir.y) / l : 0;
    if (dt > 60 || v < 0.2 || along < -0.3) {
      t.armed = true;
      t.from = { x, y, t: now };
      if (dt > 60 && along > 0.6) t.from = { x: x - dx, y: y - dy, t: now - 16 };
    } // paused or pulled back: ready for a second one
    if (!t.armed || !t.from) {
      if (out > REACH * 0.55) t.dir = { x: t.dx / out, y: t.dy / out };
      return;
    }
    const sx = x - t.from.x,
      sy = y - t.from.y,
      far = Math.hypot(sx, sy);
    if (far < FLICK) return;
    if (far / Math.max(8, now - t.from.t) > 0.45 && this.again(sx, sy, { ...t.dir, t: now })) {
      t.armed = false;
      t.done = true;
    } else {
      t.armed = false;
      t.dir = out > REACH * 0.55 ? { x: t.dx / out, y: t.dy / out } : null;
    } // somewhere else: just a new push
  }
  // was: the push before this one, { x, y, t }.
  again(dx, dy, was) {
    const l = Math.hypot(dx, dy) || 1,
      same = !!was && (was.x * dx + was.y * dy) / l > 0.6,
      soon = !!was && performance.now() - was.t < TWICE;
    if (!this.hooks.active() || !this.hooks.game().second(this.hooks.player(), dx, dy, same, soon)) return false;
    this.left.el.classList.remove('flash');
    void this.left.el.offsetWidth;
    this.left.el.classList.add('flash');
    return true;
  }
  up(e, cancelled) {
    const t = this.find(e);
    if (!t) return;
    const g = this.hooks.game(),
      p = this.hooks.player(),
      on = this.hooks.active();
    if (t === this.move) {
      // tap: jump on the spot; flick and lift: a burst step, or a jump if already on the way
      this.move = null;
      this.place(this.left, null);
      const now = performance.now(),
        held = now - t.at;
      if (!on || cancelled) return void (p.load = null);
      if (p.load && !(t.far < 12 && held < 240)) return void g.spring(p, t.far < 12 ? 0 : 0.22); // legs loaded: up they go
      const dx = e.clientX - t.sx,
        dy = e.clientY - t.sy,
        l = Math.hypot(dx, dy) || 1,
        was = this.before;
      if (t.far < 12) {
        if (held < 240) g.hop(p);
        return;
      }
      if (!t.done && l > FLICK && held < 220 && (t.dir || !this.again(dx, dy, was))) g.react(p, dx, dy);
      this.before = { ...(t.dir ?? { x: dx / l, y: dy / l }), t: now };
    } else {
      if (on && t.live && p.key) {
        if (cancelled) p.key = null;
        else {
          this.tick(true);
          g.release(p);
        }
      }
      this.shot = null;
      this.place(this.right, null);
    }
  }
  find(e) {
    return this.move?.id === e.pointerId ? this.move : this.shot?.id === e.pointerId ? this.shot : null;
  }
  // Every frame: start the swing as soon as the player is free, and keep the shot in step with the thumb.
  tick(letGo = false) {
    if (this.move) {
      const g = this.hooks.game(),
        p = this.hooks.player(),
        wait = g.phase === 'rally' && g.hitter === p.index;
      const c = g.loading(p);
      this.left.el.classList.toggle('charge', c > 0);
      this.left.el.classList.toggle('full', c >= 1);
      if (c) this.left.el.style.setProperty('--charge', `${c * 360}deg`);
      this.left.el.classList.toggle('push', Math.hypot(this.move.dx, this.move.dy) >= REACH * SOFT_PUSH);
      this.left.el.classList.toggle('long', wait && p.stance === 'long');
      this.left.el.classList.toggle('square', wait && p.stance === 'square');
    }
    const t = this.shot;
    if (!t || !this.hooks.active()) return;
    const g = this.hooks.game(),
      p = this.hooks.player();
    if (!t.live) {
      g.press(p, 'drop');
      t.live = !!p.key;
    }
    // Once the swing is under way a change of shot must last a moment, so lifting the thumb cannot spoil it.
    const now = performance.now(),
      want = readShot(t.dx, t.dy, t.kept?.key);
    if (!t.kept || want.key === t.kept.key || now - t.at < 160) {
      t.kept = want;
      t.changed = 0;
    } else if (!t.changed) t.changed = now;
    else if (now - t.changed > 45 && !letGo) {
      t.kept = want;
      t.changed = 0;
    }
    const s = t.kept;
    if (t.live && p.key) Object.assign(p, s);
    const power = t.live && p.key ? clamp((g.now - p.keyAt) / 0.45, 0, 1) : 0;
    this.right.el.style.setProperty('--power', `${power * 360}deg`);
    this.right.label.textContent =
      s.key === 'smash' && this.pushes(g, p) ? 'Push' : s.key === 'smash' && power < 0.5 ? 'Stick smash' : LABEL[s.key];
  }
  // Down is a smash only when the shuttle will be met high enough; otherwise it is a push.
  pushes(g, p) {
    const c = g.contact(p) ?? g.intercept(p);
    return !!c && !(c.pt.y > 1.9 || (Math.abs(c.pt.z) < 2 && c.pt.y > 1.62));
  }
  axes() {
    const t = this.move,
      l = t ? Math.hypot(t.dx, t.dy) : 0;
    const rest = !!t && (this.hooks.player().load ? l < AWAY : l < STILL && performance.now() - t.still.t > 50);
    return l > 9 ? { x: t.dx / l, y: -t.dy / l, mag: Math.min(1, l / REACH), rest } : { x: 0, y: 0, mag: 0, rest };
  }
  clear() {
    this.move = this.shot = null;
    this.place(this.left, null);
    this.place(this.right, null);
  }
}
