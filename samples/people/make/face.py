# From the base body to a drawn person: skin that takes the light smoothly, lips, eyes, lids and brows.
import os
import numpy as np
from scipy.interpolate import LinearNDInterpolator
from scipy.spatial import cKDTree
import mh

LITE = bool(os.environ.get('LITE'))  # a quarter of the triangles, for turning people round in the browser
hexed = lambda h: ((np.array([h >> 16, (h >> 8) & 255, h & 255]) / 255) ** 2.2)


def part(name, kind, v, tri, n, c, uv=None, dir=None, **more):
    n_ = len(v)
    c = np.broadcast_to(np.asarray(c, float), (n_, 3))
    return dict(name=name, kind=kind, v=v, f=tri, n=n, c=c, uv=np.zeros((n_, 2)) if uv is None else uv, **more)


def spline(pts, m):
    """Catmull-Rom through the points, m points along it."""
    p = np.asarray(pts, float)
    p = np.concatenate([2 * p[:1] - p[1:2], p, 2 * p[-1:] - p[-2:-1]])
    t = np.linspace(0, len(p) - 3 - 1e-9, m)
    i = t.astype(int)
    u = (t - i)[:, None]
    a, b, c, d = p[i], p[i + 1], p[i + 2], p[i + 3]
    return 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u**2 + (3 * b - a - 3 * c + d) * u**3)


def ribbon(line, up, width, out, thick=0.006):
    """A brush stroke lying on a surface: line, which way is up, how wide above and below the line, which way is out."""
    m = len(line)
    up = np.broadcast_to(up, line.shape)
    a = line + up * width[0][:, None]
    b = line - up * width[1][:, None]
    mid = (a + b) / 2 + out * thick
    v = np.concatenate([a, mid, b])
    f = []
    for r in range(2):
        for i in range(m - 1):
            p, q = r * m + i, (r + 1) * m + i
            f += [[p, q, p + 1], [p + 1, q, q + 1]]
    f = np.array(f)
    n = mh.normals(v, f)
    if (n * np.concatenate([out] * 3)).sum() < 0:
        f = f[:, ::-1]
        n = -n
    return v, f, n


class Front:
    """The face as seen from the front: how far out the skin is at x, y."""

    def __init__(self, v, n):
        ok = (n[:, 2] > 0.12) & (v[:, 2] > 0.35)
        self.z = LinearNDInterpolator(v[ok, :2], v[ok, 2])
        self.n = LinearNDInterpolator(v[ok, :2], n[ok])

    def on(self, xy, lift=0.0):
        xy = np.asarray(xy, float)
        n = self.n(xy)
        n /= np.linalg.norm(n, axis=1, keepdims=True)
        return np.concatenate([xy, self.z(xy)[:, None]], 1) + n * lift, n


def opening(p, q, e, r, m=44):
    """Looks at an eye straight from the front and finds the edge of the lids: x, y of the upper and the lower edge, from the nose outwards."""
    s = np.sign(e[0])
    tri = mh.triangles(q)
    near = (np.abs(p[tri] - e).max(2) < 0.42).all(1)
    A, B, C = (p[tri[near][:, k]] for k in range(3))
    xs, ys = np.linspace(-0.24, 0.3, 90) * s + e[0], np.linspace(-0.17, 0.2, 90) + e[1]
    X, Y = np.meshgrid(xs, ys, indexing='ij')
    X, Y = X.ravel(), Y.ravel()
    z = np.full(len(X), -9.0)
    for a, b, c in zip(A, B, C):
        d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9:
            continue
        k = (X >= min(a[0], b[0], c[0])) & (X <= max(a[0], b[0], c[0])) & (Y >= min(a[1], b[1], c[1])) & (Y <= max(a[1], b[1], c[1]))
        if not k.any():
            continue
        u = ((X[k] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y[k] - a[1])) / d
        w = ((b[0] - a[0]) * (Y[k] - a[1]) - (X[k] - a[0]) * (b[1] - a[1])) / d
        ok = (u >= -1e-6) & (w >= -1e-6) & (u + w <= 1 + 1e-6)
        ii = np.where(k)[0][ok]
        z[ii] = np.maximum(z[ii], a[2] + u[ok] * (b[2] - a[2]) + w[ok] * (c[2] - a[2]))
    rr = r**2 - (X - e[0]) ** 2 - (Y - e[1]) ** 2
    seen = ((rr > 0) & (e[2] + np.sqrt(np.maximum(rr, 0)) > z)).reshape(90, 90)
    Z = z.reshape(90, 90)
    col = np.where(seen.sum(1) >= 2)[0]
    top, bot, zt, zb = [], [], [], []
    for c in col:
        k = np.where(seen[c])[0]
        top.append(ys[k.max()]), bot.append(ys[k.min()])
        zt.append(Z[c, min(89, k.max() + 3)]), zb.append(Z[c, max(0, k.min() - 3)])
    x = xs[col]
    u = np.linspace(-1, 1, len(x))
    U = np.linspace(-1, 1, m)
    fit = lambda y, k: np.polyval(np.polyfit(u, y, k), U)
    X = np.interp(U, u, x)
    hi, lo = fit(top, 5), fit(bot, 5)
    return np.stack([X, np.maximum(hi, lo), fit(zt, 4)], 1), np.stack([X, np.minimum(hi, lo), fit(zb, 4)], 1)


def join(parts):
    """Things drawn the same way go into one mesh."""
    out, by = [], {}
    for p in parts:
        key = p['kind'] if p['kind'] in ('ink', 'eye') else id(p)
        by.setdefault(key, []).append(p)
    for g in by.values():
        if len(g) == 1:
            out += g
            continue
        at = np.cumsum([0] + [len(p['v']) for p in g])
        cat = lambda k: np.concatenate([p[k] for p in g])
        out.append(dict(name=g[0]['kind'], kind=g[0]['kind'], v=cat('v'), n=cat('n'), c=cat('c'), uv=cat('uv'), f=np.concatenate([p['f'] + a for p, a in zip(g, at)])))
    return out


def grid(m, k):
    f = [[a * k + b, a * k + (b + 1) % k, (a + 1) * k + (b + 1) % k, (a + 1) * k + b] for a in range(m - 1) for b in range(k)]
    return np.array(f)


def ball(c, r, m=24, k=48):
    """An eyeball. Its uv says how far across and up from straight ahead, 1 at the edge."""
    a, b = np.meshgrid(np.linspace(0, np.pi * 0.62, m), np.linspace(0, 2 * np.pi, k, endpoint=False), indexing='ij')
    n = np.stack([np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)], -1).reshape(-1, 3)
    return c + n * r, mh.triangles(grid(m, k)), n


def head_of(v, look, turn=np.eye(3), gaze=(0, 0)):
    """The parts of a head, worked out facing forwards. v: the base vertices before posing."""
    skin, lipc = hexed(look['skin']), hexed(look['lip'])
    warm = hexed(look.get('warm', 0xC4553F))
    f = mh.group('body')
    y = v[f][:, :, 1].min(1)
    neck = mh.joint(v, 'neck01____head')[1] - 0.55
    f = f[y > neck]
    up = np.linalg.norm(mh.target('mouth/mouth-upperlip-volume-incr'), axis=1)
    lo = np.linalg.norm(mh.target('mouth/mouth-lowerlip-volume-incr'), axis=1)
    isup, islo = np.minimum(1, up / up.max() * 2.4), np.minimum(1, lo / lo.max() * 2.4)
    p, q, a, b, ids = mh.pick(v, f, isup, islo)
    who = np.arange(len(p), dtype=float)
    for _ in range(1 if LITE else 2):
        p, q, a, b = mh.finer(p, q, a, b)
    n = mh.normals(p, q)
    a, b = mh.relax(np.stack([a, b], 1), q, 5, 0.5).T
    eyes = [mh.joint(v, f'eye.{s}____head') for s in 'LR']
    ey, ex = eyes[0][1], eyes[0][0]
    # the light falls on calmer planes than the skin has, so the edge of the shadow is one clean line. Nose, lids and ears keep more of their own.
    ear = np.clip((np.abs(p[:, 0]) - (np.abs(p[:, 0]).max() - 0.2)) / 0.08, 0, 1)
    mouth = np.clip(1 - np.hypot(p[:, 0] / 0.32, (p[:, 1] - (ey - 0.62)) / 0.2), 0, 1) * (p[:, 2] > 0.9)
    calm = mh.relax(n, q, look.get('calm', 14) // (3 if LITE else 1), 0.6, fixed=np.clip(ear + mouth * 0.7, 0, 1))
    calm /= np.linalg.norm(calm, axis=1, keepdims=True)
    # colour: warm where blood is near the skin
    c = np.tile(skin, (len(p), 1))
    front = np.clip((n[:, 2] - 0.05) * 1.6, 0, 1)
    blot = lambda x, yy, rx, ry: np.exp(-(((np.abs(p[:, 0]) - x) / rx) ** 2 + ((p[:, 1] - yy) / ry) ** 2)) * front
    tip = p[np.argmax(np.where(np.abs(p[:, 0]) < 0.1, p[:, 2], -9))]
    k = look.get('blush', 0.22)
    red = blot(ex * 1.45, ey - 0.33, 0.24, 0.15) * k + blot(0, tip[1], 0.13, 0.11) * k * 0.9 + ear * k * 0.8 + blot(0, ey - 1.02, 0.2, 0.09) * k * 0.4
    shade = blot(ex, ey - 0.02, 0.2, 0.13) * look.get('tired', 0.16)
    c = c * (1 - red[:, None]) + (c * 0.35 + warm * 0.65) * red[:, None]
    c = c * (1 - shade[:, None] * np.array([0.45, 0.62, 0.5]))
    if look.get('stubble'):  # jaw, chin and upper lip
        m = blot(0, ey - 1.0, 0.62, 0.26) + blot(0, ey - 0.62, 0.3, 0.09) + np.exp(-(((np.abs(p[:, 0]) - 0.62) / 0.16) ** 2 + ((p[:, 1] - ey + 0.62) / 0.36) ** 2)) * (p[:, 2] > 0.1)
        m = np.clip(m * 1.5 - 0.35, 0, 1)[:, None] * 0.42
        c = c * (1 - m) + hexed(look['stubble']) * m
    # small hollows are darker: nostrils, corners of the mouth, round the ear
    hollow = np.clip(((mh.relax(p, q, 1 if LITE else 5, 0.6) - p) * n).sum(1) / 0.02, 0, 1) * (p[:, 1] > ey - 1.3)
    c = c * (1 - hollow[:, None] * np.array([0.5, 0.72, 0.74]))
    # where the lips meet
    wide = np.abs(p[(b > 0.5) & (p[:, 2] > 1), 0]).max() * look.get('mouth', 0.95)
    pts = []
    for x in np.linspace(-1, 1, 25) * wide * 0.92:
        near = np.abs(p[:, 0] - x) < 0.022
        A, Bm = near & (a > 0.45) & (n[:, 2] > -0.2), near & (b > 0.45) & (n[:, 2] > -0.2)
        if A.any() and Bm.any():
            pts.append([x, (p[A, 1].min() + p[Bm, 1].max()) / 2, max(p[A, 2][np.argmin(p[A, 1])], p[Bm, 2][np.argmax(p[Bm, 1])])])
    pts = np.array(pts)
    seam = np.polyfit(pts[:, 0], pts[:, 1], 4)
    mid = np.abs(p[:, 0]) < 0.12
    top_, low_ = p[mid & (a > 0.5), 1].max() - np.polyval(seam, 0), np.polyval(seam, 0) - p[mid & (b > 0.5), 1].min()
    top_, low_ = top_ * look.get('upper', 0.92), low_ * look.get('lower', 0.95)
    X = p[:, 0] / wide
    bow = np.maximum(1 - np.abs(X) ** 1.7, 0) ** 0.85 * (1 - 0.16 * np.exp(-((X / 0.16) ** 2)))
    full = np.maximum(1 - np.abs(X) ** 2.3, 0) ** 0.8
    Y = p[:, 1] - np.polyval(seam, np.clip(p[:, 0], -wide, wide))
    lip = np.where(Y > 0, top_ * bow - Y, low_ * full + Y)
    lip = np.where((p[:, 2] > pts[:, 2].min() - 0.25) & (np.abs(X) < 1.15) & (np.abs(Y) < 0.5), lip, -1)
    k = look.get('lips', 0.75)
    mix = np.clip(hexed(look['skin']) * (1 - k) + lipc * k, 0, 1) ** (1 / 2.2) * 255
    code = float((int(mix[0]) << 16) + (int(mix[1]) << 8) + int(mix[2]) + (1 << 24))
    kind = np.stack([lip, np.full(len(p), code)], 1)
    parts = [part('skin', 'skin', p, mh.triangles(q), calm, c, uv=kind, real=n)]
    F = Front(p, n)
    ink = hexed(look.get('ink', 0x20140F))

    for s, e, side in zip((1, -1), eyes, 'lr'):
        r = 0.137
        bv, bf, bn = ball(np.zeros(3), r)
        g = mh.rot([0, 1, 0], gaze[0]) @ mh.rot([1, 0, 0], -gaze[1])
        uv = bn[:, :2] / 1.0
        parts.append(part('eye', 'eye', e + (g @ bv.T).T, bf, (g @ bn.T).T, hexed(look['eyes']), uv=uv, front=True))
        hi, lo = opening(p, q, e, r)
        # the upper lid: the strongest line of the face, thickening outwards, with a small wing
        wing = look.get('wing', 0.05)
        d = hi[-1] - hi[-8]
        d = d / np.linalg.norm(d)
        far = [hi[-1] + (d * [1, 0.55, 1] + np.array([0, 0.16 * x, -0.12])) * wing * x for x in (0.5, 1)]
        L = spline(np.concatenate([hi[::6], hi[-1:], far]), 60)
        t = np.linspace(0, 1, 60)
        w = look.get('lash', 0.02) * np.interp(t, [0, 0.12, 0.55, 0.84, 1], [0.25, 0.6, 1, 1.25, 0.05])
        out = np.stack([(L[:, 0] - e[0]) * 1.5, np.full(60, 0.25), np.full(60, 1.0)], 1)
        out /= np.linalg.norm(out, axis=1, keepdims=True)
        parts.append(part('lash', 'ink', *ribbon(L + out * (0.034 if LITE else 0.022), np.array([0.25 * s, 1.0, 0]), (w * 1.15, w * 0.45), out, 0.004), ink))
        # the lower one only hints, from the middle outwards
        k = lo[14:-1]
        w = 0.0052 * np.sin(np.pi * np.linspace(0.02, 0.9, len(k))) ** 0.8
        o2 = np.tile([0.3 * s, -0.1, 1.0], (len(k), 1))
        parts.append(part('lash', 'ink', *ribbon(k + o2 * (0.024 if LITE else 0.014), np.array([0, 1.0, 0]), (w, w), o2, 0.002), skin * 0.18))
        # the fold above the lid: one thin line
        t = np.linspace(0, 1, 30)
        fold = spline(hi[::6], 30)[:, :2] + np.stack([np.zeros(30), look.get('fold', 0.05) * (0.55 + 0.6 * np.sin(np.pi * np.clip(t * 0.9 + 0.1, 0, 1)))], 1)
        P, N = F.on(fold[4:], 0.008)
        w = 0.0048 * np.sin(np.pi * np.linspace(0.03, 0.97, len(P)))
        parts.append(part('fold', 'ink', *ribbon(P, np.array([0, 1.0, 0]), (w, w), N, 0.002), skin * 0.26))
        # brow: one clean shape, blunt at the nose, thickest a third along, drawn out to a point
        B = look['brow']
        L = spline(np.array([(ex + dx, ey + dy) for dx, dy in B['line']]), 60)
        L[:, 0] *= s
        t = np.linspace(0, 1, 60)
        w = B.get('wide', 0.034) * np.interp(t, [0, 0.03, 0.3, 0.6, 1], [0.45, 0.72, 1, 0.72, 0.02])
        P, N = F.on(L, 0.006)
        parts.append(part('brow', 'ink', *ribbon(P, np.array([-0.35 * s, 1.0, 0]), (w * 0.62, w * 0.75), N, 0.006), hexed(look.get('browc', look['hair']))))
    # the line between the lips
    X = np.linspace(-wide * 0.93, wide * 0.93, 48)
    zf = np.polyval(np.polyfit(pts[:, 0], pts[:, 2], 4), np.clip(X, pts[0, 0], pts[-1, 0]))
    L = np.stack([X, np.polyval(seam, np.clip(X, pts[0, 0], pts[-1, 0])), zf], 1)
    k_ = np.clip((np.abs(X) - wide * 0.82) / (wide * 0.16), 0, 1)
    L[:, 1] += k_ * look.get('smile', 0.01)
    L[:, 2] -= k_**2 * 0.03
    L[:, 2] += 0.014
    w = 0.0075 * (0.45 + 0.55 * np.abs(np.cos(X / wide * 3.0)) ** 0.8) * np.clip((1 - np.abs(X / X[-1])) * 6, 0, 1) + 0.0012
    parts.append(part('lipline', 'ink', *ribbon(L, np.array([0, 1.0, 0]), (w, w), np.tile([0, 0, 1.0], (48, 1)), 0.002), lipc * 0.14))
    near = (np.abs(p[:, 0]) > 0.03) & (np.abs(p[:, 0]) < 0.16) & (p[:, 1] < tip[1] + 0.02) & (p[:, 1] > tip[1] - 0.16) & (p[:, 2] > tip[2] - 0.3)
    for s in (1, -1):
        m = near & (p[:, 0] * s > 0) & (hollow > 0.35) & (n[:, 1] < 0.2)
        if m.sum() < 6:
            continue
        h = p[m]
        x0, x1 = np.percentile(np.abs(h[:, 0]), (20, 90))
        yy, zz = h[:, 1].mean(), np.percentile(h[:, 2], 75)
        L = spline([[s * x0, yy, zz], [s * (x0 + x1) / 2, yy + 0.014, zz - 0.01], [s * x1, yy + 0.002, zz - 0.035]], 14) + [0, 0, 0.012]
        w = 0.0105 * np.sin(np.pi * np.linspace(0.12, 0.95, 14)) ** 0.7
        parts.append(part('nostril', 'ink', *ribbon(L, np.array([0, 1.0, 0]), (w, w), np.tile([0, -0.3, 0.95], (14, 1)), 0.002), skin * np.array([0.2, 0.1, 0.09])))
    parts = join(parts)
    return parts, F, dict(p=p, q=q, n=n, eyes=eyes, tip=tip, neck=neck)
