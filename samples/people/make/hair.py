# Hair as a sculptor would do it: a close cap, and broad locks combed over it. A lock starts on the scalp, follows a direction field and hangs free
# where the head curves away.
import os
import numpy as np
from scipy.interpolate import RegularGridInterpolator
from scipy.spatial import cKDTree
import mh
from face import part, spline, hexed

rad = np.radians
LIGHT = os.environ.get('LITE') == '2'  # hair with fewer rings, for figures that move


def unit(x):
    return x / np.maximum(np.linalg.norm(x, axis=-1, keepdims=True), 1e-9)


class Skull:
    def __init__(self, info):
        p, n = info['p'], info['n']
        ey, ex, ez = info['eyes'][0][1], info['eyes'][0][0], info['eyes'][0][2]
        top = p[:, 1].max()
        self.ey, self.top = ey, top
        up = p[p[:, 1] > ey]
        self.c = np.array([0, ey + (top - ey) * 0.22, (up[:, 2].min() + up[:, 2].max()) / 2 - 0.04])
        ears = np.abs(p[:, 0]) > np.abs(p[p[:, 1] > ey + 0.35, 0]).max() + 0.015
        q = p[~ears & (p[:, 1] > ey - 1.2)] - self.c
        d = unit(q)
        tree = cKDTree(d)
        self.th, self.ph = np.linspace(-np.pi, np.pi, 97), np.linspace(-np.pi / 2, np.pi / 2, 49)
        T, P = np.meshgrid(self.th, self.ph, indexing='ij')
        D = np.stack([np.sin(T) * np.cos(P), np.sin(P), np.cos(T) * np.cos(P)], -1)
        dist, i = tree.query(D, k=6)
        w = 1 / (dist + 0.02) ** 2
        R = (np.linalg.norm(q, axis=1)[i] * w).sum(-1) / w.sum(-1)
        self.R = RegularGridInterpolator((self.th, self.ph), R, bounds_error=False, fill_value=None)
        self.size = R[:, 30:].mean()

    def r(self, d):
        d = unit(np.atleast_2d(d))
        return self.R(np.stack([np.arctan2(d[:, 0], d[:, 2]), np.arcsin(np.clip(d[:, 1], -1, 1))], 1))

    def at(self, th, ph, h=0.0):
        th, ph = rad(np.asarray(th, float)), rad(np.asarray(ph, float))
        d = np.stack(np.broadcast_arrays(np.sin(th) * np.cos(ph), np.sin(ph), np.cos(th) * np.cos(ph)), -1)
        s = d.shape
        d = d.reshape(-1, 3)
        return (self.c + d * (self.r(d) + np.broadcast_to(h, s[:-1]).reshape(-1))[:, None]).reshape(s)


# where the hair begins, degrees up from the middle of the head, going round from the forehead (0) to the nape (180)
LINE = {
    'woman': [(0, 33), (12, 32), (24, 29), (36, 24), (50, 15), (62, 6), (72, -6), (80, 2), (96, 9), (112, -8), (130, -30), (155, -40), (180, -41)],
    'man': [(0, 33), (18, 34), (36, 34), (48, 26), (58, 14), (68, -2), (74, -16), (82, -2), (96, 9), (112, -4), (130, -24), (155, -33), (180, -34)],
}


def cap(S, colour, line='woman', h=0.03, puff=None, lift=0.0):
    pts = np.array(LINE[line], float)
    pts[:, 1] += lift
    m, k = 40, 144
    th = np.linspace(-180, 180, k, endpoint=False)
    low = np.interp(np.abs(th), pts[:, 0], pts[:, 1])
    low = np.convolve(np.concatenate([low[-3:], low, low[:3]]), np.ones(7) / 7, 'valid')
    t = np.linspace(0, 1, m) ** 0.9
    ph = 89.5 - (89.5 - low)[None, :] * t[:, None]
    fade = np.clip((1 - t) * 9, 0, 1)[:, None] ** 0.6
    H = h * fade + 0.004 * (1 - fade) - 0.012 * (t[:, None] > 0.999)
    if puff is not None:
        H = H + puff(th[None, :], ph) * fade
    v = S.at(np.broadcast_to(th, ph.shape), ph, H).reshape(-1, 3)
    from face import grid
    f = mh.triangles(grid(m, k))
    n = mh.normals(v, f)
    if (n * (v - S.c)).sum() < 0:
        f, n = f[:, ::-1], -n
    uv = np.stack([np.broadcast_to(th / 9, ph.shape).ravel(), np.broadcast_to(t[:, None], ph.shape).ravel()], 1)
    return part('cap', 'hair', v, f, n, colour, uv=uv)


def lock(S, path, width, thick, colour, tip=None, seed=0, round_=0.5, out=None, crease=0.35):
    """path: points. width, thick: half sizes along it. A leaf shape: rounded outside with a crease down it, flat inside."""
    if LIGHT:
        keep = np.unique(np.r_[0:len(path):3, len(path) - 1])
        path, width, thick = path[keep], width[keep], thick[keep]
        out = out[keep] if out is not None else None
    m = len(path)
    T = unit(np.gradient(path, axis=0))
    O = unit(path - S.c) if out is None else out
    O = unit(O - (O * T).sum(1, keepdims=True) * T)
    B = np.cross(T, O)
    a = np.array([-1, -0.8, -0.42, -0.1, 0.1, 0.42, 0.8, 1, 0.55, 0, -0.55])
    b = np.array([0, 0.55, 1, 1 - crease * 0.35, 1 - crease * 0.35, 1, 0.55, 0, -0.35, -0.45, -0.35])
    k = len(a)
    v = path[:, None] + B[:, None] * (a[None] * width[:, None])[..., None] + O[:, None] * (b[None] * thick[:, None])[..., None]
    v = v.reshape(-1, 3)
    from face import grid
    f = mh.triangles(grid(m, k))
    n = mh.normals(v, f)
    if (n * (v - np.repeat(path, k, 0))).sum() < 0:
        f, n = f[:, ::-1], -n
    n = unit(n * (1 - round_) + np.repeat(O, k, 0) * round_)
    t = np.linspace(0, 1, m)
    c = np.tile(colour, (m * k, 1))
    if tip is not None:
        q = (np.clip((np.repeat(t, k) - 0.45) / 0.5, 0, 1) ** 1.4)[:, None]
        c = c * (1 - q) + tip * q
    c = c * (0.93 + 0.14 * np.random.default_rng(seed).random())
    uv = np.stack([np.tile(a * 0.5 + seed * 1.37, m), np.repeat(t, k)], 1)
    return part('lock', 'hair', v, f, n, c, uv=uv)


def comb(S, start, field, long, h=0.06, hug=1.0, steps=26, low=-0.12, lift=None):
    """start: (degrees round, degrees up). field(p, d, t): which way it wants to go. hug: how far along it keeps to the head."""
    p = S.at(*start, h * 0.3)
    v = np.zeros(3)
    out = [p]
    st = long / steps
    for i in range(1, steps):
        t = i / steps
        d = unit(p - S.c)
        g = np.asarray(field(p, d, t), float)
        on = t < hug and d[1] > low
        if on:
            g = g - (g @ d) * d
        g = unit(g)
        v = unit(v * 0.55 + g * 0.45) if i > 1 else g
        p = p + v * st
        q = p - S.c
        r = np.linalg.norm(q)
        want = S.r(q)[0] + h * min(1, t * 5) + (lift(t) if lift else 0)
        if r < want or on:
            p = S.c + q / r * want
        out.append(p)
    return np.array(out)


def taper(m, w, root=0.55, tip=0.04, belly=0.4):
    t = np.linspace(0, 1, m)
    a = root + (1 - root) * np.clip(t / belly, 0, 1) ** 0.8
    b = np.clip((1 - t) / (1 - belly), 0, 1) ** 0.75
    return w * np.maximum(a * b, tip)


def merge(parts, name='hair'):
    at = np.cumsum([0] + [len(p['v']) for p in parts])
    cat = lambda k: np.concatenate([p[k] for p in parts])
    return dict(name=name, kind=parts[0]['kind'], v=cat('v'), n=cat('n'), c=cat('c'), uv=cat('uv'), f=np.concatenate([p['f'] + a for p, a in zip(parts, at)]))


# ---- styles. Each gives one mesh, in the place of the head that is not posed.

def swept(S, look):
    """Short at the sides, longer on top, brushed off a parting to one side."""
    c, tip, rnd = hexed(look['hair']), hexed(look.get('tips', look['hair'])), np.random.default_rng(3)
    side = look.get('part', 1)
    P = [cap(S, c * 0.8, 'man', 0.035)]
    n = 0

    def field(p, d, t):
        x = d[0] * side
        return np.array([-side * (1.0 if x < 0.62 else -0.2), 0.05 - 0.9 * max(0, -x - 0.1), -0.95 + 0.9 * max(0, d[2]) * (t < 0.35)])
    # sides and back: short, lying down
    for ph, hh, w, L in ((-14, 0.035, 0.1, 0.42), (4, 0.045, 0.11, 0.5), (22, 0.055, 0.12, 0.55), (38, 0.06, 0.13, 0.6)):
        for th in np.arange(-180, 180, 15):
            low = np.interp(abs(th), *np.array(LINE['man']).T)
            if ph < low + 12 or abs(th) < 55:
                continue
            n += 1
            th_ = th + rnd.uniform(-4, 4)
            f = lambda p, d, t: np.array([d[0] * 0.1, -0.75, -0.7 if abs(d[0]) > 0.5 else -0.1])
            path = comb(S, (th_, ph + rnd.uniform(-4, 4)), f, L * rnd.uniform(0.85, 1.1), hh)
            P.append(lock(S, path, taper(26, w, 0.2), taper(26, 0.035, 0.4), c * 0.92, tip, n))
    # the top, from the parting across
    for a, hh, w, L, lo in ((62, 0.1, 0.17, 1.15, 0.1), (74, 0.13, 0.17, 1.2, 0.12), (52, 0.12, 0.17, 1.25, 0.16)):
        for th in np.linspace(-20, 150, 9):
            n += 1
            path = comb(S, (side * (th * 0.75 + 12 + rnd.uniform(-5, 5)), a + rnd.uniform(-4, 4)), field, L * rnd.uniform(0.85, 1.12), hh * rnd.uniform(0.85, 1.2), lift=lambda t, lo=lo: lo * np.sin(np.pi * min(1, t * 1.25)))
            P.append(lock(S, path, taper(26, w * rnd.uniform(0.85, 1.15), 0.6), taper(26, 0.06, 0.7), c, tip, n))
    # the front: up out of the forehead and over
    for i, th in enumerate(np.linspace(34, -30, 8)):
        n += 1
        f = lambda p, d, t: np.array([-side * 1.0, 0.75 * (t < 0.25) - 0.75 * max(0, t - 0.45), 0.5 * (t < 0.2) - 0.35 * (t > 0.3)])
        path = comb(S, (side * th, 46 + rnd.uniform(-2, 3)), f, (0.95 + 0.25 * np.sin(i)) * look.get('fringe', 1), 0.1, lift=lambda t: look.get('volume', 0.2) * np.sin(np.pi * min(1, t * 1.1 + 0.06)))
        P.append(lock(S, path, taper(26, 0.16, 0.5, belly=0.3), taper(26, 0.07, 0.6), c, tip, n))
    for th, L, x in ((-24, 0.62, -0.55), (-33, 0.72, -0.4)):  # and a few that fall forward
        n += 1
        path = comb(S, (side * th, 47), lambda p, d, t: np.array([side * x, -1, 0.35]), L, 0.09, hug=0.5)
        P.append(lock(S, path, taper(26, 0.075, 0.5, belly=0.3), taper(26, 0.035, 0.6), c, tip, n))
    return merge(P)


def messy(S, look):
    """Medium length and never combed: everything falls away from the crown, the front to one side over the brow."""
    c, tip, rnd = hexed(look['hair']), hexed(look.get('tips', look['hair'])), np.random.default_rng(look.get('seed', 11))
    side = look.get('part', 1)
    crown = unit(np.array([0.12 * side, 0.93, -0.32]))
    P = [cap(S, c * 0.75, 'man', 0.05, lambda th, ph: 0.1 * np.clip((ph - 40) / 30, 0, 1) + 0 * th)]
    n = 0
    m = look.get('many', 150)
    pts = []
    for i in range(m):
        y = 1 - (i + 0.5) / m * 1.45
        a = i * 2.39996
        q = np.array([np.cos(a) * np.sqrt(max(0, 1 - y * y)), y, np.sin(a) * np.sqrt(max(0, 1 - y * y))])
        th, ph = np.degrees(np.arctan2(q[0], q[2])), np.degrees(np.arcsin(y))
        if ph > np.interp(abs(th), *np.array(LINE['man']).T) + 3:
            pts.append((ph, th, q))
    for ph, th, q in sorted(pts, key=lambda x: x[0]):
        n += 1
        front = np.clip((q[2] - 0.25) / 0.5, 0, 1)
        up = np.clip((ph - 10) / 60, 0, 1)

        def f(p, d, t):
            away = d - crown * (d @ crown)
            g = unit(away + 1e-6) * 0.9 * np.clip(d[1] + 0.35, 0, 1) + np.array([0, -0.6, 0]) - np.array([d[0], 0, d[2]]) * 0.5 * max(0, t - 0.6)
            return g + front * np.array([-side * 0.75, -0.1 - 0.5 * t, 0.5 * (1 - t)])
        back = np.clip((-q[2] - 0.1) / 0.5, 0, 1)
        L = (0.55 + 0.85 * up + 0.05 * front + 0.4 * back) * rnd.uniform(0.82, 1.18) * look.get('long', 1)
        lift = (0.03 + 0.07 * up) * np.clip((86 - ph) / 25, 0, 1)
        path = comb(S, (th, ph), f, L, 0.05 + 0.08 * up, hug=1.0 if front < 0.3 else 0.9, low=-0.75, lift=lambda t: lift * np.sin(np.pi * min(1, t * 1.1)) + (0.1 if ph > 70 else 0) * (1 - t))
        q_ = path - S.c
        high = np.linalg.norm(q_, axis=1) - S.r(q_)
        if high[q_[:, 1] > 0.15].max(initial=0) > 0.245:  # it would stand off in a loop
            continue
        w = (0.105 + 0.035 * up) * rnd.uniform(0.7, 1.2)
        P.append(lock(S, path, taper(26, w, 0.12, 0.03, 0.42), taper(26, 0.04, 0.2, 0.04, 0.4), c, tip, n, 0.7, crease=0.1))
    return merge(P)


def tied(S, look, knot=(180, 6), pull=0.16, tail='pony', strands=True):
    """Combed back to a knot: a ponytail, a bun or a braid."""
    c, tip, rnd = hexed(look['hair']), hexed(look.get('tips', look['hair'])), np.random.default_rng(8)
    K = S.at(*knot, pull)
    P = [cap(S, c * 0.85, 'woman', 0.04)]
    n = 0
    line = np.array(LINE['woman'], float)
    for th in np.arange(-180, 180, 7.5):
        for ring in range(3):
            low = np.interp(abs(th), *line.T)
            ph = low + 2 + ring * 21 + rnd.uniform(-3, 3)
            if ph > 80:
                continue
            start = S.at(th, ph)
            far = np.linalg.norm(K - start)
            if far < 0.35:
                continue
            n += 1
            to = lambda p, d, t: (K - p) + np.array([0, 0.75 * max(0, d[2]) * (1 - t), 0])
            path = comb(S, (th, ph), to, far * 1.24, 0.045 + 0.012 * ring, lift=lambda t: look.get('volume', 0.05) * np.sin(np.pi * t))
            end = np.argmin(np.linalg.norm(path - K, axis=1)) + 1
            path = spline(np.concatenate([path[:max(4, end)][::3], [K]]), 26)
            w = np.interp(np.linspace(0, 1, 26), [0, 0.22, 0.8, 1], [0.08, 1, 0.6, 0.25]) * 0.125
            P.append(lock(S, path, w, w * 0.2, c, None, n, 0.75))
    D = unit(K - S.c)
    if tail == 'pony':
        for i in range(15):
            n += 1
            a = i * 2.4
            r = np.sqrt((i + 0.5) / 15) * 0.17
            off = np.array([np.cos(a) * r, np.sin(a) * r * 0.4, np.sin(a) * r * 0.6])
            L = look.get('long', 2.1) * rnd.uniform(0.8, 1.05)
            pts = [K, K + D * 0.2 + off * 0.6 + [0, 0.06, 0], K + D * 0.34 + off * 1.15 + [0, -L * 0.25, 0], K + D * 0.3 + off * 1.3 + [0, -L * 0.6, 0], K + D * 0.2 + off * 0.7 + [rnd.uniform(-0.08, 0.08), -L, 0.05]]
            path = spline(pts, 34)
            O = unit(off + D * 0.12 + 1e-4)
            P.append(lock(S, path, taper(34, 0.13, 0.35, 0.03, 0.45), taper(34, 0.07, 0.5, 0.03, 0.45), c, tip, n, 0.55, out=np.tile(O, (34, 1))))
    if tail == 'bun':
        for i in range(11):
            n += 1
            a = i / 11 * 2 * np.pi
            t = np.linspace(0, 1, 24)
            sidev = unit(np.cross(D, [0, 1, 0]))
            upv = np.cross(sidev, D)
            ang = a + t * 2.3
            R = look.get('bun', 0.3) * (0.95 - 0.55 * t)
            path = K + D * (0.06 + 0.3 * np.sin(np.pi * (t * 0.62 + 0.1)))[:, None] + sidev * (np.cos(ang) * R)[:, None] + upv * (np.sin(ang) * R)[:, None]
            O = unit(path - (K + D * 0.05))
            P.append(lock(S, path, taper(24, 0.14, 0.6, 0.1, 0.4), taper(24, 0.07, 0.6, 0.1, 0.4), c, None, n, 0.5, out=O))
    if tail == 'braid':
        L = look.get('long', 3.6)
        m = 90
        t = np.linspace(0, 1, m)
        sh = look.get('over', 0)  # brought forward over a shoulder
        spine = spline([K, K + D * 0.17 + [0, -0.15, 0], K + D * 0.16 + [sh * 0.45, -0.75, 0.0], K + D * 0.1 + [sh * 1.0, -1.35, 0.35 * abs(sh)], K + [sh * 1.12, -L * 0.62, 1.55 * abs(sh)], K + [sh * 1.05, -L, 1.85 * abs(sh)]], m)
        sidev = np.array([1.0, 0, 0]) if not sh else unit(np.array([0.8, 0, -0.6 * np.sign(sh)]))
        outv = unit(spine - (S.c + [0, 0, 0]) * [1, 0, 1] - spine * [0, 1, 0])
        fat = 0.15 * (1 - 0.45 * t)
        turns = 8.5
        for j in range(3):
            n += 1
            w = 2 * np.pi * (turns * t + j / 3)
            path = spine + sidev * (np.sin(w) * fat * 0.85)[:, None] + outv * (np.sin(2 * w) * fat * 0.42)[:, None]
            P.append(lock(S, path, fat * 0.72, fat * 0.55, c, None, n, 0.25, out=unit(outv + 0.5 * (path - spine) / fat[:, None])))
        for j in range(5):
            n += 1
            e = spine[-1]
            q = spline([e + [0, 0.05, 0], e + [np.cos(j * 1.3) * 0.05, -0.15, np.sin(j * 1.3) * 0.05], e + [np.cos(j * 1.3) * 0.02, -0.42, 0.02]], 14)
            P.append(lock(S, q, taper(14, 0.055), taper(14, 0.035), c, tip, n))
        P.append(band(S, spine[-3], unit(spine[-1] - spine[-6]), 0.075, look))
    if strands:
        for sgn in (1, -1):
            for th, L, w, z in ((17, 1.35, 0.085, 0.2), (28, 1.05, 0.06, 0.12), (66, 0.95, 0.04, 0.05)):
                n += 1
                L *= look.get('loose', 1) * (1 if sgn > 0 else 0.86)
                path = comb(S, (sgn * th, 33 if th < 60 else 8), lambda p, d, t: np.array([sgn * (0.95 if t < 0.35 else -0.05 - 0.25 * t), -1, 0.3 if t < 0.3 else 0]), L, 0.07, hug=0.3)
                P.append(lock(S, path, taper(26, w, 0.5, belly=0.3), taper(26, w * 0.45, 0.5), c, tip, n))
    if tail in ('pony', 'bun'):
        P.append(band(S, K + D * 0.02, D, 0.12 if tail == 'pony' else 0.17, look))
    return merge(P)


def band(S, at, d, r, look):
    a = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    s = unit(np.cross(d, [0.1, 1, 0.2]))
    u = np.cross(s, d)
    rows = []
    for x, k in ((-0.05, 0.92), (-0.04, 1.08), (0.0, 1.15), (0.04, 1.08), (0.05, 0.92)):
        rows.append(at + d * x + (s * np.cos(a)[:, None] + u * np.sin(a)[:, None]) * r * k)
    from face import grid
    v = np.concatenate(rows)
    f = mh.triangles(grid(5, 24))
    n = mh.normals(v, f)
    if (n * (v - at)).sum() < 0:
        f, n = f[:, ::-1], -n
    return part('band', 'hair', v, f, n, hexed(look.get('band', 0x20242C)))


def bob(S, look):
    """To the jaw and turned in, with a fringe."""
    c, tip, rnd = hexed(look['hair']), hexed(look.get('tips', look['hair'])), np.random.default_rng(5)
    P = [cap(S, c * 0.8, 'woman', 0.06)]
    n = 0
    end = S.ey - look.get('to', 0.98)
    for ring, (ph, h, gap) in enumerate(((14, 0.08, 11), (36, 0.12, 11), (58, 0.16, 13), (76, 0.19, 20))):
        for th in np.arange(-180, 180, gap):
            if abs(th) < (64, 54, 46, 40)[ring]:
                continue
            n += 1
            low = max(ph, np.interp(abs(th), *np.array(LINE['woman']).T) + 4)
            a = rad(th + rnd.uniform(-2, 2))
            st = S.at(np.degrees(a), low, h * 0.4)
            out_ = np.array([np.sin(a), 0, np.cos(a)])
            e = end + rnd.uniform(-0.05, 0.07) + 0.16 * max(0, -np.cos(a))
            wide = (S.r(np.array([np.sin(a), 0.05, np.cos(a)]))[0] + h + 0.1)
            C = np.array([S.c[0], 0, S.c[2]])
            pts = [st]
            for q in np.arange(low - 14, 4, -14):
                pts.append(S.at(np.degrees(a), q, h + 0.03))
            y0 = pts[-1][1]
            for k, r in ((0.35, 1.0), (0.7, 0.97), (0.92, 0.86), (1.0, 0.74)):
                pts.append(C + out_ * wide * r + [0, y0 + (e - y0) * k, 0])
            path = spline(pts, 30)
            P.append(lock(S, path, taper(30, 0.2, 0.35, 0.3, 0.6), taper(30, 0.065, 0.5, 0.2, 0.6), c, tip, n, 0.6))
    for i, th in enumerate(np.linspace(-58, 58, 13)):
        n += 1
        x = th / 58
        L = 1.12 + 0.05 * np.sin(i * 2.1) + abs(x) ** 3 * 0.62
        path = comb(S, (th * 0.62, 74), lambda p, d, t: np.array([x * 0.8 * (1 - t * 0.7), -0.35 - t * 1.4, 1.3 * (1 - t) ** 1.5]), L * look.get('fringe', 1), 0.16, hug=0.95)
        P.append(lock(S, path, taper(26, 0.14, 0.4, 0.05, 0.72), taper(26, 0.05, 0.6, 0.05, 0.6), c, tip * 0.35 + c * 0.65, n, 0.6))
    return merge(P)


def cropped(S, look):
    """Very short curls with a sharp line round them."""
    c = hexed(look['hair'])
    rnd = np.random.default_rng(4)
    b = rnd.normal(size=(420, 3))
    b = unit(b)
    tree = cKDTree(b)
    H = look.get('high', 0.16)

    def puff(th, ph):
        T, P_ = np.broadcast_arrays(rad(th), rad(ph))
        d = np.stack([np.sin(T) * np.cos(P_), np.sin(P_), np.cos(T) * np.cos(P_)], -1)
        dist = tree.query(d.reshape(-1, 3))[0].reshape(d.shape[:-1])
        up = np.clip((np.degrees(P_) - 8) / 42, 0, 1) ** 0.8
        return H * up + 0.028 * (1 - np.clip(dist / 0.085, 0, 1) ** 2) * (0.25 + up)
    m = cap(S, c, 'man', 0.022, puff)
    m['uv'] = m['uv'] * 0
    return merge([m])


STYLES = dict(messy=messy, swept=swept, pony=tied, bun=lambda S, l: tied(S, l, l.get('knot', (180, -8)), 0.1, 'bun'), braid=lambda S, l: tied(S, l, l.get('knot', (180, -14)), 0.12, 'braid'), bob=bob, cropped=cropped)
