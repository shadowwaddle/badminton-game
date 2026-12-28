# Everything into one file for the browser: positions, normals, colours, indices.
import json
import numpy as np


def write(path, people, small=False):
    blob, out, at = [], [], 0

    def put(a, kind):
        nonlocal at
        b = np.ascontiguousarray(a, kind).tobytes()
        b += b'\0' * (-len(b) % 4)
        blob.append(b)
        at += len(b)
        return at - len(b)

    for who in people:
        parts = []
        for p in who['parts']:
            n = len(p['v'])
            m = dict(name=p['name'], kind=p['kind'], n=n, k=int(p['f'].size))
            m['v'] = put(p['v'] / 10, '<f4')
            four = lambda a: np.concatenate([a, np.zeros((n, 1))], 1)
            unit = lambda a: np.round(np.clip(four(a), -1, 1) * 127) if small else a
            m['nrm'] = put(unit(p['n']), '<i1' if small else '<f4')
            m['real'] = put(unit(p.get('real', p['n'])), '<i1' if small else '<f4')
            m['c'] = put(np.round(np.sqrt(np.clip(four(p['c']), 0, 1)) * 65535) if small else np.clip(p['c'], 0, 1), '<u2' if small else '<f4')
            m['uv'] = put(p['uv'], '<f4')
            m['f'] = put(p['f'].ravel(), '<u4')
            m['small'] = small
            if 'si' in p:
                m['si'] = put(p['si'], '<u1')
                m['sw'] = put(np.round(p['sw'] * 255), '<u1')
            parts.append(m)
        out.append({**{k: x for k, x in who.items() if k != 'parts'}, 'parts': parts})
    open(path + '.bin', 'wb').write(b''.join(blob))
    json.dump(out, open(path + '.json', 'w'))
    print(path, round(at / 1e6, 1), 'MB', [sum(p['k'] // 3 for p in w['parts']) for w in out])
