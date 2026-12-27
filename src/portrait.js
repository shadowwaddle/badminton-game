// The drawn faces for dialogue and match cards: the face from face.js with hair, neck and kit round it, in the manner of an anime.
// portrait(look, mood) returns a data URL; keep that signature. moods: neutral, happy, sad, angry, surprised.
import { drawFace, drawBrows, tones, tone, mix, hex, INK } from './face.js';
import { hairOf } from './hair.js';

const PX = 320,
  UNITS = 66,
  cache = new Map();

export function portrait(look, mood = 'neutral') {
  const key = JSON.stringify([look, mood]);
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = PX;
  const g = c.getContext('2d');
  g.scale(PX / UNITS, PX / UNITS);
  g.translate(UNITS / 2, 14.5);
  g.lineJoin = g.lineCap = 'round';
  draw(g, look, mood);
  const url = c.toDataURL();
  cache.set(key, url);
  if (cache.size > 90) cache.delete(cache.keys().next().value);
  return url;
}

function draw(g, k, mood) {
  const t = tones(k.skin),
    woman = !!k.woman,
    line = (p, w = 0.8, c = hex(INK)) => {
      g.lineWidth = w;
      g.strokeStyle = c;
      g.stroke(p);
    },
    fill = (p, c) => {
      g.fillStyle = c;
      g.fill(p);
    },
    P = d => new Path2D(d);

  // ---- a bright hall, out of focus, in a tint of the shirt
  const tint = mix(k.shirt, 0xffffff, 0.74),
    sky = g.createLinearGradient(0, -15, 0, 52);
  sky.addColorStop(0, hex(mix(tint, 0xffffff, 0.5)));
  sky.addColorStop(0.62, hex(tint));
  sky.addColorStop(0.63, hex(mix(tint, k.shirt, 0.22)));
  sky.addColorStop(1, hex(mix(tint, k.shirt, 0.42)));
  g.fillStyle = sky;
  g.fillRect(-34, -16, 68, 70);
  g.fillStyle = hex(k.shirt, 0.5);
  g.fill(P('M-34 -12 L34 -20 V-14.5 L-34 -6.5Z'));
  g.fillStyle = 'rgba(255,255,255,.35)';
  for (const x of [-27, 6, 24]) g.fillRect(x, -16, 1.4, 42.5);

  // ---- neck, shoulders, shirt and collar
  const build = k.build === 'strong' ? 1.14 : k.build === 'slim' ? 0.9 : 1,
    n = (woman ? 6 : 8.4) * (1 + (build - 1) * 0.8),
    S = (woman ? 26 : 30.5) * build,
    lean = { smirk: 2.4, snarl: 2, cheeky: -3, cat: -2.4, pout: 1.6 }[k.mouth] ?? (k.gaze === 'sleepy' ? -2.4 : 0),
    tip = ((mood === 'sad' ? 2.5 : mood === 'happy' ? lean - 1.5 : lean) * Math.PI) / 180,
    // the head leans; the body does not
    leaning = f => {
      g.save();
      g.translate(0, 38);
      g.rotate(tip);
      g.translate(0, -38);
      f();
      g.restore();
    };
  const hair = hairOf(k),
    H = paintHair(g, k);
  leaning(() => H.back(hair.back));

  const neck = P(`M${-n} 28 L${-n} 43 L${-n - 6} 47 H${n + 6} L${n} 43 V28Z`);
  fill(neck, hex(k.skin));
  g.save();
  g.clip(neck);
  fill(P(`M${-n - 2} 26 V36 Q0 50 ${n + 2} 40 V26Z`), hex(t.low));
  g.restore();
  line(P(`M${-n} 30 V43 M${n} 30 V43`));
  line(
    P(`M${-n * 0.62} 41 Q${-n * 0.42} 45 ${-n * 0.16} 47 M${n * 0.62} 41 Q${n * 0.42} 45 ${n * 0.16} 47`),
    0.55,
    hex(t.deep, 0.7),
  ); // the two cords of the neck
  const shirt = P(
    `M${-n - 2} 42.5 C${-n - 7} 45 ${-S * 0.72} 45 ${-S * 0.88} 46.6 Q${-S - 1.6} 48.6 ${-S - 3} 60 H${S + 3} Q${S + 1.6} 48.6 ${S * 0.88} 46.6 C${S * 0.72} 45 ${n + 7} 45 ${n + 2} 42.5 Q0 54 ${-n - 2} 42.5Z`,
  );
  fill(shirt, hex(k.shirt));
  g.save();
  g.clip(shirt);
  pattern(g, k, P);
  fill(P(`M${S * 0.42} 40 L${S * 0.62} 60 H50 V40Z`), hex(0x1a0b3a, 0.22));
  g.restore();
  line(shirt, 0.9);
  const two = k.trim ?? 0xf3eee0,
    dark = mix(two, INK, 0.1),
    top = k.top ?? 'tee';
  if (top === 'polo')
    for (const s of [-1, 1]) {
      const c = P(
        `M${s * (n + 0.4)} 39.6 L${s * (n + 6.4)} 44.4 L${s * (n + 1)} 51.6 Q${s * 3} 51.4 0 48.6 Q${s * (n - 1)} 45 ${s * (n + 0.4)} 39.6Z`,
      );
      fill(c, hex(s > 0 ? dark : two));
      line(c, 0.85);
    }
  else if (top === 'jacket') {
    for (const s of [-1, 1]) {
      const c = P(
        `M${s * (n + 0.6)} 37 Q${s * (n + 3)} 41 ${s * (n + 2.4)} 45 Q${s * 5} 50 ${s * 1.2} 53 L${s * 0.4} 49 Q${s * (n - 1.4)} 45 ${s * (n + 0.6)} 37Z`,
      );
      fill(c, hex(s > 0 ? dark : two));
      line(c, 0.85);
    }
    line(P('M0 49 V60'), 1.6);
    line(P('M0 49 V60'), 0.7, hex(two));
  } else {
    // a round neck, a scooped one, or the V of a dress
    const d =
        top === 'dress'
          ? `M${-n - 2} 42.5 L0 55 L${n + 2} 42.5`
          : `M${-n - 2} 42.5 Q0 ${top === 'sleeveless' ? 58 : 54} ${n + 2} 42.5`,
      inside = P(top === 'dress' ? `${d} Q0 49 ${-n - 2} 42.5Z` : `${d}Z`);
    if (top !== 'tee') fill(inside, hex(k.skin));
    line(P(d), 3.2);
    line(P(d), 1.9, hex(two));
  }
  if (top === 'sleeveless')
    for (const s of [-1, 1]) {
      const c = P(
        `M${s * S * 0.72} 44 Q${s * (S + 2)} 45 ${s * (S + 5)} 60 H${s * S * 0.86} Q${s * S * 0.62} 52 ${s * S * 0.72} 44Z`,
      );
      fill(c, hex(s > 0 ? t.low : k.skin));
      line(c, 0.8);
    }

  leaning(() => {
    // ---- ears, then the head
    const W = woman ? 15.6 : 16,
      m = woman ? 0.93 : 1,
      J = {
        square: [14.6, 12.6, 37.4, 4.8, 41],
        sharp: [13.6, 9.6, 36.8, 1.9, 41.8],
        round: [15, 12.6, 38.6, 4.8, 39.8],
        long: [13.7, 11, 39, 3.2, 43],
      }[k.jaw] ?? [13.6, 9.6, 36.8, 1.9, 41.8],
      [cx, jx, jy, cw] = [J[0] * m, J[1] * m, J[2] - (woman ? 0.8 : 0), J[3] * m],
      cy = J[4] - (woman ? 0.8 : 0);
    for (const s of [-1, 1]) {
      const ear = P(`M${s * (W - 1)} 20 C${s * (W + 4.4)} 17 ${s * (W + 4)} 27 ${s * (W - 1.4)} 29Z`);
      fill(ear, hex(s > 0 ? t.low : k.skin));
      line(ear);
      line(P(`M${s * W} 22 Q${s * (W + 2.2)} 21.5 ${s * (W + 0.6)} 26`), 0.5, hex(t.deep, 0.8));
    }
    const head = P(
      `M${-W} 12 C${-W} 20 ${-W + 0.3} 25 ${-cx} 29.5 Q${-jx} ${jy} ${-cw} ${cy} Q0 ${cy + 1.1} ${cw} ${cy} Q${jx} ${jy} ${cx} 29.5 C${W - 0.3} 25 ${W} 20 ${W} 12 C${W} -9 ${-W} -9 ${-W} 12Z`,
    );
    line(head, 1.7);
    fill(head, hex(k.skin));
    g.save();
    g.clip(head);
    // one flat shadow down the far side
    fill(P(`M20 6 L13.4 13 Q13 22 13.2 26 Q10 33 2.6 ${cy + 0.4} L20 46Z`), hex(t.low, 0.8));
    // and the shadow of the fringe
    g.save();
    g.translate(0.9, 1.9);
    for (const p of hair.front) if (!p.hollow) fill(p.path, hex(t.low, 1));
    g.restore();
    drawFace(g, k, mood, { brows: false });
    g.restore();
    for (const s of k.ears && k.ears !== 'none' ? [-1, 1] : []) {
      const c = P(
        {
          studs: `M${s * 17} 27.6 h.01`,
          hoops: `M${s * 17} 27 a2.3 2.6 0 1 0 .01 0`,
          drops: `M${s * 17} 27.2 v1.2 M${s * 17} 30.6 v1.4`,
        }[k.ears],
      );
      line(c, k.ears === 'hoops' ? 1.7 : 2.9);
      line(c, k.ears === 'hoops' ? 0.9 : 1.9, '#f5c542');
    }

    band(g, k, false);
    H.front(hair.front);
    g.globalAlpha = 0.92;
    drawBrows(g, k, mood);
    g.globalAlpha = 1;
    band(g, k, true);
    glasses(g, k);
    trinket(g, k);
  });
}

// Hair in three flat colours with ink round the whole of it, and a band of shine.
function paintHair(g, k) {
  const c = k.hair,
    low = times(c, 0.8, 0.7, 0.84),
    deep = times(low, 0.8, 0.72, 0.86),
    pale = mix(c, bright(c) < 0.25 ? 0xa9b4ff : 0xffffff, bright(c) < 0.25 ? 0.32 : 0.42),
    ink = hex(mix(c, INK, 0.84)),
    dyed = k.dyed ?? 'none',
    dye = k.dye ?? 0xd8488f;
  const colours = (p, back) => {
    // tips fade into the dye; a streak is one lock; underneath is everything behind
    if (p.solid !== undefined) return hex(p.solid);
    const base = back ? low : c;
    if (dyed === 'under' && back) return hex(mix(dye, 0x1a0b3a, 0.14));
    if (dyed === 'streak' && p.streak && !back) {
      const f = g.createLinearGradient(...(p.tip ?? [0, 0, 0, 9]));
      f.addColorStop(0, hex(base));
      f.addColorStop(0.28, hex(dye));
      return f;
    }
    if (dyed === 'tips' && p.tip) {
      const [x0, y0, x1, y1] = p.tip,
        f = g.createLinearGradient(x0, y0, x1, y1);
      f.addColorStop(0.45, hex(base));
      f.addColorStop(0.85, hex(back ? mix(dye, 0x1a0b3a, 0.14) : dye));
      return f;
    }
    return hex(base);
  };
  const layer = (list, back) => {
    g.lineWidth = 1.7;
    g.strokeStyle = ink;
    for (const p of list) if (!p.hollow) g.stroke(p.path);
    for (const p of list) {
      if (p.hollow) {
        g.lineWidth = 0.6;
        g.stroke(p.path);
        continue;
      }
      g.fillStyle = colours(p, back);
      g.fill(p.path);
      g.save();
      g.clip(p.path);
      if (p.shade) {
        g.fillStyle = hex(
          dyed === 'streak' && p.streak ? mix(dye, 0x1a0b3a, 0.3) : back ? deep : low,
          dyed === 'tips' ? 0.6 : 1,
        );
        g.fill(p.shade);
      }
      if (p.lines) {
        g.lineWidth = 0.42;
        g.strokeStyle = ink;
        g.globalAlpha = 0.6;
        g.stroke(p.lines);
        g.globalAlpha = 1;
      }
      if (p.shine) {
        g.fillStyle = hex(pale, back ? 0.35 : 1);
        g.fill(p.shine);
      }
      g.restore();
      if (p.over || (p.edge && !back)) {
        // one lock over another: ink along its free end only
        g.lineWidth = 0.62;
        g.strokeStyle = ink;
        g.stroke(p.edge ?? p.path);
      }
    }
  };
  return { back: l => layer(l, true), front: l => layer(l, false) };
}
const times = (n, r, g, b) =>
  (Math.round((n >> 16) * r) << 16) | (Math.round(((n >> 8) & 255) * g) << 8) | Math.round((n & 255) * b);
const bright = n => ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255;

// what is worn in the hair
function trinket(g, k) {
  const c = k.band ?? 0xd9548f,
    ink = hex(INK),
    shape = (d, colour, w = 0.8) => {
      const p = new Path2D(d);
      g.lineWidth = w * 2;
      g.strokeStyle = ink;
      g.stroke(p);
      g.fillStyle = colour;
      g.fill(p);
    };
  g.save();
  if (k.headwear === 'bow') {
    g.translate(-10.5, -5.6);
    g.rotate(-0.36);
    for (const s of [-1, 1]) {
      shape(
        `M0 1 Q${s * 3} 5 ${s * 4.4} 10.6 L${s * 7.4} 8.6 Q${s * 5} 3.6 ${s * 1.4} 0Z`,
        hex(mix(c, 0x1a0b3a, 0.22)),
        0.5,
      );
      shape(`M0 0 C${s * 3} -6.4 ${s * 10.6} -7 ${s * 10.4} -1 C${s * 10.8} 5.4 ${s * 3} 5 0 0Z`, hex(c), 0.5);
      shape(`M${s * 1.6} 0 Q${s * 5} -1.8 ${s * 7} -0.8 Q${s * 5} 1 ${s * 1.6} 0Z`, hex(mix(c, 0x1a0b3a, 0.28)), 0);
    }
    shape('M-2 -2.2 Q0 -3 2 -2.2 Q2.8 0 2 2.2 Q0 3 -2 2.2 Q-2.8 0 -2 -2.2Z', hex(mix(c, 0xffffff, 0.16)), 0.45);
  }
  if (k.headwear === 'flower') {
    g.translate(-13.6, 5);
    for (let i = 0; i < 5; i++) {
      g.rotate((Math.PI * 2) / 5);
      shape('M0 0 C-3.8 -2.4 -2.8 -7 0 -6 C2.8 -7 3.8 -2.4 0 0Z', hex(i % 2 ? mix(c, 0xffffff, 0.1) : c), 0.42);
    }
    shape('M-1.6 0 A1.6 1.6 0 1 0 1.6 0 A1.6 1.6 0 1 0 -1.6 0Z', '#f5c542', 0.35);
  }
  if (k.headwear === 'clips') {
    g.translate(-12.4, 7);
    g.rotate(-0.42);
    shape('M-4 -1 H4 Q5 0 4 1 H-4 Q-5 0 -4 -1Z', hex(c), 0.4);
    shape('M-4 2.6 H4 Q5 3.6 4 4.6 H-4 Q-5 3.6 -4 2.6Z', '#fbf8f2', 0.4);
  }
  g.restore();
}

function band(g, k, over) {
  if (!k.headwear || k.headwear === 'none') return;
  const c = k.band ?? 0xd23b34;
  g.strokeStyle = hex(INK);
  g.lineWidth = 0.85;
  if (!over) return;
  if (['bow', 'flower', 'clips'].includes(k.headwear)) return;
  if (k.headwear === 'tied')
    for (const d of [
      'M16 6 Q25 6 29 15 L25.5 17 Q22 10.4 16.4 9.6Z',
      'M16.4 8 Q22 13 22.4 23 L18.8 22 Q19 14.5 15.8 10.6Z',
    ]) {
      const p = new Path2D(d);
      g.fillStyle = hex(mix(c, INK, 0.18));
      g.fill(p);
      g.stroke(p);
    }
  const p = new Path2D('M-17.6 9.4 Q0 -0.6 17.6 9.4 L17.3 5 Q0 -5.4 -17.3 5Z');
  g.fillStyle = hex(c);
  g.fill(p);
  g.save();
  g.clip(p);
  g.fillStyle = hex(mix(c, 0x1a0b3a, 0.26));
  g.fill(new Path2D('M9 -6 L20 -2 V12 L11 8Z'));
  g.fillStyle = 'rgba(255,255,255,.4)';
  g.fill(new Path2D('M-12 -4 L-8.4 -5 L-10 8 L-13.4 9Z'));
  g.restore();
  g.stroke(p);
  if (k.headwear === 'visor') {
    const v = new Path2D('M-16.6 9.6 Q0 -0.4 16.6 9.6 Q19 14.6 14 15.6 Q0 8.6 -14 15.6 Q-19 14.6 -16.6 9.6Z');
    g.fillStyle = hex(mix(c, 0x1a0b3a, 0.12));
    g.fill(v);
    g.stroke(v);
  }
}

function glasses(g, k) {
  if (!k.eyewear || k.eyewear === 'none') return;
  const dark = k.eyewear === 'shades';
  g.strokeStyle = hex(INK);
  g.lineWidth = dark ? 0.9 : 1.05;
  for (const s of [-1, 1]) {
    const p = new Path2D();
    p.roundRect(s * 7.6 - 5.7, dark ? 18.6 : 17.8, 11.4, dark ? 7.4 : 9.6, dark ? [1.4, 1.4, 4, 4] : 3.8);
    g.fillStyle = dark ? 'rgba(24,16,38,.93)' : 'rgba(205,235,255,.16)';
    g.fill(p);
    g.save();
    g.clip(p);
    g.fillStyle = dark ? 'rgba(170,190,255,.32)' : 'rgba(255,255,255,.4)';
    g.fill(new Path2D(`M${s * 7.6 + 1.6} 16 h2.6 l-5 13 h-2.6Z`));
    g.restore();
    g.stroke(p);
    g.stroke(new Path2D(`M${s * 13.3} 20.6 L${s * 16.2} 20`));
  }
  g.stroke(new Path2D('M-1.9 21 Q0 19.8 1.9 21'));
}

// the shirt's pattern, as much of it as shows
function pattern(g, k, P) {
  g.fillStyle = hex(k.trim ?? 0xf3eee0);
  const f = d => g.fill(P(d));
  if (k.pattern === 'panels')
    for (const s of [-1, 1]) {
      const edge = [
          [13.5, 41],
          [15, 47.6],
          [18, 46.4],
          [19.4, 52],
          [22.4, 50.4],
          [23.6, 60],
        ],
        path = edge.map(([x, y]) => `${s * x} ${y}`).join(' L');
      g.fillStyle = hex(tone(k.shirt));
      f(`M${path} H${s * 50} V38Z`);
      g.lineWidth = 1.1;
      g.strokeStyle = hex(k.trim ?? 0xf3eee0);
      g.stroke(P(`M${path}`));
    }
  else if (k.pattern === 'block') f('M-50 40 H50 V50.4 H-50Z');
  else if (k.pattern === 'fade') {
    const c = g.createLinearGradient(0, 43, 0, 60);
    c.addColorStop(0, hex(k.trim, 0));
    c.addColorStop(1, hex(k.trim));
    g.fillStyle = c;
    f('M-50 40 H50 V62 H-50Z');
  } else if (k.pattern === 'pins') for (let x = -33; x < 36; x += 4) g.fillRect(x, 40, 0.7, 20);
  else if (k.pattern === 'argyle')
    for (let x = -32; x <= 32; x += 8) f(`M${x} 44 l4 5 l-4 5 l-4 -5Z M${x + 4} 54 l4 5 l-4 5 l-4 -5Z`);
  else if (k.pattern === 'hearts' || k.pattern === 'petals')
    for (const [x, y] of [
      [-27, 53],
      [-19, 48.6],
      [-13, 56],
      [14, 55],
      [19, 48.6],
      [27, 53],
    ])
      if (k.pattern === 'hearts')
        f(
          `M${x} ${y + 2} C${x - 3.6} ${y - 0.4} ${x - 1.9} ${y - 3} ${x} ${y - 1} C${x + 1.9} ${y - 3} ${x + 3.6} ${y - 0.4} ${x} ${y + 2}Z`,
        );
      else
        for (let i = 0; i < 5; i++) {
          g.beginPath();
          g.ellipse(x + Math.sin(i * 1.2566) * 1.3, y - Math.cos(i * 1.2566) * 1.3, 0.9, 1.2, i * 1.2566, 0, 7);
          g.fill();
        }
  else if (k.pattern === 'split') f('M0 40 H50 V60 H0Z');
  else if (k.pattern === 'stripes') f('M-50 49.4 H50 V51.6 H-50Z');
  else if (k.pattern === 'sash') f('M-22 40 H-13 L6 60 H-6Z');
  else if (k.pattern === 'bolt') f('M22 42 L13 49 H17 L10 60 L25 48.6 H20.5 L28 42Z');
  else if (k.pattern === 'flame') f('M-40 60 L-26 48 L-22 53 L-14 47 L-9 54 L9 54 L15 47 L21 53 L27 48 L40 60Z');
  else if (k.pattern === 'waves')
    f('M-50 48.5 Q-38 46 -26 48.5 T0 48.5 T26 48.5 T50 48.5 V50.3 Q38 48 26 50.3 T0 50.3 T-26 50.3 T-50 50.3Z');
  else if (k.pattern === 'checks')
    for (let y = 0; y < 4; y++) for (let x = -9 + (y % 2); x < 9; x += 2) g.fillRect(x * 5, 42 + y * 5, 5, 5);
  else if (k.pattern === 'tiger')
    for (const s of [-1, 1])
      for (const y of [46, 50]) f(`M${s * 40} ${y - 1.4} L${s * 15} ${y + 2.4} L${s * 40} ${y + 1.4}Z`);
  else if (k.pattern === 'stars' || k.pattern === 'feathers')
    for (const [x, y] of [
      [-24, 50],
      [-16, 47],
      [17, 47],
      [24, 50],
    ])
      f(`M${x} ${y - 2.6} L${x + 1.7} ${y} L${x} ${y + 2.6} L${x - 1.7} ${y}Z`);
  else for (const s of [-1, 1]) f(`M${s * 19} 40 H${s * 22} L${s * 25} 60 H${s * 22}Z`);
}
