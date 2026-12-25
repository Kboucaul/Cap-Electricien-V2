/** Cours animés : contrôle, dépannage, énergies, matières générales (voir 58_anim_moteur.js) */

anim({
  id: 'essais',
  m: 'maintenance',
  t: 'Avant de mettre sous tension',
  s: 'L’ordre des essais, et pourquoi.',
  h: "Avant la mise en service : l'autocontrôle",
  p: { e: 1 },
  et: [
    {
      x: 'D’abord *regarder*, installation coupée : vis serrées, sections, repères, rien de coincé.',
      p: { e: 1 }
    },
    {
      x: 'Puis mesurer *hors tension*. La continuité de la terre : le vert-jaune doit aller partout, avec presque zéro ohm.',
      p: { e: 2 }
    },
    {
      x: 'Ensuite l’*isolement* : sous 500 volts continus, au moins 0,5 mégohm. Sinon, un fil est blessé quelque part.',
      p: { e: 3 }
    },
    {
      x: 'Seulement maintenant, on met *sous tension*. On contrôle les tensions, puis on appuie sur le test des différentiels.',
      p: { e: 4 }
    },
    {
      x: 'Enfin, on essaie chaque fonction et on *écrit* les valeurs. Un essai qui n’est pas noté n’existe pas.',
      p: { e: 5 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      L = [
        ['Regarder', '0 V'],
        ['Terre', '0 V'],
        ['Isolement', '0 V'],
        ['Sous tension', '230 V'],
        ['Écrire', '230 V']
      ];
    L.forEach(([s], i) => {
      const y = 34 + i * 46,
        on = i + 1 === e,
        ok = i + 1 < e;
      K.box(14, y - 18, 138, 36, {
        f: on ? '#ffd23d' : ok ? '#1f6a45' : '#1c2a56',
        c: on ? '#fff' : '#4a5a92',
        r: 12
      });
      K.txt((ok ? '✓ ' : i + 1 + '. ') + s, 83, y + 0.5, { s: 14.5, c: on ? '#14204a' : '#fff' });
    });
    K.box(174, 20, 170, 200, { f: '#eef2fb', c: '#aab7d6', r: 10 });
    const st = e >= 4;
    [0, 1, 2].forEach(i =>
      K.mod(204 + i * 54, 76, st ? 1 : 0, ['30 mA', '20 A', '16 A'][i], { w: 42, h: 70, s: 10 })
    );
    [0, 1, 2].forEach(i =>
      K.fil(
        [
          [204 + i * 54, 112],
          [204 + i * 54, 150]
        ],
        st ? aC.L : '#8a7a6a',
        6
      )
    );
    K.fil(
      [
        [186, 176],
        [332, 176]
      ],
      aC.T,
      7
    );
    K.rond(330, 34, 6, { f: st ? '#6fe39a' : '#c3cde4' });
    if (e === 1) {
      const x = 204 + ((Math.sin(K.t * 1.4) + 1) / 2) * 108;
      K.rond(x, 84, 24, { f: '#8fd4ff50', c: '#14204a', lw: 5 });
      K.line(
        [
          [x + 17, 101],
          [x + 34, 122]
        ],
        '#14204a',
        8
      );
    }
    if (e === 2)
      (K.line(
        [
          [196, 176],
          [196, 210]
        ],
        '#e0382f',
        5
      ),
        K.line(
          [
            [320, 176],
            [320, 210]
          ],
          '#14204a',
          5
        ),
        K.line(
          [
            [196, 210],
            [320, 210]
          ],
          '#14204a',
          4
        ),
        K.app(258, 206, 'Ω', '0,4'),
        K.oui(332, 206));
    if (e === 3)
      (K.line(
        [
          [204, 146],
          [204, 206]
        ],
        '#e0382f',
        5
      ),
        K.line(
          [
            [312, 176],
            [312, 206]
          ],
          '#14204a',
          5
        ),
        K.app(258, 200, 'MΩ', '120'),
        K.oui(332, 206));
    if (e === 4)
      (K.flow(
        [
          [204, 112],
          [204, 150]
        ],
        1
      ),
        K.flow(
          [
            [258, 112],
            [258, 150]
          ],
          1
        ),
        K.flow(
          [
            [312, 112],
            [312, 150]
          ],
          1
        ),
        K.app(258, 200, 'V', '231'),
        K.oui(332, 206));
    if (e === 5) {
      K.box(196, 118, 128, 94, { f: '#fffdf5', c: '#14204a', r: 6 });
      ['Terre : 0,4 Ω', 'Isolement : 120 MΩ', 'Tension : 231 V', 'Test 30 mA : ok'].forEach((s, i) =>
        K.txt(s, 260, 134 + i * 20, { s: 12, c: '#14204a' })
      );
    }
    K.bul(st ? 'sous tension' : 'hors tension', 259, 242, {
      f: st ? aC.ko : aC.ok,
      c: st ? '#fff' : '#14204a',
      s: 15
    });
  }
});

anim({
  id: 'moitie',
  m: 'depannage',
  t: 'Couper la panne en deux',
  s: 'Trouver vite, sans tout démonter.',
  h: 'Délimiter la panne AVANT de démonter',
  p: { a: 0, b: 7, n: 0 },
  et: [
    {
      x: 'Une ligne avec huit points, et la dernière lampe ne s’allume pas. Tester un par un ? Trop long.',
      p: { a: 0, b: 7, n: 0 }
    },
    {
      x: 'On mesure *au milieu*. Il y a 230 volts : la première moitié est bonne. La panne est après.',
      p: { a: 4, b: 7, n: 1 }
    },
    {
      x: 'On coupe encore en deux le morceau restant. Zéro volt ici : la panne est entre ces deux points.',
      p: { a: 4, b: 5, n: 2 }
    },
    {
      x: 'En *trois mesures* au lieu de huit, on sait quelle boîte ouvrir. Un fil est sorti de son connecteur.',
      p: { a: 4.5, b: 4.5, n: 3 }
    },
    {
      x: 'Cela marche pour tout : un circuit, un tableau, une machine, un programme. Toujours mesurer *au milieu du doute*.',
      p: { a: 4.5, b: 4.5, n: 3 }
    }
  ],
  d(K, p) {
    const X = i => 34 + i * 41.7,
      n = Math.round(p.n),
      y = 128;
    K.al(0.35, () =>
      K.box(X(p.a) - 17, y - 44, X(p.b) - X(p.a) + 34, 88, { f: n > 2 ? aC.or : '#ff5a4a', r: 16 })
    );
    K.fil(
      [
        [8, y],
        [X(4) + 14, y]
      ],
      aC.L,
      7
    );
    K.fil(
      [
        [X(4) + 28, y],
        [X(7), y]
      ],
      '#6b5a4a',
      7
    );
    K.flow(
      [
        [8, y],
        [X(4) + 12, y]
      ],
      1
    );
    for (let i = 0; i < 8; i++) {
      const bon = i <= 4;
      K.box(X(i) - 13, y - 13, 26, 26, { f: '#eef2fb', c: '#aab7d6', r: 6 });
      K.txt(String(i + 1), X(i), y + 0.5, { s: 13, c: '#14204a' });
      if (i === 7)
        (K.fil(
          [
            [X(7), y - 13],
            [X(7), y - 44]
          ],
          '#6b5a4a',
          5
        ),
          K.lampe(X(7) - 2, y - 62, 0, 14));
      if (n > 2 ? false : i < p.a && bon) K.oui(X(i), y + 30, 0.55);
    }
    const M = [
      [4, '230', 1],
      [6, '0', 0],
      [5, '0', 0]
    ];
    M.slice(0, n).forEach(([i, v, ok], k) => {
      const last = k === n - 1;
      K.al(
        last ? 1 : n > 2 ? 0 : 0.4,
        () => (
          K.line(
            [
              [X(i), y + 14],
              [X(i), 192]
            ],
            '#e0382f',
            4
          ),
          K.app(X(i), 214, 'V', v),
          K.txt(k + 1 + (k ? 'e' : 're'), X(i), 252, { s: 13, c: ok ? aC.ok : aC.ko })
        )
      );
    });
    if (n > 2) (K.arc(X(4) + 14, y, X(4) + 28, y), K.bul('fil débranché', X(4) + 21, 62));
    else K.txt(['où chercher ?', 'la panne est après', 'la panne est par ici'][n], 150, 40, { s: 19 });
  }
});

anim({
  id: 'fuite',
  m: 'depannage',
  t: 'Le différentiel ne tient pas',
  s: 'La recherche, circuit par circuit.',
  h: 'Le différentiel déclenche : chercher une fuite à la terre',
  p: { e: 0 },
  et: [
    {
      x: 'Le différentiel retombe dès qu’on le relève. Un des circuits envoie du courant à la terre. Lequel ?',
      p: { e: 0 }
    },
    {
      x: 'On baisse *tous* les disjoncteurs de la rangée, puis on relève le différentiel. Il tient : le défaut est sur un circuit.',
      p: { e: 1 }
    },
    {
      x: 'On relève les disjoncteurs *un par un*. L’éclairage : ça tient. Les prises : ça tient…',
      p: { e: 2 }
    },
    {
      x: 'Le lave-vaisselle : clac. Voilà le coupable. Les autres peuvent resservir tout de suite.',
      p: { e: 3 }
    },
    {
      x: 'On débranche l’appareil et on recommence. Ça tient ? C’est l’*appareil*. Ça tombe encore ? C’est la *ligne*, et on mesure l’isolement.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      N = ['éclairage', 'prises', 'lave-v.', 'four'],
      f = e === 0 || e === 3,
      cl = f && (e === 0 ? K.t % 2 > 0.35 && K.t % 2 < 1.4 : K.t % 2 < 1.2),
      id = f ? (K.t % 2 < 0.35 && e === 0 ? 1 : 0) : 1,
      on = i =>
        e === 0 ? 1 : e === 1 ? 0 : e === 2 ? (i < 2 ? 1 : 0) : e === 3 ? (i < 3 ? 1 : 0) : i < 3 ? 1 : 0;
    K.box(10, 26, 340, 118, { f: '#dfe4ee', r: 12 });
    K.mod(52, 84, id, '30 mA', { w: 58, h: 92, s: 12, c: id ? aC.ok : aC.ko });
    N.forEach((s, i) => {
      const x = 128 + i * 60,
        bad = i === 2 && e >= 3;
      K.mod(x, 78, on(i), i < 1 ? '16 A' : '20 A', {
        w: 42,
        h: 76,
        s: 11,
        c: bad && e === 3 ? aC.ko : '#aab7d6'
      });
      K.txt(s, x, 128, { s: 12, c: '#14204a' });
      const ok = on(i) && id;
      K.fil(
        [
          [x, 144],
          [x, 184]
        ],
        ok ? aC.L : '#6b5a4a',
        6
      );
      if (ok)
        K.flow(
          [
            [x, 144],
            [x, 184]
          ],
          1
        );
    });
    K.lampe(128, 200, on(0) && id ? 1 : 0, 14);
    K.prise(188, 202, 15);
    const lx = 248,
      dy = e === 4 ? 20 : 0;
    K.box(lx - 22, 186 + dy, 44, 48, { f: '#eef2fb', c: e >= 3 ? aC.ko : '#aab7d6', r: 6 });
    K.rond(lx, 214 + dy, 11, { f: '#5a6a96' });
    if (e === 4) K.txt('débranché', 248, 266, { s: 12.5, c: aC.or });
    else {
      K.arc(lx - 18, 192, lx + 18, 226, '#ff7a5a', e === 0 || e === 3 ? 3 : 0.01);
    }
    K.box(286, 186, 44, 48, { f: '#39435f', c: '#aab7d6', r: 6 });

    if (cl) K.bul('clac !', 52, 164, { f: aC.ko, c: '#fff' });
    else if (!f) K.bul('il tient', 52, 164, { f: aC.ok });
  }
});

anim({
  id: 'troiscauses',
  m: 'depannage',
  t: 'Le disjoncteur parle',
  s: 'Quand il tombe te dit déjà pourquoi.',
  h: 'Le disjoncteur déclenche : surcharge, court-circuit ou autre ?',
  p: { c: 0 },
  et: [
    {
      x: 'Il saute *tout de suite*, à chaque fois : c’est un *court-circuit*. Phase et neutre se touchent. On ne force pas, on cherche.',
      p: { c: 0 }
    },
    {
      x: 'Il saute *au bout de dix minutes* : c’est une *surcharge*. Trop d’appareils ensemble. On répartit, on n’augmente pas le calibre.',
      p: { c: 1 }
    },
    {
      x: 'Il saute *au démarrage* d’un moteur : l’appel de courant est trop fort pour sa courbe. Une courbe D supporte mieux ce choc.',
      p: { c: 2 }
    },
    {
      x: 'Demande donc toujours au client : « Il saute *quand*, exactement ? » La moitié du diagnostic est dans la réponse.',
      p: { c: 2 }
    }
  ],
  d(K, p, k) {
    const c = Math.round(p.c),
      T = K.t % 3.2;
    const X = 40,
      Y = 212,
      W = 290;
    K.line(
      [
        [X, 60],
        [X, Y],
        [X + W, Y]
      ],
      '#8a9ac2',
      3
    );
    K.txt('courant', X + 6, 46, { s: 13 });
    K.txt('temps', X + W - 16, Y + 16, { s: 13 });
    K.line(
      [
        [X, 176],
        [X + W, 176]
      ],
      aC.or,
      2,
      { d: [6, 5] }
    );
    K.txt('calibre', X + W - 28, 166, { s: 12, c: aC.or });
    const f = [
        u => (u < 0.03 ? 0.2 : u < 0.06 ? 8 : 0),
        u => (u < 0.72 ? 2.8 + 0.12 * Math.sin(u * 30) : 0),
        u => (u < 0.04 ? 0.2 : u < 0.16 ? 6 * Math.exp(-(u - 0.04) * 3) : c === 2 ? 0 : 0)
      ][c],
      u1 = aClamp(T / 2.4, 0.02, 1),
      col = [aC.ko, '#ff9a3a', '#c79bff'][c];
    K.courbe(X, Y, W, 18.5, f, col, 5, u1);
    const tc = [0.06, 0.72, 0.16][c];
    if (u1 > tc)
      (K.bul('clac !', X + W * tc + 30, [80, 150, 96][c], { f: col, c: c === 1 ? '#14204a' : '#fff' }),
        K.line(
          [
            [X + W * tc, 70],
            [X + W * tc, Y]
          ],
          '#ffffff60',
          2,
          { d: [4, 5] }
        ));
    K.txt(['tout de suite', 'au bout de 10 minutes', 'au démarrage'][c], 200, 22, { s: 20, c: col });
    K.txt(['→ court-circuit', '→ surcharge', '→ appel de courant'][c], 200, 248, { s: 18 });
    if (k === 3) K.perso(318, 150, { s: 0.9, bras: 0.8 });
  }
});

anim({
  id: 'pac',
  m: 'energie',
  t: 'La pompe à chaleur',
  s: 'Payer 1, recevoir 3.',
  h: "Comment une pompe à chaleur « multiplie » l'énergie",
  p: { e: 0 },
  et: [
    {
      x: 'Un radiateur électrique transforme 1 kilowattheure de courant en 1 kilowattheure de chaleur. Impossible de faire mieux comme cela.',
      p: { e: 0 }
    },
    {
      x: 'Une pompe à chaleur ne fabrique pas la chaleur : elle la *déplace*, de l’air du dehors vers la maison. Comme un frigo à l’envers.',
      p: { e: 1 }
    },
    {
      x: 'Un fluide s’évapore dehors en prenant de la chaleur, même par temps froid. Le *compresseur* le serre, et il devient brûlant.',
      p: { e: 2 }
    },
    { x: 'Bilan : 1 kilowattheure payé, 2 pris gratuitement dehors, 3 reçus. Le *COP* vaut 3.', p: { e: 3 } },
    {
      x: 'Plus il fait froid dehors, plus c’est difficile, et plus le COP baisse. D’où l’intérêt d’une maison bien isolée.',
      p: { e: 3 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e);
    K.box(186, 74, 160, 142, { f: '#5a3a3a', c: '#ffb48a', r: 6 });
    const x = K.x;
    x.fillStyle = '#c0503a';
    x.beginPath();
    x.moveTo(174, 78);
    x.lineTo(266, 26);
    x.lineTo(358, 78);
    x.fill();
    K.box(0, 214, 360, 70, { f: '#1f4a34', r: 0 });
    K.txt('dehors 5 °C', 72, 40, { s: 14, c: '#a8dcff' });
    K.txt('dedans 20 °C', 266, 62, { s: 13 });
    if (e === 0) {
      for (let i = 0; i < 6; i++) K.box(240 + i * 13, 134, 10, 54, { f: '#fff', r: 3 });
      K.lueur(276, 160, 60, '#ff6a2a', 0.7);
      K.bul('1 kWh', 118, 160);
      K.fl(150, 160, 226, 160, aC.or, 6);
      K.bul('1 kWh de chaleur', 266, 112, { f: '#ff9a6a' });
    } else {
      K.box(20, 118, 78, 72, { f: '#dfe9f5', c: '#aab7d6', r: 8 });
      K.mot(59, 154, K.t * 7, 26, '');
      const P = [
        [98, 132],
        [160, 132],
        [232, 132],
        [232, 180],
        [98, 180],
        [98, 132]
      ];
      K.line(
        [
          [98, 132],
          [232, 132],
          [232, 150]
        ],
        '#ff6a4a',
        7
      );
      K.line(
        [
          [232, 160],
          [232, 180],
          [98, 180]
        ],
        '#5ab8ff',
        7
      );
      K.flow(
        [
          [98, 132],
          [232, 132],
          [232, 156]
        ],
        1.2,
        { c: '#ffd0a0' }
      );
      K.flow(
        [
          [232, 156],
          [232, 180],
          [98, 180]
        ],
        1.2,
        { c: '#d0f0ff' }
      );
      for (let i = 0; i < 6; i++) K.box(236 + i * 13, 134, 10, 50, { f: '#fff', r: 3 });
      K.lueur(270, 158, 66, '#ff6a2a', 0.8);
      if (e >= 1)
        for (let i = 0; i < 4; i++)
          K.fl(
            4 + ((K.t * 16 + i * 4) % 10),
            126 + i * 18,
            16 + ((K.t * 16 + i * 4) % 10),
            126 + i * 18,
            '#8fd4ff',
            3
          );
      if (e >= 2)
        (K.rond(150, 132, 17, { f: aC.or, c: '#fff' }),
          K.txt('C', 150, 132, { s: 16, c: '#14204a' }),
          K.txt('compresseur', 150, 104, { s: 12.5, c: aC.or }),
          K.txt('détente', 158, 198, { s: 12, c: '#a8dcff' }));
      if (e >= 3)
        (K.bul('1 payé', 62, 246),
          K.txt('+', 104, 246, { s: 20 }),
          K.bul('2 gratuits', 158, 246, { f: '#8fd4ff' }),
          K.txt('=', 210, 246, { s: 20 }),
          K.bul('3 reçus', 260, 246, { f: '#ff9a6a' }));
    }
  }
});

anim({
  id: 'cellule',
  m: 'pv',
  t: 'De la lumière au courant',
  s: 'Ce qui se passe dans une cellule.',
  h: "De la lumière à l'électricité",
  p: { s: 1, n: 1 },
  et: [
    {
      x: 'Une cellule, c’est deux couches de silicium collées. L’une a trop de charges, l’autre en manque.',
      p: { s: 0, n: 1 }
    },
    {
      x: 'La lumière arrive et *arrache* des charges. La jonction entre les deux couches les pousse toujours du même côté : c’est un courant *continu*.',
      p: { s: 1, n: 1 }
    },
    {
      x: 'Une seule cellule donne environ *0,6 volt*. On en met des dizaines en série pour faire un panneau de 30 à 40 volts.',
      p: { s: 1, n: 6 }
    },
    {
      x: 'Plus il y a de lumière, plus il y a de *courant*. La tension, elle, apparaît dès le lever du jour.',
      p: { s: 0.4, n: 6 }
    },
    {
      x: 'Donc un panneau éclairé est *toujours sous tension*. Couper le disjoncteur ne l’éteint pas. C’est le grand piège du métier.',
      p: { s: 1, n: 6 }
    }
  ],
  d(K, p, k) {
    K.lueur(56, 40, 90, '#ffd23d', p.s);
    K.rond(56, 40, 24, { f: p.s > 0.1 ? '#ffd23d' : '#5a688f' });
    const n = aClamp((p.n - 1) / 5);
    K.al(1 - n, () => {
      K.box(70, 126, 200, 34, { f: '#2f6fd8', r: 4 });
      K.box(70, 160, 200, 44, { f: '#7a4fc0', r: 4 });
      K.line(
        [
          [70, 160],
          [270, 160]
        ],
        '#fff',
        2,
        { d: [6, 5] }
      );
      K.txt('trop de charges', 170, 143, { s: 12.5 });
      K.txt('manque de charges', 170, 184, { s: 12.5 });
      if (p.s > 0.1)
        for (let i = 0; i < 5; i++) {
          const u = (K.t * 0.7 + i / 5) % 1,
            X = 100 + i * 36;
          K.fl(76 + i * 26 + u * 20, 60 + u * 40, 84 + i * 26 + u * 22, 76 + u * 42, '#ffe27a', 3);
          K.rond(X, 184 - u * 46, 4.5, { f: '#fff27a' });
        }
      K.fil(
        [
          [270, 143],
          [320, 143],
          [320, 158]
        ],
        aC.L
      );
      K.fil(
        [
          [270, 184],
          [320, 184],
          [320, 178]
        ],
        '#8a9ac2'
      );
      K.lampe(320, 164, p.s, 13);
      if (p.s > 0.1)
        K.flow(
          [
            [270, 143],
            [320, 143],
            [320, 184],
            [270, 184]
          ],
          1
        );
      K.txt('0,6 V', 170, 226, { s: 20, c: aC.or });
    });
    K.al(n, () => {
      const x = K.x;
      x.save();
      x.transform(1, 0, -0.28, 1, 62, 0);
      K.box(66, 92, 190, 116, { f: '#c9d4ee', r: 4 });
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 4; j++)
          K.box(71 + i * 30.6, 97 + j * 27, 28, 24.5, {
            f: `rgb(${24 + 40 * p.s},${50 + 60 * p.s},${120 + 70 * p.s})`,
            r: 2
          });
      x.restore();
      K.box(292, 104, 58, 82, { f: '#1c2a56', c: '#c9d4ee' });
      K.txt(p.s > 0.05 ? (p.s > 0.7 ? '36 V' : '33 V') : '0 V', 321, 128, { s: 16, c: aC.or });
      K.txt(fr(rd(10 * p.s, 0)) + ' A', 321, 160, { s: 16, c: '#7cc6ff' });
      if (k === 4)
        (K.bul('sous tension !', 180, 236, { f: aC.ko, c: '#fff', s: 16 }),
          K.mod(320, 224, 0, '', { w: 26, h: 44 }));
    });
  }
});

anim({
  id: 'ombre',
  m: 'pv',
  t: 'L’ombre sur un panneau',
  s: 'Une cheminée, et toute la chaîne ralentit.',
  h: "L'ombre, l'orientation, l'inclinaison",
  p: { o: 0, d: 0 },
  et: [
    {
      x: 'Des panneaux en série, c’est une chaîne : le *même courant* traverse tout le monde, et les tensions s’ajoutent.',
      p: { o: 0 }
    },
    {
      x: 'Une ombre tombe sur un panneau. Il ne peut plus laisser passer autant de courant, et il devient un *bouchon* pour les autres.',
      p: { o: 1, d: 0 }
    },
    {
      x: 'Heureusement, des *diodes* ouvrent un chemin de secours. On perd ce panneau, mais les autres continuent.',
      p: { o: 1, d: 1 }
    },
    {
      x: 'Avec un *micro-onduleur* par panneau, ou un optimiseur, chacun travaille pour soi. L’ombre ne gêne que celui qui est dessous.',
      p: { o: 1, d: 2 }
    }
  ],
  d(K, p) {
    const d = Math.round(p.d),
      o = p.o > 0.5,
      I = !o ? 1 : d === 0 ? 0.25 : 1;
    K.lueur(320, 30, 80, '#ffd23d', 0.9);
    K.rond(320, 30, 19, { f: '#ffd23d' });
    [0, 1, 2, 3].forEach(i => {
      const x = 22 + i * 82,
        sh = i === 1 && o;
      K.box(x, 84, 72, 92, { f: '#c9d4ee', r: 4 });
      for (let a = 0; a < 3; a++)
        for (let b = 0; b < 4; b++)
          K.box(x + 4 + a * 22, 88 + b * 21.6, 20, 19, { f: sh ? '#16224a' : '#3f72cc', r: 2 });
      K.txt(sh ? (d === 2 ? '80 W' : '0 V') : d === 2 ? '400 W' : '40 V', x + 36, 130, {
        s: 14.5,
        b: '#14204a'
      });
      if (d === 2)
        (K.box(x + 20, 184, 32, 18, { f: aC.or, r: 4 }), K.txt('~', x + 36, 192, { s: 17, c: '#14204a' }));
    });
    if (o) {
      K.box(86, 28, 26, 58, { f: '#a8523a', r: 2 });
      K.al(0.45, () => K.box(100, 80, 80, 100, { f: '#000', r: 4 }));
    }
    const y = d === 2 ? 216 : 196,
      P = [
        [8, y],
        [352, y]
      ];
    K.fil(P, aC.L, 6);
    K.flow(P, 1.2 * I);
    if (o && d === 1)
      (K.line(
        [
          [104, 196],
          [104, 222],
          [176, 222],
          [176, 196]
        ],
        aC.ok,
        5
      ),
        K.flow(
          [
            [104, 196],
            [104, 222],
            [176, 222],
            [176, 196]
          ],
          1.2,
          { c: '#c8ffd8' }
        ),
        K.txt('diode', 140, 238, { s: 13, c: aC.ok }));
    K.jauge(
      60,
      262,
      240,
      !o ? 1 : d === 0 ? 0.25 : d === 1 ? 0.75 : 0.8,
      !o ? aC.ok : d === 0 ? aC.ko : aC.or,
      'production'
    );
  }
});

anim({
  id: 'autoconso',
  m: 'pv',
  t: 'Une journée d’autoconsommation',
  s: 'Produire, consommer, revendre.',
  h: 'Autoconsommation et revente',
  p: { h: 6 },
  et: [
    {
      x: 'Au lever du jour, les panneaux démarrent doucement. La maison achète encore au *réseau*.',
      p: { h: 7.5 }
    },
    {
      x: 'À midi, ils produisent plus que la maison ne consomme. Le trop-plein part sur le réseau : c’est le *surplus*, il est revendu.',
      p: { h: 13 }
    },
    {
      x: 'L’astuce : faire tourner le chauffe-eau et le lave-linge *en journée*. Un kilowattheure utilisé sur place rapporte plus qu’un kilowattheure vendu.',
      p: { h: 14 }
    },
    {
      x: 'Le soir, plus de soleil et tout le monde rentre. On achète de nouveau, ou on vide une *batterie*.',
      p: { h: 21 }
    },
    {
      x: 'À toi : déplace l’heure et regarde où va le courant.',
      p: { h: 12 },
      r: {
        k: 'h',
        n: 'Heure',
        a: 5,
        b: 23,
        pas: 0.25,
        u: '',
        f: v => Math.floor(v) + ' h ' + String(Math.round((v % 1) * 60)).padStart(2, '0')
      }
    }
  ],
  d(K, p, k) {
    const h = p.h,
      S0 = v => (v > 6.5 && v < 20 ? 3 * Math.pow(Math.sin(((v - 6.5) / 13.5) * Math.PI), 1.4) : 0),
      C = v =>
        0.45 +
        0.8 * Math.exp(-((v - 7.5) ** 2) / 1.6) +
        1.9 * Math.exp(-((v - 20) ** 2) / 3.4) +
        (k === 2 ? 1.5 * Math.exp(-((v - 14) ** 2) / 4) : 0),
      s = S0(h),
      c = C(h);
    const x = K.x,
      a = ((h - 6.5) / 13.5) * Math.PI;
    if (s > 0)
      (K.lueur(180 - Math.cos(a) * 150, 96 - Math.sin(a) * 70, 50, '#ffd23d', 0.9),
        K.rond(180 - Math.cos(a) * 150, 96 - Math.sin(a) * 70, 13, { f: '#ffd23d' }));
    K.box(142, 84, 76, 56, { f: '#e8c39a', r: 3 });
    x.fillStyle = s > 0 ? '#3f72cc' : '#22315e';
    x.beginPath();
    x.moveTo(130, 86);
    x.lineTo(180, 48);
    x.lineTo(230, 86);
    x.fill();
    K.txt(fr(rd(c, 1)) + ' kW', 180, 112, { s: 15, c: '#14204a' });
    K.txt('réseau', 318, 84, { s: 13 });
    K.line(
      [
        [318, 96],
        [306, 140]
      ],
      '#8a9ac2',
      4
    );
    K.line(
      [
        [318, 96],
        [330, 140]
      ],
      '#8a9ac2',
      4
    );
    K.line(
      [
        [304, 106],
        [332, 106]
      ],
      '#8a9ac2',
      4
    );
    const net = s - c,
      P = [
        [218, 122],
        [300, 122]
      ];
    K.fil(P, aC.L, 6);
    K.flow(P, Math.sign(net) * Math.min(2.4, 0.5 + Math.abs(net)), { c: net > 0 ? '#a8ffc0' : '#ffb0a3' });
    K.bul((net > 0 ? 'vend ' : 'achète ') + fr(rd(Math.abs(net), 1)) + ' kW', 262, 152, {
      f: net > 0 ? aC.ok : aC.ko,
      c: net > 0 ? '#14204a' : '#fff'
    });
    K.bul('produit ' + fr(rd(s, 1)) + ' kW', 70, 122);
    const X = 28,
      Y = 252,
      W = 304,
      u = (h - 5) / 18;
    K.box(X - 6, 174, W + 12, 84, { f: '#0a1230', r: 8 });
    x.fillStyle = '#ffd23d55';
    x.beginPath();
    x.moveTo(X, Y);
    for (let i = 0; i <= 60; i++) x.lineTo(X + (W * i) / 60, Y - S0(5 + (18 * i) / 60) * 23);
    x.lineTo(X + W, Y);
    x.fill();
    K.courbe(X, Y, W, 23, q => S0(5 + 18 * q), aC.or, 3);
    K.courbe(X, Y, W, 23, q => C(5 + 18 * q), '#7cc6ff', 3);
    K.line(
      [
        [X + W * u, 178],
        [X + W * u, Y]
      ],
      '#fff',
      2.5
    );
    K.txt('soleil', 226, 208, { s: 12, c: aC.or, b: '#0a1230' });
    K.txt('maison', 306, 186, { s: 12, c: '#7cc6ff', b: '#0a1230' });
    K.txt(Math.floor(h) + ' h', X + W * u, 268, { s: 13 });
  }
});

anim({
  id: 'borne',
  m: 'irve',
  t: 'La borne et la voiture discutent',
  s: 'Pourquoi rien ne sort tant que tout n’est pas prêt.',
  h: 'Le dialogue borne ↔ véhicule (mode 3)',
  p: { e: 0 },
  et: [
    {
      x: 'Rien n’est branché. La borne envoie 12 volts sur un petit fil de dialogue. Les gros fils, eux, sont *coupés*.',
      p: { e: 0 }
    },
    {
      x: 'On branche la voiture. La tension du dialogue tombe à *9 volts* : la borne sait qu’une voiture est là.',
      p: { e: 1 }
    },
    {
      x: 'La borne annonce le courant disponible : « 32 ampères au maximum ». La voiture ne prendra *jamais plus*.',
      p: { e: 2 }
    },
    {
      x: 'La voiture verrouille la prise et répond « prête » : la tension passe à *6 volts*. Alors seulement, le contacteur ferme et la charge démarre.',
      p: { e: 3 }
    },
    {
      x: 'On arrache le câble ? Le dialogue s’arrête et tout se coupe *aussitôt*. On ne touche jamais une broche sous tension.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      on = e === 3,
      br = e >= 1 && e <= 3;
    K.box(0, 214, 360, 70, { f: '#2a3350', r: 0 });
    K.box(20, 70, 66, 146, { f: '#eef2fb', c: '#aab7d6', r: 12 });
    K.box(30, 82, 46, 34, { f: '#101a3a', r: 6 });
    K.txt(['12 V', '9 V', '9 V', '6 V', '12 V'][e], 53, 100, { s: 15, c: aC.or });
    K.rond(53, 134, 7, { f: ['#6fe39a', '#4fb0ff', '#4fb0ff', '#4fb0ff', '#6fe39a'][e] });
    K.lueur(53, 134, 26, '#4fb0ff', on ? 0.6 + 0.4 * Math.sin(K.t * 4) : 0.2);
    K.inter(53, 172, on ? 0 : 1, aC.L, { l: 32 });
    const x = K.x;
    x.fillStyle = '#e0382f';
    x.beginPath();
    x.moveTo(196, 204);
    x.lineTo(196, 172);
    x.quadraticCurveTo(204, 156, 232, 154);
    x.lineTo(254, 126);
    x.quadraticCurveTo(262, 118, 282, 118);
    x.lineTo(312, 118);
    x.quadraticCurveTo(326, 120, 336, 152);
    x.quadraticCurveTo(352, 158, 352, 176);
    x.lineTo(352, 204);
    x.fill();
    x.fillStyle = '#a8dcff';
    x.beginPath();
    x.moveTo(248, 152);
    x.lineTo(264, 130);
    x.lineTo(306, 130);
    x.lineTo(320, 152);
    x.fill();
    [230, 318].forEach(q => (K.rond(q, 206, 17, { f: '#14182a' }), K.rond(q, 206, 7, { f: '#aab7d6' })));
    const C = br
      ? [
          [86, 176],
          [130, 224],
          [168, 218],
          [198, 180]
        ]
      : [
          [86, 176],
          [112, 226],
          [146, 232],
          [168, 212]
        ];
    K.line(C, '#14182a', 13);
    K.line(C, on ? aC.L : '#39435f', 7);
    K.box(C[3][0] - 8, C[3][1] - 11, 20, 22, { f: '#20304f', c: '#c9d4ee', r: 5 });
    if (on) K.flow(C, 1.8);
    K.box(268, 164, 62, 20, { f: '#14182a', r: 5 });
    K.box(271, 167, 56 * (on ? 0.35 + 0.6 * ((K.t * 0.12) % 1) : 0.3), 14, { f: aC.ok, r: 3 });
    if (e === 1) K.bul('Tiens, une voiture.', 104, 44, { f: '#fff' });
    if (e === 2) K.bul('32 A au maximum !', 104, 44, { f: '#fff' });
    if (e === 3) (K.bul('Prête !', 288, 96, { f: '#fff' }), K.bul('Contacteur fermé', 104, 44, { f: aC.ok }));
    if (e === 4)
      (K.arc(180, 200, 194, 186, '#8a9ac2', 0.01),
        K.bul('Plus de dialogue : coupé.', 118, 44, { f: aC.ko, c: '#fff' }));
    if (e === 0) K.bul('Il y a quelqu’un ?', 104, 44, { f: '#fff' });
  }
});

anim({
  id: 'dommage',
  m: 'pse',
  t: 'Comment arrive un accident',
  s: 'La chaîne à couper, et par où.',
  h: "Le schéma de l'apparition du dommage, sur un exemple",
  p: { e: 0 },
  et: [
    {
      x: 'Un *danger* : un câble dénudé. Une *personne* qui passe. Tant qu’ils ne se rencontrent pas, il n’y a pas d’accident.',
      p: { e: 0 }
    },
    {
      x: 'La personne entre dans la zone : c’est la *situation dangereuse*. Rien n’est encore arrivé, mais tout est prêt.',
      p: { e: 1 }
    },
    { x: 'Un *événement déclencheur* : elle trébuche, elle pose la main. Il suffit d’un rien.', p: { e: 2 } },
    { x: 'Le *dommage* : électrisation, brûlure, chute.', p: { e: 3 } },
    {
      x: 'Pour agir, on coupe la chaîne *le plus tôt possible* : supprimer le danger d’abord, protéger tout le monde ensuite, l’équipement individuel en dernier.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = Math.round(p.e),
      N = ['danger', 'situation', 'déclencheur', 'dommage'];
    N.forEach((s, i) => {
      const x = 48 + i * 88,
        on = e === 4 ? false : i <= e;
      K.box(x - 39, 18, 78, 34, {
        f: on ? ['#ffb52e', '#ff9a3a', '#ff7a3a', '#ff4a3a'][i] : '#2a3869',
        r: 10
      });
      K.txt(s, x, 35.5, { s: 12.5, c: on ? '#14204a' : '#aebbe6' });
      if (i < 3) K.fl(x + 40, 35, x + 50, 35, '#fff', 3);
    });
    if (e === 4) (K.non(92, 35, 1.1), K.bul('on coupe ici', 92, 72, { f: aC.ok }));
    K.box(0, 226, 360, 60, { f: '#3a3f55', r: 0 });
    if (e !== 4) {
      K.line(
        [
          [300, 226],
          [300, 170],
          [262, 170]
        ],
        aC.L,
        8
      );
      K.line(
        [
          [262, 170],
          [250, 176]
        ],
        '#f0a860',
        5
      );
      K.lueur(250, 176, 40, '#ffe14a', 0.7);
      K.arc(250, 176, 240, 196, '#fff6b0', 2.5);
    } else {
      K.box(270, 130, 60, 96, { f: '#dfe4ee', c: '#aab7d6' });
      K.txt('réparé', 300, 178, { s: 13, c: '#14204a' });
      K.oui(300, 152);
    }
    const X = [70, 176, 206, 206, 150][e];
    K.px = K.px == null ? X : K.px + (X - K.px) * Math.min(1, K.dt * 4);
    const q = K.dt ? K.px : X;
    if (e === 3) K.perso(196, 226, { s: 1.4, ko: 0.9 });
    else K.perso(q, 226, { s: 1.4, peur: e === 2 ? 1 : 0, va: e === 2 ? [250, 178] : null, bras: 0.4 });
    if (e === 1)
      K.al(0.3 + 0.2 * Math.sin(K.t * 5), () => K.box(150, 110, 170, 116, { f: '#ff4a3a', r: 14 }));
  }
});

anim({
  id: 'pythagore',
  m: 'maths',
  t: 'Pythagore au chantier',
  s: 'Vérifier un angle droit avec un mètre.',
  h: 'Pythagore et Thalès sur le chantier',
  p: { a: 0, q: 0 },
  et: [
    {
      x: 'Comment savoir si un mur est bien d’équerre ? Avec un mètre et un triangle : *3, 4, 5*.',
      p: { a: 0, q: 0 }
    },
    {
      x: 'On trace 3 mètres d’un côté, 4 de l’autre. Si la diagonale fait exactement *5 mètres*, l’angle est droit.',
      p: { a: 0, q: 0 }
    },
    {
      x: 'Pourquoi ? Construis un carré sur chaque côté. Les deux petits, 9 et 16, remplissent *exactement* le grand : 25.',
      p: { a: 0, q: 1 }
    },
    {
      x: 'Même calcul pour une gaine en diagonale : on met les deux côtés au carré, on additionne, on prend la *racine*.',
      p: { a: 0, q: 1 }
    },
    {
      x: 'Si l’angle n’est pas droit, la diagonale change : plus courte, l’angle est fermé ; plus longue, il est ouvert.',
      p: { a: 1, q: 0 }
    }
  ],
  d(K, p) {
    const u = 23 + (1 - p.q) * 15,
      O = [150 - p.q * 18, 170 + (1 - p.q) * 30],
      th = p.a * 0.28 * Math.sin(K.t * 1.6),
      A = [O[0] + 4 * u, O[1]],
      B = [O[0] - 3 * u * Math.sin(th), O[1] - 3 * u * Math.cos(th)],
      d = Math.hypot(A[0] - B[0], A[1] - B[1]) / u,
      x = K.x;
    K.al(p.q, () => {
      const c = (P, f, s) => {
        x.fillStyle = f;
        x.beginPath();
        P.forEach(q => x.lineTo(...q));
        x.fill();
        const m = P.reduce((a, q) => [a[0] + q[0] / 4, a[1] + q[1] / 4], [0, 0]);
        K.txt(s, m[0], m[1], { s: 21 });
      };
      c([O, A, [A[0], A[1] + 4 * u], [O[0], O[1] + 4 * u]], '#2f7dffb0', '16');
      c([O, B, [B[0] - 3 * u, B[1]], [O[0] - 3 * u, O[1]]], '#2fae63b0', '9');
      const n = [A[1] - B[1], B[0] - A[0]].map(v => v);
      c([B, A, [A[0] + n[0], A[1] + n[1]], [B[0] + n[0], B[1] + n[1]]], '#ff9a1fb0', '25');
    });
    x.fillStyle = '#ffffff20';
    x.beginPath();
    [O, A, B].forEach(q => x.lineTo(...q));
    x.fill();
    K.line([O, A], '#7cc6ff', 7);
    K.line([O, B], '#8dffae', 7);
    K.line([A, B], aC.or, 7);
    if (p.a < 0.4)
      K.line(
        [
          [O[0] + 14, O[1]],
          [O[0] + 14, O[1] - 14],
          [O[0], O[1] - 14]
        ],
        '#fff',
        3
      );
    if (p.q < 0.5) {
      K.txt('4 m', (O[0] + A[0]) / 2, O[1] + 20, { s: 18, c: '#7cc6ff' });
      K.txt('3 m', (O[0] + B[0]) / 2 - 26, (O[1] + B[1]) / 2, { s: 18, c: '#8dffae' });
      K.txt(fr(rd(d, 2)) + ' m', (A[0] + B[0]) / 2 + 34, (A[1] + B[1]) / 2 - 16, { s: 20, c: aC.or });
      if (p.a > 0.5) K.bul(d < 4.97 ? 'angle fermé' : d > 5.03 ? 'angle ouvert' : 'droit', 90, 40);
    }
  }
});

anim({
  id: 'pourcent',
  m: 'maths',
  t: 'Les pourcentages sans se tromper',
  s: 'TVA, remise, chute de tension : le même geste.',
  h: 'Les pourcentages',
  p: { t: 20, r: 0 },
  et: [
    {
      x: 'Un pourcentage, c’est une part *sur cent*. 20 %, c’est 20 petits carrés sur 100.',
      p: { t: 20, r: 0 }
    },
    {
      x: 'Ajouter 20 % : j’ai déjà mes 100, j’en ajoute 20. J’arrive à 120 sur 100. Je multiplie par *1,20*.',
      p: { t: 20, r: 1 }
    },
    {
      x: 'Un devis de 500 euros hors taxes devient 500 × 1,20 = *600 euros*, toutes taxes comprises.',
      p: { t: 20, r: 1 }
    },
    {
      x: 'Le piège : pour revenir en arrière, on ne retire pas 20 %. On *divise* par 1,20. 600 moins 20 %, cela ferait 480.',
      p: { t: 20, r: 2 }
    },
    {
      x: 'À toi : change le pourcentage.',
      p: { t: 10, r: 1 },
      r: { k: 't', n: 'Pourcentage', a: 0, b: 50, u: '%' }
    }
  ],
  d(K, p, k) {
    const t = Math.round(p.t),
      r = Math.round(p.r);
    for (let i = 0; i < 100; i++) {
      const on = r ? false : i >= 100 - t;
      K.box(24 + (i % 10) * 15, 40 + Math.floor(i / 10) * 15, 13, 13, { f: on ? aC.or : '#4a6fd0', r: 3 });
    }
    if (r)
      for (let i = 0; i < t; i++)
        K.box(182 + (i % 5) * 15, 175 - Math.floor(i / 5) * 15, 13, 13, { f: aC.or, r: 3 });
    K.txt('100', 98, 208, { s: 17, c: '#9ab4ff' });
    if (r) K.txt('+ ' + t, 218, 208, { s: 17, c: aC.or });
    else K.txt(t + ' %', 240, 116, { s: 40, c: aC.or });
    if (r === 1) {
      K.txt('× ' + (1 + t / 100).toFixed(2).replace('.', ','), 300, 100, { s: 26, c: aC.ok });
      K.txt(
        k === 1 ? '100 + ' + t + ' = ' + (100 + t) : `500 € → ${fr(rd(500 * (1 + t / 100), 2))} €`,
        180,
        246,
        { s: 22 }
      );
    }
    if (r === 2) {
      K.txt('÷ 1,20', 300, 100, { s: 26, c: aC.ok });
      K.txt('600 ÷ 1,20 = 500 €', 180, 240, { s: 20, c: aC.ok });
      K.txt('600 − 20 % = 480 €', 180, 264, { s: 16, c: aC.ko });
      K.oui(316, 240, 0.8);
      K.non(316, 264, 0.7);
    }
  }
});

anim({
  id: 'frise',
  m: 'general',
  t: 'Placer un événement dans le temps',
  s: 'Une frise, et tout devient clair.',
  h: "Repères d'histoire (à connaître)",
  p: { e: 0 },
  et: [
    {
      x: 'Pour retenir des dates, on les pose sur une *frise*. Chacune prend sa place à côté des autres.',
      p: { e: 0 }
    },
    {
      x: '1789 : la Révolution. Le peuple devient citoyen, et la Déclaration des droits de l’homme est votée.',
      p: { e: 1 }
    },
    {
      x: 'Vers 1880, sous la Troisième République : l’école devient gratuite, laïque et obligatoire. L’électricité commence à éclairer les villes.',
      p: { e: 2 }
    },
    {
      x: '1914 à 1918, puis 1939 à 1945 : les deux guerres mondiales. Entre les deux, il n’y a que vingt et un ans.',
      p: { e: 3 }
    },
    {
      x: '1958 : la Cinquième République, celle d’aujourd’hui. À l’examen, cite *une date, un fait, une conséquence*.',
      p: { e: 4 }
    }
  ],
  d(K, p) {
    const e = p.e,
      X = a => 24 + ((a - 1770) / 260) * 316,
      y = 150;
    K.box(14, y - 9, 332, 18, { f: '#4a62b4', r: 9 });
    [1800, 1850, 1900, 1950, 2000].forEach(
      a => (
        K.line(
          [
            [X(a), y - 9],
            [X(a), y + 9]
          ],
          '#ffffff70',
          2
        ),
        K.txt(String(a), X(a), y + 24, { s: 11, c: '#aebbe6' })
      )
    );
    const pt = (i, a, s, h, c, w = 0) =>
      K.al(aClamp(e - i + 1), () => {
        const act = Math.round(e) === i;
        if (w) K.box(X(a), y - 9, X(a + w) - X(a), 18, { f: c, r: 4 });
        else K.rond(X(a), y, 10, { f: c, c: '#fff' });
        K.line(
          [
            [X(a + w / 2), y + (h < 0 ? -12 : 12)],
            [X(a + w / 2), y + h + (h < 0 ? 14 : -14)]
          ],
          c,
          2.5
        );
        K.bul(s, Math.max(62, Math.min(298, X(a + w / 2))), y + h, {
          f: act ? c : '#c9d4ee',
          s: act ? 14 : 12
        });
      });
    pt(1, 1789, '1789 Révolution', -60, '#ff8a5a');
    pt(2, 1881, 'École de Jules Ferry', 62, '#ffd23d');
    pt(3, 1914, '14-18', -36, '#ff5a4a', 4);
    pt(3, 1939, '39-45', -78, '#ff5a4a', 6);
    pt(4, 1958, '1958 Ve République', 92, '#6fe39a');
    K.al(aClamp(1 - e), () => K.txt('hier  →  aujourd’hui', 180, 90, { s: 22, c: aC.or }));
  }
});
