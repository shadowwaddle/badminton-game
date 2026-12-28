"""The skin: body and head of the new people, with hands that hold a racket, eyes, lashes, and every shape a face can choose.

python3 bodies.py [f] [m] writes public/people/body-f.bin and body-m.bin; python3 bodies.py wear the plain clothes for when nothing else can be fetched.
One mesh for each sex. meta.groups says where the triangles of each region lie, so that clothes can hide what is under them:
  chest (below the collar bones, down to the lowest rib), belly, hips, thighs (to a hand above the knee), knees, shins (from below the knee to the ankle), feet,
  shoulders (as far in as a sleeve's seam), upperarms (from below the shoulder to above the elbow), forearms (to a hand's breadth above the wrist), scalp; always seen: skin (all the rest), face,
  hands, eyes, lash. Worn only when chosen: cuffL, cuffR, bangleL, bangleR.
u: where a point finds its paint (src/people/paint.js), as 0-8191 across and down. The face lies unrolled in the upper three quarters, seen from the
front; under it are three strips, along the legs (hip to ankle), the left arm and the right arm (shoulder to wrist), for socks and sleeves.
s.<name>, i.<name>: shapes that move only some points: which, and how far in 0.1 mm (jaw.round, nose.broad, gaze.sly, mouth.smile, mood.sad, fist.L ...)."""
import heapq, json, os, pickle, sys, time
import numpy as np
from scipy.optimize import least_squares
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation
import core
import mh, face, body as tailor  # samples/people/make

TMP = tailor.TMP
SLANT = 0.72  # how the handle lies across the palm, also in src/people/bones.js
unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
Fq = mh.group('body')
X = 'expression/units/caucasian/'
eye2 = lambda n, x: ((f'{X}eye-left-{n}', x), (f'{X}eye-right-{n}', x))
brow2 = lambda n, x: ((f'{X}eyebrows-left-{n}', x), (f'{X}eyebrows-right-{n}', x))
# Every choice in looks.js that changes a shape, from MakeHuman's own targets.
BASE = {'f': (('mouth/mouth-scale-horiz', -0.1), ('nose/nose-hump', -0.15), ('chin/chin-width', -0.1), ('eyes/eye-corner2', 0.25)),
        'm': (('mouth/mouth-scale-horiz', -0.08), ('nose/nose-scale-horiz', -0.15), ('cheek/cheek-bones', 0.15), ('chin/chin-width', -0.1))}  # prettier-ignore
SHAPES = {
    'jaw.square': (('chin/chin-width', 0.75), ('head/head-square', 0.35), ('chin/chin-bones', 0.5), ('chin/chin-height', 0.1)),
    'jaw.sharp': (('chin/chin-width', -0.45), ('cheek/cheek-volume', -0.45), ('cheek/cheek-bones', 0.45), ('chin/chin-prominent', 0.2)),
    'jaw.round': (('head/head-round', 0.55), ('cheek/cheek-volume', 0.55), ('chin/chin-height', -0.35), ('chin/chin-width', 0.1)),
    'jaw.long': (('chin/chin-height', 0.8), ('head/head-rectangular', 0.35), ('chin/chin-jaw-drop', 0.35), ('cheek/cheek-volume', -0.3)),
    'jaw.oval': (('head/head-oval', 0.6), ('chin/chin-width', -0.2), ('cheek/cheek-volume', 0.15), ('chin/chin-bones', -0.4)),
    'jaw.heart': (('head/head-invertedtriangular', 0.45), ('chin/chin-width', -0.6), ('cheek/cheek-bones', 0.3), ('chin/chin-height', -0.2), ('cheek/cheek-volume', 0.15)),
    'jaw.diamond': (('head/head-diamond', 0.5), ('cheek/cheek-bones', 0.5), ('chin/chin-width', -0.3), ('cheek/cheek-volume', -0.1)),
    'jaw.soft': (('cheek/cheek-volume', 0.65), ('chin/chin-height', -0.5), ('chin/chin-bones', -0.5), ('chin/chin-width', -0.25), ('head/head-round', 0.2)),
    'mark.lines': (('head/head-age', 0.9), ('eyes/eye-scale', -0.9), ('cheek/cheek-volume', -0.5), ('chin/chin-height', 0.3), ('nose/nose-scale-vert', 0.3), ('nose/nose-scale-horiz', 0.3)),  # older people
    'nose.broad': (('nose/nose-scale-horiz', 0.75), ('nose/nose-flaring', 0.55), ('nose/nose-point-width', 0.5), ('nose/nose-scale-depth', -0.15)),
    'nose.hooked': (('nose/nose-hump', 0.85), ('nose/nose-curve', 0.5), ('nose/nose-point-down', 0.45), ('nose/nose-scale-depth', 0.35)),
    'nose.button': (('nose/nose-scale-vert', -0.55), ('nose/nose-point-up', 0.5), ('nose/nose-curve', -0.45), ('nose/nose-scale-depth', -0.3), ('nose/nose-scale-horiz', -0.15)),
    'gaze.fierce': (('eyes/eye-corner2', 0.75), ('eyes/eye-height2', -0.2), ('eyes/eye-height1', -0.35), *brow2('down', 0.12), ('eyebrows/eyebrows-angle-up', 0.3)),
    'gaze.narrow': (('eyes/eye-height1', -0.45), ('eyes/eye-height2', -0.5), ('eyes/eye-height3', -0.4)),
    'gaze.wide': (('eyes/eye-height1', 0.45), ('eyes/eye-height2', 0.6), ('eyes/eye-height3', 0.45), ('eyes/eye-scale', 0.25)),
    'gaze.calm': (('eyes/eye-corner2', -0.45), ('eyes/eye-height2', 0.15), ('eyes/eye-height3', 0.1)),
    'gaze.bright': (('eyes/eye-scale', 0.45), ('eyes/eye-height2', 0.35), ('eyes/eye-height3', 0.3), ('eyes/eye-corner2', 0.3)),
    'gaze.sly': (('eyes/eye-corner2', 0.8), ('eyes/eye-height2', -0.35), ('eyes/eye-height1', -0.1), ('eyes/eye-corner1', -0.4)),
    'gaze.sleepy': (('eyes/eye-corner2', -0.5), *eye2('slit', 0.4), ('eyes/eye-height1', -0.2)),
    'gaze.doe': (('eyes/eye-scale', 0.6), ('eyes/eye-height2', 0.4), ('eyes/eye-height1', 0.35), ('eyes/eye-height3', 0.35), ('eyes/eye-corner2', -0.3)),
    'gaze.almond': (('eyes/eye-scale', 0.25), ('eyes/eye-corner2', 0.45), ('eyes/eye-height2', -0.05), ('eyes/eye-height3', -0.1), ('eyes/eye-corner1', -0.2)),
    'air.cheerful': ((X + 'mouth-corner-puller', 0.25), *brow2('up', 0.3), *eye2('slit', 0.12)),
    'air.determined': (*brow2('down', 0.45), *eye2('slit', 0.08)),
    'air.cool': (*eye2('slit', 0.2), ('eyes/eye-corner2', 0.2)),
    'air.shy': (*brow2('inner-up', 0.5), (X + 'mouth-corner-puller', 0.25), ('mouth/mouth-scale-horiz', -0.2)),
    'air.dreamy': (*brow2('up', 0.35), *eye2('slit', 0.15), (X + 'mouth-corner-puller', 0.15)),
    'air.curious': (*brow2('up', 0.6), *eye2('opened-up', 0.35)),
    'mouth.soft': ((X + 'mouth-corner-puller', 0.28), ('mouth/mouth-lowerlip-volume', 0.35), ('mouth/mouth-upperlip-volume', 0.2), ('mouth/mouth-scale-horiz', -0.12)),
    'mouth.bow': (('mouth/mouth-cupidsbow', 0.6), ('mouth/mouth-scale-horiz', -0.4), ('mouth/mouth-lowerlip-volume', 0.45), ('mouth/mouth-upperlip-volume', 0.35), ('mouth/mouth-angles-up', 0.2)),
    'mouth.smile': ((X + 'mouth-corner-puller', 0.5),),
    'mouth.half': ((X + 'mouth-corner-puller', 0.75),),  # one corner only: smirk, cheeky
    'mouth.grin': ((X + 'mouth-corner-puller', 0.95), ('cheek/cheek-volume', 0.15)),
    'mouth.pout': ((X + 'mouth-pursing', 0.35), ('mouth/mouth-lowerlip-volume', 0.5), ('mouth/mouth-scale-horiz', -0.35)),
    'mouth.full': (('mouth/mouth-upperlip-volume', 0.7), ('mouth/mouth-lowerlip-volume', 0.7), ('mouth/mouth-upperlip-height', 0.45), ('mouth/mouth-lowerlip-height', 0.45)),
    'mood.happy': ((X + 'mouth-corner-puller', 0.45), *eye2('slit', 0.22), *brow2('up', 0.2)),
    'mood.sad': (('mouth/mouth-angles-down', 0.55), *brow2('inner-up', 0.75), *eye2('slit', 0.15)),
    'mood.angry': (*brow2('down', 0.9), (X + 'nose-compression', 0.35), ('mouth/mouth-angles-down', 0.2), *eye2('slit', 0.15)),
    'mood.surprised': (*brow2('up', 0.9), *eye2('opened-up', 0.7), ('mouth/mouth-scale-horiz', -0.2)),
}
EYES = [n for n in SHAPES if n[:4] in ('gaze', 'mood', 'air.', 'mark')]
SOFT = 0.095  # metres on the paint for one radian round the head
WIDE, HIGH, TOP = 0.34, 0.255, 0.085  # the face on its paint: metres across, metres high, and how far above the eyes it begins


def smoothed(v):
    """Where the points come to lie on the smooth surface, on the head (elsewhere fingers and toes would shrink)."""
    p, q, ids = mh.pick(v, Fq)
    n = len(p)
    s, f = mh.finer(p, q)
    s = s[:n]
    eye = mh.joint(v, 'eye.L____head')[1]
    k = step(eye - 0.2, eye - 0.15, p[:, 1])[:, None]
    out = v.copy()
    out[ids] = p * (1 - k) + s * k
    return out


def fingers(v, side, curl, thumb):
    """Turns that close a hand (in tenths of a metre): degrees at the three joints of the fingers, and at the first and the other joints of the thumb.
    And how something round lies in it: at, along (towards the index finger), palm (out of the palm), tips."""
    J = lambda b, e='head': mh.joint(v, f'{b}.{side}____{e}')
    wrist, mid = J('wrist'), J('finger3-1')
    along, tips = unit(J('finger2-1') - J('finger5-1')), unit(mid - wrist)
    palm = unit(np.cross(tips, along)) * (1 if side == 'L' else -1)
    out = {}
    flat = lambda x: unit(x - (x @ palm) * palm)
    for f in range(2, 6):
        for k in range(1, 4):
            d = J(f'finger{f}-{k}', 'tail') - J(f'finger{f}-{k}')
            m = mh.rot(np.cross(palm, d), -curl[k - 1] * (1 + 0.06 * (f - 3)))
            if k == 1:  # fingers lie together, not spread
                x, y = flat(d), flat(J('finger3-1', 'tail') - J('finger3-1'))
                m = m @ mh.rot(palm, np.degrees(np.arctan2(np.cross(x, y) @ palm, x @ y)) * 0.75)
            out[f'finger{f}-{k}.{side}'] = m
    d = J('finger1-2', 'tail') - J('finger1-1')
    ax = np.cross(palm, d)
    out[f'finger1-1.{side}'] = mh.rot(ax, -thumb[0])
    out[f'finger1-2.{side}'] = out[f'finger1-3.{side}'] = mh.rot(ax, -thumb[1])
    at = (J('finger3-1') + J('finger2-1') + J('finger4-1')) / 3 + palm * 0.34 - tips * 0.1
    if len(thumb) > 2:  # laid round the handle: found by trying
        P = np.array([J('finger1-1'), J('finger1-2'), J('finger1-3'), J('finger1-3', 'tail')])
        way = unit(along * np.cos(SLANT) + tips * np.sin(SLANT))
        R = lambda w: Rotation.from_rotvec(w).as_matrix()

        def turned(x):
            return [R(x[:3]), R(ax * x[3] / np.linalg.norm(ax)), R(ax * x[4] / np.linalg.norm(ax))]

        def miss(x):
            A, B, C = turned(x)
            p1 = P[0] + A @ (P[1] - P[0])
            p2 = p1 + A @ B @ (P[2] - P[1])
            p3 = p2 + A @ B @ C @ (P[3] - P[2])
            off = lambda q: np.linalg.norm((q - at) - ((q - at) @ way) * way)
            goal = at + palm * 0.235 + along * 0.3 + tips * 0.1
            return np.r_[(p3 - goal) * 1.0, (off(p2) - 0.27) * 1.2, (off((p1 + p2) / 2) - 0.29) * 0.8, min(0, off(p1) - 0.3), x * 0.035]
        A, B, C = turned(least_squares(miss, np.zeros(5)).x)
        out[f'finger1-1.{side}'], out[f'finger1-2.{side}'], out[f'finger1-3.{side}'] = A, B, C
    return out, dict(at=at, along=along, palm=palm, tips=tips)


def hands(v, curl, thumb, which='LR'):
    """The same body with its fingers bent."""
    T = {}
    for s in which:
        T.update(fingers(v * 10, s, curl, thumb)[0])
    return mh.pose(v, T)[0]


def shape(sex, build='athletic', extra=()):
    return smoothed(core.body(sex, build, BASE[sex] + tuple(extra)))


def visible(v, f, cell=0.003, views=70):
    """Which faces can be seen at all from outside: not the inside of the mouth, the nose and the eye sockets."""
    p = v[f]
    w = np.array([(a, b) for a in (0.1, 0.37, 0.63, 0.9) for b in (0.1, 0.37, 0.63, 0.9)])
    pts = np.concatenate([(p[:, 0] * (1 - a) * (1 - b) + p[:, 1] * a * (1 - b) + p[:, 2] * a * b + p[:, 3] * (1 - a) * b) for a, b in w])
    mid = p.mean(1)
    n = mh.normals(v, f)[f].mean(1)
    seen = np.zeros(len(f), int)
    i = np.arange(views) + 0.5
    phi, th = np.arccos(1 - 2 * i / views), np.pi * (1 + 5**0.5) * i
    for d in np.stack([np.cos(th) * np.sin(phi), np.cos(phi), np.sin(th) * np.sin(phi)], 1):
        a = unit(np.cross(d, [0.3, 0.9, 0.2]))
        b = np.cross(d, a)
        o = np.floor(np.stack([pts @ a, pts @ b], 1) / cell).astype(int)
        lo = o.min(0)
        g = np.full(o.max(0) - lo + 1, -9.0)
        np.maximum.at(g, tuple((o - lo).T), pts @ d)
        c = tuple((np.floor(np.stack([mid @ a, mid @ b], 1) / cell).astype(int) - lo).T)
        seen += (mid @ d > g[c] - 0.004) & (n @ d > 0)
    ok = seen > 0
    for _ in range(1):  # and what borders on it
        pt = np.zeros(len(v), bool)
        pt[f[ok]] = True
        ok = pt[f].any(1)
    return ok


def thin(shapes, tri, want, care, lock, bones):
    """Fewer triangles: points are pulled into a neighbour where that changes the shapes least. No new points, so everything known about a point stays true."""
    n = len(care)
    V = [s.tolist() for s in shapes]
    Q = []
    for s in shapes:
        a, b, c = s[tri[:, 0]], s[tri[:, 1]], s[tri[:, 2]]
        m = np.cross(b - a, c - a)
        area = np.linalg.norm(m, axis=1)
        m = m / np.maximum(area, 1e-12)[:, None]
        pl = np.concatenate([m, -(m * a).sum(1, keepdims=True)], 1)
        k = pl[:, :, None] * pl[:, None, :] * area[:, None, None]
        q = np.zeros((n, 4, 4))
        for i in range(3):
            np.add.at(q, tri[:, i], k)
        iu = np.triu_indices(4)
        Q.append(q[:, iu[0], iu[1]].tolist())
    F = {i: tuple(t) for i, t in enumerate(tri.tolist())}
    at = [set() for _ in range(n)]
    for i, t in F.items():
        for x in t:
            at[x].add(i)
    near = lambda x: {y for i in at[x] for y in F[i]} - {x}
    care = care.tolist()

    def cost(x, y):  # x goes into y
        c = 0.0
        for v, q in zip(V, Q):
            a, b = q[x], q[y]
            px, py, pz = v[y]
            m = [a[i] + b[i] for i in range(10)]
            c += m[0] * px * px + 2 * m[1] * px * py + 2 * m[2] * px * pz + 2 * m[3] * px + m[4] * py * py + 2 * m[5] * py * pz + 2 * m[6] * py + m[7] * pz * pz + 2 * m[8] * pz + m[9]
        d = sum((V[0][x][i] - V[0][y][i]) ** 2 for i in range(3))
        return (abs(c) + (1e-7 if care[x] < 20 else 1.2e-6) * d + 2e-7 * abs(bones[x] - bones[y]).sum() * d**0.5) * care[x]
    age = [0] * n
    heap = []

    def push(x):
        if lock[x]:
            return
        best = min(((cost(x, y), y) for y in near(x)), default=None)
        if best:
            heapq.heappush(heap, (best[0], x, best[1], age[x]))
    for x in range(n):
        if at[x]:
            push(x)
    v0 = shapes[0]

    def nrm(t):
        a, b, c = (V[0][i] for i in t)
        u, w = [b[i] - a[i] for i in range(3)], [c[i] - a[i] for i in range(3)]
        return (u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0])
    count = len(F)
    gone = set()
    while count > want and heap:
        c, x, y, a = heapq.heappop(heap)
        if x in gone or y in gone or a != age[x]:
            continue
        shared = near(x) & near(y)
        both = at[x] & at[y]
        ok = len(shared) == len(both) and both
        if ok:
            for i in at[x] - both:
                t = F[i]
                m, k = nrm(t), nrm(tuple(y if z == x else z for z in t))
                l = (sum(z * z for z in m) * sum(z * z for z in k)) ** 0.5
                if sum(p * q for p, q in zip(m, k)) < 0.35 * l + 1e-14:
                    ok = False
                    break
        if not ok:
            # another way out for this point, if there is one
            opts = sorted((cost(x, z), z) for z in near(x))
            nxt = next(((k, z) for k, z in opts if k > c), None)
            if nxt:
                heapq.heappush(heap, (nxt[0], x, nxt[1], a))
            continue
        for i in both:
            for z in F[i]:
                at[z].discard(i)
            del F[i]
            count -= 1
        for i in list(at[x]):
            F[i] = tuple(y if z == x else z for z in F[i])
            at[y].add(i)
        at[x] = set()
        gone.add(x)
        for q in Q:
            q[y] = [p + r for p, r in zip(q[x], q[y])]
        for z in near(y) | {y}:
            age[z] += 1
            push(z)
    return np.array(list(F.values()))


def limb_at(p, a, b):
    d = b - a
    return ((p - a) @ d) / (d @ d)


def topology(want=12600):
    """The triangles, the same for everybody: worked out once, looking at both sexes."""
    path = f'{TMP}/bodies-{want}.pkl'
    if os.path.exists(path) and '--new' not in sys.argv:
        return pickle.load(open(path, 'rb'))
    vf, vm = (hands(shape(s), (30, 34, 20), (20, 12)) for s in 'fm')
    ok = visible(vf, Fq) | visible(vm, Fq)
    f = Fq[ok]
    print('seen', ok.sum(), 'of', len(ok))
    used, inv = np.unique(f, return_inverse=True)
    f = inv.reshape(f.shape)
    a, b = vf[used], vm[used]
    J = core.joints('f')
    eye, neck = mh.joint(vf, 'eye.L____head'), np.array(J['Neck'])
    care = np.ones(len(used))
    head = a[:, 1] > eye[1] - 0.13
    front = head & (a[:, 2] > eye[2] - 0.085)
    care[head] = 5
    care[front] = 26
    mouth = np.hypot(a[:, 0] / 1.25, a[:, 1] - (eye[1] - 0.066)) < 0.026
    care[front & mouth] = 60
    # behind the hairline nobody looks closely
    care[head & (a[:, 1] > eye[1] + 0.055)] = 3
    for s in ('Left', 'Right'):
        care[np.linalg.norm(a - J[f'{s}Palm'], axis=1) < 0.13] = 9
    care[a[:, 1] < J['LeftFoot'][1] + 0.005] = 0.1  # always in a shoe
    lock = np.zeros(len(used), bool)
    for x in (1, -1):
        lock |= (np.linalg.norm((a - eye * [x, 1, 1]) / [1.35, 1, 1.2], axis=1) < 0.0165) & (a[:, 2] > eye[2] - 0.012)
    W = core.weights()[used]
    t0 = time.time()
    tri = thin([a, b, (vf + (shape('f', 'strong') - shape('f')))[used]], mh.triangles(f), want, care, lock, W)
    print('triangles', len(tri), 'locked', lock.sum(), round(time.time() - t0), 's')
    tri = used[tri]
    pickle.dump(tri, open(path, 'wb'))
    return tri


def regions(v, tri, sex):
    """Which region each triangle belongs to."""
    J = {k: np.array(x) for k, x in core.joints(sex).items()}
    c = v[tri].mean(1)
    w = core.weights()[tri].mean(1)
    of = lambda *n: sum(w[:, core.BONES.index(k)] for k in n)
    out = np.full(len(tri), 'skin', dtype=object)
    eye = mh.joint(v, 'eye.L____head')
    head = of('Head', 'Neck') > 0.5
    y = c[:, 1]
    trunk = of('Hips', 'Spine') > 0.5
    pit = J['LeftArm'][1] - 0.045
    waist = (J['LeftArm'][1] + J['LeftUpLeg'][1]) / 2 + 0.03
    out[trunk & (y < pit)] = 'chest'
    out[trunk & (y < waist)] = 'belly'
    out[(y < J['LeftUpLeg'][1] + 0.06) & (y > 0.5) & (of('Hips', 'Spine', 'LeftUpLeg', 'RightUpLeg', 'LeftKnee', 'RightKnee') > 0.5)] = 'hips'
    for s in ('Left', 'Right'):
        A, E, H, U, K, T = (J[s + n] for n in ('Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot'))
        t = limb_at(c, U, K)
        leg = of(f'{s}UpLeg', f'{s}Knee', f'{s}Leg', f'{s}Foot') > 0.5
        out[leg & (t > 0.2) & (t < 0.76)] = 'thighs'
        k = limb_at(c, K, T)
        out[leg & (t >= 0.76)] = 'knees'
        out[leg & (t > 0.9) & (k > 0.17)] = 'shins'
        out[leg & (k > 0.94)] = 'skin'
        out[leg & (y < T[1] + 0.012)] = 'feet'
        t, k = limb_at(c, A, E), limb_at(c, E, H)
        arm = of(f'{s}Arm', f'{s}Elbow', f'{s}ForeArm', f'{s}Hand') > 0.5
        out[arm & (t > 0.32) & (t < 0.8)] = 'upperarms'
        out[arm & (t > 0.8)] = 'elbows'
        out[arm & (k > 0.6)] = 'skin'
        out[arm & (k > 0.14) & (k < 0.6) & (t > 0.8)] = 'forearms'
        out[of(f'{s}Hand') > 0.5] = 'hands'
        x = 1 if s == 'Left' else -1
        out[(out == 'skin') & (np.linalg.norm(c - A, axis=1) < 0.135) & (c[:, 0] * x > abs(A[0]) - 0.062)] = 'shoulders'
        out[(out == 'skin') & (np.linalg.norm(c - A, axis=1) < 0.16) & (c[:, 0] * x > abs(A[0]) - 0.088) & (y < A[1] + 0.03)] = 'shoulders'
        out[arm & (t > 0.32) & (t < 0.52)] = 'shoulders'
    h = c - eye * [0, 1, 1]
    front = head & (h[:, 1] > -0.14)
    out[front] = 'face'
    # what every head of hair covers: the crown and the back, never the brow, the temples or behind the ears
    out[head & (h[:, 1] > 0.02 + 0.62 * np.clip(h[:, 2] + 0.075, 0, 1) + 0.045 * (h[:, 2] > -0.075)) & (h[:, 2] < -0.02)] = 'scalp'
    return out


def paint_uv(v, sex):
    """Where the points of the skin find their paint, in metres of paint: across from the nose, up from the eyes; and the strips."""
    J = {k: np.array(x) for k, x in core.joints(sex).items()}
    eye = mh.joint(v, 'eye.L____head')
    th = np.arctan2(v[:, 0], v[:, 2] - (eye[2] - 0.085))
    u = np.clip(th * SOFT, -WIDE / 2, WIDE / 2)
    low = TOP - HIGH * 0.955  # an empty line, clear of the strips below
    y = np.clip(v[:, 1] - eye[1], low, TOP)
    neck = core.weights()[:, core.BONES.index('Neck')] + core.weights()[:, core.BONES.index('Spine')]
    y = np.maximum(low, y - 0.05 * step(0.12, 0.5, neck))  # a beard ends under the chin
    y = np.where(np.abs(th) > 2.3, low, y)
    uv = np.stack([u / WIDE + 0.5, (TOP - y) / HIGH * 0.75], 1)
    W = core.weights()
    of = lambda *n: sum(W[:, core.BONES.index(k)] for k in n)
    body = of('Head', 'Neck') < 0.5
    uv[body & (v[:, 1] > J['Hips'][1])] = (0.004, 0.716)
    for row, s in ((0, 'Left'), (0, 'Right')):
        U, K, T = (J[s + n] for n in ('UpLeg', 'Leg', 'Foot'))
        on = body & (of(f'{s}UpLeg', f'{s}Knee', f'{s}Leg', f'{s}Foot') + (v[:, 1] < J['Hips'][1]) * ((v[:, 0] > 0) == (s == 'Left')) > 0.5) & (v[:, 1] < J['Hips'][1])
        t, k = limb_at(v, U, K), limb_at(v, K, T)
        uv[on] = np.stack([np.where(k > 0, 0.5 + 0.46 * k, 0.5 * np.clip(t, 0, 1)).clip(0, 1), np.full(len(v), 0.79)], 1)[on]
    for row, s in ((0.87, 'Left'), (0.95, 'Right')):
        A, E, H = (J[s + n] for n in ('Arm', 'ForeArm', 'Hand'))
        on = body & (of(f'{s}Arm', f'{s}Elbow', f'{s}ForeArm', f'{s}Hand') > 0.02)
        t, k = limb_at(v, A, E), limb_at(v, E, H)
        uv[on] = np.stack([np.where(k > 0, 0.5 + 0.4 * k, 0.5 * np.clip(t, 0, 1)).clip(0, 1), np.full(len(v), row)], 1)[on]
    return uv


def lash(v, m=17):
    """The upper lids' edge as a brush stroke, for both eyes: the strongest line of the face. In metres."""
    p, q, _ = mh.pick(v * 10, HEAD_FACES)
    e = mh.joint(v, 'eye.L____head') * 10
    hi, lo = face.opening(p, q, e, 0.145)
    d = unit(hi[-1] - hi[-8])
    far = [hi[-1] + (d * [1, 0.35, 1] + np.array([0, 0.3 * x, -0.12])) * 0.062 * x for x in (0.5, 1)]
    L = face.spline(np.concatenate([hi[::6], hi[-1:], far]), m)
    t = np.linspace(0, 1, m)
    w = np.interp(t, [0, 0.12, 0.55, 0.84, 1], [0.5, 0.85, 1.3, 1.75, 0.05])
    out = unit(np.stack([(L[:, 0] - e[0]) * 1.5, np.full(m, 0.25), np.ones(m)], 1))
    a, f, n = face.ribbon(L + out * 0.03, np.array([0.25, 1.0, 0]), (w * 0.0235, w * 0.0105), out, 0.004)
    k = len(a)
    both = np.concatenate([a, a * [-1, 1, 1]]) / 10
    return both, np.concatenate([f, f[:, ::-1] + k]), np.concatenate([n, n * [-1, 1, 1]]), hi / 10, lo / 10


def jaw_line(v, sex, m=26):
    """The edge of the jaw as a stroke of ink on the skin, from under the ear to the chin, for both sides."""
    eye = mh.joint(v, 'eye.L____head')
    tri = topology()
    nk = core.weights()[:, core.BONES.index('Neck')]
    tri = tri[(nk[tri].max(1) < 0.6) & (v[tri][:, :, 1].min(1) > eye[1] - 0.15) & (v[tri][:, :, 1].max(1) < eye[1] - 0.01)]
    bary = np.array([(a, b, 1 - a - b) for a in np.linspace(0, 1, 6) for b in np.linspace(0, 1, 6) if a + b <= 1.0001])
    q = np.einsum('kj,njd->nkd', bary, v[tri]).reshape(-1, 3)
    nq = unit(np.einsum('kj,njd->nkd', bary, mh.relax(mh.normals(v, Fq), Fq, 4, 0.5)[tri]).reshape(-1, 3))
    tree = cKDTree(q)
    c = np.array([0, eye[1], eye[2] - 0.085])
    r = q - c
    th, R = np.degrees(np.arctan2(r[:, 0], r[:, 2])), np.hypot(r[:, 0], r[:, 2])
    a, h = (np.array(x, float) for x in core.JAW[sex])
    k = 1 - step(25, 85, a)
    h = core.shorter(h, sex) * k + h * (1 - k) - core.corner(sex, a)
    t = np.linspace(0, 1, m)
    A = 3 + t * (81 - 3)
    H = np.interp(A, a, h)
    # going down the cheek, the edge is where the skin first turns under: down, and near the ear backwards too
    Y = np.zeros(m)
    for i, (x, y) in enumerate(zip(A, H)):
        d = unit(np.array([0, -1, -0.8 * step(50, 80, x)]))
        n = np.where((np.abs(th - x) < 3) & (np.abs(r[:, 1] - y) < 0.022) & (nq @ d > 0.8))[0]
        Y[i] = np.percentile(r[n, 1], 96) if len(n) else np.nan
    ok = ~np.isnan(Y)
    H = np.polyval(np.polyfit(A[ok], Y[ok], 3), A) + eye[1] - 0.001  # a steady hand
    F = np.zeros(m)
    for i, (x, y) in enumerate(zip(A, H)):
        n = np.where((np.abs(th - x) < 3) & (np.abs(q[:, 1] - y) < 0.004))[0]
        F[i] = np.percentile(R[n], 97) if len(n) else np.nan
    ok = ~np.isnan(F)
    F = np.polyval(np.polyfit(A[ok], F[ok], 6), A)
    P = np.stack([np.sin(np.radians(A)) * F, H, np.cos(np.radians(A)) * F + c[2]], 1)
    for _ in range(3):  # back onto the skin
        P = q[tree.query(P)[1]]
        P[1:-1] = (P[:-2] + 2 * P[1:-1] + P[2:]) / 4
    P = P[::-1]
    out = unit(np.stack([np.sin(np.radians(A)), np.full(m, -0.7), np.cos(np.radians(A))], 1))[::-1]
    w = (0.15 + 0.85 * np.sin(np.pi * np.clip(0.06 + t * 0.86, 0, 1)) ** 0.8) * (0.9 if sex == 'f' else 1.15)
    w[-4:] *= [0.8, 0.6, 0.4, 0.1]
    w[:4] *= [0.1, 0.45, 0.7, 0.9]
    b, f, n = face.ribbon((P + out * 0.0006) * 10, np.array([0.0, 1.0, 0]), (w * 0.014, w * 0.012), out, 0.004)
    k = len(b)
    return np.concatenate([b, b * [-1, 1, 1]]) / 10, np.concatenate([f, f[:, ::-1] + k]), np.concatenate([n, n * [-1, 1, 1]])


# Where the drawing shows a muscle with one short stroke: bone, from (along, round), to (along, round). Round: 0 in front, 90 outside, 180 behind.
STROKES = [
    ('Arm', (0.17, 38), (0.43, 84)),  # the cap of the shoulder
    ('Arm', (0.52, 88), (0.84, 72)),  # between biceps and triceps
    ('ForeArm', (0.06, 30), (0.46, 62)),
    ('UpLeg', (0.60, 66), (0.90, 48)),
    ('UpLeg', (0.72, -58), (0.93, -36)),  # the drop beside the knee
    ('Leg', (0.12, 176), (0.36, 180)),  # the two halves of the calf
    ('Leg', (0.10, 104), (0.42, 124)),
]


def strokes(v, m=9):
    """Those lines on the skin of the body v, as ribbons: points, triangles, facing."""
    P, F, N, at = [], [], [], 0
    w, tri = core.weights(), topology()
    bary = np.array([(a, b, 1 - a - b) for a in np.linspace(0, 1, 5) for b in np.linspace(0, 1, 5) if a + b <= 1.0001])
    for S, d in (('Left', 'L'), ('Right', 'R')):
        for part, p, q in (('Arm', 'upperarm01', 'lowerarm01'), ('ForeArm', 'lowerarm01', 'wrist'), ('UpLeg', 'upperleg01', 'lowerleg01'), ('Leg', 'lowerleg01', 'foot')):
            A, B = mh.joint(v, f'{p}.{d}____head'), mh.joint(v, f'{q}.{d}____head')
            L = np.linalg.norm(B - A)
            u = (B - A) / L
            front = np.array([0, 0, 1.0]) - u[2] * u
            front /= np.linalg.norm(front)
            side = np.cross(u, front)
            side *= np.sign(side[0]) * (1 if S == 'Left' else -1)
            near = [core.BONES.index(S + b) for b in (part, 'Elbow' if 'Arm' in part else 'Knee') if S + b in core.BONES]
            t = tri[w[tri][:, :, near].sum(2).min(1) > 0.3]
            x = np.einsum('kj,njd->nkd', bary, v[t]).reshape(-1, 3) - A
            along, X, Y = x @ u / L, x @ front, x @ side
            ang, R = np.arctan2(Y, X), np.hypot(X, Y)
            for on, (t0, a0), (t1, a1) in STROKES:
                if on != part:
                    continue
                s_ = np.linspace(0, 1, m)
                T, G = t0 + (t1 - t0) * s_, np.radians(a0 + (a1 - a0) * s_ ** 0.8)
                r = []
                for tt, g in zip(T, G):
                    k = np.exp(-(((along - tt) * L / 0.006) ** 2) - ((np.angle(np.exp(1j * (ang - g))) * R / 0.006) ** 2))
                    r.append((k * R).sum() / max(k.sum(), 1e-9))
                out = np.cos(G)[:, None] * front + np.sin(G)[:, None] * side
                line = A + (T * L)[:, None] * u + out * (np.array(r) + 0.0009)[:, None]
                wide = 0.011 * np.sin(np.pi * np.clip(0.03 + s_ * 0.94, 0, 1)) ** 0.7
                across = unit(np.cross(out, np.gradient(line, axis=0)))
                b, f, n = face.ribbon(line * 10, across, (wide, wide), out, 0.003)
                P.append(b / 10), F.append(f + at), N.append(n)
                at += len(b)
    return np.concatenate(P), np.concatenate(F), np.concatenate(N)


def ball(r, m=6, k=18):
    a, b = np.meshgrid(np.linspace(0, 1, m) ** 0.8 * np.pi * 0.42, np.linspace(0, 2 * np.pi, k, endpoint=False), indexing='ij')
    n = np.stack([np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)], -1).reshape(-1, 3)[k - 1:]
    n[0] = [0, 0, 1]
    f = [[0, 1 + b, 1 + (b + 1) % k] for b in range(k)]
    for i in range(m - 2):
        for b in range(k):
            p, q = 1 + i * k + b, 1 + i * k + (b + 1) % k
            f += [[p, p + k, q], [q, p + k, q + k]]
    return n * r, np.array(f), n


def marks(v, sex, uv, eyes):
    """Where the drawn parts of the face go, on the paint, in metres: across from the nose, up from the eyes."""
    d = v * 10
    f = HEAD_FACES
    up = np.linalg.norm(mh.target('mouth/mouth-upperlip-volume-incr'), axis=1)
    lo = np.linalg.norm(mh.target('mouth/mouth-lowerlip-volume-incr'), axis=1)
    at = np.stack([(uv[:, 0] - 0.5) * WIDE, TOP - uv[:, 1] / 0.75 * HIGH], 1)
    p, q, a, b, t, _ = mh.pick(d, f, np.minimum(1, up / up.max() * 2.4), np.minimum(1, lo / lo.max() * 2.4), at)
    for _ in range(2):
        p, q, a, b, t = mh.finer(p, q, a, b, t)
    n = mh.normals(p, q)
    a, b = mh.relax(np.stack([a, b], 1), q, 5, 0.5).T
    face_ = p[:, 2] > ey_z(eyes) - 0.6
    pf, tf, tree = p[face_], t[face_], cKDTree(p[face_][:, :2])

    def one(x):  # what is seen at x, y from the front
        for r_ in (0.025, 0.04, 0.08):
            i = np.array(tree.query_ball_point(x[:2], r_), int)
            if len(i) > 3:
                break
        i = i[pf[i, 2] > pf[i, 2].max() - 0.07]
        w = 1 / (np.linalg.norm(pf[i, :2] - x[:2], axis=1) + 0.004) ** 2
        z = (pf[i, 2] * w).sum() / w.sum()  # the paint follows from the place itself
        return [np.arctan2(x[0], z - (eyes[2] * 10 - 0.85)) * SOFT, x[1] / 10 - eyes[1]]
    r = lambda P: [[round(float(x), 5) for x in one(y)] for y in np.asarray(P, float)]
    ey, ex = eyes[1] * 10, eyes[0] * 10
    out = {}
    print('mouth', [[round(float(np.abs(p[(k > t_) & (p[:, 2] > 1), 0]).max()), 3) for t_ in (0.05, 0.12, 0.3, 0.5)] for k in (a, b)])
    wide = np.abs(p[(b > 0.12) & (p[:, 2] > 1), 0]).max()
    pts = []
    for x in np.linspace(-1, 1, 25) * wide * 0.96:
        near = np.abs(p[:, 0] - x) < 0.022
        A, B = near & (a > 0.1) & (n[:, 2] > -0.2), near & (b > 0.1) & (n[:, 2] > -0.2)
        if A.any() and B.any():
            pts.append([x, (p[A, 1].min() + p[B, 1].max()) / 2])
    pts = np.array(pts)
    seam = np.polyfit(pts[:, 0], pts[:, 1], 4)
    mid = np.abs(p[:, 0]) < 0.12
    top, low = p[mid & (a > 0.5), 1].max() - np.polyval(seam, 0), np.polyval(seam, 0) - p[mid & (b > 0.5), 1].min()
    x = np.linspace(-1, 1, 21)
    s = np.polyval(seam, np.clip(x * wide, pts[0, 0], pts[-1, 0]))
    bow = np.maximum(1 - np.abs(x) ** 1.7, 0) ** 0.85 * (1 - 0.16 * np.exp(-((x / 0.16) ** 2)))
    full = np.maximum(1 - np.abs(x) ** 2.3, 0) ** 0.8
    line = lambda y: r(np.stack([x * wide, y], 1))
    out['seam'], out['lipTop'], out['lipLow'] = line(s), line(s + top * 0.92 * bow), line(s - low * 0.95 * full)
    tip = p[np.argmax(np.where(np.abs(p[:, 0]) < 0.1, p[:, 2], -9))]
    out['tip'] = r([tip])[0]
    hollow = np.clip(((mh.relax(p, q, 5, 0.6) - p) * n).sum(1) / 0.02, 0, 1)
    m = (p[:, 0] > 0.03) & (p[:, 0] < 0.17) & (p[:, 1] < tip[1] + 0.02) & (p[:, 1] > tip[1] - 0.17) & (p[:, 2] > tip[2] - 0.32) & (n[:, 1] < 0.2)
    m &= hollow >= max(1e-6, np.percentile(hollow[m], 80))
    h = p[m]
    x0, x1 = np.percentile(h[:, 0], (15, 90))
    yy = h[:, 1].mean()
    flat = [[x0, yy], [(x0 + x1) / 2, yy + 0.012], [x1, yy + 0.002]]
    out['nostril'] = r(flat)
    out['wing'] = r([[x1 + 0.05, yy + 0.06]])[0]
    return out, r


def ey_z(eyes):
    return eyes[2] * 10


def limb_ring(v, tri, c, d, k=20):
    """How thick the body is round c, looking along d: k points on the skin."""
    p = v[tri]
    s = (p - c) @ d
    A = unit(np.cross(d, [0, 0, 1.0]))
    B = np.cross(d, A)
    cut = []
    for i in range(3):
        j = (i + 1) % 3
        m = (s[:, i] < 0) != (s[:, j] < 0)
        t = s[m, i] / (s[m, i] - s[m, j])
        cut.append(p[m, i] + (p[m, j] - p[m, i]) * t[:, None])
    cut = np.concatenate(cut) - c
    cut = cut[np.linalg.norm(cut, axis=1) < 0.06]
    th, r = np.arctan2(cut @ B, cut @ A), np.linalg.norm(cut, axis=1)
    o = np.argsort(th)
    a = np.linspace(-np.pi, np.pi, k, endpoint=False)
    R = np.interp(a, np.r_[th[o] - 2 * np.pi, th[o], th[o] + 2 * np.pi], np.tile(r[o], 3))
    R = (np.roll(R, 1) + 2 * R + np.roll(R, -1)) / 4
    return R, A[None] * np.cos(a)[:, None] + B[None] * np.sin(a)[:, None]


def worn(v, tri, sex):
    """Wristbands and bangles, fitted to this arm."""
    J = {k: np.array(x) for k, x in core.joints(sex).items()}
    out = {}
    for s, S in (('L', 'Left'), ('R', 'Right')):
        E, H = J[S + 'ForeArm'], J[S + 'Hand']
        d = unit(H - E)

        def tube(rows, k=20):
            P = []
            for along, off in rows:
                R, D = limb_ring(v, tri, H - d * along, d, k)
                P.append(H - d * along + D * (R + off)[:, None])
            p, f = np.concatenate(P), mh.triangles(face.grid(len(rows), k))
            n = mh.normals(p, f)
            if (n * (p - np.repeat([H - d * a for a, _ in rows], k, 0))).sum() < 0:
                f, n = f[:, ::-1], -n
            return p, f, n
        out['cuff' + s] = [tube([(0.022, 0.0005), (0.024, 0.0045), (0.034, 0.006), (0.055, 0.0063), (0.074, 0.006), (0.084, 0.0045), (0.086, 0.0005)])]
        rings = []
        for i, a in enumerate((0.02, 0.031, 0.042)):
            t = np.linspace(0, 2 * np.pi, 6)
            rings.append(tube([(a + 0.0028 * np.cos(x), 0.0055 + 0.0028 * np.sin(x)) for x in t], 22))
        out['bangle' + s] = rings
    return out


def build(sex):
    global HEAD_FACES
    t0 = time.time()
    tri = topology()
    raw = shape(sex)
    eye = mh.joint(raw, 'eye.L____head')
    ok = Fq[raw[Fq][:, :, 1].min(1) > eye[1] - 0.14]
    HEAD_FACES = ok
    open_, fist = (30, 34, 20), (24, 66, 58)
    rest = hands(raw, open_, (20, 12))
    J = core.joints(sex)
    reg = regions(rest, tri, sex)
    order = ['skin', 'face', 'scalp', 'hands', 'shoulders', 'chest', 'belly', 'hips', 'thighs', 'knees', 'shins', 'feet', 'upperarms', 'elbows', 'forearms']
    used, inv = np.unique(tri, return_inverse=True)
    tri = inv.reshape(tri.shape)
    groups, F = {}, []
    at = 0
    for g in order:
        t = tri[reg == g]
        groups[g] = [at * 3, len(t) * 3]
        at += len(t)
        F.append(t)
    P = [rest[used]]
    # the light falls on calmer planes than the skin has, so the edge of the shade is one clean line
    n = mh.normals(rest, Fq)
    ear = np.clip((np.abs(rest[:, 0]) - (np.abs(rest[ok][:, :, 0]).max() - 0.02)) / 0.008, 0, 1) * (rest[:, 1] > eye[1] - 0.09)
    lips = np.clip(1 - np.hypot(rest[:, 0] / 0.032, (rest[:, 1] - (eye[1] - 0.066)) / 0.02), 0, 1) * (rest[:, 2] > eye[2])
    calm = mh.relax(n, Fq, 5, 0.6)
    calm += (mh.relax(calm, Fq, 24, 0.6) - calm) * np.clip(1.5 * lips, 0, 1)[:, None]  # the crease between the lips is drawn, not lit
    out_ = unit(np.stack([np.sign(rest[:, 0]) * 0.8, np.zeros(len(rest)), np.full(len(rest), 0.6)], 1))
    calm = unit(unit(calm) * (1 - 0.72 * ear)[:, None] + out_ * 0.72 * ear[:, None])  # ears are nearly flat to the light
    # a drawn face has hardly any light of its own: it is lit like one smooth mask, and nose, mouth and jaw are lines
    c = np.array([0, eye[1] - 0.02, eye[2] - 0.115])
    mask = unit((rest - c) / np.array([0.09, 0.17, 0.115]) ** 2)
    on = step(eye[2] - 0.085, eye[2] - 0.035, rest[:, 2]) * step(eye[1] - 0.118, eye[1] - 0.1, rest[:, 1]) * (1 - step(eye[1] + 0.05, eye[1] + 0.085, rest[:, 1]) * 0.3) * (1 - ear)
    calm = unit(calm * (1 - 0.9 * on)[:, None] + mask * (0.9 * on)[:, None])
    N = [calm[used]]
    uv = paint_uv(rest, sex)
    U = [uv[used]]
    W = [core.weights()[used]]
    head1 = np.eye(len(core.BONES))[core.BONES.index('Head')]
    base = {'slim': [], 'strong': []}
    bodies = {}
    for b in base:
        bodies[b] = shape(sex, b)
        base[b].append((bodies[b] - raw)[used])
    # lashes, and how they go along with every shape
    L, lf, ln, hi, lo = lash(raw)
    first = len(used)
    groups['lash'] = [at * 3, lf.size]
    at += len(lf)
    F.append(lf + first)
    P.append(L), N.append(ln), W.append(np.tile(head1, (len(L), 1))), U.append(np.zeros((len(L), 2)))
    for b in base:
        base[b].append(lash(bodies[b])[0] - L)
    # the jaw
    Jp, Jf, Jn = jaw_line(raw, sex)
    j0 = first + len(L)
    groups['lash'][1] += Jf.size
    at += len(Jf)
    F.append(Jf + j0), P.append(Jp), N.append(Jn), W.append(np.tile(head1, (len(Jp), 1))), U.append(np.zeros((len(Jp), 2)))
    near_ = cKDTree(rest[used]).query(Jp, k=4)[1]
    for b in base:
        base[b].append((bodies[b] - raw)[used][near_].mean(1))
    # eyes
    r = 0.0145
    ev, ef, en = ball(r)
    e2 = first + len(L) + len(Jp)
    groups['eyes'] = [at * 3, ef.size * 2]
    at += len(ef) * 2
    for x in (1, -1):
        F.append(ef + e2)
        e2 += len(ev)
        P.append(ev + eye * [x, 1, 1]), N.append(en), W.append(np.tile(head1, (len(ev), 1)))
        U.append(en[:, :2] * 0.5 + 0.5)
        for b in base:
            base[b].append(np.tile((mh.joint(bodies[b], 'eye.L____head') - eye) * [x, 1, 1], (len(ev), 1)))
    # wristbands and bangles
    count = e2
    for name, rings in worn(rest, Fq[:, [0, 1, 2]], sex).items():
        groups[name] = [at * 3, 0]
        for p, f, m in rings:
            F.append(f + count)
            count += len(p)
            at += len(f)
            groups[name][1] += f.size
            S = 'Left' if name[-1] == 'L' else 'Right'
            w = np.zeros((len(p), len(core.BONES)))
            w[:, core.BONES.index(S + 'ForeArm')] = 1
            P.append(p), N.append(m), W.append(w), U.append(np.zeros((len(p), 2)))
            for b in base:
                base[b].append(core.follow(sex, p, b))
    # strokes along the muscles
    Mp, Mf, Mn = strokes(raw)
    groups['lines'] = [at * 3, Mf.size]
    at += len(Mf)
    near = cKDTree(rest[used]).query(Mp, k=3)[1]
    F.append(Mf + count), P.append(Mp), N.append(Mn), W.append(core.weights()[used][near].mean(1)), U.append(np.zeros((len(Mp), 2)))
    count += len(Mp)
    for b in base:
        base[b].append(strokes(bodies[b])[0] - Mp)
    f = np.concatenate(F)
    p, nn, uu, w = np.concatenate(P), np.concatenate(N), np.concatenate(U), np.concatenate(W)
    si, sw = core.top4(w)
    arrays = {'p': core.short(p), 'n': np.round(nn * 127).astype('i1'), 'u': np.round(uu * 8191).astype('<i2'), 'si': si, 'sw': sw, 'f': f.astype('<u2')}
    for b in base:
        arrays[f'd.{b}'] = core.short(np.concatenate(base[b]))

    def sparse(name, d):
        i = np.where(np.abs(d).max(1) > 0.00012)[0]
        arrays[f'i.{name}'], arrays[f's.{name}'] = i.astype('<u2'), core.short(d[i])
    top = step(eye[1] + 0.045, eye[1] + 0.02, raw[:, 1])[:, None]  # the skull under the hair stays as it is
    keep_ear = 1 - 0.8 * step(0.055, 0.066, np.abs(raw[:, 0]))[:, None]
    for name, how in SHAPES.items():
        v = shape(sex, extra=how)
        d = (v - raw) * top
        if name[:3] == 'jaw':
            d *= keep_ear
        if name == 'mouth.half':
            d *= step(-0.006, 0.012, raw[:, 0])[:, None]
        full = np.zeros((len(p), 3))
        full[:first] = d[used]
        full[j0:j0 + len(Jp)] = d[used][near_].mean(1)
        if name in EYES:
            full[first:first + len(L)] = lash(raw + d)[0] - L
            for i, x in enumerate((1, -1)):
                s_ = first + len(L) + len(Jp) + i * len(ev)
                full[s_:s_ + len(ev)] = (mh.joint(v, 'eye.L____head') - eye) * [x, 1, 1]
        elif name[:3] == 'jaw':
            pass
        sparse(name, full)
    # the hand round the handle: fingers closed, thumb across them. The handle lies slantwise in it, as it does in life.
    grip = {}
    for s, x in (('L', 1), ('R', -1)):
        T, hold = fingers(raw * 10, s, fist, (0, 0, 1))
        v = mh.pose(raw, T)[0]
        full = np.zeros((len(p), 3))
        full[:first] = (v - rest)[used]
        sparse(f'fist.{s}', full)
        jt = lambda b, e='head': mh.joint(v, f'{b}.{s}____{e}')
        grip[s] = {k: [round(float(z), 5) for z in np.asarray(a)] for k, a in dict(at=hold['at'] / 10, along=hold['along'], palm=hold['palm'], tips=hold['tips'], wrist=jt('wrist')).items()}
    draw, r2 = marks(raw, sex, uv, eye)
    line = lambda q: r2(np.asarray(q) * 10)
    draw['hi'], draw['lo'] = line(hi[::4]), line(lo[::4])
    fold = hi[::4] + [0, 0.0045, 0]
    draw['fold'] = line(fold)
    draw['eye'] = line([eye])[0]

    lobe = rest[np.unique(ok)]
    k = np.abs(lobe[:, 0]) > np.abs(lobe[:, 0]).max() - 0.013
    lobe = lobe[k & (lobe[:, 0] > 0)]
    y = np.percentile(lobe[:, 1], 6)
    low = lobe[lobe[:, 1] < y + 0.004]
    at_ = {'eye': eye, 'lobe': [low[:, 0].max(), y + 0.003, low[:, 2].mean()], 'ear': [lobe[:, 0].max(), eye[1], lobe[:, 2].mean()],
           'top': rest[np.unique(ok)][:, 1].max(), 'chin': rest[HEAD_FACES][(np.abs(rest[HEAD_FACES][:, :, 0]) < 0.01)][:, 1].min()}
    at_ = {k: (np.round(x, 5).tolist()) for k, x in at_.items()}
    core.write(f'body-{sex}', {'sex': sex, 'joints': J, 'groups': groups, 'grip': grip, 'draw': draw, 'at': at_}, arrays)
    print(sex, len(p), 'points', {k: x[1] // 3 for k, x in groups.items()}, round(time.time() - t0), 's')


def plain(sex):
    """A tee, shorts, shoes and short hair out of the skin's own shape: worn only when the real ones cannot be fetched, so that nobody is ever without."""
    tri = topology()
    raw = shape(sex)
    v = hands(raw, (30, 34, 20), (20, 12))
    J = {k: np.array(x) for k, x in core.joints(sex).items()}
    W = core.weights()
    n = mh.relax(mh.normals(v, Fq), Fq, 8, 0.6)
    of = lambda *n_: sum(W[:, core.BONES.index(k)] for k in n_)
    eye = mh.joint(v, 'eye.L____head')
    y, arm = v[:, 1], np.zeros(len(v))
    leg = np.zeros(len(v))
    for s in ('Left', 'Right'):
        m = of(f'{s}Arm', f'{s}Elbow', f'{s}ForeArm', f'{s}Hand') > 0.5
        arm[m] = np.maximum(limb_at(v, J[s + 'Arm'], J[s + 'ForeArm']), 0.001)[m]
        m = of(f'{s}UpLeg', f'{s}Knee', f'{s}Leg', f'{s}Foot') > 0.5
        leg[m] = np.maximum(limb_at(v, J[s + 'UpLeg'], J[s + 'Leg']), 0.001)[m]
    waist = J['LeftUpLeg'][1] + 0.1
    hem = waist - 0.05
    h = v - eye * [0, 1, 1]
    line = J['Neck'][1] - 0.012 + 0.35 * np.clip(v[:, 2] * -1 - 0.02, 0, 0.1) - 0.3 * np.clip(v[:, 2], 0, 0.1)
    head = of('Head') > 0.5
    pieces = {
        'top': ((~head) & (y < line) & (y > hem) & (arm < 0.62) & (leg < 0.3), 0.013),
        'bottom': ((y < waist) & (leg < 0.62) & (arm == 0) & (of('Head', 'Neck') < 0.5), 0.011),
        'shoes': (y < J['LeftFoot'][1] + 0.025, 0.009),
        'hair': (head & (h[:, 1] > 0.052 - 0.75 * np.clip(-h[:, 2] - 0.045, 0, 0.09) - 0.45 * np.clip(-h[:, 2] - 0.12, 0, 0.2)), 0.011),
    }
    P, N, S, K, F, groups, base = [], [], [], [], [], {}, {'slim': [], 'strong': []}
    count = at = 0
    for i, (name, (on, out)) in enumerate(pieces.items()):
        t = tri[on[tri].all(1)]
        used, inv = np.unique(t, return_inverse=True)
        t = inv.reshape(t.shape)
        # out from the skin, back to it at the edge
        e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), axis=1)
        u, c = np.unique(e, axis=0, return_counts=True)
        rim = np.zeros(len(used), bool)
        rim[u[c == 1]] = True
        o = np.where(rim, out * 0.75, out)
        q = v[used] + n[used] * o[:, None]
        if name == 'shoes':
            q[:, 1] = np.maximum(q[:, 1], -0.004)
        P.append(q), N.append(unit(n[used])), S.append(W[used]), K.append(np.full(len(used), i, 'u1')), F.append(t + count)
        for b in base:
            base[b].append((shape(sex, b) - raw)[used])
        groups[name] = [at * 3, len(t) * 3]
        count += len(used)
        at += len(t)
    si, sw = core.top4(np.concatenate(S))
    arrays = {'p': core.short(np.concatenate(P)), 'n': np.round(np.concatenate(N) * 127).astype('i1'), 'si': si, 'sw': sw, 'k': np.concatenate(K), 'f': np.concatenate(F).astype('<u2')}
    for b in base:
        arrays[f'd.{b}'] = core.short(np.concatenate(base[b]))
    core.write(f'body-wear-{sex}', {'sex': sex, 'groups': groups, 'colours': list(pieces)}, arrays)
    print('plain', sex, {k: x[1] // 3 for k, x in groups.items()})


if __name__ == '__main__':
    todo = [a for a in sys.argv[1:] if a in ('f', 'm', 'wear')] or ['f', 'm', 'wear']
    for s in todo:
        if s == 'wear':
            plain('f'), plain('m')
        else:
            build(s)
