/**
 * Ma boîte : la ville
 *
 * Une carte en perspective où habitent tous les clients. Les demandes s'y posent en épingles, le fourgon y roule, et chaque
 * maison bien servie s'allume. Tout est dessiné par viP(i, j, z) : i vers la droite et le bas, j vers la gauche et le bas,
 * z vers le haut (en points). VI_LIEUX place les bâtiments ; viLieu(client) dit où il habite.
 */
const VI_U = 15,
  VI_R = [1, 8.5, 16, 23.5]; // axes des rues, dans les deux sens
const viP = (i, j, z = 0) => [360 + (i - j) * VI_U, 46 + ((i + j) * VI_U) / 2 - z];
const viD = L => 'M' + L.map(p => p.map(n => Math.round(n * 10) / 10).join(' ')).join('L') + 'z';
const viF = (L, c, x = '') => `<path d="${viD(L.map(p => viP(...p)))}" fill="${c}" ${x}/>`;
/** Une boîte posée au sol : dessus, face gauche, face droite. */
const viBox = (i, j, w, d, h, [t, g, r], z = 0) =>
  viF(
    [
      [i, j + d, z],
      [i + w, j + d, z],
      [i + w, j + d, z + h],
      [i, j + d, z + h]
    ],
    g
  ) +
  viF(
    [
      [i + w, j, z],
      [i + w, j + d, z],
      [i + w, j + d, z + h],
      [i + w, j, z + h]
    ],
    r
  ) +
  viF(
    [
      [i, j, z + h],
      [i + w, j, z + h],
      [i + w, j + d, z + h],
      [i, j + d, z + h]
    ],
    t
  );
/** Un rectangle sur la face gauche (a le long de i) ou droite (a le long de j). */
const viG = (i, J, w, z, h, c, x) =>
  viF(
    [
      [i, J, z],
      [i + w, J, z],
      [i + w, J, z + h],
      [i, J, z + h]
    ],
    c,
    x
  );
const viDr = (I, j, d, z, h, c, x) =>
  viF(
    [
      [I, j, z],
      [I, j + d, z],
      [I, j + d, z + h],
      [I, j, z + h]
    ],
    c,
    x
  );
const viOmbre = (i, j, w, d) =>
  viF(
    [
      [i + 0.1, j + d],
      [i + w, j + d],
      [i + w + 0.9, j + d - 0.3],
      [i + w + 0.9, j - 0.2],
      [i + w, j]
    ],
    '#0a1230',
    'opacity=".16"'
  );

const VI_MUR = [
  ['#f7ecd8', '#e2d2b4'],
  ['#ffffff', '#dfe4ec'],
  ['#f6d9c8', '#e0bba6'],
  ['#dfeaf2', '#c2d2df'],
  ['#f3e3a8', '#dcc884']
];
const VI_TOI = [
  ['#cf6a45', '#b45535', '#96432a'],
  ['#5f6f8c', '#4d5c78', '#3d4a63'],
  ['#a5573b', '#8d4730', '#743a27'],
  ['#7a5a48', '#664a3b', '#533b2f']
];
/** Vitre : éteinte, ou allumée quand le client te fait confiance. */
const viVit = l => (l ? '#ffd54a' : '#8fb0c9');

/** Un pavillon : murs, toit à deux pans, cheminée, garage. */
function viMaison(i, j, k, lum, nei) {
  const w = 2.3,
    d = 2,
    h = 15,
    rh = 12,
    o = 0.18,
    [m1, m2] = VI_MUR[k % 5],
    T = nei ? ['#f7fafd', '#e8eff7', '#d5e0ec'] : VI_TOI[(k >> 1) % 4],
    v = viVit(lum),
    jm = j + d / 2,
    gar = k % 3 === 0;
  return `${viOmbre(i, j, w + (gar ? 1.1 : 0), d)}${
    gar
      ? viBox(i + w, j + 0.5, 1.1, 1.3, 9, [T[1], m1, m2]) +
        viG(i + w + 0.15, j + 1.8, 0.8, 0, 7, '#8c98a8') +
        ''
      : ''
  }${viBox(i, j, w, d, h, [m1, m1, m2])}${viF(
    [
      [i - o, j - o, h],
      [i + w + o, j - o, h],
      [i + w + o, jm, h + rh],
      [i - o, jm, h + rh]
    ],
    T[2]
  )}${viF(
    [
      [i + w, j, h],
      [i + w, j + d, h],
      [i + w, jm, h + rh]
    ],
    m2
  )}${k % 2 ? viBox(i + 0.5, j + 0.45, 0.3, 0.3, 9, ['#8d4730', '#b0613f', '#96432a'], h + 4) : ''}${viF(
    [
      [i - o, j + d + o, h - 2],
      [i + w + o, j + d + o, h - 2],
      [i + w + o, jm, h + rh],
      [i - o, jm, h + rh]
    ],
    T[0]
  )}${viG(i + 0.25, j + d, 0.5, 5, 6, v)}${viG(i + 0.95, j + d, 0.42, 0, 10, T[2])}${viG(i + 1.6, j + d, 0.5, 5, 6, v)}${viDr(i + w, j + 0.35, 0.45, 5, 6, v)}${viDr(i + w, j + 1.2, 0.45, 5, 6, v)}${lum ? viDr(i + w, j + 0.8, 0.36, 16, 5, v) : viDr(i + w, j + 0.8, 0.36, 16, 5, '#7f9db5')}`;
}
/** Un immeuble : étages et fenêtres, éclairées selon les habitants servis. */
function viTour(i, j, w, d, n, k, lum, nei, enseigne) {
  const h = n * 13 + 4,
    [m1, m2] = VI_MUR[k % 5];
  let f = '';
  for (let e = 0; e < n; e++)
    for (let q = 0; q < 3; q++) {
      const l = lum > (e * 3 + q) % 7;
      if (e || !enseigne)
        f += viG(i + 0.3 + q * ((w - 0.4) / 3), j + d, (w - 0.4) / 3 - 0.28, e * 13 + 5, 7, viVit(l));
      f += viDr(
        i + w,
        j + 0.25 + q * ((d - 0.3) / 3),
        (d - 0.3) / 3 - 0.25,
        e * 13 + 5,
        7,
        viVit(lum > (e * 2 + q + 3) % 7)
      );
    }
  return `${viOmbre(i, j, w, d)}${viBox(i, j, w, d, h, [nei ? '#f4f8fc' : '#b9b3a8', m1, m2])}${viBox(i + 0.12, j + 0.12, w - 0.24, d - 0.24, 1.5, nei ? ['#fff', '#e3eaf2', '#d3dde8'] : ['#a39d92', '#c9c3b8', '#b0aa9f'], h)}${viBox(i + w * 0.55, j + 0.4, 0.7, 0.6, 7, ['#d8d4cb', '#c4bfb4', '#aba698'], h + 1.5)}${f}${enseigne ? viG(i + 0.15, j + d, w - 0.3, 1, 8, '#a9d3ea') + viG(i + 0.1, j + d, w - 0.2, 10, 5, enseigne) : ''}`;
}
/** Un hangar : tôle, grande porte, bandeau de couleur. */
function viHall(i, j, w, d, c, lum, nei, h = 20) {
  return `${viOmbre(i, j, w, d)}${viBox(i, j, w, d, h, [nei ? '#f4f8fc' : '#a9b3c2', '#dfe4ec', '#c3cad6'])}${viG(i, j + d, w, h - 6, 6, c)}${viDr(i + w, j, d, h - 6, 6, c, 'opacity=".8"')}${viG(i + 0.3, j + d, w * 0.34, 0, 11, '#7a8698')}${[3, 6].map(z => viG(i + 0.3, j + d, w * 0.34, z, 0.8, '#66728a')).join('')}${viG(i + w * 0.55, j + d, w * 0.32, 4, 6, viVit(lum))}${viDr(i + w, j + d * 0.25, d * 0.5, 4, 6, viVit(lum))}`;
}
const viArb = (i, j, sa, k = 1) => {
  const [x, y] = viP(i, j),
    f = { hiver: 0, printemps: '#8ecb78', ete: '#57a356', automne: '#dc8f38' }[sa],
    g = { printemps: '#a9dc92', ete: '#74bd6c', automne: '#efb055' }[sa];
  return `<g transform="translate(${Math.round(x)},${Math.round(y)}) scale(${k})"><ellipse cx="5" cy="1" rx="9" ry="3.5" fill="#0a1230" opacity=".14"/><path d="M0 0V-11${f ? '' : 'M0 -7l-5 -7M0 -9l5 -7M0 -11v-8'}" stroke="#7a5a3a" stroke-width="${f ? 3 : 2}" stroke-linecap="round" fill="none"/>${f ? `<circle cx="0" cy="-17" r="9" fill="${f}"/><circle cx="-3" cy="-20" r="5" fill="${g}"/>` : ''}</g>`;
};

/** Les bâtiments : identifiant, genre, i, j, nom, habitants. */
const VI_LIEUX = [
  ['mairie', 'mairie', 3, 3, 'La mairie', []],
  ['ecole', 'ecole', 5.4, 5.2, 'L’école Jean-Moulin', []],
  [
    'marin',
    'tour',
    9.6,
    2.2,
    'La boulangerie Marin',
    ['Boulangerie Marin'],
    { w: 2.4, d: 2.2, n: 2, k: 0, e: '#d98a35' }
  ],
  [
    'immA',
    'tour',
    12.6,
    2.2,
    'Résidence du Centre',
    ['Mme Nguyen', 'M. Bensalem', 'Mme Kovac', 'M. Pons'],
    { w: 2.5, d: 2.4, n: 4, k: 2 }
  ],
  ['bout', 'tour', 9.7, 5.4, 'La rue commerçante', [], { w: 5, d: 1.8, n: 1, k: 1, e: '#c2503f' }],
  ['aubry', 'hall', 17.2, 2.1, 'Menuiserie Aubry', ['Menuiserie Aubry'], { w: 3.2, d: 2.2, c: '#a5573b' }],
  ['vidal', 'hall', 17.3, 5.2, 'Imprimerie Vidal', ['Imprimerie Vidal'], { w: 4.6, d: 2.1, c: '#7a5aa6' }],
  ['t1', 'maison', 2.2, 9.8, 'Les Tilleuls', ['Mme Lacombe'], 0],
  ['t2', 'maison', 5, 9.7, 'Les Tilleuls', ['M. Ferreira'], 3],
  ['t3', 'maison', 2.3, 12.7, 'Les Tilleuls', ['Mme Le Goff'], 7],
  ['t4', 'maison', 5.1, 12.8, 'Les Tilleuls', ['M. Diallo'], 4],
  ['fete', 'fete', 10, 9.8, 'La salle des fêtes', []],
  [
    'immB',
    'tour',
    12.6,
    12.4,
    'Résidence des Halles',
    ['Mme Ouali', 'M. Weber', 'Mme Baptiste', 'M. Tessier'],
    { w: 2.5, d: 2.5, n: 3, k: 3 }
  ],
  ['pont', 'hall', 17.2, 9.6, 'Garage du Pont', ['Garage du Pont'], { w: 3, d: 2.2, c: '#2457c5' }],
  ['comptoir', 'hall', 20.6, 12.8, 'Le comptoir électrique', [], { w: 2.1, d: 2.1, c: '#1f9d55' }],
  ['vass', 'hall', 17.2, 12.9, 'Vasseur Dépann’ 24/24', [], { w: 2.4, d: 2, c: '#d02f2f' }],
  ['v1', 'maison', 2.2, 17.4, 'Le quartier des Vignes', ['Mme Ricci'], 6],
  ['v2', 'maison', 5.1, 17.3, 'Le quartier des Vignes', ['M. Sauvage'], 1],
  ['v3', 'maison', 2.2, 20.4, 'Le quartier des Vignes', ['Mme Delorme'], 5],
  ['v4', 'maison', 5.1, 20.4, 'Le quartier des Vignes', ['M. Rey'], 2],
  ['depot', 'depot', 9.8, 17.4, 'Ton dépôt', []],
  ['morel', 'morel', 12.7, 20.2, 'Morel Électricité', []],
  ['ehpad', 'ehpad', 17.3, 17.4, 'La résidence Les Glycines', []],
  ['g1', 'maison', 17.3, 20.7, 'La rue des Glycines', ['Mme Cordier'], 8],
  ['g2', 'maison', 20.2, 20.5, 'La rue des Glycines', ['M. Hamon'], 11],
  ['r1', 'maison', 4.2, 25, 'Le chemin de la Rivière', ['Mme Sanchez'], 9],
  ['r2', 'maison', 8.4, 25.1, 'Le chemin de la Rivière', ['M. Jolivet'], 10],
  ['r3', 'maison', 12.6, 25, 'Le chemin de la Rivière', ['Mme Amrani'], 13],
  ['c1', 'maison', 24.9, 4, 'Les Coteaux', ['M. Texier'], 14],
  ['c2', 'maison', 25, 8.6, 'Les Coteaux', ['Mme Colas'], 12],
  ['c3', 'maison', 25, 13, 'Les Coteaux', ['M. Morin'], 15]
];
const viGet = id => VI_LIEUX.find(l => l[0] === id);
/** Où habite ce client. Les noms inconnus gardent toujours la même maison. */
function viLieu(cl) {
  const l = VI_LIEUX.find(l => l[5].includes(cl));
  if (l) return l;
  const M = VI_LIEUX.filter(l => l[1] === 'maison');
  return M[pnjN(cl || 'x', 7) % M.length];
}
const viTaille = l =>
  ({
    maison: [2.3, 2],
    mairie: [3, 2],
    ecole: [2.2, 2],
    fete: [4.4, 1.9],
    depot: [2.4, 2.4],
    morel: [2.4, 2],
    ehpad: [4.8, 2]
  })[l[1]] || [l[6].w, l[6].d];
const viCentre = l => {
  const [w, d] = viTaille(l);
  return viP(
    l[2] + w / 2,
    l[3] + d / 2,
    { maison: 30, tour: (l[6] || {}).n * 13 + 16, mairie: 44, ehpad: 36, fete: 30, ecole: 30 }[l[1]] || 30
  );
};
/** Ce que les clients d'un lieu pensent de toi : nombre de missions réussies. */
const viLum = l => l[5].reduce((a, c) => a + ((boS().clt || {})[c] ? boS().clt[c].b : 0), 0);

function viBat(l, sa, am) {
  const s = boS(),
    [id, g, i, j, nom, , o] = l,
    nei = sa === 'hiver',
    n = viLum(l),
    c = s.mq ? s.mq.c : '#ffcf1a';
  if (g === 'maison') return viMaison(i, j, o, n > 0, nei);
  if (g === 'tour') return viTour(i, j, o.w, o.d, o.n, o.k, l[5].length ? n * 1.6 : am ? 5 : 2, nei, o.e);
  if (g === 'hall')
    return id === 'vass' && s.hf && s.hf.vfin
      ? viHall(i, j, o.w, o.d, '#8b93a3', 0, nei, 18)
      : viHall(i, j, o.w, o.d, o.c, l[5].length ? n > 0 : am, nei, id === 'comptoir' ? 22 : 20);
  if (g === 'mairie')
    return `${viOmbre(i, j, 3, 2)}${viBox(i, j, 3, 2, 26, [nei ? '#f4f8fc' : '#8d97a8', '#f7ecd8', '#e2d2b4'])}${[0, 1, 2, 3].map(q => viG(i + 0.25 + q * 0.7, j + 2, 0.4, 14, 8, viVit(1)) + (q === 1 ? '' : viG(i + 0.25 + q * 0.7, j + 2, 0.4, 3, 8, viVit(am)))).join('')}${viG(i + 0.9, j + 2, 0.6, 0, 11, '#4d5c78')}${[0.4, 1.2].map(q => viDr(i + 3, j + q, 0.45, 14, 8, viVit(1))).join('')}${viBox(i + 1.1, j + 0.7, 0.8, 0.7, 13, ['#4d5c78', '#f7ecd8', '#e2d2b4'], 26)}${flC(...viP(i + 1.5, j + 1.4, 33), 3, '#fff', 'stroke="#4d5c78" stroke-width="1"')}${(() => {
      const [x, y] = viP(i + 1.5, j + 1.05, 40);
      return `<path d="M${x} ${y}v-15" stroke="#5b6780" stroke-width="1.6"/><g transform="translate(${x},${y - 15})"><path d="M0 0h5v8h-5z" fill="#2457c5"/><path d="M5 0h4v8h-4z" fill="#fff"/><path d="M9 0h5v8h-5z" fill="#d02f2f"/></g>`;
    })()}`;
  if (g === 'ecole')
    return `${viOmbre(i, j, 2.2, 2)}${viBox(i, j, 2.2, 2, 13, [nei ? '#f4f8fc' : '#d98a35', '#fff3dc', '#e8d6b2'])}${[0, 1, 2].map(q => viG(i + 0.2 + q * 0.68, j + 2, 0.46, 4, 6, ['#e8590c', '#2f8fd0', '#1f9d55'][q])).join('')}${viDr(i + 2.2, j + 0.3, 1.3, 4, 6, viVit(!am))}`;
  if (g === 'fete')
    return `${viOmbre(i, j, 4.4, 1.9)}${viBox(i, j, 4.4, 1.9, 18, [nei ? '#f4f8fc' : '#7a5aa6', '#efe6f7', '#d5c6e6'])}${viG(i + 1.5, j + 1.9, 1.4, 0, 12, '#4a3570')}${[0.3, 3.3].map(q => viG(i + q, j + 1.9, 0.8, 5, 8, viVit(am))).join('')}${viG(i + 1.2, j + 1.9, 2, 13, 4, '#ffcf1a')}${s.ev && s.ev.k === 'fete' ? Array.from({ length: 9 }, (_, q) => flC(...viP(i + q * 0.55, j + 1.95, 19 - Math.sin((q / 8) * Math.PI) * 4), 1.9, ['#ffcf1a', '#e8590c', '#1f9d55', '#2457c5'][q % 4])).join('') : ''}`;
  if (g === 'ehpad')
    return `${viOmbre(i, j, 4.8, 2)}${viBox(i, j, 4.8, 2, 28, [nei ? '#f4f8fc' : '#b8523a', '#fdeee0', '#e6cfb9'])}${[0, 1].map(e => [0, 1, 2, 3, 4, 5].map(q => viG(i + 0.25 + q * 0.76, j + 2, 0.45, 4 + e * 12, 7, viVit((q + e) % 3 || s.hf?.ehpad))).join('')).join('')}${[0, 1].map(e => [0.3, 1.15].map(q => viDr(i + 4.8, j + q, 0.5, 4 + e * 12, 7, viVit(1))).join('')).join('')}${viG(i + 2.1, j + 2.02, 0.7, 0, 11, '#8a6bb0')}`;
  if (g === 'morel')
    return s.ch < 3
      ? viHall(i, j, 2.4, 2, '#ffcf1a', am, nei, 19)
      : viHall(i, j, 2.4, 2, '#b9b3a8', 0, nei, 19);
  // le dépôt du joueur grandit avec lui ; au début, c'est un terrain à vendre
  if (!s.ch)
    return `${viF(
      [
        [i, j],
        [i + 2.6, j],
        [i + 2.6, j + 2.6],
        [i, j + 2.6]
      ],
      nei ? '#eef3f8' : '#c9b48a'
    )}${(() => {
      const [x, y] = viP(i + 1.3, j + 1.6);
      return `<path d="M${x - 11} ${y}v-14M${x + 11} ${y}v-14" stroke="#7a5a3a" stroke-width="2"/><rect x="${x - 19}" y="${y - 26}" width="38" height="13" rx="2" fill="#fff" stroke="#7a5a3a" stroke-width="1.2"/><text x="${x}" y="${y - 16.5}" font-size="7.6" font-weight="900" text-anchor="middle" fill="#8d4730">À LOUER</text>`;
    })()}`;
  const w = s.ch === 1 ? 1.9 : s.ch === 2 ? 2.8 : 3.4;
  return `${viHall(i, j, w, s.ch === 1 ? 1.8 : 2.4, c, 1, nei, s.ch === 3 ? 27 : 20)}${
    (s.am || []).includes('pv')
      ? [0, 1, 2]
          .map(q =>
            viF(
              [
                [i + 0.2 + q * 0.62, j + 0.3, s.ch === 3 ? 28 : 21],
                [i + 0.72 + q * 0.62, j + 0.3, s.ch === 3 ? 28 : 21],
                [i + 0.72 + q * 0.62, j + 1.3, s.ch === 3 ? 28 : 21],
                [i + 0.2 + q * 0.62, j + 1.3, s.ch === 3 ? 28 : 21]
              ],
              '#1d3f7a',
              'stroke="#8fb4e6" stroke-width=".6"'
            )
          )
          .join('')
      : ''
  }`;
}
/** Un véhicule vu en perspective, centré sur sa position ; dir : i+, i-, j+, j-. */
function viAuto(dir, c, petit) {
  const ax = dir[0],
    av = dir[1] === '+' ? 1 : -1,
    L = petit ? 1 : 1.45,
    l = petit ? 0.55 : 0.68,
    h = petit ? 7 : 12,
    bl = petit ? [c, c, c] : ['#ffffff', '#f1f4f8', '#d6dde7'],
    B = (a, b, w, d, z0, H, T) => (ax === 'i' ? viBox(a, b, w, d, H, T, z0) : viBox(b, a, d, w, H, T, z0)),
    O = 360,
    cab = petit ? 0.4 : 0.42,
    x0 = -L / 2,
    corps = av > 0 ? [x0, L - cab] : [x0 + cab, L - cab],
    tete = av > 0 ? L / 2 - cab : x0,
    // l'avant se dessine après le corps s'il est plus près de nous
    P1 = `${B(corps[0], -l / 2, corps[1], l, 2, h, bl)}${petit ? '' : ax === 'i' ? viG(corps[0], l / 2, corps[1], 4, 3, c) + viDr(corps[0] + corps[1], -l / 2, l, 4, 3, c) : viDr(l / 2, corps[0], corps[1], 4, 3, c) + viG(-l / 2, corps[0] + corps[1], l, 4, 3, c)}`,
    P2 = `${B(tete, -l / 2, cab, l, 2, h * 0.72, bl)}${ax === 'i' ? viG(tete + 0.08, l / 2, cab - 0.14, 6, 4, '#3a5a7c') + (av > 0 ? viDr(tete + cab, -l / 2 + 0.06, l - 0.12, 6, 4, '#3a5a7c') : '') : viDr(l / 2, tete + 0.08, cab - 0.14, 6, 4, '#3a5a7c') + (av > 0 ? viG(-l / 2 + 0.06, tete + cab, l - 0.12, 6, 4, '#3a5a7c') : '')}`,
    ro = [-L / 2 + 0.28, L / 2 - 0.28]
      .map(q => flC(...(ax === 'i' ? viP(q, l / 2, 1.8) : viP(l / 2, q, 1.8)), petit ? 1.9 : 2.5, '#1b2233'))
      .join('');
  return `<g transform="translate(${-O},-46)"><ellipse cx="${O}" cy="47" rx="${petit ? 9 : 14}" ry="${petit ? 4 : 6}" fill="#0a1230" opacity=".2"/>${av > 0 ? P1 + P2 : P2 + P1}${ro}</g>`;
}

/** Le paysage et les rues. Les bâtiments viennent par-dessus, du fond vers l'avant. */
function viSvg() {
  const s = boS(),
    sa = boSaison(),
    am = s.t % 2,
    nei = sa === 'hiver',
    he = { hiver: '#e9f0f7', printemps: '#a9d18c', ete: '#9cc97e', automne: '#cdb678' }[sa],
    he2 = { hiver: '#dbe5ef', printemps: '#94c178', ete: '#87b96b', automne: '#b99d5c' }[sa],
    ru = nei ? '#a9b3c0' : '#8d97a8',
    q = (a, b, c, d, f, x) =>
      viF(
        [
          [a, b],
          [c, b],
          [c, d],
          [a, d]
        ],
        f,
        x
      ),
    rue = r => q(0.1, r - 0.75, 24.4, r + 0.75, ru) + q(r - 0.75, 0.1, r + 0.75, 24.4, ru),
    tir = r => {
      const [a, b] = [viP(0.4, r), viP(24.1, r)],
        [c, d] = [viP(r, 0.4), viP(r, 24.1)];
      return `<path d="M${a}L${b}M${c}L${d}" stroke="#fff" stroke-width="1.2" stroke-dasharray="7 8" opacity=".65"/>`;
    },
    ville = [
      [0, 0, '#d9d2c4'],
      [1, 0, '#d9d2c4'],
      [2, 0, '#c8ccd4'],
      [1, 1, he],
      [2, 1, '#c8ccd4'],
      [1, 2, '#d0cdc4']
    ],
    bloc = VI_R.slice(0, 3)
      .flatMap((a, m) =>
        VI_R.slice(0, 3).map((b, n) => {
          const v = ville.find(z => z[0] === m && z[1] === n);
          return (
            q(a + 0.75, b + 0.75, a + 6.75, b + 6.75, nei ? '#f6f9fc' : '#e4dfd4') +
            q(a + 1, b + 1, a + 6.5, b + 6.5, nei ? '#eef3f8' : v ? v[2] : he2)
          );
        })
      )
      .join(''),
    // arbres : rues, parc, jardins, bords de carte
    A = [
      [2.1, 6.9],
      [6.9, 2.2],
      [4.2, 7],
      [4.5, 9.4],
      [7.1, 12],
      [4.5, 15],
      [7.1, 15],
      [1.9, 15],
      [10.2, 13],
      [11, 14.8],
      [12, 13.2],
      [9.8, 14.9],
      [15, 12.1],
      [15, 9.3],
      [4.6, 19.8],
      [7.2, 19.9],
      [4.5, 22.6],
      [2, 22.7],
      [7.2, 22.6],
      [9.8, 22],
      [11.7, 22.4],
      [22.4, 16.9],
      [22.6, 19.8],
      [19.9, 22.6],
      [17, 23],
      [2, 26.6],
      [6.8, 26.2],
      [11.3, 26.4],
      [16, 26],
      [26, 2.2],
      [26.4, 6.8],
      [26.6, 11.3],
      [26.2, 16]
    ].map(([i, j], n) => [i + j, viArb(i, j, sa, 0.75 + (n % 4) * 0.1)]),
    B = VI_LIEUX.map(l => {
      const [w, d] = viTaille(l);
      return [l[2] + w / 2 + l[3] + d / 2, viBat(l, sa, am)];
    }),
    fond = [...A, ...B]
      .sort((a, b) => a[0] - b[0])
      .map(z => z[1])
      .join(''),
    pyl = (x, y, k) =>
      `<path d="M${x - 8 * k} ${y}L${x} ${y - 44 * k}L${x + 8 * k} ${y}M${x - 5 * k} ${y - 16 * k}L${x + 4 * k} ${y - 24 * k}M${x + 5 * k} ${y - 16 * k}L${x - 4 * k} ${y - 24 * k}M${x - 14 * k} ${y - 30 * k}h${28 * k}M${x - 10 * k} ${y - 38 * k}h${20 * k}" stroke="#6b7690" stroke-width="${1.5 * k}" fill="none"/>`,
    eol = (x, y, k, d) =>
      `<path d="M${x - 1.6 * k} ${y}L${x} ${y - 52 * k}L${x + 1.6 * k} ${y}z" fill="#f4f7fb"/><g class="vi-eo" style="transform-origin:${x}px ${y - 52 * k}px;animation-duration:${d}s">${[0, 120, 240].map(a => `<path d="M${x} ${y - 52 * k}q${3 * k} ${-12 * k} 0 ${-27 * k}q${-2 * k} ${14 * k} 0 ${27 * k}" fill="#fff" stroke="#c3ccd9" stroke-width=".6" transform="rotate(${a} ${x} ${y - 52 * k})"/>`).join('')}</g>`,
    roul = (c, r, ax, inv, du, dep) => {
      const a = ax === 'i' ? viP(0.4, r) : viP(r, 0.4),
        b = ax === 'i' ? viP(24, r) : viP(r, 24),
        [x, y] = inv ? [b, a] : [a, b];
      return `<g>${viAuto(ax + (inv ? '-' : '+'), c, 1)}<animateMotion dur="${du}s" begin="${dep}s" repeatCount="indefinite" path="M${x}L${y}"/></g>`;
    };
  return `<svg viewBox="0 0 720 440" width="720" height="440" class="vi-svg" aria-hidden="true"><defs><linearGradient id="vifo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nei ? '#cfdcea' : sa === 'automne' ? '#d9c791' : '#b9dca0'}"/><stop offset="1" stop-color="${he}"/></linearGradient></defs>
 <rect width="720" height="440" fill="url(#vifo)"/>
 <path d="M0 0h720v26q-70 -20 -150 -4t-150 -6t-160 6t-140 -4t-120 10z" fill="${nei ? '#e6eef7' : am ? '#ffe3b8' : '#bfe3f7'}"/><path d="M0 34q60 -26 130 -12t120 -8t150 4t140 -4t180 14v14h-720z" fill="${he2}" opacity=".8"/>
 <path d="M-10 210q50 26 46 74t60 78t120 50t60 44h-80q-60 -40 -130 -60t-86 -66z" fill="${nei ? '#cfe4f2' : '#7cc0e6'}"/><path d="M4 250q26 30 40 60M80 372q30 20 70 34" stroke="#fff" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"/>
 <g opacity=".9">${Array.from({ length: 7 }, (_, k) => `<path d="M${486 + k * 24} ${404 + k * 12}l130 -65" stroke="${sa === 'automne' ? '#a5834a' : nei ? '#d7e0ea' : '#7aa85e'}" stroke-width="6"/>`).join('')}</g>
 ${pyl(48, 118, 1)}${pyl(118, 74, 0.8)}${pyl(178, 48, 0.62)}<path d="M34 88Q82 78 107 50M62 88Q104 82 129 50M107 50Q142 44 169 29M129 50Q160 46 187 29" stroke="#6b7690" stroke-width=".9" fill="none"/>
 ${eol(610, 96, 1, 7)}${eol(664, 128, 1.2, 9)}${eol(560, 66, 0.75, 6)}
 ${q(-0.2, -0.2, 24.7, 24.7, nei ? '#f0f5fa' : '#dcd6c8')}${bloc}${VI_R.map(rue).join('')}${VI_R.map(tir).join('')}
 ${roul('#e8590c', VI_R[1] - 0.35, 'i', 0, 15, -4)}${roul('#5b6fa8', VI_R[2] + 0.35, 'j', 1, 18, -9)}${roul('#1f9d55', VI_R[2] - 0.35, 'i', 1, 21, -2)}
 ${fond}${am ? '<rect width="720" height="440" fill="#ff9d3c" opacity=".13"/>' : ''}<g id="viv"></g></svg>`;
}

// ---------- rouler ----------
/** Le point de la rue devant un lieu : [i, j] sur un axe. */
function viDevant(l) {
  const [w, d] = viTaille(l),
    ci = l[2] + w / 2,
    cj = l[3] + d / 2,
    pr = (v, L) => L.reduce((a, r) => (Math.abs(r - v) < Math.abs(a - v) ? r : a)),
    ri2 = pr(ci, VI_R),
    rj = pr(cj, VI_R);
  return Math.abs(ri2 - ci) < Math.abs(rj - cj) ? [ri2, cj] : [ci, rj];
}
/** Chemin par les rues, de croisement en croisement. */
function viChemin(a, b) {
  const N = VI_R.flatMap(i => VI_R.map(j => [i, j])),
    P = [a, b, ...N],
    lie = (p, q) => {
      const di = Math.abs(p[0] - q[0]),
        dj = Math.abs(p[1] - q[1]);
      if (di > 0.01 && dj > 0.01) return 0;
      const r = di > 0.01 ? p[1] : p[0];
      return VI_R.some(z => Math.abs(z - r) < 0.01) ? di + dj || 0.001 : 0;
    },
    D = P.map((_, k) => (k ? 1e9 : 0)),
    av = [],
    fait = [];
  for (;;) {
    let u = -1;
    D.forEach((d, k) => !fait[k] && d < 1e9 && (u < 0 || d < D[u]) && (u = k));
    if (u < 0 || u === 1) break;
    fait[u] = 1;
    P.forEach((p, k) => {
      const w = lie(P[u], p);
      if (w && D[u] + w < D[k]) ((D[k] = D[u] + w), (av[k] = u));
    });
  }
  const R = [];
  for (let k = 1; k != null; k = av[k]) R.unshift(P[k]);
  return R;
}
const viPos = () => {
  const s = boS();
  return s.pos || (s.pos = viDevant(viGet(s.ch ? 'depot' : 'morel')));
};
const viCoul = () => (boS().mq ? boS().mq.c : '#ffcf1a');
/** Pose le fourgon et recentre la carte dessus. */
function viPose(p, dir = 'i+', suivre = 1) {
  const g = document.getElementById('viv'),
    h = document.getElementById('vic');
  if (!g) return;
  const [x, y] = viP(...p);
  if (g.dataset.d !== dir) {
    g.dataset.d = dir;
    g.innerHTML = viAuto(dir, viCoul());
  }
  g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
  if (h && suivre) h.scrollLeft = x * (h.scrollWidth / 720) - h.clientWidth / 2;
}
/** Le trajet : le fourgon roule, quelqu'un donne un conseil de métier. Un toucher fait arriver tout de suite. */
function viRoule(l, fin) {
  const h = document.getElementById('vic'),
    s = boS(),
    a = viPos(),
    b = viDevant(l),
    R = viChemin(a, b);
  const arrive = () => {
    s.pos = b;
    save();
    audioStop();
    fin();
  };
  if (!h || matchMedia('(prefers-reduced-motion: reduce)').matches) return arrive();
  const bo = document.querySelector('.bo');
  bo.scrollTop = 0;
  bo.classList.add('roule');
  const c = viConseil();
  h.parentNode.insertAdjacentHTML(
    'beforeend',
    `<button class="vi-tr" id="vitr"><i>${hiTete(c.q)}</i><span><small>${c.n}, en route vers ${esc(l[4].replace(/^(Les?|La|L’)/, m => m.toLowerCase()))}</small>${boTx(c.t)}</span><u>Arriver</u></button>`
  );
  fxSound('tick');
  if (anS().voix) audioDit(anTxt(c.t));
  let len = 0;
  const T = R.slice(1).map((p, k) => {
      const q = R[k],
        d = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]);
      len += d;
      return { q, p, d, f: len };
    }),
    dur = Math.max(1300, Math.min(3000, len * 105)),
    // le temps de lire le conseil, sans jamais bloquer : un toucher suffit
    fini = Math.max(dur, 1200 + c.t.length * 42);
  let t0 = 0,
    stop = 0;
  const pas = t => {
    if (stop || !document.getElementById('viv')) return;
    t0 = t0 || t;
    const k = Math.min(1, (t - t0) / dur),
      e = (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2) * len,
      z = T.find(z => e <= z.f) || T[T.length - 1];
    if (z) {
      const u = z.d ? 1 - (z.f - e) / z.d : 1,
        di = z.p[0] - z.q[0],
        dj = z.p[1] - z.q[1];
      viPose(
        [z.q[0] + di * u, z.q[1] + dj * u],
        Math.abs(di) > Math.abs(dj) ? (di > 0 ? 'i+' : 'i-') : dj > 0 ? 'j+' : 'j-'
      );
    }
    if (t - t0 < fini) requestAnimationFrame(pas);
    else ((stop = 1), arrive());
  };
  document.getElementById('vitr').onclick = () => {
    if (stop) return;
    stop = 1;
    arrive();
  };
  requestAnimationFrame(pas);
}

// ---------- la carte dans le bureau ----------
/** Tout ce qui attend quelque part : [lieu, genre, personnage, action, étiquette]. */
function viEpingles() {
  const s = boS(),
    L = [];
  const h = hiPrete();
  if (h) L.push([viGet(h.ou || 'morel'), 'his', null, () => hiVa(h), h.t]);
  if (boPret()) L.push([viGet(EP_LIEU[s.ch]), 'epr', null, epFiche, EP_NOM[s.ch]]);
  s.ct
    .filter(c => c.et === 'on' || (c.et === 'sig' && (c.deb || 0) <= s.t))
    .forEach(c => L.push([viLieu(c.cl), 'on', c.cl, () => viVaCt(c), BO_CH[c.ty].n]));
  s.ap.forEach(a =>
    L.push([
      viLieu(a.cl),
      a.k === 'ch' ? 'ch' : a.k === 'sav' ? 'sav' : 'dep',
      a.cl,
      () => boFiche(a),
      a.k === 'ch' ? BO_CH[a.ty].n : BO_AN[a.k],
      a.lim - s.t <= 1
    ])
  );
  return L;
}
function viHtml() {
  const s = boS(),
    vu = {},
    ev = s.ev && BO_EV[s.ev.k],
    P = viEpingles();
  return `<div class="vi" id="vi"><div class="vi-c" id="vic"><div class="vi-m">${viSvg()}${P.map(
    ([l, g, cl, , t, v], k) => {
      const [x, y] = viCentre(l),
        n = (vu[l[0]] = (vu[l[0]] || 0) + 1) - 1;
      return `<button class="vi-p ${g}${v ? ' vite' : ''}" data-e="${k}" style="left:${((x + n * 30) / 7.2).toFixed(2)}%;top:${(y / 4.4).toFixed(2)}%" aria-label="${boAttr(t)}, ${boAttr(cl || l[4])}"><i>${cl ? (/^M/.test(cl) && !/^Men/.test(cl) ? pnjSvg(cl, 0) : ic('wrench')) : ic(g === 'epr' ? 'star' : 'book')}</i></button>`;
    }
  ).join('')}${(s.eq || [])
    .filter(e => e.oc)
    .map(e => {
      const [x, y] = viP(...viDevant(viLieu(e.oc.cl)));
      return `<span class="vi-eq" style="left:${(x / 7.2).toFixed(2)}%;top:${(y / 4.4).toFixed(2)}%">${esc(e.p)}</span>`;
    })
    .join(
      ''
    )}</div></div>${ev && ev.w ? `<div class="vi-w ${ev.w}" aria-hidden="true"></div>` : boSaison() === 'hiver' && s.t % 3 === 0 ? '<div class="vi-w neige" aria-hidden="true"></div>' : ''}<button class="bo-x" id="bq" aria-label="Quitter le jeu">${ic('back')}</button><button class="vi-co" id="vico"><b>${viServis()}</b> foyer${viServis() > 1 ? 's' : ''} sur ${viTous()}</button></div>`;
}
const viTous = () => VI_LIEUX.reduce((a, l) => a + l[5].length, 0);
const viServis = () => Object.values(boS().clt || {}).filter(c => c.b > 0).length;
function viBranche() {
  const P = viEpingles();
  viPose(viPos(), boS().dirV || 'i+');
  $$('.vi-p').forEach(b => (b.onclick = () => (fxSound('pop'), P[+b.dataset.e][3]())));
  $('#vico').onclick = () => boBureau('moi');
}
/** Rejoindre un chantier déjà ouvert. */
function viVaCt(c) {
  const l = viLieu(c.cl);
  boCarteOu(() => viRoule(l, () => boOuvre(c)));
}
/** La carte doit être à l'écran pour rouler. */
function boCarteOu(f) {
  if (!document.getElementById('vic')) boBureau('jour');
  viFerme();
  f();
}
const viFerme = () => document.querySelectorAll('.vi-sh').forEach(e => e.remove());
/** Une feuille qui monte du bas de l'écran. */
function viFeuille(html) {
  viFerme();
  document
    .querySelector('.bo')
    .insertAdjacentHTML(
      'beforeend',
      `<div class="vi-sh" id="vish"><div>${html}<button class="bo-x" id="vix" aria-label="Fermer">${ic('x')}</button></div></div>`
    );
  const h = document.getElementById('vish');
  h.onclick = e => e.target === h && viFerme();
  document.getElementById('vix').onclick = viFerme;
}
/** La fiche d'une demande : qui, où, quoi, combien, et qui y va. */
function boFiche(a) {
  const s = boS();
  if (!a) return;
  const l = viLieu(a.cl),
    J = a.k === 'ch' ? BO_CH[a.ty] : null,
    m = (s.clt || {})[a.cl],
    du = J ? J.d : 1,
    est = !s.ch
      ? 'Une prime selon l’avis du client'
      : J
        ? `Devis courant : ${boE(Math.round(boPxM(boJ({ ...a, ip: 0 })) / 50) * 50)} HT`
        : a.k === 'sav'
          ? 'À tes frais'
          : `Environ ${boE(Math.round((s.dp + s.th * (a.k === 'vis' ? 2 : 1.5) * (a.nu ? 1.5 : 1)) / 10) * 10)} HT`,
    // au bureau, un salarié peut partir seul sur les dépannages
    E = s.ch >= 2 && ['dep', 'vis', 'ind'].includes(a.k) ? s.eq.filter(e => e.k !== 'app') : [];
  viFeuille(
    `<header><i>${/^M(me|\.)/.test(a.cl) ? pnjSvg(a.cl, 0) : ic('wrench')}</i><div><small>${esc(l[4])}</small><h2>${esc(a.cl)}</h2></div></header><blockquote class="bo-dit">${boTx(`« ${boAppelTx(a)} »`)}</blockquote>${a.vs ? '<p class="vi-vs">Vasseur est passé avant toi. Le client a payé cher, et la panne est revenue.</p>' : ''}<dl class="vi-dl"><dt>${ic(J ? 'house' : 'wrench')}</dt><dd>${J ? esc(J.n) : BO_AN[a.k]}${a.nu ? ', en soirée' : ''}${a.rv ? ', à retravailler' : ''}</dd><dt>${ic('clock')}</dt><dd>${du > 2 ? Math.ceil(du / 2) + ' jours' : du > 1 ? 'Une journée' : 'Une demi-journée'}, à prendre avant ${boDate(a.lim).toLowerCase()}</dd><dt>${ic('euro')}</dt><dd>${est}</dd><dt>${ic('user')}</dt><dd>${m ? `Déjà venu ${m.n} fois. Dernier avis : ${fr(rd(m.d, 1))} sur 5` : 'Ta première visite ici'}</dd></dl><button class="btn y bo-go" id="viy">${J ? (s.ch ? 'Aller faire la visite' : 'Prendre ce chantier') : 'Y aller'}</button>${E.map(e => `<button class="btn vi-en" data-en="${e.id}"${e.oc ? ' disabled' : ''}>${e.oc ? `${esc(e.p)} est déjà en mission` : `Envoyer ${esc(e.p)} <small>${boChance(a, e)}</small>`}</button>`).join('')}<button class="vi-no" id="vin">Refuser poliment</button>`
  );
  document.getElementById('viy').onclick = () => {
    if (a.k === 'ch' && s.ct.filter(c => c.et === 'on').length >= (s.ch ? 3 : 1)) return boPrend(a);
    boCarteOu(() => viRoule(l, () => boPrend(a)));
  };
  document.getElementById('vin').onclick = () => {
    s.ap = s.ap.filter(x => x !== a);
    save();
    boBureau('jour');
    toast('Demande laissée à un confrère');
  };
  document.querySelectorAll('[data-en]').forEach(
    b =>
      (b.onclick = () =>
        boDelegue(
          a,
          s.eq.find(e => e.id === +b.dataset.en)
        ))
  );
}
/** Se souvenir d'un client : nombre de passages, missions réussies, dernier avis. */
function viSouvenir(cl, ok, note) {
  const s = boS(),
    M = s.clt || (s.clt = {}),
    m = M[cl] || (M[cl] = { n: 0, b: 0, d: 0 }),
    neuf = ok && !m.b;
  m.n++;
  if (ok) m.b++;
  m.d = rd(note, 1);
  return neuf;
}
