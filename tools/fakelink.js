// Two ends of a pretend connection, for testing online play without a network: delay each way in seconds, jitter on top, and loss from 0 to 1.
// Nothing arrives until pump(now) is called, so a test runs on its own clock.
export function fakeLink({ delay = 0, jitter = 0, loss = 0, rng = Math.random, clock }) {
  const post = [],
    ends = [0, 1].map(i => ({
      send(text) {
        if (ends[i].open && !(rng() < loss)) post.push({ to: 1 - i, at: clock() + delay + rng() * jitter, text });
      },
      close() {
        for (const e of ends) {
          if (e.open) e.onClose?.();
          e.open = false;
        }
      },
      open: true,
      onMessage: null,
      onClose: null,
    }));
  return {
    ends,
    set(o) {
      ({ delay = delay, jitter = jitter, loss = loss } = o);
    },
    pump(now) {
      for (let i = 0; i < post.length; i++)
        if (post[i].at <= now) {
          const [m] = post.splice(i--, 1);
          if (ends[m.to].open) ends[m.to].onMessage?.(m.text);
        }
    },
  };
}
