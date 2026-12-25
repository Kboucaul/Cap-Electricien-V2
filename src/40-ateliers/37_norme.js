/**
 * Atelier NF C 15-100 — chantier 3D
 *
 * Moteur 3D maison en SVG (projection orthographique, caméra orbitale libre : on fait tourner
 * la pièce à la souris ou au doigt, on zoome à la molette ou en pinçant). Trois activités :
 *  - Équipe la pièce : on glisse le matériel de la palette jusqu'au mur voulu, puis un contrôleur
 *    passe vérifier chaque équipement (caméra animée) ;
 *  - Le contrôleur : on inspecte une pièce et on signale les non-conformités ; la correction
 *    sépare nettement « bien vu », « oublié » et « fausse alerte », et chaque ligne montre l'endroit ;
 *  - Les volumes : on explore la salle de bains et on sonde n'importe quel point.
 */

IC.cube = '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>';
IC.rotate = '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>';
IC.n3ccw = '<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v5h5"/>';
IC.n3top = '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5" opacity=".5"/>';
IC.n3zin = '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M11 8v6M8 11h6"/>';
IC.n3zout = '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6"/>';
IC.n3home =
  '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>';
IC.n3lay = '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/>';
IC.n3ok = '<path d="M5 12l5 5 9-11"/>';
IC.n3flag = '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';
IC.n3help =
  '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.5"/>';
IC.n3coach =
  '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>';
IC.n3hand =
  '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v7c0 4-2.5 7-6 7-2.5 0-4-1.2-5.3-3.3L4 13.5a1.5 1.5 0 0 1 2.5-1.6L8 14"/>';
IC.n3probe =
  '<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>';

const VH = 2.25; // hauteur des volumes 1 et 2
const N3C = '#00838f'; // couleur de l'atelier
const n3m = v => (+v).toFixed(2).replace('.', ','); // 1.1 → « 1,10 »

// ---------- matériel ----------
// w, h : largeur et hauteur (m) ; d : épaisseur (saillie du mur) ; ceil : point lumineux au plafond
const EQ = {
  prise: {
    n: 'Prise 2P+T 16 A',
    w: 0.16,
    h: 0.16,
    d: 0.035,
    info: 'prise de courant 16 A avec borne de terre'
  },
  hotte: { n: 'Prise de hotte', w: 0.16, h: 0.16, d: 0.035, info: 'prise 2P+T 16 A pour la hotte' },
  inter: { n: 'Interrupteur', w: 0.15, h: 0.15, d: 0.03, info: 'commande d’éclairage 230 V' },
  rasoir: {
    n: 'Prise rasoir',
    w: 0.18,
    h: 0.16,
    d: 0.045,
    info: 'prise à transformateur de séparation intégré'
  },
  ce: {
    n: 'Chauffe-eau électrique',
    w: 0.52,
    h: 0.85,
    d: 0.5,
    info: 'classe I, sur circuit dédié protégé 30 mA'
  },
  seche: { n: 'Sèche-serviettes classe II', w: 0.5, h: 0.75, d: 0.07, info: 'chauffage classe II, IPX4' },
  sechei: {
    n: 'Radiateur classe I',
    w: 0.62,
    h: 0.5,
    d: 0.1,
    info: 'chauffage classe I (raccordé à la terre), IPX1'
  },
  appl2: { n: 'Applique 230 V classe II', w: 0.4, h: 0.14, d: 0.08, info: 'luminaire 230 V classe II, IPX4' },
  spot12: {
    n: 'Spot TBTS 12 V',
    w: 0.15,
    h: 0.15,
    d: 0.05,
    round: 1,
    info: 'très basse tension de sécurité, IPX4, transformateur hors volumes'
  },
  dcl: { n: 'Point lumineux DCL', ceil: 1, info: 'boîte et douille DCL au plafond' },
  rj: { n: 'Prise RJ45', w: 0.15, h: 0.15, d: 0.03, info: 'prise de communication (internet, TV)' },
  pext: { n: 'Prise à clapet IP44', w: 0.19, h: 0.21, d: 0.06, info: 'prise 2P+T avec clapet, IP44' },
  pint: {
    n: 'Prise standard IP20',
    w: 0.16,
    h: 0.16,
    d: 0.035,
    info: 'prise 2P+T d’intérieur, IP20',
    trap: 1
  },
  aext: { n: 'Applique IP44', w: 0.3, h: 0.28, d: 0.13, info: 'luminaire d’extérieur IP44' },
  aint: {
    n: 'Applique d’intérieur IP20',
    w: 0.3,
    h: 0.22,
    d: 0.1,
    info: 'luminaire d’intérieur, IP20',
    trap: 1
  },
  borne: { n: 'Wallbox 7,4 kW', w: 0.32, h: 0.45, d: 0.14, info: 'borne de recharge mode 3' },
  prenf: {
    n: 'Prise renforcée VE',
    w: 0.17,
    h: 0.17,
    d: 0.045,
    info: 'prise 16 A renforcée, circuit dédié 2,5 mm² / 20 A'
  }
};

// ---------- les pièces ----------
// boxes : meubles [x0, y0, x1, y1, z0, z1, couleur, genre] ; wet : zone mouillée [x0, y0, x1, y1, rebord]
// door : porte [mur, u0, u1] (u se mesure le long du mur, voir n3Walls)
const ROOMS = {
  sdb1: {
    n: 'Salle de bains avec baignoire',
    W: 2.6,
    D: 2.2,
    H: 2.5,
    floor: '#dfe7ec',
    wall: '#f4f7f9',
    wet: [0, 0, 1.7, 0.75, 0.55],
    door: [2, 0.15, 0.95],
    boxes: [
      [0, 0, 1.7, 0.75, 0, 0.55, '#ffffff', 'bain'],
      [0, 1.35, 0.5, 2.05, 0, 0.85, '#c9a27a', 'lavabo']
    ]
  },
  sdb2: {
    n: 'Salle d’eau avec douche',
    W: 2.4,
    D: 2.4,
    H: 2.5,
    floor: '#e6e1da',
    wall: '#f7f5f2',
    wet: [1.5, 0, 2.4, 0.9, 0.08],
    door: [1, 1.45, 2.25],
    boxes: [
      [1.5, 0, 2.4, 0.9, 0, 0.08, '#ffffff', 'douche'],
      [0, 0, 0.55, 0.9, 0, 0.85, '#7aa6c9', 'lavabo'],
      [0, 1.6, 0.55, 2.2, 0, 0.85, '#dddddd', 'lavelinge']
    ]
  },
  cuisine: {
    n: 'Cuisine',
    W: 3.2,
    D: 2.6,
    H: 2.5,
    floor: '#e8dcc8',
    wall: '#fbf7ef',
    door: [2, 1.95, 2.8],
    plan: [0.2, 2.8],
    evier: [0.6, 1.2],
    plaque: [1.8, 2.4],
    boxes: [
      [0.2, 0, 2.8, 0.6, 0, 0.9, '#f3f1ec', 'plan'],
      [2.85, 0, 3.2, 0.65, 0, 1.8, '#eceff1', 'frigo']
    ]
  },
  sejour: {
    n: 'Séjour',
    W: 3.6,
    D: 3,
    H: 2.5,
    floor: '#d7c3a5',
    wall: '#f6f1e8',
    door: [1, 1.95, 2.8],
    boxes: [
      [0.1, 0.9, 1, 2.6, 0, 0.45, '#7986cb', 'canape'],
      [1.6, 1.2, 2.6, 2, 0, 0.45, '#a1887f', 'table']
    ]
  },
  chambre: {
    n: 'Chambre',
    W: 3.2,
    D: 3,
    H: 2.5,
    floor: '#cfd8dc',
    wall: '#f5f3f8',
    door: [2, 0.2, 1.0],
    boxes: [
      [0.9, 0, 2.5, 2, 0, 0.5, '#9fa8da', 'lit'],
      [0.2, 0, 0.7, 0.45, 0, 0.55, '#bcaaa4', 'chevet']
    ]
  },
  garage: {
    n: 'Garage avec recharge',
    W: 3.4,
    D: 3,
    H: 2.5,
    floor: '#b0bec5',
    wall: '#eceff1',
    door: [2, 0.45, 2.75, 'garage'],
    boxes: [
      [0.6, 0.5, 2.4, 2.6, 0, 1.25, '#1565c0', 'voiture'],
      [2.9, 0, 3.4, 0.5, 0, 1.6, '#a1887f', 'etagere']
    ]
  },
  terrasse: {
    n: 'Terrasse et façade',
    W: 3.6,
    D: 2.6,
    H: 2.6,
    floor: '#bdbdbd',
    wall: '#efe6d8',
    door: [0, 1.25, 2.55, 'baie'],
    ext: 1,
    boxes: [[1.8, 0.8, 2.8, 1.7, 0, 0.74, '#8d6e63', 'tablex']]
  }
};

// ---------- murs : repère local (u le long du mur, z vers le haut, n vers l'intérieur) ----------
function n3Walls(R) {
  return [
    { o: [0, 0], e: [1, 0], n: [0, 1], L: R.W },
    { o: [R.W, 0], e: [0, 1], n: [-1, 0], L: R.D },
    { o: [R.W, R.D], e: [-1, 0], n: [0, -1], L: R.W },
    { o: [0, R.D], e: [0, -1], n: [1, 0], L: R.D }
  ];
}
function wallPt(R, w, u, z, off = 0) {
  const W = n3Walls(R)[w];
  return [W.o[0] + u * W.e[0] + off * W.n[0], W.o[1] + u * W.e[1] + off * W.n[1], z];
}
const wallLen = (R, w) => (w % 2 ? R.D : R.W);

// ---------- volumes de la salle de bains ----------
function volOf(R, p) {
  if (!R.wet) return null;
  const [x0, y0, x1, y1, rim] = R.wet;
  if (p.z > VH) return 'HV';
  const inF = m =>
    p.x >= x0 - m - 1e-6 && p.x <= x1 + m + 1e-6 && p.y >= y0 - m - 1e-6 && p.y <= y1 + m + 1e-6;
  if (inF(0)) return p.z < rim ? 'V0' : 'V1';
  if (inF(0.6)) return 'V2';
  return 'HV';
}
const VNAME = { V0: 'volume 0', V1: 'volume 1', V2: 'volume 2', HV: 'hors volume' };
const VLONG = {
  V0: 'Volume 0 : l’intérieur de la baignoire ou du receveur.',
  V1: 'Volume 1 : au-dessus du volume 0, jusqu’à 2,25 m du sol.',
  V2: 'Volume 2 : une bande de 0,60 m autour du volume 1, jusqu’à 2,25 m.',
  HV: 'Hors volume : au-delà du volume 2, ou au-dessus de 2,25 m.'
};
const VCOL = { V0: '#c62828', V1: '#1565c0', V2: '#ef6c00', HV: '#2e7d32' };
const BATH = {
  prise: ['HV'],
  hotte: ['HV'],
  pint: ['HV'],
  pext: ['HV'],
  prenf: ['HV'],
  rj: ['HV'],
  inter: ['HV'],
  rasoir: ['V2', 'HV'],
  ce: ['V1', 'V2', 'HV'],
  seche: ['V2', 'HV'],
  sechei: ['HV'],
  appl2: ['V2', 'HV'],
  aint: ['HV'],
  aext: ['V2', 'HV'],
  spot12: ['V1', 'V2', 'HV'],
  dcl: ['V2', 'HV']
};
const BATHWHY = {
  prise:
    'Les prises de courant sont interdites dans les volumes 0, 1 et 2. Seule la prise rasoir (à transformateur de séparation) est admise en volume 2.',
  inter:
    'Les interrupteurs 230 V sont interdits dans les volumes 0, 1 et 2 : ils vont hors volume (ou en TBTS 12 V).',
  rasoir:
    'La prise rasoir à transformateur de séparation est admise en volume 2 et hors volume, jamais en volume 1.',
  ce: 'Le chauffe-eau électrique est admis jusqu’en volume 1, protégé par un différentiel 30 mA. Jamais en volume 0.',
  seche: 'Le sèche-serviettes classe II est admis en volume 2 et hors volume, pas en volume 1.',
  sechei: 'Un appareil de chauffage classe I n’est admis que hors volume. En volume 2, il faut du classe II.',
  appl2: 'Un luminaire 230 V classe II va en volume 2 ou hors volume. En volume 1, seulement du TBTS 12 V.',
  spot12:
    'Le TBTS 12 V est admis jusqu’en volume 1 (IPX4), avec son transformateur de sécurité installé hors volumes.',
  dcl: 'Point lumineux 230 V : volume 2 (classe II) ou hors volume.'
};
BATHWHY.hotte = BATHWHY.pint = BATHWHY.pext = BATHWHY.prenf = BATHWHY.prise;
BATHWHY.rj = 'Une prise de communication se pose hors volume, comme les prises de courant.';
BATHWHY.aint = BATHWHY.aext = BATHWHY.appl2;

// position 3D d'un équipement
function eqPos(R, it) {
  if (EQ[it.t].ceil) return { x: it.x, y: it.y, z: R.H };
  const [x, y, z] = wallPt(R, it.w, it.u, it.z);
  return { x, y, z };
}

// ---------- projection : caméra orbitale orthographique ----------
// yaw : rotation autour de la verticale ; pitch : inclinaison (0 = de face, π/2 = vue de dessus)
function n3View(R, cam, VW, VHt) {
  const cy = Math.cos(cam.yaw),
    sy = Math.sin(cam.yaw),
    cp = Math.cos(cam.pitch),
    sp = Math.sin(cam.pitch);
  const rad = 0.5 * Math.hypot(R.W, R.D, R.H);
  const sc = (Math.min(VW, VHt) / (2 * rad)) * 1.06 * cam.zoom;
  const { tx, ty, tz } = cam;
  const P = (x, y, z) => {
    x -= tx;
    y -= ty;
    z -= tz;
    const xr = x * cy - y * sy,
      yr = x * sy + y * cy;
    return [VW / 2 + xr * sc, VHt / 2 + (yr * sp - z * cp) * sc, yr * cp + z * sp];
  };
  const dir = [sy * cp, cy * cp, sp]; // vers l'observateur
  // lignes de la matrice écran (pour le lancer de rayon)
  const mx = [sc * cy, -sc * sy, 0],
    my = [sc * sy * sp, sc * cy * sp, -sc * cp];
  return { P, dir, sc, VW, VH: VHt, mx, my, cam, R };
}
const n3dot = (a, b) => a[0] * b[0] + a[1] * b[1] + (a[2] || 0) * (b[2] || 0);
const n3pts = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const n3poly = (pts, st) => `<polygon points="${n3pts(pts)}" ${st}/>`;
const n3avg = pts => pts.reduce((a, p) => a + p[2], 0) / pts.length;
const n3shade = (c, f) => (f >= 100 ? c : `color-mix(in srgb,${c} ${f.toFixed(0)}%,#1d2b4f)`);
const n3r = (a, b, c, d) => [
  [a, c],
  [b, c],
  [b, d],
  [a, d]
];
const n3c = (u, z, r, n = 16, rz = r) =>
  Array.from({ length: n }, (_, k) => [
    u + r * Math.cos((k / n) * 6.2832),
    z + rz * Math.sin((k / n) * 6.2832)
  ]);
// lumière : légère, venant de l'avant-gauche et d'en haut
const n3light = n => 0.8 + 0.2 * Math.max(0, n3dot(n, [-0.45, 0.55, 0.7]));

// ---------- boîtes (meubles, socles) ----------
// renvoie le SVG des faces visibles et la profondeur du centre
function n3Box(V, x0, y0, x1, y1, z0, z1, col, sw = 1.1, deco) {
  const { P, dir } = V;
  const F = [
    [
      [0, 0, 1],
      [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1]
      ],
      'top'
    ],
    [
      [0, -1, 0],
      [
        [x0, y0, z0],
        [x1, y0, z0],
        [x1, y0, z1],
        [x0, y0, z1]
      ],
      'y0'
    ],
    [
      [0, 1, 0],
      [
        [x0, y1, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x0, y1, z1]
      ],
      'y1'
    ],
    [
      [-1, 0, 0],
      [
        [x0, y0, z0],
        [x0, y1, z0],
        [x0, y1, z1],
        [x0, y0, z1]
      ],
      'x0'
    ],
    [
      [1, 0, 0],
      [
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x1, y0, z1]
      ],
      'x1'
    ]
  ];
  let s = '';
  const vis = {};
  for (const [n, pts, k] of F) {
    if (n3dot(n, dir) <= 0.001) continue;
    vis[k] = 1;
    s += n3poly(
      pts.map(p => P(...p)),
      `fill="${n3shade(col, n3light(n) * 100)}" stroke="#1d2b4f" stroke-width="${sw}" stroke-linejoin="round"`
    );
  }
  if (deco) s += deco(vis);
  return { d: P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)[2], s };
}

// ---------- meubles et décor ----------
function n3Furniture(R, V, b) {
  const [x0, y0, x1, y1, z0, z1, col, kind] = b;
  const { P } = V;
  const top = (pts, st, z = z1 + 0.003) =>
    n3poly(
      pts.map(([x, y]) => P(x, y, z)),
      st
    );
  const L = (a, c, st) => `<path d="M${P(...a).slice(0, 2)}L${P(...c).slice(0, 2)}" ${st}/>`;
  const parts = [];
  const box = (a, b2, c, d, e, f, cl, deco) => parts.push(n3Box(V, a, b2, c, d, e, f, cl, 1.1, deco));
  const cx = (x0 + x1) / 2,
    cy2 = (y0 + y1) / 2;
  switch (kind) {
    case 'bain':
      box(x0, y0, x1, y1, z0, z1, col, v =>
        v.top
          ? top(
              n3r(x0 + 0.08, x1 - 0.08, y0 + 0.08, y1 - 0.08),
              'fill="#dbeef8" stroke="#1d2b4f" stroke-width="1"'
            ) +
            top(
              n3c(cx, cy2, (x1 - x0) / 2 - 0.16, 20, (y1 - y0) / 2 - 0.14),
              'fill="#b3dcf2" stroke="none"',
              z1 - 0.15
            ) +
            top(n3c(x0 + 0.18, cy2, 0.03, 8), 'fill="#90a4ae"')
          : ''
      );
      break;
    case 'douche':
      box(x0, y0, x1, y1, z0, z1, col, v =>
        v.top ? top(n3c(cx, cy2, 0.05, 10), 'fill="#90a4ae" stroke="#1d2b4f" stroke-width=".8"') : ''
      );
      // paroi vitrée + barre de douche
      parts.push({
        d: P(cx, y1, 1.1)[2],
        s: n3poly(
          [P(x0 + 0.05, y1, z1), P(x1, y1, z1), P(x1, y1, 2), P(x0 + 0.05, y1, 2)],
          'fill="#b3e5fc" fill-opacity=".35" stroke="#4fc3f7" stroke-width="1.5"'
        )
      });
      parts.push({
        d: P(cx, y0 + 0.03, 1.4)[2],
        s:
          `<path d="M${P(cx, y0 + 0.03, 0.9).slice(0, 2)}L${P(cx, y0 + 0.03, 2.05).slice(0, 2)}" stroke="#90a4ae" stroke-width="3" stroke-linecap="round"/>` +
          n3poly(
            n3c(0, 0, 0.09, 12).map(([a, c]) => P(cx + a, y0 + 0.14 + c * 0.6, 2.05)),
            'fill="#cfd8dc" stroke="#1d2b4f" stroke-width="1"'
          )
      });
      break;
    case 'lavabo':
      box(x0, y0, x1, y1, z0, z1 - 0.04, col, () => '');
      box(x0, y0, x1, y1, z1 - 0.04, z1, '#ffffff', v =>
        v.top
          ? top(
              n3c(cx, cy2, Math.min(x1 - x0, y1 - y0) * 0.32, 18),
              'fill="#e3eef4" stroke="#1d2b4f" stroke-width="1"'
            ) + top(n3c(x0 + 0.06, cy2, 0.025, 8), 'fill="#90a4ae"', z1 + 0.08)
          : ''
      );
      // miroir au-dessus (sur le mur le plus proche)
      if (x0 < 0.01)
        parts.push({ d: -1e3, wallDeco: [3, R.D - y1 + 0.05, R.D - y0 - 0.05, 1.15, 1.75], s: '' });
      break;
    case 'lavelinge':
      box(x0, y0, x1, y1, z0, z1, col, v =>
        v.x1
          ? n3poly(
              n3c(cy2, 0.45, 0.17, 18).map(([y, z]) => P(x1 + 0.003, y, z)),
              'fill="#90a4ae" stroke="#1d2b4f" stroke-width="1.2"'
            ) +
            n3poly(
              n3c(cy2, 0.45, 0.11, 16).map(([y, z]) => P(x1 + 0.004, y, z)),
              'fill="#cfe8f5" stroke="none"'
            )
          : ''
      );
      break;
    case 'plan': {
      box(x0, y0, x1, y1 - 0.02, z0, 0.86, col, v => {
        let s = '';
        if (v.y1)
          for (let x = x0 + 0.6; x < x1; x += 0.6)
            s += L(
              [x, y1 - 0.02 + 0.002, 0.08],
              [x, y1 - 0.02 + 0.002, 0.84],
              'stroke="#1d2b4f55" stroke-width="1"'
            );
        if (v.y1)
          s += n3poly(
            [P(x0, y1 - 0.02, 0), P(x1, y1 - 0.02, 0), P(x1, y1 - 0.02, 0.08), P(x0, y1 - 0.02, 0.08)],
            'fill="#5d4037" stroke="none"'
          );
        return s;
      });
      const [e0, e1] = R.evier,
        [p0, p1] = R.plaque;
      box(x0, y0, x1, y1, 0.86, z1, '#8d6e63', v =>
        v.top
          ? top(n3r(e0 + 0.04, e1 - 0.04, 0.08, 0.5), 'fill="#b0bec5" stroke="#1d2b4f" stroke-width="1"') +
            top(n3r(e0 + 0.08, e1 - 0.08, 0.12, 0.46), 'fill="#90a4ae" stroke="none"', z1 - 0.06) +
            top(n3r(p0 + 0.02, p1 - 0.02, 0.06, 0.54), 'fill="#263238" stroke="#1d2b4f" stroke-width="1"') +
            [
              [0.17, 0.18, 0.1],
              [0.43, 0.18, 0.08],
              [0.17, 0.42, 0.08],
              [0.43, 0.42, 0.1]
            ]
              .map(([dx, dy, r]) =>
                top(n3c(p0 + dx, dy, r, 14), 'fill="none" stroke="#ff7043" stroke-width="1.6"', z1 + 0.006)
              )
              .join('')
          : ''
      );
      break;
    }
    case 'frigo':
      box(x0, y0, x1, y1, z0, z1, col, v =>
        v.y1
          ? L(
              [x0 + 0.05, y1 + 0.004, 1.0],
              [x0 + 0.05, y1 + 0.004, 1.5],
              'stroke="#78909c" stroke-width="3" stroke-linecap="round"'
            ) + L([x0, y1 + 0.003, 1.15], [x1, y1 + 0.003, 1.15], 'stroke="#1d2b4f55" stroke-width="1"')
          : ''
      );
      break;
    case 'canape':
      box(x0, y0, x1, y1, 0, 0.42, col, () => '');
      box(x0, y0, x0 + 0.22, y1, 0.42, 0.85, n3shade(col, 88), () => '');
      box(x0, y0, x1, y0 + 0.18, 0.42, 0.62, n3shade(col, 92), () => '');
      box(x0, y1 - 0.18, x1, y1, 0.42, 0.62, n3shade(col, 92), () => '');
      break;
    case 'table':
      box(x0, y0, x1, y1, 0.38, 0.45, col, () => '');
      for (const [a, c] of [
        [x0 + 0.05, y0 + 0.05],
        [x1 - 0.1, y0 + 0.05],
        [x0 + 0.05, y1 - 0.1],
        [x1 - 0.1, y1 - 0.1]
      ])
        box(a, c, a + 0.05, c + 0.05, 0, 0.38, n3shade(col, 80), null);
      break;
    case 'tablex':
      box(x0, y0, x1, y1, 0.7, z1, col, () => '');
      for (const [a, c] of [
        [x0 + 0.06, y0 + 0.06],
        [x1 - 0.12, y0 + 0.06],
        [x0 + 0.06, y1 - 0.12],
        [x1 - 0.12, y1 - 0.12]
      ])
        box(a, c, a + 0.06, c + 0.06, 0, 0.7, n3shade(col, 78), null);
      break;
    case 'lit':
      box(x0, y0, x1, y0 + 0.07, 0, 0.95, '#8d6e63', null);
      box(x0, y0 + 0.07, x1, y1, 0, 0.3, '#a1887f', null);
      box(x0 + 0.03, y0 + 0.07, x1 - 0.03, y1 - 0.02, 0.3, 0.48, '#fafafa', null);
      box(x0 + 0.15, y0 + 0.12, cx - 0.05, y0 + 0.45, 0.48, 0.58, '#ffffff', null);
      box(cx + 0.05, y0 + 0.12, x1 - 0.15, y0 + 0.45, 0.48, 0.58, '#ffffff', null);
      box(x0, y0 + 0.65, x1, y1, 0.3, 0.52, col, null);
      break;
    case 'chevet':
      box(x0, y0, x1, y1, z0, z1, col, null);
      box(cx - 0.06, cy2 - 0.06, cx + 0.06, cy2 + 0.06, z1, z1 + 0.25, '#ffe082', null);
      break;
    case 'voiture': {
      box(x0 + 0.05, y0, x1 - 0.05, y1, 0.2, 0.72, col, v =>
        v.top
          ? top(n3r(x0 + 0.2, x1 - 0.2, y1 - 0.4, y1 - 0.15), `fill="${n3shade(col, 85)}" stroke="none"`)
          : ''
      );
      box(x0 + 0.2, y0 + 0.55, x1 - 0.2, y1 - 0.7, 0.72, 1.22, '#90caf9', v =>
        v.top
          ? top(
              n3r(x0 + 0.24, x1 - 0.24, y0 + 0.75, y1 - 0.9),
              `fill="${col}" stroke="#1d2b4f" stroke-width=".8"`
            )
          : ''
      );
      for (const [a, c] of [
        [x0, y0 + 0.25],
        [x1 - 0.12, y0 + 0.25],
        [x0, y1 - 0.65],
        [x1 - 0.12, y1 - 0.65]
      ])
        box(a, c, a + 0.12, c + 0.42, 0, 0.36, '#263238', null);
      // prise de recharge de la voiture
      parts.push({
        d: P(x0 + 0.05, y1 - 0.35, 0.6)[2] + 0.01,
        s: n3poly(
          n3r(y1 - 0.42, y1 - 0.3, 0.52, 0.64).map(([y, z]) => P(x0 + 0.045, y, z)),
          'fill="#4caf50" stroke="#1d2b4f" stroke-width="1"'
        )
      });
      break;
    }
    case 'etagere':
      box(x0, y0, x1, y1, z0, z1, col, v => {
        let s = '';
        if (v.y1)
          for (let z = 0.4; z < z1; z += 0.4)
            s += L([x0, y1 + 0.003, z], [x1, y1 + 0.003, z], 'stroke="#1d2b4f" stroke-width="1.4"');
        return s;
      });
      break;
    default:
      box(x0, y0, x1, y1, z0, z1, col, null);
  }
  parts.sort((a, c) => a.d - c.d);
  return {
    d: P(cx, cy2, (z0 + z1) / 2)[2],
    s: parts.map(p => p.s).join(''),
    wallDeco: parts.filter(p => p.wallDeco).map(p => p.wallDeco)
  };
}

// ---------- dessin d'un équipement ----------
// détails en coordonnées du mur (du, dz) autour du centre, posés sur la face avant
function n3Det(t, it) {
  const T = EQ[t],
    w = T.w,
    h = T.h,
    out = [];
  const add = (p, f, s = '#1d2b4f', sw = 1) => out.push({ p, f, s, sw });
  const socket = (earth = true, bg = '#e8edf0') => {
    add(n3c(0, 0, 0.052, 16), bg, '#90a4ae', 1);
    add(n3c(-0.02, 0, 0.008, 8), '#1d2b4f', 'none');
    add(n3c(0.02, 0, 0.008, 8), '#1d2b4f', 'none');
    if (earth) add(n3r(-0.005, 0.005, 0.026, 0.046), '#1d2b4f', 'none');
  };
  switch (t) {
    case 'prise':
    case 'hotte':
    case 'pint':
      socket(!it.noterre);
      if (t === 'hotte') add(n3r(-0.03, 0.03, -0.072, -0.062), '#00838f', 'none');
      break;
    case 'pext':
      if (it.ipbad) socket(!it.noterre);
      else {
        socket(!it.noterre, '#cfd8dc');
        add(n3r(-w / 2 + 0.012, w / 2 - 0.012, 0.0, h / 2 - 0.012), '#78909c', '#37474f', 1);
        add(n3r(-0.02, 0.02, h / 2 - 0.04, h / 2 - 0.028), '#37474f', 'none');
      }
      break;
    case 'prenf':
      socket(true, '#e3f2fd');
      add(n3r(-0.05, 0.05, -0.075, -0.066), '#1565c0', 'none');
      break;
    case 'inter':
      add(n3r(-0.036, 0.036, -0.05, 0.05), '#eef1f3', '#90a4ae', 1);
      add(n3r(-0.036, 0.036, -0.004, 0.004), '#b0bec5', 'none');
      break;
    case 'rasoir':
      add(n3r(-0.034, -0.024, -0.035, 0.03), '#1d2b4f', 'none');
      add(n3r(0.024, 0.034, -0.035, 0.03), '#1d2b4f', 'none');
      add(n3c(0, -0.055, 0.012, 8), '#1565c0', 'none');
      break;
    case 'rj':
      add(n3r(-0.034, 0.034, -0.04, 0.022), '#455a64', 'none');
      add(n3r(-0.018, 0.018, 0.022, 0.034), '#455a64', 'none');
      break;
    case 'ce':
      add(n3r(-w / 2, w / 2, h / 2 - 0.09, h / 2), '#cfd8dc', '#1d2b4f', 1);
      add(n3r(-w / 2, w / 2, -h / 2, -h / 2 + 0.07), '#cfd8dc', '#1d2b4f', 1);
      add(n3r(-0.07, 0.07, 0.12, 0.2), '#263238', 'none');
      add(n3r(-0.055, 0.055, 0.135, 0.185), '#4fc3f7', 'none');
      break;
    case 'seche':
      add(n3r(-w / 2, -w / 2 + 0.035, -h / 2, h / 2), '#eceff1', '#1d2b4f', 1);
      add(n3r(w / 2 - 0.035, w / 2, -h / 2, h / 2), '#eceff1', '#1d2b4f', 1);
      for (let k = -h / 2 + 0.06; k < h / 2 - 0.02; k += 0.085)
        add(n3r(-w / 2 + 0.035, w / 2 - 0.035, k, k + 0.025), '#ffffff', '#1d2b4f', 0.8);
      break;
    case 'sechei':
      for (let k = -w / 2 + 0.05; k < w / 2 - 0.02; k += 0.07)
        add(n3r(k, k + 0.03, -h / 2 + 0.04, h / 2 - 0.04), '#e0e0e0', 'none');
      add(n3r(w / 2 - 0.06, w / 2 - 0.02, -h / 2 + 0.03, -h / 2 + 0.08), '#ff7043', 'none');
      break;
    case 'appl2':
      add(n3r(-w / 2 + 0.025, w / 2 - 0.025, -h / 2 + 0.025, h / 2 - 0.025), '#fff59d', '#f9a825', 1);
      break;
    case 'aint':
      add(n3c(0, -0.01, 0.1, 18, 0.08), '#fff8e1', '#f9a825', 1);
      add(n3c(0, -0.01, 0.05, 12), '#ffee58', 'none');
      break;
    case 'aext':
      if (it.ipbad) {
        add(n3c(0, -0.01, 0.1, 18, 0.08), '#fff8e1', '#f9a825', 1);
        add(n3c(0, -0.01, 0.05, 12), '#ffee58', 'none');
      } else {
        add(n3r(-w / 2 + 0.035, w / 2 - 0.035, -h / 2 + 0.035, h / 2 - 0.06), '#ffe082', '#37474f', 1.2);
        add(n3r(-w / 2, w / 2, h / 2 - 0.05, h / 2), '#37474f', 'none');
        for (let k = -w / 2 + 0.07; k < w / 2 - 0.05; k += 0.06)
          add(n3r(k, k + 0.008, -h / 2 + 0.035, h / 2 - 0.06), '#37474f', 'none');
      }
      break;
    case 'spot12':
      add(n3c(0, 0, 0.05, 16), '#fff59d', '#f9a825', 1);
      add(n3c(0, 0, 0.022, 10), '#ffffff', 'none');
      break;
    case 'borne':
      add(n3r(-0.1, 0.1, 0.06, 0.17), '#263238', 'none');
      add(n3r(-0.085, 0.085, 0.075, 0.155), it.idac || it.share ? '#455a64' : '#69f0ae', 'none');
      add(n3c(0, -0.1, 0.055, 14), '#37474f', '#1d2b4f', 1);
      add(n3c(0, -0.1, 0.03, 10), '#90a4ae', 'none');
      break;
  }
  return out;
}
// lignes (câbles) sur un plan devant le mur, coordonnées (du, dz, saillie)
function n3Cables(t, it) {
  const T = EQ[t],
    out = [];
  if (t === 'borne')
    out.push({
      l: [
        [0.07, -0.13, 0.15],
        [0.12, -0.32, 0.2],
        [0.04, -0.5, 0.25],
        [-0.12, -0.45, 0.3],
        [-0.16, -0.3, 0.3]
      ],
      s: '#1d2b4f',
      sw: 3
    });
  if (it.reel)
    out.push({
      l: [
        [0, -0.04, 0.05],
        [0.08, -0.28, 0.1],
        [0.2, -0.42, 0.12]
      ],
      s: '#1d2b4f',
      sw: 2
    });
  if (it.multi)
    out.push({
      l: [
        [0, -0.03, 0.05],
        [0, -0.15, 0.06],
        [0, -0.21, 0.06]
      ],
      s: '#1d2b4f',
      sw: 2
    });
  return out;
}
const n3hit = it => (it.i != null ? `data-i="${it.i}"` : '');
function eqSvg(R, V, it, cls = '', ghost = false) {
  const T = EQ[it.t];
  const { P, dir, sc } = V;
  if (T.ceil) {
    const top = P(it.x, it.y, R.H),
      b = P(it.x, it.y, R.H - 0.35);
    const r = Math.max(5, 0.06 * sc);
    const bad = it.nodcl;
    const g = bad
      ? `<rect x="${b[0] - r * 0.9}" y="${b[1] - r * 0.3}" width="${r * 1.8}" height="${r * 0.9}" rx="2" fill="#fff" stroke="#1d2b4f" stroke-width="1.2"/><path d="M${b[0] - r * 0.6} ${b[1] + r * 0.6}l${r * 0.3} ${r * 0.9}M${b[0]} ${b[1] + r * 0.6}l0 ${r * 1.1}M${b[0] + r * 0.6} ${b[1] + r * 0.6}l${-r * 0.2} ${r}" stroke="#d32f2f" stroke-width="2"/>`
      : `<rect x="${b[0] - r * 0.55}" y="${b[1] - r * 0.35}" width="${r * 1.1}" height="${r * 0.6}" rx="2" fill="#eceff1" stroke="#1d2b4f" stroke-width="1.2"/><circle cx="${b[0]}" cy="${b[1] + r * 0.75}" r="${r * 0.72}" fill="#fff59d" stroke="#1d2b4f" stroke-width="1.3"/>`;
    return {
      d: b[2] + 0.02,
      s: `<g class="n3eq ${cls}" ${n3hit(it)}><path d="M${top[0]} ${top[1]}L${b[0]} ${b[1]}" stroke="#1d2b4f" stroke-width="1.6" stroke-dasharray="${ghost ? '4 3' : ''}"/>${g}<circle class="n3hitc" cx="${b[0]}" cy="${b[1] + r * 0.4}" r="${Math.max(16, r * 1.8)}"/></g>`,
      c: [b[0], b[1] + r * 0.4],
      top: [b[0], b[1] - r]
    };
  }
  const W = n3Walls(R)[it.w];
  const p = (du, dz, off) =>
    P(W.o[0] + (it.u + du) * W.e[0] + off * W.n[0], W.o[1] + (it.u + du) * W.e[1] + off * W.n[1], it.z + dz);
  const w = T.w,
    h = T.h,
    d = Math.max(0.012, T.d);
  let s = '';
  // boîtier (côtés visibles puis face avant)
  const front = T.round ? n3c(0, 0, w / 2, 18) : n3r(-w / 2, w / 2, -h / 2, h / 2);
  const bodyCol =
    it.t === 'seche'
      ? null
      : it.t === 'pext' && !it.ipbad
        ? '#90a4ae'
        : it.t === 'aext' && !it.ipbad
          ? '#546e7a'
          : it.t === 'borne'
            ? '#f1f8e9'
            : it.t === 'prenf'
              ? '#bbdefb'
              : it.t === 'rasoir'
                ? '#e3f2fd'
                : '#ffffff';
  if (bodyCol) {
    if (!T.round && d >= 0.02) {
      const sides = [
        [
          [0, 0, 1],
          [
            [-w / 2, h / 2],
            [w / 2, h / 2]
          ]
        ],
        [
          [0, 0, -1],
          [
            [-w / 2, -h / 2],
            [w / 2, -h / 2]
          ]
        ],
        [
          [W.e[0], W.e[1], 0],
          [
            [w / 2, -h / 2],
            [w / 2, h / 2]
          ]
        ],
        [
          [-W.e[0], -W.e[1], 0],
          [
            [-w / 2, -h / 2],
            [-w / 2, h / 2]
          ]
        ]
      ];
      for (const [n, [a, b]] of sides)
        if (n3dot(n, dir) > 0.001)
          s += n3poly(
            [p(a[0], a[1], 0), p(b[0], b[1], 0), p(b[0], b[1], d), p(a[0], a[1], d)],
            `fill="${n3shade(bodyCol, n3light(n) * 88)}" stroke="#1d2b4f" stroke-width="1"`
          );
    } else if (T.round)
      s += n3poly(
        front.map(([a, b]) => p(a, b, 0.004)),
        `fill="${n3shade(bodyCol, 80)}" stroke="#1d2b4f" stroke-width="1"`
      );
    s += n3poly(
      front.map(([a, b]) => p(a, b, d)),
      `fill="${bodyCol}" stroke="#1d2b4f" stroke-width="1.3" stroke-linejoin="round"`
    );
  }
  for (const q of n3Det(it.t, it))
    s += n3poly(
      q.p.map(([a, b]) => p(a, b, d + 0.003)),
      `fill="${q.f}" stroke="${q.s}" stroke-width="${q.sw}"`
    );
  if (it.multi) {
    s += n3poly(
      n3r(-0.2, 0.2, -0.27, -0.21).map(([a, b]) => p(a, b, 0.07)),
      'fill="#fff" stroke="#1d2b4f" stroke-width="1.2"'
    );
    for (const k of [-0.13, 0, 0.13])
      s += n3poly(
        n3c(k, -0.24, 0.018, 8).map(([a, b]) => p(a, b, 0.072)),
        'fill="#90a4ae" stroke="none"'
      );
  }
  if (it.reel) {
    s += n3poly(
      n3c(0.24, -0.5, 0.13, 18).map(([a, b]) => p(a, b, 0.14)),
      'fill="#ff7043" stroke="#1d2b4f" stroke-width="1.3"'
    );
    s += n3poly(
      n3c(0.24, -0.5, 0.045, 10).map(([a, b]) => p(a, b, 0.142)),
      'fill="#1d2b4f" stroke="none"'
    );
  }
  for (const c of n3Cables(it.t, it))
    s += `<path d="M${c.l
      .map(([a, b, o]) =>
        p(a, b, o)
          .slice(0, 2)
          .map(v => v.toFixed(1))
          .join(' ')
      )
      .join(
        'L'
      )}" fill="none" stroke="${c.s}" stroke-width="${c.sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cc = p(0, 0, d),
    tp = p(0, h / 2 + 0.02, d);
  const hr = Math.max(15, Math.max(w, h) * sc * 0.55);
  return {
    d: p(0, 0, Math.min(d, 0.1))[2],
    s: `<g class="n3eq ${cls}" ${n3hit(it)}>${s}<circle class="n3hitc" cx="${cc[0].toFixed(1)}" cy="${cc[1].toFixed(1)}" r="${hr.toFixed(1)}"/></g>`,
    c: cc,
    top: tp
  };
}
// petite vignette (palette) : l'équipement vu de face
function n3Icon(t, it = {}) {
  const T = EQ[t];
  if (T.ceil)
    return `<svg viewBox="-30 -30 60 60" class="n3ico"><path d="M0 -26V-6" stroke="#1d2b4f" stroke-width="2"/><rect x="-8" y="-8" width="16" height="8" rx="2" fill="#eceff1" stroke="#1d2b4f" stroke-width="1.5"/><circle cx="0" cy="9" r="11" fill="#fff59d" stroke="#1d2b4f" stroke-width="1.6"/></svg>`;
  const m = Math.max(T.w, T.h) * 1.25,
    k = 50 / m;
  const tr = pts => n3pts(pts.map(([a, b]) => [a * k, -b * k]));
  const front = T.round ? n3c(0, 0, T.w / 2, 18) : n3r(-T.w / 2, T.w / 2, -T.h / 2, T.h / 2);
  const bodyCol =
    t === 'seche'
      ? null
      : t === 'pext'
        ? '#90a4ae'
        : t === 'aext'
          ? '#546e7a'
          : t === 'borne'
            ? '#f1f8e9'
            : t === 'prenf'
              ? '#bbdefb'
              : t === 'rasoir'
                ? '#e3f2fd'
                : '#ffffff';
  let s = bodyCol
    ? `<polygon points="${tr(front)}" fill="${bodyCol}" stroke="#1d2b4f" stroke-width="1.6" stroke-linejoin="round"/>`
    : '';
  for (const q of n3Det(t, it))
    s += `<polygon points="${tr(q.p)}" fill="${q.f}" stroke="${q.s}" stroke-width="${q.sw}"/>`;
  return `<svg viewBox="-30 -30 60 60" class="n3ico">${s}</svg>`;
}

// ---------- la scène complète ----------
// o : { items, cls(it), vols, volCol(v), volOnly, prev, cote, zones, focus, extra(V) }
function n3Scene(R, V, o = {}) {
  const { P, dir, sc } = V;
  const walls = n3Walls(R);
  const dxy = [dir[0], dir[1]];
  const back = [],
    mid = [],
    front = [],
    ov = [];
  const visW = walls.map(W => n3dot(W.n, dxy) > 0.0005);
  // socle de maquette
  const T0 = -0.14;
  for (const [n, pts] of [
    [
      [0, -1, 0],
      [
        [0, 0],
        [R.W, 0]
      ]
    ],
    [
      [1, 0, 0],
      [
        [R.W, 0],
        [R.W, R.D]
      ]
    ],
    [
      [0, 1, 0],
      [
        [R.W, R.D],
        [0, R.D]
      ]
    ],
    [
      [-1, 0, 0],
      [
        [0, R.D],
        [0, 0]
      ]
    ]
  ])
    if (n3dot(n, dir) > 0)
      back.push(
        n3poly(
          [
            P(pts[0][0], pts[0][1], T0),
            P(pts[1][0], pts[1][1], T0),
            P(pts[1][0], pts[1][1], 0),
            P(pts[0][0], pts[0][1], 0)
          ],
          `fill="${n3shade('#8d9aa5', n3light(n) * 90)}" stroke="#1d2b4f" stroke-width="1.4"`
        )
      );
  // sol
  back.push(
    n3poly(
      [P(0, 0, 0), P(R.W, 0, 0), P(R.W, R.D, 0), P(0, R.D, 0)],
      `fill="${R.floor}" stroke="#1d2b4f" stroke-width="1.5"`
    )
  );
  const tile = R.ext ? 0.5 : 0.4;
  let tl = '';
  for (let x = tile; x < R.W - 0.01; x += tile)
    tl += `M${P(x, 0, 0).slice(0, 2)}L${P(x, R.D, 0).slice(0, 2)}`;
  for (let y = tile; y < R.D - 0.01; y += tile)
    tl += `M${P(0, y, 0).slice(0, 2)}L${P(R.W, y, 0).slice(0, 2)}`;
  back.push(`<path d="${tl}" stroke="#1d2b4f" stroke-opacity=".12" stroke-width=".8"/>`);
  // murs du fond (vus de l'intérieur) ; murs de devant coupés à 12 cm
  const furn = R.boxes.map(b => n3Furniture(R, V, b));
  const wdeco = furn.flatMap(f => f.wallDeco || []);
  walls.forEach((W, wi) => {
    const L = W.L;
    const q = (u, z, off = 0) => P(W.o[0] + u * W.e[0] + off * W.n[0], W.o[1] + u * W.e[1] + off * W.n[1], z);
    const dr = R.door && R.door[0] === wi ? R.door : null;
    if (visW[wi]) {
      let s = n3poly(
        [q(0, 0), q(L, 0), q(L, R.H), q(0, R.H)],
        `fill="${n3shade(R.wall, (0.92 + 0.08 * n3dot(W.n, [-0.6, 0.8])) * 100)}" stroke="#1d2b4f" stroke-width="1.5"`
      );
      // faïence
      if (R.wet) {
        let p = '';
        for (let z = 0.2; z <= 2.01; z += 0.2) p += `M${q(0, z).slice(0, 2)}L${q(L, z).slice(0, 2)}`;
        for (let u = 0.2; u < L; u += 0.2) p += `M${q(u, 0).slice(0, 2)}L${q(u, 2).slice(0, 2)}`;
        s += `<path d="${p}" stroke="#1d2b4f" stroke-opacity=".09" stroke-width=".8"/>`;
      }
      if (R.plan && wi === 0) {
        const [a, b] = R.plan;
        s += n3poly(
          [q(a, 0.9), q(b, 0.9), q(b, 1.5), q(a, 1.5)],
          'fill="#e0f2f1" stroke="#1d2b4f" stroke-opacity=".25" stroke-width="1"'
        );
        let p = '';
        for (let u = a + 0.15; u < b; u += 0.15) p += `M${q(u, 0.9).slice(0, 2)}L${q(u, 1.5).slice(0, 2)}`;
        for (let z = 1.05; z < 1.5; z += 0.15) p += `M${q(a, z).slice(0, 2)}L${q(b, z).slice(0, 2)}`;
        s += `<path d="${p}" stroke="#1d2b4f" stroke-opacity=".1" stroke-width=".7"/>`;
        // hotte au-dessus des plaques
        const [p0, p1] = R.plaque;
        s += n3poly(
          [
            q(p0 + 0.02, 1.95, 0.02),
            q(p1 - 0.02, 1.95, 0.02),
            q(p1 + 0.05, 1.78, 0.45),
            q(p0 - 0.05, 1.78, 0.45)
          ],
          'fill="#b0bec5" stroke="#1d2b4f" stroke-width="1.2"'
        );
        s += n3poly(
          [
            q(p0 + 0.12, 1.95, 0.02),
            q(p1 - 0.12, 1.95, 0.02),
            q(p1 - 0.12, 2.5, 0.02),
            q(p0 + 0.12, 2.5, 0.02)
          ],
          'fill="#cfd8dc" stroke="#1d2b4f" stroke-width="1.2"'
        );
      }
      // plinthe
      s += `<path d="M${q(0, 0.07).slice(0, 2)}L${q(L, 0.07).slice(0, 2)}" stroke="#1d2b4f" stroke-opacity=".25" stroke-width="1"/>`;
      for (const [ww, a, b, z0, z1] of wdeco)
        if (ww === wi)
          s += n3poly(
            [q(a, z0, 0.006), q(b, z0, 0.006), q(b, z1, 0.006), q(a, z1, 0.006)],
            'fill="#cfe8f5" stroke="#90a4ae" stroke-width="2"'
          );
      if (dr) {
        const [, a, b, kind] = dr,
          top = kind === 'garage' ? 2.0 : kind === 'baie' ? 2.15 : 2.05;
        if (kind === 'garage') {
          s += n3poly(
            [q(a, 0, 0.005), q(b, 0, 0.005), q(b, top, 0.005), q(a, top, 0.005)],
            'fill="#cfd8dc" stroke="#1d2b4f" stroke-width="1.4"'
          );
          let p = '';
          for (let z = 0.25; z < top; z += 0.25)
            p += `M${q(a, z, 0.006).slice(0, 2)}L${q(b, z, 0.006).slice(0, 2)}`;
          s += `<path d="${p}" stroke="#1d2b4f" stroke-opacity=".35" stroke-width="1"/>`;
        } else if (kind === 'baie') {
          s += n3poly(
            [q(a, 0, 0.005), q(b, 0, 0.005), q(b, top, 0.005), q(a, top, 0.005)],
            'fill="#455a64" stroke="#1d2b4f" stroke-width="1.4"'
          );
          const m = (a + b) / 2;
          for (const [u0, u1] of [
            [a + 0.05, m - 0.02],
            [m + 0.02, b - 0.05]
          ])
            s += n3poly(
              [q(u0, 0.05, 0.008), q(u1, 0.05, 0.008), q(u1, top - 0.05, 0.008), q(u0, top - 0.05, 0.008)],
              'fill="#b3e5fc" fill-opacity=".9" stroke="none"'
            );
        } else {
          s += n3poly(
            [q(a, 0, 0.005), q(b, 0, 0.005), q(b, top, 0.005), q(a, top, 0.005)],
            'fill="#c8a27c" stroke="#1d2b4f" stroke-width="1.4"'
          );
          s += n3poly(
            [
              q(a + 0.08, 0.1, 0.008),
              q(b - 0.08, 0.1, 0.008),
              q(b - 0.08, 0.95, 0.008),
              q(a + 0.08, 0.95, 0.008)
            ],
            'fill="none" stroke="#1d2b4f" stroke-opacity=".3" stroke-width="1"'
          );
          s += n3poly(
            [
              q(a + 0.08, 1.1, 0.008),
              q(b - 0.08, 1.1, 0.008),
              q(b - 0.08, top - 0.1, 0.008),
              q(a + 0.08, top - 0.1, 0.008)
            ],
            'fill="none" stroke="#1d2b4f" stroke-opacity=".3" stroke-width="1"'
          );
          const hd = q(b - 0.1, 1.02, 0.03);
          s += `<circle cx="${hd[0]}" cy="${hd[1]}" r="${Math.max(2, 0.025 * sc)}" fill="#ffca28" stroke="#1d2b4f"/>`;
        }
      }
      // épaisseur du mur (chant supérieur)
      s += n3poly(
        [q(0, R.H, 0), q(L, R.H, 0), q(L + 0.12, R.H, -0.12), q(-0.12, R.H, -0.12)],
        'fill="#b8a994" stroke="#1d2b4f" stroke-width="1.2"'
      );
      back.push(s);
    } else {
      // mur coupé (au premier plan), avec l'ouverture de la porte
      const hc = 0.12;
      const segs = dr
        ? [
            [-0.12, dr[1]],
            [dr[2], L + 0.12]
          ]
        : [[-0.12, L + 0.12]];
      let s = '';
      for (const [a, b] of segs) {
        const aa = Math.max(-0.12, a),
          bb = Math.min(L + 0.12, b);
        s += n3poly(
          [q(aa, 0, -0.12), q(bb, 0, -0.12), q(bb, hc, -0.12), q(aa, hc, -0.12)],
          'fill="#9e8f7c" stroke="#1d2b4f" stroke-width="1.2"'
        );
        s += n3poly(
          [q(Math.max(0, aa), hc, 0), q(Math.min(L, bb), hc, 0), q(bb, hc, -0.12), q(aa, hc, -0.12)],
          'fill="#b8a994" stroke="#1d2b4f" stroke-width="1.2"'
        );
      }
      front.push({ d: q(L / 2, hc / 2, -0.06)[2], s, last: 1 });
    }
  });
  // zones d'aide (coach) peintes sur les murs
  if (o.zones)
    for (const z of o.zones) {
      if (!visW[z.w]) continue;
      const W = walls[z.w];
      const q = (u, zz) => P(W.o[0] + u * W.e[0] + 0.004 * W.n[0], W.o[1] + u * W.e[1] + 0.004 * W.n[1], zz);
      back.push(
        n3poly(
          [q(z.u0, z.z0), q(z.u1, z.z0), q(z.u1, z.z1), q(z.u0, z.z1)],
          `fill="${z.ok ? '#2e9d3a' : '#d32f2f'}" fill-opacity="${z.ok ? 0.22 : 0.2}" stroke="${z.ok ? '#2e9d3a' : '#d32f2f'}" stroke-width="1.2" stroke-dasharray="5 4"`
        )
      );
    }
  // volumes : faces arrière avant le contenu, faces avant par-dessus
  const volLab = [];
  if (o.vols && R.wet) {
    const [x0, y0, x1, y1, rim] = R.wet,
      cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const VB = [
      ['V2', cl(x0 - 0.6, 0, R.W), cl(y0 - 0.6, 0, R.D), cl(x1 + 0.6, 0, R.W), cl(y1 + 0.6, 0, R.D), 0, VH],
      ['V1', x0, y0, x1, y1, rim, VH],
      ['V0', x0 + 0.03, y0 + 0.03, x1 - 0.03, y1 - 0.03, 0.02, rim]
    ];
    for (const [k, a, b, c, d, z0, z1] of VB) {
      if (o.volOnly && !o.volOnly[k]) continue;
      const col = (o.volCol && o.volCol(k)) || VCOL[k];
      const F = [
        [
          [0, 0, 1],
          [
            [a, b, z1],
            [c, b, z1],
            [c, d, z1],
            [a, d, z1]
          ]
        ],
        [
          [0, 0, -1],
          [
            [a, b, z0],
            [c, b, z0],
            [c, d, z0],
            [a, d, z0]
          ]
        ],
        [
          [0, -1, 0],
          [
            [a, b, z0],
            [c, b, z0],
            [c, b, z1],
            [a, b, z1]
          ]
        ],
        [
          [0, 1, 0],
          [
            [a, d, z0],
            [c, d, z0],
            [c, d, z1],
            [a, d, z1]
          ]
        ],
        [
          [-1, 0, 0],
          [
            [a, b, z0],
            [a, d, z0],
            [a, d, z1],
            [a, b, z1]
          ]
        ],
        [
          [1, 0, 0],
          [
            [c, b, z0],
            [c, d, z0],
            [c, d, z1],
            [c, b, z1]
          ]
        ]
      ];
      for (const [n, pts] of F) {
        const fr2 = n3dot(n, dir) > 0;
        const svg = n3poly(
          pts.map(p => P(...p)),
          `fill="${col}" fill-opacity="${n[2] === 1 ? 0.2 : 0.1}" stroke="${col}" stroke-width="1.4" stroke-dasharray="${fr2 ? '' : '5 4'}" stroke-opacity=".85"`
        );
        (fr2 ? ov : back).push(svg);
      }
      const lp = P((a + c) / 2, (b + d) / 2, k === 'V0' ? z1 : z1);
      volLab.push({
        k,
        x: k === 'V2' ? P(c - 0.18, d - 0.18, z1)[0] : lp[0],
        y: k === 'V2' ? P(c - 0.18, d - 0.18, z1)[1] : lp[1],
        col
      });
    }
  }
  // meubles + équipements triés par profondeur
  for (const f of furn) mid.push({ d: f.d, s: f.s });
  const anchors = {};
  for (const it of o.items || []) {
    if (!EQ[it.t].ceil && !visW[it.w]) continue;
    const e = eqSvg(R, V, it, o.cls ? o.cls(it) : '');
    mid.push({ d: e.d, s: e.s });
    anchors[it.i] = e;
  }
  if (o.prev) {
    const e = eqSvg(R, V, { ...o.prev, i: null }, 'n3ghost ' + (o.prev.cls || ''), true);
    mid.push({ d: e.d + 0.5, s: e.s });
    anchors.prev = e;
  }
  mid.sort((a, b) => a.d - b.d);
  front.sort((a, b) => a.d - b.d);
  let s = back.join('') + mid.map(m => m.s).join('') + ov.join('') + front.map(f => f.s).join('');
  if (o.extra) s += o.extra(V, anchors);
  return { svg: s, anchors, volLab, visW };
}

// ---------- règles : où peut-on poser, et est-ce conforme ? ----------
const N3PR = ['prise', 'hotte', 'pint', 'pext', 'prenf'];
const n3in = (v, a, b) => v >= a - 1e-6 && v <= b + 1e-6;
// emplacement physiquement possible ? (renvoie null ou la raison)
function n3Blocked(R, it, items) {
  const T = EQ[it.t];
  if (T.ceil) {
    if (!n3in(it.x, 0.25, R.W - 0.25) || !n3in(it.y, 0.25, R.D - 0.25))
      return 'Trop près du mur pour un point lumineux au plafond.';
    if (items.some(o => o !== it && EQ[o.t].ceil && Math.hypot(o.x - it.x, o.y - it.y) < 0.4))
      return 'Il y a déjà un point lumineux ici.';
    return null;
  }
  const L = wallLen(R, it.w),
    w = T.w,
    h = T.h;
  if (it.u - w / 2 < 0.02 || it.u + w / 2 > L - 0.02 || it.z - h / 2 < 0 || it.z + h / 2 > R.H - 0.02)
    return 'Ça dépasse du mur.';
  const dr = R.door;
  if (dr && dr[0] === it.w) {
    const top = dr[3] === 'garage' ? 2.0 : dr[3] === 'baie' ? 2.15 : 2.05;
    if (it.u + w / 2 > dr[1] - 0.04 && it.u - w / 2 < dr[2] + 0.04 && it.z - h / 2 < top + 0.03)
      return dr[3] === 'garage'
        ? 'C’est la porte du garage !'
        : dr[3] === 'baie'
          ? 'C’est la baie vitrée !'
          : 'C’est la porte !';
  }
  for (const du of [-w / 2, 0, w / 2]) {
    const [x, y] = wallPt(R, it.w, it.u + du, 0, 0.12);
    for (const b of R.boxes)
      if (
        x >= b[0] - 0.03 &&
        x <= b[2] + 0.03 &&
        y >= b[1] - 0.03 &&
        y <= b[3] + 0.03 &&
        it.z - h / 2 < b[5] + 0.02
      )
        return 'Derrière le meuble : ce ne serait ni visible ni accessible.';
  }
  if (
    R.plan &&
    it.w === 0 &&
    it.u + w / 2 > R.plaque[0] - 0.05 &&
    it.u - w / 2 < R.plaque[1] + 0.05 &&
    it.z - h / 2 < 2.5 &&
    it.z + h / 2 > 1.78 &&
    it.t !== 'hotte'
  )
    return 'C’est la place de la hotte.';
  for (const o of items) {
    if (o === it || EQ[o.t].ceil || o.w !== it.w) continue;
    const T2 = EQ[o.t];
    if (Math.abs(o.u - it.u) < (w + T2.w) / 2 + 0.02 && Math.abs(o.z - it.z) < (h + T2.h) / 2 + 0.02)
      return 'Trop près d’un autre équipement.';
  }
  return null;
}
// verdict d'un équipement posé : { lv: 'ok' | 'tip' | 'ko', msgs: [{ lv, why }] }
function n3Check(R, it, items = [], role = null) {
  const T = EQ[it.t],
    msgs = [];
  const ko = why => msgs.push({ lv: 'ko', why });
  const tip = why => msgs.push({ lv: 'tip', why });
  const p = eqPos(R, it),
    v = R.wet ? volOf(R, p) : null;
  if (it.t === 'pint')
    ko(
      'Prise d’intérieur IP20 à l’extérieur : il faut au moins IP44 (prise à clapet), car la pluie et les projections d’eau atteignent la façade.'
    );
  if (it.t === 'aint')
    ko(
      'Luminaire d’intérieur IP20 à l’extérieur : il faut au moins IP44 (protégé contre les projections d’eau).'
    );
  if (R.wet && BATH[it.t] && !BATH[it.t].includes(v)) ko(`${T.n} en ${VNAME[v]} : ${BATHWHY[it.t]}`);
  if (!T.ceil) {
    if (N3PR.includes(it.t) && it.z < 0.05 - 1e-6)
      ko('L’axe d’une prise 16 A doit être à 5 cm au moins du sol.');
    if (it.t === 'inter' && (it.z < 0.9 - 1e-6 || it.z > 1.3 + 1e-6))
      ko(
        `Interrupteur à ${n3m(it.z)} m : dans un logement neuf, les commandes se posent entre 0,90 m et 1,30 m du sol (accessibilité).`
      );
    if (it.t === 'hotte' && it.z < 1.8 - 1e-6)
      ko(`Prise de hotte à ${n3m(it.z)} m : elle se pose à 1,80 m du sol au minimum.`);
    if (R.plan && it.w === 0 && ['prise', 'pint'].includes(it.t) && it.z > 0.9 && it.z < 1.8) {
      if (n3in(it.u, R.evier[0] - 0.05, R.evier[1] + 0.05))
        ko('Prise au-dessus de l’évier : interdit (projections d’eau).');
      else if (n3in(it.u, R.plaque[0] - 0.05, R.plaque[1] + 0.05))
        ko(
          'Prise au-dessus des plaques de cuisson : interdit (chaleur, graisses, câbles qui pendent sur le feu).'
        );
    }
  }
  if (
    role &&
    role.rule === 'pt' &&
    !(it.w === 0 && n3in(it.u, R.plan[0] + 0.06, R.plan[1] - 0.06) && n3in(it.z, 0.95, 1.5))
  )
    ko(
      'Une prise « plan de travail » se pose au-dessus du plan de travail (entre 0,95 et 1,50 m), là où on branche le petit électroménager.'
    );
  if (
    role &&
    role.rule === 'hotte' &&
    !T.ceil &&
    !(it.w === 0 && n3in(it.u, R.plaque[0] - 0.1, R.plaque[1] + 0.1))
  )
    ko('La prise de hotte se pose au-dessus des plaques, là où sera la hotte.');
  if (role && role.rule === 'wetlight') {
    const [x0, y0, x1, y1, rim] = R.wet;
    if (!(n3in(p.x, x0, x1) && n3in(p.y, y0, y1) && p.z > rim))
      ko(
        'Ce luminaire doit éclairer la baignoire ou la douche : il se pose juste au-dessus, donc dans le volume 1.'
      );
  }
  if (role && role.rule === 've' && it.t === 'prise')
    ko(
      'Une prise standard du circuit des prises ne doit pas servir à recharger une voiture : des heures à fort courant, ça chauffe. Il faut une prise renforcée sur circuit dédié, ou une borne.'
    );
  // bonnes pratiques (sans pénalité)
  if (it.t === 'inter' && R.door && !R.ext && !msgs.some(m => m.lv === 'ko')) {
    const [dw, a, b] = R.door;
    const e1 = wallPt(R, dw, a, 0),
      e2 = wallPt(R, dw, b, 0);
    const dd = Math.min(Math.hypot(p.x - e1[0], p.y - e1[1]), Math.hypot(p.x - e2[0], p.y - e2[1]));
    if (dd > 0.75)
      tip(
        'Bonne pratique : l’interrupteur se pose près de la porte, côté poignée, pour allumer en entrant dans la pièce.'
      );
  }
  if (it.t === 'rj' && !R.wet) {
    const near = items.some(
      o => N3PR.includes(o.t) && !EQ[o.t].ceil && o.w === it.w && Math.abs(o.u - it.u) < 0.75
    );
    if (!near)
      tip(
        'Bonne pratique : prévois des prises de courant juste à côté de la prise RJ45, pour la box, la TV ou l’ordinateur.'
      );
  }
  const lv = msgs.some(m => m.lv === 'ko') ? 'ko' : msgs.length ? 'tip' : 'ok';
  return { lv, msgs, v };
}
// zones d'aide pour un type d'équipement (coach) : bandes vertes / rouges sur les murs
function n3Zones(R, t, role) {
  const Z = [],
    T = EQ[t];
  if (T.ceil) return Z;
  for (let w = 0; w < 4; w++) {
    const L = wallLen(R, w);
    if (t === 'inter') Z.push({ w, u0: 0, u1: L, z0: 0.9, z1: 1.3, ok: 1 });
    if (t === 'hotte' && w === 0 && R.plaque)
      Z.push({ w, u0: R.plaque[0] - 0.1, u1: R.plaque[1] + 0.1, z0: 1.8, z1: 2.45, ok: 1 });
  }
  if (R.plan && ['prise', 'pint'].includes(t)) {
    if (role && role.rule === 'pt') Z.push({ w: 0, u0: R.plan[0], u1: R.plan[1], z0: 0.95, z1: 1.5, ok: 1 });
    for (const [a, b] of [R.evier, R.plaque])
      Z.push({ w: 0, u0: a - 0.05, u1: b + 0.05, z0: 0.9, z1: 1.8, ok: 0 });
  }
  return Z;
}

// ---------- la scène interactive (caméra, souris, doigts) ----------
function n3Stage(host, R, o = {}) {
  const VW = 800;
  host.innerHTML = `<div class="n3stage${o.small ? ' sm' : ''}">
 <svg class="n3svg" viewBox="0 0 800 520" aria-label="Pièce en 3D : glisse pour la faire tourner">
  <defs><radialGradient id="n3spot" gradientUnits="userSpaceOnUse" cx="400" cy="260" r="120"><stop offset="0" stop-color="#0d1b2a" stop-opacity="0"/><stop offset=".55" stop-color="#0d1b2a" stop-opacity="0"/><stop offset="1" stop-color="#0d1b2a" stop-opacity=".42"/></radialGradient>
  <radialGradient id="n3shadow"><stop offset="0" stop-color="#1d2b4f" stop-opacity=".22"/><stop offset="1" stop-color="#1d2b4f" stop-opacity="0"/></radialGradient></defs>
  <rect class="n3bg" x="-2000" y="-2000" width="5000" height="5000" fill="transparent"/><g class="n3g"></g></svg>
 <div class="n3ov"></div>
 ${
   o.small
     ? ''
     : `<div class="n3ctl">
  <button data-c="l" title="Tourner à gauche" aria-label="Tourner à gauche">${ic('n3ccw')}</button>
  <button data-c="r" title="Tourner à droite" aria-label="Tourner à droite">${ic('rotate')}</button>
  <button data-c="top" title="Vue de dessus" aria-label="Vue de dessus">${ic('n3top')}</button>
  <button data-c="zi" title="Zoomer" aria-label="Zoomer">${ic('n3zin')}</button>
  <button data-c="zo" title="Dézoomer" aria-label="Dézoomer">${ic('n3zout')}</button>
  <button data-c="home" title="Recentrer" aria-label="Recentrer">${ic('n3home')}</button>
  ${o.tools || ''}</div>
 <div class="n3tip" aria-hidden="true">${ic('n3hand')} Glisse pour tourner · molette ou pince pour zoomer</div>`
 }
</div>`;
  const stage = $('.n3stage', host),
    svg = $('.n3svg', host),
    g = $('.n3g', host),
    ov = $('.n3ov', host);
  const homeCam = {
    yaw: o.yaw ?? 0.62,
    pitch: o.pitch ?? 0.6,
    zoom: o.zoom ?? 1,
    tx: R.W / 2,
    ty: R.D / 2,
    tz: R.H * 0.36
  };
  const st = {
    R,
    cam: { ...homeCam },
    VH: 520,
    tw: null,
    vy: 0,
    auto: !!o.auto,
    focus: null,
    raf: 0,
    dirty: true,
    V: null,
    anchors: {},
    items: [],
    cls: null,
    pin: null,
    overlay: null,
    vols: false,
    volOnly: null,
    volCol: null,
    prev: null,
    zones: null,
    label: null,
    extra: null,
    busy: false
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fit = () => {
    const r = svg.getBoundingClientRect();
    if (r.width > 10 && r.height > 10) {
      const vh = Math.round((VW * r.height) / r.width);
      if (vh !== st.VH) {
        st.VH = vh;
        svg.setAttribute('viewBox', `0 0 ${VW} ${vh}`);
        st.dirty = true;
      }
    }
  };
  const draw = now => {
    st.dirty = false;
    const V = (st.V = n3View(R, st.cam, VW, st.VH));
    const sc = n3Scene(R, V, {
      items: st.items,
      cls: st.cls,
      vols: st.vols,
      volOnly: st.volOnly,
      volCol: st.volCol,
      prev: st.prev,
      zones: st.zones,
      extra: st.extra
    });
    st.anchors = sc.anchors;
    // ombre portée de la maquette
    const c0 = V.P(R.W / 2, R.D / 2, -0.15);
    let s =
      `<ellipse cx="${c0[0]}" cy="${c0[1] + 0.25 * V.sc}" rx="${0.75 * Math.hypot(R.W, R.D) * V.sc}" ry="${0.32 * Math.hypot(R.W, R.D) * V.sc * Math.max(0.35, Math.sin(st.cam.pitch))}" fill="url(#n3shadow)"/>` +
      sc.svg;
    let html = '';
    // mise en valeur d'un endroit
    const f = st.focus,
      fa = f && (f.i === 'prev' ? sc.anchors.prev : sc.anchors[f.i]);
    if (fa) {
      const k = Math.min(1, (now - f.t0) / 600);
      const rr = Math.max(40, 0.45 * V.sc);
      const sp = $('#n3spot', svg);
      sp.setAttribute('cx', fa.c[0]);
      sp.setAttribute('cy', fa.c[1]);
      sp.setAttribute('r', rr * 3.2);
      s += `<rect x="-10" y="-10" width="${VW + 20}" height="${st.VH + 20}" fill="url(#n3spot)" opacity="${k}" pointer-events="none"/>`;
      const col = f.col || '#ff6f00';
      const ph = ((now - f.t0) % 1300) / 1300;
      for (const d of [0, 0.5]) {
        const q = (ph + d) % 1;
        s += `<circle cx="${fa.c[0]}" cy="${fa.c[1]}" r="${(18 + q * rr).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${(4 * (1 - q) + 1).toFixed(1)}" opacity="${(1 - q).toFixed(2)}" pointer-events="none"/>`;
      }
      s += `<circle cx="${fa.c[0]}" cy="${fa.c[1]}" r="17" fill="none" stroke="${col}" stroke-width="3.5" pointer-events="none"/>`;
      if (f.txt)
        html += `<div class="n3call ${f.cls || ''}" style="left:${(fa.c[0] / VW) * 100}%;top:${(fa.c[1] / st.VH) * 100}%">${f.txt}</div>`;
    }
    g.innerHTML = s;
    // étiquettes HTML (pastilles numérotées, volumes, cotes)
    const pc = (x, y) => `left:${((x / VW) * 100).toFixed(2)}%;top:${((y / st.VH) * 100).toFixed(2)}%`;
    if (st.vols && !fa)
      for (const l of sc.volLab)
        html += `<span class="n3vl" style="${pc(l.x, l.y)};--vc:${l.col}">${l.k === 'V0' ? 'Vol. 0' : l.k === 'V1' ? 'Vol. 1' : 'Vol. 2'}</span>`;
    if (st.pin)
      for (const it of st.items) {
        const a = sc.anchors[it.i];
        if (!a) continue;
        const p = st.pin(it);
        if (p)
          html += `<button class="n3pin ${p.cls || ''}" data-pin="${it.i}" style="${pc(a.top[0], a.top[1])}" aria-label="${esc(p.aria || '')}">${p.txt}</button>`;
      }
    if (st.label && sc.anchors.prev) {
      const a = sc.anchors.prev;
      html += `<div class="n3lab ${st.label.cls || ''}" style="${pc(a.top[0], a.top[1])}">${st.label.html}</div>`;
    }
    if (st.overlay) html += st.overlay(V, sc.anchors) || '';
    ov.innerHTML = html;
    if (o.onDraw) o.onDraw(V, sc);
  };
  const frame = now => {
    st.raf = 0;
    if (!svg.isConnected) return;
    let anim = false;
    if (st.tw) {
      const k = clamp((now - st.tw.t0) / st.tw.dur, 0, 1),
        e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      for (const key in st.tw.to) st.cam[key] = st.tw.from[key] + (st.tw.to[key] - st.tw.from[key]) * e;
      if (k >= 1) {
        const done = st.tw.done;
        st.tw = null;
        if (done) done();
      } else anim = true;
      st.dirty = true;
    }
    if (Math.abs(st.vy) > 0.0005 && !down) {
      st.cam.yaw += st.vy;
      st.vy *= 0.9;
      anim = st.dirty = true;
    }
    if (st.auto) {
      st.cam.yaw += 0.0045;
      anim = st.dirty = true;
    }
    if (st.focus && now - st.focus.t0 < (st.focus.dur || 4000)) anim = st.dirty = true;
    if (st.dirty) draw(now);
    if (anim) st.raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    st.dirty = true;
    if (!st.raf) st.raf = requestAnimationFrame(frame);
  };
  // caméra vers une cible
  const tween = (to, dur = 700, done) => {
    if (to.yaw != null) {
      let d = to.yaw - st.cam.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      to = { ...to, yaw: st.cam.yaw + d };
    }
    st.vy = 0;
    if (reduce) dur = 1;
    st.tw = { from: { ...st.cam }, to, t0: performance.now(), dur, done };
    kick();
  };
  const camFor = it => {
    if (EQ[it.t].ceil) return { pitch: 0.95, zoom: 1.5, tx: it.x, ty: it.y, tz: R.H - 0.35 };
    const W = n3Walls(R)[it.w];
    const p = eqPos(R, it);
    return {
      yaw: Math.atan2(W.n[0], W.n[1]) + 0.36 * (it.u > W.L / 2 ? 1 : -1),
      pitch: 0.38,
      zoom: 1.75,
      tx: p.x + W.n[0] * 0.2,
      ty: p.y + W.n[1] * 0.2,
      tz: p.z
    };
  };
  // lancer de rayon : point du mur (ou du sol) sous le pointeur
  const toV = (cx, cy) => {
    const r = svg.getBoundingClientRect();
    return [((cx - r.left) / r.width) * VW, ((cy - r.top) / r.height) * st.VH];
  };
  const hitAt = (cx, cy, want = 'wall') => {
    const V = st.V || n3View(R, st.cam, VW, st.VH);
    const [X, Y] = toV(cx, cy);
    const { mx, my, cam } = V;
    const solve = (o3, e1, e2) => {
      const ox = n3dot(mx, [o3[0] - cam.tx, o3[1] - cam.ty, o3[2] - cam.tz]) + VW / 2;
      const oy = n3dot(my, [o3[0] - cam.tx, o3[1] - cam.ty, o3[2] - cam.tz]) + st.VH / 2;
      const a = n3dot(mx, e1),
        b = n3dot(mx, e2),
        c = n3dot(my, e1),
        d = n3dot(my, e2);
      const det = a * d - b * c;
      if (Math.abs(det) < 1e-3) return null;
      const rx = X - ox,
        ry = Y - oy;
      return [(rx * d - b * ry) / det, (a * ry - c * rx) / det];
    };
    if (want === 'floor') {
      const s = solve([0, 0, 0], [1, 0, 0], [0, 1, 0]);
      if (!s) return null;
      const [x, y] = s;
      return x >= 0 && x <= R.W && y >= 0 && y <= R.D ? { floor: 1, x, y } : null;
    }
    const dxy = [V.dir[0], V.dir[1]];
    let best = null;
    n3Walls(R).forEach((W, w) => {
      if (n3dot(W.n, dxy) <= 0.0005) return;
      const s = solve([W.o[0], W.o[1], 0], [W.e[0], W.e[1], 0], [0, 0, 1]);
      if (!s) return;
      const [u, z] = s;
      if (u >= -0.05 && u <= W.L + 0.05 && z >= -0.05 && z <= R.H + 0.05) {
        const dep = V.P(...wallPt(R, w, u, z))[2];
        if (!best || dep > best.dep) best = { w, u, z, dep };
      }
    });
    if (best) return best;
    if (want === 'any') return hitAt(cx, cy, 'floor');
    return null;
  };
  // ---------- souris et doigts ----------
  // Le geste est suivi sur toute la fenêtre : il continue même si la pièce se redessine sous le
  // pointeur ou si le pointeur sort du cadre, et quel que soit le navigateur.
  const ptrs = new Map();
  let down = null,
    pinch = null,
    lastT = 0;
  const endAll = () => {
    removeEventListener('pointermove', move, true);
    removeEventListener('pointerup', up, true);
    removeEventListener('pointercancel', up, true);
  };
  const move = e => {
    if (!ptrs.has(e.pointerId)) return;
    if (e.pointerType === 'mouse' && e.buttons === 0) return up(e);
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      st.cam.zoom = clamp(
        (pinch.z0 * Math.hypot(a[0] - b[0], a[1] - b[1])) / Math.max(20, pinch.d0),
        0.6,
        3.2
      );
      kick();
      return;
    }
    if (!down || down.id !== e.pointerId) return;
    if (e.cancelable) e.preventDefault();
    const dx = e.clientX - down.lx,
      dy = e.clientY - down.ly;
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) {
      down.moved = true;
      if (down.i != null && o.onItemDrag && o.onItemDrag(down.i, e)) {
        ptrs.delete(e.pointerId);
        down = null;
        if (!ptrs.size) endAll();
        return;
      }
    }
    if (down.moved) {
      const k = 1 / Math.max(0.6, svg.getBoundingClientRect().width / 700);
      const dyaw = -dx * 0.009 * k;
      st.cam.yaw += dyaw;
      st.cam.pitch = clamp(st.cam.pitch + dy * 0.007 * k, 0.1, 1.48);
      const now = performance.now(),
        dt = Math.max(8, now - lastT);
      lastT = now;
      st.vy = clamp((dyaw * 16) / dt, -0.05, 0.05);
      kick();
    }
    down.lx = e.clientX;
    down.ly = e.clientY;
  };
  const up = e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch = null;
    if (!ptrs.size) endAll();
    if (!down || down.id !== e.pointerId) return;
    const d = down;
    down = null;
    if (!d.moved) {
      st.vy = 0;
      if (e.type === 'pointercancel') return;
      if (d.i != null && o.onTapItem) o.onTapItem(d.i, e);
      else if (o.onTapBg) o.onTapBg(e);
    } else {
      if (performance.now() - lastT > 90) st.vy = 0;
      kick();
    }
  };
  svg.addEventListener('pointerdown', e => {
    if ((e.pointerType === 'mouse' && e.button !== 0) || st.busy) return;
    stage.classList.add('touched');
    // pas de sélection de texte ni de glisser natif du navigateur
    if (e.pointerType !== 'touch' && e.cancelable) e.preventDefault();
    try {
      svg.setPointerCapture(e.pointerId);
    } catch (er) {}
    const gi = e.target.closest && e.target.closest('[data-i]');
    if (o.onPress && !ptrs.size && o.onPress(e, gi)) return;
    if (!ptrs.size) {
      addEventListener('pointermove', move, true);
      addEventListener('pointerup', up, true);
      addEventListener('pointercancel', up, true);
    }
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    st.auto = false;
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      pinch = { d0: Math.hypot(a[0] - b[0], a[1] - b[1]), z0: st.cam.zoom };
      down = null;
      return;
    }
    down = {
      x: e.clientX,
      y: e.clientY,
      lx: e.clientX,
      ly: e.clientY,
      i: gi ? +gi.dataset.i : null,
      moved: false,
      id: e.pointerId
    };
    lastT = performance.now();
    st.tw = null;
    st.vy = 0;
  });
  svg.addEventListener('dragstart', e => e.preventDefault());
  svg.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      st.auto = false;
      st.cam.zoom = clamp(st.cam.zoom * Math.exp(-e.deltaY * 0.0013), 0.6, 3.2);
      kick();
    },
    { passive: false }
  );
  ov.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-pin]');
    if (b && o.onTapItem) {
      e.stopPropagation();
      e.preventDefault();
      o.onTapItem(+b.dataset.pin, e);
    }
  });
  stage.addEventListener('click', e => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    const c = b.dataset.c;
    st.auto = false;
    if (c === 'l') tween({ yaw: st.cam.yaw + Math.PI / 2 }, 600);
    if (c === 'r') tween({ yaw: st.cam.yaw - Math.PI / 2 }, 600);
    if (c === 'top') tween(st.cam.pitch > 1.2 ? { pitch: homeCam.pitch } : { pitch: 1.47 }, 600);
    if (c === 'zi') tween({ zoom: clamp(st.cam.zoom * 1.3, 0.6, 3.2) }, 300);
    if (c === 'zo') tween({ zoom: clamp(st.cam.zoom / 1.3, 0.6, 3.2) }, 300);
    if (c === 'home') tween({ ...homeCam }, 600);
    if (o.onTool) o.onTool(c, b);
  });
  if (!o.small)
    stage.addEventListener('keydown', e => {
      if (e.target !== svg) return;
      const m = {
        ArrowLeft: () => tween({ yaw: st.cam.yaw + 0.5 }, 250),
        ArrowRight: () => tween({ yaw: st.cam.yaw - 0.5 }, 250),
        ArrowUp: () => tween({ pitch: clamp(st.cam.pitch + 0.2, 0.1, 1.48) }, 250),
        ArrowDown: () => tween({ pitch: clamp(st.cam.pitch - 0.2, 0.1, 1.48) }, 250)
      }[e.key];
      if (m) {
        e.preventDefault();
        m();
      }
    });
  svg.setAttribute('tabindex', o.small ? '-1' : '0');
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => (fit(), kick())) : null;
  if (ro) ro.observe(svg);
  else addEventListener('resize', () => (fit(), kick()));
  fit();
  const api = {
    st,
    kick,
    tween,
    hitAt,
    camFor,
    toV,
    stage,
    svg,
    set(p) {
      Object.assign(st, p);
      kick();
      return api;
    },
    flyTo(it, dur = 800, done) {
      tween(camFor(it), dur, done);
    },
    focus(i, f = {}) {
      st.focus = i == null ? null : { i, t0: performance.now(), ...f };
      kick();
    },
    home(dur = 700) {
      tween({ ...homeCam }, dur);
    },
    inside(cx, cy) {
      const r = svg.getBoundingClientRect();
      return cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
    }
  };
  kick();
  return api;
}

// ---------- fiches et explications ----------
function n3Chips(R, it, showVol) {
  const T = EQ[it.t],
    c = [T.info];
  if (!T.ceil) c.push(`axe à ${n3m(it.z)} m du sol`);
  if (it.noterre) c.push('SANS borne de terre');
  if (it.ipbad) c.push('IP20 (matériel d’intérieur)');
  else if (it.t === 'pext' || it.t === 'aext') c.push('IP44');
  if (it.nodcl) c.push('fils raccordés dans un domino, sans DCL');
  if (it.multi) c.push('le four est branché dessus avec une multiprise');
  if (it.t === 'borne')
    c.push(
      it.share ? 'raccordée sur le circuit des prises du garage' : 'circuit dédié 32 A / 6 mm²',
      it.idac
        ? 'différentiel 30 mA de type AC'
        : 'différentiel 30 mA type A (détection 6 mA DC dans la borne)'
    );
  if (it.reel) c.push('la voiture se recharge avec un enrouleur branché dessus');
  if (it.above) c.push(it.above === 'evier' ? 'juste au-dessus de l’évier' : 'juste au-dessus des plaques');
  if (showVol && R.wet) c.push(VNAME[volOf(R, eqPos(R, it))]);
  return c;
}
function n3OkWhy(R, it) {
  const T = EQ[it.t],
    v = R.wet ? volOf(R, eqPos(R, it)) : null;
  if (R.wet && BATH[it.t]) return `${T.n} en ${VNAME[v]} : c’est autorisé. ${BATHWHY[it.t]}`;
  if (T.ceil) return 'Point lumineux équipé de son DCL (boîte + douille normalisée) : conforme.';
  if (it.t === 'inter') return `Interrupteur à ${n3m(it.z)} m, entre 0,90 m et 1,30 m : conforme.`;
  if (it.t === 'hotte')
    return `Prise de hotte à ${n3m(it.z)} m (1,80 m minimum) au-dessus des plaques : conforme.`;
  if (it.t === 'pext') return 'Prise à clapet IP44 avec terre : bien adaptée à l’extérieur.';
  if (it.t === 'aext') return 'Luminaire IP44 : protégé contre les projections d’eau, conforme dehors.';
  if (it.t === 'borne')
    return 'Borne sur son circuit dédié avec un différentiel type A (la borne détecte le courant continu) : conforme.';
  if (it.t === 'prenf')
    return 'Prise renforcée sur circuit dédié 2,5 mm² / 20 A : c’est la solution prévue pour recharger.';
  if (it.t === 'rj') return 'Prise de communication : rien à redire.';
  if (N3PR.includes(it.t))
    return `Prise avec borne de terre, axe à ${n3m(it.z)} m (5 cm minimum), à un endroit autorisé : conforme.`;
  return 'Rien à redire : conforme.';
}

// ---------- générateur « trouve les erreurs » ----------
function n3Slots(R, z) {
  const out = [];
  for (let w = 0; w < 4; w++) {
    const L = wallLen(R, w);
    for (let u = 0.3; u <= L - 0.25; u += 0.2) out.push({ w, u: +u.toFixed(2), z });
  }
  return shuf(out);
}
function genErrors(rk) {
  for (let tries = 0; tries < 12; tries++) {
    const G = genErrors1(rk);
    if (G.errs.length >= 2) return G;
  }
  return genErrors1(rk);
}
function genErrors1(rk) {
  const R = ROOMS[rk],
    items = [],
    errs = [];
  let i = 0;
  const add = (o, err) => {
    o.i = i++;
    items.push(o);
    if (err) {
      o.err = err;
      errs.push(o);
    }
    return o;
  };
  const free = (t, z, pred = () => true) =>
    n3Slots(R, z).find(s => pred({ t, ...s }) && !n3Blocked(R, { t, ...s }, items));
  const DCLERR =
    'Chaque point lumineux doit être équipé d’un DCL (boîte + douille normalisée) : pas de fils nus raccordés dans un domino.';
  if (R.wet) {
    const Z = { prise: pick([0.3, 1.1]), inter: 1.1, rasoir: 1.2, ce: 1.7, seche: 1.1, appl2: 1.9 };
    const errT = shuf(['prise', 'inter', 'rasoir', 'seche', 'appl2']).slice(0, ri(2, 3));
    for (const t of shuf(['ce', 'prise', 'inter', 'rasoir', 'seche', 'appl2'])) {
      const bad = errT.includes(t);
      const s = free(t, Z[t], c => {
        const v = volOf(R, eqPos(R, c));
        return bad ? !BATH[t].includes(v) && v !== 'V0' : BATH[t].includes(v);
      });
      if (!s) continue;
      const o = { t, ...s };
      add(o, bad ? `${EQ[t].n} en ${VNAME[volOf(R, eqPos(R, o))]} : ${BATHWHY[t]}` : null);
    }
    add({ t: 'dcl', x: +(R.W - 0.55).toFixed(2), y: +(R.D - 0.55).toFixed(2) });
  } else if (rk === 'garage') {
    let e2 = shuf(['idac', 'share', 'reel', 'noterre', 'basse', 'nodcl']).slice(0, ri(2, 3));
    if (e2.includes('basse') && e2.includes('noterre'))
      e2 = e2.filter(x => x !== 'basse').concat(['idac', 'reel', 'nodcl'].find(x => !e2.includes(x)));
    if (e2.includes('idac') && e2.includes('share'))
      e2 = e2.filter(x => x !== 'share').concat(['reel', 'nodcl', 'noterre'].find(x => !e2.includes(x)));
    const ac = e2.includes('idac'),
      sh = e2.includes('share') && !ac;
    add(
      { t: 'borne', w: 3, u: 1.6, z: 1.2, idac: ac, share: sh },
      ac
        ? 'Un différentiel de type AC est inadapté à une borne : type A si la borne détecte le courant continu 6 mA, sinon type B.'
        : sh
          ? 'Une borne de recharge doit avoir son propre circuit dédié (32 A / 6 mm² pour 7,4 kW), jamais le circuit des prises.'
          : null
    );
    add({ t: 'prenf', w: 0, u: 0.4, z: 0.6 });
    add(
      { t: 'prise', w: 0, u: 1.6, z: 1.1, reel: e2.includes('reel') },
      e2.includes('reel')
        ? 'On ne recharge jamais une voiture avec une rallonge ou un enrouleur : des heures à fort courant, le câble enroulé chauffe.'
        : null
    );
    add(
      { t: 'prise', w: 0, u: 2.4, z: e2.includes('basse') ? 0.03 : 0.3, noterre: e2.includes('noterre') },
      e2.includes('basse')
        ? 'L’axe d’une prise 16 A doit être à 5 cm au moins du sol (ici 3 cm).'
        : e2.includes('noterre')
          ? 'Toutes les prises 16 A doivent avoir une borne de terre (2P+T).'
          : null
    );
    add({ t: 'inter', w: 3, u: 2.6, z: 1.1 });
    add({ t: 'dcl', x: 1.5, y: 1.5, nodcl: e2.includes('nodcl') }, e2.includes('nodcl') ? DCLERR : null);
  } else if (rk === 'cuisine') {
    const e2 = shuf(['evier', 'plaque', 'noterre', 'basse', 'nodcl', 'multi']).slice(0, ri(2, 3));
    for (const u of [0.45, 0.9, 1.5, 2.1, 2.6]) {
      const above = u === 0.9 ? 'evier' : u === 2.1 ? 'plaque' : null;
      if (above && !e2.includes(above)) continue;
      add(
        { t: 'prise', w: 0, u, z: 1.15, above },
        above
          ? 'Aucune prise au-dessus d’un évier ou d’une plaque de cuisson (projections d’eau, chaleur).'
          : null
      );
    }
    const pn = items.find(it => !it.above);
    if (e2.includes('noterre') && pn) {
      pn.noterre = true;
      pn.err = 'Toutes les prises 16 A doivent avoir une borne de terre (2P+T).';
      errs.push(pn);
    }
    const basse = e2.includes('basse'),
      multi = e2.includes('multi');
    add(
      { t: 'prise', w: 3, u: 0.6, z: basse ? 0.03 : 0.3, multi: multi && !basse },
      basse
        ? 'L’axe d’une prise 16 A doit être à 5 cm au moins du sol (ici 3 cm).'
        : multi
          ? 'Le four doit avoir son propre circuit et sa propre prise : jamais de multiprise.'
          : null
    );
    if (basse && multi)
      add(
        { t: 'prise', w: 3, u: 1.4, z: 0.3, multi: true },
        'Le four doit avoir son propre circuit et sa propre prise : jamais de multiprise.'
      );
    add({ t: 'hotte', w: 0, u: 2.1, z: 2.15 });
    add({ t: 'inter', w: 3, u: 2.2, z: 1.1 });
    add({ t: 'dcl', x: 1.6, y: 1.5, nodcl: e2.includes('nodcl') }, e2.includes('nodcl') ? DCLERR : null);
  } else {
    const ext = !!R.ext;
    const e2 = shuf(
      ext ? ['ipext', 'ipapp', 'noterre', 'basse'] : ['noterre', 'basse', 'nodcl', 'haut']
    ).slice(0, ri(2, 3));
    for (let k = 0; k < (ext ? 3 : 4); k++) {
      const s = free(ext ? 'pext' : 'prise', 0.3);
      if (s) add({ t: ext ? 'pext' : 'prise', ...s });
    }
    const pr = items.slice();
    if (e2.includes('noterre') && pr[0]) {
      pr[0].noterre = true;
      pr[0].err = 'Toutes les prises 16 A doivent avoir une borne de terre (2P+T).';
      errs.push(pr[0]);
    }
    if (e2.includes('basse') && pr[1]) {
      pr[1].z = 0.03;
      pr[1].err = 'L’axe d’une prise 16 A doit être à 5 cm au moins du sol (ici 3 cm).';
      errs.push(pr[1]);
    }
    if (e2.includes('ipext')) {
      const p = pr.find(q => !q.err);
      if (p) {
        p.ipbad = true;
        p.err =
          'À l’extérieur, une prise doit être protégée contre les projections d’eau : IP44 au minimum (prise à clapet).';
        errs.push(p);
      }
    }
    if (ext) {
      const a = free('aext', 1.9);
      if (a)
        add(
          { t: 'aext', ...a, ipbad: e2.includes('ipapp') },
          e2.includes('ipapp')
            ? 'Un luminaire extérieur exposé à la pluie doit être au moins IP44 (protégé contre les projections d’eau).'
            : null
        );
      const b = free('aext', 1.9);
      if (b) add({ t: 'aext', ...b });
    } else {
      const a = free('inter', e2.includes('haut') ? 1.6 : 1.1);
      if (a)
        add(
          { t: 'inter', ...a },
          e2.includes('haut')
            ? 'Dans un logement neuf, les interrupteurs se posent entre 0,90 m et 1,30 m du sol (ici 1,60 m).'
            : null
        );
      const b = free('rj', 0.3);
      if (b) add({ t: 'rj', ...b });
      add(
        { t: 'dcl', x: +(R.W / 2).toFixed(2), y: +(R.D / 2).toFixed(2), nodcl: e2.includes('nodcl') },
        e2.includes('nodcl') ? DCLERR : null
      );
    }
  }
  return { rk, items, errs };
}

// ---------- missions « équipe la pièce » ----------
const N3MIS = {
  sdb1: {
    brief:
      'Une salle de bains neuve. Pose chaque équipement en respectant les volumes autour de la baignoire.',
    roles: [
      { k: 'pr', n: 'Prise de courant', c: 1, acc: ['prise'] },
      { k: 'ra', n: 'Prise rasoir', c: 1, acc: ['rasoir'] },
      { k: 'in', n: 'Interrupteur', c: 1, acc: ['inter'] },
      { k: 'ce', n: 'Chauffe-eau', c: 1, acc: ['ce'] },
      { k: 'ch', n: 'Chauffage', c: 1, acc: ['seche', 'sechei'] },
      { k: 'lb', n: 'Éclairage de la baignoire', c: 1, acc: ['spot12', 'appl2'], rule: 'wetlight' },
      { k: 'dc', n: 'Plafonnier', c: 1, acc: ['dcl'] }
    ]
  },
  sdb2: {
    brief: 'Une salle d’eau avec douche à receveur. Attention aux volumes autour de la douche.',
    roles: [
      { k: 'pr', n: 'Prise de courant', c: 1, acc: ['prise'] },
      { k: 'ra', n: 'Prise rasoir', c: 1, acc: ['rasoir'] },
      { k: 'in', n: 'Interrupteur', c: 1, acc: ['inter'] },
      { k: 'ch', n: 'Chauffage', c: 1, acc: ['seche', 'sechei'] },
      { k: 'lb', n: 'Éclairage de la douche', c: 1, acc: ['spot12', 'appl2'], rule: 'wetlight' },
      { k: 'dc', n: 'Plafonnier', c: 1, acc: ['dcl'] }
    ]
  },
  cuisine: {
    brief:
      'Une cuisine de plus de 4 m² : 6 prises dont 4 au-dessus du plan de travail, la prise de la hotte, l’éclairage.',
    roles: [
      { k: 'pt', n: 'Prises plan de travail', c: 4, acc: ['prise'], rule: 'pt' },
      { k: 'pr', n: 'Autres prises', c: 2, acc: ['prise'] },
      { k: 'ho', n: 'Prise de la hotte', c: 1, acc: ['hotte'], rule: 'hotte' },
      { k: 'in', n: 'Interrupteur', c: 1, acc: ['inter'] },
      { k: 'dc', n: 'Plafonnier', c: 1, acc: ['dcl'] }
    ]
  },
  chambre: {
    brief: 'Une chambre : 3 prises minimum, une prise RJ45, un point lumineux commandé.',
    roles: [
      { k: 'pr', n: 'Prises de courant', c: 3, acc: ['prise'] },
      { k: 'rj', n: 'Prise RJ45', c: 1, acc: ['rj'] },
      { k: 'in', n: 'Interrupteur', c: 1, acc: ['inter'] },
      { k: 'dc', n: 'Plafonnier', c: 1, acc: ['dcl'] }
    ]
  },
  sejour: {
    brief: 'Un séjour de moins de 28 m² : 5 prises minimum, 2 prises RJ45, un point lumineux commandé.',
    roles: [
      { k: 'pr', n: 'Prises de courant', c: 5, acc: ['prise'] },
      { k: 'rj', n: 'Prises RJ45', c: 2, acc: ['rj'] },
      { k: 'in', n: 'Interrupteur', c: 1, acc: ['inter'] },
      { k: 'dc', n: 'Plafonnier', c: 1, acc: ['dcl'] }
    ]
  },
  garage: {
    brief:
      'Le client vient d’acheter une voiture électrique. Prévois de quoi la recharger, plus les prises et l’éclairage du garage.',
    roles: [
      { k: 've', n: 'Recharge de la voiture', c: 1, acc: ['borne', 'prenf', 'prise'], rule: 've' },
      { k: 'pr', n: 'Prises de courant', c: 2, acc: ['prise'] },
      { k: 'in', n: 'Interrupteur', c: 1, acc: ['inter'] },
      { k: 'dc', n: 'Plafonnier', c: 1, acc: ['dcl'] }
    ]
  },
  terrasse: {
    brief: 'La façade côté terrasse, exposée à la pluie. Choisis du matériel adapté à l’extérieur.',
    roles: [
      { k: 'pe', n: 'Prises extérieures', c: 2, acc: ['pext', 'pint'] },
      { k: 'ae', n: 'Éclairage de façade', c: 2, acc: ['aext', 'aint'] }
    ]
  }
};
const N3SEC = {
  sdb1: 'La salle de bains',
  sdb2: 'La salle de bains',
  cuisine: 'La cuisine',
  chambre: 'Séjour, chambres, circulations',
  sejour: 'Séjour, chambres, circulations',
  garage: 'Extérieur, dépendances, garage',
  terrasse: 'Extérieur, dépendances, garage'
};
const N3ORDER = ['sdb1', 'sdb2', 'cuisine', 'chambre', 'sejour', 'garage', 'terrasse'];
const N3SUB = {
  sdb1: 'volumes autour de la baignoire',
  sdb2: 'volumes autour de la douche',
  cuisine: 'plan de travail, évier, plaques, hotte',
  chambre: 'prises, RJ45, hauteurs',
  sejour: 'prises, RJ45, DCL',
  garage: 'recharge du véhicule électrique',
  terrasse: 'indices IP à l’extérieur'
};
const n3St = () => {
  const s = S.norme || (S.norme = { n: 0, perfect: 0, place: 0 });
  if (!s.best) s.best = {};
  if (!s.ctl) s.ctl = {};
  if (s.vol == null) s.vol = 0;
  return s;
};
const n3wait = ms => new Promise(r => setTimeout(r, ms));
const n3star = n =>
  `<span class="n3stars">${[0, 1, 2].map(k => `<i class="${k < n ? 'on' : ''}">★</i>`).join('')}</span>`;

// ---------- accueil de l'atelier ----------
function normeHome(back = home) {
  carnetAtelier('pieces');
  const st = n3St();
  app.innerHTML = `<div class="wrap n3home" style="--c:${N3C};--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead n3hero"><div class="n3herot"><h2>Atelier NF C 15-100</h2>
  <p>Une vraie pièce en 3D que tu fais tourner du bout du doigt. Pose le matériel, contrôle comme un inspecteur Consuel, comprends enfin les volumes.</p>
  <div class="ascstats"><div><b>${st.place}</b><small>pièces équipées sans faute</small></div><div><b>${st.n}</b><small>pièces contrôlées</small></div><div><b>${st.perfect}</b><small>contrôles parfaits</small></div></div></div>
  <div class="n3herosc" id="hero"></div></header>
 <section class="n3mode"><div class="n3mh"><span class="n3num">1</span><div><h3>Équipe la pièce</h3><p>Prends le matériel dans la palette et glisse-le sur le mur, à la hauteur que tu veux. Puis le contrôleur passe tout vérifier, équipement par équipement.</p></div></div>
  <div class="n3rooms">${N3ORDER.map(k => `<button data-p="${k}"><b>${esc(ROOMS[k].n)}</b><small>${esc(N3SUB[k])}</small>${n3star(st.best[k] || 0)}</button>`).join('')}</div></section>
 <section class="n3mode"><div class="n3mh"><span class="n3num">2</span><div><h3>Le contrôleur</h3><p>Une pièce déjà équipée cache 2 ou 3 non-conformités. Inspecte chaque équipement, signale ce qui ne va pas et rends ton rapport.</p></div></div>
  <div class="n3rooms"><button data-c="rand" class="n3rand"><b>Pièce au hasard</b><small>le vrai défi</small></button>${N3ORDER.map(k => `<button data-c="${k}"><b>${esc(ROOMS[k].n)}</b><small>${st.ctl[k] ? `${st.ctl[k]} contrôle${st.ctl[k] > 1 ? 's' : ''} parfait${st.ctl[k] > 1 ? 's' : ''}` : esc(N3SUB[k])}</small></button>`).join('')}</div></section>
 <section class="n3mode"><div class="n3mh"><span class="n3num">3</span><div><h3>Les volumes de la salle de bains</h3><p>Affiche les volumes 0, 1 et 2 en 3D, touche n’importe quel point pour savoir où tu es et ce qui y est permis. Puis teste-toi avec le défi éclair.</p></div></div>
  <div class="n3rooms"><button data-v="sdb1"><b>Avec baignoire</b><small>explorer et sonder</small></button><button data-v="sdb2"><b>Avec douche</b><small>explorer et sonder</small></button><button data-v="defi" class="n3rand"><b>Défi éclair</b><small>${st.vol ? `record : ${st.vol}/8` : '8 points à trouver, volumes cachés'}</small></button></div></section>
 <details class="note" style="margin-top:14px"><summary style="font-weight:800">Mémo des règles utilisées</summary><ul class="chk">
 <li><b>Volume 0</b> : intérieur de la baignoire ou du receveur. <b>Volume 1</b> : au-dessus, jusqu’à 2,25 m. <b>Volume 2</b> : 0,60 m autour du volume 1, jusqu’à 2,25 m. Le lavabo seul ne crée aucun volume.</li>
 <li>Prises 2P+T et interrupteurs : hors volume uniquement. Prise rasoir : volume 2. Chauffe-eau : jusqu’en volume 1. Luminaire et sèche-serviettes classe II : volume 2. Chauffage classe I : hors volume. TBTS 12 V : volume 1.</li>
 <li>Cuisine : 6 prises dont 4 au-dessus du plan de travail, jamais au-dessus de l’évier ni des plaques. Prise de hotte à 1,80 m au moins. Four, lave-vaisselle, plaque sur circuits spécialisés.</li>
 <li>Garage : recharge sur prise renforcée ou borne, sur circuit dédié (32 A / 6 mm² pour une borne 7,4 kW), différentiel type A avec détection DC dans la borne (sinon type B), jamais d’enrouleur.</li>
 <li>Toutes les prises 16 A avec terre, axe à 5 cm au moins du sol. Interrupteurs entre 0,90 et 1,30 m (logement neuf). Un DCL à chaque point lumineux. Dehors : IP44 au moins.</li></ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const me = () => normeHome(back);
  $$('[data-p]').forEach(b => (b.onclick = () => go(() => normePlace(b.dataset.p, me))));
  $$('[data-c]').forEach(
    b => (b.onclick = () => go(() => normeErr(b.dataset.c === 'rand' ? pick(N3ORDER) : b.dataset.c, me)))
  );
  $$('[data-v]').forEach(
    b =>
      (b.onclick = () =>
        go(() =>
          normeVol(b.dataset.v === 'defi' ? pick(['sdb1', 'sdb2']) : b.dataset.v, me, b.dataset.v === 'defi')
        ))
  );
  // vitrine 3D qui tourne toute seule
  const R = ROOMS.sdb1;
  const demo = [
    { t: 'ce', w: 0, u: 0.75, z: 1.75 },
    { t: 'rasoir', w: 3, u: 0.95, z: 1.2 },
    { t: 'seche', w: 2, u: 1.6, z: 1.1 },
    { t: 'prise', w: 2, u: 1.25, z: 1.1 },
    { t: 'spot12', w: 3, u: 1.85, z: 2.05 },
    { t: 'dcl', x: 1.9, y: 1.5 }
  ].map((it, i) => ({ ...it, i }));
  const S3 = n3Stage($('#hero'), R, { small: 1, auto: 1, yaw: 0.9, pitch: 0.52, zoom: 0.94 });
  S3.set({ items: demo, vols: true });
}

// ---------- mode « équipe la pièce » ----------
// pendant un glisser au doigt, la page ne doit pas défiler
let n3Dragging = false;
document.addEventListener('touchmove', e => n3Dragging && e.cancelable && e.preventDefault(), {
  passive: false
});
function normePlace(rk, back) {
  carnetAtelier('pieces', N3SEC[rk]);
  const R = ROOMS[rk],
    M = N3MIS[rk],
    st = n3St();
  const roleOf = k => M.roles.find(r => r.k === k);
  let items = [],
    uid = 0,
    sel = null,
    armed = null,
    coach = false,
    vols = false,
    phase = 'edit',
    res = {},
    tries = 0,
    skip = false,
    coachUsed = false;
  const total = M.roles.reduce((a, r) => a + r.c, 0);
  const count = k => items.filter(it => it.role === k).length;
  app.innerHTML = `<div class="wrap player n3p" style="--c:${N3C}"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Équipe : ${esc(R.n)}</b><small id="sub"></small></div></div>
 <div class="n3grid"><div class="n3col"><div id="sc"></div></div><aside class="n3side" id="side"></aside></div></div>`;
  $('#quit').onclick = () => go(back);
  const tools = `<button data-c="coach" class="n3tg" title="Coach : zones et verdict en direct">${ic('n3coach')}<span>Coach</span></button>${R.wet ? `<button data-c="vol" class="n3tg" title="Afficher les volumes">${ic('n3lay')}<span>Volumes</span></button>` : ''}`;
  const SC = n3Stage($('#sc'), R, {
    tools,
    onTool(c, b) {
      if (c === 'coach' && phase === 'edit') {
        coach = !coach;
        if (coach) coachUsed = true;
        refresh();
      }
      if (c === 'vol') {
        vols = !vols;
        refresh();
      }
    },
    onTapItem(i) {
      if (phase === 'insp') return;
      sel = sel === i ? null : i;
      armed = null;
      if (sel != null && phase === 'res') {
        const it = items.find(x => x.i === i);
        SC.flyTo(it);
        SC.focus(i, {
          col: res[i].lv === 'ko' ? '#d32f2f' : res[i].lv === 'tip' ? '#f9a825' : '#2e9d3a',
          dur: 2600
        });
      }
      refresh();
    },
    onTapBg() {
      if (phase !== 'edit') return;
      sel = null;
      refresh();
    },
    onPress(e, gi) {
      // équipement choisi dans la palette : on le fait glisser directement sur les murs
      if (phase !== 'edit' || !armed || gi) return false;
      startDrag(armed.t, armed.role, e, null, true);
      return true;
    },
    onItemDrag(i, e) {
      if (phase !== 'edit') return false;
      const it = items.find(x => x.i === i);
      startDrag(it.t, it.role, e, it);
      return true;
    }
  });
  // cote : trait vertical du sol jusqu'à l'axe
  SC.st.extra = (V, A) => {
    const p = SC.st.prev;
    if (!p || EQ[p.t].ceil) return '';
    const a = V.P(...wallPt(R, p.w, p.u, 0, 0.02)),
      b = V.P(...wallPt(R, p.w, p.u, p.z, 0.02));
    const tk = (q, l = 7) => `M${q[0] - l} ${q[1]}L${q[0] + l} ${q[1]}`;
    return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}${tk(a)}${tk(b)}" stroke="#1d2b4f" stroke-width="1.6" stroke-dasharray="5 3" fill="none" pointer-events="none"/>`;
  };
  // point visé par le pointeur pour un type donné
  const snap = v => Math.round(v / 0.05) * 0.05;
  const probe = (t, roleK, cx, cy, moving) => {
    const T = EQ[t];
    const others = items.filter(x => x !== moving);
    let p;
    if (T.ceil) {
      const h = SC.hitAt(cx, cy, 'floor');
      if (!h) return null;
      p = { t, role: roleK, x: +snap(h.x).toFixed(2), y: +snap(h.y).toFixed(2) };
    } else {
      const h = SC.hitAt(cx, cy, 'wall');
      if (!h) return null;
      const L = wallLen(R, h.w);
      const u = Math.max(T.w / 2 + 0.02, Math.min(L - T.w / 2 - 0.02, snap(h.u)));
      const z = Math.max(T.h / 2, Math.min(R.H - T.h / 2 - 0.02, snap(h.z)));
      p = { t, role: roleK, w: h.w, u: +u.toFixed(2), z: +z.toFixed(2) };
    }
    p.blocked = n3Blocked(R, p, others);
    p.chk = p.blocked ? null : n3Check(R, p, others, roleOf(roleK));
    return p;
  };
  const labelFor = p => {
    const T = EQ[p.t];
    const v = R.wet ? volOf(R, eqPos(R, p)) : null;
    let h = `<b>${esc(T.n)}</b><span>${T.ceil ? 'au plafond' : `axe à <b>${n3m(p.z)} m</b>`}${v && (vols || coach) ? ` · <i style="color:${VCOL[v]}">${VNAME[v]}</i>` : ''}</span>`;
    if (p.blocked) h += `<em class="bk">⛔ ${esc(p.blocked)}</em>`;
    else if (coach)
      h +=
        p.chk.lv === 'ko'
          ? `<em class="ko">✗ ${esc(p.chk.msgs.find(m => m.lv === 'ko').why)}</em>`
          : p.chk.lv === 'tip'
            ? `<em class="tip">💡 Conforme, mais : ${esc(p.chk.msgs[0].why.replace(/^Bonne pratique : /, ''))}</em>`
            : '<em class="ok">✓ Conforme ici</em>';
    return { html: h, cls: p.blocked ? 'bk' : coach ? p.chk.lv : '' };
  };
  const showPrev = p => {
    const cls = p.blocked ? 'n3bk' : coach ? 'n3' + p.chk.lv : '';
    SC.set({ prev: { ...p, cls }, label: labelFor(p) });
  };
  const put = (p, moving) => {
    const o = { t: p.t, role: p.role };
    if (EQ[p.t].ceil) Object.assign(o, { x: p.x, y: p.y });
    else Object.assign(o, { w: p.w, u: p.u, z: p.z });
    if (moving) {
      Object.assign(moving, o);
      delete res[moving.i];
      sel = moving.i;
    } else {
      o.i = uid++;
      items.push(o);
      sel = o.i;
    }
  };
  // ---------- glisser-déposer ----------
  let drag = null;
  const startDrag = (t, roleK, e, moving, fromArm = false) => {
    if (drag) return;
    const gh = document.createElement('div');
    gh.className = 'n3drag';
    gh.innerHTML = n3Icon(t);
    document.body.append(gh);
    drag = { t, roleK, moving, gh, id: e.pointerId, fromArm };
    n3Dragging = true;
    if (moving) {
      moving.hidden = true;
      sel = null;
    }
    armed = null;
    SC.stage.classList.add('dragging');
    refresh(true);
    mv(e);
    addEventListener('pointermove', mv);
    addEventListener('pointerup', upd);
    addEventListener('pointercancel', upd);
  };
  const mv = e => {
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault && e.cancelable && e.preventDefault();
    const inS = SC.inside(e.clientX, e.clientY);
    const p = inS ? probe(drag.t, drag.roleK, e.clientX, e.clientY, drag.moving) : null;
    drag.p = p;
    drag.gh.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    drag.gh.classList.toggle('off', !!p);
    if (p) showPrev(p);
    else SC.set({ prev: null, label: null });
  };
  const upd = e => {
    if (!drag || e.pointerId !== drag.id) return;
    removeEventListener('pointermove', mv);
    removeEventListener('pointerup', upd);
    removeEventListener('pointercancel', upd);
    const d = drag;
    drag = null;
    n3Dragging = false;
    d.gh.remove();
    SC.stage.classList.remove('dragging');
    if (d.moving) delete d.moving.hidden;
    if (e.type !== 'pointercancel' && d.p && !d.p.blocked) {
      put(d.p, d.moving);
      if (d.fromArm && count(d.roleK) < roleOf(d.roleK).c) armed = { t: d.t, role: d.roleK };
    } else if (d.fromArm && e.type !== 'pointercancel') {
      armed = { t: d.t, role: d.roleK };
      if (d.p && d.p.blocked) toast(d.p.blocked);
    } else if (d.moving && !SC.inside(e.clientX, e.clientY) && e.type !== 'pointercancel') {
      items = items.filter(x => x !== d.moving);
      toast('Équipement retiré');
    } else if (d.p && d.p.blocked && !d.fromArm) toast(d.p.blocked);
    else if (!d.moving && !d.fromArm && e.type !== 'pointercancel' && !SC.inside(e.clientX, e.clientY)) {
      // simple toucher sur la carte : on « arme » l'équipement
      const r = roleOf(d.roleK);
      if (count(d.roleK) < r.c) armed = { t: d.t, role: d.roleK };
    }
    SC.set({ prev: null, label: null });
    refresh();
  };
  // ---------- inspection animée ----------
  const inspect = async () => {
    phase = 'insp';
    skip = false;
    sel = null;
    res = {};
    tries++;
    SC.st.busy = true;
    refresh();
    const order = [...items].sort(
      (a, b) => (EQ[a.t].ceil ? 9 : a.w) - (EQ[b.t].ceil ? 9 : b.w) || (a.u || 0) - (b.u || 0)
    );
    for (const it of order) {
      res[it.i] = n3Check(R, it, items, roleOf(it.role));
      if (skip) continue;
      SC.flyTo(it, 560);
      await n3wait(590);
      if (skip) continue;
      it.rev = 1;
      SC.focus(it.i, {
        col: res[it.i].lv === 'ko' ? '#d32f2f' : res[it.i].lv === 'tip' ? '#f9a825' : '#2e9d3a',
        dur: 520,
        txt:
          res[it.i].lv === 'ko'
            ? '✗ Non conforme'
            : res[it.i].lv === 'tip'
              ? '✓ Conforme · un conseil'
              : '✓ Conforme',
        cls: res[it.i].lv
      });
      refresh();
      await n3wait(430);
    }
    items.forEach(it => (it.rev = 1));
    SC.focus(null);
    SC.st.busy = false;
    phase = 'res';
    SC.home(800);
    const bad = items.filter(it => res[it.i].lv === 'ko').length;
    const stars = bad ? (bad <= 1 ? 1 : 0) : coachUsed ? 2 : 3;
    if (tries === 1) {
      bump(!bad, (items.length - bad) * 3 + (bad ? 0 : 12));
      if (!bad) st.place++;
    } else bump(!bad, bad ? 1 : 4);
    if (stars > (st.best[rk] || 0)) st.best[rk] = stars;
    paNote([bad > 3 ? 0.3 : 0.5, 0.65, 0.85, 1][stars]);
    save();
    refresh();
    const sd = $('#side');
    if (sd && innerWidth < 900) sd.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  // ---------- panneau latéral ----------
  const itemRow = it => {
    const r = res[it.i];
    const icn = r.lv === 'ko' ? '✗' : r.lv === 'tip' ? '💡' : '✓';
    const where = EQ[it.t].ceil
      ? 'au plafond'
      : `axe à ${n3m(it.z)} m${R.wet ? ' · ' + VNAME[volOf(R, eqPos(R, it))] : ''}`;
    return `<button class="n3row ${r.lv} ${sel === it.i ? 'on' : ''}" data-it="${it.i}"><i>${icn}</i><span><b>${esc(EQ[it.t].n)}</b><small>${esc(roleOf(it.role).n)} · ${where}</small>${r.lv === 'ok' ? '' : r.msgs.map(m => `<em class="${m.lv}">${esc(m.why)}</em>`).join('')}</span></button>`;
  };
  const refresh = (sceneOnly = false) => {
    const placed = items.length;
    $('#sub').textContent =
      phase === 'res'
        ? 'Résultat du contrôle'
        : phase === 'insp'
          ? 'Le contrôleur vérifie…'
          : `${placed}/${total} posés · ${coach ? 'coach activé' : 'sans aide'}`;
    $$('.n3tg', SC.stage).forEach(b =>
      b.classList.toggle('on', (b.dataset.c === 'coach' && coach) || (b.dataset.c === 'vol' && vols))
    );
    const cb = $('[data-c="coach"]', SC.stage);
    if (cb) cb.disabled = phase !== 'edit';
    const dt = drag && drag.t,
      droleK = drag ? drag.roleK : armed && armed.role;
    const zt = dt || (armed && armed.t);
    SC.set({
      items: items.filter(x => !x.hidden),
      vols: vols || (coach && R.wet && !!zt),
      volCol: coach && R.wet && zt ? k => (BATH[zt].includes(k) ? '#2e9d3a' : '#d32f2f') : null,
      zones: coach && zt ? n3Zones(R, zt, roleOf(droleK)) : null,
      cls: it =>
        [
          sel === it.i ? 'sel' : '',
          it.rev && res[it.i]
            ? 'n3' + res[it.i].lv
            : phase === 'edit' && res[it.i] && res[it.i].lv === 'ko'
              ? 'n3ko'
              : ''
        ].join(' '),
      pin:
        phase === 'edit'
          ? null
          : it =>
              it.rev && res[it.i]
                ? { txt: res[it.i].lv === 'ko' ? '✗' : res[it.i].lv === 'tip' ? '!' : '✓', cls: res[it.i].lv }
                : null
    });
    if (sceneOnly) {
      const ab0 = $('.n3armbar', SC.stage);
      if (ab0) ab0.remove();
      return;
    }
    let ab = $('.n3armbar', SC.stage);
    if (armed && phase === 'edit') {
      if (!ab) {
        ab = document.createElement('div');
        ab.className = 'n3armbar';
        SC.stage.append(ab);
      }
      ab.innerHTML = `${n3Icon(armed.t)}<span><b>${esc(EQ[armed.t].n)}</b><small>${EQ[armed.t].ceil ? 'Touche le sol, sous l’endroit voulu' : 'Touche le mur, glisse pour ajuster, lâche pour poser'}</small></span><button aria-label="Annuler">${ic('x')}</button>`;
      $('button', ab).onclick = () => {
        armed = null;
        refresh();
      };
    } else if (ab) ab.remove();
    const side = $('#side');
    if (phase === 'insp') {
      const n = Object.values(items).filter(it => it.rev).length;
      side.innerHTML = `<div class="n3card n3insp"><div class="n3inspi">${ic('n3probe')}</div><b>Le contrôleur fait le tour de la pièce…</b><div class="bar"><i style="width:${(n / items.length) * 100}%"></i></div><small>${n}/${items.length} équipements vérifiés</small><button class="btn ghost" id="skip">Passer l’animation</button></div>`;
      $('#skip').onclick = () => (skip = true);
      return;
    }
    if (phase === 'res') {
      const rows = [...items].sort(
        (a, b) => ({ ko: 0, tip: 1, ok: 2 })[res[a.i].lv] - { ko: 0, tip: 1, ok: 2 }[res[b.i].lv]
      );
      const bad = rows.filter(it => res[it.i].lv === 'ko').length,
        tips = rows.filter(it => res[it.i].lv === 'tip').length;
      const stars = bad ? (bad <= 1 ? 1 : 0) : coachUsed ? 2 : 3;
      side.innerHTML = `<div class="n3card n3score ${bad ? 'ko' : 'ok'}"><div>${n3star(stars)}</div><b>${bad ? `${bad} équipement${bad > 1 ? 's' : ''} non conforme${bad > 1 ? 's' : ''}` : 'Pièce conforme, bravo !'}</b><small>${items.length - bad}/${items.length} conformes${tips ? ` · ${tips} conseil${tips > 1 ? 's' : ''}` : ''}${!bad && coachUsed ? ' · avec le coach (refais-la sans pour 3 étoiles)' : ''}</small></div>
  <p class="n3hint">Touche une ligne pour voir l’endroit dans la pièce.</p>
  <div class="n3list">${rows.map(itemRow).join('')}</div>
  <div class="n3acts">${bad ? '<button class="btn y" id="fix">Corriger mes erreurs</button>' : `<button class="btn y" id="next">Pièce suivante</button>`}<button class="btn" id="again">Recommencer</button><button class="btn ghost" id="fin">Terminer</button></div>`;
      $$('[data-it]', side).forEach(
        b =>
          (b.onclick = () => {
            const i = +b.dataset.it,
              it = items.find(x => x.i === i);
            sel = i;
            SC.flyTo(it);
            const r = res[i];
            SC.focus(i, {
              col: r.lv === 'ko' ? '#d32f2f' : r.lv === 'tip' ? '#f9a825' : '#2e9d3a',
              dur: 3000,
              txt: r.lv === 'ko' ? '✗ Non conforme' : r.lv === 'tip' ? '💡 Conseil' : '✓ Conforme',
              cls: r.lv
            });
            refresh();
            if (innerWidth < 900) SC.stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
          })
      );
      const fx = $('#fix');
      if (fx)
        fx.onclick = () => {
          phase = 'edit';
          items.forEach(it => delete it.rev);
          SC.focus(null);
          sel = null;
          refresh();
          toast('Déplace ou remplace les équipements en rouge, puis refais contrôler');
          SC.stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
        };
      const nx = $('#next');
      if (nx)
        nx.onclick = () => go(() => normePlace(N3ORDER[(N3ORDER.indexOf(rk) + 1) % N3ORDER.length], back));
      $('#again').onclick = () => go(() => normePlace(rk, back));
      $('#fin').onclick = () => go(back);
      return;
    }
    // édition : palette + fiche
    const it = sel != null && items.find(x => x.i === sel);
    let fiche = '';
    if (it) {
      const v = R.wet ? volOf(R, eqPos(R, it)) : null;
      const prevBad = res[it.i] && res[it.i].lv === 'ko';
      fiche = `<div class="n3card n3fiche"><div class="n3fh">${n3Icon(it.t)}<div><b>${esc(EQ[it.t].n)}</b><small>${esc(roleOf(it.role).n)} · ${EQ[it.t].ceil ? 'au plafond' : `axe à ${n3m(it.z)} m du sol`}${v && (vols || coach) ? ` · ${VNAME[v]}` : ''}</small></div></div>
  ${prevBad ? `<p class="n3warn">Au dernier contrôle : ${esc(res[it.i].msgs.find(m => m.lv === 'ko').why)}${EQ[it.t].trap || (roleOf(it.role).rule === 've' && it.t === 'prise') ? ' Retire-le et choisis le bon matériel dans la palette.' : ''}</p>` : ''}
  <p class="n3hint">Glisse-le dans la pièce pour le déplacer, ou hors de la pièce pour le retirer.</p><button class="btn ghost" id="rm">Retirer</button></div>`;
    }
    const full = items.length === total;
    side.innerHTML = `${fiche}<div class="n3card n3brief"><b>Le chantier</b><p>${esc(M.brief)}</p></div>
  <div class="n3pal">${M.roles
    .map(r => {
      const n = count(r.k),
        done = n >= r.c;
      return `<div class="n3role ${done ? 'done' : ''}"><div class="n3rh"><b>${esc(r.n)}</b><span>${n}/${r.c}${done ? ' ✓' : ''}</span></div><div class="n3cards">${r.acc
        .map(
          t =>
            `<button class="n3cardeq ${armed && armed.t === t && armed.role === r.k ? 'arm' : ''}" data-t="${t}" data-r="${r.k}" ${done ? 'disabled' : ''}>${n3Icon(t)}<span><b>${esc(EQ[t].n)}</b><small>${esc(EQ[t].info)}</small></span></button>`
        )
        .join('')}</div></div>`;
    })
    .join('')}</div>
  ${armed ? `<p class="n3armed">${ic('n3hand')} Touche un mur pour poser : <b>${esc(EQ[armed.t].n)}</b></p>` : `<p class="n3hint">${ic('n3hand')} Glisse une carte jusqu’au mur voulu, ou touche la carte puis le mur. Pour le plafonnier, vise le sol : il sera posé juste au-dessus.</p>`}
  <div class="n3acts"><button class="btn y" id="ok" ${full ? '' : 'disabled'}>${full ? 'Faire contrôler' : `Encore ${total - items.length} à poser`}</button>${items.length ? '<button class="btn ghost" id="clr">Tout retirer</button>' : ''}</div>`;
    $$('.n3cardeq', side).forEach(b => {
      b.onpointerdown = e => {
        if (b.disabled || e.button > 0) return;
        const t = b.dataset.t,
          r = b.dataset.r;
        if (e.pointerType !== 'touch') {
          e.preventDefault();
          startDrag(t, r, e, null);
          return;
        }
        // au doigt : appui long pour glisser, simple toucher pour choisir puis toucher le mur
        const x0 = e.clientX,
          y0 = e.clientY,
          id = e.pointerId;
        let timer = setTimeout(() => {
          timer = null;
          clean();
          if (navigator.vibrate) navigator.vibrate(12);
          startDrag(t, r, { pointerId: id, clientX: x0, clientY: y0 }, null);
        }, 260);
        const mvT = ev => {
          if (ev.pointerId === id && timer && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) {
            clearTimeout(timer);
            timer = null;
            clean();
          }
        };
        const upT = ev => {
          if (ev.pointerId !== id) return;
          if (timer && ev.type === 'pointerup') {
            clearTimeout(timer);
            timer = null;
            armed = armed && armed.t === t && armed.role === r ? null : { t, role: r };
            refresh();
            if (armed && innerWidth < 900) SC.stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
          clean();
        };
        const clean = () => {
          if (timer) clearTimeout(timer);
          removeEventListener('pointermove', mvT);
          removeEventListener('pointerup', upT);
          removeEventListener('pointercancel', upT);
        };
        addEventListener('pointermove', mvT);
        addEventListener('pointerup', upT);
        addEventListener('pointercancel', upT);
      };
      b.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          armed = { t: b.dataset.t, role: b.dataset.r };
          refresh();
        }
      };
    });
    const rm = $('#rm');
    if (rm)
      rm.onclick = () => {
        items = items.filter(x => x.i !== sel);
        sel = null;
        refresh();
      };
    const clr = $('#clr');
    if (clr)
      clr.onclick = () => {
        items = [];
        sel = null;
        refresh();
      };
    $('#ok').onclick = () => full && inspect();
  };
  refresh();
}

// ---------- mode « le contrôleur » ----------
function normeErr(rk, back) {
  carnetAtelier('pieces', N3SEC[rk]);
  const R = ROOMS[rk],
    G = genErrors(rk),
    st = n3St();
  const mark = {}; // i -> 'ok' | 'ko'
  const seen = new Set();
  let sel = null,
    done = false,
    vols = false;
  const N = G.items.length;
  const cat = it =>
    it.err ? (mark[it.i] === 'ko' ? 'found' : 'miss') : mark[it.i] === 'ko' ? 'false' : 'fine';
  const CAT = {
    found: { n: 'Bien vu', d: 'non-conformité que tu as signalée', col: '#2e9d3a', ic: '✓' },
    miss: { n: 'Oubliée', d: 'non-conformité que tu n’as pas signalée', col: '#ef6c00', ic: '!' },
    false: { n: 'Fausse alerte', d: 'tu l’as signalé, mais il est conforme', col: '#8e24aa', ic: '✗' },
    fine: { n: 'Conforme', d: 'rien à signaler, et tu ne l’as pas signalé', col: '#90a4ae', ic: '✓' }
  };
  app.innerHTML = `<div class="wrap player n3p" style="--c:${N3C}"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Le contrôleur : ${esc(R.n)}</b><small id="sub"></small></div></div>
 <div class="n3grid"><div class="n3col"><div id="sc"></div></div><aside class="n3side" id="side"></aside></div></div>`;
  $('#quit').onclick = () => go(back);
  const SC = n3Stage($('#sc'), R, {
    tools: R.wet
      ? `<button data-c="vol" class="n3tg" title="Afficher les volumes">${ic('n3lay')}<span>Volumes</span></button>`
      : '',
    onTool(c) {
      if (c === 'vol') {
        vols = !vols;
        refresh();
      }
    },
    onTapItem(i) {
      choose(i, false);
    },
    onTapBg() {
      sel = null;
      SC.focus(null);
      refresh();
    }
  });
  SC.st.overlay = (V, A) => {
    const hid = G.items.filter(it => !A[it.i]).length;
    return hid && !done
      ? `<div class="n3hid">${ic('n3ccw')} ${hid} équipement${hid > 1 ? 's' : ''} sur les murs de devant : fais tourner la pièce</div>`
      : '';
  };
  const choose = (i, fly) => {
    sel = i;
    seen.add(i);
    const it = G.items[i];
    if (fly) SC.flyTo(it);
    if (done) {
      const c = CAT[cat(it)];
      SC.focus(i, { col: c.col, dur: 3200, txt: `${c.ic} ${c.n}`, cls: cat(it) });
    } else SC.focus(i, { col: '#ff6f00', dur: 1400 });
    refresh();
  };
  const pinFor = it => {
    if (done) {
      const c = cat(it);
      return { txt: CAT[c].ic, cls: 'c-' + c, aria: CAT[c].n };
    }
    return {
      txt: mark[it.i] === 'ko' ? '⚑' : String(it.i + 1),
      cls: mark[it.i] === 'ko' ? 'flag' : mark[it.i] === 'ok' ? 'okm' : seen.has(it.i) ? 'seen' : '',
      aria: 'Équipement ' + (it.i + 1)
    };
  };
  const finish = () => {
    done = true;
    sel = null;
    const found = G.errs.filter(e => mark[e.i] === 'ko').length;
    const wrong = G.items.filter(it => !it.err && mark[it.i] === 'ko').length;
    const perfect = found === G.errs.length && !wrong;
    st.n++;
    if (perfect) {
      st.perfect++;
      st.ctl[rk] = (st.ctl[rk] || 0) + 1;
    }
    bump(perfect, found * 5 + (perfect ? 10 : 0));
    paNote(Math.max(0.1, found / Math.max(1, G.errs.length) - wrong * 0.15));
    save();
    SC.home(700);
    refresh();
    const first = G.errs.find(e => mark[e.i] !== 'ko');
    if (first) setTimeout(() => SC.svg.isConnected && !sel && choose(first.i, true), 900);
    if (innerWidth < 900) $('#side').scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const row = it => {
    const c = cat(it),
      C = CAT[c];
    const why = it.err || n3OkWhy(R, it);
    return `<button class="n3row c-${c} ${sel === it.i ? 'on' : ''}" data-it="${it.i}"><i style="background:${C.col}">${C.ic}</i><span><b>#${it.i + 1} ${esc(EQ[it.t].n)}</b><small>${esc(C.n)}</small>${c === 'fine' && sel !== it.i ? '' : `<em>${esc(why)}</em>`}</span></button>`;
  };
  const refresh = () => {
    SC.set({
      items: G.items,
      vols: vols || (done && !!R.wet),
      cls: it =>
        [sel === it.i ? 'sel' : '', done ? 'c-' + cat(it) : mark[it.i] === 'ko' ? 'flagged' : ''].join(' '),
      pin: pinFor
    });
    $$('.n3tg', SC.stage).forEach(b =>
      b.classList.toggle('on', b.dataset.c === 'vol' && (vols || (done && !!R.wet)))
    );
    const nk = Object.values(mark).filter(v => v === 'ko').length;
    $('#sub').textContent = done
      ? 'Correction'
      : `${seen.size}/${N} inspectés · ${nk} signalé${nk > 1 ? 's' : ''}`;
    const side = $('#side');
    if (done) {
      const groups = ['miss', 'false', 'found', 'fine']
        .map(k => [k, G.items.filter(it => cat(it) === k)])
        .filter(([, l]) => l.length);
      const found = G.errs.filter(e => mark[e.i] === 'ko').length;
      const wrong = G.items.filter(it => !it.err && mark[it.i] === 'ko').length;
      const perfect = found === G.errs.length && !wrong;
      side.innerHTML = `<div class="n3card n3score ${perfect ? 'ok' : 'ko'}"><b>${perfect ? 'Contrôle parfait !' : `${found} / ${G.errs.length} non-conformité${G.errs.length > 1 ? 's' : ''} trouvée${G.errs.length > 1 ? 's' : ''}`}</b>
   <div class="n3tally"><span style="--k:#2e9d3a">✓ ${found} bien vue${found > 1 ? 's' : ''}</span><span style="--k:#ef6c00">! ${G.errs.length - found} oubliée${G.errs.length - found > 1 ? 's' : ''}</span><span style="--k:#8e24aa">✗ ${wrong} fausse${wrong > 1 ? 's' : ''} alerte${wrong > 1 ? 's' : ''}</span></div></div>
  <div class="n3legend">${Object.entries(CAT)
    .map(([k, c]) => `<span><i style="background:${c.col}">${c.ic}</i><b>${c.n}</b> : ${c.d}</span>`)
    .join('')}</div>
  <p class="n3hint">Touche une ligne : la caméra va montrer l’endroit dans la pièce.</p>
  ${groups.map(([k, l]) => `<h4 class="n3gh" style="--k:${CAT[k].col}">${CAT[k].n} (${l.length})</h4><div class="n3list">${l.map(row).join('')}</div>`).join('')}
  <div class="n3acts"><button class="btn y" id="nx">Pièce suivante</button><button class="btn" id="same">Rejouer cette pièce</button><button class="btn ghost" id="fin">Terminer</button></div>`;
      $$('[data-it]', side).forEach(
        b =>
          (b.onclick = () => {
            choose(+b.dataset.it, true);
            if (innerWidth < 900) SC.stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
          })
      );
      $('#nx').onclick = () => go(() => normeErr(pick(N3ORDER.filter(k => k !== rk)), back));
      $('#same').onclick = () => go(() => normeErr(rk, back));
      $('#fin').onclick = () => go(back);
      return;
    }
    const it = sel != null ? G.items[sel] : null;
    const fiche = it
      ? `<div class="n3card n3fiche"><div class="n3fh">${n3Icon(it.t, it)}<div><b>#${it.i + 1} ${esc(EQ[it.t].n)}</b><small>Fiche de l’équipement</small></div></div>
   <ul class="n3chips">${n3Chips(R, it, vols)
     .map(c => `<li>${esc(c)}</li>`)
     .join('')}</ul>
   <p class="n3q">Ton verdict pour cet équipement :</p>
   <div class="n3verd"><button class="n3v ok ${mark[it.i] === 'ok' ? 'on' : ''}" data-m="ok">${ic('n3ok')} Conforme</button><button class="n3v ko ${mark[it.i] === 'ko' ? 'on' : ''}" data-m="ko">${ic('n3flag')} Non conforme</button></div></div>`
      : `<div class="n3card n3brief"><b>Ta mission</b><p>Cette pièce cache <b>2 ou 3 non-conformités</b>. Touche chaque pastille numérotée pour lire la fiche de l’équipement, puis donne ton verdict. Fais tourner la pièce : il y a aussi du matériel sur les autres murs et au plafond.</p></div>`;
    side.innerHTML = `${fiche}<h4 class="n3gh">Équipements de la pièce</h4><div class="n3inv">${G.items
      .map(
        x =>
          `<button data-it="${x.i}" class="${sel === x.i ? 'on' : ''} ${mark[x.i] === 'ko' ? 'ko' : mark[x.i] === 'ok' ? 'ok' : ''} ${seen.has(x.i) ? 'seen' : ''}"><i>${mark[x.i] === 'ko' ? '⚑' : mark[x.i] === 'ok' ? '✓' : x.i + 1}</i>${esc(EQ[x.t].n)}</button>`
      )
      .join('')}</div>
  <div class="n3acts"><button class="btn y" id="ok">Rendre mon rapport (${nk} signalé${nk > 1 ? 's' : ''})</button></div>
  ${seen.size < N ? `<p class="n3hint">${N - seen.size} équipement${N - seen.size > 1 ? 's' : ''} pas encore inspecté${N - seen.size > 1 ? 's' : ''}.</p>` : ''}`;
    $$('[data-m]', side).forEach(
      b =>
        (b.onclick = () => {
          mark[sel] = mark[sel] === b.dataset.m ? undefined : b.dataset.m;
          if (mark[sel] === undefined) delete mark[sel];
          // passe au suivant pas encore inspecté
          const nx = G.items.find(x => !seen.has(x.i));
          if (mark[sel] && nx) setTimeout(() => choose(nx.i, true), 350);
          refresh();
        })
    );
    $$('[data-it]', side).forEach(b => (b.onclick = () => choose(+b.dataset.it, true)));
    $('#ok').onclick = finish;
  };
  refresh();
}

// ---------- mode « les volumes » ----------
function normeVol(rk, back, defi = false) {
  carnetAtelier('pieces', 'La salle de bains');
  const R = ROOMS[rk],
    st = n3St();
  let probe = null,
    on = { V0: 1, V1: 1, V2: 1 },
    round = 0,
    score = 0,
    target = null,
    last = null;
  const TYPES = ['prise', 'inter', 'rasoir', 'ce', 'seche', 'sechei', 'appl2', 'spot12'];
  const ASK = defi ? shuf(['V1', 'V1', 'V2', 'V2', 'V2', 'HV', 'HV', 'V1']) : [];
  app.innerHTML = `<div class="wrap player n3p" style="--c:${N3C}"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${defi ? 'Défi éclair des volumes' : 'Les volumes'} : ${esc(R.n)}</b><small id="sub"></small></div></div>
 <div class="n3grid"><div class="n3col"><div id="sc"></div></div><aside class="n3side" id="side"></aside></div></div>`;
  $('#quit').onclick = () => go(back);
  const SC = n3Stage($('#sc'), R, {
    tools: defi
      ? ''
      : `<button data-c="cote" class="n3tg on" title="Cotes">${ic('n3lay')}<span>Cotes</span></button>`,
    yaw: 0.75,
    onTool(c, b) {
      if (c === 'cote') {
        cotes = !cotes;
        b.classList.toggle('on', cotes);
        SC.kick();
      }
    },
    onTapBg(e) {
      const h = SC.hitAt(e.clientX, e.clientY, 'any');
      if (!h) return;
      const p = h.floor ? { x: h.x, y: h.y, z: 0 } : (([x, y, z]) => ({ x, y, z }))(wallPt(R, h.w, h.u, h.z));
      if (!h.floor) p.z = Math.max(0, Math.min(R.H, h.z));
      probe = { ...p, h, v: volOf(R, p) };
      if (defi && target) {
        const ok = probe.v === target;
        last = { ok, v: probe.v, want: target };
        if (ok) score++;
        round++;
        target = ASK[round] || null;
        SC.set({ vols: true, volOnly: { [probe.v === 'HV' ? 'V2' : probe.v]: 1 } });
        if (!target) finishDefi();
        setTimeout(() => SC.svg.isConnected && target && SC.set({ vols: false }), 1300);
      }
      refresh();
    }
  });
  let cotes = !defi;
  SC.st.extra = V => {
    let s = '';
    const { P } = V;
    if (cotes && R.wet) {
      const [x0, y0, x1, y1, rim] = R.wet;
      // 2,25 m : à l'angle du volume 1 opposé aux murs
      const cx = x1 < R.W - 0.05 ? x1 : x0,
        cy = y1 < R.D - 0.05 ? y1 : y0;
      const a = P(cx, cy, 0),
        b = P(cx, cy, VH);
      s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${a[0] - 7} ${a[1]}h14M${b[0] - 7} ${b[1]}h14" stroke="#1565c0" stroke-width="2" fill="none"/>`;
      // 0,60 m : au sol, du bord de la zone mouillée vers l'extérieur
      const dx = x1 < R.W - 0.05 ? 1 : -1;
      const m = (y0 + Math.min(y1, R.D)) / 2;
      const c = P(dx > 0 ? x1 : x0, m, 0.01),
        d = P((dx > 0 ? x1 : x0) + dx * 0.6, m, 0.01);
      s += `<path d="M${c[0]} ${c[1]}L${d[0]} ${d[1]}" stroke="#ef6c00" stroke-width="2.4" fill="none"/><circle cx="${c[0]}" cy="${c[1]}" r="3" fill="#ef6c00"/><circle cx="${d[0]}" cy="${d[1]}" r="3" fill="#ef6c00"/>`;
    }
    if (probe) {
      const q = P(probe.x, probe.y, probe.z),
        f = P(probe.x, probe.y, 0);
      const col = VCOL[probe.v];
      s += `<path d="M${f[0]} ${f[1]}L${q[0]} ${q[1]}" stroke="${col}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="${col}" stroke="#fff" stroke-width="3"/><circle cx="${q[0]}" cy="${q[1]}" r="18" fill="none" stroke="${col}" stroke-width="2" opacity=".5"/>`;
    }
    return s;
  };
  const cotesOv = V => {
    if (!cotes || !R.wet) return '';
    const [x0, y0, x1, y1] = R.wet;
    const cx = x1 < R.W - 0.05 ? x1 : x0,
      cy = y1 < R.D - 0.05 ? y1 : y0;
    const b = V.P(cx, cy, VH / 2);
    const dx = x1 < R.W - 0.05 ? 1 : -1,
      m = (y0 + y1) / 2;
    const d = V.P((dx > 0 ? x1 : x0) + dx * 0.3, m, 0.01);
    const pc = (x, y) => `left:${(x / V.VW) * 100}%;top:${(y / V.VH) * 100}%`;
    return `<span class="n3cote" style="${pc(b[0], b[1])};--k:#1565c0">2,25 m</span><span class="n3cote" style="${pc(d[0], d[1])};--k:#ef6c00">0,60 m</span>`;
  };
  SC.st.label = null;
  const finishDefi = () => {
    const best = score > st.vol;
    if (best) st.vol = score;
    bump(score >= 6, score * 3);
    paNote(score / 8);
    save();
  };
  const refresh = () => {
    SC.set({ vols: !defi || (last && SC.st.vols), volOnly: defi ? SC.st.volOnly : on });
    $('#sub').textContent = defi
      ? target
        ? `Point ${round + 1}/8 · ${score} réussi${score > 1 ? 's' : ''}`
        : `Terminé : ${score}/8`
      : 'Touche un mur ou le sol pour sonder';
    const side = $('#side');
    if (defi) {
      side.innerHTML = target
        ? `<div class="n3card n3target" style="--k:${VCOL[target]}"><small>Touche un point situé…</small><b>${target === 'HV' ? 'hors volume' : 'en ' + VNAME[target]}</b><p>${esc(VLONG[target])}</p></div>
  ${last ? `<div class="n3card n3fb ${last.ok ? 'ok' : 'ko'}">${last.ok ? '✓ Exact !' : `✗ Raté : ce point est en <b>${VNAME[last.v]}</b>`}</div>` : ''}
  <p class="n3hint">Les volumes sont cachés : à toi de les imaginer. Fais tourner la pièce si besoin.</p>`
        : `<div class="n3card n3score ${score >= 6 ? 'ok' : 'ko'}"><b>${score}/8 points bien placés</b><small>${score === 8 ? 'Parfait, tu vois les volumes les yeux fermés.' : score >= 6 ? 'Très bien !' : 'Révise les volumes en mode exploration, puis retente.'} Record : ${st.vol}/8</small></div>
  <div class="n3acts"><button class="btn y" id="again">Rejouer</button><button class="btn" id="exp">Explorer les volumes</button><button class="btn ghost" id="fin">Terminer</button></div>`;
      const ag = $('#again');
      if (ag) {
        ag.onclick = () => go(() => normeVol(pick(['sdb1', 'sdb2']), back, true));
        $('#exp').onclick = () => go(() => normeVol(rk, back));
        $('#fin').onclick = () => go(back);
      }
      return;
    }
    const v = probe && probe.v;
    side.innerHTML = `<div class="n3card"><b>Afficher</b><div class="n3vtog">${['V0', 'V1', 'V2'].map(k => `<button data-vt="${k}" class="${on[k] ? 'on' : ''}" style="--k:${VCOL[k]}">${VNAME[k]}</button>`).join('')}</div></div>
  ${
    v
      ? `<div class="n3card n3target" style="--k:${VCOL[v]}"><small>Le point touché est…</small><b>${v === 'HV' ? 'hors volume' : 'en ' + VNAME[v]}</b><p>${esc(VLONG[v])}${probe.z ? ` Hauteur : ${n3m(probe.z)} m.` : ''}</p>
   <div class="n3can">${TYPES.map(t => {
     const ok = BATH[t].includes(v);
     return `<span class="${ok ? 'ok' : 'ko'}">${n3Icon(t)}<b>${ok ? '✓' : '✗'}</b>${esc(EQ[t].n)}</span>`;
   }).join('')}</div>
   <p class="n3hint">${v === 'V0' ? 'IPX7 minimum, TBTS 12 V uniquement.' : v === 'V1' ? 'IPX4 au moins (IPX5 si jets) : TBTS 12 V et chauffe-eau.' : v === 'V2' ? 'IPX4 au moins : classe II, prise rasoir.' : 'Tout est permis ici, protégé par le différentiel 30 mA.'}</p></div>`
      : `<div class="n3card n3brief"><b>Comment ça marche</b><p>Touche un mur ou le sol : un repère apparaît et tu sais aussitôt dans quel volume tu es, et ce que tu as le droit d’y poser. Les cotes rappellent les deux chiffres à retenir : <b>2,25 m</b> de haut et <b>0,60 m</b> autour.</p></div>`
  }
  <div class="n3acts"><button class="btn y" id="defi">Défi éclair</button><button class="btn ghost" id="other">${rk === 'sdb1' ? 'Version douche' : 'Version baignoire'}</button></div>`;
    $$('[data-vt]', side).forEach(
      b =>
        (b.onclick = () => {
          on[b.dataset.vt] = !on[b.dataset.vt];
          refresh();
        })
    );
    $('#defi').onclick = () => go(() => normeVol(rk, back, true));
    $('#other').onclick = () => go(() => normeVol(rk === 'sdb1' ? 'sdb2' : 'sdb1', back));
  };
  target = defi ? ASK[0] : null;
  SC.st.overlay = cotesOv;
  refresh();
}
