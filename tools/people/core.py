"""What everything about the new people is built on: two bodies (f, m), each with a slim and a strong version, the game's own bones, and one file format.

All shapes live in ONE space: the MakeHuman resting pose (arms half down, facing +z, their left at +x), in metres, feet at y 0, scaled so that neck and
ankle are as far apart as in the game (1.41 m). Clothes, hair and shoes are made on the base body and carried along to slim and strong by `follow`.
Run with MH_DATA=~/makehuman-data. The tailoring code of samples/people/make (body.py, face.py, hair.py) can be imported from here."""
import json, os, struct, sys
from functools import lru_cache
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.spatial import cKDTree

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../../samples/people/make'))
import mh  # noqa: E402

OUT = os.path.join(HERE, '../../public/people')
# The bones of src/player.js, in its order. Elbow and Knee sit half-way in the bend.
BONES = ['Hips', 'Spine', 'Neck', 'Head', 'Ponytail', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand', 'LeftUpLeg', 'LeftLeg', 'LeftFoot',
         'RightUpLeg', 'RightLeg', 'RightFoot', 'LeftElbow', 'RightElbow', 'LeftKnee', 'RightKnee']
JOINTS = {'Hips': 'root', 'Neck': 'neck01', 'Head': 'head'}
for S, s in (('Left', 'L'), ('Right', 'R')):
    JOINTS |= {f'{S}Arm': f'upperarm01.{s}', f'{S}ForeArm': f'lowerarm01.{s}', f'{S}Hand': f'wrist.{s}', f'{S}UpLeg': f'upperleg01.{s}', f'{S}Leg': f'lowerleg01.{s}', f'{S}Foot': f'foot.{s}'}
# Which of them moves the skin of each MakeHuman bone (the nearest parent listed here).
OWNER = {'root': 'Hips', 'spine05': 'Spine', 'neck01': 'Neck', 'head': 'Head'}
for S, s in (('Left', 'L'), ('Right', 'R')):
    OWNER |= {f'shoulder01.{s}': f'{S}Arm', f'lowerarm01.{s}': f'{S}ForeArm', f'wrist.{s}': f'{S}Hand', f'upperleg01.{s}': f'{S}UpLeg', f'lowerleg01.{s}': f'{S}Leg', f'foot.{s}': f'{S}Foot'}
SEX = {'f': 'female', 'm': 'male'}
# Athletes, all of them: lean, with muscle.
BUILD = {'athletic': dict(muscle=0.5, weight=-0.6), 'slim': dict(muscle=0, weight=-0.9), 'strong': dict(muscle=0.95, weight=-0.25)}
RACE = {'asian': 0.8, 'caucasian': 0.12, 'african': 0.08}
# A small frame with strong limbs: how thick limbs, joints and trunk are, against MakeHuman's.
THIN = {'f': dict(Arm=0.96, ForeArm=0.97, UpLeg=1.0, Leg=1.0, Elbow=0.93, Knee=1.0, trunk=0.88), 'm': dict(Arm=1.08, ForeArm=1.07, UpLeg=1.06, Leg=1.05, Elbow=0.98, Knee=1.03, trunk=0.93)}
BULK = {'athletic': 1, 'slim': 0.94, 'strong': 1.07}
# Muscles: bone, where along it and how long (0 to 1), which way they lie (forwards, outwards), how narrow, and how far they stand out, as a part of the limb.
MUSCLES = [
    ('Arm', 0.20, 0.22, (0.15, 1), 1.0, 0.16),  # the cap of the shoulder
    ('Arm', 0.58, 0.24, (1, 0.05), 1.4, 0.24),  # biceps
    ('Arm', 0.48, 0.27, (-1, 0.25), 1.3, 0.22),  # triceps
    ('ForeArm', 0.27, 0.26, (0.45, 1), 1.0, 0.20),
    ('ForeArm', 0.30, 0.26, (-0.2, -1), 1.0, 0.15),
    ('UpLeg', 0.50, 0.34, (0.9, 0.5), 1.1, 0.13),  # the long muscles in front and outside
    ('UpLeg', 0.80, 0.12, (0.9, -0.75), 2.0, 0.12),  # the drop beside the knee
    ('UpLeg', 0.52, 0.30, (-1, 0.1), 1.3, 0.11),  # hamstrings
    ('Leg', 0.35, 0.21, (-0.9, -0.5), 1.2, 0.20),  # the calf: the inner half lower, the outer higher
    ('Leg', 0.31, 0.20, (-0.8, 0.7), 1.2, 0.15),
    ('Leg', 0.38, 0.26, (0.7, 0.7), 1.6, 0.06),  # beside the shin
]
TONE = {'athletic': 1.15, 'slim': 0.9, 'strong': 1.45}
# An upright torso, by height above the floor: where the line of the back and of the front runs (z), and how much wider or narrower it gets.
TORSO = {'f': ((0.76, None, None, 1), (0.87, -0.068, 0.112, 1.05), (0.94, -0.072, 0.112, 1.05), (1.01, -0.063, 0.110, 1.0), (1.08, -0.053, 0.106, 0.95), (1.15, -0.055, 0.108, 0.95),
               (1.22, -0.064, 0.116, 0.98), (1.29, -0.074, 0.116, 1.02), (1.36, -0.080, 0.094, 1.03), (1.44, None, None, 1)),
         'm': ((0.76, None, None, 1), (0.87, -0.068, 0.110, 1.03), (0.94, -0.075, 0.112, 1.02), (1.01, -0.067, 0.110, 0.98), (1.08, -0.062, 0.108, 0.97), (1.15, -0.069, 0.112, 1.0),
               (1.22, -0.082, 0.126, 1.05), (1.29, -0.092, 0.131, 1.08), (1.36, -0.092, 0.112, 1.07), (1.44, None, None, 1))}
# A natural bust under a sports top, the same modest one for all: how far out, the middle (x, y), how wide, how far up and down.
BUST = dict(out=0.023, x=0.070, y=1.243, wide=0.046, up=0.046, down=0.030)
# Handsome faces of about twenty: large eyes, a small nose, a short way from the eyes to the chin, smooth cheeks, a clean jaw, a free neck. Every choice of the player's is added to these.
FACE = {'f': {'head/head-age': -0.5, 'eyes/eye-scale': 2.2, 'eyes/eye-height2': -0.1, 'eyes/eye-height1': -0.05, 'eyes/eye-corner2': 0.95, 'head/head-oval': 0.5, 'head/head-scale-horiz': -0.6, 'chin/chin-prominent': 0.25, 'chin/chin-height': -0.25, 'nose/nose-scale-horiz': -0.6, 'nose/nose-scale-vert': -0.35, 'nose/nose-scale-depth': -0.4, 'nose/nose-point-up': 0.15, 'chin/chin-width': -0.3,
              'cheek/cheek-bones': 0.15, 'cheek/cheek-volume': 0.05, 'mouth/mouth-angles-up': 0.2, 'mouth/mouth-trans-backward': 0.45, 'mouth/mouth-scale-depth': -0.3, 'cheek/cheek-inner': 0.3, 'head/head-fat': -0.25, 'neck/neck-double': -0.6, 'neck/neck-scale-horiz': -0.35, 'mouth/mouth-scale-horiz': -0.15, 'mouth/mouth-scale-vert': -0.25},
        'm': {'head/head-age': -0.5, 'eyes/eye-scale': 1.7, 'eyes/eye-height2': -0.15, 'eyes/eye-height1': -0.1, 'eyes/eye-corner2': 0.85, 'head/head-scale-horiz': -0.65, 'head/head-rectangular': 0.15, 'chin/chin-prominent': 0.3, 'chin/chin-height': -0.1, 'nose/nose-scale-horiz': -0.5, 'nose/nose-scale-vert': -0.2, 'nose/nose-scale-depth': -0.3, 'chin/chin-width': -0.1,
              'cheek/cheek-bones': 0.2, 'cheek/cheek-volume': -0.2, 'mouth/mouth-angles-up': 0.15, 'mouth/mouth-trans-backward': 0.45, 'mouth/mouth-scale-depth': -0.3, 'cheek/cheek-inner': 0.3, 'head/head-fat': -0.4, 'neck/neck-double': -0.6, 'neck/neck-scale-horiz': -0.25, 'mouth/mouth-scale-vert': -0.35}}
HEAD = {'f': dict(muscle=0, weight=-0.25), 'm': dict(muscle=0.1, weight=-0.4)}  # the same head on every build


def summed(sex, face):
    out = dict(FACE[sex])
    for k, x in dict(face).items():
        out[k] = out.get(k, 0) + x
    return out


def raw(sex, build='athletic', face=()):
    v = sized(sex, BUILD[build], face)
    h = sized(sex, HEAD[sex], face)
    neck = lambda p: mh.joint(p, 'neck01____head')
    t = np.clip((v[:, 1:2] - 1.45) / 0.1, 0, 1)
    return v + (h - neck(h) + neck(v) - v) * t * t * (3 - 2 * t) * (abs(v[:, :1]) < 0.2)


def corner(sex, th):
    """How much lower the jaw comes down below the ear than in life, by the direction round the head: that gives it a corner."""
    return (0.002 if sex == 'f' else 0.006) * np.exp(-(((th - 68) / 24) ** 2))


# The edge of the jaw before that: direction round the head in degrees, height above the eyes in metres
JAW = {'f': ((0, 14, 28, 40, 52, 64, 76, 86, 93), (-0.103, -0.0975, -0.087, -0.077, -0.066, -0.057, -0.048, -0.041, -0.03)),
       'm': ((0, 14, 28, 40, 52, 64, 76, 86, 93), (-0.112, -0.106, -0.096, -0.087, -0.075, -0.062, -0.050, -0.043, -0.03))}


SHORT = {'f': 0.075, 'm': 0.075}  # how much shorter than in life the face is below the eyes: that is what makes it young


def shorter(y, sex):
    return y * (1 - SHORT[sex] * np.clip(-(y + 0.01) / 0.05, 0, 1))


def drawn(v, sex):
    """From a living face to a drawn one: the face runs down to a narrow chin in one line, and the head is a little slimmer. Clothes and hair follow by themselves."""
    eye = mh.joint(v, 'eye.L____head')
    x, y, z = (v - [0, eye[1], eye[2]]).T
    s = lambda a, b, t: (lambda u: u * u * (3 - 2 * u))(np.clip((t - a) / (b - a), 0, 1))
    chin = 0.112 if sex == 'f' else 0.122
    down = np.clip(-(y + 0.012) / (chin - 0.012), 0, 1)
    front = s(-0.115, -0.03, z)  # the corner of the jaw moves less than the chin
    neck = s(-chin - 0.03, -chin + 0.012, y)  # the neck stays
    a = (0.34 if sex == 'f' else 0.25) * down**1.1 * (0.45 + 0.55 * front) * neck * (abs(x) < 0.12)
    x2 = x * (1 - a)
    y2 = y - (0.004 if sex == 'f' else 0.004) * down**2 * front * neck * np.exp(-((x / 0.03) ** 2))
    y2 = y2 + (0.010 if sex == 'f' else 0.007) * s(0.012, 0.075, -y) * s(-0.1, -0.02, z) * neck * (abs(x) < 0.12)  # a shorter way from the eyes to the mouth
    th = np.degrees(np.arctan2(abs(x), z + 0.085))
    y2 = y2 - corner(sex, th) * s(0.010, 0.044, -y) * s(-0.12, -0.085, y) * (abs(x) < 0.12)
    k = s(-0.15, 0.0, z) * (abs(x) < 0.12) * s(-0.19, -0.115, y)  # the neck takes up what the chin gives
    y2 = y2 + (shorter(y2, sex) - y2) * k
    return np.stack([x2, y2 + eye[1], z + eye[2]], 1)


def sized(sex, build, face):
    v = mh.shape(SEX[sex], RACE, ideal=0.45, face=summed(sex, face), **build)
    ankle = mh.joint(v, 'foot.L____head')[1]
    k = 1.41 / (mh.joint(v, 'neck01____head')[1] - ankle)
    low = v[np.unique(mh.group('body'))][:, 1].min()
    return drawn((v - [0, low, 0]) * k, sex)


@lru_cache(None)
def upright(sex):
    """How TORSO moves the points at a height: z becomes a z + b, x becomes c x."""
    p = raw(sex)[np.unique(mh.group('body'))]
    rows = []
    for y, back, front, wide in TORSO[sex]:
        s = p[(abs(p[:, 1] - y) < 0.014) & (abs(p[:, 0]) < 0.17), 2]
        b, f = s.min(), s.max()
        B, F = b if back is None else back, f if front is None else front
        a = (F - B) / (f - b)
        rows.append((y, a, B - a * b, wide))
    r = np.array(rows)
    return PchipInterpolator(r[:, 0], r[:, 1:])


@lru_cache(None)
def body(sex, build='athletic', face=()):
    """All MakeHuman points of this body in our space. face: more targets, as (('nose/nose-hump', 0.4), ...)."""
    v = raw(sex, build, face)
    x, y, z = v.T
    a, b, c = upright(sex)(np.clip(y, 0.76, 1.44)).T
    t = np.clip((0.25 - abs(x)) / 0.08, 0, 1)  # the arms stay as they are
    t = np.where((y > 0.76) & (y < 1.44), t * t * (3 - 2 * t), 0)
    c = c * THIN[sex]['trunk'] * BULK[build] ** 0.6
    v = np.stack([x * (1 + (c - 1) * t), y, (z + ((a - 1) * z + b) * t - 0.022) * (1 - 0.09 * t) + 0.022], 1)
    if sex == 'f':
        g, h = BUST, v[:, 1] - BUST['y']
        v[:, 2] += g['out'] * np.exp(-(((abs(v[:, 0]) - g['x']) / g['wide']) ** 2) - (h / np.where(h > 0, g['up'], g['down'])) ** 2) * np.clip((v[:, 2] - 0.02) / 0.05, 0, 1)
    w, move = weights(), 0
    for S, d in (('Left', 'L'), ('Right', 'R')):
        for bone, p, q, bend in (('Arm', 'upperarm01', 'lowerarm01', 'Elbow'), ('ForeArm', 'lowerarm01', 'wrist', 'Elbow'), ('UpLeg', 'upperleg01', 'lowerleg01', 'Knee'), ('Leg', 'lowerleg01', 'foot', 'Knee')):
            A, B = mh.joint(v, f'{p}.{d}____head'), mh.joint(v, f'{q}.{d}____head')
            u = (B - A) / np.linalg.norm(B - A)
            off = v - A - ((v - A) @ u)[:, None] * u
            k, joint = w[:, BONES.index(S + bone)], w[:, BONES.index(S + bend)] / 2
            grow = (THIN[sex][bone] * BULK[build] - 1) * k + (THIN[sex][bend] * BULK[build] ** 0.5 - 1) * joint
            along = ((v - A) @ u) / np.linalg.norm(B - A)
            way = off / np.maximum(np.linalg.norm(off, axis=1), 1e-6)[:, None]
            front = np.array([0, 0, 1.0]) - u[2] * u
            front /= np.linalg.norm(front)
            side = np.cross(u, front)
            side *= np.sign(side[0]) * (1 if S == 'Left' else -1)
            for on, at, size, (f, o), narrow, much in MUSCLES:
                if on == bone:
                    dir_ = (front * f + side * o) / np.hypot(f, o)
                    grow = grow + much * TONE[build] * (0.82 if sex == 'f' else 1) * np.exp(-(((along - at) / size) ** 2)) * np.maximum(way @ dir_, 0) ** narrow * (k + joint)
            move = move + off * grow[:, None]
    return v + move


def joints(sex, build='athletic'):
    """Where the bones begin, by the game's names. `Toe` and `Palm` say which way feet and hands point."""
    v = body(sex, build)
    at = {k: mh.joint(v, f'{b}____head') for k, b in JOINTS.items()}
    for S, s in (('Left', 'L'), ('Right', 'R')):
        at[f'{S}Toe'], at[f'{S}Palm'] = mh.joint(v, f'toe2-1.{s}____head'), mh.joint(v, f'finger3-1.{s}____head')
    return {k: [round(float(x), 5) for x in p] for k, p in at.items()}


@lru_cache(None)
def weights():
    """For every MakeHuman point, how much each of BONES moves it."""
    def owner(b):
        while b not in OWNER:
            b = mh.PARENT[b]
        return OWNER[b]
    to = np.array([BONES.index(owner(b)) for b in mh.BONES])
    w = np.zeros((len(mh.BASE), len(BONES)))
    np.add.at(w.T, to, mh.weight_matrix().T)
    for S in ('Left', 'Right'):  # where two bones share the skin of a bend, the half-way bone takes over
        for a, b, mid in ((f'{S}Arm', f'{S}ForeArm', f'{S}Elbow'), (f'{S}UpLeg', f'{S}Leg', f'{S}Knee')):
            i, j, m = BONES.index(a), BONES.index(b), BONES.index(mid)
            both = np.minimum(w[:, i], w[:, j])
            w[:, i], w[:, j], w[:, m] = w[:, i] - both, w[:, j] - both, 2 * both
    return w


SKIN = np.unique(mh.group('body'))


def near(sex, p, k=8):
    """The skin points nearest to p on the athletic body, and their shares."""
    d, i = cKDTree(body(sex)[SKIN]).query(p, k=k)
    w = 1 / (d + 2e-3) ** 2
    return SKIN[i], w / w.sum(1, keepdims=True)


def borrow(sex, p, k=8):
    """Bone weights for points of clothes, hair or shoes, taken from the skin beside them."""
    i, w = near(sex, p, k)
    return np.einsum('ij,ijk->ik', w, weights()[i])


def follow(sex, p, build, k=16):
    """How far those points move when the body under them becomes slim or strong."""
    i, w = near(sex, p, k)
    return np.einsum('ij,ijk->ik', w, (body(sex, build) - body(sex))[i])


def top4(w):
    i = np.argsort(-w, 1)[:, :4]
    x = np.take_along_axis(w, i, 1)
    x = np.round(x / x.sum(1, keepdims=True) * 255)
    x[:, 0] += 255 - x.sum(1)
    return i.astype('u1'), x.astype('u1')


def short(p, scale=1e-4):
    """Metres as whole tenths of a millimetre."""
    return np.round(np.asarray(p) / scale).astype('<i2')


def write(name, meta, arrays):
    """public/people/<name>.bin: length of the header, the header (JSON), then every array on a 4-byte boundary. src/people/file.js reads it."""
    head, blobs, at = {}, [], 0
    for k, a in arrays.items():
        a = np.ascontiguousarray(a)
        t = {'i2': 'Int16', 'u2': 'Uint16', 'i1': 'Int8', 'u1': 'Uint8', 'u4': 'Uint32', 'f4': 'Float32'}[a.dtype.str[1:]]
        b = a.tobytes()
        b += bytes(-len(b) % 4)
        head[k] = [t, at, int(a.size)]
        blobs.append(b)
        at += len(b)
    h = json.dumps({**meta, 'arrays': head}, separators=(',', ':')).encode()
    h += b' ' * (-len(h) % 4)
    os.makedirs(os.path.dirname(f'{OUT}/{name}.bin'), exist_ok=True)
    with open(f'{OUT}/{name}.bin', 'wb') as f:
        f.write(struct.pack('<I', len(h)) + h + b''.join(blobs))
    print(name, round((4 + len(h) + at) / 1024), 'KB')
