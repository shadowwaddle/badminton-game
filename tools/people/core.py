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
# A small frame: how thick limbs and trunk are, against MakeHuman's.
THIN = {'f': dict(Arm=0.8, ForeArm=0.86, UpLeg=0.82, Leg=0.87, trunk=0.86), 'm': dict(Arm=0.85, ForeArm=0.9, UpLeg=0.85, Leg=0.89, trunk=0.88)}
BULK = {'athletic': 1, 'slim': 0.925, 'strong': 1.08}
# An upright torso, by height above the floor: where the line of the back and of the front runs (z), and how much wider or narrower it gets.
TORSO = {'f': ((0.76, None, None, 1), (0.87, -0.068, 0.114, 0.97), (0.94, -0.072, 0.114, 0.96), (1.01, -0.063, 0.114, 0.95), (1.08, -0.053, 0.112, 0.94), (1.15, -0.053, 0.118, 0.95),
               (1.22, -0.06, 0.135, 0.98), (1.29, -0.068, 0.162, 1.01), (1.36, -0.074, None, 1.01), (1.44, None, None, 1)),
         'm': ((0.76, None, None, 1), (0.87, -0.068, 0.112, 0.97), (0.94, -0.075, 0.114, 0.96), (1.01, -0.067, 0.113, 0.95), (1.08, -0.062, 0.112, 0.95), (1.15, -0.067, 0.119, 0.98),
               (1.22, -0.078, 0.143, 1.03), (1.29, -0.09, 0.156, 1.05), (1.36, -0.091, 0.121, 1.04), (1.44, None, None, 1))}
# Handsome faces: long rather than wide, high cheekbones, a clean jaw, a free neck. Every choice of the player's is added to these.
FACE = {'f': {'eyes/eye-scale': 1.6, 'eyes/eye-height2': -0.25, 'eyes/eye-height1': -0.15, 'eyes/eye-corner2': 0.95, 'head/head-oval': 0.5, 'head/head-scale-horiz': -0.4, 'chin/chin-prominent': 0.05, 'chin/chin-height': -0.25, 'nose/nose-scale-horiz': -0.45, 'nose/nose-scale-vert': -0.25, 'nose/nose-scale-depth': -0.25, 'chin/chin-width': -0.3,
              'cheek/cheek-bones': 0.1, 'cheek/cheek-volume': 0.1, 'head/head-fat': -0.25, 'neck/neck-double': -0.6, 'neck/neck-scale-horiz': -0.35, 'mouth/mouth-scale-horiz': -0.15, 'mouth/mouth-scale-vert': -0.25},
        'm': {'eyes/eye-scale': 1.0, 'eyes/eye-height2': -0.3, 'eyes/eye-height1': -0.2, 'eyes/eye-corner2': 0.85, 'head/head-scale-horiz': -0.45, 'head/head-rectangular': 0.15, 'chin/chin-prominent': 0.05, 'chin/chin-height': -0.1, 'nose/nose-scale-horiz': -0.35, 'nose/nose-scale-depth': -0.15, 'chin/chin-width': -0.1,
              'cheek/cheek-bones': 0.2, 'cheek/cheek-volume': -0.25, 'head/head-fat': -0.4, 'neck/neck-double': -0.6, 'neck/neck-scale-horiz': -0.25, 'mouth/mouth-scale-vert': -0.35}}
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
    return (0.007 if sex == 'f' else 0.012) * np.exp(-(((th - 68) / 20) ** 2))


# The edge of the jaw before that: direction round the head in degrees, height above the eyes in metres
JAW = {'f': ((0, 14, 28, 40, 52, 64, 76, 86, 93), (-0.103, -0.0975, -0.087, -0.077, -0.066, -0.057, -0.048, -0.041, -0.03)),
       'm': ((0, 14, 28, 40, 52, 64, 76, 86, 93), (-0.112, -0.106, -0.096, -0.087, -0.075, -0.062, -0.050, -0.043, -0.03))}


def drawn(v, sex):
    """From a living face to a drawn one: the face runs down to a narrow chin in one line, and the head is a little slimmer. Clothes and hair follow by themselves."""
    eye = mh.joint(v, 'eye.L____head')
    x, y, z = (v - [0, eye[1], eye[2]]).T
    s = lambda a, b, t: (lambda u: u * u * (3 - 2 * u))(np.clip((t - a) / (b - a), 0, 1))
    chin = 0.112 if sex == 'f' else 0.122
    down = np.clip(-(y + 0.012) / (chin - 0.012), 0, 1)
    front = s(-0.115, -0.03, z)  # the corner of the jaw moves less than the chin
    neck = s(-chin - 0.03, -chin + 0.012, y)  # the neck stays
    a = (0.23 if sex == 'f' else 0.13) * down**0.9 * (0.45 + 0.55 * front) * neck * (abs(x) < 0.12)
    x2 = x * (1 - a)
    y2 = y - (0.004 if sex == 'f' else 0.004) * down**2 * front * neck * np.exp(-((x / 0.03) ** 2))
    y2 = y2 + (0.010 if sex == 'f' else 0.007) * s(0.012, 0.075, -y) * s(-0.1, -0.02, z) * neck * (abs(x) < 0.12)  # a shorter way from the eyes to the mouth
    th = np.degrees(np.arctan2(abs(x), z + 0.085))
    y2 = y2 - corner(sex, th) * s(0.010, 0.044, -y) * s(-0.12, -0.085, y) * (abs(x) < 0.12)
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
    w, move = weights(), 0
    for S, d in (('Left', 'L'), ('Right', 'R')):
        for bone, p, q, bend in (('Arm', 'upperarm01', 'lowerarm01', 'Elbow'), ('ForeArm', 'lowerarm01', 'wrist', 'Elbow'), ('UpLeg', 'upperleg01', 'lowerleg01', 'Knee'), ('Leg', 'lowerleg01', 'foot', 'Knee')):
            A, B = mh.joint(v, f'{p}.{d}____head'), mh.joint(v, f'{q}.{d}____head')
            u = (B - A) / np.linalg.norm(B - A)
            off = v - A - ((v - A) @ u)[:, None] * u
            k = w[:, BONES.index(S + bone)] + w[:, BONES.index(S + bend)] / 2
            move = move - off * ((1 - THIN[sex][bone] * BULK[build]) * k)[:, None]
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
