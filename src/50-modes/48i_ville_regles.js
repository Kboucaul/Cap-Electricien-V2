/**
 * Branche la ville : les règles, sans affichage (outils/ville.js joue avec le même code).
 *
 * Un vrai réseau : chaque câble a une résistance, les courants se partagent selon la loi des nœuds (vlCalcul résout le circuit
 * entier), la tension baisse avec la distance, un câble trop chargé chauffe puis disjoncte.
 * V : { t secondes, h heure, j jour, N lieux, L câbles, st mètres de câble, ren renforts, pl plaintes, kwh, r rayon de la ville }
 * Lieu : { id, k genre, x, y, p patience 0 à 1, u tension, i courant demandé, ok servi } ; câble : { a, b, g gros, c chaleur, i courant, hs }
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
/** Ce qu'on choisit chaque matin. d : à partir de quel jour, m : combien de fois au plus. */
const VL_CARTES = {
  cable: { n: '+500 m de câble', x: 'De quoi relier les nouveaux quartiers.' },
  gros: { n: '3 renforts', x: 'Un câble plus gros : moins de pertes, deux fois plus de courant.' },
  poste: {
    n: 'Un poste de transformation',
    x: 'Une deuxième arrivée. Près des gros consommateurs, elle soulage tout le monde.',
    pose: 'poste',
    d: 2
  },
  solaire: {
    n: 'Des panneaux solaires',
    x: 'Ils produisent en journée. Seuls, sans le réseau, ils s’arrêtent.',
    pose: 'solaire',
    d: 2
  },
  eolienne: {
    n: 'Une éolienne',
    x: 'Le vent tourne aussi la nuit, mais pas toujours.',
    pose: 'eolienne',
    d: 3
  },
  batterie: {
    n: 'Une batterie',
    x: 'Elle se charge le midi et se vide le soir, au plus dur de la journée.',
    pose: 'batterie',
    d: 3
  },
  isole: { n: 'Mieux isoler', x: 'Tous les logements consomment 12 % de moins.', m: 3, d: 2 },
  creuses: {
    n: 'Heures creuses',
    x: 'Une partie du soir passe à la nuit : le pic baisse de 15 %.',
    m: 2,
    d: 3
  },
  equipe: {
    n: 'Une équipe d’astreinte',
    x: 'Un câble qui a disjoncté revient deux fois plus vite.',
    m: 1,
    d: 2
  }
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

function vlNeuf(graine, calme) {
  const V = {
    s: graine,
    calme: !!calme,
    t: 0,
    h: 7,
    j: 1,
    N: [],
    L: [],
    id: 1,
    st: 1000,
    ren: 2,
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
    a: 70 + R0() * 60,
    amp: 34 + R0() * 26,
    f: 0.006 + R0() * 0.004,
    ph: R0() * 6,
    w: 17,
    inc: (R0() - 0.5) * 0.7
  };
  vlLieu(V, 'poste', 0, 0);
  for (const k of ['maison', 'maison', 'maison']) vlArrive(V, k);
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
  if (!k) {
    const P = [['maison', 5]];
    if (V.j > 1) P.push(['immeuble', 1.6], ['lampes', 1]);
    if (V.j > 2) P.push(['atelier', 1], ['boulanger', 0.8]);
    if (V.j > 3) P.push(['ecole', 0.9], ['immeuble', 1]);
    if (V.j > 4) P.push(['stade', 0.4], ['hopital', 0.4]);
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
/** Le câble traverse-t-il la rivière ? Un passage coûte 90 m de plus. */
const vlPont = (V, a, b) => a.x < vlRiv(V, a.y) !== b.x < vlRiv(V, b.y);
const vlCout = (V, a, b) => Math.round(vlLong(V, a, b)) + (vlPont(V, a, b) ? 90 : 0);
const vlEntre = (V, a, b) => V.L.find(l => (l.a === a.id && l.b === b.id) || (l.a === b.id && l.b === a.id));
function vlRelie(V, a, b) {
  if (a === b || vlEntre(V, a, b)) return 'deja';
  const c = vlCout(V, a, b);
  if (c > V.st) return 'court';
  V.st -= c;
  V.L.push({ id: V.id++, a: a.id, b: b.id, g: 0, c: 0, i: 0, hs: 0, m: c });
  vlCalcul(V);
  return 'ok';
}
function vlOte(V, l) {
  V.st += l.m;
  if (l.g) V.ren++;
  V.L.splice(V.L.indexOf(l), 1);
  vlCalcul(V);
}
function vlRenforce(V, l) {
  if (l.g || V.ren < 1) return false;
  V.ren--;
  l.g = 1;
  l.c = 0;
  vlCalcul(V);
  return true;
}
const vlMax = l => (l.g ? VL_GROS.max : VL_FIL.max);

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
  if (K.i < 0) return i;
  i *= 1 + 0.035 * (V.j - 1);
  if (n.k === 'maison' || n.k === 'immeuble') {
    i *= 0.88 ** (V.b.isole || 0);
    const c = V.b.creuses || 0;
    if (c) i *= vlSoir(V.h) ? 0.85 ** c : V.h < 5 ? 1 + 0.35 * c : 1;
  }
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
    V.st += 260;
    V.ev.push({ t: 'jour' });
  }
  V.vent = aClampV(V.vent + (rnd() - 0.5) * dt * 0.35 + (0.6 - V.vent) * dt * 0.03, 0.12, 1);
  V.pr -= dt;
  if (V.pr <= 0) {
    vlArrive(V);
    V.pr = Math.max(5.5, 15 - V.j * 0.55) * (0.7 + rnd() * 0.6) * (V.calme ? 1.35 : 1);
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
    const x = Math.abs(l.i) / vlMax(l);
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
      const x = n.i / VL_K.poste.max;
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
      V.kwh += (n.i * n.u * dt * 24) / VL_J / 1000;
    } else if (n.i > 0.4 || !n.vu) {
      // un nouveau venu patiente plus longtemps
      n.p -= dt / ((n.vu ? 21 : 36) * (VL_K[n.k].imp ? 0.62 : 1) * (V.calme ? 1.8 : 1));
      if (n.p <= 0) {
        n.p = 1;
        n.fa = V.t;
        if (!V.calme) V.pl++;
        V.ev.push({ t: 'plainte', n });
      }
    }
  }
}
const aClampV = (v, a, b) => Math.max(a, Math.min(b, v));
/** Trois cartes pour ce matin : toujours du câble ou un renfort dans le lot. */
function vlCartes(V) {
  const rnd = vlHas(V),
    P = Object.keys(VL_CARTES).filter(k => {
      const c = VL_CARTES[k];
      return V.j >= (c.d || 0) && (!c.m || (V.b[k] || 0) < c.m) && k !== 'cable' && k !== 'gros';
    }),
    L = [rnd() < 0.5 ? 'cable' : 'gros'];
  // un deuxième poste arrive forcément tôt : sans lui, la ville s'éteint
  const nb = V.N.filter(n => n.k === 'poste').length;
  if (P.includes('poste') && V.j >= nb * 3) ((L[1] = 'poste'), P.splice(P.indexOf('poste'), 1));
  while (L.length < 3 && P.length) L.push(P.splice(Math.floor(rnd() * P.length), 1)[0]);
  while (L.length < 3) L.push(L[0] === 'cable' ? 'gros' : 'cable');
  return L.sort(() => rnd() - 0.5);
}
/** Prend une carte. Renvoie le genre de lieu à poser, s'il y en a un. */
function vlPrend(V, k) {
  V.b[k] = (V.b[k] || 0) + 1;
  if (k === 'cable') V.st += 500;
  else if (k === 'gros') V.ren += 3;
  return (V.aplacer = VL_CARTES[k].pose || null);
}
function vlPose(V, x, y) {
  if (!V.aplacer || !vlLibre(V, x, y, 46)) return null;
  const n = vlLieu(V, V.aplacer, x, y);
  V.aplacer = null;
  vlCalcul(V);
  return n;
}
