/**
 * Survolté, les boss : un par étape du programme (même ordre que STAGES)
 *
 * corps, bras (q : -1 gauche, 1 droite) et tour (pièce qui tourne) sont faits avec la boîte à formes runKit().
 * Ils regardent vers +z, vers le coureur. Le combat est dans 46b_survolte_jeu.js.
 */

/** Visage commun : deux gros yeux fâchés et une rangée de dents. */
function runFace(K, y, z, o = {}) {
  const e = o.e || 0.52,
    r = o.r || 0.36;
  [-1, 1].forEach(q => {
    K.sph(r, '#ffffff', q * e, y, z, { s: [1, 1.12, 0.5], l: 1 });
    K.sph(r * 0.46, o.p || '#e0382f', q * e * 0.86, y - 0.04, z + r * 0.42, { s: [1, 1.1, 0.5], l: 1 });
    K.sph(r * 0.2, '#14182a', q * e * 0.84, y - 0.04, z + r * 0.62, { s: [1, 1.1, 0.5], l: 1 });
    K.box(r * 2.5, r * 0.55, 0.3, o.s || '#14182a', q * e, y + r * 0.98, z + 0.06, { r: [0, 0, q * 0.42] });
  });
  if (o.m === 0) return;
  const w = o.m || 1.3,
    ym = y - r * 2.25;
  K.box(w, 0.52, 0.16, '#14182a', 0, ym, z - 0.04, { l: 1 });
  const n = Math.round(w / 0.24);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + ((i + 0.5) * w) / n;
    K.cyl(0.115, 0.24, '#ffffff', x, ym + 0.15, z + 0.05, { r2: 0.02, n: 4, r: [Math.PI, 0, 0], l: 1 });
    K.cyl(0.115, 0.22, '#ffffff', x, ym - 0.15, z + 0.05, { r2: 0.02, n: 4, l: 1 });
  }
}
/** Bras-câble en arc, avec une petite pièce au bout. */
function runCable(K, q, c, P, r, bout) {
  for (let i = 1; i < P.length; i++) {
    K.bar([P[i - 1][0] * q, P[i - 1][1], P[i - 1][2]], [P[i][0] * q, P[i][1], P[i][2]], r, c);
    K.sph(r * 1.02, c, P[i][0] * q, P[i][1], P[i][2], { n: 8, m: 6 });
  }
  const e = P[P.length - 1];
  bout(e[0] * q, e[1], e[2]);
}
const RUN_BOSS = [
  {
    n: 'Baron Pile',
    s: 'Il est à plat, mais il ne lâche rien.',
    c: '#ff9a2e',
    dit: ['Tu manques de tension, petit !', 'Je te laisse le pôle négatif.', 'U égale R fois MOI !'],
    aie: ['Ma capacité !', 'Je me décharge…', 'Aïe, mon pôle plus !'],
    fin: 'Je… suis… à plat…',
    corps(K) {
      K.cyl(1.3, 2.3, '#262d4a', 0, -0.55, 0, { n: 28 });
      K.cyl(1.32, 1.25, '#ff8a1f', 0, 1.2, 0, { n: 28 });
      K.cyl(1.22, 0.14, '#c9d4ee', 0, 1.86, 0, { n: 28 });
      K.cyl(0.5, 0.42, '#e9edf5', 0, 2.1, 0);
      K.cyl(1.22, 0.16, '#c9d4ee', 0, -1.76, 0, { n: 28 });
      K.box(0.66, 0.17, 0.1, '#ffffff', 0, 1.38, 1.3, { l: 1 });
      K.box(0.17, 0.66, 0.1, '#ffffff', 0, 1.38, 1.3, { l: 1 });
      runFace(K, 0.28, 1.2, { m: 1.2 });
    },
    bras(K, q) {
      runCable(
        K,
        q,
        q > 0 ? '#e0382f' : '#39435f',
        [
          [0, 0, 0],
          [0.8, 0.5, 0.2],
          [1.5, 0.2, 0.5],
          [1.9, -0.5, 0.8]
        ],
        0.13,
        (x, y, z) => {
          [-1, 1].forEach(p => {
            K.box(0.16, 0.95, 0.3, q > 0 ? '#ff6a5a' : '#7a86a8', x + p * 0.2, y - 0.5, z, {
              r: [0, 0, p * 0.24]
            });
            for (let i = 0; i < 3; i++)
              K.cyl(0.07, 0.14, '#e9edf5', x + p * 0.16, y - 0.62 - i * 0.14, z, {
                r2: 0.01,
                n: 4,
                r: [0, 0, p * 1.57]
              });
          });
        }
      );
    }
  },
  {
    n: 'Le Court-Jus',
    s: 'Une pelote de fils dénudés, très mal lunée.',
    c: '#ff4a3a',
    dit: ['Phase, neutre, on se fait un câlin ?', 'Clac ! Ha ha !', 'Ton disjoncteur, il dort ?'],
    aie: ['Qui m’a isolé ?!', 'Mon contact !', 'Hé, pas les gaines !'],
    fin: 'Coupé… par un 16 ampères…',
    corps(K) {
      K.sph(1.35, '#5a1a1a', 0, 0, 0, { n: 20, m: 14 });
      const C = ['#e0382f', '#2f8fdc', '#ff7a1f', '#b03a2a', '#58b947', '#e0382f'];
      for (let i = 0; i < 9; i++)
        K.tor(1.36 + (i % 3) * 0.05, 0.13, C[i % 6], 0, 0, 0, { r: [i * 0.7, i * 1.1, i * 0.35], n: 26 });
      for (let i = 0; i < 7; i++) {
        const a = i * 0.9 + 0.3;
        K.bar(
          [Math.cos(a) * 1.3, Math.sin(a) * 1.3, 0],
          [Math.cos(a) * 1.95, Math.sin(a) * 1.95, 0.1],
          0.1,
          C[i % 6]
        );
        K.bar(
          [Math.cos(a) * 1.95, Math.sin(a) * 1.95, 0.1],
          [Math.cos(a) * 2.25, Math.sin(a) * 2.25, 0.15],
          0.05,
          '#ffcf8a',
          { l: 1 }
        );
      }
      runFace(K, 0.3, 1.38, { m: 1.4, p: '#ff9a1f' });
    },
    bras(K, q) {
      runCable(
        K,
        q,
        q > 0 ? '#ff7a1f' : '#2f8fdc',
        [
          [0, 0, 0],
          [0.7, 0.8, 0.2],
          [1.4, 0.9, 0.5],
          [1.9, 0.2, 0.8]
        ],
        0.15,
        (x, y, z) => {
          for (let i = -1; i < 2; i++)
            K.bar([x, y, z], [x + i * 0.26 + q * 0.16, y - 0.62, z + 0.1], 0.045, '#ffcf8a', { l: 1 });
        }
      );
    }
  },
  {
    n: 'La Pieuvre multiprise',
    s: 'Six appareils sur la même rallonge. Forcément.',
    c: '#35c6e8',
    dit: ['Encore une petite rallonge ?', 'Branche-toi sur moi !', 'Seize ampères ? Jamais entendu parler.'],
    aie: ['Ça chauffe !', 'Ma terre !', 'Débranche pas ça !'],
    fin: 'Une prise… par circuit… compris…',
    corps(K) {
      K.box(4.2, 1.75, 1.1, '#f1f4fa', 0, 0.35, 0);
      K.box(4.4, 0.2, 1.2, '#35a9c8', 0, -0.55, 0);
      K.box(4.4, 0.2, 1.2, '#35a9c8', 0, 1.25, 0);
      [-1.62, 1.62].forEach(x => {
        K.cyl(0.42, 0.12, '#c3cde4', x, 0.36, 0.56, { r: [Math.PI / 2, 0, 0], n: 20 });
        [-0.14, 0.14].forEach(d => K.sph(0.07, '#14182a', x + d, 0.34, 0.63));
      });
      K.box(0.42, 0.26, 0.12, '#ff3a2a', 0, 1.02, 0.58, { l: 1 });
      runFace(K, 0.62, 0.56, { m: 1.25, e: 0.48, r: 0.32 });
      [-1.5, -0.5, 0.5, 1.5].forEach((x, i) => {
        runCable(
          K,
          1,
          '#35a9c8',
          [
            [x, -0.55, 0],
            [x * 1.15, -1.25, 0.25],
            [x * 1.3 + (i % 2 ? 0.3 : -0.3), -1.8, 0]
          ],
          0.13,
          (a, b, c) => {
            K.cyl(0.24, 0.4, '#1d2b4f', a, b - 0.15, c);
            [-0.09, 0.09].forEach(d => K.cyl(0.035, 0.26, '#ffcf8a', a + d, b - 0.45, c, { l: 1 }));
          }
        );
      });
    },
    bras(K, q) {
      runCable(
        K,
        q,
        '#2b8fb0',
        [
          [0, 0, 0],
          [0.7, 0.7, 0.2],
          [1.3, 0.5, 0.6],
          [1.5, -0.3, 0.9]
        ],
        0.16,
        (x, y, z) => {
          K.cyl(0.34, 0.5, '#1d2b4f', x, y - 0.25, z);
          [-0.13, 0.13].forEach(d => K.cyl(0.05, 0.36, '#ffcf8a', x + d, y - 0.66, z, { l: 1 }));
        }
      );
    }
  },
  {
    n: 'Moteur Enragé',
    s: 'Branché en triangle par un stagiaire. Il s’en souvient.',
    c: '#4f8dff',
    dit: ['Tu tournes à l’envers !', 'Huit fois mon courant au démarrage !', 'Je vais te mettre au régime.'],
    aie: ['Mon rotor !', 'Je glisse, je glisse !', 'Pas l’étoile, pas l’étoile !'],
    fin: 'Thermique… déclenché…',
    corps(K) {
      K.cyl(1.35, 2.1, '#2f62c8', 0, 0, -0.2, { r: [Math.PI / 2, 0, 0], n: 28 });
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.283;
        K.box(0.12, 0.34, 1.9, '#1f4694', Math.cos(a) * 1.46, Math.sin(a) * 1.46, -0.2, {
          r: [0, 0, a - Math.PI / 2]
        });
      }
      K.cyl(1.42, 0.24, '#c9d4ee', 0, 0, 0.9, { r: [Math.PI / 2, 0, 0], n: 28 });
      K.cyl(1.2, 0.1, '#33406e', 0, 0, 1.02, { r: [Math.PI / 2, 0, 0], n: 28 });
      K.box(1.3, 0.7, 0.9, '#ffcf1a', 0, 1.72, -0.2);
      K.bolt(0.6, '#14182a', 0, 1.72, 0.27);
      [-0.9, 0.9].forEach(x => K.box(0.6, 0.3, 1.8, '#1f4694', x, -1.6, -0.2));
      runFace(K, 0.28, 1.08, { m: 1.15 });
    },
    bras(K, q) {
      runCable(
        K,
        q,
        '#39435f',
        [
          [0, 0, 0],
          [0.8, 0.4, 0.2],
          [1.3, -0.1, 0.6]
        ],
        0.17,
        (x, y, z) => {
          K.cyl(0.55, 0.24, '#aab4c4', x, y, z + 0.1, { r: [Math.PI / 2, 0, 0], n: 18 });
          for (let i = 0; i < 9; i++)
            K.box(
              0.2,
              0.2,
              0.24,
              '#e9edf5',
              x + Math.cos(i * 0.698) * 0.62,
              y + Math.sin(i * 0.698) * 0.62,
              z + 0.1,
              { r: [0, 0, i * 0.698] }
            );
        }
      );
    },
    // le ventilateur, derrière
    tour(K) {
      for (let i = 0; i < 6; i++)
        K.box(
          0.62,
          2.15,
          0.1,
          i % 2 ? '#ff5a4a' : '#ffcf1a',
          Math.cos(i * 1.047) * 1.35,
          Math.sin(i * 1.047) * 1.35,
          -1.55,
          { r: [0.35, 0, i * 1.047 - Math.PI / 2] }
        );
      K.cyl(0.4, 0.5, '#c9d4ee', 0, 0, -1.5, { r: [Math.PI / 2, 0, 0] });
    }
  },
  {
    n: 'Le Fantôme du neutre',
    s: 'La panne qu’on ne voit jamais quand on la cherche.',
    c: '#8fd0ff',
    dit: ['Tu ne me trouveras jamais.', 'Un coup je marche, un coup je marche pas…', 'As-tu mesuré ? Bouh !'],
    aie: ['Il a mesuré !', 'Démasqué !', 'Qui a trouvé la boîte de dérivation ?'],
    fin: 'Vu… et réparé… Bouh.',
    corps(K) {
      const c = '#bfe4ff';
      K.sph(1.35, c, 0, 0.75, 0, { n: 24, m: 16, l: 1 });
      K.cyl(1.35, 1.7, c, 0, -0.1, 0, { r2: 1.35, n: 24, l: 1 });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.283;
        K.sph(0.44, i % 2 ? '#a4d3fa' : c, Math.cos(a) * 0.98, -1.05 - (i % 2) * 0.34, Math.sin(a) * 0.98, {
          n: 10,
          m: 8,
          l: 1
        });
      }
      [-0.5, 0.5].forEach(
        x => (
          K.sph(0.36, '#14305a', x, 0.85, 1.14, { s: [1, 1.35, 0.5], l: 1 }),
          K.sph(0.13, '#ffffff', x + 0.08, 1.02, 1.32, { l: 1 })
        )
      );
      K.sph(0.4, '#14305a', 0, 0.02, 1.22, { s: [1, 1.3, 0.4], l: 1 });
      K.tor(1.4, 0.09, '#2f8fdc', 0, 0.3, 0, { r: [1.35, 0.2, 0] });
      K.box(0.7, 0.5, 0.1, '#ffffff', 0.95, -0.35, 1.02, { r: [0, 0.5, -0.12] });
      K.box(0.4, 0.07, 0.05, '#e0382f', 0.97, -0.35, 1.1, { r: [0, 0.5, -0.12], l: 1 });
    },
    bras(K, q) {
      runCable(
        K,
        q,
        '#bfe4ff',
        [
          [0, 0, 0],
          [0.7, 0.5, 0.3],
          [1.2, 0.9, 0.6]
        ],
        0.26,
        (x, y, z) => K.sph(0.36, '#bfe4ff', x, y, z, { l: 1 })
      );
    }
  },
  {
    n: 'Comte Nimbus',
    s: 'Le nuage qui tombe toujours pile sur les panneaux.',
    c: '#a78bff',
    dit: ['Plus de soleil, plus de courant !', 'Je fais de l’ombre à ta carrière.', 'Zéro watt-crête !'],
    aie: ['Mon ombre !', 'Une éclaircie ? Non !', 'Aïe, un micro-onduleur !'],
    fin: 'Il fait… beau…',
    corps(K) {
      [
        [0, 0.2, 0, 1.35],
        [-1.25, -0.05, -0.1, 1],
        [1.25, -0.05, -0.1, 1],
        [-0.65, 0.95, -0.2, 0.95],
        [0.7, 1.05, -0.2, 1],
        [-2.05, -0.35, -0.2, 0.62],
        [2.05, -0.35, -0.2, 0.62],
        [0, -0.45, 0.1, 1.05]
      ].forEach(([x, y, z, r], i) =>
        K.sph(r, i % 3 === 1 ? '#5a5f8f' : i % 3 ? '#6f75a8' : '#7c83b8', x, y, z, { n: 18, m: 12 })
      );
      [-1.3, 0, 1.3].forEach((x, i) => K.bolt(1.25, '#ffe14a', x, -1.65 - (i % 2) * 0.25, 0.1, { l: 1 }));
      K.cyl(0.62, 0.9, '#14182a', 0.35, 2.25, -0.2, { n: 20, r: [0, 0, -0.14] });
      K.cyl(1, 0.1, '#14182a', 0.29, 1.84, -0.2, { n: 20, r: [0, 0, -0.14] });
      K.cyl(0.64, 0.2, '#8a35e0', 0.31, 1.98, -0.2, { n: 20, r: [0, 0, -0.14] });
      runFace(K, 0.42, 1.26, { m: 1.4, p: '#8a35e0' });
    },
    bras(K, q) {
      [0, 0.5, 0.95].forEach((x, i) =>
        K.sph(0.42 + (i === 2 ? 0.14 : 0), '#7c83b8', q * (x + 0.3), i * 0.16, 0.3 + i * 0.22, {
          n: 12,
          m: 8
        })
      );
    }
  },
  {
    n: 'Maître Zéro-Pointé',
    s: 'Il corrige tout en rouge. Même toi.',
    c: '#6fd06a',
    dit: ['Sortez une feuille !', 'Hors sujet !', 'Et la retenue, elle est où ?'],
    aie: ['Il a relu sa copie !', 'Vingt sur vingt ?!', 'Ma marge rouge !'],
    fin: 'Mention… très bien…',
    corps(K) {
      K.box(3.1, 3.7, 0.7, '#2f8a4a', 0, 0.1, -0.1);
      K.box(2.9, 3.5, 0.5, '#fffdf0', 0.12, 0.1, 0.12);
      K.box(3.1, 3.7, 0.14, '#3aa65a', 0, 0.1, 0.42);
      K.box(0.3, 3.7, 0.86, '#1f6a38', -1.5, 0.1, 0.1);
      K.box(2, 0.62, 0.06, '#fffdf0', 0.1, 1.45, 0.5);
      K.box(1.4, 0.09, 0.05, '#e0382f', 0.1, 1.52, 0.54, { l: 1 });
      K.box(1, 0.09, 0.05, '#e0382f', 0.1, 1.34, 0.54, { l: 1 });
      [-0.52, 0.52].forEach(x => K.tor(0.46, 0.07, '#14182a', x, 0.42, 0.78, { n: 20 }));
      K.box(0.26, 0.07, 0.07, '#14182a', 0, 0.44, 0.8);
      runFace(K, 0.42, 0.55, { m: 1.5 });
    },
    bras(K, q) {
      runCable(
        K,
        q,
        '#1f6a38',
        [
          [0, 0, 0],
          [0.7, 0.3, 0.3],
          [1.1, 0.9, 0.7]
        ],
        0.15,
        (x, y, z) => {
          if (q > 0) {
            K.cyl(0.15, 1.8, '#e0382f', x, y + 0.3, z, { r: [0, 0, -0.5], l: 0 });
            K.cyl(0.15, 0.3, '#ffcf8a', x - 0.51, y - 0.64, z, { r: [Math.PI, 0, -0.5], r2: 0.02 });
          } else {
            K.box(0.35, 1.9, 0.1, '#ffcf1a', x, y + 0.3, z, { r: [0, 0, 0.4] });
            for (let i = 0; i < 7; i++)
              K.box(0.16, 0.04, 0.12, '#14182a', x - 0.3 + i * 0.1 + 0.08, y - 0.38 + i * 0.24, z + 0.01, {
                r: [0, 0, 0.4]
              });
          }
        }
      );
    }
  }
];

/** Fabrique le modèle du boss i : { G, B (corps qui se déforme), A [bras], R (pièce qui tourne), lit, lum }. */
function runBossMk(i) {
  const T = THREE,
    b = RUN_BOSS[i],
    lit = new T.MeshLambertMaterial({ vertexColors: true, fog: false }),
    lum = new T.MeshBasicMaterial({ vertexColors: true, fog: false }),
    M = { lit, lum },
    f = fn => {
      const K = runKit();
      fn(K);
      return runFuse(K.G, M);
    },
    G = new T.Group(),
    B = new T.Group(),
    A = [-1, 1].map(q => {
      const g = f(K => b.bras(K, q));
      g.position.set(
        q * (b.px || (i === 2 ? 2.05 : i === 6 ? 1.55 : 1.25)),
        b.py != null ? b.py : i === 4 ? 0.1 : 0.2,
        0.1
      );
      B.add(g);
      return g;
    }),
    R = b.tour ? f(b.tour) : null;
  B.add(f(b.corps));
  if (R) {
    R.position.y = b.ty || 0;
    B.add(R);
  }
  G.add(B);
  G.traverse(n => (n.frustumCulled = false));
  return { G, B, A, R, lit, lum, i };
}
/** Portrait d'un boss (image PNG) pour le menu, dessiné une seule fois. */
const RUN_PORT = {};
function runBossImg(i) {
  if (RUN_PORT[i]) return RUN_PORT[i];
  const T = THREE,
    ren = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  ren.setSize(240, 240, false);
  const cam = new T.PerspectiveCamera(32, 1, 0.1, 50);
  cam.position.set(1.6, 0.9, 11.4);
  cam.lookAt(0, 0.1, 0);
  for (let k = 0; k < RUN_BOSS.length; k++) {
    const sc = new T.Scene(),
      m = runBossMk(k),
      s = new T.DirectionalLight('#fff4e0', 2.6);
    s.position.set(-3, 5, 7);
    sc.add(new T.HemisphereLight('#ffffff', '#5a5f8f', 2), s, m.G);
    ren.render(sc, cam);
    RUN_PORT[k] = ren.domElement.toDataURL('image/png');
    sc.traverse(n => n.geometry && n.geometry.dispose());
    m.lit.dispose();
    m.lum.dispose();
  }
  ren.dispose();
  ren.forceContextLoss();
  return RUN_PORT[i];
}
