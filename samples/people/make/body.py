# Standing, dressing and shoeing a body.
import os, tempfile
import numpy as np
from scipy.interpolate import RegularGridInterpolator
from scipy.spatial import cKDTree
import mh
from face import part, spline, hexed, grid, join
from hair import unit

TMP = os.environ.get('CLAUDE_JOB_DIR', tempfile.gettempdir()) + '/tmp/people'
os.makedirs(TMP, exist_ok=True)


def fingers(v, side, curl, spread=0, thumb=(20, 12)):
    """Turns that close a hand. curl: degrees at the three joints."""
    J = lambda b, e='head': mh.joint(v, f'{b}.{side}____{e}')
    wrist, mid = J('wrist'), J('finger3-1')
    across = J('finger2-1') - J('finger5-1')
    palm = unit(np.cross(mid - wrist, across)) * (1 if side == 'R' else -1)  # out of the back of the hand
    if (palm @ (J('finger1-3', 'tail') - wrist)) > 0:
        palm = -palm
    out = {}
    for f in range(2, 6):
        for k in range(1, 4):
            d = J(f'finger{f}-{k}', 'tail') - J(f'finger{f}-{k}')
            m = mh.rot(np.cross(palm, d), -curl[k - 1] * (1 + 0.08 * (f - 3)))
            if k == 1:  # fingers lie together, not spread
                flat = lambda x: unit(x - (x @ palm) * palm)
                x, y = flat(d), flat(J('finger3-1', 'tail') - J('finger3-1'))
                m = m @ mh.rot(palm, np.degrees(np.arctan2(np.cross(x, y) @ palm, x @ y)) * 0.75)
            out[f'finger{f}-{k}.{side}'] = m
    d = J('finger1-2', 'tail') - J('finger1-1')
    ax = np.cross(palm, d)
    out[f'finger1-1.{side}'] = mh.rot(ax, -thumb[0])
    out[f'finger1-2.{side}'] = mh.rot(ax, -thumb[1])
    out[f'finger1-3.{side}'] = mh.rot(ax, -thumb[1])
    return out, dict(at=(J('finger3-1') + J('finger2-1') + J('finger4-1')) / 3 - palm * 0.2 - unit(mid - wrist) * 0.05, along=unit(across), palm=palm, tips=unit(mid - wrist))


def turns(pose, v):
    """{bone: [(axis, degrees), ...]} to matrices; the first in the list is done first. Axis e bends an elbow forwards, t twists along the arm."""
    out = {}
    for b, l in pose.items():
        m = np.eye(3)
        for ax, deg in l:
            if ax in 'et':
                s = b[-1]
                d = unit(mh.joint(v, f'wrist.{s}____head') - mh.joint(v, f'lowerarm01.{s}____head'))
                a = d if ax == 't' else unit(np.cross(d, [0, 0, 1.0]))
            else:
                a = {'x': [1, 0, 0], 'y': [0, 1, 0], 'z': [0, 0, 1]}[ax]
            m = mh.rot(a, deg) @ m
        out[b] = m
    return out


def part_way(T, k):
    """The same turns, only done for a share."""
    from scipy.spatial.transform import Rotation as R
    return {b: R.from_rotvec(R.from_matrix(m).as_rotvec() * k).as_matrix() for b, m in T.items()}


class Poser:
    """Moves any point that belongs to the body as the skin near it moves."""

    def __init__(self, v, T):
        self.v, self.T = v, T
        self.ids = np.unique(mh.group('body'))
        self.tree = cKDTree(v[self.ids])
        self.done, self.bone = mh.pose(v, T)
        W = mh.weight_matrix()
        self.A = np.stack([np.concatenate([np.concatenate([self._m(b)[0], self._m(b)[1][:, None]], 1), [[0, 0, 0, 1]]]) for b in mh.BONES])
        self.W = W

    def _m(self, b):
        o = self.bone(b, np.zeros(3))[0]
        return np.stack([self.bone(b, e)[0] - o for e in np.eye(3)], 1), o

    def weights(self, p, k=6):
        d, i = self.tree.query(p, k=k)
        w = 1 / (d + 1e-3) ** 2
        w /= w.sum(1, keepdims=True)
        return np.einsum('ij,ijk->ik', w, self.W[self.ids[i]])

    def move(self, p, n=None, w=None):
        w = self.weights(p) if w is None else w
        M = np.einsum('ij,jkl->ikl', w, self.A)
        q = np.einsum('ijk,ik->ij', M[:, :3, :3], p) + M[:, :3, 3]
        return q if n is None else (q, unit(np.einsum('ijk,ik->ij', M[:, :3, :3], n)))

    def rigid(self, b, p, n=None):
        m, o = self._m(b)
        q = np.atleast_2d(p) @ m.T + o
        return q if n is None else (q, n @ m.T)


def limb(v, p, a, b):
    """How far along from joint a to joint b (0 to 1 and on), and how far from that line."""
    A, B = mh.joint(v, a), mh.joint(v, b)
    d = B - A
    t = ((p - A) @ d) / (d @ d)
    return t, np.linalg.norm(p - A - t[:, None] * d, axis=1)


def arm_share(p_w):
    k = [i for i, b in enumerate(mh.BONES) if b.split('.')[0] in ('upperarm01', 'upperarm02', 'lowerarm01', 'lowerarm02', 'wrist') or b.startswith(('finger', 'metacarpal'))]
    return p_w[:, k].sum(1)


def cloth(v, fields, ease, smooth=12, levels=1, keep=None):
    """A shell round the body where all the fields are above nothing. ease(p, n): how far off the skin. The border lies exactly where a field is zero."""
    f = mh.group('body')
    W = mh.weight_matrix()
    val = lambda p, w: np.stack([g(p, w) for g in fields], 1)
    s = val(v, W)
    ok = (s[f].mean(1) > 0).all(1)
    if keep is not None:
        ok &= keep(v[f].mean(1))
    p, q, w, ids = mh.pick(v, f[ok], W)
    for _ in range(3):  # shed single teeth along the border
        e = np.sort(np.stack([q, np.roll(q, -1, 1)], 2).reshape(-1, 2), 1)
        u, inv, cnt = np.unique(e, axis=0, return_inverse=True, return_counts=True)
        b = (cnt[inv.reshape(-1)] == 1).reshape(q.shape).sum(1)
        q = q[b < 3]
    # one piece only
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    lab = connected_components(coo_matrix((np.ones(q.size), (q.ravel(), np.roll(q, -1, 1).ravel())), shape=(len(p),) * 2), False)[1]
    q = q[lab[q[:, 0]] == np.bincount(lab[q[:, 0]]).argmax()]
    p, q, w, _ = mh.pick(p, q, w)
    n = mh.normals(p, q)
    e = np.sort(np.stack([q, np.roll(q, -1, 1)], 2).reshape(-1, 2), 1)
    u, cnt = np.unique(e, axis=0, return_counts=True)
    B = np.unique(u[cnt == 1])
    # slide the border onto its line
    which = np.argmin(np.abs(val(p, w)[B]), 1)
    for _ in range(6):
        s0 = val(p[B], w[B])[np.arange(len(B)), which]
        G = np.stack([(val(p[B] + h, w[B])[np.arange(len(B)), which] - s0) / 0.01 for h in np.eye(3) * 0.01], 1)
        G -= (G * n[B]).sum(1, keepdims=True) * n[B]
        step = -s0[:, None] * G / np.maximum((G * G).sum(1, keepdims=True), 0.05)
        l = np.linalg.norm(step, axis=1, keepdims=True)
        p[B] += step * np.minimum(1, 0.25 / np.maximum(l, 1e-6))
    fix = np.zeros(len(p))
    fix[B] = 0.85
    base = p.copy()
    n = unit(mh.relax(mh.normals(p, q), q, 8, 0.6))
    p = p + n * ease(p, n)[:, None]
    p = mh.relax(p, q, smooth, 0.5, fixed=fix)
    # nowhere inside the skin
    tree = cKDTree(v[np.unique(f)])
    bn = mh.normals(v, f)[np.unique(f)]
    for _ in range(4):
        d, i = tree.query(p)
        out = ((p - tree.data[i]) * bn[i]).sum(1)
        p += bn[i] * np.maximum(0, 0.07 - out)[:, None]
    for _ in range(levels):
        p, q, base = mh.finer(p, q, base)
    return p, q, base


def hang(v, p, w, axis, lo, slope=0.16):
    """Cloth does not follow the body in under the chest: it falls from the widest place above, only a little inwards."""
    x, z = p[:, 0] - axis[0], p[:, 2] - axis[1]
    r, th = np.hypot(x, z), np.arctan2(x, z)
    on = (arm_share(w) < 0.25) & (np.abs(p[:, 0]) < mh.joint(v, 'upperarm01.L____head')[0] + 0.25)
    A, Y = 72, 64
    top = mh.joint(v, 'upperarm01.L____head')[1] - 0.35
    ys = np.linspace(top, lo - 0.1, Y)
    ti = np.round((th + np.pi) / (2 * np.pi) * A).astype(int) % A
    R = np.zeros((Y, A))
    yi = np.clip(np.round((top - p[:, 1]) / (top - lo + 0.1) * (Y - 1)), 0, Y - 1).astype(int)
    k = on & (p[:, 1] <= top)
    np.maximum.at(R, (yi[k], ti[k]), r[k])
    for y in range(1, Y):  # empty places take what is above them, and nothing gets narrower quickly
        R[y] = np.maximum(R[y], R[y - 1] - slope * (ys[0] - ys[1]))
    for _ in range(12):
        R = (np.roll(R, 1, 1) + 2 * R + np.roll(R, -1, 1)) / 4
        R[1:-1] = (R[:-2] + 2 * R[1:-1] + R[2:]) / 4
    want = RegularGridInterpolator((ys[::-1], np.arange(A + 1)), np.concatenate([R, R[:, :1]], 1)[::-1], bounds_error=False, fill_value=None)
    q = want(np.stack([np.clip(p[:, 1], ys[-1], ys[0]), np.mod((th + np.pi) / (2 * np.pi) * A, A)], 1))
    k = np.clip((top - p[:, 1]) / 0.5, 0, 1) * np.clip((0.25 - arm_share(w)) / 0.15, 0, 1)
    r2 = r + np.maximum(q - r, -0.12) * k
    out = p.copy()
    out[:, 0], out[:, 2] = axis[0] + x / r * r2, axis[1] + z / r * r2
    return out


def crease(p, n, lines):
    """Folds: each a line from a to b, so deep, so wide. One side of a fold is steeper than the other."""
    d = np.zeros(len(p))
    for a, b, deep, wide in lines:
        a, b = np.asarray(a, float), np.asarray(b, float)
        ab = b - a
        L = np.linalg.norm(ab)
        t = np.clip((p - a) @ ab / L**2, 0, 1)
        q = p - a - t[:, None] * ab
        s = np.cross(ab / L, n)
        s = (q * s).sum(1) / np.maximum(np.linalg.norm(s, axis=1), 0.2)
        dist = np.linalg.norm(q, axis=1)
        w = wide * (0.5 + 0.8 * t)
        near = np.exp(-((dist / (w * 1.6)) ** 2))
        d += deep * near * np.sin(np.clip(s / w, -1.5, 1.5) * np.pi / 2 * 1.2) * np.sin(np.pi * np.clip(t * 0.92 + 0.06, 0, 1)) ** 0.6
    return p + n * d[:, None]


def rims(q):
    """The loops of points round the openings, each in order."""
    e = np.stack([q, np.roll(q, -1, 1)], 2).reshape(-1, 2)
    e = e[e[:, 0] != e[:, 1]]
    key = np.sort(e, 1)
    u, inv, cnt = np.unique(key, axis=0, return_inverse=True, return_counts=True)
    b = e[cnt[inv.reshape(-1)] == 1]
    nxt = {a: c for a, c in b}
    loops = []
    while nxt:
        s = next(iter(nxt))
        l, x = [], s
        while x in nxt:
            l.append(x)
            x = nxt.pop(x)
        if len(l) > 8:
            loops.append(np.array(l))
    return loops


def closed(pts, m):
    """An even, calm loop through points."""
    p = np.asarray(pts)
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.r_[p, p[:1]], axis=0), axis=1))]
    t = np.linspace(0, d[-1], m, endpoint=False)
    q = np.stack([np.interp(t, d, np.r_[p[:, i], p[:1, i]]) for i in range(3)], 1)
    for _ in range(3):
        q = (np.roll(q, 1, 0) + q * 2 + np.roll(q, -1, 0)) / 4
    return q


def trim(loop, outv, upv, h, thick, colour, m=96):
    """A knitted band round an opening: up from the edge by h."""
    rows = [loop + outv * o + upv * (h * y) for y, o in ((-0.12, 0.0), (0, thick), (0.55, thick * 1.1), (0.95, thick * 0.9), (1, 0.0), (0.9, -thick), (0.3, -thick))]
    v = np.concatenate(rows)
    f = mh.triangles(grid(len(rows), len(loop)))
    n = mh.normals(v, f)
    if (n[len(loop):2 * len(loop)] * outv).sum() < 0:
        f, n = f[:, ::-1], -n
    return part('trim', 'cloth', v, f, n, colour)


def shoes(v, P, look):
    """Trainers, built round the shape of the foot in slices from heel to toe."""
    out = []
    main, sole, extra = hexed(look['main']), hexed(look['sole']), hexed(look['extra'])
    f = mh.group('body')
    ids = np.unique(f)
    for s, side in ((1, 'L'), (-1, 'R')):
        ank = mh.joint(v, f'foot.{side}____head')
        p = v[ids]
        W = mh.weight_matrix()[ids]
        k = [i for i, b in enumerate(mh.BONES) if b.endswith('.' + side) and (b.startswith('foot') or b.startswith('toe'))]
        ft = p[(W[:, k].sum(1) > 0.5)]
        low = ft[:, 1].min()
        toe = ft[ft[:, 2].argmax()]
        heel = ft[ft[:, 2].argmin()]
        ax = unit((toe - heel) * [1, 0, 1])
        sd = np.array([ax[2], 0, -ax[0]])
        t = (ft - heel) @ ax
        w = (ft - heel) @ sd
        L = t.max()
        T_ = np.linspace(-0.1, L + 0.14, 30)
        rows, base = [], []
        an = np.linspace(0, 2 * np.pi, 36, endpoint=False)
        tops, lo, hi = [], [], []
        for x in T_:
            near = np.abs(t - np.clip(x, 0.12, L - 0.16)) < 0.16
            lo.append(w[near].min()), hi.append(w[near].max())
            tops.append(np.minimum(ft[near, 1].max(), ank[1] + 0.1))
        sm = lambda a: np.convolve(np.r_[a[0], a[0], a, a[-1], a[-1]], np.ones(5) / 5, 'valid')
        lo, hi, tops = sm(np.array(lo)), sm(np.array(hi)), sm(np.array(tops))
        for i, x in enumerate(T_):
            u = i / 29
            r = np.sqrt(np.clip(1 - np.clip((x - (L - 0.28)) / 0.42, 0, 1) ** 2, 0, 1)) * np.sqrt(np.clip(1 - np.clip((0.12 - x) / 0.23, 0, 1) ** 2, 0, 1))
            mid, half = (lo[i] + hi[i]) / 2, (hi[i] - lo[i]) / 2 + 0.07
            half = max(half * (0.25 + 0.75 * r), 0.02) if 0 < i < 29 else 0.02
            top = tops[i] + 0.09
            if u < 0.42:
                top = max(top, ank[1] + 0.02 + 0.16 * (u < 0.12))
            top = low + (top - low) * (0.35 + 0.65 * r)
            c, z = np.cos(an), np.sin(an)
            X = mid + half * np.sign(c) * np.abs(c) ** 0.72
            Y = np.where(z > 0, np.abs(z) ** 0.9, -np.abs(z) ** 0.35 * 0.28) * (top - low - 0.05) * 0.8 + (top - low) * 0.22 + low
            rows.append(heel * [1, 0, 1] + ax * x + sd * X[:, None] + np.array([0, 1.0, 0]) * Y[:, None])
            half2 = half + 0.045
            zz = np.clip(np.sin(an) * 1.6, -1, 1)
            base.append(heel * [1, 0, 1] + ax * (x + (0.03 if u > 0.9 else -0.03 if u < 0.1 else 0)) + sd * (mid + half2 * np.sign(c) * np.abs(c) ** 0.5)[:, None] + np.array([0, 1.0, 0]) * (low - 0.09 + (zz + 1) * 0.12 + 0.05 * max(0, u - 0.8) * 5 * 0.6)[:, None])
        for rr, col, nm in ((rows, main, 'shoe'), (base, sole, 'sole')):
            pv = np.concatenate(rr)
            pf = mh.triangles(grid(30, 36))
            n = mh.normals(pv, pf)
            if (n * (pv - pv.mean(0))).sum() < 0:
                pf, n = pf[:, ::-1], -n
            c = np.tile(col, (len(pv), 1))
            if nm == 'shoe':
                U = np.repeat(T_ / L, 36)
                S = np.tile(np.abs(np.cos(an)), 30)
                two = np.maximum(np.minimum(0.055 - np.abs(U - 0.42 - 0.25 * np.tile(np.sin(an), 30)), (S - 0.55) * 0.3), 0.1 - U)
            else:
                two = low - 0.03 - pv[:, 1]
            out.append((side, part(nm, 'cloth', pv, pf, n, c, uv=np.stack([two, np.full(len(two), float(look['extra']))], 1))))
        # laces
        for j in range(5):
            i = 14 + j * 2
            r = rows[i]
            seg = r[5:14]
            line = spline(seg, 14)
            o = unit(line - (heel * [1, 0, 1] + ax * T_[i] + sd * (lo[i] + hi[i]) / 2 + [0, low + 0.2, 0]))
            wv = np.full(14, 0.024)
            out.append((side, part('lace', 'cloth', *ribbon_(line + o * 0.012, ax, wv, o), sole)))
    res = []
    for side, p in out:
        p['v'], p['n'] = P.rigid(f'foot.{side}', p['v'], p['n'])
        res.append(p)
    return res


def ribbon_(line, up, w, out):
    from face import ribbon
    return ribbon(line, up, (w, w), out, 0.012)


def racket(P, hold, bone, look, roll=0, tilt=0):
    """Held in the right hand: grip, shaft, frame and strings."""
    way = hold['along'] * np.cos(np.radians(tilt)) + hold['tips'] * np.sin(np.radians(tilt))
    at = P.rigid(bone, hold['at'])[0]
    up = unit(P.rigid(bone, hold['at'] + way)[0] - at)
    side = unit(np.cross(up, [0.0, 0, 1]))
    side = mh.rot(up, roll) @ side
    nor = np.cross(side, up)
    out = []

    def tube(path, r, colour, kind='hard', k=12, close=False):
        path = np.asarray(path, float)
        T = unit(np.gradient(path, axis=0) if not close else np.roll(path, -1, 0) - np.roll(path, 1, 0))
        A = unit(np.cross(T, nor + 1e-3))
        Bv = np.cross(T, A)
        a = np.linspace(0, 2 * np.pi, k, endpoint=False)
        r = np.broadcast_to(r, (len(path),))
        v = (path[:, None] + (A[:, None] * np.cos(a)[None, :, None] + Bv[:, None] * np.sin(a)[None, :, None]) * r[:, None, None]).reshape(-1, 3)
        f = grid(len(path), k)
        if close:
            m = len(path)
            f = np.concatenate([f, [[(m - 1) * k + b, (m - 1) * k + (b + 1) % k, (b + 1) % k, b] for b in range(k)]])
        f = mh.triangles(f)
        n = mh.normals(v, f)
        if (n * (v - np.repeat(path, k, 0))).sum() < 0:
            f, n = f[:, ::-1], -n
        return part('racket', kind, v, f, n, colour)
    y = lambda t: at + up * np.asarray(t)[..., None]
    t = np.linspace(-0.55, 1.15, 40)
    out.append(tube(y(t), 0.145 + 0.008 * (np.arange(40) % 4 > 1) + 0.02 * (np.arange(40) < 2), hexed(look['grip'])))
    out.append(tube(y(np.linspace(1.15, 1.6, 8)), np.linspace(0.13, 0.05, 8), hexed(look['a'])))
    out.append(tube(y(np.linspace(1.55, 3.75, 10)), 0.042, hexed(look['b'])))
    a = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    c = y(np.array(4.95))
    ring = c + side * (np.sin(a) * 0.98)[:, None] + up * (-np.cos(a) * 1.24)[:, None]
    h = tube(ring, 0.062, hexed(look['a']), close=True)
    top = np.repeat(np.cos(a) > -0.2, 12)
    h['c'] = np.where(top[:, None], hexed(look['a']), hexed(look['b']))
    out.append(h)
    for i in np.linspace(-0.88, 0.88, 19):
        e = 1.24 * np.sqrt(1 - (i / 0.98) ** 2)
        out.append(tube([c + side * i - up * e, c + side * i + up * e], 0.0075, hexed(0xE9E6DA), k=4))
    for i in np.linspace(-1.12, 1.12, 22):
        e = 0.98 * np.sqrt(1 - (i / 1.24) ** 2)
        out.append(tube([c + up * i - side * e, c + up * i + side * e], 0.0075, hexed(0xE9E6DA), k=4))
    from hair import merge
    return merge(out, 'racket')


def phone(P, hold, bone, colour):
    """Held up in the right hand, seen from behind."""
    at = P.rigid(bone, hold['at'] + hold['palm'] * -0.12 + hold['tips'] * 0.35)[0]
    way = lambda x: unit(P.rigid(bone, hold['at'] + x)[0] - P.rigid(bone, hold['at'])[0])
    x, y, z = way(hold['along']), way(hold['tips']), way(hold['palm'])
    out = []
    from hair import merge
    for (w, h, d), c, off in (((0.74, 0.36, 0.045), colour, 0), ((0.7, 0.33, 0.01), 0x9FC4CC, 0.045)):
        a = np.linspace(0, 2 * np.pi, 40, endpoint=False)
        cs, sn = np.cos(a), np.sin(a)
        ring = np.stack([w * np.sign(cs) * np.abs(cs) ** 0.35, h * np.sign(sn) * np.abs(sn) ** 0.35], 1)
        rows = [ring * k for k in (0.001, 0.96, 1, 1, 0.96, 0.001)]
        zs = [-d, -d, -d * 0.6, d * 0.6, d, d]
        v = np.concatenate([at + r[:, :1] * x + r[:, 1:] * y + (q - off) * z for r, q in zip(rows, zs)])
        f = mh.triangles(grid(6, 40))
        n = mh.normals(v, f)
        if (n * (v - at)).sum() < 0:
            f, n = f[:, ::-1], -n
        out.append(part('phone', 'hard', v, f, n, hexed(c)))
    return merge(out, 'phone')
