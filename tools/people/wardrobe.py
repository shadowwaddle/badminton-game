"""Clothes, shoes and what is worn at the wrists: MH_DATA=~/makehuman-data python3 wardrobe.py [names]   (for example: tee polo-f shoes; without names: everything)

Every piece is cut like the real thing: the skin's own shape, eased out, hanging from the widest place, cut along clean lines, with a turned hem, collar and cuffs
sewn on, and then made light. One rule keeps any top over any bottom: down to HEM all bottoms stay inside `UNDER` and all tops outside `OVER` of the same outline."""
import sys
from functools import lru_cache
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
import core
import mh
from tailor import (Figure, Piece, carried, cut, ease_in, grid, hull_radius, look_up, loops, normals, outward, parted, soft, thin, unit, used, write)  # noqa: F401

HEM, YTOP = 0.905, 1.465  # where shirts end, and where the print does
UNDER, OVER = 0.008, 0.017
fig = lru_cache(None)(Figure)
# widths at the shoulders were cut for joints so far out; `broad` carries them to the body as it is
broad = lambda sex: fig(sex).j['LeftArm'][0] / {'f': 0.150, 'm': 0.2060}[sex]


# ---- measures
def polar(p, zc):
    return np.arctan2(p[:, 0], p[:, 2] - zc), np.hypot(p[:, 0], p[:, 2] - zc)


@lru_cache(None)
def fall(sex, chest, waist, hip, slope, low=0.6):
    """The outline of a top: outside the body by so much, and falling from the widest place above, inwards by no more than `slope`."""
    ys, th, R = fig(sex).girth()
    e = np.interp(ys, [0.9, 1.02, 1.12, 1.25], [hip, (hip + waist) / 2, waist, chest])[:, None]
    E = R + e
    dy = ys[1] - ys[0]
    for i in range(len(ys) - 2, -1, -1):
        if ys[i] < 1.3:
            E[i] = np.maximum(E[i], E[i + 1] - slope * dy)
    if hip > UNDER:  # always outside skirts and shorts
        for i in np.nonzero((ys > HEM - 0.03) & (ys < 1.0))[0]:
            E[i] = np.maximum(E[i], skirt_ring(sex, ys[i])[1] + OVER)
        # behind, the cloth hangs in one straight line from the shoulder blades to the hem, over every hollow
        on = np.nonzero((ys > HEM - 0.03) & (ys < 1.37))[0]
        back = ease_in(-0.15, -0.75, np.cos(th))
        for k in np.nonzero(back)[0]:
            line = above(ys[on], E[on, k])
            E[on, k] += (line - E[on, k]) * back[k]
    from tailor import calm
    return ys, th, calm(E, 3)


def above(x, y):
    """The tightest line over all these points that never bends inwards."""
    top = []
    for q in zip(x, y):
        while len(top) > 1 and (top[-1][1] - top[-2][1]) * (q[0] - top[-2][0]) <= (q[1] - top[-2][1]) * (top[-1][0] - top[-2][0]):
            top.pop()
        top.append(q)
    return np.interp(x, *zip(*top))


def lean(sex, p, w):
    """Bones of everything round the waist, tops and bottoms alike, so that what lies inside stays inside: from the hips to the ribs the cloth turns bit by bit, in
    one long curve, and the legs only take the lowest part along."""
    w = w.copy()
    B = core.BONES.index
    legs = [i for i, b in enumerate(core.BONES) if 'Leg' in b or 'Knee' in b]
    y = p[:, 1]
    k = ease_in(0.86, 0.91, y) * ease_in(1.32, 1.24, y)
    L = w[:, legs] * ease_in(0.98, 0.86, y)[:, None]
    all_ = w[:, legs].sum(1) + w[:, B('Hips')] + w[:, B('Spine')]
    spine = np.minimum(ease_in(0.88, 1.2, y) * all_, all_ - L.sum(1))
    new = w.copy()
    new[:, legs] = L
    new[:, B('Spine')] = spine
    new[:, B('Hips')] = all_ - L.sum(1) - spine
    return w + (new - w) * k[:, None]


def drape(p, w, n=None):
    """A skirt is one cloth round both legs: a thigh that lifts takes its side along, less and less towards the other one, instead of tearing the hem in two."""
    w = w.copy()
    B = core.BONES.index
    n = len(p) if n is None else n
    q = p[:n]
    f = (0.5 + 0.5 * np.sin(np.arctan2(q[:, 0], q[:, 2] - np.median(q[:, 2]))))
    k = ease_in(0.93, 0.84, q[:, 1])
    for part in ('UpLeg', 'Leg'):
        l, r = B('Left' + part), B('Right' + part)
        both = w[:n, l] + w[:n, r]
        w[:n, l] += (both * f - w[:n, l]) * k
        w[:n, r] = both - w[:n, l]
    return w


def arm_of(sex, p):
    """Along the arm (0 shoulder, 1 elbow, 2 wrist), and the point on its axis; for p on their left (x turned to it)."""
    j = fig(sex).j
    a, b, c = j['LeftArm'], j['LeftForeArm'], j['LeftHand']
    t1 = ((p - a) @ (b - a)) / ((b - a) @ (b - a))
    t2 = ((p - b) @ (c - b)) / ((c - b) @ (c - b))
    # past the elbow the plane half-way between both decides
    m = unit(unit(b - a) + unit(c - b))
    fore = (p - b) @ m > 0
    t = np.where(fore, 1 + np.maximum(t2, 0), np.minimum(t1, 1))
    axis = np.where(fore[:, None], b + (c - b) * np.maximum(t2, 0)[:, None], a + (b - a) * np.minimum(t1, 1)[:, None])
    return t, axis


@lru_cache(None)
def sleeve_table(sex):
    """Convex slices of the upper arm."""
    f = fig(sex)
    p, a = f.dense()
    p = p[(a > 0.6) & (p[:, 0] > 0)]
    A, B = f.j['LeftArm'], f.j['LeftForeArm']
    d = unit(B - A)
    f1 = unit(np.array([0, 0, 1.0]) - d * d[2])
    f2 = np.cross(d, f1)
    L = np.linalg.norm(B - A)
    ts, th = np.linspace(0.1, 1.25, 40), np.linspace(-np.pi, np.pi, 73)
    t = (p - A) @ d / L
    R = []
    for x in ts:
        s = p[np.abs(t - x) < 0.05] - A
        R.append(hull_radius(s @ f1, s @ f2, th))
    from tailor import calm
    return ts, th, calm(np.array(R), 2), (A, d, f1, f2, L)


@lru_cache(None)
def neck_table(sex):
    """How far the skin is from the axis of the neck, by height along it and direction."""
    f = fig(sex)
    p, a = f.dense()
    p = p[(a < 0.45) & (p[:, 1] > 1.32)]
    o, up = f.j['Neck'] + [0, 0, 0.018], unit(np.array([0, 1, 0.34]))
    fr = np.cross([1.0, 0, 0], up)
    d = p - o
    h, x, z = d @ up, d[:, 0], d @ fr
    r, ph = np.hypot(x, z), np.arctan2(x, z)
    hs, th = np.linspace(-0.1, 0.065, 45), np.linspace(-np.pi, np.pi, 73)
    H, P = np.meshgrid(hs, th, indexing='ij')
    ok = (h > -0.12) & (h < 0.09) & (r < 0.22)
    X = np.stack([h[ok] / 0.006, np.sin(ph[ok]) * 6, np.cos(ph[ok]) * 6], 1)
    dist, i = cKDTree(X).query(np.stack([H.ravel() / 0.006, np.sin(P).ravel() * 6, np.cos(P).ravel() * 6], 1), k=14)
    w = np.exp(-(dist**2) / 1.2) + 1e-6
    R = ((r[ok][i] * w).sum(1) / w.sum(1)).reshape(H.shape)
    from tailor import calm
    return hs, th, calm(R, 2), (o, up, fr)


def neck_at(sex, h, ph, off=0.0):
    """A point on the skin round the neck, `off` outside it."""
    hs, th, R, (o, up, fr) = neck_table(sex)
    h, ph = np.broadcast_arrays(np.asarray(h, float), np.asarray(ph, float))
    r = look_up(hs, th, R, h.ravel(), ph.ravel()).reshape(h.shape) + off
    side = np.array([1.0, 0, 0])
    return o + up * h[..., None] + side * (np.sin(ph) * r)[..., None] + fr * (np.cos(ph) * r)[..., None]


def neck_of(sex, p):
    _, _, _, (o, up, fr) = neck_table(sex)
    d = p - o
    return d @ up, np.arctan2(d[:, 0], d @ fr)


# ---- folds
def creases(p, n, lines):
    """Broad soft folds: each from a to b, so deep, so wide. One side is steeper than the other."""
    d = np.zeros(len(p))
    for a, b, deep, wide in lines:
        a, b = np.asarray(a, float), np.asarray(b, float)
        ab = b - a
        L = np.linalg.norm(ab)
        t = np.clip((p - a) @ ab / L**2, 0, 1)
        q = p - a - t[:, None] * ab
        s = np.cross(ab / L, n)
        s = (q * s).sum(1) / np.maximum(np.linalg.norm(s, axis=1), 0.2)
        w = wide * (0.55 + 0.7 * t)
        near = np.exp(-((np.linalg.norm(q, axis=1) / (w * 1.5)) ** 2))
        x = np.clip(s / w, -1.4, 1.4)
        d += deep * near * (np.sin(x * np.pi / 2 * 1.15) + 0.35 * (x < 0) * np.sin(x * np.pi)) * np.sin(np.pi * np.clip(t * 0.94 + 0.04, 0, 1)) ** 0.6
    return p + n * d[:, None]


def top_folds(sex, long, big, seed):
    rnd = np.random.default_rng(seed)
    u = rnd.uniform
    f = fig(sex)
    out = []
    pit = {'f': 1.285, 'm': 1.245}[sex]
    x0 = {'f': 0.155, 'm': 0.175}[sex] * broad(sex)
    for s in (1, -1):
        for z in (1, -1):
            for i in range(3):  # out of the armpit, down and across
                a = [s * (x0 - 0.008), pit - 0.012 * i, 0.03 + z * 0.045]
                out.append((a, [s * u(0.02, 0.09), pit - u(0.07, 0.2), 0.03 + z * 0.13], 0.0045 * big, u(0.012, 0.018)))
            for i in range(2):  # across the waist, from the side seam
                y = u(1.0, 1.13)
                out.append(([s * 0.14, y, 0.04 + z * 0.02], [s * u(0.03, 0.08), y - u(-0.03, 0.05), 0.04 + z * 0.12], 0.0042 * big, u(0.012, 0.018)))
        A, B, C = (f.j[f"{'Left' if s > 0 else 'Right'}{k}"] for k in ('Arm', 'ForeArm', 'Hand'))
        al = unit(B - A)
        for i in range(3):  # round the sleeve
            c = A + (B - A) * (0.3 + 0.2 * i + u(-0.05, 0.05))
            ac = unit(np.cross(al, unit(rnd.normal(size=3))))
            out.append((c - ac * 0.05 + al * u(-0.03, 0.03), c + ac * 0.05 + al * u(-0.03, 0.03), 0.004 * big, u(0.012, 0.016)))
        if long:
            al = unit(C - B)
            for k in (-0.12, 0.0, 0.1, 0.55, 0.72):
                c = B + (C - B) * k
                ac = unit(np.cross(al, unit(rnd.normal(size=3))))
                out.append((c - ac * 0.045 + al * u(-0.012, 0.012), c + ac * 0.045 + al * u(-0.012, 0.012), 0.0042 * big, u(0.01, 0.015)))
    return out


# ---- sewing
def calm_loop(v, rounds=2):
    for _ in range(rounds):
        v = (np.roll(v, 1, 0) + 2 * v + np.roll(v, -1, 0)) / 4
    return v


def turned(p, t, n, far, colour, pick, thick=0.0022, deep=0.014, into=None):
    """The hem: cloth goes round the edge and a little way up inside, so that an opening has thickness. Only borders where pick(middle) is true."""
    out = []
    for l in loops(t):
        q = p[l]
        if not pick(q.mean(0)):
            continue
        m = q.mean(0)
        way = (unit(into(m)) if into is not None else np.array([0, 1.0, 0]))
        o = unit(calm_loop(n[l] - (n[l] @ way)[:, None] * way))
        if ((q - m) * o).sum() < 0:
            o = -o
        inner = q - o * thick * 1.5 + way * deep
        tree = cKDTree(p)
        for _ in range(3):  # inside the cloth, however that leans
            i = tree.query(inner, k=4)[1]
            off = ((inner[:, None] - p[i]) * n[i]).sum(-1).max(1)
            inner = inner - o * np.maximum(0, off + thick)[:, None]
        rows = [q, q - o * thick - way * 0.0006, inner]
        nn = [n[l], unit(-way - o * 0.4), -o]
        v = np.concatenate(rows)
        g = grid(3, len(l))
        # the first row must look down and out
        a, b, c = v[g[0]]
        if np.cross(b - a, c - a) @ (o[0] - way * 0.3) < 0:
            g = g[:, ::-1]
        out.append(Piece(v, g, colour, np.concatenate(nn), far=np.concatenate([far[l], far[l], far[l] + (inner - q)])))
    return out


def lay(v, rows, cols, colour, away, close=True, far=None, n=None):
    """A piece made of rows of points; away: a point on its inner side for each point (or one)."""
    t = grid(rows, cols, close)
    m = normals(v, t)
    if (m * (v - away)).sum() < 0:
        t, m = t[:, ::-1], -m
    return Piece(v, t, colour, m if n is None else n, far=far)


# ---- tops
TOPS = {
    #        chest  waist  hip    slope      sleeve end         goal
    'tee': dict(ease=(0.010, 0.014, 0.016), arm={'f': 0.70, 'm': 0.74}, neck='crew', goal=2950),
    'polo': dict(ease=(0.010, 0.014, 0.016), arm={'f': 0.70, 'm': 0.74}, neck='polo', goal=2650),
    'sleeveless': dict(ease=(0.008, 0.012, 0.016), arm=None, neck='scoop', goal=2400),
    'long': dict(ease=(0.009, 0.013, 0.016), arm={'f': 1.86, 'm': 1.87}, neck='crew', goal=3250),
    'jacket': dict(ease=(0.015, 0.019, 0.020), arm={'f': 1.88, 'm': 1.89}, neck='stand', goal=3200),
    'dress': dict(ease=(0.006, 0.007, 0.006), arm=None, neck='vee', goal=2450),
}


def neckline(kind, ph):
    """How high along the neck the shirt ends, by direction (0 is the front)."""
    front = np.clip(np.cos(ph), 0, 1)
    if kind == 'crew':
        return -0.013 - 0.004 * front**2
    if kind == 'scoop':
        return -0.018 - 0.016 * front**1.5
    if kind == 'vee':
        return -0.014 - 0.05 * np.clip(1 - np.abs(ph) / 1.0, 0, 1) ** 1.15
    if kind == 'polo':
        return -0.012 - 0.03 * np.clip(1 - np.abs(ph) / 0.3, 0, 1)
    return -0.012 - 0.003 * front


def flat_cut(sex, p, hem=HEM):
    """Where a point of the trunk lies on the print: across by the way round the chest, up by height."""
    f = fig(sex)
    ys, th, R = fall(sex, 0.010, 0.014, 0.016, 0.24)
    i = np.argmin(np.abs(ys - 1.16))
    ring = np.stack([np.sin(th) * R[i], np.cos(th) * R[i]], 1)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]
    side = [np.interp(-np.pi / 2, th, s), np.interp(np.pi / 2, th, s)]
    a, _ = polar(p, f.zc)
    x = np.interp(a, th, s)
    fr = (x - side[0]) / (side[1] - side[0])  # 0 to 1 over the front, from their right to their left
    back = np.where(x > sum(side) / 2, np.maximum(x - side[1], 0), x + s[-1] - side[1]) / (s[-1] - side[1] + side[0])
    return fr, back, (p[:, 1] - hem) / (YTOP - hem)


def biggest(tri, n):
    """The largest piece that hangs together."""
    part = connected_components(coo_matrix((np.ones(len(tri) * 2), (tri[:, [0, 1]].ravel(), tri[:, [1, 2]].ravel())), shape=(n, n)))[1]
    of = part[tri[:, 0]]
    return tri[of == np.bincount(of).argmax()]


def make_top(kind, sex, folds=True):
    g = TOPS[kind]
    f = fig(sex)
    chest, waist, hip = g['ease']
    dress = kind == 'dress'
    slope = 0.9 if dress else {'f': 0.21, 'm': 0.18}[sex] - (0.08 if kind == 'jacket' else 0)
    end = None if g['arm'] is None else g['arm'][sex]
    long = end is not None and end > 1.2
    hem = 1.0 if dress else HEM

    def keep(c, a):
        t, _ = arm_of(sex, c * np.where(c[:, :1] < 0, [-1, 1, 1], 1))
        return (c[:, 1] > hem - 0.06) & (c[:, 1] < 1.56) & ((a < 0.5) | (t < (end or 0.3) + 0.22)) & ((a > 0.3) | (np.abs(c[:, 0]) < 0.26))
    base, q, a = f.shell(keep, 2)
    n = unit(mh.relax(mh.normals(base, q), q, 14, 0.6))
    m = base * np.where(base[:, :1] < 0, [-1, 1, 1], 1)
    t, axis = arm_of(sex, m)
    # on the trunk below the arms: the falling outline
    pit = {'f': 1.3, 'm': 1.262}[sex]
    ys, th, R = fall(sex, chest, waist, hip, slope)
    ang, r = polar(base, f.zc)
    trunk = ease_in(pit + 0.05, pit - 0.035, base[:, 1]) * ease_in(0.55, 0.1, a)
    # over the chest and the shoulder blades the outline still counts, away from the arms
    high = ease_in(1.4, 1.3, base[:, 1]) * ease_in(0.15, 0.085, np.abs(base[:, 0])) * 0.85
    trunk = np.maximum(trunk, high)
    want = look_up(ys, th, R, base[:, 1], ang)
    ring = np.stack([np.sin(ang) * want, base[:, 1], f.zc + np.cos(ang) * want], 1)
    neck_h, neck_ph = neck_of(sex, base)
    e = np.interp(neck_h, [-0.09, -0.02], [chest * 0.8, 0.0055 if kind != 'jacket' else 0.009])
    on = ease_in(0.25, 0.6, a)
    if end is not None:
        arm_e = np.interp(t, [0, 0.5, 1, 1.4, 1.9], [0.006, 0.008, 0.0105, 0.0115, 0.0100]) + (0.004 if kind == 'jacket' else 0)
        e = e * (1 - on) + arm_e * on
    p = base + n * e[:, None]
    p = p * (1 - trunk[:, None]) + ring * trunk[:, None]
    if end is not None and not long:  # loose short sleeves: a round tube that opens to its hem
        ts, ph, S, (A, d, f1, f2, L) = sleeve_table(sex)
        x = m - A
        tt = (x @ d) / L
        y1, y2 = x @ f1, x @ f2
        rr = look_up(ts, ph, S, tt, np.arctan2(y1, y2))
        w = np.interp(tt, [0.1, 0.45, 0.85], [0.006, 0.009, 0.0125])
        k = ease_in(0.2, 0.55, tt) * on
        an = np.arctan2(y1, y2)
        tube = A + d * (tt * L)[:, None] + (f1 * np.sin(an)[:, None] + f2 * np.cos(an)[:, None]) * (rr + w)[:, None]
        tube = tube * np.where(base[:, :1] < 0, [-1, 1, 1], 1)
        p = p * (1 - k[:, None]) + tube * k[:, None]
        trunk = np.maximum(trunk, k * 0.8)
    if long:  # calm over the elbow and forearm
        p = mh.relax(p, q, 30, 0.5, fixed=1 - on * ease_in(0.2, 0.5, t))
        gap = ((p - base) * n).sum(1)
        p = p + n * (np.maximum(0, 0.006 - gap) * on)[:, None]
    p = mh.relax(p, q, 24 if not dress else 10, 0.5, fixed=np.clip(trunk * 0.9 + (neck_h > -0.045) * 0.6, 0, 0.97))
    p = mh.relax(p, q, 5, 0.5, fixed=np.where(np.abs(p[:, 1] - hem) < 0.1, 0.8, 0.0))
    # never inside the skin
    tree = cKDTree(base)
    for _ in range(3):
        d_, i = tree.query(p)
        off = ((p - base[i]) * n[i]).sum(1)
        p = p + n[i] * np.maximum(0, 0.0045 - off)[:, None]
    if folds:
        nn = unit(mh.relax(mh.normals(p, q), q, 8, 0.6))
        loose = 1.0 if not dress else 0.35
        p = creases(p, nn, top_folds(sex, long, (1.9 if kind == 'jacket' else 1.6) * loose, 5 + len(kind)))
        an, _ = polar(p, f.zc)
        if not dress:  # soft flutes towards the hem
            low = ease_in(1.08, 0.9, p[:, 1]) * ease_in(0.6, 0.2, a)
            if kind == 'jacket':
                low = low * ease_in(HEM + 0.02, HEM + 0.08, p[:, 1])
            wave = np.sin(an * 7 + 0.8) * 0.5 + np.sin(an * 11 + 2.1 + 3 * p[:, 1]) * 0.5
            p = p + nn * (low * wave * 0.0042 + low * 0.002)[:, None]
        p = mh.relax(p, q, 2, 0.4)
    if not dress:
        an, r = polar(p, f.zc)
        least = look_up(ys, th, np.array([skirt_ring(sex, y)[1] if HEM - 0.03 < y < 1.06 else 0 * th for y in ys]), p[:, 1], an) + UNDER + 0.005
        r2 = np.where((p[:, 1] < WAIST + 0.01) & (a < 0.4), np.maximum(r, least), r)
        p = np.stack([np.sin(an) * r2, p[:, 1], f.zc + np.cos(an) * r2], 1)
    if dress:  # the bodice goes into the waistband of the skirt
        an, r = polar(p, f.zc)
        most = look_up(ys, th, np.array([skirt_ring(sex, y)[1] for y in ys]), p[:, 1], an) + 0.0025
        r2 = r + (np.minimum(r, most) - r) * ease_in(WAIST + 0.030, WAIST + 0.006, p[:, 1]) * (a < 0.4)
        p = np.stack([np.sin(an) * r2, p[:, 1], f.zc + np.cos(an) * r2], 1)
    far = base * (1 - trunk[:, None]) + p * trunk[:, None]
    tri = mh.triangles(q)
    # cut out
    pm = lambda p: p * np.where(p[:, :1] < 0, [-1, 1, 1], 1)
    an, _ = polar(p, f.zc)
    p, tri, up, far, a = cut(p, tri, p[:, 1] - (hem - 0.012 * (np.cos(an) < 0) * -np.cos(an) * (not dress)), far, a)
    tri = tri[up]
    h, ph = neck_of(sex, p)
    s = np.where(p[:, 1] > 1.3, neckline(g['neck'], ph) - h, 0.05)
    p, tri, up, far, a = cut(p, tri, s, far, a)
    tri = tri[up]
    j = f.j['LeftArm']
    xc = lambda p, x1, x2, bend: x1 + (x2 - x1) * np.clip((1.45 - p[:, 1]) / (1.45 - pit), 0, 1) - bend * np.minimum(np.abs(p[:, 2] - 0.02), 0.06) ** 2 + np.maximum(0, 1.16 - p[:, 1]) * 1.6
    if end is None:
        q0 = pm(p)
        inn = np.array({'f': (0.135, 0.158), 'm': (0.158, 0.186)}[sex]) * broad(sex)
        s = xc(q0, inn[0] - (0.012 if dress else 0), inn[1], 7.0) - q0[:, 0]
        low = {'f': 1.268, 'm': 1.232}[sex]  # the hole ends a little under the arm
        s = np.maximum(s, low + 0.9 * np.clip(np.abs(q0[:, 2] - 0.025) - 0.02, 0, 0.06) - q0[:, 1])
        p, tri, up, far, a = cut(p, tri, s, far, a)
        tri = biggest(tri[up], len(p))  # nothing stays behind on the arm
        lab = np.zeros(len(tri), int)
    else:
        t, _ = arm_of(sex, pm(p))
        q0 = pm(p)
        p, tri, up, far, a = cut(p, tri, np.maximum(end - t, (0.2 + np.maximum(0, 1.16 - q0[:, 1]) - q0[:, 0]) * 9), far, a)
        tri = tri[up]
        q0 = pm(p)
        x1, x2 = np.array({'f': (0.158, 0.163), 'm': (0.184, 0.192)}[sex]) * broad(sex)
        p, tri, out, far, a = cut(p, tri, q0[:, 0] - xc(q0, x1, x2, 5.0), far, a)
        lab = out.astype(int) * 2
        # sewn on: the cloth dips at the seam, and the sleeve starts round
        q0 = pm(p)
        s = q0[:, 0] - xc(q0, x1, x2, 5.0)
        p = p - normals(p, tri) * (0.0032 * np.exp(-((s / 0.0045) ** 2)) * ease_in(1.2, 1.24, p[:, 1]) - 0.002 * np.exp(-(((s - 0.018) / 0.011) ** 2)))[:, None]
        t, _ = arm_of(sex, pm(p))
        band = {'jacket': 0.13, 'long': 0.07}.get(kind, 0.06)
        side = np.array([lab[(tri == 0).any(1)].max(initial=0)])  # noqa: F841
        old = dict(zip(map(tuple, np.sort(tri, 1)), lab))
        before = p.copy()
        cen = lambda p, tri: p[tri].mean(1)
        p, tri, out, far, a = cut(p, tri, np.where(pm(p)[:, 0] > 0.17, t - (end - band), -0.05), far, a)
        lab = nearest_label(cen(before, np.array(list(old))), np.array(list(old.values())), cen(p, tri))
        lab = np.where(out & (lab == 2), 3, lab)
    if kind == 'jacket':  # the ribbed band round the hips
        c0, l0 = p[tri].mean(1), lab
        p, tri, out, far, a = cut(p, tri, HEM + 0.034 - p[:, 1], far, a)
        lab = nearest_label(c0, l0, p[tri].mean(1))
        lab = np.where(out & (lab == 0), 4, lab)
    # front and back meet at the sides
    c0, l0 = p[tri].mean(1), lab
    p, tri, out, far, a = cut(p, tri, np.where(np.abs(p[:, 0]) < 0.26, p[:, 2] - f.zc, 0.05), far, a)
    lab = nearest_label(c0, l0, p[tri].mean(1))
    lab = np.where((lab == 0) & ~out, 1, lab)
    p, tri, far, a = joined(p, tri, far, a)
    p, tri, far, a = used(p, tri, far, a)
    hi_n = normals(p, tri)
    hp, hfar = p, far
    p, tri, lab = thin(p, tri, lab, g['goal'])
    n, far = like(hp, hi_n, hfar, p)
    names = {0: 'shirt', 1: 'shirt', 2: 'sleeve', 3: 'trim', 4: 'trim'}

    def u(q, l):
        fr, back, v = flat_cut(sex, q)
        x = np.where(l == 0, np.clip(fr, 0, 1) * 4095, 4096 + np.clip(back, 0, 1) * 4095)
        v = np.clip(v, 0, 0.975) * 8191
        return np.where((l < 2)[:, None], np.stack([x, v], 1), [0, 8191])
    main = parted(p, tri, lab, names, n, u)
    main.far = like(p, n, far, main.p)[1]
    out = [main]
    if end is not None:
        out += seam(p, tri[(lab == 2) | (lab == 3)], n, far, pit + 0.012)
    # openings
    A = f.j['LeftForeArm'] - f.j['LeftArm'] if not long else f.j['LeftHand'] - f.j['LeftForeArm']
    out += turned(p, tri, n, far, 'trim' if kind == 'jacket' else 'shirt', lambda m: m[1] < hem + 0.03 and abs(m[0]) < 0.05)
    if end is not None:
        out += turned(p, tri, n, far, 'trim', lambda m: abs(m[0]) > 0.2, into=lambda m: -A * [np.sign(m[0]), 1, 1], thick=0.003)
    else:
        out += binding(p, tri, n, far)
    surf = Surface(p, n, tri, f.zc)
    out += collar(kind, g['neck'], sex, surf)
    return out


def nearest_label(c0, l0, c):
    return l0[cKDTree(c0).query(c)[1]]


def joined(p, t, *more):
    """Points that lie on each other become one."""
    key, first, inv = np.unique(np.round(p * 2e5).astype(int), axis=0, return_index=True, return_inverse=True)
    inv = inv.reshape(-1)
    t = inv[t]
    t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    return (p[first], t, *[m[first] for m in more])


def like(hp, hn, hfar, p):
    """Facing and origin of points, from the fine shape beside them."""
    d, i = cKDTree(hp).query(p, k=6)
    w = 1 / (d + 5e-4) ** 2
    w /= w.sum(1, keepdims=True)
    same = np.maximum((hn[i] * hn[i[:, :1]]).sum(-1), 1e-4)
    w = w * same
    w /= w.sum(1, keepdims=True)
    return unit(np.einsum('ij,ijk->ik', w, hn[i])), np.einsum('ij,ijk->ik', w, hfar[i])


class Surface:
    """The finished cloth, to sew things onto: at(x, y) on the front gives place and facing."""

    def __init__(self, p, n, t, zc):
        k = (n[:, 2] > 0.1) & (p[:, 2] > zc)
        from scipy.interpolate import LinearNDInterpolator, NearestNDInterpolator
        xy = p[k][:, :2]
        self.f, self.g = LinearNDInterpolator(xy, np.c_[p[k], n[k]]), NearestNDInterpolator(xy, np.c_[p[k], n[k]])

    def at(self, x, y):
        q = np.stack(np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float)), -1)
        r = self.f(q)
        r = np.where(np.isnan(r), self.g(q), r)
        o = r[..., :3].copy()
        o[..., :2] = q
        return o, unit(r[..., 3:])


def binding(p, t, n, far, wide=0.007):
    """A narrow band sewn round an armhole."""
    out = []
    for l in loops(t):
        q = p[l]
        m = q.mean(0)
        if abs(m[0]) < 0.08 or m[1] < 1.2:
            continue
        s = np.array([np.sign(m[0]), 0, 0.0])
        q = calm_loop(q, 1)
        nn = unit(calm_loop(n[l], 3))
        along = unit(np.roll(q, -1, 0) - np.roll(q, 1, 0))
        into = unit(np.cross(along, nn))
        if ((m - q) * into).sum() < 0:
            into = -into
        rows = np.concatenate([q - into * wide * 0.5 + nn * 0.0004, q - into * wide * 0.4 + nn * 0.0022, q + into * wide * 0.5 + nn * 0.0022, q + into * wide * 0.62 + nn * 0.0002, q + into * 0.001 - nn * 0.003])
        out.append(lay(rows, 5, len(l), 'trim', np.tile(q - nn * 0.012, (5, 1)), far=np.tile(far[l], (5, 1))))
        out[-1].side = s
    return out


def seam(p, t, n, far, low, wide=0.0028):
    """The line where a sleeve is sewn on, a shade darker than the cloth."""
    out = []
    ls = loops(t)
    for s in (1, -1):
        l = min((l for l in ls if p[l][:, 0].mean() * s > 0), key=lambda l: abs(p[l][:, 0].mean()))
        q = p[l]
        nn = unit(n[l])
        along = unit(np.roll(q, -1, 0) - np.roll(q, 1, 0))
        o = unit(np.cross(along, nn))
        o *= np.sign((o[:, 0] * s).sum())
        k = ease_in(low, low + 0.03, q[:, 1])[:, None]  # over the shoulder; it goes under before the armpit
        out_ = nn * (0.0036 * k - 0.0024)
        rows = np.concatenate([q - o * wide * 0.5 * k + out_, q + o * wide * 0.5 * k + out_])
        x = lay(rows, 2, len(l), 'seam', np.tile(q - nn * 0.012, (2, 1)), far=np.tile(far[l], (2, 1)))
        x.n = np.tile(nn, (2, 1))
        out.append(x)
    return out


def collar(kind, neck, sex, surf):
    N = 56
    ph = np.linspace(-np.pi, np.pi, N, endpoint=False)
    h0 = neckline(neck, ph)
    out = []
    ring = lambda prof: np.concatenate([neck_at(sex, h0 + dh, ph, o) for dh, o in prof])
    core_ = neck_at(sex, h0, ph, -0.03)
    if neck in ('crew', 'scoop', 'vee'):
        H = {'crew': 0.017, 'scoop': 0.009, 'vee': 0.012}[neck]
        prof = [(-0.003, 0.0055), (-0.002, 0.0082), (H * 0.5, 0.0078), (H * 0.95, 0.0068), (H * 1.05, 0.0045), (H * 0.8, 0.003), (-0.002, 0.003)]
        out.append(lay(ring(prof), len(prof), N, 'trim', np.tile(core_, (len(prof), 1))))
    if neck == 'stand':  # a track collar, closed by the zip
        prof = [(-0.006, 0.0085), (-0.004, 0.0125), (0.014, 0.0125), (0.034, 0.0135), (0.047, 0.0145), (0.0495, 0.0125), (0.047, 0.0095), (0.02, 0.007), (-0.004, 0.006)]
        out.append(lay(ring(prof), len(prof), N, 'trim', np.tile(core_, (len(prof), 1))))
        top, low = neck_at(sex, neckline(neck, np.zeros(1)) + 0.044, np.zeros(1), 0.0150)[0], neck_at(sex, neckline(neck, np.zeros(1)) - 0.002, np.zeros(1), 0.0130)[0]
        ys = np.linspace(low[1] - 0.012, HEM + 0.004, 16)
        c, cn = surf.at(0 * ys, ys)
        for x in (-0.008, 0.008):
            c = np.where(c[:, 2:] >= surf.at(x + 0 * ys, ys)[0][:, 2:], c, surf.at(x + 0 * ys, ys)[0] * [0, 1, 1])
        for _ in range(3):
            c[1:-1, 2] = np.maximum(c[1:-1, 2], (c[:-2, 2] + c[2:, 2]) / 2)
        path = np.concatenate([[top, (top + low) / 2, low], c])
        nn = np.concatenate([np.tile(unit(np.array([0, 0.2, 1.0])), (3, 1)), cn])
        nn[:, 0] = 0
        nn = unit(calm_ends(nn, 2))
        x = np.array([1.0, 0, 0])
        for w, o, col in ((0.0105, 0.0016, 'placket'), (0.0036, 0.0030, 'zip')):
            rows = np.stack([path + x * s * w + nn * (o + k) for s, k in ((-1, -0.0014), (-0.85, 0), (0.85, 0), (1, -0.0014))], 1)
            out.append(strip(rows, col, nn))
        # the puller
        a = path[2] + nn[2] * 0.004
        b = a + np.array([0, -0.022, 0.0035])
        out.append(tablet(a, b, 0.0036, 0.0016, nn[2], 'zip'))
    if neck == 'polo':
        gap = 0.16
        cols = 40
        ph = np.linspace(gap, 2 * np.pi - gap, cols)
        ph = (ph + np.pi) % (2 * np.pi) - np.pi
        front = np.clip((np.cos(ph) - 0.2) / 0.8, 0, 1) ** 2
        base = -0.012 + 0 * ph
        rows = []
        # up inside, over, and down outside to the points
        for h, o in ((-0.004, 0.0035), (0.012, 0.0035), (0.024, 0.0045), (0.0285, 0.0075), (0.0265, 0.0115)):
            rows.append(neck_at(sex, base + h, ph, o))
        fall_to = -0.012 - 0.017 * front - 0.004
        for k, o in ((0.35, 0.0135), (0.7, 0.0145), (1.0, 0.0145)):
            h = 0.0265 + (fall_to - 0.0265) * k
            q = neck_at(sex, base + h, ph, 0.004)
            q2 = neck_at(sex, base + h, ph, o)
            # never lower than the shirt beneath, and leaning out a little
            rows.append(np.where((np.abs(ph) < 9)[:, None], q2, q))
        # the points of the collar swing out sideways
        for i, k in ((-2, 0.4), (-1, 1.0)):
            rows[i] = rows[i] + np.sign(np.sin(ph))[:, None] * np.array([1.0, 0, 0]) * (front**3 * 0.012 * k)[:, None]
        edge = rows[-1] - (rows[-1] - rows[-2]) * 0.02
        under = np.concatenate([rows[-1:][0]])  # noqa: F841
        inn = [edge + unit(core_axis(sex, ph) - edge) * 0.0025, rows[-2] + unit(core_axis(sex, ph) - rows[-2]) * 0.0035]
        v = np.concatenate(rows + inn)
        t = grid(len(rows) + 2, cols, close=False)
        out.append(shaped(v, t, 'trim', rows, cols, sex, ph))
        # the placket with three buttons
        top = neck_at(sex, neckline(neck, np.zeros(1)) + 0.010, np.zeros(1), 0.0065)[0]
        ys = np.linspace(top[1], top[1] - 0.105, 8)
        c, cn = surf.at(0 * ys, ys)
        cn = unit(cn * [0, 1, 1])
        x = np.array([1.0, 0, 0])
        rows = np.stack([c + x * s * 0.0145 + cn * (0.0018 + k) for s, k in ((-1, -0.0022), (-0.92, 0), (0.92, 0), (1, -0.0022))], 1)
        out.append(strip(rows, 'placket', cn))
        for i in (2, 4, 6):
            out.append(button(c[i] + cn[i] * 0.0022, cn[i], 0.0052))
    return out


def core_axis(sex, ph):
    return neck_at(sex, -0.01 + 0 * ph, ph, -0.03)


def shaped(v, t, colour, rows, cols, sex, ph):
    """The folded collar: seen from both sides."""
    n = normals(v, t)
    last = (len(rows) - 2) * cols
    if (n[last:last + cols] * (rows[-2] - core_axis(sex, ph))).sum() < 0:
        t, n = t[:, ::-1], -n
    return Piece(v, t, colour, n)


def calm_ends(a, k):
    for _ in range(k):
        a = np.concatenate([a[:1], (a[:-2] + 2 * a[1:-1] + a[2:]) / 4, a[-1:]])
    return a


def strip(rows, colour, nn):
    """A flat ribbon: rows[i] are the points across it."""
    m, k = rows.shape[:2]
    v = rows.reshape(-1, 3)
    t = grid(m, k, close=False)
    f = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    if (f * nn[np.minimum(t[:, 0] // k, m - 1)]).sum() < 0:
        t = t[:, ::-1]
    return Piece(v, t, colour, np.repeat(nn, k, 0))


def tablet(a, b, w, thick, n, colour):
    d = unit(b - a)
    x = unit(np.cross(d, n))
    n = unit(np.cross(x, d))
    c = [a - x * w, a + x * w, b + x * w, b - x * w]
    v = np.array([q + n * s * thick for s in (1, -1) for q in c])
    t = np.array([[0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6], [0, 4, 5], [0, 5, 1], [1, 5, 6], [1, 6, 2], [2, 6, 7], [2, 7, 3], [3, 7, 4], [3, 4, 0]])
    t = outward(v, t, (a + b) / 2)
    return Piece(v, t, colour, unit(v - (a + b) / 2 + n * 1e-6))


def button(c, n, r, colour='button'):
    a = np.linspace(0, 2 * np.pi, 8, endpoint=False)
    x = unit(np.cross([0, 1.0, 0], n))
    y = np.cross(n, x)
    ring = x * np.cos(a)[:, None] + y * np.sin(a)[:, None]
    v = np.concatenate([[c + n * 0.0022], c + n * 0.002 + ring * r * 0.8, c + ring * r])
    t = [[0, 1 + i, 1 + (i + 1) % 8] for i in range(8)]
    for i in range(8):
        k = (i + 1) % 8
        t += [[1 + i, 9 + i, 9 + k], [1 + i, 9 + k, 1 + k]]
    t = outward(v, np.array(t), c - n * 0.003)
    return Piece(v, t, colour, unit(np.concatenate([[n], n + ring * 0.4, n * 0.3 + ring])))


# ---- bottoms
@lru_cache(None)
def leg_table(sex):
    """Convex slices of one leg, square to the line from hip to ankle: radius[height][direction] round that line."""
    f = fig(sex)
    p, a = f.dense()
    p = p[(p[:, 0] > 0.0) & (a < 0.3)]
    H, K, A = f.j['LeftUpLeg'], f.j['LeftLeg'], f.j['LeftFoot']
    ys, th = np.linspace(0.06, 0.96, 91), np.linspace(-np.pi, np.pi, 73)
    c = np.stack([np.interp(ys, [A[1], K[1], H[1]], [A[i], K[i], H[i]]) for i in (0, 2)], 1)
    # the line runs through the middle of the leg, not through the joints
    R = []
    for i, y in enumerate(ys):
        s = p[(np.abs(p[:, 1] - y) < 0.011)]
        s = s[s[:, 0] < 0.3]
        mid = (s[:, [0, 2]].min(0) + s[:, [0, 2]].max(0)) / 2
        c[i] = mid
    for _ in range(12):
        c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4
    for i, y in enumerate(ys):
        s = p[(np.abs(p[:, 1] - y) < 0.011)]
        R.append(hull_radius(s[:, 0] - c[i, 0], s[:, 2] - c[i, 1], th))
    from tailor import calm
    return ys, th, calm(np.array(R), 2), c


BOTTOMS = {
    # end: height of the hem; ease: over the thigh, at the knee, at the end; hang: how steeply the cloth may come in below the seat
    'shorts': dict(end={'f': 0.685, 'm': 0.655}, ease=(0.014, 0.022, 0.026), hang=0.02, goal=1950),
    'short': dict(end={'f': 0.745, 'm': 0.73}, ease=(0.013, 0.019, 0.021), hang=0.02, goal=1800),
    'baggy': dict(end={'f': 0.545, 'm': 0.545}, ease=(0.016, 0.030, 0.040), hang=0.0, goal=2150),
    'pants': dict(end={'f': 0.082, 'm': 0.082}, ease=(0.014, 0.020, 0.0085), hang=0.12, goal=2800),
    'leggings': dict(end={'f': 0.098, 'm': 0.098}, ease=(0.0085, 0.0055, 0.0042), hang=9.0, goal=2350),  # slim, but cut like trousers in front
    'capri': dict(end={'f': 0.34, 'm': 0.34}, ease=(0.0036, 0.0046, 0.0054), hang=None, goal=1650),
    'under': dict(end={'f': 0.755, 'm': 0.75}, ease=(0.0035, 0.0035, 0.004), hang=None, goal=1100),
}
WAIST = 1.035


def leg_folds(sex, kind, end):
    rnd = np.random.default_rng(21 + len(kind))
    u = rnd.uniform
    f = fig(sex)
    out = []
    H, K, A = f.j['LeftUpLeg'], f.j['LeftLeg'], f.j['LeftFoot']
    for s in (1, -1):
        for z in (1, -1):
            for i in range(3):  # out of the groin
                out.append(([s * 0.015, 0.845 - 0.012 * i, 0.03 + z * 0.06], [s * u(0.12, 0.17), 0.86 - u(-0.02, 0.09), 0.03 + z * 0.09], 0.0045, u(0.011, 0.016)))
            for i in range(2):  # up from the hem
                x = s * (0.12 + u(-0.05, 0.05))
                y = max(end, 0.5)
                out.append(([x, y + 0.005, 0.03 + z * 0.09], [x + s * u(-0.02, 0.02), y + u(0.08, 0.14), 0.03 + z * 0.09], 0.005, u(0.012, 0.018)))
        if kind == 'pants':
            for c0, m, big in ((K, 5, 0.0055), (A + [0, 0.07, 0], 6, 0.0065)):
                for i in range(m):
                    c = c0 * [s, 1, 1] + [0, (i / (m - 1) - 0.5) * (0.13 if c0 is K else 0.11), 0]
                    a = u(0, 2 * np.pi)
                    ac = np.array([np.cos(a), u(-0.25, 0.25), np.sin(a)])
                    out.append((c - ac * 0.05, c + ac * 0.05, big, u(0.010, 0.015)))
    return out


def furthest(p, near, wide=0.008):
    """The largest z of the points p that lie near; near(w) picks them, from a wider and wider place until there are some."""
    while not near(wide).any():
        wide *= 1.4
    return p[near(wide), 2].max()


def straight_over(p, q, zc):
    """In front the cloth goes straight across from thigh to thigh: no dent and no gap where the legs meet."""
    x, y = np.abs(p[:, 0]), p[:, 1]
    ys = np.linspace(0.70, 0.90, 41)
    side = (x > 0.034) & (x < 0.06) & (p[:, 2] > zc)
    z = np.array([furthest(p, lambda w: side & (np.abs(y - h) < w)) for h in ys])
    z = np.convolve(np.r_[[z[0]] * 3, z, [z[-1]] * 3], np.ones(7) / 7, 'valid')
    k = ease_in(0.052, 0.034, x) * ease_in(0.90, 0.87, y) * ease_in(0.70, 0.79, y) * ease_in(zc + 0.005, zc + 0.04, p[:, 2])
    out = p.copy()
    out[:, 2] += np.maximum(0, np.interp(y, ys, z) - p[:, 2]) * k
    out[:, 1] -= 0.012 * k * ease_in(0.852, 0.828, y) * ease_in(0.79, 0.81, y)
    near = ease_in(0.075, 0.05, x) * ease_in(0.92, 0.88, y) * ease_in(0.70, 0.74, y) * (p[:, 2] > zc)
    return mh.relax(out, q, 6, 0.5, fixed=1 - near * 0.8)


def front_panel(p, zc, colour, low, rows=10, cols=7):
    """A smooth panel sewn over the seam in front, its edges tucked into the cloth beside it."""
    ys = np.linspace(0.884, low, rows)
    z = np.zeros((rows, cols))
    x = np.linspace(-1, 1, cols) * np.interp(ys, [low, low + 0.04, 0.85], [0.005, 0.024, 0.036])[:, None]
    front = p[p[:, 2] > zc + 0.02]
    for i, y in enumerate(ys):
        for j in range(cols):  # as far out as the cloth is about there, on either side alike
            z[i, j] = furthest(front, lambda w: (np.abs(front[:, 1] - y) < w) & (np.abs(np.abs(front[:, 0]) - abs(x[i, j])) < w * 1.25))
    for _ in range(3):
        q = np.pad(z, 1, 'edge')
        z = np.maximum(z, (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]) / 4)
    q = np.pad(z, 1, 'edge')
    z = (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]) / 4 + 0.0030
    z[:, [0, -1]] -= 0.0040
    z[[0, -1]] -= 0.0040
    v = np.stack([x, np.broadcast_to(ys[:, None], x.shape), z], -1).reshape(-1, 3)
    t = outward(v, grid(rows, cols, close=False), np.array([0, 0.83, zc]))
    return Piece(v, t, colour, unit(np.stack([v[:, 0] * 3, 0 * v[:, 0] - 0.05, 0 * v[:, 0] + 1], 1)))


def back_panel(p, zc, colour, low):
    """The same behind."""
    x = front_panel(p * [1, 1, -1], -zc, colour, low)
    x.p, x.n, x.t = x.p * [1, 1, -1], x.n * [1, 1, -1], x.t[:, ::-1]
    return x


def make_legs(kind, sex, waistband=True):
    g = BOTTOMS[kind]
    f = fig(sex)
    end, tight = g['end'][sex], g['hang'] is None
    top = WAIST - (0.02 if kind == 'under' else 0)
    keep = lambda c, a: (c[:, 1] > end - 0.05) & (c[:, 1] < top + 0.06) & (a < 0.3) & (c[:, 1] > 0.03)
    base, q, a = f.shell(keep, 1 if kind == 'capri' else 2)
    n = unit(mh.relax(mh.normals(base, q), q, 10, 0.6))
    y = base[:, 1]
    s = np.sign(base[:, 0]) + (base[:, 0] == 0)
    m = base * np.stack([s, 1 + 0 * s, 1 + 0 * s], 1)
    if tight:
        p = mh.relax(base, q, 6, 0.5, fixed=(y < end + 0.05) * 0.9)
        p = p + n * g['ease'][0]
        tree = cKDTree(base)
        for _ in range(3):
            i = tree.query(p)[1]
            p = p + n[i] * np.maximum(0, g['ease'][0] * 0.8 - ((p - base[i]) * n[i]).sum(1))[:, None]
        # smooth across the seat
        ys, th, R = f.girth()
        ang, r = polar(p, f.zc)
        want = look_up(ys, th, R, y, ang) + g['ease'][0]
        k = ease_in(0.83, 0.9, y) * 0.75
        r2 = r + (want - r) * k
        p = np.stack([np.sin(ang) * r2, p[:, 1], f.zc + np.cos(ang) * r2], 1)
    else:
        # the hips: the outline of the body, a little out, never more than UNDER where a shirt lies over them
        ys, th, R = f.girth()
        ang, r = polar(base, f.zc)
        rr = look_up(ys, th, R, y, ang) + np.interp(y, [0.8, HEM], [g['ease'][0], UNDER])
        hips = np.stack([np.sin(ang) * rr, y, f.zc + np.cos(ang) * rr], 1)
        # each leg: a tube that falls from the seat
        ly, lt, L, c = leg_table(sex)
        E = L + np.interp(ly, [end, (end + 0.8) / 2, 0.8], [g['ease'][2], g['ease'][1], g['ease'][0]])[:, None]
        dy = ly[1] - ly[0]
        for i in range(len(ly) - 2, -1, -1):
            if ly[i] < 0.86:
                E[i] = np.maximum(E[i], E[i + 1] - g['hang'] * dy) if kind != 'pants' else np.maximum(E[i], E[i + 1] - (0.12 + 0.35 * ease_in(0.45, 0.2, ly[i])) * dy)
        from tailor import calm
        E = calm(E, 3)
        cx, cz = np.interp(y, ly, c[:, 0]), np.interp(y, ly, c[:, 1])
        dx, dz = m[:, 0] - cx, m[:, 2] - cz
        an = np.arctan2(dx, dz)
        rr = look_up(ly, lt, E, y, an)
        x = np.maximum(cx + np.sin(an) * rr, 0.002 + 0.005 * ease_in(0.76, 0.68, y))
        shut = ease_in(0.66, 0.77, y) * ease_in(-0.35, -0.75, np.sin(an)) * (0.0 if kind in ('pants', 'leggings') else 1.0)  # inside, one leg lies against the other
        x = x + (0.0025 - x) * shut
        z = cz + np.cos(an) * rr
        # in front and behind, the cloth goes straight over from one thigh to the other
        flat = look_up(ys, th, R, y, ang) * np.cos(ang) + f.zc + np.sign(np.cos(an)) * g['ease'][0]
        over = ease_in(0.70, 0.83, y) * ease_in(0.35, 0.75, np.abs(n[:, 2])) * 0.85
        z = z + (flat - z) * over
        legs = np.stack([x * s, y, z], 1)
        k = ease_in(0.9, 0.80, y)[:, None]
        p = hips * (1 - k) + legs * k
        # the seam between the legs hangs a little lower than the body
        p[:, 1] -= 0.022 * np.exp(-((np.hypot(base[:, 0], (base[:, 1] - 0.83)) / 0.035) ** 2))
        p = mh.relax(p, q, 16, 0.5, fixed=np.where((y > 0.9) | (y < end + 0.06), 0.9, np.clip((0.78 - y) / 0.05, 0, 0.85)))
        nn = unit(mh.relax(mh.normals(p, q), q, 8, 0.6))
        quiet = ease_in(HEM + 0.03, HEM - 0.03, p[:, 1])
        # flutes towards the hem
        low = ease_in(end + 0.16, end, y) * (kind not in ('pants', 'leggings'))
        p2 = (p if kind == 'leggings' else creases(p, nn, leg_folds(sex, kind, end))) + nn * (low * (np.sin(an * 5 + s * 0.7) * 0.6 + np.sin(an * 8 + 1.3) * 0.4) * 0.0045)[:, None]
        p = p + (p2 - p) * quiet[:, None]
        p = mh.relax(p, q, 2, 0.4)
        tree = cKDTree(base)
        for _ in range(2):
            i = tree.query(p)[1]
            p = p + n[i] * np.maximum(0, 0.004 - ((p - base[i]) * n[i]).sum(1))[:, None]
    if not tight:
        p = straight_over(p, q, f.zc)
    far = base + (p - base) * (0.0 if tight else 0.5)
    tri = mh.triangles(q)
    hemline = end + (0.006 if kind in ('shorts', 'short') else 0) * 0
    out_ = (np.abs(p[:, 0]) - np.interp(p[:, 1], leg_table(sex)[0], leg_table(sex)[3][:, 0]))
    slit = 0.012 * ease_in(0.03, 0.09, out_) if kind in ('shorts', 'short') else 0  # shorter at the outside, for running
    p, tri, up, far = cut(p, tri, p[:, 1] - hemline - slit, far)
    tri = tri[up]
    p, tri, up, far = cut(p, tri, top - p[:, 1], far)
    tri = tri[up]
    lab = np.zeros(len(tri), int)

    def region(p, tri, far, lab, s, new, where=0):
        c0 = p[tri].mean(1)
        p, tri, on, far = cut(p, tri, s, far)
        lab = nearest_label(c0, lab, p[tri].mean(1))
        return p, tri, far, np.where(on & (lab == where), new, lab)

    ly, lt, L, c = leg_table(sex)

    def across(p):  # how far round to the outside of the leg: metres from the side seam
        k = ease_in(0.88, 0.8, p[:, 1])
        z = np.interp(p[:, 1], ly, c[:, 1]) * k + (f.zc - 0.012) * (1 - k)
        x = np.interp(p[:, 1], ly, c[:, 0]) * k
        return np.where(np.abs(p[:, 0]) > x + 0.01, p[:, 2] - z, 0.2 * np.sign(p[:, 2] - z + 1e-6))
    if kind in ('shorts', 'short', 'baggy', 'pants'):
        w = {'pants': 0.011, 'baggy': 0.017}.get(kind, 0.015)
        grow = 0.9 if kind in ('shorts', 'baggy') else 0  # the side panel widens towards the hem
        wide = lambda p: w + grow * 0.06 * ease_in(0.86, end, p[:, 1])
        p, tri, far, lab = region(p, tri, far, lab, wide(p) - np.abs(across(p)), 1)
    if kind == 'pants':
        p, tri, far, lab = region(p, tri, far, lab, end + 0.028 - p[:, 1], 2)
        p, tri, far, lab = region(p, tri, far, lab, end + 0.028 - p[:, 1], 2, 1)
    if kind in ('leggings', 'capri'):
        # a curved panel from the hip round to the back of the calf
        swing = lambda p: across(p) + 0.05 * ease_in(0.75, 0.35, p[:, 1])
        p, tri, far, lab = region(p, tri, far, lab, np.minimum(0.016 - np.abs(swing(p)), 0.86 - p[:, 1]), 1)
    if waistband and kind != 'under':
        p, tri, far, lab = region(p, tri, far, lab, p[:, 1] - (top - 0.034), 3)
        p, tri, far, lab = region(p, tri, far, lab, p[:, 1] - (top - 0.034), 3, 1)
    p, tri, far = joined(p, tri, far)
    p, tri, far = used(p, tri, far)
    hn, hp, hfar = normals(p, tri), p, far
    p, tri, lab = thin(p, tri, lab, g['goal'])
    n, far = like(hp, hn, hfar, p)
    # one even light on the front panel, whatever its small triangles do
    x, h = np.abs(p[:, 0]), p[:, 1]
    k = ease_in(0.062, 0.045, x) * ease_in(0.93, 0.90, h) * ease_in(0.70, 0.77, h) * ease_in(f.zc + 0.015, f.zc + 0.035, p[:, 2])
    n = unit(n * (1 - k)[:, None] + np.stack([p[:, 0] * 3, 0 * h - 0.05, 0 * h + 1], 1) * k[:, None])
    names = {0: 'under' if kind == 'under' else 'leggings' if kind == 'capri' else 'shorts', 1: 'stripe', 2: 'cuff-leg', 3: 'waist'}
    if kind == 'capri':
        names[1] = names[3] = 'leggings'
    main = parted(p, tri, lab, names, n)
    main.far = like(p, n, far, main.p)[1]
    out = [main]
    if not tight:
        out.append(front_panel(hp, f.zc, names[0], max(end + 0.012, 0.772 if kind in ('pants', 'leggings') else 0.735)))
        if kind != 'leggings':
            out.append(back_panel(hp, f.zc, names[0], max(end + 0.012, 0.76)))
    edge = names[2] if kind == 'pants' else names[0]
    out += turned(p, tri, n, far, edge, lambda m: m[1] < end + 0.05, thick=0.0008 if tight else 0.0022, deep=0.004 if tight else 0.016)
    out += turned(p, tri, n, far, names[3] if kind != 'under' else 'under', lambda m: m[1] > top - 0.03, thick=0.001, deep=0.006, into=lambda m: np.array([0, -1.0, 0]))
    return out


# skirts: hem, how far they swing out at the hem, folds round, how deep
SKIRTS = {
    'skirt': dict(hem=0.645, out=0.050, folds=22, deep=0.011, tiers=1),
    'mini': dict(hem=0.695, out=0.040, folds=0, deep=0.0, tiers=1),
    'tiered': dict(hem=0.668, out=0.050, folds=0, deep=0.0, tiers=3),
    'layered': dict(hem=0.668, out=0.040, folds=20, deep=0.008, tiers=1),
}


@lru_cache(None)
def skirt_ring(sex, y):
    """The outline of hips and thighs down to this height: nothing under a skirt is wider."""
    ys, th, R = fig(sex).girth()
    k = ys >= y - 0.02
    low = ys >= min(y, 0.9) - 0.02
    r = np.array([np.interp(y, ys, R[:, i]) for i in range(R.shape[1])])
    if y < 0.9:
        r = np.maximum(r, R[low & (ys < 1.0)].max(0))
    return th, r


def make_skirt(kind, sex):
    g = SKIRTS[kind]
    f = fig(sex)
    out = []
    N = 110 if g['folds'] == 22 else 100 if g['folds'] else 84
    a = np.linspace(-np.pi, np.pi, N, endpoint=False)

    def tier(top, hem, r_out, first, waves, deep, colour, trim, rows=7, push=0.0):
        """One layer from top to hem."""
        ys = np.r_[np.linspace(top, hem, rows)]
        v, col = [], []
        for y in ys:
            th, r = skirt_ring(sex, y)
            r = np.interp((a + np.pi) % (2 * np.pi) - np.pi, th, r)
            if y < HEM - 0.004:  # rounder and rounder below the hips
                k = ease_in(HEM - 0.004, hem, y)
                full = np.interp((a + np.pi) % (2 * np.pi) - np.pi, *skirt_ring(sex, HEM - 0.02))
                r = np.maximum(r, full)
                oval = np.sqrt((np.sin(a) * full.max()) ** 2 + (np.cos(a) * full.max() * 0.82) ** 2)
                r = np.maximum(r, r * (1 - 0.35 * k) + oval * 0.35 * k)
            t = np.clip((HEM - 0.002 - y) / (HEM - 0.002 - g['hem']), 0, 1)
            r = r + UNDER * 0.8 + r_out * t**0.9 + push * ease_in(min(top, HEM), hem, y)
            k = ease_in(min(top, HEM), hem, y) if waves == 'ruffle' else ease_in(HEM + 0.005, HEM - 0.09, y)
            if waves == 'pleat':  # flat folds, all lying the same way
                x = (a / (2 * np.pi) * g['folds']) % 1
                z = np.interp(x, [0, 0.72, 0.86, 1.0], [0.55, 1.0, -0.6, 0.55])
                r = r + deep * k * z
            elif waves == 'swing':  # a few broad soft folds
                r = r + deep * k * (np.sin(a * 7 + 0.4) * 0.6 + np.sin(a * 11 + 1.9) * 0.4)
            elif waves == 'ruffle':
                r = r + deep * k * (np.sin(a * 19 + first) * 0.75 + np.sin(a * 13 + 2 * first) * 0.4)
            v.append(np.stack([np.sin(a) * r, np.full(N, y), f.zc + np.cos(a) * r], 1))
        return np.array(v)

    def sew(v, colours, inside=0.004):
        """Rows of points to cloth, its colour by row (a change of colour is sharp), with a turned hem."""
        start = 0
        for i in range(1, len(v)):
            if i == len(v) - 1 or colours[i] != colours[i - 1]:
                part = v[start:i + 1]
                b = part.reshape(-1, 3)
                piece = lay(b, len(part), N, colours[i - 1], b * [0, 1, 0] + [0, 0, f.zc])
                pieces.append((start, i, piece))
                start = i
        # one smooth facing over all pieces
        whole = v.reshape(-1, 3)
        t = outward(whole, grid(len(v), N), whole * [0, 1, 0] + [0, 0, f.zc])
        nn = normals(whole, t).reshape(v.shape)
        for s, e, x in pieces:
            x.n = nn[s:e + 1].reshape(-1, 3)
            out.append(x)
        q, o = v[-1], unit(nn[-1] * [1, 0, 1])
        rows = np.concatenate([q, q - o * 0.0015 - [0, 0.0005, 0], q - o * inside + [0, 0.010, 0]])
        x = lay(rows, 3, N, colours[-2], rows * [0, 1, 0] + [0, 0, f.zc])
        x.n = np.concatenate([nn[-1], unit(-o * 0.3 + [0, -1, 0]), -o])
        out.append(x)

    pieces = []
    if g['tiers'] == 1:
        h = g['hem']
        style = 'pleat' if g['folds'] else 'swing'
        ys = [WAIST, WAIST - 0.034, 0.95, HEM + 0.02, 0.83, 0.79, 0.75, 0.71] if h < 0.7 else [WAIST, WAIST - 0.034, 0.95, HEM + 0.02, 0.83, 0.79, 0.75]
        ys = [y for y in ys if y > h + 0.03] + [h + 0.013, h]
        v = np.array([tier(y, y - 1e-9, g['out'], 0, style, g['deep'] or 0.007, '', '', rows=1)[0] for y in ys])
        sew(v, ['waist'] + ['skirt'] * (len(ys) - 3) + ['hemline', 'hemline'])
    else:
        base = [WAIST, WAIST - 0.034, 0.95, 0.9, 0.86, 0.8, 0.75]
        v = np.array([tier(y, y - 1e-9, g['out'] - 0.014, 0, 'swing', 0.002, '', '', rows=1)[0] for y in base])
        b = v.reshape(-1, 3)
        x = lay(b[:2 * N], 2, N, 'waist', b[:2 * N] * [0, 1, 0] + [0, 0, f.zc])
        out.append(x)
        out.append(lay(b[N:], len(base) - 1, N, 'skirt', b[N:] * [0, 1, 0] + [0, 0, f.zc]))
        for i, (t0, h, push) in enumerate(((0.80, g['hem'], 0.010), (0.89, 0.765, 0.016))):
            pieces = []
            v = tier(t0, h, g['out'] - 0.016, i * 1.7, 'ruffle', 0.0075, '', '', rows=5, push=push)
            v[-2] = v[-1] + (v[-2] - v[-1]) * 0.55
            sew(v, ['skirt'] * (len(v) - 2) + ['hemline', 'hemline'], inside=0.0065)
    return out


def bottoms(kind, sex):
    if kind in SKIRTS:
        under = make_legs('capri' if kind == 'layered' else 'under', sex)
        cloth = make_skirt(kind, sex)
        n = sum(len(x.p) for x in cloth)
        write(f'bottom-{kind}-{sex}', sex, cloth + under, ('hips', 'thighs') if kind == 'layered' else ('hips',), covers=dict(waist=WAIST, leg=BOTTOMS['capri' if kind == 'layered' else 'under']['end'][sex]), sigma=0.016, tune=lambda p, w: drape(p, lean(sex, p, w), n))
    else:
        write(f'bottom-{kind}-{sex}', sex, make_legs(kind, sex), {'pants': ('hips', 'thighs', 'shins'), 'leggings': ('hips', 'thighs', 'shins')}.get(kind, ('hips',)), covers=dict(waist=WAIST, leg=BOTTOMS[kind]['end'][sex]), sigma=0.016 if BOTTOMS[kind]['hang'] is not None else 0.006, tune=lambda p, w: lean(sex, p, w))


# ---- shoes
def shoe(sex, tall=False):
    """A court shoe for the left foot: walls that rise from the outline of the sole to the ridge over the toes and to the collar round the ankle."""
    f = fig(sex)
    ids = np.unique(f.q)
    foot = f.v[ids][(f.v[ids][:, 1] < 0.05) & (f.v[ids][:, 0] > 0)]
    ank, toe = f.j['LeftFoot'], f.j['LeftToe']
    heel, tip = foot[:, 2].min() - 0.007, foot[:, 2].max() + 0.011
    L = tip - heel
    way = unit((toe - ank) * [1, 0, 1])
    side = np.array([way[2], 0, -way[0]])  # outwards for the left foot
    ball = foot[np.abs(foot[:, 2] - (heel + 0.7 * L)) < 0.02] @ side
    wide = (ball.max() - ball.min() + 0.012) / 0.097
    mid = (ball.max() + ball.min()) / 2
    start = ank * [1, 0, 1]
    start = start + side * (mid - start @ side) + way * (heel - start @ way)
    k = L / 0.27
    U = np.array([0, 0.035, 0.10, 0.19, 0.28, 0.355, 0.405, 0.455, 0.52, 0.60, 0.68, 0.78, 0.87, 0.95, 1.0])
    outer = np.interp(U, [0, 0.035, 0.1, 0.2, 0.35, 0.5, 0.7, 0.8, 0.9, 0.96, 1], [0, 0.020, 0.0305, 0.035, 0.037, 0.043, 0.0505, 0.048, 0.037, 0.022, 0]) * wide
    inner = np.interp(U, [0, 0.035, 0.1, 0.2, 0.35, 0.5, 0.7, 0.8, 0.9, 0.96, 1], [0, 0.020, 0.0305, 0.033, 0.030, 0.035, 0.0465, 0.046, 0.036, 0.021, 0]) * wide
    u = np.r_[U, U[-2:0:-1]]
    s = np.r_[np.ones(len(U)), -np.ones(len(U) - 2)]
    w = np.r_[outer, inner[-2:0:-1]] * s
    N = len(u)
    up = np.array([0, 1.0, 0])
    at = lambda uu, x, y: start + way * (np.asarray(uu) * L)[..., None] + side * np.asarray(x)[..., None] + up * np.asarray(y)[..., None]
    lift = 0.012 * ease_in(0.8, 1.02, u) + 0.004 * ease_in(0.1, 0.0, u)  # the toe curls up a little
    grow = lambda d: (u + (u - 0.5) * 2 * d / L * np.clip(np.abs(u - 0.5) * 2, 0, 1) ** 3, w + np.sign(w) * d * np.clip(np.abs(w) / 0.03, 0, 1))
    high = np.interp(u, [0, 0.35, 0.7, 1], [0.0175, 0.0145, 0.0095, 0.0105])
    rows, col = [], []

    def row(d, y, colour):
        a, b = grow(d)
        rows.append(at(a, b, y))
        col.append(colour)
    row(-0.004, -0.012 + lift * 1.0, 'gum')
    row(0.0015, -0.0105 + lift, 'gum')
    row(0.0032, -0.0050 + lift, 'sole')
    row(0.0036, high * 0.55 + lift, 'sole')
    row(0.0018, high + lift * 0.9, 'sole')
    S = at(*grow(-0.0012), high - 0.0005 + lift * 0.9)
    # where each wall ends: along the ridge, then round the collar
    front = 0.60
    ankz = (ank - start) @ way / L
    ankx = (ank - start) @ side
    ru = np.where(u >= front, front + (u - front) * 0.82, 0)
    ridge_y = np.interp(ru, [0.58, 0.70, 0.80, 0.88, 0.93], [0.104, 0.088, 0.069, 0.056, 0.047]) * (0.35 + 0.65 * k)
    ang = np.pi * (1 - np.clip(u / front, 0, 1)) ** 0.85
    cx, cz = np.sin(ang) * 0.0385 * s, np.cos(ang) * np.where(ang < np.pi / 2, (front - ankz) * L, 0.046)
    cy = np.interp(ang, [0, 0.5, 1.5, 2.3, 2.8, np.pi], [0.104, 0.093, 0.0705, 0.074, 0.088, 0.091]) * (0.35 + 0.65 * k)
    if tall:  # the collar goes up round the ankle
        cy = cy + np.interp(ang, [0, 0.5, 1.2, np.pi], [0.004, 0.020, 0.052, 0.046])
    T = np.where((u >= front)[:, None], at(ru, 0 * u + ankx * ease_in(0.75, front, ru), ridge_y), at(ankz + cz / L, ankx + cx, cy))
    C = S * 0.9 + T * 0.1
    C[:, 1] = S[:, 1] + (T[:, 1] - S[:, 1]) * np.where(u >= front, 0.88, 0.72)
    for t in (0.0, 0.17, 0.42, 0.68, 0.87, 1.0):
        rows.append(S * (1 - t) ** 2 + C * 2 * t * (1 - t) + T * t**2)
        col.append(None)
    # padded, and dark inside
    rim = at(ankz + 0 * u, ankx + 0 * u, cy)
    o = unit((T - rim) * [1, 0, 1] + 1e-9)
    back = (u < front)[:, None]
    rows.append(np.where(back, T - o * 0.0035 + up * 0.002, T))
    rows.append(np.where(back, T - o * 0.0065 - up * 0.02, T - up * 0.004))
    col += ['lining', None]
    v = np.array(rows)
    M = len(rows)
    cell = np.empty((M - 1, N), object)
    for i in range(M - 1):
        for c in range(N):
            d = (c + 1) % N
            m = (u[c] + (u[d] if d or c < N - 1 else u[0])) / 2
            out_side = (s[c] > 0)
            if i < 4:
                x = col[i + 1] if i else 'gum'
                if i in (2, 3) and m < 0.24:
                    x = 'heel-sole'
            elif i == 4:
                x = 'sole'
            elif i >= M - 3:
                x = 'lining' if i == M - 2 else ('heel' if m < 0.09 else 'collar')
                if m > front:
                    x = 'tongue'
            else:
                r = i - 5
                x = 'shoe'
                if r == 0:
                    x = 'guard'
                if (0.355 < m < 0.405 or 0.455 < m < 0.52) and r < 4:
                    x = 'accent' if m < 0.43 else 'accent2'
                if r == 4 and front < m < 0.86:
                    x = 'tongue'
                if m < 0.09 and r >= 2:
                    x = 'heel'
                x = x if out_side or x != 'accent2' else 'shoe'
            cell[i, c] = x
    p = v.reshape(-1, 3)
    names = sorted(set(cell.ravel()))
    t = outward(p, grid(M, N), start + way * 0.5 * L + up * 0.03)
    lab = np.tile(np.array([names.index(x) for x in cell.ravel()]), 2)
    good = np.linalg.norm(np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]), axis=1) > 1e-9
    t, lab = t[good], lab[good]
    # one facing across every seam, but the sole has an edge of its own
    key, inv = np.unique(np.round(p * 1e5).astype(int), axis=0, return_inverse=True)
    inv = inv.reshape(-1)
    first = np.zeros(len(key), int)
    first[inv[::-1]] = np.arange(len(p))[::-1]
    n = normals(p[first], inv[t])[inv]
    main = parted(p, t, lab, dict(enumerate(names)), n)
    out = [main]
    # the tread
    q = v[0]
    c = q.mean(0)
    b = np.concatenate([q, [c]])
    tt = outward(b, np.array([[i, (i + 1) % N, N] for i in range(N)]), c + up * 0.05)
    out.append(Piece(b, tt, 'gum', np.tile(-up, (len(b), 1))))
    # laces over the tongue
    for i, uu in enumerate(np.linspace(0.625, 0.775, 5)):
        a = np.interp(uu, [0.58, 0.70, 0.80, 0.88, 0.93], [0.104, 0.088, 0.069, 0.056, 0.047]) * (0.35 + 0.65 * k)
        x0 = ankx * ease_in(0.75, front, uu)
        hw = 0.0165 - 0.0008 * i
        lift_ = unit(way * 0.55 + up)
        pts = np.stack([at(uu, x0 + x * hw, a - 0.0075 * x * x) + lift_ * (0.0022 - 0.004 * (abs(x) > 0.99)) for x in (-1, -0.55, 0, 0.55, 1)])
        d = unit(way - up * 0.5) * 0.0026
        r = np.stack([pts - d - lift_ * 0.0014, pts - d * 0.6 + lift_ * 0.0006, pts + d * 0.6 + lift_ * 0.0006, pts + d - lift_ * 0.0014], 1)
        out.append(strip(r[:, [0, 1, 2, 3]], 'lace', np.tile(lift_, (5, 1))))
    # the end of the tongue stands up behind the laces
    top, bas = at(front - 0.035, ankx, 0.113 * (0.35 + 0.65 * k)), at(front + 0.02, ankx, 0.098 * (0.35 + 0.65 * k))
    r = np.stack([[bas + side * x * 0.015 - way * 0.004 * abs(x), top + side * x * 0.0135 - way * 0.006 * abs(x)] for x in (-1, -0.5, 0, 0.5, 1)])
    out.append(strip(r, 'tongue', np.tile(unit(way + up * 0.6), (5, 1))))
    return out


def shoes(tall, sex):
    pieces = []
    for x, bone in ((1, 'LeftFoot'), (-1, 'RightFoot')):
        for q in shoe(sex, tall):
            m = np.array([x, 1, 1.0])
            w = np.zeros((len(q.p), len(core.BONES)))
            w[:, core.BONES.index(bone)] = 1
            pieces.append(Piece(q.p * m, q.t if x > 0 else q.t[:, ::-1], q.c, q.n * m, w=w))
    write(f"worn-shoes{'-high' if tall else ''}-{sex}", sex, pieces, ('feet',))


HIDES = dict(sleeveless=('belly',), dress=('belly',), long=('chest', 'belly', 'upperarms', 'forearms'), jacket=('chest', 'belly', 'upperarms', 'forearms'))


def by_the_side(p, w):
    """Without a sleeve only the strap goes along with the arm: the bottom of the armhole stays at the ribs, or it would come out through a hanging arm."""
    w = w.copy()
    arms = [i for i, b in enumerate(core.BONES) if 'Arm' in b or 'Elbow' in b]
    k = 0.04 + 0.7 * ease_in(1.33, 1.42, p[:, 1])
    off = w[:, arms] * (1 - k)[:, None]
    w[:, arms] -= off
    w[:, core.BONES.index('Spine')] += off.sum(1)
    return w


def tops(kind, sex):
    end = TOPS[kind]['arm']
    write(f'top-{kind}-{sex}', sex, make_top(kind, sex), HIDES.get(kind, ('chest', 'belly')), covers=dict(hem=1.0 if kind == 'dress' else HEM, sleeve=end and end[sex]), tune=lambda p, w: (drape if kind == 'dress' else lambda q, x: x)(p, lean(sex, p, w if end else by_the_side(p, w))))


MAKE = {**{k: (tops, k) for k in TOPS}, **{k: (bottoms, k) for k in ('shorts', 'short', 'baggy', 'pants', 'leggings', *SKIRTS)}, 'shoes': (shoes, False), 'high': (shoes, True)}


def main(names):
    todo = [(k, s) for k in MAKE for s in 'fm']
    if names:
        todo = [(k, s) for k, s in todo if any(n in (k, f'{k}-{s}') for n in names)]
    for k, s in todo:
        fn, a = MAKE[k]
        fn(a, s)


if __name__ == '__main__':
    main(sys.argv[1:])
