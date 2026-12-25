/**
 * Utilitaires communs
 *
 * Icônes (IC), raccourcis DOM ($, $$), échappement HTML, mélange, nombres en français et types d'exercices (KINDS).
 */

const IC = {
  atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  sine: '<path d="M2 12c3-8 6-8 9 0s6 8 9 0"/><path d="M2 12h20" opacity=".35"/>',
  meter: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 15a5 5 0 0 1 10 0M12 15l3-4"/>',
  pylon: '<path d="M12 2L6 22M12 2l6 20M5 8h14M7 14h10M8 8l8 6M16 8l-8 6"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',
  cine: '<path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 11 2.2 7.4 19.8 3.6l.8 3.6zM7.4 6.3l2.5 3.2M13 5.1l2.5 3.2M10.2 13.6v4.8l4-2.4z"/>',
  cable: '<path d="M4 3v6a4 4 0 0 0 4 4h8a4 4 0 0 1 4 4v4M2 3h4M18 21h4"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  house: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
  schema: '<path d="M3 7h5l6-3M14 7h7M3 17h18M6 7v10M18 7v10"/>',
  motor: '<circle cx="12" cy="13" r="7"/><path d="M12 6V2M9 16v-6l3 4 3-4v6"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/>',
  helmet: '<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M10 7V4h4v3"/>',
  wrench:
    '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-15-1 9-6 15-15 15zM5 19l7-7"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7"/>',
  qcm: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="5" cy="6" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="5" cy="18" r="1.5"/>',
  vf: '<path d="M3 12l4 4 7-8M15 14l6 6M21 14l-6 6"/>',
  trou: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
  rel: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
  cw: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
  err: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>',
  ord: '<path d="M4 6h10M4 12h7M4 18h4M17 4v16M14 17l3 3 3-3"/>',
  tri: '<path d="M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10"/>',
  num: '<path d="M4 7h6M7 4v6M14 7h6M4 17h6M14 15h6M14 19h6"/>',
  ws: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7l10 10"/><circle cx="7" cy="7" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
  hang: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
  mem: '<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
  sym: '<path d="M2 14h6l7-7M17 14h5M17 10v8"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
  star: '<path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  fuse: '<rect x="4" y="8" width="16" height="8" rx="2"/><path d="M1 12h3M20 12h3M4 12h16"/>',
  exam: '<path d="M9 3h6v3H9zM7 5H5v16h14V5h-2M8 13l3 3 5-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  save: '<path d="M5 3h11l3 3v15H5zM8 3v6h8V3M8 21v-7h8v7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  tab: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M8 10v5M12 10v5M16 10v5"/>'
};
const onC = hex => {
  const v = parseInt(hex.slice(1), 16),
    r = v >> 16,
    g = (v >> 8) & 255,
    b = v & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 165 ? '#1d2b4f' : '#ffffff';
};
const ic = (n, cls = 'ic') =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
/** Espaces insécables devant : ; ? ! et dans les guillemets : jamais de deux-points seul en début de ligne. */
const typo = s => s.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const esc = s =>
  String(s).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const shuf = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const norm = s =>
  String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const KINDS = {
  qcm: ['QCM', 'qcm'],
  vf: ['Vrai ou faux', 'vf'],
  trou: ['Texte à trous', 'trou'],
  rel: ['Relie les paires', 'rel'],
  cw: ['Mots croisés', 'cw'],
  err: ["Trouve l'erreur", 'err'],
  ord: ["Remets dans l'ordre", 'ord'],
  tri: ['Trie dans les cases', 'tri'],
  num: ['Calcul', 'num'],
  ws: ['Mots mêlés', 'ws'],
  hang: ['Mot mystère', 'hang'],
  mem: ['Memory', 'mem'],
  symq: ['Quel est ce symbole ?', 'sym'],
  symf: ['Trouve le bon symbole', 'sym'],
  symd: ['Dessine le symbole', 'trou']
};
