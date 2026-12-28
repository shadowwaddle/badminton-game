"""Tools for wardrobe.py and hair.py: cutting a mesh along lines, making it light, and turning it into the arrays of core.write. Metres throughout."""
from functools import lru_cache
import numpy as np
from scipy.sparse import coo_matrix
from scipy.spatial import ConvexHull, cKDTree
import core
import mh

ARM = [i for i, b in enumerate(core.BONES) if 'Arm' in b or 'Hand' in b or 'Elbow' in b]


def unit(x):
    return x / np.maximum(np.linalg.norm(x, axis=-1, keepdims=True), 1e-12)


def ease_in(a, b, x):
    t = np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def normals(p, t):
    """Of triangles, each corner counting by its angle: calm even where the triangles are long."""
    out = np.zeros_like(p)
    n = unit(np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]))
    for i in range(3):
        a, b = unit(p[t[:, (i + 1) % 3]] - p[t[:, i]]), unit(p[t[:, (i + 2) % 3]] - p[t[:, i]])
        w = np.arccos(np.clip((a * b).sum(1), -1, 1))[:, None]
        for c in range(3):
            np.add.at(out[:, c], t[:, i], (n * w)[:, c])
    return unit(out)


def used(p, t, *more):
    u, inv = np.unique(t, return_inverse=True)
    return (p[u], inv.reshape(t.shape), *[m[u] for m in more])


# ---- the body as a tailor sees it
class Figure:
    """One of the two bodies: its skin, joints, and how thick it is at every height and in every direction."""

    def __init__(self, sex):
        self.sex = sex
        self.v = core.body(sex)
        self.j = {k: np.array(p) for k, p in core.joints(sex).items()}
        self.w = core.weights()
        self.q = mh.group('body')
        self.n = mh.normals(self.v, self.q)
        self.arm = self.w[:, ARM].sum(1)
        c = self.v[self.q].mean(1)
        self.fine = {}
        self.c, self.a = c, self.arm[self.q].mean(1)
        self.zc = {'f': 0.045, 'm': 0.025}[sex]  # the middle of the trunk, front to back

    def shell(self, keep, levels=1):
        """The skin where keep(middle, share of the arm) is true, finer: points, squares, bone shares of the arm."""
        ok = keep(self.c, self.a)
        p, q, a, _ = mh.pick(self.v, self.q[ok], self.arm)
        lab = coo_matrix((np.ones(q.size), (q.ravel(), np.roll(q, -1, 1).ravel())), shape=(len(p),) * 2)
        from scipy.sparse.csgraph import connected_components
        lab = connected_components(lab, False)[1]
        q = q[lab[q[:, 0]] == np.bincount(lab[q[:, 0]]).argmax()]
        p, q, a, _ = mh.pick(p, q, a)
        for _ in range(levels):
            p, q, a = mh.finer(p, q, a)
        return p, q, a

    @lru_cache(None)
    def dense(self):
        p, q, a = self.shell(lambda c, a: (c[:, 1] > 0.05) & (c[:, 1] < 1.56), 1)
        return p, a

    @lru_cache(None)
    def girth(self, build='athletic'):
        """Convex slices of the trunk with both thighs: radius[height][direction] round (0, zc). Direction 0 is the front, +90 their left."""
        p, a = self.dense()
        ys, th = np.linspace(0.45, 1.44, 100), np.linspace(-np.pi, np.pi, 145)
        R = np.zeros((len(ys), len(th)))
        for i, y in enumerate(ys):
            s = p[(np.abs(p[:, 1] - y) < 0.011) & (a < 0.35)]
            R[i] = hull_radius(s[:, 0], s[:, 2] - self.zc, th)
        return ys, th, calm(R, 2)


def calm(R, rounds):
    """Smooths a table of radii, round and up."""
    R = R.copy()
    for _ in range(rounds):
        c = R[:, :-1]
        c = (np.roll(c, 1, 1) + 2 * c + np.roll(c, -1, 1)) / 4
        c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4
        R = np.concatenate([c, c[:, :1]], 1)
    return R


def hull_radius(x, z, th):
    """How far the convex outline of these points reaches in each direction."""
    pts = np.stack([x, z], 1)
    h = ConvexHull(pts)
    n, d = h.equations[:, :2], -h.equations[:, 2]
    u = np.stack([np.sin(th), np.cos(th)], 1)
    c = u @ n.T
    with np.errstate(divide='ignore'):
        return np.where(c > 1e-6, d / np.maximum(c, 1e-6), 9).min(1)


def look_up(ys, th, R, y, a):
    """A table of radii, read between its points."""
    a = (a + np.pi) % (2 * np.pi) - np.pi
    i = np.clip((y - ys[0]) / (ys[1] - ys[0]), 0, len(ys) - 1.001)
    k = np.clip((a - th[0]) / (th[1] - th[0]), 0, len(th) - 1.001)
    i0, k0 = i.astype(int), k.astype(int)
    f, g = i - i0, k - k0
    return (R[i0, k0] * (1 - f) + R[i0 + 1, k0] * f) * (1 - g) + (R[i0, k0 + 1] * (1 - f) + R[i0 + 1, k0 + 1] * f) * g


# ---- cutting
def cut(p, t, s, *more, snap=0.22):
    """Cuts triangles along the line where s is nothing. Gives p, t, which side each triangle lies on, and the further columns."""
    p, s = p.copy(), s.astype(float).copy()
    more = [m.astype(float).copy() for m in more]
    e = np.unique(np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1), axis=0)
    x = e[(s[e[:, 0]] * s[e[:, 1]]) < 0]
    f = s[x[:, 0]] / (s[x[:, 0]] - s[x[:, 1]])
    for near, i, o in ((f < snap, 0, 1), (f > 1 - snap, 1, 0)):  # a point almost on the line goes onto it
        a, b, g = x[near, i], x[near, o], (f if i == 0 else 1 - f)[near]
        first = np.unique(a, return_index=True)[1]
        a, b, g = a[first], b[first], g[first][:, None]
        for m in (p, *more):
            h = g if m.ndim > 1 else g[:, 0]
            m[a] = m[a] * (1 - h) + m[b] * h
        s[a] = 0
    x = e[(s[e[:, 0]] * s[e[:, 1]]) < 0]
    f = s[x[:, 0]] / (s[x[:, 0]] - s[x[:, 1]])
    at = {(a, b): len(p) + i for i, (a, b) in enumerate(map(tuple, x))}
    add = lambda m: np.concatenate([m, m[x[:, 0]] * (1 - (f[:, None] if m.ndim > 1 else f)) + m[x[:, 1]] * (f[:, None] if m.ndim > 1 else f)])
    p, more = add(p), [add(m) for m in more]
    sg = np.sign(s)
    out, side = [], []
    for tri in t:
        g = sg[tri]
        if (g >= 0).all() or (g <= 0).all():
            out.append(tri)
            side.append(g.sum() > 0)
            continue
        if (g == 0).any():
            i = int(np.nonzero(g == 0)[0][0])
            a, b, c = tri[i], tri[(i + 1) % 3], tri[(i + 2) % 3]
            m = at[(min(b, c), max(b, c))]
            out += [[a, b, m], [a, m, c]]
            side += [sg[b] > 0, sg[c] > 0]
            continue
        i = int(np.nonzero(g == -np.sign(g.sum()))[0][0])  # the one alone on its side
        a, b, c = tri[i], tri[(i + 1) % 3], tri[(i + 2) % 3]
        m, n = at[(min(a, b), max(a, b))], at[(min(a, c), max(a, c))]
        out += [[a, m, n], [m, b, c], [m, c, n]]
        side += [sg[a] > 0, sg[b] > 0, sg[b] > 0]
    out, side = np.array(out), np.array(side)
    ok = (out[:, 0] != out[:, 1]) & (out[:, 1] != out[:, 2]) & (out[:, 0] != out[:, 2])
    return (p, out[ok], side[ok], *more)


# ---- fewer triangles
def thin(p, t, lab, goal, even=2e-3):
    """Joins points until about `goal` triangles are left, where it changes the shape least. Borders, and lines between regions of `lab`, stay lines."""
    p, t, lab = p.copy(), t.copy(), np.asarray(lab).copy()
    n = len(p)

    def planes(nn, d, w):
        v = np.concatenate([nn, d[:, None]], 1)
        return np.einsum('i,ij,ik->ijk', w, v, v)

    def features(t, lab):
        e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1)
        l = np.tile(lab, 3)
        o = np.lexsort((l, e[:, 1], e[:, 0]))
        e, l, tri = e[o], l[o], np.tile(np.arange(len(t)), 3)[o]
        new = np.r_[True, (e[1:] != e[:-1]).any(1)]
        start = np.nonzero(new)[0]
        cnt = np.diff(np.r_[start, len(e)])
        lo, hi = l[start], l[start + cnt - 1]
        return e[start], (cnt == 1) | (lo != hi), cnt, tri[start]

    e, fe, cnt, tri = features(t, lab)
    a, b, c = p[t[:, 0]], p[t[:, 1]], p[t[:, 2]]
    x = np.cross(b - a, c - a)
    area = np.linalg.norm(x, axis=1) / 2
    m = unit(x)
    K = planes(m, -(m * a).sum(1), area)
    Q = np.zeros((n, 4, 4))
    for i in range(3):
        np.add.at(Q, t[:, i], K)
    # a little pull to stay where they are keeps the triangles even
    for ax in np.eye(3):
        K = planes(np.tile(ax, (n, 1)), -p @ ax, np.full(n, even * area.mean() * 2))
        Q += K
    f = e[fe]
    d = p[f[:, 1]] - p[f[:, 0]]
    s = unit(np.cross(d, m[tri[fe]]))
    K = planes(s, -(s * p[f[:, 0]]).sum(1), (d * d).sum(1) * 4)
    for i in range(2):
        np.add.at(Q, f[:, i], K)

    def cost(Q, x):
        h = np.concatenate([x, np.ones((len(x), 1))], 1)
        return np.einsum('ij,ijk,ik->i', h, Q, h)

    wide, tired = 1, np.zeros(n)
    for _ in range(600):
        if len(t) <= goal:
            break
        e, fe, cnt, _x = features(t, lab)
        deg = np.zeros(n, int)
        np.add.at(deg, e[fe].ravel(), 1)
        kind = np.where(deg == 0, 0, np.where(deg == 2, 1, 2))
        a, b = e[:, 0], e[:, 1]
        ka, kb = kind[a], kind[b]
        ok = ~((ka > 0) & (kb > 0) & ~fe) & ~((ka == 2) & (kb == 2))
        A = coo_matrix((np.ones(2 * len(e)), (np.r_[a, b], np.r_[b, a])), shape=(n, n)).tocsr()
        common = np.asarray(A[a].multiply(A[b]).sum(1)).ravel()
        ok &= common == cnt
        e, a, b, ka, kb = e[ok], a[ok], b[ok], ka[ok], kb[ok]
        q = Q[a] + Q[b]
        L, r = q[:, :3, :3] + np.eye(3) * 1e-10, -q[:, :3, 3]
        best = np.linalg.solve(L, r[..., None])[..., 0]
        mid, half = (p[a] + p[b]) / 2, np.linalg.norm(p[a] - p[b], axis=1)
        best = np.where((np.linalg.norm(best - mid, axis=1) < half)[:, None], best, mid)
        best = np.where((ka > kb)[:, None], p[a], np.where((kb > ka)[:, None], p[b], best))
        k = (cost(q, best) + 1e-9 * half**2) * 4.0 ** np.maximum(tired[a], tired[b])
        rank = np.empty(len(e), int)
        o = np.argsort(k)
        rank[o] = np.arange(len(e))
        most = max(30, int((len(t) - goal) * 0.5) + 1)
        limit = min(len(e), wide * max(most * 3, len(e) // 5))
        live = rank < limit
        big = len(e) + 1
        m1 = np.full(n, big)
        np.minimum.at(m1, a[live], rank[live]), np.minimum.at(m1, b[live], rank[live])
        mt = m1[t].min(1)
        m2 = np.full(n, big)
        for i in range(3):
            np.minimum.at(m2, t[:, i], mt)
        pick = live & (rank == np.minimum(m2[a], m2[b]))
        # no triangle may turn over
        to = np.full(n, -1)
        ids = np.nonzero(pick)[0]
        ids = ids[np.argsort(rank[ids])][:most]
        to[a[ids]], to[b[ids]] = ids, ids
        which = to[t].max(1)
        hit = which >= 0
        new = p[t]
        for i in range(3):
            on = to[t[:, i]] >= 0
            new[on, i] = best[to[t[on, i]]]
        gone = ((to[t] >= 0).sum(1) >= 2)
        n0 = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]])
        n1 = np.cross(new[:, 1] - new[:, 0], new[:, 2] - new[:, 0])
        bad = hit & ~gone & ((((unit(n0) * unit(n1)).sum(1) < 0.3) & (np.linalg.norm(n0, axis=1) > 2e-8)) | (np.linalg.norm(n1, axis=1) < 1e-9))
        good = np.ones(len(e), bool)
        good[which[bad]] = False
        no = np.unique(which[bad])
        tired[a[no]] += 1
        tired[b[no]] += 1
        ids = ids[good[ids]]
        if len(ids) == 0:
            if limit >= len(e) and tired.min() > 6:
                break
            wide *= 2
            continue
        p[a[ids]] = best[ids]
        Q[a[ids]] = q[ids]
        go = np.arange(n)
        go[b[ids]] = a[ids]
        t = go[t]
        keep = (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])
        t, lab = t[keep], lab[keep]
    p, t = used(p, t)
    return p, t, lab


def loops(t):
    """The borders of a mesh of triangles, each a list of points in order."""
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]])
    key = np.sort(e, 1)
    _, inv, cnt = np.unique(key, axis=0, return_inverse=True, return_counts=True)
    b = e[cnt[inv.reshape(-1)] == 1]
    nxt = {a: c for a, c in b}
    out = []
    while nxt:
        s = next(iter(nxt))
        l, x = [], s
        while x in nxt:
            l.append(x)
            x = nxt.pop(x)
        if len(l) > 5:
            out.append(np.array(l))
    return out


def grid(rows, cols, close=True):
    """Triangles of rows of points; closed: the last column joins the first."""
    i, k = np.meshgrid(np.arange(rows - 1), np.arange(cols if close else cols - 1), indexing='ij')
    a, b = i * cols + k, i * cols + (k + 1) % cols
    q = np.stack([a, b, b + cols, a + cols], -1).reshape(-1, 4)
    return np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])


def outward(p, t, from_):
    """Turns triangles so that they look away from a point or from one point each."""
    n = np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]])
    c = p[t].mean(1) - (from_[t].mean(1) if np.ndim(from_) > 1 else from_)
    return t if (n * c).sum() > 0 else t[:, ::-1]


# ---- bones and builds, the same for everything that lies at one place
@lru_cache(None)
def _skin(sex):
    v = core.body(sex)[core.SKIN]
    ok = (v[:, 1] < 1.6) & (core.weights()[core.SKIN][:, [7, 10]].sum(1) < 0.9)
    return core.SKIN[ok], cKDTree(v[ok])


def soft(sex, p, sigma=0.018, k=48, only=None):
    """Bone shares of cloth at p: those of the skin round about, blended the more the bigger sigma is."""
    ids, tree = _skin(sex)
    d, i = tree.query(p, k=k)
    w = np.exp(-(d**2 - d[:, :1] ** 2) / (2 * (sigma**2 + 0.12 * d[:, :1] ** 2)))
    if only is not None:
        w = w * only(core.body(sex)[ids])[i] + 1e-9
    w /= w.sum(1, keepdims=True)
    return np.einsum('ij,ijk->ik', w, core.weights()[ids[i]])


def carried(sex, p, build, sigma=0.02, k=48):
    """How far cloth at p moves when the body becomes slim or strong."""
    ids, tree = _skin(sex)
    d, i = tree.query(p, k=k)
    w = np.exp(-(d**2 - d[:, :1] ** 2) / (2 * (sigma**2 + 0.12 * d[:, :1] ** 2)))
    w /= w.sum(1, keepdims=True)
    return np.einsum('ij,ijk->ik', w, (core.body(sex, build) - core.body(sex))[ids[i]])


# ---- putting pieces together
class Piece:
    """p, t, n, colour of each point (name), u (flat cut) and where it was before (for bones)."""

    def __init__(self, p, t, colour, n=None, u=None, w=None, far=None):
        self.p, self.t = np.asarray(p, float), np.asarray(t, int)
        self.n = normals(self.p, self.t) if n is None else n
        self.c = np.array([colour] * len(self.p), object) if isinstance(colour, str) else np.asarray(colour, object)
        self.u = np.tile([0, 8191], (len(self.p), 1)) if u is None else u
        self.w = w  # bone shares, if they are not to be found from the place
        self.far = far  # places to find bones and builds from, if not p


def parted(p, t, lab, names, n=None, u=None):
    """Splits points where the colour changes. names[label]: colour. u(p, label): the flat cut."""
    key, inv = np.unique(np.stack([t.ravel(), np.repeat(lab, 3)], 1), axis=0, return_inverse=True)
    q = p[key[:, 0]]
    n = normals(p, t) if n is None else n
    return Piece(q, inv.reshape(t.shape), [names[l] for l in key[:, 1]], n[key[:, 0]], None if u is None else u(q, key[:, 1]))


def write(name, sex, pieces, hides=(), more=None, limit=None, sigma=0.018, tune=None, **meta):
    """Everything in one file; bones and builds from the place of each point. tune(places, shares): a last word on the bones."""
    at = np.cumsum([0] + [len(x.p) for x in pieces])
    cat = lambda k: np.concatenate([getattr(x, k) for x in pieces])
    p, n, c, u = cat('p'), cat('n'), cat('c'), cat('u')
    t = np.concatenate([x.t + a for x, a in zip(pieces, at)])
    far = np.concatenate([x.p if x.far is None else x.far for x in pieces])
    W = soft(sex, far, sigma)
    for x, a in zip(pieces, at):
        if x.w is not None:
            W[a:a + len(x.p)] = x.w
    if tune:
        W = tune(far, W)
    si, sw = core.top4(W)
    names = list(dict.fromkeys(c))
    out = dict(p=core.short(p), n=np.round(unit(n) * 127).astype('i1'), f=t.astype('u2'), si=si, sw=sw)
    for b in ('slim', 'strong'):
        out[f'd.{b}'] = core.short(carried(sex, far, b))
    for k, d in (more or {}).items():
        out[k] = d
    if (u[:, 1] != 8191).any():
        out['u'] = np.clip(np.round(u), 0, 8191).astype('<i2')
    if len(names) > 1:
        out['k'] = np.array([names.index(x) for x in c], 'u1')
    core.write(name, dict(sex=sex, colours=names, hides=list(hides), **meta), out)
    print('   ', len(t), 'triangles', len(p), 'points')
    return p, t, W
