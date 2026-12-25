/** Cours animés, suite : maintenance, dépannage, énergies, solaire, recharge, prévention, maths, général (voir 58_anim_moteur.js) */

anim({
  id: 'typesmaint',
  m: 'maintenance',
  h: 'Les types de maintenance',
  t: 'Avant ou après la panne ?',
  s: 'Corrective, systématique, conditionnelle.',
  p: { e: 1 },
  et: [
    {
      x: 'Attendre que ça casse, puis réparer : c’est la maintenance *corrective*. Et ça tombe toujours au mauvais moment.',
      p: { e: 1 }
    },
    { x: 'Passer à date fixe, même si tout va bien : c’est la *préventive systématique*.', p: { e: 2 } },
    { x: 'Mesurer, et n’intervenir que si la mesure dérive : c’est la *conditionnelle*.', p: { e: 3 } },
    { x: 'La caméra thermique, par exemple, voit le *point chaud* des semaines avant la panne.', p: { e: 4 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      X = u => 24 + u * 312,
      u = (K.t * 0.16) % 1;
    if (e < 4) {
      K.line(
        [
          [24, 150],
          [336, 150]
        ],
        '#8a9ac2',
        5
      );
      if (e > 1) K.txt('le temps', 306, 172, { s: 13, c: '#a9b6dc' });
      if (e === 1) {
        K.courbe(24, 130, 218, 60, q => 1 - 0.15 * q - 0.75 * Math.pow(q, 9), aC.ok, 5);
        K.flamme(X(0.72), 148, 1);
        K.txt('panne', X(0.72), 178, { s: 17, c: aC.ko });
        K.perso(X(0.9), 246, { s: 1, peur: 1 });
        K.txt('on répare après', 110, 214, { s: 17, c: aC.or });
      }
      if (e === 2) {
        [0.12, 0.34, 0.56, 0.78].forEach((q, i) => {
          K.box(X(q) - 21, 60, 42, 46, { f: '#fff', c: '#e0382f', r: 6 });
          K.box(X(q) - 21, 60, 42, 13, { f: '#e0382f', r: 5 });
          K.txt(['jan', 'avr', 'juil', 'oct'][i], X(q), 90, { s: 14, c: '#14204a' });
          K.line(
            [
              [X(q), 106],
              [X(q), 150]
            ],
            '#c9d4ee',
            3
          );
          if (u > q) K.oui(X(q), 150, 0.8);
        });
        K.perso(X(u), 146, { s: 0.6 });
        K.txt('à date fixe, même si tout va bien', 180, 214, { s: 17, c: aC.or });
      }
      if (e === 3) {
        K.line(
          [
            [24, 70],
            [336, 70]
          ],
          aC.ko,
          3,
          { d: [8, 6] }
        );
        K.txt('seuil', 316, 56, { s: 13, c: aC.ko });
        K.courbe(
          24,
          140,
          312,
          62,
          q => Math.min(1.16, 0.15 + 0.1 * Math.sin(q * 24) * (1 - q) + Math.pow(q, 3) * 1.3),
          aC.or,
          4,
          u
        );
        const v = Math.min(1.16, 0.15 + 0.1 * Math.sin(u * 24) * (1 - u) + Math.pow(u, 3) * 1.3);
        K.rond(X(u), 140 - 62 * v, 7, { f: '#fff' });
        K.txt(v > 1.12 ? 'seuil atteint : on intervient' : 'on surveille', 180, 214, {
          s: 17,
          c: v > 1.12 ? aC.ko : aC.ok
        });
      }
    } else {
      K.box(20, 30, 190, 200, { f: '#1a1040', c: '#fff', r: 10 });
      [0, 1, 2, 3].forEach(i => {
        const x = 50 + i * 43,
          h = i === 2;
        K.box(x - 16, 70, 32, 110, { f: h ? '#ff8a2a' : '#3a2a90', r: 5 });
        if (h) (K.lueur(x, 86, 60, '#ffef8a', 1), K.rond(x, 86, 12, { f: '#fff' }));
        else K.rond(x, 86, 9, { f: '#6a4ad0' });
      });
      K.line(
        [
          [136, 86],
          [226, 66]
        ],
        '#fff',
        3
      );
      K.bul('78 °C', 268, 62, { s: 20, f: '#ff8a7a' });
      K.bul('27 °C', 268, 118, { s: 20, f: '#a8c8ff' });
      K.txt('borne', 284, 164, { s: 16 });
      K.txt('mal serrée', 284, 184, { s: 16 });
      K.txt('vu avant la panne', 180, 256, { s: 17, c: aC.ok });
    }
  }
});

anim({
  id: 'sixetapes',
  m: 'maintenance',
  h: 'La méthode de dépannage (6 étapes)',
  t: 'Dépanner avec méthode',
  s: 'Six étapes, toujours les mêmes.',
  p: { e: 1 },
  et: [
    { x: '*Constater*. On écoute le client : quoi, quand, depuis quand, après quoi ?', p: { e: 1 } },
    {
      x: '*Analyser*. On lit le schéma, et on classe les causes, de la plus probable à la moins probable.',
      p: { e: 2 }
    },
    { x: '*Localiser*. On mesure pour éliminer. On ne change rien au hasard.', p: { e: 3 } },
    { x: '*Réparer*. Hors tension, consigné, avec du matériel équivalent.', p: { e: 4 } },
    {
      x: '*Vérifier* et remettre en service. Puis *rendre compte* : la fiche, et quelques mots simples au client.',
      p: { e: 5.5 }
    }
  ],
  d(K, p) {
    const e = p.e,
      n = e > 5 ? 5 : Math.round(e);
    ['Constater', 'Analyser', 'Localiser', 'Réparer', 'Vérifier', 'Rendre compte'].forEach((s, i) =>
      K.carte(12, 14 + i * 42, 128, 35, i + 1 + '. ' + s, e > 5 ? i > 3 : i + 1 === n, {
        s: 14,
        ok: i + 1 < n
      })
    );
    const X = 250;
    K.al(aV(e, 1), () => {
      K.perso(200, 234, { s: 1.35 });
      K.perso(306, 234, { s: 1.35, c: '#a86ae0' });
      K.box(206, 50, 144, 62, { f: '#fff', r: 14 });
      K.poly(
        [
          [286, 110],
          [310, 110],
          [304, 128]
        ],
        '#fff'
      );
      K.txt('Ça saute quand', 278, 72, { s: 14, c: '#14204a' });
      K.txt('je lance le four !', 278, 92, { s: 14, c: '#14204a' });
    });
    K.al(aV(e, 2), () =>
      [
        ['résistance du four', 0.9],
        ['prise', 0.45],
        ['câble', 0.25]
      ].forEach(
        ([s, v], i) => (
          K.txt(s, 166, 66 + i * 58, { s: 15, a: 'left' }),
          K.jauge(166, 88 + i * 58, 170, v, i ? '#8fb4ff' : aC.or)
        )
      )
    );
    K.al(aV(e, 3), () => {
      K.box(176, 60, 76, 76, { f: '#dfe6f5', c: '#8a9ac2', r: 8 });
      K.txt('four', 214, 98, { s: 17, c: '#14204a' });
      K.line(
        [
          [214, 136],
          [224, 176],
          [262, 184]
        ],
        '#e0382f',
        4
      );
      K.line(
        [
          [300, 136],
          [300, 160]
        ],
        '#8a9ac2',
        4
      );
      K.terre(300, 126);
      K.app(292, 186, 'MΩ', '0,02', aC.ko);
      K.txt('fuite trouvée', X, 246, { s: 17, c: aC.or });
    });
    K.al(aV(e, 4), () => {
      K.mod(200, 100, 0, '20 A', { w: 50, h: 88 });
      K.box(218, 92, 34, 30, { f: '#e0382f', c: '#fff', r: 6 });
      K.line(
        [
          [224, 92],
          [224, 82],
          [246, 82],
          [246, 92]
        ],
        '#fff',
        4
      );
      K.perso(306, 234, { s: 1.35, bras: 0.6 });
      K.txt('0 V', 200, 176, { s: 22, c: aC.ok });
    });
    K.al(aClamp((e - 4.6) * 2), () => {
      K.mod(196, 84, 1, '20 A', { w: 44, h: 76 });
      K.oui(236, 84, 1.2);
      K.box(262, 40, 84, 110, { f: '#fff', r: 7 });
      ['défaut', 'cause', 'solution', 'pièces'].forEach(
        (s, i) => (
          K.txt(s, 272, 58 + i * 24, { s: 13, c: '#14204a', a: 'left' }),
          K.line(
            [
              [272, 69 + i * 24],
              [336, 69 + i * 24]
            ],
            '#aab7d6',
            2
          )
        )
      );
      K.perso(200, 244, { s: 1.15 });
      K.perso(300, 244, { s: 1.15, c: '#a86ae0', bras: 1 });
    });
  }
});

anim({
  id: 'prisemorte',
  m: 'depannage',
  h: 'Les prises',
  t: 'Trois prises mortes à la suite',
  s: 'Où est le fil débranché ?',
  p: { e: 1 },
  et: [
    {
      x: 'Les prises sont branchées l’une après l’autre. Les deux premières marchent, les suivantes sont *mortes*.',
      p: { e: 1 }
    },
    { x: 'Le coupable est *entre* la dernière qui marche et la première qui ne marche plus.', p: { e: 2 } },
    {
      x: 'On coupe, on vérifie, et on ouvre ces deux-là. Souvent, un *fil est sorti* de sa borne.',
      p: { e: 3 }
    },
    {
      x: 'On recoupe, on dénude, on rebranche, on tire dessus. Puis on contrôle *toutes* les prises.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      ok = e === 4;
    for (let i = 0; i < 5; i++) {
      const x = 42 + i * 69,
        on = i < 2 || ok;
      if (i) {
        const cut = i === 2 && !ok;
        K.fil(
          cut
            ? [
                [x - 69 + 18, 100],
                [x - 40, 100]
              ]
            : [
                [x - 69 + 18, 100],
                [x - 18, 100]
              ],
          i < 2 || ok || cut ? aC.L : '#7a6a6a',
          6
        );
        if (cut)
          K.fil(
            [
              [x - 30, 108],
              [x - 18, 100]
            ],
            '#7a6a6a',
            6
          );
        K.fil(
          [
            [x - 51, 114],
            [x - 18, 114]
          ],
          aC.N,
          6
        );
        if (i < 2 || ok)
          K.flow(
            [
              [x - 51, 100],
              [x - 18, 100]
            ],
            0.8
          );
      }
      K.prise(x, 104, 21);
      K.txt(String(i + 1), x, 146, { s: 15 });
      on ? K.oui(x, 62, 0.8) : K.non(x, 62, 0.8);
    }
    K.al(aV(p.e, 2, 3), () => {
      K.rond(146, 104, 62 + 3 * Math.sin(K.t * 4), { f: 0, c: aC.or, lw: 5 });
      K.txt('c’est ici', 146, 186, { s: 18, c: aC.or });
    });
    K.al(aV(p.e, 3), () => {
      K.box(212, 164, 132, 100, { f: '#eef2fb', c: '#aab7d6', r: 10 });
      K.box(268, 178, 60, 70, { f: '#c3cde4', r: 6 });
      K.rond(298, 196, 8, { f: '#e3b04a' });
      K.rond(298, 226, 8, { f: '#e3b04a' });
      K.line(
        [
          [214, 226],
          [290, 226]
        ],
        aC.N,
        8
      );
      K.line(
        [
          [214, 202],
          [246, 210],
          [254, 212]
        ],
        aC.L,
        8
      );
      K.line(
        [
          [254, 212],
          [264, 214]
        ],
        '#e8a060',
        4
      );
      K.txt('0 V', 60, 230, { s: 22, c: aC.ok });
    });
    K.al(aV(p.e, 4), () => K.txt('recouper, dénuder, rebrancher, tirer', 180, 206, { s: 17, c: aC.ok }));
    K.al(aV(p.e, 1), () => K.txt('de l’une à l’autre', 180, 196, { s: 16 }));
  }
});

anim({
  id: 'lampemorte',
  m: 'depannage',
  h: "L'éclairage",
  t: 'La lampe ne s’allume plus',
  s: 'Suivre la tension jusqu’à la perdre.',
  p: { e: 1 },
  et: [
    { x: 'D’abord le plus simple : une *ampoule neuve*, dont on est sûr.', p: { e: 1 } },
    {
      x: 'Toujours rien ? On cherche où la tension *s’arrête*. À l’entrée de l’interrupteur : 230 volts.',
      p: { e: 2 }
    },
    {
      x: 'À sa sortie, manette fermée : *zéro*. L’interrupteur ne laisse plus passer. C’est lui.',
      p: { e: 3 }
    },
    {
      x: 'S’il y avait eu 230 volts aux deux, on aurait continué : le retour, la *douille*, puis le neutre.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      Y = 92;
    K.txt('L', 14, Y, { s: 16, c: aC.L });
    K.txt('N', 14, 40, { s: 16, c: aC.N });
    K.fil(
      [
        [28, Y],
        [96, Y]
      ],
      aC.L
    );
    K.fil(
      [
        [176, Y],
        [286, Y],
        [286, 98]
      ],
      e === 4 ? '#ff9a3a' : '#9a7a5a'
    );
    K.fil(
      [
        [28, 40],
        [286, 40],
        [286, 60]
      ],
      aC.N
    );
    K.box(92, 58, 88, 74, { f: '#eef2fb', c: e === 3 ? aC.ko : '#aab7d6', r: 9, lw: e === 3 ? 5 : 3 });
    K.line(
      [
        [108, Y],
        [164, Y]
      ],
      '#14204a',
      6
    );
    [108, 164].forEach(x => K.rond(x, Y, 6, { f: '#e3b04a', c: '#14204a', lw: 2 }));
    K.lampe(286, 78, e === 4 ? 0 : 0, 20);
    const sonde = (x, y, v, c) => {
      K.line(
        [
          [x, y],
          [x + 4, 168]
        ],
        '#e0382f',
        5
      );
      K.line(
        [
          [72, 40],
          [66, 168]
        ],
        '#14182a',
        6
      );
      K.line(
        [
          [72, 40],
          [66, 168]
        ],
        '#6a7487',
        2.5
      );
      K.box(52, 166, 130, 78, { f: '#2c3560', c: aC.or, r: 12 });
      K.box(64, 176, 106, 38, { f: '#d7e8c4', r: 6 });
      K.txt(v, 117, 196, { s: 24, c });
      K.txt('V ~', 117, 230, { s: 15, c: aC.or });
    };
    if (e === 1) {
      const u = Math.min(1, (K.t * 0.5) % 1.6);
      K.lampe(286, 210 - 40 * u, 0.9, 18);
      K.fl(330, 210, 330, 150, aC.or, 5);
      K.txt('neuve, testée ailleurs', 160, 206, { s: 17, c: aC.or });
    }
    if (e === 2) sonde(108, Y, '230', '#14204a');
    if (e === 3)
      (sonde(164, Y, '0', '#c0281e'),
        K.txt('le coupable', 270, 190, { s: 19, c: aC.ko }),
        K.non(270, 224, 1.2));
    if (e === 4)
      [
        ['1', 108, 156],
        ['2', 164, 156],
        ['3', 230, 122],
        ['4', 318, 92],
        ['5', 318, 46]
      ].forEach(([s, x, y], i) =>
        K.bul(s, x, y, { s: 17, f: Math.floor(K.t * 1.6) % 5 === i ? aC.or : '#8a9ac2' })
      );
    if (e === 4) K.txt('point par point, le long du circuit', 180, 214, { s: 17, c: aC.or });
  }
});

anim({
  id: 'ballon',
  m: 'depannage',
  h: 'Chauffe-eau, plaques, four',
  t: 'Plus d’eau chaude',
  s: 'Ballon, contacteur ou résistance ?',
  p: { e: 1 },
  et: [
    { x: 'On suit le chemin du courant : *disjoncteur*, contacteur jour-nuit, chauffe-eau.', p: { e: 1 } },
    {
      x: 'Il chauffe en *marche forcée*, mais pas tout seul ? L’ordre des heures creuses n’arrive pas. Le ballon va bien.',
      p: { e: 2 }
    },
    {
      x: 'Il reçoit ses 230 volts, mais reste froid ? La *sécurité* du thermostat a sauté, ou la résistance est coupée.',
      p: { e: 3 }
    },
    {
      x: 'Le différentiel saute la nuit, quand il démarre ? La *résistance* est percée : elle fuit à la terre.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      al = e === 3 || e === 1;
    K.fil(
      [
        [8, 90],
        [30, 90]
      ],
      aC.L
    );
    K.mod(50, 90, e === 4 ? 0 : 1, e === 4 ? '30 mA' : '20 A', { w: 42, h: 74, c: e === 4 ? aC.ko : 0 });
    K.fil(
      [
        [72, 90],
        [112, 90]
      ],
      e === 4 ? '#7a6a6a' : aC.L
    );
    K.box(112, 48, 70, 84, { f: '#eef2fb', c: e === 2 ? aC.ko : '#aab7d6', r: 8, lw: 4 });
    K.txt('J / N', 147, 64, { s: 14, c: '#14204a' });
    ['0', 'auto', 'I'].forEach((s, i) => K.txt(s, 130, 84 + i * 16, { s: 12, c: '#14204a' }));
    const lv = e === 2 ? (Math.sin(K.t * 1.5) > 0 ? 2 : 1) : 1;
    K.box(150, 76 + lv * 16, 24, 14, { f: '#e0382f', r: 4 });
    const go = al || (e === 2 && lv === 2);
    K.fil(
      [
        [182, 90],
        [240, 90],
        [240, 206],
        [258, 206]
      ],
      go ? aC.L : '#7a6a6a'
    );
    if (go && e !== 3)
      K.flow(
        [
          [8, 90],
          [30, 90],
          [112, 90],
          [182, 90],
          [240, 90],
          [240, 206],
          [258, 206]
        ],
        0.9
      );
    K.box(256, 24, 88, 214, { f: '#dfe6f5', c: '#fff', r: 26 });
    const ch = (e === 2 && lv === 2) || e === 1;
    K.box(264, 60, 72, 166, { f: ch ? '#ff9a7a' : '#8fc4ea', r: 18 });
    K.line(
      [
        [262, 206],
        [320, 206],
        [320, 196],
        [270, 196]
      ],
      e === 3 ? '#8a5a4a' : ch ? '#ff3a1a' : '#a86a4a',
      6
    );
    if (e === 1) K.txt('?', 300, 120, { s: 44, c: '#14204a' });
    if (e === 2)
      (K.txt(lv === 2 ? 'forcé : il chauffe' : 'auto : rien', 120, 170, {
        s: 17,
        c: lv === 2 ? aC.ok : aC.ko
      }),
        K.txt('chercher l’ordre heures creuses', 122, 206, { s: 14, c: aC.or }));
    if (e === 3)
      (K.bul('230 V', 214, 150, { s: 16 }),
        K.non(296, 200, 1),
        K.txt('bouton à réarmer', 116, 176, { s: 15 }),
        K.txt('ou résistance : OL', 116, 202, { s: 15, c: aC.ko }));
    if (e === 4)
      (K.arc(300, 200, 324, 234, '#ff6a4a', 4),
        K.fil(
          [
            [318, 236],
            [318, 256]
          ],
          aC.T,
          5
        ),
        K.terre(318, 258),
        K.txt('fuite dans l’eau', 130, 178, { s: 17, c: aC.ko }),
        K.txt('résistance à changer', 130, 206, { s: 15 }));
  }
});

anim({
  id: 'filpilote',
  m: 'energie',
  h: 'Le fil pilote et la programmation',
  t: 'Le fil pilote',
  s: 'Un fil pour donner des ordres aux radiateurs.',
  p: { e: 1 },
  et: [
    {
      x: 'En plus de la phase et du neutre, le radiateur a un fil souvent noir : le *fil pilote*. Il ne chauffe rien, il donne des ordres.',
      p: { e: 1 }
    },
    { x: 'Aucun signal : *confort*. Le signal complet : *éco*, quelques degrés de moins.', p: { e: 2 } },
    {
      x: 'Seulement les demi-vagues négatives : *hors-gel*. Seulement les positives : *arrêt*.',
      p: { e: 3 }
    },
    {
      x: 'Attention : ce fil peut rester *sous tension*, même avec le disjoncteur du radiateur ouvert. On le coupe et on le vérifie aussi.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      L = [
        ['confort', () => 0, 1, 20],
        ['éco', u => Math.sin(u * 25), 0.55, 17],
        ['hors-gel', u => Math.min(0, Math.sin(u * 25)), 0.15, 7],
        ['arrêt', u => Math.max(0, Math.sin(u * 25)), 0, 0]
      ];
    if (e === 1 || e === 4) {
      const k = e === 1 ? 1 : 0;
      K.box(202, 60, 136, 118, {
        f: `rgb(${225 + 30 * k},${230 - 50 * k},${245 - 90 * k})`,
        c: '#fff',
        r: 10
      });
      for (let i = 0; i < 6; i++)
        K.line(
          [
            [218 + i * 21, 74],
            [218 + i * 21, 164]
          ],
          k ? '#ff7a4a' : '#aab4c4',
          9
        );
      K.mod(58, 84, e === 4 ? 0 : 1, '20 A', { w: 46, h: 78 });
      K.fil(
        [
          [82, 76],
          [202, 76]
        ],
        e === 4 ? '#7a6a6a' : aC.L
      );
      K.fil(
        [
          [82, 100],
          [202, 100]
        ],
        aC.N
      );
      K.fil(
        [
          [20, 160],
          [202, 160]
        ],
        '#20222c',
        7
      );
      K.line(
        [
          [20, 158],
          [202, 158]
        ],
        '#8a9ac2',
        2
      );
      K.flow(
        [
          [20, 160],
          [202, 160]
        ],
        0.8
      );
      K.txt('programmateur', 76, 186, { s: 14 });
      if (e === 4)
        (K.lueur(130, 160, 50, '#ff3a3a', 0.8),
          K.bul('230 V !', 130, 220, { s: 20, f: '#ff8a7a' }),
          K.txt('coupé, mais pas lui', 270, 220, { s: 15, c: aC.ko }));
      else K.txt('fil pilote', 130, 220, { s: 18, c: aC.or });
      return;
    }
    L.forEach(([s, f, k, t], i) => {
      const y = 40 + i * 62,
        on = e === 2 ? i < 2 : i > 1;
      K.al(on ? 1 : 0.28, () => {
        K.box(12, y - 24, 150, 50, { f: '#0a1230', c: on ? aC.or : '#4a5a92', r: 8 });
        K.line(
          [
            [20, y + 1],
            [154, y + 1]
          ],
          '#4a5a92',
          1.5
        );
        K.courbe(20, y + 1, 134, 17, f, aC.or, 3.5);
        K.txt(s, 222, y + 1, { s: 20, c: on ? '#fff' : '#a9b6dc' });
        K.box(286, y - 20, 56, 42, {
          f: `rgb(${90 + 165 * k},${100 + 40 * k},${150 - 80 * k})`,
          c: '#fff',
          r: 7
        });
        K.txt(i === 3 ? 'off' : t + ' °C', 314, y + 1.5, { s: 14 });
      });
    });
  }
});

anim({
  id: 'delestage',
  m: 'energie',
  h: "Économiser l'énergie dans une installation",
  t: 'Le délesteur',
  s: 'Éviter la coupure sans payer plus.',
  p: { e: 1, a: 1, b: 1, c: 1, f: 0 },
  et: [
    {
      x: 'Un soir d’hiver. Chauffage, chauffe-eau, lumière : on est tout près de la limite de l’abonnement.',
      p: { e: 1, a: 1, b: 1, c: 1, f: 0 }
    },
    { x: 'On allume le four. Sans rien faire, tout *disjoncterait*.', p: { e: 2, a: 1, b: 1, c: 1, f: 1 } },
    {
      x: 'Le *délesteur* surveille. Il coupe un moment ce qui ne se voit pas : un radiateur, puis le chauffe-eau.',
      p: { e: 3, a: 0, b: 0, c: 1, f: 1 }
    },
    {
      x: 'Le repas est cuit : il *remet* tout. Pas de coupure, et pas d’abonnement plus gros.',
      p: { e: 4, a: 1, b: 1, c: 1, f: 0 }
    }
  ],
  d(K, p) {
    const L = [
        ['radiateur', 1500, p.a, '#ff9a5a'],
        ['chauffe-eau', 2000, p.b, '#ff7a6a'],
        ['reste', 1800, p.c, '#c79bff'],
        ['four', 2500, p.f, '#ffd23d']
      ],
      tot = L.reduce((s, q) => s + q[1] * q[2], 0),
      e = Math.round(p.e);
    let x = 20;
    K.box(18, 44, 324, 54, { f: '#0a1230', c: '#4a5a92', r: 8 });
    L.forEach(([s, w, k, c]) => {
      const W = ((w * k) / 8200) * 320;
      if (W > 1) K.box(x, 47, W, 48, { f: c, r: 4 });
      if (W > 30) K.txt(s, x + W / 2, 71, { s: 12.5, c: '#14204a', max: W - 6 });
      x += W;
    });
    const l = 20 + (6000 / 8200) * 320;
    K.line(
      [
        [l, 32],
        [l, 108]
      ],
      '#fff',
      4,
      { d: [7, 5] }
    );
    K.txt('6 kVA', l, 20, { s: 15 });
    K.txt(dNum(Math.round(tot / 100) * 100) + ' W', 180, 128, { s: 24, c: tot > 6050 ? aC.ko : aC.ok });
    [
      ['radiateur', p.a],
      ['chauffe-eau', p.b],
      ['lumière', p.c],
      ['four', p.f]
    ].forEach(([s, k], i) => {
      const X = 52 + i * 85;
      K.box(X - 36, 156, 72, 62, { f: k > 0.5 ? L[i][3] : aC.carte, c: k > 0.5 ? '#fff' : '#4a5a92', r: 10 });
      K.txt(s, X, 176, { s: 13, c: k > 0.5 ? '#14204a' : '#8a9ac2', max: 66 });
      K.txt(k > 0.5 ? 'en marche' : i < 2 && e === 3 ? 'en pause' : 'arrêt', X, 199, {
        s: 12,
        c: k > 0.5 ? '#14204a' : '#8a9ac2'
      });
    });
    K.txt(['', 'trop : ça va couper', 'délesté : tout tient', 'tout est revenu'][e - 1], 180, 246, {
      s: 18,
      c: e === 2 ? aC.ko : aC.ok
    });
  }
});

anim({
  id: 'tri',
  m: 'energie',
  h: 'Trier ses déchets sans hésiter',
  t: 'Trier en fin de chantier',
  s: 'Chaque déchet dans son bac.',
  p: { e: 1 },
  et: [
    {
      x: 'Les chutes de *câble* : bac à métaux. Le cuivre se recycle très bien, et il a de la valeur.',
      p: { e: 1 }
    },
    { x: 'Béton et briques ensemble. Mais le *plâtre* à part : il a sa propre filière.', p: { e: 2 } },
    {
      x: 'Vieux disjoncteurs, lampes, appareils : la filière des *équipements électriques*. Les piles, à part.',
      p: { e: 3 }
    },
    {
      x: 'Un matériau inconnu, dans un vieux bâtiment ? *On ne touche pas*. Cela peut être de l’amiante.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    if (e === 4) {
      K.box(40, 60, 170, 150, { f: '#8a8f86', c: '#6a6f66', r: 4 });
      for (let i = 0; i < 7; i++)
        K.line(
          [
            [52 + i * 24, 64],
            [44 + i * 26, 206]
          ],
          '#a0a59c',
          4
        );
      K.perso(276, 234, { s: 1.5 });
      K.non(126, 134, 2.8);
      K.txt('avant 1997 : repérage amiante', 180, 262, { s: 17, c: aC.ko });
      return;
    }
    const B = [
      ['métaux', '#e08a50', 1],
      ['gravats', '#a8a096', 2],
      ['plâtre', '#e8ecf4', 2],
      ['électrique', '#6fb0ff', 3],
      ['piles', '#8fe07a', 3]
    ];
    const u = (K.t * 0.7) % 1.3,
      v = Math.min(1, u),
      y = 40 + v * v * 110;
    B.forEach(([s, c, n], i) => {
      const x = 8 + i * 70,
        on = n === e;
      K.poly(
        [
          [x, 160],
          [x + 64, 160],
          [x + 57, 244],
          [x + 7, 244]
        ],
        on ? c : '#2a3560',
        on ? '#fff' : '#4a5a92',
        3
      );
      K.txt(s, x + 32, 204, { s: 12.5, c: on ? '#14204a' : '#8a9ac2', max: 52 });
      if (!on || v >= 1) return;
      const X = x + 32;
      if (i === 0)
        (K.line(
          [
            [X - 20, y],
            [X, y - 8],
            [X + 20, y + 4]
          ],
          '#d8332a',
          8
        ),
          K.line(
            [
              [X + 20, y + 4],
              [X + 28, y + 7]
            ],
            '#e8a060',
            5
          ));
      if (i === 1)
        (K.box(X - 18, y - 12, 34, 20, { f: '#c0573a', r: 3 }),
          K.box(X - 4, y - 28, 20, 16, { f: '#a8a096', r: 3 }));
      if (i === 2) K.box(X - 16, y - 18, 34, 26, { f: '#fff', c: '#c9d2de', r: 2 });
      if (i === 3) K.mod(X, y - 10, 0, '16 A', { w: 26, h: 46 });
      if (i === 4) K.pile(X, y, '', { w: 40 });
    });
  }
});

anim({
  id: 'seriepv',
  m: 'pv',
  h: 'Série et parallèle',
  t: 'Brancher les panneaux',
  s: 'Série ou parallèle : qu’est-ce qui s’ajoute ?',
  p: { e: 1, n: 1, c: 1 },
  et: [
    {
      x: 'Un panneau, à lui tout seul, donne environ *40 volts* et 10 ampères en plein soleil.',
      p: { e: 1, n: 1, c: 1 }
    },
    {
      x: 'En *série*, les tensions s’ajoutent. Huit panneaux : 320 volts, et toujours 10 ampères.',
      p: { e: 2, n: 8, c: 1 }
    },
    {
      x: 'En *parallèle*, ce sont les courants. Deux chaînes pareilles : 320 volts, et 20 ampères.',
      p: { e: 3, n: 8, c: 2 }
    },
    {
      x: 'Combien de panneaux en série ? L’onduleur a une tension *maximale*, à ne jamais dépasser, surtout par grand froid.',
      p: { e: 4, c: 1 },
      r: { k: 'n', n: 'Panneaux en série', a: 1, b: 8 }
    }
  ],
  d(K, p) {
    const n = Math.round(p.n),
      c = Math.round(p.c);
    K.lueur(330, 20, 70, '#ffcf4a', 0.9);
    K.rond(330, 20, 16, { f: '#ffd23d' });
    for (let r = 0; r < c; r++) {
      const y = 62 + r * 78,
        w = n === 1 ? 70 : 32,
        x0 = n === 1 ? 145 : 34;
      K.line(
        c > 1
          ? [
              [20, y + 24],
              [340, y + 24]
            ]
          : [
              [4, y + 24],
              [356, y + 24]
            ],
        '#e0382f',
        4
      );
      for (let i = 0; i < n; i++) {
        const x = x0 + i * (w + 4.5);
        K.box(x, y, w, 48, { f: '#1f4fb8', c: '#dfe6f5', r: 3 });
        K.line(
          [
            [x + w / 2, y + 2],
            [x + w / 2, y + 46]
          ],
          '#8fb4ff',
          1.5
        );
        [16, 32].forEach(q =>
          K.line(
            [
              [x + 2, y + q],
              [x + w - 2, y + q]
            ],
            '#8fb4ff',
            1.5
          )
        );
      }
      if (c < 2)
        K.flow(
          [
            [4, y + 24],
            [356, y + 24]
          ],
          1.2
        );
    }
    if (c > 1) {
      [
        [
          [20, 86],
          [20, 164]
        ],
        [
          [340, 86],
          [340, 164]
        ],
        [
          [0, 125],
          [20, 125]
        ],
        [
          [340, 125],
          [360, 125]
        ]
      ].forEach(P => K.line(P, '#e0382f', 4));
      // le courant se partage entre les deux chaînes, puis se rassemble
      K.arbre(
        [
          [0, 125],
          [20, 125]
        ],
        [86, 164].map(q => [
          [
            [20, 125],
            [20, q],
            [340, q],
            [340, 125]
          ]
        ]),
        1.2
      );
      K.flow(
        [
          [340, 125],
          [360, 125]
        ],
        2.4,
        { d: 418, gap: 24 }
      );
    }
    const y = c > 1 ? 236 : 176;
    K.bul(n * 40 + ' V', 110, y, { s: 26, f: '#ffb37a' });
    K.bul(c * 10 + ' A', 250, y, { s: 26, f: '#fff27a' });
    if (c < 2)
      (K.txt(n > 1 ? `${n} × 40` : 'tension', 110, y + 34, { s: 15 }),
        K.txt(n > 1 ? 'le courant ne change pas' : 'courant', 250, y + 34, { s: 15, max: 150 }));
  }
});

anim({
  id: 'onduleur',
  m: 'pv',
  h: "L'onduleur",
  t: 'L’onduleur',
  s: 'Du soleil à la prise.',
  p: { e: 1, r: 1 },
  et: [
    {
      x: 'Les panneaux donnent du continu. La maison veut de l’*alternatif*. L’onduleur fait la traduction.',
      p: { e: 1, r: 1 }
    },
    {
      x: 'Il cherche sans arrêt le réglage qui tire le *maximum* des panneaux. C’est ce qu’on appelle le MPPT.',
      p: { e: 2, r: 1 }
    },
    { x: 'Le réseau tombe en panne ? Il *s’arrête* aussitôt, même en plein soleil.', p: { e: 3, r: 0 } },
    {
      x: 'Sinon, il enverrait du courant sur une ligne où quelqu’un est peut-être en train de *travailler*.',
      p: { e: 4, r: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      on = p.r > 0.5;
    K.lueur(44, 30, 60, '#ffcf4a', 0.9);
    K.rond(44, 30, 17, { f: '#ffd23d' });
    K.poly(
      [
        [14, 130],
        [84, 88],
        [110, 124],
        [40, 168]
      ],
      '#1f4fb8',
      '#dfe6f5',
      3
    );
    K.line(
      [
        [27, 149],
        [97, 106]
      ],
      '#8fb4ff',
      2
    );
    K.line(
      [
        [49, 109],
        [75, 146]
      ],
      '#8fb4ff',
      2
    );
    K.fil(
      [
        [92, 134],
        [142, 134]
      ],
      '#e0382f',
      5
    );
    if (on)
      K.flow(
        [
          [92, 134],
          [142, 134]
        ],
        1.2
      );
    K.box(140, 74, 90, 118, { f: on ? '#eef2fb' : '#8a93a5', c: '#fff', r: 10 });
    K.line(
      [
        [150, 100],
        [178, 100]
      ],
      '#e0382f',
      5
    );
    K.line(
      [
        [190, 88],
        [180, 114]
      ],
      '#8a9ac2',
      3
    );
    K.courbe(192, 100, 30, 8, u => Math.sin(u * 6.28), '#2456c5', 4);
    K.rond(185, 156, 12, { f: on ? '#2fae63' : '#e0382f', c: '#fff' });
    K.txt(on ? 'marche' : 'arrêt', 185, 180, { s: 12.5, c: '#14204a' });
    if (on) K.courbe(234, 134, 40, 14, u => Math.sin(u * 12.56 - K.t * 8), aC.or, 4);
    K.maison(312, 160, 66, on ? 1 : 0);
    K.txt('continu', 110, 158, { s: 13, c: '#ff9a8a' });
    if (on) K.txt('alternatif', 262, 180, { s: 13, c: aC.or });
    if (e === 2) {
      K.box(60, 200, 240, 74, { f: '#0a1230', c: '#4a5a92', r: 8 });
      const f = u => u * 1.05 * (1 - Math.pow(u, 7)),
        q = 0.74 + Math.sin(K.t * 3) * 0.07;
      K.courbe(72, 268, 216, 72, f, '#8fe0ff', 3);
      K.rond(72 + 216 * q, 268 - 72 * f(q), 7, { f: aC.or, c: '#fff' });
      K.txt('le point maximum', 134, 214, { s: 13, c: aC.or });
    }
    if (e >= 3) {
      K.line(
        [
          [250, 214],
          [250, 276]
        ],
        '#a8764a',
        7
      );
      K.line(
        [
          [232, 222],
          [268, 222]
        ],
        '#a8764a',
        5
      );
      K.line(
        [
          [60, 226],
          [360, 226]
        ],
        '#6a6a78',
        4
      );
      if (e === 3) (K.non(250, 226, 1), K.txt('panne de réseau', 130, 250, { s: 17, c: aC.ko }));
      else
        (K.perso(290, 276, { s: 0.75, va: [256, 230], c: '#2456c5' }),
          K.oui(330, 252, 1),
          K.txt('l’agent est en sécurité', 128, 252, { s: 16, c: aC.ok }));
    }
  }
});

anim({
  id: 'arretpv',
  m: 'pv',
  h: "L'ordre de mise en service et d'arrêt",
  t: 'Arrêter une installation solaire',
  s: 'L’alternatif d’abord, le continu ensuite.',
  p: { e: 1, a: 1, d: 1 },
  et: [
    { x: 'On commence toujours par couper l’*alternatif*, côté maison.', p: { e: 1, a: 0, d: 1 } },
    {
      x: 'L’onduleur ne voit plus le réseau. Il s’arrête, et le courant des panneaux tombe à *zéro*.',
      p: { e: 2, a: 0, d: 1 }
    },
    {
      x: 'Alors seulement, on ouvre l’interrupteur *continu*. Sans courant, pas d’arc.',
      p: { e: 3, a: 0, d: 0 }
    },
    {
      x: 'Mais entre les panneaux et lui, il reste de la tension tant qu’il fait *jour*. On ne débranche jamais un connecteur en charge.',
      p: { e: 4, a: 0, d: 0 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      run = p.a > 0.5;
    K.lueur(40, 26, 56, '#ffcf4a', 0.9);
    K.rond(40, 26, 15, { f: '#ffd23d' });
    K.poly(
      [
        [10, 122],
        [66, 84],
        [92, 118],
        [34, 158]
      ],
      '#1f4fb8',
      '#dfe6f5',
      3
    );
    K.fil(
      [
        [80, 126],
        [124, 126]
      ],
      '#e0382f',
      6
    );
    K.fil(
      [
        [160, 126],
        [196, 126]
      ],
      p.d > 0.5 ? '#e0382f' : '#7a6a6a',
      6
    );
    if (run)
      K.flow(
        [
          [80, 126],
          [196, 126]
        ],
        1
      );
    K.mod(142, 126, p.d, 'DC', { w: 40, h: 74, s: 13, c: e === 3 ? aC.or : 0 });
    K.box(194, 82, 58, 88, { f: run ? '#eef2fb' : '#8a93a5', c: '#fff', r: 8 });
    K.txt('onduleur', 223, 102, { s: 11, c: '#14204a' });
    K.txt(run ? '3 kW' : '0 W', 223, 134, { s: 17, c: '#14204a' });
    K.fil(
      [
        [252, 126],
        [272, 126]
      ],
      run ? aC.or : '#7a6a6a',
      6
    );
    K.mod(292, 126, p.a, 'AC', { w: 40, h: 74, s: 13, c: e === 1 ? aC.or : 0 });
    K.fil(
      [
        [312, 126],
        [352, 126]
      ],
      aC.L,
      6
    );
    if (e === 1) K.bul('1', 292, 70, { s: 20 });
    if (e >= 3) (K.bul('1', 292, 70, { s: 20 }), K.bul('2', 142, 70, { s: 20 }));
    K.txt(
      ['couper l’alternatif', 'plus de courant', 'puis le continu', 'ici, toujours sous tension'][e - 1],
      180,
      212,
      { s: 19, c: e === 4 ? aC.ko : aC.or }
    );
    if (e === 4)
      (K.lueur(102, 126, 44, '#ff3a3a', 0.9),
        K.fl(120, 196, 104, 144, aC.ko, 4),
        K.txt('tant qu’il fait jour', 180, 240, { s: 16 }));
  }
});

anim({
  id: 'modesve',
  m: 'irve',
  h: 'Les 4 modes de recharge',
  t: 'Les quatre modes de recharge',
  s: 'De la prise du garage à l’autoroute.',
  p: { e: 1 },
  et: [
    {
      x: '*Mode 1* : une prise et un simple câble. Aucune protection. Interdit pour les voitures.',
      p: { e: 1 }
    },
    {
      x: '*Mode 2* : une prise, renforcée de préférence, et un câble avec un *boîtier de contrôle*.',
      p: { e: 2 }
    },
    {
      x: '*Mode 3* : une borne dédiée. Elle dialogue avec la voiture avant d’envoyer le courant. C’est la solution à la maison.',
      p: { e: 3 }
    },
    {
      x: '*Mode 4* : la charge rapide, en *courant continu*, sur autoroute. C’est la borne qui fait la conversion.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      v = [0, 0.5, 1, 2.2][e - 1];
    [1, 2, 3, 4].forEach(i =>
      K.carte(30 + (i - 1) * 78, 12, 68, 34, 'mode ' + i, i === e, { s: 14, f: i === 1 ? '#ff9a8a' : 0 })
    );
    K.line(
      [
        [0, 240],
        [360, 240]
      ],
      '#4a5a92',
      5
    );
    K.box(206, 158, 146, 52, { f: '#2f9e6a', r: 18 });
    K.poly(
      [
        [232, 160],
        [254, 124],
        [312, 124],
        [336, 160]
      ],
      '#2f9e6a'
    );
    K.poly(
      [
        [242, 157],
        [259, 131],
        [282, 131],
        [282, 157]
      ],
      '#cfe8ff'
    );
    K.poly(
      [
        [288, 157],
        [288, 131],
        [308, 131],
        [325, 157]
      ],
      '#cfe8ff'
    );
    [238, 320].forEach(x => (K.rond(x, 214, 21, { f: '#14182a' }), K.rond(x, 214, 9, { f: '#c9d4ee' })));
    K.rond(212, 180, 7, { f: '#14182a', c: '#fff' });
    const c = e === 4 ? '#ff7a3a' : '#20222c';
    const P =
      e <= 2
        ? [
            [44, 128],
            [60, 200],
            [150, 214],
            [212, 180]
          ]
        : [
            [70, 150],
            [96, 216],
            [160, 214],
            [212, 180]
          ];
    K.line(P, '#6a7487', e === 4 ? 15 : 10);
    K.line(P, c, e === 4 ? 11 : 6);
    if (v) K.flow(P, v, { gap: 24 / (v > 1 ? 1.5 : 1) });
    if (e <= 2) K.prise(44, 116, 20);
    if (e === 1) K.non(120, 176, 2.2);
    if (e === 2)
      (K.box(82, 186, 48, 26, { f: '#fff', c: '#14204a', r: 6 }),
        K.rond(96, 199, 5, { f: '#2fae63' }),
        K.txt('boîtier', 106, 172, { s: 13 }));
    if (e === 3)
      (K.box(38, 74, 62, 100, { f: '#eef2fb', c: '#fff', r: 14 }),
        K.rond(69, 104, 15, { f: '#2fae63' }),
        K.ecl(69, 104, 9, '#fff'),
        K.txt('7,4 kW', 69, 144, { s: 13, c: '#14204a' }),
        K.bul('prête ? oui', 180, 108, { s: 14 }));
    if (e === 4)
      (K.box(24, 62, 82, 176, { f: '#dfe6f5', c: '#fff', r: 10 }),
        K.box(36, 76, 58, 38, { f: '#14204a', r: 5 }),
        K.txt('150 kW', 65, 95.5, { s: 13, c: aC.or }),
        K.ecl(65, 160, 26),
        K.txt('continu', 160, 188, { s: 14, c: '#ff9a7a' }));
    K.txt(
      ['interdit pour une voiture', 'de 1,8 à 3,7 kW', 'de 7,4 à 22 kW', 'de 50 à 350 kW'][e - 1],
      180,
      262,
      { s: 17, c: e === 1 ? aC.ko : aC.or }
    );
  }
});

anim({
  id: 'tempsve',
  m: 'irve',
  h: 'Calculer un temps de charge',
  t: 'Combien de temps pour charger ?',
  s: 'L’énergie divisée par la puissance.',
  p: { e: 1, w: 3.7 },
  et: [
    {
      x: 'Une batterie de 50 kWh, remplie à 20 %. On veut monter à 80. Il manque 60 %, donc *30 kWh*.',
      p: { e: 1, w: 3.7 }
    },
    {
      x: 'On divise par la puissance. Sur une prise renforcée de 3,7 kW : un peu plus de *8 heures*.',
      p: { e: 2, w: 3.7 }
    },
    {
      x: 'Sur une borne de 7,4 kW : *4 heures*. Essaie d’autres puissances.',
      p: { e: 3, w: 7.4 },
      r: { k: 'w', n: 'Puissance', a: 1.8, b: 22, pas: 0.1, u: 'kW' }
    },
    {
      x: 'C’est toujours le plus *faible* qui décide : la borne, le câble ou le chargeur de la voiture.',
      p: { e: 4, w: 7.4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      h = 30 / p.w;
    K.box(24, 30, 250, 74, { f: '#0a1230', c: '#fff', r: 12, lw: 4 });
    K.box(276, 52, 10, 30, { f: '#fff', r: 3 });
    K.box(30, 36, 238 * 0.2, 62, { f: '#ff8a6a', r: 7 });
    const u = e === 1 ? 1 : (K.t * 0.8 * (p.w / 7.4)) % 1.15;
    K.box(30 + 238 * 0.2, 36, 238 * 0.6 * Math.min(1, u), 62, { f: '#6fe39a', r: 4 });
    [0.2, 0.8].forEach(
      q => (
        K.line(
          [
            [30 + 238 * q, 26],
            [30 + 238 * q, 108]
          ],
          '#fff',
          2.5,
          { d: [5, 4] }
        ),
        K.txt(q * 100 + ' %', 30 + 238 * q, 122, { s: 14 })
      )
    );
    K.txt('30 kWh', 30 + 238 * 0.5, 67, { s: 20, c: '#14204a', b: '#6fe39a' });
    K.txt('50 kWh', 322, 68, { s: 14 });
    if (e < 4) {
      if (e > 1)
        (K.txt(`30 ÷ ${fr(rd(p.w, 1))} = ${fr(rd(h, 1))} h`, 180, 164, { s: 27, c: aC.or }),
          K.jauge(40, 206, 280, h / 17, '#8fe0ff', ''),
          K.txt('ajoute environ 10 % de pertes', 180, 240, { s: 15 }));
      else K.txt('80 − 20 = 60 % de 50 kWh', 180, 170, { s: 20, c: aC.or });
    } else
      [
        ['borne', 22, 0],
        ['câble', 22, 0],
        ['voiture', 7.4, 1]
      ].forEach(([s, w, b], i) => {
        K.txt(s, 60, 158 + i * 32, { s: 16 });
        K.jauge(100, 158 + i * 32, 200, w / 22, b ? aC.ko : '#8fb4ff', fr(w) + ' kW');
        if (b) K.fl(344, 158 + i * 32, 312, 158 + i * 32, aC.ko, 4);
      });
    if (e === 4) K.txt('elle ne prendra que 7,4 kW', 180, 254, { s: 17, c: aC.ko });
  }
});

anim({
  id: 'prevention',
  m: 'pse',
  h: 'Les 9 principes généraux de prévention (Code du travail)',
  t: 'Dans quel ordre protéger ?',
  s: 'Supprimer, protéger tous, protéger un, informer.',
  p: { e: 1 },
  et: [
    {
      x: 'Un trou dans le sol d’un chantier. Comment éviter la chute ? Il y a un *ordre* à respecter.',
      p: { e: 1 }
    },
    { x: 'D’abord, *supprimer* le danger : on rebouche le trou.', p: { e: 2 } },
    { x: 'Impossible ? On protège *tout le monde* à la fois : un garde-corps solide.', p: { e: 3 } },
    { x: 'Ensuite seulement, on protège *la personne* : un harnais.', p: { e: 4 } },
    {
      x: 'Et on *informe* : panneau, consigne, formation. À l’examen, donne tes mesures dans cet ordre.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    ['Supprimer', 'Collectif', 'Individuel', 'Informer'].forEach((s, i) =>
      K.carte(10 + i * 86, 12, 82, 34, i + 1 + '. ' + s, e === i + 2, { s: 12.5, ok: e > i + 2 })
    );
    K.poly(
      [
        [0, 196],
        [360, 196],
        [360, 280],
        [0, 280]
      ],
      '#5a4a40'
    );
    K.line(
      [
        [0, 196],
        [360, 196]
      ],
      '#c9d2de',
      6
    );
    if (e !== 2)
      K.poly(
        [
          [176, 193],
          [272, 193],
          [258, 280],
          [190, 280]
        ],
        '#080c1c'
      );
    else
      (K.poly(
        [
          [176, 193],
          [272, 193],
          [258, 280],
          [190, 280]
        ],
        '#a8a096'
      ),
        K.oui(224, 236, 1.6));
    const x = e === 1 ? 130 + ((K.t * 16) % 34) : 96;
    K.perso(e === 2 ? 224 : x, 194, { s: 1.25, peur: e === 1 ? 0.6 : 0 });
    if (e === 1) K.txt('danger !', 224, 160, { s: 20, c: aC.ko });
    if (e === 3) {
      [164, 284].forEach(q =>
        K.line(
          [
            [q, 194],
            [q, 116]
          ],
          '#ffcf1a',
          7
        )
      );
      [122, 152].forEach(y =>
        K.line(
          [
            [158, y],
            [290, y]
          ],
          '#ffcf1a',
          7
        )
      );
      K.box(158, 180, 132, 14, { f: '#ffcf1a', r: 2 });
    }
    if (e === 4) {
      K.line(
        [
          [24, 74],
          [340, 74]
        ],
        '#8a9ac2',
        5
      );
      K.line(
        [
          [96, 142],
          [96, 74]
        ],
        '#ff4a3a',
        4
      );
      K.line(
        [
          [84, 130],
          [108, 162]
        ],
        '#ff4a3a',
        5
      );
      K.line(
        [
          [108, 130],
          [84, 162]
        ],
        '#ff4a3a',
        5
      );
      K.rond(96, 74, 7, { f: '#ffcf1a' });
    }
    if (e === 5) {
      K.line(
        [
          [150, 194],
          [150, 130]
        ],
        '#8a9ac2',
        6
      );
      K.poly(
        [
          [150, 78],
          [186, 138],
          [114, 138]
        ],
        '#ffd23d',
        '#14204a',
        5
      );
      K.txt('!', 150, 119, { s: 34, c: '#14204a' });
    }
  }
});

anim({
  id: 'porter',
  m: 'pse',
  h: 'Prendre soin de son corps au travail',
  t: 'Porter sans se casser le dos',
  s: 'Les jambes travaillent, pas le dos.',
  p: { e: 1, h: 0 },
  et: [
    { x: 'Dos rond, jambes tendues : tout le poids tire sur le *bas du dos*.', p: { e: 1, h: 0 } },
    {
      x: 'On plie les jambes, dos droit, la charge *contre soi*. Ce sont les cuisses qui poussent.',
      p: { e: 2, h: 0 }
    },
    { x: 'Une fois debout, on ne tourne pas le buste : on déplace *les pieds*.', p: { e: 3, h: 1 } },
    {
      x: 'Trop lourd ? À *deux*, ou avec un diable. Un touret se roule, il ne se porte pas.',
      p: { e: 4, h: 1 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.line(
      [
        [0, 246],
        [360, 246]
      ],
      '#4a5a92',
      6
    );
    const corps = (pied, gen, han, ep, main, c) => {
        K.line([pied, gen, han], '#33406e', 17);
        K.line(
          [
            [pied[0] - 4, pied[1] + 4],
            [pied[0] + 14, pied[1] + 4]
          ],
          '#171b28',
          10
        );
        K.x.save();
        K.x.strokeStyle = c || '#ff6a1a';
        K.x.lineWidth = 26;
        K.x.lineCap = 'round';
        K.x.beginPath();
        K.x.moveTo(han[0], han[1] - 4);
        e === 1 ? K.x.quadraticCurveTo(han[0] + 6, han[1] - 60, ep[0], ep[1]) : K.x.lineTo(ep[0], ep[1]);
        K.x.stroke();
        K.x.restore();
        K.line([ep, main], '#c98d62', 11);
        const t = [ep[0] + (e === 1 ? 26 : 10), ep[1] - (e === 1 ? 4 : 30)];
        K.rond(t[0], t[1], 16, { f: '#e0aa80' });
        K.x.fillStyle = '#ffcf1a';
        K.x.beginPath();
        K.x.arc(t[0], t[1] - 3, 18, Math.PI, 0);
        K.x.fill();
      },
      caisse = (x, y) => (
        K.box(x - 26, y - 22, 52, 44, { f: '#b98a5a', c: '#e8c39a', r: 4 }),
        K.line(
          [
            [x - 24, y],
            [x + 24, y]
          ],
          '#e8c39a',
          3
        )
      );
    if (e === 1) {
      corps([120, 238], [122, 200], [118, 156], [186, 134], [214, 206]);
      caisse(218, 222);
      K.lueur(122, 146, 50, '#ff2a2a', 0.7 + 0.3 * Math.sin(K.t * 5));
      K.non(300, 80, 2);
      K.txt('aïe', 84, 126, { s: 19, c: aC.ko });
    }
    if (e === 2) {
      const u = (Math.sin(K.t * 1.6) + 1) / 2,
        d = u * 44;
      corps([140, 238], [176, 200 - d * 0.3], [128, 202 - d], [146, 138 - d], [186, 196 - d]);
      caisse(192, 210 - d);
      K.oui(300, 80, 2);
      K.fl(92, 230, 92, 180, aC.or, 6);
    }
    if (e === 3) {
      corps([150, 238], [154, 198], [150, 158], [154, 94], [188, 144]);
      caisse(194, 152);
      K.fl(120, 264, 60, 264, aC.or, 6);
      K.fl(200, 264, 260, 264, aC.or, 6);
      K.txt('les pieds tournent', 276, 210, { s: 15, c: aC.ok });
      K.txt('pas le dos', 276, 230, { s: 15, c: aC.ko });
    }
    if (e === 4) {
      K.perso(56, 244, { s: 1.4, va: [96, 176] });
      K.perso(196, 244, { s: 1.4, c: '#2456c5' });
      K.line(
        [
          [176, 176],
          [156, 176]
        ],
        '#c98d62',
        8
      );
      K.box(94, 150, 64, 54, { f: '#b98a5a', c: '#e8c39a', r: 4 });
      const a = K.t * 1.4;
      K.rond(296, 206, 38, { f: '#c58a4a', c: '#8a5a2a', lw: 5 });
      K.rond(296, 206, 18, { f: '#e0382f' });
      K.line(
        [
          [296 - Math.cos(a) * 34, 206 - Math.sin(a) * 34],
          [296 + Math.cos(a) * 34, 206 + Math.sin(a) * 34]
        ],
        '#8a5a2a',
        5
      );
      K.fl(262, 146, 330, 146, aC.or, 5);
    }
  }
});

anim({
  id: 'panneaux',
  m: 'pse',
  h: 'Les pictogrammes de danger (SGH)',
  t: 'Lire un panneau d’un coup d’œil',
  s: 'La forme et la couleur disent déjà tout.',
  p: { e: 1 },
  et: [
    { x: 'Rond *rouge* barré : interdiction. On ne le fait pas.', p: { e: 1 } },
    { x: 'Rond *bleu* : obligation. Casque, gants ou lunettes, on n’a pas le choix.', p: { e: 2 } },
    { x: 'Triangle *jaune* : attention, danger. Ici, le risque électrique.', p: { e: 3 } },
    { x: 'Carré *vert* : secours et sortie. Carré *rouge* : matériel contre l’incendie.', p: { e: 4 } },
    {
      x: 'Et sur les bidons, un *losange* à bord rouge : produit dangereux. On lit l’étiquette avant d’ouvrir.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      u = 1 + 0.03 * Math.sin(K.t * 3);
    const nom = (s, c) => K.txt(s, 180, 252, { s: 21, c });
    K.al(aV(p.e, 1), () => {
      K.rond(180, 124, 88 * u, { f: '#fff', c: '#e0382f', lw: 18 });
      K.flamme(180, 164, 1.9);
      K.line(
        [
          [120, 64],
          [240, 184]
        ],
        '#e0382f',
        17
      );
      nom('INTERDIT', '#ff8a7a');
    });
    K.al(aV(p.e, 2), () => {
      K.rond(180, 124, 92 * u, { f: '#2456c5', c: '#fff', lw: 5 });
      K.rond(180, 146, 34, { f: '#fff' });
      K.x.fillStyle = '#fff';
      K.x.beginPath();
      K.x.arc(180, 122, 46, Math.PI, 0);
      K.x.fill();
      K.box(122, 118, 116, 11, { f: '#fff', r: 5 });
      K.line(
        [
          [132, 133],
          [228, 133]
        ],
        '#2456c5',
        5
      );
      nom('OBLIGATOIRE', '#8fb4ff');
    });
    K.al(aV(p.e, 3), () => {
      K.poly(
        [
          [180, 26],
          [280, 204],
          [80, 204]
        ],
        '#ffd23d',
        '#14204a',
        14
      );
      K.ecl(180, 146, 46, '#14204a');
      nom('DANGER', aC.or);
    });
    K.al(aV(p.e, 4), () => {
      K.box(24, 54, 144, 144, { f: '#1f9a55', c: '#fff', r: 10, lw: 4 });
      K.box(84, 82, 24, 88, { f: '#fff', r: 2 });
      K.box(52, 114, 88, 24, { f: '#fff', r: 2 });
      K.box(192, 54, 144, 144, { f: '#d8332a', c: '#fff', r: 10, lw: 4 });
      K.box(242, 92, 44, 86, { f: '#fff', r: 12 });
      K.box(254, 76, 20, 18, { f: '#fff', r: 3 });
      K.line(
        [
          [274, 84],
          [302, 84],
          [306, 112]
        ],
        '#fff',
        7
      );
      K.txt('SECOURS', 96, 230, { s: 18, c: aC.ok });
      K.txt('INCENDIE', 264, 230, { s: 18, c: '#ff8a7a' });
    });
    K.al(aV(p.e, 5), () => {
      [
        [104, 'flamme'],
        [256, '!']
      ].forEach(([x, s]) => {
        K.poly(
          [
            [x, 48],
            [x + 70, 118],
            [x, 188],
            [x - 70, 118]
          ],
          '#fff',
          '#e0382f',
          10
        );
        if (s === '!') K.txt('!', x, 120, { s: 74, c: '#14204a' });
        else
          (K.poly(
            [
              [x - 24, 146],
              [x - 30, 114],
              [x - 12, 122],
              [x - 2, 80],
              [x + 14, 116],
              [x + 26, 104],
              [x + 24, 146]
            ],
            '#14204a'
          ),
            K.line(
              [
                [x - 28, 154],
                [x + 28, 154]
              ],
              '#14204a',
              6
            ));
      });
      K.txt('inflammable', 104, 214, { s: 16 });
      K.txt('irritant, nocif', 256, 214, { s: 16 });
      nom('PRODUIT DANGEREUX', '#ff8a7a');
    });
  }
});

anim({
  id: 'croix',
  m: 'maths',
  h: 'La proportionnalité',
  t: 'Le produit en croix',
  s: 'Combien coûtent 12 mètres ?',
  p: { e: 1, l: 12 },
  et: [
    { x: '5 mètres de câble coûtent 4 euros. Combien pour *12 mètres* ?', p: { e: 1, l: 12 } },
    {
      x: 'On range dans un tableau : les mètres avec les mètres, les euros avec les euros.',
      p: { e: 2, l: 12 }
    },
    {
      x: 'On multiplie en *croix*, puis on divise par le troisième : 12 fois 4, divisé par 5. Ça fait 9,60 euros.',
      p: { e: 3, l: 12 }
    },
    {
      x: 'Change la longueur. Le prix suit une *droite* qui part de zéro : c’est ça, être proportionnel.',
      p: { e: 4 },
      r: { k: 'l', n: 'Longueur', a: 1, b: 25, u: 'm' }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      l = Math.round(p.l),
      pr = (l * 4) / 5;
    K.al(aV(p.e, 1), () => {
      [
        [70, 5, '4 €'],
        [170, 12, '? €']
      ].forEach(([y, n, s]) => {
        K.fil(
          [
            [24, y],
            [24 + n * 19, y]
          ],
          '#d8332a',
          12
        );
        for (let i = 0; i <= n; i++)
          K.line(
            [
              [24 + i * 19, y + 14],
              [24 + i * 19, y + 22]
            ],
            '#8a9ac2',
            2
          );
        K.txt(n + ' m', 24 + n * 9.5, y - 22, { s: 17 });
        K.bul(s, 308, y, { s: 24, f: s[0] === '?' ? '#ff9a8a' : aC.or });
      });
    });
    K.al(aV(p.e, 2, 3), () => {
      [
        ['mètres', 5, 12],
        ['euros', 4, e === 3 ? '9,60' : '?']
      ].forEach(([s, a, b], j) => {
        const y = 40 + j * 78;
        [
          [s, 20],
          [a, 134],
          [b, 240]
        ].forEach(
          ([t, x], i) => (
            K.box(x, y, i ? 98 : 106, 68, {
              f: i ? (i === 2 && j ? '#ff9a8a' : '#dfe6f5') : aC.carte,
              c: '#8a9ac2',
              r: 9
            }),
            K.txt(String(t), x + (i ? 49 : 53), y + 35, { s: i ? 28 : 18, c: i ? '#14204a' : '#fff' })
          )
        );
      });
      if (e === 3)
        (K.line(
          [
            [276, 90],
            [196, 140]
          ],
          aC.ok,
          6
        ),
          K.line(
            [
              [182, 94],
              [182, 128]
            ],
            aC.ko,
            5
          ),
          K.txt('12 × 4 ÷ 5 = 9,60 €', 180, 230, { s: 24, c: aC.or }));
    });
    K.al(aV(p.e, 4), () => {
      const X = v => 56 + v * 11,
        Y = v => 220 - v * 9;
      K.line(
        [
          [56, 24],
          [56, 220],
          [344, 220]
        ],
        '#8a9ac2',
        4
      );
      K.line(
        [
          [X(0), Y(0)],
          [X(25), Y(20)]
        ],
        '#4a5a92',
        5
      );
      K.line(
        [
          [X(0), Y(0)],
          [X(l), Y(pr)]
        ],
        aC.or,
        7
      );
      K.line(
        [
          [X(l), 220],
          [X(l), Y(pr)],
          [56, Y(pr)]
        ],
        '#fff',
        2.5,
        { d: [6, 5] }
      );
      K.rond(X(l), Y(pr), 9, { f: '#fff' });
      K.bul(l + ' m', X(l), 244, { s: 16 });
      K.bul(fr(rd(pr, 2)) + ' €', 56, Math.max(20, Y(pr)), { s: 15 });
    });
  }
});

anim({
  id: 'balance',
  m: 'maths',
  h: 'Isoler une grandeur sans erreur',
  t: 'Une formule, c’est une balance',
  s: 'Trouver I dans P = U × I.',
  p: { e: 1 },
  et: [
    { x: 'Le signe égal veut dire : les deux plateaux ont le *même poids*.', p: { e: 1 } },
    { x: 'P égale U fois I. Je cherche I : je veux qu’il soit *tout seul* sur son plateau.', p: { e: 2 } },
    {
      x: 'Je divise à droite par U. Pour garder l’équilibre, je divise aussi *à gauche* par U.',
      p: { e: 3 }
    },
    {
      x: 'Il reste I égale P divisé par U. 2 300 watts sous 230 volts : *10 ampères*. Je vérifie : 230 fois 10, ça fait bien 2 300.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      a = e === 3 ? Math.sin(K.t * 2.2) * 0.07 * Math.max(0, 1 - (K.t % 6) / 4) : 0,
      L = [180 - Math.cos(a) * 112, 92 - Math.sin(a) * 112],
      R = [180 + Math.cos(a) * 112, 92 + Math.sin(a) * 112];
    K.line(
      [
        [180, 92],
        [180, 226]
      ],
      '#c9d4ee',
      9
    );
    K.line(
      [
        [130, 230],
        [230, 230]
      ],
      '#c9d4ee',
      11
    );
    K.line([L, R], '#ffd23d', 9);
    K.rond(180, 92, 11, { f: '#fff' });
    [
      [L, e === 1 ? ['P'] : e === 2 ? ['P'] : ['P', '÷ U'], '#ffb37a'],
      [R, e === 1 ? ['U', '× I'] : e === 2 ? ['U', '× I'] : e === 3 ? ['U × I', '÷ U'] : ['I'], '#8fe0a8']
    ].forEach(([q, T, c]) => {
      K.line(
        [
          [q[0], q[1]],
          [q[0] - 46, q[1] + 72]
        ],
        '#8a9ac2',
        2.5
      );
      K.line(
        [
          [q[0], q[1]],
          [q[0] + 46, q[1] + 72]
        ],
        '#8a9ac2',
        2.5
      );
      K.box(q[0] - 58, q[1] + 72, 116, 12, { f: '#dfe6f5', r: 6 });
      const w = T.length > 1 ? 54 : 58;
      T.forEach(
        (s, i) => (
          K.box(q[0] - (T.length * w) / 2 + i * w + 2, q[1] + 26, w - 4, 46, {
            f: s === '÷ U' ? '#ff8a7a' : c,
            c: '#fff',
            r: 7
          }),
          K.txt(s, q[0] - (T.length * w) / 2 + i * w + w / 2, q[1] + 50, { s: 21, c: '#14204a', max: w - 10 })
        )
      );
    });
    K.txt(['égal : même poids', 'P = U × I', 'je divise des deux côtés', 'I = P ÷ U'][e - 1], 180, 38, {
      s: 23,
      c: aC.or
    });
    if (e === 4) K.txt('2 300 ÷ 230 = 10 A', 180, 262, { s: 20, c: aC.ok });
  }
});

anim({
  id: 'heures',
  m: 'maths',
  h: 'Conversions',
  t: '1 h 30, ce n’est pas 1,3 heure',
  s: 'Le piège des heures.',
  p: { e: 1, m: 30 },
  et: [
    { x: 'Une heure, ce n’est pas 100 minutes : c’est *60*. Voilà le piège.', p: { e: 1, m: 30 } },
    {
      x: '30 minutes, c’est la moitié d’une heure. 1 heure 30 s’écrit donc *1,5 heure*.',
      p: { e: 2, m: 30 }
    },
    {
      x: 'La règle : on divise les minutes par *60*. Règle l’aiguille.',
      p: { e: 3, m: 45 },
      r: { k: 'm', n: 'Minutes', a: 0, b: 60, u: 'min' }
    },
    {
      x: 'C’est utile pour l’énergie : 2 kilowatts pendant 1 heure 30, ça fait 2 fois 1,5, donc *3 kWh*.',
      p: { e: 4, m: 30 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      a = (p.m / 60) * Math.PI * 2;
    K.rond(112, 124, 92, { f: '#fff', c: '#8a9ac2', lw: 6 });
    K.x.save();
    K.x.fillStyle = '#ffd23d';
    K.x.beginPath();
    K.x.moveTo(112, 124);
    K.x.arc(112, 124, 82, -Math.PI / 2, -Math.PI / 2 + a);
    K.x.fill();
    K.x.restore();
    for (let i = 0; i < 12; i++) {
      const q = (i * Math.PI) / 6;
      K.line(
        [
          [112 + Math.sin(q) * 76, 124 - Math.cos(q) * 76],
          [112 + Math.sin(q) * 86, 124 - Math.cos(q) * 86]
        ],
        '#14204a',
        4
      );
    }
    K.line(
      [
        [112, 124],
        [112 + Math.sin(a) * 74, 124 - Math.cos(a) * 74]
      ],
      '#e0382f',
      7
    );
    K.rond(112, 124, 7, { f: '#14204a' });
    K.txt(Math.round(p.m) + ' min', 112, 240, { s: 20 });
    if (e === 1)
      (K.txt('1 h 30', 282, 84, { s: 28 }),
        K.txt('1,3 h', 282, 136, { s: 32, c: aC.ko }),
        K.non(282, 184, 1.4));
    if (e === 2)
      (K.txt('1 h 30', 282, 84, { s: 28 }),
        K.txt('1,5 h', 282, 136, { s: 36, c: aC.ok }),
        K.oui(282, 184, 1.4));
    if (e === 3)
      (K.txt(Math.round(p.m) + ' ÷ 60', 282, 90, { s: 26 }),
        K.txt('= ' + fr(rd(Math.round(p.m) / 60, 2)) + ' h', 282, 140, { s: 30, c: aC.or }));
    if (e === 4)
      (K.txt('2 kW', 282, 66, { s: 26, c: '#ffb37a' }),
        K.txt('× 1,5 h', 282, 108, { s: 26 }),
        K.line(
          [
            [236, 132],
            [328, 132]
          ],
          '#fff',
          3
        ),
        K.txt('3 kWh', 282, 160, { s: 32, c: aC.ok }));
  }
});

anim({
  id: 'sectionfil',
  m: 'maths',
  h: 'Géométrie utile',
  t: 'La section d’un fil',
  s: 'L’aire d’un disque, et une surprise.',
  p: { e: 1, d: 1.38 },
  et: [
    {
      x: 'On coupe un fil rond et on regarde le bout. Sa *section*, c’est l’aire du disque de cuivre.',
      p: { e: 1, d: 1.38 }
    },
    { x: 'On mesure le diamètre : 1,38 mm. Le *rayon*, c’est la moitié : 0,69.', p: { e: 2, d: 1.38 } },
    { x: 'Pi, fois le rayon, fois le rayon : *1,5 mm²*. C’est le fil de l’éclairage.', p: { e: 3, d: 1.38 } },
    {
      x: 'Double le diamètre : la section est *quatre fois* plus grande, pas deux.',
      p: { e: 4 },
      r: { k: 'd', n: 'Diamètre', a: 1.38, b: 3.6, pas: 0.02, u: 'mm' }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      S = (Math.PI * p.d * p.d) / 4,
      R = e < 4 ? 74 : p.d * 28;
    K.rond(118, 134, R + (e < 4 ? 26 : 14), { f: '#2f8fdc', c: '#a8d4ff' });
    K.rond(118, 134, R, { f: '#d9814a', c: '#ffc79a', lw: 3 });
    if (e === 2 || e === 4)
      (K.fl(118, 134, 118 - R, 134, '#14204a', 4),
        K.fl(118, 134, 118 + R, 134, '#14204a', 4),
        K.bul(fr(rd(p.d, 2)) + ' mm', 118, 134, { s: 15 }));
    if (e === 2)
      (K.txt('diamètre', 282, 90, { s: 16 }),
        K.txt('1,38 mm', 282, 114, { s: 21, c: aC.or }),
        K.txt('rayon', 282, 158, { s: 16 }),
        K.txt('0,69 mm', 282, 182, { s: 21, c: aC.ok }));
    if (e === 1) K.txt('section', 118, 136, { s: 22, c: '#14204a' });
    if (e === 3)
      (K.fl(118, 134, 118 + R, 134, '#14204a', 5),
        K.txt('r', 156, 120, { s: 22, c: '#14204a' }),
        K.txt('π × r × r', 284, 92, { s: 23 }),
        K.txt('3,14 × 0,69 × 0,69', 290, 126, { s: 13, max: 124 }),
        K.txt('= 1,5 mm²', 284, 164, { s: 25, c: aC.or }));
    if (e === 4)
      (K.txt(fr(rd(S, 1)) + ' mm²', 284, 112, { s: 27, c: aC.or }),
        K.txt('× ' + fr(rd(S / 1.496, 1)), 284, 156, { s: 27, c: aC.ko }),
        K.txt('par rapport au 1,5', 284, 184, { s: 14 }));
    if (e === 1) K.txt('le bout du fil, vu de face', 180, 258, { s: 15 });
  }
});

anim({
  id: 'moyenne',
  m: 'maths',
  h: 'Statistiques',
  t: 'Moyenne, médiane, étendue',
  s: 'Trois façons de résumer des nombres.',
  p: { e: 1 },
  et: [
    { x: 'La consommation d’une maison, sur cinq jours : 8, 12, 9, 21 et 10 kilowattheures.', p: { e: 1 } },
    {
      x: 'La *moyenne* : on additionne tout, et on divise par le nombre de jours. 60 divisé par 5, ça fait 12.',
      p: { e: 2 }
    },
    { x: 'La *médiane* : on range dans l’ordre, et on prend celle du milieu. Ici, 10.', p: { e: 3 } },
    {
      x: 'L’*étendue* : la plus grande moins la plus petite. 21 moins 8 : 13. Un gros écart, ça mérite une explication.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      V = [8, 12, 9, 21, 10],
      S = [...V].sort((a, b) => a - b),
      k = aG(p.e, 3),
      J = ['L', 'M', 'M', 'J', 'V'];
    K.line(
      [
        [24, 214],
        [336, 214]
      ],
      '#8a9ac2',
      4
    );
    V.forEach((v, i) => {
      const x = 58 + (i + (S.indexOf(v) - i) * k) * 62,
        h = v * 7.4;
      K.box(x - 21, 214 - h, 42, h, {
        f: (e === 3 && v === 10) || (e === 4 && (v === 21 || v === 8)) ? aC.or : '#4f7ad8',
        c: '#fff',
        r: 5
      });
      K.txt(String(v), x, 214 - h + 16, {
        s: 17,
        c: k > 0.5 && ((e === 3 && v === 10) || (e === 4 && (v === 21 || v === 8))) ? '#14204a' : '#fff'
      });
      if (k < 0.3) K.txt(J[i], x, 232, { s: 15, c: '#a9b6dc' });
    });
    K.al(
      aV(p.e, 2),
      () => (
        K.line(
          [
            [28, 214 - 12 * 7.4],
            [334, 214 - 12 * 7.4]
          ],
          aC.ok,
          4,
          { d: [9, 6] }
        ),
        K.txt('8 + 12 + 9 + 21 + 10 = 60', 148, 26, { s: 17 }),
        K.txt('60 ÷ 5 = 12', 148, 52, { s: 21, c: aC.ok })
      )
    );
    K.al(aV(p.e, 3), () => K.txt('au milieu : 10', 140, 36, { s: 21, c: aC.or }));
    K.al(
      aV(p.e, 4),
      () => (
        K.line(
          [
            [28, 214 - 59],
            [90, 214 - 59]
          ],
          '#fff',
          2
        ),
        K.fl(89, 152, 89, 62, '#fff', 4),
        K.txt('21 − 8 = 13', 176, 36, { s: 21, c: aC.or })
      )
    );
    K.txt('kWh par jour', 180, 260, { s: 14, c: '#a9b6dc' });
  }
});

anim({
  id: 'verbes',
  m: 'general',
  h: "Comprendre une question d'examen",
  t: 'Le verbe te dit quoi faire',
  s: 'Citer, expliquer, comparer, justifier.',
  p: { e: 1 },
  et: [
    {
      x: 'À l’examen, cherche d’abord le *verbe* de la question. Il te dit exactement ce qu’on attend.',
      p: { e: 1 }
    },
    { x: '*Citer*, relever : on recopie les mots du texte, avec des guillemets.', p: { e: 2 } },
    { x: '*Expliquer* : on dit pourquoi, avec « car » ou « parce que ».', p: { e: 3 } },
    { x: '*Comparer* : au moins un point commun, et une différence.', p: { e: 4 } },
    {
      x: '*Justifier* : on donne la preuve. Et regarde les points : deux points, ce sont souvent *deux idées*.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.box(26, 16, 308, 244, { f: '#fffdf5', c: '#c9d2de', r: 6 });
    K.line(
      [
        [60, 18],
        [60, 258]
      ],
      '#f0a0a0',
      2
    );
    for (let i = 0; i < 8; i++)
      K.line(
        [
          [30, 90 + i * 22],
          [330, 90 + i * 22]
        ],
        '#d5e2f2',
        1.5
      );
    const Q = [
      ['Expliquez', 'pourquoi le héros part.'],
      ['Citez', 'deux mots de la peur.'],
      ['Expliquez', 'pourquoi le héros part.'],
      ['Comparez', 'les deux affiches.'],
      ['Justifiez', 'votre réponse. (2 points)']
    ][e - 1];
    K.x.save();
    K.x.font = '800 19px Nunito, system-ui, sans-serif';
    const w = K.x.measureText(Q[0]).width;
    K.x.restore();
    K.box(68, 40, w + 12, 30, { f: '#ffd23d', r: 6 });
    K.txt(Q[0], 74, 56, { s: 19, c: '#14204a', a: 'left' });
    K.txt(Q[1], 88 + w, 56, { s: 14.5, c: '#14204a', a: 'left', max: 244 - w });
    const l = (s, i, c = '#2456c5') => K.txt(s, 72, 102 + i * 28, { s: 16.5, c, a: 'left', max: 252 });
    if (e === 1)
      (K.fl(180, 150, 130, 80, '#e0382f', 6), K.txt('d’abord lui !', 196, 170, { s: 21, c: '#e0382f' }));
    if (e === 2)
      (l('« tremblait »', 0),
        l('« glacé »', 1),
        K.txt('les guillemets !', 236, 168, { s: 16, c: '#e0382f' }));
    if (e === 3)
      (l('Il part car il veut', 0),
        l('retrouver son frère.', 1),
        K.rond(136, 102, 18, { f: 0, c: '#e0382f', lw: 3 }));
    if (e === 4)
      (l('Les deux parlent du travail,', 0),
        l('mais l’une est joyeuse', 1),
        l('et l’autre triste.', 2),
        K.txt('= et ≠', 268, 206, { s: 30, c: '#e0382f' }));
    if (e === 5)
      (l('1. Le texte dit « ... »', 0),
        l('2. L’image montre que...', 1),
        K.oui(290, 200, 1),
        K.oui(258, 200, 1));
  }
});

anim({
  id: 'oral',
  m: 'general',
  h: 'Réussir un oral',
  t: 'Réussir son oral',
  s: 'Quelques minutes, ça se prépare.',
  p: { e: 1 },
  et: [
    {
      x: 'On se présente, on annonce le sujet et le *plan*, en deux phrases. Le jury sait où il va.',
      p: { e: 1 }
    },
    {
      x: 'Sur la feuille, des *mots-clés*, pas des phrases. Sinon, on lit, et on ne regarde plus personne.',
      p: { e: 2 }
    },
    {
      x: 'On parle *lentement*, on regarde le jury, on respire. Un petit silence ne dérange que toi.',
      p: { e: 3 }
    },
    {
      x: 'Une question difficile ? On la reformule, on prend deux secondes, et on dit *ce qu’on sait*.',
      p: { e: 4 }
    },
    {
      x: 'Le secret : s’entraîner *à voix haute*, avec un chrono. C’est là qu’on découvre ce qui manque.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    if (e < 5) {
      K.box(204, 176, 140, 14, { f: '#a8764a', r: 4 });
      K.line(
        [
          [218, 190],
          [218, 246]
        ],
        '#8a5a34',
        7
      );
      K.line(
        [
          [330, 190],
          [330, 246]
        ],
        '#8a5a34',
        7
      );
      K.perso(244, 214, { s: 1.1, c: '#2456c5' });
      K.perso(304, 214, { s: 1.1, c: '#a86ae0' });
      K.box(204, 176, 140, 14, { f: '#a8764a', r: 4 });
      K.perso(76, 250, { s: 1.55, bras: e === 1 ? 0.6 : 0 });
    }
    const bul = (x, y, w, h, L, q) => (
      K.box(x, y, w, h, { f: '#fff', r: 14 }),
      K.poly(
        [
          [q, y + h - 2],
          [q + 18, y + h - 2],
          [q - 2, y + h + 18]
        ],
        '#fff'
      ),
      L.forEach((s, i) =>
        K.txt(s, x + w / 2, y + h / 2 + (i - (L.length - 1) / 2) * 21, { s: 15, c: '#14204a', max: w - 16 })
      )
    );
    if (e === 1) bul(24, 24, 190, 78, ['Bonjour. Mon sujet :', '…', 'En deux parties.'], 96);
    if (e === 2) {
      K.box(20, 24, 120, 100, { f: '#fffdf5', r: 6 });
      ['tension', 'panne', 'mesure', 'solution'].forEach((s, i) =>
        K.txt('• ' + s, 34, 42 + i * 22, { s: 15, c: '#14204a', a: 'left' })
      );
      K.oui(140, 28, 1);
      K.box(180, 24, 120, 100, { f: '#fffdf5', r: 6 });
      for (let i = 0; i < 9; i++)
        K.line(
          [
            [190, 36 + i * 10],
            [288 - (i % 3) * 12, 36 + i * 10]
          ],
          '#8a9ac2',
          3
        );
      K.non(300, 28, 1);
    }
    if (e === 3) {
      K.line(
        [
          [96, 152],
          [230, 144]
        ],
        aC.or,
        3,
        { d: [7, 6] }
      );
      const u = (Math.sin(K.t * 1.4) + 1) / 2;
      K.rond(180, 72, 22 + u * 22, { f: '#4f9ae860', c: '#8fc4ff' });
      K.txt(u > 0.5 ? 'inspire' : 'souffle', 180, 72, { s: 15 });
    }
    if (e === 4)
      (bul(196, 14, 152, 48, ['Et si… ?'], 280),
        bul(16, 60, 190, 62, ['Vous me demandez si…', 'Je sais que…'], 96));
    if (e === 5) {
      K.perso(120, 250, { s: 1.9, bras: 0.5 });
      K.rond(262, 128, 62, { f: '#fff', c: aC.or, lw: 8 });
      K.box(252, 48, 20, 18, { f: aC.or, r: 4 });
      const a = K.t * 0.9;
      K.line(
        [
          [262, 128],
          [262 + Math.sin(a) * 46, 128 - Math.cos(a) * 46]
        ],
        '#e0382f',
        6
      );
      [0, 1, 2].forEach(
        i =>
          K.x.save() ||
          ((K.x.strokeStyle = '#8fe0ff'),
          (K.x.lineWidth = 4),
          (K.x.globalAlpha = 1 - ((K.t + i / 3) % 1)),
          K.x.beginPath(),
          K.x.arc(128, 142, 18 + ((K.t + i / 3) % 1) * 40, -0.7, 0.7),
          K.x.stroke(),
          K.x.restore())
      );
      K.txt('à voix haute !', 264, 222, { s: 18, c: aC.or });
    }
  }
});

anim({
  id: 'pouvoirs',
  m: 'general',
  h: 'Enseignement moral et civique (EMC)',
  t: 'Les trois pouvoirs',
  s: 'Pourquoi on ne les met pas dans la même main.',
  p: { e: 1 },
  et: [
    {
      x: 'Le pouvoir *législatif* fait la loi et la vote. C’est le Parlement : l’Assemblée nationale et le Sénat.',
      p: { e: 1 }
    },
    {
      x: 'Le pouvoir *exécutif* la fait appliquer. C’est le Président de la République et le Gouvernement.',
      p: { e: 2 }
    },
    { x: 'Le pouvoir *judiciaire* juge ceux qui ne la respectent pas. Ce sont les tribunaux.', p: { e: 3 } },
    { x: 'Ils sont *séparés*, pour que personne n’ait tous les pouvoirs à la fois.', p: { e: 4 } }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      P = [
        ['Législatif', 'fait la loi', 'Parlement', '#4f7ad8'],
        ['Exécutif', 'l’applique', 'Gouvernement', '#dfe6f5'],
        ['Judiciaire', 'juge', 'tribunaux', '#e0524a']
      ];
    P.forEach(([a, b, c, f], i) => {
      const x = 14 + i * 114,
        on = e === i + 1 || e === 4;
      K.al(on ? 1 : 0.4, () => {
        K.poly(
          [
            [x, 96],
            [x + 52, 58],
            [x + 104, 96]
          ],
          f,
          '#fff',
          3
        );
        K.box(x + 2, 96, 100, 10, { f: '#fff', r: 0 });
        [0, 1, 2, 3].forEach(k => K.box(x + 10 + k * 24, 106, 12, 68, { f, r: 2 }));
        K.box(x - 2, 174, 108, 12, { f: '#fff', r: 0 });
        K.txt(a, x + 52, 36, { s: 17, c: on ? aC.or : '#fff' });
        K.txt(b, x + 52, 208, { s: 16 });
        K.txt(c, x + 52, 230, { s: 13.5, c: '#a9b6dc' });
      });
    });
    if (e === 4)
      ([124, 238].forEach(x =>
        K.line(
          [
            [x, 50],
            [x, 236]
          ],
          aC.or,
          4,
          { d: [8, 7] }
        )
      ),
        K.txt('chacun chez soi', 180, 260, { s: 18, c: aC.ok }));
  }
});

anim({
  id: 'thales',
  m: 'maths',
  t: 'Mesurer un poteau avec son ombre',
  s: 'Thalès, sans échelle.',
  p: { e: 1, o: 6.4 },
  et: [
    { x: 'Ce poteau est trop haut pour le mètre. Mais il a une *ombre* : 6,4 mètres.', p: { e: 1, o: 6.4 } },
    { x: 'On plante un bâton de 1 mètre, au même moment. Son ombre fait *0,8 mètre*.', p: { e: 2, o: 6.4 } },
    {
      x: 'Le soleil éclaire les deux pareil. Les deux triangles ont donc la *même forme*, en plus grand.',
      p: { e: 3, o: 6.4 }
    },
    {
      x: 'On divise l’ombre du poteau par celle du bâton : 6,4 divisé par 0,8. Le poteau mesure *8 mètres*.',
      p: { e: 4 },
      r: { k: 'o', n: 'Ombre du poteau', a: 2.4, b: 8, pas: 0.1, u: 'm' }
    }
  ],
  d(K, p) {
    const q = 19.5,
      h = (p.o / 0.8) * q,
      x0 = 60,
      y0 = 236,
      o = p.o * q,
      e = Math.round(p.e),
      bx = 268;
    K.lueur(16, 16, 80, '#ffcf4a', 0.9);
    K.line(
      [
        [0, y0],
        [360, y0]
      ],
      '#5fb04a',
      7
    );
    K.al(aG(p.e, 3), () =>
      K.poly(
        [
          [x0, y0 - h],
          [x0, y0],
          [x0 + o, y0]
        ],
        '#ffd23d30',
        '#ffd23d',
        2.5
      )
    );
    K.line(
      [
        [x0, y0],
        [x0, y0 - h]
      ],
      '#a8764a',
      11
    );
    K.line(
      [
        [x0, y0 + 1],
        [x0 + o, y0 + 1]
      ],
      '#0a1020',
      9
    );
    K.bul(fr(rd(p.o, 1)) + ' m', x0 + o / 2, y0 + 26, { s: 15 });
    K.al(aG(p.e, 2), () => {
      const z = 2.6;
      K.al(aG(p.e, 3), () =>
        K.poly(
          [
            [bx, y0 - q * z],
            [bx, y0],
            [bx + 0.8 * q * z, y0]
          ],
          '#6fe39a40',
          '#6fe39a',
          2.5
        )
      );
      K.line(
        [
          [bx, y0],
          [bx, y0 - q * z]
        ],
        '#e0382f',
        7
      );
      K.line(
        [
          [bx, y0 + 1],
          [bx + 0.8 * q * z, y0 + 1]
        ],
        '#0a1020',
        9
      );
      K.bul('1 m', bx - 24, y0 - 34, { s: 14, f: '#ff9a8a' });
      K.bul('0,8 m', bx + 24, y0 + 26, { s: 14, f: '#8fe0a8' });
    });
    if (e === 4)
      (K.bul(fr(rd(p.o / 0.8, 1)) + ' m', x0 + 48, Math.max(30, y0 - h / 2), { s: 21 }),
        K.txt(fr(rd(p.o, 1)) + ' ÷ 0,8 = ' + fr(rd(p.o / 0.8, 1)), 262, 60, { s: 20, c: aC.or }));
    else K.bul('?', x0 + 28, y0 - h / 2, { s: 22, f: '#ff9a8a' });
    if (e === 2 || e === 3) K.txt('le bâton, vu de plus près', 268, 164, { s: 12.5, c: '#a9b6dc' });
  }
});
