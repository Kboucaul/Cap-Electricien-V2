/**
 * Survolté, deux boss de plus par thème du programme
 *
 * Mêmes règles que 46c_survolte_boss.js. th : étape du programme (STAGES) dont viennent ses questions ·
 * px, py : épaules · jets : ce qu'il préfère lancer (genres de JETS, 46b_survolte_jeu.js).
 */
RUN_BOSS.forEach((b, i) => (b.th = i));
(() => {
  const X = [Math.PI / 2, 0, 0],
    Z = [0, 0, Math.PI / 2],
    rond = (n, r, f, d = 0) => {
      for (let i = 0; i < n; i++)
        f(Math.cos((i / n) * 6.283 + d) * r, Math.sin((i / n) * 6.283 + d) * r, (i / n) * 6.283 + d, i);
    },
    bras = (K, q, c, r, P, bout) => runCable(K, q, c, P, r, bout),
    ARC = [
      [0, 0, 0],
      [0.75, 0.55, 0.2],
      [1.35, 0.35, 0.5],
      [1.65, -0.35, 0.8]
    ],
    LEVE = [
      [0, 0, 0],
      [0.75, 0.2, 0.2],
      [1.3, 0.75, 0.5],
      [1.45, 1.45, 0.7]
    ];
  RUN_BOSS.push(
    // ---------------------------------------------------------------- les bases
    {
      n: 'Dame Résistance',
      s: 'Plus tu pousses, plus elle chauffe.',
      th: 0,
      c: '#ff7a5a',
      px: 1.9,
      jets: ['bobinage', 'roule'],
      dit: ['Tu ne passeras pas… ou très peu.', 'R égale U sur I, mon chou.', 'Ça chauffe entre nous !'],
      aie: ['Mes anneaux !', 'Je rougis !', 'Quelle puissance dissipée !'],
      fin: 'Zéro ohm… je laisse… passer…',
      corps(K) {
        K.cyl(1.05, 3, '#e8c48f', 0, 0.1, 0, { r: Z, n: 26 });
        [-1.5, 1.5].forEach(x => K.sph(1.22, '#e8c48f', x, 0.1, 0, { s: [0.62, 1, 1], n: 24, m: 14 }));
        [
          ['#8a4f2a', -0.95],
          ['#15161c', -0.45],
          ['#e0382f', 0.45],
          ['#e9c15a', 1]
        ].forEach(([c, x]) => K.cyl(1.075, 0.26, c, x, 0.1, 0, { r: Z, n: 26 }));
        [-1, 1].forEach(q => K.cyl(0.1, 0.9, '#c9d4ee', q * 2.5, 0.1, 0, { r: Z }));
        runFace(K, 0.42, 0.98, { m: 1.15, p: '#ff5a2a', s: '#5d2a12' });
        [-0.95, 0, 0.95].forEach((x, i) =>
          K.cyl(0.26, 0.6, i % 2 ? '#ffb347' : '#ff7a2a', x, 1.42, 0, { r2: 0.01, l: 1 })
        );
      },
      bras(K, q) {
        bras(K, q, '#c9d4ee', 0.11, ARC, (x, y, z) => {
          K.tor(0.34, 0.06, '#ff7a2a', x, y - 0.3, z, { l: 1 });
          K.tor(0.2, 0.05, '#ffcf6a', x, y - 0.3, z, { l: 1 });
        });
      }
    },
    {
      n: 'Le Transfo Grognon',
      s: 'Il bourdonne à 50 hertz et ne supporte pas le continu.',
      th: 0,
      c: '#6fd3c0',
      px: 1.7,
      jets: ['bobinage', 'disj'],
      dit: ['Hmmmmmm… Hmmmmmm…', 'Je t’abaisse quand je veux !', 'Du continu ? Jamais avec moi !'],
      aie: ['Mon secondaire !', 'Mes spires !', 'Hmmm… aïe !'],
      fin: 'Rapport de… transformation… nul…',
      corps(K) {
        K.box(3.5, 0.62, 1.1, '#5d6880', 0, 1.62, 0);
        K.box(3.5, 0.62, 1.1, '#5d6880', 0, -1.35, 0);
        [-1.42, 1.42].forEach(x => K.box(0.66, 2.6, 1.1, '#5d6880', x, 0.1, 0));
        for (let i = 0; i < 5; i++)
          [1.92, -1.66].forEach(y =>
            K.box(3.52, 0.03, 1.12, '#39435f', 0, y - i * 0.14 + (y > 0 ? 0 : 0.56), 0)
          );
        for (let i = 0; i < 7; i++) {
          K.tor(0.62, 0.115, '#d98a3a', -1.42, -0.72 + i * 0.27, 0, { r: X, n: 22 });
          if (i < 5) K.tor(0.66, 0.16, '#e0a35a', 1.42, -0.66 + i * 0.37, 0, { r: X, n: 22 });
        }
        K.box(1.9, 2.2, 0.7, '#2f8a7c', 0, 0.12, 0.1);
        runFace(K, 0.52, 0.52, { m: 1.2, e: 0.46, r: 0.33, p: '#1f9a86' });
      },
      bras(K, q) {
        bras(K, q, q > 0 ? '#15161c' : '#2f8fdc', 0.13, LEVE, (x, y, z) => {
          K.sph(0.3, '#ffcf8a', x, y + 0.1, z);
          K.bolt(0.8, '#ffe14a', x, y + 0.75, z, { l: 1 });
        });
      }
    },
    // ---------------------------------------------------------------- sécurité et protections
    {
      n: 'Fusible Furax',
      s: 'Il ne sert qu’une fois. Ça le met en rage.',
      th: 1,
      c: '#ffb13a',
      jets: ['disj', 'roule'],
      dit: ['Je fonds sur toi !', 'aM, gG… et toi, tu es quoi ?', 'On ne me réarme pas, moi !'],
      aie: ['Mon fil !', 'Mon sable !', 'Je vais fondre !'],
      fin: 'Fondu… à remplacer… à l’identique…',
      corps(K) {
        K.cyl(1.15, 2.4, '#f6efe0', 0, 0, 0, { n: 28 });
        [-1, 1].forEach(q => {
          K.cyl(1.22, 0.72, '#b9c3d8', 0, q * 1.5, 0, { n: 28 });
          K.cyl(1.24, 0.1, '#8d97a8', 0, q * 1.2, 0, { n: 28 });
          K.cyl(0.95, 0.12, '#dfe6f5', 0, q * 1.9, 0, { n: 28 });
        });
        rond(7, 0.62, (x, z, a, i) =>
          K.cyl(0.26, 0.85 + (i % 3) * 0.35, i % 2 ? '#ff8a1f' : '#ffd23d', x, 2.35, z, {
            r2: 0.01,
            l: 1,
            n: 8
          })
        );
        K.box(1.5, 0.3, 0.06, '#e0382f', 0, -0.98, 1.14);
        runFace(K, 0.42, 1.06, { m: 1.25, p: '#ff8a1f' });
      },
      bras(K, q) {
        bras(K, q, '#8d97a8', 0.14, ARC, (x, y, z) => {
          K.cyl(0.26, 0.8, '#f6efe0', x, y - 0.35, z);
          K.cyl(0.28, 0.2, '#b9c3d8', x, y - 0.7, z);
          K.cyl(0.28, 0.2, '#b9c3d8', x, y, z);
        });
      }
    },
    {
      n: 'Docteur Arc',
      s: 'Plusieurs milliers de degrés, et aucune délicatesse.',
      th: 1,
      c: '#9fd0ff',
      px: 1.5,
      jets: ['disj', 'cable'],
      dit: ['Tu as mis ton écran facial ?', 'Approche, n’aie pas peur…', 'Une clé qui tombe, et me voilà !'],
      aie: ['Ma chambre de coupure !', 'On m’étouffe !', 'Qui a consigné ?!'],
      fin: 'Consigné… cadenassé… éteint…',
      corps(K) {
        K.box(2.5, 2.9, 0.9, '#39435f', 0, 0, -0.25);
        K.box(2.7, 0.24, 1.1, '#20294d', 0, 1.55, -0.25);
        K.box(2.7, 0.24, 1.1, '#20294d', 0, -1.55, -0.25);
        K.sph(1.02, '#dff1ff', 0, 0.05, 0.2, { l: 1, s: [1, 1, 0.55], n: 22 });
        rond(12, 1.2, (x, y, a, i) =>
          K.bar(
            [x * 0.8, y * 0.8, 0.3],
            [x * (1.1 + (i % 3) * 0.24), y * (1.1 + (i % 3) * 0.24), 0.35],
            0.055,
            i % 2 ? '#8fc6ff' : '#ffffff',
            { l: 1 }
          )
        );
        [-0.55, 0, 0.55].forEach((x, i) =>
          K.box(0.22, 0.7, 0.24, ['#8a4f2a', '#15161c', '#9aa0ad'][i], x, 1.95, -0.2)
        );
        runFace(K, 0.36, 0.72, { m: 1.1, e: 0.42, r: 0.3, p: '#2f6fe0' });
      },
      bras(K, q) {
        for (let i = 0; i < 4; i++)
          K.bar(
            [q * i * 0.45, i % 2 ? 0.45 : 0, i * 0.2],
            [q * (i + 1) * 0.45, i % 2 ? 0 : 0.45, (i + 1) * 0.2],
            0.09,
            i % 2 ? '#8fc6ff' : '#ffffff',
            { l: 1 }
          );
        K.sph(0.3, '#ffffff', q * 1.85, 0.1, 0.85, { l: 1 });
      }
    },
    // ---------------------------------------------------------------- le logement
    {
      n: 'Le Lustrogre',
      s: 'Six ampoules, un seul cerveau. Grillé.',
      th: 2,
      c: '#ffd86a',
      px: 1.1,
      py: 0.6,
      jets: ['domino', 'gaine'],
      dit: ['Je vais t’éblouir !', 'Va-et-vient, va-et-vient…', 'Tu as pensé au DCL ?'],
      aie: ['Mes pampilles !', 'Mon culot !', 'Une ampoule en moins !'],
      fin: 'Extinction… des… feux…',
      corps(K) {
        K.cyl(0.07, 1.4, '#e9c15a', 0, 2.3, 0);
        K.cyl(0.55, 0.24, '#e9c15a', 0, 1.7, 0, { r2: 0.3, n: 22 });
        K.sph(1.05, '#c98f12', 0, 0.35, 0, { n: 24, m: 16 });
        K.tor(1.06, 0.1, '#ffe9a8', 0, 0.35, 0, { r: X, n: 30 });
        rond(
          6,
          1.95,
          (x, z, a, i) => {
            K.bar([x * 0.45, -0.1, z * 0.45], [x, -0.55, z], 0.08, '#e9c15a');
            K.cyl(0.2, 0.24, '#e9c15a', x, -0.35, z);
            K.sph(0.3, i % 2 ? '#fff3bf' : '#ffe27a', x, 0.02, z, { l: 1, s: [1, 1.25, 1] });
          },
          0.52
        );
        rond(9, 0.8, (x, z) =>
          K.cyl(0.11, 0.4, '#bfe8ff', x, -0.95, z, { r2: 0.01, r: [Math.PI, 0, 0], n: 5, l: 1 })
        );
        K.cyl(0.2, 0.7, '#bfe8ff', 0, -1.35, 0, { r2: 0.01, r: [Math.PI, 0, 0], n: 6, l: 1 });
        runFace(K, 0.62, 0.98, { m: 1.05, e: 0.42, r: 0.3, p: '#c96a12' });
      },
      bras(K, q) {
        bras(K, q, '#e9c15a', 0.1, LEVE, (x, y, z) => {
          K.cyl(0.24, 0.3, '#8d97a8', x, y + 0.1, z);
          K.sph(0.4, '#fff3bf', x, y + 0.55, z, { l: 1 });
        });
      }
    },
    {
      n: 'Ballon Bouillant',
      s: 'Deux cents litres de mauvaise humeur, surtout la nuit.',
      th: 2,
      c: '#ff8fa0',
      jets: ['roule', 'bobinage'],
      dit: [
        'Je ne chauffe qu’en heures creuses !',
        'Contacteur sur Auto, compris ?',
        'Une petite douche… brûlante ?'
      ],
      aie: ['Mon anode !', 'Mon groupe de sécurité !', 'Je goutte, je goutte !'],
      fin: 'Eau… tiède… désolé…',
      corps(K) {
        K.cyl(1.2, 2.5, '#f7f9ff', 0, 0, 0, { n: 28 });
        K.sph(1.2, '#f7f9ff', 0, 1.25, 0, { s: [1, 0.42, 1], n: 28 });
        K.sph(1.2, '#dfe6f5', 0, -1.25, 0, { s: [1, 0.42, 1], n: 28 });
        K.box(0.9, 0.5, 0.2, '#39435f', 0, -1, 1.08);
        K.cyl(0.13, 0.12, '#ff5a4a', 0.22, -1, 1.2, { r: X, l: 1 });
        K.cyl(0.13, 0.7, '#2f8fdc', -0.45, -2, 0);
        K.cyl(0.13, 0.7, '#e0382f', 0.45, -2, 0);
        [-0.6, 0.05, 0.65].forEach((x, i) =>
          [0, 1, 2].forEach(k =>
            K.sph(0.2 + k * 0.07, '#e6f3ff', x + (k % 2) * 0.12, 1.95 + k * 0.32 + (i % 2) * 0.15, 0, {
              l: 1,
              n: 10,
              m: 8
            })
          )
        );
        runFace(K, 0.5, 1.1, { m: 1.3, p: '#ff5a6a' });
      },
      bras(K, q) {
        bras(K, q, q > 0 ? '#e0382f' : '#2f8fdc', 0.17, ARC, (x, y, z) => {
          K.cyl(0.24, 0.5, '#c9d4ee', x, y - 0.25, z);
          K.tor(0.24, 0.06, '#e0382f', x + q * 0.36, y - 0.15, z, { r: [0, Math.PI / 2, 0], n: 14 });
          [0, 1].forEach(i =>
            K.sph(0.13 - i * 0.03, '#8fdcff', x, y - 0.68 - i * 0.28, z, { l: 1, n: 8, m: 6 })
          );
        });
      }
    },
    // ---------------------------------------------------------------- moteurs, industrie, réseaux
    {
      n: 'Contacteur Claqueur',
      s: 'KM1 pour les intimes. Clac. Clac. Clac.',
      th: 3,
      c: '#ff9d5a',
      px: 1.6,
      jets: ['disj', 'domino'],
      dit: ['Clac ! Clac ! Clac !', 'A1, A2, à table !', 'Auto-maintenu, je ne lâche rien !'],
      aie: ['Ma bobine !', 'Mes pôles collent !', 'Qui a ouvert le 21-22 ?'],
      fin: 'Plus de… 24 volts… clac…',
      corps(K) {
        K.box(2.9, 2.9, 1.2, '#39435f', 0, 0, -0.2);
        K.box(2.4, 1.5, 0.5, '#20294d', 0, 0.62, 0.42);
        K.box(3, 0.34, 1.3, '#e9edf5', 0, 1.6, -0.2);
        K.box(3, 0.34, 1.3, '#e9edf5', 0, -1.6, -0.2);
        [1.6, -1.6].forEach(y =>
          [-1.05, -0.35, 0.35, 1.05].forEach(
            x => (
              K.cyl(0.2, 0.12, '#c98f12', x, y, 0.48, { r: X, n: 16 }),
              K.box(0.28, 0.05, 0.05, '#5d3f08', x, y, 0.56)
            )
          )
        );
        K.box(1, 0.4, 0.1, '#ff8a1f', 0, -0.98, 0.45);
        runFace(K, 0.72, 0.72, { m: 1.6, r: 0.34, p: '#ff7a1f' });
      },
      bras(K, q) {
        bras(K, q, ['#15161c', '#e0382f'][(q + 1) / 2], 0.14, ARC, (x, y, z) => {
          K.box(0.9, 0.24, 0.4, '#e9c15a', x, y - 0.12, z);
          K.box(0.9, 0.24, 0.4, '#e9c15a', x, y - 0.66, z);
          [-0.3, 0.3].forEach(
            d => (
              K.sph(0.12, '#ffffff', x + d, y - 0.27, z, { l: 1 }),
              K.sph(0.12, '#ffffff', x + d, y - 0.52, z, { l: 1 })
            )
          );
        });
      }
    },
    {
      n: 'La Baie Barbare',
      s: 'Quarante-huit ports, et pas une seule étiquette.',
      th: 3,
      c: '#5affc0',
      px: 1.55,
      jets: ['cable', 'gaine', 'domino'],
      dit: ['Paire bleue, paire orange… ou l’inverse ?', 'Ping ! Ping ! Ping !', 'Je te brasse !'],
      aie: ['Mes connecteurs !', 'Perte de paquets !', 'T568B, t568B !'],
      fin: 'Lien… rompu…',
      corps(K) {
        K.box(2.8, 3.9, 1.1, '#1a2036', 0, 0.1, -0.2);
        K.box(2.5, 3.6, 0.1, '#0c1020', 0, 0.1, 0.38);
        [1.45, -0.95, -1.38].forEach((y, r) => {
          K.box(2.4, 0.36, 0.16, '#5d6880', 0, y, 0.42);
          for (let i = 0; i < 8; i++) {
            K.box(0.2, 0.18, 0.06, '#0c1020', -1.02 + i * 0.29, y - 0.03, 0.51);
            K.box(
              0.06,
              0.04,
              0.05,
              (i * 3 + r) % 4 ? '#5affc0' : '#ffb13a',
              -1.02 + i * 0.29,
              y + 0.12,
              0.52,
              { l: 1 }
            );
          }
        });
        runFace(K, 0.62, 0.52, { m: 1.4, p: '#1fb583' });
      },
      bras(K, q) {
        ['#ff8a1f', '#2f8fdc', '#3aa65a'].forEach((c, i) =>
          bras(
            K,
            q,
            c,
            0.09,
            [
              [0, 0.3 - i * 0.35, 0],
              [0.8, 0.8 - i * 0.6, 0.2],
              [1.35, 0.5 - i * 0.65, 0.5],
              [1.65, -0.05 - i * 0.6, 0.8]
            ],
            (x, y, z) => {
              K.box(0.24, 0.36, 0.2, '#d8f4ff', x, y - 0.18, z);
              K.box(0.18, 0.08, 0.06, '#e9c15a', x, y - 0.33, z + 0.1, { l: 1 });
            }
          )
        );
      }
    },
    // ---------------------------------------------------------------- contrôler et dépanner
    {
      n: 'Le Grignoteur',
      s: 'Il adore la gaine PVC. Surtout la tienne.',
      th: 4,
      c: '#e0a0c0',
      px: 1.15,
      jets: ['cable', 'gaine'],
      dit: [
        'Scrunch… scrunch…',
        'Un petit 3G2,5 bien tendre !',
        'Défaut d’isolement, avec les compliments du chef.'
      ],
      aie: ['Hé, mon goûter !', 'Couic !', 'Cinq cents volts dans les moustaches !'],
      fin: 'Même plus… faim…',
      corps(K) {
        K.sph(1.4, '#8a8496', 0, -0.35, 0, { s: [1, 1.05, 0.9], n: 24, m: 16 });
        K.sph(0.95, '#d8cfdd', 0, -0.65, 0.5, { s: [1, 1.05, 0.9], n: 20 });
        K.sph(1.05, '#9a94a6', 0, 0.95, 0.15, { n: 22, m: 14 });
        [-1, 1].forEach(q => {
          K.sph(0.62, '#9a94a6', q * 0.95, 1.8, -0.1, { s: [1, 1, 0.3], n: 20 });
          K.sph(0.42, '#f0b0cc', q * 0.95, 1.8, 0.08, { s: [1, 1, 0.25], n: 18 });
          K.sph(0.24, '#ffffff', q * 0.38, 1.2, 1.02, { l: 1 });
          K.sph(0.12, '#c22c5a', q * 0.34, 1.18, 1.22, { l: 1 });
          K.box(0.6, 0.12, 0.2, '#4b4658', q * 0.4, 1.48, 1.02, { r: [0, 0, q * 0.4] });
          [0, 1, 2].forEach(i =>
            K.bar([q * 0.35, 0.72, 1.25], [q * 1.3, 0.92 - i * 0.24, 1.15], 0.02, '#efeaf5')
          );
          K.box(0.2, 0.42, 0.12, '#ffffff', q * 0.115, 0.32, 1.2, { l: 1 });
        });
        K.sph(0.5, '#b8b0c4', 0, 0.72, 0.98, { s: [1.1, 0.75, 0.8] });
        K.sph(0.16, '#ff7aa8', 0, 0.92, 1.42);
        K.bar([-1.3, 0.12, 1.2], [1.3, 0.12, 1.2], 0.13, '#f1f4fa');
        [-1, 1].forEach(q =>
          ['#8a4f2a', '#2f8fdc', '#58b947'].forEach((c, i) =>
            K.bar([q * 1.3, 0.12, 1.2], [q * 1.62, 0.3 - i * 0.18, 1.25], 0.05, c)
          )
        );
        for (let i = 0; i < 9; i++)
          K.sph(0.14 - i * 0.009, '#f0b0cc', 0.9 + i * 0.2, -1.4 + Math.sin(i * 0.75) * 0.35, -0.6, {
            n: 8,
            m: 6
          });
      },
      bras(K, q) {
        bras(
          K,
          q,
          '#8a8496',
          0.22,
          [
            [0, 0, 0],
            [0.55, -0.1, 0.4],
            [0.75, 0.15, 0.95]
          ],
          (x, y, z) => {
            K.sph(0.28, '#f0b0cc', x, y, z);
            [-0.14, 0, 0.14].forEach(d =>
              K.cyl(0.05, 0.26, '#ffffff', x + d, y + 0.12, z + 0.24, { r2: 0.005, r: [1.2, 0, 0], n: 6 })
            );
          }
        );
      }
    },
    {
      n: 'Multimètre Menteur',
      s: 'Calibre au hasard, piles usées. Vérifie toujours.',
      th: 4,
      c: '#ffe14a',
      px: 1.35,
      jets: ['domino', 'disj'],
      dit: [
        '230 volts… ou zéro. Je ne sais plus.',
        'OL ! OL ! OL !',
        'Tu m’as mis sur ohms ? Sous tension ?!'
      ],
      aie: ['Mon fusible !', 'Hors gamme !', 'Test, mesure, re-test… il connaît !'],
      fin: 'Zéro… virgule… zéro…',
      corps(K) {
        K.box(2.5, 3.8, 0.9, '#ffcf1a', 0, 0.05, 0);
        K.box(2.72, 4, 0.6, '#2a2f42', 0, 0.05, -0.1);
        K.box(2.1, 0.85, 0.1, '#b9d8a0', 0, 1.38, 0.46, { l: 1 });
        K.tor(0.18, 0.05, '#1a2412', -0.35, 1.38, 0.54, { s: [0.8, 1.35, 1], n: 18 });
        K.box(0.09, 0.5, 0.05, '#1a2412', 0.18, 1.38, 0.54);
        K.box(0.3, 0.09, 0.05, '#1a2412', 0.32, 1.17, 0.54);
        K.cyl(0.52, 0.2, '#2a2f42', 0, -1.2, 0.5, { r: X, n: 24 });
        K.box(0.12, 0.8, 0.12, '#ffffff', 0, -1.2, 0.64, { r: [0, 0, -0.6] });
        rond(9, 0.76, (x, y, a, i) =>
          K.sph(0.06, i % 3 ? '#ffffff' : '#e0382f', x, -1.2 + y, 0.47, { n: 8, m: 6 })
        );
        runFace(K, 0.42, 0.46, { m: 1.3, e: 0.5, r: 0.32, p: '#c96a12' });
      },
      bras(K, q) {
        const c = q > 0 ? '#e0382f' : '#15161c';
        bras(K, q, c, 0.1, ARC, (x, y, z) => {
          K.cyl(0.16, 0.9, c, x, y - 0.4, z);
          K.cyl(0.22, 0.1, c, x, y - 0.75, z);
          K.cyl(0.06, 0.5, '#e9edf5', x, y - 1.05, z, { r2: 0.01, r: [Math.PI, 0, 0], l: 1 });
        });
      }
    },
    // ---------------------------------------------------------------- énergies nouvelles
    {
      n: 'La Borne Goulue',
      s: 'Elle avale 32 ampères sans même mâcher.',
      th: 5,
      c: '#6affb0',
      px: 1.25,
      jets: ['gaine', 'cable'],
      dit: [
        'Encore un kilowattheure !',
        'Type 2, ma prise préférée !',
        'Et le différentiel, il est de type B ?'
      ],
      aie: ['Mon câble !', 'Charge interrompue !', 'Le délestage ? Non !'],
      fin: 'Batterie… pleine… burp…',
      corps(K) {
        K.box(2.2, 3.7, 1.1, '#f1f4fa', 0, 0.15, -0.1);
        K.cyl(1.1, 1.1, '#f1f4fa', 0, 2, -0.1, { r: X, n: 26 });
        K.box(2.6, 0.3, 1.5, '#39435f', 0, -1.85, -0.1);
        K.box(1.75, 2.9, 0.08, '#16314a', 0, 0.55, 0.47);
        K.bolt(0.8, '#6affb0', 0, 1.88, 0.5, { l: 1 });
        K.cyl(0.5, 0.2, '#20294d', 0, -1.25, 0.5, { r: X, n: 22 });
        rond(5, 0.24, (x, y) => K.sph(0.07, '#6affb0', x, -1.25 + y, 0.62, { l: 1, n: 8, m: 6 }));
        runFace(K, 0.95, 0.56, { m: 1.4, r: 0.35, p: '#1fa860' });
        for (let i = 0; i < 8; i++)
          K.sph(0.17, '#ff6a8a', Math.sin(i * 0.7) * 0.22, 0.1 - i * 0.13, 0.75 + i * 0.12, { n: 10, m: 8 });
      },
      bras(K, q) {
        bras(K, q, '#20294d', 0.16, ARC, (x, y, z) => {
          K.cyl(0.32, 0.55, '#2a2f42', x, y - 0.3, z, { n: 20 });
          K.cyl(0.26, 0.2, '#6affb0', x, y - 0.62, z, { l: 1, n: 20 });
        });
      }
    },
    {
      n: 'L’Éolienne Folle',
      s: 'Trois pales, zéro frein.',
      th: 5,
      c: '#bfe6ff',
      px: 0.9,
      py: -0.3,
      jets: ['bobinage', 'roule'],
      dit: ['Ça décoiffe, hein ?', 'Vent de force 10 !', 'Je tourne donc je suis !'],
      aie: ['Mes pales !', 'Ma nacelle !', 'Qui a serré le frein ?'],
      fin: 'Plus un… souffle…',
      corps(K) {
        K.cyl(0.42, 3, '#e9edf5', 0, -1.55, -0.9, { r2: 0.62, r: [Math.PI, 0, 0], n: 20 });
        K.box(1.3, 1.2, 2, '#dfe6f5', 0, 0.45, -0.9);
        K.sph(1.12, '#ffffff', 0, 0.45, 0.35, { n: 24, m: 16 });
        K.sph(0.09, '#ff3a2a', 0, 1.15, -1.5, { l: 1 });
        runFace(K, 0.62, 1.2, { m: 1.15, e: 0.44, r: 0.31, p: '#2f8fdc' });
      },
      bras(K, q) {
        bras(K, q, '#c9d4ee', 0.14, ARC, (x, y, z) => {
          [0, 1, 2].forEach(i =>
            K.tor(0.24 + i * 0.13, 0.045, '#d8f4ff', x, y - 0.1 - i * 0.24, z, { r: X, l: 1, n: 20 })
          );
        });
      },
      tour(K) {
        [0, 1, 2].forEach(i => {
          const a = i * 2.094 + 0.5;
          K.box(0.46, 2.3, 0.1, '#ffffff', Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0.1, {
            r: [0.28, 0, a - Math.PI / 2]
          });
          K.box(0.4, 0.4, 0.11, '#e0382f', Math.cos(a) * 2.52, Math.sin(a) * 2.52, 0.1, {
            r: [0.28, 0, a - Math.PI / 2]
          });
        });
      },
      ty: 0.45
    },
    // ---------------------------------------------------------------- matières générales
    {
      n: 'Compas Cinglé',
      s: 'Il tourne en rond, mais très précisément.',
      th: 6,
      c: '#c0a0ff',
      px: 0.75,
      py: 0.9,
      jets: ['roule', 'bobinage'],
      dit: ['Racine de trois, vite !', 'Pythagore, c’est mon cousin.', 'Je vais te faire un angle droit !'],
      aie: ['Ma pointe !', 'Mon hypoténuse !', 'Je perds mon rayon !'],
      fin: 'Le compte… est bon…',
      corps(K) {
        K.cyl(0.3, 0.8, '#c9d4ee', 0, 2.25, 0);
        K.sph(1.02, '#8a5ae0', 0, 1.1, 0, { n: 24, m: 16 });
        K.tor(1.04, 0.09, '#e9c15a', 0, 1.1, 0, { r: X, n: 28 });
        [-1, 1].forEach(q => {
          K.bar([q * 0.45, 0.4, 0], [q * 1.35, -1.55, 0], 0.17, '#c9d4ee');
          K.sph(0.24, '#e9c15a', q * 0.95, -0.7, 0);
        });
        K.cyl(0.11, 0.7, '#8d97a8', -1.5, -1.9, 0, { r2: 0.005, r: [Math.PI, 0, -0.42] });
        K.cyl(0.18, 0.75, '#e0382f', 1.48, -1.85, 0, { r: [0, 0, 0.42] });
        K.cyl(0.17, 0.3, '#20294d', 1.68, -2.28, 0, { r2: 0.01, r: [Math.PI, 0, 0.42] });
        runFace(K, 1.28, 0.9, { m: 1.05, e: 0.42, r: 0.3, p: '#8a35e0' });
      },
      bras(K, q) {
        bras(K, q, '#8a5ae0', 0.13, LEVE, (x, y, z) => {
          if (q > 0) {
            K.bar([x - 0.6, y, z], [x + 0.6, y, z], 0.07, '#ffe14a');
            K.bar([x - 0.6, y, z], [x - 0.6, y + 0.95, z], 0.07, '#ffe14a');
            K.bar([x - 0.6, y + 0.95, z], [x + 0.6, y, z], 0.07, '#ffe14a');
          } else {
            K.tor(0.55, 0.09, '#6fd3ff', x, y + 0.5, z, { a: Math.PI, n: 18 });
            K.bar([x - 0.55, y + 0.5, z], [x + 0.55, y + 0.5, z], 0.08, '#6fd3ff');
          }
        });
      }
    },
    {
      n: 'Capitaine Mousse',
      s: 'Contrôlé une fois par an, énervé tous les jours.',
      th: 6,
      c: '#ff6a6a',
      px: 1.05,
      jets: ['domino', 'disj'],
      dit: ['Sur un feu électrique ? Du CO₂ !', 'Goupille retirée !', 'Protéger, alerter, secourir !'],
      aie: ['Ma goupille !', 'Je perds la pression !', 'Pschhh… aïe !'],
      fin: 'Pschhh… vide…',
      corps(K) {
        K.cyl(1.05, 2.5, '#d8232f', 0, -0.2, 0, { n: 26 });
        K.sph(1.05, '#d8232f', 0, 1.05, 0, { s: [1, 0.72, 1], n: 26 });
        K.cyl(0.35, 0.5, '#20294d', 0, 1.9, 0);
        K.box(1.3, 0.2, 0.3, '#20294d', 0.4, 2.2, 0, { r: [0, 0, 0.16] });
        K.box(1.2, 0.16, 0.3, '#39435f', 0.4, 1.98, 0);
        K.tor(0.18, 0.045, '#ffe14a', -0.42, 2.05, 0.1, { l: 1, n: 16 });
        K.cyl(0.22, 0.12, '#ffffff', 0, 1.85, 0.36, { r: X, n: 18 });
        K.box(0.04, 0.16, 0.04, '#3aa65a', 0.03, 1.9, 0.44, { r: [0, 0, -0.5] });
        K.cyl(1.07, 0.6, '#ffffff', 0, -0.95, 0, { n: 26 });
        K.cyl(1.08, 0.14, '#ffcf1a', 0, -0.95, 0, { n: 26 });
        runFace(K, 0.6, 0.92, { m: 1.1, e: 0.46, r: 0.33, p: '#ffb13a' });
      },
      bras(K, q) {
        bras(K, q, '#20294d', 0.13, ARC, (x, y, z) => {
          K.cyl(0.1, 0.7, '#20294d', x, y - 0.35, z, { r2: 0.36, r: [Math.PI, 0, 0], n: 18 });
          [0, 1, 2, 3].forEach(i =>
            K.sph(0.24 - (i % 2) * 0.05, '#ffffff', x + Math.sin(i * 2) * 0.22, y - 0.95 - i * 0.16, z, {
              l: 1,
              n: 10,
              m: 8
            })
          );
        });
      }
    }
  );
})();
