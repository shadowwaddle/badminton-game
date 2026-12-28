# The MakeHuman base body (CC0): shapes mixed by name, a skeleton to pose it with, and a finer mesh. Units: decimetres, y up, facing +z, their left at +x.
import json, os
from functools import lru_cache
import numpy as np

DATA = os.environ.get('MH_DATA', os.path.expanduser('~/makehuman-data'))


def load():
    v, faces, groups, g = [], [], {}, None
    for line in open(f'{DATA}/3dobjs/base.obj'):
        p = line.split()
        if not p:
            continue
        if p[0] == 'v':
            v.append([float(x) for x in p[1:4]])
        elif p[0] == 'g':
            g = p[1]
        elif p[0] == 'f':
            groups.setdefault(g, []).append(len(faces))
            q = [int(x.split('/')[0]) - 1 for x in p[1:]]
            faces.append(q if len(q) == 4 else q + [q[-1]])
    return np.array(v), np.array(faces), {k: np.array(x) for k, x in groups.items()}


BASE, FACES, GROUPS = load()
RIG = json.load(open(f'{DATA}/rigs/default.mhskel'))
WEIGHTS = json.load(open(f'{DATA}/rigs/default_weights.mhw'))['weights']
BONES = list(RIG['bones'])
PARENT = {k: b['parent'] for k, b in RIG['bones'].items()}


@lru_cache(None)
def target(name):
    d = np.zeros_like(BASE)
    for line in open(f'{DATA}/targets/{name}.target'):
        if line[0] in '#\n':
            continue
        i, x, y, z = line.split()
        d[int(i)] = float(x), float(y), float(z)
    return d


def group(name):
    return FACES[GROUPS[name]]


def shape(sex='female', race=None, muscle=0, weight=0, height=0, ideal=0, face=None):
    """race: shares of caucasian, asian and african. muscle, weight, height: -1 to 1. face: {'nose/nose-hump': 0.4}; less than nothing is the opposite."""
    race = race or {'caucasian': 1}
    v = BASE.copy()
    for r, k in race.items():
        v += target(f'macrodetails/{r}-{sex}-young') * k / sum(race.values())
    m = {('max' if muscle > 0 else 'min'): abs(muscle), 'average': 1 - abs(muscle)}
    w = {('max' if weight > 0 else 'min'): abs(weight), 'average': 1 - abs(weight)}
    for a, x in m.items():
        for b, y in w.items():
            if x * y:
                v += target(f'macrodetails/universal-{sex}-young-{a}muscle-{b}weight') * x * y
    if height:
        v += target(f"macrodetails/height/{sex}-young-averagemuscle-averageweight-{'max' if height > 0 else 'min'}height") * abs(height)
    if ideal:
        v += target(f"macrodetails/proportions/{sex}-young-averagemuscle-averageweight-idealproportions") * ideal
    for k, x in (face or {}).items():
        v += mixed(k, x)
    return v


ENDS = [('incr', 'decr'), ('up', 'down'), ('out', 'in'), ('forward', 'backward'), ('convex', 'concave')]


def mixed(k, x):
    folder, n = k.split('/', 1)
    out = 0
    for name in ([n] if folder not in ('eyes', 'cheek', 'ears') or n[:2] in ('l-', 'r-') else [f'l-{n}', f'r-{n}']):
        path = f'{folder}/{name}'
        if not os.path.exists(f'{DATA}/targets/{path}.target'):
            for a, b in ENDS:
                if os.path.exists(f'{DATA}/targets/{path}-{a}.target') or os.path.exists(f'{DATA}/targets/{path}-{b}.target'):
                    path = f'{path}-{a if x > 0 else b}'
                    break
        out = out + target(path) * abs(x)
    return out


def joint(v, name):
    return v[RIG['joints'][name]].mean(0)


def rot(axis, deg):
    a = np.asarray(axis, float)
    a = a / np.linalg.norm(a)
    t = np.radians(deg)
    K = np.array([[0, -a[2], a[1]], [a[2], 0, -a[0]], [-a[1], a[0], 0]])
    return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K


@lru_cache(None)
def weight_matrix():
    w = np.zeros((len(BASE), len(BONES)))
    for j, b in enumerate(BONES):
        for i, x in WEIGHTS.get(b, []):
            w[i, j] = x
    s = w.sum(1, keepdims=True)
    w[s[:, 0] == 0, 0] = 1
    return w / np.where(s == 0, 1, s)


def pose(v, turns):
    """turns: {bone: 3x3 rotation in world axes, about the bone's own head}. Children follow. Gives the vertices and a function for points tied to a bone."""
    M = {}
    for b in BONES:  # parents come after children in some files, so ask for them
        def of(b):
            if b in M:
                return M[b]
            p = PARENT[b]
            up = of(p) if p else np.eye(4)
            h = joint(v, RIG['bones'][b]['head'])
            r = np.eye(4)
            r[:3, :3] = turns.get(b, np.eye(3))
            r[:3, 3] = h - r[:3, :3] @ h
            M[b] = up @ r
            return M[b]
        of(b)
    A = np.stack([M[b] for b in BONES])
    W = weight_matrix()
    T = np.einsum('ij,jkl->ikl', W, A)
    out = np.einsum('ijk,ik->ij', T[:, :3, :3], v) + T[:, :3, 3]
    return out, (lambda b, p: (M[b][:3, :3] @ np.atleast_2d(p).T).T + M[b][:3, 3])


def triangles(f):
    t = np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]])
    return t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]


def normals(v, f):
    t = triangles(f) if f.shape[1] == 4 else f
    n = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    out = np.zeros_like(v)
    for i in range(3):
        np.add.at(out, t[:, i], n)
    l = np.linalg.norm(out, axis=1, keepdims=True)
    return out / np.where(l == 0, 1, l)


def pick(v, f, *extra):
    """Only the vertices that these faces use."""
    used, inv = np.unique(f, return_inverse=True)
    return (v[used], inv.reshape(f.shape), *[e[used] for e in extra], used)


def finer(v, f, *extra):
    """Catmull-Clark, once. extra: more columns to carry along."""
    n = len(v)
    x = np.concatenate([v, *[e.reshape(n, -1) for e in extra]], 1) if extra else v
    e = np.stack([f, np.roll(f, -1, 1)], 2).reshape(-1, 2)
    real = e[:, 0] != e[:, 1]
    key = np.sort(e, 1)
    uniq, inv, cnt = np.unique(key[real], axis=0, return_inverse=True, return_counts=True)
    inv = inv.reshape(-1)
    ei = np.full(len(e), -1)
    ei[real] = inv
    ei = ei.reshape(f.shape)
    tri = f[:, 2] == f[:, 3]
    c = np.where(tri[:, None], x[f[:, :3]].mean(1), x[f].mean(1))
    mid = x[uniq].mean(1)
    fsum = np.zeros((len(uniq), x.shape[1]))
    np.add.at(fsum, inv, np.repeat(c, 4, 0)[real])
    border = cnt == 1
    ep = np.where(border[:, None], mid, (mid * 2 + fsum) / 4)
    # the old points
    val = np.zeros(n)
    R = np.zeros_like(x)
    F = np.zeros_like(x)
    nf = np.zeros(n)
    for i in range(2):
        np.add.at(val, uniq[:, i], 1)
        np.add.at(R, uniq[:, i], mid)
    for i in range(4):
        ok = np.ones(len(f), bool) if i < 3 else ~tri
        np.add.at(F, f[ok, i], c[ok])
        np.add.at(nf, f[ok, i], 1)
    val_, nf_ = np.maximum(val, 1)[:, None], np.maximum(nf, 1)[:, None]
    op = (F / nf_ + 2 * R / val_ + (val_ - 3) * x) / val_
    on = np.zeros(n)
    Rb = np.zeros_like(x)
    for i in range(2):
        np.add.at(on, uniq[border, i], 1)
        np.add.at(Rb, uniq[border, i], mid[border])
    b = on > 0
    op[b] = np.where(on[b, None] == 2, (Rb[b] / np.maximum(on[b, None], 1) + x[b]) / 2, x[b])
    op[val == 0] = x[val == 0]
    out = np.concatenate([op, ep, c])
    E, C = n, n + len(ep)
    q = []
    fi = np.arange(len(f)) + C
    for i in range(4):
        ok = np.ones(len(f), bool) if i < 3 else ~tri
        prev = ei[:, (i - 1) % 4].copy()
        if i == 0:
            prev[tri] = ei[tri, 2] if False else ei[tri, 3]
            t = tri & (prev < 0)
            prev[t] = ei[t, 2]
        nxt = ei[:, i].copy()
        if i == 2:
            nxt[tri] = ei[tri, 3]
        q.append(np.stack([f[:, i], nxt + E, fi, prev + E], 1)[ok])
    parts = [out[:, :3]]
    k = 3
    for a in extra:
        w = 1 if a.ndim == 1 else a.shape[1]
        parts.append(out[:, k:k + w] if a.ndim > 1 else out[:, k])
        k += w
    return (parts[0], np.concatenate(q), *parts[1:])


def edges(f):
    e = np.stack([f, np.roll(f, -1, 1)], 2).reshape(-1, 2)
    e = np.unique(np.sort(e[e[:, 0] != e[:, 1]], 1), axis=0)
    return e


def relax(x, f, rounds, k=0.5, fixed=None):
    """Smooths any columns over the mesh. fixed: 0 to 1, how much a point stays."""
    e = edges(f)
    deg = np.zeros(len(x))
    for i in range(2):
        np.add.at(deg, e[:, i], 1)
    x = x.copy()
    keep = k if fixed is None else k * (1 - np.asarray(fixed))[:, None]
    for _ in range(rounds):
        s = np.zeros_like(x)
        np.add.at(s, e[:, 0], x[e[:, 1]])
        np.add.at(s, e[:, 1], x[e[:, 0]])
        x += (s / np.maximum(deg, 1)[:, None] - x) * keep
    return x
