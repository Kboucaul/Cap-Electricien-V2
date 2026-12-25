/**
 * Labo théorique : moteurs, énergie, client et entreprise (voir tp() dans 70h_labo_theorique.js)
 * Relais thermique de classe 10 : pas de coupure à 1,05 × le réglage, moins de 2 h à 1,2, moins de 4 min à 1,5 (CEI 60947-4-1).
 * Recharge : 6 A au moins pour démarrer (CEI 61851). Module photovoltaïque courant de 400 W : 37,5 V à vide, −0,27 %/°C en tension, −0,34 %/°C en puissance.
 */

// ---------- moteurs ----------
tp('mot1', {
  t: 'Pourquoi 1 440 tours et pas 1 500 ?',
  h: [
    'Un moteur tourne à 1 440 tr/min sous 50 Hz. Son champ tournant, lui, tourne à…',
    '1 500 tr/min',
    '1 440 tr/min',
    '3 000 tr/min'
  ],
  v: {
    p: ['Paires de pôles', '', [1, 2, 3, 4]],
    f: ['Fréquence', 'Hz', [25, 50, 60], 1],
    c: [
      'Charge',
      '',
      [
        [0, 'à vide'],
        [50, 'moitié'],
        [100, 'pleine']
      ]
    ]
  },
  f: s => {
    const n = (60 * s.f) / s.p,
      g = 0.4 + s.c * 0.036;
    return { s: n, n: Math.round(n * (1 - g / 100)), g };
  },
  r: [
    ['s', 'Champ tournant', 'tr/min', 0],
    ['n', 'Rotor', 'tr/min', 0],
    ['g', 'Glissement', '%', 1]
  ],
  g: ['p', 'n', { cat: 1 }],
  sc: (s, r) =>
    `${flC(118, 104, 82, '#7f90c6')}${flC(118, 104, 56, '#0c1430')}${Array.from(
      { length: s.p * 2 },
      (_, i) => {
        const a = (i * Math.PI) / s.p;
        return `${flC(118 + 69 * Math.sin(a), 104 - 69 * Math.cos(a), 12, i % 2 ? '#4aa8ff' : '#ff6b5e')}${tpT(118 + 69 * Math.sin(a), 108 - 69 * Math.cos(a), i % 2 ? 'S' : 'N', 11, '#fff')}`;
      }
    ).join(
      ''
    )}<g class="tp-to" style="--v:${(6000 / r.s).toFixed(2)}s;transform-origin:118px 104px">${flL('M118 56V68', TPC.v, 7)}${flP('M118 48l-7 12h14z', TPC.v)}</g><g class="tp-to" style="--v:${(6000 / r.n).toFixed(2)}s;transform-origin:118px 104px">${flC(118, 104, 36, '#c9d4f5')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => flC(118 + 28 * Math.sin(i * 0.785), 104 - 28 * Math.cos(i * 0.785), 4, '#5b6da8')).join('')}${flL('M118 104V72', '#14204a', 5)}</g>${flC(118, 104, 8, '#14204a')}${tpT(282, 50, tpFr(r.s, 0), 22, TPC.v)}${tpT(282, 68, 'le champ', 12, TPC.d)}${tpT(282, 114, tpFr(r.n, 0), 22)}${tpT(282, 132, 'le rotor', 12, TPC.d)}${tpT(282, 178, `retard ${tpFr(r.g, 1)} %`, 14, s.c ? TPC.v : TPC.g)}`,
  m: [
    [
      'Retrouve le moteur dont la plaque dit 1 440 tr/min.',
      (s, r) => r.n === 1440,
      '50 Hz. Quel champ tourne juste au-dessus de 1 440 ? Et à pleine charge.',
      '2 paires de pôles : champ à 1 500, rotor 4 % derrière. La plaque donne toujours la vitesse à pleine charge.'
    ],
    [
      'Autre plaque : 960 tr/min.',
      (s, r) => r.n === 960 && s.f === 50,
      'Champ à 1 000 tr/min : combien de paires de pôles ?',
      '3 paires. Vitesse lente, plus de pôles, plus de couple pour la même puissance.'
    ],
    [
      'Trouve le réglage le plus rapide possible sous 50 Hz.',
      (s, r) => s.f === 50 && s.p === 1 && s.c === 0,
      'Le moins de pôles possible, et rien à entraîner.',
      '2 988 tr/min. Sans charge, le rotor suit presque le champ. Il ne le rattrape jamais : sans écart, plus de couple.'
    ]
  ],
  l: [
    'Vitesse du champ = 60 × f ÷ p',
    'Le rotor a besoin de tourner un peu moins vite que le champ pour être entraîné. Cet écart s’appelle le glissement ; il grandit avec la charge.',
    'Plaque à 1 440, tachymètre à 1 380 : le moteur est surchargé ou il lui manque de la tension. Mesure le courant, puis cherche ce qui force.'
  ],
  a: () => {
    const p = pick([1, 2, 3, 4]);
    return [
      num(
        `50 Hz, ${p} paire${p > 1 ? 's' : ''} de pôles. Vitesse du champ, en tr/min ?`,
        3000 / p,
        'tr/min',
        0.01,
        `60 × 50 ÷ ${p} = ${tpFr(3000 / p)} tr/min.`
      ),
      num(
        'Champ à 1 500, rotor à 1 425. Glissement, en pour cent ?',
        5,
        '%',
        0.03,
        '(1 500 − 1 425) ÷ 1 500 = 5 %.'
      ),
      q(
        'Plaque : 735 tr/min sous 50 Hz. Combien de paires de pôles ?',
        ['4', '2', '3', '8'],
        'Champ juste au-dessus : 750 tr/min. 3 000 ÷ 750 = 4.'
      )
    ];
  }
});
tp('mot2', {
  t: 'La mémoire d’un contacteur',
  h: [
    'Tu appuies sur Marche puis tu lâches : le moteur continue. Grâce à quoi ?',
    'Un contact du contacteur qui se met en parallèle du bouton',
    'Un ressort dans le bouton',
    'Le disjoncteur'
  ],
  v: {
    e: [
      'Moment',
      '',
      [
        [0, 'au repos'],
        [1, 'Marche appuyé'],
        [2, 'Marche relâché'],
        [3, 'coupure de courant'],
        [4, 'courant revenu'],
        [5, 'Arrêt appuyé'],
        [6, 'Arrêt relâché']
      ]
    ],
    x: [
      'Contact auxiliaire',
      '',
      [
        [1, 'câblé'],
        [0, 'oublié']
      ]
    ]
  },
  f: s => {
    const k = s.e === 1 ? 1 : s.e === 2 ? s.x : 0;
    return { k, l: k ? 'il tourne' : 'il est arrêté' };
  },
  r: [['l', 'Le moteur', '', 0, (s, r) => (r.k ? 'ok' : '')]],
  g: [
    'e',
    'k',
    { n: 'Bobine KM1', max: 1, X: ['repos', 'marche', 'lâché', 'coupé', 'revenu', 'arrêt', 'lâché'] }
  ],
  sc: (s, r) => {
    const x = s.x;
    return tpChrono(
      [
        ['Marche', [0, 1, 0, 0, 0, 0, 0], TPC.g],
        ['Arrêt', [0, 0, 0, 0, 0, 1, 0], TPC.r],
        ['secteur', [1, 1, 1, 0, 1, 1, 1], TPC.N],
        ['KM1', [0, 1, x, 0, 0, 0, 0], TPC.v]
      ],
      s.e
    );
  },
  m: [
    [
      'Le contact auxiliaire est oublié. À quel moment le moteur tourne-t-il ?',
      s => !s.x && s.e === 1,
      'Sans mémoire, il faut garder le doigt.',
      'Seulement pendant l’appui. « Il ne tourne que si je reste appuyé » : la panne se trouve dans cette phrase.'
    ],
    [
      'Câble la mémoire et fais tourner le moteur sans toucher au bouton.',
      s => s.x === 1 && s.e === 2,
      'Contact câblé, bouton relâché.',
      'KM1 se nourrit de son propre contact : c’est l’auto-maintien.'
    ],
    [
      'Mémoire câblée : trouve pourquoi c’est aussi une sécurité.',
      s => s.x === 1 && s.e === 4,
      'Que se passe-t-il quand le courant revient après une coupure ?',
      'Le courant revient, le moteur reste arrêté. Une scie ne redémarre pas toute seule sous les mains de quelqu’un.'
    ]
  ],
  l: [
    'KM1 = Arrêt relâché ET (Marche OU KM1)',
    'Le contacteur se tient lui-même. Tout ce qui coupe sa bobine, même un instant, efface la mémoire.',
    'Contacteur qui retombe quand on lâche : contact 13-14 ou son fil. Contacteur qui ne colle pas du tout : arrêt, thermique ou alimentation de la commande. Deux mesures suffisent.'
  ],
  a: () => [
    q(
      'Le moteur ne s’arrête plus avec le bouton Arrêt. Le plus dangereux à envisager ?',
      [
        'Les contacts du contacteur sont soudés',
        'Le bouton Marche est cassé',
        'Le thermique est trop bas',
        'Le moteur est en étoile'
      ],
      'La bobine est retombée mais les pôles restent collés : on coupe au sectionneur.'
    ),
    q(
      'Où se place le contact NF du relais thermique (95-96) ?',
      [
        'En série dans la commande',
        'En parallèle du bouton Marche',
        'En série dans la puissance',
        'Sur la terre'
      ],
      'Il coupe la bobine. Ce sont les pôles du contacteur qui coupent le moteur.'
    ),
    q(
      'Interrupteur à deux positions fixes au lieu des poussoirs : quel risque ?',
      [
        'Redémarrage tout seul au retour du courant',
        'Le moteur tourne à l’envers',
        'Le thermique ne marche plus',
        'Aucun'
      ],
      'Sans mémoire effaçable, la machine repart dès que le secteur revient.'
    )
  ]
});
tp('mot3', {
  t: 'Étoile ou triangle : regarde la plaque',
  h: ['Plaque « 230/400 V », réseau 400 V entre phases. Quel couplage ?', 'Étoile', 'Triangle', 'Au choix'],
  v: {
    R: ['Réseau entre phases', 'V', [230, 400], 1],
    p: [
      'Plaque du moteur',
      '',
      [
        [230, '230/400 V'],
        [400, '400/690 V']
      ]
    ],
    c: [
      'Couplage',
      '',
      [
        [1, 'triangle'],
        [0, 'étoile']
      ],
      1
    ]
  },
  f: s => {
    const U = s.c ? s.R : s.R / Math.sqrt(3);
    return {
      U,
      k: (U / s.p) * 100,
      z: U / s.p > 1.1 ? 'il grille' : U / s.p < 0.9 ? 'sans force' : 'normal'
    };
  },
  r: [
    ['U', 'Tension par enroulement', 'V', 0],
    ['k', 'De ce qu’il supporte', '%', 0, (s, r) => (r.k > 110 ? 'ko' : r.k < 90 ? '' : 'ok')],
    ['z', 'Le moteur est', '', 0, (s, r) => (r.k > 110 ? 'ko' : r.k < 90 ? '' : 'ok')]
  ],
  g: ['c', 'U', {}],
  sc: (s, r) => {
    const c = r.k > 110 ? TPC.r : r.k < 90 ? '#7f90c6' : TPC.g,
      P = [
        [110, 34],
        [42, 150],
        [178, 150]
      ],
      bob = (a, b) => {
        const dx = (b[0] - a[0]) / 8,
          dy = (b[1] - a[1]) / 8,
          l = Math.hypot(dx, dy),
          nx = (-dy / l) * 8,
          ny = (dx / l) * 8;
        let d = `M${a[0]} ${a[1]}L${a[0] + dx} ${a[1] + dy}`;
        for (let i = 1; i < 7; i++)
          d += `L${(a[0] + dx * (i + 0.5) + nx * (i % 2 ? 1 : -1)).toFixed(1)} ${(a[1] + dy * (i + 0.5) + ny * (i % 2 ? 1 : -1)).toFixed(1)}`;
        return flL(d + `L${b[0]} ${b[1]}`, c, 5);
      },
      O = [110, 111];
    return `${s.c ? bob(P[0], P[1]) + bob(P[1], P[2]) + bob(P[2], P[0]) : bob(P[0], O) + bob(P[1], O) + bob(P[2], O) + flC(O[0], O[1], 7, '#fff')}${P.map((p, i) => flC(p[0], p[1], 9, ['#c98a5e', '#dfe7ff', '#9aa6c4'][i], 'stroke="#fff" stroke-width="2"') + tpT(p[0] + [0, -4, 4][i], p[1] + [-14, 26, 26][i], 'L' + (i + 1), 13)).join('')}${flR(214, 20, 130, 62, 8, '#d9dfe8')}${flT(279, 44, s.p === 230 ? '△ 230 V' : '△ 400 V', 14)}${flT(279, 66, s.p === 230 ? 'Y 400 V' : 'Y 690 V', 14)}${tpT(279, 118, tpFr(r.U, 0) + ' V', 26, c)}${tpT(279, 136, 'sur chaque enroulement', 11, TPC.d)}${tpT(279, 172, r.z, 17, c)}`;
  },
  m: [
    [
      'Réseau 400 V, moteur 400/690 V : trouve le couplage normal.',
      (s, r) => s.R === 400 && s.p === 400 && r.z === 'normal',
      'Un enroulement supporte la plus petite tension de la plaque : 400 V.',
      'Triangle : chaque enroulement reçoit les 400 V pour lesquels il est fait. C’est aussi le seul moteur qui accepte un démarrage étoile-triangle ici.'
    ],
    [
      'Réseau 400 V : trouve le montage qui grille le moteur.',
      (s, r) => s.R === 400 && r.z === 'il grille',
      'Donne trop de tension à un enroulement de 230 V.',
      '400 V sur un enroulement de 230 V : 174 %. Fumée en quelques instants. Trois barrettes mal posées suffisent.'
    ],
    [
      'Le même moteur 230/400 V sur un vieux réseau 230 V entre phases. Bon couplage ?',
      (s, r) => s.R === 230 && s.p === 230 && r.z === 'normal',
      'Chaque enroulement attend toujours 230 V.',
      'Triangle, cette fois. Le moteur n’a pas changé, c’est le réseau : on lit toujours les deux.'
    ]
  ],
  l: [
    'Un enroulement supporte la plus petite tension de la plaque',
    'En triangle, il reçoit la tension entre phases. En étoile, cette tension divisée par 1,732. On choisit le couplage qui donne à l’enroulement sa tension.',
    'Avant de fermer la boîte à bornes : plaque, réseau mesuré, barrettes. Trois barrettes à la verticale : triangle. Deux à l’horizontale : étoile.'
  ],
  a: () => [
    q(
      'Plaque 230/400 V, réseau 400 V, et l’on veut un démarrage étoile-triangle. Possible ?',
      [
        'Non : en triangle il recevrait trop',
        'Oui, toujours',
        'Oui, avec un thermique plus gros',
        'Oui, si le moteur est petit'
      ],
      'L’étoile-triangle demande un moteur prévu pour tourner en triangle sur le réseau : 400/690 V ici.'
    ),
    num(
      'Réseau 400 V, couplage étoile. Tension sur chaque enroulement, en volts ?',
      231,
      'V',
      0.02,
      '400 ÷ 1,732 = 231 V.'
    ),
    q(
      'Un moteur 400/690 V couplé en étoile sur 400 V : que constate-t-on ?',
      [
        'Il manque de force et peut caler en charge',
        'Il grille aussitôt',
        'Il tourne deux fois plus vite',
        'Il tourne à l’envers'
      ],
      'Enroulements à 58 % de leur tension : le couple tombe au tiers.'
    )
  ]
});
tp('mot4', {
  t: 'Une phase manque : qui s’en rend compte ?',
  h: [
    'Un moteur en charge perd une phase. Le courant dans les deux autres…',
    'monte à environ 1,7 fois',
    'ne change pas',
    'baisse d’un tiers'
  ],
  v: {
    c: ['Charge du moteur', '%', [50, 70, 90, 100, 120], 3],
    p: [
      'Alimentation',
      '',
      [
        [3, 'trois phases'],
        [2, 'une phase perdue']
      ]
    ],
    r: [
      'Relais thermique',
      '',
      [
        [1, 'réglé au courant plaque'],
        [1.5, 'réglé trop haut']
      ]
    ]
  },
  f: s => {
    const k = (s.c / 100) * (s.p === 2 ? Math.sqrt(3) : 1),
      x = k / s.r;
    return {
      k: k * 10,
      x,
      b: x < 1.05 ? 0 : x < 1.2 ? 1 : x < 1.5 ? 2 : 3,
      z: x < 1.05 ? 'ne coupe pas' : x < 1.2 ? 'pas garanti' : x < 1.5 ? 'sous 2 h' : 'sous 4 min'
    };
  },
  r: [
    ['k', 'Courant (plaque : 10 A)', 'A', 1, (s, r) => (r.k > 10.6 ? 'ko' : 'ok')],
    ['x', 'Par rapport au réglage', '×', 2],
    ['z', 'Le relais coupe', '', 0, (s, r) => (r.k > 10.6 && r.b < 3 ? 'ko' : r.b === 3 ? 'ok' : '')]
  ],
  g: ['c', 'k', { lim: 10, limT: 'courant plaque' }],
  sc: (s, r) => {
    const e = Math.max(0, (r.k - 9) / 12),
      v = Math.min(1, r.k / 18);
    return `${[0, 1, 2]
      .map(i => {
        const y = 52 + i * 32,
          ko = s.p === 2 && i === 1;
        return ko
          ? `${flL(`M12 ${y}H60M92 ${y}H196`, '#33427a', 7)}${tpT(76, y + 6, '✗', 18, TPC.r)}`
          : tpFil(`M12 ${y}H196`, ['#c98a5e', '#dfe7ff', '#9aa6c4'][i], v, 7);
      })
      .join(
        ''
      )}${flR(112, 34, 42, 104, 7, '#f3f6fc')}${flT(133, 90, s.r === 1 ? '10 A' : '15 A', 12)}${flT(133, 156, '', 10)}${tpT(133, 156, 'thermique', 11, TPC.d)}${flC(248, 84, 54, tpFeu(e))}${flC(248, 84, 54, 'none', 'stroke="#c9d4f5" stroke-width="5"')}${flT(248, 78, 'M', 26, { c: '#fff' })}${flT(248, 98, '3~', 14, { c: '#fff' })}${e > 0.3 ? [0, 1, 2].map(i => flL(`M${224 + i * 24} 24q6 -7 0 -14`, TPC.r, 4)).join('') : ''}${tpT(248, 164, tpFr(r.k, 1) + ' A', 20, r.k > 10.6 ? TPC.r : TPC.g)}${tpT(180, 194, 'coupe : ' + r.z, 14, r.k > 10.6 && r.b < 3 ? TPC.r : TPC.t)}`;
  },
  m: [
    [
      'Pleine charge, une phase perdue. Le relais bien réglé réagit-il ?',
      s => s.c === 100 && s.p === 2 && s.r === 1,
      '100 %, une phase perdue, réglage au courant de la plaque.',
      '17 A pour un réglage de 10 : il coupe en moins de quatre minutes. Il a fait son travail, ne l’accuse pas.'
    ],
    [
      'Quelqu’un a monté le réglage « parce que ça sautait ». Montre que le moteur est condamné.',
      (s, r) => s.r === 1.5 && s.p === 2 && r.k > 14 && r.b < 2,
      'Réglage trop haut, une phase perdue, et une bonne charge.',
      (s, r) =>
        `${tpFr(r.k, 0)} A dans un moteur de 10, et le relais n’est pas obligé de couper. Le bobinage grillera avant.`
    ],
    [
      'Relais bien réglé, une phase perdue : à partir de quelle charge coupe-t-il en moins de 4 minutes ?',
      (s, r, M) => s.p === 2 && s.r === 1 && M.min('c', q => q.b === 3),
      'Réglage normal, phase perdue, baisse la charge.',
      '90 %. À mi-charge, il ne voit presque rien : le moteur ronfle et chauffe. Beaucoup de relais ont une détection de phase pour ça.'
    ]
  ],
  l: [
    'Une phase perdue : courant × 1,73 environ',
    'Pour fournir le même travail avec deux fils, le moteur tire plus. Le relais classe 10 coupe en moins de 4 minutes à 1,5 fois son réglage, en moins de 2 heures à 1,2 fois.',
    'Thermique déclenché : mesure les trois courants avant de réarmer. Égaux et trop forts : ça force. Déséquilibrés : phase ou contact. Et le réglage se lit sur la plaque, il ne se devine pas.'
  ],
  a: () => {
    const I = pick([4, 6, 8]);
    return [
      num(
        `Moteur de ${I} A à pleine charge. Une phase coupée : courant dans les deux autres, en ampères ?`,
        I * 1.732,
        'A',
        0.04,
        `${I} × 1,73 = ${tpFr(I * 1.732, 1)} A.`
      ),
      q(
        'Plaque : 230/400 V, 10,4/6 A, réseau 400 V en étoile. Réglage du thermique ?',
        ['6 A', '10,4 A', '8 A', '12 A'],
        'En étoile sous 400 V, c’est le deuxième courant de la plaque.'
      ),
      q(
        'Un thermique saute deux fois par jour. Le chef dit « monte-le d’un cran ». Tu fais quoi ?',
        [
          'Je mesure les trois courants d’abord',
          'Je monte d’un cran',
          'Je le remplace par un plus gros',
          'Je le court-circuite pour voir'
        ],
        'Le relais est un témoin. On cherche ce qu’il a vu.'
      )
    ];
  }
});
tp('mot5', {
  t: 'Le variateur, et l’argent caché dans une pompe',
  h: [
    'Une pompe tourne à 80 % de sa vitesse grâce à un variateur. Elle consomme environ…',
    'la moitié',
    '80 %',
    'autant qu’avant'
  ],
  v: {
    f: ['Fréquence', 'Hz', [10, 20, 30, 40, 50, 60, 70], 4],
    m: [
      'Machine',
      '',
      [
        [0, 'pompe ou ventilateur'],
        [1, 'convoyeur chargé']
      ]
    ]
  },
  f: s => {
    const k = s.f / 50;
    return { U: Math.min(400, s.f * 8), C: s.f <= 50 ? 100 : 100 / k, P: 100 * (s.m ? k : k ** 3) };
  },
  r: [
    ['U', 'Tension fournie', 'V', 0],
    ['C', 'Couple disponible', '%', 0, (s, r) => (r.C < 100 ? 'ko' : 'ok')],
    ['P', 'Puissance demandée', '%', 0, (s, r) => (r.P > 101 ? 'ko' : r.P < 60 ? 'ok' : '')]
  ],
  g: ['f', 'P', { lim: 100, limT: 'pleine puissance' }],
  sc: (s, r) => {
    const n = s.f / 14;
    return `${flR(14, 40, 66, 104, 8, '#24315f', 'stroke="#5b6da8" stroke-width="2"')}${flR(22, 50, 50, 26, 4, '#cfe8d2')}${flT(47, 68, s.f + ' Hz', 13)}${tpT(47, 128, 'variateur', 11, TPC.d)}${tpOnde(88, 92, 96, (34 * r.U) / 400, x => Math.sin(x * 6.283 * n), '#c98a5e', 2.5, 160)}${tpOnde(88, 92, 96, (34 * r.U) / 400, x => Math.sin(x * 6.283 * n + 2.09), '#dfe7ff', 2.5, 160)}${tpOnde(88, 92, 96, (34 * r.U) / 400, x => Math.sin(x * 6.283 * n + 4.19), '#7f90c6', 2.5, 160)}${flC(224, 92, 32, '#c9d4f5')}<g class="tp-to" style="--v:${(60 / s.f).toFixed(2)}s;transform-origin:224px 92px">${s.m ? flL('M224 92V66', '#14204a', 6) : [0, 1, 2].map(i => `<path d="M224 92q-12 -14 0 -27q12 13 0 27" fill="#4aa8ff" transform="rotate(${i * 120} 224 92)"/>`).join('')}</g>${flC(224, 92, 6, '#14204a')}${tpBarre(268, 60, 78, Math.min(r.P, 160), 160, { t: 'puissance', v: '', c: r.P > 101 ? TPC.r : r.P < 60 ? TPC.g : TPC.v })}${tpT(306, 98, tpFr(r.P, 0) + ' %', 18)}${tpBarre(268, 132, 78, r.C, 100, { t: 'couple', v: '', c: r.C < 100 ? TPC.r : TPC.g })}${tpT(306, 170, tpFr(r.C, 0) + ' %', 18, r.C < 100 ? TPC.r : TPC.t)}`;
  },
  m: [
    [
      'Une pompe trop forte : ramène-la à peu près à la moitié de sa puissance, sans ralentir plus que nécessaire.',
      (s, r, M) => !s.m && M.max('f', q => q.P < 55),
      'Baisse la fréquence d’un cran.',
      '40 Hz : 80 % de vitesse, 51 % de puissance. Une vanne à moitié fermée, elle, gaspille le reste.'
    ],
    [
      'Un convoyeur chargé a besoin de 100 % de couple. Sa vitesse maximale ?',
      (s, r, M) => s.m === 1 && M.max('f', q => q.C >= 100),
      'Convoyeur, puis monte tant que le couple tient.',
      '50 Hz. Au-delà, la tension ne peut plus suivre : le moteur s’essouffle.'
    ],
    [
      'À quelle fréquence le couple tombe-t-il à 83 % ?',
      (s, r) => Math.round(r.C) === 83,
      'Dépasse 50 Hz.',
      '60 Hz. Plus vite, oui, mais moins fort. À garder pour des charges légères.'
    ]
  ],
  l: [
    'Pompe ou ventilateur : puissance × vitesse³',
    'Jusqu’à 50 Hz, le variateur garde le rapport tension sur fréquence : le couple reste entier. Le débit suit la vitesse, la pression son carré, la puissance son cube.',
    'À basse vitesse, le ventilateur du moteur ne le refroidit plus assez : ventilation forcée ou charge réduite. Et câble moteur blindé, écran relié des deux côtés, sinon les différentiels et les capteurs deviennent fous.'
  ],
  a: () => {
    const v = pick([0.9, 0.7, 0.6]);
    return [
      num(
        `Un ventilateur de 10 kW descend à ${v * 100} % de sa vitesse. Puissance, en kW ?`,
        10 * v ** 3,
        'kW',
        0.04,
        `10 × ${tpFr(v)}³ = ${tpFr(10 * v ** 3)} kW.`
      ),
      num(
        'Moteur 400 V à 50 Hz. Tension fournie par le variateur à 30 Hz, en volts ?',
        240,
        'V',
        0.03,
        '400 × 30 ÷ 50 = 240 V.'
      ),
      q(
        'Un différentiel 30 mA type AC en amont d’un variateur saute sans cesse. Le bon réflexe ?',
        [
          'Vérifier la notice : type et sensibilité adaptés',
          'Retirer le différentiel',
          'Couper la terre du moteur',
          'Baisser la fréquence'
        ],
        'Un variateur a des fuites normales de haute fréquence, et peut fuir en continu. Type B ou F selon le fabricant.'
      )
    ];
  }
});

// ---------- énergie ----------
tp('nrj1', {
  t: 'Le panneau préfère le froid',
  h: [
    'Quand la tension d’un panneau solaire est-elle la plus haute ?',
    'Un matin d’hiver très froid et clair',
    'En plein été à midi',
    'La nuit'
  ],
  v: {
    G: ['Ensoleillement', 'W/m²', [200, 400, 600, 800, 1000], 4],
    T: ['Température des cellules', '°C', [-10, 0, 25, 45, 65], 3]
  },
  f: s => ({
    V: 37.5 * (1 - 0.0027 * (s.T - 25)),
    I: 13.9 * (s.G / 1000),
    P: 400 * (s.G / 1000) * (1 - 0.0034 * (s.T - 25))
  }),
  r: [
    ['V', 'Tension à vide', 'V', 1],
    ['I', 'Courant de court-circuit', 'A', 1],
    ['P', 'Puissance', 'W', 0]
  ],
  g: ['T', 'V', { max: 45 }],
  sc: (s, r) => {
    const e = s.G / 1000;
    return `${flC(58, 48, 16 + e * 16, '#ffcf1a')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => flL(`M${58 + (24 + e * 18) * Math.cos(i * 0.785)} ${48 + (24 + e * 18) * Math.sin(i * 0.785)}L${58 + (30 + e * 26) * Math.cos(i * 0.785)} ${48 + (30 + e * 26) * Math.sin(i * 0.785)}`, '#ffcf1a', 4, `opacity="${0.3 + e * 0.7}"`)).join('')}${flP('M96 92H238L262 176H72Z', '#16315f', 'stroke="#c9ccd4" stroke-width="5"')}${[1, 2, 3, 4, 5].map(i => flL(`M${96 + i * 23.7} 92L${72 + i * 31.7} 176`, '#3b62a8', 2)).join('')}${flL('M90 113H244M84 134H250M78 155H256', '#3b62a8', 2)}${flP('M96 92H238L262 176H72Z', tpFeu((s.T + 10) / 75), `opacity="${(0.12 + Math.max(0, s.T) / 180).toFixed(2)}"`)}${tpT(167, 200, `cellules à ${s.T} °C`, 13, s.T > 40 ? '#ff9d5c' : s.T < 5 ? TPC.N : TPC.t)}${tpT(304, 60, tpFr(r.V, 1) + ' V', 18, TPC.v)}${tpT(304, 90, tpFr(r.I, 1) + ' A', 18, TPC.N)}${tpT(304, 120, tpFr(r.P, 0) + ' W', 18, TPC.g)}`;
  },
  m: [
    [
      'Trouve la tension la plus haute que ce panneau puisse donner, plein soleil.',
      s => s.G === 1000 && s.T === -10,
      'Garde 1 000 W/m² et change la température.',
      '41 V au lieu de 37,5. C’est cette valeur, multipliée par le nombre de panneaux, que l’onduleur doit supporter.'
    ],
    [
      'Cellules à 45 °C, un jour normal : quel soleil au moins pour 250 W ?',
      (s, r, M) => s.T === 45 && M.min('G', q => q.P >= 250),
      '45 °C, puis baisse le soleil.',
      '800 W/m². La tension est presque la même qu’à plein soleil : c’est le courant qui suit la lumière.'
    ],
    [
      'Retrouve les conditions où il donne exactement ses 400 W d’étiquette.',
      (s, r) => Math.abs(r.P - 400) < 0.5,
      'Conditions de laboratoire : 1 000 W/m² et une température précise.',
      '1 000 W/m² et 25 °C de cellule. Sur un toit, c’est rare : ne promets jamais l’étiquette au client.'
    ]
  ],
  l: [
    'Lumière : le courant. Froid : la tension',
    'Le courant suit l’ensoleillement. La tension baisse de 0,27 % par degré, la puissance de 0,34 %. Valeurs d’un module courant : lis toujours la fiche du tien.',
    'Un panneau posé avec de l’air derrière produit plus qu’un panneau collé au toit. Et même par faible lumière, la tension est là : un panneau ne s’éteint pas, on le débranche à vide.'
  ],
  a: () => {
    const G = pick([300, 500, 700]);
    return [
      num(
        `Icc de 14 A à 1 000 W/m². Courant à ${G} W/m², en ampères ?`,
        (14 * G) / 1000,
        'A',
        0.03,
        `14 × ${G} ÷ 1 000 = ${tpFr((14 * G) / 1000, 1)} A.`
      ),
      num(
        'Panneau de 400 W, cellules à 55 °C, −0,34 % par degré. Puissance à plein soleil, en watts ?',
        359,
        'W',
        0.02,
        '30 degrés de trop : −10,2 %. 400 × 0,898 = 359 W.'
      ),
      q(
        'Pourquoi ne débranche-t-on jamais un connecteur solaire en charge ?',
        [
          'Le courant continu crée un arc qui ne s’éteint pas',
          'Le panneau perd sa garantie',
          'La tension s’inverse',
          'Le compteur coupe'
        ],
        'Pas de passage à zéro en continu : l’arc dure et brûle. On arrête l’onduleur, puis on ouvre le sectionneur.'
      )
    ];
  }
});
tp('nrj2', {
  t: 'Borne de 11 kW, voiture à 3,7 kW ?',
  h: [
    'Une voiture dont le chargeur est monophasé 7,4 kW se branche sur une borne triphasée 11 kW. Elle charge à…',
    '3,7 kW',
    '11 kW',
    '7,4 kW'
  ],
  v: {
    b: [
      'Borne',
      '',
      [
        [116, '3,7 kW mono'],
        [132, '7,4 kW mono'],
        [316, '11 kW tri'],
        [332, '22 kW tri']
      ],
      2
    ],
    c: [
      'Chargeur de la voiture',
      '',
      [
        [132, '7,4 kW mono'],
        [316, '11 kW tri'],
        [332, '22 kW tri']
      ],
      1
    ],
    E: ['À recharger', 'kWh', [10, 25, 50], 1]
  },
  f: s => {
    const n = Math.min(Math.floor(s.b / 100), Math.floor(s.c / 100)),
      I = Math.min(s.b % 100, s.c % 100),
      P = (n * 230 * I) / 1000;
    return { n, I, P, t: s.E / P };
  },
  r: [
    ['P', 'Puissance de charge', 'kW', 1],
    ['I', 'Par phase', 'A', 0],
    ['t', 'Durée', 'h', 1, (s, r) => (r.t > 8 ? 'ko' : r.t < 5 ? 'ok' : '')]
  ],
  g: ['b', 'P', { n: 'Puissance de charge', u: 'kW' }],
  sc: (s, r) => {
    const bn = Math.floor(s.b / 100),
      cn = Math.floor(s.c / 100);
    return `${flR(20, 40, 56, 116, 12, '#f3f6fc')}${flR(30, 54, 36, 22, 4, '#24315f')}${flC(48, 100, 11, r.P > 7 ? TPC.g : TPC.v)}${flL('M48 156V184', '#7f90c6', 9)}${[
      0, 1, 2
    ]
      .map(i => {
        const y = 82 + i * 20;
        return i < r.n
          ? tpFil(`M80 ${y}H214`, ['#ff9d5c', '#dfe7ff', '#9aa6c4'][i], r.I / 34, r.I / 4)
          : flL(`M80 ${y}H214`, '#24315f', 4, 'stroke-dasharray="4 8"');
      })
      .join(
        ''
      )}${tpT(148, 70, `${r.n} × ${r.I} A`, 14, TPC.v)}${flP('M210 128Q212 96 236 92L258 66H306L330 92Q348 96 348 128Z', '#4aa8ff')}${flP('M262 72H280V90H248ZM286 72H302L316 90H286Z', '#dff0ff')}${flC(242, 130, 14, '#0c1430', 'stroke="#c9d4f5" stroke-width="4"')}${flC(318, 130, 14, '#0c1430', 'stroke="#c9d4f5" stroke-width="4"')}${tpT(282, 172, tpFr(r.P, 1) + ' kW', 22, TPC.g)}${tpT(148, 200, `borne ${bn === 3 ? 'tri' : 'mono'}, voiture ${cn === 3 ? 'tri' : 'mono'}`, 12, TPC.d)}`;
  },
  m: [
    [
      'Voiture monophasée de 7,4 kW : trouve une borne où elle charge à pleine puissance.',
      (s, r) => s.c === 132 && r.P > 7,
      'Il lui faut 32 A sur une seule phase.',
      'Il faut 32 A par phase. La borne 11 kW n’en donne que 16 : elle ferait moins bien qu’une 7,4 kW.'
    ],
    [
      'Voiture à chargeur 11 kW triphasé : trouve la borne de 7,4 kW qui la fait charger à 3,7 kW seulement.',
      s => s.c === 316 && s.b === 132,
      'Borne monophasée 32 A, voiture limitée à 16 A par phase.',
      'Une seule phase, 16 A : 3,7 kW. Certaines voitures acceptent 32 A en monophasé, d’autres non. La fiche du véhicule tranche.'
    ],
    [
      'Cette même voiture 11 kW doit prendre 50 kWh en moins de 5 heures.',
      (s, r) => s.c === 316 && s.E === 50 && r.t < 5,
      'Donne-lui ses trois phases.',
      (s, r) => `11 kW : ${tpFr(r.t, 1)} heures. Mais il faut un abonnement triphasé qui suive.`
    ]
  ],
  l: [
    'P = phases communes × 230 × le plus petit courant',
    'Entre la borne, le câble et la voiture, c’est toujours le plus faible qui décide, phase par phase. Le labo néglige les pertes de charge, environ 10 %.',
    'Avant de vendre une borne, demande trois choses : la voiture et son chargeur, les kilomètres par jour, l’abonnement. Souvent 7,4 kW la nuit suffisent très largement.'
  ],
  a: () => {
    const km = pick([40, 60, 80]);
    return [
      num(
        `${km} km par jour à 18 kWh aux 100 km. Énergie à remettre chaque soir, en kWh ?`,
        km * 0.18,
        'kWh',
        0.03,
        `${km} × 18 ÷ 100 = ${tpFr(km * 0.18)} kWh.`
      ),
      num(
        'Triphasé 16 A par phase, 230 V. Puissance, en kW ?',
        11.04,
        'kW',
        0.03,
        '3 × 230 × 16 = 11 040 W.'
      ),
      q(
        'Un client roule 40 km par jour. On lui a vendu une 22 kW et un abonnement plus cher. Ton avis ?',
        [
          'Inutile : une 3,7 ou 7,4 kW la nuit suffit',
          'Très bien, qui peut le plus peut le moins',
          'Il fallait une 50 kW',
          'La borne va user la voiture'
        ],
        '7 kWh par nuit : une heure à 7,4 kW.'
      )
    ];
  }
});
tp('nrj3', {
  t: 'La borne qui laisse passer le four',
  h: [
    'Une borne pilotée voit la maison consommer beaucoup. Elle…',
    'baisse son courant, et se met en pause sous 6 A',
    'coupe la maison',
    'continue à pleine puissance'
  ],
  v: { A: ['Abonnement', 'kVA', [6, 9, 12], 0], m: ['La maison consomme', 'kW', [0.5, 1, 3, 5, 7], 3] },
  f: s => {
    const l = ((s.A - s.m) * 1000) / 230,
      I = l < 6 ? 0 : Math.min(32, Math.floor(l));
    return {
      I,
      P: (I * 230) / 1000,
      l: Math.max(0, l),
      z: I ? (I === 32 ? 'à fond' : 'ralentie') : 'en pause'
    };
  },
  r: [
    ['l', 'Courant disponible', 'A', 0],
    ['I', 'La borne prend', 'A', 0, (s, r) => (!r.I ? 'ko' : r.I === 32 ? 'ok' : '')],
    ['z', 'La charge est', '', 0, (s, r) => (!r.I ? 'ko' : r.I === 32 ? 'ok' : '')]
  ],
  g: ['m', 'I', { lim: 6, limT: '6 A : minimum pour charger', max: 34 }],
  sc: (s, r) => {
    const H = v => v * 13,
      y0 = 178;
    return `${flR(96, 18, 74, 162, 6, '#1b2650')}${flR(96, y0 - H(s.m), 74, H(s.m), 4, '#ff9d5c')}${r.P ? flR(96, y0 - H(s.m) - H(r.P), 74, H(r.P) - 2, 4, TPC.g) : ''}${flL(`M84 ${y0 - H(s.A)}H182`, '#fff', 4)}${tpT(78, y0 - H(s.A) + 5, s.A + ' kVA', 13, '#fff', 'end')}${s.m > 1 ? flT(133, y0 - H(s.m) / 2 + 5, `maison ${tpFr(s.m)}`, 11) : ''}${r.P > 1.3 ? flT(133, y0 - H(s.m) - H(r.P) / 2 + 5, `borne ${tpFr(r.P, 1)}`, 11) : ''}${flR(222, 46, 52, 104, 12, '#f3f6fc')}${flR(231, 58, 34, 24, 4, '#24315f')}${flC(248, 108, 13, r.I ? (r.I === 32 ? TPC.g : TPC.v) : TPC.r)}${tpT(248, 75, r.I + ' A', 13, '#fff')}${tpT(310, 92, r.z, 15, r.I ? (r.I === 32 ? TPC.g : TPC.v) : TPC.r)}${tpT(310, 112, tpFr(r.P, 1) + ' kW', 13)}`;
  },
  m: [
    [
      'Abonnement 6 kVA : jusqu’à quelle consommation de la maison la voiture charge-t-elle encore ?',
      (s, r, M) => s.A === 6 && M.max('m', q => q.I >= 6),
      '6 kVA, puis baisse la maison jusqu’à ce que la borne reparte.',
      '3 kW : il reste 13 A pour la voiture. À 5 kW, il en resterait 4 : la norme de charge en exige 6, elle attend.'
    ],
    [
      'La maison prend 3 kW et le client veut ses 32 A. Le plus petit abonnement ?',
      (s, r, M) => s.m === 3 && M.min('A', q => q.I === 32),
      'Maison à 3 kW, puis monte l’abonnement.',
      '12 kVA. Avant de le vendre, propose la charge de nuit : elle fait pareil avec 9.'
    ],
    [
      'Montre-lui : 9 kVA, la nuit, et la voiture charge à fond.',
      (s, r) => s.A === 9 && r.I === 32,
      '9 kVA et une maison endormie.',
      '32 A sans rien changer au contrat. L’heure de charge vaut souvent mieux que l’abonnement.'
    ]
  ],
  l: [
    'Borne = abonnement − maison, entre 6 et 32 A',
    'Le module de pilotage lit la consommation (téléinformation du compteur ou tore de mesure) et ajuste la borne en quelques secondes. Sous 6 A, la voiture se met en pause.',
    'Voiture arrêtée au matin ? Avant d’accuser la borne : regarde les heures creuses programmées, dans la borne et dans la voiture. Les deux réglages peuvent se contredire.'
  ],
  a: () => {
    const m = pick([2, 3, 4]);
    return [
      num(
        `Abonnement 9 kVA, maison à ${m} kW. Courant disponible pour la borne, en ampères ?`,
        ((9 - m) * 1000) / 230,
        'A',
        0.03,
        `(9 − ${m}) × 1 000 ÷ 230 = ${tpFr(((9 - m) * 1000) / 230, 1)} A.`
      ),
      num(
        '6 A sous 230 V : la plus petite puissance de charge en monophasé, en kW ?',
        1.38,
        'kW',
        0.03,
        '230 × 6 = 1 380 W.'
      ),
      q(
        'Une borne de 7,4 kW : quel circuit ?',
        [
          'Dédié, en 10 mm² ou selon la notice, disjoncteur 40 A',
          'Sur le circuit des prises du garage',
          '2,5 mm² et 20 A',
          '1,5 mm² et 16 A'
        ],
        '32 A pendant des heures : on suit la notice du fabricant, circuit à elle seule, avec son différentiel.'
      )
    ];
  }
});
tp('nrj4', {
  t: 'Combien de panneaux à la file ?',
  h: [
    'On calcule le nombre maximal de panneaux en série avec la tension…',
    'par le plus grand froid du lieu',
    'à 25 °C, celle de l’étiquette',
    'en plein été'
  ],
  v: {
    n: ['Panneaux en série', '', [6, 7, 8, 10, 14, 15, 20, 23, 24, 25], 3],
    T: ['Plus grand froid', '°C', [0, -10, -20], 0],
    U: ['Onduleur, tension max', 'V', [600, 1000]]
  },
  f: s => {
    const V = s.n * 37.5 * (1 + 0.0027 * (25 - s.T)),
      E = s.n * 31.3 * (1 - 0.0034 * 45);
    return { V, E, z: V > s.U ? 'onduleur détruit' : E < 200 ? 'ne démarre pas en été' : 'correct' };
  },
  r: [
    ['V', 'Tension par grand froid', 'V', 0, (s, r) => (r.V > s.U ? 'ko' : 'ok')],
    ['E', 'Tension en été, à 70 °C', 'V', 0, (s, r) => (r.E < 200 ? 'ko' : 'ok')],
    ['z', 'Résultat', '', 0, (s, r) => (r.z === 'correct' ? 'ok' : 'ko')]
  ],
  g: ['n', 'V', { lim: null }],
  sc: (s, r) => {
    const W = Math.min(22, 200 / Math.min(s.n, 13));
    return `${Array.from({ length: s.n }, (_, i) => {
      const x = 14 + (i % 13) * W,
        y = 30 + Math.floor(i / 13) * 42;
      return `${flR(x, y, W - 3, 32, 2, '#16315f', 'stroke="#9ab4ff" stroke-width="1.5"')}${flL(`M${x + (W - 3) / 2} ${y + 3}v26`, '#3b62a8', 1.5)}`;
    }).join(
      ''
    )}${flL(`M${14 + Math.min(s.n, 13) * W} 46H240V60H256`, TPC.r, 4)}${flR(256, 30, 88, 74, 10, '#f3f6fc', r.V > s.U ? 'stroke="#ff6b5e" stroke-width="5"' : '')}${flT(300, 62, 'onduleur', 13)}${flT(300, 84, s.U + ' V max', 13)}${r.V > s.U ? flP('M286 88l20 14l-12 4l14 26l-24 -24l12 -4z', TPC.r) : ''}${tpBarre(24, 146, 312, Math.min(r.V, 1100), 1100, { t: `par ${s.T} °C`, v: tpFr(r.V, 0) + ' V', lim: s.U, limT: `${s.U} V`, c: r.V > s.U ? TPC.r : TPC.g })}${tpT(24, 200, `en été : ${tpFr(r.E, 0)} V, il en faut 200 pour démarrer`, 12, r.E < 200 ? TPC.r : TPC.d, 'start')}`;
  },
  m: [
    [
      'Onduleur 600 V, plaine à −10 °C. Combien de panneaux au plus ?',
      (s, r, M) => s.U === 600 && s.T === -10 && M.max('n', q => q.V <= 600),
      '600 V, −10 °C, puis ajoute des panneaux.',
      '14 : 574 V. Avec 15, on dépasse, même si l’étiquette à 25 °C donnait 562 V. Le piège classique.'
    ],
    [
      'En montagne, −20 °C, onduleur 1 000 V : combien au plus ?',
      (s, r, M) => s.U === 1000 && s.T === -20 && M.max('n', q => q.V <= 1000),
      '1 000 V, −20 °C.',
      '23 : 967 V. Le 24e coûterait l’onduleur, un matin de janvier.'
    ],
    [
      'L’onduleur a besoin de 200 V pour démarrer. Combien de panneaux au moins pour qu’il marche encore en été ?',
      (s, r, M) => M.min('n', q => q.E >= 200),
      'Regarde la tension d’été, celle des cellules à 70 °C.',
      '8 : 212 V. On vérifie toujours les deux bouts : trop haut l’hiver, trop bas l’été.'
    ]
  ],
  l: [
    'Nombre max = tension de l’onduleur ÷ tension d’un panneau par grand froid',
    'Panneaux en série : les tensions s’ajoutent. Le froid augmente la tension à vide, la chaleur baisse la tension de travail. Module du labo : 37,5 V à vide, 31,3 V en charge.',
    'Prends la température minimale du lieu, pas une moyenne. Et mesure la tension de la chaîne avant de brancher l’onduleur : polarité et valeur.'
  ],
  a: () => {
    const n = pick([9, 11, 12]);
    return [
      num(
        `${n} panneaux de 41 V (par grand froid) en série. Tension, en volts ?`,
        n * 41,
        'V',
        0.02,
        `${n} × 41 = ${n * 41} V.`
      ),
      q(
        'Onduleur 550 V max, panneau à 42 V par grand froid. Combien au plus ?',
        ['13', '14', '12', '15'],
        '550 ÷ 42 = 13,1 : on arrondit toujours en dessous.'
      ),
      q(
        'Un panneau de la chaîne est à l’ombre. Que se passe-t-il ?',
        [
          'Le courant de toute la chaîne peut baisser',
          'Seulement sa propre part est perdue',
          'La tension double',
          'L’onduleur s’arrête toujours'
        ],
        'En série, le même courant passe partout. Les diodes et les optimiseurs limitent la casse.'
      )
    ];
  }
});
const TP_PROD = h => Math.max(0, Math.sin(((h - 6) / 14) * Math.PI)),
  TP_SP = Array.from({ length: 24 }, (_, h) => TP_PROD(h + 0.5)).reduce((a, b) => a + b, 0);
tp('nrj5', {
  t: 'Consommer quand le soleil brille',
  h: [
    'Un client a 3 kWc de panneaux et son ballon chauffe la nuit. Le plus rentable ?',
    'Faire chauffer le ballon en journée',
    'Ajouter 3 kWc',
    'Augmenter l’abonnement'
  ],
  v: {
    k: ['Panneaux', 'kWc', [1, 3, 6], 1],
    b: [
      'Le ballon chauffe',
      '',
      [
        [0, 'la nuit'],
        [1, 'à midi']
      ]
    ],
    j: [
      'Quelqu’un la journée',
      '',
      [
        [0, 'non'],
        [1, 'oui']
      ]
    ]
  },
  f: s => {
    const P = [],
      C = [];
    for (let h = 0; h < 24; h++) {
      P.push((s.k * 5 * TP_PROD(h + 0.5)) / TP_SP);
      C.push(
        0.25 +
          (h >= 18 && h < 22 ? 0.9 : 0) +
          (s.j && h >= 9 && h < 17 ? 0.35 : 0) +
          ((s.b ? h >= 11 && h < 15 : h >= 1 && h < 5) ? 1.2 : 0)
      );
    }
    const p = P.reduce((a, b) => a + b, 0),
      a = P.reduce((z, x, i) => z + Math.min(x, C[i]), 0);
    return { P, C, p, a, t: (a / p) * 100, c: (a / C.reduce((x, y) => x + y, 0)) * 100 };
  },
  r: [
    ['p', 'Produit dans la journée', 'kWh', 1],
    ['t', 'Consommé sur place', '%', 0, (s, r) => (r.t >= 60 ? 'ok' : r.t < 35 ? 'ko' : '')],
    ['c', 'Besoins couverts', '%', 0]
  ],
  g: ['k', 't', { cat: 1, max: 100 }],
  sc: (s, r) => {
    const x = h => 30 + h * 13.2,
      m = 4.6,
      y = v => 172 - (v / m) * 142;
    return `${flP(`M${x(0)} 172` + r.P.map((v, h) => `L${x(h + 0.5).toFixed(1)} ${y(v).toFixed(1)}`).join('') + `L${x(24)} 172Z`, '#ffcf1a', 'opacity=".45"')}${r.C.map((c, h) => flR(x(h) + 1, y(c), 11, 172 - y(c), 2, r.P[h] >= c ? TPC.g : '#7f90c6')).join('')}${flL(r.P.map((v, h) => `${h ? 'L' : 'M'}${x(h + 0.5).toFixed(1)} ${y(v).toFixed(1)}`).join(''), TPC.v, 3)}${flL('M30 172H346', '#5b6da8', 2)}${[0, 6, 12, 18, 24].map(h => tpT(x(h), 188, h + ' h', 10.5, TPC.d)).join('')}${flR(34, 10, 12, 12, 2, TPC.v)}${tpT(52, 20, 'soleil', 11, TPC.t, 'start')}${flR(104, 10, 12, 12, 2, TPC.g)}${tpT(122, 20, 'couvert', 11, TPC.t, 'start')}${flR(184, 10, 12, 12, 2, '#7f90c6')}${tpT(202, 20, 'acheté en partie', 11, TPC.t, 'start')}`;
  },
  m: [
    [
      'Garde 3 kWc et personne en journée. Augmente fortement la part consommée sur place.',
      s => s.k === 3 && s.b === 1 && !s.j,
      'Le seul gros appareil que tu peux déplacer…',
      (s, r) =>
        `${tpFr(r.t, 0)} % au lieu de ${tpFr(tpAuto(s), 0)}. Un simple contacteur piloté, et le ballon devient une batterie d’eau chaude.`
    ],
    [
      'Trouve l’installation la mieux utilisée : la plus forte part consommée sur place.',
      s => s.k === 1 && s.b === 1 && s.j === 1,
      'Petite installation, et du monde pour consommer.',
      (s, r) =>
        `${tpFr(r.t, 0)} % : presque rien ne se perd. Mais elle ne couvre que ${tpFr(r.c, 0)} % des besoins. Tout est un compromis.`
    ],
    [
      'Trouve celle qui part presque toute au réseau.',
      s => s.k === 6 && !s.b && !s.j,
      'Beaucoup de panneaux, personne, et le ballon la nuit.',
      (s, r) =>
        `${tpFr(r.t, 0)} % seulement restent dans la maison. Sans contrat de vente du surplus, c’est du soleil offert.`
    ]
  ],
  l: [
    'Taux = consommé sur place ÷ produit',
    'Autoconsommer, c’est une affaire d’heure plus que de surface. Le labo suppose un beau jour, 5 kWh par kWc, une maison de tous les jours et un ballon de 4,8 kWh.',
    'Avant de poser plus de panneaux : ballon, lave-linge, voiture à midi. Les prix de rachat changent souvent : vérifie-les le jour du devis.'
  ],
  a: () => {
    const p = pick([10, 12, 16]);
    return [
      num(
        `Produit : ${p} kWh. Consommé sur place : ${p / 4} kWh. Taux d’autoconsommation, en pour cent ?`,
        25,
        '%',
        0.02,
        `${p / 4} ÷ ${p} = 25 %.`
      ),
      num(
        'Un ballon de 200 L demande 9 kWh. Combien d’heures à 1 800 W ?',
        5,
        'h',
        0.03,
        '9 ÷ 1,8 = 5 h : ça tient dans une journée ensoleillée.'
      ),
      q(
        'Client en autoconsommation : son compteur communicant est-il à prévenir ?',
        [
          'Oui : une convention avec le gestionnaire du réseau est nécessaire',
          'Non, jamais',
          'Seulement au-dessus de 36 kVA',
          'Seulement en triphasé'
        ],
        'Même sans vente, on déclare avant de raccorder une production au réseau.'
      )
    ];
  }
});
/** Même maison, ballon la nuit : pour comparer. */
const tpAuto = s => TP.nrj5.f({ ...s, b: 0 }).t;

// ---------- client, devis, entreprise ----------
tp('cli1', {
  t: 'Combien ça me coûte par an ?',
  h: [
    'Qu’est-ce qui consomme le plus sur un an ?',
    'Une box de 10 W allumée jour et nuit',
    'Une bouilloire de 2 000 W, deux minutes par jour',
    'C’est pareil'
  ],
  v: {
    P: ['Appareil', 'W', [10, 20, 100, 1000, 2000], 4],
    h: [
      'Marche chaque jour',
      '',
      [
        [0.033, '2 min'],
        [0.25, '15 min'],
        [1, '1 h'],
        [4, '4 h'],
        [24, '24 h']
      ],
      2
    ],
    e: ['Prix du kWh', '€', [0.15, 0.2, 0.25], 1]
  },
  f: s => {
    const k = (s.P / 1000) * s.h * 365;
    return { k, c: k * s.e };
  },
  r: [
    ['k', 'Énergie par an', 'kWh', 0],
    ['c', 'Coût par an', '€', 0, (s, r) => (r.c > 200 ? 'ko' : r.c < 40 ? 'ok' : '')]
  ],
  g: ['h', 'c', { cat: 1 }],
  sc: (s, r) => {
    const n = Math.min(30, Math.max(1, Math.round(r.c / 10)));
    return `${flC(78, 88, 48, '#fff', 'stroke="#5b6da8" stroke-width="5"')}${flP(s.h >= 23 ? 'M78 48A40 40 0 1 1 77.9 48Z' : `M78 88V48A40 40 0 ${s.h > 12 ? 1 : 0} 1 ${(78 + 40 * Math.sin((Math.max(0.3, s.h) / 24) * 6.283)).toFixed(1)} ${(88 - 40 * Math.cos((Math.max(0.3, s.h) / 24) * 6.283)).toFixed(1)}Z`, TPC.v)}${flC(78, 88, 5, '#14204a')}${tpT(78, 162, tpEt(TP.cli1, 'h', s.h) + ' par jour', 13)}${tpT(78, 184, tpFr(s.P) + ' W', 16, TPC.v)}${Array.from({ length: n }, (_, i) => `<ellipse cx="${182 + (i % 6) * 27}" cy="${152 - Math.floor(i / 6) * 16}" rx="12" ry="7" fill="#ffcf1a" stroke="#b98a00" stroke-width="2"/>`).join('')}${tpT(250, 188, tpFr(r.c, 0) + ' € par an', 18, r.c > 200 ? TPC.r : TPC.t)}${tpT(250, 46, 'une pièce : 10 €', 11, TPC.d)}`;
  },
  m: [
    [
      'Une box de 10 W, jour et nuit, à 0,20 €. Combien par an ?',
      s => s.P === 10 && s.h === 24 && s.e === 0.2,
      '10 W, 24 h, 0,20 €.',
      '88 kWh, 18 € par an. Petite puissance, mais elle ne dort jamais.'
    ],
    [
      'Une bouilloire de 2 000 W à 0,20 € : quelle durée au plus par jour pour rester sous 40 € par an ?',
      (s, r, M) => s.P === 2000 && s.e === 0.2 && M.max('h', q => q.c < 40),
      '2 000 W, 0,20 €, puis réduis la durée.',
      '15 minutes : 37 €. Les gens accusent la bouilloire, rarement le radiateur du garage.'
    ],
    [
      'Allumé en permanence à 0,20 € : quelle veille au plus pour rester sous 40 € par an ?',
      (s, r, M) => s.h === 24 && s.e === 0.2 && M.max('P', q => q.c < 40),
      '24 h, 0,20 €, puis baisse la puissance.',
      '20 W. Chaque watt permanent coûte environ 1,75 € par an à ce prix.'
    ]
  ],
  l: [
    'Coût = kW × heures × jours × prix du kWh',
    'La durée compte autant que la puissance. Le prix du kWh change : prends celui de la facture du client.',
    '« Ma facture a doublé » : demande la facture, puis pince le tableau circuit par circuit. Le coupable tourne souvent la nuit : ballon, VMC, radiateur oublié.'
  ],
  a: () => {
    const P = pick([500, 1500, 2000]),
      h = pick([2, 3]);
    return [
      num(
        `${tpFr(P)} W pendant ${h} h par jour, 100 jours. Énergie, en kWh ?`,
        (P / 1000) * h * 100,
        'kWh',
        0.02,
        `${tpFr(P / 1000)} × ${h} × 100 = ${tpFr((P / 1000) * h * 100)} kWh.`
      ),
      num('300 kWh à 0,20 €. Coût, en euros ?', 60, '€', 0.02, '300 × 0,20 = 60 €.'),
      q(
        'Le client dit « changez-moi le compteur, il compte trop ». Que proposes-tu d’abord ?',
        [
          'Mesurer ses circuits et comparer avec sa facture',
          'Changer le compteur',
          'Baisser l’abonnement',
          'Lui dire qu’il se trompe'
        ],
        'Le compteur appartient au réseau, et il est rarement en cause. Une mesure le rassure mieux qu’une phrase.'
      )
    ];
  }
});
tp('cli2', {
  t: 'Commander juste : ni trop, ni trop peu',
  h: [
    'Le métré dit 96 m de câble. Que commandes-tu ?',
    'Plus que 96 m : il y a toujours des chutes',
    '96 m tout juste',
    '50 m, on complétera'
  ],
  v: {
    L: ['Longueur relevée', 'm', [42, 48, 87, 130, 180, 195], 2],
    c: ['Marge pour les chutes', '%', [0, 10, 15], 0],
    k: ['Couronnes de', 'm', [50, 100], 1]
  },
  f: s => {
    const b = s.L * (1 + s.c / 100),
      n = Math.ceil(b / s.k - 1e-9),
      re = n * s.k - s.L * 1.1;
    return { n, b, r: re, z: re < -0.01 ? `il manque ${tpFr(-re, 0)} m` : `reste ${tpFr(re, 0)} m` };
  },
  r: [
    ['n', 'Couronnes', '', 0],
    ['b', 'Longueur commandée', 'm', 0],
    ['z', 'Fin de chantier', '', 0, (s, r) => (r.r < -0.01 ? 'ko' : r.r < 15 ? 'ok' : '')]
  ],
  g: ['L', 'n', {}],
  sc: (s, r) => {
    const t = r.n * s.k,
      e = 300 / Math.max(t, s.L * 1.1);
    return `${Array.from({ length: Math.min(r.n, 5) }, (_, i) => {
      const x = 54 + i * 62,
        R = s.k === 100 ? 27 : 20;
      return (
        [0, 7, 14].map(z => flC(x, 56, R - z, 'none', 'stroke="#ff9d5c" stroke-width="5"')).join('') +
        tpT(x, 100, s.k + ' m', 12, TPC.d)
      );
    }).join(
      ''
    )}${flR(30, 126, 300, 18, 4, '#24315f')}${flR(30, 126, Math.min(300, t * e), 18, 4, '#ff9d5c')}${flR(30, 150, s.L * e, 14, 4, '#4aa8ff')}${flR(30 + s.L * e, 150, s.L * 0.1 * e, 14, 0, TPC.v)}${tpT(30, 184, 'bleu : posé, jaune : chutes réelles', 11, TPC.d, 'start')}${tpT(330, 184, r.z, 14, r.r < -0.01 ? TPC.r : TPC.g, 'end')}`;
  },
  m: [
    [
      'Commande sans marge et trouve un chantier où tu tombes en panne de câble.',
      (s, r) => !s.c && r.r < -0.01,
      '0 % de marge. Cherche une longueur tout près de la couronne.',
      (s, r) => `${s.L} m relevés, ${r.n * s.k} m livrés, et ${r.z}. Une heure de route pour quelques mètres.`
    ],
    [
      '130 m relevés avec 10 % de marge : quel conditionnement laisse le moins de reste ?',
      s => s.L === 130 && s.c === 10 && s.k === 50,
      '130 m, 10 %, puis compare les deux couronnes.',
      'Trois couronnes de 50 : 7 m de reste. En 100, il en resterait 57.'
    ],
    [
      '180 m relevés, marge de 10 %, en couronnes de 100 m : prépare la commande.',
      s => s.L === 180 && s.c === 10 && s.k === 100,
      '180 m, 10 %, 100 m.',
      '2 couronnes : 198 m utilisés sur 200. Deux mètres de reste : beau métré.'
    ]
  ],
  l: [
    'Commande = métré × 1,10, arrondi à la couronne',
    'Les chutes viennent des longueurs perdues à chaque boîte, des descentes et des erreurs. 10 % est un usage courant, plus sur un chantier haché.',
    'Métré : compte les descentes (1,30 m par interrupteur depuis le sol, le reste depuis le plafond) et 20 cm de fil par boîte. C’est ce qu’on oublie toujours.'
  ],
  a: () => {
    const L = pick([60, 120, 150]);
    return [
      num(
        `${L} m relevés, 10 % de chutes. Longueur à prévoir, en mètres ?`,
        L * 1.1,
        'm',
        0.02,
        `${L} × 1,10 = ${tpFr(L * 1.1)} m.`
      ),
      num(
        'Douze boîtes, 20 cm de fil laissés dans chacune, trois fils. Fil en plus, en mètres ?',
        7.2,
        'm',
        0.03,
        '12 × 0,20 × 3 = 7,2 m.'
      ),
      q(
        'Il te reste 40 m de câble après un chantier. Le mieux ?',
        [
          'Étiqueter section et longueur, et le noter au dépôt',
          'Le jeter',
          'Le facturer deux fois',
          'Le laisser chez le client'
        ],
        'Un reste sans étiquette ne sert jamais. Un reste noté fait gagner la prochaine commande.'
      )
    ];
  }
});
tp('cli3', {
  t: 'Coefficient, marge, marque : trois mots, un piège',
  h: [
    'Tu achètes 100 € et tu revends 130 €. Quelle part du prix de vente te reste-t-il ?',
    '23 %',
    '30 %',
    '130 %'
  ],
  v: { a: ['Prix d’achat', '€', [50, 100, 200], 1], c: ['Coefficient', '', [1.1, 1.3, 1.43, 1.67, 2]] },
  f: s => ({ v: s.a * s.c, m: s.a * (s.c - 1), k: (1 - 1 / s.c) * 100, t: (s.c - 1) * 100 }),
  r: [
    ['v', 'Prix de vente', '€', 0],
    ['m', 'Marge', '€', 0],
    ['k', 'Part du prix de vente', '%', 0, (s, r) => (r.k < 15 ? 'ko' : r.k >= 30 ? 'ok' : '')]
  ],
  g: ['c', 'k', {}],
  sc: (s, r) => {
    const h = v => v * 0.38;
    return `${flR(56, 172 - h(s.a), 82, h(s.a), 5, '#7f90c6')}${tpT(97, 172 - h(s.a) / 2 + 5, s.a + ' €', 15, '#fff')}${tpT(97, 192, 'acheté', 12, TPC.d)}${flR(176, 172 - h(s.a), 82, h(s.a), 5, '#7f90c6')}${flR(176, 172 - h(r.v), 82, Math.max(3, h(r.m) - 2), 5, TPC.g)}${r.m > 30 ? flT(217, 172 - h(s.a) - h(r.m) / 2 + 5, tpFr(r.m, 0) + ' €', 14) : ''}${tpT(217, 192, `vendu ${tpFr(r.v, 0)} €`, 12)}${flL(`M270 ${172 - h(r.v)}V${172 - h(s.a)}`, TPC.g, 4)}${tpT(312, 70, tpFr(r.k, 0) + ' %', 24, TPC.g)}${tpT(312, 88, 'du prix de vente', 11, TPC.d)}${tpT(312, 126, tpFr(r.t, 0) + ' %', 20)}${tpT(312, 144, 'du prix d’achat', 11, TPC.d)}`;
  },
  m: [
    [
      'Ton patron veut garder 30 % du prix de vente. Trouve le coefficient.',
      s => s.c === 1.43,
      'Attention : pas 1,30. Regarde la part du prix de vente.',
      '1,43, soit 1 ÷ 0,70. Avec 1,30, tu ne gardes que 23 % : l’erreur la plus chère du devis.'
    ],
    [
      'Un fournisseur parle de « 30 % sur l’achat ». Trouve ce coefficient-là.',
      s => s.c === 1.3,
      '30 % ajoutés au prix d’achat.',
      '1,30. Même mot, « 30 % », et deux prix différents. Demande toujours : de quoi ?'
    ],
    [
      'Achat 200 € : quel est le plus petit coefficient qui rapporte au moins 120 € ?',
      (s, r, M) => s.a === 200 && M.min('c', q => q.m >= 120),
      '200 €, puis monte le coefficient.',
      '1,67 : 134 €. Avec 1,43, il en manquerait 34.'
    ]
  ],
  l: [
    'Coefficient = 1 ÷ (1 − taux de marque)',
    'Taux de marge : par rapport à l’achat. Taux de marque : par rapport à la vente. Les deux se disent « en pour cent » et ne valent pas la même chose.',
    'La marge sur le matériel paie le garage, la recherche, la garantie et les retours. Elle n’est pas « du bénéfice en poche ».'
  ],
  a: () => {
    const a = pick([80, 120, 160]);
    return [
      num(
        `Achat ${a} €, coefficient 1,5. Prix de vente hors taxes, en euros ?`,
        a * 1.5,
        '€',
        0.01,
        `${a} × 1,5 = ${a * 1.5} €.`
      ),
      num('Pour garder 20 % du prix de vente, quel coefficient ?', 1.25, '', 0.01, '1 ÷ (1 − 0,20) = 1,25.'),
      num(
        'Vendu 250 €, acheté 150 €. Part du prix de vente gardée, en pour cent ?',
        40,
        '%',
        0.02,
        '(250 − 150) ÷ 250 = 40 %.'
      )
    ];
  }
});
tp('cli4', {
  t: 'L’entreprise qui gagne et qui coule',
  h: [
    'Une entreprise bénéficiaire peut-elle se retrouver sans argent ?',
    'Oui : elle paie avant d’être payée',
    'Non, c’est impossible',
    'Oui, mais seulement si elle vend à perte'
  ],
  v: {
    a: ['Acompte à la commande', '%', [0, 30, 40]],
    s: [
      'Situation à mi-chantier',
      '',
      [
        [0, 'aucune'],
        [30, '30 %']
      ]
    ],
    d: [
      'Le client paie le solde',
      '',
      [
        [0, 'à la réception'],
        [30, 'à 30 jours'],
        [45, 'à 45 jours']
      ],
      1
    ]
  },
  f: s => {
    const T = 9000,
      L = [];
    let c = 3000;
    for (let j = 0; j <= 70; j++) {
      if (j === 0) c += (T * s.a) / 100;
      if (j === 1) c -= 3200;
      if (j === 7 || j === 14 || j === 20) c -= 800;
      if (j === 10) c += (T * s.s) / 100;
      if (j === 30 || j === 45) c -= 500;
      if (j === 20 + s.d) c += (T * (100 - s.a - s.s)) / 100;
      L.push(c);
    }
    return { L, b: Math.min(...L), n: L.filter(x => x < 0).length };
  },
  r: [
    ['b', 'Au plus bas du compte', '€', 0, (s, r) => (r.b < 0 ? 'ko' : 'ok')],
    ['n', 'Jours à découvert', '', 0, (s, r) => (r.n ? 'ko' : 'ok')]
  ],
  g: ['a', 'n', { n: 'Jours à découvert' }],
  sc: (s, r) => {
    const x = j => 40 + j * 4.3,
      y = v => 108 - v * 0.0145;
    return `${flL('M40 108H346', '#fff', 2)}${tpT(36, 112, '0 €', 11, TPC.t, 'end')}${flP(`M40 108${r.L.map((v, j) => `L${x(j).toFixed(1)} ${y(Math.min(0, v)).toFixed(1)}`).join('')}V108Z`, TPC.r, 'opacity=".55"')}${flP(`M40 108${r.L.map((v, j) => `L${x(j).toFixed(1)} ${y(Math.max(0, v)).toFixed(1)}`).join('')}V108Z`, TPC.g, 'opacity=".4"')}${flL(r.L.map((v, j) => (j ? `H${x(j).toFixed(1)}V${y(v).toFixed(1)}` : `M40 ${y(v).toFixed(1)}`)).join(''), '#fff', 3)}${flL(`M${x(20)} 14V196`, TPC.v, 2, 'stroke-dasharray="4 5"')}${tpT(x(20) + 5, 22, 'réception', 11, TPC.v, 'start')}${[0, 30, 60].map(j => tpT(x(j), 204, `jour ${j}`, 10.5, TPC.d)).join('')}`;
  },
  m: [
    [
      'Le pire contrat : trouve celui qui reste le plus longtemps à découvert.',
      s => !s.a && !s.s && s.d === 45,
      'Pas d’acompte, pas de situation, et un client lent.',
      (s, r) =>
        `${r.n} jours à découvert sur un chantier qui rapporte. C’est ainsi que ferment des entreprises qui travaillent bien.`
    ],
    [
      'Le client paiera à 30 jours, et il refuse les situations. Quel acompte au moins pour ne jamais passer sous zéro ?',
      (s, r, M) => !s.s && s.d === 30 && M.min('a', q => q.b >= 0),
      '30 jours, aucune situation, puis monte l’acompte.',
      (s, r) =>
        `${s.a} % : au plus bas, il reste ${tpFr(r.b, 0)} €. L’acompte paie le matériel, tout simplement.`
    ],
    [
      'Le client traîne à 45 jours et ne donnera que 30 % d’acompte. Sauve quand même ta trésorerie.',
      (s, r) => s.a === 30 && s.d === 45 && r.b >= 0,
      'Une facture au milieu du chantier.',
      (s, r) =>
        `Avec la situation, le compte ne descend pas sous ${tpFr(r.b, 0)} €. On facture ce qui est fait, quand c’est fait.`
    ]
  ],
  l: [
    'Un bénéfice n’est pas un compte en banque',
    'Matériel et salaires sortent au début, l’argent rentre à la fin. Acompte, situation et délai court comblent l’écart. Les montants du labo sont un exemple.',
    'Écris l’acompte et l’échéancier sur le devis, avant signature. Et envoie la facture le jour de la réception, pas le mois suivant.'
  ],
  a: () => {
    const T = pick([4000, 6000, 9000]);
    return [
      num(
        `Devis de ${tpFr(T)} €, acompte de 30 %. Montant, en euros ?`,
        T * 0.3,
        '€',
        0.01,
        `${T} × 0,30 = ${tpFr(T * 0.3)} €.`
      ),
      num(
        `Même devis : 30 % d’acompte, 30 % à mi-chantier. Reste à payer à la réception, en euros ?`,
        T * 0.4,
        '€',
        0.01,
        `Il reste 40 % : ${tpFr(T * 0.4)} €.`
      ),
      q(
        'Le client n’a pas payé, 15 jours après l’échéance. Première action ?',
        [
          'Un appel courtois, puis une relance écrite',
          'Démonter l’installation',
          'Attendre encore un mois',
          'Porter plainte'
        ],
        'Souvent un oubli. La trace écrite compte si cela dure.'
      )
    ];
  }
});
tp('cli5', {
  t: 'Ton heure vaut combien, vraiment ?',
  h: [
    'Un artisan travaille 160 heures par mois. Combien en facture-t-il ?',
    'Bien moins : devis, trajets et paperasse ne se facturent pas',
    '160',
    'Un peu plus, avec les trajets'
  ],
  v: {
    s: ['Salaire et charges, par mois', '€', [3000, 4000]],
    f: ['Frais fixes, par mois', '€', [800, 1500, 2500], 1],
    h: ['Heures facturées', 'h', [80, 100, 120, 140], 0]
  },
  f: s => ({ t: (s.s + s.f) / s.h, c: s.s + s.f }),
  r: [
    ['c', 'À couvrir chaque mois', '€', 0],
    ['t', 'Coût d’une heure facturée', '€', 1, (s, r) => (r.t > 55 ? 'ko' : r.t <= 40 ? 'ok' : '')]
  ],
  g: ['h', 't', { lim: 40, limT: '40 €' }],
  sc: (s, r) => {
    const w = v => (v / 6500) * 300;
    return `${tpT(30, 26, 'ce qu’il faut couvrir', 12, TPC.d, 'start')}${flR(30, 34, w(s.s), 26, 5, '#4aa8ff')}${flR(30 + w(s.s), 34, w(s.f), 26, 5, '#ff9d5c')}${flT(30 + w(s.s) / 2, 52, 'salaire', 12)}${flT(30 + w(s.s) + w(s.f) / 2, 52, 'frais', 12)}${tpT(30, 90, 'le mois, en heures', 12, TPC.d, 'start')}${Array.from({ length: 16 }, (_, i) => flR(30 + i * 18.8, 98, 16, 26, 3, i * 10 < s.h ? TPC.g : '#33427a')).join('')}${tpT(30, 142, `${s.h} h facturées`, 12, TPC.g, 'start')}${tpT(330, 142, 'devis, route, dépôt', 12, TPC.d, 'end')}${tpT(180, 184, `${tpFr(r.t, 0)} € de l’heure`, 24, r.t > 55 ? TPC.r : TPC.v)}`;
  },
  m: [
    [
      'Salaire 3 000 €, frais 1 500 €. Combien d’heures facturées au moins pour revenir à 40 € de l’heure ou moins ?',
      (s, r, M) => s.s === 3000 && s.f === 1500 && M.min('h', q => q.t <= 40),
      '3 000 et 1 500, puis augmente les heures.',
      '120 heures : 37,50 €. À 100 heures, on est déjà à 45.'
    ],
    [
      'Un local et une deuxième camionnette : frais à 2 500 €. Et maintenant ?',
      (s, r, M) => s.s === 3000 && s.f === 2500 && M.min('h', q => q.t <= 40),
      'Même salaire, frais à 2 500 €.',
      '140 heures : il ne reste presque plus de temps pour les devis. Une dépense fixe se paie en heures, chaque mois.'
    ],
    [
      'Trouve la situation où l’heure revient le plus cher.',
      s => s.s === 4000 && s.f === 2500 && s.h === 80,
      'Beaucoup de charges, peu d’heures.',
      '81 € avant le moindre bénéfice. Ce n’est pas le tarif qui est fou, ce sont les heures perdues.'
    ]
  ],
  l: [
    'Coût horaire = (salaires + frais) ÷ heures facturées',
    'Ensuite seulement on ajoute la marge. Les montants du labo sont des exemples : fais le calcul avec les tiens.',
    'Un tarif trop bas ne remplit pas le carnet, il remplit les journées. Mieux vaut perdre un devis que travailler sous son prix de revient.'
  ],
  a: () => {
    const f = pick([1000, 1400, 2000]);
    return [
      num(
        `3 200 € de salaire chargé, ${tpFr(f)} € de frais, 110 heures facturées. Coût de l’heure, en euros ?`,
        (3200 + f) / 110,
        '€',
        0.03,
        `(3 200 + ${f}) ÷ 110 = ${tpFr((3200 + f) / 110, 1)} €.`
      ),
      num(
        'Coût de 42 € de l’heure, 15 % de marge ajoutée. Tarif, en euros ?',
        48.3,
        '€',
        0.02,
        '42 × 1,15 = 48,30 € hors taxes.'
      ),
      q(
        'Tu factures 38 € une heure qui t’en coûte 42. En travaillant plus…',
        ['tu perds plus', 'tu te rattrapes', 'ça s’équilibre', 'tu gagnes un peu'],
        'Chaque heure creuse le trou de 4 €. Le volume ne sauve pas un mauvais prix.'
      )
    ];
  }
});
