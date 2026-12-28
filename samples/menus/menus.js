// Ideas for the menus. Each one is a button style, a set of letters and a set of colours, and any three can be mixed.
// The address keeps the choice: #style,font,colour,screen
const ALL = {
  now: ['Now', 'As the game is today, to compare with.'],
  ink: ['Ink', 'Film titles and one stroke of a brush. Quiet, dramatic. Ice blue.'],
  court: ['Court', 'The menu is drawn like the lines of a court. White on green.'],
  broadcast: ['Broadcast', 'Like sport on television: fast, slanted, loud. Shuttle yellow.'],
  dusk: ['Dusk', 'Calm and dreamy: thin letters, glass, an evening sky. Blossom.'],
  panel: ['Panel', 'A comic page: ink edges like the players have. Sun yellow.'],
  paper: ['Paper', 'A light score sheet, clean and warm. Deep green.'],
};
// ink.html: six ways to do Ink
const INK = {
  snow: ['Snow', 'A cold night. Snow falls past the hall, and one white stroke marks the choice.'],
  sumi: ['Sumi', 'Black ink on pale paper. The hall shows where the brush did not reach.'],
  enso: ['Ens\u014d', 'The circle drawn in one breath, on deep indigo. Very still.'],
  noren: ['Noren', 'Three cloths hang in a doorway. Each way to play is one of them.'],
  print: ['Woodblock', 'Prussian blue, old paper and waves, like a print from Edo.'],
  moon: ['Moon', 'Late at night. A pale moon over the court, thin gold lines, nothing else.'],
};
const IDEAS = document.body.dataset.set === 'ink' ? INK : ALL;
const SCREENS = { menu: 'Menu', match: 'Set-up', result: 'Result' };
const $ = id => document.getElementById(id),
  keys = Object.keys(IDEAS);
let [style, font, colour, screen] = decodeURIComponent(location.hash.slice(1)).split(',');
if (!IDEAS[style]) style = IDEAS === INK ? 'snow' : 'ink';
if (!IDEAS[font]) font = style;
if (!IDEAS[colour]) colour = style;
if (!SCREENS[screen]) screen = 'menu';

for (const id of ['style', 'font', 'colour'])
  $(id).innerHTML = keys.map(k => `<option value="${k}">${IDEAS[k][0]}</option>`).join('');
$('screens').innerHTML = Object.entries(SCREENS)
  .map(([k, name]) => `<button data-go="${k}">${name}</button>`)
  .join('');

function show() {
  Object.assign(document.body.dataset, { style, font, colour, screen });
  const own = style === font && style === colour;
  $('name').textContent = own ? `${IDEAS[style][0]}` : 'Your mix';
  $('about').textContent = own
    ? IDEAS[style][1]
    : `${IDEAS[style][0]} ${IDEAS === INK ? 'look' : 'buttons'}, ${IDEAS[font][0]} letters, ${IDEAS[colour][0]} colours`;
  for (const [id, v] of Object.entries({ style, font, colour })) $(id).value = v;
  for (const b of $('screens').children) b.classList.toggle('on', b.dataset.go === screen);
  history.replaceState(null, '', `#${[style, font, colour, screen]}`);
}
const step = by => {
  style = font = colour = keys[(keys.indexOf(style) + by + keys.length) % keys.length];
  show();
};
$('prev').onclick = () => step(-1);
$('next').onclick = () => step(1);
$('style').onchange = e => ((style = e.target.value), show());
$('font').onchange = e => ((font = e.target.value), show());
$('colour').onchange = e => ((colour = e.target.value), show());
$('mixer').onclick = () => $('mixer').setAttribute('aria-expanded', !($('mix').hidden = !$('mix').hidden));
if ($('kanji')) $('kanji').onchange = e => (document.body.dataset.kanji = e.target.value);
addEventListener('keydown', e => {
  if (e.target.tagName === 'SELECT') return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
});
addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!e.target.closest('section, #pick')) document.body.classList.toggle('bare'); // a tap on the court hides the picker
  if (b?.dataset.go) ((screen = b.dataset.go), show());
  else if (b?.parentElement.classList.contains('seg'))
    for (const x of b.parentElement.children) x.classList.toggle('on', x === b);
});
show();
