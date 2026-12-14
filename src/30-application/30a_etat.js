/**
 * État et sauvegarde
 *
 * Objet d'état S (progression), sauvegarde localStorage, XP, niveaux, série de jours, maîtrise des modules.
 */

const KEY = 'capelec-cahier-v1';
const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fresh = () => ({
  xp: 0,
  items: {},
  cards: {},
  best: {},
  days: {},
  wiring: {},
  exams: [],
  start: today(),
  streak: 0,
  last: null
});
let S = fresh();
try {
  const v = JSON.parse(localStorage.getItem(KEY));
  if (v && typeof v === 'object') S = Object.assign(fresh(), v);
} catch (e) {}
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
  try {
    compteDirty(); // compte en ligne (44_compte.js) : envoi différé
  } catch (e) {}
};

const ORDER = [
  'bases',
  'puissance',
  'alternatif',
  'mesures',
  'reseau',
  'securite',
  'protections',
  'cables',
  'eclairage',
  'schemas',
  'logement',
  'pieces',
  'tableau',
  'moteurs',
  'industriel',
  'comm',
  'gtb',
  'maintenance',
  'depannage',
  'energie',
  'pv',
  'irve',
  'pse',
  'maths',
  'general'
];
MODS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
MODS.forEach(m => {
  m.ex.forEach((e, i) => {
    e.id = m.id + ':' + i;
    e.m = m;
  });
});
const ALL = MODS.flatMap(m => m.ex);
function bump(ok, xp) {
  const d = today();
  if (S.last !== d) {
    const y = new Date();
    y.setDate(y.getDate() - 1);
    S.streak = S.last === today(y) ? S.streak + 1 : 1;
    S.last = d;
  }
  S.days[d] = (S.days[d] || 0) + 1;
  S.xp += xp != null ? xp : ok ? 10 : 2;
  save();
  topbar();
}
function rec(it, ok) {
  if (it.id) {
    const r = S.items[it.id] || (S.items[it.id] = { b: 0, n: 0, ok: 0, t: 0 });
    r.n++;
    r.t = Date.now();
    if (ok) {
      r.ok++;
      r.b = Math.min(5, r.b + 1);
    } else r.b = Math.max(0, r.b - 2);
  }
  bump(
    ok,
    ok
      ? it.k === 'cw' || it.k === 'ws'
        ? 30
        : it.k === 'rel' || it.k === 'tri' || it.k === 'ord'
          ? 15
          : 10
      : 2
  );
}
const modPct = m => {
  if (!m.ex.length) return 0;
  let s = 0;
  for (const e of m.ex) {
    const r = S.items[e.id];
    if (r) s += Math.min(r.b, 2) / 2;
  }
  return s / m.ex.length;
};
const totPct = () => MODS.reduce((a, m) => a + modPct(m), 0) / MODS.length;
const nStars = p => (p >= 0.9 ? 3 : p >= 0.6 ? 2 : p >= 0.3 ? 1 : 0);
const starsH = (n, max = 3) =>
  `<span class="stars">${Array.from({ length: max }, (_, i) => `<svg viewBox="0 0 24 24" style="fill:${i < n ? '#ffcf1a' : 'none'};stroke:${i < n ? '#b8860b' : 'currentColor'};stroke-width:1.6;opacity:${i < n ? 1 : 0.35}">${IC.star}</svg>`).join('')}</span>`;
const level = () => {
  const l = Math.floor(Math.sqrt(S.xp / 60)) + 1;
  const t = l < 4 ? 'Apprenti' : l < 7 ? 'Compagnon' : l < 10 ? 'Électricien confirmé' : 'Maître électricien';
  return [l, t];
};
