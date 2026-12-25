/** Cours animés, suite : bases, puissance, alternatif, mesures, réseau, sécurité (voir 58_anim_moteur.js) */

anim({
  id: 'noeud',
  m: 'bases',
  h: 'Lois de Kirchhoff',
  t: 'La loi des nœuds',
  s: 'Ce qui arrive repart, toujours.',
  p: { a: 6, b: 4, e: 1 },
  et: [
    {
      x: 'Un *nœud*, c’est un endroit où plusieurs fils se rejoignent. Une boîte de dérivation, par exemple.',
      p: { a: 6, b: 4, e: 1 }
    },
    {
      x: 'Il arrive 10 ampères. Ils se partagent : 6 d’un côté, 4 de l’autre. 6 plus 4 font 10, *rien ne se perd*.',
      p: { a: 6, b: 4, e: 2 }
    },
    {
      x: 'Essaie : plus une branche prend de courant, plus le fil d’arrivée doit en fournir.',
      p: { e: 3 },
      r: { k: 'b', n: 'Branche du bas', a: 0, b: 14, u: 'A' }
    },
    {
      x: 'C’est pour cela que le fil d’arrivée est plus gros et protégé : il porte la *somme* de tous les appareils.',
      p: { a: 6, b: 10, e: 4 }
    }
  ],
  d(K, p) {
    const i = p.a + p.b,
      w = 6 + (p.e > 3.5 ? 7 : 0);
    K.fil(
      [
        [16, 140],
        [130, 140]
      ],
      aC.L,
      w
    );
    K.fil(
      [
        [130, 140],
        [190, 70],
        [262, 70]
      ],
      aC.L,
      6
    );
    K.fil(
      [
        [130, 140],
        [190, 210],
        [262, 210]
      ],
      aC.L,
      6
    );
    K.flow(
      [
        [16, 140],
        [130, 140]
      ],
      i / 7,
      { gap: 20 }
    );
    K.flow(
      [
        [130, 140],
        [190, 70],
        [262, 70]
      ],
      p.a / 6
    );
    K.flow(
      [
        [130, 140],
        [190, 210],
        [262, 210]
      ],
      p.b / 6
    );
    K.lueur(130, 140, 46, '#ffd23d', 0.35 + 0.2 * Math.sin(K.t * 3));
    K.box(108, 118, 44, 44, { f: '#dfe6f5', c: '#fff', r: 9 });
    K.rond(130, 140, 8, { f: '#14204a' });
    K.box(262, 46, 82, 48, { f: '#7a4a3a', c: '#e8c39a' });
    K.txt('four', 303, 70, { s: 16 });
    K.box(262, 186, 82, 48, { f: '#3a5a7a', c: '#a8d0f0' });
    K.txt('lave-linge', 303, 210, { s: 14 });
    K.al(aG(p.e, 2), () => {
      K.bul(fr(rd(i, 0)) + ' A', 60, 106, { s: 17 });
      K.bul(fr(rd(p.a, 0)) + ' A', 214, 42, { s: 15 });
      K.bul(fr(rd(p.b, 0)) + ' A', 214, 240, { s: 15 });
    });
    K.al(aV(p.e, 1), () => K.txt('nœud', 130, 180, { s: 16, c: aC.or }));
  }
});

anim({
  id: 'resfil',
  m: 'bases',
  h: "Résistance d'un conducteur",
  t: 'Long et fin, ça résiste',
  s: 'La résistance d’un fil.',
  p: { l: 10, s: 1.5, e: 1 },
  et: [
    {
      x: 'Un fil, c’est comme un tuyau. S’il est *long*, le courant frotte plus longtemps : la résistance monte.',
      p: { l: 40, s: 1.5, e: 1 }
    },
    { x: 'S’il est *gros*, le courant a de la place : la résistance baisse.', p: { l: 40, s: 6, e: 2 } },
    {
      x: 'Le calcul : rhô, fois la longueur, divisé par la section. Pour le cuivre, rhô vaut 0,017.',
      p: { l: 40, s: 1.5, e: 3 }
    },
    {
      x: 'Règle la longueur du câble. Le courant fait l’*aller et le retour* : on compte deux fois la longueur.',
      p: { l: 20, s: 1.5, e: 4 },
      r: { k: 'l', n: 'Longueur du câble', a: 5, b: 50, u: 'm' }
    }
  ],
  d(K, p) {
    const h = 12 + p.s * 7,
      L = 40 + p.l * 5.2,
      R = (0.017 * p.l * (p.e > 3.5 ? 2 : 1)) / p.s,
      x0 = 180 - L / 2;
    K.box(x0, 92 - h / 2, L, h, { f: '#8a4b2a', r: h / 2 });
    K.box(x0, 92 - h * 0.34, L, h * 0.68, { f: '#d9814a', r: h * 0.34 });
    K.flow(
      [
        [x0 + 4, 92],
        [x0 + L - 4, 92]
      ],
      0.35 + 0.5 / (0.3 + R),
      { gap: 20 }
    );
    K.fl(180, 144, x0, 144, '#8a9ac2', 3);
    K.fl(180, 144, x0 + L, 144, '#8a9ac2', 3);
    K.bul(fr(rd(p.l, 0)) + ' m', 180, 144, { s: 15 });
    K.bul(fr(rd(p.s, 1)) + ' mm²', 180, 40, { s: 15, f: '#e8a878' });
    K.jauge(50, 186, 260, R / 1.15, aC.ko, 'résistance : ' + fr(rd(R, 2)) + ' Ω');
    K.al(aG(p.e, 3), () => K.txt('R = ρ × L ÷ S', 180, 232, { s: 26, c: aC.or }));
    K.al(aG(p.e, 4), () =>
      K.txt('aller + retour : ' + fr(rd(p.l * 2, 0)) + ' m de fil', 180, 260, { s: 14 })
    );
  }
});

anim({
  id: 'effets',
  m: 'bases',
  h: 'Effets du courant',
  t: 'Ce que le courant sait faire',
  s: 'Cinq effets, dont un dangereux.',
  p: { e: 1 },
  et: [
    { x: 'Il *chauffe* : radiateur, four, fusible. C’est l’effet thermique, celui de Joule.', p: { e: 1 } },
    {
      x: 'Il devient *aimant* quand on l’enroule : moteurs, relais, contacteurs. C’est l’effet magnétique.',
      p: { e: 2 }
    },
    { x: 'Il *éclaire* : les LED et les lampes. C’est l’effet lumineux.', p: { e: 3 } },
    {
      x: 'Il *transforme* la matière : recharger une batterie, déposer une couche de métal. C’est l’effet chimique.',
      p: { e: 4 }
    },
    {
      x: 'Et dans le corps humain, il contracte les muscles et dérègle le cœur. Celui-là, on fait tout pour l’*éviter*.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    ['Chaleur', 'Aimant', 'Lumière', 'Chimie', 'Corps'].forEach((s, i) =>
      K.carte(12 + i * 68, 14, 64, 34, s, i + 1 === e, { s: 13, f: i === 4 ? '#ff9a8a' : 0 })
    );
    K.al(aV(p.e, 1), () => {
      K.lueur(180, 165, 130, '#ff5a1f', 0.5);
      for (let i = 0; i < 6; i++)
        K.line(
          [
            [95 + i * 34, 110],
            [95 + i * 34, 215]
          ],
          `rgb(255,${100 + 40 * Math.sin(K.t * 3 + i)},50)`,
          13
        );
      K.line(
        [
          [85, 104],
          [275, 104]
        ],
        '#c9d4ee',
        7
      );
      K.line(
        [
          [85, 221],
          [275, 221]
        ],
        '#c9d4ee',
        7
      );
    });
    K.al(aV(p.e, 2), () => {
      K.box(80, 138, 140, 36, { f: '#8a9ac2', r: 6 });
      K.line(
        [
          [52, 112],
          [92, 132]
        ],
        '#e8935a',
        7
      );
      K.line(
        [
          [219, 180],
          [262, 208]
        ],
        '#e8935a',
        7
      );
      for (let i = 0; i < 8; i++)
        K.line(
          [
            [92 + i * 17, 132],
            [100 + i * 17, 180]
          ],
          '#e8935a',
          7
        );
      // les charges suivent chaque spire, et passent derrière le noyau d'une spire à l'autre
      K.flow(
        [
          [52, 112],
          [92, 132]
        ],
        1,
        { d: 0 }
      );
      for (let i = 0; i < 8; i++)
        K.flow(
          [
            [92 + i * 17, 132],
            [100 + i * 17, 180]
          ],
          1,
          { d: 45 + i * 97 }
        );
      K.flow(
        [
          [219, 180],
          [262, 208]
        ],
        1,
        { d: 45 + 7 * 97 + 49 }
      );
      const d = 6 * (0.5 + 0.5 * Math.sin(K.t * 3));
      [0, 1, 2].forEach(i =>
        K.line(
          [
            [238 + d + i * 4, 140 + i * 15],
            [292 + d + i * 4, 136 + i * 18]
          ],
          '#dfe6f5',
          5
        )
      );
      K.txt('des clous attirés', 200, 236, { s: 14 });
    });
    K.al(
      aV(p.e, 3),
      () => (
        K.lampe(120, 150, 1, 34),
        K.box(214, 118, 60, 50, { f: '#6fe39a', r: 26 }),
        K.lueur(244, 140, 90, '#6fe39a', 0.8),
        K.line(
          [
            [232, 168],
            [232, 216]
          ],
          '#c9d4ee',
          5
        ),
        K.line(
          [
            [256, 168],
            [256, 226]
          ],
          '#c9d4ee',
          5
        ),
        K.txt('LED', 244, 144, { s: 15, c: '#14204a' })
      )
    );
    K.al(aV(p.e, 4), () => {
      const k = (K.t * 0.25) % 1;
      K.box(110, 100, 140, 116, { f: '#1c2a56', c: '#c9d4ee', r: 12, lw: 4 });
      K.box(158, 88, 44, 12, { f: '#c9d4ee', r: 3 });
      K.box(118, 208 - 98 * k, 124, 98 * k + 1, { f: '#2fae63', r: 8 });
      K.ecl(180, 158, 26);
      K.txt('la batterie se charge', 180, 242, { s: 14 });
    });
    K.al(aV(p.e, 5), () => {
      K.perso(180, 236, { s: 2, peur: 1 });
      K.lueur(180, 146, 40, '#ff3a3a', 0.6 + 0.4 * Math.sin(K.t * 14));
      K.arc(96, 150, 146, 158);
      K.non(260, 130, 1.8);
    });
  }
});

anim({
  id: 'contactmauvais',
  m: 'bases',
  h: "Le mauvais contact expliqué par la loi d'Ohm",
  t: 'Le mauvais contact',
  s: 'Une vis mal serrée, et ça brûle.',
  p: { e: 1, z: 0 },
  et: [
    {
      x: 'Une borne mal serrée se comporte comme une petite *résistance* cachée, en série avec l’appareil.',
      p: { e: 1, z: 0.1 }
    },
    {
      x: 'Ici, 0,5 ohm, et un radiateur qui prend 10 ampères. On perd 5 volts : presque rien, l’appareil marche.',
      p: { e: 2, z: 0.35 }
    },
    {
      x: 'Mais la borne, elle, dégage *50 watts* sur quelques millimètres. Le plastique brunit, puis fond.',
      p: { e: 3, z: 1 }
    },
    {
      x: 'Le disjoncteur ne voit rien : le courant est normal. Seul un *bon serrage* évite l’incendie.',
      p: { e: 4, z: 0 }
    }
  ],
  d(K, p) {
    const ok = p.e > 3.5;
    K.fil(
      [
        [10, 110],
        [118, 110]
      ],
      aC.L,
      9
    );
    K.fil(
      [
        [178, 110],
        [262, 110]
      ],
      aC.L,
      9
    );
    K.flow(
      [
        [10, 110],
        [262, 110]
      ],
      1.1
    );
    K.lueur(148, 110, 110, '#ff5a1f', p.z);
    K.box(112, 76, 72, 68, {
      f: `rgb(${240 - 130 * p.z},${240 - 170 * p.z},${240 - 190 * p.z})`,
      c: '#fff',
      r: 9
    });
    K.rond(148, 98, 15, { f: '#e3b04a', c: '#8a6a1a' });
    x4(K, 148, 98, ok ? 0 : 0.5 + 0.1 * Math.sin(K.t * 8));
    K.box(262, 66, 84, 88, { f: '#7a4a3a', c: '#e8c39a' });
    for (let i = 0; i < 4; i++)
      K.line(
        [
          [280 + i * 16, 80],
          [280 + i * 16, 140]
        ],
        '#ff8a4a',
        8
      );
    K.txt('radiateur', 304, 172, { s: 14 });
    if (p.z < 0.6) K.txt('borne', 148, 62, { s: 14 });
    K.al(aV(p.e, 1), () => K.res(148, 190, 'petite résistance', { w: 150, h: 30 }));
    K.al(
      aV(p.e, 2),
      () => (
        K.bul('0,5 Ω × 10 A = 5 V perdus', 180, 208, { s: 17 }),
        K.txt('sur 230 V, ça ne se voit pas', 180, 240, { s: 14 })
      )
    );
    K.al(aV(p.e, 3), () => {
      K.flamme(148, 84, 0.8 + 0.2 * Math.sin(K.t * 6));
      K.bul('0,5 × 10 × 10 = 50 W', 180, 208, { s: 18, f: '#ff9a7a' });
      K.txt('comme un fer à souder', 180, 240, { s: 14 });
    });
    K.al(
      aV(p.e, 4),
      () => (
        K.oui(148, 176, 1.3),
        K.txt('serrer, puis tirer sur le fil', 180, 222, { s: 17, c: aC.ok }),
        K.txt('le disjoncteur ne protège pas de ça', 180, 248, { s: 13.5 })
      )
    );
  }
});
/** Fente d'une vis, tournée de a. */
function x4(K, px, py, a) {
  const c = Math.cos(a) * 10,
    s = Math.sin(a) * 10;
  K.line(
    [
      [px - c, py - s],
      [px + c, py + s]
    ],
    '#5a4310',
    4
  );
}

anim({
  id: 'plaque',
  m: 'puissance',
  h: 'Les plaques signalétiques',
  t: 'Lire une plaque signalétique',
  s: 'La carte d’identité d’un appareil.',
  p: { e: 1 },
  et: [
    { x: 'Chaque appareil porte une petite *plaque*. C’est sa carte d’identité.', p: { e: 1 } },
    {
      x: '*230 volts, 50 hertz* : la tension et la fréquence qu’il lui faut. Branché ailleurs, il marche mal ou il grille.',
      p: { e: 2 }
    },
    {
      x: '*2 000 watts* : ce qu’il consomme en marche normale. On divise par 230 : il prend presque 9 ampères.',
      p: { e: 3 }
    },
    { x: 'Le *double carré* : classe deux, double isolation, pas besoin de terre.', p: { e: 4 } },
    { x: 'Et IP24 : on ne peut pas y mettre le doigt, et il supporte les *projections d’eau*.', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      l = (i, x, y, w, s, fs = 22) => {
        if (e === i) K.box(x - 6, y - 19, w, 38, { f: '#ffd23d', r: 8 });
        K.txt(s, x + 2, y + 1, { s: fs, c: '#14204a', a: 'left' });
      };
    K.box(50, 26, 260, 190, { f: '#cfd8ea', c: '#fff', r: 14, lw: 4 });
    [
      [64, 40],
      [296, 40],
      [64, 202],
      [296, 202]
    ].forEach(q => K.rond(q[0], q[1], 5, { f: '#8a9ac2' }));
    K.txt('SÈCHE-CHEVEUX', 180, 54, { s: 17, c: '#14204a' });
    K.line(
      [
        [70, 72],
        [290, 72]
      ],
      '#8a9ac2',
      2
    );
    l(2, 78, 98, 176, '230 V ~  50 Hz');
    l(3, 78, 140, 106, '2 000 W');
    l(5, 200, 182, 78, 'IP24');
    if (e === 4) K.box(72, 163, 58, 38, { f: '#ffd23d', r: 8 });
    K.box(84, 168, 28, 28, { f: 0, c: '#14204a', r: 2, lw: 3 });
    K.box(91, 175, 14, 14, { f: 0, c: '#14204a', r: 1, lw: 3 });
    K.al(aV(p.e, 3), () => K.bul('2 000 ÷ 230 = 8,7 A', 180, 246, { s: 18 }));
    K.al(aV(p.e, 2), () => K.bul('tension et fréquence', 180, 246, { s: 16 }));
    K.al(aV(p.e, 4), () => K.bul('deux isolants, pas de terre', 180, 246, { s: 16 }));
    K.al(aV(p.e, 5), () => K.bul('2 : le doigt  ·  4 : les projections', 180, 246, { s: 16 }));
  }
});

anim({
  id: 'rendement',
  m: 'puissance',
  h: 'Le rendement (η, « êta »)',
  t: 'Le rendement',
  s: 'Ce qui sort est toujours plus petit que ce qui entre.',
  p: { e: 1, q: 0 },
  et: [
    {
      x: 'Un moteur reçoit 2 000 watts d’électricité. Est-ce que tout devient du mouvement ?',
      p: { e: 1, q: 0 }
    },
    { x: 'Non. Une partie part en *chaleur* et en frottements : ici, 300 watts perdus.', p: { e: 2, q: 1 } },
    {
      x: 'Il reste 1 700 watts utiles. 1 700 divisé par 2 000 : le rendement est de *85 %*.',
      p: { e: 3, q: 1 }
    },
    {
      x: 'Il est toujours plus petit que 1. Aucune machine ne donne *plus* que ce qu’elle reçoit.',
      p: { e: 4, q: 1 }
    }
  ],
  d(K, p) {
    const q = p.q * 13;
    K.poly(
      [
        [10, 84],
        [130, 84],
        [130, 172],
        [10, 172]
      ],
      '#ffcf3d'
    );
    K.al(p.q, () => {
      K.poly(
        [
          [214, 84 + 0],
          [318, 84],
          [318, 72],
          [350, 122],
          [318, 172],
          [318, 172 - q],
          [214, 172 - q]
        ],
        '#6fe39a'
      );
      K.poly(
        [
          [196, 172 - q],
          [222, 172 - q],
          [232, 212],
          [244, 212],
          [226, 244],
          [204, 212],
          [212, 212]
        ],
        '#ff7a5a'
      );
      for (let i = 0; i < 3; i++)
        K.lueur(226 + Math.sin(K.t * 3 + i * 2) * 8, 246 + i * 4, 22, '#ff5a1f', 0.5);
      K.txt('1 700 W', 266, 120, { s: 19, c: '#0f3a22' });
      K.txt('utiles', 266, 142, { s: 14, c: '#0f3a22' });
      K.txt('300 W perdus', 300, 228, { s: 15, c: '#ffb09a' });
    });
    K.txt('2 000 W', 62, 120, { s: 19, c: '#14204a' });
    K.txt('reçus', 62, 142, { s: 14, c: '#14204a' });
    K.a = (K.a || 0) + K.dt * 5;
    K.mot(172, 128, K.a, 46);
    K.al(aG(p.e, 3), () => K.bul('1 700 ÷ 2 000 = 0,85 = 85 %', 180, 36, { s: 18 }));
    K.al(aV(p.e, 4), () => K.txt('toujours moins de 100 %', 110, 226, { s: 15, c: aC.or }));
  }
});

anim({
  id: 'abonnement',
  m: 'puissance',
  h: 'Choisir un abonnement, pas à pas',
  t: 'Quel abonnement choisir ?',
  s: 'Ce qui marche en même temps, pas plus.',
  p: { e: 1, a: 0, b: 0, c: 0, l: 6 },
  et: [
    {
      x: 'La puissance de l’abonnement doit couvrir ce qui marche *en même temps*, pas tous les appareils de la maison.',
      p: { e: 1, a: 0, b: 1, c: 0, l: 6 }
    },
    {
      x: 'Un soir d’hiver : four 2 500 watts, plaque 3 500, lave-linge 2 000, le reste 500. Total : *8 500 watts*.',
      p: { e: 2, a: 1, b: 1, c: 1, l: 6 }
    },
    { x: 'Avec 6 kVA, le compteur coupe. Il faudrait passer à 9.', p: { e: 3, a: 1, b: 1, c: 1, l: 9 } },
    {
      x: 'Ou bien on *décale* : le lave-linge la nuit, le four plus tard. Il reste 4 000 watts, et 6 kVA suffisent.',
      p: { e: 4, a: 0, b: 1, c: 0, l: 6 }
    }
  ],
  d(K, p) {
    const L = [
      ['Four', 2500, p.a, '#ff9a5a'],
      ['Plaque', 3500, p.b, '#ff6b5a'],
      ['Lave-linge', 2000, p.c, '#4fb0ff'],
      ['Le reste', 500, 1, '#c79bff']
    ];
    let y = 252;
    K.box(222, 20, 92, 236, { f: '#0a1230', c: '#4a5a92', r: 10 });
    L.forEach(([s, w, k, c]) => {
      const h = ((w * k) / 10000) * 232;
      if (h > 1) K.box(226, y - h, 84, h, { f: c, r: 4 });
      if (h > 22) K.txt(s, 268, y - h / 2, { s: 13, c: '#14204a', max: 78 });
      y -= h;
    });
    const yl = 252 - (p.l / 10) * 232,
      tot = L.reduce((a, q) => a + q[1] * q[2], 0);
    K.line(
      [
        [206, yl],
        [330, yl]
      ],
      '#fff',
      4,
      { d: [9, 7] }
    );
    K.bul(fr(rd(p.l, 0)) + ' kVA', 178, yl, { s: 14 });
    L.forEach(([s, w, k], i) => {
      K.carte(14, 24 + i * 44, 126, 36, s, k, { s: 14, f: L[i][3] });
    });
    K.txt(dNum(Math.round(tot / 100) * 100) + ' W', 78, 222, {
      s: 24,
      c: tot > p.l * 1000 + 20 ? aC.ko : aC.ok
    });
    K.txt('en même temps', 78, 246, { s: 13 });
    if (p.e > 1.7 && p.e < 2.6) K.non(334, 40, 1.1);
    if (p.e > 3.6 || (p.e > 2.8 && p.e < 3.3)) K.oui(334, 40, 1.1);
  }
});

anim({
  id: 'lumens',
  m: 'puissance',
  h: 'Efficacité lumineuse',
  t: 'Watts, lumens et lux',
  s: 'Trois mots qu’on mélange souvent.',
  p: { e: 1, h: 1.2 },
  et: [
    {
      x: 'Les *watts* disent ce que la lampe consomme. Les *lumens* disent la lumière qu’elle donne.',
      p: { e: 1, h: 1.2 }
    },
    {
      x: 'Une vieille ampoule à filament de 60 watts donne environ 700 lumens. Presque tout le reste part en chaleur.',
      p: { e: 2, h: 1.2 }
    },
    {
      x: 'Une LED donne la même lumière avec 7 ou 8 watts. On les compare en *lumens par watt*.',
      p: { e: 3, h: 1.2 }
    },
    {
      x: 'Les *lux*, c’est la lumière qui arrive sur la table. Monte la lampe : elle éclaire plus large, mais il y a moins de lux.',
      p: { e: 4 },
      r: { k: 'h', n: 'Hauteur de la lampe', a: 1, b: 2.6, pas: 0.1, u: 'm' }
    }
  ],
  d(K, p) {
    const z = aV(p.e, 4);
    K.al(1 - z, () => {
      const led = aG(p.e, 3),
        old = aG(p.e, 2);
      K.al(p.e < 1.6 ? 1 : 1, () => K.lampe(90, 84, 1, 30));
      K.al(
        old,
        () => (
          K.jauge(26, 164, 128, 1, aC.ko, '60 W'),
          K.jauge(26, 190, 128, 0.7, '#fff27a', '700 lumens'),
          K.txt('filament', 90, 222, { s: 15 }),
          K.txt('12 lm par watt', 90, 244, { s: 14, c: aC.ko })
        )
      );
      K.al(led, () => {
        K.lampe(270, 84, 1, 30);
        K.box(258, 76, 24, 16, { f: '#ffe14a', r: 3 });
        K.jauge(206, 164, 128, 0.13, aC.ok, '8 W');
        K.jauge(206, 190, 128, 0.7, '#fff27a', '700 lumens');
        K.txt('LED', 270, 222, { s: 15 });
        K.txt('près de 90 lm par watt', 270, 244, { s: 14, c: aC.ok });
      });
      K.al(
        aV(p.e, 1),
        () => (
          K.bul('watts : elle consomme', 236, 60, { s: 14, f: '#ff9a8a' }),
          K.bul('lumens : elle éclaire', 236, 108, { s: 14 }),
          K.fl(20, 84, 50, 84, aC.ko, 4),
          K.txt('prise', 34, 64, { s: 13 })
        )
      );
    });
    K.al(z, () => {
      const y = 218 - p.h * 68,
        w = p.h * 58;
      K.poly(
        [
          [180, y + 8],
          [180 - w, 218],
          [180 + w, 218]
        ],
        'rgba(255,220,110,' + 0.75 / (p.h * p.h) + ')'
      );
      K.lampe(180, y, 1, 15);
      K.box(50, 218, 260, 12, { f: '#a8764a', r: 4 });
      K.line(
        [
          [70, 230],
          [70, 262]
        ],
        '#8a5a34',
        9
      );
      K.line(
        [
          [290, 230],
          [290, 262]
        ],
        '#8a5a34',
        9
      );
      K.bul(Math.round(420 / (p.h * p.h)) + ' lux', 180, 250, { s: 18 });
      K.txt(fr(rd(p.h, 1)) + ' m', 330, (y + 218) / 2, { s: 14 });
      K.line(
        [
          [312, y],
          [312, 216]
        ],
        '#8a9ac2',
        2,
        { d: [5, 5] }
      );
    });
  }
});

anim({
  id: 'pqs',
  m: 'alternatif',
  h: 'Les 3 puissances en alternatif monophasé',
  t: 'P, Q et S : le verre et la mousse',
  s: 'Active, réactive, apparente.',
  p: { e: 1, m: 0.42 },
  et: [
    {
      x: 'Un moteur sur le réseau, c’est un peu comme un verre de soda plein de *mousse*.',
      p: { e: 1, m: 0.42 }
    },
    {
      x: 'Le liquide, c’est la puissance *active*, en watts : celle qui travaille vraiment.',
      p: { e: 2, m: 0.42 }
    },
    {
      x: 'La mousse, c’est la puissance *réactive*, en vars : elle aimante les bobines, mais ne produit rien.',
      p: { e: 3, m: 0.42 }
    },
    {
      x: 'Le verre, c’est la puissance *apparente*, en voltampères. C’est elle que le réseau doit fournir. Ensemble, elles forment un triangle.',
      p: { e: 4, m: 0.42 }
    },
    {
      x: 'Un *condensateur* fait tomber la mousse : même travail, et moins de courant dans les câbles.',
      p: { e: 5, m: 0.12 }
    }
  ],
  d(K, p) {
    const h = 120,
      m = 110 * p.m,
      y0 = 236;
    K.poly(
      [
        [44, y0 - h],
        [136, y0 - h],
        [130, y0],
        [50, y0]
      ],
      '#c9702a'
    );
    K.poly(
      [
        [42, y0 - h - m],
        [138, y0 - h - m],
        [136, y0 - h],
        [44, y0 - h]
      ],
      '#fff4dc'
    );
    for (let i = 0; i < 9; i++) {
      K.rond(52 + ((i * 37) % 78), y0 - h - ((i * 17) % Math.max(8, m - 6)) - 4, 5, { f: '#ffe6b8' });
      K.rond(58 + ((i * 29) % 66), y0 - ((K.t * 26 + i * 31) % (h - 8)) - 4, 2.4, { f: '#ffd9a8' });
    }
    K.line(
      [
        [36, 52],
        [50, y0 + 3],
        [130, y0 + 3],
        [144, 52]
      ],
      '#dfe6f5',
      5
    );
    K.al(aG(p.e, 2), () => K.bul('P : watts', 90, 180, { s: 14, f: '#ffb37a' }));
    K.al(aG(p.e, 3), () => K.bul('Q : vars', 90, y0 - h - m / 2, { s: 13, f: '#ffe6b8' }));
    const P = 130,
      Q = 130 * (p.m * 1.9),
      x0 = 196,
      y = 220;
    K.al(
      aG(p.e, 2),
      () => (K.fl(x0, y, x0 + P, y, '#ffb37a', 6), K.txt('P', x0 + P / 2, y + 20, { s: 18, c: '#ffb37a' }))
    );
    K.al(
      aG(p.e, 3),
      () => (
        K.fl(x0 + P, y, x0 + P, y - Q, '#ffe6b8', 6),
        K.txt('Q', x0 + P + 23, y - Q / 2, { s: 17, c: '#ffe6b8' })
      )
    );
    K.al(
      aG(p.e, 4),
      () => (
        K.fl(x0, y, x0 + P - 3, y - Q + 2, '#ffd23d', 6),
        K.txt('S', x0 + P / 2 - 14, y - Q / 2 - 14, { s: 20, c: '#ffd23d' }),
        K.txt('S² = P² + Q²', 262, 72, { s: 20, c: aC.or })
      )
    );
    K.al(
      aV(p.e, 5),
      () => (K.oui(262, 108, 1.2), K.txt('S plus petit, P pareil', 262, 140, { s: 14, c: aC.ok }))
    );
  }
});

anim({
  id: 'neutrecoupe',
  m: 'alternatif',
  h: 'Équilibrer les phases, et le danger du neutre coupé',
  t: 'Le neutre coupé',
  s: 'La panne qui grille tout.',
  p: { e: 1, c: 0 },
  et: [
    {
      x: 'En triphasé, chaque maison est branchée entre une phase et le *neutre*. 230 volts pour chacune.',
      p: { e: 1, c: 0 }
    },
    {
      x: 'Le neutre se coupe. Les deux maisons se retrouvent *en série* entre deux phases, sous 400 volts.',
      p: { e: 2, c: 1 }
    },
    {
      x: 'Celle qui consomme peu prend presque toute la tension : *320 volts*. Ses appareils grillent.',
      p: { e: 3, c: 1 }
    },
    {
      x: 'L’autre n’a plus que 80 volts. Voilà pourquoi on ne coupe *jamais le neutre seul*, et on le serre avec soin.',
      p: { e: 4, c: 1 }
    }
  ],
  d(K, p) {
    const c = p.c,
      k3 = aG(p.e, 3) * c;
    K.fil(
      [
        [20, 40],
        [340, 40]
      ],
      aC.L,
      6
    );
    K.txt('L1', 26, 22, { s: 14, c: aC.L });
    K.fil(
      [
        [20, 240],
        [340, 240]
      ],
      '#c9d4ee',
      6
    );
    K.txt('L2', 26, 260, { s: 14 });
    K.fil(
      [
        [20, 140],
        [c > 0.5 ? 74 : 110, 140]
      ],
      aC.N,
      6
    );
    K.fil(
      [
        [c > 0.5 ? 128 : 100, 140],
        [316, 140]
      ],
      aC.N,
      6
    );
    K.txt('N', 26, 122, { s: 14, c: aC.N });
    K.al(c, () => (K.non(101, 140, 0.95), K.arc(76, 140, 126, 140, '#ff8a6a', 2)));
    [
      [200, 40, 140],
      [290, 140, 240]
    ].forEach(([x, a, b]) =>
      K.fil(
        [
          [x, a],
          [x, b]
        ],
        '#8a9ac2',
        4
      )
    );
    K.maison(200, 118, 62, 0.75 + k3 * 0.6);
    K.maison(290, 218, 62, 0.75 - k3 * 0.6);
    if (c > 0.5)
      K.flow(
        [
          [20, 40],
          [200, 40],
          [200, 140],
          [290, 140],
          [290, 240],
          [20, 240]
        ],
        1.1
      );
    else
      (K.flow(
        [
          [20, 40],
          [200, 40],
          [200, 140],
          [20, 140]
        ],
        0.6
      ),
        K.flow(
          [
            [20, 240],
            [290, 240],
            [290, 140],
            [20, 140]
          ],
          1.2
        ));
    const v = [230 + 90 * k3, 230 - 150 * k3];
    K.bul(c > 0.5 && k3 < 0.05 ? '? V' : Math.round(v[0]) + ' V', 256, 88, {
      s: 17,
      f: v[0] > 260 ? '#ff7a6a' : aC.or
    });
    K.bul(c > 0.5 && k3 < 0.05 ? '? V' : Math.round(v[1]) + ' V', 226, 196, {
      s: 17,
      f: v[1] < 200 ? '#8a9ac2' : aC.or
    });
    K.txt('500 W', 142, 92, { s: 13 });
    K.txt('2 000 W', 226, 222, { s: 13 });
    K.al(aV(p.e, 3), () => K.flamme(200, 84, 0.9));
    K.al(aV(p.e, 2), () => K.txt('400 V entre L1 et L2', 84, 190, { s: 14, c: aC.or }));
  }
});

anim({
  id: 'ampere',
  m: 'mesures',
  h: 'Mesurer une intensité',
  t: 'Mesurer un courant',
  s: 'En série, ou à la pince.',
  p: { e: 1 },
  et: [
    {
      x: 'Pour mesurer un courant, il faut qu’il *traverse* l’appareil. L’ampèremètre se met donc en série.',
      p: { e: 1 }
    },
    {
      x: 'C’est long : il faut couper, ouvrir le circuit, brancher, puis remettre sous tension.',
      p: { e: 2 }
    },
    {
      x: 'La *pince* évite tout ça. Elle entoure le fil et sent son champ magnétique. On ne coupe rien.',
      p: { e: 3 }
    },
    {
      x: 'Un seul fil dans la pince ! Avec la phase *et* le neutre, l’aller et le retour s’annulent : elle affiche zéro.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const s = p.e < 2.5,
      e = Math.round(p.e);
    const pince = (x, y, v) => {
      K.x.save();
      K.x.strokeStyle = '#e0382f';
      K.x.lineWidth = 11;
      K.x.beginPath();
      K.x.arc(x, y, 27, 0.75, Math.PI * 2 + 0.35);
      K.x.stroke();
      K.x.restore();
      K.box(x - 25, y + 28, 50, 86, { f: '#2c3560', c: aC.or, r: 10 });
      K.box(x - 19, y + 36, 38, 22, { f: '#d7e8c4', r: 4 });
      K.txt(v, x, y + 47.5, { s: 13, c: '#14204a' });
      K.txt('A', x, y + 82, { s: 18, c: aC.or });
    };
    const top = [
        [60, 226],
        [60, 60],
        [180, 60],
        [300, 60],
        [300, 112]
      ],
      bas =
        e === 4
          ? [
              [300, 158],
              [300, 226],
              [230, 226],
              [230, 88],
              [120, 88],
              [120, 226],
              [60, 226]
            ]
          : [
              [300, 158],
              [300, 226],
              [60, 226]
            ],
      run = e !== 2 || Math.sin(K.t * 1.6) > 0;
    if (s) {
      K.fil(
        [
          [60, 226],
          [60, 60],
          [150, 60]
        ],
        aC.L
      );
      K.fil(
        [
          [210, 60],
          [300, 60],
          [300, 112]
        ],
        aC.L
      );
    } else K.fil(top, aC.L);
    K.fil(bas, aC.N);
    K.gen(60, 146, '');
    K.lampe(300, 132, run ? 0.9 : 0);
    K.flow(top, run ? 1 : 0);
    K.flow(bas, run ? 1 : 0);
    if (s) {
      if (e === 2 && !run) {
        K.line(
          [
            [150, 60],
            [196, 32]
          ],
          '#fff',
          6
        );
        K.rond(150, 60, 6, { f: '#fff' });
        K.rond(210, 60, 6, { f: '#fff' });
      } else K.app(180, 60, 'A', run ? '2,0' : '0,0');
      K.txt(e === 1 ? 'dans le chemin du courant' : run ? 'sous tension' : 'on coupe et on ouvre', 180, 116, {
        s: 15,
        c: run ? aC.ok : aC.ko
      });
    } else if (e === 3) (pince(180, 60, '2,0'), K.oui(232, 122, 1.1));
    else
      (pince(180, 74, '0,0'),
        K.non(236, 136, 1.1),
        K.txt('2 A dans un sens, 2 A dans l’autre', 180, 264, { s: 14, c: aC.ko }));
  }
});

anim({
  id: 'continuite',
  m: 'mesures',
  h: 'Mesurer une résistance et la continuité',
  t: 'Bip ou pas bip : la continuité',
  s: 'Le fil est-il entier ?',
  p: { e: 1, c: 0 },
  et: [
    { x: 'D’abord, on est *hors tension*, et on sépare l’élément du reste du circuit.', p: { e: 1, c: 0 } },
    {
      x: 'L’appareil envoie un tout petit courant. S’il revient, il *bipe* : le fil est entier.',
      p: { e: 2, c: 0 }
    },
    {
      x: 'Pas de bip, et l’écran affiche *OL* : le chemin est coupé. Fil cassé, fusible fondu ou contact ouvert.',
      p: { e: 3, c: 1 }
    },
    {
      x: 'C’est comme ça qu’on teste un fusible, un bouton, ou un conducteur de *terre* d’un bout à l’autre.',
      p: { e: 4, c: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      ok = e === 2 || e === 4;
    K.fil(
      p.c > 0.5
        ? [
            [60, 70],
            [166, 70]
          ]
        : [
            [60, 70],
            [300, 70]
          ],
      e === 4 ? aC.T : aC.L,
      9
    );
    if (p.c > 0.5)
      (K.fil(
        [
          [196, 70],
          [300, 70]
        ],
        aC.L,
        9
      ),
        K.ecl(181, 70, 16, aC.ko));
    if (e > 1) {
      K.line(
        [
          [60, 70],
          [72, 150],
          [140, 196]
        ],
        '#e0382f',
        5
      );
      K.line(
        [
          [300, 70],
          [288, 150],
          [220, 196]
        ],
        '#20263a',
        7
      );
      K.line(
        [
          [300, 70],
          [288, 150],
          [220, 196]
        ],
        '#6a7487',
        3
      );
      if (ok)
        K.flow(
          [
            [140, 196],
            [72, 150],
            [60, 70],
            [300, 70],
            [288, 150],
            [220, 196]
          ],
          0.8,
          { c: '#8fe0ff' }
        );
    }
    K.box(134, 158, 92, 96, { f: '#2c3560', c: aC.or, r: 12 });
    K.box(143, 168, 74, 32, { f: '#d7e8c4', r: 5 });
    K.txt(e === 1 ? '- - -' : ok ? '0,2 Ω' : 'OL', 180, 185, { s: 18, c: '#14204a' });
    K.rond(180, 226, 15, { f: '#14204a', c: '#8a9ac2' });
    K.txt('))', 180, 226, { s: 14, c: aC.or });
    if (ok)
      for (let i = 0; i < 3; i++)
        K.al(1 - ((K.t * 1.4 + i / 3) % 1), () =>
          K.rond(180, 212, 60 + ((K.t * 1.4 + i / 3) % 1) * 46, { f: 0, c: '#6fe39a', lw: 3 })
        );
    K.al(
      aV(p.e, 1),
      () => (
        K.mod(60, 200, 0, '16 A', { w: 40, h: 74 }),
        K.txt('coupé', 60, 250, { s: 14, c: aC.ok }),
        K.oui(300, 200, 1.4)
      )
    );
    if (e > 1) K.txt(ok ? 'BIP !' : 'silence', 300, 236, { s: 20, c: ok ? aC.ok : aC.ko });
  }
});

anim({
  id: 'centrale',
  m: 'reseau',
  h: "Produire l'électricité",
  t: 'Fabriquer de l’électricité',
  s: 'Presque toujours, il faut faire tourner.',
  p: { e: 1 },
  et: [
    {
      x: 'Dans presque toutes les centrales, le secret est le même : faire *tourner* un aimant devant des bobines.',
      p: { e: 1 }
    },
    { x: 'Nucléaire, gaz : on chauffe de l’eau, et c’est la *vapeur* qui pousse la turbine.', p: { e: 2 } },
    { x: 'Au barrage, c’est l’*eau* qui descend. Dans une éolienne, c’est le *vent*.', p: { e: 3 } },
    {
      x: 'Le *solaire* est à part : rien ne tourne. La lumière donne directement du courant continu.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    K.a = (K.a || 0) + K.dt * 3.4;
    const x = K.x,
      alt = (px, py, r) => {
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3,
            k = Math.max(0, Math.cos(a - K.a));
          K.lueur(px + Math.cos(a) * r * 1.25, py + Math.sin(a) * r * 1.25, r * 0.8, '#ffd23d', k * 0.8);
          K.rond(px + Math.cos(a) * r * 1.25, py + Math.sin(a) * r * 1.25, r * 0.26, {
            f: '#e8935a',
            c: '#fff'
          });
        }
        x.save();
        x.translate(px, py);
        x.rotate(K.a);
        K.box(-r * 0.8, -r * 0.24, r * 0.8, r * 0.48, { f: '#e0382f', r: 4 });
        K.box(0, -r * 0.24, r * 0.8, r * 0.48, { f: '#4fb0ff', r: 4 });
        x.restore();
      };
    K.al(aV(p.e, 1), () => (alt(180, 124, 62), K.txt('alternateur', 180, 246, { s: 18, c: aC.or })));
    K.al(aV(p.e, 2, 3), () => {
      alt(268, 150, 36);
      K.line(
        [
          [170, 150],
          [226, 150]
        ],
        '#8a9ac2',
        8
      );
      x.save();
      x.translate(150, 150);
      x.rotate(K.a);
      for (let i = 0; i < 6; i++) (x.rotate(Math.PI / 3), K.box(-5, -42, 10, 36, { f: '#dfe6f5', r: 5 }));
      x.restore();
      K.rond(150, 150, 9, { f: '#8a9ac2' });
      K.txt('turbine', 150, 214, { s: 15 });
      K.txt('alternateur', 268, 214, { s: 15 });
      K.fl(268, 96, 268, 46, aC.or, 5);
      K.ecl(268, 34, 13);
    });
    K.al(aV(p.e, 2), () => {
      K.box(18, 150, 64, 60, { f: '#4f7ad8', c: '#fff', r: 8 });
      K.flamme(50, 244, 0.9);
      for (let i = 0; i < 5; i++) {
        const u = (K.t * 0.6 + i / 5) % 1;
        K.al(1 - u, () => K.rond(50 + u * 74, 140 - Math.sin(u * 3) * 34, 9 + u * 5, { f: '#ffffff70' }));
      }
      K.txt('vapeur', 72, 84, { s: 15 });
    });
    K.al(aV(p.e, 3), () => {
      K.poly(
        [
          [10, 60],
          [70, 60],
          [70, 84],
          [122, 172],
          [96, 186],
          [44, 104],
          [10, 104]
        ],
        '#4f9ae8'
      );
      K.flow(
        [
          [20, 74],
          [62, 78],
          [116, 172]
        ],
        1.6,
        { c: '#d8f0ff' }
      );
      K.txt('eau', 40, 44, { s: 15 });
      [0, 1, 2].forEach(i =>
        K.fl(24 + ((K.t * 40) % 26), 232 + i * 14, 84 + ((K.t * 40) % 26), 232 + i * 14, '#c9d4ee', 3)
      );
      K.txt('ou vent', 150, 246, { s: 14 });
    });
    K.al(aV(p.e, 4), () => {
      K.lueur(60, 52, 80, '#ffcf4a', 0.9);
      K.rond(60, 52, 24, { f: '#ffd23d' });
      K.poly(
        [
          [120, 196],
          [236, 130],
          [286, 172],
          [170, 244]
        ],
        '#2456c5',
        '#dfe6f5',
        4
      );
      [0.33, 0.66].forEach(u =>
        K.line(
          [
            [120 + 116 * u, 196 - 66 * u],
            [170 + 116 * u, 244 - 72 * u]
          ],
          '#a8c4ff',
          2
        )
      );
      K.line(
        [
          [145, 220],
          [261, 151]
        ],
        '#a8c4ff',
        2
      );
      K.flow(
        [
          [80, 72],
          [190, 176]
        ],
        1.6,
        { c: '#fff27a' }
      );
      K.fl(284, 190, 330, 214, aC.or, 5);
      K.txt('continu', 306, 238, { s: 15, c: aC.or });
    });
  }
});

anim({
  id: 'domaines',
  m: 'reseau',
  h: 'Les domaines de tension (décret / NF C 18-510)',
  t: 'Les domaines de tension',
  s: 'De la sonnette au grand pylône.',
  p: { e: 1 },
  et: [
    {
      x: 'Jusqu’à 50 volts alternatifs, c’est la *très basse tension* : sonnette, domotique, spots en 12 volts.',
      p: { e: 1 }
    },
    { x: 'De 50 à 1 000 volts, la *basse tension*. C’est la nôtre : 230 et 400 volts.', p: { e: 2 } },
    {
      x: 'De 1 000 à 50 000 volts, la *haute tension A*. Les lignes de campagne, souvent en 20 000 volts.',
      p: { e: 3 }
    },
    { x: 'Au-dessus de 50 000 volts, la *haute tension B* : les grands pylônes.', p: { e: 4 } },
    {
      x: 'En courant continu, les limites sont plus hautes : 120 volts pour la très basse tension, 1 500 pour la basse.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      L = [
        ['TBT', '≤ 50 V', '≤ 120 V', '#6fe39a'],
        ['BT', '50 à 1 000 V', '120 à 1 500 V', '#ffd23d'],
        ['HTA', '1 000 à 50 000 V', '1 500 à 75 000 V', '#ff9a5a'],
        ['HTB', 'plus de 50 000 V', 'plus de 75 000 V', '#ff6b5a']
      ];
    L.forEach(([s, a, c, f], i) => {
      const y = 208 - i * 62,
        on = e === i + 1 || e === 5;
      K.box(14, y, 210, 54, { f: on ? f : aC.carte, c: on ? '#fff' : '#4a5a92', r: 12 });
      K.txt(s, 48, y + 27, { s: 20, c: on ? '#14204a' : '#fff' });
      K.txt(e === 5 ? c : a, 148, y + 27, { s: 15.5, c: on ? '#14204a' : '#c9d4ee', max: 140 });
    });
    K.txt(e === 5 ? 'en continu' : 'en alternatif', 290, 18, { s: 13.5, c: aC.or });
    K.al(
      aV(p.e, 1),
      () => (
        K.rond(290, 230, 24, { f: '#dfe6f5', c: '#fff' }),
        K.rond(290, 230, 9, { f: aC.or }),
        K.txt('sonnette', 290, 190, { s: 14 })
      )
    );
    K.al(aV(p.e, 2), () => (K.maison(290, 196, 76, 1), K.txt('230 V', 290, 214, { s: 15 })));
    const pyl = (h, c) => {
      K.line(
        [
          [268, 230],
          [290, 230 - h],
          [312, 230]
        ],
        c,
        5
      );
      for (let i = 1; i < 4; i++)
        K.line(
          [
            [290 - 22 * (1 - i / 4), 230 - (h * i) / 4],
            [290 + 22 * (1 - i / 4), 230 - (h * i) / 4]
          ],
          c,
          3
        );
      [0.72, 0.9].forEach(
        (u, i) => (
          K.line(
            [
              [250 + i * 8, 230 - h * u],
              [330 - i * 8, 230 - h * u]
            ],
            c,
            5
          ),
          [252 + i * 8, 328 - i * 8].forEach(x =>
            K.line(
              [
                [x, 230 - h * u],
                [x, 244 - h * u]
              ],
              '#8fd0ff',
              5
            )
          )
        )
      );
    };
    K.al(aV(p.e, 3), () => pyl(110, '#c58a4a'));
    K.al(aV(p.e, 4), () => (pyl(186, '#c9d4ee'), K.arc(252, 78, 328, 78, '#bfe6ff', 2)));
    K.al(
      aV(p.e, 5),
      () => (K.txt('+', 266, 140, { s: 44, c: aC.ko }), K.txt('−', 314, 138, { s: 44, c: aC.N }))
    );
  }
});

anim({
  id: 'defauttt',
  m: 'reseau',
  h: 'Le défaut en schéma TT, calculé',
  t: 'Un défaut, calculé',
  s: 'Pourquoi le disjoncteur ne suffit pas.',
  p: { e: 1, o: 1 },
  et: [
    {
      x: 'Une phase touche la carcasse du lave-linge. Le courant rentre par le *sol* jusqu’au transformateur.',
      p: { e: 1, o: 1 }
    },
    {
      x: 'Sur ce chemin, 50 ohms chez le client et 10 ohms au transformateur. 230 divisé par 60 : *3,8 ampères*.',
      p: { e: 2, o: 1 }
    },
    { x: 'La carcasse monte à 50 fois 3,8 : *192 volts*. C’est mortel.', p: { e: 3, o: 1 } },
    {
      x: 'Un disjoncteur de 20 ampères ne bouge pas. Mais c’est 120 fois plus que 30 milliampères : le *différentiel* coupe aussitôt.',
      p: { e: 4, o: 0 }
    }
  ],
  d(K, p) {
    const on = p.o > 0.5,
      P = [
        [52, 84],
        [52, 44],
        [280, 44],
        [280, 104]
      ],
      S = [
        [280, 160],
        [280, 214],
        [52, 214],
        [52, 130]
      ];
    K.poly(
      [
        [0, 196],
        [360, 196],
        [360, 280],
        [0, 280]
      ],
      '#4a3a2e'
    );
    K.fil(
      on
        ? P
        : [
            [52, 84],
            [52, 44],
            [140, 44]
          ],
      aC.L
    );
    if (!on)
      K.fil(
        [
          [196, 44],
          [280, 44],
          [280, 104]
        ],
        '#7a6a5e'
      );
    K.fil(
      [
        [280, 160],
        [280, 206]
      ],
      aC.T
    );
    K.fil(
      [
        [52, 130],
        [52, 206]
      ],
      aC.N
    );
    K.terre(280, 214);
    K.terre(52, 214);
    if (on)
      (K.flow(P, 1.2),
        K.flow(
          [
            [280, 160],
            [280, 238],
            [52, 238],
            [52, 130]
          ],
          1.2
        ));
    K.rond(52, 96, 20, { f: 0, c: '#ffd23d', lw: 5 });
    K.rond(52, 118, 20, { f: 0, c: '#e8935a', lw: 5 });
    K.mod(168, 44, p.o, '30 mA', { w: 46, h: 62 });
    K.lueur(280, 132, 80, '#ff3a3a', p.o * aG(p.e, 3) * 0.8);
    K.box(246, 100, 68, 62, { f: '#eef2fb', c: on ? aC.ko : '#aab7d6', r: 8, lw: 4 });
    K.rond(280, 134, 19, { f: '#8fb4d8', c: '#6a7487' });
    if (on) K.arc(280, 102, 296, 122, '#ff8a6a', 3);
    K.al(
      aG(p.e, 2),
      () => (
        K.bul('50 Ω', 324, 206, { s: 14 }),
        K.bul('10 Ω', 98, 206, { s: 14 }),
        K.txt('230 ÷ (50 + 10) = 3,8 A', 166, 262, { s: 17, c: aC.or })
      )
    );
    K.al(
      aV(p.e, 3),
      () => (K.bul('192 V', 180, 132, { s: 22, f: '#ff7a6a' }), K.fl(212, 132, 242, 132, aC.ko, 4))
    );
    K.al(aV(p.e, 4), () => (K.oui(168, 100, 1.2), K.txt('coupé', 168, 132, { s: 17, c: aC.ok })));
  }
});

anim({
  id: 'habil',
  m: 'securite',
  h: "Retenir les symboles d'habilitation",
  t: 'Lire une habilitation',
  s: 'Chaque lettre a un sens.',
  p: { e: 1 },
  et: [
    {
      x: 'La première lettre donne la tension : *B* pour basse tension, *H* pour haute tension.',
      p: { e: 1 }
    },
    {
      x: 'Le chiffre donne le rôle : 0 pour le travail non électrique, 1 pour l’*exécutant*, 2 pour celui qui dirige les travaux.',
      p: { e: 2 }
    },
    {
      x: 'La dernière lettre précise. *V* veut dire voisinage : travailler près de pièces nues sous tension.',
      p: { e: 3 }
    },
    {
      x: 'Parfois une lettre remplace le chiffre. *R* : dépannage. *S* : petite intervention hors tension. *C* : consignation.',
      p: { e: 4 }
    },
    {
      x: 'C’est l’*employeur* qui signe l’habilitation, après une formation. Le diplôme seul ne suffit pas.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      z = aV(p.e, 4);
    K.box(40, 22, 280, 138, { f: '#eef2fb', c: '#fff', r: 16 });
    K.box(40, 22, 280, 28, { f: '#2456c5', r: 14 });
    K.txt('TITRE D’HABILITATION', 180, 37, { s: 14 });
    K.al(1 - z, () =>
      ['B', '1', 'V'].forEach((s, i) => {
        const on = e === i + 1;
        K.box(72 + i * 76, 62, 64, 82, { f: on ? aC.or : '#dbe2f2', c: on ? '#14204a' : 0, r: 12 });
        K.txt(s, 104 + i * 76, 105, { s: 50, c: '#14204a' });
      })
    );
    K.al(z, () =>
      [
        ['BR', 'dépannage'],
        ['BS', 'petite inter.'],
        ['BC', 'consignation']
      ].forEach(([s, t], i) => {
        K.box(52 + i * 88, 62, 80, 84, { f: ['#ffd23d', '#8fe0a8', '#a8c8ff'][i], r: 12 });
        K.txt(s, 92 + i * 88, 94, { s: 32, c: '#14204a' });
        K.txt(t, 92 + i * 88, 130, { s: 12.5, c: '#14204a', max: 74 });
      })
    );
    const L = [
      [
        ['B : basse tension', 1],
        ['H : haute tension', 0]
      ],
      [
        ['0 : non électrique', 0],
        ['1 : exécutant', 1],
        ['2 : chargé de travaux', 0]
      ],
      [
        ['V : voisinage', 1],
        ['T : sous tension', 0]
      ]
    ][e - 1];
    if (L) L.forEach(([s, on], i) => K.carte(80, 176 + i * 33, 200, 29, s, on, { s: 15 }));
    K.al(
      aV(p.e, 5),
      () => (
        K.perso(110, 262, { s: 1.1, c: '#2456c5' }),
        K.line(
          [
            [176, 236],
            [200, 214],
            [214, 240],
            [234, 206],
            [252, 232],
            [286, 224]
          ],
          '#4fb0ff',
          4
        ),
        K.line(
          [
            [166, 250],
            [300, 250]
          ],
          '#8a9ac2',
          2
        ),
        K.txt('l’employeur signe', 232, 268, { s: 14 })
      )
    );
  }
});

anim({
  id: 'epi',
  m: 'securite',
  h: 'EPI et EPC',
  t: 'S’équiper de la tête aux pieds',
  s: 'Le bon équipement, dans le bon ordre.',
  p: { e: 1 },
  et: [
    {
      x: 'Avant tout, la protection *collective* : balisage, écrans, nappes isolantes. Elle protège tout le monde.',
      p: { e: 1 }
    },
    { x: 'Puis l’électricien. La tête : *casque* et *écran facial*, contre l’arc électrique.', p: { e: 2 } },
    {
      x: 'Les mains : *gants isolants*. On les gonfle avant chaque usage pour chercher le moindre trou.',
      p: { e: 3 }
    },
    {
      x: 'Le corps : vêtements couvrants, en *coton* ou ignifugés. On enlève bague, montre et chaîne.',
      p: { e: 4 }
    },
    { x: 'Les pieds : chaussures de sécurité isolantes, sur un *tapis isolant*.', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    if (e === 5) K.box(90, 246, 180, 18, { f: '#e0382f', c: '#fff', r: 5 });
    K.perso(180, 250, { s: 2.9, c: e >= 4 ? '#e07a1a' : '#ff6a1a' });
    const g = (x, y, r) => K.rond(x, y, r + 3 * Math.sin(K.t * 4), { f: 0, c: aC.or, lw: 4 });
    if (e >= 2) K.box(146, 58, 68, 32, { f: '#a8dcff70', c: '#dff2ff', r: 10 });
    if (e >= 3)
      [
        [131, 170],
        [239, 172]
      ].forEach(q => K.box(q[0] - 15, q[1] - 14, 30, 34, { f: '#ff9a2e', c: '#fff', r: 10 }));
    if (e >= 5) [161, 199].forEach(x => K.box(x - 19, 236, 36, 16, { f: '#14182a', c: '#ffcf1a', r: 6 }));
    K.al(aV(p.e, 1), () => {
      [44, 316].forEach(
        x => (
          K.poly(
            [
              [x - 16, 252],
              [x - 3, 196],
              [x + 3, 196],
              [x + 16, 252]
            ],
            '#ff7a1f'
          ),
          K.line(
            [
              [x - 9, 230],
              [x + 9, 230]
            ],
            '#fff',
            7
          )
        )
      );
      for (let i = 0; i < 9; i++)
        K.line(
          [
            [40 + i * 31, 178],
            [58 + i * 31, 178]
          ],
          i % 2 ? '#fff' : '#e0382f',
          11,
          { cap: 'butt' }
        );
      K.txt('balisage', 56, 40, { s: 17, c: aC.or });
    });
    K.al(aV(p.e, 2), () => (g(180, 62, 48), K.txt('casque + écran', 292, 40, { s: 15, c: aC.or })));
    K.al(
      aV(p.e, 3),
      () => (
        g(131, 172, 26),
        g(239, 172, 26),
        K.txt('classe 00 : 500 V', 294, 118, { s: 13.5, c: aC.or }),
        K.txt('on gonfle,', 58, 106, { s: 14 }),
        K.txt('on écoute', 58, 124, { s: 14 })
      )
    );
    K.al(
      aV(p.e, 4),
      () => (
        g(180, 136, 44),
        K.txt('ni bijoux,', 62, 116, { s: 15, c: aC.or }),
        K.txt('ni synthétique', 62, 136, { s: 15, c: aC.or }),
        K.rond(306, 130, 12, { f: 0, c: '#ffd23d', lw: 5 }),
        K.non(306, 160, 0.9)
      )
    );
    K.al(aV(p.e, 5), () => K.txt('tapis isolant', 312, 232, { s: 14, c: aC.or }));
  }
});

anim({
  id: 'secours',
  m: 'securite',
  h: 'Conduite à tenir face à une personne électrisée',
  t: 'Secourir une personne électrisée',
  s: 'Protéger, alerter, secourir.',
  p: { e: 1, c: 0 },
  et: [
    {
      x: 'Quelqu’un est collé à un fil. *Ne le touche pas* : le courant passerait aussi par toi.',
      p: { e: 1, c: 0 }
    },
    {
      x: '*Protéger* : coupe le courant. Disjoncteur, prise, arrêt d’urgence, le plus rapide.',
      p: { e: 2, c: 1 }
    },
    {
      x: '*Alerter* : le 15, le 18 ou le 112. Dis où, quoi, combien de victimes, et dans quel état.',
      p: { e: 3, c: 1 }
    },
    {
      x: '*Secourir* : s’il ne respire pas, massage cardiaque et défibrillateur, sans attendre.',
      p: { e: 4, c: 1 }
    },
    {
      x: 'S’il respire mais ne répond pas, on le met sur le côté. Et toujours un *médecin*, même s’il dit que ça va.',
      p: { e: 5, c: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      au = e >= 2;
    ['Protéger', 'Alerter', 'Secourir'].forEach((s, i) =>
      K.carte(
        24 + i * 106,
        12,
        98,
        32,
        s,
        (i === 0 && e === 2) || (i === 1 && e === 3) || (i === 2 && e >= 4),
        { s: 14, ok: e > i + 2 }
      )
    );
    K.line(
      [
        [10, 252],
        [350, 252]
      ],
      '#4a5a92',
      5
    );
    if (e < 4)
      K.fil(
        [
          [40, 60],
          [40, 150],
          [84, 168]
        ],
        e === 1 ? aC.L : '#7a6a5e'
      );
    if (!au) {
      K.arc(84, 168, 104, 184);
      K.perso(120, 250, { s: 1.35, peur: 1 });
      K.perso(270, 250, { s: 1.35, va: [216, 172], c: '#2456c5' });
      K.non(196, 168, 1.6);
    } else {
      if (e < 4) K.perso(130, 246, { s: 1.2, ko: 1 });
      K.al(
        aV(p.e, 2),
        () => (
          K.mod(270, 120, 1 - p.c, '30 mA', { w: 54, h: 92 }),
          K.perso(320, 250, { s: 1.3, va: [280, 146], c: '#2456c5' }),
          K.oui(270, 188, 1.3)
        )
      );
      K.al(aV(p.e, 3), () => {
        K.perso(236, 250, { s: 1.35, bras: 1, c: '#2456c5' });
        K.box(262, 146, 22, 40, { f: '#14182a', c: '#fff', r: 5 });
        ['15', '18', '112'].forEach((s, i) =>
          K.bul(s, 150 + i * 74, 88, { s: 24, f: ['#ff9a8a', '#ffd23d', '#a8c8ff'][i] })
        );
      });
      K.al(aV(p.e, 4), () => {
        const q = Math.abs(Math.sin(K.t * 5.7)) * 8;
        K.perso(150, 246, { s: 1.35, ko: 1 });
        K.perso(176, 246, { s: 1.25, va: [98, 218 + q], c: '#2456c5' });
        K.box(262, 170, 74, 64, { f: '#2fae63', c: '#fff', r: 9 });
        K.txt('DAE', 299, 192, { s: 19 });
        K.ecl(299, 217, 12);
        K.txt('100 à 120 appuis par minute', 180, 92, { s: 17, c: aC.or });
      });
      K.al(
        aV(p.e, 5),
        () => (
          K.perso(150, 244, { s: 1.35, ko: 1, bras: 0.4 }),
          K.txt('sur le côté, bouche ouverte vers le sol', 180, 100, { s: 15, c: aC.or }),
          K.perso(278, 250, { s: 1.35, c: '#dfe6f5' }),
          K.box(270, 156, 18, 6, { f: '#e0382f', r: 1 }),
          K.box(276, 150, 6, 18, { f: '#e0382f', r: 1 }),
          K.txt('médecin', 278, 134, { s: 15 })
        )
      );
    }
  }
});

anim({
  id: 'arcflash',
  m: 'securite',
  h: "L'arc électrique, l'autre danger",
  t: 'L’arc électrique',
  s: 'Être brûlé sans avoir rien touché.',
  p: { e: 1 },
  et: [
    { x: 'Un tournevis tombe entre deux phases. C’est le court-circuit, et un *arc* jaillit.', p: { e: 1 } },
    {
      x: 'Plusieurs *milliers de degrés*, du métal en fusion, un souffle. On est brûlé sans avoir rien touché.',
      p: { e: 2 }
    },
    {
      x: 'Pour l’éviter : travailler *hors tension*, outils isolés, nappes sur les pièces voisines, pas de bijoux.',
      p: { e: 3 }
    },
    { x: 'Et pour manœuvrer un gros appareil, on se place *sur le côté*, jamais en face.', p: { e: 4 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      k = (K.t * 0.5) % 1;
    K.box(24, 40, 130, 206, { f: '#c9d2de', c: '#fff', r: 8 });
    const bar = i => 52 + i * 36;
    ['#8a4b2a', '#20263a', '#8a9ac2'].forEach(
      (c, i) => (
        K.line(
          [
            [bar(i), 60],
            [bar(i), 226]
          ],
          '#b8642e',
          14,
          { cap: 'butt' }
        ),
        K.box(bar(i) - 11, 52, 22, 14, { f: c, r: 3 })
      )
    );
    if (e === 1) {
      const y = 60 + Math.min(1, k * 1.6) * 84;
      K.line(
        [
          [60, y - 6],
          [96, y + 8]
        ],
        '#dfe6f5',
        6
      );
      K.line(
        [
          [96, y + 8],
          [126, y + 20]
        ],
        '#e0382f',
        13
      );
      if (k > 0.6) (K.lueur(70, 144, 130, '#fff', 1), K.arc(52, 138, 88, 150, '#ffffff', 6));
      K.txt('clac !', 236, 130, { s: 30, c: aC.or });
    }
    if (e === 2) {
      const q = 0.75 + 0.25 * Math.sin(K.t * 30);
      K.lueur(76, 144, 220 * q, '#ffd9a8', 1);
      K.lueur(76, 144, 120, '#fff', 1);
      for (let i = 0; i < 16; i++) {
        const u = (K.t * 1.3 + i * 0.37) % 1,
          a = -0.9 + i * 0.12;
        K.rond(84 + Math.cos(a) * u * 230, 144 + Math.sin(a) * u * 170 + u * u * 60, 5 * (1 - u) + 1, {
          f: '#ffb03d'
        });
      }
      K.perso(290, 246, { s: 1.5, peur: 1 });
      K.bul('plusieurs milliers de degrés', 236, 30, { s: 15 });
    }
    if (e === 3) {
      K.box(66, 96, 86, 96, { f: '#ff7a1f', c: '#ffcf9a', r: 8 });
      K.txt('nappe', 108, 144, { s: 16 });
      ['Hors tension', 'Outils isolés 1 000 V', 'Nappes et écrans', 'Ni bague, ni montre'].forEach(
        (s, i) => (K.carte(172, 46 + i * 50, 176, 40, s, 0, { s: 14.5 }), K.oui(172, 66 + i * 50, 0.75))
      );
    }
    if (e === 4) {
      K.box(24, 40, 130, 206, { f: '#aab7d6', c: '#fff', r: 8 });
      K.box(108, 120, 22, 46, { f: '#e0382f', r: 5 });
      K.poly(
        [
          [60, 252],
          [120, 252],
          [170, 276],
          [10, 276]
        ],
        '#ff5a4a60'
      );
      K.txt('pas ici', 88, 265, { s: 13, c: '#ffb0a0' });
      K.perso(204, 250, { s: 1.55, va: [132, 146] });
      K.oui(262, 150, 1.6);
      K.txt('sur le côté', 262, 192, { s: 16, c: aC.ok });
    }
  }
});
