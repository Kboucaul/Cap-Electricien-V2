/** Cours animés, suite : logement, tableau, moteurs, industrie, communication, bâtiment connecté (voir 58_anim_moteur.js) */

anim({
  id: 'etel',
  m: 'logement',
  h: "L'ETEL et la GTL",
  t: 'La place du tableau',
  s: 'ETEL et GTL, sans se tromper.',
  p: { e: 1 },
  et: [
    {
      x: 'Dans un logement neuf, on réserve une place au tableau électrique. Elle s’appelle l’*ETEL*.',
      p: { e: 1 }
    },
    { x: 'Au moins 60 centimètres de large et 25 de profondeur, du *sol au plafond*.', p: { e: 2 } },
    { x: 'Rien d’autre dedans : ni tuyau d’eau, ni gaz, *ni balais*.', p: { e: 3 } },
    {
      x: 'La *GTL*, c’est la goulotte qui y rassemble tout : arrivée, départs, téléphone et fibre.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.poly(
      [
        [60, 16],
        [300, 16],
        [300, 256],
        [60, 256]
      ],
      '#2a3868'
    );
    K.line(
      [
        [20, 256],
        [340, 256]
      ],
      '#8a9ac2',
      7
    );
    K.line(
      [
        [20, 16],
        [340, 16]
      ],
      '#8a9ac2',
      7
    );
    K.al(1, () => {
      K.box(116, 20, 128, 232, { f: '#ffd23d' + (e === 2 ? '40' : '1c'), c: aC.or, r: 2, lw: 3 });
      K.box(128, 76, 104, 78, { f: '#eef2fb', c: '#aab7d6', r: 6 });
      [0, 1].forEach(r =>
        [0, 1, 2, 3, 4].forEach(i => K.mod(142 + i * 19, 97 + r * 36, 1, '', { w: 16, h: 28 }))
      );
      K.box(128, 166, 104, 42, { f: '#eef2fb', c: '#aab7d6', r: 6 });
      K.txt('réseau', 180, 187, { s: 13, c: '#14204a' });
    });
    K.al(aV(p.e, 2), () => {
      K.fl(180, 40, 118, 40, '#fff', 3);
      K.fl(180, 40, 242, 40, '#fff', 3);
      K.bul('60 cm', 180, 58, { s: 15 });
      K.fl(272, 136, 272, 22, '#fff', 3);
      K.fl(272, 136, 272, 250, '#fff', 3);
      K.txt('sol', 316, 238, { s: 14 });
      K.txt('plafond', 316, 34, { s: 14 });
    });
    K.al(aV(p.e, 3), () => {
      K.line(
        [
          [30, 60],
          [90, 60],
          [90, 250]
        ],
        '#4fb0ff',
        11
      );
      K.non(90, 130, 1.5);
      K.line(
        [
          [300, 90],
          [286, 226]
        ],
        '#c58a4a',
        7
      );
      K.poly(
        [
          [272, 222],
          [302, 226],
          [306, 252],
          [264, 250]
        ],
        '#ffcf4a'
      );
      K.non(292, 160, 1.5);
      K.txt('eau', 34, 82, { s: 14 });
      K.txt('balai', 330, 200, { s: 14 });
    });
    K.al(aV(p.e, 4), () => {
      K.box(148, 20, 64, 56, { f: '#dfe6f5', c: '#aab7d6', r: 3 });
      K.box(148, 208, 64, 44, { f: '#dfe6f5', c: '#aab7d6', r: 3 });
      ['#8a4b2a', aC.N, aC.T, '#ff9a3a', '#b0b8c8'].forEach(
        (c, i) => (
          K.line(
            [
              [158 + i * 11, 22],
              [158 + i * 11, 74]
            ],
            c,
            5
          ),
          K.line(
            [
              [158 + i * 11, 210],
              [158 + i * 11, 250]
            ],
            c,
            5
          )
        )
      );
      K.txt('départs', 284, 48, { s: 15 });
      K.txt('arrivée', 284, 230, { s: 15 });
      K.fl(250, 48, 218, 48, aC.or, 4);
      K.fl(250, 230, 218, 230, aC.or, 4);
    });
  }
});

anim({
  id: 'deuxdiff',
  m: 'logement',
  h: 'Les protections différentielles',
  t: 'Au moins deux différentiels',
  s: 'Pour qu’il reste toujours de la lumière.',
  p: { e: 1 },
  et: [
    {
      x: 'Tous les circuits passent derrière un différentiel *30 mA*. Imagine qu’il n’y en ait qu’un seul.',
      p: { e: 1 }
    },
    {
      x: 'Au premier défaut, *toute* la maison est dans le noir. Et on cherche la panne à la lampe de poche.',
      p: { e: 2 }
    },
    {
      x: 'Avec deux, on partage. La lumière du séjour sur l’un, ses prises sur l’autre : il reste toujours *quelque chose*.',
      p: { e: 3 }
    },
    {
      x: 'Huit circuits au plus derrière chacun, et au moins un de *type A*, pour la plaque et le lave-linge.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      un = e < 3,
      D = un ? [180] : [98, 262],
      coupe = e === 2 ? 0 : e === 3 ? 1 : -1;
    D.forEach((x, i) => {
      const on = !(coupe === 0 && un) && !(coupe === 1 && i === 1);
      K.fil(
        [
          [x, 8],
          [x, 26]
        ],
        aC.L,
        7
      );
      K.mod(x, 56, on ? 1 : 0, '30 mA', {
        w: 48,
        h: 60,
        s: 11,
        b: e === 4 ? (i ? 'type AC' : 'type A') : ''
      });
      K.line(
        [
          [x - (un ? 110 : 64), 104],
          [x + (un ? 110 : 64), 104]
        ],
        on ? aC.L : '#5a5a68',
        6
      );
      K.line(
        [
          [x, 86],
          [x, 104]
        ],
        on ? aC.L : '#5a5a68',
        6
      );
      const N = un
        ? ['lumière', 'prises', 'plaque', 'froid']
        : i
          ? ['prises', 'froid']
          : ['lumière', 'plaque'];
      N.forEach((s, j) => {
        const q = x + (j - (N.length - 1) / 2) * (un ? 74 : 72);
        K.line(
          [
            [q, 104],
            [q, 126]
          ],
          on ? aC.L : '#5a5a68',
          5
        );
        K.mod(q, 148, on ? 1 : 0, '', { w: 26, h: 42 });
        K.box(q - 32, 178, 64, 34, { f: on ? '#ffe9a8' : '#22294a', c: on ? aC.or : '#4a5a92', r: 8 });
        K.txt(s, q, 195, { s: 13.5, c: on ? '#14204a' : '#8a9ac2' });
      });
    });
    K.al(aV(p.e, 2), () => (K.non(262, 56, 1.3), K.txt('tout est coupé', 180, 246, { s: 18, c: aC.ko })));
    K.al(aV(p.e, 3), () => K.txt('la lumière reste allumée', 180, 246, { s: 18, c: aC.ok }));
    K.al(aV(p.e, 4), () => K.txt('8 circuits au plus par différentiel', 180, 246, { s: 17, c: aC.or }));
  }
});

anim({
  id: 'chantier',
  m: 'logement',
  h: "Du plan à la livraison : le déroulé d'un chantier",
  t: 'Une maison, du plan à la clé',
  s: 'Dans quel ordre travaille l’électricien.',
  p: { e: 1 },
  et: [
    { x: 'Tout commence par l’*étude* : les besoins du client, le plan, le devis signé.', p: { e: 1 } },
    { x: 'Pendant le gros œuvre, on pose la *prise de terre* et les fourreaux dans la dalle.', p: { e: 2 } },
    {
      x: 'Avant de fermer les cloisons, on passe les *gaines* et les boîtes. Après, c’est trop tard.',
      p: { e: 3 }
    },
    {
      x: 'On tire les fils, on les repère. Puis les prises, les interrupteurs et le *tableau*.',
      p: { e: 4 }
    },
    {
      x: 'On *contrôle*, on fait viser l’attestation par le Consuel, on met en service, et on explique tout au client.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    [1, 2, 3, 4, 5].forEach(
      i => (
        i < 5 &&
          K.line(
            [
              [48 + (i - 1) * 66, 24],
              [48 + i * 66, 24]
            ],
            i < e ? aC.ok : '#4a5a92',
            4
          ),
        K.rond(48 + (i - 1) * 66, 24, 14, { f: i === e ? aC.or : i < e ? '#2fae63' : aC.carte, c: '#fff' }),
        K.txt(String(i), 48 + (i - 1) * 66, 24.5, { s: 14, c: i === e ? '#14204a' : '#fff' })
      )
    );
    if (e === 1) {
      K.box(70, 62, 220, 180, { f: '#eef6ff', c: '#a8c4e8', r: 6 });
      for (let i = 1; i < 8; i++)
        (K.line(
          [
            [70 + i * 27, 64],
            [70 + i * 27, 240]
          ],
          '#cfe0f4',
          1
        ),
          K.line(
            [
              [72, 62 + i * 22],
              [288, 62 + i * 22]
            ],
            '#cfe0f4',
            1
          ));
      K.line(
        [
          [100, 90],
          [260, 90],
          [260, 214],
          [100, 214]
        ],
        '#14204a',
        5,
        { z: 1 }
      );
      K.line(
        [
          [180, 90],
          [180, 160]
        ],
        '#14204a',
        5
      );
      K.line(
        [
          [180, 190],
          [180, 214]
        ],
        '#14204a',
        5
      );
      [
        [140, 150],
        [222, 150]
      ].forEach(
        q => (
          K.rond(q[0], q[1], 9, { f: 0, c: '#e0382f', lw: 3 }),
          K.line(
            [
              [q[0] - 6, q[1] - 6],
              [q[0] + 6, q[1] + 6]
            ],
            '#e0382f',
            2
          ),
          K.line(
            [
              [q[0] + 6, q[1] - 6],
              [q[0] - 6, q[1] + 6]
            ],
            '#e0382f',
            2
          )
        )
      );
      return;
    }
    K.poly(
      [
        [0, 232],
        [360, 232],
        [360, 280],
        [0, 280]
      ],
      '#5a4030'
    );
    K.box(60, 222, 240, 12, { f: '#aab4c4', r: 2 });
    if (e >= 3) {
      K.line(
        [
          [70, 222],
          [70, 110]
        ],
        '#c9d2de',
        9
      );
      K.line(
        [
          [290, 222],
          [290, 110]
        ],
        '#c9d2de',
        9
      );
      K.line(
        [
          [180, 222],
          [180, 110]
        ],
        '#c9d2de',
        5
      );
      K.poly(
        [
          [46, 112],
          [180, 52],
          [314, 112]
        ],
        '#c8553d'
      );
    }
    K.line(
      [
        [40, 236],
        [40, 270]
      ],
      '#e08a50',
      6
    );
    K.line(
      [
        [40, 250],
        [320, 250]
      ],
      '#e08a50',
      3
    );
    K.fil(
      [
        [40, 238],
        [60, 214],
        [104, 214]
      ],
      aC.T,
      5
    );
    if (e === 2)
      (K.txt('prise de terre', 120, 266, { s: 14, c: aC.T }),
        [130, 210, 260].forEach(x =>
          K.line(
            [
              [x, 224],
              [x, 178]
            ],
            '#d8332a',
            9
          )
        ),
        K.txt('fourreaux', 214, 160, { s: 14, c: '#ff9a8a' }),
        K.perso(320, 232, { s: 1 }));
    if (e >= 3) {
      const g = (P, c) => (K.line(P, '#5f8ad8', e === 3 ? 11 : 9), e >= 4 && K.line(P, c, 4));
      g(
        [
          [96, 200],
          [96, 128],
          [150, 128]
        ],
        aC.L
      );
      g(
        [
          [232, 128],
          [232, 200]
        ],
        '#ff9a3a'
      );
      g(
        [
          [150, 128],
          [232, 128]
        ],
        aC.N
      );
      if (e === 3)
        (K.box(86, 194, 20, 20, { f: '#2a3868', c: '#8fb4ff', r: 4 }),
          K.box(222, 194, 20, 20, { f: '#2a3868', c: '#8fb4ff', r: 4 }));
      else {
        K.prise(96, 204, 13);
        K.box(220, 160, 24, 24, { f: '#fff', c: '#b7c3df', r: 4 });
        K.box(262, 160, 24, 46, { f: '#eef2fb', c: aC.or, r: 4 });
        K.lampe(150, 146, e === 5 ? 1 : 0, 11);
      }
      if (e === 5)
        (K.oui(180, 86, 1.3), K.perso(26, 232, { s: 1 }), K.perso(334, 232, { s: 1, c: '#2456c5', bras: 1 }));
    }
  }
});

anim({
  id: 'equipot',
  m: 'pieces',
  h: 'La salle de bains',
  t: 'La liaison équipotentielle',
  s: 'Relier tous les métaux de la salle de bains.',
  p: { e: 1, l: 0 },
  et: [
    {
      x: 'Dans une salle de bains, la peau mouillée laisse *beaucoup mieux* passer le courant.',
      p: { e: 1, l: 0 }
    },
    {
      x: 'Un défaut ailleurs met un tuyau à 80 volts. Le radiateur, lui, reste à zéro. Tu touches les deux : le courant passe par *toi*.',
      p: { e: 2, l: 0 }
    },
    {
      x: 'On relie donc tous les *métaux* entre eux : tuyaux, baignoire, huisserie, et la terre des circuits.',
      p: { e: 3, l: 1 }
    },
    {
      x: 'Maintenant, tout est au même niveau. Pas de *différence* de tension, donc pas de courant dans le corps.',
      p: { e: 4, l: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      dan = e === 2;
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 6; j++) K.box(2 + i * 40, 4 + j * 38, 38, 36, { f: '#1f2c58', r: 3 });
    K.line(
      [
        [0, 238],
        [360, 238]
      ],
      '#8a9ac2',
      6
    );
    K.line(
      [
        [52, 10],
        [52, 236]
      ],
      dan ? '#ff7a4a' : '#c98a5a',
      13
    );
    K.line(
      [
        [52, 120],
        [84, 120]
      ],
      dan ? '#ff7a4a' : '#c98a5a',
      11
    );
    K.box(276, 92, 62, 132, { f: '#e8edf6', c: '#c9d2de', r: 8 });
    [0, 1, 2, 3].forEach(i =>
      K.line(
        [
          [286, 110 + i * 32],
          [328, 110 + i * 32]
        ],
        '#aab4c4',
        8
      )
    );
    K.perso(176, 234, { s: 1.9, peur: dan ? 1 : 0, va: [276, 134], c: '#4fb0ff' });
    K.line(
      [
        [148, 142],
        [84, 120]
      ],
      '#c98d62',
      11
    );
    for (let i = 0; i < 6; i++) K.rond(150 + i * 11, 96 + ((K.t * 40 + i * 31) % 120), 2.6, { f: '#8fd4ff' });
    if (dan)
      (K.flow(
        [
          [52, 20],
          [52, 120],
          [84, 120],
          [150, 142],
          [190, 136],
          [276, 134]
        ],
        2,
        { c: '#ff8a6a' }
      ),
        K.bul('80 V', 100, 92, { s: 17, f: '#ff8a7a' }),
        K.bul('0 V', 306, 72, { s: 17, f: '#a8c8ff' }));
    K.al(
      p.l,
      () => (
        K.fil(
          [
            [52, 226],
            [120, 250],
            [300, 250],
            [306, 224]
          ],
          aC.T,
          7
        ),
        K.rond(52, 224, 7, { f: '#ffe14a' }),
        K.rond(306, 224, 7, { f: '#ffe14a' })
      )
    );
    if (e === 4) (K.bul('même tension', 176, 34, { s: 18, f: '#8fe0a8' }), K.oui(286, 34, 1.2));
    if (e === 3) K.txt('LES : liaison équipotentielle', 180, 34, { s: 16, c: aC.T });
  }
});

anim({
  id: 'agcp',
  m: 'tableau',
  h: "L'AGCP (disjoncteur de branchement)",
  t: 'Le disjoncteur de branchement',
  s: 'Le tout premier appareil de la maison.',
  p: { e: 1, a: 0 },
  et: [
    {
      x: 'Juste après le compteur, un gros disjoncteur. Il coupe *toute* la maison d’un seul geste.',
      p: { e: 1, a: 0 }
    },
    {
      x: 'Il est réglé selon l’abonnement : 30 ampères pour 6 kVA, 45 pour 9, 60 pour 12.',
      p: { e: 2, a: 1 }
    },
    { x: 'Il surveille aussi les grosses fuites à la terre : *500 mA*.', p: { e: 3, a: 1 } },
    {
      x: 'Il est *plombé* par le gestionnaire du réseau. On ne touche ni au réglage, ni aux fils d’arrivée.',
      p: { e: 4, a: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.box(16, 78, 92, 124, { f: '#cfe85a', c: '#fff', r: 12 });
    K.box(28, 94, 68, 34, { f: '#d7e8c4', c: '#14204a', r: 4, lw: 2 });
    K.txt('04 218', 62, 111.5, { s: 15, c: '#14204a' });
    K.txt('compteur', 62, 154, { s: 14, c: '#14204a' });
    K.fil(
      [
        [108, 126],
        [142, 126]
      ],
      aC.L,
      8
    );
    K.fil(
      [
        [108, 152],
        [142, 152]
      ],
      aC.N,
      8
    );
    K.box(140, 44, 96, 192, { f: '#eef2fb', c: '#aab7d6', r: 10 });
    K.box(166, 62, 44, 74, { f: '#c3cde4', r: 7 });
    K.box(172, e === 1 && Math.sin(K.t * 2) < -0.2 ? 102 : 66, 32, 30, { f: '#20222c', r: 5 });
    K.box(152, 148, 72, 30, { f: e === 2 ? aC.or : '#fff', c: '#aab7d6', r: 6 });
    K.txt(
      p.a > 0.5 ? ['30 A', '45 A', '60 A'][e === 2 ? Math.floor(K.t / 1.4) % 3 : 1] : '45 A',
      188,
      163.5,
      { s: 18, c: '#14204a' }
    );
    K.box(152, 188, 72, 30, { f: e === 3 ? aC.or : '#fff', c: '#aab7d6', r: 6 });
    K.txt('500 mA', 188, 203.5, { s: 16, c: '#14204a' });
    K.fil(
      [
        [236, 126],
        [274, 126]
      ],
      aC.L,
      8
    );
    K.fil(
      [
        [236, 152],
        [274, 152]
      ],
      aC.N,
      8
    );
    K.maison(312, 182, 72, e === 1 && Math.sin(K.t * 2) < -0.2 ? 0 : 1);
    K.al(aV(p.e, 2), () =>
      K.txt('30 A = 6 kVA  ·  45 A = 9 kVA  ·  60 A = 12 kVA', 180, 260, { s: 13.5, c: aC.or })
    );
    K.al(aV(p.e, 4), () => {
      K.rond(188, 52, 11, { f: '#c9a24a', c: '#fff' });
      K.line(
        [
          [188, 60],
          [178, 74]
        ],
        '#c9a24a',
        3
      );
      K.txt('plomb', 188, 26, { s: 15, c: aC.or });
      K.line(
        [
          [126, 60],
          [126, 224]
        ],
        aC.ko,
        4,
        { d: [9, 7] }
      );
      K.txt('distributeur', 62, 232, { s: 14, c: aC.ko });
      K.txt('toi', 310, 232, { s: 18, c: aC.ok });
    });
  }
});

anim({
  id: 'calibreid',
  m: 'tableau',
  h: "Choisir le calibre de l'ID (deux méthodes de la NF C 15-100)",
  t: '40 ou 63 ampères ?',
  s: 'Choisir le calibre du différentiel.',
  p: { e: 1 },
  et: [
    {
      x: 'Un interrupteur différentiel ne protège pas contre trop de courant. Il doit donc *supporter* tout ce qui passe.',
      p: { e: 1 }
    },
    {
      x: 'Règle de l’*amont* : au moins autant que le disjoncteur de branchement. 45 ampères devant, on prend un 63.',
      p: { e: 2 }
    },
    {
      x: 'Règle de l’*aval* : le chauffage, le chauffe-eau et la voiture comptent en entier. Tout le reste compte pour moitié.',
      p: { e: 3 }
    },
    {
      x: '20 de chauffage, plus la moitié de 16 et la moitié de 10 : *33 ampères*. Un 40 suffit.',
      p: { e: 4 }
    },
    { x: 'Une seule des deux règles suffit. Et si on ajoute un circuit, on *recompte*.', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.fil(
      [
        [60, 10],
        [60, 34]
      ],
      aC.L,
      8
    );
    K.mod(60, 70, 1, '45 A', { w: 58, h: 74, s: 14, c: e === 2 ? aC.or : 0 });
    K.fil(
      [
        [60, 108],
        [60, 142]
      ],
      aC.L,
      8
    );
    K.box(18, 142, 84, 96, { f: '#eef2fb', c: e >= 2 ? aC.or : '#aab7d6', r: 8, lw: 4 });
    K.txt(e === 1 ? '?' : e === 2 ? '63 A' : e === 3 ? '?' : '40 A', 60, 172, { s: 28, c: '#14204a' });
    K.txt('30 mA', 60, 204, { s: 14, c: '#14204a' });
    K.box(50, 214, 20, 16, { f: '#ffd23d', c: '#14204a', r: 3, lw: 1.5 });
    K.fil(
      [
        [102, 190],
        [130, 190],
        [130, 40]
      ],
      aC.L,
      6
    );
    [
      ['Chauffage', 20, 1],
      ['Prises', 16, 0.5],
      ['Éclairage', 10, 0.5]
    ].forEach(([s, a, k], i) => {
      const y = 48 + i * 58;
      K.line(
        [
          [130, y],
          [146, y]
        ],
        aC.L,
        5
      );
      K.mod(162, y, 1, a + ' A', { w: 32, h: 48, s: 10 });
      K.txt(s, 184, y - 9, { s: 14.5, a: 'left' });
      K.al(aG(p.e, 3), () =>
        K.txt(k === 1 ? `${a} × 1 = ${a}` : `${a} ÷ 2 = ${a / 2}`, 184, y + 12, {
          s: 15,
          a: 'left',
          c: k === 1 ? '#ff9a7a' : aC.ok
        })
      );
    });
    K.al(
      aV(p.e, 4, 5),
      () => (
        K.line(
          [
            [180, 206],
            [330, 206]
          ],
          '#fff',
          3
        ),
        K.txt('20 + 8 + 5 = 33 A', 254, 228, { s: 19, c: aC.or }),
        K.txt('donc 40 A', 254, 254, { s: 16, c: aC.ok })
      )
    );
    K.al(aV(p.e, 2), () => (K.bul('63 ≥ 45', 254, 230, { s: 20 }), K.oui(322, 230, 1.1)));
    K.al(aV(p.e, 1), () => K.txt('il coupe les fuites, pas les surcharges', 236, 236, { s: 13.5, max: 210 }));
  }
});

anim({
  id: 'peigne',
  m: 'tableau',
  h: 'Coffret, rails, peignes, borniers',
  t: 'Le peigne',
  s: 'Toute une rangée alimentée d’un coup.',
  p: { e: 1, y: 0 },
  et: [
    {
      x: 'Un différentiel, et une rangée de disjoncteurs à alimenter. Avec des petits fils partout ? *Long*, et risqué.',
      p: { e: 1, y: 0 }
    },
    {
      x: 'Le *peigne* distribue la phase et le neutre à toute la rangée, d’un seul coup.',
      p: { e: 2, y: 1 }
    },
    {
      x: 'Il doit être prévu pour la *marque* et la gamme des disjoncteurs. On ne mélange pas.',
      p: { e: 3, y: 1 }
    },
    {
      x: 'On le coupe à la bonne longueur, et on met un *embout* à chaque bout : il est sous tension.',
      p: { e: 4, y: 1 }
    },
    {
      x: 'Et on garde au moins *20 %* de place libre. Le client aura toujours une idée de plus.',
      p: { e: 5, y: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      n = 5,
      y = 150,
      x0 = 122,
      w = 40;
    K.box(14, 96, 332, 118, { f: '#25305a', c: '#4a5a92', r: 10 });
    K.line(
      [
        [20, y],
        [340, y]
      ],
      '#8a9ac2',
      14,
      { cap: 'butt' }
    );
    K.mod(56, y, 1, '30 mA', { w: 62, h: 82, s: 12 });
    for (let i = 0; i < n; i++)
      K.mod(x0 + i * w, y, 1, ['20', '20', '16', '16', '10'][i] + ' A', { w: 34, h: 82, s: 11 });
    if (e === 5)
      (K.box(x0 + n * w - 19, y - 41, 38, 82, { f: '#101a3a', c: aC.or, r: 5, lw: 3 }),
        K.txt('libre', x0 + n * w, y, { s: 13, c: aC.or }));
    if (e === 1)
      for (let i = 0; i < n; i++) {
        const X = i ? x0 + (i - 1) * w : 56;
        [
          [-6, aC.L],
          [6, aC.N]
        ].forEach(([d, c]) => {
          K.x.save();
          K.x.strokeStyle = c;
          K.x.lineWidth = 4;
          K.x.beginPath();
          K.x.moveTo(X + d, 108);
          K.x.bezierCurveTo(X + d, 40 + i * 5, x0 + i * w + d, 40 + i * 5, x0 + i * w + d, 108);
          K.x.stroke();
          K.x.restore();
        });
      }
    K.al(p.y, () => {
      const Y = 50 + p.y * 18;
      K.box(36, Y, 268, 10, { f: aC.L, r: 2 });
      K.box(36, Y + 12, 268, 10, { f: aC.N, r: 2 });
      [50, ...Array.from({ length: n }, (_, i) => x0 + i * w - 7)].forEach(x =>
        K.line(
          [
            [x, Y + 5],
            [x, Y + 32]
          ],
          '#ffb98a',
          5,
          { cap: 'butt' }
        )
      );
      [62, ...Array.from({ length: n }, (_, i) => x0 + i * w + 7)].forEach(x =>
        K.line(
          [
            [x, Y + 17],
            [x, Y + 32]
          ],
          '#a8d8ff',
          5,
          { cap: 'butt' }
        )
      );
      if (e >= 4) [32, 300].forEach(x => K.box(x, Y - 4, 10, 30, { f: '#ff7a1f', c: '#fff', r: 3, lw: 1.5 }));
      if (e === 2)
        (K.flow(
          [
            [40, Y + 5],
            [300, Y + 5]
          ],
          1.2
        ),
          K.flow(
            [
              [300, Y + 17],
              [40, Y + 17]
            ],
            1.2,
            { c: '#bfe6ff' }
          ));
    });
    K.txt(
      [
        'trop de petits fils',
        'une seule pièce pour toute la rangée',
        'même marque, même gamme',
        'un embout à chaque bout',
        'au moins 20 % de place libre'
      ][e - 1],
      180,
      242,
      { s: 17, c: e === 1 ? aC.ko : aC.or }
    );
  }
});

anim({
  id: 'equilibre',
  m: 'tableau',
  h: 'Le tableau triphasé',
  t: 'Équilibrer les trois phases',
  s: 'Ne pas tout mettre dans le même panier.',
  p: { e: 1, a: 0, b: 0, c: 0 },
  et: [
    {
      x: 'En triphasé, la maison reçoit *trois phases*. Un circuit de 230 volts n’en utilise qu’une.',
      p: { e: 1, a: 12, b: 0, c: 0 }
    },
    {
      x: 'Tout sur la même phase ? Elle déborde, les deux autres dorment, et le disjoncteur *coupe*.',
      p: { e: 2, a: 60, b: 3, c: 3 }
    },
    { x: 'On *répartit* : un peu de tout sur chacune.', p: { e: 3, a: 20, b: 18, c: 22 } },
    {
      x: 'Bien équilibrées, les trois phases se compensent, et le *neutre* ne porte presque plus rien.',
      p: { e: 4, a: 20, b: 18, c: 22 }
    }
  ],
  d(K, p) {
    const V = [p.a, p.b, p.c],
      C = ['#c98a5a', '#5a6080', '#a8b4cc'],
      nn = Math.sqrt(
        Math.max(0, V[0] ** 2 + V[1] ** 2 + V[2] ** 2 - V[0] * V[1] - V[1] * V[2] - V[0] * V[2])
      );
    const lim = 210 - (30 / 66) * 170;
    V.forEach((v, i) => {
      const x = 34 + i * 76,
        h = (v / 66) * 170;
      K.box(x, 40, 56, 172, { f: '#0a1230', c: '#4a5a92', r: 8 });
      if (h > 2) K.box(x + 4, 210 - h, 48, h, { f: v > 30 ? aC.ko : C[i], r: 5 });
      K.txt('L' + (i + 1), x + 28, 232, { s: 18 });
      K.txt(Math.round(v) + ' A', x + 28, h > 34 ? 210 - h + 16 : Math.min(196, 210 - h - 12), {
        s: 16,
        b: '#0a1230'
      });
    });
    K.line(
      [
        [24, lim],
        [250, lim]
      ],
      '#fff',
      3,
      { d: [8, 6] }
    );
    K.txt('30 A', 266, lim - 14, { s: 13 });
    K.box(290, 124, 56, 88, { f: '#0a1230', c: aC.N, r: 8 });
    const hn = Math.min(84, (nn / 60) * 84);
    if (hn > 2) K.box(294, 210 - hn, 48, hn, { f: aC.N, r: 5 });
    K.txt('N', 318, 232, { s: 18, c: aC.N });
    K.txt(Math.round(nn) + ' A', 318, 112, { s: 16, c: aC.N });
    const e = Math.round(p.e);
    K.txt(
      ['une seule phase travaille', 'L1 déborde : ça coupe', 'bien réparti', 'neutre presque vide'][e - 1],
      180,
      262,
      { s: 16, c: e === 2 ? aC.ko : e > 2 ? aC.ok : '#fff' }
    );
    if (e === 2) K.non(62, 150, 1.1);
  }
});

anim({
  id: 'thermique',
  m: 'moteurs',
  h: 'Le départ moteur (circuit de puissance)',
  t: 'Le relais thermique',
  s: 'Il sent quand le moteur force trop.',
  p: { e: 1, i: 0.4, f: 0 },
  et: [
    {
      x: 'Un départ moteur a trois rôles : *isoler*, *commander*, *protéger*. Un appareil pour chacun, de haut en bas.',
      p: { e: 1, i: 0.4, f: 0 }
    },
    {
      x: 'Le relais thermique contient des *bilames* : deux métaux collés qui se plient quand ça chauffe.',
      p: { e: 2, i: 0.4, f: 0.1 }
    },
    {
      x: 'Le moteur force trop longtemps. Les bilames se plient, et ouvrent le contact *95-96* : le contacteur retombe.',
      p: { e: 3, i: 1, f: 1 }
    },
    {
      x: 'On le règle sur le courant écrit sur la *plaque du moteur*. Pas plus haut « pour être tranquille ».',
      p: { e: 4, i: 0.4, f: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.al(aV(p.e, 1), () => {
      K.a = (K.a || 0) + K.dt * 7;
      [
        ['Q1', 'isoler', 'sectionneur + fusibles aM', '#a8c8ff'],
        ['KM1', 'commander', 'contacteur', '#ffd23d'],
        ['F1', 'protéger', 'relais thermique', '#8fe0a8']
      ].forEach(([s, t, d, c], i) => {
        const y = 40 + i * 62;
        [-14, 0, 14].forEach(x =>
          K.line(
            [
              [66 + x, y - 34],
              [66 + x, y + 30]
            ],
            aC.L,
            4
          )
        );
        K.box(30, y - 22, 72, 44, { f: c, c: '#fff', r: 8 });
        K.txt(s, 66, y, { s: 20, c: '#14204a' });
        K.txt(t, 122, y - 8, { s: 18, a: 'left', c });
        K.txt(d, 122, y + 13, { s: 13.5, a: 'left' });
      });
      K.mot(66, 236, K.a, 30);
    });
    K.al(1 - aV(p.e, 1), () => {
      const f = p.f,
        ko = f > 0.6;
      [0, 1, 2].forEach(i => {
        const x = 58 + i * 46;
        K.fil(
          [
            [x, 20],
            [x, 70]
          ],
          aC.L,
          6
        );
        K.lueur(x, 130, 50, '#ff5a1f', p.i * 0.8);
        const b = f * 26;
        K.x.save();
        K.x.lineWidth = 7;
        [
          ['#e08a50', 0],
          ['#dfe6f5', 7]
        ].forEach(([c, d]) => {
          K.x.strokeStyle = c;
          K.x.beginPath();
          K.x.moveTo(x + d, 70);
          K.x.quadraticCurveTo(x + d, 130, x + d + b, 184);
          K.x.stroke();
        });
        K.x.restore();
        if (!ko)
          K.flow(
            [
              [x, 20],
              [x, 184]
            ],
            p.i * 1.6
          );
      });
      K.box(36, 184, 168 + f * 12, 12, { f: '#ffcf1a', r: 4 });
      K.fil(
        [
          [236, 120],
          [236, 150]
        ],
        '#c9d4ee',
        5
      );
      K.line(
        [
          [236, 150],
          [ko ? 260 : 236, 184]
        ],
        '#fff',
        6
      );
      K.fil(
        [
          [236, 190],
          [236, 224]
        ],
        '#c9d4ee',
        5
      );
      K.txt('95', 262, 146, { s: 14 });
      K.txt('96', 262, 204, { s: 14 });
      if (e !== 4)
        (K.box(282, 100, 66, 46, { f: ko ? aC.carte : aC.or, c: '#fff', r: 7 }),
          K.txt('KM1', 315, 123, { s: 17, c: ko ? '#fff' : '#14204a' }));
      K.txt(
        e === 2 ? 'trois bilames, un par phase' : e === 3 ? 'il force : ça se plie, ça coupe' : '',
        150,
        254,
        { s: 15, c: e === 3 ? aC.ko : aC.or }
      );
      K.al(aV(p.e, 4), () => {
        K.box(268, 24, 84, 88, { f: '#cfd8ea', c: '#fff', r: 8 });
        K.txt('MOTEUR', 310, 42, { s: 13, c: '#14204a' });
        K.box(278, 54, 64, 28, { f: aC.or, r: 5 });
        K.txt('3,6 A', 310, 68.5, { s: 18, c: '#14204a' });
        K.txt('400 V', 310, 98, { s: 13, c: '#14204a' });
        K.rond(310, 196, 34, { f: '#2c3560', c: '#fff' });
        K.line(
          [
            [310, 196],
            [330, 176]
          ],
          '#e0382f',
          6
        );
        K.txt('réglé sur 3,6 A', 180, 254, { s: 17, c: aC.ok });
        K.fl(310, 116, 310, 154, aC.or, 4);
      });
    });
  }
});

anim({
  id: 'inversion',
  m: 'moteurs',
  h: 'Démarrages et inversion',
  t: 'Les deux sens de marche',
  s: 'Deux phases échangées, et il repart à l’envers.',
  p: { e: 1, s: 1 },
  et: [
    {
      x: 'Un moteur triphasé tourne dans le sens où lui arrivent les *trois phases* : L1, L2, L3.',
      p: { e: 1, s: 1 }
    },
    { x: 'On échange *deux phases*, n’importe lesquelles. Il tourne dans l’autre sens.', p: { e: 2, s: -1 } },
    { x: 'Deux contacteurs font l’échange. *KM1* pour monter, *KM2* pour descendre.', p: { e: 3, s: 1 } },
    {
      x: 'Les deux en même temps, c’est un court-circuit. On les *verrouille* : quand l’un est fermé, il coupe la bobine de l’autre.',
      p: { e: 4, s: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      C = ['#c98a5a', '#5a6494', '#c9d4ee'];
    K.a = (K.a || 0) + K.dt * p.s * 6;
    const fl = (x, y, r, s) => {
      K.x.save();
      K.x.strokeStyle = aC.or;
      K.x.lineWidth = 6;
      K.x.beginPath();
      s > 0 ? K.x.arc(x, y, r, -2.4, -0.7) : K.x.arc(x, y, r, -2.44, -0.74);
      K.x.stroke();
      K.x.restore();
      const a = s > 0 ? -0.6 : -2.54;
      K.poly(
        [
          [0, -12],
          [16, 0],
          [0, 12]
        ].map(q => {
          const t = a + (s > 0 ? Math.PI / 2 : -Math.PI / 2),
            c = Math.cos(t),
            z = Math.sin(t);
          return [
            x + Math.cos(a) * r + (q[0] - 4) * c - q[1] * z,
            y + Math.sin(a) * r + (q[0] - 4) * z + q[1] * c
          ];
        }),
        aC.or
      );
    };
    if (e < 3) {
      [0, 1, 2].forEach(i => {
        const x = 110 + i * 70,
          j = p.s < 0 && i !== 1 ? 2 - i : i,
          X = 110 + j * 70;
        K.txt('L' + (i + 1), x, 16, { s: 17 });
        const P = [
          [x, 28],
          [x, 54],
          [X, 100],
          [X, 118],
          [180 + (X - 180) * 0.55, 150]
        ];
        K.fil(P, C[i], 7);
        K.flow(P, 1);
      });
      K.mot(180, 188, K.a, 56);
      fl(180, 188, 76, p.s);
      if (e === 2) K.txt('L1 et L3 échangées', 180, 270, { s: 15, c: aC.or });
    } else {
      const k = e === 4 ? 1 : p.s > 0 ? 1 : 2;
      [
        ['KM1', 90, 'monter', 1],
        ['KM2', 270, 'descendre', 2]
      ].forEach(([s, x, t, n]) => {
        const on = k === n;
        [-22, 0, 22].forEach((d, i) =>
          K.fil(
            [
              [x + d, 18],
              [x + d, 50]
            ],
            C[i],
            5
          )
        );
        K.box(x - 44, 50, 88, 52, { f: on ? aC.or : aC.carte, c: '#fff', r: 9 });
        K.txt(s, x, 69, { s: 20, c: on ? '#14204a' : '#fff' });
        K.txt(t, x, 89, { s: 13, c: on ? '#14204a' : '#a9b6dc' });
        [-22, 0, 22].forEach((d, i) => {
          const q = n === 1 ? i : 2 - i,
            P = [
              [x + d, 102],
              [x + d, 128 + i * 10],
              [158 + q * 22, 128 + i * 10],
              [158 + q * 22, 180]
            ];
          K.al(on ? 1 : 0.35, () => K.fil(P, C[i], 5));
          if (on) K.flow(P, 1);
        });
      });
      K.mot(180, 220, K.a, 40);
      fl(180, 220, 56, 1);
      K.al(aV(p.e, 4), () => {
        K.line(
          [
            [134, 76],
            [226, 76]
          ],
          '#ff8a7a',
          5
        );
        K.box(158, 56, 44, 40, { f: '#e0382f', c: '#fff', r: 8 });
        K.x.save();
        K.x.strokeStyle = '#fff';
        K.x.lineWidth = 5;
        K.x.beginPath();
        K.x.arc(180, 58, 12, Math.PI, 0);
        K.x.stroke();
        K.x.restore();
        K.rond(180, 75, 5, { f: '#fff' });
        K.txt('KM2 bloqué', 306, 126, { s: 14, c: '#ff9a8a' });
      });
    }
  }
});

anim({
  id: 'variateur',
  m: 'moteurs',
  h: 'Le variateur de vitesse, simplement',
  t: 'Le variateur',
  s: 'Régler la vitesse en réglant la fréquence.',
  p: { e: 1, f: 50 },
  et: [
    {
      x: 'Le réseau donne 50 hertz, toujours. Le moteur tourne donc toujours à la *même vitesse*.',
      p: { e: 1, f: 50 }
    },
    {
      x: 'Le *variateur* fabrique sa propre fréquence. À 25 hertz, le moteur tourne deux fois moins vite.',
      p: { e: 2, f: 25 }
    },
    {
      x: 'À toi de régler la fréquence.',
      p: { e: 3, f: 50 },
      r: { k: 'f', n: 'Fréquence', a: 5, b: 50, u: 'Hz' }
    },
    {
      x: 'Sur un ventilateur, 20 % de vitesse en moins, c’est *la moitié* de la puissance.',
      p: { e: 4, f: 40 }
    },
    {
      x: 'Attention : après la coupure, ses condensateurs restent *chargés* plusieurs minutes. On attend, puis on vérifie.',
      p: { e: 5, f: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      f = p.f / 50;
    K.a = (K.a || 0) + K.dt * f * 13;
    K.ph1 = (K.ph1 || 0) + K.dt * f * 9;
    K.courbe(12, 78, 86, 26, u => Math.sin(u * 18.85 - K.t * 9), aC.or, 4);
    K.txt('50 Hz', 55, 124, { s: 16 });
    K.txt('réseau', 55, 144, { s: 13, c: '#a9b6dc' });
    if (e > 1) {
      K.box(108, 34, 92, 130, { f: '#3a4676', c: '#c9d4ee', r: 10 });
      K.box(118, 46, 72, 34, { f: '#0a1230', r: 5 });
      K.txt(fr(rd(p.f, 0)) + ' Hz', 154, 63.5, { s: 17, c: e === 5 ? '#ff7a6a' : '#6fe39a' });
      K.rond(154, 114, 20, { f: '#dfe6f5', c: '#fff' });
      K.line(
        [
          [154, 114],
          [154 + Math.cos(f * 4.7 - 3.9) * 16, 114 + Math.sin(f * 4.7 - 3.9) * 16]
        ],
        '#e0382f',
        5
      );
      K.txt('variateur', 154, 150, { s: 13 });
      if (f > 0.02)
        K.courbe(208, 78, 56, 26, u => Math.sin(u * 12.57 * Math.max(0.25, f) - K.ph1), '#8fe0ff', 4);
    } else K.courbe(108, 78, 156, 26, u => Math.sin(u * 34 - K.t * 9), aC.or, 4);
    K.mot(308, 82, K.a, 40);
    K.txt((f > 0.02 ? '≈ ' : '') + dNum(Math.round((1450 * f) / 10) * 10) + ' tr/min', 302, 142, {
      s: 15,
      c: aC.or,
      max: 112
    });
    if (e === 4) {
      K.txt('vitesse', 60, 200, { s: 15 });
      K.jauge(100, 200, 200, 0.8, '#8fe0ff', '80 %');
      K.txt('puissance', 56, 234, { s: 15 });
      K.jauge(100, 234, 200, 0.51, aC.ok, '51 %');
      K.txt('0,8 × 0,8 × 0,8 = 0,51', 200, 262, { s: 14 });
    } else if (e === 5) {
      const u = 1 - ((K.t * 0.16) % 1);
      K.box(118, 182, 28, 66, { f: '#2347a0', c: '#fff', r: 6 });
      K.box(162, 182, 28, 66, { f: '#2347a0', c: '#fff', r: 6 });
      [132, 176].forEach(x => K.box(x - 9, 244 - 56 * u, 18, 56 * u, { f: '#ff7a6a', r: 3 }));
      K.txt('encore chargés', 270, 200, { s: 17, c: aC.ko });
      K.txt('attendre, puis VAT', 270, 228, { s: 15 });
    } else K.jauge(60, 214, 240, f, '#8fe0ff', 'vitesse');
  }
});

anim({
  id: 'volet',
  m: 'moteurs',
  h: 'Moteurs monophasés et volets roulants',
  t: 'Le volet roulant',
  s: 'Quatre fils, et jamais deux ordres à la fois.',
  p: { e: 1, h: 0.5, d: 0 },
  et: [
    {
      x: 'Quatre fils arrivent au moteur. Le *bleu* pour le neutre, le *vert-jaune* pour la terre.',
      p: { e: 1, h: 0.5, d: 0 }
    },
    { x: 'Et *deux phases de commande*. La première pour monter.', p: { e: 2, h: 0.08, d: 1 } },
    { x: 'La seconde pour descendre.', p: { e: 3, h: 1, d: -1 } },
    {
      x: 'Jamais les deux ensemble : l’interrupteur de volet l’*empêche*. Le moteur ne le supporterait pas.',
      p: { e: 4, h: 0.6, d: 0 }
    },
    {
      x: 'En haut et en bas, le moteur s’arrête tout seul. Ses *fins de course* sont à l’intérieur.',
      p: { e: 5, h: 0.08, d: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      H = 150 * p.h;
    K.box(196, 60, 140, 156, { f: '#8fc4ea', c: '#dfe6f5', r: 4, lw: 5 });
    K.line(
      [
        [266, 62],
        [266, 214]
      ],
      '#dfe6f5',
      4
    );
    for (let i = 0; i < H / 13; i++)
      K.box(199, 62 + i * 13, 134, 12, { f: i % 2 ? '#c9d2de' : '#dfe6f5', r: 2 });
    K.box(186, 26, 160, 36, { f: '#4a5a92', c: '#c9d4ee', r: 8 });
    K.a = (K.a || 0) + K.dt * p.d * 5;
    K.mot(266, 44, K.a, 15, '');
    K.txt('moteur', 316, 44, { s: 12 });
    const u = e === 2,
      d = e === 3;
    const F = [
      [aC.N, 30, 'neutre', e === 1],
      [aC.T, 38, 'terre', e === 1],
      ['#8a4b2a', 46, 'montée', u],
      ['#20222c', 54, 'descente', d]
    ];
    F.forEach(([c, y, s, on], i) => {
      const P = [
        [34 + i * 18, 150],
        [34 + i * 18, y],
        [188, y]
      ];
      K.fil(P, c, 5);
      if (on && i > 1) K.flow(P, 1.2);
      if (!i && (u || d)) K.flow(P, -1.2); // le retour, par le neutre
      if (on) K.lueur(110, y, 30, '#fff', 0.35);
    });
    K.box(20, 150, 90, 96, { f: '#eef2fb', c: '#aab7d6', r: 10 });
    [
      [u, 158, 1],
      [d, 204, -1]
    ].forEach(
      ([on, y, s]) => (
        K.box(30, y, 70, 36, { f: on ? aC.or : '#dbe2f2', c: '#aab7d6', r: 6 }),
        K.poly(
          s > 0
            ? [
                [65, y + 9],
                [77, y + 26],
                [53, y + 26]
              ]
            : [
                [65, y + 27],
                [77, y + 10],
                [53, y + 10]
              ],
          '#14204a'
        )
      )
    );
    const T = [
      'neutre et terre',
      'phase « montée »',
      'phase « descente »',
      'jamais les deux',
      'arrêt automatique'
    ][e - 1];
    K.txt(T, 236, 246, { s: 17, c: e === 4 ? aC.ko : aC.or });
    if (e === 4) K.non(150, 198, 1.7);
    if (e === 5) K.oui(150, 198, 1.5);
  }
});

anim({
  id: 'urgence',
  m: 'industriel',
  h: 'La commande : boutons, voyants, sécurité',
  t: 'L’arrêt d’urgence',
  s: 'Pourquoi il est rouge, accroché, et fermé au repos.',
  p: { e: 1, k: 0, f: 0 },
  et: [
    {
      x: 'Un coup de poing *rouge sur fond jaune*. On le voit de loin, on le frappe sans viser.',
      p: { e: 1, k: 0, f: 0 }
    },
    {
      x: 'Son contact est *fermé au repos*. Frappé, il s’ouvre : la machine s’arrête.',
      p: { e: 2, k: 1, f: 0 }
    },
    {
      x: 'Et si son fil est arraché ? Même effet : elle s’arrête aussi. C’est la *sécurité positive*.',
      p: { e: 3, k: 0, f: 1 }
    },
    { x: 'Il reste *accroché*. Pour le relâcher, il faut le tourner ou le tirer.', p: { e: 4, k: 1, f: 0 } },
    {
      x: 'Le relâcher ne redémarre *rien*. On vérifie la cause, on réarme, et on rappuie sur marche.',
      p: { e: 5, k: 0, f: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      ok = e === 1,
      c = ok ? aC.L : '#8a8aa0';
    K.box(28, 40, 124, 172, { f: '#ffcf1a', c: '#fff', r: 14 });
    K.box(68, 168, 44, 40, { f: '#c3cde4', r: 6 });
    K.rond(90, 104 + p.k * 14, 46, { f: '#a3221b' });
    K.rond(90, 98 + p.k * 18, 44, { f: '#e0382f', c: '#ff8a7a', lw: 4 });
    if (e === 4) {
      K.x.save();
      K.x.strokeStyle = '#fff';
      K.x.lineWidth = 6;
      K.x.beginPath();
      K.x.arc(90, 116, 26, 0.4 + Math.sin(K.t * 2) * 0.5, 4 + Math.sin(K.t * 2) * 0.5);
      K.x.stroke();
      K.x.restore();
    }
    if (e === 2) K.fl(90, 8, 90, 58, '#fff', 8);
    K.fil(
      [
        [190, 30],
        [190, p.f > 0.5 ? 56 : 84]
      ],
      aC.L,
      6
    );
    if (p.f > 0.5)
      (K.arc(190, 58, 204, 76, '#ff8a6a', 3),
        K.fil(
          [
            [196, 82],
            [190, 84]
          ],
          '#8a7a6a',
          5
        ));
    K.line(
      [
        [190, 86],
        [190 + (p.k > 0.4 ? 22 : 0), 122]
      ],
      '#fff',
      6
    );
    K.line(
      [
        [190, 90],
        [202, 90]
      ],
      '#fff',
      3
    );
    K.fil(
      [
        [190, 126],
        [190, 158]
      ],
      c,
      6
    );
    if (ok)
      K.flow(
        [
          [190, 30],
          [190, 158]
        ],
        1
      );
    K.box(160, 158, 62, 36, { f: ok ? aC.or : aC.carte, c: '#fff', r: 6 });
    K.txt('KM1', 191, 176, { s: 17, c: ok ? '#14204a' : '#fff' });
    K.a = (K.a || 0) + K.dt * (ok ? 7 : 0);
    K.mot(290, 110, K.a, 46);
    K.txt(ok ? 'en marche' : 'arrêté', 290, 176, { s: 18, c: ok ? aC.ok : aC.ko });
    K.txt(
      [
        'visible, facile à frapper',
        'contact ouvert',
        'fil coupé : arrêt aussi',
        'tourner pour déverrouiller',
        'il reste arrêté : appuyer sur marche'
      ][e - 1],
      180,
      244,
      { s: 17, c: aC.or }
    );
  }
});

anim({
  id: 'automate',
  m: 'industriel',
  h: "L'automate programmable (API)",
  t: 'Comment pense un automate',
  s: 'Lire, réfléchir, agir, recommencer.',
  p: { e: 1 },
  et: [
    {
      x: 'Un automate fait toujours la même chose, en boucle. D’abord, il *lit* ses entrées : boutons et capteurs.',
      p: { e: 1 }
    },
    { x: 'Ensuite, il *réfléchit* : il déroule son programme, ligne après ligne.', p: { e: 2 } },
    { x: 'Enfin, il *agit* : il allume ou il coupe ses sorties.', p: { e: 3 } },
    { x: 'Et il recommence, en quelques *millisecondes*. Pour nous, la réponse est immédiate.', p: { e: 4 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      q = e === 4 ? 1 + (Math.floor(K.t * 2.5) % 3) : e;
    K.box(106, 34, 148, 150, { f: '#dfe6f5', c: '#fff', r: 12 });
    K.txt('AUTOMATE', 180, 52, { s: 14, c: '#14204a' });
    K.box(122, 66, 116, 80, { f: '#0a1230', r: 6 });
    [0, 1, 2].forEach(i => {
      const y = 82 + i * 24,
        on = q === 2 && Math.floor(K.t * 4) % 3 === i;
      K.line(
        [
          [130, y],
          [230, y]
        ],
        on ? aC.or : '#4a5a92',
        2
      );
      K.line(
        [
          [152, y - 7],
          [152, y + 7]
        ],
        on ? aC.or : '#8a9ac2',
        3
      );
      K.line(
        [
          [162, y - 7],
          [162, y + 7]
        ],
        on ? aC.or : '#8a9ac2',
        3
      );
      K.rond(208, y, 7, { f: '#0a1230', c: on ? aC.or : '#8a9ac2', lw: 3 });
    });
    K.txt('24 V', 180, 166, { s: 14, c: '#14204a' });
    [
      ['bouton', 60],
      ['capteur', 104],
      ['fin de course', 148]
    ].forEach(([s, y], i) => {
      K.line(
        [
          [76, y],
          [108, y]
        ],
        q === 1 ? aC.or : '#6a7aa8',
        4
      );
      if (q === 1)
        K.flow(
          [
            [76, y],
            [108, y]
          ],
          1.4
        );
      K.box(6, y - 16, 72, 32, { f: i === 0 ? '#2fae63' : aC.carte, c: '#8a9ac2', r: 8 });
      K.txt(s, 42, y, { s: 13, max: 64 });
    });
    [
      ['moteur', 60],
      ['voyant', 104],
      ['vanne', 148]
    ].forEach(([s, y], i) => {
      const on = (q === 3 || e === 4) && i < 2;
      K.line(
        [
          [252, y],
          [284, y]
        ],
        on ? aC.or : '#6a7aa8',
        4
      );
      if (q === 3 && i < 2)
        K.flow(
          [
            [252, y],
            [284, y]
          ],
          1.4
        );
      K.box(282, y - 16, 72, 32, { f: on ? aC.or : aC.carte, c: '#8a9ac2', r: 8 });
      K.txt(s, 318, y, { s: 13, c: on ? '#14204a' : '#fff' });
    });
    ['LIRE', 'RÉFLÉCHIR', 'AGIR'].forEach(
      (s, i) => (
        K.carte(20 + i * 112, 206, 98, 38, s, q === i + 1, { s: 15 }),
        i < 2 && K.fl(120 + i * 112, 225, 130 + i * 112, 225, '#fff', 3)
      )
    );
    K.line(
      [
        [290, 250],
        [290, 266],
        [70, 266],
        [70, 252]
      ],
      e === 4 ? aC.or : '#4a5a92',
      4
    );
  }
});

anim({
  id: 'fibre',
  m: 'comm',
  h: 'La fibre optique',
  t: 'La fibre optique',
  s: 'De la lumière dans du verre.',
  p: { e: 1, c: 0 },
  et: [
    {
      x: 'Dans une fibre, pas de courant : de la *lumière*, guidée dans un cœur de verre plus fin qu’un cheveu.',
      p: { e: 1, c: 0 }
    },
    { x: 'Elle rebondit sur les bords et ne sort pas. C’est la *réflexion totale*.', p: { e: 2, c: 0 } },
    {
      x: 'Trop pliée, la lumière *s’échappe*. Voilà pourquoi on respecte le rayon de courbure.',
      p: { e: 3, c: 1 }
    },
    {
      x: 'Aucun parasite électrique ne la gêne. Mais on ne regarde *jamais* le bout : la lumière est invisible, et elle blesse l’œil.',
      p: { e: 4, c: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      droit = () => {
        K.box(10, 86, 340, 90, { f: '#3a5a9a60', c: '#8fb4ff', r: 6 });
        K.box(10, 110, 340, 42, { f: '#8fd4ff50', c: '#bfe6ff', r: 3 });
      };
    const zig = [];
    for (let i = 0; i <= 8; i++) zig.push([10 + i * 42.5, i % 2 ? 114 : 148]);
    if (e === 1 || e === 2) {
      droit();
      K.line(zig, '#ff5ad8', 4);
      K.flow(zig, 3, { c: '#ffb0f0', r: 5, gap: 60 });
      K.txt(e === 1 ? 'cœur : 9 millièmes de millimètre' : 'elle rebondit, elle ne sort pas', 180, 210, {
        s: 16,
        c: aC.or
      });
      K.txt('gaine optique', 74, 70, { s: 14 });
    }
    if (e === 3) {
      K.x.save();
      K.x.lineCap = 'butt';
      [
        ['#3a5a9a', 58],
        ['#8fd4ff', 30]
      ].forEach(([c, w]) => {
        K.x.strokeStyle = c;
        K.x.lineWidth = w;
        K.x.globalAlpha = 0.6;
        K.x.beginPath();
        K.x.moveTo(0, 190);
        K.x.lineTo(180, 190);
        K.x.arcTo(226, 190, 226, 140, 44);
        K.x.lineTo(226, 0);
        K.x.stroke();
      });
      K.x.restore();
      const P = [
        [0, 198],
        [44, 180],
        [88, 200],
        [132, 180],
        [172, 200],
        [206, 182]
      ];
      K.line(P, '#ff5ad8', 4);
      K.flow(P, 2.6, { c: '#ffb0f0', r: 5, gap: 50 });
      [
        [206, 182, 300, 214],
        [206, 182, 296, 172],
        [214, 176, 276, 250]
      ].forEach(q => K.fl(q[0], q[1], q[2], q[3], '#ff8ae0', 4));
      K.line(
        [
          [226, 150],
          [218, 100],
          [234, 50],
          [224, 4]
        ],
        '#ff5ad8',
        1.6
      );
      K.non(300, 100, 1.6);
      K.txt('la lumière s’échappe', 116, 250, { s: 17, c: aC.ko });
    }
    if (e === 4) {
      K.box(0, 112, 150, 44, { f: '#3a5a9a', c: '#8fb4ff', r: 6 });
      K.box(0, 126, 152, 16, { f: '#8fd4ff', r: 2 });
      K.poly(
        [
          [152, 130],
          [266, 108],
          [266, 160],
          [152, 138]
        ],
        '#ff5ad838'
      );
      K.x.save();
      K.x.fillStyle = '#fff';
      K.x.beginPath();
      K.x.ellipse(296, 134, 40, 24, 0, 0, 7);
      K.x.fill();
      K.x.restore();
      K.rond(284, 134, 15, { f: '#3a78c8' });
      K.rond(282, 134, 7, { f: '#14204a' });
      K.non(208, 134, 2);
      K.txt('ne regarde jamais le bout', 180, 220, { s: 18, c: aC.ko });
      K.arc(20, 60, 130, 70);
      K.txt('un parasite ? aucun effet', 90, 34, { s: 14 });
    }
  }
});

anim({
  id: 'rj45',
  m: 'comm',
  h: 'Câbler une prise RJ45, étape par étape',
  t: 'Câbler une prise RJ45',
  s: 'Les huit fils dans l’ordre.',
  p: { e: 1, n: 0 },
  et: [
    {
      x: 'Quatre paires, huit fils. On dégaine environ 4 centimètres, sans *entailler* les paires.',
      p: { e: 1, n: 0 }
    },
    { x: 'Il existe deux codes, A et B. On prend *le même* aux deux bouts. Voici le B.', p: { e: 2, n: 0 } },
    {
      x: 'Blanc-orange, orange. Blanc-vert, *bleu*. Blanc-bleu, *vert*. Blanc-marron, marron.',
      p: { e: 3, n: 8 }
    },
    {
      x: 'On numérote la prise et le panneau pareil, puis on *teste*. Deux fils inversés, et le réseau rame ou ne marche plus.',
      p: { e: 4, n: 8 }
    }
  ],
  d(K, p) {
    const C = [
        ['#ff9a3a', 1],
        ['#ff9a3a', 0],
        ['#4fc05a', 1],
        ['#3a78e0', 0],
        ['#3a78e0', 1],
        ['#4fc05a', 0],
        ['#9a6238', 1],
        ['#9a6238', 0]
      ],
      e = Math.round(p.e),
      brin = (P, [c, b], w = 9) => (
        K.line(P, b ? '#f4f6fc' : c, w, { cap: 'butt' }),
        b && K.line(P, c, w, { d: [7, 9], cap: 'butt' })
      );
    if (e === 1) {
      K.line(
        [
          [0, 140],
          [150, 140]
        ],
        '#8a93a5',
        58,
        { cap: 'butt' }
      );
      [
        [0, 1],
        [2, 5],
        [4, 3],
        [6, 7]
      ].forEach(([a, b], j) => {
        const y = 104 + j * 24,
          P = [],
          Q = [];
        for (let i = 0; i <= 40; i++) {
          const x = 150 + i * 4.6,
            s = Math.sin(i * 0.75) * 5,
            d = (y - 140) * Math.min(1, i / 9) + 140;
          P.push([x, d + s]);
          Q.push([x, d - s]);
        }
        brin(Q, C[a], 6);
        brin(P, C[b], 6);
      });
      K.fl(240, 226, 152, 226, aC.or, 4);
      K.fl(240, 226, 334, 226, aC.or, 4);
      K.txt('4 cm', 243, 248, { s: 18, c: aC.or });
      return;
    }
    K.box(36, 28, 288, 150, { f: '#ffffff18', c: '#c9d4ee', r: 12, lw: 3 });
    C.forEach((c, i) => {
      const x = 62 + i * 34,
        k = aClamp(p.n - i);
      K.box(x - 6, 36, 12, 34, { f: '#e3b04a', r: 2 });
      K.txt(String(i + 1), x, 88, { s: 16, c: '#a9b6dc' });
      K.al(k, () =>
        brin(
          [
            [x, 100],
            [x, 262 - 60 * (e === 4 ? 0 : 0)]
          ],
          c,
          16
        )
      );
    });
    K.al(
      aV(p.e, 2),
      () => (
        K.bul('T568A', 116, 220, { s: 20, f: '#8a9ac2' }),
        K.bul('T568B', 244, 220, { s: 20 }),
        K.oui(312, 220, 1)
      )
    );
    K.al(aV(p.e, 4), () => {
      const i = Math.floor(K.t * 3) % 9;
      K.lueur(62 + Math.min(7, i) * 34, 54, 34, '#6fe39a', 1);
      K.box(108, 118, 144, 46, { f: '#14204aee', c: aC.ok, r: 10 });
      K.txt(i > 7 ? 'câble bon' : 'fil ' + (i + 1) + ' : bon', 180, 141, { s: 18, c: aC.ok });
    });
  }
});

anim({
  id: 'cheminfibre',
  m: 'comm',
  h: 'De la rue à la box : le chemin de la fibre',
  t: 'De la rue à la box',
  s: 'PBO, PTO, jarretière : qui est qui ?',
  p: { e: 1 },
  et: [
    {
      x: 'Dans la rue ou dans l’immeuble, le *PBO* : le point de branchement, partagé par plusieurs logements.',
      p: { e: 1 }
    },
    { x: 'Un câble à fibre part vers le logement, dans un *fourreau* sans coude serré.', p: { e: 2 } },
    {
      x: 'Il arrive à la *PTO*, la prise optique, dans le coffret de communication ou juste à côté.',
      p: { e: 3 }
    },
    { x: 'Un petit cordon, la *jarretière*, relie la prise à la box.', p: { e: 4 } },
    {
      x: 'Et la box alimente le *tableau de brassage* : toutes les prises RJ45 de la maison sont connectées.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      B = (x, y, w, h, s, n, f) => (
        K.box(x, y, w, h, { f: e === n ? aC.or : f || '#dfe6f5', c: '#fff', r: 8 }),
        K.txt(s, x + w / 2, y + h / 2, { s: 16, c: '#14204a' })
      );
    K.poly(
      [
        [0, 236],
        [360, 236],
        [360, 280],
        [0, 280]
      ],
      '#4a3a2e'
    );
    K.line(
      [
        [116, 236],
        [116, 34],
        [350, 34],
        [350, 236]
      ],
      '#c9d2de',
      6
    );
    K.poly(
      [
        [100, 38],
        [233, 4],
        [360, 38]
      ],
      '#c8553d'
    );
    B(18, 120, 62, 46, 'PBO', 1);
    K.line(
      [
        [49, 166],
        [49, 236]
      ],
      '#8a9ac2',
      9
    );
    const F = [
      [49, 176],
      [49, 258],
      [150, 258],
      [150, 196]
    ];
    K.al(
      aG(p.e, 2),
      () => (K.line(F, '#4fae5a', 12), K.line(F, '#ff5ad8', 3), K.flow(F, 2, { c: '#ffb0f0' }))
    );
    K.al(aG(p.e, 3), () => B(126, 154, 50, 42, 'PTO', 3));
    K.al(
      aG(p.e, 4),
      () => (
        K.line(
          [
            [176, 174],
            [196, 190],
            [212, 174]
          ],
          '#ffe14a',
          4
        ),
        K.flow(
          [
            [176, 174],
            [196, 190],
            [212, 174]
          ],
          1.6,
          { c: '#ffb0f0' }
        ),
        B(210, 154, 48, 42, 'box', 4)
      )
    );
    K.al(aG(p.e, 5), () => {
      K.line(
        [
          [258, 174],
          [286, 174]
        ],
        '#4fb0ff',
        5
      );
      B(284, 148, 56, 54, '', 5);
      K.txt('brassage', 312, 175, { s: 11.5, c: '#14204a' });
      [
        [150, 70],
        [210, 70],
        [270, 70],
        [326, 70]
      ].forEach(
        ([x, y]) => (
          K.line(
            [
              [312, 148],
              [312, 108],
              [x, 108],
              [x, 84]
            ],
            '#4fb0ff',
            3
          ),
          K.flow(
            [
              [312, 148],
              [312, 108],
              [x, 108],
              [x, 84]
            ],
            1.4
          ),
          K.box(x - 13, y - 13, 26, 26, { f: '#fff', c: '#4fb0ff', r: 5 })
        )
      );
    });
    K.txt('rue', 24, 222, { s: 14, c: '#a9b6dc' });
    K.al(aV(p.e, 2), () => K.txt('fourreau', 240, 260, { s: 15, c: '#8fe0a8' }));
  }
});

anim({
  id: 'dali',
  m: 'gtb',
  h: 'Le bus DALI (éclairage)',
  t: 'DALI : chaque lampe a son nom',
  s: 'Changer l’ambiance sans tirer un fil.',
  p: { e: 1 },
  et: [
    {
      x: 'Avec DALI, chaque luminaire a une *adresse*, comme une maison dans une rue. Jusqu’à 64 sur une ligne.',
      p: { e: 1 }
    },
    {
      x: '*Deux fils* de bus suffisent, sans polarité. On envoie un message : « numéro 3, monte à 50 % ».',
      p: { e: 2 }
    },
    { x: 'On range les lampes en groupes, puis en *scènes* : réunion, projection, ménage.', p: { e: 3 } },
    { x: 'Changer d’ambiance ne demande aucun câble en plus. Tout est dans le *réglage*.', p: { e: 4 } },
    { x: 'Mais une lampe remplacée n’a plus d’adresse. Il faut la lui *redonner*.', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      sc = Math.floor(K.t / 1.8) % 3,
      S = [
        [1, 1, 1, 1, 1, 1],
        [0.05, 0.05, 0.3, 0.3, 0.05, 0.05],
        [0.7, 0.7, 0.2, 0.2, 0.7, 0.7]
      ];
    [aC.or, '#8fe0ff'].forEach((c, i) =>
      K.line(
        [
          [60, 150 + i * 9],
          [344, 150 + i * 9]
        ],
        c,
        4
      )
    );
    for (let i = 0; i < 6; i++) {
      const x = 84 + i * 48,
        k =
          e === 2
            ? i === 2
              ? 0.5
              : 0.08
            : e >= 3 && e < 5
              ? S[e === 3 ? 0 : sc][i]
              : e === 5
                ? i === 3
                  ? 0
                  : 0.8
                : 0.6;
      K.line(
        [
          [x - 4, 112],
          [x - 4, 150]
        ],
        aC.or,
        3
      );
      K.line(
        [
          [x + 4, 112],
          [x + 4, 159]
        ],
        '#8fe0ff',
        3
      );
      K.poly(
        [
          [x - 17, 82],
          [x + 17, 82],
          [x + 30, 82 + 60 * 0],
          [x + 17, 82]
        ],
        0
      );
      K.lueur(x, 66, 46, '#ffe08a', k);
      K.box(x - 19, 56, 38, 18, {
        f: `rgb(${90 + 165 * k},${100 + 140 * k},${140 + 40 * k})`,
        c: '#fff',
        r: 6
      });
      K.bul(e === 5 && i === 3 ? '?' : String(i + 1), x, 98, {
        s: 14,
        f: e === 3 ? (i < 2 || i > 3 ? '#ffb37a' : '#a8c8ff') : e === 5 && i === 3 ? '#ff8a7a' : aC.or
      });
    }
    K.box(8, 126, 54, 58, { f: '#3a4676', c: '#fff', r: 8 });
    K.txt('DALI', 35, 155, { s: 15 });
    if (e === 2) {
      const u = (K.t * 0.6) % 1,
        X = 62 + Math.min(1, u * 1.6) * 118;
      K.rond(X, 154, 9, { f: '#fff' });
      K.bul('n° 3 : 50 %', 180, 206, { s: 18 });
    }
    K.al(
      aV(p.e, 3),
      () => (
        K.bul('groupe fenêtres', 100, 210, { s: 15, f: '#ffb37a' }),
        K.bul('groupe centre', 258, 210, { s: 15, f: '#a8c8ff' })
      )
    );
    K.al(aV(p.e, 4), () =>
      ['réunion', 'projection', 'ambiance'].forEach((s, i) =>
        K.carte(26 + i * 106, 200, 98, 38, s, sc === i, { s: 15 })
      )
    );
    K.al(aV(p.e, 5), () => K.txt('à réadresser', 228, 210, { s: 18, c: aC.ko }));
    K.al(aV(p.e, 1), () => K.txt('de 1 à 64 adresses', 190, 210, { s: 17, c: aC.or }));
  }
});

anim({
  id: 'lumierejour',
  m: 'gtb',
  h: 'Les fonctions qui font économiser',
  t: 'Suivre la lumière du jour',
  s: 'N’allumer que ce qui manque.',
  p: { e: 1, s: 20, o: 1 },
  et: [
    {
      x: 'Un bureau a besoin de *500 lux*, toute la journée. Le soleil, lui, change sans arrêt.',
      p: { e: 1, s: 20, o: 1 }
    },
    {
      x: 'Un capteur mesure la lumière, et les lampes ne donnent que *ce qui manque*.',
      p: { e: 2, s: 65, o: 1 }
    },
    {
      x: 'Fais lever le soleil : les lampes baissent toutes seules.',
      p: { e: 3, s: 40, o: 1 },
      r: { k: 's', n: 'Soleil', a: 0, b: 100, u: '%' }
    },
    {
      x: 'Et quand il n’y a personne, tout *s’éteint*. Même idée pour le chauffage, et pour l’air neuf.',
      p: { e: 4, s: 30, o: 0 }
    }
  ],
  d(K, p) {
    const s = p.s / 100,
      sol = 500 * s,
      lam = Math.max(0, 500 - sol) * p.o;
    K.box(10, 36, 118, 122, {
      f: `rgb(${30 + 110 * s},${50 + 140 * s},${90 + 140 * s})`,
      c: '#dfe6f5',
      r: 4,
      lw: 5
    });
    K.lueur(70, 140 - s * 84, 60, '#ffd23d', 0.3 + s * 0.7);
    K.rond(70, 140 - s * 84, 15, { f: '#ffd23d' });
    K.poly(
      [
        [128, 40],
        [128, 156],
        [262, 226],
        [170, 226]
      ],
      'rgba(255,225,130,' + 0.5 * s + ')'
    );
    K.box(196, 20, 92, 15, {
      f: `rgb(${100 + (155 * lam) / 500},${110 + (130 * lam) / 500},130)`,
      c: '#fff',
      r: 6
    });
    K.poly(
      [
        [200, 36],
        [284, 36],
        [330, 200],
        [156, 200]
      ],
      'rgba(255,235,160,' + (0.5 * lam) / 500 + ')'
    );
    K.rond(160, 26, 8, { f: '#6fe39a', c: '#fff' });
    K.txt('capteur', 160, 48, { s: 12 });
    K.box(160, 176, 160, 10, { f: '#a8764a', r: 3 });
    K.line(
      [
        [176, 186],
        [176, 226]
      ],
      '#8a5a34',
      7
    );
    K.line(
      [
        [304, 186],
        [304, 226]
      ],
      '#8a5a34',
      7
    );
    K.box(214, 142, 46, 32, { f: '#14204a', c: '#c9d4ee', r: 4 });
    K.al(p.o, () => K.perso(296, 226, { s: 1.05 }));
    K.jauge(16, 200, 116, s, '#ffcf4a', 'soleil ' + Math.round(sol) + ' lux');
    K.jauge(16, 224, 116, lam / 500, '#fff2b0', 'lampes ' + Math.round(lam) + ' lux');
    K.txt(p.o > 0.5 ? Math.round(sol + lam) + ' lux sur le bureau' : 'personne : lampes éteintes', 226, 254, {
      s: 16,
      c: p.o > 0.5 ? aC.ok : aC.or
    });
  }
});
