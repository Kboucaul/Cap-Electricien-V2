// ===== Application =====
const IC = {
 atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
 bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 sine: '<path d="M2 12c3-8 6-8 9 0s6 8 9 0"/><path d="M2 12h20" opacity=".35"/>',
 meter: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 15a5 5 0 0 1 10 0M12 15l3-4"/>',
 pylon: '<path d="M12 2L6 22M12 2l6 20M5 8h14M7 14h10M8 8l8 6M16 8l-8 6"/>',
 shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',
 cable: '<path d="M4 3v6a4 4 0 0 0 4 4h8a4 4 0 0 1 4 4v4M2 3h4M18 21h4"/>',
 bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
 house: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
 schema: '<path d="M3 7h5l6-3M14 7h7M3 17h18M6 7v10M18 7v10"/>',
 motor: '<circle cx="12" cy="13" r="7"/><path d="M12 6V2M9 16v-6l3 4 3-4v6"/>',
 wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/>',
 helmet: '<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M10 7V4h4v3"/>',
 wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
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
 tab: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M8 10v5M12 10v5M16 10v5"/>',
};
const onC = hex => { const v = parseInt(hex.slice(1), 16), r = v >> 16, g = (v >> 8) & 255, b = v & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 165 ? '#1d2b4f' : '#ffffff'; };
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const KINDS = { qcm: ['QCM', 'qcm'], vf: ['Vrai ou faux', 'vf'], trou: ['Texte à trous', 'trou'], rel: ['Relie les paires', 'rel'], cw: ['Mots croisés', 'cw'], err: ["Trouve l'erreur", 'err'], ord: ["Remets dans l'ordre", 'ord'], tri: ['Trie dans les cases', 'tri'], num: ['Calcul', 'num'], ws: ['Mots mêlés', 'ws'], hang: ['Mot mystère', 'hang'], mem: ['Memory', 'mem'], symq: ['Quel est ce symbole ?', 'sym'], symf: ['Trouve le bon symbole', 'sym'], symd: ['Dessine le symbole', 'trou'] };

// ---------- État & sauvegarde ----------
const KEY = 'capelec-cahier-v1';
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fresh = () => ({ xp: 0, items: {}, cards: {}, best: {}, days: {}, wiring: {}, exams: [], start: today(), streak: 0, last: null });
let S = fresh();
try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') S = Object.assign(fresh(), v); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

const ORDER = ['bases', 'puissance', 'alternatif', 'mesures', 'reseau', 'securite', 'protections', 'cables', 'eclairage', 'schemas', 'logement', 'pieces', 'tableau', 'moteurs', 'industriel', 'comm', 'maintenance', 'depannage', 'energie', 'pse', 'maths', 'general'];
MODS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
MODS.forEach(m => { m.ex.forEach((e, i) => { e.id = m.id + ':' + i; e.m = m; }); });
const ALL = MODS.flatMap(m => m.ex);
function bump(ok, xp) {
 const d = today();
 if (S.last !== d) { const y = new Date(); y.setDate(y.getDate() - 1); S.streak = S.last === today(y) ? S.streak + 1 : 1; S.last = d; }
 S.days[d] = (S.days[d] || 0) + 1; S.xp += xp != null ? xp : ok ? 10 : 2; save(); topbar();
}
function rec(it, ok) {
 if (it.id) { const r = S.items[it.id] || (S.items[it.id] = { b: 0, n: 0, ok: 0, t: 0 }); r.n++; r.t = Date.now(); if (ok) { r.ok++; r.b = Math.min(5, r.b + 1); } else r.b = Math.max(0, r.b - 2); }
 bump(ok, ok ? (it.k === 'cw' || it.k === 'ws' ? 30 : it.k === 'rel' || it.k === 'tri' || it.k === 'ord' ? 15 : 10) : 2);
}
const modPct = m => { if (!m.ex.length) return 0; let s = 0; for (const e of m.ex) { const r = S.items[e.id]; if (r) s += Math.min(r.b, 2) / 2; } return s / m.ex.length; };
const totPct = () => MODS.reduce((a, m) => a + modPct(m), 0) / MODS.length;
const nStars = p => p >= .9 ? 3 : p >= .6 ? 2 : p >= .3 ? 1 : 0;
const starsH = (n, max = 3) => `<span class="stars">${Array.from({ length: max }, (_, i) => `<svg viewBox="0 0 24 24" style="fill:${i < n ? '#ffcf1a' : 'none'};stroke:${i < n ? '#b8860b' : 'currentColor'};stroke-width:1.6;opacity:${i < n ? 1 : .35}">${IC.star}</svg>`).join('')}</span>`;
const level = () => { const l = Math.floor(Math.sqrt(S.xp / 60)) + 1; const t = l < 4 ? 'Apprenti' : l < 7 ? 'Compagnon' : l < 10 ? 'Électricien confirmé' : 'Maître électricien'; return [l, t]; };

// ---------- Barre du haut ----------
function topbar() {
 const [l, t] = level();
 $('#stats').innerHTML = `<span class="stat" title="Série de jours">${ic('flame')} ${S.streak || 0} j</span><span class="stat" title="${t}">${ic('bolt')} ${S.xp} XP</span><span class="stat lv" title="Niveau">Niv. ${l}</span>`;
}
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.append(t); setTimeout(() => t.remove(), 2200); }
const go = f => { window.scrollTo(0, 0); f(); };

// ---------- Mini-markdown pour les cours ----------
function inl(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'); }
function md(src) {
 const out = []; let ul = false, tb = null;
 const close = () => { if (ul) { out.push('</ul>'); ul = false; } if (tb) { out.push('<div class="scroll"><table><thead><tr>' + tb[0].map(c => `<th>${inl(c)}</th>`).join('') + '</tr></thead><tbody>' + tb.slice(1).map(r => '<tr>' + r.map(c => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>'); tb = null; } };
 for (let ln of src.split('\n')) {
  ln = ln.trim();
  if (ln.startsWith('|')) { if (ul) { out.push('</ul>'); ul = false; } (tb || (tb = [])).push(ln.replace(/^\||\|$/g, '').split('|').map(c => c.trim())); continue; }
  if (tb) close();
  if (!ln) { close(); continue; }
  if (ln.startsWith('- ')) { if (!ul) { out.push('<ul>'); ul = true; } out.push(`<li>${inl(ln.slice(2))}</li>`); continue; }
  close();
  if (ln.startsWith('## ')) out.push(`<h4>${inl(ln.slice(3))}</h4>`);
  else if (ln.startsWith('# ')) out.push(`<h3>${inl(ln.slice(2))}</h3>`);
  else if (ln.startsWith('> ')) out.push(`<div class="key">${inl(ln.slice(2))}</div>`);
  else if (ln.startsWith('! ')) out.push(`<div class="warn">${inl(ln.slice(2))}</div>`);
  else if (ln.startsWith('= ')) out.push(`<div class="fx">${inl(ln.slice(2))}</div>`);
  else out.push(`<p>${inl(ln)}</p>`);
 }
 close(); return out.join('');
}

// ---------- Accueil ----------
const PLAN = [
 [1, 2, "Les bases : tension, courant, loi d'Ohm, puissance et énergie", ['bases', 'puissance']],
 [3, 3, "Courant alternatif, triphasé et appareils de mesure", ['alternatif', 'mesures']],
 [4, 4, "Sécurité électrique et habilitation (à maîtriser très tôt)", ['securite']],
 [5, 5, "Les protections : disjoncteurs, différentiels, terre, IP", ['protections']],
 [6, 6, "Conducteurs, câbles et canalisations", ['cables']],
 [7, 7, "Montages d'éclairage + schémas et symboles", ['eclairage', 'schemas']],
 [8, 8, "Le logement : NF C 15-100 générale puis pièce par pièce", ['logement', 'pieces']],
 [9, 9, "Le tableau électrique module par module + atelier tableau chaque semaine", ['tableau']],
 [10, 10, "Moteurs, électricité industrielle, communication et VDI", ['moteurs', 'industriel', 'comm']],
 [11, 11, "Mise en service, maintenance, dépannage + simulateur 3 fois par semaine", ['maintenance', 'depannage']],
 [12, 12, "Réseau, production, énergies et environnement", ['reseau', 'energie']],
 [13, 13, "PSE + maths et sciences", ['pse', 'maths']],
 [14, 14, "Matières générales (si tu n'en es pas dispensé)", ['general']],
 [15, 16, "Révision de tout le programme : l'Ascension en bachotage chaque jour, fiches mémo, 2 pannes au simulateur par semaine", []],
 [17, 18, "Un examen blanc par semaine, un tableau à composer et des pannes au simulateur ; retravaille tes modules les moins étoilés", []],
];
function monthIdx() { const a = new Date(S.start), b = new Date(); return Math.max(1, (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth() + 1); }
function home() {
 const p = totPct(), [l, t] = level(), mi = monthIdx();
 const modCard = m => { const pc = modPct(m); return `<button class="mod" style="--c:${m.col};--on:${onC(m.col)}" data-m="${m.id}"><span class="badge">${ic(m.ic)}</span><span style="flex:1"><h3>${esc(m.t)}</h3><span class="meta">${esc(m.ep)} · ${m.ex.length} exercices</span><span class="bar"><i style="width:${Math.round(pc * 100)}%"></i></span><span class="meta">${starsH(nStars(pc))} ${Math.round(pc * 100)} % maîtrisé</span></span></button>`; };
 const pro = MODS.filter(m => !['pse', 'maths', 'general'].includes(m.id)), gen = MODS.filter(m => ['pse', 'maths', 'general'].includes(m.id));
 app.innerHTML = `<div class="wrap">
 <section class="cover">
  <svg class="bolt" viewBox="0 0 24 24" fill="#fffdf5" stroke="#1d2b4f" stroke-width="1"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>
  <h1>Mon cahier de vacances<br>de l'électricien</h1>
  <p>Toute la théorie du CAP Électricien en cours courts et en jeux : textes à trous, mots croisés, symboles à dessiner, câblage virtuel, trouve l'erreur… Un peu chaque jour, et ça rentre.</p>
  <div class="prog"><span>${Math.round(p * 100)} % du programme</span><span class="bar"><i style="width:${Math.max(2, Math.round(p * 100))}%"></i></span></div>
  <div class="row"><button class="btn main" id="daily">${ic('sun')} Ma page du jour</button><button class="btn" id="exam">${ic('exam')} Examen blanc</button><button class="btn" id="flash">${ic('cards')} Fiches mémo</button></div>
 </section>
 <h2 class="sec">Ateliers <small>pour s'entraîner autrement</small></h2>
 <div class="tools">
  <button class="tool asc-t" id="t-asc">${ic('flame')}<span>L'Ascension<small>10 000 questions, du plus simple au plus dur · record ${((S.asc || {}).best || 0).toLocaleString('fr-FR')}</small></span></button>
  <button class="tool brain-t" id="t-brain">${ic('brain')}<span>Cerveau d'électricien<small>test d'âge, programme du jour, séries à la carte</small></span></button>
  <button class="tool" id="t-zen">${ic('coffee')}<span>Espace détente<small>des anecdotes sur l'électricité</small></span></button>
  <button class="tool" id="t-cwx">${ic('cw')}<span>Mots croisés<small>3 niveaux, un sujet ou tout mélangé</small></span></button>
  <button class="tool" id="t-cons">${ic('lock')}<span>Atelier consignation<small>les 6 étapes dans l'ordre, puis la déconsignation</small></span></button>
  <button class="tool" id="t-devis">${ic('euro')}<span>Atelier devis<small>métré, matériel, main-d'œuvre, TVA</small></span></button>
  <button class="tool" id="t-sim">${ic('wrench')}<span>Simulateur de dépannage<small>${simCount()} scénarios de panne</small></span></button>
  <button class="tool" id="t-tab">${ic('tab')}<span>Atelier tableau<small>composer et corriger des tableaux</small></span></button>
  <button class="tool" id="t-wire">${ic('plug')}<span>Atelier de câblage<small>${Object.keys(S.wiring).length} / ${Object.keys(CIRCUITS).length} montages réussis</small></span></button>
  <button class="tool" id="t-sym">${ic('sym')}<span>Symboles<small>Reconnaître, retrouver, dessiner</small></span></button>
  <button class="tool" id="t-calc">${ic('calc')}<span>Calculs à l'infini<small>Ohm, puissance, chute de tension…</small></span></button>
  <button class="tool" id="t-errs">${ic('err')}<span>Mes erreurs<small>${ALL.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok).length} exercices à retravailler</small></span></button>
 </div>
 <h2 class="sec">Le programme pro <small>EP1 · EP2 · EP3</small></h2>
 <div class="grid">${pro.map(modCard).join('')}</div>
 <h2 class="sec">Les matières générales <small>PSE, maths-sciences, français, HG, anglais</small></h2>
 <div class="grid">${gen.map(modCard).join('')}</div>
 <h2 class="sec">Mon plan sur 18 mois <small>tu es au mois ${Math.min(mi, 18)}</small></h2>
 <div class="plan">${PLAN.map(([a, b, txt, ids]) => `<div class="${mi >= a && mi <= b ? 'now' : ''}"><b>Mois ${a === b ? a : a + '-' + b}</b><span>${esc(txt)}${ids.length ? ' — ' + ids.map(i => { const m = MODS.find(x => x.id === i); return starsH(nStars(modPct(m))); }).join(' ') : ''}</span></div>`).join('')}</div>
 <p style="color:var(--ink2);font-size:14px;margin-top:8px">Rythme conseillé : 20 à 30 minutes par jour, 5 jours sur 7. Lis le cours d'un module, puis joue jusqu'à 3 étoiles. La page du jour te fait revoir automatiquement ce que tu oublies.</p>
 <h2 class="sec">L'examen en bref</h2>
 <div class="note">
  <div class="scroll"><table><thead><tr><th>Épreuve</th><th>Coef.</th><th>En candidat libre (ponctuel)</th></tr></thead><tbody>
  <tr><td><b>EP1</b> Réalisation d'une installation (dont PSE)</td><td>7 (dont 1 PSE)</td><td>écrit et pratique, 9 h dont 1 h de PSE</td></tr>
  <tr><td><b>EP2</b> Mise en service d'une installation</td><td>4</td><td>pratique, 2 h</td></tr>
  <tr><td><b>EP3</b> Maintenance d'une installation</td><td>2</td><td>pratique, 2 h</td></tr>
  <tr><td>Français, histoire-géographie, EMC</td><td>3</td><td>écrit et oral</td></tr>
  <tr><td>Mathématiques - physique-chimie</td><td>2</td><td>écrit</td></tr>
  <tr><td>EPS · Langue vivante</td><td>1 · 1</td><td>selon ta situation</td></tr>
  </tbody></table></div>
  <p style="margin:10px 0 0">Pour avoir le CAP : au moins <b>10/20 de moyenne générale</b> et <b>10/20 de moyenne aux épreuves professionnelles</b>. Si tu as déjà un diplôme (CAP, BEP, bac…), tu peux être dispensé des matières générales : vérifie-le au moment de ton inscription. Les modalités exactes figurent sur ta convocation.</p>
 </div>
 <h2 class="sec">Ma sauvegarde</h2>
 <div class="note"><p style="margin:0 0 10px">Ta progression est gardée dans ce navigateur. Pour la transférer sur un autre appareil, copie ton code de sauvegarde puis colle-le là-bas.</p>
  <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn ghost" id="exp">${ic('save')} Copier mon code</button><button class="btn ghost" id="imp">Coller un code</button></div>
  <div id="impbox"></div>
 </div>
 <p class="foot">Contenu basé sur le référentiel du CAP Électricien et la norme NF C 15-100 (version 2024, applicable depuis septembre 2025). En cas de doute sur un point réglementaire, la norme et ton formateur font foi. ${esc(t)} · niveau ${l}.</p>
 </div>`;
 $$('[data-m]').forEach(b => b.onclick = () => go(() => modView(b.dataset.m)));
 $('#daily').onclick = () => go(daily);
 $('#exam').onclick = () => go(examIntro);
 $('#flash').onclick = () => go(() => flashView());
 $('#t-wire').onclick = () => go(wireList);
 $('#t-sim').onclick = () => go(simHome);
 $('#t-asc').onclick = () => go(ascHome);
 $('#t-cwx').onclick = () => go(cwxHome);
 $('#t-brain').onclick = () => go(brainHome);
 $('#t-zen').onclick = () => go(zen);
 $('#t-cons').onclick = () => go(consHome);
 $('#t-devis').onclick = () => go(devis);
 $('#t-tab').onclick = () => go(tabHome);
 $('#t-sym').onclick = () => go(symView);
 $('#t-calc').onclick = () => go(() => play(genItems(MODS.flatMap(m => m.gens || []), 10), { title: "Calculs à l'infini", c: '#00838f', back: home }));
 $('#t-errs').onclick = () => { const w = ALL.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok); if (!w.length) return toast("Aucune erreur à retravailler pour l'instant !"); go(() => play(shuf(w).slice(0, 12), { title: 'Mes erreurs', c: '#d32f2f', back: home })); };
 $('#exp').onclick = () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); navigator.clipboard.writeText(code).then(() => toast('Code copié !'), () => { $('#impbox').innerHTML = `<p style="font-weight:700">Copie ce code à la main :</p><textarea style="width:100%;min-height:90px;font-size:12px" readonly>${code}</textarea>`; }); };
 $('#imp').onclick = () => { $('#impbox').innerHTML = `<p style="font-weight:700;margin:12px 0 6px">Colle ton code ici :</p><textarea id="code" style="width:100%;min-height:90px;font-size:14px"></textarea><button class="btn y" id="doimp" style="margin-top:8px">Restaurer ma progression</button>`; $('#doimp').onclick = () => { try { const v = JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim())))); S = Object.assign(fresh(), v); save(); topbar(); toast('Progression restaurée !'); home(); } catch (e) { toast('Code invalide'); } }; };
}

// ---------- Vue module ----------
function gameList(m) {
 const by = k => m.ex.filter(e => e.k === k);
 const L = [];
 L.push(['mix', 'Tout mélangé', '10 exercices variés', 'bolt', true]);
 for (const k of ['qcm', 'vf', 'trou', 'rel', 'cw', 'err', 'ord', 'tri', 'multi']) { const n = by(k).length; if (n) L.push([k, KINDS[k][0], `${n} exercice${n > 1 ? 's' : ''}`, KINDS[k][1]]); }
 if (m.gens && m.gens.length || by('num').length) L.push(['num', 'Calculs', m.gens && m.gens.length ? 'infinis, toujours nouveaux' : by('num').length + ' calculs', 'num']);
 if (cwWords(m).length >= 5) { L.push(['ws', 'Mots mêlés', 'retrouve les mots cachés', 'ws']); L.push(['hang', 'Mot mystère', 'devine le mot, 7 fusibles', 'hang']); }
 if (by('rel').length) L.push(['mem', 'Memory', 'retourne les paires', 'mem']);
 if (m.sym) L.push(['symb', 'Symboles', 'reconnaître et dessiner', 'sym']);
 if (m.sim) L.splice(1, 0, ['sim', 'Simulateur de dépannage', simCount() + ' scénarios de panne', 'wrench', true]);
 if (m.atelier) L.splice(1, 0, ['tabw', 'Atelier tableau', 'compose un tableau, trouve les erreurs', 'tab', true]);
 if (m.dm) L.splice(1, 0, ['dm', 'Atelier départ moteur', 'plaque signalétique → protections', 'motor', true]);
 if (m.cons) L.splice(1, 0, ['cons', 'Atelier consignation', 'les étapes dans le bon ordre', 'lock', true]);
 if (m.devis) L.splice(1, 0, ['devis', 'Atelier devis', 'métré, matériel, TVA', 'euro', true]);
 if (cwxPool([m]).length >= 6) L.push(['cwx', 'Mots croisés · 3 niveaux', cwxPool([m]).length + ' mots du module', 'cw']);
 if (m.wiring) L.push(['wire', 'Atelier de câblage', m.wiring.length + ' montages à câbler', 'plug']);
 if (m.gloss) L.push(['flash', 'Fiches mémo', m.gloss.length + ' définitions', 'cards']);
 return L;
}
function cwWords(m) { return m.ex.filter(e => e.k === 'cw').flatMap(e => e.w); }
function modView(id, tab = 'cours') {
 const m = MODS.find(x => x.id === id), pc = modPct(m);
 app.innerHTML = `<div class="wrap" style="--c:${m.col};--on:${onC(m.col)}"><button class="back" id="bk">${ic('back')} Accueil</button>
 <header class="mhead"><span class="tag" style="background:#fff3;color:inherit">${esc(m.ep)}</span><h2 style="margin-top:6px">${esc(m.t)}</h2><div class="prog" style="margin-top:8px"><span>${starsH(nStars(pc))}</span><span class="bar"><i style="width:${Math.max(2, Math.round(pc * 100))}%"></i></span><span>${Math.round(pc * 100)} %</span></div></header>
 <div class="tabs" role="tablist"><button role="tab" data-t="cours">Le cours</button><button role="tab" data-t="jeux">Les jeux</button>${m.gloss ? '<button role="tab" data-t="mots">Le vocabulaire</button>' : ''}</div>
 <div id="tb"></div></div>`;
 $('#bk').onclick = () => go(home);
 const show = t => {
  $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
  const tb = $('#tb');
  if (t === 'cours') { tb.innerHTML = `<article class="cours">${md(m.cours)}</article><div class="acts"><button class="btn y" id="tojeux">${ic('bolt')} Je m'entraîne</button></div>`; $('#tojeux').onclick = () => { show('jeux'); window.scrollTo(0, 0); }; }
  if (t === 'jeux') {
   tb.innerHTML = `<div class="games">${gameList(m).map(([k, n, s, i, big]) => `<button class="game${big ? ' big' : ''}" data-g="${k}"><span class="gi">${ic(i)}</span><span><b>${esc(n)}</b><small>${esc(s)}</small></span></button>`).join('')}</div>`;
   $$('[data-g]').forEach(b => b.onclick = () => go(() => startGame(m, b.dataset.g)));
  }
  if (t === 'mots') tb.innerHTML = `<div class="cours">${m.gloss.map(([a, b]) => `<p><b>${esc(a)}</b> : ${esc(b)}</p>`).join('')}</div>`;
 };
 $$('.tabs button').forEach(b => b.onclick = () => show(b.dataset.t));
 show(tab);
}
function genItems(ids, n) { const out = []; ids = ids.filter(i => GENS[i]); if (!ids.length) return out; for (let i = 0; i < n; i++) out.push(GENS[pick(ids)]()); return out; }
function startGame(m, g) {
 const back = () => modView(m.id, 'jeux'), o = { title: m.t, c: m.col, back };
 const by = k => m.ex.filter(e => e.k === k);
 if (g === 'mix') { const pool = shuf(m.ex.filter(e => e.k !== 'cw')); const weak = pool.filter(e => !S.items[e.id] || S.items[e.id].b < 2); const items = [...weak, ...pool.filter(e => !weak.includes(e))].slice(0, 9); items.push(...genItems(m.gens || [], 1)); if (by('cw').length && Math.random() < .3) items.push(pick(by('cw'))); return play(shuf(items), o); }
 if (['qcm', 'vf', 'trou', 'rel', 'cw', 'err', 'ord', 'tri', 'multi'].includes(g)) { const list = by(g); const weak = shuf(list.filter(e => !S.items[e.id] || S.items[e.id].b < 2)); const rest = shuf(list.filter(e => !weak.includes(e))); return play([...weak, ...rest].slice(0, g === 'cw' ? 1 : 12), o); }
 if (g === 'num') { const fixed = by('num'); const items = [...shuf(fixed).slice(0, 3), ...genItems(m.gens || [], 10 - Math.min(3, fixed.length))]; return play(shuf(items), o); }
 if (g === 'ws') return play([{ k: 'ws', w: shuf(cwWords(m)).slice(0, 8), m }], o);
 if (g === 'hang') return play(shuf(cwWords(m)).slice(0, 4).map(w => ({ k: 'hang', w, m })), o);
 if (g === 'mem') { const pairs = shuf(by('rel').flatMap(r => r.p)).slice(0, 6); return play([{ k: 'mem', p: pairs, m }], o); }
 if (g === 'symb') return symView(back);
 if (g === 'wire') return wireList(back, m.wiring);
 if (g === 'sim') return simHome(back);
 if (g === 'dm') return departMoteur(back);
 if (g === 'cons') return consHome(back);
 if (g === 'devis') return devis(back);
 if (g === 'cwx') return cwxHome(back, [m.id]);
 if (g === 'tabw') return tabHome(back);
 if (g === 'flash') return flashView(m, back);
}

// ---------- Lecteur d'exercices ----------
const BRAVO = ['Bravo !', 'Excellent !', 'Bien branché !', 'Le courant passe !', 'Parfait !', 'Nickel !', 'Impeccable !'];
const OUPS = ['Pas tout à fait…', 'Presque !', 'Attention au piège :', 'On corrige ensemble :', 'Raté, mais ça va rentrer :'];
function play(items, o) {
 let i = 0; const res = []; let t0 = Date.now(), timer = null;
 const c = o.c || '#2457c5';
 const end = () => {
  clearInterval(timer);
  const ok = res.filter(Boolean).length, n = res.length || 1, pc = ok / n;
  if (o.onEnd) return o.onEnd(res, items);
  const st = nStars(pc);
  app.innerHTML = `<div class="wrap player" style="--c:${c}"><div class="card res"><h2>${pc >= .8 ? 'Super séance !' : pc >= .5 ? 'Bien joué !' : 'Continue, ça vient !'}</h2><div class="big">${ok} / ${res.length}</div><p>${starsH(st)}</p><p style="font-weight:700">Exercices réussis du premier coup. Les erreurs reviendront dans ta page du jour.</p>
  <div class="acts" style="justify-content:center">${res.some(r => !r) ? '<button class="btn" id="again-err">Refaire mes erreurs</button>' : ''}<button class="btn" id="again">Rejouer</button><button class="btn y" id="fin">Continuer</button></div></div></div>`;
  $('#fin').onclick = () => go(o.back || home);
  $('#again').onclick = () => go(() => play(items.map(x => x.gen ? x : x), o));
  const e = $('#again-err'); if (e) e.onclick = () => go(() => play(items.filter((x, k) => !res[k]), o));
 };
 const step = () => {
  if (i >= items.length) return end();
  const it = items[i];
  const [kn, ki] = KINDS[it.k] || ['Exercice', 'bolt'];
  app.innerHTML = `<div class="wrap player" style="--c:${c}">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${Math.round(i / items.length * 100)}%"></i></span><b>${i + 1}/${items.length}</b>${o.timer ? `<b id="tm"></b>` : ''}</div>
  <div class="card"><div class="kind">${ic(ki)} ${kn}${it.m && o.showMod ? ` <span class="tag" style="font-family:Nunito">${esc(it.m.t)}</span>` : ''}</div><div id="ex"></div><div id="fb"></div></div></div>`;
  $('#quit').onclick = () => { clearInterval(timer); go(o.back || home); };
  if (o.timer) { const tick = () => { const left = Math.max(0, o.timer - (Date.now() - t0) / 1000); const tm = $('#tm'); if (tm) tm.textContent = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`; if (left <= 0) { clearInterval(timer); while (res.length < items.length) res.push(false); end(); } }; clearInterval(timer); timer = setInterval(tick, 1000); tick(); }
  let answered = false;
  R[it.k](it, $('#ex'), (ok, extra) => {
   if (answered) return; answered = true; res[i] = ok; rec(it, ok);
   const x = [extra, it.x].filter(Boolean).map(esc).join('<br>');
   $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'ko'}">${ok ? pick(BRAVO) : pick(OUPS)}${x ? `<span class="ex">${x}</span>` : ''}</div><div class="acts"><button class="btn y" id="nx">${i + 1 < items.length ? 'Suivant' : 'Voir mon score'} →</button></div>`;
   $('#nx').onclick = () => { i++; step(); }; $('#nx').focus({ preventScroll: true });
   $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
 };
 step();
}

// ---------- Moteurs de jeux ----------
const R = {};
R.qcm = (it, h, done) => {
 const op = shuf(it.a.map((t, k) => ({ t, ok: k === 0 })));
 h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="opts">${op.map((o, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span>${esc(o.t)}</button>`).join('')}</div>`;
 $$('.opt', h).forEach(b => b.onclick = () => { const o = op[+b.dataset.k]; $$('.opt', h).forEach((x, k) => { x.disabled = true; if (op[k].ok) x.classList.add('ok'); }); if (!o.ok) b.classList.add('ko'); done(o.ok, o.ok ? '' : 'Bonne réponse : ' + it.a[0]); });
};
R.symq = (it, h, done) => { const pool = SYM.filter(s => s.id !== it.s.id && s.c === it.s.c); const op = shuf([it.s, ...shuf(pool).slice(0, 3)]);
 h.innerHTML = `<div class="symbig">${symSvg(it.s)}</div><div class="opts">${op.map((s, k) => `<button class="opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span>${esc(s.n)}</button>`).join('')}</div>`;
 $$('.opt', h).forEach(b => b.onclick = () => { const s = op[+b.dataset.k]; $$('.opt', h).forEach((x, k) => { x.disabled = true; if (op[k] === it.s) x.classList.add('ok'); }); if (s !== it.s) b.classList.add('ko'); done(s === it.s, s === it.s ? '' : 'C\'était : ' + it.s.n); }); };
R.symf = (it, h, done) => { const pool = SYM.filter(s => s.id !== it.s.id); const op = shuf([it.s, ...shuf(pool).slice(0, 3)]);
 h.innerHTML = `<div class="qt">Touche le symbole : « ${esc(it.s.n)} »</div><div class="symopts">${op.map((s, k) => `<button class="opt" data-k="${k}" aria-label="choix ${k + 1}">${symSvg(s)}</button>`).join('')}</div>`;
 $$('.opt', h).forEach(b => b.onclick = () => { const s = op[+b.dataset.k]; $$('.opt', h).forEach((x, k) => { x.disabled = true; if (op[k] === it.s) x.classList.add('ok'); }); if (s !== it.s) b.classList.add('ko'); done(s === it.s, s === it.s ? '' : 'Tu as touché : ' + s.n); }); };
R.symd = (it, h, done) => {
 h.innerHTML = `<div class="qt">Dessine : « ${esc(it.s.n)} »</div><div class="draw"><canvas width="600" height="400"></canvas><div class="ghost" hidden>${symSvg(it.s)}</div></div><div class="acts"><button class="btn ghost" id="clr">Effacer</button><button class="btn y" id="cmp">Comparer avec le modèle</button></div><div id="self"></div>`;
 const cv = $('canvas', h), cx = cv.getContext('2d'); let dn = false;
 const ink = getComputedStyle(document.body).color; cx.strokeStyle = ink; cx.lineWidth = 9; cx.lineCap = 'round'; cx.lineJoin = 'round';
 const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
 cv.onpointerdown = e => { dn = true; cv.setPointerCapture(e.pointerId); const [x, y] = pt(e); cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + .1, y); cx.stroke(); };
 cv.onpointermove = e => { if (!dn) return; const [x, y] = pt(e); cx.lineTo(x, y); cx.stroke(); };
 cv.onpointerup = cv.onpointercancel = () => dn = false;
 $('#clr', h).onclick = () => cx.clearRect(0, 0, cv.width, cv.height);
 $('#cmp', h).onclick = () => { $('.ghost', h).hidden = false; $('#self', h).innerHTML = `<p style="font-weight:800;margin:12px 0 6px">Le modèle est en vert. Ton dessin est-il juste ?</p><div class="vfrow"><button class="opt" id="sok">Oui, réussi</button><button class="opt" id="sko">Non, à revoir</button></div>`; $('#sok', h).onclick = () => { $$('#self button', h).forEach(b => b.disabled = true); done(true); }; $('#sko', h).onclick = () => { $$('#self button', h).forEach(b => b.disabled = true); done(false); }; };
};
R.vf = (it, h, done) => {
 h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="vfrow"><button class="opt" data-v="1">Vrai</button><button class="opt" data-v="0">Faux</button></div>`;
 $$('.opt', h).forEach(b => b.onclick = () => { const v = b.dataset.v === '1', ok = v === it.v; $$('.opt', h).forEach(x => { x.disabled = true; if ((x.dataset.v === '1') === it.v) x.classList.add('ok'); }); if (!ok) b.classList.add('ko'); done(ok, ok ? '' : `C'était ${it.v ? 'VRAI' : 'FAUX'}.`); });
};
R.trou = (it, h, done) => {
 const parts = it.t.split(/\[(.+?)\]/), ans = parts.filter((_, k) => k % 2);
 const bank = shuf([...ans, ...it.d].map((w, k) => ({ w, k })));
 const fill = ans.map(() => null); let cur = 0;
 const draw = () => {
  h.innerHTML = `<div class="qt" style="margin-bottom:6px">Complète avec les étiquettes.</div><div class="holes">${parts.map((p, k) => k % 2 ? `<button class="slot${(k - 1) / 2 === cur ? ' cur' : ''}" data-s="${(k - 1) / 2}">${fill[(k - 1) / 2] != null ? esc(bank[fill[(k - 1) / 2]].w) : '&nbsp;'}</button>` : esc(p)).join('')}</div>
  <div class="bank">${bank.map((b, k) => `<button class="chip${fill.includes(k) ? ' used' : ''}" data-b="${k}">${esc(b.w)}</button>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${fill.includes(null) ? 'disabled' : ''}>Valider</button></div>`;
  $$('.slot', h).forEach(s => s.onclick = () => { const k = +s.dataset.s; if (fill[k] != null) fill[k] = null; cur = k; draw(); });
  $$('.chip', h).forEach(c => c.onclick = () => { let k = fill[cur] == null ? cur : fill.indexOf(null); if (k < 0) return; fill[k] = +c.dataset.b; const nx = fill.indexOf(null); cur = nx < 0 ? k : nx; draw(); });
  $('#ok', h).onclick = check;
 };
 const check = () => {
  let all = true;
  $$('.slot', h).forEach((s, k) => { const good = bank[fill[k]].w.trim().toLowerCase() === ans[k].trim().toLowerCase(); s.classList.add(good ? 'ok' : 'ko'); s.disabled = true; if (!good) { all = false; s.innerHTML = `<s>${esc(bank[fill[k]].w)}</s>&nbsp;→ ${esc(ans[k])}`; } s.classList.remove('cur'); });
  $$('.chip', h).forEach(c => c.disabled = true); $('#ok', h).remove();
  done(all);
 };
 draw();
};
R.rel = (it, h, done) => {
 const L = shuf(it.p.map((p, k) => ({ t: p[0], k }))), Rr = shuf(it.p.map((p, k) => ({ t: p[1], k })));
 let sel = null, err = 0, n = 0;
 h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="cols"><div class="opts">${L.map(x => `<button class="opt" data-l="${x.k}">${esc(x.t)}</button>`).join('')}</div><div class="opts">${Rr.map(x => `<button class="opt" data-r="${x.k}">${esc(x.t)}</button>`).join('')}</div></div>`;
 $$('[data-l]', h).forEach(b => b.onclick = () => { $$('[data-l]', h).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.l; });
 $$('[data-r]', h).forEach(b => b.onclick = () => {
  if (sel == null) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return toast("Touche d'abord un élément à gauche"); }
  const lb = $(`[data-l="${sel}"]`, h);
  if (it.p[+b.dataset.r][1] === it.p[sel][1]) { lb.classList.remove('sel'); lb.classList.add('done'); b.classList.add('done'); sel = null; if (++n === it.p.length) done(err === 0, err ? `${err} erreur${err > 1 ? 's' : ''} en route.` : ''); }
  else { err++; b.classList.add('shake'); lb.classList.add('shake'); setTimeout(() => { b.classList.remove('shake'); lb.classList.remove('shake'); }, 400); }
 });
};
R.err = (it, h, done) => {
 const m = it.t.match(/^(.*?)\{(.+?)\|(.+?)\}(.*)$/), toks = [];
 const add = (s, g) => s.split(/\s+/).filter(Boolean).forEach(w => toks.push({ w, g }));
 add(m[1], 0); add(m[2], 1); add(m[4], 0);
 h.innerHTML = `<div class="qt" style="margin-bottom:6px">Une erreur s'est glissée dans la phrase : touche-la.</div><div class="words">${toks.map((t, k) => `<button class="w" data-k="${k}">${esc(t.w)}</button>`).join(' ')}</div><div id="fx"></div>`;
 $$('.w', h).forEach(b => b.onclick = () => {
  const t = toks[+b.dataset.k]; $$('.w', h).forEach(x => x.disabled = true);
  $$('.w', h).forEach((x, k) => { if (toks[k].g) x.classList.add('ok'); });
  if (!t.g) b.classList.add('ko');
  $('#fx', h).innerHTML = `<p class="fix">Correction : ${esc(m[1])}<u>${esc(m[3])}</u>${esc(m[4])}</p>`;
  done(!!t.g);
 });
};
R.ord = (it, h, done) => {
 let pool = shuf(it.s.map((s, k) => ({ s, k }))); if (pool.every((p, k) => p.k === k)) pool.reverse();
 const ans = [];
 const draw = () => {
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="lbl">Ton ordre (touche pour retirer)</div><div class="olist">${ans.map((a, k) => `<button class="oitem" data-a="${k}"><span class="n">${k + 1}</span>${esc(a.s)}</button>`).join('') || '<p style="color:var(--ink2);margin:4px 0">Touche les étapes ci-dessous dans le bon ordre.</p>'}</div>
  <div class="lbl">Étapes à placer</div><div class="olist">${pool.map((p, k) => `<button class="oitem" data-p="${k}"><span class="n" style="background:var(--line2);color:var(--ink)">?</span>${esc(p.s)}</button>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${pool.length ? 'disabled' : ''}>Valider</button></div>`;
  $$('[data-p]', h).forEach(b => b.onclick = () => { ans.push(pool.splice(+b.dataset.p, 1)[0]); draw(); });
  $$('[data-a]', h).forEach(b => b.onclick = () => { pool.push(ans.splice(+b.dataset.a, 1)[0]); draw(); });
  $('#ok', h).onclick = () => { let all = true; $$('[data-a]', h).forEach((b, k) => { const g = ans[k].k === k; if (!g) all = false; b.classList.add(g ? 'ok' : 'ko'); b.disabled = true; }); $('#ok', h).remove(); done(all, all ? '' : 'Bon ordre : ' + it.s.map((s, k) => `${k + 1}) ${s}`).join(' · ')); };
 };
 draw();
};
R.tri = (it, h, done) => {
 const cats = Object.keys(it.g), chips = shuf(cats.flatMap(c => it.g[c].map(w => ({ w, c }))));
 const where = chips.map(() => null); let sel = null;
 const draw = () => {
  const chipH = k => `<button class="chip${sel === k ? ' sel' : ''}" data-c="${k}">${esc(chips[k].w)}</button>`;
  h.innerHTML = `<div class="qt">${esc(it.t)}</div><p style="margin:-6px 0 8px;color:var(--ink2);font-weight:700;font-size:14px">Touche une étiquette, puis la case où la ranger.</p><div class="bank">${chips.map((c, k) => where[k] == null ? chipH(k) : '').join('') || '<span style="color:var(--ink2)">Tout est rangé !</span>'}</div>
  <div class="buckets">${cats.map((c, ci) => `<div class="bucket${sel != null ? ' hot' : ''}" data-k="${ci}" role="button" tabindex="0"><h4>${esc(c)}</h4>${chips.map((x, k) => where[k] === ci ? chipH(k) : '').join('')}</div>`).join('')}</div>
  <div class="acts"><button class="btn y" id="ok" ${where.includes(null) ? 'disabled' : ''}>Valider</button></div>`;
  $$('.chip', h).forEach(b => b.onclick = e => { e.stopPropagation(); const k = +b.dataset.c; sel = sel === k ? null : k; draw(); });
  $$('.bucket', h).forEach(b => b.onclick = () => { if (sel == null) return; where[sel] = +b.dataset.k; sel = null; draw(); });
  $('#ok', h).onclick = () => { let all = true; $$('.bucket .chip', h).forEach(b => { const k = +b.dataset.c, g = cats[where[k]] === chips[k].c; if (!g) all = false; b.classList.add(g ? 'ok' : 'ko'); b.disabled = true; }); $$('.bucket', h).forEach(b => b.onclick = null); $('#ok', h).remove(); done(all, all ? '' : 'Les étiquettes en rouge sont mal rangées.'); };
 };
 draw();
};
R.num = (it, h, done) => {
 h.innerHTML = `<div class="qt">${esc(it.t)}</div><form class="numrow" id="f"><input id="v" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse"><span class="u">${esc(it.u || '')}</span></form><p style="color:var(--ink2);font-size:14px;font-weight:700;margin:6px 0 0">Virgule ou point acceptés. Arrondis raisonnablement.</p><div class="acts"><button class="btn y" id="ok">Valider</button></div>`;
 const go2 = e => { if (e) e.preventDefault(); const raw = $('#v', h).value.replace(/\s/g, '').replace(',', '.'); if (raw === '' || isNaN(+raw)) return toast('Entre un nombre'); const v = +raw, r = it.r;
  const ok = it.tol === 0 ? Math.abs(v - r) < 1e-6 : Math.abs(v - r) <= Math.max(Math.abs(r) * it.tol, 0.005);
  $('#v', h).disabled = true; $('#ok', h).remove(); $('#v', h).style.borderColor = ok ? 'var(--ok)' : 'var(--ko)';
  done(ok, `Réponse attendue : ${String(Math.round(r * 1000) / 1000).replace('.', ',')} ${it.u || ''}`); };
 $('#f', h).onsubmit = go2; $('#ok', h).onclick = go2; setTimeout(() => { const i = $('#v', h); if (i && matchMedia('(pointer:fine)').matches) i.focus(); }, 50);
};
// --- mots croisés ---
function buildCW(list) {
 const words = list.map(([w, q]) => ({ w: norm(w), q })).filter(x => x.w.length >= 3);
 let best = null;
 for (let att = 0; att < 40; att++) {
  const order = [words[0], ...shuf(words.slice(1))].sort((a, b) => att % 2 ? 0 : b.w.length - a.w.length);
  const G = new Map(), D = new Map(), placed = [];
  const key = (r, c) => r + ',' + c;
  const can = (w, r, c, dr, dc, first) => {
   if (G.has(key(r - dr, c - dc)) || G.has(key(r + dr * w.length, c + dc * w.length))) return -1;
   let x = 0;
   for (let i = 0; i < w.length; i++) { const rr = r + dr * i, cc = c + dc * i, k = key(rr, cc);
    if (G.has(k)) { if (G.get(k) !== w[i] || D.get(k) === (dr ? 'v' : 'h') || D.get(k) === 'x') return -1; x++; }
    else { if (G.has(key(rr + dc, cc + dr)) || G.has(key(rr - dc, cc - dr))) return -1; } }
   return first || x ? x : -1;
  };
  const put = (o, r, c, dr, dc) => { for (let i = 0; i < o.w.length; i++) { const k = key(r + dr * i, c + dc * i); D.set(k, G.has(k) ? 'x' : dr ? 'v' : 'h'); G.set(k, o.w[i]); } placed.push({ ...o, r, c, dir: dr ? 'v' : 'h' }); };
  put(order[0], 0, 0, 0, 1);
  for (const o of order.slice(1)) {
   const opts = [];
   for (const [k, ch] of G) { const [r0, c0] = k.split(',').map(Number);
    for (let i = 0; i < o.w.length; i++) if (o.w[i] === ch) for (const [dr, dc] of [[0, 1], [1, 0]]) { const r = r0 - dr * i, c = c0 - dc * i, s = can(o.w, r, c, dr, dc); if (s > 0) opts.push([s + Math.random(), r, c, dr, dc]); } }
   if (opts.length) { opts.sort((a, b) => b[0] - a[0]); const [, r, c, dr, dc] = opts[0]; put(o, r, c, dr, dc); }
  }
  let r0 = 1e9, c0 = 1e9, r1 = -1e9, c1 = -1e9; for (const k of G.keys()) { const [r, c] = k.split(',').map(Number); r0 = Math.min(r0, r); c0 = Math.min(c0, c); r1 = Math.max(r1, r); c1 = Math.max(c1, c); }
  const sc = placed.length * 100 - (r1 - r0 + 1) * (c1 - c0 + 1) * 0.5 - Math.abs((r1 - r0) - (c1 - c0)) * 3;
  if (!best || sc > best.sc) best = { sc, placed: placed.map(p => ({ ...p, r: p.r - r0, c: p.c - c0 })), R: r1 - r0 + 1, C: c1 - c0 + 1 };
 }
 const st = new Map(); let n = 0;
 best.placed.sort((a, b) => a.r - b.r || a.c - b.c).forEach(p => { const k = p.r + ',' + p.c; if (!st.has(k)) st.set(k, ++n); p.n = st.get(k); });
 return best;
}
R.cw = (it, h, done) => {
 const B = it.B || buildCW(it.w), cells = {};
 B.placed.forEach((p, wi) => { for (let i = 0; i < p.w.length; i++) { const r = p.r + (p.dir === 'v' ? i : 0), c = p.c + (p.dir === 'h' ? i : 0), k = r + ',' + c; (cells[k] || (cells[k] = { ch: p.w[i], ws: [] })).ws.push(wi); } });
 const avail = Math.min(h.clientWidth || 320, 640); const cs = Math.max(20, Math.min(38, Math.floor((avail - (B.C - 1) * 2) / B.C)));
 let cur = 0;
 const clue = d => B.placed.map((p, k) => [p, k]).filter(([p]) => p.dir === d).map(([p, k]) => `<li data-w="${k}"><b>${p.n}.</b> ${esc(p.q)} (${p.w.length})</li>`).join('');
 h.innerHTML = `<div class="qt">${esc(it.t)}</div><div class="scroll"><div class="cwgrid" style="--cs:${cs}px;grid-template-columns:repeat(${B.C},var(--cs))">${Array.from({ length: B.R * B.C }, (_, i) => { const r = Math.floor(i / B.C), c = i % B.C, k = r + ',' + c, x = cells[k]; if (!x) return '<div class="cwc b"></div>'; const nb = B.placed.find(p => p.r === r && p.c === c); return `<div class="cwc" data-k="${k}">${nb ? `<span class="nb">${nb.n}</span>` : ''}<input maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="case"></div>`; }).join('')}</div></div>
 <div class="clues"><div><h4>Horizontalement →</h4><ol>${clue('h')}</ol></div><div><h4>Verticalement ↓</h4><ol>${clue('v')}</ol></div></div>
 <div class="acts"><button class="btn ghost" id="hint">Une lettre</button><button class="btn ghost" id="sol">Solution</button><button class="btn y" id="ok">Vérifier</button></div>`;
 const inp = k => $(`.cwc[data-k="${k}"] input`, h);
 const wcells = wi => { const p = B.placed[wi]; return Array.from({ length: p.w.length }, (_, i) => (p.r + (p.dir === 'v' ? i : 0)) + ',' + (p.c + (p.dir === 'h' ? i : 0))); };
 const hl = () => { $$('.cwc', h).forEach(c => c.classList.remove('hl')); wcells(cur).forEach(k => $(`.cwc[data-k="${k}"]`, h).classList.add('hl')); $$('.clues li', h).forEach(l => l.classList.toggle('cur', +l.dataset.w === cur)); };
 let hints = 0, finished = false;
 $$('.cwc input', h).forEach(i => {
  const k = i.parentNode.dataset.k;
  i.onfocus = () => { if (!cells[k].ws.includes(cur)) cur = cells[k].ws[0]; hl(); };
  i.onclick = () => { const ws = cells[k].ws; if (ws.length > 1 && ws.includes(cur) && document.activeElement === i) { cur = ws[(ws.indexOf(cur) + 1) % ws.length]; hl(); } };
  i.oninput = () => { i.value = norm(i.value).slice(-1); i.parentNode.classList.remove('ko', 'ok'); if (i.value) { const cs2 = wcells(cur), p = cs2.indexOf(k); if (p >= 0 && p < cs2.length - 1) inp(cs2[p + 1]).focus(); } };
  i.onkeydown = e => { if (e.key === 'Backspace' && !i.value) { const cs2 = wcells(cur), p = cs2.indexOf(k); if (p > 0) { e.preventDefault(); const pr = inp(cs2[p - 1]); pr.value = ''; pr.focus(); } } };
 });
 $$('.clues li', h).forEach(l => l.onclick = () => { cur = +l.dataset.w; const f = wcells(cur).find(k => !inp(k).value) || wcells(cur)[0]; inp(f).focus(); });
 const check = () => { let all = true; for (const k in cells) { const i = inp(k), g = i.value === cells[k].ch; i.parentNode.classList.toggle('ok', g && !!i.value); i.parentNode.classList.toggle('ko', !g && !!i.value); if (!g) all = false; }
  B.placed.forEach((p, wi) => $(`.clues li[data-w="${wi}"]`, h).classList.toggle('done', wcells(wi).every(k => inp(k).value === cells[k].ch))); return all; };
 $('#ok', h).onclick = () => { if (finished) return; if (check()) { finished = true; $$('.cwc input', h).forEach(i => i.disabled = true); done(hints <= (it.maxH != null ? it.maxH : 2), hints ? `Avec ${hints} lettre${hints > 1 ? 's' : ''} d'aide.` : 'Grille complète sans aide !'); } else toast('Il reste des cases vides ou fausses (en rouge).'); };
 $('#hint', h).onclick = () => { const k = wcells(cur).find(k => inp(k).value !== cells[k].ch); if (!k) return; inp(k).value = cells[k].ch; hints++; check(); };
 $('#sol', h).onclick = () => { if (finished) return; finished = true; for (const k in cells) { inp(k).value = cells[k].ch; inp(k).disabled = true; } check(); done(false, 'Grille révélée : rejoue-la plus tard pour la réussir seul.'); };
 if (it.give) B.placed.forEach((p, wi) => { const k = wcells(wi)[0], i = inp(k); i.value = cells[k].ch; i.disabled = true; i.parentNode.classList.add('given'); });
 hl();
};
// --- mots mêlés ---
R.ws = (it, h, done) => {
 const words = it.w.map(([w]) => norm(w)).filter(w => w.length <= 11);
 const n = Math.min(12, Math.max(9, ...words.map(w => w.length)));
 let G, placed;
 for (let a = 0; a < 60; a++) {
  G = Array.from({ length: n }, () => Array(n).fill('')); placed = [];
  for (const w of shuf(words)) { let ok = false;
   for (let t = 0; t < 120 && !ok; t++) { const [dr, dc] = pick([[0, 1], [1, 0], [1, 1], [0, 1], [1, 0]]); const r = ri(0, n - 1 - dr * (w.length - 1)), c = ri(0, n - 1 - dc * (w.length - 1)); if (r < 0 || c < 0) continue;
    if ([...w].every((ch, i) => !G[r + dr * i][c + dc * i] || G[r + dr * i][c + dc * i] === ch)) { [...w].forEach((ch, i) => G[r + dr * i][c + dc * i] = ch); placed.push({ w, r, c, dr, dc }); ok = true; } } }
  if (placed.length >= Math.min(words.length, 6)) break;
 }
 const AB = 'AEIOURSTLNCMDP'; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!G[r][c]) G[r][c] = pick(AB.split(''));
 const avail = Math.min(h.clientWidth || 320, 560), cs = Math.max(22, Math.min(40, Math.floor((avail - (n - 1) * 3) / n)));
 const found = new Set(); let a = null;
 h.innerHTML = `<div class="qt">Retrouve les ${placed.length} mots cachés (→, ↓ ou en diagonale ↘). Touche la 1re lettre puis la dernière.</div><div class="ws" style="--cs:${cs}px;grid-template-columns:repeat(${n},var(--cs))">${G.flatMap((row, r) => row.map((ch, c) => `<button data-r="${r}" data-c="${c}">${ch}</button>`)).join('')}</div><div class="wlist">${placed.map(p => `<span data-w="${p.w}">${p.w}</span>`).join('')}</div><div class="acts"><button class="btn ghost" id="give">J'abandonne</button></div>`;
 const cell = (r, c) => $(`.ws button[data-r="${r}"][data-c="${c}"]`, h);
 const mark = p => { for (let i = 0; i < p.w.length; i++) cell(p.r + p.dr * i, p.c + p.dc * i).classList.add('f'); $(`.wlist span[data-w="${p.w}"]`, h).classList.add('f'); };
 $$('.ws button', h).forEach(b => b.onclick = () => {
  const r = +b.dataset.r, c = +b.dataset.c;
  if (!a) { a = [r, c]; b.classList.add('a'); return; }
  cell(a[0], a[1]).classList.remove('a');
  const p = placed.find(p => !found.has(p.w) && ((p.r === a[0] && p.c === a[1] && p.r + p.dr * (p.w.length - 1) === r && p.c + p.dc * (p.w.length - 1) === c) || (p.r === r && p.c === c && p.r + p.dr * (p.w.length - 1) === a[0] && p.c + p.dc * (p.w.length - 1) === a[1])));
  a = null;
  if (p) { found.add(p.w); mark(p); if (found.size === placed.length) { $('#give', h).remove(); done(true, 'Tous les mots sont trouvés !'); } } else { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); }
 });
 $('#give', h).onclick = () => { placed.forEach(mark); $('#give', h).remove(); done(found.size === placed.length, `${found.size} mot(s) trouvé(s) sur ${placed.length}.`); };
};
// --- mot mystère ---
R.hang = (it, h, done) => {
 const w = norm(it.w[0]), clue = it.w[1], got = new Set(); let lives = 7, over = false;
 const fuse = on => `<svg viewBox="0 0 24 24" fill="none" stroke="${on ? 'var(--ink)' : 'var(--ko)'}" stroke-width="2" style="opacity:${on ? 1 : .4}">${on ? IC.fuse : IC.fuse + '<path d="M10 9l4 6"/>'}</svg>`;
 const draw = () => {
  const win = [...w].every(ch => got.has(ch));
  h.innerHTML = `<div class="qt">Indice : ${esc(clue)}</div><div class="fuses" aria-label="${lives} fusibles restants">${Array.from({ length: 7 }, (_, i) => fuse(i < lives)).join('')}</div><div class="mystery">${[...w].map(ch => `<span>${got.has(ch) || over ? ch : ''}</span>`).join('')}</div><div class="kbd">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => `<button data-l="${ch}" ${got.has(ch) || over || win ? 'disabled' : ''} class="${got.has(ch) && w.includes(ch) ? 'ok' : ''}">${ch}</button>`).join('')}</div>`;
  $$('.kbd button', h).forEach(b => b.onclick = () => { const l = b.dataset.l; got.add(l); if (!w.includes(l)) lives--; if (lives <= 0) over = true; draw(); const win2 = [...w].every(ch => got.has(ch)); if (win2) done(true, `Le mot était ${w}.`); else if (over) done(false, `Le mot était ${w}.`); });
 };
 draw();
};
// --- memory ---
R.mem = (it, h, done) => {
 const cards = shuf(it.p.flatMap((p, k) => [{ t: p[0], k, s: p.s0, side: 0 }, { t: p[1], k, s: p.s1, side: 1 }]));
 const pairOK = (x, y) => x.k === y.k || (x.side !== y.side && (x.side ? it.p[y.k][1] === x.t : it.p[x.k][1] === y.t));
 let up = [], got = 0, moves = 0, lock = false;
 h.innerHTML = `<div class="qt">Retourne deux cartes qui vont ensemble.</div><div class="mem">${cards.map((c, i) => `<button class="mc" data-i="${i}"><span class="back">?</span></button>`).join('')}</div><p id="mv" style="font-weight:800;color:var(--ink2)">0 coup</p>`;
 const face = c => c.s ? symSvg(c.s) : esc(c.t);
 $$('.mc', h).forEach(b => b.onclick = () => {
  const i = +b.dataset.i; if (lock || up.includes(i) || b.classList.contains('done')) return;
  b.classList.add('up'); b.innerHTML = face(cards[i]); up.push(i);
  if (up.length === 2) { moves++; $('#mv', h).textContent = moves + ' coups'; const [a, c] = up;
   if (pairOK(cards[a], cards[c])) { [a, c].forEach(j => $(`.mc[data-i="${j}"]`, h).classList.add('done')); up = []; if (++got === it.p.length) done(moves <= it.p.length * 2 + 2, `Terminé en ${moves} coups.`); }
   else { lock = true; setTimeout(() => { [a, c].forEach(j => { const e = $(`.mc[data-i="${j}"]`, h); e.classList.remove('up'); e.innerHTML = '<span class="back">?</span>'; }); up = []; lock = false; }, 900); } }
 });
};

// ---------- Page du jour, examen, fiches ----------
function daily() {
 const seen = ALL.filter(e => S.items[e.id]);
 const weak = shuf(seen.filter(e => S.items[e.id].b < 2 && e.k !== 'cw')).sort((a, b) => S.items[a.id].b - S.items[b.id].b).slice(0, 5);
 const due = shuf(seen.filter(e => S.items[e.id].b >= 2 && S.items[e.id].b < 5 && Date.now() - S.items[e.id].t > [0, 0, 2, 5, 12, 30][S.items[e.id].b] * 864e5 && e.k !== 'cw')).slice(0, 2);
 const order = PLAN.flatMap(p => p[3]);
 const curMods = order.map(id => MODS.find(m => m.id === id)).filter(m => modPct(m) < .9).slice(0, 2);
 const fresh2 = shuf((curMods.length ? curMods : MODS).flatMap(m => m.ex.filter(e => !S.items[e.id] && e.k !== 'cw'))).slice(0, 10 - weak.length - due.length - 1);
 const items = shuf([...weak, ...due, ...fresh2]);
 items.push(...genItems((curMods[0] || MODS[0]).gens.length ? (curMods[0] || MODS[0]).gens : ['ohm', 'pui'], 1));
 play(items, { title: 'Page du jour', c: '#f4b400', back: home, showMod: true });
}
function examIntro() {
 app.innerHTML = `<div class="wrap player"><button class="back" id="bk">${ic('back')} Accueil</button><div class="card" style="--c:#1d2b4f"><div class="kind">${ic('exam')} Examen blanc</div><h2 style="font-size:36px;margin:8px 0">20 questions, 30 minutes</h2><p>Questions tirées de tout le programme pro (et un peu de PSE) : QCM, vrai/faux, textes à trous, calculs, erreurs à trouver. À la fin, tu obtiens une note sur 20 et le détail par module pour savoir quoi retravailler.</p>${S.exams.length ? `<p style="font-weight:800">Tes derniers examens : ${S.exams.slice(-5).map(e => `${String(e.s).replace('.', ',')}/20`).join(' · ')}</p>` : ''}<div class="acts"><button class="btn y" id="go">${ic('clock')} Lancer le chrono</button></div></div></div>`;
 $('#bk').onclick = () => go(home);
 $('#go').onclick = () => go(exam);
}
function exam() {
 const pro = MODS.filter(m => !['general', 'maths'].includes(m.id));
 const pool = shuf(pro.flatMap(m => m.ex.filter(e => ['qcm', 'vf', 'trou', 'err'].includes(e.k))));
 const used = {}, items = [];
 for (const e of pool) { if (items.length >= 16) break; if ((used[e.m.id] || 0) >= 2) continue; used[e.m.id] = (used[e.m.id] || 0) + 1; items.push(e); }
 const g = genItems(['ohm', 'courantP', 'energie', 'chute', 'tri', 'calibreDj', 'isolR', 'nbId', 'prisesCircuit', 'vitesse'], 4); g.forEach(x => x.m = { t: 'Calcul', id: 'calc' });
 const all = shuf([...items, ...g]);
 play(all, { title: 'Examen blanc', c: '#1d2b4f', timer: 30 * 60, showMod: true, onEnd: (res) => {
  const ok = res.filter(Boolean).length, note = Math.round(ok / all.length * 20 * 10) / 10;
  S.exams.push({ d: today(), s: note }); save();
  const byM = {}; all.forEach((e, k) => { const t = e.m ? e.m.t : 'Calcul'; (byM[t] || (byM[t] = [0, 0]))[1]++; if (res[k]) byM[t][0]++; });
  app.innerHTML = `<div class="wrap player" style="--c:#1d2b4f"><div class="card res"><h2>${note >= 14 ? 'Très solide !' : note >= 10 ? 'Admis, continue !' : 'Encore un effort'}</h2><div class="big">${String(note).replace('.', ',')}/20</div><p style="font-weight:700">${ok} bonnes réponses sur ${all.length}</p></div>
  <h3 class="sec">Détail par module</h3><div class="note"><div class="scroll"><table><thead><tr><th>Module</th><th>Réussite</th></tr></thead><tbody>${Object.entries(byM).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([t, [a, b]]) => `<tr><td>${esc(t)}</td><td style="color:${a / b < .5 ? 'var(--ko)' : 'var(--ok)'};font-weight:800">${a}/${b}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="acts"><button class="btn" id="re">Nouvel examen</button><button class="btn y" id="fin">Accueil</button></div></div>`;
  $('#re').onclick = () => go(examIntro); $('#fin').onclick = () => go(home);
 } });
}
function flashView(m, back = home) {
 const deck = (m ? [m] : MODS).flatMap(mm => (mm.gloss || []).map(([a, b]) => ({ key: mm.id + '|' + a, a, b, m: mm })));
 const now = Date.now();
 const due = deck.filter(c => S.cards[c.key] && S.cards[c.key].due <= now), nw = deck.filter(c => !S.cards[c.key]);
 let q2 = shuf([...shuf(due), ...shuf(nw).slice(0, Math.max(5, 15 - due.length))]).slice(0, 20);
 if (!q2.length) q2 = shuf(deck).slice(0, 10);
 let i = 0, okc = 0;
 const show = () => {
  if (i >= q2.length) { app.innerHTML = `<div class="wrap player"><div class="card res" style="--c:#2457c5"><h2>Paquet terminé !</h2><div class="big">${okc}/${q2.length}</div><p style="font-weight:700">cartes sues. Les autres reviendront plus tôt.</p><div class="acts" style="justify-content:center"><button class="btn" id="again">Un autre paquet</button><button class="btn y" id="fin">Terminer</button></div></div></div>`; $('#again').onclick = () => go(() => flashView(m, back)); $('#fin').onclick = () => go(back); return; }
  const c = q2[i];
  app.innerHTML = `<div class="wrap player" style="--c:${c.m.col}"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><span class="bar"><i style="width:${Math.round(i / q2.length * 100)}%"></i></span><b>${i + 1}/${q2.length}</b></div>
  <p class="tag">${esc(c.m.t)}</p><button class="flip" id="fl" style="width:100%;display:block;padding:0"><div class="in"><div class="f">${esc(c.a)}</div><div class="b">${esc(c.b)}</div></div></button><p style="text-align:center;color:var(--ink2);font-weight:700">Touche la carte pour la retourner</p><div class="acts" id="ac" style="justify-content:center;visibility:hidden"><button class="btn" id="no">À revoir</button><button class="btn y" id="yes">Je savais</button></div></div>`;
  $('#quit').onclick = () => go(back);
  $('#fl').onclick = () => { $('#fl').classList.toggle('on'); $('#ac').style.visibility = 'visible'; };
  const ans = ok => { const r = S.cards[c.key] || { b: 0, due: 0 }; r.b = ok ? Math.min(5, r.b + 1) : 0; r.due = Date.now() + (ok ? [1, 2, 4, 8, 16, 30][r.b] : 0.01) * 864e5; S.cards[c.key] = r; if (ok) okc++; bump(ok, ok ? 3 : 1); i++; show(); };
  $('#yes').onclick = () => ans(true); $('#no').onclick = () => ans(false);
 };
 show();
}

// ---------- Symboles ----------
function symView(back = home) {
 app.innerHTML = `<div class="wrap" style="--c:#283593"><button class="back" id="bk">${ic('back')} Retour</button><header class="mhead"><h2>Les symboles</h2><p style="margin:6px 0 0;font-weight:700">${SYM.length} symboles de schéma et de plan à connaître par cœur.</p></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" data-g="mix"><span class="gi">${ic('bolt')}</span><span><b>Mélange de symboles</b><small>10 questions : reconnaître et retrouver</small></span></button>
  <button class="game" data-g="symq"><span class="gi">${ic('sym')}</span><span><b>Quel est ce symbole ?</b><small>je vois, je nomme</small></span></button>
  <button class="game" data-g="symf"><span class="gi">${ic('qcm')}</span><span><b>Trouve le bon symbole</b><small>je lis, je reconnais</small></span></button>
  <button class="game" data-g="symd"><span class="gi">${ic('trou')}</span><span><b>Dessine-le</b><small>au doigt, puis compare</small></span></button>
  <button class="game" data-g="mem"><span class="gi">${ic('mem')}</span><span><b>Memory des symboles</b><small>6 paires à retrouver</small></span></button>
 </div>
 <h2 class="sec">La planche des symboles</h2><div class="gal">${SYM.map(s => `<figure>${symSvg(s)}<figcaption>${esc(s.n)}</figcaption></figure>`).join('')}</div></div>`;
 $('#bk').onclick = () => go(back);
 const o = { title: 'Symboles', c: '#283593', back: () => symView(back) };
 $$('[data-g]').forEach(b => b.onclick = () => go(() => { const g = b.dataset.g; const S2 = shuf(SYM);
  if (g === 'mix') play(S2.slice(0, 10).map((s, k) => ({ k: k % 2 ? 'symf' : 'symq', s, id: 'sym:' + s.id + (k % 2 ? 'f' : 'q') })), o);
  if (g === 'symq' || g === 'symf') play(S2.slice(0, 10).map(s => ({ k: g, s, id: 'sym:' + s.id + g.slice(-1) })), o);
  if (g === 'symd') play(S2.slice(0, 6).map(s => ({ k: 'symd', s })), o);
  if (g === 'mem') play([{ k: 'mem', p: S2.slice(0, 6).map(s => Object.assign([s.n, s.n], { s0: s })) }], o);
 }));
}

// ---------- Atelier de câblage ----------
function wireList(back = home, only) {
 const ids = only || Object.keys(CIRCUITS);
 app.innerHTML = `<div class="wrap" style="--c:#2e7d32"><button class="back" id="bk">${ic('back')} Retour</button><header class="mhead"><h2>Atelier de câblage</h2><p style="margin:6px 0 0;font-weight:700">Choisis la couleur du fil, touche deux bornes pour les relier. Mets sous tension pour essayer, puis fais vérifier ton montage.</p></header>
 <div class="games" style="margin-top:16px">${ids.map(id => `<button class="game" data-c="${id}"><span class="gi">${ic('plug')}</span><span><b>${esc(CIRCUITS[id].t)} ${S.wiring[id] ? starsH(1, 1) : ''}</b><small>${esc(CIRCUITS[id].but)}</small></span></button>`).join('')}</div></div>`;
 $('#bk').onclick = () => go(back);
 $$('[data-c]').forEach(b => b.onclick = () => go(() => bench(b.dataset.c, () => wireList(back, only))));
}
function bench(cid, back) {
 const C = CIRCUITS[cid]; let wires = [], col = 'L', selT = null, test = false, sim = null;
 const W = 360, H = Math.max(...C.dev.map(d => d.y + DEV[d.ty].h)) + 30;
 const tpos = (d, k) => { const T = DEV[d.ty], i = T.t.indexOf(k); return [d.x + T.tx[i], d.side === 'b' ? d.y + T.h : d.y]; };
 app.innerHTML = `<div class="wrap player" style="--c:#2e7d32"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><h2 style="font-size:28px">${esc(C.t)}</h2></div>
 <p style="font-weight:700;margin:0 0 10px">${esc(C.but)}</p>
 <div class="bench"><div class="wires" id="cols">${FILS.map(f => `<button data-f="${f.k}" aria-pressed="${f.k === col}"><i style="background:${f.k === 'PE' ? 'repeating-linear-gradient(90deg,#2e9d57 0 6px,#ffd400 6px 12px)' : f.c}"></i>${f.n}</button>`).join('')}</div>
 <svg class="board" id="bd" viewBox="0 0 ${W} ${H}"></svg>
 <div class="modebar"><button class="btn ghost" id="undo">Annuler</button><button class="btn ghost" id="clear">Tout effacer</button><button class="btn ghost" id="sol">Solution</button><button class="btn" id="pow">${ic('bolt')} Mettre sous tension</button><button class="btn y" id="chk">Vérifier</button></div></div>
 <div id="msg"></div>
 <details class="note" style="margin-top:12px"><summary style="font-weight:800;min-height:44px;display:flex;align-items:center">Rappels pour ce montage</summary><ul class="chk"><li>Fil <b>marron</b> (ou rouge, noir) : la phase qui part du disjoncteur.</li><li>Fil <b>orange</b> (ou violet) : les retours et navettes après un interrupteur.</li><li>Fil <b>bleu</b> : uniquement le neutre. Fil <b>vert-jaune</b> : uniquement la terre.</li><li>L'interrupteur coupe toujours la <b>phase</b>. Les bornes PE vont à la barrette de terre.</li><li>Touche un fil pour le supprimer (hors tension).</li></ul></details></div>`;
 $('#quit').onclick = () => go(back);
 const bd = $('#bd');
 const devH = d => {
  const T = DEV[d.ty]; let st = '', extra = '';
  if (test && sim) {
   const s = sim.st[d.id];
   if (d.ty === 'lamp' || d.ty === 'voy') { const on = sim.lit(d.id); extra = `<circle cx="${T.w - 22}" cy="${T.h / 2}" r="14" fill="${on ? '#ffd400' : 'none'}" stroke="var(--ink)" stroke-width="2"/>${on ? `<circle cx="${T.w - 22}" cy="${T.h / 2}" r="22" fill="#ffd40055"/>` : ''}`; }
   if (d.ty === 'prise') { const on = sim.lit(d.id); extra = `<text x="${T.w - 8}" y="22" text-anchor="end" style="font-weight:800;fill:${on ? 'var(--ok)' : 'var(--ink2)'}">${on ? '230 V' : '0 V'}</text>`; }
   if (d.ty === 'mvol') { const m = sim.motor(d.id); extra = `<text x="${T.w - 8}" y="22" text-anchor="end" style="font-weight:800;font-size:13px;fill:${m ? 'var(--ok)' : 'var(--ink2)'}">${m === 1 ? '▲ monte' : m === -1 ? '▼ descend' : m === 2 ? 'les 2 sens !' : 'arrêt'}</text>`; }
   if (d.ty === 'sw' || d.ty === 'vv' || d.ty === 'perm') st = s ? (d.ty === 'sw' ? 'fermé' : 'position 2') : (d.ty === 'sw' ? 'ouvert' : 'position 1');
   if (d.ty === 'sw2') st = `touche 1 : ${s[0] ? 'ON' : 'off'} · touche 2 : ${s[1] ? 'ON' : 'off'}`;
   if (d.ty === 'inv') st = ['arrêt', '▲ montée', '▼ descente'][s];
   if (d.ty === 'tl' || d.ty === 'km' || d.ty === 'kmi') st = (sim.coil(d.id) ? 'bobine alimentée · ' : '') + (s ? 'contact fermé' : 'contact ouvert');
   if (d.ty === 'bp' || d.ty === 'bpnc') st = sim.press[d.id] ? 'appuyé' : 'à maintenir';
  } else {
   const hint = { sw: 'interrupteur', sw2: 'double allumage', vv: 'va-et-vient', perm: 'permutateur', bp: 'poussoir NO', bpnc: 'poussoir NC', lamp: 'lampe classe I', voy: 'voyant', prise: 'prise 2P+T', tl: 'bobine A1-A2 · contact 1-2', km: 'bobine A1-A2 · 13-14 NO · 1-2 puissance', kmi: 'bobine A1-A2 · 13-14 NO · 21-22 NC', rt: 'contact NC 95-96', inv: 'montée / arrêt / descente', mvol: 'moteur tubulaire', src: 'L phase · N neutre · PE terre' }[d.ty] || '';
   st = hint;
  }
  const ly = d.side === 'b' ? 20 : T.h - 26;
  return `<g class="dev${T.act && test ? ' act' : ''}" data-d="${d.id}" transform="translate(${d.x},${d.y})"><rect class="box" width="${T.w}" height="${T.h}" rx="10" ${d.ty === 'src' ? 'style="fill:var(--volt2)"' : ''}/><text x="10" y="${ly}" style="font-size:12.5px">${esc(d.lab)}</text><text x="10" y="${ly + 15}" style="font-weight:600;fill:var(--ink2)">${esc(st)}</text>${extra}</g>`;
 };
 const draw = () => {
  sim = test ? (sim || makeSim(C, wires)) : null;
  const fault = sim && sim.fault();
  const wireH = wires.map((w, i) => { const [da, ka] = w.a.split('.'), [db, kb] = w.b.split('.'); const A = C.dev.find(d => d.id === da), B2 = C.dev.find(d => d.id === db); const [x1, y1] = tpos(A, ka), [x2, y2] = tpos(B2, kb); const s1 = A.side === 'b' ? 1 : -1, s2 = B2.side === 'b' ? 1 : -1; const off = 30 + (i % 4) * 7; const f = FILS.find(f => f.k === w.c); return `<path class="wire" data-w="${i}" d="M${x1} ${y1}C${x1} ${y1 + s1 * off} ${x2} ${y2 + s2 * off} ${x2} ${y2}" stroke="${f.c}"/>`; }).join('');
  const termH = C.dev.flatMap(d => DEV[d.ty].t.map(k => { const [x, y] = tpos(d, k), id = d.id + '.' + k; const ly = d.side === 'b' ? -8 : 22; return `<g class="term${selT === id ? ' sel' : ''}" data-t="${id}"><circle cx="${x}" cy="${y}" r="18" fill="transparent"/><circle class="t" cx="${x}" cy="${y}" r="8"/><text x="${x}" y="${y + (d.side === 'b' ? 24 : -13)}" text-anchor="middle">${esc(k)}</text></g>`; })).join('');
  bd.innerHTML = `<defs><pattern id="vj" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="12" fill="#2e9d57"/><rect x="6" width="6" height="12" fill="#ffd400"/></pattern></defs>${C.dev.map(devH).join('')}${wireH}${termH}${fault ? `<rect x="10" y="${H - 34}" width="${W - 20}" height="28" rx="8" fill="var(--kobg)" stroke="var(--ko)"/><text x="${W / 2}" y="${H - 15}" text-anchor="middle" style="font:800 12px Nunito;fill:var(--ko)">${esc(fault)}</text>` : ''}`;
  $$('.term', bd).forEach(g => g.onclick = () => { if (test) return; const id = g.dataset.t; if (!selT) { selT = id; return draw(); } if (selT === id) { selT = null; return draw(); } if (!wires.some(w => (w.a === selT && w.b === id) || (w.a === id && w.b === selT))) wires.push({ a: selT, b: id, c: col }); selT = null; draw(); });
  $$('.wire', bd).forEach(p => p.onclick = () => { if (test) return; wires.splice(+p.dataset.w, 1); draw(); });
  if (test) $$('.dev', bd).forEach(g => { const d = C.dev.find(x => x.id === g.dataset.d), T = DEV[d.ty]; if (!T.act) return;
   if (T.act === 'push') { g.onpointerdown = e => { e.preventDefault(); sim.press(d.id); draw(); }; const up = () => { if (sim && sim.press[d.id]) { sim.release(d.id); draw(); } }; g.onpointerup = up; g.onpointerleave = up; g.onpointercancel = up; }
   else if (T.act === 'toggle2') g.onclick = e => { const r = bd.getBoundingClientRect(); const x = (e.clientX - r.left) * W / r.width - d.x; sim.toggle(d.id, x > T.w / 2 ? 1 : 0); draw(); };
   else g.onclick = () => { sim.toggle(d.id); draw(); }; });
 };
 $$('#cols button').forEach(b => b.onclick = () => { col = b.dataset.f; $$('#cols button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
 $('#undo').onclick = () => { if (test) return; wires.pop(); draw(); };
 $('#clear').onclick = () => { if (test) return; wires = []; draw(); };
 $('#pow').onclick = () => { test = !test; sim = null; selT = null; $('#pow').innerHTML = test ? `${ic('x')} Couper la tension` : `${ic('bolt')} Mettre sous tension`; $('#pow').classList.toggle('y', test); $('#msg').innerHTML = test ? '<p class="note" style="margin-top:10px;font-weight:700">Sous tension : touche les interrupteurs, maintiens les poussoirs appuyés, et regarde ce qui se passe.</p>' : ''; draw(); };
 $('#sol').onclick = () => { if (test) $('#pow').click(); wires = []; for (const n of C.nets) { const c = n[n.length - 1], t = n.slice(0, -1); for (let i = 1; i < t.length; i++) wires.push({ a: t[i - 1], b: t[i], c }); } draw(); $('#msg').innerHTML = '<p class="note" style="margin-top:10px;font-weight:700">Voici une solution. Efface tout et refais-la de mémoire pour gagner l\'étoile !</p>'; C.shown = true; };
 $('#chk').onclick = () => {
  const e = checkWiring(C, wires);
  if (!e.length) { const first = !S.wiring[cid]; if (!C.shown) { S.wiring[cid] = true; bump(true, first ? 50 : 10); } $('#msg').innerHTML = `<div class="fb ok">Montage correct, bravo ! ${C.shown ? "(Refais-le sans regarder la solution pour gagner l'étoile.)" : first ? '+50 XP' : ''}<span class="ex">Mets-le sous tension pour le voir fonctionner.</span></div>`; }
  else $('#msg').innerHTML = `<div class="fb ko">Il y a ${e.length > 1 ? 'des problèmes' : 'un problème'} :<ul class="chk ex">${e.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  $('#msg').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
 };
 draw();
}

topbar();
home();
