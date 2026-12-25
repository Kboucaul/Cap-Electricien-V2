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
// réparations de l'état : « S.last » est la date du dernier jour actif (série de jours)
function stateFix() {
  if (S.last && typeof S.last === 'object') {
    if (!S.resume) S.resume = S.last;
    S.last = null;
  }
  if (!S.last) {
    const ds = Object.keys(S.days || {}).sort();
    if (ds.length) S.last = ds[ds.length - 1];
  }
  if (!S.fix1) {
    // série recalculée une fois depuis l'historique des jours
    let n = 0;
    const d = new Date();
    if (!S.days[today(d)]) d.setDate(d.getDate() - 1);
    while (S.days[today(d)]) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    if (n > (S.streak || 0)) S.streak = n;
    S.fix1 = 1;
  }
}
stateFix();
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
  const t0 = level()[3];
  S.xp += xp != null ? xp : ok ? 10 : 2;
  // un atelier ouvert depuis « Ma boîte » (69c) : on y retient la réussite
  if (BO_EX) ((BO_EX.n += ok ? 0 : 1), ok && (xp || 10) >= 8 && ((BO_EX.ok = true), (BO_EX.xp += xp || 10)));
  save();
  topbar();
  const t1 = level()[3];
  if (t1 !== t0) setTimeout(() => titreUp(t1), 700);
}
function rec(it, ok) {
  if (it.id) {
    // pa : vu d'abord dans un parcours métier
    const r = S.items[it.id] || (S.items[it.id] = { b: 0, n: 0, ok: 0, t: 0, ...(paOn() ? { pa: 1 } : {}) });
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
// Titres : on gravit les échelons du métier (niveaux des conventions collectives du bâtiment :
// ouvrier d'exécution N1, ouvrier professionnel N2, compagnon professionnel N3, chef d'équipe N4)
const TITRES = [
  [1, '🔌', 'Stagiaire découverte', 'Tu découvres le métier et ses dangers.'],
  [2, '🎒', 'Apprenti 1re année', 'Les bases : tension, courant, sécurité.'],
  [3, '📘', 'Apprenti 2e année', 'Tu lis un schéma et tu câbles un montage simple.'],
  [4, '🧵', 'Tire-câble', 'Gaines, aiguille, tire-fil : le câble passe partout.'],
  [5, '🪛', 'Aide-électricien', 'On te confie les raccordements sous surveillance.'],
  [6, '🔧', "Ouvrier d'exécution (N1)", 'Tu exécutes les travaux courants.'],
  [7, '🛠️', 'Ouvrier professionnel (N2)', 'Tu travailles seul sur un chantier simple.'],
  [8, '⚡', 'Électricien qualifié', 'Tableau, circuits, mise en service : tu maîtrises.'],
  [9, '🦺', 'Compagnon professionnel (N3)', 'Tu organises ton travail et tu formes les apprentis.'],
  [10, '🔍', 'Dépanneur confirmé', 'Méthode, mesures, diagnostic : la panne ne te résiste pas.'],
  [11, '👷', "Chef d'équipe (N4)", 'Tu mènes une petite équipe sur le chantier.'],
  [12, '🏗️', 'Chef de chantier', 'Planning, approvisionnement, réception des travaux.'],
  [14, '🎖️', 'Maître électricien', 'Ton savoir-faire est une référence.'],
  [16, '📋', 'Conducteur de travaux', 'Plusieurs chantiers, devis, clients et sous-traitants.'],
  [18, '🏢', 'Artisan électricien', 'Ta propre entreprise, ton nom sur le camion.'],
  [20, '📐', 'Expert NF C 15-100', 'On t’appelle quand personne ne sait.'],
  [25, '🏆', 'Légende du tableau électrique', 'Ton tableau est cité en exemple.'],
  [30, '👑', 'Ampère en personne', 'Tu ES le courant électrique.']
];
const lvXp = l => 60 * (l - 1) * (l - 1); // XP pour atteindre le niveau l
const titreOf = l => TITRES.filter(x => x[0] <= l).pop();
const level = () => {
  const l = Math.floor(Math.sqrt(S.xp / 60)) + 1,
    T = titreOf(l);
  return [l, T[2], T[1], T];
};
