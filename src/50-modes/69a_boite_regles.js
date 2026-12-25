/**
 * Ma boîte : les règles du jeu
 *
 * De jeune salarié à patron. L'unité de temps est la demi-journée (10 par semaine, 40 par mois). État : S.bo.
 * Chiffres de 2026, arrondis : Smic 12,31 € brut de l'heure, minima du bâtiment (varient selon la région), micro-entreprise
 * (21,2 % de cotisations, 83 600 € par an au plus, TVA à partir de 37 500 €), TVA à 10 % en rénovation de logement de plus
 * de 2 ans, 20 % en neuf et chez les professionnels, 5,5 % pour une borne de recharge posée par une entreprise qualifiée.
 * Les prix de vente et d'achat sont des ordres de grandeur, écrits hors taxes.
 */
const BO_CHAP = [
  ['Salarié', 'Chez Morel Électricité'],
  ['À ton compte', 'Micro-entreprise'],
  ['Patron', 'Ta société'],
  ['La relève', 'Transmettre']
];
// coefficient, emploi, brut mensuel pour 35 h, missions réussies pour y arriver
const BO_SAL = [
  [185, 'Ouvrier professionnel', 1899, 0],
  [210, 'Compagnon professionnel', 2112, 6],
  [230, 'Compagnon confirmé', 2245, 12],
  [250, 'Chef d’équipe', 2413, 20]
];
const BO_CP = [
  ['dep', 'Dépannage', 'wrench'],
  ['cab', 'Câblage', 'plug'],
  ['tab', 'Tableau', 'tab'],
  ['ctl', 'Contrôles', 'gauge'],
  ['cli', 'Relation client', 'user'],
  ['ges', 'Gestion', 'euro']
];
const BO_PAL = [0, 60, 160, 320, 560, 900]; // expérience pour chaque niveau de compétence
const BO_MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre'
];
const BO_JOUR = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
/** Outils : nom, prix HT, à quoi ça sert, à partir de quel chapitre. */
const BO_OUT = {
  vat: ['Vérificateur d’absence de tension', 140, 'Obligatoire avant de toucher un conducteur.', 1],
  caisse: ['Caisse d’outils isolés 1 000 V', 420, 'Tournevis, pinces, couteau. La base.', 1],
  multi: ['Multimètre et pince', 230, 'Tension, résistance, courant.', 1],
  perfo: ['Perforateur et scies cloches', 380, 'Percer, encastrer les boîtes.', 1],
  ctrl: [
    'Contrôleur d’installation',
    1350,
    'Terre, isolement, différentiels : tous les contrôles d’un chantier.',
    1
  ],
  rain: [
    'Rainureuse avec aspiration',
    620,
    'Une demi-journée gagnée sur les saignées des grands chantiers.',
    1
  ],
  detec: ['Détecteur de câbles et de métaux', 190, 'Plus de surprise en perçant.', 1],
  ther: ['Caméra thermique', 690, 'Voit une borne qui chauffe. Ouvre les contrats de maintenance.', 2],
  rjt: ['Testeur de réseau', 320, 'Certifie les prises RJ45 des bureaux.', 1],
  irvt: ['Simulateur de véhicule', 540, 'Essaie une borne sans voiture.', 2]
};
/** Formations et habilitations : nom, prix, demi-journées, ce que ça ouvre, chapitre, condition. */
const BO_FOR = {
  b1v: ['Habilitation B1V BR', 480, 3, 'Travailler au voisinage et dépanner en basse tension.', 0],
  bc: ['Habilitation BC', 390, 2, 'Consigner pour les autres : indispensable pour diriger un chantier.', 0],
  irve: [
    'Formation IRVE niveau 1',
    1100,
    2,
    'Bornes de recharge de plus de 3,7 kW, avec la qualification de l’entreprise.',
    1
  ],
  pv: ['Formation photovoltaïque', 1450, 6, 'Pose de panneaux et raccordement en autoconsommation.', 1],
  indus: ['Automatismes et moteurs', 980, 4, 'Départs moteurs, variateurs, armoires d’ateliers.', 1],
  erp: ['Sécurité dans les locaux publics', 640, 2, 'Éclairage de sécurité, boutiques, copropriétés.', 2]
};
/** Véhicules : nom, loyer mensuel HT, effet. */
const BO_VEH = {
  occ: ['Fourgonnette d’occasion', 190, 'Elle démarre. En général.'],
  neuf: ['Fourgon neuf aménagé', 390, 'Du rangement : un oubli de matériel sur deux est évité.'],
  elec: ['Fourgon électrique', 450, 'Moitié moins de carburant, et les clients regardent.']
};

let BO_TMP = null; // une ardoise provisoire : un poste de chantier ouvert depuis un parcours, sans partie en cours
const boS = () => S.bo || BO_TMP;
const boN = v =>
  Math.round(v)
    .toLocaleString('fr-FR')
    .replace(/\u202f/g, '\u00a0');
const boE = v => boN(v) + '\u00a0€';
const boR = v => Math.round(v);
function boNew(nom) {
  S.bo = {
    v: 1,
    nom,
    ch: 0, // chapitre
    t: 0, // demi-journées écoulées
    eur: 0, // compte de l'entreprise
    perso: 1800, // ton épargne
    niv: 0, // classification
    cp: {},
    hab: ['bs'],
    out: [],
    veh: null,
    rep: { n: 0, s: 0 },
    mq: null, // enseigne { n, c }
    th: 48, // taux horaire HT
    dp: 35, // déplacement HT
    ap: [], // demandes en attente
    ct: [], // chantiers en cours
    eq: [], // salariés
    fac: [], // factures à encaisser { q, m, t }
    gl: [], // grand livre
    ca: 0, // chiffre d'affaires de l'année
    tva: 0, // TVA à reverser
    ml: {}, // petits mots déjà lus, étapes de l'histoire
    st: { ok: 0, dep: 0, ch: 0, ans: 0, ok2: 0, q: 0, qok: 0, sec: 0 },
    der: [],
    clt: {}, // ce que chaque client pense de toi { n, b, d }
    par: 50, // ta parole, de 0 à 100
    hf: {}, // faits retenus par l'histoire
    hv: {}, // scènes vécues
    tal: [], // talents choisis
    am: [], // aménagements du dépôt
    lo: [], // livre d'or
    tro: {}, // trophées
    epo: {}, // épreuves réussies
    ev: { k: 'calme', s: 0, vu: 0 }, // la semaine en ville
    id: 1
  };
  boOffres();
  save();
}
/** Niveau d'une compétence, de 1 à 5, et part du chemin vers le suivant. */
function boCp(k) {
  const x = boS().cp[k] || 0;
  let n = 1;
  while (n < 5 && x >= BO_PAL[n]) n++;
  return { n, x, p: n === 5 ? 1 : (x - BO_PAL[n - 1]) / (BO_PAL[n] - BO_PAL[n - 1]) };
}
function boXp(o) {
  const s = boS(),
    up = [];
  for (const [k, v] of Object.entries(o || {})) {
    if (!v) continue;
    const a = boCp(k).n;
    s.cp[k] = (s.cp[k] || 0) + Math.round(v);
    if (boCp(k).n > a) up.push(`${BO_CP.find(c => c[0] === k)[1]} niveau ${boCp(k).n}`);
  }
  if (up.length) toast(`${up.join(', ')} !${boTalN() ? ' Un talent à choisir' : ''}`);
}
const boNote = () => {
  const r = boS().rep;
  return r.n ? r.s / (r.p || r.n) : 0;
};
/** Un avis de plus. Les plus récents comptent davantage : une mauvaise passe se rattrape. */
function boAvis(n) {
  const r = boS().rep;
  r.p = (r.p || r.n) * 0.93 + 1;
  r.s = r.s * 0.93 + n;
  r.n++;
}

// ---------- le temps ----------
const boSem = (t = boS().t) => Math.floor(t / 10);
const boMois = (t = boS().t) => Math.floor(t / 40);
const boSaison = (t = boS().t) =>
  [
    'hiver',
    'hiver',
    'printemps',
    'printemps',
    'printemps',
    'ete',
    'ete',
    'ete',
    'automne',
    'automne',
    'automne',
    'hiver'
  ][boMois(t) % 12];
const boDate = (t = boS().t) => `${BO_JOUR[Math.floor((t % 10) / 2)]} ${t % 2 ? 'après-midi' : 'matin'}`;
const boDate2 = (t = boS().t) =>
  `${BO_MOIS[boMois(t) % 12]}, semaine ${(boSem(t) % 4) + 1}${boMois(t) >= 12 ? `, année ${Math.floor(boMois(t) / 12) + 1}` : ''}`;
/** Dans combien de temps : « demain matin », « dans 3 jours ». */
const boDans = t => {
  const d = t - boS().t;
  return d <= 0
    ? 'maintenant'
    : d === 1
      ? 'dans une demi-journée'
      : d < 10
        ? `dans ${Math.ceil(d / 2)} jour${d > 2 ? 's' : ''}`
        : `dans ${Math.round(d / 10)} semaine${d >= 15 ? 's' : ''}`;
};
/** Fait passer n demi-journées ; renvoie ce qui s'est produit (messages à montrer). */
function boPasse(n = 1) {
  const s = boS(),
    ev = [];
  for (let i = 0; i < n; i++) {
    s.t++;
    // factures payées
    for (const f of s.fac.filter(f => f.t <= s.t)) {
      s.eur += f.m;
      boLg(`Payé : ${f.q}`, f.m);
      ev.push({ k: 'eur', x: `${f.q} a payé ${boE(f.m)}.` });
    }
    s.fac = s.fac.filter(f => f.t > s.t);
    // demandes périmées : certains appellent la concurrence
    s.ap.filter(a => a.lim <= s.t).forEach(a => ev.push(boPerdu(a)));
    s.ap = s.ap.filter(a => a.lim > s.t);
    // devis en attente de réponse
    for (const c of s.ct.filter(c => c.et === 'att' && c.rep <= s.t)) ev.push(boReponse(c));
    if (s.t % 10 === 0) boEvSem();
    ev.push(...boRetours());
    if (s.ch >= 1) ev.push(...boEquipeBosse());
    if (s.t % 40 === 0) ev.push({ k: 'mois' });
    if (s.t % 480 === 0) ((s.ca = 0), (s.an = (s.an || 1) + 1));
  }
  if (s.ap.length < (s.ch ? 4 : 3) || (sosRv().length && s.t >= (s.rvT || 0) && !s.ap.some(a => a.rv)))
    boOffres();
  save();
  return ev.filter(Boolean);
}
/** Ligne du grand livre. */
function boLg(x, m) {
  const s = boS();
  s.gl.unshift([s.t, x, boR(m)]);
  s.gl.length = Math.min(s.gl.length, 60);
}
/**
 * Vente : en micro-entreprise sous le seuil, pas de TVA. Sinon la TVA encaissée est mise de côté.
 * del : demi-journées avant le paiement (0 : payé sur place).
 */
function boVend(q, ht, taux, del = 0) {
  const s = boS(),
    tv = boTva() ? ht * taux : 0;
  s.ca += ht;
  s.caT = (s.caT || 0) + ht;
  s.caM = (s.caM || 0) + ht;
  s.tva += tv;
  if (del) s.fac.push({ q, m: boR(ht + tv), t: s.t + (del >= 40 && boT('delai') ? 20 : del) });
  else {
    s.eur += boR(ht + tv);
    boLg(q, ht + tv);
  }
  if (s.ch === 1 && !s.tvaOn && s.ca > 37500) {
    s.tvaOn = 1;
    s.ml.tva = 1;
  }
  return ht + tv;
}
/** Achat : la TVA payée se récupère quand on la facture. */
function boAchat(q, ht) {
  const s = boS(),
    tv = ht * 0.2;
  s.eur -= boR(ht + tv);
  if (boTva()) s.tva -= tv;
  boLg(q, -(ht + tv));
}
const boTva = () => boS().ch >= 2 || !!boS().tvaOn;
/** Les charges d'un mois : [texte, montant, explication]. Les montants négatifs sortent du compte. */
function boCharges() {
  const s = boS(),
    v = BO_VEH[s.veh] || BO_VEH.occ,
    L = [],
    ass = boT('assure') ? 0.85 : 1,
    nv = 1 + s.eq.filter(e => e.k !== 'app').length * (s.ch > 1 ? 1 : 0);
  if (s.ch === 1)
    L.push([
      'Cotisations sociales, 21,2 % du chiffre d’affaires',
      -(s.caM || 0) * 0.212,
      'En micro-entreprise, elles se calculent sur ce que tu encaisses, pas sur ton bénéfice.'
    ]);
  L.push([
    'Assurances décennale et responsabilité civile',
    -(s.ch === 1 ? 78 : 125 + s.eq.length * 45) * ass,
    'Obligatoires. Elles se paient même les mois sans chantier.'
  ]);
  L.push([`${v[0]}${nv > 1 ? ` × ${nv}` : ''}`, -v[1] * nv * ass, v[2]]);
  L.push(['Carburant et entretien', -(s.veh === 'elec' ? 95 : 190) * nv, '']);
  L.push(['Téléphone, logiciel de devis, banque', -58, '']);
  if (boA('tri')) L.push(['Cuivre recyclé', 45, 'Les chutes et les vieux câbles se revendent au poids.']);
  if (boA('pv')) L.push(['Électricité produite sur le toit', 95, '']);
  if (s.pret) L.push(['Remboursement du prêt', -s.pret.m, `Encore ${s.pret.n} mois.`]);
  if (s.ch >= 2) {
    L.push(['Local et stock', -430, '']);
    L.push(['Expert-comptable', -(140 + s.eq.length * 35), 'Il fait aussi les fiches de paie.']);
  }
  for (const e of s.eq)
    L.push([
      `Salaire de ${e.p} (coût total)`,
      -boCout(e),
      e.k === 'app'
        ? 'Apprenti : une partie du Smic, peu de cotisations.'
        : `${boE(e.br)} brut, plus les cotisations de l’employeur et la caisse de congés payés.`
    ]);
  const moi = s.moi || (s.ch === 1 ? 1300 : 1900);
  L.push([
    'Ta rémunération',
    -moi * (s.ch >= 2 ? 1.45 : 1),
    s.ch >= 2
      ? `${boE(moi)} pour toi, le reste en cotisations.`
      : 'Ce que tu verses sur ton compte personnel pour vivre.'
  ]);
  if (boTva())
    L.push([
      'TVA reversée à l’État',
      -s.tva,
      'Tu l’as encaissée pour lui : cet argent n’a jamais été à toi.'
    ]);
  return L;
}
/** Coût mensuel d'un salarié : brut, cotisations après réduction générale, congés payés (ordre de grandeur). */
const boCout = e =>
  boR(e.k === 'app' ? e.br * 1.06 : e.br * (1.2 + Math.max(0, Math.min(0.2, (e.br - 1867) / 3500))) + 90);
/** Compétence ressentie dans le jeu : une note de 0 à 1 devient des étoiles. */
const boEt = n => (n >= 0.92 ? 3 : n >= 0.7 ? 2 : n >= 0.4 ? 1 : 0);
