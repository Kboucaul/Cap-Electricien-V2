/**
 * Labo théorique : sécurité, installation, dépannage (voir tp() dans 70h_labo_theorique.js)
 * Cuivre chaud : 0,0225 Ω·mm²/m. Seuils du corps humain : INRS et courbe c1 de la CEI 60479-1 (l3C1, 52_l3d_choc.js).
 */
const TP_RO = 0.0225;

// ---------- sécurité ----------
tp('secu1', {
  t: 'Pourquoi 12 V dans le bain ?',
  h: [
    'La même personne touche le même fil, une fois sèche, une fois mouillée. Que se passe-t-il ?',
    'Mouillée, le courant qui la traverse est bien plus fort',
    'Le courant est le même : la tension n’a pas changé',
    'Mouillée, le courant est plus faible : l’eau le détourne'
  ],
  v: {
    U: ['Tension touchée', 'V', [12, 25, 50, 120, 230], 4],
    R: [
      'La personne',
      '',
      [
        [20000, 'chaussée, sol sec'],
        [2000, 'peau sèche, pieds nus'],
        [1000, 'peau mouillée'],
        [500, 'dans l’eau']
      ]
    ]
  },
  f: s => ({
    I: (s.U / s.R) * 1000,
    z:
      (s.U / s.R) * 1000 < 0.5
        ? 'rien'
        : (s.U / s.R) * 1000 < 10
          ? 'picotement'
          : (s.U / s.R) * 1000 < 30
            ? 'main bloquée'
            : 'danger de mort'
  }),
  r: [
    ['I', 'Courant dans le corps', 'mA', 1, (s, r) => (r.I >= 30 ? 'ko' : r.I < 10 ? 'ok' : '')],
    ['z', 'Effet', '', 0, (s, r) => (r.I >= 30 ? 'ko' : r.I < 10 ? 'ok' : '')]
  ],
  g: ['U', 'I', { lim: 30, limT: '30 mA' }],
  sc: (s, r) =>
    `${s.R === 500 ? flP('M40 150H190V186Q190 200 176 200H54Q40 200 40 186Z', '#2f6fd0', 'opacity=".55"') : ''}${tpCorps(120, 146, r.I < 0.5 ? 0 : Math.min(1, r.I / 200), r.I >= 30 ? TPC.r : TPC.v)}${s.R === 20000 ? flR(92, 180, 60, 14, 5, '#7a5230') : ''}${s.R === 1000 ? [0, 1, 2, 3].map(i => flC(88 + i * 22, 84 + (i % 2) * 26, 4, '#4aa8ff')).join('') : ''}${flL('M18 108H76', TPC.L, 8)}${tpT(36, 96, s.U + ' V', 15, TPC.v)}${tpBarre(212, 60, 128, Math.min(r.I, 60), 60, { t: 'courant', v: tpFr(r.I, 1) + ' mA', lim: 30, limT: '30 mA' })}${tpBoite(212, 116, 128, 44, r.z, { c: r.I >= 30 ? TPC.r : r.I < 10 ? TPC.g : TPC.v, z: 14 })}`,
  m: [
    [
      'Reste en 230 V. Trouve la situation où le courant est le plus fort.',
      s => s.U === 230 && s.R === 500,
      'Plus la peau est mouillée, moins elle résiste. Garde 230 V et change la personne.',
      (s, r) => `${tpFr(r.I, 0)} mA : quinze fois le seuil de 30 mA. Dans l’eau, la peau ne protège plus.`
    ],
    [
      'La personne reste dans l’eau. Quelle est la plus haute tension qui garde le courant sous 30 mA ?',
      (s, r, M) => s.R === 500 && M.max('U', q => q.I < 30),
      'Laisse la personne dans l’eau et descends la tension jusqu’à passer sous 30 mA.',
      (s, r) =>
        `12 V, ${tpFr(r.I, 0)} mA. C’est la limite de la très basse tension admise au plus près de l’eau.`
    ],
    [
      'Sortie du bain, peau mouillée. La plus haute tension sous 30 mA ?',
      (s, r, M) => s.R === 1000 && M.max('U', q => q.I < 30),
      'Règle « peau mouillée », puis cherche la dernière tension avant 30 mA.',
      '25 V : la tension limite souvent retenue en milieu mouillé. En milieu sec, on retient 50 V.'
    ]
  ],
  l: [
    'I = U ÷ R',
    'Le corps suit la loi d’Ohm. L’eau fait chuter sa résistance, donc le courant monte. Les valeurs du labo sont des ordres de grandeur : elles changent d’une personne à l’autre.',
    'Dans le volume 0 d’une salle de bains, seul un appareil en très basse tension de sécurité, 12 V au plus, a sa place. Son transformateur reste hors des volumes.'
  ],
  a: () => {
    const U = pick([24, 48, 110, 230]),
      R = pick([1000, 2000]);
    return [
      num(
        `Une personne touche ${U} V. Son corps présente ${tpFr(R)} Ω. Quel courant, en mA ?`,
        (U / R) * 1000,
        'mA',
        0.03,
        `I = U ÷ R = ${U} ÷ ${R} = ${tpFr(U / R, 3)} A, soit ${tpFr((U / R) * 1000, 1)} mA.`
      ),
      num(
        'Le courant doit rester sous 30 mA pour un corps de 1 000 Ω. Tension la plus haute, en volts ?',
        30,
        'V',
        0.03,
        'U = R × I = 1 000 × 0,030 = 30 V.'
      ),
      q(
        'Pourquoi un spot 12 V peut-il aller là où un spot 230 V est interdit ?',
        [
          'À 12 V, même un corps mouillé laisse passer peu de courant',
          'Le 12 V consomme moins de puissance',
          'Le 12 V ne craint pas l’humidité',
          'Un différentiel ne peut pas protéger du 230 V'
        ],
        'C’est le courant qui blesse. Avec 12 V et 500 Ω, il reste à 24 mA.'
      )
    ];
  }
});
tp('secu2', {
  t: 'La tension fantôme',
  h: [
    'Un fil débranché longe un fil sous tension. Ton multimètre affiche 100 V dessus. Pourquoi ?',
    'Les deux fils côte à côte forment un condensateur, et l’appareil est trop sensible',
    'Le disjoncteur a été mal coupé',
    'Le multimètre est en panne'
  ],
  v: {
    e: [
      'Le fil testé',
      '',
      [
        [0, 'débranché'],
        [1, 'sous tension']
      ]
    ],
    L: ['Longueur côte à côte', 'm', [5, 10, 20, 50]],
    Z: [
      'Appareil',
      '',
      [
        [5e4, 'VAT'],
        [1e7, 'multimètre']
      ]
    ]
  },
  f: s => {
    const y = 314 * 50e-12 * s.L;
    return { V: s.e ? 230 : (230 * y) / Math.hypot(1 / s.Z, 2 * y) };
  },
  r: [['V', 'L’appareil indique', 'V', 0, (s, r) => (!s.e && r.V > 50 ? 'ko' : 'ok')]],
  g: ['L', 'V', { max: 230 }],
  sc: (s, r) =>
    `${tpFil('M20 48H340', TPC.L, 0.5, 9)}${tpT(28, 34, 'fil voisin, 230 V', 12, TPC.d, 'start')}${flL(s.e ? 'M20 104H300' : 'M58 104H300', '#ff9d5c', 9)}${s.e ? '' : flL('M20 104H38', '#5b6da8', 9)}${tpT(28, 128, s.e ? 'branché' : 'débranché', 12, TPC.d, 'start')}${s.e ? '' : Array.from({ length: Math.max(2, Math.round(s.L / 6)) }, (_, i) => flL(`M${84 + (i * 200) / Math.max(2, Math.round(s.L / 6))} 60V92`, '#9ab4ff', 2, 'stroke-dasharray="3 5"')).join('')}${flL('M300 104V140', '#2a2f42', 5)}${tpEcran(292, 166, s.Z > 1e6 ? 'multimètre' : 'VAT', tpFr(r.V, 0) + ' V', r.V > 50 ? '#ffd0c8' : '#cfe8d2', 104)}${tpT(120, 172, s.e ? 'Le fil est vraiment dangereux.' : 'Personne ne l’alimente.', 13)}`,
  m: [
    [
      'Le fil est débranché. Trouve un réglage où l’appareil affiche quand même plus de 50 V.',
      (s, r) => !s.e && r.V > 50,
      'Laisse le fil débranché et change d’appareil.',
      (s, r) =>
        `${tpFr(r.V, 0)} V sur un fil mort. Le multimètre ne prend presque aucun courant : la moindre influence du voisin suffit.`
    ],
    [
      'Même fil débranché, 50 m côte à côte. Fais afficher la vérité.',
      s => !s.e && s.L === 50 && s.Z === 5e4,
      'Règle 50 m, puis prends l’appareil qui tire un vrai courant.',
      (s, r) => `${tpFr(r.V, 0)} V. Le VAT tire un peu de courant : la tension fantôme s’écroule.`
    ],
    [
      'Avec ce même VAT, montre qu’il voit bien un vrai danger.',
      s => s.e === 1 && s.Z === 5e4,
      'Garde le VAT, remets le fil sous tension.',
      '230 V, sans hésiter. Voilà pourquoi on teste le VAT avant et après sur une source connue.'
    ]
  ],
  l: [
    'Un appareil sensible voit aussi les fantômes',
    'Le calcul prend 50 pF par mètre entre les deux fils. Le multimètre, avec ses 10 MΩ, mesure cette influence. Le VAT, bien plus gourmand, ne garde que les vraies tensions.',
    'Pour travailler, on prouve l’absence de tension avec un VAT, jamais avec un multimètre. Et si un multimètre affiche 60 ou 100 V sans logique, pense à la tension fantôme avant d’accuser le disjoncteur.'
  ],
  a: () => [
    q(
      'Quel appareil prouve l’absence de tension ?',
      [
        'Un VAT conforme à la norme NF EN 61243-3',
        'Un multimètre de bonne marque',
        'Un tournevis testeur',
        'Un détecteur sans contact'
      ],
      'Le VAT est fait pour ça : sans réglage à choisir, sans fusible à oublier, et il ignore les tensions fantômes.'
    ),
    q(
      'Ton multimètre affiche 85 V sur une navette de va-et-vient inutilisée. Le plus probable ?',
      [
        'Une tension induite par les fils voisins',
        'Un neutre coupé au tableau',
        'Un court-circuit dans la boîte',
        'Une prise de terre trop forte'
      ],
      'La navette longe d’autres fils sur toute la gaine. Le VAT tranche en une seconde.'
    ),
    q(
      'Le VAT ne s’allume pas sur le fil. Que fais-tu avant de travailler ?',
      [
        'Je le reteste sur une source sous tension',
        'Je commence tout de suite',
        'Je touche du dos de la main',
        'Je contrôle au multimètre'
      ],
      'Un VAT mort ne s’allume pas non plus. Le deuxième test prouve qu’il marchait encore.'
    )
  ]
});
tp('secu3', {
  t: 'Le touret qui fume',
  h: [
    'Un touret reste enroulé avec un gros appareil au bout. Quel est le risque ?',
    'Le câble chauffe et la chaleur reste piégée dans les spires',
    'Le différentiel ne marche plus',
    'La tension monte au bout du câble'
  ],
  v: {
    P: ['Appareil branché', 'W', [500, 1000, 1500, 2000, 3000]],
    L: ['Longueur du touret', 'm', [10, 25, 40, 50]],
    d: [
      'Le touret',
      '',
      [
        [0, 'enroulé'],
        [1, 'déroulé']
      ]
    ]
  },
  f: s => {
    const I = s.P / 230,
      R = (2 * TP_RO * s.L) / 1.5;
    return { I, W: R * I * I, du: ((R * I) / 230) * 100, e: s.d ? 'à l’air libre' : 'piégée' };
  },
  r: [
    ['I', 'Courant', 'A', 1],
    ['W', 'Chaleur dans le câble', 'W', 0, (s, r) => (!s.d && r.W > 25 ? 'ko' : '')],
    ['du', 'Tension perdue', '%', 1, (s, r) => (r.du > 3 ? 'ko' : 'ok')]
  ],
  g: ['P', 'W', {}],
  sc: (s, r) => {
    const e = s.d ? r.W / 600 : r.W / 90,
      c = tpFeu(e);
    return `${flR(24, 24, 128, 152, 16, '#24315f')}${s.d ? `${flC(88, 100, 44, '#1b2650', 'stroke="#5b6da8" stroke-width="6"')}${flL('M88 144Q120 190 190 176T344 150', c, 7)}` : `${[56, 46, 36, 26].map(z => flC(88, 100, z, 'none', `stroke="${c}" stroke-width="8.5"`)).join('')}${flL('M88 156Q150 190 200 160', c, 7)}`}${flC(88, 100, 14, '#ffcf1a')}${tpT(88, 196, `3G1,5, ${s.L} m`, 12, TPC.d)}${tpBoite(208, 122, 124, 48, tpFr(s.P) + ' W', { f: '#3a2a16', s: '#ffcf1a', z: 15 })}${tpT(270, 46, 'chaleur ' + r.e, 14, s.d ? TPC.g : TPC.r)}${tpT(270, 82, tpFr(r.W, 0) + ' W', 26, e > 0.6 ? TPC.r : TPC.v)}${tpT(270, 102, 'dans le câble', 12, TPC.d)}`;
  },
  m: [
    [
      'Branche un chauffage de 3 000 W au bout de 40 m déroulés. Combien de watts perdus dans le câble ?',
      s => s.P === 3000 && s.L === 40 && s.d === 1,
      'Trois réglages : 3 000 W, 40 m, déroulé.',
      (s, r) =>
        `${tpFr(r.W, 0)} W : le câble devient lui-même un radiateur. Étalé, il évacue. Enroulé, il fondrait.`
    ],
    [
      'Même 40 m, mais enroulés. L’étiquette dit 1 000 W au plus. Respecte-la, au plus juste.',
      s => s.P === 1000 && s.L === 40 && s.d === 0,
      'Enroule le touret et descends à la puissance de l’étiquette.',
      (s, r) => `${tpFr(r.W, 0)} W seulement. Trois fois moins de puissance, neuf fois moins de chaleur.`
    ],
    [
      'Retour à 3 000 W, déroulé. Trouve la longueur qui garde la perte de tension sous 3 %.',
      (s, r) => s.P === 3000 && s.d === 1 && r.du < 3,
      'La perte suit la longueur : raccourcis.',
      '10 m. Pour une forte puissance loin, on change de section, pas de touret.'
    ]
  ],
  l: [
    'Chaleur = R × I²',
    'Le courant compte au carré : puissance double, chaleur quadruple. Et plus le câble est long, plus il résiste.',
    'On déroule toujours le touret en entier. Il porte deux puissances sur son étiquette, enroulé et déroulé : souvent autour de 1 000 W et 3 000 W pour du 1,5 mm².'
  ],
  a: () => {
    const R = pick([0.6, 0.8, 1.2]),
      I = pick([5, 8, 10]);
    return [
      num(
        `Une rallonge présente ${tpFr(R)} Ω aller-retour. ${I} A y passent. Chaleur produite, en watts ?`,
        R * I * I,
        'W',
        0.03,
        `P = R × I² = ${tpFr(R)} × ${I}² = ${tpFr(R * I * I, 1)} W.`
      ),
      q(
        'Le courant passe de 5 A à 10 A dans le même câble. La chaleur…',
        ['est multipliée par quatre', 'double', 'ne change pas', 'est multipliée par dix'],
        'Le courant est au carré : 2² = 4.'
      ),
      q(
        'Un compagnon branche une bétonnière sur un touret enroulé « pour gagner du temps ». Tu fais quoi ?',
        [
          'Je déroule tout le câble avant la mise en marche',
          'Je laisse, le disjoncteur veille',
          'Je pose le touret à l’ombre',
          'Je prends un différentiel plus sensible'
        ],
        'Le disjoncteur 16 A laisse passer 13 A sans rien dire, alors que les spires, elles, fondent.'
      )
    ];
  }
});
tp('secu4', {
  t: 'La course contre le cœur',
  h: [
    'À quoi sert vraiment un différentiel 30 mA quand quelqu’un touche une phase ?',
    'Il coupe assez vite pour que le cœur ne parte pas en fibrillation',
    'Il limite le courant à 30 mA',
    'Il empêche de sentir la secousse'
  ],
  v: {
    I: ['Courant dans le corps', 'mA', [10, 30, 50, 100, 200, 400], 3],
    d: [
      'Différentiel 30 mA',
      '',
      [
        [0, 'absent'],
        [1, 'présent']
      ]
    ]
  },
  f: s => {
    const t = Math.min(10, s.d ? l3Ddr(s.I / 1000, 0.03) : Infinity),
      c = l3C1(t);
    return {
      t,
      tx: t >= 10 ? 'ne coupe pas' : tpFr(t * 1000, 0) + ' ms',
      c,
      m: s.I < c ? 'sous la courbe' : 'au-dessus'
    };
  },
  r: [
    ['tx', 'Durée du passage', '', 0, (s, r) => (r.t >= 10 ? 'ko' : 'ok')],
    ['c', 'Seuil du cœur pour cette durée', 'mA', 0],
    ['m', 'Ce courant est', '', 0, (s, r) => (s.I < r.c ? 'ok' : 'ko')]
  ],
  g: ['I', 't', { n: 'Durée du passage', u: 's', log: 1 }],
  sc: (s, r) => {
    const X = t => 60 + ((Math.log10(t) + 2) / 3) * 280,
      Y = i => 176 - ((Math.log10(i) - 1) / 1.8) * 146,
      T0 = [0.01, 0.04, 0.1, 0.2, 0.3, 0.5, 0.8, 1, 2, 4, 10];
    return `${flP(`M${T0.map(t => `${X(t).toFixed(0)} ${Y(l3C1(t)).toFixed(0)}`).join('L')}V30H${X(0.01)}Z`, '#ff6b5e', 'opacity=".2"')}${flL(`M${T0.map(t => `${X(t).toFixed(0)} ${Y(l3C1(t)).toFixed(0)}`).join('L')}`, TPC.r, 3)}${tpAxes(60, 176, 284, 146)}${[10, 30, 100, 400].map(i => tpT(54, Y(i) + 4, i, 10.5, TPC.d, 'end')).join('')}${[
      [0.01, '10 ms'],
      [0.1, '0,1 s'],
      [1, '1 s'],
      [10, '10 s']
    ]
      .map(([t, x]) => tpT(X(t), 192, x, 10.5, TPC.d))
      .join(
        ''
      )}${tpT(20, 22, 'mA', 11, TPC.v)}${tpT(250, 48, 'fibrillation possible', 12, '#ffb3aa')}${flL(`M60 ${Y(s.I)}H${X(r.t)}`, '#fff', 3, 'stroke-dasharray="4 6"')}${flC(X(r.t), Y(s.I), 9, s.I < r.c ? TPC.g : TPC.r, 'stroke="#fff" stroke-width="3"')}`;
  },
  m: [
    [
      'Sans différentiel, trouve le plus petit courant qui passe au-dessus de la courbe.',
      (s, r, M) => !s.d && M.min('I', (q, x) => x >= q.c),
      'Descends le courant tant que le point reste dans la zone rouge.',
      '50 mA suffisent si rien ne coupe : à peine le courant d’une ampoule LED.'
    ],
    [
      'Avec le différentiel, trouve le plus fort courant qui reste sous la courbe.',
      (s, r, M) => s.d === 1 && M.max('I', (q, x) => x < q.c),
      'Ajoute le différentiel et monte le courant.',
      (s, r) =>
        `${s.I} mA, et le point reste dehors : coupé en ${r.tx}. La secousse est violente, mais très courte.`
    ],
    [
      'Trouve un courant qui bloque la main sans faire déclencher le 30 mA.',
      s => s.d === 1 && s.I === 10,
      'Il faut rester sous le seuil du différentiel.',
      '10 mA : la main peut se crisper sur le fil et rien ne coupe. C’est à toi de couper avant de secourir.'
    ]
  ],
  l: [
    'Le danger, c’est le courant et sa durée',
    'Le différentiel ne limite pas le courant : il limite le temps. En dessous de 30 mA, il a le droit de ne rien faire.',
    'Une victime encore accrochée : coupe d’abord, au disjoncteur ou à l’arrêt d’urgence. Ne la touche pas avant. Puis alerte : 15, 18 ou 112.'
  ],
  a: () => [
    q(
      '200 mA traversent quelqu’un pendant 1 seconde. Le danger ?',
      [
        'Fibrillation possible : c’est mortel',
        'Un simple picotement',
        'Aucun, le courant est alternatif',
        'Seulement une brûlure à la main'
      ],
      'Pour 1 s, la courbe passe vers 50 mA. À 200 mA, on est très au-dessus.'
    ),
    q(
      'Un collègue est crispé sur un fil. Ton premier geste ?',
      ['Couper l’alimentation', 'Le tirer par le bras', 'Appeler le client', 'Lui jeter de l’eau'],
      'Tant que le courant passe, celui qui touche la victime devient la deuxième victime.'
    ),
    q(
      'Un différentiel 30 mA protège-t-il quelqu’un qui touche phase et neutre à la fois ?',
      [
        'Non : le courant revient par le neutre, il ne voit rien',
        'Oui, toujours',
        'Oui, si la terre est bonne',
        'Oui, mais plus lentement'
      ],
      'Pour lui, la personne est un appareil comme un autre.'
    )
  ]
});
tp('secu5', {
  t: 'Le condensateur qui attend',
  h: [
    'Une armoire de variateur est coupée et cadenassée. Peut-on toucher tout de suite ?',
    'Non : les condensateurs gardent leur tension un moment',
    'Oui, elle est consignée',
    'Oui, si le voyant est éteint'
  ],
  v: {
    C: ['Condensateur', 'µF', [10, 47, 100, 470, 1000], 3],
    R: [
      'Résistance de décharge',
      '',
      [
        [1e4, '10 kΩ'],
        [4.7e4, '47 kΩ'],
        [1e5, '100 kΩ'],
        [4.7e5, '470 kΩ'],
        [1e6, '1 MΩ']
      ],
      2
    ],
    t: [
      'Attente après coupure',
      '',
      [
        [0, '0 s'],
        [10, '10 s'],
        [30, '30 s'],
        [60, '1 min'],
        [120, '2 min'],
        [300, '5 min'],
        [600, '10 min']
      ]
    ]
  },
  f: s => {
    const U = 325 * Math.exp(-s.t / (s.R * s.C * 1e-6));
    return { U, T: s.R * s.C * 1e-6, E: 0.5 * s.C * 1e-6 * U * U };
  },
  r: [
    ['U', 'Tension restante', 'V', 0, (s, r) => (r.U >= 50 ? 'ko' : 'ok')],
    ['T', 'Constante de temps R × C', 's', 1],
    ['E', 'Énergie restante', 'J', 1]
  ],
  g: ['t', 'U', { lim: 50, limT: '50 V', cat: 1 }],
  sc: (s, r) =>
    `${flR(40, 56, 92, 124, 14, '#24315f', 'stroke="#5b6da8" stroke-width="3"')}<clipPath id="tpcc"><rect x="44" y="60" width="84" height="116" rx="11"/></clipPath><g clip-path="url(#tpcc)">${flR(40, 180 - (120 * r.U) / 325, 92, 130, 0, r.U >= 50 ? TPC.r : TPC.g, 'opacity=".85"')}</g>${flL('M70 56V34M102 56V34', '#c9ccd4', 7)}${tpT(86, 126, tpFr(r.U, 0) + ' V', 22, '#fff')}${tpT(86, 150, tpFr(s.C) + ' µF', 12, '#fff')}${flL('M102 38H196V84M196 148V190H70V178', '#7f90c6', 4)}${flR(182, 84, 28, 64, 6, '#e0b04a')}${tpT(216, 120, tpEt(TP.secu5, 'R', s.R), 13, TPC.t, 'start')}${flC(296, 70, 34, '#fff', 'stroke="#5b6da8" stroke-width="4"')}${flL(`M296 70L${296 + 24 * Math.sin((s.t / 600) * 6.28)} ${70 - 24 * Math.cos((s.t / 600) * 6.28)}`, '#14204a', 4)}${flC(296, 70, 4, '#14204a')}${tpT(296, 124, tpEt(TP.secu5, 't', s.t), 15, TPC.v)}`,
  m: [
    [
      '470 µF déchargés par 100 kΩ : quelle attente la plus courte pour passer sous 50 V ?',
      (s, r, M) => s.C === 470 && s.R === 1e5 && M.min('t', q => q.U < 50),
      'Garde 470 µF et 100 kΩ. Allonge l’attente jusqu’à passer sous 50 V.',
      'Deux minutes. Après une minute, il restait encore 91 V.'
    ],
    [
      'Trouve un montage où il reste plus de 200 V au bout d’une minute.',
      (s, r) => s.t === 60 && r.U > 200,
      'Grosse résistance, gros condensateur : la décharge devient très lente.',
      (s, r) =>
        `${tpFr(r.U, 0)} V au bout d’une minute. Une résistance de décharge vieillie ou coupée, et l’armoire reste un piège.`
    ],
    [
      '470 µF, et tu ne veux attendre que 30 s. Trouve la résistance qui le permet.',
      (s, r) => s.C === 470 && s.t === 30 && r.U < 50,
      'Une résistance plus faible vide plus vite.',
      '10 kΩ : la constante de temps tombe à 4,7 s.'
    ]
  ],
  l: [
    'Après 5 × R × C, il ne reste presque rien',
    'La tension baisse vite, puis de plus en plus lentement. Une fois R × C, il reste 37 %. Cinq fois, moins de 1 %.',
    'Sur un variateur ou un onduleur, attends le temps écrit sur l’appareil, puis vérifie l’absence de tension en continu. Le cadenas n’arrête pas un condensateur.'
  ],
  a: () => {
    const C = pick([100, 220, 470]),
      R = pick([10, 47, 100]);
    return [
      num(
        `R = ${R} kΩ, C = ${C} µF. Constante de temps R × C, en secondes ?`,
        (R * C) / 1000,
        's',
        0.03,
        `${R} 000 × 0,000${C === 100 ? '1' : C === 220 ? '22' : '47'} = ${tpFr((R * C) / 1000, 1)} s.`
      ),
      num(
        `Avec cette constante de temps de ${tpFr((R * C) / 1000, 1)} s, au bout de combien de secondes peut-on dire que c’est vide (5 fois) ?`,
        (R * C) / 200,
        's',
        0.03,
        `5 × ${tpFr((R * C) / 1000, 1)} = ${tpFr((R * C) / 200, 1)} s. On vérifie quand même.`
      ),
      q(
        'L’étiquette du variateur dit « attendre 5 minutes ». Tu as attendu. Et maintenant ?',
        [
          'Je vérifie l’absence de tension, en continu aussi',
          'Je touche, c’est écrit',
          'J’attends encore 5 minutes',
          'Je court-circuite avec un tournevis'
        ],
        'La résistance de décharge peut être coupée : seule la mesure le dira.'
      )
    ];
  }
});

// ---------- installation ----------
tp('ins1', {
  t: 'Deux lampes : série ou dérivation ?',
  h: [
    'Tu branches deux lampes 230 V l’une après l’autre, sur le même fil. Que vois-tu ?',
    'Elles éclairent toutes les deux très faiblement',
    'Elles éclairent normalement',
    'La première éclaire, la seconde non'
  ],
  v: {
    m: [
      'Montage',
      '',
      [
        [0, 'en série'],
        [1, 'en dérivation']
      ]
    ],
    n: ['Nombre de lampes', '', [1, 2, 3, 4]]
  },
  f: s => {
    const R = (230 * 230) / 60,
      U = s.m ? 230 : 230 / s.n;
    return { U, P: (U * U) / R, I: s.m ? (s.n * 230) / R : 230 / (R * s.n) };
  },
  r: [
    ['U', 'Tension par lampe', 'V', 0],
    ['P', 'Puissance par lampe', 'W', 0],
    ['I', 'Courant total', 'A', 2]
  ],
  g: ['n', 'I', {}],
  sc: (s, r) => {
    const e = r.P / 60,
      v = Math.min(1, r.I);
    if (!s.m) {
      const X = Array.from({ length: s.n }, (_, i) => 180 + (i - (s.n - 1) / 2) * 66);
      return `${tpFil('M40 40V96H320V40', TPC.L, v)}${X.map(x => flR(x - 21, 86, 42, 20, 0, '#111b3d') + tpLampe(x, 96, e) + tpT(x, 146, tpFr(r.U, 0) + ' V', 14)).join('')}${tpT(40, 30, 'phase', 12, TPC.L)}${tpT(320, 30, 'neutre', 12, TPC.N)}${tpT(180, 188, 'la tension se partage', 13, TPC.d)}`;
    }
    const X = Array.from({ length: s.n }, (_, i) => 84 + i * 76);
    return `${tpFil(`M20 34H${X[s.n - 1]}`, TPC.L, v)}${tpFil(`M${X[s.n - 1]} 172H20`, TPC.N, v)}${X.map(x => tpFil(`M${x} 34V172`, TPC.d, 0.3, 4) + tpLampe(x, 88, e, 16) + flR(x - 23, 132, 46, 20, 5, '#111b3d') + tpT(x, 147, tpFr(r.U, 0) + ' V', 13)).join('')}${tpT(24, 24, 'phase', 12, TPC.L, 'start')}${tpT(24, 194, 'neutre', 12, TPC.N, 'start')}`;
  },
  m: [
    [
      'Fais éclairer deux lampes à pleine puissance.',
      s => s.m === 1 && s.n === 2,
      'Chaque lampe doit recevoir ses 230 V.',
      'En dérivation, chaque lampe a sa phase et son neutre : 230 V pour chacune.'
    ],
    [
      'Fais une guirlande où chaque lampe ne reçoit que 115 V.',
      s => !s.m && s.n === 2,
      '115 V, c’est la moitié de 230 : partage en deux.',
      (s, r) => `${tpFr(r.P, 0)} W au lieu de 60 : la moitié de la tension, le quart de la puissance.`
    ],
    [
      'Fais dépasser 1 A au départ du circuit.',
      (s, r) => r.I > 1,
      'En dérivation, les courants s’ajoutent.',
      (s, r) => `${tpFr(r.I, 2)} A : quatre fois 0,26 A. C’est ce total que voit le disjoncteur.`
    ]
  ],
  l: [
    'Dérivation : même tension, les courants s’ajoutent',
    'En série, c’est l’inverse : même courant, la tension se partage. Le labo prend des lampes à filament de 60 W dont la résistance ne bouge pas.',
    'Dans une maison, tout est en dérivation. Si deux lampes éclairent faiblement ensemble, cherche un neutre pris au mauvais endroit : elles sont en série.'
  ],
  a: () => {
    const n = pick([2, 5, 10]);
    return [
      num(
        `${n} lampes identiques en série sur 230 V. Tension sur chacune, en volts ?`,
        230 / n,
        'V',
        0.03,
        `La tension se partage : 230 ÷ ${n} = ${tpFr(230 / n, 1)} V.`
      ),
      num(
        'Trois appareils en dérivation tirent 2 A, 4 A et 3 A. Courant au départ, en ampères ?',
        9,
        'A',
        0.02,
        'En dérivation les courants s’ajoutent : 2 + 4 + 3 = 9 A.'
      ),
      q(
        'Une lampe grille dans un montage en dérivation. Les autres ?',
        [
          'Continuent d’éclairer normalement',
          'S’éteignent toutes',
          'Éclairent plus fort',
          'Éclairent moitié moins'
        ],
        'Chaque lampe a son propre chemin. En série, tout se serait éteint.'
      )
    ];
  }
});
tp('ins2', {
  t: 'Le secret du va-et-vient',
  h: [
    'Un va-et-vient : les deux boutons sont vers le bas et la lampe est allumée. Tu bascules le premier, puis le second. À la fin ?',
    'Elle est rallumée',
    'Elle est éteinte',
    'Ça dépend du fil de phase'
  ],
  v: {
    A: [
      'Bouton de l’entrée',
      '',
      [
        [0, 'bas'],
        [1, 'haut']
      ]
    ],
    B: [
      'Bouton du fond',
      '',
      [
        [0, 'bas'],
        [1, 'haut']
      ],
      1
    ],
    P: [
      'Permutateur au milieu',
      '',
      [
        [0, 'absent'],
        [1, 'droit'],
        [2, 'croisé']
      ]
    ]
  },
  f: s => ({
    on: (s.A === s.B) !== (s.P === 2) ? 1 : 0,
    l: (s.A === s.B) !== (s.P === 2) ? 'allumée' : 'éteinte',
    n: s.A ? 'celle du haut' : 'celle du bas'
  }),
  r: [
    ['l', 'La lampe est', '', 0, (s, r) => (r.on ? 'ok' : '')],
    ['n', 'Navette sous tension', '', 0]
  ],
  g: ['B', 'on', { n: 'Lampe allumée', max: 1 }],
  sc: (s, r) => {
    const y = z => (z ? 74 : 122),
      vif = z => (s.A === z ? TPC.v : '#3a4a86'),
      cr = s.P === 2,
      ap = z => ((cr ? 1 - s.A : s.A) === z ? TPC.v : '#3a4a86'),
      bt = (x, u, n) =>
        `${flL(`M${x} 98L${x + n * 34} ${y(u)}`, TPC.v, 5)}${flC(x, 98, 6, '#fff')}${flC(x + n * 34, 74, 5, '#dfe7ff')}${flC(x + n * 34, 122, 5, '#dfe7ff')}`;
    return `${tpFil('M14 98H60', TPC.v, r.on ? 0.6 : 0, 5)}${tpT(24, 84, 'phase', 11, TPC.L)}${
      s.P
        ? `${flL('M94 74H148', vif(1), 5)}${flL('M94 122H148', vif(0), 5)}${flL(cr ? 'M148 74L196 122' : 'M148 74H196', vif(1), 5)}${flL(cr ? 'M148 122L196 74' : 'M148 122H196', vif(0), 5)}${flL('M196 74H226', ap(1), 5)}${flL('M196 122H226', ap(0), 5)}${flR(140, 56, 64, 84, 10, 'none', 'stroke="#7f90c6" stroke-width="2" stroke-dasharray="5 5"')}${tpT(172, 160, 'permutateur', 11, TPC.d)}`
        : `${flL('M94 74H226', vif(1), 5)}${flL('M94 122H226', vif(0), 5)}${tpT(160, 64, 'navettes', 11, TPC.d)}`
    }${bt(60, s.A, 1)}${bt(260, s.B, -1)}${tpFil('M260 98H296', r.on ? TPC.v : '#3a4a86', r.on ? 0.6 : 0, 5)}${tpLampe(320, 98, r.on ? 0.9 : 0, 22)}${flL('M320 122V178H14', TPC.N, 5)}${tpT(28, 196, 'neutre', 11, TPC.N)}${tpT(60, 150, 'entrée', 12)}${tpT(262, 150, 'fond', 12)}`;
  },
  m: [
    [
      'La lampe est éteinte. Allume-la en ne touchant que le bouton du fond.',
      (s, r) => r.on && !s.A && !s.P,
      'Laisse l’entrée en bas, sans permutateur. Bascule le fond.',
      'Les deux boutons touchent la même navette : le courant passe.'
    ],
    [
      'Éteins-la depuis l’entrée, sans toucher au fond.',
      (s, r) => !r.on && s.A === 1 && !s.B && !s.P,
      'Fond en bas, et bascule l’entrée.',
      'Chacun est sur une navette différente : le chemin est coupé.'
    ],
    [
      'Ajoute un permutateur. Allume avec l’entrée en haut et le fond en bas.',
      (s, r) => r.on && s.A === 1 && !s.B && s.P,
      'Le permutateur doit croiser les navettes.',
      'Croisé, il échange les deux navettes. Autant de permutateurs que tu veux : chaque commande reste valable.'
    ]
  ],
  l: [
    'Chaque commande inverse l’état de la lampe',
    'Peu importe qu’un bouton soit en haut ou en bas : il n’y a pas de position « allumé ». Seul compte le nombre de basculements.',
    'Deux points de commande : deux va-et-vient. Trois et plus : on ajoute des permutateurs entre les deux, ou on passe au télérupteur, plus simple à câbler.'
  ],
  a: () => {
    const n = pick([3, 4, 5]);
    return [
      q(
        `La lampe est éteinte. On bascule ${n} boutons du même va-et-vient avec permutateurs. Elle est…`,
        n % 2 ? ['allumée', 'éteinte', 'à moitié allumée'] : ['éteinte', 'allumée', 'à moitié allumée'],
        `${n} inversions : ${n % 2 ? 'un nombre impair change' : 'un nombre pair ramène'} l’état de départ.`
      ),
      num(
        `Il faut ${n} points de commande avec des navettes. Combien de permutateurs ?`,
        n - 2,
        '',
        0,
        `Deux va-et-vient aux extrémités, et ${n - 2} permutateur${n > 3 ? 's' : ''} entre les deux.`
      ),
      q(
        'Combien de fils entre les deux boutons d’un va-et-vient, sans compter la terre ni le neutre ?',
        ['Deux navettes', 'Une navette', 'Trois navettes', 'Aucun'],
        'Les deux navettes offrent deux chemins. Un seul est sous tension à la fois.'
      )
    ];
  }
});
tp('ins3', {
  t: 'D’où sortent 16, 20 et 32 A ?',
  h: [
    'Pourquoi 20 A en 2,5 mm² mais seulement 16 A en 1,5 mm² ?',
    'Pour que chaque mètre de fil chauffe à peu près pareil',
    'Parce que le 2,5 mm² est plus long',
    'Pour vendre plus de cuivre'
  ],
  v: {
    S: ['Section du fil', 'mm²', [1.5, 2.5, 4, 6, 10]],
    I: ['Courant', 'A', [6, 10, 16, 20, 25, 32, 40], 1]
  },
  f: s => ({ q: (TP_RO * s.I * s.I) / s.S, r: (TP_RO / s.S) * 1000 }),
  r: [
    ['q', 'Chaleur par mètre de fil', 'W', 2, (s, r) => (r.q > 3.9 ? 'ko' : 'ok')],
    ['r', 'Résistance d’un mètre', 'mΩ', 1]
  ],
  g: ['I', 'q', { lim: 3.9, limT: 'chaleur du 1,5 mm² à 16 A' }],
  sc: (s, r) => {
    const w = 10 + Math.sqrt(s.S) * 15,
      c = tpFeu((r.q - 1) / 8);
    return `${flR(20, 84 - w * 0.85, 320, w * 1.7, w * 0.85, '#2a3766')}${flR(20, 84 - w / 2, 320, w, 4, c)}${Array.from({ length: Math.min(9, Math.round(r.q * 1.4)) }, (_, i) => flL(`M${48 + i * 33} ${84 - w * 0.95 - 4}q7 -8 0 -15t0 -14`, c, 3, 'opacity=".85"')).join('')}<path d="M24 84H336" class="tp-co" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 14" style="--v:${(2.6 - s.I / 20).toFixed(2)}s"/>${tpT(180, 146, `${tpFr(s.S)} mm², ${s.I} A`, 15)}${tpBarre(40, 172, 280, Math.min(r.q, 12), 12, { lim: 3.84, c: r.q > 3.9 ? TPC.r : TPC.g, t: 'chaleur par mètre' })}`;
  },
  m: [
    [
      'Prends du 1,5 mm² à son maximum, 16 A, et note la chaleur.',
      s => s.S === 1.5 && s.I === 16,
      '1,5 mm² et 16 A.',
      '3,84 W par mètre et par fil. Retiens ce chiffre : il va servir de repère.'
    ],
    [
      'Passe à 20 A. Quelle est la plus petite section qui ne chauffe pas plus que ça ?',
      (s, r, M) => s.I === 20 && M.min('S', q => q.q <= 3.9),
      'Règle 20 A et augmente la section jusqu’à passer sous 3,9 W.',
      '2,5 mm² : 3,6 W par mètre. Voilà d’où vient le couple 2,5 mm² et 20 A.'
    ],
    [
      'Une plaque demande 32 A. La plus petite section, toujours sous 3,9 W par mètre ?',
      (s, r, M) => s.I === 32 && M.min('S', q => q.q <= 3.9),
      'Règle 32 A et cherche.',
      '6 mm², et l’on retrouve pile 3,84 W. La norme n’a rien d’arbitraire.'
    ]
  ],
  l: [
    'Chaleur par mètre = 0,0225 × I² ÷ S',
    'Le fil peut supporter une certaine chaleur avant que son isolant vieillisse. Les couples 1,5 mm² et 16 A, 2,5 mm² et 20 A, 6 mm² et 32 A tombent tous au même niveau.',
    'Un disjoncteur trop gros ne protège plus le fil. On ne met jamais un 20 A sur du 1,5 mm² « parce que ça saute ».'
  ],
  a: () => {
    const [S, I] = pick([
      [1.5, 10],
      [2.5, 16],
      [4, 25],
      [6, 25]
    ]);
    return [
      num(
        `${I} A dans du ${tpFr(S)} mm². Chaleur par mètre de fil, en watts ?`,
        (0.0225 * I * I) / S,
        'W',
        0.04,
        `0,0225 × ${I}² ÷ ${tpFr(S)} = ${tpFr((0.0225 * I * I) / S, 2)} W.`
      ),
      q(
        'Un client a mis un disjoncteur 20 A sur des prises en 1,5 mm². Le risque ?',
        [
          'Le fil peut chauffer au-delà de ce qu’il supporte sans que rien ne coupe',
          'Le disjoncteur va sauter sans arrêt',
          'La tension va baisser de moitié',
          'Aucun'
        ],
        'À 20 A, le 1,5 mm² chauffe à 6 W par mètre, une fois et demie son repère.'
      ),
      q(
        'Circuit de cuisson en 6 mm² : quel disjoncteur au plus ?',
        ['32 A', '40 A', '20 A', '63 A'],
        '6 mm² et 32 A : le couple de la plaque de cuisson.'
      )
    ];
  }
});
tp('ins4', {
  t: 'La liaison qui rend le bain sûr',
  h: [
    'Pourquoi relier ensemble les tuyaux, le bac et le radiateur d’une salle de bains ?',
    'Pour qu’il n’y ait jamais de tension entre deux métaux que l’on touche',
    'Pour faire sauter le disjoncteur plus vite',
    'Pour chauffer moins vite'
  ],
  v: {
    l: [
      'Liaison équipotentielle',
      '',
      [
        [0, 'absente'],
        [1, 'posée']
      ]
    ],
    d: [
      'Défaut sur le robinet',
      '',
      [
        [500, 'franc'],
        [2000, 'moyen'],
        [1e4, 'faible']
      ],
      1
    ],
    p: [
      'La personne',
      '',
      [
        [2000, 'sèche'],
        [1000, 'mouillée'],
        [500, 'dans l’eau']
      ]
    ]
  },
  f: s => {
    const Rp = s.l ? 1 / (1 / 0.05 + 1 / s.p) : s.p,
      U = (230 * Rp) / (s.d + Rp);
    return { U, I: (U / s.p) * 1000 };
  },
  r: [
    ['U', 'Entre robinet et bonde', 'V', 2, (s, r) => (r.U > 12 ? 'ko' : 'ok')],
    ['I', 'Dans le corps', 'mA', 1, (s, r) => (r.I >= 30 ? 'ko' : r.I < 0.5 ? 'ok' : '')]
  ],
  g: ['p', 'I', { lim: 30, limT: '30 mA' }],
  sc: (s, r) =>
    `${flP('M96 110H290V150Q290 178 262 178H124Q96 178 96 150Z', '#e9eef9')}${flP('M104 118H282V148Q282 170 260 170H126Q104 170 104 148Z', '#3f8fe0', 'opacity=".75"')}${tpCorps(196, 150, r.I < 0.5 ? 0 : r.I / 200, r.I >= 30 ? TPC.r : TPC.v)}${flL('M56 20V86Q56 96 68 96H120V104', r.U > 12 ? '#ff8a5c' : '#c9ccd4', 9)}${tpT(66, 14, 'robinet', 12, TPC.d, 'start')}${flL('M262 172V204', '#c9ccd4', 9)}${tpT(352, 194, 'bonde : terre', 12, TPC.d, 'end')}${flP('M22 40l16 -4l-6 14l14 -2l-24 30l6 -20l-12 2z', TPC.r)}${s.l ? `${flL('M56 60H20V198H258', '#2e9d57', 6)}<path d="M56 60H20V198H258" fill="none" stroke="#ffd400" stroke-width="3" stroke-dasharray="9 8"/>${flC(56, 60, 7, TPC.v)}${flC(260, 198, 7, TPC.v)}` : ''}${tpT(306, 60, tpFr(r.U, r.U < 1 ? 2 : 0) + ' V', 20, r.U > 12 ? TPC.r : TPC.g)}`,
  m: [
    [
      'Sans liaison, trouve la situation la plus dangereuse.',
      s => !s.l && s.d === 500 && s.p === 500,
      'Défaut franc, et la personne qui résiste le moins.',
      (s, r) => `${tpFr(r.I, 0)} mA entre une main sur le robinet et les pieds dans l’eau.`
    ],
    [
      'Garde ce défaut et cette personne. Rends la pièce sûre.',
      s => s.l === 1 && s.d === 500 && s.p === 500,
      'Ne change que la liaison.',
      '0,02 V. Le défaut existe toujours, mais robinet et bonde sont au même potentiel : plus rien ne pousse le courant.'
    ],
    [
      'Sans liaison, trouve un cas où la personne dans l’eau reste sous 30 mA.',
      (s, r) => !s.l && s.p === 500 && r.I < 30,
      'Un défaut plus faible, peut-être ?',
      (s, r) =>
        `${tpFr(r.I, 0)} mA : pas mortel tout de suite, mais la main peut rester crispée. On ne compte pas sur la chance.`
    ]
  ],
  l: [
    'Même potentiel, pas de courant',
    'La liaison ne supprime pas le défaut. Elle met tous les métaux au même niveau, comme un oiseau posé sur un seul fil.',
    'On relie les canalisations métalliques, le corps du bac ou de la baignoire s’il est en métal, les huisseries métalliques et le radiateur à eau. En 2,5 mm² sous conduit, en 4 mm² sinon. Les tuyaux en plastique ne se relient pas.'
  ],
  a: () => [
    q(
      'Le client a des tuyaux en PER et une baignoire en acrylique. Que relies-tu ?',
      [
        'Seulement les éléments métalliques présents',
        'Les tuyaux en PER',
        'Rien, donc pas de terre non plus',
        'La baignoire en acrylique'
      ],
      'Le plastique ne conduit pas. Mais une huisserie ou un radiateur en métal compte toujours.'
    ),
    num(
      '0,05 Ω entre deux tuyaux reliés, 0,4 A de défaut. Tension entre eux, en millivolts ?',
      20,
      'mV',
      0.03,
      'U = R × I = 0,05 × 0,4 = 0,02 V, soit 20 mV.'
    ),
    q(
      'La liaison équipotentielle remplace-t-elle le différentiel 30 mA ?',
      [
        'Non : l’un égalise, l’autre coupe, il faut les deux',
        'Oui, dans les volumes 0 et 1',
        'Oui, si elle fait moins de 0,1 Ω',
        'Oui, en rénovation'
      ],
      'Deux protections qui ne font pas le même travail.'
    )
  ]
});
tp('ins5', {
  t: 'Quel abonnement pour cette maison ?',
  h: [
    'Une maison a 20 kW d’appareils. Faut-il un abonnement de 20 kVA ?',
    'Non : tout ne marche jamais en même temps',
    'Oui, sinon le compteur coupe',
    'Oui, c’est la norme'
  ],
  v: {
    A: ['Abonnement', 'kVA', [6, 9, 12]],
    c: ['Chauffage', 'kW', [0, 2, 4, 6]],
    k: ['Plaque et four', 'kW', [0, 3, 6]],
    e: ['Chauffe-eau', 'kW', [0, 2]]
  },
  f: s => {
    const P = s.c + s.k + s.e;
    return { P, I: (P * 1000) / 230, m: s.A - P, z: P > s.A ? 'coupe' : 'tient' };
  },
  r: [
    ['P', 'Puissance appelée', 'kW', 1, (s, r) => (r.m < 0 ? 'ko' : 'ok')],
    ['I', 'Courant', 'A', 0],
    ['z', 'Le compteur', '', 0, (s, r) => (r.m < 0 ? 'ko' : 'ok')]
  ],
  g: ['c', 'P', { n: 'Puissance', u: 'kW', lim: 9, limT: '9 kVA' }],
  sc: (s, r) => {
    let y = 178;
    const bl = (v, c, t) => {
      if (!v) return '';
      const h = v * 11;
      y -= h;
      return `${flR(126, y, 96, h - 2, 4, c)}${flT(174, y + h / 2 + 4, `${t}, ${v} kW`, 11)}`;
    };
    return `${flR(120, 10, 108, 172, 8, '#1b2650')}${bl(s.e, '#4aa8ff', 'eau')}${bl(s.c, '#ff9d5c', 'chauffage')}${bl(s.k, '#ffcf1a', 'cuisson')}${flL(`M108 ${178 - s.A * 11}H240`, r.m < 0 ? TPC.r : '#fff', 4)}${tpT(100, 182 - s.A * 11, `${s.A} kVA`, 14, '#fff', 'end')}${tpBoite(258, 64, 84, 66, r.m < 0 ? 'coupé' : 'OK', { c: r.m < 0 ? TPC.r : TPC.g, z: 18 })}${tpT(300, 150, r.m < 0 ? `trop de ${-r.m} kW` : `reste ${r.m} kW`, 12, TPC.d)}${tpT(174, 200, 'en même temps', 12, TPC.d)}`;
  },
  m: [
    [
      'En 6 kVA, fais couper le compteur avec seulement deux usages en marche.',
      (s, r) => s.A === 6 && r.m < 0 && [s.c, s.k, s.e].filter(Boolean).length === 2,
      'Il faut dépasser 6 kW avec deux barres, la troisième à zéro.',
      (s, r) => `${r.P} kW pour 6 : le compteur coupe. Rien n’est en panne, c’est l’abonnement.`
    ],
    [
      'Soir d’hiver : 4 kW de chauffage, 3 kW de cuisson, 2 kW d’eau chaude. Le plus petit abonnement ?',
      (s, r, M) => s.c === 4 && s.k === 3 && s.e === 2 && M.min('A', q => q.m >= 0),
      'Additionne les trois, puis cherche l’abonnement juste au-dessus.',
      '9 kW : le 9 kVA tient, tout juste. Un délesteur ou l’eau chaude la nuit donnerait de l’air.'
    ],
    [
      'Le client refuse de payer plus que 6 kVA et garde ses 4 kW de chauffage. Que peut-il encore faire tourner, au plus ?',
      s => s.A === 6 && s.c === 4 && s.e === 2 && !s.k,
      'Il reste 2 kW. Quel usage tient dedans ?',
      'Le chauffe-eau, mais pas la cuisson. D’où le ballon en heures creuses : la nuit, la plaque est froide.'
    ]
  ],
  l: [
    'On dimensionne sur ce qui marche ensemble',
    'La puissance installée fait peur, la puissance appelée décide. Ici on compte 1 kVA pour 1 kW, ce qui est vrai pour du chauffage et de la cuisson.',
    'Avant de monter l’abonnement, regarde ce qui peut se décaler : ballon la nuit, délestage du chauffage pendant la cuisson, borne de recharge pilotée.'
  ],
  a: () => {
    const a = pick([1.5, 2, 2.5]),
      b = pick([3, 3.5]),
      t = a + b + 2;
    return [
      num(
        `En même temps : ${tpFr(a)} kW, ${tpFr(b)} kW et 2 kW en monophasé 230 V. Courant total, en ampères ?`,
        (t * 1000) / 230,
        'A',
        0.03,
        `${tpFr(t)} kW, soit ${tpFr(t * 1000)} ÷ 230 = ${tpFr((t * 1000) / 230, 1)} A.`
      ),
      num(
        'Un abonnement de 9 kVA en 230 V : quel courant au plus, en ampères ?',
        39.1,
        'A',
        0.03,
        '9 000 ÷ 230 = 39,1 A. Le réglage habituel est de 45 A.'
      ),
      q(
        'Le compteur coupe seulement le soir vers 19 h. Premier réflexe ?',
        [
          'Faire la liste de ce qui marche ensemble à cette heure',
          'Changer le compteur',
          'Chercher un court-circuit',
          'Remplacer le différentiel'
        ],
        'Une coupure à heure fixe sent la surcharge : cuisson, chauffage et four au même moment.'
      )
    ];
  }
});

// ---------- dépannage ----------
tp('dep1', {
  t: 'Qui a sauté, et pourquoi ?',
  h: [
    'Le différentiel est tombé, le disjoncteur est resté levé. Tu cherches quoi ?',
    'Un courant qui s’échappe vers la terre',
    'Trop d’appareils branchés',
    'Un court-circuit entre phase et neutre'
  ],
  v: {
    d: [
      'Le défaut',
      '',
      [
        [0, 'aucun'],
        [1, 'trop d’appareils'],
        [2, 'phase contre neutre'],
        [3, 'phase contre carcasse']
      ]
    ],
    p: [
      'Au tableau',
      '',
      [
        [1, 'C16 et 30 mA'],
        [0, 'C16 seul']
      ]
    ]
  },
  f: s => {
    const [L, N] = [
      [8, 8],
      [28, 28],
      [1500, 1500],
      [12.6, 8]
    ][s.d];
    return {
      L,
      N,
      D: (L - N) * 1000,
      q:
        s.d === 2
          ? 'le C16, aussitôt'
          : s.d === 1
            ? 'le C16, à chaud'
            : s.d === 3 && s.p
              ? 'le 30 mA'
              : 'rien'
    };
  },
  r: [
    ['L', 'Phase', 'A', 1],
    ['N', 'Neutre', 'A', 1],
    ['D', 'Différence', 'mA', 0, (s, r) => (r.D >= 30 ? 'ko' : '')],
    ['q', 'Ce qui coupe', '', 0, (s, r) => (s.d === 3 && !s.p ? 'ko' : '')]
  ],
  g: ['d', 'D', {}],
  sc: (s, r) => {
    const c = r.q !== 'rien',
      md = (x, t, off, k) =>
        `${flR(x, 44, 46, 92, 6, '#f3f6fc')}${flR(x + 12, 62, 22, 44, 4, '#14204a')}${flR(x + 14, off ? 84 : 64, 18, 20, 3, off ? '#8fa0cf' : '#ff6b5e')}${flT(x + 23, 126, t, 11)}${k ? flR(x - 4, 40, 54, 100, 9, 'none', 'stroke="#ffcf1a" stroke-width="4"') : ''}`;
    return `${tpFil('M10 66H250', TPC.L, c ? 0 : Math.min(1, r.L / 20), 7)}${tpFil('M250 114H10', TPC.N, c ? 0 : Math.min(1, r.N / 20), 7)}${s.p ? md(40, '30 mA', r.q === 'le 30 mA', r.q === 'le 30 mA') : ''}${md(104, 'C16', /C16/.test(r.q), /C16/.test(r.q))}${flR(250, 40, 92, 104, 12, '#c9d4f5')}${flR(262, 52, 68, 80, 8, s.d === 1 ? '#ff9d5c' : '#24315f')}${tpT(296, 97, s.d === 1 ? 'trop !' : 'appareil', 12, s.d === 1 ? '#14204a' : TPC.t)}${s.d === 2 ? flP('M242 62l16 12l-10 4l14 26l-20 -20l10 -4z', TPC.r) : ''}${s.d === 3 ? `${flP('M326 60l18 8l-10 6l16 20l-24 -16l10 -6z', TPC.r)}${tpFil('M296 144V186', TPC.T, 0.7, 7)}` : flL('M296 144V186', TPC.T, 7)}${tpT(276, 200, 'terre', 11, TPC.T, 'end')}${tpT(22, 178, s.d === 3 && !s.p ? 'La carcasse reste sous tension.' : c ? 'Coupé.' : 'Tout marche.', 14, s.d === 3 && !s.p ? TPC.r : TPC.t, 'start')}`;
  },
  m: [
    [
      'Fais tomber le différentiel, et lui seul.',
      s => s.d === 3 && s.p === 1,
      'Il compare la phase et le neutre. Il faut un courant qui parte ailleurs.',
      '4 600 mA manquent au retour : ils partent par la terre. Le disjoncteur, lui, ne voit que 12,6 A.'
    ],
    [
      'Fais couper le disjoncteur au bout d’un moment, sans aucune fuite.',
      s => s.d === 1,
      'La phase et le neutre restent égaux, mais trop chargés.',
      '28 A pour un C16 : sa partie thermique chauffe et finit par couper. Le client dira « ça tient un moment, puis ça saute ».'
    ],
    [
      'Montre le cas le plus dangereux : un défaut, et rien ne coupe.',
      s => s.d === 3 && !s.p,
      'Retire la protection qui voyait la fuite.',
      'La carcasse est sous tension et le C16 ne voit rien. C’est l’installation d’avant les 30 mA.'
    ]
  ],
  l: [
    'Différence : la terre. Trop, longtemps : la surcharge. D’un coup : le court-circuit',
    'Chaque protection raconte une histoire différente. Avant de démonter quoi que ce soit, regarde laquelle est tombée.',
    'Au téléphone, trois questions suffisent : quel module est baissé, est-ce qu’il tient quand on le relève, et depuis quel appareil ?'
  ],
  a: () => [
    q(
      'Le disjoncteur retombe à la seconde où on le relève, même tout débranché. Tu penses à…',
      [
        'Un court-circuit dans les fils ou une boîte',
        'Une surcharge',
        'Un abonnement trop faible',
        'Une ampoule grillée'
      ],
      'Instantané, sans appareil : le défaut est dans la ligne.'
    ),
    num(
      '7,45 A dans la phase, 7,40 A dans le neutre. La fuite, en mA ?',
      50,
      'mA',
      0.03,
      '7,45 − 7,40 = 0,05 A, soit 50 mA. Un 30 mA coupe.'
    ),
    q(
      'Le radiateur soufflant tourne 10 minutes puis tout s’éteint, disjoncteur baissé. Le plus probable ?',
      ['Une surcharge du circuit', 'Un défaut de terre', 'Une panne de secteur', 'Un neutre coupé'],
      'Le temps d’attente trahit le déclenchement thermique.'
    )
  ]
});
tp('dep2', {
  t: 'Couper la panne en deux',
  h: [
    'Seize boîtes de dérivation, une seule en défaut. Combien d’essais au pire, en coupant toujours au milieu ?',
    'Quatre',
    'Huit',
    'Quinze'
  ],
  v: {
    n: ['Boîtes à contrôler', '', [4, 8, 16, 32, 64]],
    m: [
      'Méthode',
      '',
      [
        [0, 'une par une'],
        [1, 'par moitiés']
      ]
    ]
  },
  f: s => {
    const e = s.m ? Math.ceil(Math.log2(s.n)) : s.n - 1;
    return { e, t: e * 3 };
  },
  r: [
    ['e', 'Essais, au pire', '', 0],
    ['t', 'À 3 minutes par essai', 'min', 0, (s, r) => (r.t > 45 ? 'ko' : r.t <= 15 ? 'ok' : '')]
  ],
  g: ['n', 'e', { cat: 1 }],
  sc: (s, r) => {
    const n = Math.min(s.n, 32),
      c = 16,
      k = Math.ceil(n * 0.7),
      w = 20;
    let a = 0,
      b = n;
    const L = [];
    if (s.m)
      while (b - a > 1) {
        const z = (a + b) / 2;
        L.push(z);
        if (k < z) b = z;
        else a = z;
      }
    return `${Array.from({ length: n }, (_, i) => {
      const x = 22 + (i % c) * w,
        y = 44 + Math.floor(i / c) * 40,
        vu = s.m ? i < a || i >= b : i < k;
      return `${i % c ? flL(`M${x - 6} ${y + 7}h6`, '#7f90c6', 3) : ''}${flR(x, y, 14, 14, 3, i === k ? TPC.r : vu ? TPC.g : '#5b6da8')}`;
    }).join('')}${L.map((z, i) => {
      const x = 22 + (z % c) * w - 3,
        y = 44 + Math.floor(z / c) * 40;
      return `${flL(`M${x} ${y - 12}V${y + 24}`, TPC.v, 3)}${tpT(x, y - 15, i + 1, 11, TPC.v)}`;
    }).join(
      ''
    )}${tpT(180, 152, s.m ? `${r.e} coupures suffisent` : `jusqu’à ${r.e} contrôles`, 18, s.m ? TPC.g : TPC.r)}${tpT(180, 176, s.n > 32 ? 'le dessin s’arrête à 32 boîtes' : 'en rouge : le défaut', 12, TPC.d)}`;
  },
  m: [
    [
      'Seize boîtes. Trouve la méthode qui finit en moins d’un quart d’heure, même au pire.',
      (s, r) => s.n === 16 && r.t < 15,
      'Garde 16 boîtes, change de méthode.',
      '4 essais, 12 minutes. Une par une, il en fallait 15, soit trois quarts d’heure.'
    ],
    [
      'Par moitiés, quelle est la plus grande installation que tu contrôles en 5 essais ?',
      (s, r, M) => s.m === 1 && M.max('n', q => q.e <= 5),
      'Chaque essai double ce que tu peux couvrir.',
      '32 boîtes. Un essai de plus, et tu en couvres 64.'
    ],
    [
      'Une par une, quelle taille reste faisable en moins de 30 minutes au pire ?',
      (s, r, M) => !s.m && M.max('n', q => q.t < 30),
      'Passe à « une par une » et réduis.',
      '8 boîtes, 21 minutes. Au-delà, la patience ne remplace pas la méthode.'
    ]
  ],
  l: [
    'Chaque coupure au milieu élimine la moitié',
    'Avec n essais, on départage 2 × 2 × 2… n fois. Dix essais départagent plus de mille possibilités.',
    'Ouvre la boîte du milieu, sépare amont et aval, remets. Si l’aval tombe encore, tu viens d’éliminer toute la première moitié.'
  ],
  a: () => {
    const n = pick([3, 4, 6]);
    return [
      num(
        `En coupant par moitiés, combien de tronçons peux-tu départager en ${n} essais ?`,
        2 ** n,
        '',
        0,
        `2 multiplié ${n} fois par lui-même : ${2 ** n}.`
      ),
      q(
        'Huit luminaires en chaîne, un seul met le circuit en défaut. Où ouvres-tu en premier ?',
        ['Entre le 4e et le 5e', 'Au premier', 'Au dernier', 'Au hasard'],
        'Au milieu : quel que soit le résultat, tu élimines quatre luminaires.'
      ),
      q(
        'Quand la recherche par moitiés est-elle inutile ?',
        [
          'Quand un indice désigne déjà le coupable',
          'Quand il y a beaucoup de boîtes',
          'Quand le défaut est permanent',
          'Jamais'
        ],
        'Une trace noire ou une prise mouillée : on commence par là. La méthode sert quand on ne sait rien.'
      )
    ];
  }
});
tp('dep3', {
  t: 'Le contact qui triche',
  h: [
    'Une borne mal serrée. Tu mesures 230 V à la prise vide. La ligne est-elle bonne ?',
    'On ne peut pas savoir : il faut mesurer en charge',
    'Oui, 230 V c’est parfait',
    'Non, il devrait y avoir 0 V'
  ],
  v: {
    r: ['Résistance du contact', 'Ω', [0, 0.5, 2, 5, 20]],
    P: [
      'Branché sur la prise',
      '',
      [
        [0, 'rien'],
        [60, 'lampe 60 W'],
        [2000, 'bouilloire 2 000 W']
      ],
      1
    ]
  },
  f: s => {
    const R = s.P ? (230 * 230) / s.P : Infinity,
      I = s.P ? 230 / (R + s.r) : 0;
    return { U: s.P ? I * R : 230, I, W: s.r * I * I };
  },
  r: [
    ['U', 'Tension à la prise', 'V', 0, (s, r) => (r.U < 215 ? 'ko' : '')],
    ['I', 'Courant', 'A', 1],
    ['W', 'Chaleur dans la borne', 'W', 1, (s, r) => (r.W > 10 ? 'ko' : '')]
  ],
  g: ['r', 'W', { cat: 1 }],
  sc: (s, r) => {
    const e = Math.min(1, r.W / 60);
    return `${tpFil('M10 60H120', TPC.L, Math.min(1, r.I / 9), 8)}${tpFil('M176 60H270V84', TPC.L, Math.min(1, r.I / 9), 8)}${tpFil('M306 84V170H10', TPC.N, Math.min(1, r.I / 9), 8)}${e > 0.1 ? flC(148, 60, 26 + 30 * e, '#ff6b2e', `opacity="${(0.15 + 0.3 * e).toFixed(2)}"`) : ''}${flR(118, 42, 60, 36, 7, e > 0.1 ? tpFeu(e) : '#d9a441', 'stroke="#14204a" stroke-width="2"')}${flC(148, 60, 10, '#7d5a16')}${flL(s.r ? 'M142 55L154 65' : 'M140 60H156', '#fff', 3)}${tpT(148, 26, s.r ? `${tpFr(s.r)} Ω` : 'bien serré', 13, s.r ? TPC.v : TPC.g)}${tpT(148, 100, r.W >= 0.05 ? `${tpFr(r.W, 1)} W ici` : '', 13, TPC.r)}${tpBoite(248, 84, 80, 46, s.P ? (s.P > 100 ? 'bouilloire' : 'lampe') : 'vide', { z: 13 })}${tpEcran(196, 142, 'voltmètre', tpFr(r.U, 0) + ' V', '#cfe8d2', 90)}`;
  },
  m: [
    [
      'Contact à 5 Ω. Trouve comment le voltmètre peut afficher un beau 230 V.',
      s => s.r === 5 && s.P === 0,
      'Pas de courant, pas de chute.',
      'Sans courant, le mauvais contact ne se voit pas. C’est le piège de la mesure à vide.'
    ],
    [
      'Garde les 5 Ω et fais avouer le défaut : plus de 20 V doivent disparaître.',
      (s, r) => s.r === 5 && r.U < 210,
      'Branche quelque chose qui tire beaucoup.',
      (s, r) =>
        `${tpFr(r.U, 0)} V sous charge, et ${tpFr(r.W, 0)} W de chaleur dans la borne. Voilà ton coupable.`
    ],
    [
      'Sous la bouilloire, trouve le plus petit défaut de contact qui chauffe déjà plus de 30 W.',
      (s, r, M) => s.P === 2000 && M.min('r', q => q.W > 30),
      'Descends la résistance du contact, bouilloire branchée.',
      'Un demi-ohm suffit : 36 W, un fer à souder enfermé dans la prise.'
    ]
  ],
  l: [
    'Chute = R × I. Sans courant, pas de chute',
    'Un mauvais contact ne se montre que lorsqu’il travaille. Et sa chaleur suit le carré du courant.',
    'Mesure à vide, puis en charge au même endroit. Si la tension s’effondre, remonte la ligne : le défaut est juste après le dernier point où elle tenait.'
  ],
  a: () => {
    const R = pick([0.5, 1, 2]),
      I = pick([6, 8, 10]);
    return [
      num(
        `Un contact de ${tpFr(R)} Ω traversé par ${I} A. Tension perdue, en volts ?`,
        R * I,
        'V',
        0.03,
        `U = R × I = ${tpFr(R)} × ${I} = ${tpFr(R * I)} V.`
      ),
      num(
        `Et la chaleur dégagée dans ce contact, en watts ?`,
        R * I * I,
        'W',
        0.03,
        `P = R × I² = ${tpFr(R)} × ${I * I} = ${tpFr(R * I * I)} W.`
      ),
      q(
        '232 V à vide, 190 V avec un radiateur. Et au tableau, 231 V avec le radiateur. Où chercher ?',
        [
          'Entre le tableau et la prise : un contact fatigué',
          'Chez le fournisseur d’énergie',
          'Dans le radiateur',
          'Dans le différentiel'
        ],
        'Le tableau tient, la prise non : la perte est sur le chemin.'
      )
    ];
  }
});
tp('dep4', {
  t: 'Aucun coupable, et pourtant ça saute',
  h: [
    'Dix ordinateurs en parfait état sur un seul 30 mA. Possible que ça saute sans panne ?',
    'Oui : leurs petites fuites normales s’ajoutent',
    'Non, il faut un appareil en défaut',
    'Oui, mais seulement en court-circuit'
  ],
  v: {
    n: ['Appareils branchés', '', [1, 2, 4, 6, 8, 10], 2],
    i: ['Fuite normale de chacun', 'mA', [0.5, 1, 2, 3.5]],
    h: [
      'Prise du jardin',
      '',
      [
        [0, 'sèche'],
        [4.6, 'humide'],
        [23, 'trempée']
      ]
    ],
    D: ['Différentiels 30 mA', '', [1, 2, 3]]
  },
  f: s => {
    const t = (s.n * s.i) / s.D + s.h;
    return { t, z: t < 15 ? 'tient' : t < 30 ? 'peut sauter' : 'saute' };
  },
  r: [
    ['t', 'Fuite vue par le plus chargé', 'mA', 1, (s, r) => (r.t >= 30 ? 'ko' : r.t < 15 ? 'ok' : '')],
    ['z', 'Le 30 mA', '', 0, (s, r) => (r.t >= 30 ? 'ko' : r.t < 15 ? 'ok' : '')]
  ],
  g: ['n', 't', { lim: 15, limT: '15 mA : il peut couper' }],
  sc: (s, r) =>
    `${Array.from({ length: s.n }, (_, i) => {
      const x = 22 + (i % 5) * 34,
        y = 28 + Math.floor(i / 5) * 58;
      return `${flR(x, y, 26, 19, 3, '#c9d4f5')}${flR(x + 3, y + 3, 20, 13, 1, '#24315f')}${flR(x + 7, y + 19, 12, 4, 1, '#c9d4f5')}${flL(`M${x + 13} ${y + 25}v${6 + s.i * 4}`, TPC.v, 3, 'stroke-dasharray="3 4"')}`;
    }).join(
      ''
    )}${s.h ? `${flR(34, 154, 38, 38, 7, '#f3f6fc')}${flC(47, 173, 3, '#14204a')}${flC(59, 173, 3, '#14204a')}${Array.from({ length: s.h > 10 ? 8 : 3 }, (_, i) => flL(`M${84 + i * 13} ${152 + (i % 3) * 8}l-4 11`, TPC.N, 3)).join('')}` : ''}${tpBarre(204, 60, 138, Math.min(r.t, 45), 45, { t: 'fuite totale', v: tpFr(r.t, 1) + ' mA', c: r.t >= 30 ? TPC.r : r.t < 15 ? TPC.g : TPC.v })}${flL('M250 50V80', '#fff', 2)}${tpT(250, 94, '15', 11)}${flL('M296 50V80', '#fff', 2)}${tpT(296, 94, '30', 11)}${tpBoite(204, 116, 138, 44, r.z, { z: 16, c: r.t >= 30 ? TPC.r : r.t < 15 ? TPC.g : TPC.v })}${tpT(273, 182, `sur ${s.D} différentiel${s.D > 1 ? 's' : ''}`, 12, TPC.d)}`,
  m: [
    [
      'Tout est sec et aucun appareil n’est en panne. Fais sauter le différentiel à coup sûr.',
      (s, r) => !s.h && r.t >= 30,
      'Beaucoup d’appareils, et la plus forte fuite normale.',
      (s, r) =>
        `${tpFr(r.t, 0)} mA, sans un seul appareil en défaut. Tu pourrais tous les débrancher un par un : chacun est innocent.`
    ],
    [
      'Il pleut, la prise du jardin est trempée. Avec un différentiel et des appareils à 1 mA, combien au plus avant qu’il saute à coup sûr ?',
      (s, r, M) => s.h === 23 && s.i === 1 && s.D === 1 && M.max('n', q => q.t < 30),
      'La pluie prend déjà 23 mA. Que reste-t-il ?',
      '6 appareils : 29 mA. Au septième, tout tombe, et l’on accuse l’appareil alors que c’est la pluie.'
    ],
    [
      'Dix appareils à 3,5 mA, temps sec. Combien de différentiels au moins pour rester sous 15 mA chacun ?',
      (s, r, M) => s.n === 10 && s.i === 3.5 && !s.h && M.min('D', q => q.t < 15),
      'Répartis les appareils sur plusieurs différentiels.',
      'Trois. La réparation n’est pas de changer un appareil, c’est de répartir les circuits.'
    ]
  ],
  l: [
    'Les fuites s’additionnent. Un 30 mA peut couper dès 15 mA',
    'Les filtres des appareils électroniques laissent tous passer un peu de courant vers la terre. C’est normal, et ça s’accumule. Le labo les additionne simplement.',
    'Un différentiel qui saute au hasard : pince de fuite sur l’ensemble phase et neutre, puis on débranche circuit par circuit en regardant la valeur baisser.'
  ],
  a: () => {
    const n = pick([6, 8, 9]),
      i = pick([1.5, 2, 2.5]);
    return [
      num(
        `${n} appareils perdent chacun ${tpFr(i)} mA. Fuite totale, en mA ?`,
        n * i,
        'mA',
        0.03,
        `${n} × ${tpFr(i)} = ${tpFr(n * i)} mA. ${n * i >= 15 ? 'Le 30 mA a déjà le droit de couper.' : 'Encore sous les 15 mA.'}`
      ),
      q(
        'À partir de quel courant un différentiel 30 mA a-t-il le droit de couper ?',
        ['15 mA', '30 mA exactement', '5 mA', '60 mA'],
        'Il doit couper à 30 mA, ne doit pas couper sous 15 mA, et entre les deux il fait ce qu’il veut.'
      ),
      q(
        'Le 30 mA saute par temps de pluie seulement. Où commencer ?',
        ['Les circuits extérieurs : prise, éclairage, portail', 'Le four', 'Le compteur', 'La box'],
        'L’eau fait chuter l’isolement dehors. On coupe ces circuits et on regarde si le reste tient.'
      )
    ];
  }
});
tp('dep5', {
  t: 'Le neutre rompu en triphasé',
  h: [
    'Le neutre d’une maison en triphasé se coupe. Que voit le client ?',
    'Des lampes trop fortes d’un côté, trop faibles de l’autre',
    'Tout s’éteint',
    'Rien, le triphasé n’a pas besoin de neutre'
  ],
  v: {
    n: [
      'Le neutre',
      '',
      [
        [1, 'relié'],
        [0, 'coupé']
      ]
    ],
    a: ['Phase 1', 'W', [100, 500, 1000, 2000, 3000], 2],
    b: ['Phase 2', 'W', [100, 500, 1000, 2000, 3000], 1],
    c: ['Phase 3', 'W', [100, 500, 1000, 2000, 3000], 3]
  },
  f: s => {
    const V = [0, 120, 240].map(d => [
        230 * Math.cos((d * Math.PI) / 180),
        -230 * Math.sin((d * Math.PI) / 180)
      ]),
      G = [s.a, s.b, s.c],
      g = G[0] + G[1] + G[2],
      N = s.n ? [0, 0] : [0, 1].map(k => V.reduce((z, v, i) => z + v[k] * G[i], 0) / g),
      U = V.map(v => Math.hypot(v[0] - N[0], v[1] - N[1]));
    return { U1: U[0], U2: U[1], U3: U[2], N, V, mx: Math.max(...U) };
  },
  r: [1, 2, 3].map(i => [
    'U' + i,
    'Phase ' + i,
    'V',
    0,
    (s, r) => (r['U' + i] > 253 || r['U' + i] < 207 ? 'ko' : 'ok')
  ]),
  g: ['a', 'U1', { lim: 253, limT: '253 V' }],
  sc: (s, r) => {
    const k = 0.33,
      X = v => 104 + v[1] * k,
      Y = v => 112 - v[0] * k,
      C = ['#c98a5e', '#dfe7ff', '#9aa6c4'];
    return `${flL(`M${X(r.V[0])} ${Y(r.V[0])}L${X(r.V[1])} ${Y(r.V[1])}L${X(r.V[2])} ${Y(r.V[2])}Z`, '#33427a', 2)}${r.V.map((v, i) => `${flL(`M${X(r.N)} ${Y(r.N)}L${X(v)} ${Y(v)}`, C[i], 5)}${tpT(X(v) + [0, -14, 14][i], Y(v) + [-8, 14, 14][i], 'L' + (i + 1), 12, C[i])}`).join('')}${flC(X([0, 0]), Y([0, 0]), 4, '#5b6da8')}${flC(X(r.N), Y(r.N), 8, s.n ? TPC.N : TPC.r, 'stroke="#fff" stroke-width="2"')}${[r.U1, r.U2, r.U3].map((u, i) => `${tpLampe(238, 38 + i * 62, Math.min(1.6, (u / 230) ** 2 * 0.7), 16)}${tpT(270, 44 + i * 62, tpFr(u, 0) + ' V', 18, u > 253 ? TPC.r : u < 207 ? '#9aa6c4' : TPC.g, 'start')}`).join('')}${tpT(104, 200, s.n ? 'neutre relié' : 'neutre coupé', 12, s.n ? TPC.N : TPC.r)}`;
  },
  m: [
    [
      'Coupe le neutre et trouve une répartition où chaque phase garde ses 230 V.',
      (s, r) => !s.n && Math.abs(r.mx - 230) < 1,
      'Le point commun reste au centre si les trois phases tirent pareil.',
      'Charges égales : le neutre ne portait rien, sa coupure ne se voit pas. Un moteur triphasé vit très bien ainsi.'
    ],
    [
      'Neutre coupé, fais dépasser 300 V sur une phase.',
      (s, r) => !s.n && r.mx > 300,
      'Une phase presque vide face à deux phases chargées.',
      (s, r) =>
        `${tpFr(r.mx, 0)} V sur la phase la moins chargée. Box, télé, chaudière : tout y passe en quelques secondes.`
    ],
    [
      'Garde des charges aussi déséquilibrées et protège les appareils.',
      s => s.n === 1 && Math.max(s.a, s.b, s.c) >= 10 * Math.min(s.a, s.b, s.c),
      'Garde l’écart entre les phases, et répare la cause.',
      '230 V partout, malgré le déséquilibre. C’est tout le travail du neutre.'
    ]
  ],
  l: [
    'Sans neutre, la phase la moins chargée monte',
    'Les trois phases se partagent 400 V au prorata de leurs résistances. Moins une phase consomme, plus elle encaisse de tension. Elle peut approcher 400 V.',
    'Lampes trop vives, appareils qui grillent, tensions folles entre phase et neutre : coupe le général tout de suite. Ensuite seulement, cherche la borne de neutre desserrée. En amont du compteur, c’est le gestionnaire du réseau.'
  ],
  a: () => [
    q(
      'Tu mesures 310 V, 160 V et 240 V entre chaque phase et le neutre. Tu penses à…',
      [
        'Un neutre coupé en amont',
        'Une surtension du réseau',
        'Un disjoncteur usé',
        'Une prise de terre trop forte'
      ],
      'Une phase trop haute, une autre trop basse : le point neutre s’est déplacé.'
    ),
    q(
      'Ta première action ?',
      [
        'Couper le disjoncteur général',
        'Remplacer les ampoules grillées',
        'Resserrer les bornes sous tension',
        'Équilibrer les phases'
      ],
      'Chaque seconde coûte un appareil. On coupe, puis on cherche.'
    ),
    q(
      'Pourquoi ne protège-t-on jamais le neutre seul par un fusible ?',
      [
        'S’il fond, les phases restent et les tensions s’envolent',
        'Le neutre ne porte aucun courant',
        'Un fusible n’existe pas pour le neutre',
        'Le différentiel ne marcherait plus'
      ],
      'On coupe toujours le neutre avec les phases, jamais tout seul.'
    )
  ]
});
