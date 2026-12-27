// The screens, as HTML. Nothing here changes the career: buttons carry data-do, and index.js acts on them.
import * as career from '../index.js';
import { STATS } from '../../stats.js';
import { heightOf, reachOf, said } from '../../heights.js';
import { esc, hex, face, lookOf, nameOf, btn, meter, fill } from './html.js';

export function create(ui, past = []) {
  const d = ui.draft,
    look = career.playerLook(career.newCareer({ ...d, seed: 1 }));
  return `<div class="cr-panel cr-create">
    <div class="cr-me">${face(look, 'neutral', 'big')}<input id="cr-name" maxlength="12" autocomplete="off" enterkeyhint="done" placeholder="Your name" value="${esc(d.name)}"></div>
    <div class="cr-form">
      <h2>New career</h2>
      <p>Eight years, from a school hall to the Concord Games. You start with a borrowed racket and nobody watching.</p>
      ${levels(d.diff ?? 'medium')}
      ${btn('design', 'Design your player', 'cr-main')}
      <div class="cr-row">${btn('menu', 'Back')}${past.length ? btn('room', 'Trophy room') : ''}${btn('start', 'Start', 'cr-main')}</div>
    </div></div>`;
}

// easy, medium or hard, with what it means
const levels = on =>
  `<div class="cr-levels" role="group" aria-label="Difficulty">${Object.entries(career.DIFFS)
    .map(([id, d]) => btn('diff', d.label, id === on ? 'on' : '', `data-key="${id}" aria-pressed="${id === on}"`))
    .join(
      '',
    )}</div><p class="cr-note cr-level">${career.DIFFS[on].note} The game runs at the same speed on all three.</p>`;

export function title(c) {
  const ch = career.chapter(c),
    k = career.coach(c);
  return `<div class="cr-card">
    <small>Chapter ${ch.n} of 5 · Age ${career.age(c)}${c.again ? ` · Season ${c.again + 1}` : ''}</small>
    <h1>${career.TITLES[ch.n]}</h1>
    <h3>${ch.place}</h3>
    <p>${c.again ? 'Same calendar, same rivals, one year wiser. They remember you too.' : ch.blurb}</p>
    ${ch.need ? `<p><b class="cr-verdict">Finish in the top ${ch.need.rank} of the ${ch.table.toLowerCase()} table to move on.</b></p>` : ''}
    <div class="cr-cast">${face(career.playerLook(c))}<span>Coach: ${k.name}</span>${face(k.look, 'neutral')}</div>
    ${c.seasons ? levels(career.diffId(c)) : ''}
    <div class="cr-row">${btn('menu', 'Menu')}${btn('next', 'Begin', 'cr-main')}</div></div>`;
}

const chips = changes =>
  changes
    .map(([label, v]) => {
      const training = label.includes('training') || label.includes(' up to ') || label.startsWith('Coach:'),
        good = label === 'Strain' ? v < 0 : v > 0;
      return `<b class="cr-chip ${good || training ? 'good' : 'bad'}">${esc(label)}${training ? '' : ` ${v > 0 ? '+' : ''}${v}`}</b>`;
    })
    .join('');
export function event(c, item) {
  const e = career.EVENT[item.id],
    who = career.speaker(c, e.who),
    done = item.done,
    net = done ? done.changes.reduce((s, [l, v]) => s + (l === 'Strain' ? -v : Math.sign(v)), 0) : 0,
    mood = done
      ? net > 0
        ? 'happy'
        : net < 0
          ? 'sad'
          : 'neutral'
      : e.who === 'nico' && c.nico < -25
        ? 'angry'
        : 'neutral';
  return `<div class="cr-talk">
    <figure>${face(who.look, mood, 'big')}<figcaption>${who.name}</figcaption></figure>
    <div class="cr-panel cr-speech">
      ${
        done
          ? `<p class="cr-out">${fill(c, done.outcome)}</p><div class="cr-chips">${chips(done.changes)}</div>
             <div class="cr-row">${btn('next', 'Carry on', 'cr-main')}</div>`
          : `<p>${fill(c, e.text)}</p><div class="cr-choices">${e.choices
              .map(([label], i) =>
                btn('choose', fill(c, label), '', `data-i="${i}" ${career.canChoose(c, e, i) ? '' : 'disabled'}`),
              )
              .join('')}</div>`
      }
    </div></div>`;
}

// what each number is for, in a few words
const HELP = {
  Energy: 'Under 35 your legs are slower in matches. Training under 40 counts less and risks injury.',
  Form: 'Above 50 lifts every stat in a match, below 50 lowers it, by up to half a point.',
  Coins: 'Pay for lessons, physio and stat points.',
  Rep: 'Opens coaches, sponsors and the academy. Wins and titles raise it.',
  Grades: 'Below 35 costs you a slot for extra study. A college scholarship needs 55.',
  Strain: 'Above 35 you may get injured. Rest or see the physio.',
  Family: 'At 70 they slip you 8 coins a week. Under 30 your form suffers.',
  Jo: 'At 75 Jo films your opponents for you. Under 30 your form suffers.',
};
export { HELP };
function status(c) {
  const list = [
    ['Energy', c.energy, c.energy < 35],
    ['Form', c.form, c.form < 40],
    ['Strain', c.strain, c.strain > 35],
    ['Rep', c.rep],
    career.chapter(c).school && ['Grades', c.grades, c.grades < 45],
    ['Family', c.family, c.family < 30],
    ['Jo', c.friend, c.friend < 30],
  ].filter(Boolean);
  return `<div class="cr-status">${list
    .map(([k, v, warn]) => btn('help', `${k} <b>${Math.round(v)}</b>`, warn ? 'warn' : '', `data-key="${k}"`))
    .join('')}</div>`;
}

function calendar(c) {
  const weeks = career.chapter(c).weeks;
  return `<ol class="cr-cal">${weeks
    .map(
      (w, i) =>
        `<li class="${i < c.week ? 'done' : i === c.week ? 'now' : ''} ${w.play?.kind ?? ''}" title="${w.play?.name ?? 'Training'}"><span>${w.month}</span><b>${w.play ? { cup: 'Cup', tie: 'Tie', match: 'Match' }[w.play.kind] : '·'}</b></li>`,
    )
    .join('')}</ol>`;
}

// what changes, as a list: "Full smash 288 → 302 km/h", green for better and red for worse
const list = rows =>
  `<ul class="cr-changes">${rows
    .map(r => `<li class="${r.good ? 'good' : 'bad'}"><span>${r.label}</span><b>${r.from} → ${r.to}</b></li>`)
    .join('')}</ul>`;
const { numbers } = career;
const mainNow = (c, k) => numbers.number(numbers.MAIN[k], c.stats, c.traits, c.look.height),
  mainNext = (c, k) => numbers.nextPoint(c, k)[0]?.to ?? '';
const points = c => {
  const left = career.room(c);
  return `<p class="cr-points"><b>${career.spent(c)} / ${career.budget(c)}</b> points this chapter · ${
    left ? `<em>${left} left</em>` : '<em>all spent</em>. Give one up to move it.'
  }</p>`;
};
export function trait(c, item) {
  const n = c.traits.length + 1;
  return `<header>${btn('menu', 'Menu')}<div class="cr-title"><h2>Choose a trait</h2><span>${n} of ${career.MOST}, from your ${item.few ? 'two best stats, after a wildcard' : 'three best stats'}. Yours for good.</span></div></header>
    <div class="cr-ways cr-traits">${career
      .offered(c, item.few ? 2 : 3)
      .map(id => traitCard(c, id, btn('trait', `Become ${an(career.TRAITS[id].name)}`, 'cr-main', `data-key="${id}"`)))
      .join('')}</div>`;
}
const an = name => `${/^[AEIOU]/.test(name) ? 'an' : 'a'} ${name}`;
const traitCard = (c, id, button, instead) => {
  const t = career.TRAITS[id];
  return `<section class="cr-panel"><h3>${t.name}</h3><small>${STATS[t.stat]} ${c.stats[t.stat]} · ${t.tag}</small>${list(numbers.withTrait(c, id, instead))}${button}</section>`;
};
// give one trait back for another, once
export function swap(c, ui) {
  if (!ui.swap)
    return `<header>${btn('close', 'Back')}<div class="cr-title"><h2>Swap a trait</h2><span>Once in a career. Which one goes?</span></div></header>
    <div class="cr-ways cr-traits">${c.traits
      .map(id => {
        const [good, bad] = career.says(id);
        return `<section class="cr-panel"><h3>${career.TRAITS[id].name}</h3><ul class="cr-changes"><li class="good"><span>${good}</span></li><li class="bad"><span>${bad}</span></li></ul>${btn('giveUp', 'This one goes', '', `data-key="${id}"`)}</section>`;
      })
      .join('')}</div>`;
  return `<header>${btn('close', 'Back')}<div class="cr-title"><h2>In place of ${career.TRAITS[ui.swap].name}</h2><span>What changes from how you play today</span></div></header>
    <div class="cr-ways cr-traits">${career
      .offered(c)
      .map(id =>
        traitCard(
          c,
          id,
          btn('swapFor', `Become ${an(career.TRAITS[id].name)}`, 'cr-main', `data-key="${id}"`),
          ui.swap,
        ),
      )
      .join('')}</div>`;
}
const NEXT_TRAIT = { 0: 'the end of chapter 1', 1: 'the end of chapter 2', 2: 'the end of chapter 4' };
const myTraits = c =>
  `<h3>Traits <small>${c.traits.length} of ${career.MOST}</small></h3>${c.traits
    .map(id => {
      const [good, bad] = career.says(id);
      return `<div class="cr-item mine"><div><h4>${career.TRAITS[id].name}</h4><p class="cr-good">${good}</p><p class="cr-bad">${bad}</p></div></div>`;
    })
    .join('')}${
    c.traits.length < career.MOST
      ? `<p class="cr-note">The next one comes at ${NEXT_TRAIT[c.traits.length]}. Your three highest stats decide what you are offered: now ${career
          .offered(c)
          .map(id => `<em>${career.TRAITS[id].name}</em>`)
          .join(', ')}.</p>`
      : ''
  }${career.canSwap(c) ? btn('swap', 'Swap one, once in your career', 'cr-wide') : c.ch >= 4 && c.swapped ? '<p class="cr-note">You have made your one swap.</p>' : ''}`;

const pull = p =>
  !p
    ? 'at your limit'
    : p > 1.05
      ? 'learning fast'
      : p > 0.6
        ? 'learning steadily'
        : p > 0.3
          ? 'learning slowly: ahead for your age'
          : 'far ahead for your age, and barely learning';
function activities(c, ui) {
  if (ui.pick) {
    const k = career.coach(c),
      stat = ui.stat;
    if (stat) {
      const drill = ui.pick === 'train' && career.DRILL_FOR[stat],
        left = career.room(c) - 1,
        each = (ui.pick === 'lesson' ? career.LESSON : career.TRAIN) * career.pace(c, stat),
        more = Math.max(1, Math.ceil((1 - c.xp[stat]) / each));
      return `<h3>${STATS[stat]} ${c.stats[stat]} → ${c.stats[stat] + 1} <span>${Math.round(c.xp[stat] * 100)}% there</span></h3>
        ${list(numbers.nextPoint(c, stat))}
        <p class="cr-note">About ${more} ${ui.pick === 'lesson' ? 'lesson' : 'session'}${more > 1 ? 's' : ''} away. It takes 1 of your ${left + 1} free points and leaves ${left} for everything else.</p>
        <div class="cr-row">${btn('back', 'Back')}${drill ? btn('drill', 'Play the drill', 'cr-main') + btn('skip', 'Just train') : btn('skip', ui.pick === 'lesson' ? `Lesson: ${career.lessonPrice(c)}c` : 'Train', 'cr-main')}</div>`;
    }
    return `<h3>${ui.pick === 'train' ? 'Train what?' : `Lesson with ${k.name}: ${career.lessonPrice(c)} coins`}</h3>
      <div class="cr-focus">${Object.entries(STATS)
        .map(([id, label]) =>
          btn(
            'stat',
            `${label} ${c.stats[id]}${k.spec.includes(id) ? '<i>★</i>' : ''}<small>${career.growBlock(c, id) ?? `${numbers.WORD[id]} ${mainNext(c, id)}`}</small>`,
            '',
            `data-key="${id}" ${career.pace(c, id) ? '' : 'disabled'}`,
          ),
        )
        .join('')}${btn('back', 'Back')}</div>
      ${points(c)}
      <p class="cr-note">★ 25% more with this coach. ${career.room(c) ? `You are ${pull(Math.max(...Object.keys(STATS).map(s => career.pace(c, s))))} right now.` : 'Give a point up under Stats.'}</p>`;
  }
  const play = career.nextPlay(c),
    full = c.used >= career.SLOTS;
  return `<h3>This week <span>${c.used}/${career.SLOTS}</span></h3>
    <div class="cr-acts">${career
      .available(c)
      .map(a => {
        const e = a.energy > 0 ? `+${a.energy}` : `${a.energy}`;
        return btn(
          'act',
          `${a.label}<small>${a.why && a.why !== 'Week is full' ? a.why : `${e} energy${a.cost ? ` · ${a.cost}c` : a.id === 'work' ? ` · +${career.workPay(c)}c` : ''}`}</small>`,
          '',
          `data-key="${a.id}" ${a.why ? 'disabled' : ''} title="${a.note}"`,
        );
      })
      .join('')}</div>
    <p class="cr-said">${esc(ui.said || (full ? 'That is your week.' : play ? `Coming up: ${play.name}. Two things first.` : 'Pick two things to do.'))}</p>
    <div class="cr-row">${btn('next', play ? `To the ${play.kind === 'cup' ? 'draw' : 'match'}` : full ? 'End the week' : 'Skip the rest', full || play ? 'cr-main' : '')}</div>`;
}

const TABS = ['Stats', 'Gear', 'Coach', 'Rivals', 'Phone', 'Table'];
function side(c, ui) {
  const unread = c.feed.filter(m => m.new).length;
  return `<nav class="cr-tabs">${TABS.map(t =>
    btn(
      'tab',
      t === 'Phone' && unread ? `${t} <b>${unread > 9 ? '9+' : unread}</b>` : t,
      ui.tab === t ? 'on' : '',
      `data-key="${t}"`,
    ),
  ).join('')}</nav><div class="cr-body">${PANELS[ui.tab](c, ui)}</div>`;
}
// what there is to save up for, from chapter 3
function savings(c) {
  const x = career.extras,
    row = (kind, i) =>
      `<div class="cr-item ${i.using ? 'mine' : ''}"><i class="${kind === 'kit' ? 'cr-shirt' : 'cr-racket'}" style="--a:${hex(kind === 'kit' ? i.wear.shirt : i.paint[0])};--b:${hex(kind === 'kit' ? i.wear.second : i.paint[1])}"></i>
      <div><h4>${i.name}</h4>${i.note ? `<p>${i.note}</p>` : ''}</div>
      ${btn('wear', i.why ?? (i.using ? 'Take off' : i.have ? 'Wear' : `${i.price}c`), '', `data-kind="${kind}" data-key="${i.id}" ${i.why ? 'disabled' : ''}`)}</div>`,
    list = kind =>
      x
        .shop(c, kind)
        .map(i => row(kind, i))
        .join(''),
    gym = x.nextGym(c),
    team = x.PHYSIO;
  if (c.ch < 3) return '';
  return `<h3>Home gym</h3>
    ${c.extras.gym ? `<p class="cr-note">Level ${c.extras.gym}: training counts ${Math.round((x.gymBoost(c) - 1) * 100)}% more. The season limit stays.</p>` : ''}
    ${gym ? `<div class="cr-item"><div><h4>${gym.name} <small>level ${gym.level}</small></h4><p>${gym.note}</p><p class="cr-note">Training counts ${Math.round(x.GYM_GAIN * gym.level * 100)}% more, inside the season limit.</p></div>${btn('gym', gym.why ?? `${gym.price}c`, '', gym.why ? 'disabled' : '')}</div>` : c.extras.gym < x.GYM.length ? '<p class="cr-note">The next level opens in a later chapter.</p>' : ''}
    ${x.physioOpen(c) ? `<h3>Your team</h3><div class="cr-item ${c.extras.physio ? 'mine' : ''}"><div><h4>${team.name}</h4><p>${team.note}</p><p class="cr-note">Strain -${team.ease} every week. ${team.wage}c a week, and leaves if you cannot pay.</p></div>${btn('team', c.extras.physio ? 'Let go' : c.coins < team.wage ? `${team.wage}c` : 'Hire', '', !c.extras.physio && c.coins < team.wage ? 'disabled' : '')}</div>` : ''}
    <h3>Special kits <small>only for show</small></h3>${list('kit')}
    <h3>Racket paint <small>only for show</small></h3>${list('paint')}`;
}
// what somebody's height adds to a stat, to put behind the number
const plus = (id, k) => {
  const v = heightOf(id).stats[k] ?? 0;
  return v ? `<i class="cr-plus ${v > 0 ? 'cr-good' : 'cr-bad'}">${v > 0 ? '+' : ''}${v}</i>` : '';
};
const myHeight = c => {
  const id = c.look.height,
    h = heightOf(id);
  return `<div class="cr-stat"><span>Reach<small>${numbers.number('reach', c.stats, c.traits, id)}</small></span><div>${meter(reachOf(id))}</div><b>${reachOf(id)}</b></div>
    <p class="cr-note"><em>${h.name}, ${said(id)}.</em> ${h.tag}${Object.keys(h.stats).length ? ' The small numbers are what your height adds or takes.' : ''}${career.grown(c) ? '' : ' You can choose your height once: Gear, Change your look.'}</p>`;
};
const PANELS = {
  Stats: (c, ui) =>
    points(c) +
    Object.entries(STATS)
      .map(([k, label]) => {
        const n = c.stats[k],
          why = career.campBlock(c, k);
        return `<div class="cr-stat"><span>${label}<small>${numbers.WORD[k]} ${mainNow(c, k)}</small></span><div>${meter(n)}<i class="cr-xp" style="--p:${c.xp[k]}"></i></div><b>${n}${plus(c.look.height, k)}</b>
        ${
          career.room(c)
            ? btn(
                'buy',
                why ?? `+1: ${career.price(c, k)}c`,
                'cr-buy',
                `data-key="${k}" aria-label="Training camp: ${label}" ${why ? 'disabled' : ''}`,
              )
            : btn(
                'drop',
                ui.drop === k ? 'Sure?' : 'Give up 1',
                `cr-buy cr-drop ${ui.drop === k ? 'on' : ''}`,
                `data-key="${k}" ${career.canDrop(c, k) ? '' : 'disabled'}`,
              )
        }</div>${ui.drop === k && career.canDrop(c, k) ? list(numbers.nextPoint(c, k, -1)) + '<p class="cr-note">The practice in it is gone. The point is free for another stat.</p>' : ''}`;
      })
      .join('') +
    myHeight(c) +
    myTraits(c) +
    `<p class="cr-note">Training fills the thin bar. A training camp buys a whole point with coins: ${career.CAMPS - c.camps} left this season. No stat passes ${career.limit(c)} in this chapter, and the points you can have grow with every chapter, to ${career.CHAPTERS.at(-1).budget} of a possible 70.</p>`,
  Gear(c) {
    const { gear } = career,
      effect = x =>
        Object.entries(x.stats)
          .map(([k, v]) => `${STATS[k]} ${v > 0 ? '+' : ''}${v}`)
          .join(', ') || 'No surprises',
      shelf = kind =>
        gear
          .shelf(c, kind)
          .map(
            x =>
              `<div class="cr-item ${x.using ? 'mine' : ''}">${x.paint ? `<i class="cr-racket" style="--a:${hex(x.paint[0])};--b:${hex(x.paint[1])}"></i>` : '<i class="cr-shoe"></i>'}
              <div><h4>${x.name}</h4><p>${effect(x)}. ${x.note}</p></div>
              ${btn('gear', x.using ? 'In use' : (x.why ?? (x.have ? 'Use' : `${x.price}c`)), '', `data-kind="${kind}" data-key="${x.id}" ${x.why || x.using ? 'disabled' : ''}`)}</div>`,
          )
          .join(''),
      now = gear.deals(c),
      net = career.weekly(c) - (c.extras.physio ? career.extras.PHYSIO.wage : 0);
    return `${btn('design', 'Change your look', 'cr-wide')}
      <h3>Sponsors</h3>
      ${now.map(d => `<div class="cr-item mine"><div><h4>${d.name} <small>${d.kind === 'racket' ? 'your racket' : 'on your shirt'}</small></h4><p>${d.task}: <em>${Math.min(d.done, d.of)}/${d.of}</em>. +${d.weekly}c a week, ${d.bonus}c when the season ends${d.met ? ', earned' : ''}.</p></div></div>`).join('')}
      ${gear
        .offers(c)
        .map(
          o =>
            `<div class="cr-item"><div><h4>${o.name} <small>${o.kind === 'racket' ? `plays with their ${gear.item('racket', o.gives[c.ch]).name}` : 'name on your shirt'}</small></h4><p>"${o.pitch}"</p><p class="cr-note">${o.task} this season · +${o.weekly}c a week · ${o.bonus}c bonus. Fall short and your reputation drops.</p></div>${btn('sign', o.why ?? 'Sign', o.why ? '' : 'cr-main', `data-key="${o.id}" ${o.why ? 'disabled' : ''}`)}</div>`,
        )
        .join('')}
      ${net ? `<p class="cr-note">Every week: ${net > 0 ? '+' : ''}${net} coins after stipend, sponsors, travel${c.extras.physio ? ' and your physio' : ''}.</p>` : ''}
      <h3>Rackets</h3>${shelf('racket')}<h3>Shoes</h3>${shelf('shoes')}${savings(c)}`;
  },
  Coach: c =>
    Object.entries(career.COACHES)
      // yours first, then those who would have you
      .sort(([a], [b]) => (b === c.coach) - (a === c.coach) || !!career.coachBlock(c, a) - !!career.coachBlock(c, b))
      .map(([id, k]) => {
        const block = career.coachBlock(c, id),
          mine = c.coach === id,
          trust = c.trust[id] ?? 0;
        if (block && !mine && id === 'bao' && !c.flags.bao) return '';
        return `<div class="cr-person ${mine ? 'mine' : ''}">${face(k.look, mine && trust >= 60 ? 'happy' : 'neutral')}
          <div><h4>${k.name} <small>${k.title}</small></h4>
          <p>"${k.creed}"</p>
          <p class="cr-note">Teaches ${k.spec.map(s => STATS[s].toLowerCase()).join(', ')} · lesson ${Math.round(k.price * (c.ch >= 4 ? 1.3 : 1))}c</p>
          <p class="cr-note">${mine ? `Trust ${trust}. At 60: ${k.perk.label}${trust >= 60 ? ' (yours)' : ', and sharper advice'}.` : `At 60 trust: ${k.perk.label}.`}</p>
          ${mine ? '<em>Yours</em>' : btn('hire', block ?? 'Switch', 'cr-hire', `data-key="${id}" ${block ? 'disabled' : ''}`)}</div>
</div>`;
      })
      .join(''),
  Rivals: c =>
    Object.entries(career.RIVALS)
      .filter(
        ([id]) =>
          id === 'nico' ||
          c.h2h[id] ||
          career.chapter(c).weeks.some(w => w.play?.foe === id || w.play?.seeds?.includes(id)),
      )
      .map(([id, r]) => {
        const h = c.h2h[id],
          mood = id === 'nico' ? (c.nico < -30 ? 'angry' : c.nico > 30 ? 'happy' : 'neutral') : 'neutral';
        return `<div class="cr-person">${face(r.look, mood)}<div><h4>${r.name} <small>${career.STYLES[r.style].label}, ${heightOf(r.look.height).cm} cm</small></h4>
          <p>${r.blurb}</p><p class="cr-note">${h ? `You ${h.w}, ${r.short} ${h.l}. Last: ${h.last.score.join('-')} at the ${h.last.where}.` : 'Not met on court yet.'}${
            id === 'nico'
              ? ` He is ${c.nico < -30 ? 'cold' : c.nico < 25 ? 'wary' : c.nico < 60 ? 'warming' : 'a friend'}.`
              : ''
          }</p></div></div>`;
      })
      .join(''),
  Phone: c =>
    c.feed.length
      ? c.feed
          .map(
            m =>
              `<div class="cr-msg ${m.new ? 'new' : ''}">${face(lookOf(c, m.from))}<div><h4>${nameOf(c, m.from)}</h4><p>${esc(m.text)}</p></div></div>`,
          )
          .join('')
      : '<p class="cr-note">No messages.</p>',
  Table: c =>
    `<h4>${career.chapter(c).table}</h4><ol class="cr-table">${career
      .standings(c)
      .map(
        (r, i) =>
          `<li class="${r.id === 'you' ? 'me' : ''} ${i + 1 === career.chapter(c).need?.rank ? 'cut' : ''}"><span>${esc(nameOf(c, r.id))}</span><b>${r.pts}</b></li>`,
      )
      .join(
        '',
      )}</ol><p class="cr-note">${career.chapter(c).need ? `Finish in the top ${career.chapter(c).need.rank} to move on. Below the line you play the season again. ` : ''}Top 3: +${career.RANK_REP} reputation and ${career.RANK_COINS} coins.</p>`,
};

export function hub(c, ui) {
  const ch = career.chapter(c);
  return `<header>${btn('menu', 'Menu')}
      <div class="cr-title"><h2>${career.TITLES[ch.n]}</h2><span>${esc(c.name)} · ${ch.weeks[c.week].month}, age ${career.age(c)}${c.again ? ` · season ${c.again + 1}` : ''}</span></div>
      <b class="cr-coins">${c.coins} coins</b>${btn('room', 'Trophies')}</header>
    ${calendar(c)}
    ${status(c)}
    <section class="cr-panel cr-week">${activities(c, ui)}</section>
    <section class="cr-panel cr-side">${side(c, ui)}</section>`;
}

export function bracket(c, cup) {
  const cell = (m, id, i) =>
    `<li class="${id === 'you' ? 'me' : ''} ${m?.winner && m.winner !== id ? 'out' : ''}"><span>${id ? esc(nameOf(c, id)) : '—'}</span><b>${m?.score?.[i] ?? ''}</b></li>`;
  const columns = [];
  for (let r = 0, n = cup.size / 2; n >= 1; r++, n /= 2) {
    const round = cup.rounds[r];
    columns.push(
      `<div class="cr-round"><h4>${career.roundName(cup.size, r)}</h4>${Array.from({ length: n }, (_, k) => {
        const m = round?.[k];
        return `<ul>${cell(m, m?.a, 0)}${cell(m, m?.b, 1)}</ul>`;
      }).join('')}</div>`,
    );
  }
  return `<div class="cr-panel cr-draw"><header><h2>${cup.name}</h2><span>${cup.champion ? `Champion: ${esc(nameOf(c, cup.champion))}` : `Winner takes ${cup.prize} coins`}</span>${btn('close', 'Back', 'cr-main')}</header>
    <div class="cr-rounds cr-s${cup.size}">${columns.join('')}</div></div>`;
}

// what a win and a loss mean, before it is played
const atStake = s =>
  `<dl class="cr-stake l${s.level}"><dt>Win</dt><dd>${esc(s.stakes.win)}</dd><dt class="bad">Lose</dt><dd>${esc(s.stakes.lose)}</dd></dl>`;

// what you can say back, once
function answers(c, s) {
  const list = career.talk.replies(c, s),
    said = list.find(r => r.said);
  if (said) return `<p class="cr-note">You: "${esc(said.text)}" (${said.note})</p>`;
  return list.length
    ? `<div class="cr-replies">${list.map(r => btn('answer', `${esc(r.text)}<small>${r.note}</small>`, '', `data-key="${r.tone}"`)).join('')}</div>`
    : '';
}

// ---- the words over a scene
const caption = (small, big, more = '') =>
  `<small>${small}</small>${big ? `<h1>${big}</h1>` : ''}${more ? `<p>${more}</p>` : ''}`;
export function walkWords(c, s) {
  const h = c.h2h[s.foe.id];
  return {
    foe: caption(
      career.STYLES[s.foe.style].label,
      esc(s.foe.name),
      h ? `You have won ${h.w} and lost ${h.l} against ${esc(s.foe.short)}.` : 'You have never met.',
    ),
    you: caption(esc(s.round && s.round !== s.why ? s.round : career.chapter(c).place), esc(c.name), esc(s.title)),
    stakes: caption(
      s.win > 1 ? 'Best of three' : 'One game',
      esc(s.why || s.title),
      `<b class="cr-good">Win</b> ${esc(s.stakes.win)}<br><b class="cr-bad">Lose</b> ${esc(s.stakes.lose)}`,
    ),
  };
}
export function finalWords(c, d) {
  const foe = nameOf(c, d.foe),
    score = d.games?.length ? d.games.map(g => g.join('-')).join(' · ') : d.score.join('-');
  return [
    caption(esc(d.where), d.champion ? 'Champion' : d.won ? 'You did it' : `${esc(foe.split(' ')[0])} wins`, score),
    caption(d.won ? esc(c.name) : 'Next time', '', esc(career.talk.lastWords(c, d.won))),
  ];
}
export const film = html => `<div class="cr-caption">${html}</div><span class="cr-skip">Tap to skip</span>`;

export function prematch(c, s) {
  const foe = s.foe,
    r = career.RIVALS[foe.id],
    h = c.h2h[foe.id],
    line = career.talk.before(c, s),
    seen = s.mine.seen;
  // as they will be on court, height and all. Reach can be seen from across the hall.
  const row = (label, a, b) =>
      `<li><b>${a.toFixed(1).replace('.0', '')}</b><div class="cr-left">${meter(Math.min(10, a))}</div><span>${label}</span><div>${b === null ? '<i class="cr-bar unknown"></i>' : meter(Math.min(10, b), 'foe')}</div><b>${b === null ? '?' : b.toFixed(1).replace('.0', '')}</b></li>`,
    tall = [c.look.height, foe.look.height],
    whole = (stats, id, k) => Math.max(0, stats[k] + (heightOf(id).stats[k] ?? 0)),
    rows =
      Object.entries(STATS)
        .map(([k, label]) => row(label, whole(s.mine.stats, tall[0], k), seen ? whole(foe.stats, tall[1], k) : null))
        .join('') + row('Reach', ...tall.map(reachOf)),
    tip = career.talk.heightTip(c, s);
  return `<header>${btn('menu', 'Menu')}${s.level ? `<b class="cr-badge l${s.level}">${s.why}</b>` : ''}<div class="cr-title"><h2>${s.title}</h2><span>${(s.round === s.why ? '' : s.round) || (c.tie ? `${c.tie.us} v ${c.tie.them}` : career.chapter(c).place)}</span></div>
      <span class="cr-format">${s.win > 1 ? 'Best of 3' : 'One game'} to ${s.target}</span></header>
    <section class="cr-panel cr-vs">
      <div class="cr-row cr-heads">
        <figure>${face(career.playerLook(c), 'neutral', 'big')}<figcaption>${esc(c.name)}<small>${heightOf(tall[0]).cm} cm</small></figcaption></figure>
        <div class="cr-h2h"><b>${h ? `${h.w} - ${h.l}` : 'VS'}</b><small>${h ? 'head to head' : 'first meeting'}</small></div>
        <figure>${face(foe.look, r && foe.id === 'nico' && c.nico < -25 ? 'angry' : 'neutral', 'big')}<figcaption>${esc(foe.name)}<small>${heightOf(tall[1]).cm} cm</small></figcaption></figure>
      </div>
      ${atStake(s)}
      ${line ? `<p class="cr-quote">"${esc(line)}"</p>` : ''}
      ${answers(c, s)}
      <p><em>${career.STYLES[foe.style].label}.</em> ${career.STYLES[foe.style].note}</p>
      ${foe.traits.length ? `<p class="cr-note">${foe.traits.map(t => `<em>${career.TRAITS[t].name}</em>: ${career.TRAITS[t].tag}`).join('<br>')}</p>` : ''}
    </section>
    <section class="cr-panel cr-plan">
      <p class="cr-goal"><em>Coach's goal</em> ${s.goal.label} <b>+${s.goal.coins}c</b></p>
      <p class="cr-advice">${face(career.coach(c).look)}<span>"${career.advice(c, foe)}${tip ? ` ${tip}` : ''}"</span></p>
      <ul class="cr-compare">${rows}</ul>
      <p class="cr-note">${s.mine.why.join(' · ') || 'Nothing affecting your game today.'}${seen ? '' : ' · Scout in the week to see their numbers.'}</p>
      ${career.startsUsed(c) ? '<p class="cr-note"><em>You left this match once. Leave again and it is lost.</em></p>' : ''}
      <div class="cr-row">${c.cup ? btn('draw', 'Draw') : ''}${btn('play', 'Play', 'cr-main')}</div>
    </section>`;
}

export function result(c, d, clip = '') {
  const foe = nameOf(c, d.foe),
    mood = d.won ? 'sad' : 'happy';
  return `<div class="cr-panel cr-result">
    <div class="cr-score">${face(career.playerLook(c), d.won ? 'happy' : 'sad')}
      <div><h2>${d.champion ? 'Champion!' : d.won ? 'You win' : `${esc(foe.split(' ')[0])} wins`}</h2><b>${d.score[0]} – ${d.score[1]}</b><small>${d.where}${d.round ? `, ${d.round.toLowerCase()}` : ''}</small></div>
      ${face(lookOf(c, d.foe), mood)}</div>
    ${d.games?.length > 1 ? `<p class="cr-note">${d.games.map(g => g.join('-')).join(' · ')}</p>` : ''}
    ${d.said ? `<p class="cr-quote">"${esc(d.said)}"</p>` : ''}
    <div class="cr-two">
      <div>${
        d.moved?.length
          ? `<ul class="cr-moved">${d.moved
              .map(
                ([label, a, b, good], i) =>
                  `<li class="${good ? 'good' : 'bad'}" style="--i:${i}"><span>${esc(label)}</span><b>${a}${b === null ? '' : ` → ${b}`}</b></li>`,
              )
              .join('')}</ul>`
          : ''
      }${d.notes.map(n => `<p class="cr-news">${esc(n)}</p>`).join('')}</div>
      <div><p class="${d.met ? 'cr-met' : 'cr-note'}">${d.met ? 'Goal met' : 'Goal missed'}: ${d.goal}</p>
      <ul class="cr-lines">${d.lines.map((l, i) => `<li style="--i:${i}"><span>${esc(l.label)}</span><b>+${l.coins}</b></li>`).join('')}<li class="cr-total"><span>Coins</span><b>${d.total}</b></li></ul></div>
    </div>
    ${d.next || onward(c) ? `<p class="cr-next">${esc(d.next ?? onward(c))}</p>` : ''}
    <div class="cr-row">${clip}${d.champion ? btn('room', 'Trophy room') : ''}${d.cup ? btn('draw', 'Draw') : ''}${btn('next', 'Continue', 'cr-main')}</div></div>`;
}
// still in the cup: who is waiting in the next round
function onward(c) {
  const tie = c.cup && !c.cup.out && !c.cup.champion && career.myTie(c.cup);
  if (!tie) return '';
  const round = career.roundName(c.cup.size, c.cup.round);
  return `Next: the ${round.toLowerCase()}, against ${nameOf(c, career.foeIn(tie))}.`;
}

// The break in a best of three: the coach has three ideas. Also where a match is picked up again after a stop.
export function interval(c, s) {
  const p = career.progress(c),
    [mine, theirs] = career.gamesWon(s.games),
    k = career.coach(c),
    said = career.talk.during(c, s),
    ideas = career.tacticsFor(s.foe.style, mine < theirs);
  return `<header>${btn('menu', 'Stop for now')}<div class="cr-title"><h2>${mine} – ${theirs}</h2><span>${s.games.map(g => g.join('-')).join(' · ')} against ${esc(s.foe.name)}</span></div>
      <b class="cr-badge l${s.level}">${mine === theirs ? 'Last game' : `Game ${s.games.length + 1}`}</b></header>
    <section class="cr-panel cr-break">
      <p class="cr-advice">${face(k.look)}<span>"${p.tactic ? career.TACTICS[p.tactic].say : career.breakTalk(c, s)}"</span></p>
      <div class="cr-tactics">${ideas
        .map((id, i) =>
          btn(
            'tactic',
            `${career.TACTICS[id].label}${i ? '' : '<i>★</i>'}<small>${career.trade(career.TACTICS[id])}</small>`,
            p.tactic === id ? 'on' : '',
            `data-key="${id}" aria-pressed="${p.tactic === id}"`,
          ),
        )
        .join('')}</div>
      <p class="cr-note">${p.n ? '<em>You left this game. Leave again and the match is lost.</em>' : `For the next game only. ★ is what ${k.name} would do. You can stop here and carry on later: the score is saved.`}</p>
      ${said ? `<p class="cr-quote">${esc(s.foe.short)}: "${esc(said)}"</p>` : ''}
      ${btn('play', p.tactic ? 'Back on court' : 'Play as before', 'cr-main cr-wide')}
    </section>`;
}

export function recap(c) {
  const r = c.record.at(-1),
    nico = c.h2h.nico;
  return `<div class="cr-card"><small>${r.next === 'again' ? 'End of the season' : `End of chapter ${r.ch}`}</small><h1>${career.TITLES[r.ch]}</h1>
    <p>Won ${r.won} of ${r.played} matches. Ranked ${r.rank} of 9${r.rank <= 3 ? `: +${career.RANK_REP} reputation, +${career.RANK_COINS} coins` : ''}.</p>
    ${(r.deals ?? []).map(d => `<p class="${d.met ? 'cr-met' : 'cr-note'}">${d.name}: ${d.met ? `target met, +${d.coins} coins` : 'target missed. They have stopped calling.'}</p>`).join('')}
    <p><b class="cr-verdict">${
      r.next === 'again'
        ? `Top ${career.CHAPTERS.find(x => x.n === r.ch).need.rank} moves on. You play another season.`
        : r.next === 'wildcard'
          ? 'Not on merit: somebody pulled out, and you got the call.'
          : r.ch < 5
            ? 'You have earned the next step.'
            : 'The last season is over.'
    }</b></p>
    <p>${r.titles.length ? `Titles: ${r.titles.map(t => t.name).join(', ')}.` : 'No titles yet. The story is not over.'}</p>
    <div class="cr-cast">${face(career.RIVALS.nico.look, c.nico > 30 ? 'happy' : c.nico < -30 ? 'angry' : 'neutral')}<span>${
      nico ? `Against Nico: ${nico.w} won, ${nico.l} lost.` : 'Nico is still waiting for you.'
    }</span></div>
    <div class="cr-row">${btn('menu', 'Menu')}${btn('next', 'Carry on', 'cr-main')}</div></div>`;
}

export function crossroads(c) {
  return `<header>${btn('menu', 'Menu')}<div class="cr-title"><h2>Crossroads</h2><span>School is over. Which way?</span></div></header>
    <div class="cr-ways">${Object.entries(career.PATHS)
      .map(([id, p]) => {
        const why = career.pathBlock(c, id);
        return `<section class="cr-panel"><h3>${p.title}</h3><small>${p.who}</small>${face(
          career.COACHES[{ college: 'hartwell', academy: 'sallai', pro: 'mori' }[id]].look,
        )}<ul>${p.terms.map(t => `<li>${t}</li>`).join('')}</ul>${btn('path', why ?? 'Choose', why ? '' : 'cr-main', `data-key="${id}" ${why ? 'disabled' : ''}`)}</section>`;
      })
      .join('')}</div>`;
}

export function ending(c) {
  const l = career.legacy(c);
  return `<div class="cr-card cr-end"><small>Your career</small><h1>${l.title}</h1><p>${l.text}</p>
    <div class="cr-cast">${face(career.playerLook(c), 'happy')}<span>${esc(c.name)} · won ${l.won} of ${l.played} · ${l.diff} · ${l.titles.length} ${l.titles.length === 1 ? 'title' : 'titles'} · ${l.goals} coach's goals · last coach ${l.coach}</span></div>
    ${l.titles.length ? `<h3>Titles</h3><ul>${l.titles.map(t => `<li>${t.name}: beat ${esc(t.beat)} ${t.score.join('-')}</li>`).join('')}</ul>` : ''}
    <h3>Rivals</h3><ul>${l.rivals.map(r => `<li>${r.name}: ${r.w} won, ${r.l} lost</li>`).join('')}</ul>
    <p>Nico: ${l.nico}</p>
    ${l.moments.length ? `<h3>Remembered</h3><ul>${l.moments.map(m => `<li>${m}</li>`).join('')}</ul>` : ''}
    <div class="cr-row">${btn('menu', 'Menu')}${btn('room', 'Trophy room')}${btn('reset', 'New career', 'cr-main')}</div></div>`;
}

export const confirmReset = c =>
  `<div class="cr-card"><h1>${c.ending ? 'A new career?' : 'Start over?'}</h1><p>${c.played ? `${esc(c.name)} ${c.ending ? 'moves to the trophy room, with every cup and record.' : 'stops here for good. Cups and records stay in the trophy room.'}` : `${esc(c.name)}'s career will be gone for good.`}</p>
  <div class="cr-row">${btn('close', 'Keep my career', 'cr-main')}${btn('wipe', c.ending ? 'New career' : 'Start over')}</div></div>`;
