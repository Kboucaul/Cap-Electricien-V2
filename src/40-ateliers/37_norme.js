/**
 * Atelier NF C 15-100 en 3D
 *
 * Pièces isométriques, volumes de la salle de bains, placement et chasse aux erreurs.
 */

IC.cube = '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>';
IC.rotate = '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>';
const VH = 2.25; // hauteur des volumes 1 et 2

// ---------- types d'équipements ----------
const EQ = {
  prise: { n: 'Prise 2P+T 16 A', w: 0.16, h: 0.16, info: 'prise de courant avec terre' },
  prise32: { n: 'Prise 32 A (plaque)', w: 0.18, h: 0.18, info: 'sortie de câble 32 A' },
  inter: { n: 'Interrupteur', w: 0.15, h: 0.15, info: 'commande 230 V' },
  rasoir: { n: 'Prise rasoir', w: 0.18, h: 0.16, info: 'transformateur de séparation intégré' },
  ce: { n: 'Chauffe-eau électrique', w: 0.5, h: 0.85, info: 'classe I, protégé par différentiel 30 mA' },
  seche: { n: 'Sèche-serviettes classe II', w: 0.5, h: 0.75, info: 'chauffage classe II, IPX4' },
  appl2: { n: 'Applique classe II', w: 0.4, h: 0.14, info: 'luminaire 230 V classe II, IPX4' },
  spot12: {
    n: 'Spot TBTS 12 V',
    w: 0.14,
    h: 0.14,
    info: 'très basse tension de sécurité, transformateur hors volumes'
  },
  dcl: { n: 'Point lumineux (DCL)', ceil: 1, info: 'douille DCL normalisée' },
  rj: { n: 'Prise RJ45', w: 0.15, h: 0.15, info: 'communication' },
  hotte: { n: 'Prise de hotte', w: 0.16, h: 0.16, info: 'prise 2P+T' },
  pext: { n: 'Prise extérieure', w: 0.2, h: 0.22, info: 'prise 2P+T avec clapet' },
  borne: { n: 'Wallbox 7,4 kW', w: 0.32, h: 0.45, info: 'borne de recharge mode 3' },
  prenf: {
    n: 'Prise renforcée',
    w: 0.17,
    h: 0.17,
    info: 'prise 16 A prévue pour la recharge, circuit dédié 2,5 mm² / 20 A'
  },
  aext: { n: 'Applique extérieure', w: 0.32, h: 0.3, info: 'luminaire' }
};
// ---------- les pièces ----------
// boxes : meubles [x0,y0,x1,y1,z0,z1,couleur,genre] ; wet : zone mouillée (baignoire/receveur)
const ROOMS = {
  sdb1: {
    n: 'Salle de bains avec baignoire',
    W: 2.6,
    D: 2.2,
    H: 2.5,
    floor: '#dfe7ec',
    wall: '#f4f7f9',
    wet: [0, 0, 1.7, 0.75, 0.55],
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
    boxes: [
      [0.2, 0, 2.8, 0.6, 0, 0.9, '#8d6e63', 'plan'],
      [0.6, 0.05, 1.2, 0.55, 0.9, 0.91, '#b0bec5', 'evier'],
      [1.8, 0.05, 2.4, 0.55, 0.9, 0.91, '#37474f', 'plaque'],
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
    boxes: [
      [0.6, 0.5, 2.4, 2.6, 0, 0.9, '#1565c0', 'voiture'],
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
    boxes: [[1.8, 0.6, 2.8, 1.6, 0, 0.72, '#8d6e63', 'table']]
  }
};
// ---------- volumes ----------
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
const BATH = {
  prise: ['HV'],
  inter: ['HV'],
  rasoir: ['V2', 'HV'],
  ce: ['V1', 'V2', 'HV'],
  seche: ['V2', 'HV'],
  appl2: ['V2', 'HV'],
  spot12: ['V1', 'V2', 'HV'],
  dcl: ['V2', 'HV']
};
const BATHWHY = {
  prise:
    'Les prises de courant sont interdites dans les volumes 0, 1 et 2. Seule la prise rasoir (avec transformateur de séparation) est admise en volume 2.',
  inter:
    'Les interrupteurs 230 V sont interdits dans les volumes 0, 1 et 2 : ils vont hors volume (ou en TBTS 12 V).',
  rasoir:
    'La prise rasoir à transformateur de séparation est admise en volume 2 et hors volume, jamais en volume 1.',
  ce: 'Le chauffe-eau électrique est admis jusqu’en volume 1, protégé par un différentiel 30 mA. Jamais en volume 0.',
  seche: 'Le sèche-serviettes classe II est admis en volume 2 et hors volume, pas en volume 1.',
  appl2: 'Un luminaire 230 V classe II va en volume 2 ou hors volume. En volume 1, seulement du TBTS 12 V.',
  spot12:
    'Le TBTS 12 V est admis en volume 1 (IPX4), avec son transformateur de sécurité installé hors volumes.',
  dcl: 'Point lumineux 230 V : volume 2 (classe II) ou hors volume.'
};

// ---------- projection isométrique avec rotation ----------
function isoView(R, rot, k = 62) {
  const dims = rot % 2 ? [R.D, R.W] : [R.W, R.D];
  const tr = (x, y) =>
    [
      [x, y],
      [y, R.W - x],
      [R.W - x, R.D - y],
      [R.D - y, x]
    ][rot];
  const c = 0.866,
    s = 0.5;
  const ox = dims[1] * c * k + 14,
    oy = R.H * k + 18;
  const P = (x, y, z) => {
    const [a, b] = tr(x, y);
    return [ox + (a - b) * c * k, oy + (a + b) * s * k - z * k];
  };
  const Wd = (dims[0] + dims[1]) * c * k + 28,
    Hd = oy + (dims[0] + dims[1]) * s * k + 14;
  // murs visibles : ceux dont le plan passe par a=0 ou b=0 après rotation
  const walls = [
    [0, 'y', 0],
    [1, 'x', R.W],
    [2, 'y', R.D],
    [3, 'x', 0]
  ];
  const vis = walls
    .filter(([, ax, v]) => {
      const pt = ax === 'y' ? tr(R.W / 2, v) : tr(v, R.D / 2);
      return Math.abs(pt[0]) < 1e-6 || Math.abs(pt[1]) < 1e-6;
    })
    .map(w => w[0]);
  const depth = (x, y) => {
    const [a, b] = tr(x, y);
    return a + b;
  };
  return { P, Wd, Hd, vis, depth, k };
}
const poly = (pts, st) =>
  `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" ${st}/>`;
function wallPt(R, w, u, z) {
  return [
    [u, 0, z],
    [R.W, u, z],
    [R.W - u, R.D, z],
    [0, R.D - u, z]
  ][w];
}
function wallLen(R, w) {
  return w % 2 ? R.D : R.W;
}
function boxSvg(V, b) {
  const [x0, y0, x1, y1, z0, z1, col] = b;
  const C = [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1]
  ].map(([x, y]) => [x, y]);
  // faces visibles : les deux faces verticales « avant » (plus grande profondeur) + le dessus
  const faces = [];
  for (let i = 0; i < 4; i++) {
    const a = C[i],
      b2 = C[(i + 1) % 4];
    const mid = V.depth((a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2),
      cen = V.depth((x0 + x1) / 2, (y0 + y1) / 2);
    if (mid > cen + 1e-6) faces.push([a, b2, i]);
  }
  const shade = (c, f) => `color-mix(in srgb,${c} ${f}%,#000)`;
  return (
    faces
      .map(([a, b2, i]) =>
        poly(
          [V.P(a[0], a[1], z0), V.P(b2[0], b2[1], z0), V.P(b2[0], b2[1], z1), V.P(a[0], a[1], z1)],
          `fill="${shade(col, i % 2 ? 78 : 88)}" stroke="#1d2b4f" stroke-width="1.2"`
        )
      )
      .join('') +
    poly(
      C.map(([x, y]) => V.P(x, y, z1)),
      `fill="${col}" stroke="#1d2b4f" stroke-width="1.2"`
    )
  );
}
function roomSvg(R, V, opts = {}) {
  const { P } = V;
  let s = '';
  s += poly(
    [P(0, 0, 0), P(R.W, 0, 0), P(R.W, R.D, 0), P(0, R.D, 0)],
    `fill="${R.floor}" stroke="#1d2b4f" stroke-width="1.5"`
  );
  // carrelage au sol
  for (let x = 0.4; x < R.W; x += 0.4)
    s += `<path d="M${P(x, 0, 0)}L${P(x, R.D, 0)}" stroke="#0002" stroke-width=".7"/>`;
  for (let y = 0.4; y < R.D; y += 0.4)
    s += `<path d="M${P(0, y, 0)}L${P(R.W, y, 0)}" stroke="#0002" stroke-width=".7"/>`;
  for (const w of V.vis) {
    const L = wallLen(R, w),
      a = wallPt(R, w, 0, 0),
      b = wallPt(R, w, L, 0),
      c = wallPt(R, w, L, R.H),
      d = wallPt(R, w, 0, R.H);
    s += poly(
      [P(...a), P(...b), P(...c), P(...d)],
      `fill="${R.wall}" stroke="#1d2b4f" stroke-width="1.5" style="filter:brightness(${w % 2 ? 0.97 : 1.0})"`
    );
    if (R.wet)
      for (let z = 0.2; z < 2; z += 0.2) {
        const p1 = wallPt(R, w, 0, z),
          p2 = wallPt(R, w, L, z);
        s += `<path d="M${P(...p1)}L${P(...p2)}" stroke="#0001" stroke-width=".7"/>`;
      }
  }
  const bx = [...R.boxes].sort(
    (a, b) => V.depth((a[0] + a[2]) / 2, (a[1] + a[3]) / 2) - V.depth((b[0] + b[2]) / 2, (b[1] + b[3]) / 2)
  );
  for (const b of bx) {
    s += boxSvg(V, b);
    if (b[7] === 'bain')
      s += poly(
        [
          [b[0] + 0.08, b[1] + 0.08],
          [b[2] - 0.08, b[1] + 0.08],
          [b[2] - 0.08, b[3] - 0.08],
          [b[0] + 0.08, b[3] - 0.08]
        ].map(([x, y]) => P(x, y, b[5])),
        'fill="#cfe8f5" stroke="#1d2b4f" stroke-width="1"'
      );
    if (b[7] === 'plaque')
      [
        [0.15, 0.15],
        [0.45, 0.15],
        [0.15, 0.4],
        [0.45, 0.4]
      ].forEach(([dx, dy]) => {
        const [cx, cy] = P(b[0] + dx, b[1] + dy, b[5]);
        s += `<ellipse cx="${cx}" cy="${cy}" rx="7" ry="4" fill="none" stroke="#ff7043" stroke-width="1.5"/>`;
      });
    if (b[7] === 'evier') {
      const [cx, cy] = P((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, b[5]);
      s += `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="7" fill="#90a4ae" stroke="#1d2b4f"/>`;
    }
    if (b[7] === 'douche') {
      const [x0, y0, x1, y1] = b;
      const ws = [
        [x0, y1],
        [x1, y1]
      ];
      s += poly(
        [P(x0, y1, 0.08), P(x1, y1, 0.08), P(x1, y1, 2), P(x0, y1, 2)],
        'fill="#b3e5fc55" stroke="#4fc3f7" stroke-width="1.5"'
      );
    }
    if (b[7] === 'lavabo') {
      const [cx, cy] = P((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, b[5]);
      s += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="6" fill="#fff" stroke="#1d2b4f"/>`;
    }
    if (b[7] === 'voiture') {
      const [cx, cy] = P((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, b[5]);
      s += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" style="font:900 12px Nunito;fill:#fff">VE</text>`;
    }
    if (b[7] === 'lavelinge') {
      const [cx, cy] = P(b[2], (b[1] + b[3]) / 2, 0.45);
      s += `<ellipse cx="${cx}" cy="${cy}" rx="9" ry="11" fill="#90a4ae" stroke="#1d2b4f"/>`;
    }
  }
  if (opts.vols && R.wet) s += volSvg(R, V);
  return s;
}
function volSvg(R, V) {
  const [x0, y0, x1, y1, rim] = R.wet,
    cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const B = (a, b, c, d, z0, z1, col, lab) => {
    const C = [
      [a, b],
      [c, b],
      [c, d],
      [a, d]
    ];
    let s = '';
    for (let i = 0; i < 4; i++) {
      const p = C[i],
        q = C[(i + 1) % 4];
      s += poly(
        [V.P(p[0], p[1], z0), V.P(q[0], q[1], z0), V.P(q[0], q[1], z1), V.P(p[0], p[1], z1)],
        `fill="${col}" fill-opacity=".10" stroke="${col}" stroke-width="1.2" stroke-dasharray="4 3"`
      );
    }
    s += poly(
      C.map(([x, y]) => V.P(x, y, z1)),
      `fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="1.5"`
    );
    const [tx, ty] = lab === 'Volume 2' ? V.P(c - 0.25, d - 0.25, z1) : V.P((a + c) / 2, (b + d) / 2, z1);
    return (
      s + `<text x="${tx}" y="${ty + 4}" text-anchor="middle" class="vlab" style="fill:${col}">${lab}</text>`
    );
  };
  return (
    B(
      cl(x0 - 0.6, 0, R.W),
      cl(y0 - 0.6, 0, R.D),
      cl(x1 + 0.6, 0, R.W),
      cl(y1 + 0.6, 0, R.D),
      0,
      VH,
      '#f57c00',
      'Volume 2'
    ) +
    B(x0, y0, x1, y1, rim, VH, '#1565c0', 'Volume 1') +
    B(x0 + 0.05, y0 + 0.05, x1 - 0.05, y1 - 0.05, 0, rim, '#c62828', 'V0')
  );
}
// un équipement dessiné sur un mur (ou au plafond)
function eqSvg(R, V, it, st = '') {
  const T = EQ[it.t];
  if (T.ceil) {
    const [cx, cy] = V.P(it.x, it.y, R.H),
      [bx, by] = V.P(it.x, it.y, R.H - 0.35);
    const bad = it.nodcl;
    return `<g class="eq ${st}" data-i="${it.i}"><path d="M${cx} ${cy}L${bx} ${by}" stroke="#1d2b4f" stroke-width="1.5"/>${bad ? `<path d="M${bx - 6} ${by - 2}l4 4 4-6 4 6" stroke="#d32f2f" stroke-width="2" fill="none"/><rect x="${bx - 5}" y="${by - 1}" width="10" height="5" fill="#fff" stroke="#1d2b4f"/>` : `<path d="M${bx - 12} ${by + 9}L${bx} ${by}L${bx + 12} ${by + 9}Z" fill="#fff59d" stroke="#1d2b4f" stroke-width="1.5"/>`}<circle class="hit" cx="${bx}" cy="${by + 3}" r="17"/></g>`;
  }
  const L = wallLen(R, it.w),
    w = T.w,
    h = T.h,
    P = (du, dz) => V.P(...wallPt(R, it.w, Math.max(0, Math.min(L, it.u + du)), it.z + dz));
  const quad = (a, b, c, d, f, sw = 1.3) =>
    poly([P(a, c), P(b, c), P(b, d), P(a, d)], `fill="${f}" stroke="#1d2b4f" stroke-width="${sw}"`);
  let g = '';
  switch (it.t) {
    case 'prise':
    case 'hotte':
    case 'prise32':
    case 'pext':
      g =
        (it.reel
          ? `<ellipse cx="${P(0.25, -0.45)[0]}" cy="${P(0.25, -0.45)[1]}" rx="12" ry="12" fill="#ff7043" stroke="#1d2b4f" stroke-width="1.5"/><path d="M${P(0, -0.05)}Q${P(0.1, -0.3)} ${P(0.25, -0.38)}" stroke="#1d2b4f" stroke-width="2" fill="none"/>`
          : '') +
        quad(-w / 2, w / 2, -h / 2, h / 2, it.t === 'pext' ? (it.ipbad ? '#fff' : '#90a4ae') : '#fff', 1.4) +
        (it.t === 'pext' && !it.ipbad ? quad(-w / 2, w / 2, h / 2 - 0.02, h / 2 + 0.03, '#607d8b') : '') +
        `<circle cx="${P(-w * 0.25, 0)[0]}" cy="${P(-w * 0.25, 0)[1]}" r="2.6" fill="#1d2b4f"/><circle cx="${P(w * 0.25, 0)[0]}" cy="${P(w * 0.25, 0)[1]}" r="2.6" fill="#1d2b4f"/>` +
        (it.noterre
          ? ''
          : `<path d="M${P(0, h * 0.36)}L${P(0, h * 0.16)}" stroke="#1d2b4f" stroke-width="2.6"/>`) +
        (it.multi
          ? quad(-0.18, 0.18, -0.25, -0.19, '#fff', 1.2) +
            `<path d="M${P(0, -0.06)}L${P(0, -0.19)}" stroke="#1d2b4f" stroke-width="1.6"/>`
          : '');
      break;
    case 'inter':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, '#fff') +
        quad(-w * 0.22, w * 0.22, -h * 0.32, h * 0.32, '#cfd8dc');
      break;
    case 'rasoir':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, '#e3f2fd') +
        `<path d="M${P(-w * 0.22, h * 0.15)}L${P(-w * 0.22, -h * 0.2)}M${P(w * 0.22, h * 0.15)}L${P(w * 0.22, -h * 0.2)}" stroke="#1d2b4f" stroke-width="2.2"/>`;
      break;
    case 'rj':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, '#fff') +
        quad(-w * 0.25, w * 0.25, -h * 0.22, h * 0.18, '#78909c');
      break;
    case 'ce':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, '#fafafa', 1.6) +
        quad(-w / 2, w / 2, -h / 2, -h / 2 + 0.06, '#b0bec5');
      break;
    case 'seche': {
      g =
        quad(-w / 2, -w / 2 + 0.03, -h / 2, h / 2, '#eceff1') +
        quad(w / 2 - 0.03, w / 2, -h / 2, h / 2, '#eceff1');
      for (let k = -h / 2 + 0.06; k < h / 2; k += 0.09) g += quad(-w / 2, w / 2, k, k + 0.025, '#eceff1', 1);
      break;
    }
    case 'appl2':
    case 'aext':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, it.ipbad ? '#fff' : '#fff59d', 1.4) +
        (it.t === 'aext' && !it.ipbad ? quad(-w / 2, w / 2, -h / 2, -h / 2 + 0.03, '#607d8b') : '');
      break;
    case 'spot12':
      g = quad(-w / 2, w / 2, -h / 2, h / 2, '#fff59d');
      break;
    case 'borne':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, '#e8f5e9', 1.6) +
        quad(-w * 0.3, w * 0.3, h * 0.05, h * 0.35, it.idac || it.share ? '#cfd8dc' : '#4caf50') +
        `<path d="M${P(w * 0.3, -h * 0.3)}Q${P(w * 0.6, -h * 1.2)} ${P(w * 0.1, -h * 1.6)}" fill="none" stroke="#1d2b4f" stroke-width="2.5"/>`;
      break;
    case 'prenf':
      g =
        quad(-w / 2, w / 2, -h / 2, h / 2, '#bbdefb', 1.5) +
        `<circle cx="${P(-w * 0.25, 0)[0]}" cy="${P(-w * 0.25, 0)[1]}" r="2.6" fill="#1d2b4f"/><circle cx="${P(w * 0.25, 0)[0]}" cy="${P(w * 0.25, 0)[1]}" r="2.6" fill="#1d2b4f"/><path d="M${P(0, h * 0.36)}L${P(0, h * 0.16)}" stroke="#1d2b4f" stroke-width="2.6"/>`;
      break;
  }
  const [cx, cy] = P(0, 0);
  return `<g class="eq ${st}" data-i="${it.i}">${g}<circle class="hit" cx="${cx}" cy="${cy}" r="${Math.max(16, (T.w || 0.1) * V.k * 0.5)}"/></g>`;
}
function eqPos(R, it) {
  if (EQ[it.t].ceil) return { x: it.x, y: it.y, z: R.H };
  const [x, y, z] = wallPt(R, it.w, it.u, it.z);
  return { x, y, z };
}
function eqDesc(R, it) {
  const T = EQ[it.t];
  const parts = [T.info];
  if (!T.ceil) parts.push(`axe à ${fr(it.z, 2)} m du sol`);
  if (it.noterre) parts.push('SANS borne de terre');
  if (it.ipbad) parts.push('IP20 (intérieur)');
  else if (it.t === 'pext' || it.t === 'aext') parts.push('IP44');
  if (it.nodcl) parts.push('fils raccordés par un domino, sans DCL');
  if (it.multi) parts.push('le four est branché sur une multiprise');
  if (it.t === 'borne')
    parts.push(
      it.share ? 'raccordée sur le circuit des prises du garage' : 'circuit dédié 32 A / 6 mm²',
      it.idac
        ? 'différentiel 30 mA de type AC'
        : 'différentiel 30 mA type A (détection 6 mA DC dans la borne)'
    );
  if (it.reel) parts.push('la voiture est rechargée par un enrouleur branché dessus');
  if (it.above)
    parts.push('juste au-dessus ' + (it.above === 'evier' ? "de l'évier" : 'des plaques de cuisson'));
  return T.n + ' · ' + parts.join(' · ');
}

// ---------- scénarios « trouve les erreurs » ----------
function slotsFor(R, rot, levels = [0.3, 1.1, 1.9]) {
  const out = [],
    walls = rot === 'all' ? [0, 1, 2, 3] : isoView(R, rot).vis;
  for (const w of walls) {
    const L = wallLen(R, w);
    for (let u = 0.3; u <= L - 0.25; u += 0.4)
      for (const z of levels) {
        const p = { w, u: +u.toFixed(2), z };
        const q = wallPt(R, w, p.u, z);
        const blocked = R.boxes.some(
          b =>
            q[0] >= b[0] - 0.05 &&
            q[0] <= b[2] + 0.05 &&
            q[1] >= b[1] - 0.05 &&
            q[1] <= b[3] + 0.05 &&
            z <= b[5] + 0.1
        );
        if (!blocked) out.push(p);
      }
  }
  return out;
}
function genErrors(rk) {
  const R = ROOMS[rk],
    rot = 0,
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
  const pickSlot = pred => {
    const S2 = shuf(slotsFor(R, 'all')).filter(
      s =>
        pred(s) &&
        !items.some(it => it.w === s.w && Math.abs(it.u - s.u) < 0.35 && Math.abs(it.z - s.z) < 0.5)
    );
    return S2[0];
  };
  if (R.wet) {
    const want = [
      ['prise', 1],
      ['inter', 1],
      ['rasoir', 1],
      ['ce', 1],
      ['seche', 1],
      ['appl2', 1]
    ];
    const nErr = ri(2, 3),
      errTypes = shuf(['prise', 'inter', 'rasoir', 'seche', 'appl2']).slice(0, nErr);
    for (const [t] of want) {
      const bad = errTypes.includes(t);
      const ok = v => (bad ? !BATH[t].includes(v) && v !== 'V0' : BATH[t].includes(v));
      const s = pickSlot(sl => {
        const p = wallPt(R, sl.w, sl.u, sl.z);
        const v = volOf(R, { x: p[0], y: p[1], z: sl.z });
        return (
          ok(v) &&
          (t === 'ce'
            ? sl.z >= 1.5
            : t === 'seche'
              ? sl.z === 1.1
              : t === 'prise' || t === 'inter'
                ? sl.z <= 1.1
                : true)
        );
      });
      if (!s) continue;
      const o = { t, ...s, z: t === 'ce' ? 1.7 : t === 'seche' ? 1.1 : s.z };
      const p = eqPos(R, o),
        v = volOf(R, p);
      add(o, bad ? `${EQ[t].n} en ${VNAME[v]} : ${BATHWHY[t]}` : null);
    }
    add({ t: 'dcl', x: R.W - 0.5, y: R.D - 0.5 });
  } else if (rk === 'garage') {
    let errs2 = shuf(['idac', 'share', 'reel', 'noterre', 'basse', 'nodcl']).slice(0, ri(2, 3));
    if (errs2.includes('basse') && errs2.includes('noterre'))
      errs2 = errs2
        .filter(x => x !== 'basse')
        .concat(['idac', 'reel', 'nodcl'].find(x => !errs2.includes(x)));
    if (errs2.includes('idac') && errs2.includes('share'))
      errs2 = errs2
        .filter(x => x !== 'share')
        .concat(['reel', 'nodcl', 'noterre'].find(x => !errs2.includes(x)));
    const ac = errs2.includes('idac'),
      sh = errs2.includes('share') && !ac;
    add(
      { t: 'borne', w: 3, u: 1.6, z: 1.2, idac: ac, share: sh },
      ac
        ? 'Un différentiel de type AC est inadapté à une borne : type A si la borne détecte le courant continu 6 mA, sinon type B.'
        : sh
          ? 'Une borne de recharge doit avoir son propre circuit dédié (32 A / 6 mm² pour 7,4 kW), jamais sur le circuit des prises.'
          : null
    );
    add({ t: 'prenf', w: 0, u: 0.4, z: 0.6 });
    add(
      { t: 'prise', w: 0, u: 1.6, z: 1.1, reel: errs2.includes('reel') },
      errs2.includes('reel')
        ? 'On ne recharge jamais une voiture avec une rallonge ou un enrouleur : échauffement pendant des heures.'
        : null
    );
    add(
      {
        t: 'prise',
        w: 0,
        u: 2.4,
        z: errs2.includes('basse') ? 0.03 : 0.3,
        noterre: errs2.includes('noterre')
      },
      errs2.includes('basse') && errs2.includes('noterre')
        ? 'Prise sans terre et trop basse : toutes les prises 16 A ont une borne de terre, et leur axe est à 5 cm au moins du sol.'
        : errs2.includes('basse')
          ? "L'axe d'une prise 16 A doit être à 5 cm au moins du sol."
          : errs2.includes('noterre')
            ? 'Toutes les prises 16 A doivent avoir une borne de terre (2P+T).'
            : null
    );
    add({ t: 'inter', w: 3, u: 2.6, z: 1.1 });
    add(
      { t: 'dcl', x: 1.5, y: 1.5, nodcl: errs2.includes('nodcl') },
      errs2.includes('nodcl')
        ? 'Chaque point lumineux doit être équipé d\u2019un DCL (douille normalisée), pas de fils nus dans un domino.'
        : null
    );
  } else if (rk === 'cuisine') {
    const plan = [0.45, 0.9, 1.5, 2.1, 2.6]; // 0,9 = évier ; 2,1 = plaques
    const errs2 = shuf(['evier', 'plaque', 'noterre', 'basse', 'nodcl', 'multi']).slice(0, ri(2, 3));
    for (const u of plan) {
      const above = u === 0.9 ? 'evier' : u === 2.1 ? 'plaque' : null;
      if (above && !errs2.includes(above)) continue;
      add(
        { t: 'prise', w: 0, u, z: 1.15, above },
        above
          ? "Aucune prise ne doit être placée au-dessus d'un évier ou d'une plaque de cuisson (projections d'eau, chaleur)."
          : null
      );
    }
    const pn = items.find(it => !it.above);
    if (errs2.includes('noterre') && pn) {
      pn.noterre = true;
      pn.err = 'Toutes les prises 16 A doivent avoir une borne de terre (2P+T).';
      errs.push(pn);
    }
    add(
      { t: 'prise', w: 3, u: 0.6, z: errs2.includes('basse') ? 0.03 : 0.3, multi: errs2.includes('multi') },
      errs2.includes('basse')
        ? "L'axe d'une prise 16 A doit être à 5 cm au moins du sol (12 cm pour une prise 32 A)."
        : errs2.includes('multi')
          ? 'Le four doit avoir son propre circuit et sa propre prise : jamais de multiprise.'
          : null
    );
    if (errs2.includes('basse') && errs2.includes('multi')) {
      items[items.length - 1].multi = false;
      add(
        { t: 'prise', w: 3, u: 1.4, z: 0.3, multi: true },
        'Le four doit avoir son propre circuit et sa propre prise : jamais de multiprise.'
      );
    }
    add({ t: 'hotte', w: 0, u: 2.1, z: 1.9 });
    add({ t: 'inter', w: 3, u: 2.2, z: 1.1 });
    add(
      { t: 'dcl', x: 1.6, y: 1.5, nodcl: errs2.includes('nodcl') },
      errs2.includes('nodcl')
        ? 'Chaque point lumineux doit être équipé d’un DCL (douille normalisée), pas de fils nus dans un domino.'
        : null
    );
  } else {
    const ext = rk === 'terrasse';
    const cand = ext ? ['ipext', 'ipapp', 'noterre', 'basse'] : ['noterre', 'basse', 'nodcl', 'haut'];
    const errs2 = shuf(cand).slice(0, ri(2, 3));
    const sl = shuf(slotsFor(R, 'all', [0.3])).slice(0, ext ? 3 : 4);
    sl.forEach((s, k) => add({ t: ext ? 'pext' : 'prise', ...s }));
    const pr = items.filter(it => it.t === 'prise' || it.t === 'pext');
    if (errs2.includes('noterre') && pr[0]) {
      pr[0].noterre = true;
      pr[0].err = 'Toutes les prises 16 A doivent avoir une borne de terre (2P+T).';
      errs.push(pr[0]);
    }
    if (errs2.includes('basse') && pr[1]) {
      pr[1].z = 0.03;
      pr[1].err = "L'axe d'une prise 16 A doit être à 5 cm au moins du sol.";
      errs.push(pr[1]);
    }
    if (errs2.includes('ipext') && pr.find(p => !p.err)) {
      const p = pr.find(p => !p.err);
      p.ipbad = true;
      p.err =
        'À l’extérieur, une prise doit être protégée contre les projections : IP44 au minimum (prise à clapet).';
      errs.push(p);
    }
    const ws = slotsFor(R, 'all', [1.1]).filter(
      s => !items.some(it => it.w === s.w && Math.abs(it.u - s.u) < 0.4)
    );
    if (ext) {
      const a = ws[0];
      if (a)
        add(
          { t: 'aext', ...a, z: 1.9, ipbad: errs2.includes('ipapp') },
          errs2.includes('ipapp')
            ? 'Un luminaire extérieur exposé à la pluie doit être au moins IP44 (protégé contre les projections d’eau).'
            : null
        );
      const b2 = ws.find(x => x !== a && !(x.w === a.w && Math.abs(x.u - a.u) < 0.6));
      if (b2) add({ t: 'aext', ...b2, z: 1.9 });
    } else {
      const a = ws[0];
      if (a)
        add(
          { t: 'inter', ...a, z: errs2.includes('haut') ? 1.6 : 1.1 },
          errs2.includes('haut')
            ? 'Dans un logement neuf, les interrupteurs doivent être entre 0,90 m et 1,30 m du sol (accessibilité).'
            : null
        );
      const b = ws[3] || ws[1];
      if (b) add({ t: 'rj', ...b, z: 0.3 });
      add(
        { t: 'dcl', x: R.W / 2, y: R.D / 2, nodcl: errs2.includes('nodcl') },
        errs2.includes('nodcl')
          ? 'Chaque point lumineux doit être équipé d’un DCL (douille normalisée), pas de fils nus dans un domino.'
          : null
      );
    }
  }
  return { rk, items, errs };
}

// ---------- accueil de l'atelier ----------
function normeHome(back = home) {
  const st = S.norme || (S.norme = { n: 0, perfect: 0, place: 0 });
  app.innerHTML = `<div class="wrap" style="--c:#00838f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Atelier NF C 15-100</h2><p style="margin:6px 0 0;font-weight:700">Des pièces en 3D : tourne-les, regarde les volumes de la salle de bains, place les équipements et traque les non-conformités comme un vrai contrôleur.</p>
 <div class="ascstats"><div><b>${st.n}</b><small>pièces contrôlées</small></div><div><b>${st.perfect}</b><small>sans faute</small></div><div><b>${st.place}</b><small>salles de bains équipées</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="pl"><span class="gi">${ic('cube')}</span><span><b>Équipe la salle de bains</b><small>place prise, interrupteur, chauffe-eau, sèche-serviettes… au bon endroit selon les volumes</small></span></button>
  <button class="game big" id="er"><span class="gi">${ic('err')}</span><span><b>Le contrôleur : trouve les erreurs</b><small>une pièce au hasard avec 2 ou 3 non-conformités cachées</small></span></button></div>
 <h3 class="sec" style="font-size:24px">Choisir la pièce à contrôler</h3>
 <div class="games">${Object.entries(ROOMS)
   .map(
     ([k, r]) =>
       `<button class="game" data-r="${k}"><span class="gi">${ic('cube')}</span><span><b>${esc(r.n)}</b><small>${r.wet ? 'volumes 0, 1, 2' : k === 'garage' ? 'borne, prise renforcée, différentiels' : k === 'cuisine' ? 'plan de travail, évier, plaques, four' : k === 'terrasse' ? 'indices IP à l’extérieur' : 'prises, hauteurs, DCL'}</small></span></button>`
   )
   .join('')}</div>
 <details class="note" style="margin-top:14px"><summary style="font-weight:800">Mémo des règles utilisées</summary><ul class="chk">
 <li><b>Volume 0</b> : intérieur de la baignoire ou du receveur. <b>Volume 1</b> : au-dessus, jusqu'à 2,25 m. <b>Volume 2</b> : 0,60 m autour du volume 1, jusqu'à 2,25 m. Le lavabo seul ne crée aucun volume.</li>
 <li>Prises 2P+T et interrupteurs : hors volume uniquement. Prise rasoir : volume 2. Chauffe-eau : jusqu'en volume 1. Luminaire et sèche-serviettes classe II : volume 2. TBTS 12 V : volume 1.</li>
 <li>Cuisine : jamais de prise au-dessus de l'évier ou des plaques ; four, lave-vaisselle, plaque sur circuits spécialisés.</li>
 <li>Garage : borne sur circuit dédié (32 A / 6 mm² pour 7,4 kW), différentiel type A avec détection DC dans la borne (sinon type B), jamais d'enrouleur pour la voiture.</li>
 <li>Toutes les prises 16 A avec terre ; axe à 5 cm au moins du sol (12 cm en 32 A). Interrupteurs entre 0,90 et 1,30 m (logement neuf). Un DCL à chaque point lumineux. Dehors : IP44 au moins.</li></ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const me = () => normeHome(back);
  $('#pl').onclick = () => go(() => normePlace(pick(['sdb1', 'sdb2']), me));
  $('#er').onclick = () => go(() => normeErr(pick(Object.keys(ROOMS)), me));
  $$('[data-r]').forEach(b => (b.onclick = () => go(() => normeErr(b.dataset.r, me))));
}

// ---------- mode « trouve les erreurs » ----------
function normeErr(rk, back) {
  const R = ROOMS[rk],
    G = genErrors(rk);
  let rot = 0,
    sel = new Set(),
    done = false,
    info = null,
    vols = false;
  const st = S.norme || (S.norme = { n: 0, perfect: 0, place: 0 });
  const draw = () => {
    const V = isoView(R, rot);
    const vis = G.items.filter(it => EQ[it.t].ceil || V.vis.includes(it.w));
    const hidden = G.items.length - vis.length;
    const eqs = vis
      .map(it =>
        eqSvg(
          R,
          V,
          it,
          (sel.has(it.i) ? 'sel ' : '') +
            (done ? (it.err ? (sel.has(it.i) ? 'found' : 'miss') : sel.has(it.i) ? 'wrong' : '') : '')
        )
      )
      .join('');
    app.innerHTML = `<div class="wrap player" style="--c:#00838f"><div class="phead"><button class="x" id="quit">${ic('x')}</button><div class="alt"><b>${esc(R.n)}</b><small>${done ? 'correction' : 'touche les équipements non conformes'}</small></div></div>
  <div class="iso"><svg viewBox="0 0 ${V.Wd} ${V.Hd}" id="sv">${roomSvg(R, V, { vols: vols || (done && R.wet) })}${eqs}</svg>
   <div class="isobar"><button class="btn ghost" id="rot">${ic('rotate')} Tourner</button>${R.wet ? `<button class="btn ${vols ? 'y' : 'ghost'}" id="vol">Volumes</button>` : ''}<span>${hidden ? `${hidden} équipement${hidden > 1 ? 's' : ''} sur les murs cachés : tourne la pièce !` : 'Tous les murs équipés sont visibles.'}</span></div></div>
  <div class="note" id="inf" style="margin-top:10px;font-weight:700;min-height:48px">${info != null ? infoH(G.items[info]) : 'Touche un équipement pour voir sa fiche. Touche-le encore pour le marquer comme non conforme.'}</div>
  <div id="res"></div>
  <div class="acts">${done ? '<button class="btn" id="fin">Terminer</button><button class="btn y" id="nx">Pièce suivante</button>' : `<button class="btn y" id="ok">J'ai fini mon contrôle (${sel.size} marqué${sel.size > 1 ? 's' : ''})</button>`}</div></div>`;
    $('#quit').onclick = () => go(back);
    $('#rot').onclick = () => {
      rot = (rot + 1) % 4;
      draw();
    };
    const vb = $('#vol');
    if (vb)
      vb.onclick = () => {
        vols = !vols;
        draw();
      };
    $$('.eq').forEach(
      g =>
        (g.onclick = () => {
          const i = +g.dataset.i;
          if (!done) {
            if (info === i) sel.has(i) ? sel.delete(i) : sel.add(i);
          }
          info = i;
          draw();
        })
    );
    if (done) {
      $('#fin').onclick = () => go(back);
      $('#nx').onclick = () => go(() => normeErr(pick(Object.keys(ROOMS)), back));
    } else $('#ok').onclick = finish;
    if (done) res();
  };
  const infoH = it => {
    const v = R.wet ? volOf(R, eqPos(R, it)) : null;
    return `${esc(eqDesc(R, it))}${R.wet && (vols || done) ? ` · <b>${VNAME[v]}</b>` : ''}${done ? `<br>${it.err ? `<span style="color:var(--ko)">✗ Non conforme : ${esc(it.err)}</span>` : `<span style="color:var(--ok)">✓ Conforme.</span>`}` : `<br><small style="color:var(--ink2)">${sel.has(it.i) ? 'Marqué comme non conforme (touche encore pour enlever).' : 'Touche encore pour le marquer comme non conforme.'}</small>`}`;
  };
  const res = () => {
    const found = G.errs.filter(e => sel.has(e.i)).length,
      wrong = [...sel].filter(i => !G.items[i].err).length;
    $('#res').innerHTML =
      `<div class="fb ${found === G.errs.length && !wrong ? 'ok' : 'ko'}">${found} / ${G.errs.length} erreur${G.errs.length > 1 ? 's' : ''} trouvée${found > 1 ? 's' : ''}${wrong ? ` · ${wrong} équipement${wrong > 1 ? 's' : ''} conforme${wrong > 1 ? 's' : ''} marqué${wrong > 1 ? 's' : ''} à tort` : ''}<ul class="chk ex">${G.errs.map(e => `<li>${sel.has(e.i) ? '✓' : '⚠ Manqué :'} ${esc(EQ[e.t].n)} — ${esc(e.err)}</li>`).join('')}</ul></div>`;
  };
  const finish = () => {
    done = true;
    const found = G.errs.filter(e => sel.has(e.i)).length,
      wrong = [...sel].filter(i => !G.items[i].err).length;
    st.n++;
    if (found === G.errs.length && !wrong) st.perfect++;
    bump(found === G.errs.length && !wrong, found * 5);
    draw();
    $('#res').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  draw();
}

// ---------- mode « équipe la salle de bains » ----------
function normePlace(rk, back) {
  const R = ROOMS[rk];
  let rot = 0,
    cur = 'prise',
    placed = {},
    done = false,
    vols = false,
    msg = '';
  const st = S.norme || (S.norme = { n: 0, perfect: 0, place: 0 });
  const TODO = ['prise', 'inter', 'rasoir', 'ce', 'seche', 'appl2'];
  const LV = { prise: [0.3, 1.1], inter: [1.1], rasoir: [1.1, 1.5], ce: [1.7], seche: [1.1], appl2: [1.9] };
  const draw = () => {
    const V = isoView(R, rot);
    const slots = done
      ? []
      : slotsFor(R, rot, LV[cur]).filter(
          s =>
            !Object.values(placed).some(
              p => p.w === s.w && Math.abs(p.u - s.u) < 0.3 && Math.abs(p.z - s.z) < 0.4
            )
        );
    const items = Object.entries(placed).map(([t, p], i) => ({ t, ...p, i }));
    const verdict = it => {
      const v = volOf(R, eqPos(R, it));
      return BATH[it.t].includes(v);
    };
    const eqs = items
      .filter(it => V.vis.includes(it.w))
      .map(it => eqSvg(R, V, it, done ? (verdict(it) ? 'found' : 'miss') : ''))
      .join('');
    const dots = slots
      .map((s, k) => {
        const [x, y] = V.P(...wallPt(R, s.w, s.u, s.z));
        return `<g class="slot" data-s="${k}"><circle cx="${x}" cy="${y}" r="6"/><circle cx="${x}" cy="${y}" r="16" fill="transparent"/></g>`;
      })
      .join('');
    app.innerHTML = `<div class="wrap player" style="--c:#00838f"><div class="phead"><button class="x" id="quit">${ic('x')}</button><div class="alt"><b>Équipe la salle de bains</b><small>${esc(R.n)} · ${Object.keys(placed).length}/${TODO.length} posés</small></div></div>
  <div class="eqpal">${TODO.map(t => `<button data-t="${t}" class="${cur === t ? 'on' : ''} ${placed[t] ? 'done' : ''}">${placed[t] ? '✓ ' : ''}${esc(EQ[t].n)}</button>`).join('')}</div>
  <div class="iso"><svg viewBox="0 0 ${V.Wd} ${V.Hd}">${roomSvg(R, V, { vols: vols || done })}${eqs}${dots}</svg>
   <div class="isobar"><button class="btn ghost" id="rot">${ic('rotate')} Tourner</button><button class="btn ${vols ? 'y' : 'ghost'}" id="vol">Volumes${vols ? '' : ' (aide)'}</button><span>${done ? '' : `Pose : <b>${esc(EQ[cur].n)}</b> · touche un point du mur`}</span></div></div>
  <div id="res">${msg}</div>
  <div class="acts">${done ? '<button class="btn" id="fin">Terminer</button><button class="btn y" id="nx">Autre salle de bains</button>' : `<button class="btn y" id="ok" ${Object.keys(placed).length === TODO.length ? '' : 'disabled'}>Faire contrôler</button>`}</div></div>`;
    $('#quit').onclick = () => go(back);
    $('#rot').onclick = () => {
      rot = (rot + 1) % 4;
      draw();
    };
    $('#vol').onclick = () => {
      vols = !vols;
      draw();
    };
    $$('[data-t]').forEach(
      b =>
        (b.onclick = () => {
          if (done) return;
          cur = b.dataset.t;
          draw();
        })
    );
    $$('.slot').forEach(
      g =>
        (g.onclick = () => {
          const s = slots[+g.dataset.s];
          placed[cur] = { ...s };
          const nx = TODO.find(t => !placed[t]);
          if (nx) cur = nx;
          msg = '';
          draw();
        })
    );
    if (done) {
      $('#fin').onclick = () => go(back);
      $('#nx').onclick = () => go(() => normePlace(rk === 'sdb1' ? 'sdb2' : 'sdb1', back));
    } else
      $('#ok').onclick = () => {
        done = true;
        const bad = items.filter(it => !verdict(it));
        if (!bad.length) {
          st.place++;
        }
        bump(!bad.length, (TODO.length - bad.length) * 4);
        save();
        msg = `<div class="fb ${bad.length ? 'ko' : 'ok'}">${bad.length ? `${bad.length} équipement${bad.length > 1 ? 's' : ''} mal placé${bad.length > 1 ? 's' : ''}${vols ? '' : ''} :` : 'Salle de bains conforme, bravo ! ' + starsH(vols ? 2 : 3)}<ul class="chk ex">${items
          .map(it => {
            const v = volOf(R, eqPos(R, it));
            return `<li>${verdict(it) ? '✓' : '✗'} ${esc(EQ[it.t].n)} en <b>${VNAME[v]}</b>${verdict(it) ? '' : ' — ' + esc(BATHWHY[it.t])}</li>`;
          })
          .join('')}</ul></div>`;
        draw();
        $('#res').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
  };
  draw();
}
