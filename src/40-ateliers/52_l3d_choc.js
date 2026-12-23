/**
 * Labo 3D — Le trajet du courant de défaut (schéma TT)
 *
 * Une maison coupée en deux, le transformateur du quartier, une machine à laver en défaut, une personne.
 * Le circuit est réellement calculé : défaut → masse → prise de terre RA en parallèle avec la personne
 * → sol → prise de terre du neutre RB. La durée de passage dépend de la protection.
 *
 * Hypothèses de calcul (affichées à l'élève) : corps 1 000 Ω, RB 10 Ω, défaut franc.
 * Temps de coupure maximaux d'un différentiel instantané : NF EN 61008-1 (300 ms à IΔn, 150 ms à 2 IΔn, 40 ms à 5 IΔn).
 * Risque de fibrillation : courbe c1 de la CEI 60479-1 (valeurs arrondies).
 */

const L3_CH = { U: 230, RB: 10, corps: 1000, fil: 0.5 };
/** Temps de coupure maximal (s) d'un différentiel instantané de sensibilité dn (A) pour un courant id (A). */
function l3Ddr(id, dn) {
  if (id < dn) return Infinity;
  return id >= 5 * dn ? 0.04 : id >= 2 * dn ? 0.15 : 0.3;
}
/** Courant (mA) au-delà duquel la fibrillation devient possible, pour une durée t (s) : courbe c1. */
function l3C1(t) {
  const P = [
    [0.01, 500],
    [0.1, 400],
    [0.2, 200],
    [0.5, 100],
    [1, 50],
    [3, 40]
  ];
  if (t <= P[0][0]) return P[0][1];
  for (let i = 1; i < P.length; i++)
    if (t <= P[i][0]) {
      const [a, b] = [P[i - 1], P[i]],
        k = Math.log(t / a[0]) / Math.log(b[0] / a[0]);
      return a[1] * (b[1] / a[1]) ** k;
    }
  return 40;
}
/**
 * Calcule une situation.
 * o : { mode: 'masse' | 'phase' | 'pn', terre: bool, ddr: bool, RA: Ω, sol: Ω (chaussures + sol) }
 */
function l3Choc(o) {
  const { U, RB, corps, fil } = L3_CH,
    r = { ...o };
  if (o.mode === 'pn') {
    // entre phase et neutre : le courant revient par le neutre, aucune différence
    r.Ic = U / (corps + fil);
    r.Uc = r.Ic * corps;
    r.dif = 0;
    r.pre = false;
  } else if (o.mode === 'phase') {
    r.Ic = U / (corps + o.sol + RB + fil);
    r.Uc = r.Ic * corps;
    r.dif = r.Ic;
    r.pre = false;
  } else {
    const Rp = corps + o.sol;
    if (o.terre) {
      const Id = U / (o.RA + RB + fil);
      r.Id = Id;
      r.Um = Id * o.RA;
      // le différentiel voit le défaut avant même que quelqu'un touche
      r.pre = o.ddr && Id >= 0.03;
      const Rq = (o.RA * Rp) / (o.RA + Rp),
        I = U / (Rq + RB + fil);
      r.Um2 = I * Rq;
      r.Ic = r.pre ? 0 : r.Um2 / Rp;
      r.dif = I;
    } else {
      r.Id = 0;
      r.Um = U;
      r.pre = false;
      r.Ic = U / (Rp + RB + fil);
      r.dif = r.Ic;
    }
    r.Uc = r.Ic * corps;
  }
  r.mA = r.Ic * 1000;
  r.t = r.pre ? l3Ddr(r.Id, 0.03) : o.ddr ? l3Ddr(r.dif, 0.03) : Infinity;
  // durée du contact : celle de la coupure, sinon le temps d'un non-lâcher (3 s retenues)
  r.T = Math.min(r.t, 3);
  r.issue = r.pre
    ? 'avant'
    : r.mA < 0.5
      ? 'rien'
      : r.mA >= l3C1(r.T)
        ? 'mortel'
        : !isFinite(r.t) && r.mA >= 10
          ? 'bloque'
          : r.t <= 0.3
            ? 'coupe'
            : 'pique';
  return r;
}
const L3_ISS = {
  avant: ['ok', 'Personne n’est touché : le différentiel a coupé dès l’apparition du défaut.'],
  rien: ['ok', 'Courant imperceptible.'],
  pique: [
    'warn',
    'Picotement ou secousse, mais la personne peut lâcher. C’est quand même un défaut à réparer.'
  ],
  coupe: [
    'warn',
    'Forte secousse, mais très brève : le différentiel a coupé avant que le cœur soit en danger. Il limite la durée, pas le courant.'
  ],
  bloque: [
    'ko',
    'Les muscles se contractent : la personne ne peut plus lâcher et rien ne coupe. Danger de mort si cela dure.'
  ],
  mortel: ['ko', 'Fibrillation du cœur possible : situation mortelle.']
};
const L3_CHM = [
  {
    t: 'Le bon cas',
    o: { mode: 'masse', terre: true, ddr: true, RA: 40, sol: 0 },
    q: 'La phase touche la carcasse de la machine. Terre branchée, différentiel 30 mA. Que se passe-t-il ?',
    a: [
      'Le différentiel coupe tout de suite, avant tout contact',
      'Rien tant que personne ne touche',
      'Le disjoncteur 20 A coupe en court-circuit',
      'La machine continue sans danger'
    ],
    x: (r, f) =>
      `Le défaut s'écoule par la terre : ${f(r.Id)}, bien plus que 30 mA. Le différentiel coupe aussitôt : 40 ms au plus.`
  },
  {
    t: 'La terre oubliée',
    o: { mode: 'masse', terre: false, ddr: true, RA: 40, sol: 0 },
    q: 'Même défaut, mais le fil de terre est débranché. Pieds nus sur sol humide, tu touches la machine.',
    a: [
      'Le courant passe par ton corps, puis le différentiel coupe',
      'Le différentiel a coupé avant que tu touches',
      'Rien : il n’y a pas de terre, donc pas de courant',
      'Le disjoncteur coupe'
    ],
    x: (r, f) =>
      `Sans terre, le défaut reste invisible… jusqu'à ce que quelqu'un serve de fil : ${f(r.Ic)} dans le corps. Le différentiel coupe en 40 ms environ. Tu prends la secousse.`
  },
  {
    t: 'La terre seule',
    o: { mode: 'masse', terre: true, ddr: false, RA: 40, sol: 0 },
    q: 'Terre branchée (40 Ω), mais aucun différentiel. Le disjoncteur C20 va-t-il couper ?',
    a: [
      'Non : le courant de défaut est trop faible pour lui',
      'Oui, en quelques millisecondes',
      'Oui, au bout de 40 ms',
      'Non : aucun courant ne circule'
    ],
    x: (r, f) =>
      `Id = 230 / (40 + 10 + 0,5) = ${f(r.Id)} : le disjoncteur 20 A ne voit même pas une surcharge. La carcasse reste à ${l3f(r.Um, 0)} V. En schéma TT, terre et différentiel vont ensemble.`
  },
  {
    t: 'Le contact direct',
    o: { mode: 'phase', terre: true, ddr: true, RA: 40, sol: 0 },
    q: 'Tu touches directement un fil de phase, pieds nus sur sol humide. Le différentiel 30 mA limite-t-il le courant à 30 mA ?',
    a: [
      'Non : il limite la durée, pas le courant',
      'Oui, jamais plus de 30 mA',
      'Oui, si la terre est bonne',
      'Non, il ne fait rien'
    ],
    x: (r, f) =>
      `${f(r.Ic)} traversent le corps, bien plus que 30 mA, mais pendant 40 ms au plus. C'est une protection complémentaire : on ne travaille jamais en comptant dessus.`
  },
  {
    t: 'Le piège',
    o: { mode: 'pn', terre: true, ddr: true, RA: 40, sol: 0 },
    q: 'Une main sur la phase, l’autre sur le neutre. Terre excellente, différentiel 30 mA neuf. Qui te protège ?',
    a: [
      'Rien : ni le différentiel ni le disjoncteur',
      'Le différentiel',
      'Le disjoncteur',
      'La prise de terre'
    ],
    x: (r, f) =>
      `Le courant (${f(r.Ic)}) revient par le neutre : aucune différence, le différentiel ne voit rien. Pour le disjoncteur, tu es un petit appareil. D'où la règle : consigner et vérifier l'absence de tension.`
  },
  {
    t: 'La mauvaise terre',
    o: { mode: 'masse', terre: true, ddr: true, RA: 500, sol: 0 },
    q: 'Terre très mauvaise : 500 Ω. Le différentiel 30 mA coupe-t-il quand même au premier défaut franc ?',
    a: [
      'Oui : 0,45 A dépasse largement 30 mA',
      'Non : au-dessus de 100 Ω, il est aveugle',
      'Non : il faut 10 Ω',
      'Oui, mais seulement si on touche'
    ],
    x: (r, f) =>
      `Id = 230 / 510,5 = ${f(r.Id)}, soit 15 fois 30 mA. Mais avec l'appareil général 500 mA en tête, la norme exige 100 Ω au maximum (50 V / 0,5 A) : cette terre est à refaire.`
  }
];

function chocView(back) {
  l3Screen(
    {
      t: 'La terre qui sauve',
      c: '#c62828',
      mod: 'protections',
      back,
      sub: 'Suis le courant de défaut, de la carcasse au transformateur du quartier.'
    },
    (host, pan) => {
      const st = l3Stage(host, {
        cam: [2.5, 6.5, 17],
        tgt: [0.8, 0.6, 0],
        min: 7,
        max: 30,
        fov: 36,
        wide: 1.55,
        polar: Math.PI * 0.62,
        bg: '#16233d',
        shadow: 12
      });
      const T = THREE,
        S3 = st.scene;
      const o = { mode: 'masse', terre: true, ddr: true, RA: 40, sol: 0 };
      // --- terrain en coupe ---
      const ter = l3Mat('#6d4c33', { roughness: 1 }),
        herbe = l3Mat('#4f8a4a', { roughness: 1 });
      S3.add(l3Box(20, 3.4, 5, ter, 0.5, -2.75, -0.6, 0.05), l3Box(20, 0.16, 5, herbe, 0.5, -1, -0.6, 0.02));
      for (let i = 0; i < 26; i++)
        S3.add(
          l3Mesh(
            new T.SphereGeometry(0.08 + Math.random() * 0.14, 7, 6),
            l3Mat('#8d6d4f', { roughness: 1 }),
            -9 + Math.random() * 19,
            -1.6 - Math.random() * 2.4,
            1.9
          )
        );
      // --- maison ouverte ---
      const mur = l3Mat('#efe6d3', { roughness: 0.9 });
      S3.add(
        l3Box(7.4, 0.2, 4, l3Mat('#b9c4cf', { roughness: 0.7 }), 3.4, -0.82, -0.7, 0.02),
        l3Box(7.4, 4, 0.16, mur, 3.4, 1.2, -2.6, 0.02),
        l3Box(0.16, 4, 3.8, mur, 7.1, 1.2, -0.75, 0.02)
      );
      const toit = l3Box(8.3, 0.18, 2.6, l3Mat('#b5543c', { roughness: 0.8 }), 3.4, 3.72, -1.75, 0.03);
      toit.rotation.x = 0.36;
      S3.add(toit);
      // tableau
      const tab = l3Grp(
        null,
        l3Box(1.3, 1.7, 0.25, L3M.blanc(), 0.75, 1.55, -2.4, 0.06),
        l3Box(1.05, 0.5, 0.12, l3Mat('#dfe3e8'), 0.75, 1.85, -2.24, 0.03)
      );
      const ddrM = l3Mat('#ffcf1a'),
        ddrB = l3Box(0.36, 0.42, 0.16, ddrM, 0.5, 1.85, -2.16, 0.03),
        lev = l3Box(0.14, 0.2, 0.14, L3M.noir(), 0.5, 1.9, -2.04, 0.02),
        dj = l3Box(0.2, 0.42, 0.16, l3Mat('#f7f7f4'), 0.98, 1.85, -2.16, 0.03);
      tab.add(
        ddrB,
        lev,
        dj,
        l3Box(0.1, 0.16, 0.12, L3M.noir(), 0.98, 1.92, -2.04, 0.02),
        l3Box(1.0, 0.09, 0.1, l3Mat(L3C.PE), 0.75, 1.0, -2.22, 0.02)
      );
      S3.add(tab);
      // machine à laver
      const wm = l3Mat('#f2f4f7', { roughness: 0.35 }),
        mach = l3Grp(
          null,
          l3Box(1.5, 1.8, 1.3, wm, 3.5, 0.18, -1.6, 0.08),
          l3Mesh(new T.TorusGeometry(0.46, 0.09, 14, 40), L3M.acier(), 3.5, 0.1, -0.93),
          l3Mesh(
            new T.CircleGeometry(0.42, 32),
            l3Mat('#33475f', { roughness: 0.1, metalness: 0.4 }),
            3.5,
            0.1,
            -0.94
          ),
          l3Box(1.3, 0.22, 0.05, l3Mat('#cfd6de'), 3.5, 0.86, -0.94, 0.02)
        );
      S3.add(mach);
      const spk = l3Arc(st, S3);
      spk.a.set(3.05, 0.55, -0.85);
      spk.b.set(3.35, 0.72, -0.85);
      // personne
      const skin = l3Mat('#e0ac86', { roughness: 0.7 }),
        blouse = l3Mat('#ff8a1f', { roughness: 0.8 }),
        jean = l3Mat('#33518a', { roughness: 0.9 }),
        per = new T.Group();
      const limb = (a, b, r, m) => {
        const A = new T.Vector3(...a),
          B = new T.Vector3(...b),
          e = l3Mesh(new T.CapsuleGeometry(r, A.distanceTo(B), 6, 14), m);
        e.position.lerpVectors(A, B, 0.5);
        e.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize());
        return e;
      };
      per.add(
        l3Mesh(new T.SphereGeometry(0.29, 24, 18), skin, 0, 2.52, 0),
        l3Mesh(new T.SphereGeometry(0.31, 24, 12, 0, 6.3, 0, 1.4), l3Mat('#4b2e1f'), 0, 2.56, -0.03),
        limb([0, 1.35, 0], [0, 1.95, 0], 0.32, blouse),
        limb([-0.17, 0.2, 0], [-0.15, 1.05, 0], 0.14, jean),
        limb([0.17, 0.2, 0.05], [0.15, 1.05, 0], 0.14, jean),
        l3Box(0.22, 0.12, 0.42, skin, -0.17, 0.05, 0.08, 0.05),
        l3Box(0.22, 0.12, 0.42, skin, 0.17, 0.05, 0.12, 0.05)
      );
      const armG = { masse: new T.Group(), phase: new T.Group(), pn: new T.Group() };
      armG.masse.add(
        limb([-0.32, 1.95, 0], [-0.95, 1.6, -0.05], 0.09, blouse),
        limb([-0.95, 1.6, -0.05], [-1.28, 1.52, -0.45], 0.075, skin),
        limb([0.34, 1.95, 0], [0.48, 1.25, 0.05], 0.09, blouse)
      );
      armG.phase.add(
        limb([-0.32, 1.95, 0], [-0.7, 2.25, -0.4], 0.09, blouse),
        limb([-0.7, 2.25, -0.4], [-0.72, 2.55, -0.95], 0.075, skin),
        limb([0.34, 1.95, 0], [0.48, 1.25, 0.05], 0.09, blouse)
      );
      armG.pn.add(
        limb([-0.32, 1.95, 0], [-0.6, 2.25, -0.4], 0.09, blouse),
        limb([-0.6, 2.25, -0.4], [-0.72, 2.55, -0.95], 0.075, skin),
        limb([0.32, 1.95, 0], [0.5, 2.2, -0.4], 0.09, blouse),
        limb([0.5, 2.2, -0.4], [0.4, 2.55, -0.95], 0.075, skin)
      );
      per.add(armG.masse, armG.phase, armG.pn);
      per.position.set(5.55, -0.72, -0.5);
      S3.add(per);
      // boîte ouverte avec fils (contact direct)
      const box = l3Grp(
        null,
        l3Box(1.7, 0.6, 0.14, L3M.blanc(), 5.4, 1.85, -2.45, 0.05),
        l3Tube(
          [
            [4.83, 1.85, -2.35],
            [4.83, 1.85, -1.5]
          ],
          0.05,
          l3Mat(L3C.L1),
          8
        ),
        l3Tube(
          [
            [5.95, 1.85, -2.35],
            [5.95, 1.85, -1.5]
          ],
          0.05,
          l3Mat(L3C.N),
          8
        ),
        l3Cyl(0.06, 0.2, L3M.cu(), 4.83, 1.85, -1.42, 'z'),
        l3Cyl(0.06, 0.2, L3M.cu(), 5.95, 1.85, -1.42, 'z')
      );
      S3.add(box);
      // --- poste du quartier ---
      const pst = l3Grp(
        null,
        l3Box(2.2, 2.0, 1.7, l3Mat('#7d9488', { roughness: 0.7 }), -7, 0.08, -1, 0.08),
        l3Box(2.4, 0.16, 1.9, l3Mat('#55685f'), -7, 1.15, -1, 0.04),
        l3Box(0.8, 1.5, 0.05, l3Mat('#5d7268'), -7, -0.1, -0.13, 0.02)
      );
      const dg = l3Plate(
        0.5,
        0.45,
        (x, w, h) => {
          x.fillStyle = '#ffcf1a';
          x.beginPath();
          x.moveTo(w / 2, 4);
          x.lineTo(w - 4, h - 4);
          x.lineTo(4, h - 4);
          x.fill();
          l3Txt(x, '⚡', w / 2, h * 0.65, h * 0.5, '#111');
        },
        { alpha: true }
      );
      dg.mesh.position.set(-7, 0.25, -0.09);
      pst.add(dg.mesh);
      S3.add(pst);
      // --- câbles ---
      const pL = [
          [-5.9, 0.6, -1],
          [-3.6, 1.0, -1.6],
          [-1.6, 1.7, -2.2],
          [0.5, 2.05, -2.05]
        ],
        pN = [
          [-5.9, 0.35, -1],
          [-3.6, 0.72, -1.6],
          [-1.6, 1.42, -2.2],
          [0.5, 1.68, -2.05]
        ];
      S3.add(l3Tube(pL, 0.05, l3Mat(L3C.L1)), l3Tube(pN, 0.05, l3Mat(L3C.N)));
      const dL = [
          [0.98, 2.05, -2.1],
          [1.3, 2.75, -2.4],
          [2.6, 2.75, -2.4],
          [2.9, 1.5, -2.35],
          [3.0, 0.6, -2.0]
        ],
        dN = [
          [0.98, 1.68, -2.1],
          [1.45, 2.6, -2.4],
          [2.75, 2.6, -2.4],
          [3.1, 1.4, -2.35],
          [3.3, 0.5, -2.1]
        ],
        dP = [
          [3.8, 0.4, -2.2],
          [3.7, 1.4, -2.4],
          [3.4, 2.45, -2.4],
          [1.7, 2.45, -2.4],
          [1.45, 1.4, -2.4],
          [1.2, 1.0, -2.2]
        ];
      S3.add(l3Tube(dL, 0.05, l3Mat(L3C.L1)), l3Tube(dN, 0.05, l3Mat(L3C.N)));
      const pe = l3Tube(dP, 0.055, l3Mat(L3C.PE));
      const pe2p = [
        [0.4, 1.0, -2.2],
        [0.05, 0.3, -2.3],
        [-0.6, -0.6, -1.2],
        [-0.9, -1.0, 0.6],
        [-0.9, -1.6, 1.6]
      ];
      S3.add(
        pe,
        l3Tube(pe2p, 0.055, l3Mat(L3C.PE)),
        l3Cyl(0.07, 2.2, L3M.cu(), -0.9, -2.4, 1.6),
        l3Tube(
          [
            [-6.4, -0.8, -0.2],
            [-6.4, -1.1, 0.8],
            [-6.4, -1.6, 1.6]
          ],
          0.055,
          l3Mat(L3C.PE)
        ),
        l3Cyl(0.07, 2.2, L3M.cu(), -6.4, -2.4, 1.6)
      );
      const nd = l3Mesh(new T.SphereGeometry(0.001), L3M.cu(), -0.9, -3.2, 1.7),
        ne = l3Mesh(new T.SphereGeometry(0.001), L3M.cu(), -6.4, -3.2, 1.7);
      S3.add(nd, ne);
      const lA = st.label(nd, ''),
        lB = st.label(ne, 'R<sub>B</sub> 10 Ω'),
        lM = st.label(mach, '', 0, 'v'),
        lP = st.label(per, '', 3.35, 'v'),
        lT = st.label(tab, '', 0),
        lQ = st.label(pst, 'Transfo du quartier', 0);
      lM.obj = l3Grp(null);
      lM.obj.position.set(3.0, -0.75, 0.5);
      lT.obj = l3Grp(null);
      lT.obj.position.set(1.2, 4.7, -1.8);
      lQ.obj = l3Grp(null);
      lQ.obj.position.set(-6.8, 1.85, -1);
      S3.add(lM.obj, lT.obj, lQ.obj);
      // --- trajets du courant ---
      const sol = [
          [-0.9, -3.3, 1.6],
          [-2.6, -3.9, 1.95],
          [-4.8, -3.9, 1.95],
          [-6.4, -3.3, 1.6],
          [-6.4, -1.6, 1.6],
          [-6.4, -0.6, 0]
        ],
        rp = { top: true, r: 0.09, gap: 0.42 },
        aller = [...pL, [0.98, 1.85, -2], ...dL],
        fA = l3Flow(st, aller, '#ffd53d', rp),
        fPE = l3Flow(st, [[3.3, 0.6, -0.9], ...dP, ...pe2p, ...sol], '#7dff8a', rp),
        fC = l3Flow(
          st,
          [
            [4.2, 0.8, -0.95],
            [4.6, 0.88, -0.6],
            [5.23, 1.22, -0.5],
            [5.55, 0.9, -0.5],
            [5.42, 0.3, -0.5],
            [5.38, -0.7, -0.4],
            [4.4, -1.8, 1.2],
            [1.5, -3.6, 1.95],
            ...sol.slice(1)
          ],
          '#ff4d4d',
          rp
        ),
        fD = l3Flow(
          st,
          [
            [0.98, 2.05, -2.1],
            [1.3, 2.8, -2.4],
            [4.6, 2.8, -2.4],
            [4.83, 1.85, -1.5],
            [5.0, 1.55, -0.95],
            [5.23, 1.22, -0.5],
            [5.55, 0.9, -0.5],
            [5.42, 0.3, -0.5],
            [5.38, -0.7, -0.4],
            [4.4, -1.8, 1.2],
            [1.5, -3.6, 1.95],
            ...sol.slice(1)
          ],
          '#ff4d4d',
          rp
        ),
        fR = l3Flow(
          st,
          [
            [0.98, 2.05, -2.1],
            [1.3, 2.8, -2.4],
            [4.6, 2.8, -2.4],
            [4.83, 1.85, -1.5],
            [5.0, 1.55, -0.95],
            [5.23, 1.22, -0.5],
            [5.87, 1.22, -0.5],
            [5.95, 1.6, -0.95],
            [5.95, 1.85, -1.5],
            [5.8, 2.6, -2.4],
            [1.45, 2.6, -2.4],
            [0.98, 1.68, -2.1],
            ...[...pN].reverse()
          ],
          '#ff4d4d',
          rp
        ),
        fA2 = l3Flow(st, [...pL, [0.98, 1.85, -2]], '#ffd53d', rp);
      // --- déroulement : 0 repos · 1 défaut présent · 2 contact · 3 coupé / fin ---
      let ph = 0,
        t = 0,
        r = l3Choc(o),
        busy = false,
        after = null;
      const launch = cb => {
        r = l3Choc(o);
        ph = 1;
        t = 0;
        busy = true;
        after = cb;
        out('<b>Le défaut apparaît…</b>');
      };
      const rest = () => {
        ph = 0;
        busy = false;
        t = 0;
      };
      const out = h => {
        const e = $('#cho');
        if (e) e.innerHTML = h;
      };
      const calc = () => {
        const L = [];
        if (o.mode === 'masse') {
          if (o.terre)
            L.push(
              `I<sub>d</sub> = 230 / (R<sub>A</sub> + R<sub>B</sub> + 0,5) = 230 / ${l3f(o.RA + 10.5)} = <b>${l3A(r.Id)}</b>`,
              `Tension de la carcasse = R<sub>A</sub> × I<sub>d</sub> = <b>${l3f(r.Um, 0)} V</b>${r.Um > 50 ? ' (au-delà de 50 V : dangereux)' : ''}`
            );
          else
            L.push('Sans terre : aucun courant tant que personne ne touche. La carcasse est à <b>230 V</b>.');
        }
        if (!r.pre) L.push(`Courant dans le corps = <b>${l3A(r.Ic)}</b>`);
        L.push(
          isFinite(r.t)
            ? `Différentiel 30 mA : coupe en <b>${l3f(r.t * 1000, 0)} ms au plus</b>`
            : o.ddr
              ? `Différentiel 30 mA : il voit ${l3A(r.dif)} de différence, <b>il ne coupe pas</b>`
              : 'Aucun différentiel : <b>rien ne coupe</b>'
        );
        return `<ul>${L.map(x => `<li>${x}</li>`).join('')}</ul>`;
      };
      const finish = () => {
        ph = 3;
        busy = false;
        const [c, m] = L3_ISS[r.issue];
        out(`<div class="fb ${c === 'ok' ? 'ok' : c === 'ko' ? 'ko' : 'wa'}">${m}</div>${calc()}`);
        if (after) after(r);
      };
      st.tick((dt, tt) => {
        t += dt;
        if (ph === 1 && t > (r.pre ? 1.6 : 1.9)) {
          if (r.pre) finish();
          else ((ph = 2), (t = 0));
        } else if (ph === 2 && t > 2.8) finish();
        const cut = ph === 3 && isFinite(r.t);
        lev.position.y = cut ? 1.78 : 1.9;
        ddrM.emissive.setRGB(cut ? 0.9 : 0, 0, 0);
        ddrB.visible = lev.visible = o.ddr;
        pe.visible = o.terre;
        mach.visible = true;
        const live = ph >= 1 && !cut;
        spk.on = o.mode === 'masse' && live ? 1 : 0;
        const vm = o.mode === 'masse' && live ? (o.terre ? (ph >= 2 ? r.Um2 : r.Um) : 230) : 0;
        wm.emissive.setRGB(vm > 50 ? 0.35 + 0.15 * Math.sin(tt * 8) : 0, 0, 0);
        const con = (ph === 2 || (ph === 3 && !cut)) && !r.pre;
        fPE.set(o.mode === 'masse' && o.terre && live ? 2.6 : 0);
        fA.set(o.mode === 'masse' && live && (o.terre || con) ? 2.6 : 0);
        fC.set(o.mode === 'masse' && con ? 2.4 : 0);
        fD.set(o.mode === 'phase' && con ? 2.6 : 0);
        fR.set(o.mode === 'pn' && con ? 2.6 : 0);
        fA2.set(o.mode !== 'masse' && con ? 2.6 : 0);
        const bad = con && r.mA >= 10;
        per.position.x =
          5.55 +
          (bad ? Math.sin(tt * 60) * 0.03 : 0) +
          (ph < 2 || r.pre ? (o.mode === 'masse' ? 0.7 : 0.0) : 0);
        per.position.z = -0.5 + (ph < 2 || r.pre ? 0.5 : 0);
        skin.emissive.setRGB(bad ? 0.5 : 0, 0, 0);
        for (const k in armG) armG[k].visible = k === o.mode;
        box.visible = o.mode !== 'masse';
        lM.show(o.mode === 'masse');
        lM.set(ph ? `Carcasse : <b>${l3f(vm, 0)} V</b>` : 'Machine');
        lP.set(con ? `<b>${l3A(r.Ic)}</b> dans le corps` : 'Toi');
        lA.set(`R<sub>A</sub> ${o.terre ? o.RA + ' Ω' : 'débranchée'}`);
        lT.set(cut ? '<b>30 mA : déclenché</b>' : o.ddr ? 'Différentiel 30 mA' : 'Pas de différentiel');
      });
      // --- interface ---
      const free = () => {
        rest();
        pan.innerHTML = `${tabs('libre')}<div class="l3-lbl">Je touche</div>${l3Seg(
          'cm',
          [
            ['masse', 'la carcasse'],
            ['phase', 'la phase'],
            ['pn', 'phase + neutre']
          ],
          o.mode
        )}
 <div class="l3-chips"><button id="ct" class="${o.terre ? 'on' : ''}">Terre branchée</button><button id="cd" class="${o.ddr ? 'on' : ''}">Différentiel 30 mA</button><button id="cs" class="${o.sol ? 'on' : ''}">Chaussures sèches isolantes</button></div>
 ${l3Sl('cr', 'Prise de terre R<sub>A</sub> :', 5, 500, 5, o.RA)}<button class="btn y" id="cg">Provoquer le défaut</button><div id="cho" class="l3-read">Règle la situation, puis provoque le défaut.</div>
 <p class="l3-note">Hypothèses : corps 1 000 Ω, terre du neutre 10 Ω, défaut franc, chaussures sèches 50 000 Ω. En vrai, la résistance du corps varie beaucoup (tension, peau humide, trajet) : ne jamais compter dessus.</p>`;
        bindTabs();
        l3SegOn('cm', v => ((o.mode = v), rest()));
        const tg = (id, f) =>
          ($(id).onclick = e => (
            e.currentTarget.classList.toggle('on', f()),
            rest(),
            out('Situation modifiée. Provoque le défaut.')
          ));
        tg('#ct', () => (o.terre = !o.terre));
        tg('#cd', () => (o.ddr = !o.ddr));
        tg('#cs', () => !!(o.sol = o.sol ? 0 : 50000));
        const cr = () => {
          o.RA = +$('#cr').value;
          $('#crv').innerHTML = `${o.RA} Ω${o.RA > 100 ? ' <span class="ko">(plus de 100 Ω)</span>' : ''}`;
        };
        $('#cr').oninput = () => (cr(), rest());
        cr();
        $('#cg').onclick = () => !busy && launch();
      };
      const tabs = k =>
        `<div class="l3-tabs"><button data-ct="mis" class="${k === 'mis' ? 'on' : ''}">6 situations</button><button data-ct="libre" class="${k === 'libre' ? 'on' : ''}">Essais libres</button></div>`;
      const bindTabs = () =>
        $$('[data-ct]').forEach(b => (b.onclick = () => (b.dataset.ct === 'mis' ? mission(0, 0) : free())));
      const mission = (i, good) => {
        rest();
        if (i >= L3_CHM.length) {
          const s = l3S().choc,
            stars = good >= 6 ? 3 : good >= 4 ? 2 : good >= 2 ? 1 : 0;
          s.best = Math.max(s.best || 0, stars);
          save();
          pan.innerHTML = tabs('mis') + '<div id="che"></div>';
          bindTabs();
          return l3End($('#che'), {
            stars,
            t: `${good} / 6 prévisions justes`,
            m: 'À retenir : la terre rend le défaut visible, le différentiel le coupe, et seule la consignation protège celui qui travaille.',
            on: () => mission(0, 0),
            back
          });
        }
        const M = L3_CHM[i];
        Object.assign(o, M.o);
        r = l3Choc(o);
        pan.innerHTML = `${tabs('mis')}<div class="l3-lbl">Situation ${i + 1} / 6 · ${esc(M.t)}</div><div id="chq"></div><div id="cho" class="l3-read" hidden></div>`;
        bindTabs();
        l3Top();
        const box2 = $('#chq'),
          as = shuf(M.a);
        box2.innerHTML = `<div class="l3-q"><p>${esc(M.q)}</p><div class="l3-as">${as.map((a, j) => `<button data-i="${j}">${esc(a)}</button>`).join('')}</div></div>`;
        $$('.l3-as button', box2).forEach(
          b =>
            (b.onclick = () => {
              const ok = as[+b.dataset.i] === M.a[0];
              $$('.l3-as button', box2).forEach(x => (x.disabled = true));
              b.classList.add('sel');
              $('#cho').hidden = false;
              launch(rr => {
                $$('.l3-as button', box2).forEach(x => as[+x.dataset.i] === M.a[0] && x.classList.add('ok'));
                if (!ok) b.classList.add('ko');
                bump(ok, ok ? 12 : 3);
                $('#cho').insertAdjacentHTML(
                  'afterbegin',
                  `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Bien vu.' : 'Raté.'}</b> ${M.x(rr, l3A)}</div><button class="btn y" id="chn">${i < 5 ? 'Situation suivante' : 'Voir le résultat'}</button>`
                );
                $('#chn').onclick = () => mission(i + 1, good + (ok ? 1 : 0));
              });
              host.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            })
        );
      };
      mission(0, 0);
      L3.dbg = { o, launch, free };
    }
  );
}
