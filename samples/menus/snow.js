// Snow for the look of that name: a few slow flakes, near ones bigger and softer.
const c = document.getElementById('snow'),
  g = c.getContext('2d'),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  flakes = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    d: Math.random() ** 2,
    p: Math.random() * 7,
  }));
let was = 0;
function draw(t) {
  requestAnimationFrame(draw);
  const on = document.body.dataset.style === 'snow';
  c.hidden = !on;
  if (!on || (still && was)) return;
  const dt = Math.min(0.05, (t - was) / 1000),
    w = innerWidth,
    h = innerHeight,
    k = Math.min(2, devicePixelRatio);
  was = t;
  if (c.width !== Math.round(w * k)) ((c.width = Math.round(w * k)), (c.height = Math.round(h * k)));
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  for (const f of flakes) {
    f.y += (dt * (22 + 55 * f.d)) / h;
    f.x += (dt * (6 + 14 * f.d) * Math.sin(t / 1700 + f.p)) / w;
    if (f.y > 1.02) ((f.y = -0.02), (f.x = Math.random()));
    g.globalAlpha = (0.28 + 0.5 * (1 - f.d)) * (f.x < 0.45 ? 0.25 : 1); // faint behind the words
    g.fillStyle = '#f4f8fb';
    g.beginPath();
    g.arc(f.x * w, f.y * h, 0.9 + 2.9 * f.d, 0, 7);
    g.fill();
  }
}
requestAnimationFrame(draw);
