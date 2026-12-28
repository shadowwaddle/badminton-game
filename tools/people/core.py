"""What everything about the new people is built on: two bodies (f, m), each with a slim and a strong version, the game's own bones, and one file format.

All shapes live in ONE space: the MakeHuman resting pose (arms half down, facing +z, their left at +x), in metres, feet at y 0, scaled so that neck and
ankle are as far apart as in the game (1.41 m). Clothes, hair and shoes are made on the base body and carried along to slim and strong by `follow`.
Run with MH_DATA=~/makehuman-data. The tailoring code of samples/people/make (body.py, face.py, hair.py) can be imported from here."""
import json, os, struct, sys
from functools import lru_cache
import numpy as np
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
BUILD = {'athletic': dict(muscle=0.2, weight=-0.1), 'slim': dict(muscle=-0.35, weight=-0.65), 'strong': dict(muscle=0.95, weight=0.5)}
FACE = {'f': {'eyes/eye-scale': 0.6, 'head/head-oval': 0.3, 'nose/nose-scale-horiz': -0.2}, 'm': {'eyes/eye-scale': 0.4, 'chin/chin-width': -0.1}}


@lru_cache(None)
def body(sex, build='athletic', face=()):
    """All MakeHuman points of this body in our space. face: more targets, as (('nose/nose-hump', 0.4), ...)."""
    v = mh.shape(SEX[sex], {'caucasian': 0.4, 'asian': 0.3, 'african': 0.3}, ideal=0.45, face={**FACE[sex], **dict(face)}, **BUILD[build])
    ankle = mh.joint(v, 'foot.L____head')[1]
    k = 1.41 / (mh.joint(v, 'neck01____head')[1] - ankle)
    low = v[np.unique(mh.group('body'))][:, 1].min()
    return (v - [0, low, 0]) * k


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
