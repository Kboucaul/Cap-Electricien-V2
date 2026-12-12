// ===== Ateliers : mots croisés à 3 niveaux, consignation, devis =====
IC.lock = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.5"/>';
IC.euro = '<path d="M18 6.5A7 7 0 1 0 18 17.5"/><path d="M4 10h10M4 14h10"/>';

// ---------- Mots croisés ----------
const CWL = [
 { n: 'Apprenti', d: '7 mots courts, la première lettre de chaque mot est donnée', w: 7, max: 8, give: true, maxH: 4, pref: ['cw', 'gl'] },
 { n: 'Compagnon', d: '10 mots jusqu’à 10 lettres, aucune lettre donnée', w: 10, max: 10, give: false, maxH: 2, pref: 'any' },
 { n: 'Expert', d: '13 mots, indices tirés des phrases du cours, réussite sans aide', w: 13, max: 13, give: false, maxH: 0, pref: ['co', 'gl'] },
];
function cwxPool(mods) {
 if (!cwxPool.c) cwxPool.c = {};
 const key = mods.map(m => m.id).join(',');
 if (cwxPool.c[key]) return cwxPool.c[key];
 const seen = new Set(), out = [];
 const words = t => t.trim().split(/[\s'’-]+/).filter(Boolean).length;
 const push = (w, c, src, m) => {
  const n = norm(w); if (n.length < 3 || n.length > 13 || seen.has(n) || /\d/.test(w)) return;
  const nw = words(w); if (nw > 3) return;
  const toks = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().split(/[^A-Z]+/).filter(Boolean);
  const cw2 = ' ' + toks(c).join(' ') + ' ', aw = ' ' + toks(w).join(' ') + ' ';
  if (norm(c).length < 6 || cw2.includes(aw)) return;
  seen.add(n); out.push({ w: n, c: nw > 1 ? `${c} (${nw} mots)` : c, src, m });
 };
 const esc2 = t => t.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
 for (const m of mods) {
  m.ex.filter(e => e.k === 'cw').forEach(e => e.w.forEach(([w, c]) => push(w, c, 'cw', m)));
  (m.gloss || []).forEach(([t, d]) => push(t, d.replace(new RegExp(esc2(t), 'gi'), '…'), 'gl', m));
  m.cours.split('\n').forEach(ln => {
   const body = ln.trim().replace(/^(- |> |! |= |#+ )/, '');
   (body.match(/\*\*(.+?)\*\*/g) || []).forEach(x => {
    const b = x.slice(2, -2); if (!/^[A-Za-zÀ-ÿ'’ -]+$/.test(b)) return;
    let c = body.replace(x, '_____').replace(/\*\*/g, '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
    if (c.length > 150) { const k = c.indexOf('_____'); const a = Math.max(0, k - 80); c = (a ? '… ' : '') + c.slice(a, a + 150).trim() + '…'; }
    if (c.replace('_____', '').trim().length < 20) return;
    push(b, c, 'co', m);
   });
  });
 }
 return cwxPool.c[key] = out;
}
function cwxGrid(lv, ids) {
 const L = CWL[lv], mods = ids ? MODS.filter(m => ids.includes(m.id)) : MODS;
 let pool = cwxPool(mods).filter(x => x.w.length <= L.max);
 { const p = pool.filter(x => L.pref.includes(x.src)); if (p.length >= L.w + 3) pool = p; }
 const n = Math.min(L.w, pool.length);
 let best = null;
 for (let t = 0; t < 24; t++) {
  const pickd = shuf(pool).slice(0, n + 1);
  const B = buildCW(pickd.map(x => [x.w, x.c]));
  const sc = Math.min(B.placed.length, n) * 10 - Math.max(0, Math.min(B.R, B.C) - 14) * 15;
  if (!best || sc > best.sc) best = { sc, B };
  if (B.placed.length >= n && Math.min(B.R, B.C) <= 13) break;
 }
 let B = best.B;
 if (B.C > B.R && B.C > 13) { // grille plus haute que large : mieux sur téléphone
  const pl = B.placed.map(p => ({ ...p, r: p.c, c: p.r, dir: p.dir === 'h' ? 'v' : 'h' }));
  const stn = new Map(); let k = 0; pl.sort((a, b) => a.r - b.r || a.c - b.c).forEach(p => { const key = p.r + ',' + p.c; if (!stn.has(key)) stn.set(key, ++k); p.n = stn.get(key); });
  B = { ...B, placed: pl, R: B.C, C: B.R };
 }
 const titre = ids && ids.length === 1 ? MODS.find(m => m.id === ids[0]).t : 'Tous les sujets';
 return { k: 'cw', t: `Mots croisés · ${L.n} · ${titre}`, w: B.placed.map(p => [p.w, p.q]), B, give: L.give, maxH: L.maxH };
}
function cwxHome(back = home, preset) {
 let lv = (S.cwx && S.cwx.lv) || 0;
 const st = S.cwx || (S.cwx = { lv: 0, ok: [0, 0, 0] });
 const draw = () => {
  const mods = MODS.map(m => [m, cwxPool([m]).length]).filter(x => x[1] >= 6);
  app.innerHTML = `<div class="wrap" style="--c:#6a1b9a;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
  <header class="mhead"><h2>Mots croisés</h2><p style="margin:6px 0 0;font-weight:700">Des grilles toujours nouvelles, construites avec le vocabulaire de tout le programme (${cwxPool(MODS).length} mots). Choisis ton niveau, puis un sujet ou le grand mélange.</p></header>
  <h3 class="sec" style="font-size:24px">1. Le niveau</h3>
  <div class="lvls">${CWL.map((L, k) => `<button class="lvl${k === lv ? ' on' : ''}" data-l="${k}"><b>${'★'.repeat(k + 1)} ${L.n}</b><small>${L.d}</small><small class="cnt">${st.ok[k]} grille${st.ok[k] > 1 ? 's' : ''} réussie${st.ok[k] > 1 ? 's' : ''}</small></button>`).join('')}</div>
  <h3 class="sec" style="font-size:24px">2. Le sujet</h3>
  <div class="games">
   <button class="game big" data-s="all"><span class="gi">${ic('cw')}</span><span><b>Tout mélangé</b><small>des mots de tous les modules</small></span></button>
   <button class="game" data-s="pro"><span class="gi">${ic('bolt')}</span><span><b>Programme pro seulement</b><small>EP1 · EP2 · EP3, sans les matières générales</small></span></button>
   ${mods.map(([m, n]) => `<button class="game${preset && preset.includes(m.id) ? ' big' : ''}" data-s="${m.id}"><span class="gi" style="background:${m.col};color:${onC(m.col)}">${ic(m.ic)}</span><span><b>${esc(m.t)}</b><small>${n} mots</small></span></button>`).join('')}
  </div></div>`;
  $('#bk').onclick = () => go(back);
  $$('.lvl').forEach(b => b.onclick = () => { lv = +b.dataset.l; st.lv = lv; save(); draw(); });
  $$('[data-s]').forEach(b => b.onclick = () => { const s = b.dataset.s; const ids = s === 'all' ? null : s === 'pro' ? MODS.filter(m => !['pse', 'maths', 'general'].includes(m.id)).map(m => m.id) : [s]; go(() => cwxPlay(lv, ids, () => cwxHome(back, preset))); });
  if (preset) { const b = $(`[data-s="${preset[0]}"]`); if (b) b.scrollIntoView({ block: 'center' }); }
 };
 draw();
}
function cwxPlay(lv, ids, back) {
 const it = cwxGrid(lv, ids), st = S.cwx;
 play([it], { title: 'Mots croisés', c: '#6a1b9a', back, onEnd: res => {
  if (res[0]) { st.ok[lv]++; save(); }
  app.innerHTML = `<div class="wrap player" style="--c:#6a1b9a"><div class="card res"><h2>${res[0] ? 'Grille réussie !' : 'Grille terminée'}</h2><div class="big">${'★'.repeat(lv + 1)}</div><p style="font-weight:700">Niveau ${CWL[lv].n} · ${it.B.placed.length} mots${res[0] ? '' : ` · pour la valider, il faut finir avec ${CWL[lv].maxH ? 'au plus ' + CWL[lv].maxH + ' lettre' + (CWL[lv].maxH > 1 ? 's' : '') + ' d’aide' : 'aucune aide'}`}</p><p>${st.ok[lv]} grille${st.ok[lv] > 1 ? 's' : ''} réussie${st.ok[lv] > 1 ? 's' : ''} à ce niveau</p>
  <div class="acts" style="justify-content:center"><button class="btn" id="ch">Changer de niveau ou de sujet</button><button class="btn y" id="nw">Nouvelle grille</button></div></div></div>`;
  $('#nw').onclick = () => go(() => cwxPlay(lv, ids, back)); $('#ch').onclick = () => go(back);
 } });
}

// ---------- Atelier consignation ----------
const CONS_SC = [
 { t: 'Remplacer une prise de courant abîmée dans une chambre', org: 'le disjoncteur 20 A du circuit « prises chambres »', tri: false, malt: false },
 { t: 'Remplacer le thermostat du chauffe-eau', org: 'le disjoncteur 20 A du chauffe-eau (et son contacteur jour/nuit)', tri: false, malt: false },
 { t: 'Remplacer un luminaire dans la cuisine', org: 'le disjoncteur 16 A du circuit éclairage', tri: false, malt: false },
 { t: 'Changer les contacts du contacteur d’une pompe en atelier', org: 'le sectionneur porte-fusibles Q1 du départ moteur', tri: true, malt: false },
 { t: 'Remplacer un réglette LED dans un atelier alimenté en triphasé + neutre', org: 'le disjoncteur tétrapolaire du circuit éclairage', tri: true, malt: false },
 { t: 'Intervenir sur un départ qui peut être réalimenté par un groupe électrogène de secours', org: 'l’inverseur de source et le disjoncteur du départ', tri: true, malt: true, why: 'risque de réalimentation par le groupe' },
 { t: 'Intervenir sur une batterie de condensateurs de compensation', org: 'l’interrupteur-sectionneur de la batterie', tri: true, malt: true, why: 'les condensateurs restent chargés : il faut les décharger et les court-circuiter' },
 { t: 'Raccorder un branchement sur une ligne aérienne BT', org: 'les fusibles du coffret de branchement', tri: false, malt: true, why: 'une ligne aérienne peut recevoir une tension induite ou être réalimentée' },
 { t: 'Remplacer le moteur d’un volet roulant', org: 'le disjoncteur 16 A du circuit volets', tri: false, malt: false },
 { t: 'Intervenir sur la prise de recharge du véhicule électrique', org: 'le disjoncteur 20 A et l’ID dédiés à la borne', tri: false, malt: false },
];
const CONS_BAD = [
 ['Vérifier l’absence de tension avec le multimètre', 'La VAT se fait avec un VAT conforme (NF EN 61243-3), pas un multimètre qui peut être mal réglé.'],
 ['Couper simplement l’interrupteur de la pièce', 'Un interrupteur n’est pas un organe de séparation : il ne coupe souvent que la phase et peut être remis par n’importe qui.'],
 ['Prévenir oralement les occupants au lieu de cadenasser', 'La condamnation doit être matérielle (cadenas personnel) et signalée (pancarte). Une consigne orale ne suffit pas.'],
 ['Toucher les conducteurs du dos de la main pour vérifier', 'Jamais ! Seule la VAT avec un appareil adapté prouve l’absence de tension.'],
 ['Retirer l’étiquette du disjoncteur pour ne pas gêner', 'Au contraire : on signale l’organe condamné avec une pancarte.'],
];
function consSteps(s) {
 return [
  ['pre', 'Pré-identifier l’ouvrage et son organe de séparation sur le schéma ou le plan', 'Pré-identification : on repère sur les documents l’ouvrage et l’organe à ouvrir.'],
  ['sep', `Séparer : ouvrir ${s.org}`, 'Séparation : on ouvre l’organe de séparation sur tous les conducteurs actifs.'],
  ['cond', 'Condamner : cadenas personnel + pancarte « Ne pas manœuvrer, travaux en cours »', 'Condamnation : l’organe ne peut plus être refermé par quelqu’un d’autre.'],
  ['ident', 'Identifier sur place l’ouvrage sur lequel on va travailler', 'Identification : on vérifie sur le lieu de travail qu’on est bien sur le bon ouvrage.'],
  ['vat1', 'Tester le VAT sur une source de tension connue', 'Avant la VAT : on vérifie que l’appareil fonctionne.'],
  ['vat2', `Vérifier l’absence de tension entre tous les conducteurs actifs ${s.tri ? '(L1, L2, L3, N)' : '(phase et neutre)'} et entre chacun et la terre`, 'VAT : sur tous les conducteurs, entre eux et par rapport à la terre.'],
  ['vat3', 'Re-tester le VAT sur la source connue', 'Après la VAT : on revérifie l’appareil, sinon la mesure ne prouve rien.'],
  s.malt ? ['malt', 'Poser la mise à la terre et en court-circuit (MALT-CC)', `MALT-CC obligatoire ici : ${s.why}.`] : ['nomalt', 'Pas de MALT-CC : aucun risque de tension induite ni de réalimentation', 'En BT, la MALT-CC n’est exigée qu’en cas de risque de tension induite, de réalimentation ou de charges résiduelles.'],
 ];
}
function deconsSteps(s) {
 return [
  ['fin', 'Vérifier que le travail est fini, les outils rangés et tout le personnel éloigné', 'On ne rend l’ouvrage que lorsque plus personne n’y travaille.'],
  ...(s.malt ? [['rmalt', 'Retirer la MALT-CC', 'La MALT-CC doit être retirée avant toute remise sous tension, sinon c’est un court-circuit franc.']] : []),
  ['rcond', 'Retirer le cadenas et la pancarte', 'On lève la condamnation…'],
  ['ferm', `Refermer ${s.org}`, '…puis on remet sous tension.'],
  ['essai', 'Faire un essai de fonctionnement et prévenir l’utilisateur', 'On termine par l’essai et l’information du client ou du responsable.'],
 ];
}
function consHome(back = home) {
 const st = S.cons || (S.cons = { n: 0, perfect: 0 });
 app.innerHTML = `<div class="wrap" style="--c:#d32f2f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Atelier consignation</h2><p style="margin:6px 0 0;font-weight:700">Une intervention t'est confiée. Touche les actions dans le bon ordre pour consigner (NF C 18-510), puis pour déconsigner. Attention aux pièges et à la MALT-CC : est-elle nécessaire ou pas ?</p>
 <div class="ascstats"><div><b>${st.n}</b><small>consignations</small></div><div><b>${st.perfect}</b><small>sans faute</small></div><div><b>${CONS_SC.length}</b><small>situations</small></div></div></header>
 <div class="games" style="margin-top:16px"><button class="game big" id="go"><span class="gi">${ic('lock')}</span><span><b>Une intervention au hasard</b><small>consignation + déconsignation</small></span></button>
 ${CONS_SC.map((s, k) => `<button class="game" data-k="${k}"><span class="gi">${ic(s.malt ? 'bolt' : 'lock')}</span><span><b>${esc(s.t)}</b><small>${s.tri ? 'triphasé' : 'monophasé'}</small></span></button>`).join('')}</div></div>`;
 $('#bk').onclick = () => go(back);
 $('#go').onclick = () => go(() => consPlay(pick(CONS_SC), () => consHome(back)));
 $$('[data-k]').forEach(b => b.onclick = () => go(() => consPlay(CONS_SC[+b.dataset.k], () => consHome(back))));
}
function consPlay(s, back) {
 const st = S.cons || (S.cons = { n: 0, perfect: 0 });
 const phases = [['Consignation', consSteps(s)], ['Déconsignation', deconsSteps(s)]];
 let ph = 0, done = [], errs = 0, log = [];
 const deck = () => {
  const steps = phases[ph][1];
  const bad = ph === 0 ? shuf(CONS_BAD).slice(0, 2).map(([t, w]) => ['x', t, w]) : [];
  if (ph === 0) bad.push(s.malt ? ['x', 'Pas de MALT-CC : aucun risque de tension induite ni de réalimentation', `Si : ${s.why}.`] : ['x', 'Poser la mise à la terre et en court-circuit (MALT-CC)', 'Pas nécessaire ici : en BT on ne la pose qu’en cas de risque de tension induite, de réalimentation ou de charges résiduelles.']);
  if (ph === 1) bad.push(['x', 'Remettre sous tension pour vérifier, puis finir de ranger', 'Jamais de remise sous tension tant que le personnel n’est pas éloigné et le travail terminé.']);
  return shuf([...steps, ...bad]);
 };
 let cards = deck(), dead = new Set();
 const draw = (msg) => {
  const steps = phases[ph][1];
  app.innerHTML = `<div class="wrap player" style="--c:#d32f2f"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${phases[ph][0]}</b><small>étape ${done.length + 1} / ${steps.length} · ${errs} erreur${errs > 1 ? 's' : ''}</small></div></div>
  <div class="card"><div class="kind">${ic('lock')} Intervention</div><div class="qt">${esc(s.t)}</div>
  <ol class="steps">${done.map(d => `<li>${esc(d[1])}</li>`).join('')}</ol>
  <div id="fb">${msg || ''}</div>
  <p class="mlab">Que fais-tu maintenant ?</p>
  <div class="opts">${cards.map((c, k) => done.includes(c) ? '' : `<button class="opt${dead.has(k) ? ' ko' : ''}" data-k="${k}" ${dead.has(k) ? 'disabled' : ''}>${esc(c[1])}</button>`).join('')}</div></div></div>`;
  $('#quit').onclick = () => go(back);
  $$('[data-k]').forEach(b => b.onclick = () => tap(+b.dataset.k));
 };
 const tap = k => {
  const c = cards[k], steps = phases[ph][1], want = steps[done.length];
  if (c === want) {
   done.push(c);
   if (done.length === steps.length) {
    if (ph === 0) { ph = 1; done = []; cards = deck(); dead = new Set(); return draw(`<div class="fb ok">Ouvrage consigné : tu peux travailler en sécurité. ${s.malt ? '' : '(Pas de MALT-CC nécessaire.)'} Le travail est fait : maintenant, déconsigne.</div>`); }
    return finish();
   }
   return draw(`<div class="fb ok">${esc(c[2])}</div>`);
  }
  errs++;
  if (c[0] === 'x') { dead.add(k); log.push(c[1]); return draw(`<div class="fb ko">Non ! ${esc(c[2])}</div>`); }
  log.push(c[1]);
  draw(`<div class="fb ko">Pas encore : avant ça, il faut « ${esc(want[1])} ». ${esc(want[2])}</div>`);
 };
 const finish = () => {
  st.n++; if (!errs) st.perfect++; bump(!errs, errs ? 5 : 20);
  app.innerHTML = `<div class="wrap player" style="--c:#d32f2f"><div class="card res"><h2>${errs ? 'Intervention terminée' : 'Sans faute !'}</h2><div class="big">${errs} erreur${errs > 1 ? 's' : ''}</div><p>${starsH(errs === 0 ? 3 : errs <= 2 ? 2 : 1)}</p>
  <div class="note" style="text-align:left"><b>À retenir :</b><ol class="steps">${consSteps(s).map(x => `<li>${esc(x[1])}</li>`).join('')}</ol></div>
  <div class="acts" style="justify-content:center"><button class="btn" id="fin">Retour</button><button class="btn y" id="re">Autre intervention</button></div></div></div>`;
  $('#fin').onclick = () => go(back); $('#re').onclick = () => go(() => consPlay(pick(CONS_SC.filter(x => x !== s)), back));
 };
 draw();
}

// ---------- Atelier devis ----------
const CATA = {
 c25: ['Câble R2V 3G2,5 mm²', 'm', 1.15], c15: ['Câble R2V 3G1,5 mm²', 'm', 0.85], icta: ['Gaine ICTA Ø20', 'm', 0.45],
 pc: ['Prise 2P+T 16 A', 'u', 6.5], bo: ['Boîte d’encastrement', 'u', 0.85], dj20: ['Disjoncteur 20 A', 'u', 11.9], dj16: ['Disjoncteur 16 A', 'u', 10.9],
 sa: ['Interrupteur simple allumage', 'u', 5.9], vv: ['Interrupteur va-et-vient', 'u', 6.9], dcl: ['DCL + douille', 'u', 4.2], rj: ['Prise RJ45 grade 2TV', 'u', 14.9], dj32: ['Disjoncteur 32 A', 'u', 13.5], c6: ['Câble R2V 3G6 mm²', 'm', 3.4], bc: ['Boîte de connexion plaque', 'u', 6.8],
};
const CHANT = [
 { t: 'Ajout de prises dans la chambre', cab: 'c25', lines: () => { const n = ri(2, 4); return [['pc', n], ['bo', n], ['dj20', 1]]; }, mo: [2.5, 3, 3.5] },
 { t: 'Création d’un circuit éclairage en va-et-vient dans le couloir', cab: 'c15', lines: () => [['vv', 2], ['dcl', ri(1, 2)], ['bo', ri(3, 4)], ['dj16', 1]], mo: [2, 2.5, 3] },
 { t: 'Création du circuit de la plaque de cuisson', cab: 'c6', lines: () => [['bc', 1], ['dj32', 1]], mo: [1.5, 2] },
 { t: 'Câblage d’un bureau : prises et RJ45', cab: 'c25', lines: () => { const n = ri(3, 5); return [['pc', n], ['rj', ri(1, 2)], ['bo', n + 1], ['dj20', 1]]; }, mo: [3, 4, 4.5] },
];
const CTX = [
 ['dans une maison construite en 1998', 10, 'Travaux dans un logement achevé depuis plus de 2 ans : TVA à 10 %.'],
 ['dans un appartement des années 1970', 10, 'Logement de plus de 2 ans : TVA à 10 %.'],
 ['dans une maison neuve en construction', 20, 'Construction neuve : TVA à 20 %.'],
 ['dans les locaux d’une entreprise', 20, 'Local professionnel : TVA à 20 %.'],
];
const eur = v => v.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const r2 = v => Math.round(v * 100) / 100;
function devis(back = home) {
 const ch = pick(CHANT), cx = pick(CTX), taux = pick([40, 42, 45, 48]), h = pick(ch.mo);
 const seg = Array.from({ length: ri(2, 4) }, () => pick([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7.5, 8]));
 const segN = ['Tableau → première boîte', 'Boîte → appareil 1', 'Appareil 1 → appareil 2', 'Appareil 2 → appareil 3'];
 const L = Math.ceil(seg.reduce((a, b) => a + b, 0) * 1.1 - 1e-9);
 const lines = [[ch.cab, L], ['icta', L], ...ch.lines()];
 const mat = r2(lines.reduce((a, [k, q]) => a + r2(q * CATA[k][2]), 0)), mo = r2(h * taux), ht = r2(mat + mo), tva = r2(ht * cx[1] / 100), ttc = r2(ht + tva);
 const A = { L, mat, mo, ht, tv: cx[1], tva, ttc };
 const U = {}; let res = null;
 const F = [
  ['L', `Longueur de câble à commander (m)`, `Somme des tronçons ${seg.map(v => fr(v)).join(' + ')} = ${fr(seg.reduce((a, b) => a + b, 0))} m, + 10 % de marge = ${fr(r2(seg.reduce((a, b) => a + b, 0) * 1.1))} m, arrondi au mètre supérieur : ${L} m.`, 'm'],
  ['mat', 'Total matériel HT (€)', `${lines.map(([k, q]) => `${q} × ${fr(CATA[k][2])}`).join(' + ')} = ${eur(mat)}.`, '€'],
  ['mo', 'Main-d’œuvre HT (€)', `${fr(h)} h × ${taux} €/h = ${eur(mo)}.`, '€'],
  ['ht', 'Total HT (€)', `Matériel + main-d’œuvre = ${eur(mat)} + ${eur(mo)} = ${eur(ht)}.`, '€'],
  ['tv', 'Taux de TVA', cx[2], 'sel'],
  ['tva', 'Montant de la TVA (€)', `${eur(ht)} × ${cx[1]} % = ${eur(tva)}.`, '€'],
  ['ttc', 'Total TTC (€)', `HT + TVA = ${eur(ht)} + ${eur(tva)} = ${eur(ttc)}.`, '€'],
 ];
 const good = k => { const v = U[k]; if (v == null || v === '') return false; if (k === 'tv') return +v === A.tv; const x = +String(v).replace(',', '.').replace(/\s|€/g, ''); return k === 'L' ? x === A.L : Math.abs(x - A[k]) <= 0.02; };
 const draw = () => {
  app.innerHTML = `<div class="wrap player" style="--c:#2e7d32"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Atelier devis</b><small>établis le devis du chantier</small></div></div>
  <div class="card"><div class="kind">${ic('euro')} Chantier</div><div class="qt">${esc(ch.t)} ${esc(cx[0])}.</div>
  <p class="mlab">Le métré (longueurs mesurées sur le plan)</p>
  <div class="scroll"><table><tbody>${seg.map((v, k) => `<tr><td>${segN[k]}</td><td style="text-align:right">${fr(v)} m</td></tr>`).join('')}</tbody></table></div>
  <p style="font-size:14px;font-weight:700;color:var(--ink2)">Règle de l'entreprise : on ajoute 10 % de marge au métré et on arrondit au mètre supérieur. La gaine a la même longueur que le câble.</p>
  <p class="mlab">Le matériel (prix catalogue HT)</p>
  <div class="scroll"><table><thead><tr><th>Article</th><th>Qté</th><th>PU HT</th></tr></thead><tbody>${lines.map(([k, q], i) => `<tr><td>${esc(CATA[k][0])}</td><td>${i < 2 ? '<b>?</b> m' : q + ' ' + CATA[k][1]}</td><td>${eur(CATA[k][2])}</td></tr>`).join('')}</tbody></table></div>
  <p style="font-weight:700">Main-d'œuvre : ${fr(h)} h au taux de ${taux} € HT de l'heure.</p></div>
  <div class="card" style="margin-top:14px">${F.map(([k, l, why, u]) => `<div class="crow ${res != null ? (good(k) ? 'good' : 'bad') : ''}" style="margin-bottom:10px"><label style="font-weight:800;display:block;margin-bottom:4px">${l}</label>
   ${u === 'sel' ? `<select data-f="${k}" ${res != null ? 'disabled' : ''}><option value="">—</option>${[5.5, 10, 20].map(v => `<option value="${v}" ${+U[k] === v ? 'selected' : ''}>${fr(v)} %</option>`).join('')}</select>` : `<input data-f="${k}" inputmode="decimal" autocomplete="off" value="${esc(U[k] || '')}" ${res != null ? 'disabled' : ''} style="max-width:200px">`}
   ${res != null && !good(k) ? `<p class="why">${esc(why)}</p>` : res != null ? `<p class="why" style="color:var(--ok)">Juste.</p>` : ''}</div>`).join('')}
  <div id="out">${res != null ? `<div class="fb ${res === F.length ? 'ok' : 'ko'}">${res} / ${F.length} justes.${res === F.length ? ' Devis parfait !' : ''}</div>` : ''}</div>
  <div class="acts">${res != null ? '<button class="btn" id="re">Un autre chantier</button>' : '<button class="btn y" id="ok">Vérifier le devis</button>'}</div></div></div>`;
  $('#quit').onclick = () => go(back);
  $$('[data-f]').forEach(i => i.oninput = i.onchange = () => U[i.dataset.f] = i.value);
  const ok = $('#ok'); if (ok) ok.onclick = () => { res = F.filter(([k]) => good(k)).length; const st = S.devis || (S.devis = { n: 0, perfect: 0 }); st.n++; if (res === F.length) st.perfect++; bump(res === F.length, res * 2); draw(); };
  const re = $('#re'); if (re) re.onclick = () => go(() => devis(back));
 };
 draw();
}
