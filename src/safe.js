// Keeping progress safe: the Save page in Settings, the backup code, and playing from the Home Screen.
import { S, save, keep, replaceSave, previous, touchy } from './state.js';
import { blank } from './save.js';
import { makeCode, readCode, describe, worth } from './backup.js';
import './safe.css';

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`),
  btn = (act, label, cls = '') => `<button data-safe="${act}" class="${cls}">${label}</button>`,
  apple =
    /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1),
  installed =
    navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
// Android's own question, held back until there is something to keep
let ask = null;
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  ask = e;
});
// Ask the browser not to clear the save to make room. It may say no, and nothing depends on the answer.
export const protect = () => void navigator.storage?.persist?.().catch(() => {});

// Copying works over plain http too, where the clipboard is not offered.
async function copy(code) {
  try {
    await navigator.clipboard.writeText(code);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = code;
    t.readOnly = true;
    t.className = 'sf-off';
    document.body.append(t);
    t.select();
    t.setSelectionRange(0, code.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      // the code is shown, to be copied by hand
    }
    t.remove();
    return ok;
  }
}
const played = () => save.story?.w.record.length ?? save.career?.played ?? 0;
const marked = () => {
  save.backed = { at: Date.now(), played: played() };
  keep();
};
function last() {
  if (!save.backed) return 'You have not made a backup yet.';
  const n = played() - save.backed.played;
  return `Last backup: ${new Date(save.backed.at).toLocaleDateString()}${n > 0 ? `, ${n} ${n === 1 ? 'match' : 'matches'} ago` : ''}.`;
}
const steps = () =>
  apple
    ? `<ol>${worth(save) ? `<li>Copy your code. The icon starts with an empty save. ${btn('copy', 'Copy my code')}</li>` : ''}
        <li>In Safari, tap <b>Share</b> (it may be behind the <b>•••</b> button), then <b>Add to Home Screen</b>.</li>
        <li>Open Feather from the new icon${worth(save) ? ' and tap <b>I have a backup code</b>' : ''}.</li></ol>`
    : ask
      ? `<p>${btn('install', 'Add to Home Screen', 'main')}</p>`
      : `<ol><li>Open the browser's menu and tap <b>Add to Home screen</b>.</li><li>Open Feather from the new icon.</li></ol>`;

// ---- the Save page
export function savePage(el) {
  let said = '',
    code = '',
    typed = '',
    found = null,
    sure = false; // asked for a reset once
  function draw() {
    const menu = S.mode === 'menu',
      old = menu ? previous() : null;
    el.innerHTML = `
      <p>${keep() ? 'Your progress saves by itself, in this browser on this device only.' : '<b class="sf-bad">This browser is not letting the game save.</b> Copy a code before you close it.'}</p>
      <h3>Back up</h3>
      ${
        worth(save)
          ? `<p>A code holds your player, career and settings. Keep it somewhere else, like your notes. ${last()}</p>
             <div class="sf-row">${btn('copy', 'Copy my code', 'main')}${navigator.share ? btn('send', 'Send it to myself') : ''}</div>`
          : '<p>Nothing to back up yet. Make a player or start a career first.</p>'
      }
      ${code ? `<textarea class="field" readonly rows="3" aria-label="Your code">${code}</textarea>` : ''}
      <p class="sf-said" role="status">${said}</p>
      <h3>Restore</h3>
      ${
        !menu
          ? '<p>Go back to the menu to use a code.</p>'
          : found
            ? `<p>In the code: <b>${esc(describe(found))}</b>.<br>On this device now: <b>${esc(describe(save))}</b>.</p>
               ${worth(save) ? '<p>The code takes the place of what is here.</p>' : ''}
               <div class="sf-row">${btn('no', 'Cancel')}${btn('use', 'Use the code', 'main')}</div>`
            : `<textarea class="field" id="sf-in" rows="2" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Paste your code here">${esc(typed)}</textarea>
               <p class="sf-bad" role="alert"></p>
               <div class="sf-row">${btn('check', 'Restore from code')}${old ? btn('undo', 'Undo last change') : ''}</div>
               ${old ? `<p>Undo brings back: ${esc(describe(old))}.</p>` : ''}`
      }
      ${
        menu && worth(save)
          ? `<h3>Reset game</h3>${
              sure
                ? `<p>This clears <b>${esc(describe(save))}</b>. You make a new player and start from scratch.</p>
                   <div class="sf-row">${btn('keep', 'Keep playing')}${btn('reset', 'Yes, reset', 'main')}</div>`
                : `<p>Clear your player and career, and start from scratch. Sound and controls stay as they are.</p>
                   <div class="sf-row">${btn('reset', 'Reset game')}</div>`
            }`
          : ''
      }
      ${touchy && !installed ? `<h3>Play from the Home Screen</h3>${apple ? '<p>Safari can clear a site you have not opened for a week. An icon on the Home Screen avoids that.</p>' : ''}${steps()}` : ''}`;
  }
  const problem = text => (el.querySelector('.sf-bad[role]').textContent = text);
  const DO = {
    async copy() {
      code = makeCode(save);
      const ok = await copy(code);
      if (ok) marked();
      said = ok ? 'Copied. Now paste it somewhere safe.' : 'Press and hold the code to select and copy it.';
      draw();
    },
    async send() {
      code = makeCode(save);
      try {
        await navigator.share({ title: 'Feather backup', text: code });
        marked();
        said = 'Sent.';
      } catch {
        said = ''; // closed without sending
      }
      draw();
    },
    check() {
      typed = el.querySelector('#sf-in').value;
      if (!typed.trim()) return problem('Paste your code first.');
      const r = readCode(typed);
      if (r.error) return problem(r.error);
      found = r.save;
      draw();
    },
    no() {
      found = null;
      draw();
    },
    use() {
      protect();
      if (replaceSave(found)) return location.reload();
      found = null;
      draw();
      problem('This browser would not save it. Nothing was changed.');
    },
    undo() {
      if (replaceSave(previous())) location.reload();
    },
    reset() {
      if (sure) {
        if (replaceSave(blank(save))) return location.reload();
        sure = false;
        draw();
        return problem('This browser would not save the change. Nothing was reset.');
      }
      sure = true;
      draw();
      el.querySelector('[data-safe=keep]').scrollIntoView({ block: 'nearest' });
    },
    keep() {
      sure = false;
      draw();
    },
    install,
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-safe]');
    if (b) DO[b.dataset.safe]();
  });
  el.addEventListener('focusin', e => e.target.readOnly && e.target.select());
  return () => {
    said = code = typed = '';
    found = null;
    sure = false;
    draw();
  };
}
async function install() {
  const p = ask;
  ask = null; // it can be used once
  await p?.prompt();
  return (await p?.userChoice)?.outcome === 'accepted';
}

// ---- before a career starts: once, on phones, unless it is already played from an icon
export function beforeCareer(go) {
  protect();
  if (save.story || save.homeAsked || installed || !touchy) return go();
  const el = document.createElement('div');
  el.id = 'safe';
  el.className = 'over';
  el.innerHTML = `<div class="dialog sf-card"><h1>Before you start</h1>
    <p>A career takes a while. ${apple ? 'Safari can clear a site you have not opened for a week, so play from an icon on your Home Screen.' : 'With an icon on your Home Screen, Feather opens full screen like an app.'}</p>
    ${steps()}<p class="sf-said" role="status"></p>
    <div class="sf-row">${btn('later', 'Start here anyway')}</div></div>`;
  el.onclick = async e => {
    const act = e.target.closest('[data-safe]')?.dataset.safe;
    if (act === 'copy') {
      const ok = await copy(makeCode(save));
      if (ok) marked();
      el.querySelector('.sf-said').textContent = ok
        ? 'Copied. Now add the icon.'
        : 'It could not be copied. Use Settings, Save instead.';
    }
    if (act === 'install' && !(await install())) return;
    if (act !== 'later' && act !== 'install') return;
    save.homeAsked = true;
    keep();
    el.remove();
    go();
  };
  document.body.append(el);
}
