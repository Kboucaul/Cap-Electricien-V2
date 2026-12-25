/** Cours animés : logement, pièces, tableau, moteurs, industrie, réseaux, GTB (voir 58_anim_moteur.js) */

anim({
  id: 'volumes',
  m: 'logement',
  t: 'Les volumes de la salle de bains',
  s: 'Où l’eau peut aller, l’électricité recule.',
  h: "La salle de bain (salle d'eau)",
  p: { v: 0, a: 0 },
  et: [
    {
      x: '*Volume 0* : l’intérieur de la baignoire. L’appareil peut être sous l’eau. Seule la très basse tension de 12 volts y est permise.',
      p: { v: 0 }
    },
    {
      x: '*Volume 1* : juste au-dessus, jusqu’à 2,25 mètres. Le jet de la douche peut l’atteindre.',
      p: { v: 1 }
    },
    {
      x: '*Volume 2* : une bande de 60 centimètres autour. À peine moins qu’un bras tendu. Un luminaire de classe 2 protégé contre l’eau y est accepté.',
      p: { v: 2 }
    },
    {
      x: 'Au-delà, on est *hors volumes*. Là, et seulement là, on peut poser une prise ordinaire, protégée par un 30 milliampères.',
      p: { v: 3, a: 1 }
    },
    {
      x: 'L’idée à garder : plus on est près de l’eau, plus la peau conduit, et moins on a droit à la tension.',
      p: { v: 3, a: 1 }
    }
  ],
  d(K, p) {
    const v = p.v,
      a = i => aClamp(v - i + 1);
    K.box(20, 30, 320, 206, { f: '#24336a', r: 6 });
    K.box(20, 232, 320, 14, { f: '#5a6a96', r: 0 });
    K.al(a(1) * 0.8, () => K.box(36, 52, 124, 130, { f: '#f39a4a', r: 0 }));
    K.al(a(2) * 0.8, () => K.box(160, 52, 66, 180, { f: '#e6c83a', r: 0 }));
    K.al(a(3) * 0.55, () => K.box(226, 32, 112, 200, { f: '#3fae6a', r: 0 }));
    K.box(30, 176, 136, 58, { f: '#f4f6fc', r: 14 });
    K.box(38, 182, 120, 40, { f: '#4fb0ff', r: 10 });
    for (let i = 0; i < 5; i++) K.rond(54 + i * 22, 182 + Math.sin(K.t * 3 + i) * 2, 6, { f: '#bfe4ff' });
    K.line(
      [
        [48, 176],
        [48, 80],
        [76, 80]
      ],
      '#c9d4ee',
      5
    );
    for (let i = 0; i < 9; i++)
      K.rond(76 + (i % 3) * 7 - 3, 88 + ((K.t * 70 + i * 23) % 86), 2, { f: '#bfe4ff' });
    K.perso(104, 214, { s: 1.12, c: '#7cc6ff' });
    K.box(84, 188, 50, 32, { f: '#4fb0ffcc', r: 8 });
    const T = [
      ['0', 'IPX7, 12 V', 98, 202],
      ['1', '2,25 m', 98, 66],
      ['2', '60 cm', 193, 128],
      ['hors', 'prise autorisée', 282, 60]
    ];
    T.forEach(([n, s, x, y], i) =>
      K.al(
        a(i) * (Math.round(v) === i || v > 2.5 ? 1 : 0.55),
        () => (
          K.txt(i < 3 ? 'Volume ' + n : 'Hors volumes', x, y, { s: 14.5, b: '#14204a' }),
          K.txt(s, x, y + 17, { s: 12, c: aC.or, b: '#14204a' })
        )
      )
    );
    K.al(a(2), () => (K.fl(162, 218, 224, 218, '#fff', 3), K.fl(224, 218, 162, 218, '#fff', 3)));
    K.al(p.a, () => (K.prise(290, 176, 17), K.oui(318, 154, 0.8), K.lampe(193, 88, 0.8, 11)));
    K.line(
      [
        [36, 52],
        [226, 52]
      ],
      '#fff',
      2,
      { d: [5, 5] }
    );
  }
});

anim({
  id: 'circuits',
  m: 'logement',
  t: 'Répartir les circuits',
  s: 'Pourquoi tout ne va pas sur la même ligne.',
  h: 'Les circuits obligatoires (logement)',
  p: { c: 0, b: 0 },
  et: [
    {
      x: 'Mettre toute la maison sur un seul disjoncteur ? À la première panne, plus rien. Et le fil serait vite surchargé.',
      p: { c: 0, b: 1 }
    },
    {
      x: 'On sépare donc par usage. L’*éclairage* : 8 points au plus par circuit, en 1,5 millimètre carré.',
      p: { c: 1, b: 0 }
    },
    { x: 'Les *prises* : 12 au plus par circuit, en 2,5 millimètres carrés sous 20 ampères.', p: { c: 2 } },
    {
      x: 'Les gros appareils ont chacun leur *circuit spécialisé* : plaque, four, lave-linge, lave-vaisselle, chauffe-eau.',
      p: { c: 3 }
    },
    {
      x: 'Résultat : un défaut n’éteint qu’un petit morceau de la maison, et chaque fil est protégé selon ce qu’il alimente.',
      p: { c: 3 }
    }
  ],
  d(K, p, k) {
    const c = Math.round(p.c),
      x = K.x,
      bad = p.b > 0.5;
    K.box(150, 74, 196, 160, { f: '#24336a', c: '#c9d4ee', r: 4, lw: 4 });
    x.fillStyle = '#c0503a';
    x.beginPath();
    x.moveTo(138, 76);
    x.lineTo(248, 26);
    x.lineTo(358, 76);
    x.fill();
    K.line(
      [
        [150, 154],
        [346, 154]
      ],
      '#c9d4ee',
      3
    );
    K.line(
      [
        [248, 76],
        [248, 234]
      ],
      '#c9d4ee',
      3
    );
    const dead = bad && Math.sin(K.t * 2) < 0.2,
      L = !dead && (bad || c >= 1),
      P = !dead && (bad || c >= 2),
      S0 = !dead && (bad || c >= 3);
    [
      [198, 96],
      [298, 96],
      [198, 174],
      [298, 174]
    ].forEach(([a, b]) => K.lampe(a, b, L ? 1 : 0, 9));
    [
      [166, 140],
      [232, 140],
      [264, 140],
      [166, 220],
      [232, 220]
    ].forEach(([a, b]) => (K.prise(a, b, 9), P && K.lueur(a, b, 16, '#4fb0ff', 0.7)));
    K.box(278, 196, 26, 34, { f: S0 ? '#ffb48a' : '#8a9ac2', r: 3 });
    K.box(312, 196, 26, 34, { f: S0 ? '#ffb48a' : '#8a9ac2', r: 3 });
    K.rond(325, 214, 8, { f: '#3a4a80' });
    K.line(
      [
        [284, 206],
        [298, 206]
      ],
      '#3a4a80',
      4
    );
    K.box(16, 56, 104, 184, { f: '#dfe4ee', r: 8 });
    if (bad) {
      K.mod(68, 146, dead ? 0 : 1, '32 A ?', { w: 46, h: 84, s: 11 });
      K.txt(dead ? 'tout est coupé' : 'un seul circuit', 68, 214, { s: 12, c: '#14204a' });
      K.non(68, 78);
    } else {
      [
        ['16 A', 'éclairage', aC.or, 1],
        ['20 A', 'prises', '#4fb0ff', 2],
        ['20 A', 'four', '#ff9a6a', 3],
        ['32 A', 'plaque', '#ff9a6a', 3]
      ].forEach(([s, n, q, i], j) =>
        K.al(c >= i ? 1 : 0.25, () => {
          const X = 42 + (j % 2) * 50,
            Y = 98 + Math.floor(j / 2) * 82;
          K.mod(X, Y, 1, s, { w: 36, h: 62, s: 10, c: q });
          K.txt(n, X, Y + 40, { s: 11, c: '#14204a' });
        })
      );
    }
    if (c >= 1)
      K.bul(['', '8 points au plus', '12 prises au plus', 'un appareil, un circuit'][c], 248, 254, {
        f: [0, aC.or, '#4fb0ff', '#ff9a6a'][c]
      });
  }
});

anim({
  id: 'hauteurs',
  m: 'pieces',
  t: 'Équiper une pièce',
  s: 'Combien, et à quelle hauteur ?',
  h: 'Minimum de prises par pièce (logement neuf)',
  p: { e: 0 },
  et: [
    {
      x: 'Une chambre : au moins *3 prises*, une prise de communication, et un point lumineux commandé dès l’entrée.',
      p: { e: 0 }
    },
    {
      x: 'Les prises sont à *5 centimètres* du sol au moins, pour être à l’abri de l’eau de lavage.',
      p: { e: 1 }
    },
    {
      x: 'Les commandes sont entre *0,90 et 1,30 mètre*. Tout le monde peut les atteindre, même assis dans un fauteuil roulant.',
      p: { e: 2 }
    },
    {
      x: 'Pour un séjour, on compte une prise par tranche de *4 mètres carrés*, avec un minimum de 5.',
      p: { e: 3 }
    },
    {
      x: 'Ce sont des *minimums*. Pense aux usages : lit, bureau, télévision, aspirateur. Personne ne s’est jamais plaint d’avoir trop de prises.',
      p: { e: 3 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.box(24, 26, 312, 208, { f: '#2c3d7a', r: 4 });
    K.box(24, 230, 312, 16, { f: '#7a5a3a', r: 0 });
    K.box(40, 90, 50, 142, { f: '#c58a4a', r: 3 });
    K.rond(82, 164, 4, { f: '#ffe27a' });
    K.line(
      [
        [190, 26],
        [190, 44]
      ],
      '#c9d4ee',
      3
    );
    K.lampe(190, 56, 1, 12);
    K.box(190, 186, 112, 34, { f: '#8a5ac2', r: 6 });
    K.box(186, 170, 10, 60, { f: '#6a4a3a', r: 3 });
    K.box(200, 176, 30, 14, { f: '#f4f6fc', r: 5 });
    [
      [166, 216],
      [314, 216],
      [128, 216]
    ].forEach(([x, y]) => (K.prise(x, y, 9), e === 0 && K.lueur(x, y, 22, '#ffd23d', 0.8)));
    K.box(316, 188, 16, 14, { f: '#f4f6fc', c: '#6fe39a', r: 3 });
    K.box(100, 142, 14, 20, { f: '#f4f6fc', r: 3 });
    if (e === 0) (K.bul('3 prises', 226, 130), K.bul('RJ45', 306, 166, { f: aC.ok, s: 11 }));
    if (e === 1)
      (K.line(
        [
          [120, 230],
          [345, 230]
        ],
        '#fff',
        1.5
      ),
        K.fl(146, 190, 146, 212, aC.or, 3),
        K.fl(146, 248, 146, 231, aC.or, 3),
        K.bul('5 cm au moins', 200, 150));
    if (e === 2) {
      K.al(0.35, () => K.box(24, 122, 312, 52, { f: '#ffd23d', r: 0 }));
      K.txt('1,30 m', 318, 112, { s: 13, c: aC.or });
      K.txt('0,90 m', 318, 184, { s: 13, c: aC.or });
      K.line(
        [
          [107, 152],
          [107, 152]
        ],
        '#ffd23d',
        8
      );
      K.perso(146, 232, { s: 1.25, va: [112, 152] });
    }
    if (e === 3) {
      const x = K.x;
      K.box(60, 46, 240, 160, { f: '#101a3a', c: '#fff', r: 4 });
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 1; j++)
          K.box(66 + i * 46, 52, 42, 148, { f: i % 2 ? '#3a4d92' : '#4a62b4', r: 3 });
      for (let i = 0; i < 5; i++) {
        K.txt('4 m²', 87 + i * 46, 100, { s: 13 });
        K.prise(87 + i * 46, 150, 12);
      }
      K.bul('20 m² → 5 prises', 180, 224);
      x.fillStyle = '#fff';
    }
  }
});

anim({
  id: 'tableau',
  m: 'tableau',
  t: 'Le chemin du courant dans le tableau',
  s: 'Du compteur jusqu’à la prise.',
  h: 'Du branchement aux circuits : la carte du tableau',
  p: { e: 0 },
  et: [
    {
      x: 'Le courant arrive par le compteur, puis par le *disjoncteur de branchement*. Il coupe tout, et limite la puissance de l’abonnement.',
      p: { e: 1 }
    },
    {
      x: 'Ensuite, les *interrupteurs différentiels* 30 milliampères. Chacun protège les personnes sur sa rangée.',
      p: { e: 2 }
    },
    {
      x: 'Puis un *disjoncteur* par circuit. Lui protège le fil, contre la surcharge et le court-circuit.',
      p: { e: 3 }
    },
    {
      x: 'Enfin, chaque circuit part vers sa pièce. Un défaut dans la chambre ? Un seul disjoncteur tombe, le reste continue.',
      p: { e: 4 }
    },
    {
      x: 'Du plus général au plus particulier : c’est aussi dans cet ordre qu’on cherche une panne.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = p.e,
      a = i => aClamp(e - i + 1, 0.18, 1),
      Y = (i, j) => (i ? 198 : 74) - 34 + j * 34,
      hs = (i, j) => !i && j === 1 && e > 3.5; // le lave-linge a sauté
    // les fils d'abord, les appareils par-dessus
    K.fil(
      [
        [52, 134],
        [130, 134]
      ],
      aC.L
    );
    [74, 198].forEach((y, i) => {
      K.fil(
        [
          [130, 134],
          [130, y],
          [208, y]
        ],
        aC.L
      );
      [0, 1, 2].forEach(j => {
        K.fil(
          [
            [208, y],
            [208, Y(i, j)],
            [224, Y(i, j)]
          ],
          aC.L,
          4
        );
        K.al(a(4), () =>
          K.fil(
            [
              [258, Y(i, j)],
              [284, Y(i, j)]
            ],
            hs(i, j) ? '#6b5a4a' : aC.L,
            4
          )
        );
      });
    });
    if (e > 0.6)
      K.arbre(
        [[52, 134], e > 1.6 ? [130, 134] : [92, 134]],
        e > 1.6
          ? [74, 198].map((y, i) => [
              [[130, 134], [130, y], e > 2.6 ? [208, y] : [168, y]],
              e > 2.6
                ? [0, 1, 2].map(
                    j =>
                      !hs(i, j) && [
                        [
                          [208, y],
                          [208, Y(i, j)],
                          [e > 3.4 ? 286 : 240, Y(i, j)]
                        ]
                      ]
                  )
                : []
            ])
          : [],
        1
      );
    K.box(8, 104, 44, 60, { f: '#8fd06a', c: '#fff', r: 6 });
    K.box(14, 112, 32, 16, { f: '#dfe9c9', r: 3 });
    K.txt('kWh', 30, 146, { s: 11, c: '#14204a' });
    const cache = (x, y, w, h) => K.box(x - w / 2, y - h / 2, w, h, { f: '#111b3d', r: 5 });
    cache(92, 134, 40, 76);
    K.al(a(1), () => K.mod(92, 134, 1, '45 A', { w: 40, h: 76, s: 11 }));
    K.al(a(1), () => K.txt('général', 92, 186, { s: 12 }));
    [74, 198].forEach((y, i) => {
      cache(168, y, 42, 68);
      K.al(a(2), () => {
        K.mod(168, y, 1, '30 mA', { w: 42, h: 68, s: 10, c: aC.or });
        K.txt(i ? 'type AC' : 'type A', 168, y + 44, { s: 11, c: aC.or });
      });
      [0, 1, 2].forEach(j => {
        const q = Y(i, j),
          pan = hs(i, j);
        cache(241, q, 38, 26);
        K.al(a(3), () => {
          K.box(222, q - 13, 38, 26, { f: pan ? '#ffb0a3' : '#eef2fb', c: '#aab7d6', r: 5 });
          K.txt(
            [
              ['32 A', '20 A', '20 A'],
              ['16 A', '20 A', '16 A']
            ][i][j],
            241,
            q,
            { s: 11.5, c: '#14204a' }
          );
        });
        K.al(a(4), () => {
          K.txt(
            [
              ['plaque', 'lave-linge', 'four'],
              ['lumières', 'prises', 'volets']
            ][i][j],
            290,
            q,
            { s: 13, a: 'left', c: pan ? aC.ko : '#fff' }
          );
          if (pan) K.non(348, q - 14, 0.6);
        });
      });
    });
  }
});

anim({
  id: 'neutre',
  m: 'tableau',
  t: 'Le neutre croisé',
  s: 'Ça déclenche, et pourtant rien n’est cassé.',
  p: { x: 0, o: 0 },
  et: [
    {
      x: 'Chaque différentiel compare *sa* phase et *son* neutre. Il faut que les deux passent par le même appareil.',
      p: { x: 0 }
    },
    {
      x: 'Ici, un neutre a été raccordé sur la mauvaise rangée. Tout semble normal : aucun courant ne circule encore.',
      p: { x: 1, o: 0 }
    },
    {
      x: 'On allume la lampe. Le courant part par le premier différentiel et revient par le second. Chacun croit à une *fuite*…',
      p: { x: 1, o: 1 }
    },
    {
      x: '…et les deux déclenchent. On cherche un défaut d’isolement pendant des heures, alors qu’il suffit de remettre le neutre à sa place.',
      p: { x: 1, o: 2 }
    },
    {
      x: 'Astuce : raccorde toujours la phase et le neutre d’un circuit *en même temps*, sur le même disjoncteur.',
      p: { x: 0, o: 1 }
    }
  ],
  d(K, p) {
    const bad = p.x > 0.5,
      e = Math.round(p.o),
      run = e === 1,
      off = bad && e === 2;
    [92, 218].forEach((x, i) => {
      K.mod(x, 72, off ? 0 : 1, '30 mA', { w: 78, h: 76, s: 13, c: off ? aC.ko : '#aab7d6' });
      K.txt('rangée ' + (i + 1), i ? 292 : 32, 126, { s: 13 });
      K.fil(
        [
          [x - 22, 4],
          [x - 22, 34]
        ],
        aC.L,
        5
      );
      K.fil(
        [
          [x + 22, 4],
          [x + 22, 34]
        ],
        aC.N,
        5
      );
    });
    const Ph = [
        [70, 110],
        [70, 172],
        [132, 172],
        [132, 196]
      ],
      Nn = bad
        ? [
            [172, 196],
            [172, 156],
            [240, 156],
            [240, 110]
          ]
        : [
            [172, 196],
            [172, 146],
            [114, 146],
            [114, 110]
          ];
    K.fil(Ph, aC.L);
    K.fil(Nn, bad ? '#ff6a9a' : aC.N);
    K.lampe(152, 208, run ? 1 : 0, 21);
    if (run) (K.flow([[70, 4], ...Ph], 1.1), K.flow([...Nn, [bad ? 240 : 114, 4]], 1.1));
    if (bad && e >= 1)
      (K.bul('part, ne revient pas', 72, 252, { f: aC.ko, c: '#fff', s: 12 }),
        K.bul('revient sans être parti', 262, 252, { f: aC.ko, c: '#fff', s: 12 }));
    if (off)
      (K.bul('clac !', 92, 24, { f: aC.ko, c: '#fff' }), K.bul('clac !', 218, 24, { f: aC.ko, c: '#fff' }));
    if (!bad) K.oui(316, 72, 1.4);
    else K.txt(e === 0 ? 'neutre mal raccordé' : '', 286, 186, { s: 13, c: '#ff9ab8' });
  }
});

anim({
  id: 'parafoudre',
  m: 'tableau',
  t: 'Le parafoudre',
  s: 'Dévier la surtension avant qu’elle n’entre.',
  p: { e: 0, l: 0 },
  et: [
    {
      x: 'La foudre tombe à des centaines de mètres. Une vague de plusieurs milliers de volts arrive par les fils.',
      p: { e: 1 }
    },
    {
      x: 'Sans protection, elle traverse les appareils. Box, télévision, chaudière : l’électronique ne survit pas.',
      p: { e: 2 }
    },
    {
      x: 'Le *parafoudre* attend, comme une porte fermée. Dès que la tension devient folle, il s’ouvre vers la terre et la vague s’y jette.',
      p: { e: 3 }
    },
    {
      x: 'Il faut des fils très *courts* : moins de 50 centimètres au total. Chaque mètre de trop laisse passer environ mille volts.',
      p: { e: 3, l: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      f = K.t % 1.7,
      on = f < 0.75;
    K.box(0, 222, 360, 60, { f: '#5a4028', r: 0 });
    K.rond(60, 34, 24, { f: '#5a6a96' });
    K.rond(88, 28, 28, { f: '#6a7aa8' });
    K.rond(116, 38, 22, { f: '#5a6a96' });
    if (on) (K.arc(90, 52, 74, 108, '#fff6b0', 5), K.lueur(82, 80, 90, '#cfe4ff', 0.8));
    K.fil(
      [
        [20, 110],
        [160, 110]
      ],
      aC.L,
      7
    );
    K.fil(
      [
        [160, 110],
        [262, 110]
      ],
      aC.L,
      7
    );
    const w = aClamp(f / 0.75),
      vx = 74 + w * (e >= 3 ? 86 : 176);
    if (on) {
      const x = K.x;
      x.save();
      x.fillStyle = '#ff5a4a';
      x.shadowColor = '#ff8a5a';
      x.shadowBlur = 16;
      x.beginPath();
      x.moveTo(vx - 26, 110);
      x.quadraticCurveTo(vx, 60, vx + 26, 110);
      x.fill();
      x.restore();
    }
    K.box(262, 78, 78, 62, { f: '#20263a', c: '#8a9ac2', r: 8 });
    const ko = e === 2;
    K.box(268, 84, 66, 42, { f: ko ? '#3a1a1a' : on && e < 3 ? '#ff9a8a' : '#4fb0ff', r: 4 });
    if (ko)
      (K.non(301, 104, 1.2),
        [0, 1, 2].forEach(i => K.rond(286 + i * 14, 70 - ((K.t * 24 + i * 16) % 40), 8, { f: '#9aa0b060' })));
    else K.txt(':)', 301, 104, { s: 20 });
    if (e >= 3) {
      const L = p.l * 34;
      K.fil(
        [
          [160, 110],
          [160, 126 + L]
        ],
        aC.L,
        6
      );
      K.mod(160, 158 + L * 0.6, 1, 'foudre', { w: 40, h: 58 - L * 0.4, s: 9, c: aC.ok });
      K.fil(
        [
          [160, 188],
          [160, 232]
        ],
        aC.T,
        7
      );
      K.terre(160, 240);
      if (on && w > 0.6)
        (K.flow(
          [
            [160, 110],
            [160, 240]
          ],
          5,
          { c: '#ff9a7a', r: 5, gap: 14 }
        ),
          K.lueur(160, 210, 60, '#ff7a4a', 0.8));
      if (p.l > 0.5)
        (K.fl(196, 112, 196, 236, aC.or, 3),
          K.fl(196, 236, 196, 112, aC.or, 3),
          K.bul('moins de 50 cm', 262, 186));
    }
    if (e === 1) K.bul('des milliers de volts', 210, 166, { f: aC.ko, c: '#fff' });
  }
});

anim({
  id: 'journuit',
  m: 'tableau',
  t: 'Le contacteur jour-nuit',
  s: 'L’eau chaude quand le courant est moins cher.',
  h: 'Les autres modules du tableau',
  p: { n: 0, m: 0 },
  et: [
    {
      x: 'Le jour, le kilowattheure est plus cher. Le contacteur est *ouvert* : le ballon attend, l’eau reste chaude grâce à l’isolant.',
      p: { n: 0 }
    },
    {
      x: 'La nuit, le compteur ferme un petit contact. Il alimente la *bobine*, et le contacteur colle : clac.',
      p: { n: 1 }
    },
    {
      x: 'La puissance passe : 2 000 watts chauffent l’eau pendant quelques heures. Le compteur donne l’ordre, le contacteur fait le travail.',
      p: { n: 1 }
    },
    {
      x: 'Plus d’eau chaude en journée ? On met la manette sur *1* : c’est la marche forcée. On pense à la remettre sur automatique ensuite.',
      p: { n: 0, m: 1 }
    }
  ],
  d(K, p) {
    const n = p.n,
      on = n > 0.5 || p.m > 0.5,
      x = K.x;
    const g = x.createLinearGradient(0, 0, 0, 60);
    g.addColorStop(0, n > 0.5 ? '#0a1030' : '#5ab0f0');
    g.addColorStop(1, n > 0.5 ? '#182456' : '#a8d8f8');
    x.fillStyle = g;
    x.fillRect(0, 0, 360, 58);
    K.al(1 - n, () => K.rond(306, 28, 17, { f: '#ffd23d' }));
    K.al(
      n,
      () => (
        K.rond(306, 28, 15, { f: '#f0f4ff' }),
        K.rond(299, 24, 13, { f: '#101a44' }),
        [40, 90, 150, 210, 250].forEach((a, i) => K.rond(a, 14 + ((i * 13) % 32), 1.7, { f: '#fff' }))
      )
    );
    K.box(16, 86, 70, 92, { f: '#8fd06a', c: '#fff' });
    K.box(22, 94, 58, 26, { f: '#dfe9c9', r: 4 });
    K.txt(n > 0.5 ? 'HC' : 'HP', 51, 107, { s: 17, c: '#14204a' });
    K.inter(51, 150, 1 - n, aC.R, { l: 32 });
    K.fil(
      [
        [86, 150],
        [146, 150]
      ],
      aC.R,
      4
    );
    if (n > 0.5)
      K.flow(
        [
          [34, 150],
          [146, 150]
        ],
        0.8,
        { c: '#c79bff' }
      );
    K.box(146, 82, 72, 104, { f: '#eef2fb', c: on ? aC.or : '#aab7d6', r: 8, lw: 4 });
    K.lueur(168, 150, 40, '#ffb52e', n);
    K.box(154, 136, 32, 28, { f: n > 0.5 ? '#ffb52e' : '#8a9ac2', r: 5 });
    K.txt('A1', 170, 150, { s: 11, c: '#14204a' });
    K.box(192, 120, 18, 52, { f: '#c3cde4', r: 5 });
    K.box(194, p.m > 0.5 ? 122 : 138, 14, 14, { f: '#e0382f', r: 3 });
    ['1', 'A', '0'].forEach((s, i) => K.txt(s, 226, 129 + i * 17, { s: 12 }));
    K.fil(
      [
        [130, 68],
        [168, 68],
        [168, 96]
      ],
      aC.L
    );
    K.line(
      [
        [168, 124],
        [168 - (on ? 0 : 12), 98]
      ],
      '#14204a',
      5
    );
    K.fil(
      [
        [168, 124],
        [168, 126],
        [240, 200],
        [262, 200]
      ].slice(2),
      aC.L
    );
    K.fil(
      [
        [182, 186],
        [182, 200],
        [262, 200]
      ],
      on ? aC.L : '#6b5a4a'
    );
    if (on)
      K.flow(
        [
          [130, 68],
          [168, 68],
          [168, 124],
          [182, 186],
          [182, 200],
          [270, 200]
        ],
        1.6
      );
    K.box(262, 92, 74, 138, { f: '#f4f6fc', c: '#aab7d6', r: 22 });
    K.box(272, 104, 54, 114, { f: on ? '#ff8a5a' : '#7cb8e8', r: 14 });
    K.res(299, 200, '', { w: 34, h: 10, k: on ? 0.9 : 0 });
    for (let i = 0; i < 5 && on; i++)
      K.rond(284 + i * 8, 196 - ((K.t * 34 + i * 17) % 80), 3, { f: '#ffe0c8' });
    K.txt(on ? 'ça chauffe' : 'en attente', 299, 246, { s: 14 });
    K.txt(p.m > 0.5 ? 'marche forcée' : n > 0.5 ? 'heures creuses' : 'heures pleines', 100, 28, {
      s: 19,
      b: '#101a3a'
    });
  }
});

anim({
  id: 'champ',
  m: 'moteurs',
  t: 'Pourquoi un moteur tourne',
  s: 'Un champ qui tourne, un rotor qui court après.',
  p: { n: 1, r: 0, g: 0, s: 1 },
  et: [
    {
      x: 'Une bobine parcourue par le courant devient un aimant. On en place trois autour du moteur, une par phase.',
      p: { n: 1, r: 0 }
    },
    {
      x: 'Comme les trois phases arrivent l’une après l’autre, l’aimant le plus fort se déplace : on obtient un *champ tournant*.',
      p: { n: 3, r: 0 }
    },
    {
      x: 'Au centre, le *rotor* essaie de suivre ce champ. Il tourne presque aussi vite, mais jamais tout à fait : c’est le *glissement*.',
      p: { n: 3, r: 1, g: 1 }
    },
    {
      x: 'Pour changer de sens, on échange *deux phases*. Le champ tourne dans l’autre sens, et le moteur suit.',
      p: { n: 3, r: 1, s: -1 }
    }
  ],
  d(K, p) {
    const s = p.s > 0 ? 1 : -1;
    K.a = (K.a || 0) + K.dt * 2 * s;
    K.b = (K.b || 0) + K.dt * 1.82 * s * p.r;
    const a = K.t < 2 && !K.a ? 1 : K.a,
      cx = 140,
      cy = 138;
    K.rond(cx, cy, 112, { f: '#33406e', c: '#8a9ac2', lw: 5 });
    K.rond(cx, cy, 64, { f: '#101a3a' });
    const C = [aC.L, '#ffffff', '#9aa6c8'];
    for (let i = 0; i < 3; i++)
      [0, 1].forEach(j => {
        const t = i * 2.0944 + j * 3.1416,
          v = i === 0 || p.n > 1.5 ? Math.cos(a - i * 2.0944) * (j ? -1 : 1) : 0,
          X = cx + Math.cos(t) * 88,
          Y = cy - Math.sin(t) * 88;
        if (v > 0) K.lueur(X, Y, 46, '#ff7a4a', v);
        K.rond(X, Y, 18, { f: '#1c2a56', c: C[i], lw: 5 });
        K.txt(v > 0.25 ? 'N' : v < -0.25 ? 'S' : '', X, Y, { s: 15, c: v > 0 ? '#ff9a7a' : '#7cc6ff' });
      });
    if (p.n > 1.5) K.fl(cx, cy, cx + Math.cos(a) * 60, cy - Math.sin(a) * 60, aC.or, 6);
    K.al(p.r, () => {
      const b = K.b || 0.7;
      K.rond(cx, cy, 34, { f: '#5a6a96', c: '#c9d4ee', lw: 3 });
      for (let i = 0; i < 8; i++)
        K.rond(cx + Math.cos(b + i * 0.785) * 26, cy - Math.sin(b + i * 0.785) * 26, 4, {
          f: i ? '#c98f5a' : '#ff4a3a'
        });
      K.rond(cx, cy, 8, { f: '#c9d4ee' });
    });
    K.txt('champ', 306, 74, { s: 16, c: aC.or });
    K.txt('1 500 tr/min', 306, 94, { s: 15 });
    K.al(
      p.r,
      () => (K.txt('rotor', 306, 136, { s: 16, c: '#ff8a7a' }), K.txt('1 450 tr/min', 306, 156, { s: 15 }))
    );
    K.txt(s > 0 ? 'L1  L2  L3' : 'L1  L3  L2', 306, 208, { s: 17, c: s > 0 ? '#fff' : aC.or });
    K.txt('ordre des phases', 306, 228, { s: 11.5, c: '#aebbe6' });
  }
});

anim({
  id: 'contacteur',
  m: 'moteurs',
  t: 'Contacteur et auto-maintien',
  s: 'Un doigt sur un bouton, et le moteur reste en marche.',
  h: 'La commande marche-arrêt avec auto-maintien',
  p: { m: 0, a: 0, k: 0 },
  et: [
    {
      x: 'Un gros moteur se commande avec un petit bouton. Entre les deux, le *contacteur* : une bobine qui attire trois gros contacts.',
      p: { m: 0, k: 0 }
    },
    {
      x: 'J’appuie sur *marche*. La bobine KM1 est alimentée, les contacts se ferment, le moteur démarre.',
      p: { m: 1, k: 1 }
    },
    {
      x: 'Je relâche… et il continue ! Un contact auxiliaire, le *13-14*, s’est fermé à côté du bouton. Il maintient la bobine : c’est l’auto-maintien.',
      p: { m: 0, k: 1 }
    },
    {
      x: 'J’appuie sur *arrêt*. Le chemin est coupé, la bobine lâche tout, le moteur s’arrête.',
      p: { a: 1, k: 0, m: 0 }
    },
    {
      x: 'Et après une coupure de courant ? La machine ne redémarre pas toute seule. Il faut appuyer de nouveau : c’est une vraie *sécurité*.',
      p: { a: 0, k: 0, m: 0 }
    }
  ],
  d(K, p) {
    const k = p.k > 0.5,
      on = p.a > 0.5 ? '#6b5a86' : aC.R,
      x0 = 74;
    K.txt('COMMANDE', 92, 16, { s: 13, c: aC.R });
    K.txt('PUISSANCE', 268, 16, { s: 13, c: aC.or });
    K.line(
      [
        [176, 8],
        [176, 272]
      ],
      '#ffffff25',
      2,
      { d: [6, 6] }
    );
    K.fil(
      [
        [x0, 28],
        [x0, 48]
      ],
      aC.L,
      5
    );
    // arrêt NC
    K.rond(x0, 48, 4.5, { f: '#fff' });
    K.rond(x0, 78, 4.5, { f: '#fff' });
    K.line(
      [
        [x0 + p.a * 12, 48 + p.a * 3],
        [x0 + p.a * 4, 78 - p.a * 3]
      ],
      '#fff',
      5
    );
    K.box(x0 - 48 + p.a * 7, 53, 26, 21, { f: '#e0382f', r: 6 });
    K.txt('S1', x0 - 35 + p.a * 7, 64, { s: 11 });
    K.fil(
      [
        [x0, 78],
        [x0, 106]
      ],
      on,
      5
    );
    // marche NO et 13-14
    K.rond(x0, 106, 4.5, { f: '#fff' });
    K.rond(x0, 138, 4.5, { f: '#fff' });
    K.line(
      [
        [x0, 138],
        [x0 - 14 * (1 - p.m), 108]
      ],
      '#fff',
      5
    );
    K.box(x0 - 50 + p.m * 8, 111, 26, 21, { f: '#2fae63', r: 6 });
    K.txt('S2', x0 - 37 + p.m * 8, 122, { s: 11 });
    K.fil(
      [
        [x0, 94],
        [130, 94],
        [130, 106]
      ],
      on,
      5
    );
    K.fil(
      [
        [130, 138],
        [130, 152],
        [x0, 152]
      ],
      on,
      5
    );
    K.rond(130, 106, 4.5, { f: '#fff' });
    K.rond(130, 138, 4.5, { f: '#fff' });
    K.line(
      [
        [130, 138],
        [130 - 14 * (1 - p.k), 108]
      ],
      k ? aC.or : '#fff',
      5
    );
    K.txt('13-14', 154, 122, { s: 11.5, c: k ? aC.or : '#aebbe6' });
    K.fil(
      [
        [x0, 138],
        [x0, 176]
      ],
      on,
      5
    );
    K.lueur(x0, 194, 58, '#ffb52e', p.k * 0.9);
    K.box(x0 - 27, 176, 54, 36, { f: k ? '#ffb52e' : '#4a5f9c', c: '#fff' });
    K.txt('KM1', x0, 194, { s: 15, c: k ? '#14204a' : '#fff' });
    K.fil(
      [
        [x0, 212],
        [x0, 250]
      ],
      aC.N,
      5
    );
    if (k)
      K.flow(
        p.m > 0.5
          ? [
              [x0, 28],
              [x0, 250]
            ]
          : [
              [x0, 28],
              [x0, 94],
              [130, 94],
              [130, 152],
              [x0, 152],
              [x0, 250]
            ],
        1.3,
        { c: '#7cc6ff' }
      );
    // puissance
    [228, 268, 308].forEach((x, i) => {
      const c = [aC.L, '#55608a', '#a3adc4'][i];
      K.fil(
        [
          [x, 28],
          [x, 74]
        ],
        c,
        7
      );
      const bas = [
        [x, 114],
        [x, 156],
        [268 + (x - 268) * 0.55, 174]
      ];
      K.fil(bas, c, 7);
      K.rond(x, 74, 6, { f: '#fff' });
      K.rond(x, 114, 6, { f: '#fff' });
      K.line(
        [
          [x, 114],
          [x - 17 * (1 - p.k), 77]
        ],
        '#fff',
        7
      );
      if (k) K.flow([[x, 28], ...bas], 1.7);
    });
    K.line(
      [
        [x0 + 28, 194],
        [190, 194],
        [190, 96],
        [314 - 17 * (1 - p.k), 96]
      ],
      '#ffffff55',
      2.5,
      { d: [6, 5] }
    );
    K.a = (K.a || 0) + K.dt * 8 * p.k;
    K.mot(268, 198, K.a, 36, 'M');
    K.txt(k ? 'en marche' : 'arrêté', 268, 252, { s: 16, c: k ? aC.ok : '#aebbe6' });
  }
});

anim({
  id: 'demarrage',
  m: 'moteurs',
  t: 'Le démarrage étoile-triangle',
  s: 'Calmer l’appel de courant.',
  h: 'Pourquoi un moteur tire autant au démarrage',
  p: { u: 0, e: 0 },
  et: [
    {
      x: 'Au démarrage direct, un moteur appelle *5 à 8 fois* son courant normal pendant quelques secondes. Les lumières baissent, les protections souffrent.',
      p: { u: 1, e: 0 }
    },
    {
      x: 'L’astuce : démarrer en *étoile*. Chaque enroulement reçoit moins de tension, et le courant pris au réseau est divisé par *trois*.',
      p: { u: 0.5, e: 1 }
    },
    {
      x: 'Quand le moteur a pris sa vitesse, on passe en *triangle* : il retrouve toute sa puissance.',
      p: { u: 1, e: 1 }
    },
    {
      x: 'Mais le couple aussi est divisé par trois. On ne peut donc démarrer ainsi qu’une machine *peu chargée* : ventilateur, scie, pompe à vide.',
      p: { u: 1, e: 1 }
    }
  ],
  d(K, p) {
    const X = 46,
      Y = 214,
      W = 290,
      H = 26,
      dir = u =>
        u < 0.62 ? 6.3 * (1 - 0.12 * Math.pow(u / 0.62, 2)) * (u > 0.5 ? 1 - (u - 0.5) * 6.6 : 1) : 1,
      et = u =>
        u < 0.55
          ? 2.1 * (1 - 0.1 * u) * (u > 0.44 ? 1 - (u - 0.44) * 5.4 : 1)
          : u < 0.62
            ? 2.6 - (u - 0.55) * 22
            : 1;
    K.line(
      [
        [X, 34],
        [X, Y],
        [X + W, Y]
      ],
      '#8a9ac2',
      3
    );
    K.txt('courant', X + 4, 22, { s: 13 });
    K.txt('temps', X + W - 18, Y + 16, { s: 13 });
    K.line(
      [
        [X, Y - H],
        [X + W, Y - H]
      ],
      aC.ok,
      2,
      { d: [6, 5] }
    );
    K.txt('normal', X + W - 26, Y - H - 10, { s: 12, c: aC.ok });
    K.al(p.e > 0.5 ? 0.4 : 1, () => {
      K.courbe(X, Y, W, H, u => Math.max(1, dir(u)), aC.ko, 5, p.e > 0.5 ? 1 : p.u);
      K.txt('direct : 6 fois', 150, 40, { s: 16, c: aC.ko });
    });
    K.al(p.e, () => {
      K.courbe(X, Y, W, H, u => Math.max(1, et(u)), aC.or, 6, p.u);
      K.txt('étoile', 116, 128, { s: 16, c: aC.or });
      if (p.u > 0.7) K.txt('triangle', 268, 160, { s: 16, c: aC.or });
      if (p.u > 0.7) K.bul('on bascule', 214, 118);
    });
    K.a = (K.a || 0) + K.dt * (3 + 7 * p.u);
    K.mot(312, 62, K.a, 25);
    K.txt(p.e > 0.5 ? 'divisé par 3' : 'gros appel de courant', 190, 254, {
      s: 17,
      c: p.e > 0.5 ? aC.ok : aC.ko
    });
  }
});

anim({
  id: 'capteur',
  m: 'industriel',
  t: 'Le capteur 3 fils',
  s: 'Marron, bleu, noir : le trio de l’automatisme.',
  h: 'Brancher un capteur 3 fils',
  p: { d: 0 },
  et: [
    {
      x: 'Un détecteur a trois fils. *Marron* : plus 24 volts. *Bleu* : zéro volt. *Noir* : le signal.',
      p: { d: 0 }
    },
    { x: 'Rien devant lui : le fil noir reste à zéro. L’automate lit « rien ».', p: { d: 0 } },
    {
      x: 'Une pièce métallique approche. Le capteur *PNP* envoie 24 volts sur le fil noir. L’entrée de l’automate s’allume.',
      p: { d: 1 }
    },
    {
      x: 'Pour dépanner : mesure entre *noir et bleu*. 24 volts quand il détecte ? Le capteur est bon, cherche plus loin.',
      p: { d: 1 }
    },
    {
      x: 'Inductif pour les *métaux*, capacitif pour presque tout, photoélectrique pour voir de loin.',
      p: { d: 0 }
    }
  ],
  d(K, p, k) {
    const on = p.d > 0.6;
    K.box(0, 214, 150, 16, { f: '#5a6480', r: 6 });
    for (let i = 0; i < 6; i++) K.rond(12 + i * 25, 236, 8, { f: '#8a9ac2' });
    const x = 116 - (1 - p.d) * 96;
    K.box(x - 26, 176, 44, 36, { f: '#c9d4ee', c: '#fff', r: 5 });
    K.txt('acier', x - 4, 194, { s: 12, c: '#14204a' });
    K.box(74, 92, 34, 54, { f: '#ff8a1f', r: 8 });
    K.box(78, 144, 26, 14, { f: '#20304f', r: 3 });
    [10, 19, 28].forEach((r, i) =>
      K.al(on ? 0.9 - i * 0.2 : 0.3, () => {
        K.x.strokeStyle = '#7dffcb';
        K.x.lineWidth = 3;
        K.x.beginPath();
        K.x.arc(91, 158, r + Math.sin(K.t * 6) * 1.5, 0.35, 2.8);
        K.x.stroke();
      })
    );
    K.lueur(91, 104, 22, '#ffe14a', on ? 1 : 0);
    K.rond(91, 104, 5, { f: on ? '#ffe14a' : '#8a5a2a' });
    const W = [
      ['#a3683f', 'marron  +24 V', 44],
      ['#3f9fe8', 'bleu  0 V', 74],
      ['#3a4058', 'noir  signal', 104]
    ];
    W.forEach(([c, s, y], i) => {
      const P = [
        [84 + i * 8, 92],
        [84 + i * 8, y],
        [250, y]
      ];
      K.line(P, '#ffffff50', 8);
      K.line(P, c, 6);
      K.txt(s, 176, y - 11, { s: 12.5 });
    });
    if (on)
      K.flow(
        [
          [100, 92],
          [100, 104],
          [250, 104]
        ],
        1.4
      );
    K.box(250, 22, 96, 124, { f: '#2c3560', c: '#c9d4ee', r: 10 });
    K.txt('AUTOMATE', 298, 134, { s: 12 });
    K.lueur(268, 104, 24, '#6fe39a', on ? 1 : 0);
    [44, 74, 104].forEach((y, i) =>
      K.rond(268, y, 6, { f: i === 2 ? (on ? '#6fe39a' : '#3a4a80') : '#e9a35f' })
    );
    K.txt(on ? 'entrée = 1' : 'entrée = 0', 314, 104, { s: 12.5, max: 58, c: on ? aC.ok : '#aebbe6' });
    if (k === 3)
      (K.line(
        [
          [210, 74],
          [210, 180]
        ],
        '#7380a8',
        4
      ),
        K.line(
          [
            [228, 104],
            [228, 180]
          ],
          '#e0382f',
          4
        ),
        K.app(222, 202, 'V', '24,0'));
  }
});

anim({
  id: 'grafcet',
  m: 'industriel',
  t: 'Le grafcet',
  s: 'Une étape, une condition, l’étape suivante.',
  h: 'Lire un grafcet simple',
  p: { e: 0, o: 0 },
  et: [
    {
      x: 'Un grafcet découpe une machine en *étapes*. Une seule est active. Ici, une porte automatique attend : étape 0.',
      p: { e: 0, o: 0 }
    },
    { x: 'Quelqu’un arrive. La condition est vraie : on passe à l’étape 1, *ouvrir*.', p: { e: 1, o: 1 } },
    {
      x: 'La porte touche le capteur « ouverte ». Nouvelle condition, étape 2 : on *attend* 5 secondes.',
      p: { e: 2, o: 1 }
    },
    {
      x: 'Le temps est écoulé et il n’y a plus personne : étape 3, *fermer*. Puis on revient au début.',
      p: { e: 3, o: 0 }
    },
    {
      x: 'Pour dépanner, une seule question : à quelle étape est-elle bloquée, et *quelle condition manque* ?',
      p: { e: 1, o: 0.5 }
    }
  ],
  d(K, p, k) {
    const e = Math.round(p.e);
    [
      ['0', 'attendre'],
      ['1', 'ouvrir'],
      ['2', '5 secondes'],
      ['3', 'fermer']
    ].forEach(([n, s], i) => {
      const y = 34 + i * 62,
        on = i === e;
      if (on) K.lueur(44, y, 46, '#ffd23d', 0.9);
      K.box(26, y - 17, 36, 34, { f: on ? aC.or : '#1c2a56', c: '#fff', r: 4 });
      if (!i) K.box(30, y - 13, 28, 26, { f: 0, c: on ? '#14204a' : '#fff', r: 3, lw: 2 });
      K.txt(n, 44, y, { s: 17, c: on ? '#14204a' : '#fff' });
      K.box(66, y - 14, 82, 28, { f: on ? '#ffd23d30' : '#1c2a56', c: on ? aC.or : '#5a688f', r: 4 });
      K.txt(s, 107, y, { s: 13 });
      if (i < 3) {
        K.line(
          [
            [44, y + 17],
            [44, y + 45]
          ],
          '#fff',
          3
        );
        K.line(
          [
            [34, y + 31],
            [54, y + 31]
          ],
          '#fff',
          4
        );
        K.txt(['quelqu’un', 'porte ouverte', 'temps fini'][i], 60, y + 31, {
          s: 11.5,
          a: 'left',
          c: k === 4 && i === 1 ? aC.ko : '#aebbe6'
        });
      }
    });
    K.box(184, 40, 160, 190, { f: '#24336a', r: 6 });
    K.box(196, 52, 136, 178, { f: '#ffe9b8', r: 0 });
    const w = 68 * (1 - p.o * 0.86);
    [196, 332 - w].forEach(x => K.box(x, 52, w, 178, { f: '#8fc4f0dd', c: '#e8f2ff', r: 2 }));
    K.box(240, 40, 48, 10, { f: '#20304f', r: 4 });
    K.rond(264, 46, 3, { f: e ? '#6fe39a' : '#ff6a5a' });
    if (e === 1 || e === 2) K.perso(264, 236, { s: 1.2, bras: 0.6 });
    if (k === 4) (K.non(264, 140, 1.5), K.bul('bloquée !', 264, 252, { f: aC.ko, c: '#fff' }));
  }
});

anim({
  id: 'regimes',
  m: 'industriel',
  t: 'TT, TN, IT',
  s: 'Trois façons de réagir au premier défaut.',
  h: 'Les schémas de liaison à la terre en industrie',
  p: { r: 0 },
  et: [
    {
      x: 'Au premier défaut, où part le courant ? Tout dépend de la façon dont le transformateur et les machines sont reliés à la terre.',
      p: { r: 0 }
    },
    {
      x: '*TT*, comme à la maison : le courant revient par le sol. Il est faible, alors c’est le *différentiel* qui coupe.',
      p: { r: 0 }
    },
    {
      x: '*TN*, dans beaucoup d’usines : le courant revient par un fil. C’est presque un court-circuit : le *disjoncteur* coupe.',
      p: { r: 1 }
    },
    {
      x: '*IT*, au bloc opératoire : le transformateur est isolé de la terre. Au premier défaut, presque rien ne passe. On est *averti*, et on continue.',
      p: { r: 2 }
    }
  ],
  d(K, p) {
    const r = Math.round(p.r);
    K.box(0, 210, 360, 72, { f: '#5a4028', r: 0 });
    K.box(16, 88, 82, 74, { f: '#5a7ac0', c: '#c9d4ee' });
    K.txt('transfo', 57, 125, { s: 14 });
    K.box(258, 88, 84, 74, { f: '#dfe4ee', c: '#aab7d6' });
    K.txt('machine', 302, 148, { s: 14, c: '#14204a' });
    K.arc(262, 104, 276, 136, '#ff9a3a', 3);
    K.fil(
      [
        [98, 104],
        [258, 104]
      ],
      aC.L
    );
    const cut = K.t % 3.2 > 1.7 && r < 2;
    K.mod(178, 104, cut ? 0 : 1, r === 0 ? '30 mA' : r === 1 ? 'C 32' : 'C 32', { w: 40, h: 62, s: 10 });
    if (r === 0) {
      K.fil(
        [
          [56, 162],
          [56, 238]
        ],
        aC.T
      );
      K.terre(56, 246);
      K.fil(
        [
          [300, 162],
          [300, 238]
        ],
        aC.T
      );
      K.terre(300, 246);
      if (!cut)
        K.flow(
          [
            [98, 104],
            [258, 104],
            [300, 160],
            [300, 240],
            [56, 240],
            [56, 162]
          ],
          0.8,
          { c: '#ff9a7a' }
        );
    } else if (r === 1) {
      K.fil(
        [
          [56, 162],
          [56, 190],
          [300, 190],
          [300, 162]
        ],
        aC.T
      );
      K.fil(
        [
          [56, 190],
          [56, 238]
        ],
        aC.T,
        4
      );
      K.terre(56, 246);
      if (!cut)
        K.flow(
          [
            [98, 104],
            [258, 104],
            [300, 160],
            [300, 190],
            [56, 190],
            [56, 162]
          ],
          4,
          { c: '#ff5a4a', r: 5, gap: 15 }
        );
    } else {
      K.line(
        [
          [56, 162],
          [56, 184]
        ],
        '#c9d4ee',
        5
      );
      K.res(56, 196, 'isolé', { w: 54, h: 22, f: '#8a35e0' });
      K.fil(
        [
          [300, 162],
          [300, 238]
        ],
        aC.T
      );
      K.terre(300, 246);
      K.box(116, 172, 96, 32, { f: '#20304f', c: aC.or });
      K.lueur(132, 188, 22, '#ffb52e', Math.sin(K.t * 7) > 0 ? 1 : 0.2);
      K.rond(132, 188, 6, { f: '#ffb52e' });
      K.txt('CPI : défaut !', 176, 188, { s: 10.5 });
    }
    K.txt(['TT', 'TN', 'IT'][r], 180, 30, { s: 34, c: aC.or });
    K.txt(
      [
        'petit courant, le différentiel coupe',
        'gros courant, le disjoncteur coupe',
        'presque rien : on signale, on continue'
      ][r],
      180,
      62,
      { s: 14.5 }
    );
  }
});

anim({
  id: 'paires',
  m: 'comm',
  t: 'Pourquoi les fils sont torsadés',
  s: 'Le secret du câble réseau.',
  h: 'La prise RJ45 et le câble à paires torsadées',
  p: { t: 0, b: 0 },
  et: [
    {
      x: 'Un câble de données transporte un signal minuscule. À côté, un moteur ou un câble 230 volts envoie des *parasites*.',
      p: { t: 0, b: 1 }
    },
    {
      x: 'Avec des fils droits, l’un est toujours plus près du parasite que l’autre. Il en reçoit plus : le message est brouillé.',
      p: { t: 0, b: 1 }
    },
    {
      x: 'On les *torsade*. Chacun passe tour à tour devant, et les deux reçoivent exactement la même chose.',
      p: { t: 1, b: 1 }
    },
    {
      x: 'L’appareil fait la différence entre les deux fils : les parasites, identiques, *s’annulent*. Le signal ressort propre.',
      p: { t: 1, b: 0 }
    },
    {
      x: 'C’est pour cela qu’on détorsade le moins possible dans une prise RJ45 : *13 millimètres* au maximum.',
      p: { t: 1, b: 0 }
    }
  ],
  d(K, p) {
    K.mot(52, 48, K.t * 6, 26);
    for (let i = 0; i < 4; i++)
      K.al(0.8 * (1 - ((K.t * 0.9 + i / 4) % 1)), () => {
        K.x.strokeStyle = '#ff8a5a';
        K.x.lineWidth = 3;
        K.x.beginPath();
        K.x.arc(52, 48, 34 + ((K.t * 0.9 + i / 4) % 1) * 150, 0.1, 1.5);
        K.x.stroke();
      });
    const y0 = 142,
      f = (u, q) => y0 + q * (13 * (1 - p.t) + 11 * p.t * Math.cos(u * 46)),
      n = 80;
    [
      [1, '#ff9a3a'],
      [-1, '#ffe2c0']
    ].forEach(([q, c]) => {
      const P = [];
      for (let i = 0; i <= n; i++) P.push([20 + (i / n) * 320, f(i / n, q)]);
      K.line(P, '#00000055', 10);
      K.line(P, c, 7);
    });
    K.txt(p.t > 0.5 ? 'torsadés' : 'droits', 300, 108, { s: 16 });
    K.box(20, 184, 320, 76, { f: '#0a1230', r: 10 });
    K.txt('signal reçu', 54, 175, { s: 11, c: '#aebbe6' });
    K.courbe(
      30,
      228,
      300,
      1,
      u =>
        (Math.floor(u * 9 - K.t * 1.2) % 2 ? 16 : -14) + p.b * (Math.random() - 0.5) * 34 * (1 - p.t * 0.55),
      p.b > 0.5 ? aC.ko : aC.ok,
      3
    );
    if (p.b < 0.5) K.oui(320, 204);
    else K.non(320, 204);
  }
});

anim({
  id: 'etoile',
  m: 'comm',
  t: 'Le câblage en étoile',
  s: 'Une prise, un câble, un seul point de départ.',
  h: 'Le réseau de communication du logement (VDI)',
  p: { e: 0, c: 0 },
  et: [
    {
      x: 'Dans un logement, chaque prise RJ45 a son propre câble. Tous partent du *coffret de communication*.',
      p: { e: 1 }
    },
    {
      x: 'La fibre arrive dans ce coffret. La box y est reliée, et un petit *cordon* choisit quelle prise sert à quoi.',
      p: { e: 2 }
    },
    {
      x: 'La télévision déménage dans la chambre ? On déplace un cordon dans le coffret. Aucun mur à ouvrir.',
      p: { e: 3 }
    },
    {
      x: 'Un câble coupé ? Une seule prise est touchée. En série, *toutes* les suivantes seraient tombées.',
      p: { e: 3, c: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      D = [
        [52, 60, 'séjour'],
        [308, 60, 'chambre'],
        [52, 220, 'bureau'],
        [308, 220, 'cuisine']
      ],
      O = [180, 140],
      act = i => (e === 2 ? i === 0 || i === 2 : e >= 3 ? i === 1 || i === 2 : false);
    D.forEach(([x, y, s], i) => {
      const cut = p.c > 0.5 && i === 3,
        P = [O, [O[0] + (x - O[0]) * 0.35, y], [x, y]];
      K.line(P, '#ffffff30', 9);
      K.line(cut ? [O, P[1]] : P, '#8a9aff', 6);
      if (act(i)) K.flow(P, 1.8, { c: '#7dffcb' });
      K.box(x - 24, y - 20, 48, 40, { f: '#f4f6fc', c: act(i) ? aC.ok : '#b7c3df', lw: 4 });
      K.box(x - 11, y - 9, 22, 18, { f: '#20304f', r: 2 });
      K.txt(s, x, y + 33, { s: 13 });
      if (cut) K.non(x - 66, y, 1.1);
      else if (p.c > 0.5) K.oui(x + (x > 180 ? -36 : 36), y - 22, 0.7);
    });
    K.box(O[0] - 48, O[1] - 42, 96, 84, { f: '#2c3560', c: aC.or, r: 10, lw: 4 });
    K.txt('coffret', O[0], O[1] - 28, { s: 13, c: aC.or });
    [0, 1, 2, 3].forEach(i =>
      K.box(O[0] - 38 + i * 20, O[1] - 12, 15, 13, { f: act(i) ? aC.ok : '#8a9ac2', r: 2 })
    );
    K.al(aClamp(p.e - 1), () => {
      K.line(
        [
          [180, 280],
          [180, 214]
        ],
        '#ffd23d',
        4
      );
      K.flow(
        [
          [180, 280],
          [180, 200]
        ],
        2.4,
        { c: '#fff' }
      );
      K.box(154, 190, 52, 24, { f: '#eef2fb', r: 6 });
      K.txt('box', 180, 202, { s: 13, c: '#14204a' });
      K.line(
        [
          [180, 190],
          [180, 172]
        ],
        aC.ok,
        4
      );
      K.txt('fibre', 212, 256, { s: 12.5, c: aC.or });
    });
  }
});

anim({
  id: 'gtb',
  m: 'gtb',
  t: 'Un bâtiment qui réfléchit',
  s: 'Capter, décider, agir.',
  h: 'GTB, GTC, domotique : de quoi parle-t-on ?',
  p: { e: 0 },
  et: [
    {
      x: 'Toute automatisation tient en trois verbes. D’abord, *capter* : une sonde, un détecteur, une cellule informent le système.',
      p: { e: 0 }
    },
    {
      x: 'Ensuite, *décider* : l’automate compare. Il y a quelqu’un, mais il fait déjà clair : pas besoin de lumière.',
      p: { e: 1 }
    },
    {
      x: 'Enfin, *agir* : allumer, ouvrir une vanne, descendre un store. Ici, la nuit tombe : il allume.',
      p: { e: 2 }
    },
    {
      x: 'Plus personne depuis dix minutes ? Tout s’éteint, le chauffage baisse. Personne n’a rien fait, et la facture diminue.',
      p: { e: 3 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      nuit = p.e > 1.5,
      qui = e < 3,
      on = e === 2;
    K.box(16, 34, 200, 168, { f: on ? '#ffe9b0' : nuit ? '#1a2450' : '#a8c4e8', c: '#fff', r: 6, lw: 4 });
    K.box(30, 60, 62, 66, { f: nuit ? '#0a1030' : '#8fd4ff', c: '#fff', r: 3 });
    if (nuit) K.rond(74, 76, 7, { f: '#f0f4ff' });
    else K.rond(74, 78, 10, { f: '#ffd23d' });
    K.lampe(140, 58, on ? 1 : 0, 13);
    K.box(104, 160, 76, 8, { f: '#8a5a3a', r: 2 });
    K.line(
      [
        [112, 168],
        [112, 200]
      ],
      '#8a5a3a',
      5
    );
    K.line(
      [
        [172, 168],
        [172, 200]
      ],
      '#8a5a3a',
      5
    );
    if (qui) K.perso(140, 200, { s: 1.02, bras: 0.3 });
    K.rond(200, 48, 6, { f: qui ? '#ff5a4a' : '#8a9ac2', c: '#fff' });
    const B = [
      ['CAPTER', qui ? 'quelqu’un' : 'personne', nuit ? 'il fait nuit' : 'il fait jour', '#7dffcb'],
      ['DÉCIDER', '', e === 0 ? '…' : on ? 'j’allume' : e === 3 ? 'j’éteins' : 'rien à faire', aC.or],
      ['AGIR', '', on ? 'lampe : 1' : 'lampe : 0', '#ff9a6a']
    ];
    B.forEach(([t, a, b, c], i) => {
      const y = 62 + i * 70,
        act = i <= e || e === 3;
      K.al(act ? 1 : 0.35, () => {
        K.box(236, y - 27, 112, 54, { f: '#1c2a56', c, r: 10, lw: 3 });
        K.txt(t, 292, y - 13, { s: 14, c });
        if (a) K.txt(a + ', ' + b, 292, y + 9, { s: 11.5, max: 104 });
        else K.txt(b, 292, y + 8, { s: 14 });
      });
      if (i < 2) K.fl(292, y + 28, 292, y + 41, '#fff', 3);
    });
    if (e >= 2) K.fl(236, 202, 158, 74, '#ff9a6a', 3);
    K.txt('capteur → programme → actionneur', 180, 262, { s: 15, c: aC.or });
  }
});

anim({
  id: 'knx',
  m: 'gtb',
  t: 'KNX : tout le monde sur le même fil',
  s: 'Un bouton parle, un seul appareil répond.',
  h: 'Le bus KNX',
  p: { e: 0 },
  et: [
    {
      x: 'Avec un bus, on ne tire plus un fil par commande. Tous les appareils partagent la *même paire*, rouge et noire.',
      p: { e: 0 }
    },
    {
      x: 'Le bouton n’envoie pas du courant à la lampe : il envoie un *message* sur le bus, avec une adresse de groupe, par exemple 1/2/5.',
      p: { e: 1 }
    },
    { x: 'Tout le monde l’entend, mais seuls les appareils réglés sur 1/2/5 *obéissent*.', p: { e: 2 } },
    {
      x: 'Le client veut que ce bouton commande les volets ? On change l’adresse dans le logiciel. *Aucun fil* à déplacer.',
      p: { e: 3 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      y = 150;
    K.box(14, y - 9, 332, 18, { f: '#2f8a4a', r: 9 });
    K.line(
      [
        [20, y - 3],
        [340, y - 3]
      ],
      '#ff5a4a',
      3
    );
    K.line(
      [
        [20, y + 4],
        [340, y + 4]
      ],
      '#14182a',
      3
    );
    [
      [60, 1],
      [146, 0],
      [232, 0],
      [306, 0]
    ].forEach(([x], i) =>
      K.line(
        [
          [x, y - 10],
          [x, i ? 108 : 196]
        ],
        '#2f8a4a',
        6
      )
    );
    K.box(32, 196, 56, 56, { f: '#f4f6fc', c: e ? aC.or : '#b7c3df', lw: 4 });
    K.rond(60, 224, 15, { f: e ? aC.or : '#c3cde4' });
    K.txt(e === 3 ? '1/3/1' : '1/2/5', 60, 266, { s: 14, c: aC.or });
    const u = (K.t * 0.62) % 1;
    if (e >= 1)
      K.al(
        u < 0.9 ? 1 : 0,
        () => (
          K.lueur(60 + u * 270, y, 34, '#ffd23d', 1),
          K.bul(e === 3 ? '1/3/1' : '1/2/5', 60 + u * 270, y + 26, { s: 11 })
        )
      );
    const go = e >= 2;
    const lum = go && e === 2,
      vol = e === 3;
    K.box(118, 40, 56, 68, { f: '#1c2a56', c: lum ? aC.ok : '#5a688f', lw: 4 });
    K.lampe(146, 66, lum ? 1 : 0, 13);
    K.txt('1/2/5', 146, 98, { s: 12, c: lum ? aC.ok : '#aebbe6' });
    K.box(204, 40, 56, 68, { f: '#1c2a56', c: '#5a688f', lw: 4 });
    for (let i = 0; i < 4; i++)
      K.line(
        [
          [216 + i * 11, 54],
          [216 + i * 11, 82]
        ],
        '#c9d4ee',
        6
      );
    K.txt('2/1/1', 232, 98, { s: 12, c: '#aebbe6' });
    K.box(278, 40, 56, 68, { f: '#1c2a56', c: vol ? aC.ok : '#5a688f', lw: 4 });
    K.vo = (K.vo || 0) + ((vol ? 1 : 0) - (K.vo || 0)) * 0.04;
    K.box(288, 48, 36, 38, { f: '#8fd4ff', r: 2 });
    K.box(288, 48, 36, 6 + 32 * K.vo, { f: '#e8c39a', r: 2 });
    K.txt('1/3/1', 306, 98, { s: 12, c: vol ? aC.ok : '#aebbe6' });
    K.txt('paire bus, environ 30 V', 226, 216, { s: 14 });
  }
});
