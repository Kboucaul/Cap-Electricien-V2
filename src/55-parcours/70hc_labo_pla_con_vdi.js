/**
 * Labo théorique : plans et calculs, confort, réseau (voir tp() dans 70h_labo_theorique.js)
 * Court-circuit en bout de ligne : méthode conventionnelle, 0,8 × U × S ÷ (2 × 0,023 × L). Bus KNX TP : 64 participants par segment,
 * 350 m au plus de l'alimentation, 700 m entre deux participants, 1 000 m de câble. Optique : 0,35 dB/km à 1310 nm.
 */

// ---------- plans, schémas, calculs ----------
tp('pla1', {
  t: 'La loi d’Ohm, les mains dedans',
  h: [
    'Tu doubles la résistance sans toucher à la tension. Le courant…',
    'est divisé par deux',
    'double',
    'ne change pas'
  ],
  v: { U: ['Tension', 'V', [6, 12, 24], 0], R: ['Résistance', 'Ω', [10, 20, 50, 100, 200], 1] },
  f: s => ({ I: s.U / s.R, P: (s.U * s.U) / s.R }),
  r: [
    ['I', 'Courant', 'A', 2],
    ['P', 'Puissance', 'W', 2]
  ],
  g: ['R', 'I', {}],
  sc: (s, r) => {
    const v = Math.min(1, r.I / 1.2);
    return `${tpFil('M70 80V40H290V66', TPC.L, v, 7)}${tpFil('M290 134V172H70V130', TPC.N, v, 7)}${flR(46, 80, 48, 50, 6, '#c9742a')}${tpT(70, 111, s.U + ' V', 16, '#fff')}${flR(262, 66, 56, 68, 8, tpFeu(r.P / 40))}${flL('M272 82H308M272 94H308M272 106H308M272 118H308', '#fff', 2, 'opacity=".5"')}${tpT(290, 156, '', 12)}${tpT(326, 190, s.R + ' Ω', 16, TPC.t)}${tpEcran(180, 40, 'ampèremètre', tpFr(r.I, 2) + ' A', '#cfe8d2', 104)}${tpT(180, 112, 'points rapides :', 12, TPC.d)}${tpT(180, 128, 'courant fort', 12, TPC.d)}`;
  },
  m: [
    [
      'Sous 12 V, fais passer 0,12 A.',
      (s, r) => s.U === 12 && Math.abs(r.I - 0.12) < 0.001,
      'R = U ÷ I. Combien font 12 ÷ 0,12 ?',
      '12 ÷ 100 = 0,12 A.'
    ],
    [
      'Passe à 24 V et retrouve exactement ces 0,12 A.',
      (s, r) => s.U === 24 && Math.abs(r.I - 0.12) < 0.001,
      'Tension double : que doit faire la résistance ?',
      '200 Ω. Tension et résistance doublées ensemble : le courant ne bouge pas.'
    ],
    [
      'Fais passer plus de 2 A.',
      (s, r) => r.I > 2,
      'Beaucoup de tension, peu de résistance.',
      (s, r) =>
        `${tpFr(r.I, 1)} A et ${tpFr(r.P, 0)} W : la résistance vire au rouge. C’est comme ça que marche un radiateur.`
    ]
  ],
  l: [
    'U = R × I',
    'La tension pousse, la résistance freine, le courant est le résultat. Deux valeurs connues donnent toujours la troisième.',
    'Un radiateur de 1 000 W se vérifie à l’ohmmètre : 230² ÷ 1 000 = 53 Ω. OL : il est coupé. Presque 0 : il est en court-circuit.'
  ],
  a: () => {
    const R = pick([23, 46, 115]),
      I = pick([0.5, 2, 3]);
    return [
      num(
        `230 V sur ${R} Ω. Courant, en ampères ?`,
        230 / R,
        'A',
        0.03,
        `I = U ÷ R = 230 ÷ ${R} = ${tpFr(230 / R)} A.`
      ),
      num(
        `${tpFr(I)} A dans 8 Ω. Tension, en volts ?`,
        I * 8,
        'V',
        0.03,
        `U = R × I = 8 × ${tpFr(I)} = ${tpFr(I * 8)} V.`
      ),
      num(
        'Un appareil sous 230 V tire 5 A. Sa résistance, en ohms ?',
        46,
        'Ω',
        0.03,
        'R = U ÷ I = 230 ÷ 5 = 46 Ω.'
      )
    ];
  }
});
tp('pla2', {
  t: 'ET, OU, NON : la logique des contacts',
  h: [
    'Deux poussoirs doivent être appuyés ensemble pour qu’une presse descende. Comment les câbler ?',
    'En série',
    'En parallèle',
    'Peu importe'
  ],
  v: {
    m: [
      'S1 et S2 sont',
      '',
      [
        [0, 'en série'],
        [1, 'en parallèle']
      ]
    ],
    a: [
      'S1 (contact NO)',
      '',
      [
        [0, 'relâché'],
        [1, 'appuyé']
      ]
    ],
    b: [
      'S2 (contact NO)',
      '',
      [
        [0, 'relâché'],
        [1, 'appuyé']
      ]
    ],
    c: [
      'S3 (contact NF)',
      '',
      [
        [0, 'relâché'],
        [1, 'appuyé']
      ]
    ]
  },
  f: s => {
    const on = (s.m ? s.a || s.b : s.a && s.b) && !s.c ? 1 : 0;
    return { on, l: on ? 'allumé' : 'éteint', e: s.m ? '(S1 OU S2) ET NON S3' : 'S1 ET S2 ET NON S3' };
  },
  r: [
    ['l', 'Le voyant', '', 0, (s, r) => (r.on ? 'ok' : '')],
    ['e', 'Équation', '', 0]
  ],
  g: ['a', 'on', { n: 'Voyant', max: 1 }],
  sc: (s, r) => {
    const no = (x, y, f, t, nf) => {
        const p = nf ? !f : f;
        return `${flL(`M${x} ${y}H${x + 12}`, TPC.t, 5)}${flL(`M${x + 48} ${y}H${x + 60}`, TPC.t, 5)}${flL(p ? `M${x + 12} ${y}H${x + 50}` : `M${x + 12} ${y}L${x + 46} ${y - 20}`, p ? TPC.v : '#7f90c6', 5)}${flC(x + 12, y, 4.5, '#fff')}${flC(x + 48, y, 4.5, '#fff')}${tpT(x + 30, y + 22, t, 12, f ? TPC.v : TPC.d)}`;
      },
      v = r.on ? 0.6 : 0;
    return `${s.m ? `${flL('M14 90H34V56H44M34 90V124H44M104 56H122V90M104 124H122V90H176', TPC.L, 5)}${no(44, 56, s.a, 'S1')}${no(44, 124, s.b, 'S2')}` : `${flL('M14 90H24M84 90H94M154 90H176', TPC.L, 5)}${no(24, 90, s.a, 'S1')}${no(94, 90, s.b, 'S2')}`}${no(176, 90, s.c, 'S3', 1)}${tpFil('M236 90H286', r.on ? TPC.v : '#3a4a86', v, 5)}${tpLampe(312, 90, r.on ? 1 : 0, 22)}${flL('M312 114V176H14', TPC.N, 5)}${tpT(24, 40, 'phase', 11, TPC.L)}${tpT(28, 194, 'neutre', 11, TPC.N)}`;
  },
  m: [
    [
      'Contacts en série : allume le voyant.',
      (s, r) => !s.m && r.on,
      'En série, il faut tout fermer.',
      'S1 ET S2. C’est la commande bimanuelle : les deux mains sont occupées, donc loin de la presse.'
    ],
    [
      'En parallèle, allume-le avec S2 seulement.',
      (s, r) => s.m === 1 && !s.a && s.b === 1 && r.on,
      'Passe en parallèle, relâche S1.',
      'S1 OU S2 : deux postes de commande pour la même machine.'
    ],
    [
      'S1 et S2 restent appuyés, en parallèle. Éteins quand même.',
      (s, r) => s.m === 1 && s.a === 1 && s.b === 1 && !r.on,
      'Il reste un contact qui s’ouvre quand on appuie.',
      'S3 est fermé au repos : l’appuyer coupe tout. Un arrêt se câble toujours ainsi, et un fil coupé arrête aussi la machine.'
    ]
  ],
  l: [
    'Série : ET. Parallèle : OU. NF : NON',
    'Toute commande, même une grande armoire, se lit avec ces trois mots. Un schéma n’est qu’une phrase écrite avec des contacts.',
    'Pour lire un schéma de commande, dis-le à voix haute : « la bobine colle si le thermique est bon ET l’arrêt relâché ET (marche OU auto-maintien) ».'
  ],
  a: () => [
    q(
      'Trois boutons d’arrêt pour une même machine. Comment les câbler ?',
      [
        'Contacts NF en série',
        'Contacts NO en parallèle',
        'Contacts NF en parallèle',
        'Contacts NO en série'
      ],
      'N’importe lequel doit pouvoir couper : fermés au repos, à la file.'
    ),
    q(
      'Trois boutons de marche pour une même machine ?',
      [
        'Contacts NO en parallèle',
        'Contacts NO en série',
        'Contacts NF en série',
        'Contacts NF en parallèle'
      ],
      'N’importe lequel doit pouvoir lancer : ouverts au repos, côte à côte.'
    ),
    q(
      'Un fil de l’arrêt d’urgence casse. Bien câblé, que fait la machine ?',
      ['Elle s’arrête', 'Elle continue', 'Elle accélère', 'Rien ne change'],
      'Contact NF : fil coupé ou bouton appuyé, c’est pareil. C’est la sécurité positive.'
    )
  ]
});
tp('pla3', {
  t: 'Les volts perdus en route',
  h: [
    'Tu doubles la longueur d’une ligne sans rien changer d’autre. La chute de tension…',
    'double',
    'ne change pas',
    'est multipliée par quatre'
  ],
  v: {
    L: ['Longueur', 'm', [10, 20, 30, 40, 50, 60], 0],
    S: ['Section', 'mm²', [1.5, 2.5, 4, 6]],
    I: ['Courant', 'A', [10, 16, 20], 0]
  },
  f: s => {
    const d = (2 * TP_RO * s.L * s.I) / s.S;
    return { d, p: (d / 230) * 100, u: 230 - d };
  },
  r: [
    ['u', 'Tension à l’arrivée', 'V', 0],
    ['d', 'Perdu en route', 'V', 1],
    ['p', 'Soit', '%', 1, (s, r) => (r.p > 5 ? 'ko' : r.p <= 3 ? 'ok' : '')]
  ],
  g: ['L', 'p', { lim: 5, limT: '5 % : prises' }],
  sc: (s, r) => {
    const n = s.L / 10,
      w = 4 + s.S * 1.6;
    return `${flR(14, 62, 42, 70, 6, '#f3f6fc')}${flR(26, 78, 18, 34, 3, '#14204a')}${flT(35, 126, '230', 11)}${tpFil(`M56 84H${66 + n * 32}`, TPC.L, s.I / 22, w)}${tpFil(`M${66 + n * 32} 112H56`, TPC.N, s.I / 22, w)}${Array.from({ length: n + 1 }, (_, i) => tpT(62 + i * 32, 146, tpFr(230 - (r.d * i) / n, 0), 11, i === n ? TPC.v : TPC.d)).join('')}${tpLampe(90 + n * 32, 98, Math.max(0.1, 1 - r.p / 12), 20)}${tpBarre(40, 182, 280, Math.min(r.p, 10), 10, { lim: 5, t: '', c: r.p > 5 ? TPC.r : r.p > 3 ? TPC.v : TPC.g })}${flL(`M124 177V201`, '#fff', 2)}${tpT(124, 172, '3 %', 11)}${tpT(180, 172, '5 %', 11)}`;
  },
  m: [
    [
      '16 A en 1,5 mm² : jusqu’où peux-tu aller en restant sous 5 % ?',
      (s, r, M) => s.I === 16 && s.S === 1.5 && M.max('L', q => q.p <= 5),
      '16 A, 1,5 mm², puis allonge.',
      '20 m. À 30 m, on perd déjà 14 V.'
    ],
    [
      'Une prise d’atelier à 50 m, 16 A. La plus petite section sous 5 % ?',
      (s, r, M) => s.I === 16 && s.L === 50 && M.min('S', q => q.p <= 5),
      '50 m, 16 A, puis grossis le fil.',
      '4 mm². Le 2,5 mm² tiendrait la chaleur, mais pas la distance.'
    ],
    [
      'Un éclairage de parking : 10 A à 40 m, et 3 % au plus. La plus petite section ?',
      (s, r, M) => s.I === 10 && s.L === 40 && M.min('S', q => q.p <= 3),
      '40 m, 10 A, et la limite des 3 %.',
      (s, r) => `4 mm² : ${tpFr(r.p, 1)} %. Avec du 2,5, on est à 3,1 % : refusé pour un dixième.`
    ]
  ],
  l: [
    'Chute = 2 × 0,0225 × L × I ÷ S',
    'Le 2, c’est l’aller et le retour. Limites depuis un réseau public basse tension : 3 % pour l’éclairage, 5 % pour le reste.',
    'Portail au fond du jardin, abri, borne de recharge : c’est la distance qui choisit la section, pas le disjoncteur. Le calcul prend dix secondes, retirer un câble prend la journée.'
  ],
  a: () => {
    const [L, S, I] = pick([
        [25, 2.5, 16],
        [30, 2.5, 10],
        [40, 6, 32],
        [35, 4, 20]
      ]),
      d = (0.045 * L * I) / S;
    return [
      num(
        `${L} m de câble ${tpFr(S)} mm², ${I} A. Chute de tension, en volts ?`,
        d,
        'V',
        0.04,
        `2 × 0,0225 × ${L} × ${I} ÷ ${tpFr(S)} = ${tpFr(d, 1)} V.`
      ),
      num('Une chute de 6,9 V sur 230 V : combien en pour cent ?', 3, '%', 0.03, '6,9 ÷ 230 × 100 = 3 %.'),
      q(
        'La chute est trop forte et le câble est déjà enterré. Quelle solution tient la route ?',
        [
          'Réduire le courant ou tirer un câble plus gros',
          'Mettre un disjoncteur plus gros',
          'Mettre un disjoncteur plus petit',
          'Changer le différentiel'
        ],
        'Seuls la longueur, la section et le courant comptent. Le disjoncteur n’y change rien.'
      )
    ];
  }
});
tp('pla4', {
  t: 'Éloigne la lampe, regarde les lux',
  h: [
    'Tu montes une lampe de 1 m à 2 m au-dessus du plan de travail. L’éclairement…',
    'est divisé par quatre',
    'est divisé par deux',
    'ne change pas'
  ],
  v: {
    I: ['Intensité de la lampe', 'cd', [200, 400, 800, 1600], 1],
    h: ['Hauteur au-dessus de la table', 'm', [0.5, 1, 1.5, 2, 3], 1]
  },
  f: s => ({
    E: s.I / (s.h * s.h),
    z:
      s.I / (s.h * s.h) >= 500
        ? 'travail précis'
        : s.I / (s.h * s.h) >= 300
          ? 'cuisine, atelier'
          : s.I / (s.h * s.h) >= 100
            ? 'circulation'
            : 'trop sombre'
  }),
  r: [
    ['E', 'Éclairement', 'lx', 0],
    ['z', 'Suffisant pour', '', 0, (s, r) => (r.E < 100 ? 'ko' : r.E >= 300 ? 'ok' : '')]
  ],
  g: ['h', 'E', { lim: 300, limT: '300 lux' }],
  sc: (s, r) => {
    const y = 168 - s.h * 46,
      w = 24 + s.h * 34,
      e = Math.min(1, r.E / 800);
    return `${flP(`M150 ${y}L${150 - w} 172H${150 + w}Z`, '#ffe88a', `opacity="${(0.12 + 0.6 * e).toFixed(2)}"`)}${flR(30, 172, 240, 10, 3, '#a9744f')}${flL('M50 182V206M250 182V206', '#a9744f', 7)}${flL(`M150 0V${y - 12}`, '#7f90c6', 2)}${flP(`M132 ${y}Q150 ${y - 26} 168 ${y}Z`, '#ffcf1a')}${flL(`M292 ${y}V172`, TPC.d, 2)}${flL(`M286 ${y}H298M286 172H298`, TPC.d, 2)}${tpT(304, (y + 172) / 2 + 5, tpFr(s.h) + ' m', 14, TPC.t, 'start')}${flR(124, 154, 52, 18, 4, '#f3f6fc')}${flT(150, 168, tpFr(r.E, 0), 13)}`;
  },
  m: [
    [
      'Lampe de 800 candelas : à quelle hauteur au plus garde-t-on 300 lux ?',
      (s, r, M) => s.I === 800 && M.max('h', q => q.E >= 300),
      '800 cd, puis monte la lampe.',
      '1,50 m : 356 lux. À 2 m, on tombe à 200.'
    ],
    [
      'Le plafond impose 2 m au-dessus du plan. Quelle lampe au moins pour 300 lux ?',
      (s, r, M) => s.h === 2 && M.min('I', q => q.E >= 300),
      'Règle 2 m, puis choisis plus fort.',
      '1 600 cd : 400 lux. Distance double, il faut quatre fois plus de lumière.'
    ],
    [
      'Seule une petite lampe de 200 cd est disponible. Obtiens plus de 500 lux.',
      (s, r) => s.I === 200 && r.E > 500,
      'Approche-la.',
      '50 cm : 800 lux. Une petite lampe bien placée bat un gros plafonnier.'
    ]
  ],
  l: [
    'E = I ÷ d²',
    'La même lumière s’étale sur une surface quatre fois plus grande quand la distance double. La formule vaut juste sous la lampe, si elle est petite.',
    'Plan de travail : bandeau LED sous les meubles hauts, pas un spot de plus au plafond. Et on mesure au luxmètre, posé à plat sur le plan.'
  ],
  a: () => {
    const I = pick([450, 900, 1800]);
    return [
      num(
        `Une lampe de ${I} cd à 3 m au-dessus du sol. Éclairement juste dessous, en lux ?`,
        I / 9,
        'lx',
        0.03,
        `${I} ÷ 3² = ${I / 9} lx.`
      ),
      num(
        '400 lux à 1 m sous un spot. Combien à 2 m, en lux ?',
        100,
        'lx',
        0.03,
        'Distance double : 400 ÷ 4 = 100 lx.'
      ),
      num(
        'Il faut 300 lux à 2 m. Intensité nécessaire, en candelas ?',
        1200,
        'cd',
        0.03,
        'I = E × d² = 300 × 4 = 1 200 cd.'
      )
    ];
  }
});
tp('pla5', {
  t: 'Le court-circuit trop loin pour être vu',
  h: [
    'Un court-circuit se produit au bout d’une très longue ligne. Le disjoncteur…',
    'peut ne pas couper assez vite : le courant est trop faible',
    'coupe plus vite',
    'coupe exactement pareil'
  ],
  v: {
    L: ['Longueur', 'm', [10, 20, 30, 40, 50, 60, 80, 100], 2],
    S: ['Section', 'mm²', [1.5, 2.5, 4, 6], 1],
    I: ['Calibre', 'A', [10, 16, 20, 32], 1],
    c: [
      'Courbe',
      '',
      [
        [5, 'B'],
        [10, 'C']
      ],
      1
    ]
  },
  f: s => {
    const k = (0.8 * 230 * s.S) / (2 * 0.023 * s.L);
    return { k, m: s.c * s.I, z: k >= s.c * s.I ? 'coupe aussitôt' : 'trop lent' };
  },
  r: [
    ['k', 'Courant en bout de ligne', 'A', 0],
    ['m', 'Il faut au moins', 'A', 0],
    ['z', 'Le disjoncteur', '', 0, (s, r) => (r.k >= r.m ? 'ok' : 'ko')]
  ],
  g: ['L', 'k', { lim: null }],
  sc: (s, r) => {
    const x = 60 + s.L * 2.2,
      ok = r.k >= r.m;
    return `${flR(14, 40, 42, 76, 6, '#f3f6fc')}${flR(26, 56, 18, 34, 3, '#14204a')}${flT(35, 110, `${s.c === 5 ? 'B' : 'C'}${s.I}`, 12)}${tpFil(`M56 58H${x}`, TPC.L, Math.min(1, r.k / 600), 4 + s.S)}${tpFil(`M${x} 98H56`, TPC.N, Math.min(1, r.k / 600), 4 + s.S)}${flP(`M${x - 6} 52l22 16l-12 5l14 34l-26 -28l12 -5z`, TPC.r)}${tpT((56 + x) / 2, 84, s.L + ' m', 13)}${tpBarre(40, 144, 280, Math.min(r.k, 600), 600, { t: 'courant de court-circuit', v: tpFr(r.k, 0) + ' A', c: ok ? TPC.g : TPC.r, lim: r.m, limT: `seuil ${r.m} A` })}${tpT(180, 200, ok ? '' : 'le fil chauffe pendant que le disjoncteur réfléchit', 12, TPC.r)}`;
  },
  m: [
    [
      'C20 et 2,5 mm² : la plus grande longueur où il coupe aussitôt ?',
      (s, r, M) => s.I === 20 && s.S === 2.5 && s.c === 10 && M.max('L', q => q.k >= q.m),
      'Courbe C, 20 A, 2,5 mm², puis allonge.',
      '50 m : 200 A tout juste, dix fois le calibre.'
    ],
    [
      'Une ligne de 60 m en 1,5 mm² sous C16 n’est pas protégée. Corrige sans changer ni le fil ni le calibre.',
      (s, r) => s.L === 60 && s.S === 1.5 && s.I === 16 && r.k >= r.m,
      'Même calibre, mais un disjoncteur plus sensible aux courts-circuits.',
      'B16 : il lui suffit de 80 A, et il y en a 100. La courbe B sert exactement à ça : les longues lignes.'
    ],
    [
      'C32 en 6 mm² : jusqu’où ?',
      (s, r, M) => s.I === 32 && s.S === 6 && s.c === 10 && M.max('L', q => q.k >= q.m),
      'C, 32 A, 6 mm².',
      '60 m. Au-delà : courbe B ou section au-dessus.'
    ]
  ],
  l: [
    'Icc = 0,8 × 230 × S ÷ (2 × 0,023 × L)',
    'Méthode conventionnelle : on suppose que la tension tombe à 80 % pendant le défaut. Le courant obtenu doit dépasser le seuil magnétique, 10 fois le calibre en C, 5 fois en B.',
    'Trois contrôles pour une longue ligne : la chaleur (section et calibre), la chute de tension, et le court-circuit au bout. C’est le plus sévère des trois qui décide.'
  ],
  a: () => {
    const [S, I] = pick([
        [2.5, 16],
        [4, 20],
        [6, 20]
      ]),
      L = (0.8 * 230 * S) / (0.046 * 10 * I);
    return [
      num(
        `${tpFr(S)} mm² sous C${I}. Longueur protégée au plus, en mètres ? (4 000 × S ÷ (10 × calibre))`,
        L,
        'm',
        0.04,
        `4 000 × ${tpFr(S)} ÷ ${10 * I} = ${tpFr(L, 0)} m.`
      ),
      num(
        `Et le même circuit sous B${I} ?`,
        L * 2,
        'm',
        0.04,
        `Seuil deux fois plus bas : ${tpFr(L * 2, 0)} m.`
      ),
      q(
        'Une ligne respecte la chute de tension mais pas la longueur protégée. Que fais-tu ?',
        [
          'Courbe B ou section au-dessus',
          'Rien, un seul critère suffit',
          'Un disjoncteur plus gros',
          'Un différentiel de type B'
        ],
        'Les trois critères doivent passer. Attention : type B et courbe B n’ont rien à voir.'
      )
    ];
  }
});

// ---------- confort ----------
tp('con1', {
  t: 'Combien de temps pour chauffer un ballon ?',
  h: [
    'Un ballon de 200 L de 1 200 W a été vidé hier soir. Prêt ce matin après 6 h de chauffe ?',
    'Non : il lui faut près de 8 heures',
    'Oui, largement',
    'Oui, si le thermostat est au maximum'
  ],
  v: {
    V: ['Volume', 'L', [50, 100, 150, 200, 300], 3],
    T: ['Eau chauffée jusqu’à', '°C', [45, 55, 65], 1],
    P: ['Résistance', 'W', [1200, 1800, 2400, 3000]]
  },
  f: s => {
    const E = (1.163 * s.V * (s.T - 15)) / 1000;
    return { E, t: E / (s.P / 1000) };
  },
  r: [
    ['E', 'Énergie', 'kWh', 1],
    ['t', 'Durée', 'h', 1, (s, r) => (r.t > 8 ? 'ko' : 'ok')]
  ],
  g: ['V', 't', { lim: 8, limT: '8 h creuses' }],
  sc: (s, r) => {
    const h = 60 + s.V * 0.34,
      y = 190 - h;
    return `${flR(58, y, 96, h, 26, '#f3f6fc')}<clipPath id="tpb"><rect x="66" y="${y + 8}" width="80" height="${h - 16}" rx="20"/></clipPath><g clip-path="url(#tpb)">${flR(60, y, 92, h, 0, '#4aa8ff')}${flR(60, y, 92, h * ((s.T - 15) / 55), 0, tpFeu((s.T - 20) / 60), 'opacity=".9"')}</g>${flL('M92 182V206', '#4aa8ff', 7)}${flL('M122 182V206', TPC.r, 7)}${flL(`M106 178V${178 - h * 0.35}`, '#ffcf1a', 5)}${tpT(106, y + 34, s.V + ' L', 16, '#fff')}${tpT(106, y + 51, s.T + ' °C', 13, '#fff')}${tpBarre(196, 64, 144, Math.min(r.E, 20), 20, { t: 'énergie', v: tpFr(r.E, 1) + ' kWh', c: TPC.v })}${tpBarre(196, 126, 144, Math.min(r.t, 15), 15, { t: 'durée', v: tpFr(r.t, 1) + ' h', lim: 8, limT: '8 h' })}${tpT(268, 188, `${tpFr(s.P)} W`, 14)}`;
  },
  m: [
    [
      '200 L à 55 °C en 5 heures au plus : quelle est la plus petite résistance ?',
      (s, r, M) => s.V === 200 && s.T === 55 && M.min('P', q => q.t <= 5),
      '200 L, 55 °C, puis monte la puissance.',
      '2 400 W : 3,9 heures. À 1 800 W, il manque dix minutes.'
    ],
    [
      'Résistance de 1 800 W et eau à 65 °C : quel ballon au plus se remplit de chaleur en 8 heures creuses ?',
      (s, r, M) => s.P === 1800 && s.T === 65 && M.max('V', q => q.t <= 8),
      '1 800 W, 65 °C, puis augmente le volume.',
      '200 L. Un 300 L réclamerait presque 10 heures : l’eau serait tiède tous les matins.'
    ],
    [
      'Avec 200 L, quelle est la température la plus haute sous 10 kWh ?',
      (s, r, M) => s.V === 200 && M.max('T', q => q.E < 10),
      '200 L, puis baisse la température.',
      '55 °C. On ne descend pas plus bas : les légionelles aiment l’eau tiède.'
    ]
  ],
  l: [
    'kWh = 1,163 × litres × écart ÷ 1 000',
    'Chauffer un litre d’un degré demande 1,163 Wh. La puissance ne change pas l’énergie, seulement le temps. Le labo part d’une eau à 15 °C et oublie les pertes.',
    '« Plus d’eau chaude le soir » n’est pas toujours une panne : volume, nombre de douches et heures de chauffe d’abord, multimètre ensuite.'
  ],
  a: () => {
    const V = pick([100, 150, 250]);
    return [
      num(
        `${V} L chauffés de 15 à 60 °C. Énergie, en kWh ?`,
        (1.163 * V * 45) / 1000,
        'kWh',
        0.03,
        `1,163 × ${V} × 45 ÷ 1 000 = ${tpFr((1.163 * V * 45) / 1000, 1)} kWh.`
      ),
      num('9 kWh à fournir avec 2 000 W. Durée, en heures ?', 4.5, 'h', 0.03, '9 ÷ 2 = 4,5 h.'),
      q(
        'Le ballon a doublé son temps de chauffe en cinq ans. Tu penses à…',
        [
          'Le calcaire et une résistance fatiguée : à mesurer',
          'Un abonnement trop fort',
          'Une eau trop douce',
          'Un disjoncteur trop gros'
        ],
        'La résistance mesurée donne la vraie puissance. Le calcaire, lui, isole et fait griller la résistance.'
      )
    ];
  }
});
tp('con2', {
  t: 'Quelle puissance pour cette pièce ?',
  h: [
    'Même chambre, même froid dehors. Isolée ou pas isolée, la puissance de chauffage nécessaire…',
    'peut varier du simple au double, et plus',
    'est la même',
    'varie de 10 % environ'
  ],
  v: {
    S: ['Surface', 'm²', [10, 20, 30], 1],
    G: [
      'Isolation',
      '',
      [
        [0.6, 'récente'],
        [1, 'rénovée'],
        [1.6, 'ancienne']
      ]
    ],
    T: ['Température dehors', '°C', [-10, -5, 0, 5], 3]
  },
  f: s => ({ P: s.G * s.S * 2.5 * (20 - s.T), w: s.G * 2.5 * (20 - s.T) }),
  r: [
    ['P', 'Puissance nécessaire', 'W', 0],
    ['w', 'Par mètre carré', 'W', 0]
  ],
  g: ['T', 'P', { cat: 1 }],
  sc: (s, r) => {
    const w = 90 + s.S * 3.4,
      x = 180 - w / 2,
      ep = s.G === 0.6 ? 18 : s.G === 1 ? 10 : 4,
      n = Math.round(r.P / 330);
    return `${flP(`M${x - 14} 76L180 24L${x + w + 14} 76Z`, '#c2561b')}${flR(x, 76, w, 104, 0, '#ffe2b8')}${flR(x, 76, w, 104, 0, 'none', `stroke="#f2a35c" stroke-width="${ep}"`)}${flR(x + 22, 134, 44, 34, 4, '#fff')}${flL(`M${x + 32} 140V162M${x + 44} 140V162M${x + 56} 140V162`, '#c9d4f5', 4)}${tpT(180, 112, '20 °C', 18, '#14204a')}${Array.from({ length: Math.min(8, n) }, (_, i) => flL(i % 2 ? `M${x - ep / 2 - 4} ${88 + i * 11}h-26l7 -5m-7 5l7 5` : `M${x + w + ep / 2 + 4} ${88 + i * 11}h26l-7 -5m7 5l-7 5`, TPC.r, 3)).join('')}${tpT(36, 40, s.T + ' °C', 17, TPC.N)}${tpT(180, 204, `${s.S * 2.5} m³ à garder à 20 °C`, 12, TPC.d)}`;
  },
  m: [
    [
      '20 m² rénovés avec un radiateur de 1 250 W : jusqu’à quel froid suffit-il ?',
      (s, r, M) => s.S === 20 && s.G === 1 && M.min('T', q => q.P <= 1250),
      '20 m², rénovée, puis refroidis dehors.',
      '−5 °C, tout juste. En dessous, la pièce descend sous 20 °C.'
    ],
    [
      'Même pièce, même −5 °C, mais isolation ancienne. Quelle puissance ?',
      s => s.S === 20 && s.G === 1.6 && s.T === -5,
      'Ne change que l’isolation.',
      '2 000 W au lieu de 1 250. Le radiateur n’est pas en panne, ce sont les murs.'
    ],
    [
      '30 m² par −10 °C sous 1 500 W : possible ?',
      (s, r) => s.S === 30 && s.T === -10 && r.P < 1500,
      '30 m², −10 °C, et l’isolation la meilleure.',
      '1 350 W, seulement si c’est bien isolé. Isoler d’abord, dimensionner ensuite.'
    ]
  ],
  l: [
    'P = G × volume × écart de température',
    'G dit combien de watts s’échappent par mètre cube et par degré. Valeurs d’usage du labo : 0,6 récent, 1 rénové, 1,6 ancien. C’est une estimation : une étude thermique fait mieux.',
    '« Mon radiateur tourne tout le temps et j’ai froid » : calcule avant de le remplacer. Puis vérifie sa vraie puissance à la pince.'
  ],
  a: () => {
    const V = pick([25, 40, 50]);
    return [
      num(
        `Pièce de ${V} m³, G = 1, dehors 0 °C, dedans 20 °C. Puissance, en watts ?`,
        V * 20,
        'W',
        0.03,
        `1 × ${V} × 20 = ${V * 20} W.`
      ),
      num(
        'Un radiateur de 1 500 W sous 230 V doit tirer combien d’ampères ?',
        6.52,
        'A',
        0.03,
        '1 500 ÷ 230 = 6,5 A.'
      ),
      q(
        'La pince lit 3,2 A sur ce radiateur de 1 500 W en marche forcée. Conclusion ?',
        [
          'Une de ses résistances est coupée',
          'Il est normal',
          'La tension est trop haute',
          'Le fil pilote est inversé'
        ],
        '3,2 A, c’est environ 740 W : la moitié. Deux résistances, une seule travaille.'
      )
    ];
  }
});
tp('con3', {
  t: 'Poussoir, télérupteur, minuterie',
  h: [
    'Tu appuies une fois sur un poussoir de télérupteur, puis tu lâches. La lampe…',
    's’allume et reste allumée',
    's’éteint dès que tu lâches',
    's’éteint après deux minutes'
  ],
  v: {
    c: [
      'Commande',
      '',
      [
        [0, 'poussoir direct'],
        [1, 'télérupteur'],
        [2, 'minuterie 2 min']
      ]
    ],
    n: ['Nombre d’appuis', '', [0, 1, 2, 3]],
    t: [
      'On regarde',
      '',
      [
        [0, 'pendant l’appui'],
        [1, '1 min après'],
        [3, '3 min après']
      ]
    ]
  },
  f: s => {
    const on = !s.n ? 0 : s.c === 0 ? +(s.t === 0) : s.c === 1 ? s.n % 2 : +(s.t < 2);
    return {
      on,
      l: on ? 'allumée' : 'éteinte',
      m: ['aucune mémoire', 'garde son état', 'compte le temps'][s.c]
    };
  },
  r: [
    ['l', 'La lampe', '', 0, (s, r) => (r.on ? 'ok' : '')],
    ['m', 'La commande', '', 0]
  ],
  g: ['n', 'on', { n: 'Lampe', max: 1 }],
  sc: (s, r) => {
    const N = 26,
      app = i => (s.n > 0 && i >= 2 && i < 2 + s.n * 2 && (i - 2) % 2 === 0 ? 1 : 0),
      fin = 2 + (s.n - 1) * 2;
    let et = 0;
    const P = Array.from({ length: N }, (_, i) => app(i)),
      L = P.map((p, i) => {
        if (s.c === 0) return p;
        if (s.c === 1) return p && !P[i - 1] ? (et = 1 - et) : et;
        return s.n && i >= 2 && i < fin + 12 ? 1 : 0;
      }),
      ou =
        s.t === 0 ? Math.max(0, fin) : s.t === 1 ? Math.max(0, fin) + 6 : Math.min(25, Math.max(0, fin) + 18);
    return `${tpChrono(
      [
        ['appuis', P, TPC.N],
        ['lampe', L, TPC.v]
      ],
      ou
    )}${tpLampe(44, 164, r.on ? 1 : 0, 20)}${tpT(218, 168, ['poussoir direct', 'télérupteur', 'minuterie 2 min'][s.c], 15)}${tpT(218, 188, 'bande jaune : le moment regardé', 11, TPC.d)}`;
  },
  m: [
    [
      'La lampe doit être encore allumée 3 minutes après.',
      (s, r) => s.t === 3 && r.on,
      'Il faut une commande qui garde son état.',
      'Le télérupteur se souvient. Il reste ainsi jusqu’au prochain appui, même des jours.'
    ],
    [
      'Cage d’escalier : allumée une minute après l’appui, et qui s’éteindra toute seule.',
      (s, r) => s.c === 2 && s.t === 1 && r.on,
      'Il faut une commande qui compte le temps.',
      'La minuterie. Personne n’a besoin de penser à éteindre.'
    ],
    [
      'Avec le télérupteur, trouve comment la lampe finit éteinte alors qu’on a appuyé.',
      (s, r) => s.c === 1 && s.n === 2 && !r.on,
      'Chaque appui inverse l’état.',
      'Deux appuis : allumé, éteint. Un enfant qui appuie deux fois, et le client croit à une panne.'
    ]
  ],
  l: [
    'Direct : suit. Télérupteur : inverse. Minuterie : compte',
    'Trois comportements : sans mémoire, à deux états stables, et temporisé. Le poussoir est le même dans les trois cas.',
    'Avant de remplacer, écoute : le télérupteur claque à chaque appui. S’il claque sans que la lampe change, c’est son contact. S’il ne claque pas, c’est sa bobine ou un poussoir.'
  ],
  a: () => {
    const n = pick([5, 6, 7]);
    return [
      q(
        `Lampe éteinte, télérupteur, ${n} appuis. À la fin elle est…`,
        n % 2 ? ['allumée', 'éteinte', 'clignotante'] : ['éteinte', 'allumée', 'clignotante'],
        `${n} inversions : nombre ${n % 2 ? 'impair, l’état a changé' : 'pair, retour au départ'}.`
      ),
      q(
        'Six poussoirs lumineux sur un télérupteur : il bourdonne sans arrêt. Cause ?',
        [
          'Les voyants laissent passer trop de courant dans la bobine',
          'Il est trop puissant',
          'La lampe est une LED',
          'Le neutre manque'
        ],
        'Chaque voyant tire un peu. On compte leur total et on suit la limite de la notice, ou on ajoute un compensateur.'
      ),
      q(
        'Un couloir commandé depuis cinq endroits. Le plus simple à câbler ?',
        [
          'Un télérupteur et cinq poussoirs',
          'Deux va-et-vient et trois permutateurs',
          'Cinq interrupteurs en parallèle',
          'Cinq interrupteurs en série'
        ],
        'Deux fils par poussoir, tous en parallèle, et la bobine au tableau.'
      )
    ];
  }
});
tp('con4', {
  t: 'Faire parler une résistance chauffante',
  h: [
    'Le réseau passe de 230 V à 253 V, soit 10 % de plus. La puissance d’un chauffe-eau…',
    'augmente d’environ 21 %',
    'augmente de 10 %',
    'ne change pas'
  ],
  v: {
    P: ['Puissance marquée (230 V)', 'W', [800, 1200, 1800, 2400, 3000], 0],
    U: ['Tension du réseau', 'V', [207, 230, 253], 1]
  },
  f: s => {
    const R = (230 * 230) / s.P;
    return { R, p: (s.U * s.U) / R, I: s.U / R };
  },
  r: [
    ['R', 'À l’ohmmètre', 'Ω', 1],
    ['p', 'Puissance réelle', 'W', 0],
    ['I', 'Courant', 'A', 1]
  ],
  g: ['U', 'p', {}],
  sc: (s, r) => {
    const e = r.p / 3700;
    return `${flR(30, 36, 170, 128, 20, '#f3f6fc')}${flR(40, 46, 150, 108, 14, '#4aa8ff')}${flL('M30 100H64Q74 60 84 100T104 100T124 100T144 100H168', tpFeu(0.2 + e), 9)}${Array.from({ length: Math.round(e * 7) }, (_, i) => flC(70 + i * 16, 76 - (i % 3) * 8, 4, '#dff0ff')).join('')}${flR(14, 78, 22, 44, 4, '#c9ccd4')}${tpEcran(276, 48, 'hors tension', tpFr(r.R, 1) + ' Ω', '#cfe8d2', 108)}${tpBarre(222, 122, 120, r.p, 3700, { t: 'réelle', v: tpFr(r.p, 0) + ' W', c: tpFeu(e) })}${tpT(282, 166, `${s.U} V`, 16, s.U === 230 ? TPC.t : TPC.v)}${tpT(115, 188, `marquée ${tpFr(s.P)} W`, 13, TPC.d)}`;
  },
  m: [
    [
      'L’étiquette est illisible, l’ohmmètre dit 29 Ω. Quelle puissance ?',
      (s, r) => Math.abs(r.R - 29.4) < 0.5,
      'P = 230² ÷ R. Cherche la valeur proche de 29 Ω.',
      '1 800 W. Une mesure de dix secondes, hors tension, et tu sais quoi commander.'
    ],
    [
      'Un 3 000 W en bout de réseau, sous 207 V. Que donne-t-il vraiment ?',
      s => s.P === 3000 && s.U === 207,
      '3 000 W et 207 V.',
      '2 430 W : 10 % de tension en moins, presque 20 % de puissance perdue. Le client trouve que ça chauffe moins, et il a raison.'
    ],
    [
      'Sous 253 V, un ballon tire 1 452 W. Quelle est sa puissance marquée ?',
      (s, r) => s.U === 253 && Math.abs(r.p - 1452) < 2,
      'Règle 253 V et cherche 1 452 W.',
      '1 200 W : 1 200 × 1,21. Ni panne, ni erreur d’étiquette.'
    ]
  ],
  l: [
    'P = U² ÷ R, donc R = U² ÷ P',
    'La résistance ne change presque pas : c’est la tension qui fait la puissance, et au carré.',
    'Trois mesures suffisent sur un ballon coupé : les ohms de la résistance (coupée si OL), l’isolement vers la cuve, et la continuité du thermostat.'
  ],
  a: () => {
    const P = pick([1000, 1500, 2000]);
    return [
      num(
        `Résistance de ${tpFr(P)} W sous 230 V. Combien d’ohms ?`,
        52900 / P,
        'Ω',
        0.03,
        `230² ÷ ${P} = ${tpFr(52900 / P, 1)} Ω.`
      ),
      num(
        '26,5 Ω mesurés. Puissance sous 230 V, en watts ?',
        1996,
        'W',
        0.03,
        '52 900 ÷ 26,5 = 1 996 W : un modèle de 2 000 W.'
      ),
      q(
        'Résistance : 29 Ω. Entre résistance et cuve : 40 kΩ au mégohmmètre. Verdict ?',
        ['À remplacer : elle fuit vers la masse', 'Bonne pour le service', 'Coupée', 'Trop puissante'],
        'Les ohms sont bons, l’isolement non : c’est elle qui fait sauter le 30 mA.'
      )
    ];
  }
});
tp('con5', {
  t: 'Le soleil éclaire, la lampe complète',
  h: [
    'Bureau réglé à 500 lux, luminaires graduables. À midi près de la fenêtre, les lampes…',
    'peuvent s’éteindre toutes seules',
    'restent à 100 % par sécurité',
    'montent pour compenser le contre-jour'
  ],
  v: {
    E: ['Lumière dehors', 'lx', [5000, 10000, 20000, 50000], 0],
    d: [
      'Rangée de bureaux',
      '',
      [
        [10, 'contre la fenêtre'],
        [5, 'à 2 m'],
        [2, 'à 4 m'],
        [1, 'à 6 m'],
        [0.5, 'au fond']
      ],
      4
    ]
  },
  f: s => {
    const j = (s.E * s.d) / 100;
    return { j, g: Math.max(0, Math.min(100, ((500 - j) / 500) * 100)), t: Math.max(500, j) };
  },
  r: [
    ['j', 'Lumière du jour ici', 'lx', 0],
    ['g', 'Lampes réglées à', '%', 0, (s, r) => (r.g === 0 ? 'ok' : r.g > 80 ? 'ko' : '')]
  ],
  g: ['d', 'g', {}],
  sc: (s, r) => {
    const D = [10, 5, 2, 1, 0.5];
    return `${flR(14, 14, 332, 180, 6, '#24315f')}${flR(14, 40, 12, 110, 0, '#bfe3ff')}${flC(0, 30, 14 + s.E / 4000, '#ffcf1a', 'opacity=".9"')}${flP('M26 44L330 170H26Z', '#ffe88a', `opacity="${(0.08 + s.E / 160000).toFixed(2)}"`)}${D.map(
      (d, i) => {
        const x = 62 + i * 62,
          j = (s.E * d) / 100,
          g = Math.max(0, Math.min(1, (500 - j) / 500)),
          ici = d === s.d;
        return `${flR(x - 20, 20, 40, 9, 3, '#dfe7ff')}${g > 0.01 ? flP(`M${x - 18} 29L${x - 30} 152H${x + 30}L${x + 18} 29Z`, '#fff3c4', `opacity="${(g * 0.5).toFixed(2)}"`) : ''}${tpT(x, 50, Math.round(g * 100) + ' %', 12, ici ? '#fff' : TPC.d)}${flR(x - 22, 152, 44, 6, 2, ici ? TPC.v : '#a9744f')}${flL(`M${x - 16} 158V184M${x + 16} 158V184`, ici ? TPC.v : '#a9744f', 4)}`;
      }
    ).join('')}`;
  },
  m: [
    [
      'Dehors, 10 000 lux. Quelle rangée, la plus loin possible, se passe de lampes ?',
      (s, r) => s.E === 10000 && s.d === 5,
      'Règle 10 000 lux, puis recule jusqu’à ce que les lampes se rallument.',
      'À 2 m de la fenêtre : 500 lux de jour, lampes à 0 %.'
    ],
    [
      'Même ciel : trouve la rangée où les lampes tournent à 60 %.',
      (s, r) => s.E === 10000 && Math.abs(r.g - 60) < 1,
      'Il manque 300 lux sur 500.',
      'À 4 m : 200 lux de jour, 300 de lampe. Le bureau garde ses 500 lux, la facture non.'
    ],
    [
      'Au fond de la salle, quelle lumière dehors fait descendre les lampes sous 60 % ?',
      (s, r, M) => s.d === 0.5 && M.min('E', q => q.g < 60),
      'Rangée du fond, puis un ciel plus clair.',
      '50 000 lux, un vrai plein jour. Chaque rangée a donc besoin de son propre réglage.'
    ]
  ],
  l: [
    'Lampe = consigne − lumière du jour',
    'Le détecteur mesure ce que reçoit le bureau et ne demande aux lampes que ce qui manque. Le pourcentage de jour diminue très vite en s’éloignant de la fenêtre.',
    'En DALI, on regroupe les luminaires par rangée parallèle à la fenêtre, jamais par ligne perpendiculaire. Et on règle le détecteur de nuit puis de jour.'
  ],
  a: () => {
    const j = pick([100, 200, 350]);
    return [
      num(
        `Consigne 500 lux, ${j} lux de jour. Lampes à combien de pour cent ?`,
        ((500 - j) / 500) * 100,
        '%',
        0.03,
        `(500 − ${j}) ÷ 500 = ${((500 - j) / 500) * 100} %.`
      ),
      num(
        '40 luminaires de 30 W tournent en moyenne à 45 %. Puissance moyenne, en watts ?',
        540,
        'W',
        0.03,
        '40 × 30 × 0,45 = 540 W au lieu de 1 200.'
      ),
      q(
        'Les lampes montent et descendent sans arrêt. Cause la plus probable ?',
        [
          'Le détecteur voit directement la lampe qu’il commande',
          'Les LED sont trop puissantes',
          'Le bus est trop court',
          'Le neutre est coupé'
        ],
        'Il se regarde lui-même et corrige sans fin. On l’oriente vers le bureau et on ralentit la régulation.'
      )
    ];
  }
});

// ---------- réseau ----------
tp('vdi1', {
  t: 'Pourquoi torsader les paires ?',
  h: [
    'À quoi sert de torsader deux fils d’une paire réseau ?',
    'Les parasites captés par chaque boucle s’annulent avec la suivante',
    'À rendre le câble plus solide',
    'À faire passer plus de courant'
  ],
  v: {
    n: ['Torsades par mètre', '', [0, 1, 4, 20]],
    d: ['Distance au câble 230 V', 'cm', [1, 5, 20, 50]]
  },
  f: s => ({
    b: (100 * (s.n ? 1 / (2 * s.n * 10) : 1)) / (s.d * s.d),
    z:
      (100 * (s.n ? 1 / (2 * s.n * 10) : 1)) / (s.d * s.d) < 0.1
        ? 'propre'
        : (100 * (s.n ? 1 / (2 * s.n * 10) : 1)) / (s.d * s.d) < 5
          ? 'gêné'
          : 'brouillé'
  }),
  r: [
    ['b', 'Parasite capté (pire cas : 100)', '', 3, (s, r) => (r.b < 0.1 ? 'ok' : r.b > 5 ? 'ko' : '')],
    ['z', 'Signal', '', 0, (s, r) => (r.b < 0.1 ? 'ok' : r.b > 5 ? 'ko' : '')]
  ],
  g: ['d', 'b', { log: 1 }],
  sc: (s, r) => {
    const y = 58 + Math.sqrt(s.d) * 9,
      k = s.n * 2,
      b = Math.min(1, Math.sqrt(r.b / 100));
    return `${tpFil('M10 34H350', TPC.L, 0.6, 9)}${tpT(20, 20, 'câble 230 V', 11, TPC.d, 'start')}${[0, 1, 2, 3, 4].map(i => `<path d="M${50 + i * 64} 44q8 ${(y - 44) / 2} 0 ${y - 56}" fill="none" stroke="#ff9d5c" stroke-width="2" stroke-dasharray="3 5"/>`).join('')}${k ? tpOnde(10, y, 340, 8, x => Math.sin(x * 6.283 * Math.min(k, 24)), '#ffcf1a', 4, 240) + tpOnde(10, y, 340, 8, x => -Math.sin(x * 6.283 * Math.min(k, 24)), '#fff', 4, 240) : flL(`M10 ${y - 8}H350`, '#ffcf1a', 4) + flL(`M10 ${y + 8}H350`, '#fff', 4)}${tpT(18, 154, 'le signal reçu', 11, TPC.d, 'start')}${tpOnde(18, 180, 324, 16, x => (Math.sin(x * 60) > 0 ? 0.7 : -0.7) + b * 0.9 * Math.sin(x * 17 + 1), r.b < 0.1 ? TPC.g : r.b > 5 ? TPC.r : TPC.v, 3, 260)}`;
  },
  m: [
    [
      'Sans aucune torsade, divise le parasite par 20 au moins, en t’éloignant le moins possible.',
      (s, r, M) => !s.n && M.min('d', q => q.b <= 5),
      'Zéro torsade, puis éloigne-toi.',
      '5 cm : divisé par 25. La distance compte au carré.'
    ],
    [
      'Collé au câble 230 V, 1 cm : ramène le parasite sous 1.',
      (s, r) => s.d === 1 && r.b < 1,
      'Garde 1 cm et torsade plus serré.',
      '20 torsades par mètre : 0,25. Chaque demi-tour capte l’inverse du précédent.'
    ],
    [
      'Une paire à 4 torsades par mètre : la plus petite distance pour un signal propre, sous 0,1 ?',
      (s, r, M) => s.n === 4 && M.min('d', q => q.b < 0.1),
      '4 torsades, puis éloigne.',
      '5 cm suffisent. Torsade et distance se complètent.'
    ]
  ],
  l: [
    'Torsader annule, éloigner affaiblit',
    'Modèle simplifié du labo : 10 m côte à côte, il ne reste qu’un demi-tour non compensé, et l’effet baisse avec le carré de la distance.',
    'Dans une prise RJ45, on ne détorsade jamais plus de 13 mm. Et on tire le réseau dans sa propre gaine, en croisant les câbles d’énergie à angle droit.'
  ],
  a: () => [
    q(
      'Tu as détorsadé 6 cm de paires pour câbler plus facilement une prise. Conséquence ?',
      [
        'Le lien peut perdre en débit ou en stabilité',
        'Aucune, le courant passe',
        'La prise chauffe',
        'Le câble devient plus long'
      ],
      'Le testeur de continuité dira « bon ». C’est le débit qui en souffre.'
    ),
    q(
      'Où un câble réseau doit-il croiser un câble d’énergie ?',
      ['À angle droit', 'En parallèle, bien serré', 'Dans la même gaine', 'Il ne doit jamais le croiser'],
      'À angle droit, la longueur exposée est minuscule.'
    ),
    q(
      'Pourquoi les quatre paires d’un câble n’ont-elles pas le même pas de torsade ?',
      [
        'Pour ne pas se perturber entre elles',
        'Pour les reconnaître',
        'C’est un défaut de fabrication',
        'Pour économiser du cuivre'
      ],
      'Deux paires au même pas se verraient toujours du même côté.'
    )
  ]
});
tp('vdi2', {
  t: 'Quel câble pour quel débit ?',
  h: ['Un câble de catégorie 6 passe 10 Gbit/s…', 'jusqu’à 55 m environ', 'jusqu’à 100 m', 'jamais'],
  v: {
    c: [
      'Catégorie',
      '',
      [
        [0, '5e'],
        [1, '6'],
        [2, '6A']
      ]
    ],
    L: ['Longueur totale', 'm', [20, 55, 70, 90, 100, 120], 3]
  },
  f: s => {
    const d = s.L > 100 ? 0 : s.c === 2 ? 10 : s.c === 1 ? (s.L <= 55 ? 10 : 1) : 1;
    return { d, z: d ? d + ' Gbit/s' : 'rien de garanti', f: [100, 250, 500][s.c] };
  },
  r: [
    ['z', 'Débit garanti', '', 0, (s, r) => (!r.d ? 'ko' : r.d === 10 ? 'ok' : '')],
    ['f', 'Fréquence du câble', 'MHz', 0]
  ],
  g: ['L', 'd', { n: 'Débit garanti', u: 'Gbit/s', max: 10 }],
  sc: (s, r) => {
    const C = ['#e0453a', '#4aa8ff', '#5fd07a'][s.c],
      n = r.d === 10 ? 12 : r.d ? 3 : 0;
    return `${flR(14, 60, 64, 72, 8, '#f3f6fc')}${[0, 1, 2, 3].map(i => flR(22 + (i % 2) * 26, 70 + Math.floor(i / 2) * 26, 20, 17, 3, '#14204a')).join('')}${flL(`M78 96H${100 + s.L * 1.5}`, C, 13)}${Array.from({ length: n }, (_, i) => `<circle cx="${92 + (i * (s.L * 1.5)) / n}" cy="96" r="4" fill="#fff" class="tp-bl" style="--d:${(i * 0.12).toFixed(2)}s"/>`).join('')}${flR(100 + s.L * 1.5, 74, 44, 44, 7, '#c9d4f5')}${flR(110 + s.L * 1.5, 86, 24, 20, 3, '#14204a')}${tpT(180, 40, `catégorie ${['5e', '6', '6A'][s.c]}, ${s.L} m`, 15)}${tpT(180, 168, r.z, 24, !r.d ? TPC.r : r.d === 10 ? TPC.g : TPC.v)}${s.L > 100 ? tpT(180, 192, 'au-delà de 100 m : un switch au milieu, ou de la fibre', 12, TPC.r) : ''}`;
  },
  m: [
    [
      'Obtiens 10 Gbit/s à 90 m.',
      (s, r) => s.L === 90 && r.d === 10,
      'Garde 90 m et monte en catégorie.',
      'Catégorie 6A. C’est elle qui tient les 10 gigabits sur toute la distance.'
    ],
    [
      'Avec du 6, quelle est la plus grande longueur à 10 Gbit/s ?',
      (s, r, M) => s.c === 1 && M.max('L', q => q.d === 10),
      'Catégorie 6, puis raccourcis.',
      '55 m : dans un logement, ça couvre à peu près tout.'
    ],
    [
      'Avec du 5e, quelle est la plus grande longueur garantie, tout débit confondu ?',
      (s, r, M) => s.c === 0 && M.max('L', q => q.d > 0),
      'Catégorie 5e, puis allonge.',
      '100 m, cordons compris : 90 m dans les murs et 10 m de cordons.'
    ]
  ],
  l: [
    '100 m au total : 90 dans les murs, 10 de cordons',
    'Plus la fréquence du câble est haute, plus il passe de débit. Mais toute la chaîne compte : câble, prise, panneau et cordon doivent être de la même catégorie.',
    'Un client a du 6A dans les murs et des cordons 5e : il est limité par les cordons. Demande toujours à voir les cordons avant d’accuser ton câblage.'
  ],
  a: () => [
    num(
      'Le câble fixe fait 82 m. Longueur de cordons possible au total, en mètres ?',
      18,
      'm',
      0.03,
      '100 − 82 = 18 m sur le papier. En pratique on garde 10 m de cordons.'
    ),
    q(
      'Câble 6A, prises 5e, cordons 6. Le lien se comporte comme du…',
      ['5e', '6A', '6', 'Une moyenne des trois'],
      'Le maillon le plus faible décide.'
    ),
    q(
      'Le lien reste bloqué à 100 Mbit/s au lieu de 1 Gbit/s. Première piste ?',
      [
        'Une paire coupée ou mal sertie : le gigabit a besoin des quatre',
        'Un câble trop court',
        'La box est trop loin',
        'Une catégorie trop élevée'
      ],
      'Le 100 Mbit/s se contente de deux paires. Le testeur montre laquelle manque.'
    )
  ]
});
tp('vdi3', {
  t: 'Le bilan d’une fibre',
  h: [
    'Où se perd le plus de lumière entre le central et la maison ?',
    'Dans le coupleur qui partage la fibre',
    'Dans les kilomètres de fibre',
    'Dans les soudures'
  ],
  v: {
    k: ['Longueur', 'km', [1, 5, 10, 15, 20], 2],
    p: [
      'Coupleur',
      '',
      [
        [10.5, '1 vers 8'],
        [17, '1 vers 32'],
        [20.5, '1 vers 64']
      ],
      2
    ],
    c: ['Connecteurs', '', [2, 4, 6], 1]
  },
  f: s => {
    const f = 0.35 * s.k,
      t = f + s.p + 0.5 * s.c + 0.6;
    return { t, f, m: 28 - t };
  },
  r: [
    ['t', 'Perte totale', 'dB', 1, (s, r) => (r.t > 28 ? 'ko' : r.t <= 25 ? 'ok' : '')],
    ['m', 'Marge', 'dB', 1, (s, r) => (r.m < 3 ? 'ko' : 'ok')]
  ],
  g: ['k', 't', { lim: 25, limT: '25 dB', max: 30 }],
  sc: (s, r) => {
    const P = [
      ['fibre', r.f, '#4aa8ff'],
      ['coupleur', s.p, '#c08cff'],
      ['connecteurs', 0.5 * s.c, '#ffcf1a'],
      ['soudures', 0.6, '#5fd99a']
    ];
    let x = 24;
    return `${tpFil('M24 48H150', '#4aa8ff', 0.9, 6)}${flP('M150 48L186 18V78Z', '#c08cff')}${[0, 1, 2, 3, 4].map(i => flL(`M186 ${24 + i * 12}H330`, i === 2 ? '#4aa8ff' : '#2b3a70', i === 2 ? 5 : 3)).join('')}${flR(326, 36, 22, 24, 4, '#f3f6fc')}${tpT(60, 34, s.k + ' km', 12)}${flR(24, 104, 312, 24, 5, '#24315f')}${P.map(
      ([, v, c]) => {
        const w = (Math.min(v, 30) / 30) * 312,
          h = flR(x, 104, Math.max(2, w), 24, 0, c);
        x += w;
        return h;
      }
    ).join(
      ''
    )}${flL('M284 98V134', '#fff', 3)}${tpT(284, 94, '25 dB', 11)}${P.map(([t, v, c], i) => `${flR(24 + (i % 2) * 160, 152 + Math.floor(i / 2) * 24, 13, 13, 3, c)}${tpT(43 + (i % 2) * 160, 163 + Math.floor(i / 2) * 24, `${t} ${tpFr(v, 1)} dB`, 12, TPC.t, 'start')}`).join('')}`;
  },
  m: [
    [
      'Coupleur 1 vers 64 et 4 connecteurs : jusqu’où aller en restant à 25 dB ?',
      (s, r, M) => s.p === 20.5 && s.c === 4 && M.max('k', q => q.t <= 25),
      'Garde le coupleur, raccourcis la fibre.',
      '5 km. Le coupleur a déjà mangé 20 dB à lui seul.'
    ],
    [
      'Un village à 20 km, 4 connecteurs. Quel coupleur garde la marge ?',
      (s, r) => s.k === 20 && s.c === 4 && r.t <= 25,
      '20 km : partage la fibre entre moins de clients.',
      '1 vers 8. Plus c’est loin, moins on partage.'
    ],
    [
      '10 km et coupleur 1 vers 32, mais l’opérateur demande 23,5 dB au plus. Combien de connecteurs au maximum ?',
      (s, r, M) => s.k === 10 && s.p === 17 && M.max('c', q => q.t <= 23.5),
      '10 km, 1 vers 32, puis compte les connecteurs.',
      (s, r) => `4 : ${tpFr(r.t, 1)} dB. Chaque connecteur coûte autant que 1,4 km de fibre.`
    ]
  ],
  l: [
    'Perte = 0,35 × km + coupleur + 0,5 × connecteurs + soudures',
    'Valeurs courantes à 1310 nm. Un accès GPON de classe B+ tolère 28 dB ; on garde environ 3 dB pour le vieillissement.',
    'Chez l’abonné, tu ne maîtrises que les connecteurs et les courbures. Nettoie avant chaque branchement, et ne plie jamais la fibre sous le rayon indiqué. On ne regarde jamais dedans.'
  ],
  a: () => {
    const k = pick([4, 8, 12]);
    return [
      num(
        `${k} km de fibre à 0,35 dB/km. Perte, en dB ?`,
        k * 0.35,
        'dB',
        0.03,
        `${k} × 0,35 = ${tpFr(k * 0.35)} dB.`
      ),
      num(
        'Émission +3 dBm, réception −21 dBm. Perte de la liaison, en dB ?',
        24,
        'dB',
        0.03,
        '3 − (−21) = 24 dB.'
      ),
      q(
        'Le signal est trop faible à la prise optique. Premier geste ?',
        [
          'Nettoyer et rebrancher les connecteurs',
          'Changer la box',
          'Tirer une nouvelle fibre',
          'Regarder si la lumière sort'
        ],
        'Une poussière coûte facilement un décibel. Et regarder dans une fibre peut brûler l’œil.'
      )
    ];
  }
});
tp('vdi4', {
  t: 'Écouter l’écho pour trouver la coupure',
  h: [
    'Un testeur annonce « coupé à 21 m » sans ouvrir le mur. Comment sait-il ?',
    'Il envoie une impulsion et chronomètre son écho',
    'Il mesure la résistance du cuivre',
    'Il compte les torsades'
  ],
  v: {
    t: ['Écho reçu après', 'ns', [50, 100, 200, 300, 400, 600]],
    v: ['Vitesse du câble (NVP)', '% de la lumière', [60, 64, 67, 69, 72], 1]
  },
  f: s => ({ d: ((s.v / 100) * 0.2998 * s.t) / 2, a: (s.v / 100) * 0.2998 * s.t }),
  r: [
    ['d', 'Défaut à', 'm', 1],
    ['a', 'Aller et retour', 'm', 1]
  ],
  g: ['t', 'd', {}],
  sc: (s, r) => {
    const x = 74 + Math.min(1, r.d / 66) * 262;
    return `${flR(12, 62, 56, 78, 8, '#ffcf1a')}${flR(18, 70, 44, 28, 4, '#cfe8d2')}${flT(40, 89, tpFr(r.d, 1), 14)}${flT(40, 126, 'testeur', 11)}${flL(`M68 100H${x}`, '#4aa8ff', 10)}${flL(`M${x + 14} 100H346`, '#2b3a70', 10)}${flP(`M${x} 90l6 5l-6 5l6 5l-6 5`, 'none', 'stroke="#ff6b5e" stroke-width="3"')}${tpOnde(80, 74, 60, 14, z => Math.exp(-((z - 0.5) ** 2) * 60), TPC.v, 3)}${tpT(110, 52, 'part', 11, TPC.v)}${tpOnde(Math.max(86, x - 70), 134, 60, 14, z => Math.exp(-((z - 0.5) ** 2) * 60), TPC.g, 3)}${tpT(Math.max(116, x - 40), 156, 'revient', 11, TPC.g)}${tpT(x, 80, tpFr(r.d, 1) + ' m', 15, TPC.r)}${tpT(180, 192, `${s.t} ns, à ${s.v} % de la vitesse de la lumière`, 12, TPC.d)}`;
  },
  m: [
    [
      'Câble à 69 %, écho après 200 ns. Où est la coupure ?',
      s => s.t === 200 && s.v === 69,
      'Règle les deux valeurs et lis.',
      '20,7 m. Tu ouvres la boîte la plus proche de 21 m, pas les six autres.'
    ],
    [
      'Le câble mesure 62 m et il est sain. Quel écho dois-tu voir, à 69 % ?',
      (s, r) => s.v === 69 && Math.abs(r.d - 62) < 1,
      '69 %, puis allonge le temps.',
      '600 ns : l’impulsion rebondit sur le bout du câble. Pas d’écho avant : aucun défaut en route.'
    ],
    [
      'Un câble de 30 m tout juste mesuré renvoie son écho en 300 ns. Règle la vitesse pour que le testeur dise vrai.',
      (s, r) => s.t === 300 && Math.abs(r.d - 30) < 0.3,
      '300 ns, puis ajuste la vitesse jusqu’à 30 m.',
      '67 %. C’est l’étalonnage : on règle l’appareil sur une longueur connue avant de chercher un défaut.'
    ]
  ],
  l: [
    'Distance = vitesse × temps ÷ 2',
    'On divise par deux parce que l’impulsion fait l’aller et le retour. La vitesse dépend du câble : son fabricant la donne, souvent entre 60 et 80 % de celle de la lumière.',
    'Écho avant la fin prévue : coupure ou court-circuit à cet endroit. Mesure des deux extrémités : si la somme fait la longueur du câble, il n’y a qu’un seul défaut.'
  ],
  a: () => {
    const t = pick([120, 240, 360]);
    return [
      num(
        `Vitesse dans le câble : 0,2 m par ns. Écho après ${t} ns. Distance, en mètres ?`,
        (0.2 * t) / 2,
        'm',
        0.03,
        `0,2 × ${t} ÷ 2 = ${tpFr(0.1 * t)} m.`
      ),
      num(
        'Câble de 48 m. Depuis un bout, défaut à 31 m. Que doit-on lire de l’autre bout, en mètres ?',
        17,
        'm',
        0.03,
        '48 − 31 = 17 m.'
      ),
      q(
        'Depuis A : 12 m. Depuis B : 20 m. Le câble fait 45 m. Conclusion ?',
        ['Il y a deux défauts', 'Le testeur est faux', 'Le câble est bon', 'Le défaut est au milieu'],
        '12 + 20 = 32, il manque 13 m : le câble est touché à deux endroits.'
      )
    ];
  }
});
tp('vdi5', {
  t: 'Un bus KNX sans mauvaise surprise',
  h: [
    'Une ligne KNX compte 40 participants à 10 mA et une alimentation de 320 mA. Que se passe-t-il ?',
    'Elle est surchargée : des appareils disparaîtront au hasard',
    'Rien, le bus s’adapte',
    'Le disjoncteur saute'
  ],
  v: {
    A: ['Alimentation', 'mA', [160, 320, 640], 0],
    n: ['Participants', '', [8, 16, 32, 48, 64], 3],
    d: ['Le plus loin de l’alimentation', 'm', [100, 200, 350, 450], 3]
  },
  f: s => {
    const I = s.n * 10;
    return {
      I,
      p: (I / s.A) * 100,
      ok: I <= s.A && s.d <= 350 ? 1 : 0,
      z: I > s.A ? 'surchargé' : s.d > 350 ? 'trop loin' : 'stable'
    };
  },
  r: [
    ['I', 'Courant demandé', 'mA', 0, (s, r) => (r.I > s.A ? 'ko' : 'ok')],
    ['z', 'Le bus est', '', 0, (s, r) => (r.ok ? 'ok' : 'ko')]
  ],
  g: ['n', 'I', { lim: null }],
  sc: (s, r) => {
    const N = Math.min(s.n, 32);
    return `${tpBoite(12, 60, 74, 54, s.A + ' mA', { f: '#1f7a4a', s: '#5fd99a', z: 14 })}${flL('M86 87H342', r.ok ? '#5fd07a' : TPC.r, 7)}${Array.from(
      { length: N },
      (_, i) => {
        const x = 100 + (i % 16) * 15.4,
          h = i < 16;
        return `${flL(`M${x} 87V${h ? 62 : 112}`, '#5fd07a', 2)}${flR(x - 5, h ? 48 : 112, 11, 14, 2, i * 10 < s.A ? '#dfe7ff' : TPC.r)}`;
      }
    ).join(
      ''
    )}${s.n > 32 ? tpT(342, 38, `+ ${s.n - 32}`, 13, TPC.v, 'end') : ''}${flL('M86 146H342', TPC.d, 2)}${flL('M86 140V152M342 140V152', TPC.d, 2)}${tpT(214, 164, s.d + ' m', 14, s.d > 350 ? TPC.r : TPC.t)}${tpT(180, 194, r.z, 18, r.ok ? TPC.g : TPC.r)}`;
  },
  m: [
    [
      '32 participants, tous à moins de 350 m : la plus petite alimentation qui tient ?',
      (s, r, M) => s.n === 32 && r.ok === 1 && M.min('A', q => q.ok === 1),
      '32 participants, 350 m ou moins, puis l’alimentation.',
      '320 mA, sans aucune réserve. En vrai, on prend 640 pour pouvoir ajouter.'
    ],
    [
      'Avec 640 mA, combien de participants au plus sur ce segment ?',
      (s, r, M) => s.A === 640 && r.ok === 1 && M.max('n', q => q.ok === 1),
      '640 mA, distance correcte, puis monte.',
      '64 participants. Au-delà, on ajoute un coupleur et une deuxième alimentation.'
    ],
    [
      'Avec 640 mA et 48 participants, quelle distance au plus depuis l’alimentation ?',
      (s, r, M) => s.A === 640 && s.n === 48 && M.max('d', q => q.ok === 1),
      '640 mA, 48, puis éloigne.',
      '350 m. Et 700 m entre deux participants, 1 000 m de câble en tout.'
    ]
  ],
  l: [
    '64 participants, 350 m, 1 000 m',
    'Chaque participant tire environ 10 mA sur le bus. Trop de monde ou trop loin : la tension tombe sous 21 V et les appareils se perdent. Le bus accepte ligne, étoile ou arbre, jamais une boucle fermée.',
    'Bus capricieux : mesure la tension continue au participant le plus éloigné. En dessous de 21 V, compte les participants avant de soupçonner la programmation.'
  ],
  a: () => {
    const n = pick([14, 25, 37]);
    return [
      num(
        `${n} participants à 10 mA. Courant demandé, en mA ?`,
        n * 10,
        'mA',
        0.02,
        `${n} × 10 = ${n * 10} mA : ${n * 10 <= 160 ? 'une 160 mA suffit' : n * 10 <= 320 ? 'il faut une 320 mA' : 'il faut une 640 mA'}.`
      ),
      q(
        'Quelle forme est interdite pour un bus KNX ?',
        ['La boucle fermée', 'L’étoile', 'L’arbre', 'La ligne'],
        'En boucle, le message tourne et se mélange à lui-même.'
      ),
      q(
        'Entre quoi et quoi circule le télégramme quand on appuie sur un poussoir KNX ?',
        [
          'Du poussoir vers tous, et l’actionneur concerné réagit',
          'Du poussoir vers l’alimentation',
          'Du tableau vers le poussoir',
          'Du 230 V vers la lampe'
        ],
        'Tout le monde entend. Seuls ceux qui partagent l’adresse de groupe obéissent.'
      )
    ];
  }
});
