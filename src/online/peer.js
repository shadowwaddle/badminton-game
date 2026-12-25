// The real connection: a WebRTC data channel straight between two phones. The free public PeerJS server only introduces them.
// Nothing of the match goes through it, and there is no account: the code itself is the address.
import { Peer } from 'peerjs';
import { PREFIX } from './protocol.js';

const PATIENCE = 14000,
  ANSWER = 6000; // no sign of life from the other phone at all by then: nobody is there
// Servers that tell a phone its own public address. There is no relay for networks that block direct connections: a reliable one costs money.
// To add one, put its { urls, username, credential } here.
const ice = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
// What went wrong, in words the screens know: 'taken', 'nobody', 'blocked', 'offline' or 'old'.
const reason = type =>
  ({
    'unavailable-id': 'taken',
    'peer-unavailable': 'nobody',
    'browser-incompatible': 'old',
    'negotiation-failed': 'blocked',
    webrtc: 'blocked',
  })[type] ?? 'offline';
const fail = why => Object.assign(new Error(why), { why });

function wrap(conn) {
  const link = {
    onMessage: null,
    onClose: null,
    send(text) {
      if (conn.open)
        try {
          conn.send(text);
        } catch {} // closing: the next packet says it all again
    },
    close: () => conn.close(),
  };
  let shut = false;
  const close = () => {
    if (!shut) link.onClose?.();
    shut = true;
  };
  conn.on('data', d => link.onMessage?.(d));
  conn.on('close', close);
  conn.on('error', close);
  return link;
}
// Stay findable: the line to the introducing server drops whenever a phone is put to sleep.
function keepOpen(peer) {
  const again = () => {
    if (!peer.destroyed && peer.disconnected && !document.hidden)
      try {
        peer.reconnect();
      } catch {}
  };
  const timer = setInterval(again, 3000);
  document.addEventListener('visibilitychange', again);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', again);
    peer.destroy();
  };
}
function open(id) {
  return new Promise((yes, no) => {
    if (!globalThis.RTCPeerConnection) return no(fail('old'));
    const peer = new Peer(id, { debug: 0, config: ice }),
      stop = why => {
        clearTimeout(timer);
        peer.destroy();
        no(fail(why));
      },
      timer = setTimeout(() => stop('offline'), PATIENCE);
    peer.once('open', () => {
      clearTimeout(timer);
      peer.off('error', early);
      yes(peer);
    });
    const early = e => stop(reason(e.type));
    peer.on('error', early);
  });
}

// Wait under a code. knock(link) is called for everyone who comes.
export async function wait(code, knock) {
  const peer = await open(PREFIX + code);
  peer.on('error', () => {}); // keepOpen sees to it
  peer.on('connection', c => c.on('open', () => knock(wrap(c))));
  return { close: keepOpen(peer) };
}
// Go to a code. dial() gives a new link each time, so the same guest can come back.
export async function visit(code) {
  const own = `${PREFIX}g-${crypto.getRandomValues(new Uint32Array(2)).join('-')}`,
    peer = await open(own),
    close = keepOpen(peer);
  const dial = () =>
    new Promise((yes, no) => {
      if (peer.disconnected) return no(fail('offline'));
      const conn = peer.connect(PREFIX + code, { serialization: 'raw', reliable: false }),
        end = why => {
          clearTimeout(timer);
          clearTimeout(early);
          peer.off('error', wrong);
          if (why) {
            conn?.close();
            no(fail(why));
          }
        },
        wrong = e => end(reason(e.type)),
        timer = setTimeout(() => end('blocked'), PATIENCE),
        early = setTimeout(() => conn?.peerConnection?.remoteDescription || end('nobody'), ANSWER);
      if (!conn) return end('offline');
      peer.on('error', wrong);
      conn.on('error', wrong);
      conn.on('open', () => {
        end();
        yes(wrap(conn));
      });
    });
  peer.on('error', () => {});
  return { dial, close };
}
