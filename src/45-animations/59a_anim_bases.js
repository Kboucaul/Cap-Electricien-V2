/** Cours animés : bases, puissance, alternatif, mesures (voir 58_anim_moteur.js) */

anim({
  id: 'tension',
  m: 'bases',
  t: 'Tension, courant, résistance',
  s: 'Trois mots, une seule image : l’eau.',
  p: { h: 0.75, v: 0.1, r: 0.2, el: 0, tu: 1 },
  et: [
    {
      x: 'Imagine un réservoir d’eau en hauteur. Plus il est haut, plus l’eau pousse fort. En électricité, cette poussée s’appelle la *tension*. Elle se mesure en volts.',
      p: { h: 0.9, v: 0.15 }
    },
    {
      x: 'Quand on ouvre le tuyau, l’eau coule. Ce débit, c’est le *courant*. Il se mesure en ampères : combien d’électricité passe chaque seconde.',
      p: { h: 0.9, v: 1 }
    },
    {
      x: 'Si on serre le tuyau, l’eau passe moins bien. Ce qui freine, c’est la *résistance*. Elle se mesure en ohms.',
      p: { r: 0.8, v: 0.3 }
    },
    {
      x: 'Dans un vrai circuit, c’est pareil : la pile pousse, les charges avancent dans le fil, et la lampe les freine. En passant, elles la font briller.',
      p: { el: 1, r: 0.2, v: 1 }
    },
    {
      x: 'Retiens l’ordre : la tension *pousse*, le courant *passe*, la résistance *freine*. Sans circuit fermé, rien ne passe, même si la pile pousse toujours.',
      p: { el: 1, v: 0, tu: 0 }
    }
  ],
  d(K, p) {
    K.al(1 - p.el, () => {
      const y = 150 - p.h * 110;
      K.line(
        [
          [70, 235],
          [70, y + 60]
        ],
        '#5a688f',
        8
      );
      K.line(
        [
          [140, 235],
          [140, y + 60]
        ],
        '#5a688f',
        8
      );
      K.box(48, y, 114, 62, { f: '#1c2a56', c: '#c9d4ee' });
      K.box(52, y + 14 + Math.sin(K.t * 2) * 1.5, 106, 44, { f: '#3f9fe8', r: 5 });
      const P = [
        [150, y + 48],
        [205, y + 48],
        [205, 200],
        [300, 200]
      ];
      K.line(P, '#5a688f', 24);
      K.line(P, '#3f9fe8', 6 + 10 * p.v);
      K.flow(P, p.v * 1.6, { c: '#d6f0ff', gap: 15 });
      const e = 12 - p.r * 9;
      [
        [-1, 0],
        [1, 0]
      ].forEach(([q]) => K.box(205 + q * (e + 9) - 7, 130, 14, 28, { f: '#e0382f', r: 4 }));
      for (let i = 0; i < 6 * p.v; i++)
        K.rond(304 + ((K.t * 60 + i * 17) % 26), 202 + ((K.t * 90 + i * 23) % 50), 3, { f: '#7cc6ff' });
      K.fl(26, 235, 26, y + 8, '#ffd23d', 4);
      K.bul('hauteur = tension', 98, y - 14);
      if (p.v > 0.5) K.bul('débit = courant', 262, 176, { f: '#7cc6ff' });
      if (p.r > 0.5) K.bul('étranglement = résistance', 236, 250, { f: '#ff9c8f' });
    });
    K.al(p.el, () => {
      const o = 1 - p.tu,
        A = [
          [70, 140],
          [70, 60],
          [170, 60]
        ],
        B = [
          [204, 60],
          [290, 60],
          [290, 125]
        ],
        C = [
          [290, 172],
          [290, 225],
          [70, 225],
          [70, 172]
        ];
      [A, B, C].forEach(P => K.fil(P, aC.L));
      if (o < 0.5) K.flow([...A, ...B, [290, 150], ...C, [70, 156]], p.v * 1.3);
      K.inter(187, 60, o);
      K.pile(70, 156, '12 V');
      K.lampe(290, 146, p.v * p.tu, 22);
      K.bul('pousse', 70, 122);
      K.bul('freine', 290, 100, { f: '#ff9c8f' });
      K.bul(p.tu > 0.5 ? 'passe' : 'plus rien ne passe', 180, 205, { f: '#7cc6ff' });
    });
  }
});

anim({
  id: 'ohm',
  m: 'bases',
  t: 'La loi d’Ohm',
  s: 'U = R × I, à essayer avec le doigt.',
  h: "La loi d'Ohm",
  p: { u: 12, r: 6, tri: 0 },
  et: [
    {
      x: 'Voici un circuit : une pile de 12 volts et une résistance de 6 ohms. Le courant vaut 12 divisé par 6, donc *2 ampères*.'
    },
    {
      x: 'Je double la tension : 24 volts. La pile pousse deux fois plus fort, et le courant double aussi : 4 ampères.',
      p: { u: 24 }
    },
    {
      x: 'Je garde 24 volts, mais je double la résistance : 12 ohms. Ça freine deux fois plus, et le courant est divisé par deux.',
      p: { u: 24, r: 12 }
    },
    {
      x: 'Tout tient dans une formule : *U égale R fois I*. Cache dans le triangle ce que tu cherches : il reste le calcul à faire.',
      p: { u: 24, r: 12, tri: 1 }
    },
    {
      x: 'À toi. Change la tension et regarde le courant suivre.',
      p: { u: 12, r: 6, tri: 0 },
      r: { k: 'u', n: 'Tension', a: 0, b: 48, u: 'V' }
    }
  ],
  d(K, p) {
    const i = p.u / p.r,
      P = [
        [80, 176],
        [80, 50],
        [290, 50],
        [290, 224],
        [80, 224],
        [80, 208]
      ];
    K.al(1 - p.tri * 0.85, () => {
      K.fil([P[0], P[1], [150, 50]], aC.L);
      K.fil([[206, 50], P[2], P[3], P[4], P[5]], aC.L);
      K.flow([...P, [80, 176]], i * 0.42);
      K.pile(80, 192, fr(Math.round(p.u)) + ' V', { w: 70 });
      K.res(178, 50, fr(Math.round(p.r)) + ' Ω', { w: 66, h: 30, k: aClamp(i / 6) * 0.8 });
      K.rond(290, 137, 26, { f: '#0a1230', c: aC.or, lw: 4 });
      K.txt(fr(rd(i, 1)) + ' A', 290, 137, { s: 16, c: aC.or, max: 46 });
      K.txt('courant', 290, 176, { s: 13, b: '#101a3a' });
      K.txt(`${fr(rd(p.u, 0))} V  =  ${fr(rd(p.r, 0))} Ω  ×  ${fr(rd(i, 1))} A`, 172, 140, {
        s: 17,
        max: 146
      });
      K.txt('U      =      R      ×      I', 172, 116, { s: 14, c: '#aebbe6', max: 146 });
    });
    K.al(p.tri, () => {
      const q = Math.floor(K.t / 1.7) % 3,
        x = K.x;
      x.fillStyle = '#ffd23d';
      x.beginPath();
      x.moveTo(180, 30);
      x.lineTo(276, 208);
      x.lineTo(84, 208);
      x.fill();
      K.line(
        [
          [118, 138],
          [242, 138]
        ],
        '#14204a',
        4
      );
      K.line(
        [
          [180, 138],
          [180, 208]
        ],
        '#14204a',
        4
      );
      [
        ['U', 180, 98, 40],
        ['R', 140, 178, 38],
        ['I', 220, 178, 38]
      ].forEach(([s, a, b, z], j) =>
        j === q ? K.rond(a, b, 25, { f: '#14204a' }) : K.txt(s, a, b, { s: z, c: '#14204a' })
      );
      K.txt(['U = R × I', 'R = U / I', 'I = U / R'][q], 180, 242, { s: 26 });
    });
  }
});

anim({
  id: 'serpar',
  m: 'bases',
  t: 'Série ou parallèle ?',
  s: 'Une lampe grille : qui s’éteint avec elle ?',
  h: 'Associations de résistances',
  p: { par: 0, k: 1 },
  et: [
    {
      x: 'En *série*, les lampes sont sur le même chemin. Le même courant les traverse, et elles se partagent la tension : elles brillent moins.',
      p: { par: 0, k: 1 }
    },
    {
      x: 'Une lampe grille ? Le chemin est coupé. Toutes les autres s’éteignent, comme sur une vieille guirlande.',
      p: { par: 0, k: 0 }
    },
    {
      x: 'En *parallèle*, chaque lampe a son propre chemin. Chacune reçoit toute la tension et brille normalement.',
      p: { par: 1, k: 1 }
    },
    {
      x: 'Une lampe grille ? Les autres continuent. C’est pour cela que tout est en parallèle dans une maison.',
      p: { par: 1, k: 0 }
    },
    {
      x: 'À retenir : en série, le *courant* est le même partout. En parallèle, c’est la *tension* qui est la même, et les courants s’additionnent.',
      p: { par: 1, k: 1 }
    }
  ],
  d(K, p) {
    const s = 1 - p.par;
    K.al(s, () => {
      const P = [
        [50, 120],
        [50, 60],
        [310, 60],
        [310, 215],
        [50, 215],
        [50, 154]
      ];
      K.fil(P, aC.L);
      K.flow([...P, [50, 120]], 0.6 * (p.k > 0.6 ? 1 : 0));
      K.pile(50, 137, '12 V');
      [130, 200, 270].forEach((x, i) => {
        if (i === 1 && p.k < 0.6) {
          K.box(x - 13, 53, 26, 14, { f: '#101a3a', r: 2 });
          K.lampe(x, 60, 0, 18);
          K.non(x, 60);
        } else K.lampe(x, 60, 0.4 * (p.k > 0.6 ? 1 : 0), 18);
        K.txt('4 V', x, 104, { s: 13, c: '#aebbe6' });
      });
      K.txt(p.k > 0.6 ? 'même courant partout' : 'tout est éteint', 180, 168, { s: 18 });
    });
    K.al(p.par, () => {
      K.fil(
        [
          [50, 120],
          [50, 45],
          [290, 45]
        ],
        aC.L
      );
      K.fil(
        [
          [290, 225],
          [50, 225],
          [50, 154]
        ],
        aC.N
      );
      K.pile(50, 137, '12 V');
      [130, 210, 290].forEach((x, i) => {
        const ok = i !== 1 || p.k > 0.6;
        K.fil(
          [
            [x, 45],
            [x, 118]
          ],
          aC.L
        );
        K.fil(
          [
            [x, 152],
            [x, 225]
          ],
          aC.N
        );

        K.lampe(x, 134, ok ? 1 : 0, 18);
        if (!ok) K.non(x, 134);
        K.txt('12 V', x + 34, 134, { s: 13, c: '#aebbe6' });
      });
    });
    if (p.par > 0.5) {
      const ok = p.k > 0.6,
        // aller par le haut (s = 1), retour par le bas (s = -1) : le courant se partage, puis se rassemble
        cote = (Y, y, z, s) =>
          K.arbre(
            [
              [50, z],
              [50, Y],
              [130, Y]
            ],
            [
              [
                [
                  [130, Y],
                  [130, y]
                ]
              ],
              [
                [
                  [130, Y],
                  [210, Y]
                ],
                [
                  ok && [
                    [
                      [210, Y],
                      [210, y]
                    ]
                  ],
                  [
                    [
                      [210, Y],
                      [290, Y],
                      [290, y]
                    ]
                  ]
                ]
              ]
            ],
            0.9 * s
          );
      cote(45, 114, 120, 1);
      cote(225, 156, 154, -1);
    }
    K.bul(p.par > 0.5 ? 'PARALLÈLE' : 'SÉRIE', 180, 20, { s: 14 });
  }
});

anim({
  id: 'puissance',
  m: 'puissance',
  t: 'La puissance : P = U × I',
  s: 'Pourquoi un four a sa propre ligne.',
  p: { a: 0, b: 0, c: 0, i: 0 },
  et: [
    {
      x: 'La *puissance* dit à quelle vitesse un appareil utilise l’énergie. Elle se mesure en watts : c’est la tension multipliée par le courant.',
      p: { a: 1 }
    },
    {
      x: 'Une lampe LED : 8 watts sous 230 volts. Le courant est minuscule, à peine 0,03 ampère.',
      p: { a: 1, i: 0.05 }
    },
    {
      x: 'Un radiateur : 2 000 watts. Il lui faut presque 9 ampères. Le fil travaille beaucoup plus.',
      p: { a: 0, b: 1, i: 0.45 }
    },
    {
      x: 'Une plaque de cuisson : jusqu’à 7 000 watts, soit plus de 30 ampères. Elle a donc sa propre ligne, en 6 millimètres carrés.',
      p: { a: 0, b: 0, c: 1, i: 1 }
    },
    {
      x: 'Pour trouver le courant, on retourne la formule : *I égale P divisé par U*. C’est le premier calcul à faire avant de choisir un câble.',
      p: { c: 1, i: 1 }
    }
  ],
  d(K, p, k) {
    const P = [
        [40, 130],
        [238, 130]
      ],
      w = 5 + p.i * 13;
    K.fil(P, aC.L, w);
    K.fil(
      [
        [244, 170],
        [40, 170]
      ],
      aC.N,
      w
    );
    K.flow([...P, [262, 130], [262, 170], [40, 170]], 0.35 + p.i * 2.2, {
      gap: 34 - p.i * 18,
      r: 3 + p.i * 1.6
    });
    K.gen(34, 150, '230 V', 26);
    K.al(p.a, () => K.lampe(262, 146, 1, 32));
    K.al(p.b, () => {
      for (let i = 0; i < 6; i++) K.box(212 + i * 19, 108, 15, 84, { f: '#eef2fb', r: 5 });
      for (let i = 0; i < 4; i++)
        K.courbe(226 + i * 28, 98, 6, 1, u => u * 30 + Math.sin(u * 9 + K.t * 5) * 0, '#ff8a5a88', 3);
      K.lueur(268, 150, 90, '#ff6a2a', 0.5);
    });
    K.al(p.c, () => {
      K.box(208, 96, 126, 108, { f: '#1b2030', c: '#8a9ac2', r: 10 });
      [
        [240, 128],
        [300, 128],
        [240, 174],
        [300, 174]
      ].forEach(([x, y], i) => {
        const g = 0.6 + 0.4 * Math.sin(K.t * 3 + i);
        K.lueur(x, y, 34, '#ff4a1f', 0.7 * g);
        [18, 12, 6].forEach(r => K.rond(x, y, r, { f: 0, c: `rgba(255,${90 + 50 * g},60,.95)`, lw: 3 }));
      });
    });
    const D = [
      ['8 W', '0,03 A'],
      ['8 W', '0,03 A'],
      ['2 000 W', '8,7 A'],
      ['7 000 W', '30,4 A'],
      ['7 000 W', '30,4 A']
    ][k] || ['', ''];
    K.txt(k === 4 ? 'I  =  P / U  =  7 000 / 230' : 'P  =  U  ×  I', 180, 34, { s: 22, c: aC.or });
    K.txt(`${D[0]}   →   ${D[1]}`, 180, 66, { s: 19 });
    K.jauge(60, 246, 240, p.i, p.i > 0.8 ? aC.ko : aC.or, 'courant dans le fil');
  }
});

anim({
  id: 'energie',
  m: 'puissance',
  t: 'Du watt au kilowattheure',
  s: 'Ce que compte vraiment le compteur.',
  p: { h: 0, w: 1, m: 0 },
  et: [
    {
      x: 'La puissance est un débit. L’*énergie*, c’est la quantité utilisée au bout d’un certain temps.',
      p: { h: 0.02 }
    },
    {
      x: 'Un appareil de 1 000 watts qui marche une heure consomme un kilowattheure. C’est l’unité de ta facture.',
      p: { h: 0.25 },
      w: 1
    },
    {
      x: 'Quatre heures plus tard, il en a consommé quatre. On multiplie la puissance, en kilowatts, par les heures.',
      p: { h: 1 },
      w: 1
    },
    {
      x: 'Un petit appareil toujours allumé peut coûter plus qu’un gros qui sert dix minutes. Le *temps* compte autant que la puissance.',
      p: { h: 1, m: 1 }
    },
    {
      x: 'À toi : change la durée et lis le compteur.',
      p: { h: 0.5, m: 0 },
      r: { k: 'h', n: 'Durée', a: 0, b: 2, pas: 0.05, u: 'h', f: v => fr(rd(v * 4, 1)) }
    }
  ],
  d(K, p) {
    K.al(1 - p.m, () => {
      const E = p.h * 4;
      K.box(30, 60, 120, 120, { f: '#eef2fb', r: 60 });
      for (let i = 0; i < 12; i++)
        K.line(
          [
            [90 + Math.sin(i * 0.5236) * 48, 120 - Math.cos(i * 0.5236) * 48],
            [90 + Math.sin(i * 0.5236) * 54, 120 - Math.cos(i * 0.5236) * 54]
          ],
          '#14204a',
          3
        );
      const a = E * 0.5236,
        b = E * 6.283;
      K.line(
        [
          [90, 120],
          [90 + Math.sin(a) * 28, 120 - Math.cos(a) * 28]
        ],
        '#14204a',
        6
      );
      K.line(
        [
          [90, 120],
          [90 + Math.sin(b) * 42, 120 - Math.cos(b) * 42]
        ],
        '#e0382f',
        4
      );
      K.txt(fr(rd(E, 1)) + ' h', 90, 202, { s: 18 });
      K.box(196, 52, 136, 92, { f: '#dfe9c9', c: '#8a9ac2', r: 12 });
      K.txt(fr(rd(E, 2)), 264, 90, { s: 30, c: '#14204a' });
      K.txt('kWh', 264, 122, { s: 15, c: '#14204a' });
      const x = K.x;
      x.fillStyle = '#ffd23d';
      const n = Math.floor(E + 0.001);
      for (let i = 0; i < Math.min(8, n); i++)
        K.box(196 + (i % 4) * 35, 158 + Math.floor(i / 4) * 34, 30, 28, { f: aC.or, r: 6 });
      if (E - n > 0.03 && n < 8)
        K.box(196 + (n % 4) * 35, 158 + Math.floor(n / 4) * 34 + 28 * (1 - (E - n)), 30, 28 * (E - n), {
          f: '#ffd23d90',
          r: 4
        });
      K.txt('1 kW  ×  temps  =  énergie', 180, 250, { s: 16, c: aC.or });
    });
    K.al(p.m, () => {
      [
        ['Box Internet, 10 W, 24 h sur 24', 88, aC.R],
        ['Sèche-cheveux, 1 800 W, 5 min par jour', 55, aC.L]
      ].forEach(([s, v, c], i) => {
        K.txt(s, 180, 78 + i * 84, { s: 15 });
        K.jauge(50, 106 + i * 84, 260, (v / 100) * Math.min(1, p.m * 1.1), c, v + ' kWh par an');
      });
      K.txt('Le plus puissant n’est pas toujours', 180, 238, { s: 15, c: aC.or });
      K.txt('celui qui coûte le plus', 180, 257, { s: 15, c: aC.or });
    });
  }
});

anim({
  id: 'joule',
  m: 'puissance',
  t: 'L’effet Joule',
  s: 'Pourquoi un fil trop chargé chauffe.',
  p: { i: 0.35, f: 0, z: 0 },
  et: [
    {
      x: 'Dans un fil, les charges se cognent sans arrêt contre les atomes du métal. Ces chocs dégagent de la chaleur : c’est l’*effet Joule*.',
      p: { i: 0.35, z: 1 }
    },
    {
      x: 'C’est utile dans un radiateur, un four ou un fer à repasser : on le fait exprès.',
      p: { i: 0.6, z: 1 }
    },
    {
      x: 'Mais dans un câble, c’est une perte. Et attention : si le courant *double*, la chaleur est multipliée par *quatre*.',
      p: { i: 1, z: 0 }
    },
    {
      x: 'Trop de courant dans un fil trop fin : l’isolant ramollit, puis brûle. C’est ce que le disjoncteur doit empêcher.',
      p: { i: 1, z: 0, f: 1 }
    }
  ],
  d(K, p) {
    K.al(p.z, () => {
      K.box(20, 92, 320, 96, { f: '#7a4628', r: 48 });
      K.box(20, 100, 320, 80, { f: '#a8623a', r: 40 });
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < 7; i++) {
          const a = 1 + p.i * 4.5,
            x = 46 + i * 42 + (r ? 16 : 0) + Math.sin(K.t * 26 + i * 3 + r) * a,
            y = 122 + r * 38 + Math.cos(K.t * 23 + i * 5) * a;
          K.lueur(x, y, 26, '#ff7a2a', p.i * 0.8);
          K.rond(x, y, 11, { f: '#e8a878', c: '#ffd9b8' });
        }
      K.flow(
        [
          [26, 140],
          [90, 128],
          [150, 152],
          [215, 126],
          [280, 150],
          [336, 138]
        ],
        0.6 + p.i * 2,
        { r: 4.5, gap: 30 }
      );
      K.bul('atomes', 96, 74, { f: '#e8a878' });
      K.bul('charges', 250, 74, { f: '#fff27a' });
      K.jauge(60, 232, 240, p.i * p.i, aC.ko, 'chaleur');
    });
    K.al(1 - p.z, () => {
      [
        ['5 A', 0.25],
        ['10 A', 1]
      ].forEach(([s, q], j) => {
        const y = 70 + j * 74,
          k = q * p.i;
        K.lueur(180, y, 130, '#ff5a1f', k * 0.55);
        K.line(
          [
            [40, y],
            [320, y]
          ],
          `rgb(${232 - 20 * (1 - k)},${147 - 80 * k},${90 - 40 * k})`,
          14
        );
        K.flow(
          [
            [40, y],
            [320, y]
          ],
          0.8 + j * 0.9
        );
        K.txt(s, 66, y - 24, { s: 17 });
        K.txt(j ? 'chaleur × 4' : 'chaleur × 1', 270, y - 24, { s: 17, c: aC.ko });
      });
      K.al(p.f, () => {
        [120, 180, 240].forEach((x, i) => K.flamme(x, 146, 0.7 + 0.25 * Math.sin(K.t * 5 + i * 2)));
      });
      K.txt('P  =  R  ×  I²', 180, 226, { s: 27, c: aC.or });
      K.txt('le courant est au carré', 180, 254, { s: 14 });
    });
  }
});

anim({
  id: 'alternatif',
  m: 'alternatif',
  t: 'D’où vient la sinusoïde ?',
  s: 'Un aimant tourne, et le courant change de sens.',
  h: 'Le courant alternatif sinusoïdal',
  p: { g: 0, c: 0, e: 0 },
  et: [
    {
      x: 'Dans une centrale, un gros *aimant* tourne devant une bobine. À chaque passage, il pousse les électrons dans un sens, puis dans l’autre.',
      p: { g: 0 }
    },
    { x: 'Si on dessine cette poussée au fil du temps, on obtient une vague : la *sinusoïde*.', p: { g: 1 } },
    {
      x: 'En France, l’aimant donne 50 vagues par seconde : c’est la fréquence, *50 hertz*. Une vague dure donc 20 millisecondes.',
      p: { g: 1, c: 1 }
    },
    {
      x: 'Le sommet monte à 325 volts, mais on dit *230 volts* : c’est la valeur efficace, celle qui chauffe autant qu’un courant continu de 230 volts.',
      p: { g: 1, c: 0, e: 1 }
    },
    {
      x: 'Les charges ne traversent donc pas la maison : elles vibrent sur place, et c’est suffisant pour transporter l’énergie.',
      p: { g: 0, e: 0 }
    }
  ],
  d(K, p) {
    const w = 2.2,
      a = K.t * w,
      cx = 180 - p.g * 104;
    K.rond(cx, 108, 56, { f: '#1c2a56', c: '#8a9ac2', lw: 5 });
    const x = K.x;
    x.save();
    x.translate(cx, 108);
    x.rotate(a);
    K.box(-13, -42, 26, 42, { f: '#e0382f', r: 5 });
    K.box(-13, 0, 26, 42, { f: '#2f7dff', r: 5 });
    K.txt('N', 0, -26, { s: 16 });
    K.txt('S', 0, 26, { s: 16 });
    x.restore();
    const v = Math.sin(a);
    K.box(cx + 58, 84, 18, 48, { f: '#c9803f', r: 5 });
    for (let i = 0; i < 5; i++)
      K.line(
        [
          [cx + 56, 90 + i * 9],
          [cx + 78, 88 + i * 9]
        ],
        '#f0b070',
        4
      );
    K.al(1 - p.g, () => {
      K.fil(
        [
          [cx + 78, 92],
          [cx + 130, 92],
          [cx + 130, 128],
          [cx + 78, 128]
        ],
        aC.L
      );
      K.flow(
        [
          [cx + 78, 92],
          [cx + 130, 92],
          [cx + 130, 128],
          [cx + 78, 128]
        ],
        0.8,
        { ac: 1 }
      );
      K.lampe(cx + 130, 108, Math.abs(v), 15);
    });
    K.al(p.g, () => {
      const X = 176,
        W = 168;
      K.line(
        [
          [X, 108],
          [X + W, 108]
        ],
        '#5a688f',
        2
      );
      K.courbe(X, 108, W, 52, u => Math.sin(a - u * 11), aC.or, 4);
      K.rond(X, 108 - v * 52, 6, { f: '#fff' });
      K.line(
        [
          [cx + 78, 108],
          [X, 108 - v * 52]
        ],
        '#ffffff30',
        2,
        { d: [4, 4] }
      );
      K.al(p.c, () => {
        const l = (W * 6.283) / 11;
        K.fl(X + 20, 184, X + 20 + l, 184, '#7cc6ff', 3);
        K.fl(X + 20 + l, 184, X + 20, 184, '#7cc6ff', 3);
        K.txt('20 ms', X + 20 + l / 2, 202, { s: 16, c: '#7cc6ff' });
        K.txt('50 vagues par seconde = 50 Hz', 180, 240, { s: 18 });
      });
      K.al(p.e, () => {
        K.line(
          [
            [X, 56],
            [X + W, 56]
          ],
          aC.ko,
          2.5,
          { d: [6, 5] }
        );
        K.line(
          [
            [X, 71],
            [X + W, 71]
          ],
          aC.ok,
          2.5,
          { d: [6, 5] }
        );
        K.txt('325 V, le sommet', X + W / 2, 40, { s: 15, c: aC.ko });
        K.txt('230 V, l’efficace', X + W / 2, 188, { s: 17, c: aC.ok });
        K.txt('325 / √2 = 230', 180, 240, { s: 18 });
      });
    });
  }
});

anim({
  id: 'triphase',
  m: 'alternatif',
  t: 'Le triphasé',
  s: 'Trois phases qui se relaient sans jamais s’arrêter.',
  h: 'Le réseau triphasé',
  p: { n: 1, u: 0, z: 0 },
  et: [
    {
      x: 'Une seule phase, c’est une seule vague. Entre deux sommets, elle repasse par zéro : la puissance arrive par à-coups.',
      p: { n: 1 }
    },
    {
      x: 'En triphasé, on ajoute deux autres phases, décalées d’un *tiers de tour*. Quand l’une faiblit, une autre prend le relais.',
      p: { n: 3 }
    },
    {
      x: 'Entre une phase et le neutre, on mesure *230 volts*. Entre deux phases, *400 volts*, soit 230 fois racine de 3.',
      p: { n: 3, u: 1 }
    },
    {
      x: 'Et si les trois phases sont chargées pareil, à chaque instant leur somme vaut zéro : il ne passe plus rien dans le neutre.',
      p: { n: 3, u: 0, z: 1 }
    }
  ],
  d(K, p) {
    const C = [aC.L, '#ffffff', '#9aa6c8'],
      a = K.t * 2;
    const cx = 74,
      cy = 104;
    K.rond(cx, cy, 52, { f: 0, c: '#33406e', lw: 2 });
    for (let i = 0; i < 3; i++)
      K.al(i ? p.n - i : 1, () => {
        const b = a - i * 2.0944;
        K.fl(cx, cy, cx + Math.cos(b) * 50, cy - Math.sin(b) * 50, C[i], 4.5);
        K.txt('L' + (i + 1), cx + Math.cos(b) * 64, cy - Math.sin(b) * 64, { s: 13, c: C[i] });
        K.courbe(150, cy, 192, 50, u => Math.sin(a - i * 2.0944 - u * 8.5), C[i], 4);
      });
    K.line(
      [
        [150, cy],
        [342, cy]
      ],
      '#5a688f',
      1.6
    );
    K.al(p.u, () => {
      ['L1', 'L2', 'L3', 'N'].forEach((s, i) => {
        const y = 186 + i * 22;
        K.fil(
          [
            [46, y],
            [330, y]
          ],
          i < 3 ? [aC.L, '#55608a', '#a3adc4'][i] : aC.N,
          7
        );
        K.txt(s, 28, y, { s: 13 });
      });
      K.fl(120, 252, 120, 188, aC.ok, 3);
      K.bul('230 V', 120, 219, { f: aC.ok });
      K.fl(240, 208, 240, 188, aC.or, 3);
      K.fl(240, 186, 240, 206, aC.or, 3);
      K.bul('400 V', 282, 197);
    });
    K.al(p.z, () => {
      [0, 1, 2].forEach(i => {
        const v = Math.sin(a - i * 2.0944) * 36;
        K.box(70 + i * 46, 222 - Math.max(0, v), 30, Math.abs(v), { f: C[i], r: 3 });
      });
      K.line(
        [
          [60, 222],
          [204, 222]
        ],
        '#fff',
        2
      );
      K.txt('somme', 262, 200, { s: 15 });
      K.txt('= 0', 262, 228, { s: 28, c: aC.ok });
    });
  }
});

anim({
  id: 'etoiletri',
  m: 'alternatif',
  t: 'Étoile ou triangle ?',
  s: 'Lire la plaque et placer les barrettes.',
  h: 'Couplage étoile et triangle',
  p: { y: 1, b: 0, g: 0 },
  et: [
    {
      x: 'Un moteur triphasé contient trois *enroulements*. Il y a deux façons de les relier au réseau.',
      p: { y: 1 }
    },
    {
      x: 'En *étoile*, les trois se rejoignent au centre. Chaque enroulement reçoit 230 volts sur un réseau de 400.',
      p: { y: 1, b: 1 }
    },
    {
      x: 'En *triangle*, chaque enroulement est entre deux phases : il reçoit 400 volts.',
      p: { y: 0, b: 1 }
    },
    {
      x: 'La plaque donne deux tensions. La plus petite est celle que supporte un enroulement. Plaque 230 / 400 sur un réseau 400 : *étoile*.',
      p: { y: 1, b: 1, g: 1 }
    },
    {
      x: 'Si on se trompe et qu’on met ce moteur en triangle, il reçoit 400 volts au lieu de 230 : il chauffe, fume et grille.',
      p: { y: 0, b: 1, g: 2 }
    }
  ],
  d(K, p) {
    const A = [180, 34],
      B = [262, 176],
      C = [98, 176],
      O = [180, 130],
      q = 1 - p.y,
      mix = (a, b) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q],
      E = [
        [A, mix(O, B)],
        [B, mix(O, C)],
        [C, mix(O, A)]
      ],
      ko = p.g > 1.5;
    E.forEach(([s, e], i) => {
      const dx = e[0] - s[0],
        dy = e[1] - s[1],
        L = Math.hypot(dx, dy),
        P = [s];
      for (let j = 0; j <= 14; j++) {
        const u = 0.2 + (0.6 * j) / 14,
          z = j % 2 ? 9 : -9;
        P.push([s[0] + dx * u - (dy / L) * z, s[1] + dy * u + (dx / L) * z]);
      }
      P.push(e);
      if (ko) K.lueur((s[0] + e[0]) / 2, (s[1] + e[1]) / 2, 60, '#ff4a1f', 0.7);
      K.line(P, ko ? '#ff7a4a' : '#f0a860', 5);
      if (p.b > 0.5)
        K.bul(
          p.y > 0.5 ? '230 V' : '400 V',
          s[0] + dx * 0.5 + (i === 0 ? 34 : i === 1 ? 0 : -34) * (p.y > 0.5 ? 0.9 : 1),
          s[1] + dy * 0.5 + (i === 1 ? 24 : 0),
          { f: p.y > 0.5 ? aC.ok : ko ? aC.ko : aC.or, s: 12.5 }
        );
    });
    [
      [A, 'L1', -1],
      [B, 'L2', 1],
      [C, 'L3', 1]
    ].forEach(
      ([z, s, d]) => (K.rond(z[0], z[1], 7, { f: '#fff' }), K.txt(s, z[0], z[1] + d * 19, { s: 15 }))
    );
    if (p.y > 0.7) K.rond(O[0], O[1], 7, { f: aC.N, c: '#fff' });
    if (ko)
      [0, 1, 2].forEach(i =>
        K.rond(170 + i * 14 + Math.sin(K.t * 2 + i) * 6, 90 - ((K.t * 26 + i * 22) % 70), 9 + i * 3, {
          f: '#9aa0b050'
        })
      );
    K.box(24, 214, 312, 48, { f: '#dfe4ee', r: 8 });
    K.txt(p.g ? 'Plaque : 230 / 400 V' : p.y > 0.5 ? 'Étoile  Y' : 'Triangle  Δ', 118, 238, {
      s: 17,
      c: '#14204a',
      max: 170
    });
    // barrettes de la boîte à bornes
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2; j++) K.rond(236 + i * 36, 227 + j * 22, 5.5, { f: '#c98f2a' });
    K.al(p.y, () =>
      K.line(
        [
          [236, 227],
          [308, 227]
        ],
        '#e0382f',
        6
      )
    );
    K.al(1 - p.y, () =>
      [0, 1, 2].forEach(i =>
        K.line(
          [
            [236 + i * 36, 227],
            [236 + i * 36, 249]
          ],
          '#e0382f',
          6
        )
      )
    );
    if (p.g > 0.5) (ko ? K.non : K.oui)(332, 26, 1.2);
  }
});

anim({
  id: 'cosphi',
  m: 'alternatif',
  t: 'Le cos φ sans douleur',
  s: 'La mousse dans le verre, et l’énergie réactive.',
  p: { v: 0, q: 0.55, c: 0 },
  et: [
    {
      x: 'Un moteur prend au réseau deux sortes de puissance. La *puissance active*, en watts, fait le travail.',
      p: { q: 0 }
    },
    {
      x: 'La *puissance réactive* sert seulement à créer le champ magnétique. Comme la mousse dans un verre : elle prend de la place sans désaltérer.',
      p: { q: 0.55 }
    },
    {
      x: 'Le réseau, lui, doit fournir le verre entier : la puissance apparente. Le *cosinus phi* est la part vraiment utile.',
      p: { q: 0.55, v: 1 }
    },
    {
      x: 'Pour améliorer les choses, on branche des *condensateurs* à côté du moteur. Ils fournissent la mousse sur place.',
      p: { q: 0.12, v: 1, c: 1 }
    },
    {
      x: 'Résultat : même travail, moins de courant dans les câbles, et pas de pénalité sur la facture de l’usine.',
      p: { q: 0.12, v: 1, c: 1 }
    }
  ],
  d(K, p) {
    const x = K.x,
      h = 118,
      y0 = 222,
      m = 74 * p.q;
    K.box(52, y0 - h - 78, 100, h + 84, { f: '#ffffff12', c: '#c9d4ee', r: 10, lw: 4 });
    K.box(58, y0 - h, 88, h, { f: '#f0a020', r: 6 });
    for (let i = 0; i < 9; i++)
      K.rond(68 + ((i * 29) % 70), y0 - ((K.t * 22 + i * 31) % h), 2.4, { f: '#ffe9a8' });
    if (m > 2) {
      x.fillStyle = '#fff8e6';
      K.box(58, y0 - h - m, 88, m + 5, { f: '#fff8e6', r: 8 });
      for (let i = 0; i < 6; i++) K.rond(66 + i * 15, y0 - h - m, 9, { f: '#fff8e6' });
    }
    K.txt('P active', 102, y0 - h / 2, { s: 16, c: '#14204a' });
    K.txt('kW', 102, y0 - h / 2 + 19, { s: 13, c: '#14204a' });
    if (m > 20) K.txt('Q réactive', 102, y0 - h - m / 2 + 2, { s: 14, c: '#14204a' });
    K.al(p.v, () => {
      const X = 200,
        Y = 214,
        W = 110,
        H = 130 * p.q;
      K.line(
        [
          [X, Y],
          [X + W, Y]
        ],
        '#f0a020',
        6
      );
      K.line(
        [
          [X + W, Y],
          [X + W, Y - H]
        ],
        '#fff8e6',
        6
      );
      K.line(
        [
          [X, Y],
          [X + W, Y - H]
        ],
        aC.ko,
        6
      );
      K.txt('P', X + W / 2, Y + 17, { s: 16, c: '#f0a020' });
      K.txt('Q', X + W + 16, Y - H / 2, { s: 16 });
      K.txt('S', X + W / 2 - 12, Y - H / 2 - 14, { s: 16, c: aC.ko });
      const c = Math.cos(Math.atan2(H, W));
      K.txt('cos φ = ' + fr(rd(c, 2)), X + W / 2, 40, { s: 22, c: c > 0.92 ? aC.ok : aC.or });
    });
    K.al(p.c, () => {
      [0, 1, 2].forEach(i => {
        K.box(194 + i * 44, 56, 36, 34, { f: '#4a5f9c', c: '#c9d4ee', r: 5 });
        K.line(
          [
            [208 + i * 44, 64],
            [208 + i * 44, 82]
          ],
          '#fff',
          4
        );
        K.line(
          [
            [216 + i * 44, 64],
            [216 + i * 44, 82]
          ],
          '#fff',
          4
        );
      });
      K.txt('condensateurs', 256, 104, { s: 13 });
    });
  }
});

anim({
  id: 'mesurer',
  m: 'mesures',
  t: 'Où poser les pointes ?',
  s: 'Voltmètre, ampèremètre, ohmmètre.',
  p: { v: 0, a: 0, o: 0, on: 1 },
  et: [
    {
      x: 'Pour mesurer une *tension*, on compare deux points. Le voltmètre se pose donc à cheval sur l’appareil : en *parallèle*.',
      p: { v: 1 }
    },
    {
      x: 'Pour mesurer un *courant*, il faut qu’il traverse l’appareil. On ouvre le circuit et on insère l’ampèremètre : en *série*.',
      p: { v: 0, a: 1 }
    },
    {
      x: 'Plus simple et plus sûr : la *pince*. Elle entoure un seul fil et lit le champ magnétique, sans rien couper.',
      p: { v: 0, a: 2 }
    },
    {
      x: 'Pour mesurer une *résistance*, on coupe le courant d’abord. L’ohmmètre envoie lui-même un petit courant.',
      p: { a: 0, o: 1, on: 0 }
    },
    {
      x: 'Le piège mortel : un ampèremètre posé en parallèle se comporte comme un simple fil. C’est le court-circuit.',
      p: { v: 0, a: 3, o: 0, on: 1 }
    }
  ],
  d(K, p) {
    const ser = aClamp(1 - Math.abs(p.a - 1)),
      pin = aClamp(1 - Math.abs(p.a - 2)),
      ko = aClamp(p.a - 2.4) / 0.6;
    K.fil(
      [
        [60, 170],
        [60, 90],
        [110, 90]
      ],
      aC.L
    );
    if (ser > 0.5)
      K.fil(
        [
          [190, 90],
          [270, 90],
          [270, 126]
        ],
        aC.L
      );
    else
      K.fil(
        [
          [110, 90],
          [270, 90],
          [270, 126]
        ],
        aC.L
      );
    K.fil(
      [
        [270, 170],
        [270, 236],
        [60, 236],
        [60, 214]
      ],
      aC.N
    );
    const v = p.on > 0.5 ? 1 : 0;
    if (v)
      K.flow(
        [
          [60, 170],
          [60, 90],
          [270, 90],
          [270, 236],
          [60, 236],
          [60, 214]
        ],
        0.9 + ko * 3
      );
    if (p.o > 0.5) {
      K.rond(60, 192, 23, { f: '#33406e', c: '#8a9ac2' });
      K.txt('coupé', 60, 192, { s: 12, max: 40 });
    } else {
      K.gen(60, 192, '');
      K.txt('230 V', 24, 160, { s: 13 });
    }
    K.lampe(270, 146, v * (1 - ko), 22);
    K.al(p.v, () => {
      K.line(
        [
          [270, 112],
          [320, 112],
          [320, 128]
        ],
        '#e0382f',
        4
      );
      K.line(
        [
          [270, 192],
          [320, 192],
          [320, 176]
        ],
        '#7380a8',
        4
      );
      K.app(320, 152, 'V', '230');
      K.bul('en parallèle', 180, 152);
    });
    K.al(ser, () => {
      K.app(150, 90, 'A', '4,3', '#ff8a7a');
      K.bul('en série', 180, 160);
    });
    K.al(pin, () => {
      K.rond(170, 90, 19, { f: 0, c: '#ff8a1f', lw: 9 });
      K.box(154, 106, 32, 58, { f: '#e0382f', r: 8 });
      K.box(159, 128, 22, 15, { f: '#d7e8c4', r: 3 });
      K.txt('4,3 A', 170, 136, { s: 8.5, c: '#14204a' });
      K.bul('un seul fil dans la pince', 180, 190);
    });
    K.al(p.o, () => {
      K.line(
        [
          [270, 112],
          [320, 112],
          [320, 128]
        ],
        '#e0382f',
        4
      );
      K.line(
        [
          [270, 192],
          [320, 192],
          [320, 176]
        ],
        '#7380a8',
        4
      );
      K.app(320, 152, 'Ω', '53', '#6fe39a');
      K.bul('hors tension', 160, 152, { f: aC.ok });
    });
    K.al(ko, () => {
      K.line(
        [
          [270, 104],
          [320, 104],
          [320, 128]
        ],
        '#ff6a3a',
        6
      );
      K.line(
        [
          [270, 200],
          [320, 200],
          [320, 176]
        ],
        '#ff6a3a',
        6
      );
      K.app(320, 152, 'A', '!!!', '#ff6a5a');
      K.arc(290, 104, 320, 126);
      K.lueur(300, 130, 90, '#ff5a1f', 0.7 + Math.random() * 0.3);
      K.bul('COURT-CIRCUIT', 160, 152, { f: aC.ko, c: '#fff' });
    });
  }
});

anim({
  id: 'vat',
  m: 'mesures',
  t: 'Le VAT, geste par geste',
  s: 'Tester, mesurer, retester.',
  p: { e: 0, on: 1 },
  et: [
    {
      x: 'Un appareil qui n’affiche rien peut être en panne. Alors on commence par le tester sur une source *sous tension connue*.',
      p: { e: 0, on: 1 }
    },
    {
      x: 'Il s’allume : il fonctionne. On coupe, on condamne, puis on pose les pointes à l’endroit où l’on va travailler.',
      p: { e: 1, on: 0 }
    },
    {
      x: 'On vérifie *toutes* les combinaisons : phase et neutre, phase et terre, neutre et terre.',
      p: { e: 2, on: 0 }
    },
    {
      x: 'Rien ne s’allume. Mais est-ce vraiment hors tension, ou l’appareil vient-il de tomber en panne ? On le *reteste* sur la source connue.',
      p: { e: 3, on: 1 }
    },
    {
      x: 'Il s’allume encore : la mesure était bonne. Maintenant, et seulement maintenant, on peut travailler.',
      p: { e: 4, on: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      src = e === 0 || e === 3;
    K.box(24, 66, 118, 120, { f: '#1c2a56', c: src ? aC.or : '#5a688f' });
    K.txt('source connue', 83, 84, { s: 13 });
    K.prise(83, 134, 26);
    K.box(204, 66, 132, 120, { f: '#1c2a56', c: src ? '#5a688f' : aC.or });
    K.txt('zone de travail', 270, 84, { s: 13 });
    [
      [232, aC.L, 'L'],
      [270, aC.N, 'N'],
      [308, aC.T, 'PE']
    ].forEach(
      ([x, c, s]) => (
        K.fil(
          [
            [x, 186],
            [x, 136]
          ],
          c,
          7
        ),
        K.rond(x, 134, 8, { f: '#e9a35f', c: '#fff' }),
        K.txt(s, x, 110, { s: 13 })
      )
    );
    let A = [76, 136],
      B = [90, 136];
    if (!src) {
      const q = [
        [232, 270],
        [232, 308],
        [270, 308]
      ][e === 2 ? Math.floor(K.t / 1.1) % 3 : 0];
      A = [q[0], 134];
      B = [q[1], 134];
      if (e === 4) A = B = null;
    }
    const vx = src ? 100 : 176,
      vy = 232;
    if (A) {
      K.line([[vx - 26, vy], [A[0] - 14, vy - 34], A], '#7380a8', 6);
      K.line([[vx + 26, vy], [B[0] + 14, vy - 34], B], '#e0382f', 6);
    }
    K.box(vx - 36, vy - 15, 72, 32, { f: '#ffd23d', r: 10 });
    [0, 1, 2, 3].forEach(i => {
      const l = src;
      if (l) K.lueur(vx - 21 + i * 14, vy, 15, '#ff3a2a', 0.9);
      K.rond(vx - 21 + i * 14, vy, 4.4, { f: l ? '#ff4a3a' : '#8a7420' });
    });
    if (src) K.bul('il marche', 83, 40, { f: aC.ok });
    else if (e < 4) K.bul(e === 2 ? 'L-N, L-PE, N-PE' : 'rien', 270, 40, { f: '#c9d4ee' });
    else {
      K.oui(270, 44, 1.4);
      K.perso(300, 268, { s: 0.9, bras: 0.8 });
    }
    ['1. Tester', '2. Mesurer', '3. Retester'].forEach((s, i) =>
      K.txt(s, 66 + i * 114, 18, {
        s: 14,
        c:
          (i === 0 && e === 0) || (i === 1 && (e === 1 || e === 2)) || (i === 2 && e >= 3) ? aC.or : '#6f7fae'
      })
    );
  }
});

anim({
  id: 'isolement',
  m: 'mesures',
  t: 'La mesure d’isolement',
  s: 'Chercher la fuite avant de mettre sous tension.',
  p: { f: 0, u: 0 },
  et: [
    {
      x: 'L’isolant d’un câble doit empêcher le courant de sortir. Avant la mise sous tension, on vérifie qu’il tient.',
      p: { u: 0 }
    },
    {
      x: 'Le *mégohmmètre* envoie 500 volts continus entre les conducteurs et la terre, et regarde ce qui passe.',
      p: { u: 1 }
    },
    {
      x: 'Isolant sain : presque rien ne passe. La résistance est énorme, par exemple 200 mégohms.',
      p: { u: 1, f: 0 }
    },
    {
      x: 'Câble blessé ou humide : le courant fuit. La valeur s’effondre. Sous *0,5 mégohm*, on ne met pas sous tension.',
      p: { u: 1, f: 1 }
    },
    {
      x: 'On fait toujours cette mesure *hors tension*, et on débranche l’électronique : 500 volts la détruiraient.',
      p: { u: 0, f: 0 }
    }
  ],
  d(K, p) {
    K.box(30, 60, 210, 62, { f: '#5a6480', r: 31 });
    K.box(30, 66, 210, 50, { f: '#79839e', r: 25 });
    [
      [82, aC.L],
      [100, aC.N]
    ].forEach(([y, c]) =>
      K.fil(
        [
          [18, y],
          [252, y]
        ],
        c,
        8
      )
    );
    K.fil(
      [
        [18, 176],
        [252, 176]
      ],
      aC.T,
      8
    );
    K.txt('terre', 40, 196, { s: 13, c: aC.T });
    K.al(p.f, () => {
      const x = K.x;
      x.fillStyle = '#101a3a';
      x.beginPath();
      x.moveTo(126, 123);
      x.lineTo(136, 104);
      x.lineTo(150, 108);
      x.lineTo(160, 123);
      x.fill();
      if (p.u > 0.5) (K.arc(143, 106, 143, 172, '#ffe14a', 4), K.lueur(143, 140, 60, '#ff7a1f', 0.7));
      K.rond(120 + Math.sin(K.t) * 2, 150, 4, { f: '#7cc6ff' });
      K.rond(166, 146, 5, { f: '#7cc6ff' });
    });
    K.al(p.u, () => {
      K.line(
        [
          [252, 82],
          [292, 82],
          [292, 108]
        ],
        '#e0382f',
        5
      );
      K.line(
        [
          [252, 176],
          [292, 176],
          [292, 160]
        ],
        '#7380a8',
        5
      );
      if (p.f > 0.5)
        K.flow(
          [
            [292, 108],
            [292, 82],
            [143, 82],
            [143, 176],
            [292, 176],
            [292, 160]
          ],
          1.1
        );
    });
    const v = p.f > 0.5 ? '0,08' : p.u > 0.5 ? '200' : '- -';
    K.box(252, 106, 86, 58, { f: '#2c3560', c: p.f > 0.5 ? aC.ko : aC.or, r: 12 });
    K.box(259, 113, 72, 27, { f: '#d7e8c4', r: 4 });
    K.txt(v, 288, 127, { s: 18, c: '#14204a' });
    K.txt('MΩ', 295, 152, { s: 14, c: aC.or });
    K.txt('limite : 0,5 MΩ', 180, 226, { s: 18, c: aC.or });
    if (p.u > 0.5) (p.f > 0.5 ? K.non : K.oui)(60, 226, 1.2);
    if (p.u > 0.5) K.bul('500 V continu', 140, 32);
  }
});
