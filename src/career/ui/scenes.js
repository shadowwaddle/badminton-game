// Short scenes in the hall, with the players who are in it: the walk to the court, the break, the end of a final. A tap ends any of them.
import * as THREE from 'three';
import { S, save } from '../../state.js';
import { scene, camera, view, chars, under, hall, shuttle, spot, pulse, feet } from '../../stage.js';
import { Game } from '../../game.js';
import { LEVELS } from '../../ai.js';
import { makePose } from '../../character.js';
import { sizeOf } from '../../heights.js';
import { turned, tint, merge } from '../../shapes.js';
import { Body, CHAIR, SEAT } from './figure.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z),
  still = () => save.settings.effects !== 'Full', // less movement was asked for
  smooth = u => {
    u = Math.max(0, Math.min(1, u));
    return u * u * (3 - 2 * u);
  };
const props = on => {
  for (const o of [shuttle.g, shuttle.shadow, shuttle.trail]) o.visible = on;
  if (!on) for (const o of [spot, pulse, feet]) o.visible = false;
};
const aim = (from, to, fov = 34, aside = 0) => {
  camera.fov = view.W / view.H < 1.3 ? fov * 1.25 : fov;
  camera.position.copy(from);
  camera.lookAt(to);
  if (aside) camera.rotateY(Math.atan(Math.tan((camera.fov * Math.PI) / 360) * camera.aspect * aside));
  camera.updateProjectionMatrix();
};

// Two people who walk, stand, cheer and droop. No rules run here: a Game only lends them its players.
class Cast {
  constructor() {
    this.g = new Game({ level: LEVELS.Club, cpu: [true, true] });
    this.eye = V(0, 1.4, 0);
    Object.assign(this.g, { phase: 'point', phaseAt: -9, rest: null, shuttle: () => this.eye, wonBy: 0 });
    this.memo = [{}, {}];
    this.poses = [];
  }
  put(i, x, z, to = null) {
    const p = this.g.players[i];
    Object.assign(p, { x, z, to, vx: 0, vz: 0 });
    this.memo[i] = {};
  }
  finish(winner) {
    Object.assign(this.g, { phase: 'over', wonBy: winner, phaseAt: this.g.now });
  }
  step(dt) {
    const { g } = this;
    g.now += dt;
    g.players.forEach((p, i) => {
      p.hand = chars[i].k.hand === 'left' ? -1 : 1;
      p.play = chars[i].k.play;
      p.size = sizeOf(chars[i].k.height);
      const dx = (p.to?.x ?? p.x) - p.x,
        dz = (p.to?.z ?? p.z) - p.z,
        d = Math.hypot(dx, dz);
      const pace = Math.min(1.45, d * 2.5);
      p.vx = d > 0.05 ? (dx / d) * pace : 0;
      p.vz = d > 0.05 ? (dz / d) * pace : 0;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      if (d > 0.3) p.face = Math.atan2(-dx * p.side, -dz * p.side);
      else p.face *= Math.exp(-dt * 5);
      const pose = (this.poses[i] = makePose(p, g, this.memo[i], dt));
      chars[i].update(pose);
      under[i].update(pose);
    });
  }
}

// shots: [seconds, {start(), frame(u, t), words}]. words: what is written on the screen.
function reel(shots, { words, done, step }) {
  let n = -1,
    t = 0;
  const next = () => {
    if (++n >= shots.length) return end();
    t = 0;
    shots[n][1].start?.();
    words(shots[n][1].words);
  };
  const end = () => {
    if (S.scene !== me) return;
    S.scene = null;
    props(true);
    done();
  };
  const me = {
    calm: false,
    end,
    frame(ms, dt) {
      t += dt;
      if (t >= shots[n][0]) next();
      if (S.scene !== me) return;
      step(dt);
      shots[n][1].frame(still() ? 0.5 : t / shots[n][0], t);
      hall.update(ms / 1000, dt);
    },
  };
  S.scene = me;
  props(false);
  next();
  return me;
}

// The walk to the court. info: {foe, you, stakes}: HTML for each. full: all three shots. n: which of the arrangements.
export function walkOn({ foe, you, stakes }, { full, n, words, done }) {
  const cast = new Cast(),
    s = n % 2 ? -1 : 1,
    head = i => V(cast.g.players[i].x, 1.42 * sizeOf(chars[i].k.height), cast.g.players[i].z);
  cast.eye.set(0, 1.5, 0);
  const them = {
      words: foe,
      start() {
        cast.put(1, 1.7 * s, -8.4, { x: 0.9 * s, z: -3.8 });
        cast.put(0, -0.9 * s, 3.7);
        hall.cheer(0.5);
      },
      // backwards in front of them, off to one side
      frame(u) {
        const h = head(1);
        aim(V(h.x - s * (0.9 - u * 0.5), 1.25 + (n % 3) * 0.12, h.z + 2.5 - u * 0.4), h.setY(1.3), 34, 0.3);
      },
    },
    me = {
      words: you,
      start() {
        cast.put(0, -1.3 * s, 8, { x: -0.9 * s, z: 3.7 });
        hall.cheer(0.9);
      },
      frame(u) {
        const h = head(0);
        aim(V(h.x + s * (1 - u * 0.6), 1.15, h.z - 2.5 + u * 0.3), h.setY(1.3), 34, 0.3);
      },
    },
    both = {
      words: stakes,
      start() {
        cast.put(0, -0.9 * s, 3.7);
        cast.put(1, 0.9 * s, -3.8);
      },
      // from the corner, down towards the net
      frame(u) {
        const k = smooth(u);
        aim(V(s * (-5.6 + k * 1.3), 3.4 - k * 1.7, 8.6 - k * 0.9), V(0.4 * s, 1.1, -0.6), 42);
      },
    };
  const shots = full
    ? n % 3 === 1
      ? [
          [2.4, me],
          [2.6, them],
          [2.6, both],
        ]
      : [
          [2.6, them],
          [2.4, me],
          [2.6, both],
        ]
    : [
        [2.4, them],
        [2.2, both],
      ];
  return reel(shots, { words, done, step: dt => cast.step(dt) });
}

// A cup: small, gold, and only made when somebody has won one.
let cup;
function trophy() {
  if (cup) return cup;
  const gold = 0xf2c04a,
    handles = [-1, 1].map(s => tint(new THREE.TorusGeometry(0.045, 0.009, 8, 16), gold).translate(s * 0.085, 0.26, 0));
  cup = new THREE.Mesh(
    merge([
      turned(
        [
          [0.07, 0, 0x2a2030],
          [0.07, 0.05],
          [0.03, 0.06, gold],
          [0.018, 0.13],
          [0.05, 0.17],
          [0.088, 0.25],
          [0.095, 0.33],
          [0.084, 0.33],
          [0.05, 0.2],
        ],
        22,
      ),
      ...handles,
    ]),
    new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.28 }),
  );
  return cup;
}
let paper;
const COLOURS = [0xff6b57, 0xffc94d, 0x6ff0bd, 0x6aa8ff, 0xfff4e0];
function confetti() {
  if (paper) return paper;
  const n = 70;
  paper = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.05, 0.075),
    new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
    n,
  );
  paper.frustumCulled = false;
  paper.bits = Array.from({ length: n }, (_, i) => {
    paper.setColorAt(i, new THREE.Color(COLOURS[i % 5]));
    return {
      a: i * 2.4,
      r: 0.3 + ((i * 0.618) % 1) * 2.2,
      y: 2.4 + ((i * 0.377) % 1) * 2.6,
      v: 0.7 + ((i * 0.71) % 1) * 0.5,
    };
  });
  return paper;
}
const m4 = new THREE.Matrix4(),
  q4 = new THREE.Quaternion(),
  e4 = new THREE.Euler(),
  one = V(1, 1, 1);

// The end of a final. words: [first, second] as HTML.
export function finale(won, title, lines, { words, done }) {
  const cast = new Cast(),
    mine = cast.g.players[0],
    party = won && save.settings.effects !== 'Off';
  let gold = null,
    bits = null,
    t = 0;
  const step = dt => {
    t += dt;
    cast.step(dt);
    if (gold) {
      const hand = cast.poses[0].hands[mine.hand === -1 ? 1 : 0];
      gold.position.copy(hand).multiplyScalar(cast.poses[0].size);
      gold.position.y -= 0.03;
    }
    if (bits) {
      bits.bits.forEach((b, i) => {
        const y = b.y - t * b.v;
        m4.compose(
          V(mine.x + Math.cos(b.a) * b.r + Math.sin(t * 2 + i) * 0.1, y, mine.z + Math.sin(b.a) * b.r),
          q4.setFromEuler(e4.set(t * 3 + i, i, t * 2)),
          one,
        );
        bits.setMatrixAt(i, m4);
      });
      bits.instanceMatrix.needsUpdate = true;
    }
  };
  const close = {
      words: lines[0],
      start() {
        cast.put(0, 0.3, 3.4);
        cast.put(1, -0.5, -3.2);
        cast.finish(won ? 0 : 1);
        cast.eye.set(0.3, won ? 2.2 : 0.4, won ? 0.6 : 2.2);
        if (won) {
          hall.cheer(2.4);
          if (title) scene.add((gold = trophy()));
          if (party) scene.add((bits = confetti()));
        } else hall.cheer(0.8);
      },
      frame(u) {
        // from the front: up and round for the winner, slowly away from the loser
        const a = won ? -0.7 + u * 0.9 : 0.35,
          far = won ? 2.5 : 2.1 + u * 0.7;
        aim(
          V(mine.x + Math.sin(a) * far, won ? 1 : 1.25, mine.z - Math.cos(a) * far),
          V(mine.x, won ? 1.45 : 1.25, mine.z),
          36,
          0.28,
        );
      },
    },
    wide = {
      words: lines[1],
      start: () => hall.cheer(won ? 2 : 1.2),
      frame(u) {
        const k = smooth(u);
        if (won) aim(V(-2.6 - k, 1.5 + k * 1.2, -0.8 - k * 1.6), V(0.6, 1.3, 3.6), 40);
        else aim(V(1.4 + k * 0.6, 1.9 + k * 0.7, 6.8 + k), V(-0.4, 1.1, -1.6), 40); // over your shoulder: they are the one with their arms up
      },
    };
  return reel(
    won
      ? [
          [3.4, close],
          [2.8, wide],
        ]
      : [
          [2.8, close],
          [2.6, wide],
        ],
    {
      words,
      step,
      done() {
        gold?.removeFromParent();
        bits?.removeFromParent();
        done();
      },
    },
  );
}

// The break between two games: you on the chair, the coach in front of you. Behind a screen that is read, so it is drawn at the pace of a menu.
export function breather(coach) {
  const you = new Body(SEAT),
    them = { x: 4.35, z: 1.95, turn: Math.PI / 2 + 0.25, sit: false };
  coach.sit(them);
  coach.mood = 'talk';
  let t = 0;
  props(false);
  const me = {
    calm: true,
    end() {
      if (S.scene === me) S.scene = null;
      props(true);
      chars[1].group.visible = true;
      coach.sit(CHAIR);
    },
    frame(ms, dt) {
      t += dt;
      const pose = you.pose('listen', V(4.35, 1.6, 1.95), t, dt);
      chars[0].update(pose);
      under[0].update(pose);
      coach.wait = 1; // every frame that is drawn
      coach.update(dt, V(5.3, 1.25, 1.7));
      chars[1].group.visible = false;
      aim(V(4.2, 1.55, 5.6), V(4.85, 1.12, 1.8), 36, -0.46);
      hall.update(ms / 1000, dt);
    },
  };
  return (S.scene = me);
}
