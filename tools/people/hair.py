"""Hair and what is worn in it: MH_DATA=~/makehuman-data python3 hair.py [names]   (short, fringe-swept, band ...; without names: everything)

Made on her head, lock by lock, and carried to his by `d.m`: every point keeps its place round the skull and its height above it. `d.band` presses hair flat where
a headband runs. Few big smooth locks that taper into long curved points, some of them flying: `u` tells how far across a lock (0 to 8191) and how far along it, from root
to tip, a point lies, so that src/people/draw.js can draw thin light lines down it; 0, 0 is no lock. A style leaves the front open and hair-fringe-<name> fills it, except for styles that show the brow.
Colours: hair, hair-dark (the cap and the deep layers), hair-light, and for dye: tips (the ends), streak, under (the lowest layer); band for elastics."""
import sys
from functools import lru_cache
import numpy as np
from scipy.interpolate import RegularGridInterpolator
from scipy.spatial import cKDTree
import core
import mh
from tailor import ease_in, grid, normals, outward, unit

rad = np.radians
HEADB, TAIL = core.BONES.index('Head'), core.BONES.index('Ponytail')


class Skull:
    def __init__(self, sex):
        v = core.body(sex)
        q = mh.group('body')
        ids = np.unique(q)
        ids = ids[v[ids][:, 1] > 1.5]
        p = v[ids]
        self.eye = e = mh.joint(v, 'eye.L____head')
        self.top = top = p[:, 1].max()
        up = p[p[:, 1] > e[1]]
        self.c = np.array([0, e[1] + (top - e[1]) * 0.22, (up[:, 2].min() + up[:, 2].max()) / 2 - 0.004])
        ears = np.abs(p[:, 0]) > np.abs(p[p[:, 1] > e[1] + 0.035, 0]).max() + 0.0015
        # the back of the head goes on into the neck
        s = p[~ears & (p[:, 1] > e[1] - 0.12)] - self.c
        d = unit(s)
        tree = cKDTree(d)
        th, ph = np.linspace(-np.pi, np.pi, 97), np.linspace(-np.pi / 2, np.pi / 2, 49)
        T, P = np.meshgrid(th, ph, indexing='ij')
        D = np.stack([np.sin(T) * np.cos(P), np.sin(P), np.cos(T) * np.cos(P)], -1)
        dist, i = tree.query(D, k=6)
        w = 1 / (dist + 0.02) ** 2
        R = (np.linalg.norm(s, axis=1)[i] * w).sum(-1) / w.sum(-1)
        self.R = RegularGridInterpolator((th, ph), R, bounds_error=False, fill_value=None)

    def r(self, d):
        d = unit(np.atleast_2d(d))
        return self.R(np.stack([np.arctan2(d[:, 0], d[:, 2]), np.arcsin(np.clip(d[:, 1], -1, 1))], 1))

    def at(self, th, ph, h=0.0):
        th, ph = np.broadcast_arrays(rad(np.asarray(th, float)), rad(np.asarray(ph, float)))
        d = np.stack([np.sin(th) * np.cos(ph), np.sin(ph), np.cos(th) * np.cos(ph)], -1)
        s = d.shape
        d = d.reshape(-1, 3)
        return (self.c + d * (self.r(d) + np.broadcast_to(h, s[:-1]).reshape(-1))[:, None]).reshape(s)

    def high(self, p):
        q = np.atleast_2d(p) - self.c
        return np.linalg.norm(q, axis=1) - self.r(q)


S = Skull('f')
MAN = Skull('m')
EY = S.eye[1]
# where hair begins (close over the ear, which reaches up to -10, and behind it down to the nape): degrees up from the middle of the head, going round from the brow (0) to the nape (180)
LINE = {
    'soft': [(0, 34), (12, 33), (24, 30), (36, 25), (50, 15), (62, 4), (71, -12), (78, -16), (86, -9), (99, -10), (107, -22), (116, -37), (130, -46), (155, -51), (180, -52)],
    'crop': [(0, 34), (18, 35), (36, 34), (48, 26), (58, 14), (68, -4), (75, -18), (83, -9), (99, -9), (107, -20), (117, -34), (132, -42), (155, -46), (180, -47)],
}


def line(th, kind='soft'):
    a = np.abs((np.asarray(th, float) + 180) % 360 - 180)
    return np.interp(a, *np.array(LINE[kind], float).T)


class Bit:
    """A piece of hair. press: a headband flattens it. tail: 0 to 1, how much each point hangs from the knot."""

    def __init__(self, p, t, colour, n=None, press=True, tail=None, u=None):
        self.p, self.t = p, t
        self.n = normals(p, t) if n is None else n
        self.c = np.array([colour] * len(p), object) if isinstance(colour, str) else np.asarray(colour, object)
        self.u = np.zeros((len(p), 2)) if u is None else np.clip(np.round(np.asarray(u) * 8191), 48, 8191)
        self.press, self.tail = press, np.zeros(len(p)) if tail is None else tail


def rings(m, k, close=True):
    return grid(m, k, close)


def cap(h=0.004, kind='soft', m=11, k=44, colour='hair-dark', puff=None, rise=0.0, edge=0.0012):
    """Close to the head, from the crown to the hairline."""
    th = np.linspace(-180, 180, k, endpoint=False)
    low = line(th, kind) + rise
    low = np.convolve(np.r_[low[-1], low, low[0]], [0.2, 0.6, 0.2], 'valid')
    t = np.linspace(0, 1, m) ** 0.85
    ph = 89.0 - (89.0 - low)[None, :] * t[:, None]
    fade = np.clip((1 - t) * 6, 0, 1)[:, None] ** 0.6
    H = h * fade + edge * (1 - fade)
    if puff is not None:
        H = H + puff(np.broadcast_to(th, ph.shape), ph) * fade
    H[-1] = -0.002
    p = S.at(np.broadcast_to(th, ph.shape), ph, H).reshape(-1, 3)
    f = outward(p, rings(m, k), S.c)
    n = normals(p, f)
    n[-k:] = n[-2 * k:-k]
    return Bit(p, f, colour, n)


def flat_map(p):
    """The head laid flat round its crown, so that a straight line runs over the hair and never across the face."""
    d = unit(np.atleast_2d(p) - S.c)
    r, a = 90 - np.degrees(np.arcsin(np.clip(d[:, 1], -1, 1))), np.arctan2(d[:, 0], d[:, 2])
    return np.stack([r * np.sin(a), r * np.cos(a)], 1)


def drawn_back(knot, h=0.006, kind='soft', rays=52, m=9, deep=0.0030, bulge=0.004, half=0, lift=0.0, shut=0.95, band=5):
    """Hair combed back flat to a knot in broad smooth bands, each `band` rays wide. half: only one side of the head, with a parting in the middle."""
    K = flat_map(S.at(*knot))
    if half:  # from the brow round the side to the nape, and back up the parting
        k = rays - 14
        a = np.linspace(0, 180, k) * half
        g = np.linspace(180 - 36, -38, 16)[1:-1][::-1]
        edge = np.concatenate([S.at(a, line(a, kind)), S.at(np.where(g < 90, 180.0, 0.0), np.where(g < 90, g, 180 - g))])
        free = np.arange(rays) < k
        free[[0, k - 1]] = False
    else:
        th = np.linspace(-180, 180, rays, endpoint=False)
        edge = S.at(th, line(th, kind))
        free = np.ones(rays, bool)
    N = len(edge)
    e = flat_map(edge)
    # the rays where one band ends and the next begins are there twice
    cuts = np.unique(np.round(np.linspace(0, N, round(N / band) + 1)).astype(int))
    ray = np.concatenate([np.arange(a, b + 1) for a, b in zip(cuts[:-1], cuts[1:])]) % N
    across = np.concatenate([np.linspace(0, 1, b - a + 1) for a, b in zip(cuts[:-1], cuts[1:])])
    which = np.concatenate([np.full(b - a + 1, i) for i, (a, b) in enumerate(zip(cuts[:-1], cuts[1:]))])
    rows, t = [], np.linspace(0, 1, m) ** 1.25
    for x in t:
        f = e + (K - e) * x * shut
        r, a = np.hypot(*f.T), np.arctan2(f[:, 0], f[:, 1])
        d = np.stack([np.sin(a) * np.sin(rad(r)), np.cos(rad(r)), np.cos(a) * np.sin(rad(r))], 1)
        H = (h * min(1, x * 5) + bulge * np.sin(np.pi * x) + lift * np.clip(d[:, 1], 0, 1) * np.sin(np.pi * x) if x > 0 else np.where(free, -0.002, 0.0022))[ray]
        H = H + deep * (np.sin(np.pi * across) ** 0.7 - 0.6) * min(1, x * 6) * (1 - 0.6 * x)
        rows.append(S.c + d[ray] * (S.r(d)[ray] + H)[:, None])
    M = len(ray)
    p = np.concatenate(rows)
    f = grid(m, M, close=False)
    f = outward(p, f[which[f % M].max(1) == which[f % M].min(1)], S.c)
    c = np.tile(np.array(['hair', 'hair-dark', 'hair', 'hair'])[which % 4], m).astype(object)
    n = normals(p, f)
    return Bit(p, f, c, unit(n * 0.7 + unit(p - S.c) * 0.3), u=np.stack([np.tile(across, m), np.repeat(t, M)], 1))


def path_of(p, k):
    """k even steps along a path."""
    p = np.asarray(p, float)
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    t = np.linspace(0, d[-1], k)
    return np.stack([np.interp(t, d, p[:, i]) for i in range(3)], 1)


def curve(pts, k=24):
    """A smooth line through points."""
    p = np.asarray(pts, float)
    p = np.concatenate([[2 * p[0] - p[1]], p, [2 * p[-1] - p[-2]]])
    out = []
    n = len(p) - 3
    for i in range(n):
        t = np.linspace(0, 1, 8, endpoint=i == n - 1)[:, None]
        a, b, c, d = p[i:i + 4]
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3))
    return path_of(np.concatenate(out), k)


SECTION = np.array([(-1, 0), (-0.6, 0.66), (0, 1.0), (0.6, 0.66), (1, 0)])


def lock(path, wide, thick, colour='hair', steps=6, tip=0.05, root=0.55, belly=0.4, out=None, soft=0.55, crease=0.0, press=True, tail=None, tips=0.6, blunt=0.0):
    """A leaf of hair along a path: rounded outside, flat inside."""
    p = path_of(path, steps)
    t = np.linspace(0, 1, steps)
    a = root + (1 - root) * np.clip(t / belly, 0, 1) ** 0.8
    b = np.clip((1 - t) / (1 - belly), 0, 1) ** 0.75
    w = np.maximum(a * np.maximum(b, blunt), tip)
    T = unit(np.gradient(p, axis=0))
    O = unit(p - S.c) if out is None else np.broadcast_to(out, p.shape) if np.ndim(out) == 1 else path_of(out, steps)
    O = unit(O - (O * T).sum(1, keepdims=True) * T)
    B = np.cross(T, O)
    s = SECTION.copy()
    s[2, 1] -= crease
    k = len(s)
    v = (p[:, None] + B[:, None] * (s[None, :, 0] * (wide * w)[:, None])[..., None] + O[:, None] * (s[None, :, 1] * (thick * np.maximum(w, 0.3))[:, None])[..., None]).reshape(-1, 3)
    f = rings(steps, k)
    f = np.concatenate([f, [[(steps - 1) * k + a_, (steps - 1) * k + b_, (steps - 1) * k + c_] for a_, b_, c_ in ((0, 1, 4), (1, 2, 4), (2, 3, 4))]])
    f = outward(v, f, np.repeat(p, k, 0))
    n = normals(v, f)
    o = np.repeat(O, k, 0)
    n = unit(n * (1 - soft) + o * soft)
    c = np.array([colour] * len(v), object)
    if tips is not None and colour in ('hair', 'hair-dark', 'hair-light'):
        c[np.repeat(t, k) > tips] = 'tips'
    u = np.stack([np.tile((s[:, 0] + 1) / 2, steps), np.repeat(t, k)], 1)
    return Bit(v, f, c, n, press, None if tail is None else np.repeat(tail(p), k), u)


def big(points, wide, thick, tone='hair', steps=9, tip=0.012, root=0.55, belly=0.42, soft=0.6, **more):
    """One big smooth lock through places on the head, each (degrees round, degrees up, height above the skull), running out into a long point."""
    return lock(curve([S.at(*q) for q in points], 40), wide, thick, tone, steps, tip=tip, root=root, belly=belly, soft=soft, **more)


def ring(n, up, down, h, wide, thick=0.0085, seed=1, front=50, swirl=10, turn=16, fly=0.004, uneven=6, dark=2, steps=8, puff=0.005):
    """n big locks side by side round the head, from `up` degrees to `down` (a number, or by the way round). swirl: how far they lean; turn: how far their ends curve on;
    fly: how far those stand off."""
    rnd = np.random.default_rng(seed)
    out = []
    for i, th in enumerate(np.linspace(front, 360 - front, n)):
        th = (th + 180) % 360 - 180 + rnd.uniform(-3, 3)
        s = np.sign(th) if abs(th) < 150 else 1
        e = (down(th) if callable(down) else down) + rnd.uniform(-uneven, uneven)
        a, bend, off = s * swirl, s * turn * rnd.uniform(0.6, 1.3), fly * rnd.uniform(0.3, 1.7)
        mid = up + (e - up) * 0.45
        q = [(th - a, up, h * 0.45), (th - a * 0.4, up + (mid - up) * 0.5, h + puff * 0.8), (th, mid, h + puff), (th + bend * 0.25, mid + (e - mid) * 0.6, h * 0.8 + off * 0.35), (th + bend, e, h * 0.35 + 0.001 + off)]
        out.append(big(q, wide * rnd.uniform(0.85, 1.2), thick, 'hair-dark' if i % 5 == dark else 'hair', steps))
    return out


def over(n, h, seed=6, fly=0.004, wide=0.0225, reach=1.0):
    """The crown: big locks out of the whorl at the back of the head, over the top to the front and the sides."""
    rnd = np.random.default_rng(seed)
    P = []
    for i, th in enumerate(np.linspace(-150, 160, n)):  # down over the back and the sides
        P.append(big([(180, 66, h * 0.4), (th * 0.35 + (110 if th > 0 else -110), 64, h * 1.1), (th, 44, h * 1.25), (th + 10, 20, h), (th + 24, 20 - 26 * reach + rnd.uniform(-5, 5), h * 0.55 + fly)], wide * rnd.uniform(0.9, 1.15), 0.0090, 'hair-dark' if i % 4 == 1 else 'hair'))
    for i, x in enumerate((-46, -16, 14, 44)):  # forward
        P.append(big([(180, 68, h * 0.5), (x * 1.6, 84, h * 1.15), (x, 68, h * 1.45), (x * 0.95 - 4, 52, h * 1.2), (x * 0.9 - 14, 40, h * 0.9)], wide * 1.05, 0.0090, 'hair-dark' if i == 1 else 'hair', tips=None, belly=0.55))
    return P


# ---- things to tie it with
def elastic(at, d, r, colour='band', wide=0.005):
    a = np.linspace(0, 2 * np.pi, 14, endpoint=False)
    s = unit(np.cross(d, [0.1, 1, 0.2]))
    u = np.cross(s, d)
    rows = [at + d * x + (s * np.cos(a)[:, None] + u * np.sin(a)[:, None]) * r * k for x, k in ((-wide, 0.85), (-wide * 0.6, 1.12), (wide * 0.6, 1.12), (wide, 0.85))]
    p = np.concatenate(rows)
    f = outward(p, rings(4, 14), at)
    return Bit(p, f, colour, unit(p - at - ((p - at) @ d)[:, None] * d), press=False)


def ball(c, r, colour, m=6, k=10, squash=(1, 1, 1), bump=0.0, press=False, tail=None):
    a, b = np.linspace(0, 2 * np.pi, k, endpoint=False), np.linspace(0.02, np.pi - 0.02, m)
    B, A = np.meshgrid(b, a, indexing='ij')
    d = np.stack([np.sin(B) * np.sin(A), np.cos(B), np.sin(B) * np.cos(A)], -1).reshape(-1, 3)
    p = c + d * r * (1 + bump * np.sin(5 * A.ravel()) * np.sin(4 * B.ravel()))[:, None] * np.array(squash)
    f = outward(p, rings(m, k), c)
    return Bit(p, f, colour, unit(d / np.array(squash)), press, tail)


def bun(K, D, r, n=6, tips=None):
    """Hair wound round and round."""
    out = [ball(K + D * r * 0.5, r * 0.88, 'hair-dark', 6, 12)]
    s = unit(np.cross(D, [0, 1.0, 0.01]))
    u = np.cross(s, D)
    for i in range(n):
        a = i / n * 2 * np.pi
        t = np.linspace(0, 1, 16)
        g = a + t * 2.3
        R = r * (1.0 - 0.6 * t)
        path = K + D * (r * (0.10 + 1.15 * np.sin(np.pi * (t * 0.56 + 0.04))))[:, None] + s * (np.cos(g) * R)[:, None] + u * (np.sin(g) * R)[:, None]
        O = unit(path - (K + D * r * 0.2))
        out.append(lock(path, r * 0.60, r * 0.30, 'hair-dark' if i % 3 == 2 else 'hair', 9, tip=0.05, root=0.6, out=O, press=False, tips=tips))
    return out


def tail_of(K, D, long, n=6, thick=0.016, wide=0.0165, swing=(0, 0, 0), seed=8, steps=11):
    """Hair that hangs from a knot in a few long tapering locks, one or two of them flying; it moves with the Ponytail bone, a little more towards the end."""
    rnd = np.random.default_rng(seed)
    hangs = lambda p: ease_in(0.0, 0.07, np.linalg.norm(p - K, axis=1)) * 1.0
    s = unit(np.cross(D, [0, 1.0, 0.01]))
    out = []
    for i in range(n):
        a = i * 2 * np.pi / max(1, n - 1)
        r = thick if i else 0.0
        off = s * np.cos(a) * r + np.array([0, 0.45, 0]) * np.sin(a) * r + D * np.sin(a) * r * 0.55
        L = long * (1.06 if i == 0 else rnd.uniform(0.72, 1.0))
        free = 1.0 if i in (1, 4) else 0.25  # these fly
        side = s * np.cos(a) * 0.020 * free
        way = lambda k, x: K + D * x + off * (0.6 + 1.3 * np.sin(np.pi * min(k * 1.1, 1) * 0.75)) + np.array([0, -L * k, 0]) + np.array(swing) * k**1.5
        pts = [K - D * 0.004, K + D * 0.015 + off * 0.7 + [0, 0.007, 0], K + D * 0.034 + off * 1.2 + [0, -0.012, 0], way(0.34, 0.042), way(0.68, 0.030) - side * 0.4, way(1.0, 0.020) + side + D * 0.012 * free]
        out.append(lock(curve(pts, 40), wide * (1.15 if i == 0 else rnd.uniform(0.8, 1.05)), wide * 0.55, 'hair-dark' if i % 3 == 2 else 'hair', steps, tip=0.012, root=0.42, belly=0.40, out=unit(off + D * 0.012 + 1e-5), press=False, tail=hangs, tips=0.58))
    return out


def plait(path, r, colour='hair', tail=None, turns=None, press=False, steps=None, tips=0.85):
    """A braid: three strands that go over each other, as one knotted rope of six sides."""
    p = np.asarray(path, float)
    L = np.linalg.norm(np.diff(p, axis=0), axis=1).sum()
    turns = turns or max(3, round(L / (r * 2.5)))
    m = steps or turns * 2 + 1
    p = path_of(p, m)
    T = unit(np.gradient(p, axis=0))
    O = unit(p - S.c)
    O = unit(O - (O * T).sum(1, keepdims=True) * T)
    B = np.cross(T, O)
    a = np.linspace(0, 2 * np.pi, 7, endpoint=False)[:6] * 7 / 6
    t = np.linspace(0, 1, m)
    fat = r * (1 - 0.35 * t)
    fat[-1] *= 0.4
    j = np.arange(m)
    v = p[:, None] + (B * (np.where(j % 2, 1, -1) * fat * 0.28)[:, None])[:, None] + (B[:, None] * np.cos(a)[None, :, None] * 1.1 + O[:, None] * np.sin(a)[None, :, None] * 0.8) * (fat * np.where(j % 2, 1.08, 0.88))[:, None, None]
    v = v.reshape(-1, 3)
    f = outward(v, rings(m, 6), np.repeat(p, 6, 0))
    c = np.array([colour] * len(v), object)
    c[np.repeat(j % 4 == 1, 6)] = 'hair-light' if colour == 'hair' else colour
    c[np.repeat(t, 6) > tips] = 'tips'
    u = np.stack([np.tile([1.0, 0.75, 0.25, 0.0, 0.25, 0.75], m), np.repeat(j % 2, 6)], 1)  # strand by strand
    return Bit(v, f, c, normals(v, f), press, None if tail is None else np.repeat(tail(p), 6), u)


# ---- styles
LOW = lambda th, kind='crop': line(th, kind) - 5


def short():
    """Neat: short sides, the top brushed forward and to one side."""
    P = [cap(0, 'crop', 13, 48, puff=full(0.0085, 0.002))]
    P += ring(13, 22, LOW, 0.0025, 0.0190, 0.0055, 3, 60, 8, 12, 0.002, 4)
    P += ring(11, 50, lambda th: -16 if abs(th) > 80 else -2, 0.0065, 0.0225, 0.0075, 4, 56, 12, 18, 0.003, 6)
    return P + over(6, 0.0115)


def spiky():
    """Big spikes, up and back."""
    P = [cap(0, 'crop', 13, 48, puff=full(0.008, 0.002))]
    P += ring(13, 20, LOW, 0.0025, 0.0190, 0.0055, 13, 60, 8, 12, 0.003, 4)
    rnd = np.random.default_rng(5)
    for n, ph, L, front in ((9, 22, 0.030, 62), (9, 44, 0.046, 38), (6, 64, 0.056, 20), (2, 84, 0.056, 90)):
        for i, th in enumerate(np.linspace(front, 360 - front, n)):
            th = (th + 180) % 360 - 180 + rnd.uniform(-5, 5)
            o = S.at(th, ph, 0.0)
            d = unit(o - S.c)
            l = L * rnd.uniform(0.8, 1.25)
            back = unit(np.array([d[0] * 0.5 - 0.15, 0.55, -0.75 if d[2] < 0.5 else -0.35]))
            path = curve([S.at(th * 0.9, ph + 14, 0.002), o + d * l * 0.30, o + (d * 0.75 + back * 0.25) * l * 0.75, o + (d * 0.55 + back * 0.65) * l * 1.35], 30)
            P.append(lock(path, 0.0215 * rnd.uniform(0.85, 1.1), 0.0125, 'hair-dark' if i % 4 == 1 else 'hair', 8, tip=0.012, root=0.8, belly=0.3, out=unit(d - back * (d @ back) + d * 0.2), soft=0.45, tips=0.55))
    return P


def slick():
    """Combed straight back in broad bands, with a shine."""
    P = [drawn_back((180, -30), 0.0060, 'crop', rays=60, m=11, bulge=0.003, lift=0.011, shut=1.0)]
    for i, th in enumerate((-42, -25, -8, 9, 26, 43)):
        P.append(big([(th, 38 - abs(th) * 0.12, 0.002), (th * 0.95, 52, 0.0165), (th * 0.9, 72, 0.0185), (180 - th * 1.3, 66, 0.0165), (180 - th * 1.05, 34, 0.0120), (180 - th * 0.9, 2, 0.0095)], 0.0185, 0.0062, 'hair-dark' if i == 3 else 'hair', 11, root=0.7, belly=0.3, tips=0.75))
    for th, e in ((168, -58), (-160, -56), (-178, -61)):  # the ends at the nape lift
        P.append(big([(th, -18, 0.007), (th, -36, 0.006), (th - 4, e, 0.010)], 0.0115, 0.005, 'hair', 7, root=0.5, tips=0.4))
    return P


def flattop():
    top = S.at(0, 90)[1] + 0.017

    def puff(th, ph):
        d = np.stack([np.sin(rad(th)) * np.cos(rad(ph)), np.sin(rad(ph)), np.cos(rad(th)) * np.cos(rad(ph))], -1)
        r = S.r(d.reshape(-1, 3)).reshape(d.shape[:-1])
        plane = (top - 0.010 * np.clip(-d[..., 2], 0, 1) - S.c[1]) / np.maximum(d[..., 1], 0.05)
        wall = r + 0.004 + 0.017 * ease_in(8, 38, ph)
        # upright sides: outwards only as far as the widest place
        wide = np.hypot(d[..., 0] / 0.090, d[..., 2] / np.where(d[..., 2] > 0, 0.092, 0.106))
        wall = np.where(ph > 30, 1 / np.maximum(wide, 0.02), wall) * ease_in(20, 42, ph) + wall * (1 - ease_in(20, 42, ph))
        q = np.minimum(wall, plane)
        rnd = np.sin(th * 0.9) * np.sin(ph * 1.7) * 0.0006
        return np.maximum(q - r, 0.002) + rnd
    P = [cap(0.0, 'crop', 20, 60, 'hair', puff)]
    P[0].c[np.repeat(np.arange(20) > 15, 60)] = 'under'
    P[0].n = normals(P[0].p, P[0].t)
    b = P[0]
    on = (b.p[:, 1] > top - 0.013) & (b.n[:, 1] > 0.6)
    b.c[on] = 'tips'
    return P


def mohawk():
    P = [cap(0.0030, 'crop', 9, 44, 'under', edge=0.0014)]
    rnd = np.random.default_rng(2)
    for j, x in enumerate((-10, 10, 0)):
        for i, g in enumerate(np.linspace(40, 200, 6 if j < 2 else 8)):
            o = S.at(*((0, g) if g < 90 else (180, 180 - g)), 0.0) + [rad(x) * 0.085, 0, 0]
            d = unit(o - S.c)
            T = unit(np.cross([1.0, 0, 0], d))  # along the crest, backwards
            T = T * (1 if T @ np.array([0, 0.2, -1.0]) > 0 else -1)
            L = (0.072 if j == 2 else 0.056) * (0.66 + 0.34 * np.sin(np.pi * (0.1 + 0.8 * min(1, (g - 40) / 160)))) * rnd.uniform(0.9, 1.12)
            path = curve([o - T * 0.012, o + d * L * 0.40, o + d * L * 0.85 + T * L * 0.22 + [d[0] * 0.01, 0, 0], o + d * L * 1.02 + T * L * 0.75], 30)
            P.append(lock(path, 0.0195, 0.0085, 'hair-dark' if (i + j) % 4 == 1 else 'hair', 9, tip=0.012, root=0.85, belly=0.35, out=np.array([1.0 if x > 0 else -1.0 if x < 0 else (-1.0) ** i, 0, 0.1]), soft=0.35, tips=0.5))
    return P


def lumps(cells, high, seed=4):
    b = unit(np.random.default_rng(seed).normal(size=(cells, 3)))
    for _ in range(12):  # evenly spread
        d, i = cKDTree(b).query(b, k=4)
        b = unit(b - 0.12 * unit((b[i[:, 1:]] - b[:, None]).sum(1)))
    tree = cKDTree(b)
    size = np.sqrt(4 / cells)

    def f(th, ph):
        T, F = rad(th), rad(ph)
        d = np.stack([np.sin(T) * np.cos(F), np.sin(F), np.cos(T) * np.cos(F)], -1)
        return high * (1 - np.clip(tree.query(d.reshape(-1, 3))[0].reshape(d.shape[:-1]) / size, 0, 1) ** 2)
    return f


def two_tone(b, dark=0.0):
    """Hollows a shade darker than heaps."""
    h = S.high(b.p)
    k = cKDTree(b.p).query(b.p, k=9)[1]
    low = h < h[k].mean(1) - dark
    b.c = np.where(low, 'hair-dark', 'hair').astype(object)
    return b


def afro():
    """A round cloud, a little higher than wide."""
    g = lumps(90, 0.0095)
    m = np.array([0, 0.022, -0.010])  # its middle, from the middle of the head

    def round_(th, ph):
        T, F = rad(th), rad(ph)
        d = np.stack([np.sin(T) * np.cos(F), np.sin(F), np.cos(T) * np.cos(F)], -1).reshape(-1, 3)
        b = d @ m
        far = b + np.sqrt(b * b - m @ m + 0.130**2)  # where the ball ends that way
        k = np.clip((ph - line(th, 'crop') + 6) / (26 + 14 * ease_in(75, 25, np.abs((th + 180) % 360 - 180))), 0, 1)
        return np.maximum((far - S.r(d)).reshape(th.shape) + g(th, ph) - 0.004, 0.004) * np.sqrt(1 - (1 - k) ** 2)
    b = cap(0.0, 'crop', 24, 64, 'hair', round_, rise=-3)
    two_tone(b, 0.0004)
    b.c[np.repeat(np.arange(24) > 21, 64)] = 'under'
    b.c[(b.p[:, 1] > S.c[1] + 0.135)] = 'tips'
    return [b]


def fade():
    """Short curls on top, almost nothing at the sides."""
    g = lumps(210, 0.0045)
    b = cap(0.0, 'crop', 24, 64, 'hair', lambda th, ph: 0.0038 + 0.017 * ease_in(12, 44, ph) + g(th, ph) * ease_in(8, 34, ph))
    two_tone(b, 0.0003)
    b.c[S.high(b.p) < 0.0058] = 'under'
    b.c[S.high(b.p) > 0.0231] = 'tips'
    return [b]


def buzz():
    b = cap(0.0036, 'crop', 13, 56, 'hair', edge=0.0014)
    ph = np.repeat(np.linspace(0, 1, 13), 56)
    b.c[ph > 0.62] = 'under'
    return [b]


def braids():
    """Rows braided flat to the head, front to back, their ends hanging at the nape."""
    P = [cap(0.0016, 'soft', 9, 44, 'hair-dark', edge=0.0006)]
    hang = lambda p: ease_in(1.60, 1.49, p[:, 1])
    ends = np.linspace(-1, 1, 9)
    for i, x in enumerate(ends):
        a = x * 58
        st = line(a, 'soft') + 1
        pts = [S.at(a, st, 0.0028)]
        # over the head in a plane that leans outwards
        for g in np.linspace(0.12, 1, 7):
            u = st + g * (180 - st + 16)
            th = np.degrees(np.arctan2(np.sin(rad(a)) * (0.92 + 0.25 * np.sin(np.pi * g)), np.cos(rad(u)) * 0.98))
            y = np.sin(rad(u))
            ph = np.degrees(np.arctan2(y, np.hypot(np.sin(rad(a)) * (0.92 + 0.25 * np.sin(np.pi * g)), np.cos(rad(u)))))
            pts.append(S.at(th, ph, 0.0045))
        e = pts[-1]
        back = np.array([x * 0.062, 1.50, -0.052 + 0.012 * x * x])
        pts += [(e + back) / 2 + [0, 0, -0.012], back, np.array([x * 0.070, 1.415, -0.083 + 0.02 * x * x]), np.array([x * 0.066, 1.345 + 0.018 * (i % 2), -0.090 + 0.022 * x * x])]
        P.append(plait(curve(pts, 60), 0.0082, 'hair', hang, steps=27, tips=0.86))
    return P


def topknot():
    K = S.at(180, 72, 0.012)
    D = unit(np.array([0, 1.0, -0.25]))
    P = [drawn_back((180, 72), 0.005, 'crop', rays=52, deep=0.0012, bulge=0.003)]
    b = P[0]
    b.c[S.at(0, 0)[1] + 0.02 > b.p[:, 1]] = 'under'
    P += bun(K, D, 0.027, 6, tips=0.7)
    P.append(elastic(K + D * 0.004, D, 0.016))
    return P


def wisps(long=1.0, seed=1):
    """One broad smooth lock before each ear: out of the hairline, a little away from the temple, and in again towards the jaw."""
    rnd = np.random.default_rng(seed)
    out = []
    for s in (1, -1):
        L = long * rnd.uniform(0.94, 1.06)
        y = line(58) + 10
        q = [(s * 55, y, 0.001), (s * 61, y - 14 * L, 0.009), (s * 68, y - 32 * L, 0.0105), (s * 70, y - 50 * L, 0.0095), (s * 63, y - 70 * L, 0.0060)]
        out.append(big(q, 0.0125, 0.0050, 'hair', 12, root=0.5, belly=0.30, tips=0.55))
    return out


def ponytail():
    K = S.at(180, 30, 0.016)
    D = unit(K - S.c)
    return [drawn_back((180, 30), 0.006, bulge=0.005, rays=56)] + tail_of(K, D, 0.245, 7, 0.018, 0.0190, seed=8) + [elastic(K + D * 0.003, D, 0.0145)] + wisps(0.95, 1)


def side_tail():
    K = S.at(118, -14, 0.014)
    D = unit(np.array([0.75, -0.25, -0.45]))
    return [drawn_back((118, -14), 0.006, bulge=0.006, rays=56)] + tail_of(K, D, 0.18, 6, 0.016, 0.0175, swing=(0.018, 0, 0.03), seed=3) + [elastic(K + D * 0.004, D, 0.0135)] + wisps(0.95, 2)


def tails():
    P = []
    for s in (1, -1):
        K = S.at(s * 118, 24, 0.012)
        D = unit(np.array([s * 0.8, 0.25, -0.45]))
        P.append(drawn_back((s * 118, 24), 0.006, bulge=0.004, rays=38, half=s, m=8))
        P += tail_of(K, D, 0.225, 6, 0.015, 0.0170, swing=(s * 0.032, 0, 0.004), seed=5 + s) + [elastic(K + D * 0.003, D, 0.0125)]
    return P + wisps(0.9, 3)


def bun_():
    K = S.at(180, 14, 0.012)
    D = unit(K - S.c)
    return [drawn_back((180, 14), 0.006, bulge=0.006, rays=56)] + bun(K, D, 0.034, 7) + [elastic(K + D * 0.002, D, 0.020)] + wisps(1.0, 4)


def twin():
    P = []
    for s in (1, -1):
        K = S.at(s * 112, 50, 0.010)
        D = unit(K - S.c)
        P.append(drawn_back((s * 112, 50), 0.006, bulge=0.004, rays=38, half=s, m=8))
        P += bun(K, D, 0.028, 6) + [elastic(K + D * 0.001, D, 0.017)]
    return P + wisps(0.95, 5)


def braid():
    """One thick plait down the back."""
    K = S.at(180, -10, 0.012)
    D = unit(np.array([0, -0.35, -1.0]))
    P = [drawn_back((180, -10), 0.0065, bulge=0.007, rays=56)]
    path = curve([K - D * 0.012, K + [0, -0.012, -0.016], K + [0, -0.05, -0.026], [0, 1.47, -0.094], [0, 1.39, -0.102], [0, 1.30, -0.098]], 60)
    hang = lambda p: ease_in(1.62, 1.50, p[:, 1])
    t = np.linspace(0, 1, 60)
    side, fat = np.array([1.0, 0, 0]), 0.0195 * (1 - 0.4 * t)
    out = unit(np.gradient(path, axis=0))
    out = unit(np.cross(out, side))
    out = out * np.sign(-out[:, 2:])
    for j in range(3):
        w = 2 * np.pi * (6.5 * t + j / 3)
        q = path + side * (np.sin(w) * fat * 0.85)[:, None] + out * (np.sin(2 * w) * fat * 0.42)[:, None]
        P.append(lock(q, 0.0150, 0.0105, ('hair', 'hair-light', 'hair-dark')[j], 40, tip=0.5, root=0.9, belly=0.5, out=unit(out + 0.5 * (q - path) / fat[:, None]), soft=0.25, press=False, tail=hang, tips=0.88))
    e = path[-1]
    for j in range(4):
        q = curve([e + [0, 0.006, 0], e + [np.cos(j * 1.6) * 0.006, -0.018, np.sin(j * 1.6) * 0.005], e + [np.cos(j * 1.6) * 0.003, -0.042, 0]], 10)
        P.append(lock(q, 0.0065, 0.0045, 'tips', 4, press=False, tail=hang, out=np.array([0, 0, -1.0])))
    P.append(elastic(e, np.array([0, -1.0, 0]), 0.0085))
    return P + wisps(1.0, 6)


def hanging(end, rows, wide=0.027, thick=0.0085, seed=5, wave=0.0, steps=11, jitter=0.012, part=None, turn_in=0.0, fly=0.006):
    """Long hair in big locks, layer over layer: down along the head, then behind the shoulders, each running out into a point. end(th): the height of the ends.
    rows: (degrees up where they begin, height, how many, from how far round). With `part` the last row falls from a parting so many degrees round, to either side."""
    rnd = np.random.default_rng(seed)
    out = []
    for layer, (ph, h, count, front) in enumerate(rows):
        for i, th in enumerate(np.linspace(front, 360 - front, count)):
            th = (th + 180) % 360 - 180
            edge = i in (0, count - 1)  # beside the face, the same on both sides
            th = th + (0 if edge else rnd.uniform(-4, 4))
            a = rad(th)
            s = 1 if th > (part or 0) else -1
            if part is not None and layer == len(rows) - 1:
                u = np.interp(abs(th), [front, 180], [40, 150])
                q0 = unit(S.at(part if u < 90 else 180 - part, u if u < 90 else 180 - u) - S.c)
                q1 = unit(S.at(s * max(abs(th), 34), 4) - S.c)
                pts = []
                for f in (0.012, 0.13, 0.36, 0.62, 0.87):
                    w = unit(q0 * (1 - f) + q1 * f)
                    pts.append(S.c + w * (S.r(w)[0] + h * min(1, 0.45 + 2.2 * f) + 0.002))
            else:
                low = max(ph, line(th, 'soft') + 5)
                pts = [S.at(th, low, h * 0.4)] + [S.at(th, q, h + 0.003) for q in np.arange(low - 16, -8, -16)]
            y0 = pts[-1][1]
            e = end(th) + rnd.uniform(-jitter, jitter)
            r = S.r(np.array([np.sin(a), 0.0, np.cos(a)]))[0] + h + 0.006
            back = np.clip(-np.cos(a) + 0.25, 0, 1)
            away, g = np.array([np.sin(a), 0, np.cos(a)]), np.array([np.cos(a), 0, -np.sin(a)])
            off, bend = fly * rnd.uniform(-0.2, 1.6), rnd.uniform(-1, 1) * 0.010 - (0 if abs(th) > 150 else s * 0.004)
            for k in np.linspace(0.16, 1, 11 if wave else 6):
                y = y0 + (e - y0) * k
                x, z = np.sin(a) * r, S.c[2] + np.cos(a) * r
                # towards the neck, then over the back: never through the shoulders
                n = ease_in(1.60, 1.48, y) * ease_in(78, 112, abs(th)) + 0.12 * ease_in(1.60, 1.50, y)
                nx = np.sin(a) * 0.082
                nz = np.interp(y, [1.30, 1.36, 1.42, 1.48, 1.54], [-0.093, -0.093, -0.084, -0.068, -0.054]) - 0.6 * h + 0.045 * np.sin(a) ** 2 * back
                p = np.array([x + (nx - x) * n * 0.85, y, z + (nz - z) * min(1, n)])
                if turn_in:  # close along the cheek, and in again under the jaw
                    p = np.array([0, y, S.c[2]]) + away * r * (1 - turn_in * k * (0.35 + 0.65 * k))
                else:
                    p = p + (away * off + g * bend) * k**3
                if wave:
                    p = p + g * wave * ease_in(0, 0.25, k) * np.sin(k * 11 + layer * 1.1) + away * wave * 0.6 * np.cos(k * 11 + layer * 1.1)
                pts.append(p)
            under = layer == 0
            hang = (lambda p: ease_in(1.585, 1.46, p[:, 1]) * 0.9) if not turn_in else None
            out.append(lock(curve(pts, 60), wide * rnd.uniform(0.88, 1.12) * (0.8 if edge else 1), thick * (0.7 if under else 1), 'under' if under else 'hair-dark' if (i + layer) % 5 == 2 else 'hair', steps - 2 if under else steps, tip=0.012, root=0.42, belly=0.62 if under else 0.52, out=np.array([np.sin(a), 0.1, np.cos(a)]), soft=0.6, tail=hang, tips=0.62))
    return out


def full(top, low=0.005):
    """How thick the hair lies: more towards the crown."""
    return lambda th, ph: low + (top - low) * ease_in(-20, 60, ph)


def long_():
    e = lambda th: np.interp(abs(th), [44, 70, 92, 106, 120, 180], [1.515, 1.500, 1.485, 1.43, 1.365, 1.300])
    return [cap(0, 'soft', 13, 48, puff=full(0.0105))] + hanging(e, ((0, 0.004, 11, 72), (26, 0.0075, 11, 56), (60, 0.0110, 12, 43)), part=7, jitter=0.020)


def wavy():
    e = lambda th: np.interp(abs(th), [44, 70, 92, 106, 120, 180], [1.52, 1.505, 1.490, 1.440, 1.38, 1.32])
    return [cap(0, 'soft', 13, 48, puff=full(0.013))] + hanging(e, ((0, 0.007, 11, 70), (26, 0.0115, 11, 55), (60, 0.0145, 12, 43)), wave=0.0125, wide=0.026, thick=0.0105, steps=15, seed=7, part=-8, jitter=0.016)


def bob():
    """To the jaw, parted at the side, longer in front than at the nape, close to the head and turned in at the ends."""
    e = lambda th: np.interp(abs(th), [42, 70, 110, 180], [1.540, 1.546, 1.562, 1.582])
    return [cap(0, 'soft', 13, 48, puff=full(0.0090))] + hanging(e, ((0, 0.0035, 13, 66), (28, 0.0065, 13, 54), (60, 0.0100, 14, 42)), wide=0.0235, thick=0.0070, turn_in=0.30, jitter=0.009, part=-9, seed=4)


def tousled(long=1.0, seed=11, kind='crop'):
    """Never combed: big locks fall away from the crown, their ends fly."""
    P = [cap(0, kind, 13, 48, puff=full(0.011, 0.003))]
    P += ring(12, 24, lambda th: line(th, kind) - 9 * long, 0.0040, 0.0205, 0.0070, seed, 60, 10, 22, 0.009, 7)
    P += ring(10, 54, lambda th: -24 * long if abs(th) > 84 else -8, 0.0100, 0.0250, 0.0095, seed + 1, 58, 16, 30, 0.011, 9)
    P += over(7, 0.0160, seed + 2, 0.010, 0.0255, 1.15)
    rnd = np.random.default_rng(seed + 3)
    for th, ph in ((178, 58), (120, 66), (-115, 64), (-160, 40), (60, 72)):  # flying
        th += rnd.uniform(-10, 10)
        P.append(big([(th, ph, 0.012), (th + 12, ph - 10, 0.021), (th + 26, ph - 22, 0.026), (th + 44, ph - 30, 0.036)], 0.0095, 0.0045, 'hair', 8, root=0.4, tips=0.4))
    return P


def wolf():
    """Shaggy on top, long at the neck."""
    P = tousled(0.9, 9, 'soft')
    e = lambda th: np.interp(abs(th), [60, 80, 100, 130, 180], [1.555, 1.535, 1.500, 1.480, 1.470])
    return P[:1] + hanging(e, ((-14, 0.004, 9, 76), (6, 0.008, 9, 80)), wide=0.0235, thick=0.0075, seed=2, steps=8, jitter=0.018, fly=0.014) + P[1:]


def winding(points, wide, thick, tone, turns, swing, phase=0.0, steps=13, **more):
    """A lock that winds from side to side and in and out as it falls, wider towards its end."""
    p = curve([S.at(*q) for q in points], 60)
    t = np.linspace(0, 1, 60)
    T = unit(np.gradient(p, axis=0))
    O = unit(p - S.c)
    B = np.cross(T, O)
    w = 2 * np.pi * turns * t + phase
    k = (swing * (0.35 + 0.65 * t))[:, None]
    return lock(p + B * np.sin(w)[:, None] * k + O * (0.55 * (1 + np.cos(w)))[:, None] * k, wide, thick, tone, steps, tip=0.03, root=0.6, belly=0.6, soft=0.5, tips=0.6, **more)


def curly():
    """Loose curls, big and heavy, falling from a side parting."""
    P = [cap(0, 'soft', 13, 48, puff=full(0.016, 0.005))]
    rnd = np.random.default_rng(6)
    for n, up, down, h, front in ((11, 22, -46, 0.007, 66), (10, 48, -20, 0.014, 56), (9, 72, 8, 0.019, 50)):
        for i, th in enumerate(np.linspace(front, 360 - front, n)):
            th = (th + 180) % 360 - 180 + rnd.uniform(-5, 5)
            e = max(down, line(th) - 10) + rnd.uniform(-7, 7)
            P.append(winding([(th - 8, up, h * 0.5), (th, up + (e - up) * 0.35, h), (th + 5, up + (e - up) * 0.7, h), (th + 8, e, h * 0.7)], 0.0165 * rnd.uniform(0.9, 1.15), 0.0095, 'hair-dark' if i % 4 == 1 else 'hair', rnd.uniform(1.3, 1.8), 0.0085, rnd.uniform(0, 6)))
    for i, x in enumerate((-52, -20, 16, 50)):
        P.append(winding([(170, 72, 0.012), (x * 1.5, 82, 0.022), (x, 62, 0.024), (x * 0.95, 44, 0.019)], 0.0185, 0.0100, 'hair-dark' if i == 2 else 'hair', 1.2, 0.0075, i * 1.7))
    return P


# ---- fringes
def fringe_locks(items, h=0.0135, steps=11, belly=0.40, blunt=0.0):
    """(start round, start up, end x, end y, width, bow, hook, tone): each falls from the top of the head to a place before the brow, `bow` to the side on its way, and its
    long point turns on by `hook`."""
    out = []
    for th, ph, x1, y1, w, bow, hook, *c in items:
        a = S.at(th, ph, h * 0.6)
        # the end: before the brow, a little off the skin
        z = lambda x, y: S.c[2] + np.sqrt(max(0.001, (S.r(unit(np.array([x, y - S.c[1], 0.09])))[0]) ** 2 - x * x - (y - S.c[1]) ** 2))
        e = np.array([x1, y1, z(x1, y1) + 0.007])
        q0, q1 = a - S.c, e - S.c
        t = np.linspace(0, 1, 30)[:, None]
        ang = np.arccos(np.clip(unit(q0) @ unit(q1), -1, 1))
        d = unit((np.sin(ang * (1 - t)) * unit(q0) + np.sin(ang * t) * unit(q1)) / np.sin(ang))
        d = unit(d + np.array([1.0, 0, 0]) * (bow * np.sin(np.pi * t) + hook * t**3))
        lift = 0.0022 * (len(out) % 3)
        high = (h + lift) * (0.75 + 0.45 * np.sin(np.pi * np.minimum(1, t[:, 0] * 1.15))) * (1 - t[:, 0]) ** 0.35 + (0.006 + lift) * t[:, 0]
        out.append(lock(S.c + d * (S.r(d) + high)[:, None], w, min(0.0075, w * 0.40), c[0] if c else 'hair', steps, tip=0.012, root=0.55, belly=belly, soft=0.6, blunt=blunt))
    return out


DK = 'hair-dark'
F = {
    'swept': [(34, 66, 0.080, EY + 0.004, 0.0130, 0.06, 0.05, DK), (26, 72, -0.082, EY - 0.022, 0.0165, -0.10, -0.06), (24, 66, -0.062, EY - 0.002, 0.0200, -0.08, -0.12), (22, 62, -0.030, EY + 0.008, 0.0195, -0.02, -0.16, DK), (22, 58, 0.004, EY + 0.020, 0.0180, 0.03, -0.18, 'streak'), (24, 56, 0.036, EY + 0.032, 0.0150, 0.07, -0.12), (28, 64, 0.066, EY + 0.024, 0.0150, 0.12, 0.08), (22, 68, -0.012, EY + 0.004, 0.0060, -0.05, -0.12)],
    'parted': [(4, 74, 0.079, EY - 0.050, 0.0135, 0.06, -0.10), (-4, 74, -0.080, EY - 0.042, 0.0135, -0.07, 0.08), (3, 66, 0.070, EY - 0.012, 0.0185, 0.08, 0.10), (-3, 66, -0.070, EY - 0.018, 0.0185, -0.08, -0.10, 'streak'), (3, 58, 0.058, EY + 0.022, 0.0165, 0.11, 0.10, DK), (-3, 58, -0.058, EY + 0.022, 0.0165, -0.11, -0.10, DK), (5, 70, 0.052, EY - 0.020, 0.0052, 0.05, -0.08)],
    'choppy': [(52, 62, 0.082, EY - 0.010, 0.0150, 0.03, -0.06), (-52, 62, -0.082, EY - 0.004, 0.0150, -0.03, 0.08, DK), (36, 68, 0.056, EY + 0.012, 0.0190, 0.04, -0.12, DK), (-36, 68, -0.058, EY + 0.018, 0.0190, 0.0, 0.10), (-14, 70, -0.026, EY + 0.006, 0.0190, 0.03, 0.12, 'streak'), (14, 70, 0.018, EY + 0.020, 0.0180, 0.0, 0.10), (2, 60, -0.004, EY + 0.030, 0.0130, 0.03, -0.08, DK), (24, 72, 0.040, EY - 0.002, 0.0065, 0.02, 0.10)],
    'straight': [(a * 0.75, 70 - abs(a) * 0.1, np.sin(rad(a)) * 0.092, EY + 0.019 - 0.014 * (abs(a) / 60) ** 3 + y, w, 0.0, k, *c) for a, y, w, k, *c in ((-61, -0.004, 0.0150, 0.04), (-42, 0.001, 0.0195, 0.03, DK), (-20, 0.002, 0.0210, 0.02), (4, 0.000, 0.0200, -0.03, 'streak'), (26, 0.003, 0.0205, -0.02), (46, 0.000, 0.0180, -0.03, DK), (62, -0.004, 0.0140, -0.04), (-31, 0.005, 0.0120, -0.03), (15, 0.004, 0.0130, 0.04, DK), (-8, -0.004, 0.0070, 0.05))],
    'cross': [(28, 72, 0.081, EY - 0.024, 0.0150, 0.08, -0.05), (28, 64, 0.062, EY + 0.014, 0.0180, 0.10, 0.10, DK), (-24, 72, -0.082, EY - 0.034, 0.0160, -0.08, 0.06), (-24, 66, -0.060, EY + 0.002, 0.0190, -0.06, -0.08, DK), (-14, 64, -0.030, EY + 0.018, 0.0170, -0.03, -0.12), (16, 70, -0.002, EY - 0.024, 0.0165, 0.12, -0.14, 'streak'), (18, 62, 0.034, EY + 0.018, 0.0165, 0.10, 0.04), (8, 70, -0.018, EY - 0.004, 0.0060, 0.05, -0.16)],
}


def fringe(name):
    if name == 'curls':
        out = []
        for i, (th, up, e, w) in enumerate(((-50, 52, 4, 0.0150), (-31, 58, 13, 0.0160), (-10, 60, 19, 0.0155), (12, 60, 15, 0.0160), (31, 58, 20, 0.0150), (50, 52, 2, 0.0150), (0, 48, 26, 0.0120))):
            out.append(winding([(th * 0.7, up, 0.014), (th * 0.9, up - (up - e) * 0.4, 0.019), (th, up - (up - e) * 0.75, 0.014), (th + 4, e, 0.010)], w, 0.0090, 'streak' if i == 2 else DK if i in (3, 6) else 'hair', 1.35, 0.0070, i * 2.1, 11))
        return out
    if name == 'up':
        out = []
        for i, th in enumerate((-44, -26, -8, 10, 28, 45)):
            y = line(th, 'crop')
            out.append(big([(th, y - 1, 0.001), (th - 1, y + 8, 0.018), (th - 5, y + 22, 0.0300 - 0.002 * (i % 3)), (th * 0.8 - 14, y + 42, 0.0265), (th * 0.7 - 44, y + 56 + 4 * (i % 2), 0.0245 + 0.008 * (i % 2))], 0.0190, 0.0080, 'streak' if i == 2 else DK if i == 4 else 'hair', 10, root=0.7, belly=0.32))
        return out
    return fringe_locks(F[name], belly=0.82, blunt=0.6) if name == 'straight' else fringe_locks(F[name])


# ---- from her head to his, and under a headband
def moved(p):
    """How far each point goes when the head is his: the same place round the skull and the same height above it."""
    q = p - S.c
    d = unit(q)
    r = np.linalg.norm(q, axis=1)
    far = MAN.c + d * (MAN.r(d) + (r - S.r(d)))[:, None] - p
    low = np.array([0, MAN.c[1] - S.c[1], -0.012])  # what hangs lower goes down with the head and behind his broader back
    k = ease_in(1.48, 1.575, p[:, 1])[:, None]
    return far * k + low * (1 - k)


FRONT, BACK = S.at(0, 38), S.at(180, 2)
UPB = unit(np.cross(FRONT - BACK, [1.0, 0, 0]))
UPB = UPB * np.sign(UPB[1])
BANDR = 0.0100  # how far the band lies off the skull


def band_line(p):
    """Height above the middle of a headband."""
    return (p - FRONT) @ UPB


def pressed(b):
    """The offset that makes room for a headband."""
    if not b.press:
        return np.zeros_like(b.p)
    h = S.high(b.p)
    x = np.abs(band_line(b.p))
    k = 1 - ease_in(0.020, 0.044, x)
    to = np.where(h > 0.0072, 0.0072 + (h - 0.0072) * 0.02, h)
    d = unit(b.p - S.c)
    return d * ((to - h) * k)[:, None]


# ---- worn on the head
def band(tied=False):
    P = []
    a = np.linspace(-180, 180, 44, endpoint=False)
    rows = []
    prof = [(-0.0175, -0.004), (-0.0168, 0.0004), (-0.012, 0.0026), (0.0, 0.0032), (0.012, 0.0026), (0.0168, 0.0004), (0.0175, -0.004)]
    s = np.array([1.0, 0, 0])
    f = np.cross(s, UPB)
    f = f * np.sign(f[2])
    c = (FRONT + BACK) / 2
    for y, o in prof:
        q = []
        for t in rad(a):
            way = s * np.sin(t) + f * np.cos(t)
            # out from the middle until the skull is left behind
            lo, hi = 0.05, 0.16
            for _ in range(22):
                m = (lo + hi) / 2
                if S.high(c + UPB * y + way * m)[0] < BANDR + 0:
                    lo = m
                else:
                    hi = m
            q.append(c + UPB * y + way * (lo + o))
        rows.append(np.array(q))
    p = np.concatenate(rows)
    t = outward(p, rings(len(prof), len(a)), S.c)
    P.append(Bit(p, t, 'band', None, False))
    if tied:
        K = rows[3][0] + unit(rows[3][0] - c) * 0.004
        D = unit(rows[3][0] - c)
        P.append(ball(K, 0.0105, 'band', 5, 8, (1.2, 0.9, 0.8)))
        for x, L in ((1, 0.115), (-1, 0.095)):
            pts = [K, K + D * 0.012 + [x * 0.012, -0.008, 0], K + D * 0.018 + [x * 0.022, -L * 0.45, -0.004], K + D * 0.012 + [x * 0.030, -L, -0.004]]
            hang = lambda p: ease_in(0.01, 0.07, np.linalg.norm(p - K, axis=1))
            b = lock(curve(pts, 16), 0.0115, 0.0016, 'band', 6, tip=0.9, root=0.35, belly=0.3, blunt=0.95, out=D, soft=0.3, press=False, tail=hang)
            P.append(b)
    return P


def visor():
    P = band()
    a = np.linspace(-68, 68, 17)
    ring = P[0].p.reshape(7, 44, 3)
    base = ring[2]
    th = np.linspace(-180, 180, 44, endpoint=False)
    edge = np.stack([np.interp(a, th, base[:, i]) for i in range(3)], 1)
    k = np.cos(rad(a) * 90 / 68) ** 0.62
    out = unit(edge - S.c * [1, 0, 1] - edge * [0, 1, 0])
    rows = []
    for t in (0, 0.4, 0.8, 1.0):
        rows.append(edge + np.array([0, 0, 1.0]) * (0.066 * t * k)[:, None] + out * (0.010 * t * k)[:, None] + np.array([0, 1.0, 0]) * (-0.020 * t**1.5 * k - 0.004 * t)[:, None])
    top = np.array(rows)
    low = top - np.array([0, 0.0022, 0])
    v = np.concatenate([*top, *low[::-1]])
    n = len(a)
    f = outward(v, grid(8, n, close=False), top.reshape(-1, 3).mean(0) - [0, 0.03, 0])
    fn = normals(v, f)
    P.append(Bit(v, f, 'peak', fn, False))
    return P


def bow(back=False):
    o = S.at(180, 44, 0.020) if back else S.at(-46, 58, 0.020)
    d = unit(o - S.c)
    x = unit(np.cross([0, 1.0, 0], d))
    y = np.cross(d, x)
    P = [ball(o + d * 0.004, 0.0085, 'band', 5, 8)]
    for s in (1, -1):
        lean = unit(x * s + y * 0.28)
        rows = []
        for t in np.linspace(0, 1, 6):
            r = 0.005 + 0.0175 * np.sin(min(1, t * 1.12) * 2.1)
            c = o + d * 0.005 + lean * (0.003 + t * 0.043)
            a = np.linspace(0, 2 * np.pi, 8, endpoint=False)
            up = np.cross(d, lean)
            rows.append(c + (up * np.cos(a)[:, None] + d * np.sin(a)[:, None] * 0.42) * r)
        p = np.concatenate(rows)
        f = outward(p, rings(6, 8), np.repeat([r_.mean(0) for r_ in rows], 8, 0))
        P.append(Bit(p, f, 'band', None, False))
        q = curve([o + d * 0.004, o + x * s * 0.012 - y * 0.022 + d * 0.006, o + x * s * 0.024 - y * 0.050 + d * 0.004], 10)
        P.append(lock(q, 0.0085, 0.0016, 'band', 4, tip=0.9, root=0.5, blunt=0.95, out=d, soft=0.2, press=False))
    return P


def flower(high=0.018):
    o = S.at(-62, 24, high)
    d = unit(o - S.c)
    x = unit(np.cross([0, 1.0, 0], d))
    y = np.cross(d, x)
    P = []
    for i in range(5):
        a = i / 5 * 2 * np.pi
        w = x * np.cos(a) + y * np.sin(a)
        q = np.array([o, o + w * 0.012 + d * 0.004, o + w * 0.024 + d * 0.0035])
        P.append(lock(curve(q, 10), 0.0125, 0.0030, 'band', 5, tip=0.35, root=0.45, belly=0.62, out=d, soft=0.25, press=False, crease=0.3))
    P.append(ball(o + d * 0.004, 0.0062, 'gold', 5, 8, (1, 1, 1)))
    return P


def clips(high=0.0185):
    P = []
    for th, ph, c in ((-57, 36, 'band'), (-62, 26, 'white')):
        o = S.at(th, ph, high)
        d = unit(o - S.c)
        x = unit(np.cross([0, 1.0, 0], d))
        w = unit(x + np.cross(d, x) * 0.45)
        P.append(lock(np.array([o - w * 0.022, o, o + w * 0.022]), 0.0052, 0.0034, c, 5, tip=0.55, root=0.75, belly=0.5, blunt=0.55, out=d, soft=0.3, press=False))
    return P


STYLES = dict(short=short, spiky=spiky, slick=slick, flattop=flattop, mohawk=mohawk, afro=afro, braids=braids, topknot=topknot, ponytail=ponytail, bun=bun_, twin=twin, long=long_, buzz=buzz,
              messy=tousled, wolf=wolf, bob=bob, curly=curly, wavy=wavy, tails=tails, side=side_tail, braid=braid, fade=fade)  # prettier-ignore
FRINGES = ('swept', 'parted', 'choppy', 'straight', 'cross', 'up', 'curls')
WORN = {'band': band, 'tied': lambda: band(True), 'visor': visor, 'bow': bow, 'bow-back': lambda: bow(True), 'flower': flower, 'flower-high': lambda: flower(0.036), 'clips': clips, 'clips-high': lambda: clips(0.034)}


def save(name, bits, hides=(), kind='hair'):
    at = np.cumsum([0] + [len(b.p) for b in bits])
    p, n, c, tail = (np.concatenate([getattr(b, k) for b in bits]) for k in ('p', 'n', 'c', 'tail'))
    t = np.concatenate([b.t + a for b, a in zip(bits, at)])
    names = list(dict.fromkeys(c))
    si = np.tile(np.array([HEADB, TAIL, 0, 0], 'u1'), (len(p), 1))
    sw = np.zeros((len(p), 4), 'u1')
    sw[:, 1] = np.round(np.clip(tail, 0, 1) * 255)
    sw[:, 0] = 255 - sw[:, 1]
    si[sw[:, 1] == 0, 1] = 0
    press = np.concatenate([pressed(b) for b in bits])
    out = dict(p=core.short(p), n=np.round(unit(n) * 127).astype('i1'), f=t.astype('u2'), si=si, sw=sw)
    if kind == 'hair' and any(b.u.any() for b in bits):
        out['u'] = np.concatenate([b.u for b in bits]).astype('<i2')
    out['d.m'] = core.short(moved(p))
    if kind == 'hair' and np.abs(press).max() > 5e-4:
        i = np.flatnonzero(np.abs(press).max(1) > 2e-4)
        out['i.band'], out['s.band'] = i.astype('u2'), core.short(press[i])
    if len(names) > 1:
        out['k'] = np.array([names.index(x) for x in c], 'u1')
    core.write(name, dict(colours=names, hides=list(hides)), out)
    print('   ', len(t), 'triangles', len(p), 'points')


def main(names):
    for k, f in STYLES.items():
        if not names or k in names:
            save(f'hair-{k}', f(), ('scalp',))
    for k in FRINGES:
        if not names or f'fringe-{k}' in names:
            save(f'hair-fringe-{k}', fringe(k))
    for k, f in WORN.items():
        if not names or k in names:
            save(f'worn-{k}', f(), kind='worn')


if __name__ == '__main__':
    main(sys.argv[1:])
