// People in a scene: arms hang from the shoulder, and no pose pulls a limb out of its joint.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { Stand, POSES } from '../src/people/stand.js';

const after = (name, at = {}) => {
  const s = new Stand({ x: 0, y: 0, z: 0, turn: 0, do: 'idle', ...at }, 3);
  s.at.do = name;
  let q;
  for (let i = 0; i < 240; i++) q = s.pose(new Vector3(1, 1.6, 4), i / 60, 1 / 60);
  return q;
};
test('every pose keeps arms and legs at their own length', () => {
  for (const name of Object.keys(POSES))
    for (const sit of [false, true]) {
      const q = after(name, { sit });
      for (const i of [0, 1]) {
        const upper = q.shoulders[i].distanceTo(q.elbows[i]),
          fore = q.elbows[i].distanceTo(q.hands[i]);
        assert.ok(Math.abs(upper - 0.288) < 0.003, `${name}: upper arm ${upper}`);
        assert.ok(Math.abs(fore - 0.3) < 0.003, `${name}: forearm ${fore}`);
        for (const p of [q.knees[i], q.fingers[i], q.thumbs[i]]) assert.ok(Number.isFinite(p.x + p.y + p.z), name);
      }
    }
});
test('a hanging arm bends its elbow back, not out to the side', () => {
  const q = after('idle'),
    right = new Vector3(0, 1, 0).cross(q.fwd).negate();
  for (const i of [0, 1]) {
    const off = q.elbows[i].clone().sub(q.shoulders[i].clone().lerp(q.hands[i], 0.5)),
      back = -off.dot(q.fwd),
      out = Math.abs(off.dot(right));
    assert.ok(back > 0.05 && out < back / 2, `back ${back}, out ${out}`);
  }
});
test('nobody stands square: one leg carries more than the other', () => {
  const q = after('idle');
  assert.ok(Math.abs(q.hip.x) > 0.02);
  assert.notEqual(q.knees[0].z.toFixed(3), q.knees[1].z.toFixed(3));
});
test('nobody bent over cranes their neck: the head hangs, and only rises a little to speak', () => {
  const s = new Stand({ x: 0, y: 0, z: 0, turn: 0, do: 'tired' }, 3),
    tall = new Vector3(0, 1.7, 1.6),
    up = q => (Math.asin(q.look.clone().sub(q.head).normalize().y) * 180) / Math.PI,
    run = on => {
      let q;
      s.at.up = on;
      for (let i = 0; i < 240; i++) q = s.pose(tall, i / 60, 1 / 60);
      return q;
    };
  const rest = run(false),
    talks = run(true);
  assert.ok(up(rest) < -40, `at rest ${up(rest)}`);
  assert.ok(up(talks) > -25 && up(talks) < 0, `speaking ${up(talks)}`);
  assert.ok(talks.head.y > rest.head.y);
  s.at.do = 'idle';
  assert.ok(
    Math.abs(up(run(false)) - up({ look: tall, head: run(false).head })) < 1,
    'standing up they look where they like',
  );
});
