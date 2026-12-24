/**
 * Survolté, le monde en 3D (three.js, chargé par l3Load)
 *
 * runWorld(host) construit le décor, les personnages et les objets, sans règle du jeu (voir 46b_survolte_jeu.js).
 * Coordonnées : tout ce qui est posé sur la piste a une distance s ; la piste entière avance d'un bloc (z = m - s),
 * le coureur reste en z = 0. Chaque objet est fondu en un seul maillage (runFuse) pour rester fluide sur téléphone.
 */

/** Tenues du vestiaire : casque, gilet, pantalon, manches, bandoulière, éclats. */
const RUN_TEN = [
  { id: 'base', n: 'Apprenti', p: 0, c: ['#ffcf1a', '#ff6a1a', '#26345f', '#33406e', '#2f8fdc'] },
  {
    id: 'noel',
    n: 'Lutin de Noël',
    p: 0,
    noel: 1,
    c: ['#d8232f', '#d8232f', '#1c6b3a', '#d8232f', '#3aa655']
  },
  { id: 'ligne', n: 'Monteur de lignes', p: 150, c: ['#2b78d8', '#d8f02b', '#1d2b4f', '#1d2b4f', '#e0382f'] },
  {
    id: 'nuit',
    n: 'Équipe de nuit',
    p: 300,
    neon: '#35e0ff',
    c: ['#15182c', '#15182c', '#15182c', '#15182c', '#35e0ff']
  },
  {
    id: 'arc',
    n: 'Tenue arc flash',
    p: 500,
    visiere: 1,
    c: ['#8d97a8', '#8d97a8', '#6a7487', '#8d97a8', '#ffb300']
  },
  {
    id: 'led',
    n: 'Tête d’ampoule',
    p: 800,
    ampoule: 1,
    c: ['#fff3bf', '#2456a8', '#1d2b4f', '#2456a8', '#ffcf1a']
  },
  {
    id: 'robot',
    n: 'Robo-élec',
    p: 1200,
    robot: 1,
    c: ['#c9d2de', '#aab4c4', '#7d889b', '#aab4c4', '#ff5a3c']
  },
  {
    id: 'os',
    n: 'Court-circuité',
    p: 1600,
    os: 1,
    c: ['#1a1d2b', '#1a1d2b', '#1a1d2b', '#1a1d2b', '#1a1d2b']
  },
  { id: 'or', n: 'Casque d’or', p: 2500, c: ['#ffd23d', '#ffd23d', '#c98f12', '#ffd23d', '#fff1b0'] }
];

/** Fond un groupe en un maillage éclairé et, s'il y a des parties lumineuses (l), un second non éclairé. */
function runFuse(grp, M) {
  const T = THREE,
    col = new T.Color(),
    A = { lit: [[], [], []], lum: [[], [], []] };
  grp.updateMatrixWorld(true);
  grp.traverse(m => {
    if (!m.isMesh) return;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrixWorld);
    const [P, N, C] = A[m.userData.l ? 'lum' : 'lit'],
      p = g.attributes.position.array,
      n = g.attributes.normal.array;
    col.set(m.userData.c || '#ffffff');
    for (let i = 0; i < p.length; i += 3) {
      P.push(p[i], p[i + 1], p[i + 2]);
      N.push(n[i], n[i + 1], n[i + 2]);
      C.push(col.r, col.g, col.b);
    }
    g.dispose();
    m.geometry.dispose();
  });
  const out = new T.Group();
  for (const k of ['lit', 'lum']) {
    const [P, N, C] = A[k];
    if (!P.length) continue;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(N), 3));
    g.setAttribute('color', new T.BufferAttribute(new Float32Array(C), 3));
    out.add(new T.Mesh(g, M[k]));
  }
  return out;
}
/** Petite boîte à formes : chaque appel ajoute une pièce colorée au groupe. */
function runKit() {
  const T = THREE,
    G = new T.Group(),
    add = (geo, c, x = 0, y = 0, z = 0, o = {}) => {
      const m = new T.Mesh(geo);
      m.position.set(x, y, z);
      if (o.r) m.rotation.set(...o.r);
      if (o.s) m.scale.set(...o.s);
      m.userData = { c, l: o.l };
      (o.g || G).add(m);
      return m;
    };
  return {
    G,
    add,
    box: (w, h, d, c, x, y, z, o) => add(new T.BoxGeometry(w, h, d), c, x, y, z, o),
    cyl: (r, h, c, x, y, z, o = {}) =>
      add(new T.CylinderGeometry(o.r2 == null ? r : o.r2, r, h, o.n || 14), c, x, y, z, o),
    sph: (r, c, x, y, z, o = {}) => add(new T.SphereGeometry(r, o.n || 14, o.m || 10), c, x, y, z, o),
    cap: (r, l, c, x, y, z, o) => add(new T.CapsuleGeometry(r, l, 4, 10), c, x, y, z, o),
    tor: (r, t, c, x, y, z, o = {}) =>
      add(new T.TorusGeometry(r, t, 8, o.n || 22, o.a || Math.PI * 2), c, x, y, z, o),
    bar(a, b, r, c, o) {
      const va = new T.Vector3(...a),
        vb = new T.Vector3(...b),
        m = add(new T.CylinderGeometry(r, r, va.distanceTo(vb), 5), c, 0, 0, 0, o);
      m.position.copy(va).lerp(vb, 0.5);
      m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), vb.sub(va).normalize());
      return m;
    },
    bolt(k, c, x, y, z, o) {
      const s = new T.Shape(
        [
          [0.1, 0.5],
          [-0.3, -0.06],
          [-0.02, -0.06],
          [-0.12, -0.5],
          [0.3, 0.12],
          [0.02, 0.12]
        ].map(p => new T.Vector2(p[0] * k, p[1] * k))
      );
      return add(new T.ExtrudeGeometry(s, { depth: 0.12 * k, bevelEnabled: false }), c, x, y, z, o);
    }
  };
}

// ---------- objets de la piste ----------
/** Obstacles, des composants géants : k = b (bas, on saute), h (haut, on glisse dessous), m (mur, on évite) ; e = demi-épaisseur, h/lo = hauteurs. */
const RUN_OBS = {
  fusible: { k: 'b', e: 0.4, h: 0.92, n: 'un fusible géant' },
  resist: { k: 'b', e: 0.4, h: 0.85, n: 'une résistance' },
  domino: { k: 'b', e: 0.4, h: 0.85, n: 'une barrette de dominos' },
  bobinage: { k: 'b', e: 0.8, h: 0.9, n: 'une bobine de cuivre' },
  flaque: { k: 'b', e: 0.7, h: 0.55, n: 'une flaque sous tension' },
  cable: { k: 'b', e: 0.2, h: 0.95, w: 1, n: 'un câble en travers' },
  agrafe: { k: 'h', e: 0.3, lo: 1.32, h: 3, n: 'une attache de câble, en pleine tête' },
  gaine: { k: 'h', e: 0.35, lo: 1.32, h: 3, w: 1, n: 'une gaine tendue en travers' },
  disj: { k: 'm', e: 0.5, h: 2.7, n: 'un disjoncteur géant' },
  wago: { k: 'm', e: 0.8, h: 2.3, n: 'un connecteur à leviers' },
  condo: { k: 'm', e: 0.8, h: 2.5, n: 'un condensateur' },
  bornier: { k: 'm', e: 2.3, h: 2.5, n: 'un bornier long comme un bus' },
  roule: { k: 'm', e: 0.8, h: 1.45, n: 'un touret en balade' }
};
const RUN_FAB = {
  fusible(K) {
    const r = [0, 0, Math.PI / 2];
    K.cyl(0.38, 1.3, '#fbf6ea', 0, 0.48, 0, { n: 20, r });
    K.cyl(0.385, 0.24, '#e0382f', -0.12, 0.48, 0, { n: 20, r });
    K.cyl(0.385, 0.08, '#1d2b4f', 0.2, 0.48, 0, { n: 20, r });
    [-1, 1].forEach(q => {
      K.cyl(0.44, 0.42, '#e3b04a', q * 0.78, 0.48, 0, { n: 20, r });
      K.cyl(0.46, 0.07, '#fff0b8', q * 0.6, 0.48, 0, { n: 20, r, l: 1 });
      K.box(0.3, 0.1, 0.7, '#39435f', q * 0.78, 0.05, 0);
    });
  },
  resist(K) {
    const r = [0, 0, Math.PI / 2];
    K.cyl(0.29, 1, '#ecd9ae', 0, 0.52, 0, { n: 18, r });
    [-0.5, 0.5].forEach(x => K.sph(0.35, '#ecd9ae', x, 0.52, 0, { n: 16, m: 12 }));
    [
      ['#7a4522', -0.5, 0.36],
      ['#1a1d2b', -0.2, 0.3],
      ['#e0382f', 0.08, 0.3],
      ['#f0b429', 0.5, 0.36]
    ].forEach(([c, x, q]) => K.cyl(q, 0.13, c, x, 0.52, 0, { n: 18, r }));
    [-1, 1].forEach(q => {
      K.cyl(0.05, 0.3, '#dfe5ee', q * 0.92, 0.52, 0, { n: 8, r });
      K.cyl(0.05, 0.54, '#dfe5ee', q * 1.04, 0.27, 0, { n: 8 });
    });
  },
  domino(K) {
    [-0.6, 0, 0.6].forEach((x, i) => {
      K.box(0.56, 0.62, 0.74, '#f4f7fb', x, 0.35, 0);
      K.box(0.4, 0.16, 0.5, '#dbe4f0', x, 0.7, 0);
      [-0.17, 0.17].forEach(z => {
        K.cyl(0.11, 0.06, '#e3b04a', x, 0.8, z, { n: 12 });
        K.box(0.16, 0.03, 0.035, '#7a5a1a', x, 0.835, z);
      });
      K.cyl(0.13, 0.2, ['#8a4b2a', '#2f8fdc', '#58b947'][i], x, 0.34, 0.45, {
        n: 12,
        r: [Math.PI / 2, 0, 0]
      });
    });
    K.box(1.8, 0.06, 0.8, '#39435f', 0, 0.03, 0);
  },
  bobinage(K) {
    [0.08, 0.84].forEach(y => K.cyl(0.92, 0.12, '#20263a', 0, y, 0, { n: 24 }));
    K.cyl(0.66, 0.66, '#b8562a', 0, 0.46, 0, { n: 24 });
    [0.21, 0.34, 0.47, 0.6, 0.73].forEach((y, i) =>
      K.tor(0.7, 0.075, i % 2 ? '#f2a066' : '#e07b3c', 0, y, 0, { r: [Math.PI / 2, 0, 0] })
    );
    K.cyl(0.2, 0.04, '#ffcf1a', 0, 0.92, 0);
  },
  flaque(K) {
    K.cyl(0.95, 0.03, '#4fb3ff', 0, 0.09, 0, { n: 20, l: 1 });
    K.cyl(0.6, 0.03, '#a8dcff', 0.1, 0.1, 0.05, { n: 18, l: 1 });
    [
      [-0.45, 0.2],
      [0.05, -0.15],
      [0.5, 0.15]
    ].forEach(([x, z], i) => K.bolt(0.62 + i * 0.05, '#fff6a8', x, 0.42, z, { l: 1 }));
  },
  cable(K) {
    const r = [0, 0, Math.PI / 2];
    K.cyl(0.3, 8.2, '#20263a', 0, 0.62, 0, { n: 18, r });
    for (let i = 0; i < 10; i++) K.cyl(0.315, 0.4, '#ffcf1a', -3.7 + i * 0.82, 0.62, 0, { n: 18, r });
    [-3.6, -1.2, 1.2, 3.6].forEach(x => {
      K.box(0.16, 0.36, 0.5, '#e9edf5', x, 0.18, 0);
      K.tor(0.33, 0.05, '#e9edf5', x, 0.62, 0, { r: [0, Math.PI / 2, 0] });
    });
  },
  agrafe(K) {
    [-1.1, 1.1].forEach(x => {
      K.cyl(0.13, 2.9, '#f4f6fa', x, 1.45, 0, { n: 12 });
      K.cyl(0.24, 0.1, '#c9d2de', x, 0.05, 0, { n: 14 });
    });
    for (let i = 0; i < 6; i++) K.box(0.4, 0.62, 0.34, i % 2 ? '#1d2b4f' : '#ffcf1a', -1 + i * 0.4, 1.76, 0);
    K.box(2.4, 0.16, 0.5, '#f4f6fa', 0, 2.15, 0);
    [
      ['#8a4b2a', -0.7],
      ['#2f8fdc', 0],
      ['#58b947', 0.7]
    ].forEach(([c, x]) => K.cyl(0.3, 1.6, c, x, 2.52, 0, { n: 16, r: [Math.PI / 2, 0, 0] }));
    K.box(2.4, 0.14, 0.4, '#f4f6fa', 0, 2.92, 0);
  },
  gaine(K) {
    const r = [0, 0, Math.PI / 2];
    [-4, 4].forEach(x => K.box(0.24, 3.2, 0.24, '#c9d2de', x, 1.6, 0));
    K.cyl(0.36, 8.2, '#c95f14', 0, 1.78, 0, { n: 18, r });
    for (let i = 0; i < 21; i++)
      K.tor(0.38, 0.07, i % 2 ? '#ff8a1f' : '#ffb067', -4 + i * 0.4, 1.78, 0, {
        r: [0, Math.PI / 2, 0],
        n: 18
      });
    [-2.4, 0, 2.4].forEach(x => K.box(0.5, 0.24, 0.06, '#ffe14a', x, 1.52, 0.42, { l: 1 }));
  },
  disj(K) {
    K.box(1.9, 2.6, 0.7, '#f4f6fa', 0, 1.36, -0.1);
    K.box(1.9, 1.3, 0.3, '#ffffff', 0, 1.36, 0.36);
    K.box(1.94, 0.1, 0.74, '#c9d2de', 0, 0.08, -0.1);
    K.box(0.7, 0.62, 0.1, '#1d2b4f', 0, 1.5, 0.5);
    K.box(0.52, 0.2, 0.34, '#2456c5', 0, 1.62, 0.62, { r: [-0.35, 0, 0] });
    K.box(0.4, 0.13, 0.03, '#ff4a3a', 0, 1.02, 0.52, { l: 1 });
    [-0.72, 0.72].forEach(x => K.bolt(0.34, '#1d2b4f', x, 1.62, 0.51));
    [0.32, 2.42].forEach(y =>
      [-0.45, 0.45].forEach(x => {
        K.cyl(0.2, 0.06, '#dfe5ee', x, y, 0.27, { n: 14, r: [Math.PI / 2, 0, 0] });
        K.box(0.3, 0.05, 0.03, '#6a7487', x, y, 0.31, { r: [0, 0, 0.6] });
      })
    );
    K.box(0.9, 0.09, 0.02, '#58b947', 0, 1.9, 0.52, { l: 1 });
  },
  wago(K) {
    K.box(1.8, 1.5, 1.3, '#dfe8f2', 0, 0.78, 0);
    K.box(1.84, 0.14, 1.34, '#aab8cc', 0, 0.07, 0);
    [-0.58, 0, 0.58].forEach((x, i) => {
      K.box(0.46, 0.2, 1.15, '#ff7a1f', x, 1.72, 0.05, { r: [i === 1 ? -0.55 : 0, 0, 0] });
      K.box(0.46, 0.34, 0.2, '#ff9d52', x, i === 1 ? 2.05 : 1.72, 0.6);
      K.cyl(0.19, 0.06, '#20263a', x, 0.72, 0.66, { n: 14, r: [Math.PI / 2, 0, 0] });
      K.cyl(0.13, 0.14, ['#8a4b2a', '#1a1d2b', '#e0382f'][i], x, 0.72, 0.7, {
        n: 12,
        r: [Math.PI / 2, 0, 0]
      });
    });
  },
  condo(K) {
    K.cyl(0.84, 2.1, '#2347a0', 0, 1.2, 0, { n: 24 });
    K.cyl(0.87, 0.16, '#1a2f6e', 0, 0.12, 0, { n: 24 });
    K.cyl(0.8, 0.14, '#e9eef6', 0, 2.32, 0, { n: 24, r2: 0.72 });
    K.box(1.1, 0.03, 0.09, '#8794ab', 0, 2.4, 0);
    K.box(0.09, 0.03, 1.1, '#8794ab', 0, 2.4, 0);
    [0.55, 1.2, 1.85].forEach(y => K.box(0.34, 0.12, 0.06, '#ffffff', 0, y, 0.83, { l: 1 }));
    K.box(0.62, 2.05, 0.05, '#8fb4ff', 0, 1.2, 0.79);
  },
  bornier(K) {
    const C = ['#aab4c4', '#aab4c4', '#2f8fdc', '#58b947'];
    for (let i = 0; i < 8; i++) {
      const z = -1.97 + i * 0.563,
        c = C[i % 4];
      K.box(1.95, 1.7, 0.5, c, 0, 0.9, z);
      K.box(1.3, 0.6, 0.5, c, 0, 1.95, z);
      if (i % 4 === 3) K.box(1.32, 0.18, 0.52, '#ffe14a', 0, 2.1, z);
      [-0.42, 0.42].forEach(x => K.cyl(0.15, 0.06, '#e3b04a', x, 2.27, z, { n: 12 }));
      [-0.8, 0.8].forEach(x => K.cyl(0.15, 0.06, '#dfe5ee', x, 1.77, z, { n: 12 }));
    }
    K.box(2.02, 0.12, 4.6, '#39435f', 0, 0.06, 0);
    [-0.55, 0, 0.55].forEach((x, i) =>
      K.cyl(0.2, 0.1, ['#8a4b2a', '#1a1d2b', '#8794ab'][i], x, 0.95, 2.28, { n: 14, r: [Math.PI / 2, 0, 0] })
    );
    K.box(1.3, 0.16, 0.04, '#ffcf1a', 0, 1.45, 2.25, { l: 1 });
  },
  roule(K) {
    [-0.62, 0.62].forEach(x => K.cyl(0.8, 0.12, '#c58a4a', x, 0, 0, { n: 26, r: [0, 0, Math.PI / 2] }));
    K.cyl(0.58, 1.1, '#e0382f', 0, 0, 0, { n: 24, r: [0, 0, Math.PI / 2] });
    [0, 1, 2, 3].forEach(i =>
      [-0.69, 0.69].forEach(x => K.box(0.04, 1.3, 0.12, '#8a5a2a', x, 0, 0, { r: [(i * Math.PI) / 4, 0, 0] }))
    );
    // il a perdu ses freins, et il a l'air surpris
    [-0.25, 0.25].forEach(
      x => (
        K.sph(0.15, '#ffffff', x, 0.2, 0.52),
        K.sph(0.075, '#14204a', x, 0.2, 0.65),
        K.sph(0.025, '#ffffff', x + 0.03, 0.24, 0.72)
      )
    );
    K.sph(0.09, '#14204a', 0, -0.14, 0.56, { s: [1, 1.25, 0.6] });
  },
  // rampe de 5 m puis plancher de 23 m, à 2 m du sol ; s = début de la rampe : une barre de cuivre sur ses isolateurs
  passerelle(K) {
    const a = Math.atan2(2, 5);
    K.box(2.1, 0.12, 5.4, '#e58a4c', 0, 1, -2.5, { r: [a, 0, 0] });
    for (let i = 0; i < 6; i++)
      K.box(1.5, 0.05, 0.16, '#ffe9a8', 0, 0.3 + i * 0.34, -0.5 - i * 0.84, { r: [a, 0, 0], l: 1 });
    K.box(2.1, 0.16, 23, '#e58a4c', 0, 1.92, -16.5);
    [-1, 1].forEach(x => {
      K.box(0.1, 0.1, 23, '#ffd9a8', x * 1.02, 2.02, -16.5, { l: 1 });
    });
    for (let i = 0; i < 6; i++) {
      const z = -5.3 - i * 4.4;
      [0.25, 0.65, 1.05, 1.45].forEach(y => K.cyl(0.42, 0.2, '#8a3b2a', 0, y, z, { n: 14 }));
      K.cyl(0.24, 1.8, '#b5543c', 0, 0.92, z, { n: 12 });
    }
  }
};

// ---------- enseignes (le reste du décor est dans 46d_survolte_mondes.js) ----------
const RUN_ENS = [
  'CHEZ OHM',
  'BAR À WATTS',
  'HÔTEL DU COURANT',
  'PIZZA VOLT',
  'AMPÈRE & FILS',
  'DISCO DISJONCTÉE',
  'GARAGE TRIPHASÉ',
  'CINÉ LUMIÈRE'
];

function runWorld(host) {
  const T = THREE,
    ren = new T.WebGLRenderer({
      antialias: (devicePixelRatio || 1) < 2.5,
      powerPreference: 'high-performance',
      stencil: false
    });
  let pr = Math.min(devicePixelRatio || 1, 2);
  ren.setPixelRatio(pr);
  host.append(ren.domElement);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(68, 1, 0.1, 240),
    M = {
      lit: new T.MeshLambertMaterial({ vertexColors: true }),
      lum: new T.MeshBasicMaterial({ vertexColors: true })
    },
    fuse = f => {
      const K = runKit();
      f(K);
      return runFuse(K.G, M);
    };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- brume et lumières, fondues d'un monde à l'autre
  const UB = { value: new T.Vector2() },
    TU = runTunnel(T, UB),
    U = TU.U;
  scene.add(TU.G);
  scene.background = new T.Color();
  scene.fog = new T.Fog('#7a3112', 42, 134);
  const hemi = new T.HemisphereLight('#ffffff', '#333333', 1.8),
    sun = new T.DirectionalLight('#ffffff', 2);
  sun.position.set(-5, 9, 7);
  scene.add(hemi, sun);
  const toA = b => ({
      fog: new T.Color(b.fog),
      fin: new T.Color(b.fin),
      h1: new T.Color(b.hemi[0]),
      h2: new T.Color(b.hemi[1]),
      hi: b.hemi[2],
      s: new T.Color(b.sun[0]),
      si: b.sun[1],
      e: new T.Color(b.el[0])
    }),
    AMB = RUN_MONDES.map(toA),
    cur = toA(RUN_MONDES[0]);
  let ambT = 0,
    ambK = 1,
    flash = 0,
    orage = 0;
  const brut = (u, h) => u.value.setStyle(h, T.LinearSRGBColorSpace); // couleurs du tunnel : déjà prêtes pour l'écran
  const paint = k => {
    const B = AMB[ambT];
    for (const q of ['fog', 'fin', 'h1', 'h2', 's', 'e']) cur[q].lerp(B[q], k);
    cur.hi += (B.hi - cur.hi) * k;
    cur.si += (B.si - cur.si) * k;
    scene.fog.color.copy(cur.fog);
    hemi.color.copy(cur.h1);
    hemi.groundColor.copy(cur.h2);
    sun.color.copy(cur.s);
    sun.intensity = cur.si;
    boutM.color.copy(cur.fin);
    U.uE.value.copy(cur.e).convertLinearToSRGB();
  };

  // --- la piste : tout ce qui est dedans est rangé par distance s (z = -s)
  const piste = new T.Group();
  scene.add(piste);
  const mt = new T.Matrix4(),
    qt = new T.Object3D(),
    col = new T.Color(),
    ZERO = new T.Matrix4().makeScale(0, 0, 0);
  const inst = (geo, mat, n) => {
    const m = new T.InstancedMesh(geo, mat, n);
    m.frustumCulled = false;
    piste.add(m);
    return m;
  };
  // --- bord de piste
  const ec = document.createElement('canvas');
  ec.width = 1024;
  ec.height = 512;
  const e2 = ec.getContext('2d');
  RUN_ENS.forEach((t, i) => {
    const x = (i % 2) * 512,
      y = Math.floor(i / 2) * 128,
      c = ['#ff4fa3', '#ffcf1a', '#35e0ff', '#ff8a1f', '#8dff6a', '#c58bff', '#ff5a4a', '#ffe9a8'][i];
    e2.fillStyle = '#10142e';
    e2.fillRect(x, y, 512, 128);
    e2.strokeStyle = c;
    e2.lineWidth = 8;
    e2.strokeRect(x + 9, y + 9, 494, 110);
    e2.fillStyle = c;
    e2.textAlign = 'center';
    e2.textBaseline = 'middle';
    let fs = 64;
    do e2.font = `800 ${fs}px Nunito, system-ui, sans-serif`;
    while (e2.measureText(t).width > 450 && (fs -= 3));
    e2.fillText(t, x + 256, y + 68);
  });
  const et = new T.CanvasTexture(ec);
  et.colorSpace = T.SRGBColorSpace;
  const em = new T.MeshBasicMaterial({ map: et, side: T.DoubleSide }),
    eg = RUN_ENS.map((_, i) => {
      const g = new T.PlaneGeometry(5.2, 1.3),
        u = g.attributes.uv;
      for (let k = 0; k < 4; k++)
        u.setXY(k, (u.getX(k) + (i % 2)) / 2, (u.getY(k) + 3 - Math.floor(i / 2)) / 4);
      return g;
    });
  const DK = Object.keys(RUN_DECO),
    dGeo = {};
  DK.forEach(k => (dGeo[k] = fuse(RUN_DECO[k])));
  const ND = 12,
    PD = 14,
    deco = Array.from({ length: ND }, () => {
      const G = new T.Group();
      G.k = {};
      DK.forEach(k => {
        G.k[k] = dGeo[k].clone();
        G.k[k].visible = false;
        G.add(G.k[k]);
      });
      const en = new T.Mesh(eg[0], em);
      en.position.set(0, 4.6, 0);
      G.k.panneau.add((G.en = en));
      piste.add(G);
      return G;
    });
  let front = 1e6, // distance où commence le monde suivant
    mA = 0,
    mB = 0;
  const putDeco = (i, s) => {
    const G = deco[i],
      B = RUN_MONDES[s < front ? mA : mB],
      k = pick(B.deco),
      F = RUN_DECO[k],
      sd = i % 2 ? 1 : -1;
    G.s = s;
    DK.forEach(q => (G.k[q].visible = q === k));
    G.visible = Math.abs(s - front) > 5;
    if (F.tour) {
      G.position.set(0, 0, -s);
      G.rotation.y = 0;
    } else if (k === 'panneau') {
      G.position.set(sd * 4.5, 1.3, -s);
      G.rotation.y = -sd * 0.34;
      G.en.geometry = pick(eg);
    } else {
      G.position.set(sd * 5.75, 0, -s);
      G.rotation.y = sd > 0 ? 0 : Math.PI;
    }
  };

  // --- traits de vitesse
  const NR = 90,
    rp = new Float32Array(NR * 6),
    rg = new T.BufferGeometry();
  rg.setAttribute('position', new T.BufferAttribute(rp, 3));
  const traits = new T.LineSegments(
    rg,
    new T.LineBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.5, fog: false })
  );
  traits.frustumCulled = false;
  traits.visible = false;
  scene.add(traits);
  const RP = Array.from({ length: NR }, () => [
    (Math.random() - 0.5) * 18,
    Math.random() * 11,
    5 - Math.random() * 42
  ]);

  // --- lueur commune
  const gc0 = document.createElement('canvas');
  gc0.width = gc0.height = 64;
  const gc = gc0.getContext('2d'),
    rgd = gc.createRadialGradient(32, 32, 2, 32, 32, 32);
  rgd.addColorStop(0, 'rgba(255,255,255,1)');
  rgd.addColorStop(0.28, 'rgba(255,255,255,.62)');
  rgd.addColorStop(0.65, 'rgba(255,255,255,.16)');
  rgd.addColorStop(1, 'rgba(255,255,255,0)');
  gc.fillStyle = rgd;
  gc.fillRect(0, 0, 64, 64);
  const glowT = new T.CanvasTexture(gc0),
    halo = (c, k) => {
      const s = new T.Sprite(
        new T.SpriteMaterial({
          map: glowT,
          color: c,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          fog: false
        })
      );
      s.scale.setScalar(k);
      return s;
    };

  // --- la lumière au bout du tunnel, et l'anneau à la frontière de deux mondes
  const bout = halo('#ffffff', 34),
    boutM = bout.material;
  bout.position.set(0, 3.4, -150);
  boutM.opacity = 0.95;
  scene.add(bout);
  const bord = fuse(K => {
    K.tor(6.5, 0.22, '#ffffff', 0, 2.7, 0, { n: 54, l: 1 });
    K.tor(6.05, 0.08, '#9fe6ff', 0, 2.7, 0, { n: 54, l: 1 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      K.bolt(0.9, '#ffe14a', Math.cos(a) * 5.4, 2.7 + Math.sin(a) * 5.4, 0, { l: 1 });
    }
  });
  bord.visible = false;
  piste.add(bord);

  // --- éclairs à ramasser
  const NE = 110,
    bk = runKit();
  const bg0 = bk.bolt(0.8, '#ffffff', 0, 0, 0).geometry;
  bg0.translate(0, 0, -0.05);
  const ecl = new T.InstancedMesh(bg0, new T.MeshBasicMaterial({ color: '#ffe14a', fog: false }), NE);
  ecl.frustumCulled = false;
  ecl.count = 0;
  piste.add(ecl);

  // --- boîtes surprises
  const qc = document.createElement('canvas');
  qc.width = qc.height = 128;
  const q2 = qc.getContext('2d');
  q2.fillStyle = '#8a35e0';
  q2.fillRect(0, 0, 128, 128);
  q2.strokeStyle = '#ffcf1a';
  q2.lineWidth = 14;
  q2.strokeRect(7, 7, 114, 114);
  q2.fillStyle = '#ffffff';
  q2.font = '800 92px Nunito, system-ui, sans-serif';
  q2.textAlign = 'center';
  q2.textBaseline = 'middle';
  q2.fillText('?', 64, 70);
  const qtx = new T.CanvasTexture(qc);
  qtx.colorSpace = T.SRGBColorSpace;
  const cadG = new T.BoxGeometry(0.95, 0.95, 0.95),
    cadM = new T.MeshBasicMaterial({ map: qtx, fog: false });

  // --- réserve d'objets
  const proto = {},
    free = {};
  Object.keys(RUN_FAB).forEach(k => ((proto[k] = fuse(RUN_FAB[k])), (free[k] = [])));
  proto.cadeau = new T.Group();
  proto.cadeau.add(new T.Mesh(cadG, cadM));
  free.cadeau = [];
  const get = k => {
    const o = free[k].pop() || proto[k].clone();
    if (k === 'cadeau' && !o.h) o.add((o.h = halo('#c58bff', 2.6)));
    o.visible = true;
    o.rotation.set(0, 0, 0);
    o.scale.setScalar(1);
    piste.add(o);
    return o;
  };
  const put = (k, o) => {
    piste.remove(o);
    free[k].push(o);
  };

  // ------------------------------------------------------------ l'électricien
  let hero = null;
  const osM = new T.MeshBasicMaterial({ color: '#f6fbff', depthTest: false, fog: false, transparent: true });
  const mkHero = ten => {
    const [cq, gi, pa, ma, co] = ten.c,
      H = new T.Group(),
      suit = new T.MeshLambertMaterial({ vertexColors: true }),
      lum = new T.MeshBasicMaterial({ vertexColors: true }),
      HM = { lit: suit, lum },
      peau = ten.robot ? '#c9d2de' : ten.peau || '#c98d62',
      nu = ten.os || ten.nu,
      f = fn => {
        const K = runKit();
        fn(K);
        return runFuse(K.G, HM);
      },
      os = [],
      bone = fn => {
        const K = runKit();
        fn(K);
        K.G.traverse(m => m.isMesh && (m.userData.l = 0));
        const g = runFuse(K.G, { lit: osM });
        g.children[0].renderOrder = 9;
        g.visible = !!ten.os;
        os.push(g);
        return g;
      };
    const bod = new T.Group();
    H.add(bod);
    bod.add(
      f(K => {
        K.cap(0.3, 0.42, gi, 0, 1.32, 0, { s: [1, 1, 0.72] });
        const re = ten.neon || (ten.noel ? '#ffffff' : '#f4f7ff');
        if (!ten.nu)
          [1.18, 1.42].forEach(y => K.cyl(0.312, 0.07, re, 0, y, 0, { n: 18, s: [1, 1, 0.74], l: 1 }));
        if (!ten.nu) {
          K.cyl(0.3, 0.13, '#7a4a25', 0, 0.97, 0, { s: [1, 1, 0.78] });
          K.box(0.14, 0.26, 0.1, '#7a4a25', 0.29, 0.86, 0.06);
          K.box(0.05, 0.3, 0.05, '#e0382f', 0.29, 1.03, 0.08);
        }
        if (ten.dos) ten.dos(K);
        if (ten.robot) K.box(0.26, 0.2, 0.06, '#ff5a3c', 0, 1.36, -0.23, { l: 1 });
        if (ten.id === 'noel') K.box(0.1, 0.1, 0.05, '#ffcf1a', 0, 0.97, -0.25);
        if (!nu) {
          K.tor(0.3, 0.055, co, -0.05, 1.32, 0.27, { r: [-0.1, 0, 0.3], l: ten.neon ? 1 : 0 });
          K.tor(0.25, 0.05, co, -0.05, 1.32, 0.32, { r: [-0.1, 0, 0.3], l: ten.neon ? 1 : 0 });
        }
      }),
      bone(K => {
        K.cyl(0.045, 0.75, '#ffffff', 0, 1.3, 0);
        [1.12, 1.27, 1.42, 1.56].forEach((y, i) =>
          K.tor(0.2 + (i % 3) * 0.02, 0.03, '#ffffff', 0, y, 0, { r: [Math.PI / 2, 0, 0], s: [1, 0.7, 1] })
        );
        K.box(0.34, 0.12, 0.16, '#ffffff', 0, 0.96, 0);
      })
    );
    const head = new T.Group();
    head.position.y = 1.86;
    head.add(
      f(K => {
        if (ten.ampoule) {
          K.sph(0.3, '#fff3bf', 0, 0.2, 0, { l: 1, n: 20, m: 14 });
          K.cyl(0.15, 0.2, '#9aa4b5', 0, -0.08, 0, { r2: 0.19 });
        } else {
          if (!ten.sv) K.sph(0.2, peau, 0, 0, 0, { n: 16, m: 12 });
          if (ten.tete) ten.tete(K);
          else if (ten.id === 'noel') {
            K.cyl(0.235, 0.1, '#ffffff', 0, 0.1, 0, { n: 18 });
            K.cyl(0.21, 0.34, cq, 0, 0.29, 0.02, { r2: 0.1, r: [0.15, 0, 0.1] });
            K.cyl(0.11, 0.26, cq, 0.08, 0.5, 0.1, { r2: 0.04, r: [0.6, 0, -0.7] });
            K.sph(0.08, '#ffffff', 0.2, 0.54, 0.18);
          } else if (ten.robot) {
            K.box(0.42, 0.4, 0.4, cq, 0, 0.07, 0);
            K.cyl(0.02, 0.22, '#6a7487', 0, 0.36, 0);
            K.sph(0.055, '#ff5a3c', 0, 0.49, 0, { l: 1 });
          } else {
            K.add(new T.SphereGeometry(0.255, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), cq, 0, 0.05, 0);
            K.cyl(0.3, 0.04, cq, 0, 0.05, 0, { n: 18 });
            K.box(0.07, 0.05, 0.5, cq, 0, 0.29, 0);
            K.bolt(0.24, ten.neon || (cq === '#ffcf1a' ? '#1d2b4f' : '#ffffff'), 0, 0.17, 0.235, {
              r: [-0.42, 0, 0],
              l: ten.neon ? 1 : 0
            });
          }
        }
        // le visage est devant (vers -z) : on le voit au menu
        if (ten.visiere) K.box(0.36, 0.2, 0.05, '#ffb300', 0, 0, -0.2, { l: 1 });
        else if (ten.robot) K.box(0.32, 0.1, 0.03, '#35e0ff', 0, 0.08, -0.205, { l: 1 });
        else if (!ten.sv) {
          const y = ten.ampoule ? 0.2 : 0,
            z = ten.ampoule ? -0.28 : -0.185;
          [-0.075, 0.075].forEach(
            x => (K.sph(0.043, '#ffffff', x, y, z), K.sph(0.024, '#14204a', x, y, z - 0.032))
          );
          K.tor(0.065, 0.014, '#7a2f22', 0, y - 0.05, z - 0.005, { a: Math.PI, r: [0, 0, Math.PI] });
        }
      }),
      bone(K => {
        K.sph(0.19, '#ffffff', 0, 0.05, 0);
        K.box(0.2, 0.1, 0.2, '#ffffff', 0, -0.13, -0.02);
      })
    );
    bod.add(head);
    const limb = (r, l1, l2, c1, c2, end, x, y) => {
      const a = new T.Group(),
        b = new T.Group(),
        bo = l =>
          bone(K => {
            K.cyl(r * 0.36, l, '#ffffff', 0, -l / 2 - 0.03, 0, { n: 8 });
            K.sph(r * 0.55, '#ffffff', 0, -0.02, 0, { n: 8, m: 6 });
          });
      a.position.set(x, y, 0);
      b.position.y = -l1 - 0.1;
      a.add(
        f(
          K => (
            K.cap(r, l1, c1, 0, -l1 / 2 - 0.04, 0),
            ten.neon && K.box(0.03, l1, 0.03, ten.neon, x > 0 ? r : -r, -l1 / 2 - 0.04, 0, { l: 1 })
          )
        ),
        bo(l1 + 0.1),
        b
      );
      b.add(
        f(K => (K.cap(r * 0.88, l2, c2, 0, -l2 / 2 - 0.02, 0), end(K, -l2 - 0.12))),
        bo(l2 + 0.1)
      );
      bod.add(a);
      return [a, b];
    };
    const shoe = (K, y) => (
        K.box(0.18, 0.14, 0.32, ten.ch || '#181c28', 0, y, -0.06),
        K.box(0.2, 0.05, 0.36, ten.neon || (ten.ch ? '#20294d' : '#e9edf5'), 0, y - 0.07, -0.06)
      ),
      glove = (K, y) => K.sph(0.1, ten.ga || (ten.noel ? '#ffffff' : '#ffcf1a'), 0, y, 0);
    const bras = ten.mb || ten.noel || ten.robot || ten.neon || ten.os ? ma : peau;
    const J = [
      limb(0.125, 0.3, 0.32, pa, pa, shoe, -0.15, 0.93),
      limb(0.125, 0.3, 0.32, pa, pa, shoe, 0.15, 0.93),
      limb(0.09, 0.22, 0.22, ma, bras, glove, -0.38, 1.58),
      limb(0.09, 0.22, 0.22, ma, bras, glove, 0.38, 1.58)
    ];
    H.traverse(n => n.isMesh && (n.frustumCulled = false));
    return { H, bod, head, J, os, suit, lum, ten, base: ten.os };
  };
  const setHero = id => {
    const ten = RUN_TEN.find(t => t.id === id) || RUN_TEN[0];
    if (hero) {
      scene.remove(hero.H);
      hero.H.traverse(n => n.geometry && n.geometry.dispose());
      hero.suit.dispose();
      hero.lum.dispose();
    }
    hero = mkHero(ten);
    scene.add(hero.H);
  };
  const ombre = new T.Mesh(
    new T.CircleGeometry(0.5, 20),
    new T.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.34, depthWrite: false })
  );
  ombre.rotation.x = -Math.PI / 2;
  const bulle = new T.Mesh(
    new T.IcosahedronGeometry(1.25, 1),
    new T.MeshBasicMaterial({ color: '#6fd3ff', wireframe: true, transparent: true, opacity: 0.45 })
  );
  bulle.visible = false;
  const aura = halo('#ffd23d', 4);
  aura.visible = false;
  const drone = fuse(K => {
    K.box(0.6, 0.16, 0.5, '#e9edf5', 0, 0, 0);
    [-1, 1].forEach(x =>
      [-1, 1].forEach(
        z => (
          K.bar([0, 0, 0], [x * 0.72, 0.06, z * 0.62], 0.04, '#39435f'),
          K.cyl(0.4, 0.02, '#a8dcff', x * 0.72, 0.14, z * 0.62, { l: 1 })
        )
      )
    );
    K.sph(0.07, '#ff4a3a', 0, -0.02, 0.26, { l: 1 });
    [-0.3, 0.3].forEach(x => K.bar([x, -0.05, 0], [x * 1.05, -0.55, 0], 0.025, '#20294d'));
  });
  drone.visible = false;
  // le drone livreur et son colis : il apporte les questions
  const colis = new T.Group(),
    cbox = new T.Mesh(cadG, cadM),
    chalo = halo('#c58bff', 3.4),
    cdr = drone.clone();
  cdr.visible = true;
  cdr.scale.setScalar(1.25);
  cbox.position.y = -1.1;
  chalo.position.y = -1.1;
  colis.add(cdr, cbox, chalo);
  colis.visible = false;
  colis.traverse(n => (n.frustumCulled = false));
  // boules d'énergie échangées avec un boss
  const orbes = Array.from({ length: 5 }, () => {
    const g = new T.Group(),
      a = halo('#ffffff', 2.6),
      b = new T.Mesh(
        new T.IcosahedronGeometry(0.3, 1),
        new T.MeshBasicMaterial({ color: '#ffffff', fog: false })
      );
    g.add(a, b);
    g.h = a;
    g.b = b;
    g.visible = false;
    scene.add(g);
    return g;
  });
  let boss = null;
  const bombre = new T.Mesh(
    new T.CircleGeometry(1.7, 26),
    new T.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.3, depthWrite: false })
  );
  bombre.rotation.x = -Math.PI / 2;
  bombre.visible = false;
  scene.add(ombre, bulle, aura, drone, colis, bombre);

  // traînée lumineuse derrière le coureur
  const NL = 22,
    lp = new Float32Array(NL * 6),
    lc = new Float32Array(NL * 6),
    lg0 = new T.BufferGeometry(),
    li = [];
  for (let i = 0; i < NL - 1; i++) li.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  lg0.setAttribute('position', new T.BufferAttribute(lp, 3));
  lg0.setAttribute('color', new T.BufferAttribute(lc, 3));
  lg0.setIndex(li);
  const train = new T.Mesh(
    lg0,
    new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      fog: false
    })
  );
  train.frustumCulled = false;
  scene.add(train);
  const LH = Array.from({ length: NL }, () => [0, 0, 0]);

  // ------------------------------------------------------------ la Surtension
  const Z = new T.Group(),
    zg = halo('#8fc4ff', 4.2),
    zc = new T.Mesh(
      new T.IcosahedronGeometry(0.55, 2),
      new T.MeshBasicMaterial({ color: '#eaf6ff', fog: false })
    ),
    zf = runKit();
  [-0.2, 0.2].forEach(x => {
    zf.sph(0.13, '#14204a', x, 0.1, 0.45, { s: [1, 1.15, 0.6], l: 1 });
    zf.sph(0.045, '#ffffff', x + 0.04, 0.16, 0.55, { l: 1 });
    zf.box(0.3, 0.07, 0.08, '#14204a', x * 1.1, 0.29, 0.5, { r: [0, 0, x > 0 ? 0.42 : -0.42], l: 1 });
  });
  const zface = runFuse(zf.G, { lum: new T.MeshBasicMaterial({ vertexColors: true, fog: false }) }),
    zb = new T.Mesh(
      new T.SphereGeometry(0.17, 14, 8),
      new T.MeshBasicMaterial({ color: '#14204a', fog: false })
    );
  zb.position.set(0, -0.2, 0.46);
  zb.scale.set(1, 0.35, 0.4);
  const NA = 9,
    ap = new Float32Array(NA * 7 * 6),
    ag = new T.BufferGeometry();
  ag.setAttribute('position', new T.BufferAttribute(ap, 3));
  const arcs = new T.LineSegments(ag, new T.LineBasicMaterial({ color: '#dff1ff', fog: false }));
  arcs.frustumCulled = false;
  Z.add(zg, zc, arcs, zface, zb);
  Z.scale.setScalar(0.66);
  scene.add(Z);
  const v1 = new T.Vector3(),
    v3 = new T.Vector3();
  const zap = () => {
    let k = 0;
    for (let a = 0; a < NA; a++) {
      const th = Math.random() * 6.28,
        ph = Math.acos(2 * Math.random() - 1),
        dx = Math.sin(ph) * Math.cos(th),
        dy = Math.cos(ph),
        dz = Math.sin(ph) * Math.sin(th),
        R1 = 1.1 + Math.random() * 0.9;
      let px = dx * 0.45,
        py = dy * 0.45,
        pz = dz * 0.45;
      for (let q = 1; q <= 7; q++) {
        const r = 0.45 + ((R1 - 0.45) * q) / 7,
          nx = dx * r + (Math.random() - 0.5) * 0.3,
          ny = dy * r + (Math.random() - 0.5) * 0.3,
          nz = dz * r + (Math.random() - 0.5) * 0.3;
        ap[k++] = px;
        ap[k++] = py;
        ap[k++] = pz;
        ap[k++] = px = nx;
        ap[k++] = py = ny;
        ap[k++] = pz = nz;
      }
    }
    ag.attributes.position.needsUpdate = true;
  };
  zap();
  // foudre : un couloir en alerte, puis l'éclair
  const LX = [-2.4, 0, 2.4],
    warn = LX.map(x => {
      const m = new T.Mesh(
        new T.PlaneGeometry(2.1, 20),
        new T.MeshBasicMaterial({
          color: '#ff2f2f',
          transparent: true,
          opacity: 0,
          depthWrite: false,
          fog: false
        })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.12, -6);
      m.visible = false;
      scene.add(m);
      return m;
    }),
    foud = LX.map(x => {
      const G = new T.Group(),
        b = new T.Mesh(
          new T.CylinderGeometry(0.34, 0.5, 18, 8, 1, true),
          new T.MeshBasicMaterial({
            color: '#bfe6ff',
            transparent: true,
            opacity: 0.85,
            blending: T.AdditiveBlending,
            depthWrite: false,
            fog: false
          })
        );
      b.rotation.x = Math.PI / 2;
      b.position.set(0, 0.5, -5);
      const h = halo('#bfe6ff', 7);
      h.position.y = 0.8;
      G.add(b, h);
      G.position.x = x;
      G.visible = false;
      scene.add(G);
      return G;
    });

  // ------------------------------------------------------------ particules
  const PN = 200,
    pp = new Float32Array(PN * 3).fill(-999),
    pc = new Float32Array(PN * 3),
    pv = Array.from({ length: PN }, () => ({ l: 0, x: 0, y: 0, z: 0, g: 7 })),
    pg = new T.BufferGeometry();
  pg.setAttribute('position', new T.BufferAttribute(pp, 3));
  pg.setAttribute('color', new T.BufferAttribute(pc, 3));
  const parts = new T.Points(
    pg,
    new T.PointsMaterial({
      size: 0.26,
      map: glowT,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      fog: false
    })
  );
  parts.frustumCulled = false;
  scene.add(parts);
  let pi = 0;
  const burst = (x, y, z, c, n, f = 5, g = 7, sp = 1.2) => {
    col.set(c);
    for (let i = 0; i < n; i++) {
      pi = (pi + 1) % PN;
      const k = pi * 3,
        q = pv[pi];
      pp[k] = x + (Math.random() - 0.5) * sp;
      pp[k + 1] = y + (Math.random() - 0.5) * sp;
      pp[k + 2] = z;
      pc[k] = col.r;
      pc[k + 1] = col.g;
      pc[k + 2] = col.b;
      q.l = 0.35 + Math.random() * 0.5;
      q.x = (Math.random() - 0.5) * f;
      q.y = Math.random() * f * 0.8;
      q.z = (Math.random() - 0.2) * f;
      q.g = g;
    }
  };

  // ------------------------------------------------------------ caméra et image
  let W0 = 300,
    H0 = 500,
    fov0 = 68;
  const size = () => {
    W0 = host.clientWidth || 300;
    H0 = host.clientHeight || 500;
    ren.setSize(W0, H0, false);
    cam.aspect = W0 / H0;
    fov0 = cam.aspect < 0.75 ? 70 : cam.aspect < 1.2 ? 60 : 52;
    cam.fov = fov0;
    cam.updateProjectionMatrix();
    U.uP.value = H0 * pr * 1.15;
  };
  const ro = new ResizeObserver(size);
  ro.observe(host);
  size();
  let camB = 0,
    plonge = 0, // élan au passage d'un monde à l'autre
    cm = 0, // 0 : menu, face au coureur ; 1 : course, dans son dos
    fovK = 0,
    shake = 0,
    ft = 16,
    fn = 0;
  const P = { ph: 0, t: 0, sq: 0, zt: 0, cur: new Array(13).fill(0) };
  const cible = new T.Vector3();

  const reglM = () => {
    U.uA.value = mA;
    U.uB.value = mB;
    U.uL.value = front;
    brut(U.uFa, RUN_MONDES[mA].fog);
    brut(U.uFb, RUN_MONDES[mB].fog);
    scene.background.set(RUN_MONDES[mB].fog);
    U.uSg.value = RUN_MONDES[ambT].el[1];
    orage = RUN_MONDES[ambT].orage ? 1 : 0;
  };
  const W = {
    T,
    scene,
    cam,
    ren,
    Z,
    warn,
    foud,
    piste,
    ecl,
    burst,
    get,
    put,
    setHero,
    get hero() {
      return hero;
    },
    /** Redispose tout le décor autour de la distance m, dans le monde i. */
    reset(m = 0, i = 0) {
      mA = mB = ambT = i;
      front = 1e6;
      bord.visible = false;
      reglM();
      ambK = 1;
      paint(1);
      for (let q = 0; q < ND; q++) putDeco(q, m + 6 + q * PD);
      piste.position.z = m;
    },
    /** Annonce le monde i : il commence à la distance s, on y plonge en courant. */
    monde(i, s) {
      mB = i;
      front = s;
      bord.position.z = -s;
      bord.visible = true;
      reglM();
      deco.forEach((G, q) => G.s > s - 5 && putDeco(q, G.s));
    },
    flash(k) {
      flash = Math.max(flash, k);
    },
    secoue(k) {
      if (!calm) shake = Math.max(shake, k);
    },
    squash(k) {
      P.sq = k;
    },
    menuK(v) {
      cm = v;
    },
    /** Position à l'écran d'un point 3D (pour les bulles). */
    ecran(o, dy = 0) {
      v3.setFromMatrixPosition(o.matrixWorld);
      v3.y += dy;
      v3.project(cam);
      return [(v3.x * 0.5 + 0.5) * W0, (-v3.y * 0.5 + 0.5) * H0, v3.z < 1];
    },
    colis,
    orbes,
    get boss() {
      return boss;
    },
    /** Fait entrer le boss i (null : il s'en va). */
    bossMet(i) {
      if (boss) {
        scene.remove(boss.G);
        boss.G.traverse(n => n.geometry && n.geometry.dispose());
        boss.lit.dispose();
        boss.lum.dispose();
        boss = null;
        bombre.visible = false;
      }
      if (i == null) return;
      boss = runBossMk(i);
      boss.G.position.set(0, 9, -26);
      boss.hit = 0;
      boss.G.traverse(n => n.material && runPlie(n.material, UB));
      scene.add(boss.G);
      bombre.visible = true;
    },
    /** Éclairs : liste d'objets { s, x, y } visibles. */
    bolts(L) {
      const n = Math.min(NE, L.length),
        a = P.t * 4;
      qt.scale.setScalar(1);
      for (let i = 0; i < n; i++) {
        const b = L[i];
        qt.position.set(b.x, b.y, -b.s);
        qt.rotation.set(0, a + b.s * 0.35, 0);
        qt.updateMatrix();
        ecl.setMatrixAt(i, qt.matrix);
      }
      qt.rotation.set(0, 0, 0);
      ecl.count = n;
      ecl.instanceMatrix.needsUpdate = true;
    },
    /**
     * Une image. o : m, x, y, v, pose ('menu'|'cours'|'saut'|'glisse'|'vol'|'mort'), lean, boost, sh, invul, xray, zx, zy, zz, rire, vite
     */
    step(dt, o) {
      P.t += dt;
      piste.position.z = o.m;
      for (let i = 0; i < ND; i++) if (deco[i].s < o.m - 14) putDeco(i, deco[i].s + ND * PD);
      // on franchit la frontière : le monde d'après devient le monde
      if (o.m >= front) {
        mA = ambT = mB;
        ambK = 0;
        front = 1e6;
        flash = 1;
        plonge = 1;
        reglM();
      }
      if (bord.visible) {
        bord.rotation.z += dt * 0.7;
        if (front > 1e5 && o.m > -bord.position.z + 9) bord.visible = false;
      }
      if (ambK < 1) {
        ambK = Math.min(1, ambK + dt / 1.6);
        paint(ambK >= 1 ? 1 : dt * 4);
      }
      U.uT.value = (U.uT.value + dt) % 1000;
      U.uM.value = o.m;
      // la route tourne et ondule doucement, presque droite face à un boss
      const vi = calm || cm < 0.02 ? 0 : (1 - camB * 0.75) * cm;
      UB.value.set(
        (Math.sin(o.m / 83) + Math.sin(o.m / 37 + 1) * 0.35) * 0.00105 * vi,
        (Math.sin(o.m / 118 + 2) * 0.00042 + 0.00012) * vi
      );
      bout.position.set(0, 3, -112);
      // arc : la foudre éclaire tout de temps en temps
      if (orage && Math.random() < dt * 0.3) flash = Math.max(flash, 0.55);
      flash = Math.max(0, flash - dt * 3);
      hemi.intensity = cur.hi + flash * 4.5;

      // ---- pose du coureur
      const h = hero,
        ps = o.pose,
        run = ps === 'cours';
      P.ph += dt * (ps === 'menu' ? 2.4 : Math.min(20, 7 + o.v * 0.46));
      const s = Math.sin(P.ph),
        c = Math.cos(P.ph);
      // hancheG genouG hancheD genouD épauleG coudeG épauleD coudeD penche hauteur vrille écartG écartD
      const G =
        ps === 'saut'
          ? [1.15, -1.5, -0.35, -1, 2.5, 0.5, 2.2, 0.6, -0.2, 0, 0, -0.55, 0.55]
          : ps === 'glisse'
            ? [0.12, -0.05, 0.42, -0.65, 0.5, 0.5, -0.5, 0.4, 1.16, 0.16, 0, -0.5, 0.9]
            : ps === 'vol'
              ? [0.3 + s * 0.25, -0.5, 0.3 - s * 0.25, -0.7, 3.05, 0.1, 3.05, 0.1, -0.3, 0, 0, -0.12, 0.12]
              : ps === 'mort'
                ? [0.25, -0.1, -0.15, -0.3, 1.2, 0.4, 1, 0.3, 1.5 * o.chute, 0.22 * o.chute, 0, -1.2, 1.2]
                : ps === 'menu'
                  ? [
                      0.04,
                      -0.06,
                      -0.04,
                      -0.06,
                      0.12,
                      0.3,
                      2.85,
                      0.35 + s * 0.35,
                      0,
                      Math.abs(s) * 0.02,
                      0,
                      -0.14,
                      0.42
                    ]
                  : [
                      s * 0.98 + 0.15,
                      -Math.max(0, -c) * 1.55 - 0.25,
                      -s * 0.98 + 0.15,
                      -Math.max(0, c) * 1.55 - 0.25,
                      -s * 0.9,
                      1.35,
                      s * 0.9,
                      1.35,
                      -0.16 - o.v * 0.004,
                      Math.abs(c) * 0.09,
                      s * 0.09,
                      -0.12,
                      0.12
                    ];
      // il lance un éclair
      if (o.lance && ps !== 'mort') ((G[6] = 1.5), (G[7] = 0.1), (G[10] = -0.35));
      const k0 = Math.min(1, dt * (run ? 32 : 17)),
        Q = P.cur;
      for (let i = 0; i < 13; i++) Q[i] += (G[i] - Q[i]) * k0;
      h.J[0][0].rotation.x = Q[0];
      h.J[0][1].rotation.x = Q[1];
      h.J[1][0].rotation.x = Q[2];
      h.J[1][1].rotation.x = Q[3];
      h.J[2][0].rotation.x = Q[4];
      h.J[2][1].rotation.x = Q[5];
      h.J[3][0].rotation.x = Q[6];
      h.J[3][1].rotation.x = Q[7];
      h.J[2][0].rotation.z = Q[11];
      h.J[3][0].rotation.z = Q[12];
      h.bod.rotation.set(Q[8], Q[10], 0);
      h.bod.position.y = Q[9];
      h.head.rotation.x = ps === 'glisse' ? -0.7 : ps === 'mort' ? 0.3 : 0;
      P.sq *= Math.exp(-dt * 11);
      h.H.scale.set(1 + P.sq * 0.35, 1 - P.sq, 1 + P.sq * 0.35);
      const tour = (1 - cm) * Math.PI * (o.vue || 1);
      h.H.position.set(o.x, o.y, 0);
      h.H.rotation.set(0, tour - o.lean * 0.38, -o.lean * 0.28);
      // clignote quand il est intouchable, squelette quand il prend le jus
      const xr = h.base || o.xray;
      h.H.visible = !(o.invul && !o.boost && Math.floor(P.t * 14) % 2);
      h.os.forEach(b => (b.visible = xr));
      if (o.xray) h.suit.color.set('#0a0d18');
      else if (o.boost) h.suit.color.setRGB(1.9, 1.75, 1.1);
      else h.suit.color.set('#ffffff');
      ombre.position.set(o.x, (o.sol || 0) + 0.085, 0);
      ombre.scale.setScalar(Math.max(0.35, 1 - (o.y - (o.sol || 0)) * 0.13));
      bulle.visible = !!o.sh;
      if (o.sh) {
        bulle.position.set(o.x, o.y + 1.05, 0);
        bulle.rotation.y += dt;
      }
      aura.visible = !!o.boost;
      if (o.boost) {
        aura.position.set(o.x, o.y + 1.1, 0.3);
        aura.scale.setScalar(4.4 + Math.sin(P.t * 22) * 0.5);
      }
      drone.visible = ps === 'vol';
      if (drone.visible) {
        drone.position.set(o.x, o.y + 2.75, 0);
        drone.rotation.set(-0.12, 0, -o.lean * 0.4);
      }
      // traînée
      for (let i = NL - 1; i > 0; i--) {
        LH[i][0] = LH[i - 1][0];
        LH[i][1] = LH[i - 1][1];
        LH[i][2] = LH[i - 1][2] + o.v * dt;
      }
      LH[0][0] = o.x;
      LH[0][1] = o.y;
      LH[0][2] = 0.1;
      const tr = o.boost ? 1 : ps === 'vol' ? 0.5 : cm > 0.9 ? 0.16 : 0;
      col.set(o.boost ? '#ffd23d' : '#7fd0ff');
      for (let i = 0; i < NL; i++) {
        const e = (1 - i / NL) * tr,
          j = i * 6;
        lp[j] = lp[j + 3] = LH[i][0];
        lp[j + 1] = LH[i][1] + 0.5;
        lp[j + 4] = LH[i][1] + 1.6;
        lp[j + 2] = lp[j + 5] = LH[i][2];
        lc[j] = lc[j + 3] = col.r * e;
        lc[j + 1] = lc[j + 4] = col.g * e;
        lc[j + 2] = lc[j + 5] = col.b * e;
      }
      lg0.attributes.position.needsUpdate = lg0.attributes.color.needsUpdate = true;

      // ---- la Surtension
      const kz = Math.min(1, dt * 4);
      Z.position.x += (o.zx - Z.position.x) * kz;
      Z.position.y += (o.zy + Math.sin(P.t * 5) * 0.13 - Z.position.y) * Math.min(1, dt * 7);
      Z.position.z += (o.zz - Z.position.z) * kz;
      Z.rotation.z = Math.sin(P.t * 7) * 0.12;
      P.zt += dt;
      if (P.zt > 0.05) {
        P.zt = 0;
        zap();
      }
      zc.scale.setScalar(1 + Math.sin(P.t * 31) * 0.06);
      zb.scale.y = o.rire ? 0.5 + Math.abs(Math.sin(P.t * 13)) * 0.9 : 0.3;
      zg.material.rotation += dt * 2;

      // ---- le boss : il flotte, gesticule, s'écrase quand il est touché
      if (boss) {
        const g = boss.G,
          kb = Math.min(1, dt * (o.bk || 3)),
          t = P.t;
        boss.hit = Math.max(0, boss.hit - dt * 2.6);
        g.position.x += (o.bx + Math.sin(t * 0.9) * (o.bcalme ? 0.25 : 0.9) - g.position.x) * kb;
        g.position.y += (o.by + Math.sin(t * 2.3) * 0.22 - g.position.y) * kb;
        g.position.z += (o.bz - g.position.z) * kb;
        const h2 = boss.hit,
          sc = o.bs || 1;
        g.scale.set(sc * (1 + h2 * 0.22), sc * (1 - h2 * 0.2), sc);
        g.rotation.set(
          0.06 + h2 * -0.3,
          Math.sin(t * 1.3) * 0.16 + (o.bvr || 0),
          Math.sin(t * 1.7) * 0.05 + h2 * Math.sin(t * 40) * 0.16
        );
        boss.A.forEach((a, i) => {
          const q = i ? 1 : -1;
          a.rotation.z =
            q * (Math.sin(t * (o.batk ? 9 : 2.6) + i) * (o.batk ? 0.42 : 0.17) + (o.batk ? 0.5 : 0));
          a.rotation.x = o.batk ? -0.5 : 0;
        });
        if (boss.R) boss.R.rotation.z += dt * (o.batk ? 16 : 7);
        const f = 1 + h2 * 2.6 * (Math.floor(t * 26) % 2);
        boss.lit.color.setRGB(f, f, f);
        boss.lum.color.setRGB(1, 1 - h2 * 0.4, 1 - h2 * 0.4);
        bombre.position.set(g.position.x, 0.1, g.position.z);
        bombre.scale.setScalar(sc * Math.max(0.3, 1 - g.position.y * 0.07));
      }
      if (colis.visible) {
        cbox.rotation.y += dt * 1.6;
        colis.rotation.z = Math.sin(P.t * 3) * 0.08;
      }

      // ---- particules
      const vz = o.v * 0.6;
      for (let i = 0; i < PN; i++) {
        const q = pv[i];
        if (q.l <= 0) continue;
        q.l -= dt;
        q.y -= q.g * dt;
        const j = i * 3;
        if (q.l <= 0) pp[j + 1] = -999;
        else {
          pp[j] += q.x * dt;
          pp[j + 1] += q.y * dt;
          pp[j + 2] += (q.z + vz) * dt;
        }
      }
      pg.attributes.position.needsUpdate = pg.attributes.color.needsUpdate = true;

      // ---- traits de vitesse
      const vit = o.boost || plonge > 0.12;
      traits.visible = !calm && !!vit;
      if (traits.visible) {
        for (let i = 0; i < NR; i++) {
          const q = RP[i];
          q[2] += 58 * dt;
          if (q[2] > 6) q[2] -= 46;
          const j = i * 6;
          rp[j] = rp[j + 3] = q[0] + (Math.abs(q[0]) < 2.2 ? (q[0] < 0 ? -3 : 3) : 0);
          rp[j + 1] = q[1];
          rp[j + 4] = q[1];
          rp[j + 2] = q[2];
          rp[j + 5] = q[2] - 3.4;
        }
        rg.attributes.position.needsUpdate = true;
      }

      // ---- caméra
      shake = Math.max(0, shake - dt * 2.4);
      plonge = Math.max(0, plonge - dt * 0.9);
      fovK += ((o.boost ? 13 : 0) + plonge * 26 - fovK) * Math.min(1, dt * 7);
      camB += ((o.boss ? 1 : 0) - camB) * Math.min(1, dt * 2);
      const po = cam.aspect < 1,
        e = cm * cm * (3 - 2 * cm),
        sx = shake ? (Math.random() - 0.5) * shake * 0.5 : 0,
        sy = shake ? (Math.random() - 0.5) * shake * 0.4 : 0;
      // un saut fait à peine bouger la caméra, un vol l'emmène avec lui
      const hy = o.y < 2.2 ? o.y * 0.5 : 1.1 + (o.y - 2.2) * 1.12;
      cam.position.set(
        (1 - e) * (o.cx || 0) + e * o.x * 0.6 + sx,
        (1 - e) * 1.72 + e * ((po ? 4.35 : 3.7) + hy) + sy,
        (1 - e) * (po ? 4.7 : 4.2) + e * (po ? 7.4 : 6.9)
      );
      cible.set(
        (1 - e) * (o.cx || 0) * 0.4 + e * o.x * 0.42,
        (1 - e) * (po ? 0.92 : 1.15) + e * ((po ? 0.55 : 1.2) + hy * 0.9 + camB * 0.55),
        (1 - e) * 0 + e * (po ? -5 : -6)
      );
      cam.lookAt(cible);
      const fv = fov0 + fovK - (1 - e) * 14;
      if (Math.abs(fv - cam.fov) > 0.05) {
        cam.fov = fv;
        cam.updateProjectionMatrix();
      }
    },
    render() {
      ren.render(scene, cam);
    },
    /** Réduit la finesse si le téléphone peine (ms : durée réelle d'une image). */
    perf(ms) {
      ft += (ms - ft) * 0.05;
      if (++fn > 80 && ft > 21 && pr > 0.8) {
        pr = Math.max(0.8, pr * 0.8);
        ren.setPixelRatio(pr);
        size();
        fn = 0;
        ft = 16;
      }
    },
    /** Compile tout d'avance : pas d'à-coup au premier obstacle. */
    chauffe() {
      const L = Object.keys(proto).map(k => [k, get(k)]);
      [warn, foud].forEach(a => a.forEach(m => (m.visible = true)));
      bulle.visible = aura.visible = drone.visible = traits.visible = colis.visible = true;
      hero.os.forEach(b => (b.visible = true));
      ecl.count = 1;
      ren.compile(scene, cam);
      ren.render(scene, cam);
      L.forEach(([k, m]) => put(k, m));
      for (const k of ['fusible', 'resist', 'bobinage', 'disj', 'wago', 'agrafe'])
        for (let i = 0; i < 2; i++) free[k].push(proto[k].clone());
      [warn, foud].forEach(a => a.forEach(m => (m.visible = false)));
      traits.visible = colis.visible = false;
      ecl.count = 0;
    },
    dispose() {
      ro.disconnect();
      scene.traverse(n => {
        if (n.geometry) n.geometry.dispose();
        for (const m of [].concat(n.material || [])) {
          if (m.map) m.map.dispose();
          m.dispose();
        }
      });
      ren.dispose();
      ren.forceContextLoss();
    }
  };
  U.uP.value = 1;
  reglM();
  paint(1);
  // la route se courbe au loin : tous les matériaux du décor suivent
  Object.values(proto)
    .concat(scene)
    .forEach(g => g.traverse(n => [].concat(n.material || []).forEach(m => runPlie(m, UB))));
  return W;
}
