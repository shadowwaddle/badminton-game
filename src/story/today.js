// Leaving in the middle, and coming back to the same line. Of a day only this is kept: how everything was that morning, every answer and every result
// since then, and how many lines were read after the last of them. To come back, the day is told again without showing it, up to that place.
export class Left extends Error {} // somebody goes back to the menu
export class Changed extends Error {} // the story was rewritten since: the day has to begin again
const copy = v => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
const QUIET = () => {};

// store(day): called whenever something has happened. day: { done, read, part, clock }
export function memory(store) {
  let done = [], // [what was asked, the answer, and for a match its points]
    at = 0, // how many of them have been told again
    read = 0, // lines since the last answer
    seen = 0,
    part = null, // a match that was left: { id, score, server, points, over }
    clock = null, // seconds on the clock that runs while they talk
    again = false, // it is being told again, and nothing is shown
    last = new Map(), // what has to be on the wall and on the people when it goes on
    stage = [], // what has happened on the stage since it was set
    go = QUIET,
    real = null;
  let gone = new Promise(QUIET);
  const live = p => Promise.race([p, gone]);
  const put = () => {
    if (again) return;
    if (clock !== null) clock = real.clock.left();
    store({ done, read, part, clock });
  };
  // From here on it is played again.
  async function wake() {
    if (!again) return;
    again = false;
    for (const f of last.values()) await live(f());
    for (const f of stage) await live(f());
    if (clock !== null) real.clock.start(clock / 60);
    ((last = new Map()), (stage = []));
  }
  const answer = (what, v, points) => {
    done.push(points ? [what, copy(v), points] : [what, copy(v)]);
    ((at = done.length), (read = seen = 0), (part = null));
    put();
    return v;
  };
  const told = what => {
    const e = done[at++];
    if (e[0] !== what) throw new Changed(`${e[0]} is now ${what}`);
    return e;
  };
  // something that gives an answer
  const asks =
    (what, f) =>
    async (...a) => {
      if (again && at < done.length) return copy(told(what)[1]);
      await wake();
      return answer(what, await live(f(...a)));
    };
  // the same, but it cannot be waited for
  const reads =
    (what, f) =>
    (...a) =>
      again && at < done.length ? copy(told(what)[1]) : answer(what, f(...a));
  // something that is only looked at. instead: what it changes, when it is not shown
  const line =
    (f, instead = QUIET) =>
    async (...a) => {
      if (again) {
        if (at < done.length || ++seen < read || (part && seen <= read)) return void instead(...a);
        await wake();
        read = seen;
      } else read++;
      put();
      return live(f(...a));
    };
  const kept =
    (name, f) =>
    (...a) =>
      again ? void last.set(name, () => f(...a)) : f(...a);
  const staged =
    f =>
    (...a) =>
      again ? void stage.push(() => f(...a)) : f(...a);
  // What was said during the points of a match is thought again: it may have changed something.
  const rethink = (eye, from, points) => {
    const s = [...from];
    for (const p of points) {
      s[p > 0 ? 0 : 1]++;
      eye?.([...s], p > 0, { players: [{ shown: Math.abs(p) - 1 }, { level: {} }] });
    }
  };
  async function match(what, id, o, play) {
    const from = o.from ?? [0, 0];
    if (again && at < done.length) {
      const e = told(what);
      rethink(o.eye, from, e[2] ?? []);
      return copy(e[1]);
    }
    await wake();
    const was = part?.id === id ? part : null,
      points = [...(was?.points ?? [])];
    part = was;
    if (was) rethink(o.eye, from, points);
    if (was?.over) {
      const [a, b] = was.score;
      return answer(
        what,
        {
          won: was.over === 'told' ? null : a > b,
          score: [a, b],
          ...(was.over === 'told' && { stopped: true }),
          shown: 0,
        },
        points,
      );
    }
    const eye = (score, mine, game) => {
      points.push((mine ? 1 : -1) * ((game?.players[0].shown ?? 0) + 1));
      const s = [...score];
      part = {
        id,
        score: s,
        server: game?.server,
        points,
        over: o.one || o.stop?.(s) ? 'told' : game?.phase === 'over' ? 'played' : null,
      };
      put();
      return o.eye?.(score, mine, game);
    };
    return answer(
      what,
      await live(play({ ...o, from: was?.score ?? from, ...(was && { server: was.server }), eye })),
      points,
    );
  }
  const group = (o, wrap, more = {}) =>
    new Proxy(o, {
      get: (_, k) => (k in more ? more[k] : typeof o[k] === 'function' ? wrap(k, (...a) => o[k](...a)) : o[k]),
    });

  return {
    // day: what was kept of it, or nothing for a day that begins
    begin(day) {
      ({ done = [], read = 0, part = null, clock = null } = day ?? {});
      ((at = seen = 0), (last = new Map()), (stage = []));
      again = done.length > 0 || read > 0 || !!part;
      gone = new Promise((_, no) => (go = no));
      gone.catch(QUIET);
      if (!again) put();
    },
    finish: () => (again = false),
    leave: () => go(new Left()),
    live,
    get coming() {
      return again;
    },
    get part() {
      return part;
    },
    // Everything a scene may use (kit.js), made so that it can be told again
    wrap(k) {
      real = k;
      const on = Object.fromEntries('move hold offer racketIn shot ahead clear'.split(' ').map(n => [n, staged(k[n])])),
        walls = Object.fromEntries('paintRules board look bw rule4'.split(' ').map(n => [n, kept(n, k[n])])),
        play = Object.fromEntries('rally corners lesson'.split(' ').map(n => [n, asks(n, k[n])]));
      return {
        ...k,
        ...on,
        ...walls,
        ...play,
        say: line(k.say, (_, text) => stage.push(() => k.things?.(text))),
        tell: line(k.tell, text => stage.push(() => k.things?.(text))),
        paper: line(k.paper),
        shoes: line(k.shoes),
        reel: line(k.reel),
        day: line(k.day, k.today),
        ask: asks('ask', k.ask),
        card: asks('card', k.card),
        match: (id, o = {}) => match('match', id, o, now => k.match(id, now)),
        lena: (o = {}) => match('lena', 'lena', o, k.lena),
        slow: async (id, o = {}) => {
          if (!again || at >= done.length) return asks('slow', k.slow)(id, o);
          const [, best] = told('slow');
          for (let i = 1; i <= best; i++) o.eye?.(i);
          return best;
        },
        open: async (...a) => {
          if (again) return void (stage = [() => k.open(...a)]);
          return live(k.open(...a));
        },
        fixed: { get: reads('fixed', k.fixed.get), set: (...a) => again || k.fixed.set(...a) },
        clock: {
          start: m => ((clock = m * 60), again || k.clock.start(m)),
          skip: m => again || k.clock.skip(m),
          left: reads('clock', k.clock.left),
          stop: () => ((clock = null), again || k.clock.stop()),
          hide: on => again || k.clock.hide?.(on),
        },
        ui: group(k.ui, (_, f) => staged(f), {
          speak: line((...a) => k.ui.speak(...a)),
          card: asks('card', (...a) => k.ui.card(...a)),
          wait: async ms => again || live(k.ui.wait(ms)),
          curtain: async down => again || live(k.ui.curtain(down)),
          get auto() {
            return again ? { on: true } : k.ui.auto;
          },
        }),
        sound: group(k.sound, (n, f) => (n === 'score' ? staged(f) : (...a) => again || f(...a))),
        hall: group(k.hall, (_, f) => staged(f)),
        sfx: group(
          k.sfx,
          (_, f) =>
            (...a) =>
              again || f(...a),
        ),
      };
    },
  };
}
