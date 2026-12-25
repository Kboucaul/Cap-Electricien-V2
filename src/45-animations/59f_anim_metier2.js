/** Cours animés, suite : protections, câbles, éclairage, schémas (voir 58_anim_moteur.js) */

anim({
  id: 'fusible',
  m: 'protections',
  h: 'Les fusibles',
  t: 'Le fusible',
  s: 'Un fil qui se sacrifie.',
  p: { e: 1, i: 0.4, f: 0 },
  et: [
    {
      x: 'Dans la cartouche, il y a un *fil très fin*. Tout le courant du circuit passe par lui.',
      p: { e: 1, i: 0.4, f: 0 }
    },
    {
      x: 'Trop de courant ? Ce fil chauffe plus vite que tous les autres, et il *fond*. Le circuit est coupé.',
      p: { e: 2, i: 1, f: 1 }
    },
    {
      x: 'Il ne sert qu’une fois. On cherche d’abord la cause, puis on le remplace par le *même calibre*.',
      p: { e: 3, i: 0, f: 1 }
    },
    {
      x: '*gG* : usage général, surcharges et courts-circuits. *aM* : pour les moteurs, courts-circuits seulement, avec un relais thermique à côté.',
      p: { e: 4, i: 0.4, f: 0 }
    }
  ],
  d(K, p) {
    const f = p.f,
      k = p.i * (1 - f * 0);
    K.al(1 - aV(p.e, 4), () => {
      K.fil(
        [
          [10, 120],
          [70, 120]
        ],
        aC.L,
        9
      );
      K.fil(
        [
          [290, 120],
          [350, 120]
        ],
        f > 0.5 ? '#7a6a5e' : aC.L,
        9
      );
      K.box(64, 84, 46, 72, { f: '#e3b04a', c: '#fff0b8', r: 7 });
      K.box(250, 84, 46, 72, { f: '#e3b04a', c: '#fff0b8', r: 7 });
      K.box(108, 88, 144, 64, { f: '#ffffff26', c: '#ffffffb0', r: 4 });
      const c = `rgb(255,${220 - 130 * k},${170 - 130 * k})`;
      if (f < 0.5)
        (K.lueur(180, 120, 90, '#ff7a1f', Math.max(0, k - 0.3)),
          K.line(
            [
              [110, 120],
              [150, 114],
              [180, 126],
              [210, 114],
              [250, 120]
            ],
            c,
            4
          ),
          K.flow(
            [
              [10, 120],
              [350, 120]
            ],
            0.4 + k * 1.6
          ));
      else {
        K.line(
          [
            [110, 120],
            [150, 114],
            [160, 118]
          ],
          '#a86a4a',
          4
        );
        K.line(
          [
            [250, 120],
            [210, 114],
            [202, 119]
          ],
          '#a86a4a',
          4
        );
        [
          [166, 128],
          [182, 134],
          [196, 127]
        ].forEach((q, i) => K.rond(q[0], q[1], 4 + (i % 2), { f: '#ffb03d' }));
      }
    });
    K.al(aV(p.e, 1), () => K.txt('fil fin', 180, 180, { s: 16, c: aC.or }));
    K.al(aV(p.e, 2), () => K.txt('fondu : circuit coupé', 180, 186, { s: 18, c: aC.ko }));
    K.al(
      aV(p.e, 3),
      () => (
        K.bul('16 A', 110, 210, { s: 18 }),
        K.fl(144, 210, 206, 210, '#fff', 4),
        K.bul('16 A', 240, 210, { s: 18 }),
        K.oui(292, 210, 1.1),
        K.txt('jamais plus gros, jamais un bout de fil', 180, 246, { s: 14 })
      )
    );
    K.al(aV(p.e, 4), () =>
      [
        ['gG', 'usage général', ['surcharge', 'court-circuit'], '#ffd23d'],
        ['aM', 'moteurs', ['court-circuit', '+ relais thermique'], '#a8c8ff']
      ].forEach(([s, t, L, c], i) => {
        const x = 22 + i * 164;
        K.box(x, 28, 152, 222, { f: aC.carte, c, r: 14 });
        K.box(x + 46, 44, 60, 78, { f: '#fbf6ea', r: 6 });
        K.box(x + 46, 40, 60, 18, { f: '#e3b04a', r: 4 });
        K.box(x + 46, 108, 60, 18, { f: '#e3b04a', r: 4 });
        K.txt(s, x + 76, 84, { s: 24, c: '#14204a' });
        K.txt(t, x + 76, 150, { s: 16, c });
        L.forEach(
          (q, j) => (
            K.oui(x + 18, 182 + j * 32, 0.6),
            K.txt(q, x + 32, 182 + j * 32, { s: 13.5, a: 'left', max: 114 })
          )
        );
      })
    );
  }
});

anim({
  id: 'courbes',
  m: 'protections',
  h: "Lire la face avant d'un disjoncteur",
  t: 'Que veut dire C16 ?',
  s: 'La courbe et le calibre.',
  p: { e: 1, i: 1 },
  et: [
    { x: 'Sur la face avant, on lit *C16*. Deux informations dans trois signes.', p: { e: 1, i: 1 } },
    { x: '*16*, c’est le calibre : le courant qu’il laisse passer sans jamais couper.', p: { e: 2, i: 1 } },
    {
      x: '*C*, c’est la courbe : à partir de combien il coupe d’un coup, sans attendre. En C, entre 5 et 10 fois le calibre.',
      p: { e: 3, i: 7 }
    },
    {
      x: 'La courbe *B* coupe plus tôt, entre 3 et 5 fois. La courbe *D* plus tard, pour les moteurs qui démarrent fort.',
      p: { e: 4, i: 7 }
    },
    {
      x: 'Règle le courant et regarde ce qui se passe.',
      p: { e: 5 },
      r: { k: 'i', n: 'Courant', a: 0.5, b: 14, pas: 0.5, u: 'fois 16 A' }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.box(14, 30, 112, 220, { f: '#eef2fb', c: '#aab7d6', r: 10 });
    K.box(26, 50, 88, 46, { f: e === 1 ? aC.or : '#fff', c: '#aab7d6', r: 7 });
    K.txt('C', 50, 74, { s: 30, c: e === 3 || e === 4 ? '#e0382f' : '#14204a' });
    K.txt('16', 84, 74, { s: 30, c: e === 2 ? '#e0382f' : '#14204a' });
    K.txt('230 V ~', 70, 112, { s: 13, c: '#14204a' });
    K.box(42, 126, 56, 22, { f: '#fff', c: '#14204a', r: 2, lw: 2 });
    K.txt('4500', 70, 137.5, { s: 14, c: '#14204a' });
    const off = e === 5 && p.i > 1.2;
    K.box(46, 168, 48, 62, { f: '#c3cde4', r: 7 });
    K.box(52, off ? 202 : 174, 36, 24, { f: off ? '#e0382f' : '#2456c5', r: 5 });
    const X = v => 146 + Math.min(1, v / 20) * 200,
      y0 = 226;
    K.line(
      [
        [146, 40],
        [146, y0],
        [350, y0]
      ],
      '#8a9ac2',
      3
    );
    K.txt('temps', 168, 30, { s: 12.5, c: '#a9b6dc' });
    K.txt('courant (× calibre)', 262, 262, { s: 12.5, c: '#a9b6dc' });
    [1, 5, 10, 20].forEach(v => K.txt(v, X(v), 242, { s: 12.5, c: '#a9b6dc' }));
    const zone = (a, b, c, s, on) =>
      K.al(on, () => {
        K.poly(
          [
            [X(a), 206],
            [X(b), 206],
            [X(b), y0 - 2],
            [X(a), y0 - 2]
          ],
          c
        );
        K.poly(
          [
            [X(a), 60 + a * 9],
            [X(b), 60 + b * 5],
            [X(b), 206],
            [X(a), 206]
          ],
          c + '60'
        );
        K.txt(s, (X(a) + X(b)) / 2, 180, { s: 22, c: '#fff' });
      });
    K.courbe(X(1.3), 180, X(5) - X(1.3), 95, u => Math.pow(1 - u, 2.4) + 0.32, aC.or, 4);
    zone(5, 10, '#ffb03d', 'C', aG(p.e, 3));
    zone(3, 5, '#6fe39a', 'B', aG(p.e, 4));
    zone(10, 20, '#ff6b5a', 'D', aG(p.e, 4));
    K.al(
      aV(p.e, 2),
      () => (
        K.line(
          [
            [X(1), 50],
            [X(1), y0]
          ],
          '#6fe39a',
          4,
          { d: [7, 6] }
        ),
        K.txt('16 A : il tient', 262, 100, { s: 16, c: aC.ok })
      )
    );
    K.al(aV(p.e, 5), () => {
      const x = X(p.i);
      K.line(
        [
          [x, 40],
          [x, y0]
        ],
        '#fff',
        4
      );
      K.bul(fr(rd(p.i * 16, 0)) + ' A', Math.min(316, Math.max(176, x)), 44, { s: 15 });
      K.bul(
        p.i <= 1.1
          ? 'il laisse passer'
          : p.i < 5
            ? 'il chauffe, puis coupe'
            : p.i < 10
              ? 'il coupe d’un coup, ou presque'
              : 'coupure immédiate',
        254,
        80,
        { s: 12, f: p.i <= 1.1 ? aC.ok : aC.ko, c: p.i <= 1.1 ? '#14204a' : '#fff' }
      );
    });
  }
});

anim({
  id: 'selectivite',
  m: 'protections',
  h: 'Parafoudre et sélectivité',
  t: 'La sélectivité',
  s: 'Que toute la maison ne soit pas dans le noir.',
  p: { e: 1 },
  et: [
    { x: 'Un court-circuit dans une prise du séjour. Qui doit couper ?', p: { e: 1 } },
    {
      x: '*Seulement* le disjoncteur juste au-dessus du défaut. Le reste de la maison garde son courant : c’est la sélectivité.',
      p: { e: 2 }
    },
    { x: 'Sans elle, c’est l’appareil de tête qui saute. Tout s’éteint, même le congélateur.', p: { e: 3 } },
    {
      x: 'Pour les différentiels, celui de tête est réglé à 500 mA et marqué *S* : il attend un peu, et laisse couper les 30 mA.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      tout = e === 3,
      c = [e !== 2 && e !== 4 && !tout ? 1 : 1, 1, 1],
      X = [90, 180, 270],
      def = e < 4;
    const g = tout ? 0 : 1,
      m = i => (g && !(i === 0 && e >= 2) ? 1 : 0);
    K.fil(
      [
        [180, 6],
        [180, 40]
      ],
      aC.L,
      8
    );
    K.fil(
      [
        [180, 90],
        [180, 112]
      ],
      g ? aC.L : '#6a6a78',
      8
    );
    K.fil(
      [
        [90, 112],
        [270, 112]
      ],
      g ? aC.L : '#6a6a78',
      8
    );
    X.forEach((x, i) => {
      K.fil(
        [
          [x, 112],
          [x, 124]
        ],
        g ? aC.L : '#6a6a78',
        6
      );
      K.fil(
        [
          [x, 182],
          [x, 214]
        ],
        m(i) ? aC.L : '#6a6a78',
        6
      );
      if (m(i))
        K.flow(
          [
            [x, 182],
            [x, 214]
          ],
          0.8
        );
      K.mod(x, 153, m(i), e === 4 ? '30 mA' : ['16 A', '16 A', '10 A'][i], { w: 44, h: 60 });
      K.box(x - 38, 214, 76, 50, { f: m(i) ? '#ffe9a8' : '#2a3050', c: m(i) ? '#ffd23d' : '#4a5a92', r: 8 });
      K.txt(['séjour', 'cuisine', 'chambre'][i], x, 240, { s: 14, c: m(i) ? '#14204a' : '#8a9ac2' });
    });
    K.mod(180, 62, g, e === 4 ? '500 mA S' : '45 A', { w: 60, h: 58, s: 11 });
    if (e === 1) (K.arc(74, 216, 108, 232, '#fff', 4), K.lueur(90, 224, 60, '#ff7a1f', 0.9));
    if (e === 2) (K.oui(136, 152, 1), K.txt('lui seul', 36, 152, { s: 15, c: aC.ok }));
    if (e === 3) (K.non(236, 60, 1.2), K.txt('tout est coupé', 306, 60, { s: 14, c: aC.ko }));
    if (e === 4)
      (K.txt('attend', 256, 62, { s: 15, c: aC.or }),
        K.txt('coupe vite', 36, 138, { s: 13, c: aC.ok }),
        K.oui(36, 162, 0.8));
  }
});

anim({
  id: 'ip',
  m: 'protections',
  h: 'Indices de protection IP et IK',
  t: 'IP et IK',
  s: 'La poussière, l’eau, les coups.',
  p: { e: 1 },
  et: [
    {
      x: 'Le *premier* chiffre d’un IP : les solides. 2 arrête un doigt, 4 un petit fil, 6 toute la poussière.',
      p: { e: 1 }
    },
    {
      x: 'Le *deuxième* chiffre : l’eau. 4 pour les projections, 5 pour le jet, 7 pour une immersion courte.',
      p: { e: 2 }
    },
    {
      x: 'Donc *IP44* : ni petit fil, ni projections d’eau. C’est le bon choix pour un extérieur abrité.',
      p: { e: 3 }
    },
    { x: '*IK*, c’est la résistance aux coups. De 0 à 10 : IK10 supporte un choc de 20 joules.', p: { e: 4 } }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.al(aV(p.e, 1, 2, 3), () => {
      K.txt('IP', 66, 62, { s: 50 });
      [
        [128, e === 1 || e === 3],
        [188, e === 2 || e === 3]
      ].forEach(([x, on]) => {
        K.box(x - 26, 28, 52, 66, { f: on ? aC.or : aC.carte, c: '#fff', r: 10 });
        K.txt('4', x, 63, { s: 46, c: on ? '#14204a' : '#fff' });
      });
    });
    const boite = (x, y) => (
      K.box(x - 40, y - 34, 80, 68, { f: '#dfe6f5', c: '#fff', r: 10 }),
      K.rond(x, y, 18, { f: '#aab7d6' }),
      K.rond(x, y, 7, { f: '#6a7487' })
    );
    K.al(aV(p.e, 1), () => {
      [
        ['2', 'un doigt'],
        ['4', 'un fil de 1 mm'],
        ['6', 'la poussière']
      ].forEach(([n, s], i) => {
        const y = 132 + i * 48;
        K.bul(n, 36, y, { s: 20 });
        K.txt(s, 62, y, { s: 15, a: 'left' });
        const q = (Math.sin(K.t * 2 + i) + 1) * 9;
        if (i === 0)
          K.line(
            [
              [196 + q, y],
              [250 + q, y]
            ],
            '#e0aa80',
            18
          );
        if (i === 1)
          K.line(
            [
              [196 + q, y],
              [262 + q, y]
            ],
            '#c9d4ee',
            4
          );
        if (i === 2)
          for (let j = 0; j < 14; j++)
            K.rond(200 + ((j * 23 + K.t * 22) % 80), y - 14 + ((j * 13) % 28), 1.8, { f: '#d9c39a' });
        K.box(290, y - 21, 52, 42, { f: '#dfe6f5', c: '#fff', r: 7 });
        K.non(290, y, 0.6);
      });
    });
    K.al(aV(p.e, 2), () => {
      [
        ['4', 'projections'],
        ['5', 'jet d’eau'],
        ['7', 'immersion']
      ].forEach(([n, s], i) => {
        const y = 132 + i * 48;
        K.bul(n, 36, y, { s: 20 });
        K.txt(s, 62, y, { s: 15, a: 'left' });
        if (i === 2) K.box(270, y - 25, 82, 50, { f: '#2f7dff90', r: 6 });
        K.box(290, y - 19, 44, 38, { f: '#dfe6f5', c: '#fff', r: 7 });
        if (i === 0)
          for (let j = 0; j < 8; j++)
            K.rond(210 + ((j * 29 + K.t * 60) % 78), y - 18 + ((j * 11) % 36), 3, { f: '#6fc4ff' });
        if (i === 1)
          for (let j = 0; j < 3; j++)
            K.flow(
              [
                [190, y],
                [288, y - 10 + j * 10]
              ],
              3,
              { c: '#6fc4ff', gap: 9, r: 3 }
            );
      });
    });
    K.al(aV(p.e, 3), () => {
      boite(180, 180);
      for (let j = 0; j < 18; j++) {
        const u = (K.t * 0.9 + j * 0.37) % 1;
        K.rond(60 + j * 14 + u * 20, 118 + u * 130, 2.6, { f: '#6fc4ff' });
      }
      K.oui(238, 156, 1.2);
      K.txt('dehors, sous un abri', 180, 256, { s: 16, c: aC.ok });
    });
    K.al(aV(p.e, 4), () => {
      const u = Math.abs(Math.sin(K.t * 2.4));
      boite(200, 170);
      K.x.save();
      K.x.translate(70, 178);
      K.x.rotate(-0.2 - (1 - u) * 0.9);
      K.box(0, -5, 74, 10, { f: '#a8764a', r: 4 });
      K.box(64, -24, 26, 48, { f: '#8a9ac2', c: '#fff', r: 5 });
      K.x.restore();
      if (u > 0.93) K.ecl(164, 150, 16, '#fff');
      K.txt('IK10', 180, 60, { s: 50, c: aC.or });
      K.txt('20 joules : 5 kg qui tombent de 40 cm', 180, 250, { s: 15 });
    });
  }
});

anim({
  id: 'classes',
  m: 'protections',
  h: 'Classes de protection des appareils',
  t: 'Classe I, II, III',
  s: 'Trois façons de ne pas s’électriser.',
  p: { e: 1 },
  et: [
    {
      x: '*Classe un* : carcasse en métal, reliée à la terre. Si un fil la touche, le courant file par le vert-jaune.',
      p: { e: 1 }
    },
    {
      x: '*Classe deux* : le double carré. Deux épaisseurs d’isolant, et pas de terre du tout.',
      p: { e: 2 }
    },
    {
      x: '*Classe trois* : très basse tension de sécurité, 50 volts au plus. Même en touchant, le courant reste faible.',
      p: { e: 3 }
    },
    {
      x: 'La classe zéro n’avait ni terre ni double isolation. Elle est *interdite* dans les installations neuves.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    ['I', 'II', 'III', '0'].forEach((s, i) =>
      K.carte(40 + i * 72, 12, 62, 36, s, e === i + 1, { s: 19, f: i === 3 ? '#ff9a8a' : 0 })
    );
    K.al(aV(p.e, 1), () => {
      K.box(120, 84, 120, 120, { f: '#c9d2de', c: '#fff', r: 10, lw: 4 });
      K.rond(180, 146, 36, { f: '#8fb4d8', c: '#6a7487' });
      K.fil(
        [
          [60, 110],
          [140, 110]
        ],
        aC.L
      );
      K.arc(140, 110, 124, 96, '#ff8a6a');
      K.fil(
        [
          [230, 200],
          [290, 200],
          [290, 236]
        ],
        aC.T
      );
      K.flow(
        [
          [60, 110],
          [126, 110],
          [126, 200],
          [290, 200],
          [290, 236]
        ],
        1.4
      );
      K.terre(290, 240);
      K.txt('masse reliée à la terre', 150, 246, { s: 15, c: aC.T });
    });
    K.al(aV(p.e, 2), () => {
      K.box(96, 84, 168, 120, { f: '#ff9a3a', r: 26 });
      K.box(112, 100, 136, 88, { f: '#ffd9a8', r: 18 });
      K.box(130, 118, 100, 52, { f: '#c9d2de', c: '#8a9ac2', r: 8 });
      K.fil(
        [
          [40, 144],
          [150, 144]
        ],
        aC.L
      );
      K.txt('isolant 1', 180, 109, { s: 12, c: '#14204a' });
      K.txt('isolant 2', 180, 92.5, { s: 12, c: '#14204a' });
      K.box(290, 122, 44, 44, { f: 0, c: '#fff', r: 2, lw: 4 });
      K.box(301, 133, 22, 22, { f: 0, c: '#fff', r: 1, lw: 4 });
      K.txt('perceuse, sèche-cheveux, lampe de chevet', 180, 240, { s: 14 });
    });
    K.al(aV(p.e, 3), () => {
      K.box(40, 100, 96, 90, { f: '#4a5f9c', c: '#c9d4ee', r: 10 });
      K.txt('230 V', 88, 126, { s: 15 });
      K.txt('12 V', 88, 164, { s: 19, c: aC.ok });
      K.fil(
        [
          [136, 152],
          [238, 152]
        ],
        '#e0382f',
        5
      );
      K.fil(
        [
          [136, 172],
          [252, 172]
        ],
        '#4a5a92',
        5
      );
      K.flow(
        [
          [136, 152],
          [256, 152],
          [256, 172],
          [136, 172]
        ],
        0.7
      );
      K.lampe(256, 148, 0.8, 22);
      K.poly(
        [
          [310, 112],
          [340, 142],
          [310, 172],
          [280, 142]
        ].map(q => [q[0] + 14, q[1] - 10]),
        0,
        '#fff',
        3
      );
      K.txt('III', 324, 132, { s: 17 });
      K.txt('50 V au plus, par un transformateur de sécurité', 180, 236, { s: 14, c: aC.ok });
    });
    K.al(aV(p.e, 4), () => {
      K.lampe(180, 130, 0.4, 32);
      K.fil(
        [
          [60, 200],
          [150, 200],
          [180, 170]
        ],
        '#8a7a6a'
      );
      K.non(180, 136, 3.2);
      K.txt('à remplacer', 180, 240, { s: 18, c: aC.ko });
    });
  }
});

anim({
  id: 'typesdiff',
  m: 'protections',
  h: 'Choisir le type de différentiel sans hésiter',
  t: 'Type AC, A, F ou B ?',
  s: 'Le différentiel voit-il ce défaut ?',
  p: { e: 0 },
  et: [
    {
      x: 'Un défaut n’a pas toujours la même forme. Chaque type de différentiel sait en *reconnaître* certaines.',
      p: { e: 0 }
    },
    {
      x: 'Type *AC* : les défauts en belle vague alternative. Pour l’éclairage et les prises ordinaires.',
      p: { e: 1 }
    },
    {
      x: 'Type *A* : aussi les vagues coupées en morceaux par l’électronique. Plaque de cuisson, lave-linge, recharge du véhicule.',
      p: { e: 2 }
    },
    {
      x: 'Type *F* : pour les appareils à variateur qui font déclencher un type A sans vrai défaut.',
      p: { e: 3 }
    },
    {
      x: 'Type *B* : même un défaut en courant continu bien lisse. Certaines bornes et certains onduleurs l’exigent.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const F = [
        u => Math.sin(u * 18.85),
        u => Math.max(0, Math.sin(u * 18.85)),
        u => Math.sin(u * 18.85) * 0.6 + Math.sin(u * 95) * 0.36,
        () => 0.55
      ],
      N = ['AC', 'A', 'F', 'B'],
      C = ['alternatif', 'redressé', 'variateur', 'continu lisse'];
    N.forEach((s, i) => {
      const y = 38 + i * 62,
        on = p.e > i + 0.5;
      K.box(12, y - 24, 60, 50, { f: Math.round(p.e) === i + 1 ? aC.or : aC.carte, c: '#4a5a92', r: 10 });
      K.txt(s, 42, y + 1.5, { s: 21, c: Math.round(p.e) === i + 1 ? '#14204a' : '#fff' });
      K.box(84, y - 24, 200, 50, { f: '#0a1230', r: 8 });
      K.al(on ? 1 : 0.35, () => K.courbe(94, y + 1, 180, 17, F[i], on ? aC.ok : '#8a9ac2', 3));
      K.txt(C[i], 278, y - 15, { s: 11, c: '#a9b6dc', a: 'right' });
      if (p.e > 0.5) on ? K.oui(316, y, 1.1) : K.non(316, y, 1.1);
    });
  }
});

anim({
  id: 'couleurs',
  m: 'cables',
  h: 'Le code couleur (obligatoire)',
  t: 'Le code des couleurs',
  s: 'Trois rôles, trois couleurs.',
  p: { e: 1 },
  et: [
    { x: 'Le *bleu clair*, c’est le neutre. Seulement le neutre.', p: { e: 1 } },
    { x: 'Le *vert-jaune*, c’est la protection. Jamais rien d’autre, même pour dépanner.', p: { e: 2 } },
    { x: 'La *phase*, c’est toute autre couleur : marron, noir, rouge, gris.', p: { e: 3 } },
    {
      x: 'Pour les retours de lampe et les navettes, on prend souvent orange ou violet. Ça évite de *chercher* plus tard.',
      p: { e: 4 }
    },
    {
      x: 'Mais dans une vieille maison, la couleur peut mentir. On *vérifie* toujours avec un VAT.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      L = [
        ['Neutre', [aC.N], 1],
        ['Terre', [aC.T], 2],
        ['Phase', ['#8a4b2a', '#20222c', '#d8332a', '#8a93a5'], 3],
        ['Retour', ['#ff8a1f', '#a86ae0'], 4]
      ];
    L.forEach(([s, C, n], i) => {
      const y = 38 + i * 58,
        on = e === n || e === 5;
      K.al(on ? 1 : 0.4, () => {
        K.txt(s, 14, y, { s: 18, a: 'left', c: on ? aC.or : '#fff' });
        C.forEach((c, j) => {
          const h = C.length > 1 ? (C.length > 2 ? 11 : 18) : 22,
            yy = y + (j - (C.length - 1) / 2) * (C.length > 2 ? 13 : 21);
          K.line(
            [
              [100, yy],
              [300, yy]
            ],
            c,
            h,
            { cap: 'butt' }
          );
          if (c === aC.T)
            K.line(
              [
                [100, yy],
                [300, yy]
              ],
              '#ffe14a',
              9,
              { d: [16, 12], cap: 'butt' }
            );
          K.line(
            [
              [100, yy - h * 0.28],
              [300, yy - h * 0.28]
            ],
            '#ffffff50',
            h * 0.16,
            { cap: 'butt' }
          );
          K.line(
            [
              [300, yy],
              [330, yy]
            ],
            '#e8a060',
            h * 0.55,
            { cap: 'butt' }
          );
        });
      });
    });
    K.al(aV(p.e, 5), () => {
      K.x.fillStyle = '#101a3ac0';
      K.x.fillRect(0, 0, 360, 280);
      K.fil(
        [
          [20, 170],
          [150, 170]
        ],
        aC.N,
        12
      );
      K.line(
        [
          [150, 170],
          [176, 170]
        ],
        '#e8a060',
        7
      );
      K.box(196, 96, 60, 120, { f: '#ffcf1a', c: '#fff', r: 12 });
      K.line(
        [
          [196, 190],
          [176, 170]
        ],
        '#e0382f',
        6
      );
      ['400', '230', '50'].forEach(
        (s, i) => (
          K.rond(214, 118 + i * 24, 7, { f: i ? '#ff3a2a' : '#7a2a1a' }),
          K.txt(s, 240, 118 + i * 24, { s: 13, c: '#14204a' })
        )
      );
      K.txt('un bleu sous 230 volts : ça existe !', 180, 246, { s: 16, c: aC.ko });
    });
  }
});

anim({
  id: 'h07v',
  m: 'cables',
  h: 'Lire une désignation harmonisée (ex. H07V-U)',
  t: 'H07V-U, lettre par lettre',
  s: 'Le nom d’un fil dit tout.',
  p: { e: 1 },
  et: [
    { x: '*H* : harmonisé. Le même fil partout en Europe.', p: { e: 1 } },
    { x: '*07* : il est fait pour 450 et 750 volts. 05, ce serait 300 et 500.', p: { e: 2 } },
    { x: '*V* : son isolant est en PVC. R, ce serait du caoutchouc.', p: { e: 3 } },
    {
      x: '*U* : un seul brin rigide. R : plusieurs brins rigides. K : souple, pour les tableaux.',
      p: { e: 4 }
    },
    { x: 'Et sur un câble, *3G2,5* : trois conducteurs, dont un vert-jaune, de 2,5 mm².', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      z = aV(p.e, 5);
    K.al(1 - z, () => {
      [
        ['H', 34, 48],
        ['07', 92, 62],
        ['V', 156, 48],
        ['-U', 218, 62]
      ].forEach(([s, x, w], i) => {
        K.box(x, 26, w, 62, {
          f: e === i + 1 ? aC.or : aC.carte,
          c: e === i + 1 ? '#fff' : '#4a5a92',
          r: 11
        });
        K.txt(s, x + w / 2, 58, { s: 34, c: e === i + 1 ? '#14204a' : '#fff' });
      });
      if (e < 4) {
        K.line(
          [
            [30, 168],
            [250, 168]
          ],
          '#2f8fdc',
          e === 3 ? 52 : 44,
          { cap: 'butt' }
        );
        K.line(
          [
            [30, 154],
            [250, 154]
          ],
          '#ffffff40',
          7,
          { cap: 'butt' }
        );
        K.line(
          [
            [250, 168],
            [330, 168]
          ],
          '#d9814a',
          22
        );
        K.al(aV(p.e, 3), () => K.bul('isolant PVC', 140, 168, { s: 16 }));
        K.al(aV(p.e, 2), () => K.bul('450 / 750 V', 140, 168, { s: 18 }));
        K.al(aV(p.e, 1), () => K.bul('norme européenne', 140, 168, { s: 16 }));
      }
      K.al(aV(p.e, 4), () =>
        [
          ['U', 'un brin', 1],
          ['R', 'câblé rigide', 7],
          ['K', 'souple', 30]
        ].forEach(([s, t, n], i) => {
          const x = 66 + i * 114,
            y = 164;
          K.rond(x, y, 40, { f: '#2f8fdc', c: '#a8d4ff' });
          if (n === 1) K.rond(x, y, 27, { f: '#d9814a' });
          else if (n === 7)
            (K.rond(x, y, 10, { f: '#d9814a' }),
              [0, 1, 2, 3, 4, 5].forEach(k =>
                K.rond(x + Math.cos(k * 1.047) * 19, y + Math.sin(k * 1.047) * 19, 9.5, { f: '#e08a50' })
              ));
          else
            for (let k = 0; k < 34; k++)
              K.rond(
                x + Math.cos(k * 2.4) * Math.sqrt(k) * 4.7,
                y + Math.sin(k * 2.4) * Math.sqrt(k) * 4.7,
                3.4,
                { f: k % 2 ? '#d9814a' : '#f0a060' }
              );
          K.txt(s, x, 224, { s: 22, c: i ? '#fff' : aC.or });
          K.txt(t, x, 248, { s: 13.5 });
        })
      );
    });
    K.al(z, () => {
      K.txt('3 G 2,5', 180, 48, { s: 42, c: aC.or });
      K.rond(180, 156, 66, { f: '#20222c', c: '#6a7487', lw: 6 });
      [
        ['#8a4b2a', -26, 14],
        [aC.N, 26, 14],
        [aC.T, 0, -28]
      ].forEach(
        ([c, x, y]) => (
          K.rond(180 + x, 156 + y, 23, { f: c }),
          c === aC.T &&
            K.line(
              [
                [180 + x - 20, 156 + y + 8],
                [180 + x + 20, 156 + y - 8]
              ],
              '#ffe14a',
              9
            ),
          K.rond(180 + x, 156 + y, 11, { f: '#e8a060' })
        )
      );
      K.txt('3 fils', 62, 130, { s: 17 });
      K.txt('G : avec la terre', 296, 110, { s: 14, max: 118 });
      K.txt('2,5 mm²', 298, 190, { s: 17 });
      K.txt('un X à la place du G : pas de vert-jaune', 180, 252, { s: 14 });
    });
  }
});

anim({
  id: 'remplissage',
  m: 'cables',
  h: 'Les canalisations',
  t: 'Un tiers, pas plus',
  s: 'Remplir une gaine.',
  p: { n: 3, e: 1 },
  et: [
    {
      x: 'Une gaine de 20 millimètres. On y tire trois fils de 2,5 mm² : ils glissent bien.',
      p: { n: 3, e: 1 }
    },
    { x: 'La règle : les fils n’occupent pas plus d’*un tiers* de la place.', p: { n: 4, e: 2 } },
    {
      x: 'Trop de fils ? Ça coince au tirage, l’isolant se blesse, et la chaleur ne sort plus.',
      p: { n: 7, e: 3 }
    },
    {
      x: 'Essaie : à partir de combien de fils dépasse-t-on le tiers ?',
      p: { e: 4 },
      r: { k: 'n', n: 'Fils de 2,5 mm²', a: 1, b: 7 }
    }
  ],
  d(K, p) {
    // gaine Ø 20 : intérieur ≈ 14,1 mm ; fil 2,5 mm² isolé ≈ 3,9 mm de diamètre
    const n = Math.round(p.n),
      R = 100,
      r = (3.9 / 14.1) * R,
      k = (n * 3.9 * 3.9) / (14.1 * 14.1),
      C = ['#8a4b2a', aC.N, aC.T, '#d8332a', '#20222c', '#ff8a1f', '#a86ae0'];
    K.rond(124, 140, R + 16, { f: '#3a5a9a', c: '#6f9ae0', lw: 5 });
    K.rond(124, 140, R, { f: '#0a1230' });
    // les fils s'empilent en quinconce, du bas vers le haut
    const P = [];
    for (let q = 0; q < 4; q++)
      for (let c = -3; c <= 3; c++) {
        const px = (c * 2 + (q % 2 ? 0 : 1)) * r,
          py = 66 - q * r * 1.74;
        if (Math.hypot(px, py) <= R - r + 1) P.push([px, py]);
      }
    P.sort((a, b) => b[1] - a[1] || Math.abs(a[0]) - Math.abs(b[0]));
    P.slice(0, n).forEach((q, i) => {
      K.rond(124 + q[0], 140 + q[1], r, { f: C[i % 7], c: '#00000060', lw: 1.5 });
      K.rond(124 + q[0], 140 + q[1], r * 0.5, { f: '#e8a060' });
    });
    const bad = k > 0.34;
    K.txt(Math.round(k * 100) + ' %', 298, 92, { s: 40, c: bad ? aC.ko : aC.ok });
    K.txt('de la place', 298, 124, { s: 15 });
    bad ? K.non(298, 170, 1.7) : K.oui(298, 170, 1.7);
    K.txt('limite : 33 %', 298, 222, { s: 16, c: aC.or });
  }
});

anim({
  id: 'connexion',
  m: 'cables',
  h: 'Une connexion réussie se voit et se tire',
  t: 'Une bonne connexion',
  s: 'Dénuder, brancher, tirer.',
  p: { e: 1, x: 0 },
  et: [
    {
      x: 'On dénude à la *bonne longueur*, celle qui est dessinée sur la borne. Souvent autour de 11 millimètres.',
      p: { e: 1, x: 0 }
    },
    {
      x: 'Trop court : le contact est mauvais. Trop long : le cuivre dépasse, et on peut le toucher.',
      p: { e: 2, x: 0 }
    },
    { x: 'On enfonce jusqu’au bout. L’isolant arrive *au ras* de la borne.', p: { e: 3, x: 1 } },
    { x: 'Et on *tire* sur chaque fil. S’il vient, c’était un futur incendie.', p: { e: 4, x: 1 } },
    {
      x: 'Le tout dans une boîte fermée et *accessible*. Deux fils torsadés sous du ruban : interdit.',
      p: { e: 5, x: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    const fil = (y, d, nu, c = '#d8332a') => (
      K.line(
        [
          [-10, y],
          [150 + d, y]
        ],
        c,
        26,
        { cap: 'butt' }
      ),
      K.line(
        [
          [-10, y - 7],
          [150 + d, y - 7]
        ],
        '#ffffff45',
        4,
        { cap: 'butt' }
      ),
      K.line(
        [
          [150 + d, y],
          [150 + d + nu, y]
        ],
        '#e8a060',
        13,
        { cap: 'butt' }
      )
    );
    const borne = y => (
      K.box(222, y - 36, 100, 72, { f: '#ffffff30', c: '#dfe6f5', r: 9, lw: 3 }),
      K.box(236, y - 50, 60, 22, { f: '#ff7a1f', r: 6 }),
      K.line(
        [
          [248, y + 14],
          [300, y + 8]
        ],
        '#c9d4ee',
        5
      )
    );
    K.al(
      aV(p.e, 1),
      () => (
        fil(140, 0, 62),
        borne(140),
        K.fl(150, 184, 212, 184, aC.or, 4),
        K.fl(212, 184, 150, 184, aC.or, 4),
        K.txt('11 mm', 181, 206, { s: 18, c: aC.or })
      )
    );
    K.al(aV(p.e, 2), () => {
      fil(76, 80, 22);
      borne(76);
      K.non(344, 76, 0.8);
      K.txt('trop court', 60, 112, { s: 15, c: aC.ko });
      fil(206, 38, 100);
      borne(206);
      K.non(344, 206, 0.8);
      K.txt('trop long', 60, 242, { s: 15, c: aC.ko });
      K.lueur(204, 206, 34, '#ff3a3a', 0.8);
    });
    K.al(aV(p.e, 3, 4), () => {
      const t = e === 4 ? Math.max(0, Math.sin(K.t * 5)) * -5 : 0;
      fil(140, -88 + p.x * 160 + t, 62);
      borne(140);
      if (e === 3)
        (K.line(
          [
            [222, 90],
            [222, 190]
          ],
          aC.ok,
          3,
          { d: [6, 5] }
        ),
          K.txt('au ras', 222, 210, { s: 17, c: aC.ok }));
      if (e === 4)
        (K.fl(120, 196, 40, 196, aC.or, 7),
          K.txt('tire !', 80, 224, { s: 20, c: aC.or }),
          K.oui(272, 214, 1.4));
    });
    K.al(aV(p.e, 5), () => {
      K.box(30, 50, 136, 136, { f: '#3a5a9a', c: '#8fb4ff', r: 18, lw: 5 });
      ['#8a4b2a', aC.N, aC.T].forEach(
        (c, i) => (
          K.fil(
            [
              [10, 84 + i * 32],
              [70, 84 + i * 32]
            ],
            c,
            7
          ),
          K.box(66, 74 + i * 32, 38, 20, { f: '#ffffffd0', r: 5 }),
          K.fil(
            [
              [104, 84 + i * 32],
              [186, 84 + i * 32]
            ],
            c,
            7
          )
        )
      );
      K.oui(98, 212, 1.4);
      K.line(
        [
          [210, 110],
          [270, 120]
        ],
        '#d8332a',
        10
      );
      K.line(
        [
          [210, 150],
          [270, 130]
        ],
        '#d8332a',
        10
      );
      K.box(262, 108, 70, 32, { f: '#20222c', r: 14 });
      [0, 1, 2, 3].forEach(i =>
        K.line(
          [
            [276 + i * 13, 110],
            [270 + i * 13, 138]
          ],
          '#4a4f60',
          3
        )
      );
      K.non(280, 212, 1.4);
      K.txt('ruban : interdit', 280, 246, { s: 15, c: aC.ko });
      K.txt('boîte accessible', 98, 246, { s: 15, c: aC.ok });
    });
  }
});

anim({
  id: 'enterre',
  m: 'cables',
  h: 'Fourreaux et réseaux enterrés',
  t: 'Enterrer un câble',
  s: 'La bonne profondeur, et le grillage rouge.',
  p: { h: 0, e: 1, r: 0 },
  et: [
    {
      x: 'Pour alimenter un portail ou un abri, on creuse une *tranchée* : au moins 50 centimètres de profondeur.',
      p: { h: 1, e: 1, r: 0 }
    },
    { x: 'Sous un passage de voitures, on descend à *85 centimètres*.', p: { h: 1.7, e: 2, r: 0 } },
    { x: 'Le câble est protégé par un *fourreau rouge*, couleur de l’électricité.', p: { h: 1, e: 3, r: 0 } },
    {
      x: 'Vingt centimètres au-dessus, un *grillage rouge*. Celui qui creusera demain sera prévenu avant de toucher.',
      p: { h: 1, e: 4, r: 1 }
    }
  ],
  d(K, p) {
    const y0 = 72,
      yb = y0 + 34 + p.h * 90,
      e = Math.round(p.e);
    K.poly(
      [
        [0, y0],
        [360, y0],
        [360, 280],
        [0, 280]
      ],
      '#5a4030'
    );
    for (let i = 0; i < 26; i++)
      K.rond((i * 53) % 360, y0 + 16 + ((i * 37) % 190), 3 + (i % 3), { f: '#6e5140' });
    K.line(
      [
        [0, y0],
        [360, y0]
      ],
      e === 2 ? '#8a9ac2' : '#5fb04a',
      9
    );
    K.poly(
      [
        [118, y0 - 4],
        [242, y0 - 4],
        [226, yb + 22],
        [134, yb + 22]
      ],
      '#1a1410'
    );
    K.poly(
      [
        [134, yb + 4],
        [226, yb + 4],
        [226, yb + 22],
        [134, yb + 22]
      ],
      '#d9b878'
    );
    K.al(
      e >= 3 ? 1 : 0.9,
      () => (
        K.rond(180, yb - 6, 19, { f: '#d8332a', c: '#ff8a7a', lw: 4 }),
        K.rond(180, yb - 6, 10, { f: '#20222c' }),
        [
          [-4, 2],
          [4, 2],
          [0, -4]
        ].forEach((q, i) => K.rond(180 + q[0], yb - 6 + q[1], 3, { f: [aC.N, '#8a4b2a', aC.T][i] }))
      )
    );
    K.al(p.r, () => {
      const y = yb - 56;
      for (let i = 0; i < 9; i++)
        (K.line(
          [
            [130 + i * 12, y - 5],
            [136 + i * 12, y + 5]
          ],
          '#ff4a3a',
          3
        ),
          K.line(
            [
              [136 + i * 12, y - 5],
              [130 + i * 12, y + 5]
            ],
            '#ff4a3a',
            3
          ));
      K.txt('grillage', 290, y, { s: 16, c: '#ff9a8a' });
      K.fl(256, y, 240, y, '#ff9a8a', 3);
    });
    K.fl(84, y0 + 6, 84, yb - 6, '#fff', 4);
    K.bul(e === 2 ? '85 cm' : '50 cm', 52, (y0 + yb) / 2, { s: 17 });
    if (e === 2) {
      K.box(210, 26, 104, 26, { f: '#2456c5', r: 9 });
      K.box(230, 8, 60, 24, { f: '#4f7ad8', r: 9 });
      [232, 292].forEach(x => K.rond(x, 56, 11, { f: '#14182a', c: '#c9d4ee' }));
    } else K.maison(48, y0 - 4, 54, 0.6);
    K.al(aV(p.e, 3), () => K.txt('fourreau rouge', 290, yb - 6, { s: 15, c: '#ff9a8a' }));
  }
});

anim({
  id: 'double',
  m: 'eclairage',
  h: 'Double allumage (DA)',
  t: 'Le double allumage',
  s: 'Deux lampes, un seul endroit.',
  p: { a: 1, b: 0, e: 1 },
  et: [
    {
      x: 'Un seul boîtier, *deux boutons*. La phase arrive une seule fois, sur la borne L.',
      p: { a: 0, b: 0, e: 1 }
    },
    {
      x: 'Le bouton de gauche envoie la phase vers la première lampe, par le *premier retour*.',
      p: { a: 1, b: 0, e: 2 }
    },
    {
      x: 'Le bouton de droite vers la deuxième, par *l’autre retour*. On met deux couleurs différentes.',
      p: { a: 0, b: 1, e: 3 }
    },
    {
      x: 'Le neutre et la terre, eux, vont directement aux deux lampes. Ils ne passent *jamais* par l’interrupteur.',
      p: { a: 1, b: 1, e: 4 }
    }
  ],
  d(K, p) {
    const a = p.a > 0.5,
      b = p.b > 0.5;
    K.txt('L', 14, 196, { s: 16, c: aC.L });
    K.txt('N', 14, 36, { s: 16, c: aC.N });
    K.fil(
      [
        [26, 196],
        [70, 196]
      ],
      aC.L
    );
    K.flow(
      [
        [26, 196],
        [70, 196]
      ],
      p.a + p.b > 0.5 ? 1 : 0
    );
    K.fil(
      [
        [26, 36],
        [300, 36],
        [300, 74]
      ],
      aC.N,
      5
    );
    K.fil(
      [
        [200, 36],
        [200, 74]
      ],
      aC.N,
      5
    );
    K.fil(
      [
        [134, 178],
        [200, 178],
        [200, 118]
      ],
      '#ff9a3a'
    );
    K.fil(
      [
        [134, 214],
        [300, 214],
        [300, 118]
      ],
      '#a86ae0'
    );
    if (a)
      K.flow(
        [
          [134, 178],
          [200, 178],
          [200, 118]
        ],
        1
      );
    if (b)
      K.flow(
        [
          [134, 214],
          [300, 214],
          [300, 118]
        ],
        1
      );
    if (a || b)
      K.arbre(
        [
          [26, 36],
          [200, 36]
        ],
        [
          a && [
            [
              [200, 36],
              [200, 74]
            ]
          ],
          b && [
            [
              [200, 36],
              [300, 36],
              [300, 74]
            ]
          ]
        ],
        -1
      );
    K.lampe(200, 94, p.a, 19);
    K.lampe(300, 94, p.b, 19);
    K.box(64, 152, 76, 88, { f: '#eef2fb', c: '#aab7d6', r: 9 });
    [
      [p.a, 70],
      [p.b, 103]
    ].forEach(
      ([k, x]) => (
        K.box(x, 160, 31, 72, { f: k > 0.5 ? '#c3cde4' : '#fff', c: '#aab7d6', r: 5 }),
        K.line(
          [
            [x + 8, k > 0.5 ? 222 : 170],
            [x + 23, k > 0.5 ? 222 : 170]
          ],
          '#8a9ac2',
          3
        )
      )
    );
    K.al(aV(p.e, 2), () => K.txt('retour 1', 170, 160, { s: 14, c: '#ffb067' }));
    K.al(aV(p.e, 3), () => K.txt('retour 2', 226, 232, { s: 14, c: '#c79bff' }));
    K.al(aV(p.e, 4), () => K.txt('neutre direct', 110, 20, { s: 14, c: aC.N }));
  }
});

anim({
  id: 'permut',
  m: 'eclairage',
  h: 'Permutateur',
  t: 'Le permutateur',
  s: 'Commander une lampe de trois endroits.',
  p: { a: 0, x: 0, b: 0, e: 1 },
  et: [
    {
      x: 'Un va-et-vient, c’est deux endroits. Pour un *troisième*, on ajoute un permutateur au milieu.',
      p: { a: 0, x: 0, b: 0, e: 1 }
    },
    {
      x: 'Il a quatre bornes. Dans une position, les navettes passent *tout droit*.',
      p: { a: 0, x: 0, b: 0, e: 2 }
    },
    { x: 'Dans l’autre, il les *croise*. Le chemin change, la lampe aussi.', p: { a: 0, x: 1, b: 0, e: 3 } },
    {
      x: 'N’importe lequel des trois peut rallumer. Au-delà de trois endroits, le *télérupteur* est plus simple.',
      p: { a: 1, x: 1, b: 0, e: 4 }
    }
  ],
  d(K, p) {
    const a = p.a > 0.5 ? 1 : 0,
      x = p.x > 0.5 ? 1 : 0,
      b = p.b > 0.5 ? 1 : 0,
      Y = [110, 170],
      milieu = x ? 1 - a : a,
      on = milieu === b;
    K.txt('L', 12, 140, { s: 16, c: aC.L });
    K.fil(
      [
        [24, 140],
        [52, 140]
      ],
      aC.L
    );
    [0, 1].forEach(
      i => (
        K.fil(
          [
            [84, Y[i]],
            [146, Y[i]]
          ],
          aC.R,
          5
        ),
        K.fil(
          [
            [214, Y[i]],
            [262, Y[i]]
          ],
          '#ff9a3a',
          5
        )
      )
    );
    K.fil(
      [
        [294, 140],
        [324, 140],
        [324, 78]
      ],
      '#ff9a3a'
    );
    K.box(142, 86, 76, 108, { f: '#eef2fb', c: '#aab7d6', r: 9 });
    [0, 1].forEach(i =>
      K.line(
        [
          [150, Y[i]],
          [210, x ? Y[1 - i] : Y[i]]
        ],
        i === a ? '#e07a1a' : '#8a9ac2',
        6
      )
    );
    [150, 210].forEach(q => Y.forEach(y => K.rond(q, y, 5, { f: '#14204a' })));
    K.line(
      [
        [54, 140],
        [84, Y[a]]
      ],
      '#fff',
      6
    );
    K.line(
      [
        [292, 140],
        [262, Y[b]]
      ],
      '#fff',
      6
    );
    [
      [54, 140],
      [292, 140]
    ].forEach(q => K.rond(q[0], q[1], 6, { f: aC.or, c: '#fff', lw: 2 }));
    if (on)
      K.flow(
        [
          [24, 140],
          [54, 140],
          [84, Y[a]],
          [150, Y[a]],
          [210, Y[milieu]],
          [262, Y[b]],
          [292, 140],
          [324, 140],
          [324, 78]
        ],
        1.1
      );
    K.k = (K.k || 0) + ((on ? 1 : 0) - (K.k || 0)) * Math.min(1, (K.dt || 1) * 9);
    K.lampe(324, 54, K.dt ? K.k : on ? 1 : 0, 20);
    K.txt('va-et-vient', 60, 208, { s: 13 });
    K.txt('permutateur', 180, 216, { s: 15, c: aC.or });
    K.txt('va-et-vient', 288, 208, { s: 13 });
    K.al(aV(p.e, 2), () => K.txt('tout droit', 180, 66, { s: 16, c: aC.ok }));
    K.al(aV(p.e, 3), () => K.txt('croisé', 180, 66, { s: 16, c: aC.or }));
    K.al(aV(p.e, 4), () => K.txt('cette fois, c’est le premier qui rallume', 170, 250, { s: 14, c: aC.ok }));
  }
});

anim({
  id: 'minuterie',
  m: 'eclairage',
  h: 'Minuterie',
  t: 'La minuterie',
  s: 'La lumière de l’escalier.',
  p: { e: 1, k: 0, l: 0 },
  et: [
    {
      x: 'Dans une cage d’escalier, on met un *bouton-poussoir* à chaque étage. Ils sont tous en parallèle.',
      p: { e: 1, k: 0, l: 0 }
    },
    {
      x: 'N’importe lequel lance la minuterie. Elle allume, et elle *compte* le temps.',
      p: { e: 2, k: 0.4, l: 1 }
    },
    {
      x: 'Avant la fin, certaines *clignotent* : c’est le préavis. On a le temps de rappuyer.',
      p: { e: 3, k: 0.88, l: 1 }
    },
    {
      x: 'Puis elle éteint toute seule. Une position *marche forcée* garde la lumière pour le ménage ou l’entretien.',
      p: { e: 4, k: 1, l: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      l = e === 3 ? (Math.sin(K.t * 7) > 0 ? 1 : 0.15) : p.l;
    [0, 1, 2].forEach(i => {
      const y = 246 - i * 78;
      K.line(
        [
          [14, y],
          [110, y]
        ],
        '#8a9ac2',
        6
      );
      if (i < 2)
        K.line(
          [
            [110, y],
            [130, y - 20],
            [130, y - 20],
            [150, y - 39],
            [150, y - 39],
            [172, y - 58],
            [172, y - 78],
            [110, y - 78]
          ].slice(0, 6),
          '#6a7aa8',
          5
        );
      K.lampe(34, y - 52, l, 11);
      K.rond(92, y - 32, 9, { f: e === 2 && i === 0 ? aC.or : '#dfe6f5', c: '#fff' });
      if (i === 0 && e <= 2) K.perso(64, y - 2, { s: 0.62, va: e === 2 ? [88, y - 32] : 0 });
    });
    K.box(204, 52, 136, 186, { f: '#eef2fb', c: '#aab7d6', r: 12 });
    K.txt('MINUTERIE', 272, 74, { s: 16, c: '#14204a' });
    K.rond(272, 138, 44, { f: '#fff', c: '#14204a', lw: 4 });
    K.x.save();
    K.x.fillStyle = e === 3 ? '#ff9a3a' : '#ffd23d';
    K.x.beginPath();
    K.x.moveTo(272, 138);
    K.x.arc(272, 138, 38, -Math.PI / 2 + p.k * Math.PI * 2, Math.PI * 1.5);
    K.x.fill();
    K.x.restore();
    K.line(
      [
        [272, 138],
        [272 + Math.cos(p.k * 6.283 - 1.571) * 34, 138 + Math.sin(p.k * 6.283 - 1.571) * 34]
      ],
      '#e0382f',
      5
    );
    K.txt(e === 1 ? 'en attente' : e === 4 ? 'éteint' : e === 3 ? 'préavis !' : 'ça compte', 272, 204, {
      s: 16,
      c: '#14204a'
    });
    K.txt('3 min', 272, 224, { s: 13, c: '#4a5a92' });
  }
});

anim({
  id: 'detecteur',
  m: 'eclairage',
  h: 'Autres commandes',
  t: 'Le détecteur de mouvement',
  s: 'Il voit la chaleur qui bouge.',
  p: { e: 1, x: 0, n: 0 },
  et: [
    {
      x: 'Il ne filme pas. Il sent la *chaleur* qui se déplace devant lui : c’est l’infrarouge.',
      p: { e: 1, x: 0.35, n: 1 }
    },
    { x: 'Quelqu’un passe d’une zone à l’autre : il *allume*.', p: { e: 2, x: 0.75, n: 1 } },
    {
      x: 'Trois réglages. La *durée* d’allumage, la *sensibilité*, et le seuil de *lumière*, pour ne rien faire en plein jour.',
      p: { e: 3, x: 0.75, n: 0 }
    },
    {
      x: 'Évite de le viser sur un radiateur, une route ou un arbre qui bouge : il s’allumerait *pour rien*.',
      p: { e: 4, x: 0.2, n: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      on = e === 2;
    K.poly(
      [
        [0, 0],
        [360, 0],
        [360, 240],
        [0, 240]
      ],
      `rgb(${16 + (1 - p.n) * 90},${26 + (1 - p.n) * 130},${58 + (1 - p.n) * 150})`
    );
    K.line(
      [
        [0, 242],
        [360, 242]
      ],
      '#5fb04a',
      8
    );
    if (p.n < 0.5) K.rond(322, 44, 22, { f: '#ffd23d' });
    K.box(0, 60, 26, 182, { f: '#c9d2de', r: 0 });
    K.rond(36, 92, 14, { f: '#fff', c: '#8a9ac2' });
    for (let i = 0; i < 5; i++)
      K.poly(
        [
          [42, 92],
          [90 + i * 52, 238],
          [116 + i * 52, 238]
        ],
        i % 2 ? '#ff6a4a26' : '#ff6a4a4a'
      );
    K.lampe(40, 44, on ? 1 : 0, 15);
    if (on)
      K.poly(
        [
          [40, 56],
          [70, 238],
          [330, 238]
        ],
        '#ffe9a826'
      );
    if (e < 4) {
      const x = 90 + p.x * 230;
      K.lueur(x, 200, 54, '#ff5a2a', 0.8);
      K.perso(x, 240, { s: 1.15 });
    } else {
      K.box(150, 196, 60, 42, { f: '#e8e8ee', r: 5 });
      [0, 1, 2, 3].forEach(i =>
        K.line(
          [
            [162 + i * 12, 202],
            [162 + i * 12, 232]
          ],
          '#ff7a4a',
          5
        )
      );
      const w = Math.sin(K.t * 2) * 10;
      K.line(
        [
          [292, 240],
          [292 + w * 0.3, 180]
        ],
        '#7a5232',
        9
      );
      K.rond(292 + w, 164, 32, { f: '#4a9a3a' });
      K.non(180, 176, 1.1);
      K.non(292 + w, 122, 1.1);
    }
    K.al(aV(p.e, 3), () =>
      [
        ['durée', 0.6],
        ['sensibilité', 0.4],
        ['lumière', 0.8]
      ].forEach(([s, a], i) => {
        const x = 100 + i * 90,
          y = 74;
        K.box(x - 40, y - 46, 80, 92, { f: '#101a3ae0', c: aC.or, r: 12 });
        K.rond(x, y - 8, 22, { f: '#dfe6f5', c: '#fff' });
        K.line(
          [
            [x, y - 8],
            [x + Math.cos(a * 5 - 3.6) * 17, y - 8 + Math.sin(a * 5 - 3.6) * 17]
          ],
          '#e0382f',
          5
        );
        K.txt(s, x, y + 30, { s: 13 });
      })
    );
  }
});

anim({
  id: 'combienlux',
  m: 'eclairage',
  h: 'Combien de lumière dans la pièce ?',
  t: 'Combien de spots faut-il ?',
  s: 'Le calcul, pas à pas.',
  p: { e: 1, s: 12, k: 0 },
  et: [
    { x: 'Une cuisine de 12 m². On veut *300 lux* sur le plan de travail.', p: { e: 1, s: 12, k: 0 } },
    {
      x: 'Une partie de la lumière se perd sur les murs et le plafond. On compte qu’il en arrive *60 %*.',
      p: { e: 2, s: 12, k: 0 }
    },
    { x: '300 fois 12, divisé par 0,6 : il faut *6 000 lumens*.', p: { e: 3, s: 12, k: 0 } },
    {
      x: 'Avec des spots de 500 lumens, il en faut *12*. Change la surface pour voir.',
      p: { e: 4, k: 1 },
      r: { k: 's', n: 'Surface', a: 4, b: 24, u: 'm²' }
    }
  ],
  d(K, p) {
    const n = Math.ceil((300 * Math.round(p.s)) / 0.6 / 500 - 0.001),
      k = p.k,
      w = 110 + p.s * 4.2;
    K.poly(
      [
        [180 - w * 0.62, 60],
        [180 + w * 0.62, 60],
        [180 + w, 196],
        [180 - w, 196]
      ],
      '#2a3868',
      '#4a5a92'
    );
    K.box(180 - w * 0.55, 172, w * 1.1, 16, { f: '#dfe6f5', r: 4 });
    K.box(180 - w * 0.55, 186, w * 1.1, 34, { f: '#a8764a', r: 4 });
    const m = p.k > 0.4 ? n : 3;
    for (let i = 0; i < m; i++) {
      const c = Math.ceil(m / 2),
        r = Math.floor(i / c),
        x = 180 + ((i % c) - (Math.min(c, m - r * c) - 1) / 2) * Math.min(48, (w * 1.1) / c),
        y = 66 + r * 20;
      K.lueur(x, y + 6, 30, '#ffe08a', 0.8);
      K.box(x - 7, y - 4, 14, 8, { f: '#fff7d8', r: 4 });
    }
    K.poly(
      [
        [180 - w * 0.5, 74],
        [180 + w * 0.5, 74],
        [180 + w * 0.55, 172],
        [180 - w * 0.55, 172]
      ],
      '#ffe9a820'
    );
    K.al(aV(p.e, 1), () => K.bul('300 lux', 180, 146, { s: 20 }));
    K.al(
      aV(p.e, 2),
      () => (K.jauge(80, 140, 200, 0.6, aC.or, '60 % utiles'), K.txt('40 % perdus', 180, 116, { s: 14 }))
    );
    K.al(aV(p.e, 3), () => K.bul('300 × 12 ÷ 0,6 = 6 000 lm', 180, 142, { s: 18 }));
    K.al(
      aV(p.e, 4),
      () => (
        K.bul(n + ' spots', 180, 142, { s: 24 }),
        K.txt(
          Math.round(p.s) + ' m²  :  ' + dNum(Math.round((300 * Math.round(p.s)) / 0.6)) + ' lumens',
          180,
          28,
          { s: 17, c: aC.or }
        )
      )
    );
    K.txt('la lumière sur le plan de travail d’abord', 180, 252, { s: 14 });
  }
});

anim({
  id: 'ledfantome',
  m: 'eclairage',
  h: 'Les LED et leurs petits caprices',
  t: 'La LED qui ne s’éteint jamais',
  s: 'Un tout petit courant, et elle brille.',
  p: { e: 1, o: 1, c: 0 },
  et: [
    {
      x: 'L’interrupteur est ouvert, et pourtant la LED *brille* encore un peu. Elle n’est pas hantée.',
      p: { e: 1, o: 1, c: 0 }
    },
    {
      x: 'L’interrupteur a un *voyant*. Un tout petit courant passe par lui, et il lui faut revenir par la lampe.',
      p: { e: 2, o: 1, c: 0 }
    },
    {
      x: 'Une ampoule à filament n’aurait rien montré. Une LED s’allume avec *presque rien*.',
      p: { e: 3, o: 1, c: 0 }
    },
    {
      x: 'La solution : un *compensateur* en parallèle de la lampe. Le petit courant passe à côté, et la LED s’éteint.',
      p: { e: 4, o: 1, c: 1 }
    }
  ],
  d(K, p) {
    const c = p.c,
      P = [
        [24, 90],
        [92, 90]
      ],
      v = [
        [92, 90],
        [92, 44],
        [116, 44]
      ],
      w = [
        [142, 44],
        [166, 44],
        [166, 90]
      ];
    K.txt('L', 14, 70, { s: 16, c: aC.L });
    K.txt('N', 14, 240, { s: 16, c: aC.N });
    K.fil(P, aC.L);
    K.fil(
      [
        [166, 90],
        [270, 90],
        [270, 122]
      ],
      aC.R
    );
    K.fil(
      [
        [270, 174],
        [270, 220],
        [24, 220]
      ],
      aC.N
    );
    K.line(v, '#c9d4ee', 3);
    K.line(w, '#c9d4ee', 3);
    K.inter(129, 90, p.o, aC.L, { l: 74 });
    K.rond(129, 44, 12, { f: '#ff7a4a', c: '#fff' });
    K.lueur(129, 44, 40, '#ff7a4a', 0.8);
    K.txt('voyant', 129, 18, { s: 14 });
    const T = [
      [24, 90],
      [92, 90],
      [92, 44],
      [166, 44],
      [166, 90],
      [270, 90]
    ];
    K.flow(T, 0.35, { r: 2.2, c: '#ffb09a' });
    if (c < 0.5)
      K.flow(
        [
          [270, 90],
          [270, 220],
          [24, 220]
        ],
        0.35,
        { r: 2.2, c: '#ffb09a' }
      );
    K.al(c, () => {
      K.fil(
        [
          [222, 90],
          [222, 220]
        ],
        '#c9d4ee',
        4
      );
      K.box(204, 126, 36, 50, { f: '#6fe39a', c: '#fff', r: 6 });
      K.txt('comp.', 222, 151, { s: 11, c: '#14204a' });
      K.flow(
        [
          [222, 90],
          [222, 220],
          [24, 220]
        ],
        0.35,
        { r: 2.2, c: '#ffb09a' }
      );
    });
    K.lampe(270, 142, 0.28 * (1 - c), 22);
    K.al(
      aV(p.e, 3),
      () => (
        K.lampe(330, 142, 0, 16),
        K.txt('filament', 330, 178, { s: 12 }),
        K.txt('LED', 270, 188, { s: 12, b: '#101a3a' })
      )
    );
    K.al(aV(p.e, 1), () => K.txt('ouvert', 129, 122, { s: 15, c: aC.ok }));
    K.al(
      aV(p.e, 4),
      () => (K.oui(316, 142, 1.2), K.txt('éteinte pour de bon', 180, 254, { s: 15, c: aC.ok }))
    );
  }
});

anim({
  id: 'filsgaine',
  m: 'schemas',
  h: 'Passer du plan au câblage : combien de fils dans la gaine ?',
  t: 'Combien de fils dans la gaine ?',
  s: 'La question qui fait trébucher.',
  p: { e: 1 },
  et: [
    {
      x: 'Un va-et-vient, avec une boîte au plafond. Toutes les gaines se rejoignent là. On compte *gaine par gaine*.',
      p: { e: 1 }
    },
    {
      x: 'Vers l’interrupteur 1 : la phase qui descend, et les deux navettes qui remontent. *Trois fils*.',
      p: { e: 2 }
    },
    {
      x: 'Vers l’interrupteur 2 : les deux navettes, et le retour de lampe. *Trois fils* aussi.',
      p: { e: 3 }
    },
    { x: 'Vers la lampe : le retour, le neutre et la terre. *Trois fils* encore.', p: { e: 4 } },
    { x: 'L’astuce : dessine d’abord le schéma, puis suis *chaque fil* sur son chemin.', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      G = (P, C, on) => {
        K.line(P, '#4a5a92', 34);
        K.line(P, '#25356a', 28);
        C.forEach((c, i) => {
          const d = (i - 1) * 8,
            Q = P.map(q => (P[0][0] === P[1][0] ? [q[0] + d, q[1]] : [q[0], q[1] + d]));
          K.al(
            on ? 1 : 0.18,
            () => (
              K.line(Q, c, 5, { cap: 'butt' }),
              c === aC.T && K.line(Q, '#ffe14a', 2.2, { d: [8, 7], cap: 'butt' })
            )
          );
        });
      },
      all = e === 5;
    G(
      [
        [70, 70],
        [70, 206]
      ],
      [aC.L, aC.R, '#ff8ad0'],
      e === 2 || all
    );
    G(
      [
        [290, 70],
        [290, 206]
      ],
      [aC.R, '#ff8ad0', '#ff9a3a'],
      e === 3 || all
    );
    G(
      [
        [180, 70],
        [180, 160]
      ],
      ['#ff9a3a', aC.N, aC.T],
      e === 4 || all
    );
    K.line(
      [
        [70, 52],
        [290, 52]
      ],
      '#4a5a92',
      34
    );
    K.line(
      [
        [70, 52],
        [290, 52]
      ],
      '#25356a',
      28
    );
    K.box(142, 22, 76, 60, { f: '#3a5a9a', c: '#8fb4ff', r: 12 });
    K.txt('boîte', 180, 52, { s: 16 });
    [
      [70, '1', 2],
      [290, '2', 3]
    ].forEach(
      ([x, s, n]) => (
        K.box(x - 22, 200, 44, 50, { f: '#eef2fb', c: e === n ? aC.or : '#aab7d6', r: 8, lw: 4 }),
        K.txt(s, x, 226, { s: 22, c: '#14204a' })
      )
    );
    K.lampe(180, 184, e >= 4 ? 1 : 0.4, 20);
    const B = (x, y) => K.bul('3', x, y, { s: 22 });
    if (e === 2 || all)
      (B(114, 130),
        !all &&
          (K.txt('phase', 118, 160, { s: 12, c: aC.L }),
          K.txt('2 navettes', 121, 180, { s: 11.5, c: aC.R })));
    if (e === 3 || all)
      (B(248, 130),
        !all &&
          (K.txt('2 navettes', 240, 160, { s: 11.5, c: aC.R }),
          K.txt('retour', 242, 180, { s: 12, c: '#ff9a3a' })));
    if (e === 4 || all) (B(180, 120), !all && K.txt('retour, neutre, terre', 180, 240, { s: 15 }));
  }
});

anim({
  id: 'developpe',
  m: 'schemas',
  h: 'Lire un schéma développé de contacteur, ligne par ligne',
  t: 'Lire un schéma développé',
  s: 'De haut en bas, comme un texte.',
  p: { e: 1, m: 0, k: 0 },
  et: [
    {
      x: 'On part de la *phase*, en haut, et on descend. Premier contact : 95-96, le relais thermique, fermé au repos.',
      p: { e: 1, m: 0, k: 0 }
    },
    {
      x: 'Ensuite *S1*, le bouton arrêt. Fermé au repos lui aussi : le courant passe tant qu’on n’appuie pas.',
      p: { e: 2, m: 0, k: 0 }
    },
    {
      x: 'Puis *S2*, le bouton marche. Ouvert au repos. On appuie, la bobine KM1 est alimentée.',
      p: { e: 3, m: 1, k: 1 }
    },
    {
      x: 'Son contact *13-14* se ferme à côté. On relâche, et le courant passe toujours : c’est l’auto-maintien.',
      p: { e: 4, m: 0, k: 1 }
    },
    {
      x: 'Retiens deux mots. Contacts à la suite : *et*. Contacts côte à côte : *ou*.',
      p: { e: 5, m: 0, k: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      x = 130,
      on = p.k > 0.5,
      c = on ? aC.L : '#8a9ac2';
    const nc = (y, s, n) => (
      K.line(
        [
          [x, y - 13],
          [x + 5, y + 13]
        ],
        '#fff',
        5
      ),
      K.line(
        [
          [x, y - 12],
          [x + 10, y - 12]
        ],
        '#fff',
        3
      ),
      K.txt(s, x - 34, y - 6, { s: 16, c: e === n ? aC.or : '#fff' })
    );
    K.fil(
      [
        [40, 18],
        [320, 18]
      ],
      aC.L,
      5
    );
    K.fil(
      [
        [40, 262],
        [320, 262]
      ],
      aC.N,
      5
    );
    K.line(
      [
        [x, 18],
        [x, 42]
      ],
      aC.L,
      4
    );
    nc(55, 'F1', 1);
    K.line(
      [
        [x, 68],
        [x, 88]
      ],
      aC.L,
      4
    );
    nc(101, 'S1', 2);
    K.line(
      [
        [x, 114],
        [x, 138]
      ],
      aC.L,
      4
    );
    const m = p.m;
    K.line(
      [
        [x - 14 * (1 - m), 141],
        [x, 172]
      ],
      '#fff',
      5
    );
    K.txt('S2', x - 38, 156, { s: 16, c: e === 3 ? aC.or : '#fff' });
    K.line(
      [
        [x, 172],
        [x, 204]
      ],
      c,
      4
    );
    K.line(
      [
        [x, 128],
        [x + 84, 128],
        [x + 84, 140]
      ],
      aC.L,
      4
    );
    K.line(
      [
        [x + 84 - 14 * (1 - p.k), 142],
        [x + 84, 172]
      ],
      '#fff',
      5
    );
    K.line(
      [
        [x + 84, 172],
        [x + 84, 188],
        [x, 188]
      ],
      c,
      4
    );
    K.txt('KM1', x + 118, 150, { s: 15, c: e === 4 ? aC.or : '#fff' });
    K.txt('13-14', x + 118, 168, { s: 12.5, c: '#a9b6dc' });
    K.lueur(x, 222, 60, '#ffd23d', p.k * 0.7);
    K.box(x - 34, 204, 68, 34, { f: on ? '#ffd23d' : aC.carte, c: '#fff', r: 4 });
    K.txt('KM1', x, 221.5, { s: 16, c: on ? '#14204a' : '#fff' });
    K.line(
      [
        [x, 238],
        [x, 262]
      ],
      c,
      4
    );
    if (on) {
      if (m > 0.5)
        K.flow(
          [
            [x, 18],
            [x, 204]
          ],
          1
        );
      else
        K.flow(
          [
            [x, 18],
            [x, 128],
            [x + 84, 128],
            [x + 84, 188],
            [x, 188],
            [x, 204]
          ],
          1
        );
      K.flow(
        [
          [x, 238],
          [x, 262]
        ],
        1
      );
    }
    K.al(
      aV(p.e, 1),
      () => (K.fl(x + 60, 55, x + 22, 55, aC.or, 4), K.txt('95-96', x + 88, 55, { s: 16, c: aC.or }))
    );
    K.al(
      aV(p.e, 2),
      () => (K.fl(x + 60, 101, x + 22, 101, aC.or, 4), K.txt('arrêt', x + 88, 101, { s: 16, c: aC.or }))
    );
    K.al(aV(p.e, 3), () => K.fl(58, 156, 76, 156, aC.or, 4));
    K.al(aV(p.e, 5), () => (K.bul('F1 ET S1', 46, 76, { s: 12 }), K.bul('S2 OU KM1', 308, 118, { s: 14 })));
  }
});

anim({
  id: 'reperes',
  m: 'schemas',
  h: 'Le repérage des appareils (lettres courantes)',
  t: 'Les lettres du schéma',
  s: 'Q, F, KM, S, H, M, X, B.',
  p: { e: 1 },
  et: [
    {
      x: 'Ce qui protège ou coupe. *Q* : disjoncteur ou sectionneur. *F* : fusible ou relais thermique.',
      p: { e: 1 }
    },
    { x: 'Ce qui commande la puissance. *KM* : le contacteur. *KA* : le relais auxiliaire.', p: { e: 2 } },
    {
      x: 'Ce que la main touche, et ce que l’œil voit. *S* : bouton ou interrupteur. *H* : voyant.',
      p: { e: 3 }
    },
    { x: 'Ce qui travaille. *M* : moteur. *T* : transformateur. *E* : lampe ou chauffage.', p: { e: 4 } },
    { x: 'Et *X* le bornier, *B* le capteur. Un numéro suit la lettre : S1, S2, S3.', p: { e: 5 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      L = [
        ['Q', 'coupe', 1],
        ['F', 'protège', 1],
        ['KM', 'contacteur', 2],
        ['KA', 'relais', 2],
        ['S', 'bouton', 3],
        ['H', 'voyant', 3],
        ['M', 'moteur', 4],
        ['T', 'transfo', 4],
        ['E', 'lampe', 4],
        ['X', 'bornier', 5],
        ['B', 'capteur', 5]
      ];
    L.forEach(([s, t, n], i) => {
      const x = 14 + (i % 4) * 84,
        y = 16 + Math.floor(i / 4) * 86,
        on = e === n;
      K.box(x, y, 78, 78, { f: on ? aC.or : aC.carte, c: on ? '#fff' : '#4a5a92', r: 12 });
      K.txt(s, x + 39, y + 31, { s: 30, c: on ? '#14204a' : '#fff' });
      K.txt(t, x + 39, y + 60, { s: 13, c: on ? '#14204a' : '#a9b6dc', max: 72 });
    });
    K.al(aV(p.e, 5), () => K.txt('S1, S2…', 306, 228, { s: 18, c: aC.or }));
  }
});
