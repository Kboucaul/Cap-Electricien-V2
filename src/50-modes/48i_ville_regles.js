/**
 * Branche la ville : les règles, sans affichage (outils/ville.js joue avec le même code).
 *
 * Un vrai réseau : chaque câble a une résistance, les courants se partagent selon la loi des nœuds (vlCalcul résout le circuit
 * entier), la tension baisse avec la distance, un câble trop chargé chauffe puis disjoncte.
 * V : { t secondes, h heure, j jour, N lieux, L câbles, eu euros, pl plaintes, kwh, r rayon de la ville, vi ville à but, me événement }
 * Lieu : { id, k genre, x, y, p patience 0 à 1, u tension, i courant demandé, ok servi } ; câble : { a, b, g gros, c chaleur, i courant, hs, m mètres, p prix payé, pv charge prévue ce soir }
 */
const VL_J = 44, // une journée, en secondes de jeu
  VL_U = 230,
  VL_MIN = 207; // en dessous de 230 V moins 10 %, le lieu est mal servi
/** Genres : [nom, courant maximal, courbe sur 24 h (heure, part)], src : production. */
const VL_K = {
  maison: {
    n: 'Maison',
    i: 5,
    c: [
      [0, 0.3],
      [6, 0.3],
      [7.5, 0.75],
      [9, 0.35],
      [17, 0.4],
      [19, 1],
      [22, 0.9],
      [23.5, 0.35]
    ]
  },
  immeuble: {
    n: 'Immeuble',
    i: 13,
    c: [
      [0, 0.3],
      [6, 0.35],
      [7.5, 0.8],
      [9, 0.4],
      [17, 0.5],
      [19, 1],
      [22, 0.95],
      [23.5, 0.35]
    ]
  },
  atelier: {
    n: 'Atelier',
    i: 16,
    c: [
      [0, 0.1],
      [7, 0.1],
      [8.5, 1],
      [12, 0.9],
      [13, 0.6],
      [14, 1],
      [17.5, 0.9],
      [19, 0.1]
    ]
  },
  ecole: {
    n: 'École',
    i: 9,
    c: [
      [0, 0.08],
      [7, 0.1],
      [8.5, 1],
      [16, 0.9],
      [17.5, 0.1]
    ]
  },
  boulanger: {
    n: 'Boulangerie',
    i: 10,
    c: [
      [0, 0.1],
      [2.5, 0.2],
      [4, 1],
      [9, 0.9],
      [11, 0.4],
      [19, 0.3],
      [20.5, 0.1]
    ]
  },
  lampes: {
    n: 'Place et lampadaires',
    i: 5,
    c: [
      [0, 1],
      [6.5, 1],
      [7.5, 0],
      [19, 0],
      [20, 1]
    ]
  },
  hopital: {
    n: 'Hôpital',
    i: 11,
    c: [
      [0, 0.8],
      [8, 1],
      [20, 1],
      [22, 0.8]
    ],
    imp: 1
  },
  stade: {
    n: 'Stade',
    i: 19,
    c: [
      [0, 0.04],
      [18, 0.04],
      [19.5, 1],
      [22, 1],
      [23, 0.04]
    ]
  },
  poste: { n: 'Poste de transformation', src: 1, max: 80 },
  solaire: {
    n: 'Panneaux solaires',
    src: 1,
    i: -14,
    c: [
      [0, 0],
      [6.5, 0],
      [9, 0.5],
      [13, 1],
      [17, 0.5],
      [19.5, 0]
    ]
  },
  eolienne: { n: 'Éolienne', src: 1, i: -13 },
  batterie: { n: 'Batterie', src: 1, i: 12 }
};
const VL_FIL = { r: 0.0036, max: 28 },
  VL_GROS = { r: 0.0013, max: 64 };
/** Prix, en euros. Le même appareil coûte plus cher à chaque fois. */
const VL_PRIX = { poste: 620, solaire: 260, eolienne: 340, batterie: 320, gros: 110 };
const VL_KWH = 3.2; // ce que rapporte un kWh livré
/** Sans fin, le courant se vend un peu moins cher chaque jour. */
const vlKwh = V => VL_KWH * 1.12 ** (V.b.tarif || 0) * (V.vi == null && !V.calme ? 0.93 ** (V.j - 1) : 1);
const vlPrix = (V, k) =>
  Math.round((VL_PRIX[k] * (k === 'gros' ? 1 : 1.34 ** (V.nb[k] || 0)) * (V.b.rabais ? 0.85 : 1)) / 10) * 10;
/** Le coup de pouce du matin. d : à partir de quel jour, m : combien de fois au plus. */
const VL_CARTES = {
  prime: { n: 'Une subvention', x: '300 € tout de suite.' },
  isole: { n: 'Mieux isoler', x: 'Les logements consomment 12 % de moins.', m: 3 },
  creuses: {
    n: 'Heures creuses',
    x: 'Une partie du soir passe à la nuit : le pic baisse de 15 %.',
    m: 2,
    d: 3
  },
  equipe: { n: 'Une équipe d’astreinte', x: 'Un câble coupé revient deux fois plus vite.', m: 1 },
  rabais: { n: 'Un grossiste sympa', x: 'Tout coûte 15 % de moins, câble compris.', m: 1 },
  tarif: { n: 'Mieux vendu', x: 'Chaque kWh rapporte 12 % de plus.', m: 3 },
  transfo: { n: 'Des postes plus gros', x: 'Chaque poste fournit 16 A de plus.', m: 3, d: 3 },
  cuivre: { n: 'Du câble mieux fait', x: 'Chaque câble supporte 5 A de plus.', m: 3, d: 3 },
  patience: { n: 'Une affiche en mairie', x: 'Les habitants patientent un quart de temps en plus.', m: 2 }
};
/** Ce qui peut arriver dans la journée, annoncé le matin. d : à partir de quel jour, si : condition. */
const VL_JOURS = {
  beau: { n: 'Grand soleil', x: 'Les panneaux donnent un tiers de plus.', si: V => vlA(V, 'solaire') },
  gris: { n: 'Ciel couvert', x: 'Les panneaux ne donnent presque rien.', si: V => vlA(V, 'solaire') },
  vent: { n: 'Vent fort', x: 'Les éoliennes tournent à fond.', si: V => vlA(V, 'eolienne') },
  calme: { n: 'Pas un souffle', x: 'Les éoliennes s’arrêtent presque.', si: V => vlA(V, 'eolienne') },
  froid: { n: 'Coup de froid', x: 'Les radiateurs tournent : les logements demandent 30 % de plus.', d: 3 },
  match: { n: 'Soir de match', x: 'De 20 h à 22 h, tout le monde est devant la télé : 25 % de plus.', d: 2 },
  orage: {
    n: 'Orage dans l’après-midi',
    x: 'La foudre va couper un câble. Prévois un deuxième chemin.',
    d: 3
  },
  entretien: {
    n: 'Entretien d’un poste',
    x: 'Un poste s’arrête de 12 h à 14 h. Les autres doivent tenir.',
    d: 4,
    si: V => vlA(V, 'poste') > 1
  },
  fete: {
    n: 'Fête sur la place',
    x: 'Les guirlandes doublent la consommation des places, le soir.',
    si: V => vlA(V, 'lampes')
  }
};
const vlA = (V, k) => V.N.filter(n => n.k === k).length;
/**
 * Les villes à réussir. but : [genre, valeur] ; lieux (éclairés en même temps), jours (tenus), kwh.
 * dep : lieux du départ ; ar : genres qui arrivent [genre, poids] ; ev : événements imposés ; non : ce qui n'est pas à vendre.
 */
const VL_VILLES = [
  {
    n: 'Le hameau',
    x: 'Trois maisons, un poste. Tire tes premiers câbles.',
    but: ['lieux', 6],
    eu: 700,
    dep: ['maison', 'maison', 'maison'],
    ar: [['maison', 1]],
    pat: 1.9,
    sec: 9,
    ev: []
  },
  {
    n: 'Le village',
    x: 'Le soir, tout le monde cuisine en même temps.',
    but: ['jours', 3],
    eu: 800,
    dep: ['maison', 'maison', 'maison', 'maison'],
    ar: [
      ['maison', 4],
      ['lampes', 1]
    ],
    pat: 1.4,
    ev: ['match']
  },
  {
    n: 'La grande rue',
    x: 'Boulangerie la nuit, atelier le jour : ils ne se gênent pas.',
    but: ['lieux', 14],
    eu: 900,
    dep: ['maison', 'maison', 'boulanger', 'atelier'],
    ar: [
      ['maison', 4],
      ['boulanger', 1],
      ['atelier', 1],
      ['lampes', 1]
    ],
    pat: 1.25,
    sec: 12
  },
  {
    n: 'Les deux rives',
    x: 'Le poste est d’un côté, la moitié de la ville de l’autre.',
    but: ['lieux', 18],
    eu: 1000,
    dep: ['maison', 'maison', 'immeuble', 'maison'],
    ar: [
      ['maison', 4],
      ['immeuble', 1],
      ['ecole', 1]
    ],
    riv: 20,
    pat: 1.2,
    sec: 11.5
  },
  {
    n: 'Soir de finale',
    x: 'Un stade ne demande rien de la journée, puis tout d’un coup.',
    but: ['jours', 4],
    eu: 1100,
    dep: ['stade', 'maison', 'maison', 'immeuble'],
    ar: [
      ['maison', 4],
      ['immeuble', 1],
      ['lampes', 1]
    ],
    ev: ['match', 'match'],
    pat: 1.15,
    sec: 11
  },
  {
    n: 'Plein soleil',
    x: 'Aucun deuxième poste à vendre. À toi de produire sur place.',
    but: ['lieux', 18],
    eu: 1100,
    dep: ['maison', 'maison', 'ecole', 'atelier'],
    ar: [
      ['maison', 4],
      ['ecole', 1],
      ['atelier', 1]
    ],
    non: ['poste'],
    ev: ['beau', 'beau', 'gris'],
    pat: 1.2,
    sec: 11
  },
  {
    n: 'L’hôpital',
    x: 'Lui n’attend pas. Donne-lui deux chemins.',
    but: ['jours', 5],
    eu: 1100,
    dep: ['hopital', 'maison', 'maison', 'immeuble'],
    ar: [
      ['maison', 4],
      ['immeuble', 1.4],
      ['boulanger', 1]
    ],
    ev: ['match', 'orage'],
    sec: 10.5,
    pat: 0.95
  },
  {
    n: 'Le grand hiver',
    x: 'Il gèle tous les jours. Isoler vaut de l’or.',
    but: ['jours', 5],
    eu: 1200,
    dep: ['maison', 'maison', 'maison', 'immeuble'],
    ar: [
      ['maison', 5],
      ['immeuble', 1.4]
    ],
    ev: ['froid'],
    sec: 10.5,
    pat: 0.95
  },
  {
    n: 'La saison des orages',
    x: 'Chaque jour, un câble saute. Une ville en boucle s’en moque.',
    but: ['jours', 6],
    eu: 1200,
    dep: ['maison', 'maison', 'immeuble', 'ecole'],
    ar: [
      ['maison', 4],
      ['immeuble', 1],
      ['atelier', 1],
      ['ecole', 1]
    ],
    ev: ['orage'],
    sec: 10,
    pat: 0.9
  },
  {
    n: 'La métropole',
    x: 'Trente lieux éclairés en même temps. Bon courage.',
    but: ['lieux', 34],
    eu: 1500,
    dep: ['immeuble', 'immeuble', 'maison', 'atelier', 'maison'],
    ar: null,
    sec: 9,
    pat: 0.9
  }
];
/** Où en est le but, et de combien. */
const vlBut = V => {
  const [g, n] = V.vi == null ? ['', 0] : VL_VILLES[V.vi].but,
    a =
      g === 'lieux'
        ? V.N.filter(q => q.ok && !VL_K[q.k].src).length
        : g === 'jours'
          ? V.j - 1
          : Math.floor(V.kwh);
  return { g, n, a: Math.min(a, n), ok: !!g && a >= n };
};
const vlCourbe = (C, h) => {
  let a = C[C.length - 1],
    b = [C[0][0] + 24, C[0][1]];
  if (h < C[0][0]) return C[0][1];
  for (let i = 0; i < C.length; i++)
    if (C[i][0] <= h) ((a = C[i]), (b = C[i + 1] || [C[0][0] + 24, C[0][1]]));
  return a[1] + ((b[1] - a[1]) * (h - a[0])) / (b[0] - a[0] || 1);
};
const vlSoir = h => (h > 17.5 && h < 23 ? 1 : 0);

function vlNeuf(graine, calme, ville = null) {
  const C = ville == null ? null : VL_VILLES[ville];
  const V = {
    vi: ville, // ville à but, ou rien : sans fin
    s: graine,
    calme: !!calme,
    t: 0,
    h: 7,
    j: 1,
    N: [],
    L: [],
    id: 1,
    eu: C ? C.eu : 1000,
    nb: {}, // combien de fois chaque appareil a été acheté
    pm: 0, // plaintes en tout
    me: null, // l'événement du jour
    pl: 0,
    kwh: 0,
    r: 150,
    pr: 5, // prochain arrivant
    vent: 0.6,
    b: {}, // améliorations prises
    ev: [],
    asp: 1.35,
    riv: null,
    aplacer: null,
    vus: {}
  };
  const R0 = vlHas(V);
  V.riv = {
    a: C && C.riv != null ? C.riv + 30 : 70 + R0() * 60,
    amp: 34 + R0() * 26,
    f: 0.006 + R0() * 0.004,
    ph: R0() * 6,
    w: 17,
    inc: (R0() - 0.5) * 0.7
  };
  vlLieu(V, 'poste', 0, 0);
  for (const k of C ? C.dep : ['maison', 'maison', 'maison']) vlArrive(V, k);
  vlCalcul(V);
  return V;
}
/** Hasard rejouable : le numéro de tirage est gardé avec la partie. */
const vlHas = V => () => {
  V.s = (V.s + 0x6d2b79f5) | 0;
  let t = Math.imul(V.s ^ (V.s >>> 15), 1 | V.s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
/** La rivière : son abscisse à la hauteur y. */
const vlRiv = (V, y) => V.riv.a + V.riv.inc * y + V.riv.amp * Math.sin(y * V.riv.f * 2 + V.riv.ph);
function vlLieu(V, k, x, y) {
  const n = {
    id: V.id++,
    k,
    x: Math.round(x),
    y: Math.round(y),
    p: 1,
    u: 0,
    i: 0,
    ok: false,
    ne: V.t,
    ch: 0
  };
  if (k === 'batterie') n.e = 0.5; // énergie en réserve, de 0 à 1
  V.N.push(n);
  return n;
}
const VL_E = 58; // écart minimal entre deux lieux
const vlLibre = (V, x, y, e = VL_E) =>
  Math.abs(x - vlRiv(V, y)) > V.riv.w + 22 && V.N.every(n => (n.x - x) ** 2 + (n.y - y) ** 2 > e * e);
/** Un nouveau lieu, pas trop loin de la ville. */
function vlArrive(V, k) {
  const rnd = vlHas(V);
  const C = V.vi == null ? null : VL_VILLES[V.vi];
  if (!k) {
    const P = C && C.ar ? C.ar.slice() : [['maison', 5]];
    if (!C || !C.ar) {
      if (V.j > 1) P.push(['immeuble', 1.6], ['lampes', 1]);
      if (V.j > 2) P.push(['atelier', 1], ['boulanger', 0.8]);
      if (V.j > 3) P.push(['ecole', 0.9], ['immeuble', 1]);
      if (V.j > 4) P.push(['stade', 0.4], ['hopital', 0.4]);
    }
    const L = P.filter(
      ([q]) => !(q === 'hopital' || q === 'stade') || V.N.filter(n => n.k === q).length < Math.floor(V.j / 5)
    );
    let z = rnd() * L.reduce((a, q) => a + q[1], 0);
    for (const [q, p] of L) {
      k = q;
      if ((z -= p) < 0) break;
    }
  }
  for (let e = 0; e < 90; e++) {
    const a = rnd() * 6.283,
      d = Math.sqrt(rnd()) * (V.r + e * 1.5),
      x = Math.cos(a) * d * 0.86,
      y = Math.sin(a) * d * V.asp * 0.86;
    if (!vlLibre(V, x, y)) continue;
    const n = vlLieu(V, k, x, y);
    V.ev.push({ t: 'arrive', n });
    return n;
  }
  return null;
}
const vlN = (V, id) => V.N.find(n => n.id === id);
const vlLong = (V, a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** Le câble traverse-t-il la rivière ? Un passage coûte 90 € de plus. */
const vlPont = (V, a, b) => a.x < vlRiv(V, a.y) !== b.x < vlRiv(V, b.y);
const vlCout = (V, a, b) =>
  Math.round((Math.round(vlLong(V, a, b)) + (vlPont(V, a, b) ? 90 : 0)) * (V.b.rabais ? 0.85 : 1));
const vlEntre = (V, a, b) => V.L.find(l => (l.a === a.id && l.b === b.id) || (l.a === b.id && l.b === a.id));
function vlRelie(V, a, b) {
  if (a === b || vlEntre(V, a, b)) return 'deja';
  const c = vlCout(V, a, b);
  if (c > V.eu) return 'court';
  V.eu -= c;
  V.L.push({ id: V.id++, a: a.id, b: b.id, g: 0, c: 0, i: 0, hs: 0, m: Math.round(vlLong(V, a, b)), p: c });
  vlCalcul(V);
  return 'ok';
}
function vlOte(V, l) {
  V.eu += l.p;
  V.L.splice(V.L.indexOf(l), 1);
  vlCalcul(V);
}
function vlRenforce(V, l) {
  const c = vlPrix(V, 'gros');
  if (l.g || V.eu < c) return false;
  V.eu -= c;
  l.p += c;
  l.g = 1;
  l.c = 0;
  vlCalcul(V);
  return true;
}
const vlMax = (l, V) => (l.g ? VL_GROS.max : VL_FIL.max) + 5 * ((V && V.b.cuivre) || 0);
const vlPMax = V => VL_K.poste.max + 16 * (V.b.transfo || 0);

/** Ce que demande un lieu maintenant (négatif : il produit). */
function vlDemande(V, n) {
  const K = VL_K[n.k];
  if (n.k === 'poste') return 0;
  if (n.k === 'eolienne') return K.i * V.vent;
  if (n.k === 'batterie') {
    if (vlSoir(V.h)) return n.e > 0.02 ? -K.i : 0;
    return n.e < 1 && V.h > 10 && V.h < 16.5 ? K.i * 0.75 : 0;
  }
  let i = K.i * vlCourbe(K.c, V.h);
  const me = V.me && V.me.k;
  if (K.i < 0) return i * (me === 'beau' ? 1.33 : me === 'gris' ? 0.22 : 1);
  i *= 1 + 0.05 * (V.j - 1) + (V.vi == null && !V.calme ? 0.12 * Math.max(0, V.j - 6) : 0);
  if (n.k === 'maison' || n.k === 'immeuble') {
    i *= 0.88 ** (V.b.isole || 0);
    const c = V.b.creuses || 0;
    if (c) i *= vlSoir(V.h) ? 0.85 ** c : V.h < 5 ? 1 + 0.35 * c : 1;
    if (me === 'froid') i *= 1.3;
    if (me === 'match' && V.h > 20 && V.h < 22) i *= 1.25;
  }
  if (n.k === 'lampes' && me === 'fete' && V.h > 18) i *= 2;
  return i;
}
/** Résout tout le circuit : tension de chaque lieu, courant de chaque câble. */
function vlCalcul(V) {
  const N = V.N,
    n = N.length,
    ix = new Map(N.map((q, i) => [q.id, i])),
    vois = N.map(() => []),
    L = V.L.filter(l => !l.hs);
  for (const l of V.L) l.i = 0;
  for (const l of L) {
    const a = ix.get(l.a),
      b = ix.get(l.b);
    l._g = 1 / (Math.max(20, l.m) * (l.g ? VL_GROS.r : VL_FIL.r));
    vois[a].push([b, l]);
    vois[b].push([a, l]);
  }
  for (const q of N) q.i = vlDemande(V, q);
  // îlots reliés à un poste en service
  const vu = Array(n).fill(false);
  for (const q of N) ((q.u = 0), (q.ali = false));
  for (let s = 0; s < n; s++) {
    if (vu[s] || N[s].k !== 'poste' || N[s].hs) continue;
    const I = [s];
    vu[s] = true;
    for (let k = 0; k < I.length; k++) for (const [b] of vois[I[k]]) if (!vu[b]) ((vu[b] = true), I.push(b));
    const m = I.length,
      pos = new Map(I.map((v, k) => [v, k])),
      A = Array.from({ length: m }, () => new Float64Array(m + 1));
    I.forEach((v, k) => {
      const q = N[v];
      for (const [b, l] of vois[v]) {
        A[k][k] += l._g;
        A[k][pos.get(b)] -= l._g;
      }
      if (q.k === 'poste' && !q.hs) {
        A[k][k] += 12; // le transformateur : 230 V derrière une petite résistance
        A[k][m] += 12 * VL_U;
      }
      A[k][m] -= q.i;
    });
    // Gauss
    for (let k = 0; k < m; k++) {
      let p = k;
      for (let r = k + 1; r < m; r++) if (Math.abs(A[r][k]) > Math.abs(A[p][k])) p = r;
      [A[k], A[p]] = [A[p], A[k]];
      const d = A[k][k] || 1e-9;
      for (let r = k + 1; r < m; r++) {
        const f = A[r][k] / d;
        if (f) for (let c = k; c <= m; c++) A[r][c] -= f * A[k][c];
      }
    }
    const U = Array(m).fill(0);
    for (let k = m - 1; k >= 0; k--) {
      let z = A[k][m];
      for (let c = k + 1; c < m; c++) z -= A[k][c] * U[c];
      U[k] = z / (A[k][k] || 1e-9);
    }
    I.forEach((v, k) => ((N[v].u = Math.max(0, U[k])), (N[v].ali = true)));
  }
  for (const l of L) {
    const a = N[ix.get(l.a)],
      b = N[ix.get(l.b)];
    l.i = a.ali && b.ali ? (a.u - b.u) * l._g : 0;
  }
  for (const q of N) {
    if (q.k === 'poste') q.i = q.hs ? 0 : 12 * (VL_U - q.u); // ce qu'il fournit
    q.ok = q.ali && q.u >= VL_MIN;
  }
}

/** Avance de dt secondes de jeu. Remplit V.ev avec ce qui s'est passé. */
function vlPas(V, dt) {
  const rnd = vlHas(V),
    h0 = V.h;
  V.t += dt;
  V.h += (dt * 24) / VL_J;
  if (V.h >= 24) V.h -= 24;
  // le matin : un jour de plus, et un choix à faire
  if (h0 < 7 && V.h >= 7) {
    V.j++;
    V.r += 17;
    V.parf = !V.pj; // une journée entière sans plainte
    if (V.parf) V.eu += 100;
    V.pj = 0;
    vlJour(V);
    V.ev.push({ t: 'jour' });
  }
  const me = V.me || {},
    vm = me.k === 'vent' ? 0.97 : me.k === 'calme' ? 0.12 : 0.6;
  V.vent = aClampV(
    V.vent + (rnd() - 0.5) * dt * 0.3 + (vm - V.vent) * dt * (vm === 0.6 ? 0.03 : 0.3),
    0.08,
    1
  );
  if (me.h && !me.f && V.h >= me.h && V.h < me.h + 2) {
    me.f = 1;
    if (me.k === 'orage') {
      // la foudre tombe sur le câble le plus chargé, ou presque
      const L = V.L.filter(l => !l.hs).sort((a, b) => Math.abs(b.i) - Math.abs(a.i)),
        l = L[Math.floor(rnd() * Math.min(4, L.length))];
      if (l) ((l.hs = 11 * (V.b.equipe ? 0.5 : 1)), V.ev.push({ t: 'foudre', l }));
    } else if (me.k === 'entretien') {
      const P = V.N.filter(n => n.k === 'poste' && !n.hs),
        n = P[Math.floor(rnd() * P.length)];
      if (n && P.length > 1) ((n.hs = VL_J / 12), V.ev.push({ t: 'entretien', n }));
    }
  }
  V.pr -= dt;
  if (V.pr <= 0) {
    vlArrive(V);
    const C = V.vi == null ? null : VL_VILLES[V.vi];
    V.pr = Math.max(4.2, ((C && C.sec) || 14) - V.j * 0.6) * (0.7 + rnd() * 0.6) * (V.calme ? 1.35 : 1);
  }
  vlCalcul(V);
  // câbles : au-delà du maximum, ils chauffent, puis disjonctent
  const rev = V.b.equipe ? 3.5 : 7;
  for (const l of V.L) {
    if (l.hs) {
      l.hs = Math.max(0, l.hs - dt);
      if (!l.hs) ((l.c = 0.35), V.ev.push({ t: 'revient', l }));
      continue;
    }
    const x = Math.abs(l.i) / vlMax(l, V);
    l.c = aClampV(l.c + (x > 1 ? 0.05 + (x - 1) * 0.42 : -0.14) * dt, 0, 1);
    if (l.c >= 1) {
      l.hs = rev;
      V.ev.push({ t: 'saute', l });
    }
  }
  for (const n of V.N) {
    if (n.k === 'poste') {
      if (n.hs) {
        n.hs = Math.max(0, n.hs - dt);
        if (!n.hs) n.ch = 0.35;
        continue;
      }
      const x = n.i / vlPMax(V);
      n.ch = aClampV(n.ch + (x > 1 ? 0.05 + (x - 1) * 0.42 : -0.14) * dt, 0, 1);
      if (n.ch >= 1) {
        n.hs = rev;
        V.ev.push({ t: 'poste', n });
      }
      continue;
    }
    if (n.k === 'batterie' && n.ali) n.e = aClampV(n.e + (n.i > 0 ? 0.085 : n.i < 0 ? -0.105 : 0) * dt, 0, 1);
    if (VL_K[n.k].src) continue;
    if (n.ok) {
      n.p = Math.min(1, n.p + dt / 9);
      if (!n.vu) ((n.vu = 1), V.ev.push({ t: 'allume', n }));
      const e = (n.i * n.u * dt * 24) / VL_J / 1000;
      V.kwh += e;
      const eu = e * vlKwh(V);
      V.eu += eu;
      n.g = (n.g || 0) + eu;
    } else if (n.i > 0.4 || !n.vu) {
      // un nouveau venu patiente plus longtemps
      const pat = (V.vi == null ? 1 : VL_VILLES[V.vi].pat || 1) * 1.25 ** (V.b.patience || 0);
      n.p -= dt / ((n.vu ? 21 : 36) * (VL_K[n.k].imp ? 0.62 : 1) * (V.calme ? 1.8 : 1) * pat);
      if (n.p <= 0) {
        n.p = 1;
        n.fa = V.t;
        V.pj = 1;
        V.pm++;
        if (!V.calme) V.pl++;
        V.ev.push({ t: 'plainte', n });
      }
    }
  }
}
const aClampV = (v, a, b) => Math.max(a, Math.min(b, v));
/** L'événement de la journée qui commence, et la maison qui grandit. */
function vlJour(V) {
  const rnd = vlHas(V),
    C = V.vi == null ? null : VL_VILLES[V.vi],
    L = (C && C.ev ? C.ev : V.calme ? [] : Object.keys(VL_JOURS)).filter(k => {
      const J = VL_JOURS[k];
      return (C && C.ev ? true : V.j >= (J.d || 0)) && (!J.si || J.si(V));
    });
  V.me = null;
  // sans fin : un jour sur trois environ est ordinaire
  if (L.length && (C && C.ev ? true : V.j > 1 && rnd() < 0.7)) {
    const k = L[C && C.ev ? (V.j - 2) % L.length : Math.floor(rnd() * L.length)];
    V.me = { k, h: k === 'orage' ? 14 + rnd() * 5 : k === 'entretien' ? 12 : 0 };
  }
  // dès le quatrième jour, une maison contente devient un immeuble
  if (V.j > 3 && !V.calme && (V.vi == null || V.vi === 9) && rnd() < 0.55) {
    const M = V.N.filter(n => n.k === 'maison' && n.vu && n.p > 0.95);
    if (M.length > 4) {
      const n = M[Math.floor(rnd() * M.length)];
      n.k = 'immeuble';
      n.ne = V.t;
      V.gr = n.id;
    }
  }
}
/** Ce que chaque câble et chaque poste porteront ce soir, si rien ne change. */
function vlPrevoir(V) {
  const h = V.h;
  V.h = V.me && V.me.k === 'match' ? 20.5 : 19.6;
  vlCalcul(V);
  for (const l of V.L) l.pv = l.hs ? 0 : Math.abs(l.i) / vlMax(l, V);
  for (const n of V.N) if (n.k === 'poste') n.pv = n.i / vlPMax(V);
  V.h = h;
  vlCalcul(V);
}
/** Trois coups de pouce au choix. */
function vlCartes(V) {
  const rnd = vlHas(V),
    P = Object.keys(VL_CARTES).filter(k => {
      const c = VL_CARTES[k];
      return V.j >= (c.d || 0) && (!c.m || (V.b[k] || 0) < c.m) && k !== 'prime';
    }),
    L = ['prime'];
  while (L.length < 3 && P.length) L.push(P.splice(Math.floor(rnd() * P.length), 1)[0]);
  return L.sort(() => rnd() - 0.5);
}
function vlPrend(V, k) {
  V.b[k] = (V.b[k] || 0) + 1;
  if (k === 'prime') V.eu += 300;
  vlCalcul(V);
}
/** Achète un appareil : il reste à le poser. */
function vlAchete(V, k) {
  const c = vlPrix(V, k);
  if (V.aplacer || c > V.eu) return false;
  V.eu -= c;
  V.nb[k] = (V.nb[k] || 0) + 1;
  V.aplacer = k;
  V.paye = c;
  return true;
}
function vlRend(V) {
  if (!V.aplacer) return;
  V.eu += V.paye;
  V.nb[V.aplacer]--;
  V.aplacer = null;
}
function vlPose(V, x, y) {
  if (!V.aplacer || !vlLibre(V, x, y, 46)) return null;
  const n = vlLieu(V, V.aplacer, x, y);
  V.aplacer = null;
  vlCalcul(V);
  return n;
}
