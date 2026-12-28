# Who is in the sample, and how they are put together. python3 people.py [names]; each is kept in $OUT until all are written.
import json, os, pickle, sys, time
import numpy as np
from scipy.spatial import cKDTree
import mh, face, hair, body, store
from face import hexed, part
from hair import unit

HERE = os.path.dirname(os.path.abspath(__file__))
J = mh.joint


def relaxed(l=(40, 0), r=(-40, 0), elbow=(2, 6), out=(0, 0)):
    """Arms hanging: turned down at the shoulder, a little bent."""
    return {
        'clavicle.L': [('z', -9)], 'clavicle.R': [('z', 9)],
        'upperarm01.L': [('z', 6 - l[0]), ('x', l[1]), ('y', out[0])], 'upperarm01.R': [('z', -6 - r[0]), ('x', r[1]), ('y', out[1])],
        'lowerarm01.L': [('e', elbow[0])], 'lowerarm01.R': [('e', elbow[1])],
        'lowerarm02.L': [('t', 38)], 'wrist.L': [('t', 30)], 'lowerarm02.R': [('t', -38 if elbow[1] < 40 else 0)], 'wrist.R': [('t', -30 if elbow[1] < 40 else 0)],
    }  # prettier-ignore


CAST = {
    'you': dict(
        title='You', sex='female', lean=4, race={'asian': 0.75, 'caucasian': 0.25}, muscle=0.12, weight=-0.12, height=0.03, ideal=0.45,
        face={'eyes/eye-scale': 0.75, 'nose/nose-scale-horiz': -0.25, 'nose/nose-hump': -0.2, 'chin/chin-width': -0.25, 'cheek/cheek-bones': 0.2, 'mouth/mouth-scale-horiz': -0.12, 'head/head-oval': 0.35, 'eyes/eye-corner2': 0.3},
        look=dict(skin=0xEFC4A0, lip=0xC06A5C, eyes=0x5A3A22, hair=0x1D1517, tips=0x2E2226, lips=0.62, blush=0.3, volume=0.05, long=2.3, band=0xB4553A, loose=1.0, smile=0.03,
                  brow={'line': [(-0.19, 0.125), (-0.05, 0.17), (0.12, 0.185), (0.26, 0.125)], 'wide': 0.027}),
        hair='pony', top=dict(kind='tee', colour=0x2F5C96, raglan=0xF1EADB, sweep=[(0, 0.52, 0x7CC0C6), (-0.5, 0.16, 0xF1EADB)], trim=0x2F5C96, ease=0.3, hem=-0.6), low=dict(kind='shorts', colour=0x1E2A44, trim=0x7CC0C6, long=0.42, ease=0.3),
        shoes=dict(main=0xF1EADB, sole=0xFBF8F0, extra=0x2F5C96), sock=0xF4F1E8, socks=0.5, wrist=0xF4F1E8,
        racket=dict(grip=0x23242C, a=0x34558A, b=0xE6DCC6),
        pose={**relaxed(l=(26, 16), r=(-34, 6), elbow=(6, 126)),
              'spine03': [('z', 2.5)], 'spine05': [('z', -3)], 'upperleg01.L': [('z', -5), ('y', 12)], 'upperleg01.R': [('z', -1), ('y', -8)], 'lowerleg01.L': [('x', 7)],
              'neck01': [('y', 8), ('z', -2)], 'head': [('y', 10), ('z', -4), ('x', 1)]}, mood={'mouth-corner-puller': 0.35, 'nose/nose-point-up': 0.3}, gaze=(-8, 0), curl=(76, 88, 52), roll=70),
    'nico': dict(
        title='Nico', head=1.02, sex='male', lean=-4.5, race={'caucasian': 0.85, 'asian': 0.15}, muscle=-0.05, weight=-0.35, height=0.18, ideal=0.5,
        face={'eyes/eye-scale': 0.45, 'chin/chin-width': -0.35, 'chin/chin-jaw-drop': -0.4, 'cheek/cheek-bones': 0.7, 'cheek/cheek-volume': -0.6, 'nose/nose-scale-horiz': -0.35, 'nose/nose-hump': 0.05, 'head/head-fat': -0.5, 'mouth/mouth-scale-horiz': -0.15, 'eyes/eye-height2': -0.35, 'eyebrows/eyebrows-trans': -0.3},
        look=dict(skin=0xEDC3A4, lip=0xA85F56, eyes=0x5D7F86, hair=0x4C1621, tips=0x7A2230, lips=0.4, blush=0.2, lash=0.012, wing=0.012, tired=0.24, volume=0.2, part=1, browc=0x2C0E14, smile=-0.012,
                  brow={'line': [(-0.2, 0.09), (-0.05, 0.135), (0.13, 0.17), (0.28, 0.12)], 'wide': 0.036}),
        hair='messy', top=dict(kind='tee', colour=0x23252E, raglan=0xA22E36, sweep=[(-0.1, 0.14, 0xA22E36), (-0.42, 0.14, 0xA22E36), (-0.74, 0.14, 0xA22E36)], trim=0x23252E, ease=0.26, hem=-0.7), low=dict(kind='shorts', colour=0x23252E, trim=0xA22E36, long=0.62, ease=0.3),
        shoes=dict(main=0x24252D, sole=0xEDE8DC, extra=0x9C2C33), sock=0x23252E, socks=0.58, wrist=0xA22E36,
        racket=dict(grip=0x8E2530, a=0x9C2C33, b=0x1C1D24),
        pose={**relaxed(l=(35, 16), r=(-36, 10), elbow=(8, 4)), 'spine03': [('z', -2)], 'spine01': [('x', 4)], 'upperleg01.L': [('z', -2), ('y', 8)], 'upperleg01.R': [('z', 6), ('y', -14)], 'lowerleg01.R': [('x', 6)],
              'neck01': [('y', -10), ('x', 3)], 'head': [('y', -14), ('x', 4), ('z', 3)]}, tilt=56, mood={'nose/nose-point-up': 0.35, 'nose/nose-scale-depth-decr': 0.35, 'mouth-compression': 0.15}, gaze=(16, -2), curl=(76, 88, 52), roll=20),
    'sam': dict(
        title='A rival', head=0.99, sex='male', lean=2.5, race={'african': 1}, muscle=0.75, weight=0.42, height=-0.05, ideal=0.2,
        face={'eyes/eye-scale': 0.4, 'chin/chin-width': 0.35, 'head/head-square': 0.4, 'mouth/mouth-scale-horiz': 0.1, 'cheek/cheek-bones': 0.3},
        look=dict(skin=0x6E4735, lip=0x9A5348, eyes=0x3A2318, hair=0x14100F, lips=0.5, blush=0.16, warm=0x9C3A24, lash=0.013, wing=0.01, smile=0.045,
                  brow={'line': [(-0.2, 0.12), (-0.05, 0.16), (0.13, 0.185), (0.28, 0.12)], 'wide': 0.036}),
        hair='cropped', top=dict(kind='tee', colour=0xBF8636, side=0x27433F, trim=0x27433F, sweep=[(0.05, 0.6, 0xF1EADB), (0.05, 0.3, 0x27433F)], ease=0.28, hem=-0.6), low=dict(kind='shorts', colour=0x27433F, trim=0xBF8636, long=0.62, ease=0.28),
        shoes=dict(main=0xE9E3D4, sole=0xF7F3E8, extra=0xBF8636), sock=0xF1ECDF, socks=0.55, wrist=0x27433F,
        racket=dict(grip=0xE8E2D2, a=0xBF8636, b=0x27433F),
        pose={**relaxed(l=(33, 16), r=(-33, 10), elbow=(6, 10)), 'upperleg01.L': [('z', -5), ('y', 14)], 'upperleg01.R': [('z', 5), ('y', -14)], 'neck01': [('y', 5)], 'head': [('y', 8), ('z', 4)]}, tilt=56, mood={'mouth-corner-puller': 0.7}, gaze=(-6, 0), curl=(76, 88, 52), roll=60),
    'priya': dict(
        title='Priya', sex='female', lean=-4, race={'caucasian': 0.55, 'african': 0.2, 'asian': 0.25}, muscle=0.45, weight=-0.1, height=0.1, ideal=0.55,
        face={'eyes/eye-scale': 0.8, 'nose/nose-scale-horiz': -0.1, 'nose/nose-hump': 0.25, 'cheek/cheek-bones': 0.5, 'chin/chin-width': -0.15, 'head/head-oval': 0.3, 'mouth/mouth-scale-horiz': 0.0},
        look=dict(skin=0xA9795A, lip=0xA2504A, eyes=0x3B2417, hair=0x17100F, tips=0x2A1A16, lips=0.62, blush=0.2, warm=0xB04A30, lash=0.024, wing=0.05, volume=0.08, long=4.2, band=0xC99A45, loose=0.7, smile=0.02,
                  brow={'line': [(-0.2, 0.115), (-0.05, 0.17), (0.13, 0.2), (0.28, 0.12)], 'wide': 0.032}),
        hair='braid', top=dict(kind='tee', colour=0x6A3A62, raglan=0xD9A94F, sweep=[(-0.3, 0.2, 0xD9A94F)], trim=0x6A3A62, ease=0.24, hem=-0.55, arm=0.72), low=dict(kind='shorts', colour=0x231F2E, trim=0xD9A94F, long=0.44, ease=0.28),
        shoes=dict(main=0x5E3556, sole=0xF5F0E6, extra=0xC99A45), sock=0xF1ECDF, socks=0.5, wrist=0xD9A94F,
        racket=dict(grip=0x23242C, a=0xC99A45, b=0x5E3556),
        pose={**relaxed(l=(30, 16), r=(-28, 8), elbow=(6, 16)), 'spine03': [('z', -3)], 'spine05': [('z', 3)], 'upperleg01.L': [('z', 0), ('y', 8)], 'upperleg01.R': [('z', 6), ('y', -16)], 'lowerleg01.R': [('x', 8)],
              'neck01': [('y', -6)], 'head': [('y', -10), ('z', 2), ('x', -3)]}, tilt=62, mood={'mouth-corner-puller': 0.2, 'nose/nose-point-up': 0.25}, gaze=(8, 0), curl=(76, 88, 52), roll=40),
    'jo': dict(
        title='Jo', sex='female', lean=-3, race={'asian': 1}, muscle=-0.35, weight=0.6, height=-0.13, ideal=0.0,
        face={'eyes/eye-scale': 1.0, 'head/head-round': 0.6, 'head/head-fat': 0.3, 'nose/nose-scale-vert': -0.35, 'nose/nose-scale-horiz': -0.2, 'chin/chin-height': -0.3, 'cheek/cheek-volume': 0.5, 'mouth/mouth-scale-horiz': -0.1},
        look=dict(skin=0xF3CDB0, lip=0xCB7468, eyes=0x4A2E22, hair=0x2B1D2A, tips=0xA8455F, lips=0.55, blush=0.42, lash=0.019, wing=0.03, smile=0.05, glasses=0x2A2430,
                  brow={'line': [(-0.17, 0.15), (-0.04, 0.19), (0.12, 0.195), (0.25, 0.14)], 'wide': 0.022}),
        hair='bob', top=dict(kind='jacket', colour=0xC76A74, raglan=0xF3E4DC, trim=0xC76A74, ease=0.28, hem=-0.55), low=dict(kind='pants', colour=0x2A2A36, trim=0xF3E4DC, long=0.94, ease=0.15),
        shoes=dict(main=0xF1E9DE, sole=0xFBF7EE, extra=0xB9606C), sock=0xF3E4DC, socks=0.3, racket=None, phone=0x2A2A33,
        pose={**relaxed(l=(30, 14), r=(-22, -16), elbow=(8, 104)), 'upperleg01.L': [('z', -3), ('y', 4)], 'upperleg01.R': [('z', 1), ('y', -4)], 'neck01': [('z', 3)], 'head': [('z', 6), ('y', 6)]}, mood={'mouth-corner-puller': 0.5}, gaze=(-4, 2), curl=(38, 62, 30), roll=0),
    'mum': dict(
        title='Mum', sex='female', lean=4, race={'caucasian': 1}, muscle=0.05, weight=-0.02, height=0.02, ideal=0.25,
        face={'eyes/eye-scale': 0.4, 'head/head-age': 0.8, 'cheek/cheek-bones': 0.45, 'cheek/cheek-volume': -0.25, 'chin/chin-width': -0.1, 'nose/nose-scale-horiz': -0.15, 'mouth/mouth-scale-vert': -0.15},
        look=dict(skin=0xEABD9C, lip=0xA9645A, eyes=0x6B4A2A, hair=0x84401F, tips=0xA8592C, lips=0.5, blush=0.26, lash=0.014, wing=0.02, tired=0.36, volume=0.07, bun=0.34, band=0x3A3230, loose=1.05, smile=0.0,
                  brow={'line': [(-0.2, 0.135), (-0.05, 0.16), (0.12, 0.17), (0.26, 0.105)], 'wide': 0.022}, lines=0.8),
        hair='bun', top=dict(kind='jacket', colour=0x4A6354, side=0x2E4238, trim=0x2E4238, ease=0.24, hem=-0.75), low=dict(kind='pants', colour=0x2E4238, trim=0xE9DFCC, long=0.95, ease=0.14),
        shoes=dict(main=0xE9E3D4, sole=0xF5F0E6, extra=0x4A6354), sock=0xE9DFCC, socks=0.14, racket=None,
        pose={**relaxed(l=(32, 16), r=(-4, 30), elbow=(8, 104)), 'spine03': [('z', 2)], 'upperleg01.L': [('z', -5), ('y', 10)], 'upperleg01.R': [('z', -1), ('y', -6)], 'lowerleg01.L': [('x', 6)], 'neck01': [('x', 3), ('y', 6)], 'head': [('x', 3), ('y', 8), ('z', -2)]}, mood={'mouth-corner-puller': 0.25}, gaze=(-10, -3), curl=(30, 34, 20), roll=0),
    'coach': dict(
        title='Coach Okafor', sex='female', lean=0, race={'african': 1}, muscle=0.1, weight=0.95, height=0.0, ideal=-0.1, belly=0.16,
        face={'eyes/eye-scale': 0.35, 'head/head-age': 0.95, 'head/head-square': 0.25, 'cheek/cheek-bones': 0.5, 'cheek/cheek-volume': 0.2, 'chin/chin-width': 0.15, 'mouth/mouth-scale-horiz': 0.1},
        look=dict(skin=0x7A4E3A, lip=0x8E4C44, eyes=0x33211A, hair=0x8F8A84, lips=0.5, blush=0.18, warm=0x9C3A24, lash=0.012, wing=0.01, tired=0.36, high=0.13, browc=0x3B3431, smile=0.01,
                  brow={'line': [(-0.2, 0.115), (-0.05, 0.155), (0.12, 0.17), (0.27, 0.09)], 'wide': 0.026}),
        hair='cropped', top=dict(kind='jacket', colour=0x7C302B, side=0x24262E, trim=0x24262E, ease=0.24, hem=-0.6, wide=0.1), low=dict(kind='pants', colour=0x2B2E38, trim=0xE0D5BF, long=0.95, ease=0.16),
        shoes=dict(main=0xE0D5BF, sole=0xEFE7D6, extra=0x7C302B), sock=0x24262E, socks=0.14, racket=None,
        pose={**relaxed(l=(33, 14), r=(-33, 14), elbow=(8, 8)), 'upperleg01.L': [('z', -4), ('y', 12)], 'upperleg01.R': [('z', 4), ('y', -12)], 'neck01': [('y', -4)], 'head': [('x', 1), ('y', -8), ('z', -3)]}, mood={'mouth-corner-puller': 0.3}, gaze=(8, 0), curl=(40, 44, 26), roll=0),
    'rin': dict(
        title='Rin', head=0.98, sex='male', lean=3.5, race={'asian': 1}, muscle=-0.25, weight=-0.3, height=-0.02, ideal=0.5,
        face={'eyes/eye-scale': 0.7, 'head/head-oval': 0.5, 'chin/chin-width': -0.4, 'nose/nose-scale-horiz': -0.35, 'cheek/cheek-bones': 0.3, 'mouth/mouth-scale-horiz': -0.15, 'head/head-fat': -0.2},
        look=dict(skin=0xE9C09E, lip=0xB06A5C, eyes=0x3E2A1E, hair=0x1A1C22, tips=0x2F5A62, lips=0.45, blush=0.24, lash=0.017, wing=0.02, tired=0.22, part=-1, seed=7, long=1.08, browc=0x17171B, smile=0.015,
                  brow={'line': [(-0.19, 0.12), (-0.05, 0.155), (0.12, 0.17), (0.26, 0.115)], 'wide': 0.028}),
        hair='messy', top=dict(kind='tee', colour=0x2F666A, side=0xE9DFC8, sweep=[(0.1, 0.22, 0xE9DFC8)], trim=0xE9DFC8, ease=0.28, hem=-0.6), low=dict(kind='pants', colour=0x26333A, trim=0xE9DFC8, long=0.95, ease=0.15),
        shoes=dict(main=0xEFE8D8, sole=0xFBF8F0, extra=0x2F666A), sock=0xE9DFC8, socks=0.14, wrist=0xE9DFC8,
        racket=dict(grip=0xB4553A, a=0x35595C, b=0xD9CBB0),
        pose={**relaxed(l=(34, 14), r=(-34, 6), elbow=(8, 30)), 'spine03': [('z', 2)], 'upperleg01.L': [('z', -5), ('y', 10)], 'upperleg01.R': [('z', 2), ('y', -8)], 'lowerleg01.L': [('x', 6)], 'neck01': [('y', -4), ('x', 3)], 'head': [('y', -6), ('x', 4), ('z', 5)]},
        mood={'mouth-corner-puller': 0.45, 'nose/nose-point-up': 0.3}, gaze=(5, -1), curl=(76, 88, 52), roll=30, tilt=30),
}  # prettier-ignore


PACK = lambda h: float(max(h, 2))


def fields(v, g, over=None):
    """Where a piece of clothing begins and ends."""
    waist, crotch, neck, chest = J(v, 'spine04____head'), J(v, 'upperleg01.L____head'), J(v, 'neck01____head'), J(v, 'spine01____head')
    top = g['kind'] in ('tee', 'tank', 'sweater', 'jacket')
    if top:
        hem = crotch[1] + 0.2 + g['hem']
        out = [lambda p, w: p[:, 1] - hem]
        # the neck opening: a tilted plane, lower in front
        tilt = {'tank': 0.5, 'jacket': 0.18}.get(g['kind'], 0.3)
        high = {'tank': -0.24, 'jacket': 0.28}.get(g['kind'], 0.02)
        nrm = unit(np.array([0, 1, tilt]))
        round_ = {'tank': 0.86, 'jacket': 0.6}.get(g['kind'], 0.72) + g.get('wide', 0)
        out.append(lambda p, w: np.maximum(-((p - neck - [0, high, 0]) @ nrm), np.hypot(p[:, 0], (p[:, 2] - neck[2]) * 0.72) - round_))
        out.append(lambda p, w: neck[1] + (0.45 if g['kind'] != 'jacket' else 0.32) - p[:, 1])  # never up onto the head
        end = {'tee': 0.9, 'tank': -0.1, 'sweater': 1.9, 'jacket': 1.93}[g['kind']] if 'arm' not in g else g['arm']

        def arm(p, w):
            r = np.full(len(p), 9.0)
            for s in 'LR':
                x = 1 if s == 'L' else -1
                a, b, c = J(v, f'upperarm01.{s}____head'), J(v, f'lowerarm01.{s}____head'), J(v, f'wrist.{s}____head')
                t1 = ((p - a) @ (b - a)) / ((b - a) @ (b - a))
                t2 = ((p - b) @ (c - b)) / ((c - b) @ (c - b))
                t = np.where(t1 < 1, t1, 1 + np.maximum(t2, 0))
                L = np.linalg.norm(b - a)
                on = (p[:, 0] * x > a[0] * x - 0.25) & (body.arm_share(w) > 0.05)
                r = np.where(on, np.minimum(r, (end - t) * L), r)
            return r
        out.append(arm)
        return out
    knee, ankle = J(v, 'lowerleg01.L____head'), J(v, 'foot.L____head')
    hip = J(v, 'upperleg01.L____head')
    bottom = hip[1] - (hip[1] - ankle[1]) * g['long'] if g['long'] > 0.7 else hip[1] - (hip[1] - knee[1]) * (g['long'] + 0.12)
    wst = min(waist[1] - 0.25, crotch[1] + 0.2 + (over['hem'] if over else 0) + 0.39)  # no more waistband than the top needs
    return [lambda p, w: p[:, 1] - bottom, lambda p, w: np.where(body.arm_share(w) < 0.3, wst - p[:, 1], -1)]


def edge_of(q, m):
    fix = np.zeros(m)
    for l in body.rims(q):
        fix[l] = 0.8
    return fix


def folds(name, v, g, lo, hi):
    """Where this person's clothes crease: from the armpits, across the waist, at elbows, hips, knees and ankles."""
    rnd = np.random.default_rng(sum(map(ord, name + g['kind'])))
    k = g['kind']
    out = []
    u = lambda a, b: rnd.uniform(a, b)
    for s, sd in ((1, 'L'), (-1, 'R')):
        if k in ('tee', 'sweater', 'jacket', 'tank'):
            a = J(v, f'upperarm01.{sd}____head') + [-0.12 * s, -0.55, 0]
            hem = lo + 0.2 + g['hem']
            big = 1.35 if k in ('sweater', 'jacket') else 0.8 if k == 'tank' else 1.0
            for z in (1, -1):
                for i in range(3):  # out of the armpit, down and across
                    b = [s * u(0.1, 0.75), a[1] - u(0.5, 1.7), a[2] + z * u(1.0, 1.3)]
                    out.append((a + [0, -0.1 * i, z * 0.5], b, 0.085 * big, u(0.1, 0.15)))
                for i in range(3):  # up from the hem
                    x = s * u(0.25, 1.5)
                    zz = z * np.sqrt(max(0.1, 1.5 - x * x * 0.62))
                    out.append(([x, hem + 0.05, zz], [x * 0.75 + s * u(-0.1, 0.35), hem + u(0.7, 1.5), zz], 0.085 * big, u(0.11, 0.18)))
            if k != 'tank':
                el, sh, wr = J(v, f'lowerarm01.{sd}____head'), J(v, f'upperarm01.{sd}____head'), J(v, f'wrist.{sd}____head')
                along = unit(el - sh)
                for i in range(3):  # round the sleeve
                    c = sh + (el - sh) * u(0.35, 0.8)
                    ac = np.cross(along, unit(rnd.normal(size=3)))
                    out.append((c - ac * 0.5 + along * u(-0.2, 0.2), c + ac * 0.5 + along * u(-0.2, 0.2), 0.07 * big, u(0.09, 0.13)))
            if k in ('sweater', 'jacket'):
                al = unit(wr - el)
                for f in np.r_[np.linspace(-0.35, 0.3, 5), 0.62, 0.74, 0.86]:
                    c = el + al * f * 1.5
                    ac = unit(np.cross(al, rnd.normal(size=3)))
                    out.append((c - ac * 0.5 + al * u(-0.12, 0.12), c + ac * 0.5 + al * u(-0.12, 0.12), 0.06, u(0.08, 0.13)))
        else:
            hip, kn, an = J(v, f'upperleg01.{sd}____head'), J(v, f'lowerleg01.{sd}____head'), J(v, f'foot.{sd}____head')
            for z in (1, -1):
                for i in range(3):  # out of the groin
                    out.append(([s * 0.12, hip[1] - 0.45 - 0.1 * i, hip[2] + z * 0.6], [hip[0] + s * u(0.3, 0.7), hip[1] - u(0.1, 0.9), hip[2] + z * u(0.6, 0.9)], 0.05, u(0.09, 0.14)))
                for i in range(2):  # down the leg
                    x = hip[0] + s * u(-0.4, 0.5)
                    out.append(([x, hip[1] - u(1.4, 1.9), hip[2] + z * 0.85], [x + s * u(-0.1, 0.1), hip[1] - u(0.5, 0.8), hip[2] + z * 0.85], 0.045, u(0.1, 0.15)))
            if k == 'pants':
                for c0, m, big in ((kn, 4, 0.05), (an + [0, 0.55, 0], 5, 0.065)):
                    for i in range(m):
                        c = c0 + [0, u(-0.45, 0.45), 0]
                        ac = unit(np.array([u(-1, 1), 0, u(-1, 1)]))
                        out.append((c - ac * 0.6 + [0, u(-0.2, 0.2), 0], c + ac * 0.6 + [0, u(-0.2, 0.2), 0], big, u(0.09, 0.14)))
    return out


def dress(name, v, T, P, g, over=None):
    fl = fields(v, g, over)
    top = g['kind'] in ('tee', 'tank', 'sweater', 'jacket')
    tight = g['kind'] in ('leggings',)
    lo, hi = J(v, 'upperleg01.L____head')[1], J(v, 'neck01____head')[1]

    def ease(p, n):
        e = np.full(len(p), g['ease'])
        if top:
            a, b = J(v, 'upperarm01.L____head'), J(v, 'lowerarm01.L____head')
            along = ((p * np.where(p[:, :1] < 0, [-1, 1, 1], 1) - a) @ (b - a)) / ((b - a) @ (b - a))
            e *= 0.3 + 0.95 * np.clip((hi - 0.3 - p[:, 1]) / (hi - lo), 0, 1.2)
            out = np.abs(p[:, 0]) > J(v, 'upperarm01.L____head')[0] + 0.1
            e = np.where(out, g['ease'] * np.interp(along, [0, 0.35, 0.8, 1.2, 1.9], [0.25, 0.5, 0.95, 0.7, 0.5]), e)
        else:
            e *= np.interp(p[:, 1], [lo - 3, lo - 1.2, lo + 0.4, lo + 1], [1.35, 1.2, 0.8, 0.45])
        return e
    lev = 1 if face.LITE else 2
    p, q, base = body.cloth(v, fl, ease, smooth=2 if tight else 34, levels=lev)
    if not tight:
        W = P.weights(p)
        if top:
            box = (body.arm_share(W) < 0.2) & (p[:, 1] < hi - 1.0)
            at = p.copy()
            p = mh.relax(p, q, 70, 0.5, fixed=np.where(box, edge_of(q, len(p)), 1.0))
            m = mh.normals(at, q)
            p = p + m * np.maximum(0, ((at - p) * m).sum(1) - g['ease'] * 0.7)[:, None]  # but never deep into the body
            p = body.hang(v, p, W, (0, J(v, 'spine03____head')[2] + 0.1), lo + 0.2 + g['hem'], g.get('fall', 0.16))
            p = mh.relax(p, q, 40, 0.5, fixed=np.where(box, edge_of(q, len(p)), 1.0))
            p = mh.relax(p, q, 6, 0.5, fixed=edge_of(q, len(p)))
        W = P.weights(p)
        p = body.crease(p, unit(mh.relax(mh.normals(p, q), q, 6, 0.6)), folds(name, v, g, lo, hi))
        p = mh.relax(p, q, 3, 0.4, fixed=edge_of(q, len(p)))
        p, q, base, W = mh.finer(p, q, base, W)
        W = mh.relax(W, q, 4, 0.5)  # so that cloth bends more softly than skin
        done = P.move(p, w=W / W.sum(1, keepdims=True))
    else:
        done = P.move(p)
    n = mh.normals(done, q)
    c = hexed(g['colour'])
    two = np.zeros((len(done), 2))
    hipx, hipz = J(v, 'upperleg01.L____head')[0], J(v, 'upperleg01.L____head')[2]
    out_ = (np.abs(base[:, 0]) - hipx) / np.maximum(0.2, np.hypot(np.abs(base[:, 0]) - hipx, base[:, 2] - hipz))
    # a panel down the side, by where the cloth sat before it fell
    if g.get('side') is not None and g['side'] != g['colour'] and top:
        z0 = J(v, 'spine03____head')[2]
        s = np.abs(base[:, 0]) / np.hypot(base[:, 0], (base[:, 2] - z0 - 0.05) * 1.25) - 0.88
        s = np.minimum(s, J(v, 'upperarm01.L____head')[0] + 0.02 - np.abs(base[:, 0]))
        two = np.stack([s, np.full(len(s), PACK(g['side']))], 1)
    # how a match shirt is cut: each piece is a distance to its border and a colour, and the nearest inside one wins
    if top and (g.get('raglan') or g.get('sweep')):
        ax, ay = np.abs(base[:, 0]), base[:, 1]
        sh = J(v, 'upperarm01.L____head')
        pit = sh[1] - 0.95
        cut = [(two[:, 0], g['side'])] if two[:, 1].any() else []
        if g.get('raglan'):  # sleeves in another colour, from the collar down to the armpit
            cut.append((ax - np.interp(ay, [pit, hi - 0.25], [sh[0] + 0.12, 0.42]), g['raglan']))
        if g.get('sweep'):  # broad stripes that climb across the chest and the back
            on = sh[0] - 0.02 - ax
            for off, wide, colour in g['sweep']:
                cut.append((np.minimum(wide / 2 - np.abs(ay - (pit - 0.35 + off + 0.42 * base[:, 0] * np.where(base[:, 2] < J(v, 'spine03____head')[2], -1, 1))), on), colour))
        d = np.stack([k for k, _ in cut])
        i = d.argmax(0)
        two = np.stack([d.max(0), np.array([PACK(k) for _, k in cut])[i]], 1)
    if not top and g['kind'] != 'leggings' and g['trim'] != g['colour']:
        two = np.stack([out_ - 0.975, np.full(len(out_), PACK(g['trim']))], 1)
    if g['kind'] == 'leggings' and g['trim'] != g['colour']:
        two = np.stack([out_ - 0.985, np.full(len(out_), PACK(g['trim']))], 1)
    parts = [part(g['kind'], 'cloth', done, mh.triangles(q), n, c, uv=two)]
    # bands round the openings
    cen = P.move(np.array([J(v, 'spine01____head')]))[0]
    for l in body.rims(q):
        pts = body.closed(done[l], 96)
        if (rest_y := base[l, 1].mean()) > hi - 0.7 and top:
            up = unit(P.rigid('neck01', J(v, 'neck02____head') + [0, 0.0, 0])[0] - P.rigid('neck01', J(v, 'neck01____head') + [0, 0, -0.05])[0])
            out = pts - pts.mean(0)
            out = unit(out - (out @ up)[:, None] * up)
            if g['kind'] == 'jacket':
                parts.append(body.trim(pts, out, up - out * 0.12, 0.42, 0.035, hexed(g['trim'])))
            else:
                parts.append(body.trim(pts, out, up * 0.8 - out * 0.45, 0.15 if g['kind'] != 'tank' else 0.09, 0.022, hexed(g['trim'])))
        else:
            # inwards along the cloth: a turned-up hem
            t = np.roll(pts, -1, 0) - np.roll(pts, 1, 0)
            tree = cKDTree(done)
            inner = tree.query(pts, k=24)[1]
            calm = lambda a: unit(sum(np.roll(a, i, 0) for i in range(-9, 10)))
            into = calm(unit(done[inner].mean(1) - pts))
            out = calm(unit(np.cross(t, into)))
            if (out * (pts - pts.mean(0))).sum() < 0:
                out = -out
            wide = {'sweater': 0.3, 'jacket': 0.22, 'leggings': 0.08, 'tank': 0.07}.get(g['kind'], 0.11)
            col = g['trim'] if g['kind'] in ('sweater', 'jacket', 'tank') else g['colour']
            parts.append(body.trim(pts + out * (0.05 if top and not tight else 0), out, into, wide, 0.05 if g['kind'] in ('sweater', 'jacket') else 0.025, hexed(col) * (0.82 if col == g['colour'] else 1)))
    if g['kind'] == 'jacket':
        # the zip
        ys = np.linspace(J(v, 'neck01____head')[1] - 0.1, lo + 0.2 + g['hem'] + 0.1, 60)
        m = (np.abs(base[:, 0]) < 0.35) & (base[:, 2] > 0.3)
        from scipy.interpolate import LinearNDInterpolator
        at = LinearNDInterpolator(base[m][:, :2], done[m])(np.stack([np.zeros(60), ys], 1))
        nn = LinearNDInterpolator(base[m][:, :2], n[m])(np.stack([np.zeros(60), ys], 1))
        ok = ~np.isnan(at[:, 0])
        at, nn = at[ok], unit(nn[ok])
        neck = min(body.rims(q), key=lambda l: np.linalg.norm(p[l].mean(0) - J(v, 'neck01____head')))
        a = done[neck[np.argmax(np.where(np.abs(base[neck, 0]) < 0.12, base[neck, 2], -9))]]
        up = unit(P.rigid('neck01', J(v, 'neck02____head'))[0] - P.rigid('neck01', J(v, 'neck01____head') + [0, 0, -0.05])[0])
        o = unit(a - done[neck].mean(0))
        o = unit(o - (o @ up) * up)
        at = np.concatenate([[a + (up - o * 0.12) * h + o * 0.04 for h in (0.4, 0.2, 0.0)], at[2:]])
        nn = np.concatenate([[o] * 3, nn[2:]])
        parts.append(part('zip', 'cloth', *face.ribbon(at + nn * 0.012, unit(np.cross(nn, np.gradient(at, axis=0))), (np.full(len(at), 0.032),) * 2, nn, 0.012), hexed(0xD9D2C0)))
    return parts, fl


def glasses(info, colour):
    """Round, thin, on the nose."""
    out = []
    a = np.linspace(0, 2 * np.pi, 48, endpoint=False)
    ez = info['eyes'][0][2]
    z = max(info['eyes'][0][2] + 0.235, 0)
    for s, e in zip((1, -1), info['eyes']):
        c = np.array([e[0] * 1.06, e[1] - 0.035, z + 0.03])
        ring = c + np.stack([np.cos(a) * 0.245, np.sin(a) * 0.215, -np.abs(np.cos(a)) * 0.0 - (np.cos(a) * s + 1) * 0.035], 1)
        out.append(wire(ring, 0.0125, colour, True))
        ear = np.array([s * (np.abs(info['p'][info['p'][:, 1] > e[1] - 0.2, 0]).max() - 0.1), e[1] + 0.05, ez - 1.02])
        out.append(wire(face.spline([ring[0 if s > 0 else 24], c + [s * 0.36, 0.05, -0.2], ear], 20), 0.012, colour))
    x = info['eyes'][0][0] * 1.06 - 0.245
    out.append(wire(face.spline([[-x, info['eyes'][0][1] + 0.0, z], [0, info['eyes'][0][1] + 0.045, z + 0.05], [x, info['eyes'][0][1] + 0.0, z]], 12), 0.0125, colour))
    m = hair.merge(out, 'glasses')
    return m


def wire(path, r, colour, close=False, k=8):
    T = unit((np.roll(path, -1, 0) - np.roll(path, 1, 0)) if close else np.gradient(path, axis=0))
    A = unit(np.cross(T, [0.1, 0.2, 1]))
    B = np.cross(T, A)
    a = np.linspace(0, 2 * np.pi, k, endpoint=False)
    v = (path[:, None] + (A[:, None] * np.cos(a)[None, :, None] + B[:, None] * np.sin(a)[None, :, None]) * r).reshape(-1, 3)
    f = face.grid(len(path), k)
    if close:
        m = len(path)
        f = np.concatenate([f, [[(m - 1) * k + b, (m - 1) * k + (b + 1) % k, (b + 1) % k, b] for b in range(k)]])
    f = mh.triangles(f)
    n = mh.normals(v, f)
    if (n * (v - np.repeat(path, k, 0))).sum() < 0:
        f, n = f[:, ::-1], -n
    return part('wire', 'hard', v, f, n, hexed(colour))


def finish(v, head=0.945):
    """A slightly smaller head than life, as drawn people have."""
    o = J(v, 'neck03____head')
    k = np.clip((v[:, 1] - o[1] + 0.15) / 0.5, 0, 1) * (np.hypot(v[:, 0], v[:, 2] - o[2]) < 1.6)
    k = (k * k * (3 - 2 * k))[:, None]
    return o + (v - o) * (1 - (1 - head) * k)


# the few bones a moving figure needs; every other one goes with its nearest parent here
FEW = ['root', 'spine05', 'spine04', 'spine03', 'spine02', 'spine01', 'neck01', 'head'] + [
    f'{b}.{s}' for s in 'LR' for b in ('clavicle', 'upperarm01', 'lowerarm01', 'lowerarm02', 'wrist', 'upperleg01', 'lowerleg01', 'foot')
]


def few_of(b):
    while b not in FEW:
        b = mh.PARENT[b]
    return b


def rigged(v, P, parts, info, hold, s):
    """The skeleton in metres, and for every point the four bones that move it."""
    to = np.array([FEW.index(few_of(b)) for b in mh.BONES])
    bones = [dict(name=b, parent=few_of(mh.PARENT[b]) if mh.PARENT[b] else None, at=J(v, f'{b}____head')) for b in FEW]
    for sd in 'LR':
        bones.append(dict(name=f'palm.{sd}', parent=f'wrist.{sd}', at=J(v, f'finger3-1.{sd}____head')))
        bones.append(dict(name=f'toe.{sd}', parent=f'foot.{sd}', at=J(v, f'toe2-1.{sd}____head')))
    names = [b['name'] for b in bones]
    if s['hair'] == 'pony':  # a tail swings on two bones of its own
        K = hair.Skull(info).at(180, 6, 0.16)
        names += ['tail1', 'tail2']
        bones += [dict(name='tail1', parent='head', at=K), dict(name='tail2', parent='tail1', at=K + [0, -s['look'].get('long', 2.1) * 0.45, -0.3])]
    for p in parts:
        n = len(p['v'])
        w = np.zeros((n, len(names)))
        k = p['name']
        if k in ('shoe', 'sole', 'lace'):
            w[:, names.index('foot.L')] = p['v'][:, 0] > 0
            w[:, names.index('foot.R')] = p['v'][:, 0] <= 0
        elif k in ('racket', 'phone'):
            w[:, names.index('wrist.R')] = 1
        elif p['kind'] in ('ink', 'eye', 'hair') or k == 'glasses':
            w[:, names.index('head')] = 1
            if 'tail1' in names and k == 'hair':
                a = np.clip((K[2] - 0.02 - p['v'][:, 2]) / 0.12, 0, 1) * np.clip((K[1] + 0.25 - p['v'][:, 1]) / 0.1, 0, 1)
                b = a * np.clip((K[1] - 0.35 - p['v'][:, 1]) / 1.1, 0, 1)
                w[:, names.index('head')], w[:, names.index('tail1')], w[:, names.index('tail2')] = 1 - a, a - b, b
        else:
            full = P.weights(p['v'], 6 if p['kind'] == 'skin' else 30)
            np.add.at(w.T, to, full.T)
            if p['kind'] != 'skin' and len(p['f']) > 200:
                for _ in range(1):
                    w = mh.relax(w, np.concatenate([p['f'], p['f'][:, :1]], 1), 5, 0.5)
        i = np.argsort(-w, 1)[:, :4]
        x = np.take_along_axis(w, i, 1)
        p['si'], p['sw'] = i, x / x.sum(1, keepdims=True)
    way = hold['along'] * np.cos(np.radians(s.get('grip', 40))) + hold['tips'] * np.sin(np.radians(s.get('grip', 40)))
    return bones, dict(at=hold['at'], up=unit(way))


def person(name, bare=False, moving=False):
    t0 = time.time()
    s = CAST[name]
    v = mh.shape(s['sex'], s['race'], s['muscle'], s['weight'], s['height'], s['ideal'], s['face'])
    for k, x in s.get('mood', {}).items():
        v = v + mh.target(k if '/' in k else f'expression/units/caucasian/{k}') * x
    if s.get('belly'):
        a, b = J(v, 'spine04____head'), J(v, 'upperleg01.L____head')
        y = (a[1] + b[1]) / 2 + 0.1
        k = s['belly'] * np.exp(-(((v[:, 1] - y) / 1.0) ** 2)) * (body.arm_share(mh.weight_matrix()) < 0.3)
        v[:, 0] *= 1 + k * 0.7
        v[:, 2] = a[2] + (v[:, 2] - a[2]) * (1 + k * np.where(v[:, 2] > a[2], 2.0, 0.8))
    v = finish(v, s.get('head', 0.95))
    pose = dict(s['pose'])
    if moving:
        pose = {}
    if (h := s.get('lean')) and not moving:  # weight on one leg: the hip goes up there, the shoulders the other way
        add = lambda b, *x: pose.update({b: list(pose.get(b, [])) + list(x)})
        add('root', ('z', h))
        for sd in 'LR':
            add(f'upperleg01.{sd}', ('z', -h * 1.15))
        add('spine04', ('z', -h * 0.9)), add('spine02', ('z', -h * 0.75)), add('neck01', ('z', h * 0.4)), add('head', ('z', h * 0.3))
        free = 'L' if h > 0 else 'R'
        add(f'upperleg01.{free}', ('x', -9), ('y', 12 if free == 'L' else -12)), add(f'lowerleg01.{free}', ('x', 15))
    T = body.turns(pose, v)
    fr, hold = body.fingers(v, 'R', s['curl'])
    fl_, _ = body.fingers(v, 'L', (30, 34, 20))
    T.update(fr), T.update(fl_)
    P = body.Poser(v, T)
    L = s['look']
    parts = []
    head, F, info = face.head_of(v, L, gaze=s['gaze'])
    worn = []
    for g in (s['top'],) if bare else (s['low'], s['top']):
        ps, fs = dress(name, v, T, P, g, s['top'])
        parts += ps
        worn.append(fs)
    W = mh.weight_matrix()

    def under(p, w, by):
        return np.max([np.min([f(p, w) for f in fs], 0) for fs in worn], 0) > np.where(p[:, 1] > info['neck'] + 0.62, 9, by)
    # skin: nothing is made where clothes cover it
    for p in head:
        if p['kind'] == 'skin':
            w = P.weights(p['v'])
            hid = under(p['v'], w, 0.1)
            p['f'] = p['f'][~hid[p['f']].all(1)]
            p['v'], p['n'], p['real'] = P.move(p['v'], w=w), P.move(p['v'], p['n'], w)[1], P.move(p['v'], p['real'], w)[1]
        else:
            p['v'], p['n'] = P.rigid('head', p['v'], p['n'])
        parts.append(p)
    f = mh.group('body')
    if bare:
        f = f[v[f][:, :, 1].min(1) > info['neck'] - 9]
    f = f[(v[f][:, :, 1].min(1) <= info['neck'] + 0.3) & ~under(v, W, np.where(body.arm_share(W) > 0.3, 0.7, np.where(v[:, 1] < J(v, 'upperleg01.L____head')[1] - 0.7, 0.5, 0.16)))[f].any(1)]
    p, q, w, _ = mh.pick(v, f, W)
    toes = p[:, 1] < J(v, 'foot.L____head')[1] - 0.12
    q = q[~toes[q].any(1)]
    for i in range(1 if face.LITE else 2):
        p, q, w = mh.finer(p, q, w)
    n = unit(mh.relax(mh.normals(p, q), q, 4, 0.5))
    ank, knee = J(v, 'foot.L____head')[1], J(v, 'lowerleg01.L____head')[1]
    sock = ank + (knee - ank) * s['socks']
    p = p + n * (np.clip((sock - p[:, 1]) / 0.03, 0, 1) * 0.05)[:, None]
    c = np.tile(hexed(L['skin']), (len(p), 1))
    two = np.stack([sock - p[:, 1], np.full(len(p), PACK(s['sock']))], 1)
    if s.get('wrist'):
        a_, b_ = J(v, 'lowerarm01.R____head'), J(v, 'wrist.R____head')
        at = ((p - a_) @ (b_ - a_)) / np.linalg.norm(b_ - a_)
        far = np.linalg.norm(p - a_ - at[:, None] * unit(b_ - a_), axis=1)
        d = np.where(far < 0.7, 0.3 - np.abs(at - np.linalg.norm(b_ - a_) + 0.62), -1)
        p = p + n * (np.clip(d / 0.05, 0, 1) * 0.055)[:, None]
        two = np.where((p[:, 1] > ank + (knee - ank) * 1.5)[:, None], np.stack([d, np.full(len(p), PACK(s['wrist']))], 1), two)
    tip = np.zeros(len(p))
    for sd in 'LR':
        for k in range(1, 6):
            tip += np.exp(-(np.linalg.norm(p - J(v, f'finger{k}-3.{sd}____tail'), axis=1) / 0.2) ** 2)
    k = np.clip(tip, 0, 1)[:, None] * 0.28
    c = c * (1 - k) + hexed(L.get('warm', 0xC4553F)) * k * 0.7 + c * k * 0.3
    pv, pn = P.move(p, n, w)
    a, b, nn, cc, uu = mh.pick(pv, q, pn, c, two)[:5]
    parts.append(part('body', 'skin', a, mh.triangles(b), nn, cc, uv=uu))
    H = hair.STYLES[s['hair']](hair.Skull(info), L)
    H['v'], H['n'] = P.rigid('head', H['v'], H['n'])
    parts.append(H)
    if L.get('glasses'):
        G = glasses(info, L['glasses'])
        G['v'], G['n'] = P.rigid('head', G['v'], G['n'])
        parts.append(G)
    if not bare:
        parts += body.shoes(v, P, s['shoes'])
    if s['racket'] and not bare:
        parts.append(body.racket(P, hold, 'wrist.R', s['racket'], 0 if moving else s['roll'], s.get('grip', 40) if moving else s.get('tilt', 0)))
    if s.get('phone') and not bare:
        parts.append(body.phone(P, hold, 'wrist.R', s['phone']))
    if moving:
        bones, grip = rigged(v, P, parts, info, hold, s)
    low = min([p['v'][:, 1].min() for p in parts if p['name'] == 'sole'] or [v[:, 1].min()])
    for p in parts:
        p['v'] = p['v'] - [0, low, 0]
    e = P.rigid('head', np.mean(info['eyes'], 0))[0] - [0, low, 0]
    tall = max(p['v'][:, 1].max() for p in parts if p['name'] in ('skin',))
    print(name, round(time.time() - t0), 's', 'tall', round(tall * 10), 'cm', flush=True)
    out = dict(name=name, title=s['title'], tall=round(tall * 10), eye=(e / 10).tolist(), parts=parts)
    if moving:
        up = np.array([0, low, 0])
        side = unit(np.cross(grip['up'], [0.0, 0, 1]))
        out['bones'] = [dict(b, at=((b['at'] - up) / 10).tolist()) for b in bones]
        out['grip'] = dict(at=((grip['at'] - up) / 10).tolist(), up=grip['up'].tolist(), face=np.cross(side, grip['up']).tolist())
    return out


if __name__ == '__main__':
    keep = body.TMP + ('/lite' if face.LITE else '')
    os.makedirs(keep, exist_ok=True)
    names = sys.argv[1:] or list(CAST)
    if names[0] == 'heads':
        store.write(f'{HERE}/../try', [person(n, True) for n in (names[1:] or CAST)])
    elif names[0] == 'moving':  # tied to bones, for figures that play
        os.makedirs(f'{HERE}/../data', exist_ok=True)
        for n in names[1:]:
            store.write(f'{HERE}/../data/{n}-moving', [person(n, moving=True)], small=True)
    elif names[0] == 'one':  # a small file for each
        os.makedirs(f'{HERE}/../data', exist_ok=True)
        for n in names[1:] or CAST:
            store.write(f'{HERE}/../data/{n}', [pickle.load(open(f'{keep}/{n}.pkl', 'rb'))], small=True)
    elif names[0] == 'write':
        store.write(f'{HERE}/../people', [pickle.load(open(f'{keep}/{n}.pkl', 'rb')) for n in (names[1:] or CAST)])
    else:
        for n in names:
            pickle.dump(person(n), open(f'{keep}/{n}.pkl', 'wb'))
