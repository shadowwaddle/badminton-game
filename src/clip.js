// Clip mode: plays a rally again on a tall picture, films it with its sound, and hands over a video to post. Nothing is filmed during a match: only what
// was drawn anyway is remembered (rallies.js), and the work starts when a clip is asked for.
import * as THREE from 'three';
import { S, $ } from './state.js';
import {
  camera,
  renderer,
  chars,
  under,
  hall,
  shuttle,
  dust,
  spot,
  pulse,
  feet,
  film,
  wearing,
  dress,
} from './stage.js';
import { sfx, tap, unlock } from './audio.js';
import { cover, frames } from './loading.js';
import { sweep } from './juice.js';
import { Rallies, timing, between, FPS } from './rallies.js';
import './clip.css';

export const rallies = new Rallies();
const W = 1080,
  H = 1920,
  OUTRO = 1.5, // seconds of the name at the end
  KINDS = [
    'video/mp4;codecs=avc1.640028,mp4a.40.2',
    'video/mp4;codecs=avc1.4d0028,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm',
  ];
// Can this browser film at all?
export const able = () => !!window.MediaRecorder && !!HTMLCanvasElement.prototype.captureStream && KINDS.some(k => MediaRecorder.isTypeSupported(k)); // prettier-ignore

const el = document.createElement('div');
el.id = 'clip';
el.hidden = true;
el.innerHTML = `<div class="cl-film"><canvas width="${W}" height="${H}"></canvas><video playsinline loop controls hidden></video></div>
  <div class="cl-side"><h2></h2><p></p><div class="cl-bar"><i></i></div><button data-c="share"></button><button data-c="save">Save video</button><button data-c="close"></button></div>`;
document.body.append(el);
const [sheet, video, title, note, bar] = ['canvas', 'video', 'h2', 'p', '.cl-bar'].map(q => el.querySelector(q)),
  pen = sheet.getContext('2d', { alpha: false }),
  key = k => el.querySelector(`[data-c=${k}]`),
  says = (big, small) => ((title.textContent = big), (note.textContent = small));

// ---- the button that offers one, for a few seconds after a good rally
const offer = document.createElement('button');
offer.id = 'clipOffer';
offer.className = 'main';
offer.hidden = true;
offer.textContent = 'Clip that';
$('hud').append(offer);
let gone = 0;
offer.onclick = () => {
  offer.hidden = true;
  open(rallies.last);
};
export function offered(clip) {
  if (!clip || !able() || S.game.live || S.story) return; // an online match does not stop, and a career goes on
  offer.hidden = false;
  gone = performance.now() + 5000;
}
export function tick() {
  if (
    !offer.hidden &&
    (performance.now() > gone || S.game.phase === 'over' || S.game.phase === 'rally' || S.mode !== 'play')
  )
    offer.hidden = true;
}
// anything on any page with this attribute makes a clip of the best rally of the match
export const button = () => (rallies.best && able() ? '<button data-clip>Clip the best rally</button>' : '');
document.addEventListener('click', e => e.target.closest?.('[data-clip]') && rallies.best && open(rallies.best), true);

// ---- the camera, for a tall picture
const eye = new THREE.Vector3(),
  to = new THREE.Vector3(),
  eyeGo = new THREE.Vector3(),
  toGo = new THREE.Vector3();
function shoot(clip, q, hero, cut) {
  const [me, them] = q.at,
    who = clip.final.player;
  let fov = 50,
    rate = 0.16;
  if (hero) {
    // at chest height, in front of whoever hits it and a little to the side
    const p = who ? them : me,
      s = who ? 1 : -1, // towards the net
      aside = clip.final.pt.x - p[0] > 0 ? -1 : 1;
    // never through the net: close to it the camera goes round to the side instead
    const back = Math.min(3.1, Math.max(0.6, Math.abs(p[1]) - 0.45));
    eyeGo.set(p[0] + aside * (1.7 + (3.1 - back) * 0.62), 1.5, p[1] + s * back);
    toGo.set((p[0] + clip.final.pt.x) / 2, Math.max(1.2, clip.final.pt.y * 0.6), p[1]);
    fov = 46;
    rate = 0.05;
  } else {
    // higher than in a match and looking down the court: a tall picture has room for all of it
    eyeGo.set(me[0] * 0.7 + q.sh.x * 0.1, 4.3, me[1] * 0.75 + 6.6);
    toGo.set(me[0] * 0.4 + q.sh.x * 0.25, 0.75, me[1] * 0.45 - 2.2);
  }
  eye.lerp(eyeGo, cut ? 1 : rate);
  to.lerp(toGo, cut ? 1 : rate);
  camera.position.copy(eye);
  camera.fov = fov;
  camera.lookAt(to);
  camera.updateProjectionMatrix();
}

// ---- what is heard: the same sounds as in the match
function hear(e, rival) {
  const far = e.player === 1,
    { x } = e;
  if (e.type === 'hit') {
    sfx.hit(e.kmh, e.q, e.name, e.pt.x, far);
    if (/smash/i.test(e.name) && e.kmh > 200) sfx.crowd('smash', 0.6, !far);
  } else if (e.type === 'split') sfx.split(x, far);
  else if (e.type === 'step') e.burst ? sfx.push(x, far) : sfx.step(e.soft ? 0.1 : 0.24, x, far);
  else if (/^(plant|landed|dive|slide|jump)$/.test(e.type)) sfx[e.type](x, far, e.charge ?? e.hard);
  else if (e.type === 'lunge' || e.type === 'dash') sfx.push(x, far, 0.8);
  else if (e.type === 'point') {
    if (e.why === 'Net') sfx.net();
    else sfx.land(e.spot.x);
    sfx.crowd(e.clean ? 'point' : 'error', Math.min(1, 0.45 + e.shots / 22), e.winner === 0);
    hall.cheer(1.4);
  }
  if (/^(landed|slide|dive)$/.test(e.type)) dust.puff(x, rival, 6);
}

// ---- what is written over it. Kept away from the bottom and the right edge, where the apps put their own buttons.
const DEEP = '#0a0f1b',
  FOAM = '#f3f7fa',
  ICE = '#a9cfe8',
  RED = '#e0525c';
function words(text, x, y, size, { colour = FOAM, align = 'left', weight = 500, most = W - 120 } = {}) {
  pen.font = `${weight} ${size}px 'Shippori Mincho B1', Georgia, serif`;
  pen.letterSpacing = `${size * -0.02}px`;
  pen.textAlign = align;
  pen.shadowColor = 'rgb(6 10 20 / 0.8)';
  pen.shadowBlur = size * 0.24;
  pen.fillStyle = colour;
  pen.fillText(text, x, y, most);
  pen.shadowBlur = 0;
}
// the soft dark shape that the score is written on, too
function plate(x, y, w, h) {
  pen.fillStyle = 'rgb(10 15 27 / 0.78)';
  pen.beginPath();
  pen.roundRect(x, y, w, h, 8);
  pen.fill();
}
// the shuttle of the loading screen, drawn on a grid of 24
const FEATHERS = new Path2D(
    'M12 16 4.2 3.2Q5.6 1.6 7.3 2.4 8.7.9 10.3 1.7 12 .5 13.7 1.7 15.3.9 16.7 2.4 18.4 1.6 19.8 3.2Z',
  ),
  RIBS = new Path2D('M9.6 14.4 7.3 2.4M14.4 14.4 16.7 2.4M12 15V1.6M6.4 7.2Q12 9 17.6 7.2'),
  CORK = new Path2D('M8.5 14.3H15.5L15 18.3A3.05 3.05 0 0 1 9 18.3Z');
function logo(x, y, k) {
  pen.save();
  pen.translate(x, y);
  pen.scale(k, k);
  pen.fillStyle = FOAM;
  pen.fill(FEATHERS);
  pen.strokeStyle = '#7f90a8';
  pen.lineWidth = 0.9;
  pen.stroke(RIBS);
  pen.fillStyle = RED;
  pen.fill(CORK);
  pen.restore();
}
function paint(clip, t, out) {
  pen.drawImage(renderer.domElement, 0, 0, W, H);
  const shots = clip.events.filter(e => e.type === 'hit' && e.t <= t).length + clip.skipped,
    since = t - clip.final.t;
  plate(48, 186, 430, 124);
  logo(66, 206, 3.6);
  words('Feather', 164, 272, 84, { weight: 420 });
  if (since < 0 && shots > 3) {
    const text = `Shot ${shots}`;
    pen.font = "500 58px 'Shippori Mincho B1', Georgia, serif";
    plate(48, 324, 52 + pen.measureText(text).width, 90);
    words(text, 74, 388, 58, { colour: ICE });
  }
  if (since >= 0 && !out) {
    const pop = 1 + 0.35 * Math.exp(-since * 26), // it lands with the hit
      y = 560; // over the wall, clear of the players
    words(clip.final.name, W / 2, y, 168 * pop, { align: 'center', weight: 360 });
    if (clip.final.kmh > 150)
      words(`${clip.final.kmh} km/h`, W / 2, y + 140, 112 * pop, { colour: ICE, align: 'center', weight: 420 });
  }
  if (!out) return;
  pen.globalAlpha = Math.min(0.88, out * 4);
  pen.fillStyle = DEEP;
  pen.fillRect(0, 0, W, H);
  pen.globalAlpha = Math.min(1, out * 4);
  logo(W / 2 - 132, 620, 11);
  words('Feather', W / 2, 1110, 250, { align: 'center', weight: 340 });
  words(`${clip.names[0]} ${clip.end.score[0]} – ${clip.end.score[1]} ${clip.names[1]}`, W / 2, 1230, 68, {
    colour: ICE,
    align: 'center',
  });
  pen.globalAlpha = 1;
}

// ---- playing it for the film
class Reel {
  constructor(clip, onEnd) {
    Object.assign(this, { clip, onEnd, n: -1, k: 0, heard: 0, whipped: false, began: null, out: 0 });
    this.fps = FPS;
    this.calm = false;
    this.time = timing(clip);
    this.length = this.time.at.length / FPS + OUTRO;
    shuttle.past = [];
  }
  end() {} // a tap does not end it
  frame(ms, dt) {
    this.began ??= ms;
    const { clip } = this,
      { at, slow } = this.time,
      s = (ms - this.began) / 1000,
      n = Math.floor(s * FPS),
      f = clip.frames;
    this.out = Math.max(0, s - at.length / FPS);
    this.t = at[Math.min(n, at.length - 1)];
    while (this.k < f.length - 2 && f[this.k + 1].t <= this.t) this.k++;
    const a = f[this.k],
      b = f[this.k + 1],
      q = between(a, b, Math.max(0, Math.min(1, (this.t - a.t) / Math.max(1e-6, b.t - a.t))));
    const { final } = clip;
    if (!this.whipped && this.t > final.t - 0.03) {
      this.whipped = true;
      if (/smash|kill/i.test(final.name)) sfx.whip(1, 0.06, final.x, final.player === 1);
      shuttle.past = []; // the streak starts at the racket
    }
    for (; this.heard < clip.events.length && clip.events[this.heard].t <= this.t; this.heard++) {
      const e = clip.events[this.heard];
      hear(e, q.at[e.player === 1 ? 1 : 0][1]);
    }
    const hero = this.t >= slow[0] && this.t < slow[1];
    this.pose(ms, dt, q, hero, n < 1 || hero !== this.hero);
    this.hero = hero;
    if (this.t > final.t && this.t < final.t + 0.12 && final.kmh > 200) {
      camera.position.x += Math.sin(ms * 0.09) * 0.03;
      camera.position.y += Math.cos(ms * 0.11) * 0.03;
    }
    shuttle.update(q.sh, dt, camera, this.t > final.t && this.t < final.t + 0.35 ? final.kmh : 0);
    bar.firstChild.style.transform = `scaleX(${Math.min(1, s / this.length)})`;
  }
  pose(ms, dt, q, hero, cut) {
    q.poses.forEach((p, i) => {
      chars[i].update(p);
      under[i].update(p);
    });
    shoot(this.clip, q, hero, cut);
    dust.update(dt);
    hall.update(ms / 1000, dt);
  }
  // the picture has just been drawn
  drawn() {
    paint(this.clip, this.t, this.out);
    if (this.out >= OUTRO) this.onEnd();
  }
}

let now = null; // the clip that is being made or shown
async function open(clip) {
  if (now || !clip) return;
  const me = (now = { clip, was: { scene: S.scene, kits: wearing(), venue: hall.now() }, file: null, url: null });
  unlock();
  await cover({ title: 'Your clip', least: 500 }, async () => {
    await Promise.all([500, 700].map(w => document.fonts.load(`${w} 40px 'Shippori Mincho B1'`)));
    clip.kits.forEach((k, i) => dress(i, k));
    hall.venue(clip.venue);
    film([W, H]);
    for (const o of [spot, pulse, feet]) o.visible = false;
    for (const o of [shuttle.g, shuttle.shadow, shuttle.trail]) o.visible = true;
    clip.skipped = Math.max(0, clip.end.shots - clip.events.filter(e => e.type === 'hit').length);
    says('Making your clip', 'It plays once while it is being filmed.');
    el.className = 'making';
    video.hidden = true;
    sheet.hidden = el.hidden = false;
    key('close').textContent = 'Cancel';
    sweep();
    // both views are drawn once before the film starts, or it would stutter where each is first seen
    const reel = new Reel(clip),
      ends = [0, clip.frames.findIndex(q => q.t >= clip.final.t)];
    let n = 0;
    S.scene = {
      calm: false,
      end() {},
      frame: ms => (reel.pose(ms, 0, clip.frames[ends[n % 2]], ends[n % 2] > 0, true), n++),
      drawn: () => paint(clip, clip.frames[0].t, 0),
    };
    await frames(12);
    ends[1] = 0;
    n = 0;
  });
  if (now !== me) return;
  S.hold = true;
  try {
    record(me);
  } catch (e) {
    lost(e);
  }
}
const lost = e => {
  console.warn('clip', e);
  stop();
  says('That did not work', 'This browser could not make the video.');
  el.className = 'failed';
  key('close').textContent = 'Back';
};
function record(me) {
  const kind = KINDS.find(k => MediaRecorder.isTypeSupported(k)),
    stream = sheet.captureStream(FPS);
  me.stream = stream;
  for (const track of tap(true)?.getAudioTracks() ?? []) stream.addTrack(track);
  const parts = [],
    rec = (me.rec = new MediaRecorder(stream, { mimeType: kind, videoBitsPerSecond: 12e6, audioBitsPerSecond: 160e3 }));
  rec.ondataavailable = e => e.data.size && parts.push(e.data);
  rec.onerror = e => lost(e.error);
  rec.onstop = () => {
    if (now !== me || me.failed) return;
    const type = (parts[0]?.type || rec.mimeType || kind).split(';')[0];
    if (!parts.length) return lost('nothing was filmed');
    me.file = new File(
      parts,
      `feather-${me.clip.final.name.toLowerCase().replace(/\W+/g, '-')}.${/mp4/.test(type) ? 'mp4' : 'webm'}`,
      { type },
    );
    done(me);
  };
  rec.onstart = () => {
    if (now !== me || me.failed) return;
    S.scene = new Reel(me.clip, () => {
      S.scene = { calm: true, end() {}, frame() {} }; // nothing moves behind the finished video
      if (rec.state !== 'inactive') rec.stop();
    });
  };
  rec.start();
}
function stop() {
  tap(false);
  if (!now) return;
  now.failed = true;
  if (now.rec && now.rec.state !== 'inactive') now.rec.stop();
  now.stream?.getTracks().forEach(t => t.stop());
  S.scene = { calm: true, end() {}, frame() {} };
}
function done(me) {
  tap(false);
  me.stream.getTracks().forEach(t => t.stop());
  me.url = URL.createObjectURL(me.file);
  video.src = me.url;
  video.hidden = false;
  sheet.hidden = true;
  video.play().catch(() => {});
  const can = !!navigator.canShare?.({ files: [me.file] });
  el.className = can ? 'done can' : 'done';
  key('share').textContent = 'Share';
  key('close').textContent = 'Done';
  says('Your clip', can ? 'Share it to Instagram, or save it to Photos.' : 'Save it, then post it from your photos.');
}
// Everything back as it was, at once.
export function drop() {
  const me = now;
  if (!me) return;
  stop();
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (me.url) setTimeout(() => URL.revokeObjectURL(me.url), 60e3); // a download may still be reading it
  film(null);
  me.was.kits.forEach((k, i) => dress(i, k));
  hall.venue(me.was.venue);
  S.scene = me.was.scene;
  S.hold = false;
  shuttle.past = [];
  el.hidden = true;
  now = null;
}
el.addEventListener('click', async e => {
  const what = e.target.closest('[data-c]')?.dataset.c;
  if (what === 'close') cover({}, drop);
  if (what === 'share') await navigator.share({ files: [now.file] }).catch(() => {}); // changed their mind
  if (what === 'save') {
    const a = document.createElement('a');
    a.href = now.url;
    a.download = now.file.name;
    a.click();
  }
});
// half a film is no film
document.addEventListener('visibilitychange', () => {
  if (document.hidden && now && el.className === 'making') lost('left the page');
});
