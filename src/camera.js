// Where the camera stands: over the player's shoulder in play, courtside for replays, high in the corner behind the menu.
import * as THREE from 'three';
import { S } from './state.js';
import { camera, view } from './stage.js';

const camAt = new THREE.Vector3(0, 5, 13),
  camTo = new THREE.Vector3(0, 1, 0),
  tmp = new THREE.Vector3(),
  camGo = new THREE.Vector3(0, 5, 13),
  lookGo = new THREE.Vector3(0, 1, 0);
let peek = 1;
let lift = 0;
export function moveCamera(sh, dt, cut) {
  if (S.focus) {
    // the character maker: from the front, swaying a little; all the way round for the kit. Off centre, beside the panel.
    const p = S.game.players[0],
      t = performance.now() / 1000,
      turn = S.focus.body ? t * 0.6 : Math.sin(t * 0.7) * 0.5,
      far = S.focus.body ? 3.2 : 1.75, // never as far as the net
      high = S.focus.body ? 0.95 : 1.52;
    camera.fov = S.focus.body ? 45 : 34;
    camera.position.set(p.x + Math.sin(turn) * far, high + 0.12, p.z - Math.cos(turn) * far);
    camera.lookAt(p.x, high, p.z);
    // the panel covers the left 62%
    camera.rotateY(Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect * 0.62));
    camera.updateProjectionMatrix();
    return;
  }
  if (S.replay) {
    camera.fov = view.fov;
    camera.updateProjectionMatrix();
    const s = S.replay.side;
    camera.position.set(s * 5.6, 1.5, S.replay.z);
    camera.lookAt(sh.x * 0.5, 1 + sh.y * 0.25, sh.z * 0.55);
    return;
  }
  const me = S.game.players[0],
    play = S.mode !== 'menu';
  // behind the front page it drifts slowly along the side of the court
  const drift = performance.now() / 1000;
  if (!play) tmp.set(-5.9 + Math.sin(drift * 0.11) * 0.9, 2.7 + Math.sin(drift * 0.07) * 0.5, 9.2);
  else {
    // over the player's shoulder, close enough to feel the footwork
    const foe = S.game.players[1],
      go = S.game.phase === 'rally' && S.game.hitter === 1 && S.game.traj?.net !== 'net' ? S.game.intercept(me) : null,
      need = go ? Math.max(me.z, me.z + (go.z - me.z) * 0.9) : me.z; // drop back early when the shuttle is going over the player's head
    const z = need + 4.8 + lift * 1.1,
      r = (z - me.z) / (z - foe.z),
      x = me.x * 0.84 + (go ? (go.x - me.x) * 0.3 : 0),
      off = x + (foe.x - x) * r - me.x;
    if (peek * off < -0.45) peek = -peek;
    tmp.set(x + peek * Math.min(1.1, Math.max(0, 0.55 - peek * off) / (1 - r)), 2.6 + lift * 0.5, z); // lean out a little when the player would hide the rival
  }
  const ease = 1 - Math.exp(-dt * (play ? 9 : 7)),
    ease2 = 1 - Math.exp(-dt * (play ? 9 : 5));
  camGo.lerp(tmp, cut ? 1 : ease);
  camAt.lerp(camGo, cut ? 1 : ease2);
  camera.position.copy(camAt); // eased twice, so it never starts or stops sharply
  if (play) tmp.set(camGo.x * 0.62 + sh.x * 0.2 + me.x * 0.12, 0.98, camGo.z - 10);
  else tmp.set(-2.7, 1.15, 0.6);
  lookGo.lerp(tmp, cut ? 1 : ease);
  camTo.lerp(lookGo, cut ? 1 : ease2);
  camera.lookAt(camTo); // the eyes follow the shuttle from side to side
  // For a high shuttle the picture grows upwards only: its bottom edge stays put, so the player's feet never leave it.
  const half = ((view.fov / 2) * Math.PI) / 180,
    flatD = Math.max(0.6, Math.hypot(sh.x - camera.position.x, camera.position.z - sh.z)),
    rise = Math.atan2(sh.y - camera.position.y, camera.position.z - sh.z > 0 ? flatD : 0.6) - camera.rotation.x;
  const over = play ? Math.min(0.6, Math.max(0, rise - half * 0.82)) : 0,
    fast = cut ? 1 : 1 - Math.exp(-dt * (over > lift ? 11 : 3.5));
  lift += (over - lift) * fast;
  camera.rotateX(lift / 2);
  camera.fov = view.fov + (lift * 180) / Math.PI;
  camera.updateProjectionMatrix();
}
