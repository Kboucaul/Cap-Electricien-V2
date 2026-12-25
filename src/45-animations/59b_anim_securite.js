/** Cours animés : réseau, sécurité, protections, câbles, éclairage, schémas (voir 58_anim_moteur.js) */

anim({
  id: 'chemin',
  m: 'reseau',
  t: 'De la centrale à ta prise',
  s: 'Pourquoi monter à 400 000 volts ?',
  h: 'Du site de production à la prise',
  p: { e: 0 },
  et: [
    {
      x: 'La centrale produit le courant vers 20 000 volts. Si on l’envoyait tel quel, il faudrait un courant énorme, et tout se perdrait en chaleur.',
      p: { e: 0 }
    },
    {
      x: 'Un transformateur *élève* la tension à 400 000 volts. À puissance égale, le courant devient tout petit, et les pertes aussi.',
      p: { e: 1 }
    },
    { x: 'Près des villes, le *poste source* la redescend à 20 000 volts pour la distribuer.', p: { e: 2 } },
    {
      x: 'Dans ton quartier, un dernier transformateur donne 230 et 400 volts. C’est lui qui arrive chez toi.',
      p: { e: 3 }
    },
    {
      x: 'Retiens le principe : on monte la tension pour *voyager*, on la baisse pour *utiliser*.',
      p: { e: 3 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      X = [36, 122, 212, 312],
      y = 168;
    K.box(0, y + 32, 360, 90, { f: '#1c3a2c', r: 0 });
    K.box(X[0] - 24, y - 10, 48, 44, { f: '#5a6480' });
    [-10, 10].forEach(d => {
      K.box(X[0] + d - 7, y - 46, 14, 40, { f: '#79839e', r: 3 });
      for (let i = 0; i < 3; i++)
        K.rond(X[0] + d + Math.sin(K.t + i) * 4, y - 56 - ((K.t * 14 + i * 12) % 36), 6 + i * 2, {
          f: '#c9d4ee40'
        });
    });
    [
      [X[1], 1],
      [X[1] + 48, 1]
    ].forEach(([x]) => {
      K.line(
        [
          [x - 14, y + 32],
          [x, y - 70],
          [x + 14, y + 32]
        ],
        '#8a9ac2',
        3
      );
      K.line(
        [
          [x - 20, y - 48],
          [x + 20, y - 48]
        ],
        '#8a9ac2',
        3
      );
      for (let i = 0; i < 4; i++)
        K.line(
          [
            [x - 11 + i * 2, y + 14 - i * 22],
            [x + 9 - i * 2, y - 4 - i * 22]
          ],
          '#8a9ac2',
          1.6
        );
    });
    K.box(X[2] - 18 + 20, y - 4, 40, 38, { f: '#5a7ac0' });
    K.txt('⚡', X[2] + 22, y + 15, { s: 16 });
    const x = K.x;
    K.box(X[3] - 26, y - 6, 56, 40, { f: '#e8c39a' });
    x.fillStyle = '#c0503a';
    x.beginPath();
    x.moveTo(X[3] - 34, y - 4);
    x.lineTo(X[3] + 2, y - 32);
    x.lineTo(X[3] + 38, y - 4);
    x.fill();
    K.box(X[3] - 10, y + 8, 14, 14, { f: e >= 3 ? '#ffe27a' : '#4a4438', r: 2 });
    if (e >= 3) K.lueur(X[3] - 3, y + 15, 34, '#ffd23d', 0.8);
    const L = [
        [
          [X[0] + 24, y + 6],
          [X[1] - 34, y - 48]
        ],
        [
          [X[1] - 34, y - 48],
          [X[1] + 50, y - 40],
          [X[1] + 74, y - 44]
        ],
        [
          [X[1] + 74, y - 44],
          [X[2] + 6, y + 2]
        ],
        [
          [X[2] + 42, y + 8],
          [X[3] - 26, y + 8]
        ]
      ],
      U = ['20 000 V', '400 000 V', '20 000 V', '230 / 400 V'];
    L.forEach((P, i) => {
      const on = i <= e;
      K.line(P, on ? (i === 1 ? '#ff6a5a' : aC.or) : '#4a5680', i === 1 ? 3 : i === 3 ? 5 : 4);
      if (on) K.flow(P, 1.2);
    });
    [
      [X[0] + 8, y - 88],
      [X[1] + 24, y - 96],
      [X[2] + 22, y - 30],
      [X[3], y - 46]
    ].forEach(
      ([a, b], i) => i <= e && K.bul(U[i], a + (i ? 0 : 14), b, { f: i === e ? aC.or : '#c9d4ee', s: 12.5 })
    );
    K.jauge(
      60,
      236,
      240,
      e === 0 ? 0.9 : 0.12,
      e === 0 ? aC.ko : aC.ok,
      e === 0 ? 'pertes énormes' : 'pertes faibles'
    );
  }
});

anim({
  id: 'transfo',
  m: 'reseau',
  t: 'Le transformateur',
  s: 'Changer la tension sans que rien ne se touche.',
  p: { n: 8, dc: 0, f: 0 },
  et: [
    {
      x: 'Un transformateur, c’est deux bobines autour d’un même anneau de fer. Elles ne se touchent pas.',
      p: { f: 0 }
    },
    {
      x: 'Le courant alternatif de la première crée un champ magnétique qui change sans arrêt. Le fer le guide jusqu’à la deuxième.',
      p: { f: 1 }
    },
    {
      x: 'Ce champ qui bouge fait naître une tension dans la deuxième bobine. Deux fois moins de *spires*, deux fois moins de tension.',
      p: { f: 1, n: 4 }
    },
    {
      x: 'En courant continu, le champ ne bouge pas : rien ne sort. Un transformateur ne marche qu’en *alternatif*.',
      p: { f: 0, n: 4, dc: 1 }
    },
    {
      x: 'À toi : change le nombre de spires de la deuxième bobine.',
      p: { f: 1, n: 8, dc: 0 },
      r: { k: 'n', n: 'Spires au secondaire', a: 1, b: 16 }
    }
  ],
  d(K, p) {
    const n = Math.max(1, Math.round(p.n)),
      u2 = (230 * n) / 8,
      s = Math.sin(K.t * 5);
    K.box(96, 52, 168, 150, { f: '#7d8896', r: 12 });
    K.box(130, 86, 100, 82, { f: '#101a3a', r: 8 });
    if (p.f > 0.4 && !p.dc) {
      const P = [
        [113, 69],
        [247, 69],
        [247, 185],
        [113, 185],
        [113, 69]
      ];
      K.flow(P, s * 2.2, { c: '#7dffcb', r: 4, gap: 26, fix: 1 });
    }
    const bob = (x, k, c) => {
      const h = Math.min(8.6, 84 / k);
      for (let i = 0; i < k; i++)
        K.line(
          [
            [x - 23, 127 - ((k - 1) * h) / 2 + i * h],
            [x + 23, 124 - ((k - 1) * h) / 2 + i * h]
          ],
          c,
          Math.min(5.4, h * 0.62)
        );
    };
    bob(113, 8, '#e8935a');
    bob(247, n, '#f0c04a');
    K.fil(
      [
        [90, 98],
        [40, 98],
        [40, 108]
      ],
      aC.L
    );
    K.fil(
      [
        [90, 156],
        [40, 156],
        [40, 148]
      ],
      aC.N
    );
    K.flow(
      [
        [90, 98],
        [40, 98],
        [40, 156],
        [90, 156]
      ],
      p.dc > 0.5 ? 0.8 : p.f > 0.4 ? 0.9 : 0,
      { ac: p.dc > 0.5 ? 0 : 1 }
    );
    if (p.dc > 0.5) K.pile(40, 128, '=', { w: 50 });
    else K.gen(40, 128, '', 20);
    K.txt(p.dc > 0.5 ? 'continu' : '230 V', 40, 182, { s: 15 });
    const k = p.dc > 0.5 ? 0 : aClamp(u2 / 230, 0, 1.3) * (p.f > 0.4 ? 1 : 0);
    K.fil(
      [
        [270, 98],
        [320, 98],
        [320, 112]
      ],
      aC.L
    );
    K.fil(
      [
        [270, 156],
        [320, 156],
        [320, 144]
      ],
      aC.N
    );
    if (k > 0.1)
      K.flow(
        [
          [270, 98],
          [320, 98],
          [320, 156],
          [270, 156]
        ],
        0.4 + 0.5 * k,
        { ac: 1 }
      );
    K.lampe(320, 126, k, 17);
    K.txt(p.dc > 0.5 ? '0 V' : Math.round(p.f > 0.4 ? u2 : 0) + ' V', 318, 182, { s: 17, c: aC.or });
    K.txt('8 spires', 113, 222, { s: 14 });
    K.txt(n + ' spire' + (n > 1 ? 's' : ''), 247, 222, { s: 14 });
    K.txt('U2 / U1 = N2 / N1', 180, 252, { s: 18, c: aC.or });
    K.txt('le champ', 180, 127, { s: 13, c: '#7dffcb' });
  }
});

anim({
  id: 'seuils',
  m: 'securite',
  t: 'Le courant dans le corps',
  s: 'Quelques milliampères suffisent.',
  p: { i: 0.5 },
  et: [
    {
      x: 'Le corps conduit le courant, surtout quand la peau est mouillée. Voici ce qui se passe quand il augmente.',
      p: { i: 0.5 }
    },
    {
      x: 'Vers *10 milliampères*, les muscles se contractent : la main se referme et on ne peut plus lâcher.',
      p: { i: 10 }
    },
    {
      x: 'Vers *30 milliampères*, les muscles de la respiration se bloquent. C’est pour cela que le différentiel coupe à 30.',
      p: { i: 30 }
    },
    {
      x: 'Vers *75 milliampères*, le cœur s’affole : il tremble au lieu de battre. Seul un défibrillateur peut le relancer.',
      p: { i: 75 }
    },
    {
      x: 'À titre de comparaison, une petite lampe LED consomme déjà 35 milliampères. Ce n’est jamais « juste une châtaigne ».',
      p: { i: 35 }
    }
  ],
  d(K, p) {
    const q = aClamp(p.i / 40);
    K.box(20, 196, 200, 14, { f: '#5a4630', r: 4 });
    K.perso(118, 196, { s: 1.85, peur: p.i > 5 ? q : 0, va: [52, 92] });
    K.box(22, 66, 30, 60, { f: '#8a9ac2', r: 6 });
    K.rond(46, 92, 6, { f: '#e9a35f' });
    const P = [
      [52, 92],
      [92, 104],
      [112, 112],
      [116, 150],
      [108, 192]
    ];
    if (p.i > 1) {
      K.line(P, `rgba(255,220,90,${0.35 + 0.5 * q})`, 3 + q * 7);
      K.flow(P, 0.5 + q * 1.8);
      if (p.i > 5) K.arc(52, 92, 84, 101);
    }
    const c = p.i > 60 ? Math.sin(K.t * 40) * 1.6 : Math.max(0, Math.sin(K.t * 6)) * 2,
      x = K.x;
    x.save();
    x.translate(114, 116);
    x.scale(1 + c * 0.1, 1 + c * 0.1);
    x.fillStyle = '#ff4a5a';
    x.beginPath();
    x.moveTo(0, 7);
    x.bezierCurveTo(-13, -3, -6, -12, 0, -5);
    x.bezierCurveTo(6, -12, 13, -3, 0, 7);
    x.fill();
    x.restore();
    const S = [
        [0.5, 'on sent un picotement'],
        [10, 'muscles bloqués'],
        [30, 'respiration bloquée'],
        [75, 'cœur en danger']
      ],
      y = v => 214 - Math.pow(aClamp(v / 90), 0.55) * 176;
    K.box(236, 34, 18, 184, { f: '#0a1230', r: 9 });
    const h = 218 - y(p.i);
    K.box(236, y(p.i), 18, h, {
      f: p.i > 60 ? '#ff3a3a' : p.i > 25 ? '#ff7a3a' : p.i > 8 ? '#ffb52e' : '#6fe39a',
      r: 9
    });
    S.forEach(([v, s]) => {
      const on = p.i >= v - 0.4;
      K.line(
        [
          [256, y(v)],
          [264, y(v)]
        ],
        '#fff',
        2
      );
      K.txt(fr(v) + ' mA', 268, y(v) - 7, { s: 13, a: 'left', c: on ? aC.or : '#7f8db8' });
      K.txt(s, 268, y(v) + 7, { s: 10, a: 'left', c: on ? '#fff' : '#7f8db8', max: 88 });
    });
    K.txt(fr(rd(p.i, p.i < 2 ? 1 : 0)) + ' mA', 118, 246, { s: 28, c: p.i > 25 ? aC.ko : aC.or });
  }
});

anim({
  id: 'contacts',
  m: 'securite',
  t: 'Contact direct ou indirect',
  s: 'Deux façons de prendre le jus, deux protections.',
  p: { d: 1, t: 0, c: 0 },
  et: [
    {
      x: 'Contact *direct* : on touche une pièce normalement sous tension. Un fil dénudé, une borne, une douille.',
      p: { d: 1 }
    },
    {
      x: 'On s’en protège en empêchant de toucher : isolant, capot, obturateurs dans les prises.',
      p: { d: 1, c: 1 }
    },
    {
      x: 'Contact *indirect* : on touche une carcasse métallique qui n’aurait jamais dû être sous tension. Un fil s’est abîmé à l’intérieur.',
      p: { d: 0, t: 0, c: 0 }
    },
    {
      x: 'Ici, c’est la *terre* qui sauve : le courant préfère passer par le vert-jaune, et le différentiel coupe aussitôt.',
      p: { d: 0, t: 1 }
    }
  ],
  d(K, p) {
    K.box(0, 226, 360, 60, { f: '#3a2f26', r: 0 });
    K.al(p.d, () => {
      K.fil(
        [
          [20, 70],
          [140, 70],
          [140, 130]
        ],
        aC.L,
        9
      );
      K.line(
        [
          [140, 128],
          [140, 152]
        ],
        '#f0a860',
        6
      );
      if (p.c > 0.4) {
        K.box(120, 116, 40, 48, { f: '#f4f6fc', c: '#b7c3df' });
        K.oui(140, 140);
        K.perso(236, 226, { s: 1.5, bras: 0.6 });
      } else {
        K.perso(236, 226, { s: 1.5, peur: 1, va: [146, 146] });
        K.arc(144, 146, 192, 160);
        K.flow(
          [
            [146, 146],
            [218, 152],
            [236, 170],
            [230, 226]
          ],
          1.4
        );
        K.lueur(146, 146, 40, '#ffe14a', 0.8);
      }
    });
    K.al(1 - p.d, () => {
      const on = p.t < 0.5,
        cut = !on && K.t % 3.4 > 1.5; // la terre emporte le courant, puis le différentiel coupe
      K.box(56, 116, 100, 110, { f: '#dfe4ee', c: '#aab7d6', r: 10 });
      K.rond(106, 176, 33, { f: '#5a6a96', c: '#fff', lw: 5 });
      K.box(66, 124, 80, 12, { f: '#aab7d6', r: 4 });
      K.fil(
        [
          [10, 90],
          [40, 90],
          [40, 150],
          [66, 150]
        ],
        cut ? '#6b5a4a' : aC.L,
        7
      );
      if (!cut) K.arc(66, 150, 60, 128, '#ffe14a', 3);
      if (on) {
        K.lueur(106, 170, 110, '#ff3a2a', 0.45);
        K.perso(236, 226, { s: 1.5, peur: 1, va: [158, 150] });
        K.arc(158, 150, 190, 164);
        K.flow(
          [
            [158, 150],
            [220, 156],
            [236, 172],
            [230, 226]
          ],
          1.3
        );
        K.bul('carcasse à 230 V', 106, 96, { f: aC.ko, c: '#fff' });
      } else {
        K.fil(
          [
            [60, 212],
            [30, 212],
            [30, 240]
          ],
          aC.T,
          7
        );
        K.terre(30, 250);
        if (!cut)
          K.flow(
            [
              [10, 90],
              [40, 90],
              [40, 150],
              [62, 150],
              [62, 212],
              [30, 212],
              [30, 250]
            ],
            2.4,
            { c: '#b6ff9a' }
          );
        K.perso(236, 226, { s: 1.5, bras: 0.7 });
        K.mod(320, 90, cut ? 0 : 1, '30 mA', { w: 44, h: 64 });
        if (cut) K.bul('coupé !', 320, 46, { f: aC.ok });
        else K.bul('par la terre', 92, 262, { f: '#b6ff9a' });
      }
    });
    K.txt(p.d > 0.5 ? 'CONTACT DIRECT' : 'CONTACT INDIRECT', 180, 24, { s: 19, c: aC.or });
  }
});

anim({
  id: 'consigne',
  m: 'securite',
  t: 'La consignation',
  s: 'Cinq étapes pour rentrer entier.',
  h: 'Une consignation racontée',
  p: { e: 1 },
  et: [
    {
      x: '*Séparer* : on ouvre un appareil prévu pour isoler. On voit que le circuit est ouvert.',
      p: { e: 1 }
    },
    {
      x: '*Condamner* : un cadenas et une pancarte. Personne ne peut remettre le courant, même par gentillesse.',
      p: { e: 2 }
    },
    {
      x: '*Identifier* : on vérifie qu’on est bien sur le bon circuit. Deux armoires jumelles, ça arrive tous les jours.',
      p: { e: 3 }
    },
    {
      x: '*Vérifier l’absence de tension* avec un VAT, testé avant et après, sur tous les conducteurs.',
      p: { e: 4 }
    },
    {
      x: '*Mettre à la terre et en court-circuit*, quand c’est nécessaire. Si quelqu’un remet le courant par erreur, tout déclenche, et toi tu es protégé.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    ['Séparer', 'Condamner', 'Identifier', 'Vérifier', 'Terre'].forEach((s, i) => {
      const x = 38 + i * 71;
      K.rond(x, 26, 14, { f: i + 1 < e ? '#2fae63' : i + 1 === e ? aC.or : '#2a3869' });
      K.txt(i + 1 < e ? '✓' : String(i + 1), x, 26.5, { s: 14, c: i + 1 === e ? '#14204a' : '#fff' });
      K.txt(s, x, 50, { s: 11, c: i + 1 === e ? aC.or : '#aebbe6' });
      if (i < 4)
        K.line(
          [
            [x + 17, 26],
            [x + 54, 26]
          ],
          i + 1 < e ? '#2fae63' : '#2a3869',
          4
        );
    });
    K.fil(
      [
        [10, 104],
        [74, 104]
      ],
      aC.L,
      8
    );
    K.fil(
      [
        [140, 104],
        [320, 104],
        [320, 150]
      ],
      aC.L,
      8
    );
    K.flow(
      [
        [10, 104],
        [74, 104]
      ],
      0.8
    );
    K.box(66, 70, 82, 74, { f: '#1c2a56', c: '#c9d4ee' });
    K.inter(107, 104, 1, aC.L, { l: 46 });
    if (e >= 2) {
      const x = K.x;
      x.strokeStyle = '#c9d4ee';
      x.lineWidth = 6;
      x.beginPath();
      x.arc(107, 140, 11, Math.PI, 0);
      x.stroke();
      K.box(90, 140, 34, 28, { f: '#e0382f', r: 6 });
      K.box(80, 172, 54, 32, { f: '#fff', c: '#e0382f' });
      K.txt('NE PAS', 107, 182, { s: 10, c: '#e0382f' });
      K.txt('MANŒUVRER', 107, 194, { s: 8, c: '#e0382f' });
    }
    K.box(286, 150, 60, 70, { f: '#5a6a96', c: e === 3 ? aC.or : '#8a9ac2', lw: e === 3 ? 5 : 2.5 });
    K.txt(e >= 3 ? 'POMPE 2' : '?', 316, 185, { s: e >= 3 ? 11.5 : 22 });
    if (e === 3) (K.perso(236, 246, { s: 1.15, va: [280, 180] }), K.bul('c’est bien elle', 226, 130));
    if (e === 4) {
      K.perso(226, 246, { s: 1.15, va: [262, 150] });
      K.line(
        [
          [262, 150],
          [290, 110]
        ],
        '#e0382f',
        5
      );
      K.line(
        [
          [262, 150],
          [306, 112]
        ],
        '#7380a8',
        5
      );
      K.box(248, 140, 30, 20, { f: aC.or, r: 6 });
      K.bul('0 V', 262, 82, { f: aC.ok });
    }
    if (e === 5) {
      K.fil(
        [
          [200, 104],
          [200, 196]
        ],
        aC.T,
        7
      );
      K.terre(200, 212);
      K.fil(
        [
          [230, 104],
          [230, 150],
          [200, 150]
        ],
        aC.T,
        7
      );
      K.perso(258, 246, { s: 1.1, bras: 0.8 });
      K.oui(258, 150, 1.1);
    }
    if (e < 3)
      K.txt(e === 1 ? 'on voit qu’il est ouvert' : 'la clé reste dans ta poche', 200, 246, { s: 15 });
  }
});

anim({
  id: 'disjoncteur',
  m: 'protections',
  t: 'Le disjoncteur',
  s: 'Un lent et un rapide dans le même boîtier.',
  h: 'Le disjoncteur magnétothermique (divisionnaire)',
  p: { i: 0.4, b: 0, m: 0, o: 0 },
  et: [
    {
      x: 'Le courant traverse deux pièces : une lame, le *bilame*, et une petite *bobine*. En temps normal, il ne se passe rien.',
      p: { i: 0.4 }
    },
    {
      x: 'Trop d’appareils branchés : c’est la *surcharge*. Le bilame chauffe, se courbe lentement…',
      p: { i: 0.75, b: 0.75 }
    },
    {
      x: '…et finit par pousser le mécanisme. Le contact s’ouvre. Il laisse donc passer un petit dépassement de courte durée.',
      p: { i: 0, b: 1, o: 1 }
    },
    {
      x: 'Un *court-circuit*, c’est autre chose : des centaines d’ampères d’un coup. Là, la bobine attire un noyau et frappe, en quelques millièmes de seconde.',
      p: { i: 1, b: 0.1, m: 1, o: 0 },
      w: 0.5
    },
    {
      x: 'Contact ouvert, arc éteint. Retiens : bilame pour *chauffe lente*, bobine pour *choc brutal*.',
      p: { i: 0, b: 0, m: 1, o: 1 }
    }
  ],
  d(K, p) {
    K.box(26, 40, 308, 180, { f: '#e6ebf5', c: '#aab7d6', r: 16, lw: 4 });
    K.box(40, 54, 280, 152, { f: '#16224c', r: 10 });
    const a = p.o * 0.55,
      cx = 262,
      P = [
        [40, 110],
        [70, 110],
        [150, 110],
        [165, 110],
        [232, 110],
        [cx - 8, 110],
        [cx + 30, 110],
        [320, 110]
      ];
    const col = `rgb(240,${170 - 110 * p.b},${96 - 40 * p.b})`,
      x = K.x;
    K.line(
      [
        [40, 110],
        [70, 110]
      ],
      '#f0a860',
      7
    );
    // bilame
    K.lueur(108, 110, 60, '#ff5a1f', p.b * 0.8);
    x.save();
    x.strokeStyle = col;
    x.lineWidth = 11;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(70, 110);
    x.quadraticCurveTo(112, 110, 150, 110 - p.b * 34);
    x.stroke();
    x.strokeStyle = '#c9d4ee';
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(70, 114);
    x.quadraticCurveTo(112, 114, 150, 114 - p.b * 34);
    x.stroke();
    x.restore();
    K.line(
      [
        [148, 110],
        [168, 110]
      ],
      '#f0a860',
      6
    );
    K.txt('bilame', 108, 146, { s: 14 });
    // bobine
    for (let i = 0; i < 6; i++)
      K.line(
        [
          [170 + i * 11, 94],
          [175 + i * 11, 126]
        ],
        '#f0a860',
        5
      );
    K.box(166 + p.m * 22, 103, 46, 14, { f: '#dfe4ee', r: 5 });
    K.lueur(200, 110, 60, '#7cc6ff', p.m * p.i * 0.9);
    K.txt('bobine', 200, 146, { s: 14 });
    K.line(
      [
        [236, 110],
        [cx - 8, 110]
      ],
      '#f0a860',
      6
    );
    x.save();
    x.translate(cx - 8, 110);
    x.rotate(-a);
    K.line(
      [
        [0, 0],
        [38, 0]
      ],
      '#fff',
      7
    );
    x.restore();
    K.line(
      [
        [cx + 34, 110],
        [320, 110]
      ],
      '#f0a860',
      7
    );
    [cx - 8, cx + 32].forEach(q => K.rond(q, 110, 6, { f: '#ffd23d' }));
    if (p.o > 0.05 && p.o < 0.9) K.arc(cx + 24, 100 - p.o * 14, cx + 32, 110);
    if (p.i > 0.05) K.flow(P, 0.4 + p.i * p.i * 5, { gap: 30 - p.i * 16, r: 3 + p.i * 2 });
    K.txt('contact', cx + 14, 146, { s: 14 });
    K.box(150, 170, 60, 26, { f: '#c3cde4', r: 6 });
    K.box(p.o > 0.5 ? 153 : 181, 173, 26, 20, { f: p.o > 0.5 ? '#e0382f' : '#2f7dff', r: 5 });
    K.jauge(
      60,
      244,
      240,
      p.i,
      p.i > 0.9 ? aC.ko : p.i > 0.6 ? '#ff9a3a' : aC.ok,
      p.i > 0.9 ? 'court-circuit !' : p.i > 0.6 ? 'surcharge' : p.i > 0.05 ? 'courant normal' : ''
    );
    K.txt(p.o > 0.5 ? 'DÉCLENCHÉ' : 'EN SERVICE', 180, 22, { s: 17, c: p.o > 0.5 ? aC.ko : aC.ok });
  }
});

anim({
  id: 'differentiel',
  m: 'protections',
  t: 'Le différentiel',
  s: 'Il compte ce qui part et ce qui revient.',
  h: 'Le dispositif différentiel (DDR)',
  p: { f: 0, o: 0 },
  et: [
    {
      x: 'Le différentiel fait un calcul tout simple. Il compare le courant qui *part* par la phase et celui qui *revient* par le neutre.',
      p: { f: 0 }
    },
    {
      x: 'Tout va bien : 5 ampères partent, 5 ampères reviennent. Dans l’anneau, les deux effets s’annulent.',
      p: { f: 0 }
    },
    {
      x: 'Quelqu’un touche un fil : une partie du courant s’échappe par son corps vers la terre. Il en revient *moins* qu’il n’en part.',
      p: { f: 1 }
    },
    {
      x: 'Dès 30 milliampères d’écart, l’anneau le sent et ouvre le circuit, en une fraction de seconde.',
      p: { f: 1, o: 1 }
    },
    {
      x: 'Attention : si tu touches la phase *et* le neutre, rien ne part à la terre. Le différentiel ne voit rien. Il ne remplace jamais la consignation.',
      p: { f: 0, o: 0 }
    }
  ],
  d(K, p, k) {
    const on = p.o < 0.5,
      dbl = k === 4;
    K.box(0, 236, 360, 50, { f: '#3a2f26', r: 0 });
    K.inter(56, 80, p.o, aC.L, { l: 36 });
    K.inter(56, 140, p.o, aC.N, { l: 36 });
    K.fil(
      [
        [8, 80],
        [38, 80]
      ],
      aC.L
    );
    K.fil(
      [
        [8, 140],
        [38, 140]
      ],
      aC.N
    );
    K.fil(
      [
        [74, 80],
        [292, 80],
        [292, 92]
      ],
      aC.L
    );
    K.fil(
      [
        [74, 140],
        [292, 140],
        [292, 128]
      ],
      aC.N
    );
    const x = K.x;
    x.save();
    x.strokeStyle = p.f > 0.4 ? '#ff7a5a' : '#8a9ac2';
    x.lineWidth = 12;
    x.beginPath();
    x.ellipse(128, 110, 22, 54, 0, 0, 7);
    x.stroke();
    x.restore();
    K.fil(
      [
        [116, 80],
        [142, 80]
      ],
      aC.L
    );
    K.fil(
      [
        [116, 140],
        [142, 140]
      ],
      aC.N
    );
    K.lampe(292, 108, on ? 1 : 0, 18);
    if (on) {
      K.flow(
        [
          [74, 80],
          [292, 80]
        ],
        1.1
      );
      K.flow(
        [
          [292, 140],
          [74, 140]
        ],
        1.1 - p.f * 0.35,
        { gap: 24 + p.f * 14 }
      );
    }
    K.al(dbl ? 1 : p.f, () => {
      K.perso(212, 236, { s: 1.16, peur: on ? 1 : 0, va: [202, 84] });
      if (on && !dbl) {
        K.arc(202, 84, 214, 158);
        K.flow(
          [
            [204, 90],
            [212, 160],
            [212, 236]
          ],
          1.2,
          { c: '#ff9a8a' }
        );
        K.bul('30 mA vers la terre', 288, 206, { f: '#ff9a8a' });
      }
      if (dbl) {
        K.line(
          [
            [202, 178],
            [192, 146]
          ],
          '#c98d62',
          7
        );
        K.arc(202, 86, 194, 142);
        K.flow(
          [
            [202, 84],
            [214, 164],
            [194, 142]
          ],
          1.2,
          { c: '#ff9a8a' }
        );
      }
    });
    K.txt(on ? 'part : 5,00 A' : '0 A', 72, 52, { s: 15, c: aC.L });
    K.txt(on ? (p.f > 0.4 ? 'revient : 4,97 A' : 'revient : 5,00 A') : '0 A', 74, 176, { s: 15, c: aC.N });
    if (dbl) K.bul('aucun écart : il ne coupe pas', 180, 24, { f: aC.ko, c: '#fff' });
    else
      K.bul(!on ? 'COUPÉ' : p.f > 0.4 ? 'écart : 30 mA' : 'écart : 0', 180, 24, {
        f: !on ? aC.ok : p.f > 0.4 ? aC.ko : aC.ok,
        c: p.f > 0.4 && on ? '#fff' : '#14204a'
      });
  }
});

anim({
  id: 'terre',
  m: 'protections',
  t: 'Pourquoi la terre ?',
  s: 'Le fil vert-jaune qui sauve des vies.',
  h: 'La prise de terre et les liaisons',
  p: { f: 0, t: 0, o: 0 },
  et: [
    {
      x: 'Un lave-linge en bon état : le courant passe dans le moteur et revient. La carcasse n’est pas sous tension.',
      p: { f: 0 }
    },
    {
      x: 'Un fil se dénude et touche la carcasse. Sans terre, tout le métal passe à 230 volts, et *personne ne le voit*.',
      p: { f: 1, t: 0 }
    },
    {
      x: 'Avec le conducteur de protection, le courant trouve un chemin facile : la carcasse, le fil vert-jaune, la prise de terre, le sol.',
      p: { f: 1, t: 1 }
    },
    {
      x: 'Ce courant ne revient pas par le neutre. Le différentiel le voit et coupe, avant même que quelqu’un touche la machine.',
      p: { f: 1, t: 1, o: 1 }
    },
    {
      x: 'La terre et le différentiel forment une *équipe*. L’un crée la fuite, l’autre la détecte. Il faut les deux.',
      p: { f: 1, t: 1, o: 1 }
    }
  ],
  d(K, p) {
    const on = p.o < 0.5;
    K.box(0, 214, 360, 70, { f: '#5a4028', r: 0 });
    K.box(0, 210, 360, 6, { f: '#8a6a44', r: 0 });
    K.mod(52, 86, on ? 1 : 0, '30 mA', { w: 48, h: 70 });
    K.fil(
      [
        [4, 70],
        [28, 70]
      ],
      aC.L
    );
    K.fil(
      [
        [4, 104],
        [28, 104]
      ],
      aC.N
    );
    K.fil(
      [
        [76, 70],
        [150, 70],
        [150, 138],
        [182, 138]
      ],
      aC.L
    );
    K.fil(
      [
        [76, 104],
        [132, 104],
        [132, 168],
        [182, 168]
      ],
      aC.N
    );
    K.lueur(228, 150, 110, '#ff2f22', p.f * (1 - p.t) * (0.5 + 0.2 * Math.sin(K.t * 8)));
    K.box(180, 92, 98, 118, {
      f: p.f > 0.5 && p.t < 0.5 ? '#ffc9c0' : '#eef2fb',
      c: '#aab7d6',
      r: 10,
      lw: 4
    });
    K.box(190, 100, 78, 14, { f: '#c3cde4', r: 4 });
    K.rond(229, 160, 34, { f: '#4a5f9c', c: '#fff', lw: 5 });
    if (on) K.mot(229, 160, K.t * 5, 20, '');
    else K.mot(229, 160, 0, 20, '');
    K.al(
      p.f,
      () => (
        K.line(
          [
            [184, 138],
            [190, 128],
            [184, 118]
          ],
          '#f0a860',
          4
        ),
        on && K.arc(184, 134, 182, 114)
      )
    );
    K.al(p.t, () => {
      K.fil(
        [
          [270, 200],
          [310, 200],
          [310, 236]
        ],
        aC.T,
        7
      );
      K.line(
        [
          [310, 216],
          [310, 268]
        ],
        '#c98f5a',
        7
      );
      if (on && p.f > 0.5)
        K.flow(
          [
            [184, 130],
            [184, 200],
            [310, 200],
            [310, 262]
          ],
          2.2,
          { c: '#c8ff9a' }
        );
    });
    if (p.t < 0.5 && p.f > 0.5) K.perso(320, 212, { s: 1.15, peur: 1, va: [282, 150] });
    if (on) {
      K.flow(
        [
          [76, 70],
          [150, 70],
          [150, 138],
          [182, 138]
        ],
        1
      );
      if (p.f < 0.5)
        K.flow(
          [
            [182, 168],
            [132, 168],
            [132, 104],
            [76, 104]
          ],
          1
        );
    }
    K.bul(
      !on
        ? 'coupé : personne n’est touché'
        : p.f < 0.5
          ? 'tout va bien'
          : p.t < 0.5
            ? 'carcasse à 230 V'
            : 'la fuite part à la terre',
      200,
      28,
      {
        f: !on || p.f < 0.5 ? aC.ok : p.t < 0.5 ? aC.ko : aC.or,
        c: p.f > 0.5 && p.t < 0.5 ? '#fff' : '#14204a'
      }
    );
  }
});

anim({
  id: 'section',
  m: 'cables',
  t: 'Choisir la section',
  s: 'Le fil, le disjoncteur et l’appareil doivent s’entendre.',
  h: 'Choisir une section, la méthode complète',
  p: { s: 0.25, i: 0.3, d: 16, f: 0 },
  et: [
    {
      x: 'Un fil, c’est comme une route. Un fil de 1,5 millimètre carré est une petite rue : *16 ampères* au maximum.',
      p: { s: 0.25, i: 0.35, d: 16 }
    },
    {
      x: 'Pour des prises, on élargit : 2,5 millimètres carrés et un disjoncteur de *20 ampères*.',
      p: { s: 0.45, i: 0.5, d: 20 }
    },
    {
      x: 'Pour une plaque, il faut une avenue : 6 millimètres carrés et *32 ampères*.',
      p: { s: 1, i: 1, d: 32 }
    },
    {
      x: 'Le disjoncteur est là pour protéger le *fil*. Si tu mets un 32 ampères sur du 1,5, il ne coupera pas, et le fil brûlera dans le mur.',
      p: { s: 0.25, i: 1, d: 32, f: 1 }
    },
    {
      x: 'La règle : courant demandé, plus petit que le calibre, plus petit que ce que le fil supporte.',
      p: { s: 0.45, i: 0.5, d: 20, f: 0 }
    }
  ],
  d(K, p) {
    const h = 16 + p.s * 52,
      y = 124;
    K.lueur(200, y, 150, '#ff4a1f', p.f * 0.7);
    K.box(96, y - h / 2 - 9, 250, h + 18, { f: p.f > 0.5 ? '#7a3a2a' : '#8a4b2a', r: (h + 18) / 2 });
    K.box(96, y - h / 2, 250, h, { f: p.f > 0.5 ? '#ff8a4a' : '#f0a860', r: h / 2 });
    const n = Math.max(1, Math.round(p.s * 4));
    for (let i = 0; i < n; i++)
      K.flow(
        [
          [96, y - h / 2 + ((i + 0.5) * h) / n],
          [346, y - h / 2 + ((i + 0.5) * h) / n]
        ],
        0.5 + p.i * 1.5,
        { gap: 26 - p.i * 10 }
      );
    K.mod(52, y, 1, Math.round(p.d) + ' A', { w: 50, h: 88, s: 14 });
    if (p.f > 0.3)
      [150, 210, 270].forEach((x, i) =>
        K.flamme(x, y - h / 2 - 6, p.f * (0.6 + 0.2 * Math.sin(K.t * 6 + i)))
      );
    const mm = p.s < 0.35 ? '1,5 mm²' : p.s < 0.7 ? '2,5 mm²' : '6 mm²';
    K.txt(mm, 220, 44, { s: 26, c: aC.or });
    K.txt(p.s < 0.35 ? 'éclairage' : p.s < 0.7 ? 'prises' : 'plaque de cuisson', 220, 68, { s: 14 });
    const X = v => 40 + (v / 40) * 280,
      Iz = p.s < 0.35 ? 17 : p.s < 0.7 ? 24 : 36,
      Ib = p.i * 30;
    K.line(
      [
        [40, 222],
        [320, 222]
      ],
      '#5a688f',
      4
    );
    [
      [Ib, 'demandé', '#7cc6ff'],
      [p.d, 'calibre', aC.or],
      [Iz, 'fil', p.f > 0.5 ? aC.ko : aC.ok]
    ].forEach(([v, s, c], i) => {
      K.rond(X(v), 222, 8, { f: c, c: '#fff' });
      K.txt(s, X(v), i === 1 ? 202 : 244, { s: 13, c });
    });
    if (p.f > 0.5) K.bul('le fil chauffe, le disjoncteur ne dit rien', 180, 180, { f: aC.ko, c: '#fff' });
  }
});

anim({
  id: 'chute',
  m: 'cables',
  t: 'La chute de tension',
  s: 'Pourquoi le garage au fond du jardin est faible.',
  p: { l: 0.2, s: 0 },
  et: [
    { x: 'Un fil freine un peu le courant. Sur quelques mètres, on perd à peine un volt.', p: { l: 0.2 } },
    {
      x: 'Mais plus la ligne est *longue*, plus la perte grandit. Au bout du jardin, il ne reste que 210 volts : la lampe faiblit, le moteur chauffe.',
      p: { l: 1 }
    },
    {
      x: 'On n’a pas le droit de perdre plus de 3 % pour l’éclairage et *5 %* pour le reste, soit 11,5 volts sur 230.',
      p: { l: 1 }
    },
    {
      x: 'La solution : un fil plus *gros*. Deux fois plus de section, deux fois moins de perte.',
      p: { l: 1, s: 1 }
    },
    {
      x: 'À toi : change la longueur et surveille la tension qui arrive.',
      p: { l: 0.5, s: 0 },
      r: { k: 'l', n: 'Longueur', a: 0.05, b: 1, pas: 0.05, u: 'm', f: v => Math.round(v * 60) }
    }
  ],
  d(K, p) {
    const L = p.l * 60,
      S = p.s > 0.5 ? 6 : 2.5,
      dU = (2 * 0.0225 * L * 18) / S,
      U = 230 - dU,
      X = 64 + p.l * 206,
      ko = dU > 11.5;
    K.box(0, 190, 360, 92, { f: '#1f4a34', r: 0 });
    K.box(16, 126, 52, 66, { f: '#e8c39a', r: 4 });
    const x = K.x;
    x.fillStyle = '#c0503a';
    x.beginPath();
    x.moveTo(8, 128);
    x.lineTo(42, 96);
    x.lineTo(76, 128);
    x.fill();
    K.box(X, 142, 64, 50, { f: '#8a9ac2', r: 4 });
    K.box(X - 4, 134, 72, 11, { f: '#5a688f', r: 3 });
    K.lampe(X + 32, 162, aClamp(1 - dU / 26), 13);
    const w = 5 + p.s * 7,
      P = [
        [60, 176],
        [60, 220],
        [X + 14, 220],
        [X + 14, 184]
      ];
    K.fil(P, aC.L, w);
    K.flow(P, 0.9);
    K.txt('230 V', 42, 158, { s: 14, c: '#14204a' });
    K.txt(Math.round(L) + ' m', (60 + X) / 2, 244, { s: 17 });
    K.txt(fr(S) + ' mm²', (60 + X) / 2, 264, { s: 13, c: aC.or });
    // la tension descend le long de la ligne
    K.box(40, 22, 290, 62, { f: '#0a1230', r: 10 });
    K.line(
      [
        [52, 34],
        [318, 34 + Math.min(40, dU * 1.7)]
      ],
      ko ? aC.ko : aC.ok,
      5
    );
    K.line(
      [
        [52, 34 + 11.5 * 1.7],
        [318, 34 + 11.5 * 1.7]
      ],
      '#ffffff70',
      2,
      { d: [6, 5] }
    );
    K.txt('limite 5 %', 84, 64, { s: 11 });
    K.bul(`${fr(rd(U, 0))} V`, Math.min(312, X + 32), 116, {
      f: ko ? aC.ko : aC.ok,
      c: ko ? '#fff' : '#14204a',
      s: 16
    });
  }
});

anim({
  id: 'simple',
  m: 'eclairage',
  t: 'L’interrupteur coupe la phase',
  s: 'Un détail qui évite de s’électriser.',
  p: { o: 0, n: 0, t: 0 },
  et: [
    {
      x: 'Montage correct : la phase passe par l’interrupteur, et le neutre va tout droit à la lampe.',
      p: { o: 0 }
    },
    {
      x: 'On éteint : la phase est coupée *avant* la lampe. La douille n’est plus sous tension.',
      p: { o: 1 }
    },
    {
      x: 'Montage dangereux : l’interrupteur coupe le *neutre*. La lampe s’éteint aussi, alors on croit que tout va bien.',
      p: { o: 1, n: 1 }
    },
    {
      x: 'Mais la phase attend toujours dans la douille. Tu dévisses l’ampoule, et c’est toi qui fermes le circuit.',
      p: { o: 1, n: 1, t: 1 }
    },
    {
      x: 'Règle d’or : l’interrupteur coupe toujours la *phase*. Et on coupe quand même au tableau avant de toucher.',
      p: { o: 1, n: 0, t: 0 }
    }
  ],
  d(K, p) {
    const bad = p.n > 0.5,
      on = p.o < 0.5,
      yL = 60,
      yN = 224;
    K.txt('L', 16, yL, { s: 16, c: aC.L });
    K.txt('N', 16, yN, { s: 16, c: aC.N });
    if (bad) {
      K.fil(
        [
          [30, yL],
          [270, yL],
          [270, 112]
        ],
        aC.L
      );
      K.fil(
        [
          [30, yN],
          [110, yN]
        ],
        aC.N
      );
      K.inter(130, yN, p.o, aC.N, { l: 40 });
      K.fil(
        [
          [150, yN],
          [270, yN],
          [270, 160]
        ],
        aC.N
      );
      K.lueur(270, 104, 36, '#ff3a2a', 0.8);
      K.flow(
        [
          [30, yL],
          [270, yL],
          [270, 112]
        ],
        0.25
      );
    } else {
      K.fil(
        [
          [30, yL],
          [110, yL]
        ],
        aC.L
      );
      K.inter(130, yL, p.o, aC.L, { l: 40 });
      K.fil(
        [
          [150, yL],
          [270, yL],
          [270, 112]
        ],
        on ? aC.R : '#6b5a86'
      );
      K.fil(
        [
          [30, yN],
          [270, yN],
          [270, 160]
        ],
        aC.N
      );
    }
    if (on)
      K.flow(
        [
          [30, yL],
          [270, yL],
          [270, yN],
          [30, yN]
        ],
        1
      );
    K.lampe(270, 134, on ? 1 : 0, 24);
    K.al(p.t, () => {
      K.perso(200, 226, { s: 1.35, peur: 1, va: [252, 124] });
      K.arc(252, 122, 224, 158);
      K.flow(
        [
          [256, 122],
          [216, 160],
          [198, 226]
        ],
        1.3,
        { c: '#ff9a8a' }
      );
    });
    K.bul(bad ? 'il coupe le neutre' : 'il coupe la phase', bad ? 92 : 130, bad ? 188 : 98, {
      f: bad ? aC.ko : aC.ok,
      c: bad ? '#fff' : '#14204a'
    });
    if (!on)
      K.bul(bad ? 'douille : 230 V' : 'douille : 0 V', 306, 90, {
        f: bad ? aC.ko : aC.ok,
        c: bad ? '#fff' : '#14204a',
        s: 12
      });
    (bad ? K.non : K.oui)(336, 24, 1.2);
  }
});

anim({
  id: 'vv',
  m: 'eclairage',
  t: 'Le va-et-vient',
  s: 'Allumer en bas, éteindre en haut.',
  h: 'Va-et-vient (VV)',
  p: { a: 0, b: 1 },
  et: [
    {
      x: 'Chaque interrupteur a trois bornes : un *commun* et deux sorties. Les deux fils entre eux s’appellent les *navettes*.',
      p: { a: 0, b: 1 }
    },
    {
      x: 'La phase entre par le commun du premier. Il choisit la navette du haut. L’autre est branché sur celle du bas : le chemin est coupé.',
      p: { a: 0, b: 1 }
    },
    {
      x: 'J’appuie en haut de l’escalier. Les deux choisissent la même navette : la lampe s’allume.',
      p: { a: 0, b: 0 }
    },
    {
      x: 'J’arrive en bas et j’appuie. Le premier change de navette : le chemin est de nouveau coupé, la lampe s’éteint.',
      p: { a: 1, b: 0 }
    },
    {
      x: 'Quel que soit celui que tu touches, l’état s’inverse. Pour un troisième point, on ajoute un *permutateur* au milieu.',
      p: { a: 1, b: 1 }
    }
  ],
  d(K, p) {
    const h = 62,
      b = 118,
      y = 90,
      on = Math.abs(p.a - p.b) < 0.25,
      ya = h + 5 + (b - h - 10) * p.a,
      yb = h + 5 + (b - h - 10) * p.b;
    K.fil(
      [
        [14, y],
        [58, y]
      ],
      aC.L
    );
    K.fil(
      [
        [106, h],
        [224, h]
      ],
      aC.R
    );
    K.fil(
      [
        [106, b],
        [224, b]
      ],
      aC.R
    );
    K.fil(
      [
        [272, y],
        [320, y],
        [320, 142]
      ],
      on ? aC.R : '#6b5a86'
    );
    K.fil(
      [
        [320, 194],
        [320, 238],
        [14, 238]
      ],
      aC.N
    );
    K.line(
      [
        [60, y],
        [104, ya]
      ],
      '#fff',
      6
    );
    K.line(
      [
        [270, y],
        [226, yb]
      ],
      '#fff',
      6
    );
    [
      [60, y],
      [270, y]
    ].forEach(q => K.rond(q[0], q[1], 7, { f: aC.or, c: '#fff' }));
    [
      [106, h],
      [106, b],
      [224, h],
      [224, b]
    ].forEach(q => K.rond(q[0], q[1], 6, { f: aC.R, c: '#fff' }));
    const z = p.a > 0.5 ? b : h;
    if (on)
      K.flow(
        [
          [14, y],
          [60, y],
          [106, z],
          [224, z],
          [270, y],
          [320, y],
          [320, 238],
          [14, 238]
        ],
        1.1
      );
    else
      K.flow(
        [
          [14, y],
          [60, y],
          [106, z],
          [218, z]
        ],
        0.12
      );
    K.lampe(320, 166, on ? 1 : 0, 22);
    K.txt('navettes', 165, 90, { s: 14, c: aC.R });
    K.txt('commun', 58, 132, { s: 12.5, c: aC.or });
    K.txt('commun', 284, 128, { s: 12.5, c: aC.or });
    K.txt('L', 14, y - 18, { s: 15, c: aC.L });
    K.txt('N', 14, 220, { s: 15, c: aC.N });
    // l'escalier
    const x = K.x;
    x.fillStyle = '#33406e';
    x.beginPath();
    x.moveTo(60, 226);
    for (let i = 0; i < 6; i++) {
      x.lineTo(60 + i * 32, 226 - i * 11);
      x.lineTo(92 + i * 32, 226 - i * 11);
    }
    x.lineTo(252, 226);
    x.fill();
    const u = aClamp(p.a);
    K.perso(p.b > 0.5 && p.a < 0.5 ? 232 : 232 - u * 158, p.b > 0.5 && p.a < 0.5 ? 171 : 171 + u * 55, {
      s: 0.62,
      bras: 0.6
    });
    K.bul(on ? 'allumé' : 'éteint', 165, 26, { f: on ? aC.or : '#c9d4ee' });
  }
});

anim({
  id: 'telerupteur',
  m: 'eclairage',
  t: 'Le télérupteur',
  s: 'Un appui allume, un appui éteint.',
  h: 'Télérupteur (TL)',
  p: { ap: 0, on: 0 },
  et: [
    {
      x: 'Deux circuits à ne pas mélanger. À gauche, la *commande* : les boutons poussoirs et la bobine. À droite, la *puissance* : le contact et les lampes.',
      p: { ap: 0, on: 0 }
    },
    {
      x: 'J’appuie une fraction de seconde. La bobine reçoit du courant et fait basculer le contact.',
      p: { ap: 1, on: 1 }
    },
    {
      x: 'Je relâche. La bobine ne consomme plus rien, mais le contact *garde sa position*. La lampe reste allumée.',
      p: { ap: 0, on: 1 }
    },
    {
      x: 'Un nouvel appui, sur n’importe quel bouton, et le contact bascule encore : la lampe s’éteint.',
      p: { ap: 2, on: 0 }
    },
    {
      x: 'Les poussoirs sont en *parallèle*. On peut en ajouter autant qu’on veut, avec seulement deux fils.',
      p: { ap: 0, on: 0 }
    }
  ],
  d(K, p) {
    K.fil(
      [
        [10, 40],
        [350, 40]
      ],
      aC.L
    );
    K.fil(
      [
        [10, 244],
        [350, 244]
      ],
      aC.N
    );
    K.txt('L', 14, 22, { s: 15, c: aC.L });
    K.txt('N', 14, 262, { s: 15, c: aC.N });
    const a1 = aClamp(1 - Math.abs(p.ap - 1)),
      a2 = aClamp(p.ap - 1),
      ac = Math.max(a1, a2) > 0.5,
      on = p.on > 0.5;
    [
      [50, a1],
      [104, a2]
    ].forEach(([x, a]) => {
      K.fil(
        [
          [x, 40],
          [x, 78]
        ],
        aC.L,
        5
      );
      K.fil(
        [
          [x, 104],
          [x, 134],
          [77, 134],
          [77, 160]
        ],
        aC.R,
        5
      );
      K.rond(x, 78, 4.5, { f: '#fff' });
      K.rond(x, 104, 4.5, { f: '#fff' });
      K.line(
        [
          [x + 12 - a * 10, 78 + 2],
          [x + 12 - a * 10, 102]
        ],
        '#fff',
        5
      );
      K.box(x + 20 - a * 10, 82, 14, 18, { f: a > 0.5 ? aC.or : '#8a9ac2', r: 4 });
    });
    K.fil(
      [
        [77, 200],
        [77, 244]
      ],
      aC.N,
      5
    );
    K.lueur(77, 180, 60, '#ffb52e', ac ? 0.9 : 0);
    K.box(50, 160, 54, 40, { f: ac ? '#ffb52e' : '#4a5f9c', c: '#fff' });
    K.txt('A1  A2', 77, 180, { s: 13, c: ac ? '#14204a' : '#fff' });
    if (ac)
      K.flow(
        [
          [a1 > 0.5 ? 50 : 104, 40],
          [a1 > 0.5 ? 50 : 104, 134],
          [77, 134],
          [77, 244]
        ],
        1.8,
        { c: '#7cc6ff' }
      );
    K.line(
      [
        [108, 180],
        [212, 110]
      ],
      '#ffffff50',
      2.5,
      { d: [6, 6] }
    );
    K.fil(
      [
        [226, 40],
        [226, 90]
      ],
      aC.L
    );
    K.line(
      [
        [226, 126],
        [226 - (on ? 0 : 20), on ? 90 : 94]
      ],
      '#fff',
      6
    );
    K.rond(226, 90, 5, { f: aC.L, c: '#fff' });
    K.rond(226, 126, 5, { f: aC.R, c: '#fff' });
    K.fil(
      [
        [226, 126],
        [226, 160],
        [312, 160]
      ],
      on ? aC.R : '#6b5a86'
    );
    K.fil(
      [
        [260, 160],
        [260, 168]
      ],
      on ? aC.R : '#6b5a86'
    );
    [262, 316].forEach(x => {
      K.fil(
        [
          [x, 160],
          [x, 172]
        ],
        on ? aC.R : '#6b5a86',
        5
      );
      K.fil(
        [
          [x, 208],
          [x, 244]
        ],
        aC.N,
        5
      );
      K.lampe(x, 190, on ? 1 : 0, 16);
    });
    if (on)
      K.flow(
        [
          [226, 40],
          [226, 160],
          [316, 160],
          [316, 244]
        ],
        1
      );
    K.txt('commande', 77, 222, { s: 13, c: '#7cc6ff', b: '#101a3a' });
    K.txt('puissance', 290, 70, { s: 14, c: aC.or });
    K.txt('1-2', 252, 108, { s: 13 });
    if (ac) K.bul('clac !', 160, 108);
  }
});

anim({
  id: 'nonc',
  m: 'schemas',
  t: 'NO, NC et les repères',
  s: 'Un code simple sur toutes les bornes.',
  p: { a: 0, r: 0 },
  et: [
    {
      x: 'Un contact *NO* est ouvert au repos. On appuie, il se ferme. Le bouton marche est un NO.',
      p: { a: 0 }
    },
    {
      x: 'Un contact *NC* est fermé au repos. On appuie, il s’ouvre. Le bouton arrêt est un NC.',
      p: { a: 1 }
    },
    {
      x: 'Pour les reconnaître, regarde le dernier chiffre. *3-4* : c’est un NO. *1-2* : c’est un NC.',
      p: { a: 0, r: 1 }
    },
    {
      x: 'Pourquoi l’arrêt est-il un NC ? Si son fil casse, la machine s’arrête d’elle-même. C’est la *sécurité positive*.',
      p: { a: 1, r: 1 }
    },
    {
      x: 'Et sur un schéma, tout est toujours dessiné *au repos* : personne n’appuie, aucune bobine n’est alimentée.',
      p: { a: 0, r: 1 }
    }
  ],
  d(K, p) {
    [
      ['NO', 96, '13', '14', aC.ok, 1],
      ['NC', 264, '21', '22', aC.ko, 0]
    ].forEach(([n, x, b1, b2, c, no]) => {
      const f = no ? p.a : 1 - p.a,
        ok = f > 0.6;
      K.box(x - 74, 36, 148, 190, { f: '#1c2a56', c: ok ? aC.or : '#4a5a92' });
      K.fil(
        [
          [x, 50],
          [x, 86]
        ],
        aC.L
      );
      K.fil(
        [
          [x, 134],
          [x, 158]
        ],
        ok ? aC.L : '#6b5a4a'
      );
      K.rond(x, 86, 6, { f: '#fff' });
      K.rond(x, 134, 6, { f: '#fff' });
      K.line(
        [
          [x, 134],
          [x - (no ? 1 : -1) * (1 - f) * 26, 88 + (1 - f) * 6]
        ],
        '#fff',
        6
      );
      K.box(x - 60 + p.a * 14, 100, 24, 22, { f: c, r: 6 });
      K.line(
        [
          [x - 36 + p.a * 14, 111],
          [x - 8, 111]
        ],
        '#ffffff60',
        3,
        { d: [4, 4] }
      );
      K.lampe(x, 182, ok ? 1 : 0, 20);
      if (ok)
        K.flow(
          [
            [x, 50],
            [x, 158]
          ],
          1
        );
      K.txt(n, x, 20, { s: 22, c });
      K.al(p.r, () => (K.bul(b1, x + 34, 86, { s: 15 }), K.bul(b2, x + 34, 134, { s: 15 })));
    });
    K.txt(p.a > 0.5 ? 'j’appuie' : 'au repos', 180, 250, { s: 20, c: aC.or });
  }
});

anim({
  id: 'schemas4',
  m: 'schemas',
  t: 'Quatre schémas, quatre usages',
  s: 'Le même va-et-vient, vu de quatre façons.',
  h: 'Les 4 types de schémas',
  p: { s: 0 },
  et: [
    { x: 'Le schéma *architectural* montre où poser les appareils, sur le plan de la pièce.', p: { s: 0 } },
    {
      x: 'Le schéma *développé* montre comment ça marche. On suit le courant de la phase au neutre.',
      p: { s: 1 }
    },
    {
      x: 'Le schéma *multifilaire* montre chaque fil et chaque borne. C’est lui qu’on suit pour câbler.',
      p: { s: 2 }
    },
    {
      x: 'Le schéma *unifilaire* résume tout en un trait par câble, avec des petites barres pour le nombre de conducteurs. C’est celui du tableau.',
      p: { s: 3 }
    }
  ],
  d(K, p) {
    const s = Math.round(p.s),
      a = i => aClamp(1 - Math.abs(p.s - i) * 2);
    K.box(30, 46, 300, 200, { f: '#fffdf5', r: 12 });
    const n = '#14204a',
      L = (P, c = n, w = 3, o) => K.line(P, c, w, o);
    K.al(a(0), () => {
      L(
        [
          [70, 80],
          [290, 80],
          [290, 215],
          [190, 215]
        ],
        n,
        7
      );
      L(
        [
          [150, 215],
          [70, 215],
          [70, 80]
        ],
        n,
        7
      );
      K.rond(180, 146, 13, { f: '#ffe27a', c: n });
      L([
        [171, 137],
        [189, 155]
      ]);
      L([
        [189, 137],
        [171, 155]
      ]);
      [
        [92, 200],
        [272, 98]
      ].forEach(
        ([x, y]) => (
          K.rond(x, y, 5, { f: n }),
          L([
            [x, y],
            [x + 12, y - 14],
            [x + 18, y - 9]
          ]),
          L([
            [x, y],
            [x - 12, y + 6]
          ])
        )
      );
      L(
        [
          [92, 200],
          [130, 190],
          [180, 160]
        ],
        '#e0382f',
        2.5,
        { d: [6, 5] }
      );
      L(
        [
          [272, 98],
          [230, 104],
          [190, 138]
        ],
        '#e0382f',
        2.5,
        { d: [6, 5] }
      );
    });
    K.al(a(1), () => {
      K.txt('L', 58, 146, { s: 17, c: '#8a4b2a' });
      K.txt('N', 306, 146, { s: 17, c: '#1d69ab' });
      L([
        [70, 146],
        [104, 146]
      ]);
      L([
        [104, 146],
        [134, 126]
      ]);
      L([
        [136, 124],
        [178, 124]
      ]);
      L([
        [136, 168],
        [178, 168]
      ]);
      L([
        [210, 146],
        [180, 126]
      ]);
      L([
        [210, 146],
        [238, 146]
      ]);
      K.rond(252, 146, 14, { f: '#ffe27a', c: n });
      L([
        [242, 136],
        [262, 156]
      ]);
      L([
        [262, 136],
        [242, 156]
      ]);
      L([
        [266, 146],
        [294, 146]
      ]);
    });
    K.al(a(2), () => {
      [
        [84, 70, 'L', aC.L],
        [84, 90, 'N', '#1d69ab']
      ].forEach(
        ([, y, t, c]) => (
          K.txt(t, 48, y, { s: 14, c }),
          L(
            [
              [60, y],
              [300, y]
            ],
            c,
            5
          )
        )
      );
      K.box(74, 176, 46, 50, { f: '#e4e9f5', c: n });
      K.box(240, 176, 46, 50, { f: '#e4e9f5', c: n });
      K.rond(180, 146, 17, { f: '#ffe27a', c: n });
      L(
        [
          [97, 70],
          [97, 178]
        ],
        aC.L,
        5
      );
      L(
        [
          [86, 176],
          [86, 160],
          [252, 160],
          [252, 178]
        ],
        '#8a35e0',
        4
      );
      L(
        [
          [108, 176],
          [108, 168],
          [274, 168],
          [274, 178]
        ],
        '#8a35e0',
        4
      );
      L(
        [
          [263, 176],
          [263, 128],
          [188, 128],
          [188, 132]
        ],
        '#e88a1f',
        5
      );
      L(
        [
          [172, 90],
          [172, 132]
        ],
        '#1d69ab',
        5
      );
    });
    K.al(a(3), () => {
      L([
        [180, 58],
        [180, 92]
      ]);
      K.box(166, 92, 28, 26, { f: '#e4e9f5', c: n });
      K.txt('16 A', 218, 105, { s: 12.5, c: n });
      L([
        [180, 118],
        [180, 150],
        [90, 150],
        [90, 190]
      ]);
      L([
        [180, 150],
        [180, 186]
      ]);
      L([
        [180, 150],
        [270, 150],
        [270, 190]
      ]);
      [
        [180, 134, 3],
        [130, 150, 3],
        [226, 150, 3]
      ].forEach(([x, y, q]) => {
        for (let i = 0; i < q; i++)
          i * 0 === 0 &&
            L(
              y === 134
                ? [
                    [x - 6, y - 5 + i * 6],
                    [x + 6, y - 11 + i * 6]
                  ]
                : [
                    [x - 8 + i * 7, y + 6],
                    [x - 2 + i * 7, y - 6]
                  ],
              n,
              2.2
            );
      });
      K.rond(180, 198, 12, { f: '#ffe27a', c: n });
      [90, 270].forEach(
        x => (
          K.rond(x, 194, 5, { f: n }),
          L([
            [x, 194],
            [x + 13, 180],
            [x + 19, 186]
          ])
        )
      );
    });
    K.txt(
      [
        'Architectural : où ?',
        'Développé : comment ça marche ?',
        'Multifilaire : quel fil, quelle borne ?',
        'Unifilaire : l’ensemble'
      ][s],
      180,
      24,
      { s: 17, c: aC.or, max: 340 }
    );
  }
});
