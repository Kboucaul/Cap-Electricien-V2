/**
 * « Tout comprendre », rangé par thème, et les liens entre les sujets.
 *
 * AN_TH : chaque animation a une place et une seule (vérifié par anThVerif, lancé dans les tests).
 *   sec : [titre, 'ids…'] ; out : ateliers du catalogue ; films : ids ; cours : chapitres.
 * AN_AV : ce qu'il vaut mieux avoir compris avant. L'inverse donne « Et après ».
 * AN_FI : le film où l'on voit la notion servir pour de vrai.
 */
const AN_TH = [
  {
    id: 'lois',
    c: '#2457c5',
    v: 'ohm',
    t: 'Les lois et les grands principes',
    s: 'Tension, courant, puissance, alternatif : ce qui explique tout le reste.',
    sec: [
      ['Le courant', 'tension ohm serpar noeud resfil effets contactmauvais'],
      ['La puissance et l’énergie', 'puissance energie joule rendement plaque lumens'],
      ['L’alternatif et le triphasé', 'alternatif triphase etoiletri neutrecoupe cosphi pqs']
    ],
    out: ['t-bac', 't-calc', 't-lab', 't-2k'],
    films: 'f_neutretri f_couplage f_linky',
    cours: 'bases puissance alternatif'
  },
  {
    id: 'mesure',
    c: '#0f766e',
    v: 'mesurer',
    t: 'Mesurer et contrôler',
    s: 'Quel appareil, où poser les pointes, et ce que veut dire le chiffre.',
    sec: [
      ['Les mesures de tous les jours', 'mesurer continuite ampere vat'],
      ['Contrôler une installation', 'isolement essais']
    ],
    out: ['t-app', 't-mm', 't-exp', 't-sos'],
    films: 'f_faux230 f_perce f_terre c_final',
    cours: 'mesures maintenance'
  },
  {
    id: 'secu',
    c: '#b3261e',
    v: 'seuils',
    t: 'Rester en vie',
    s: 'Le danger, les bons gestes, et ce qu’on fait avant de toucher un fil.',
    sec: [
      ['Le danger', 'seuils contacts arcflash secours'],
      ['Travailler sans risque', 'habil epi consigne prevention dommage porter panneaux']
    ],
    out: ['t-cons', 't-gest', 't-lab'],
    films: 'f_picote f_bleucoupe c_amiante',
    cours: 'securite pse'
  },
  {
    id: 'prot',
    c: '#6d3fc0',
    v: 'differentiel',
    t: 'Les protections',
    s: 'Disjoncteur, différentiel, terre : qui protège quoi, et comment.',
    sec: [
      ['Protéger les fils', 'disjoncteur courbes fusible selectivite'],
      ['Protéger les personnes', 'terre differentiel typesdiff defauttt regimes'],
      ['Protéger le matériel', 'classes ip parafoudre']
    ],
    out: ['t-tab', 't-lab', 't-exp'],
    films: 'f_idhs f_trente2 f_orage f_neutres',
    cours: 'protections'
  },
  {
    id: 'inst',
    c: '#c2500b',
    v: 'vv',
    t: 'Installer',
    s: 'Les fils, l’éclairage, les prises, le tableau : construire une installation.',
    sec: [
      ['Les fils et les câbles', 'couleurs h07v section chute remplissage connexion enterre'],
      ['L’éclairage', 'simple double vv permut telerupteur minuterie detecteur combienlux'],
      ['Le logement', 'chantier circuits hauteurs volumes equipot etel deuxdiff'],
      ['Le tableau', 'tableau agcp calibreid peigne equilibre'],
      ['Lire un schéma', 'schemas4 developpe nonc reperes filsgaine']
    ],
    out: ['t-wire', 't-su', 't-pf', 't-tab', 't-norme', 't-chf'],
    films: 'c_prise c_vv c_rangee c_tissu c_volumes',
    cours: 'cables eclairage schemas logement pieces tableau'
  },
  {
    id: 'dep',
    c: '#a11d5c',
    v: 'moitie',
    t: 'Dépanner',
    s: 'Une méthode, et les pannes que tu rencontreras vraiment.',
    sec: [
      ['La méthode', 'typesmaint sixetapes moitie'],
      ['Les pannes classiques', 'troiscauses fuite neutre prisemorte lampemorte ledfantome ballon']
    ],
    out: ['t-ecole', 't-sos', 't-sim', 't-diag', 't-film'],
    films: 'f_lavelinge f_deuxprises f_rongeurs f_cumul',
    cours: 'depannage'
  },
  {
    id: 'prod',
    c: '#a16207',
    v: 'cellule',
    t: 'Produire et utiliser l’électricité',
    s: 'De la centrale à la prise, le solaire, le chauffage, la voiture.',
    sec: [
      ['De la centrale à la maison', 'centrale transfo chemin domaines abonnement'],
      ['Le solaire', 'cellule seriepv ombre onduleur autoconso arretpv'],
      ['Consommer moins, au bon moment', 'journuit filpilote delestage pac tri'],
      ['Recharger une voiture', 'modesve borne tempsve']
    ],
    out: ['t-lab', 't-calc'],
    films: 'f_enedis f_onduleur f_mc4 f_enplein f_ve_19h c_borne',
    cours: 'reseau energie pv irve'
  },
  {
    id: 'mot',
    c: '#334a7d',
    v: 'champ',
    t: 'Moteurs et automatismes',
    s: 'Faire tourner, protéger, commander.',
    sec: [
      ['Les moteurs', 'champ contacteur thermique demarrage inversion variateur volet'],
      ['Les automatismes', 'capteur grafcet automate urgence']
    ],
    out: ['t-wire', 't-su', 't-lab'],
    films: 'f_ronfle f_thermique f_maintien c_moteur c_sansneutre',
    cours: 'moteurs industriel'
  },
  {
    id: 'com',
    c: '#0a6f8f',
    v: 'paires',
    t: 'Réseaux et bâtiment connecté',
    s: 'Internet, la fibre, et les bâtiments qui se règlent tout seuls.',
    sec: [
      ['Les réseaux', 'paires etoile rj45 fibre cheminfibre'],
      ['Le bâtiment connecté', 'gtb knx dali lumierejour']
    ],
    out: ['t-rj', 't-wire'],
    films: 'c_reseau f_rj45 c_module',
    cours: 'comm gtb'
  },
  {
    id: 'cap',
    c: '#55607a',
    v: 'pythagore',
    t: 'Maths et matières générales',
    s: 'Les calculs du chantier, et de quoi réussir les autres épreuves.',
    sec: [
      ['Les maths du chantier', 'croix balance pourcent heures sectionfil pythagore thales moyenne'],
      ['Français, histoire, oral', 'verbes oral frise pouvoirs']
    ],
    out: ['t-calc', 't-cwx'],
    films: '',
    cours: 'maths general'
  }
];
const AN_AV = {
  ohm: 'tension balance',
  serpar: 'ohm',
  noeud: 'serpar',
  resfil: 'ohm sectionfil',
  effets: 'tension',
  contactmauvais: 'joule resfil',
  puissance: 'tension ohm',
  energie: 'puissance heures',
  joule: 'puissance ohm',
  rendement: 'puissance pourcent',
  plaque: 'puissance rendement',
  abonnement: 'puissance energie',
  lumens: 'puissance',
  alternatif: 'tension effets',
  triphase: 'alternatif',
  etoiletri: 'triphase',
  neutrecoupe: 'triphase etoiletri',
  cosphi: 'puissance alternatif',
  pqs: 'cosphi pythagore',
  mesurer: 'tension',
  continuite: 'mesurer',
  ampere: 'mesurer serpar',
  vat: 'mesurer consigne',
  isolement: 'continuite ohm',
  essais: 'continuite isolement terre',
  seuils: 'ohm',
  contacts: 'seuils',
  arcflash: 'effets seuils',
  secours: 'seuils',
  habil: 'domaines contacts',
  epi: 'arcflash',
  consigne: 'contacts habil',
  prevention: 'dommage',
  porter: 'dommage',
  panneaux: 'epi',
  disjoncteur: 'joule effets',
  courbes: 'disjoncteur',
  fusible: 'joule',
  selectivite: 'courbes',
  terre: 'contacts',
  differentiel: 'noeud contacts',
  typesdiff: 'differentiel alternatif',
  defauttt: 'terre ohm',
  regimes: 'defauttt transfo',
  classes: 'terre contacts',
  parafoudre: 'terre',
  h07v: 'couleurs',
  section: 'joule sectionfil',
  chute: 'resfil pourcent',
  remplissage: 'section sectionfil',
  connexion: 'contactmauvais',
  enterre: 'section ip',
  simple: 'couleurs serpar',
  double: 'simple',
  vv: 'simple',
  permut: 'vv',
  telerupteur: 'nonc vv',
  minuterie: 'telerupteur',
  detecteur: 'simple',
  combienlux: 'lumens',
  circuits: 'section disjoncteur',
  hauteurs: 'circuits',
  volumes: 'ip contacts',
  equipot: 'terre volumes',
  etel: 'tableau',
  deuxdiff: 'differentiel circuits',
  chantier: 'circuits tableau',
  tableau: 'disjoncteur differentiel',
  agcp: 'tableau abonnement',
  calibreid: 'deuxdiff',
  peigne: 'tableau',
  equilibre: 'triphase neutrecoupe',
  schemas4: 'simple',
  developpe: 'schemas4 nonc',
  nonc: 'simple',
  reperes: 'schemas4',
  filsgaine: 'vv couleurs',
  sixetapes: 'mesurer consigne',
  moitie: 'sixetapes',
  troiscauses: 'disjoncteur courbes',
  fuite: 'differentiel isolement',
  neutre: 'differentiel tableau',
  prisemorte: 'moitie mesurer',
  lampemorte: 'simple moitie',
  ledfantome: 'simple',
  ballon: 'journuit ohm',
  centrale: 'alternatif',
  transfo: 'alternatif effets',
  chemin: 'centrale transfo',
  domaines: 'chemin',
  cellule: 'tension',
  seriepv: 'cellule serpar',
  ombre: 'seriepv',
  onduleur: 'cellule alternatif',
  autoconso: 'onduleur energie',
  arretpv: 'seriepv arcflash',
  journuit: 'contacteur energie',
  filpilote: 'alternatif energie',
  delestage: 'abonnement',
  pac: 'rendement',
  modesve: 'puissance differentiel',
  borne: 'modesve',
  tempsve: 'energie croix',
  champ: 'triphase effets',
  contacteur: 'nonc effets',
  thermique: 'contacteur joule',
  demarrage: 'etoiletri contacteur',
  inversion: 'champ contacteur',
  variateur: 'champ onduleur',
  volet: 'champ nonc',
  capteur: 'nonc',
  grafcet: 'capteur',
  automate: 'grafcet',
  urgence: 'contacteur',
  etoile: 'paires',
  rj45: 'etoile',
  cheminfibre: 'fibre',
  gtb: 'detecteur',
  knx: 'gtb',
  dali: 'gtb',
  lumierejour: 'combienlux dali',
  balance: 'croix',
  sectionfil: 'balance',
  thales: 'croix',
  oral: 'verbes'
};
const AN_FI = {
  tension: 'f_faux230',
  serpar: 'f_deuxprises',
  ohm: 'f_resistance',
  noeud: 'f_cumul',
  contactmauvais: 'f_fume',
  puissance: 'f_surcharge',
  energie: 'f_enplein',
  joule: 'f_multiprise',
  plaque: 'f_couplage',
  triphase: 'f_troisphases',
  etoiletri: 'f_couplage',
  neutrecoupe: 'f_neutretri',
  mesurer: 'f_faux230',
  continuite: 'f_perce',
  ampere: 'f_surcharge',
  isolement: 'c_gaine',
  essais: 'c_final',
  contacts: 'f_picote',
  consigne: 'c_circuit',
  dommage: 'c_amiante',
  disjoncteur: 'f_djfaible',
  courbes: 'f_perce',
  terre: 'c_piquet',
  differentiel: 'f_lavelinge',
  parafoudre: 'f_orage',
  fuite: 'f_rongeurs',
  section: 'f_trente2',
  chute: 'c_tranchee',
  remplissage: 'c_gaine',
  connexion: 'c_dominos',
  enterre: 'c_tranchee',
  simple: 'f_bleucoupe',
  vv: 'c_vv',
  telerupteur: 'f_teleru',
  detecteur: 'f_detecteur',
  ledfantome: 'f_luit',
  lumens: 'c_spots',
  circuits: 'f_plaqueneuve',
  hauteurs: 'c_porte',
  volumes: 'c_volumes',
  equipot: 'c_les',
  deuxdiff: 'c_rangee',
  tableau: 'c_muet',
  agcp: 'f_linky',
  peigne: 'c_rangee',
  neutre: 'f_neutres',
  troiscauses: 'f_chevet',
  moitie: 'f_rongeurs',
  prisemorte: 'f_deuxprises',
  lampemorte: 'f_inter',
  ballon: 'f_resistance',
  journuit: 'f_contacteur',
  chemin: 'f_enedis',
  transfo: 'f_sonnette',
  abonnement: 'f_linky',
  seriepv: 'f_mc4',
  onduleur: 'f_onduleur',
  filpilote: 'f_pilote',
  delestage: 'f_ve_19h',
  modesve: 'c_borne',
  borne: 'f_ve_terre',
  tempsve: 'f_ve_19h',
  champ: 'f_ronfle',
  contacteur: 'f_maintien',
  demarrage: 'f_couplage',
  thermique: 'f_thermique',
  inversion: 'f_envers',
  volet: 'c_volets2',
  urgence: 'f_arret',
  rj45: 'f_rj45',
  etoile: 'c_reseau',
  gtb: 'c_module',
  epi: 'c_amiante',
  chantier: 'c_final',
  regimes: 'f_terre'
};
const anMots = s => (s ? s.split(' ') : []);
const anThDe = id => AN_TH.find(t => t.sec.some(([, l]) => anMots(l).includes(id)));
const anThIds = t => t.sec.flatMap(([, l]) => anMots(l));
/** Toutes les animations, dans l'ordre des thèmes : sert au bouton « Suite ». */
const anOrdre = () => AN_TH.flatMap(anThIds);
const anApres = id =>
  Object.keys(AN_AV)
    .filter(k => anMots(AN_AV[k]).includes(id))
    .sort((a, b) => !!anS().vu[a] - !!anS().vu[b])
    .slice(0, 3);
/** Contrôle : tout est rangé une fois, tous les liens mènent quelque part. */
function anThVerif() {
  const L = anOrdre(),
    e = [];
  for (const a of ANIMS) if (L.filter(i => i === a.id).length !== 1) e.push('rangée ' + a.id);
  for (const i of [...L, ...Object.keys(AN_AV), ...Object.values(AN_AV).flatMap(anMots)])
    if (!anGet(i)) e.push('animation inconnue ' + i);
  for (const i of [...Object.values(AN_FI), ...AN_TH.flatMap(t => anMots(t.films))])
    if (i && !FILMS.some(f => f.id === i)) e.push('film inconnu ' + i);
  for (const t of AN_TH) for (const o of t.out) if (!TOOLS[o]) e.push('atelier inconnu ' + o);
  return e;
}

// ---------- les liens, sous une animation ----------
const anLibre = a => isPro() || ORDER.slice(0, FREE.modules).includes(a.m);
const anPuces = (t, ids) => {
  const L = ids.map(anGet).filter(a => a && anLibre(a));
  return L.length
    ? `<div class="an-li"><b>${t}</b>${L.map(a => `<button data-ali="${a.id}" class="${anS().vu[a.id] ? 'vu' : ''}">${esc(a.t)}</button>`).join('')}</div>`
    : '';
};
const anLiens = id =>
  `${anPuces('Pour mieux comprendre, avant', anMots(AN_AV[id]))}${anPuces('Et après, ça sert à', anApres(id))}${AN_FI[id] ? `<div class="an-li"><b>En vrai, sur un chantier</b>${flRow([AN_FI[id]])}</div>` : ''}`;

// ---------- un thème ----------
const anVu = ids => ids.filter(i => anS().vu[i]).length;
const anVig = a =>
  `<button class="an-k${anS().vu[a.id] ? ' vu' : ''}" data-an="${a.id}" data-m="${a.m}"><canvas width="360" height="280" data-c="${a.id}"></canvas><b>${esc(a.t)}</b><small>${esc(a.s)}</small></button>`;
function anTheme(id, back, but) {
  const T = AN_TH.find(t => t.id === id),
    i = AN_TH.indexOf(T),
    ids = anThIds(T),
    n = anVu(ids),
    nx = AN_TH[(i + 1) % AN_TH.length],
    ici = b => anTheme(id, back, b),
    pro = isPro();
  app.innerHTML = `<div class="wrap an ath" style="--c:${T.c};--on:#fff"><button class="back" id="bk">${ic('back')} Tous les thèmes</button>
 <header class="ath-h"><h1>${esc(T.t)}</h1><p>${esc(T.s)}</p><div class="ath-j"><i style="width:${(n / ids.length) * 100}%"></i></div><small>${n} vue${n > 1 ? 's' : ''} sur ${ids.length}</small></header>
 ${T.id === 'mesure' && pro && typeof apRange === 'function' ? `<section><h2 class="sec">Les appareils, un par un</h2>${apRange()}</section>` : ''}
 ${T.sec.map(([t, l]) => `<section><h2 class="sec">${esc(t)}</h2><div class="an-g">${anMots(l).map(anGet).map(anVig).join('')}</div></section>`).join('')}
 <section><h2 class="sec">À toi de faire</h2><div class="tools">${T.out
   .filter(o => TOOLS[o])
   .map(toolBtn)
   .join('')}</div></section>
 ${T.films && pro ? `<section><h2 class="sec">En vrai, en film</h2>${flRow(anMots(T.films))}</section>` : ''}
 <section><h2 class="sec">Les leçons</h2><div class="an-li">${anMots(T.cours)
   .map(c => MODS.find(m => m.id === c))
   .map(m => `<button data-mo="${m.id}">${esc(m.t)}</button>`)
   .join('')}</div></section>
 <button class="btn y ath-n" id="nx">Thème suivant : ${esc(nx.t)}</button></div>`;
  $('#bk').onclick = () => go(() => animHome(back));
  $('#nx').onclick = () => go(() => anTheme(nx.id, back));
  $$('[data-an]').forEach(b => (b.onclick = () => go(() => animView(b.dataset.an, () => ici(b.dataset.an)))));
  $$('[data-mo]').forEach(b => (b.onclick = () => go(() => modView(b.dataset.mo, 'cours'))));
  if (!pro) {
    $$('[data-an]').forEach(
      b => !ORDER.slice(0, FREE.modules).includes(b.dataset.m) && lockBtn(b, 'cette animation')
    );
    $$('[data-mo]').forEach(
      b => !ORDER.slice(0, FREE.modules).includes(b.dataset.mo) && lockBtn(b, 'ce chapitre')
    );
  }
  toolBind(app);
  if (!pro) $$('.tool[id]').forEach(b => PRO_TOOLS[b.id] && lockBtn(b, PRO_TOOLS[b.id]));
  if (T.id === 'mesure' && pro && typeof apBind === 'function') apBind(app, () => ici());
  anVignettes();
  if (but) {
    const b = document.querySelector(`[data-an="${but}"]`);
    if (b) b.scrollIntoView({ block: 'center' });
  }
}
/** Les vignettes ne sont dessinées qu'en arrivant à l'écran. */
function anVignettes() {
  const io = new IntersectionObserver(
    L =>
      L.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const a = anGet(e.target.dataset.c);
        anImage(e.target, a, a.v == null ? Math.min(1, a.et.length - 1) : a.v);
      }),
    { rootMargin: '300px' }
  );
  $$('canvas[data-c]').forEach(c => io.observe(c));
}

// ---------- l'accueil : par thème, ou par chapitre du cours ----------
function animHome(back = home, but = null, tri = null) {
  const s = anS(),
    n = ANIMS.filter(a => s.vu[a.id]).length,
    chap = (tri || s.tri || 'th') === 'ch';
  s.tri = chap ? 'ch' : 'th';
  const suiv = anOrdre()
    .map(anGet)
    .find(a => !s.vu[a.id] && anLibre(a));
  app.innerHTML = `<div class="wrap an" style="--c:#2457c5;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="ht"><h1>Tout comprendre</h1><p>Chaque notion en une animation d'une minute. ${n ? `${n} vue${n > 1 ? 's' : ''} sur ${ANIMS.length}.` : `${ANIMS.length} animations, rangées par thème et reliées entre elles.`}</p></header>
 <div class="cn-search">${ic('search')}<input type="search" id="anq" placeholder="Chercher : fusible, neutre, fibre…" aria-label="Chercher une animation" autocomplete="off"></div>
 <div class="flm-t" role="tablist"><button data-tri="th" role="tab" aria-selected="${!chap}">Par thème</button><button data-tri="ch" role="tab" aria-selected="${chap}">Par chapitre</button></div>
 <div id="anl">${
   chap
     ? `<div class="an-nav">${STAGES.map(([t], i) => `<button data-st="${i}">${esc(t)}</button>`).join('')}</div>${STAGES.map(
         ([t, ids], i) =>
           `<section id="as${i}"><h2 class="sec">${esc(t)}</h2><div class="an-g">${ids.flatMap(anMod).map(anVig).join('')}</div></section>`
       ).join('')}`
     : `${suiv ? `<button class="ath-s" data-an="${suiv.id}" data-m="${suiv.m}"><canvas width="360" height="280" data-c="${suiv.id}"></canvas><span><small>${n ? 'La suite de ton parcours' : 'Commence par celle-ci'}</small><b>${esc(suiv.t)}</b><small>${esc(anThDe(suiv.id).t)}</small></span></button>` : ''}
 <div class="ath-g">${AN_TH.map(t => {
   const ids = anThIds(t),
     k = anVu(ids);
   return `<button data-th="${t.id}" style="--c:${t.c}"><canvas width="360" height="280" data-c="${t.v}"></canvas><b>${esc(t.t)}</b><small>${k === ids.length ? 'Tout vu ✓' : k ? `${k} sur ${ids.length} vues` : `${ids.length} animations`}</small><i><u style="width:${(k / ids.length) * 100}%"></u></i></button>`;
 }).join('')}</div>`
 }</div>
 <div id="anr" class="an-g" hidden></div><p class="muted" id="anv" hidden>Aucune animation avec ces mots.</p></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-tri]').forEach(b => (b.onclick = () => (save(), animHome(back, null, b.dataset.tri))));
  $$('[data-th]').forEach(b => (b.onclick = () => go(() => anTheme(b.dataset.th, back))));
  $$('[data-st]').forEach(
    b => (b.onclick = () => $('#as' + b.dataset.st).scrollIntoView({ block: 'start', behavior: 'smooth' }))
  );
  const lie = () => {
    $$('[data-an]').forEach(b => {
      b.onclick = () => go(() => animView(b.dataset.an, () => animHome(back, b.dataset.an)));
      if (!isPro() && !ORDER.slice(0, FREE.modules).includes(b.dataset.m)) lockBtn(b, 'cette animation');
    });
    anVignettes();
  };
  lie();
  // recherche : titre, accroche et textes, sans tenir compte des accents
  const net = t =>
      t
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase(),
    TX = Object.fromEntries(
      ANIMS.map(a => [a.id, net([a.t, a.s, a.h || '', ...a.et.map(e => anTxt(e.x))].join(' '))])
    );
  $('#anq').oninput = e => {
    const M = net(e.target.value).split(/\s+/).filter(Boolean),
      L = M.length ? ANIMS.filter(a => M.every(m => TX[a.id].includes(m))) : [];
    $('#anl').hidden = !!M.length;
    $('#anr').hidden = !L.length;
    $('#anv').hidden = !M.length || !!L.length;
    // les titres d'abord
    L.sort((a, b) => M.some(m => net(b.t).includes(m)) - M.some(m => net(a.t).includes(m)));
    $('#anr').innerHTML = L.slice(0, 40).map(anVig).join('');
    lie();
  };
  if (but) {
    const b = document.querySelector(`[data-an="${but}"]`);
    if (b) b.scrollIntoView({ block: 'center' });
  }
}
