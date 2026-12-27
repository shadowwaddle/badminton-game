// What the player sees, hears and feels when something happens in the match. The rules only announce events; everything here is for show.
import * as THREE from 'three';
import { sfx } from './audio.js';
import { S, $, save, touchy } from './state.js';
import { camera, hall, dust, pulse } from './stage.js';
import { react } from './juice.js';

function say(big, small, secs) {
  const c = $('call');
  c.textContent = big;
  const s = document.createElement('small');
  s.textContent = small;
  c.append(s);
  S.callUntil = performance.now() + secs * 1000;
}
export function handle(e, { rival, demo }) {
  const loud = S.mode === 'play',
    who = S.game.players[e.player],
    x = who?.x ?? 0,
    far = e.player === 1;
  if (loud && e.type !== 'pivot') react(e);
  if (e.type === 'pivot') {
    dust.puff(x, who.z, 5);
    if (loud) sfx.push(x, far, 0.5);
    return;
  }
  if (e.type === 'landed') dust.puff(x, who.z, 5);
  else if (e.type === 'slide') dust.puff(x, who.z, 9, (who.lungeDir?.x ?? 0) * 0.8, (who.lungeDir?.z ?? 0) * 0.8);
  else if (e.type === 'plant' && e.hard) dust.puff(x, who.z, 3);
  if (e.type === 'hit') {
    if (!loud) return;
    sfx.hit(e.kmh, e.q, e.name, e.pt.x, far);
    card(e.name, e.kmh, e.player === 0);
    $('rally').textContent = `Shot ${S.game.shots}`;
    if (e.player === 0) meter(e.err, e.held);
    const clean = e.player === 0 && Math.abs(e.err) <= who.perfect && !e.held;
    if (clean && save.settings.effects !== 'Off') {
      const b = $('burst'),
        v = new THREE.Vector3(e.pt.x, e.pt.y, e.pt.z).project(camera);
      b.style.left = `${(v.x + 1) * 50}%`;
      b.style.top = `${(1 - v.y) * 50}%`;
      b.classList.remove('go');
      void b.offsetWidth;
      b.classList.add('go');
    }
  } else if (e.type === 'feed' && loud) sfx.hit(40, 0.5, 'feed', x, far);
  else if ((e.type === 'caught' || e.type === 'pick') && loud) sfx.swish(0.12, x);
  else if (e.type === 'whiff' && loud) {
    sfx.swish(0.3, x);
    if (e.player === 0) {
      card('Missed', 0, false);
    }
  } else if (e.type === 'fooled' && loud) {
    sfx.crowd('save', 0.4);
    $('timing').textContent = 'Wrong-footed!';
    $('timing').className = 'held';
  } else if (e.type === 'stuck') {
    if (loud && e.player === 0) {
      S.quickAt = S.game.now;
      pulse.material.color.set(0xff8a5c);
    }
  } else if (e.type === 'quick' && loud) {
    S.quickAt = S.game.now;
    pulse.material.color.set(0x6ff0bd);
  } else if (e.type === 'split' && loud) sfx.split(x, far);
  else if (e.type === 'step' && e.burst) {
    dust.puff(x, who.z, 2);
    if (loud) sfx.push(x, far);
  } else if (e.type === 'step' && loud) sfx.step(e.soft ? 0.1 : far ? 0.2 : 0.26, x, far);
  else if (loud && /^(plant|landed|dive|slide|jump)$/.test(e.type)) sfx[e.type](x, far, e.charge ?? e.hard);
  else if ((e.type === 'lunge' || e.type === 'dash') && loud) sfx.push(x, far, e.type === 'dash' ? 1 : 0.75);
  else if (e.type === 'charge' && loud) sfx.load(x, far);
  else if (e.type === 'jarred' && loud) sfx.jarred(e.by, x, far);
  else if (e.type === 'point') {
    const joy = Math.min(1, 0.25 + e.shots / 22 + (e.clean ? 0.2 : 0));
    hall.cheer(joy * 1.6);
    if (!loud) return;
    if (e.why === 'Net') sfx.net();
    else sfx.land(e.spot.x);
    if (e.clean) sfx.crowd('point', joy, e.winner === 0);
    else sfx.crowd('error', joy, e.winner === 0);
    say(
      e.clean ? (e.winner === 0 ? 'Your point' : `${rival}'s point`) : e.why,
      e.clean ? `${e.why}, ${e.shots} shots` : e.winner === 0 ? 'Your point' : `${rival}'s point`,
      1.6,
    );
    if (e.clean && (e.shots >= 9 || /smash|kill/i.test(e.why))) S.replayDue = S.game.now + 0.8;
  } else if (e.type === 'game' && loud)
    say(e.winner === 0 ? 'Game to you' : `Game to ${rival}`, `${e.score[0]} – ${e.score[1]}`, 3);
  else if (e.type === 'match') {
    if (!loud) {
      S.game = demo();
      return;
    }
    say(
      e.winner === 0 ? 'You win the match' : `${rival} wins the match`,
      touchy ? '' : 'Enter to play again, Esc for the menu',
      1e6,
    );
  } else if (e.type === 'next') {
    $('rally').textContent = '';
  }
}
export function card(name, kmh, mine) {
  $('shot').textContent = name;
  if (kmh) {
    const s = document.createElement('small');
    s.textContent = `${kmh} km/h`;
    $('shot').append(s);
  }
  $('card').className = mine ? 'on mine' : 'on';
  S.meterUntil = performance.now() + 1500;
}
function meter(err, held) {
  // a dot springs out from the middle of the line to where the swing met the shuttle
  const me = S.game.players[0],
    perfect = Math.abs(err) <= me.perfect,
    dot = $('needle');
  dot.style.left = `${50 + Math.max(-1, Math.min(1, err / me.window)) * 48}%`;
  dot.classList.remove('go');
  void dot.offsetWidth;
  dot.classList.add('go');
  $('timing').textContent = perfect
    ? 'Perfect'
    : `${Math.abs(err) < me.perfect * 2 ? 'A touch ' : ''}${err < 0 ? 'early' : 'late'}`.replace(/^./, c =>
        c.toUpperCase(),
      );
  $('timing').className = perfect ? 'perfect' : '';
  if (held) {
    $('timing').textContent = err > 0.02 ? 'Held too long' : 'Held';
    $('timing').className = 'held';
  }
}
