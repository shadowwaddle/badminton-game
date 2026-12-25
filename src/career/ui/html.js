// Small pieces every screen is built from.
import { portrait } from '../../portrait.js';
import * as career from '../index.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`),
  hex = n => `#${n.toString(16).padStart(6, '0')}`;
export const face = (look, mood = 'neutral', cls = '') =>
  `<img class="cr-face ${cls}" src="${portrait(look, mood)}" alt="">`;
export const lookOf = (c, id) =>
  id === 'you'
    ? career.playerLook(c)
    : ((career.RIVALS[id] ?? career.COACHES[id] ?? career.FOLK[id])?.look ?? career.extraLook(+id.slice(1) || 0));
export const nameOf = (c, id) =>
  id === 'you'
    ? c.name
    : ((career.RIVALS[id] ?? career.COACHES[id] ?? career.FOLK[id])?.name ?? career.EXTRAS[+id.slice(1)]?.[0] ?? id);
export const btn = (act, label, cls = '', more = '') =>
  `<button data-do="${act}" class="${cls}" ${more}>${label}</button>`;
export const meter = (value, cls = '') => `<i class="cr-bar ${cls}" style="--n:${value}"></i>`;
// {coach}, {name} in story text
export const fill = (c, text) => text.replaceAll('{name}', esc(c.name)).replaceAll('{coach}', career.coach(c).name);
