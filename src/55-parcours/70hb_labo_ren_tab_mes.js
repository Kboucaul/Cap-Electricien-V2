/**
 * Labo théorique : rénovation, tableaux, mesures (voir tp() dans 70h_labo_theorique.js)
 * Fusion d'un fil de cuivre à l'air : formule de Preece, I ≈ 80 × d^1,5 (d en mm).
 * Courants admissibles et facteurs : CEI 60364-5-52 (cuivre, PVC, fils sous conduit, deux conducteurs chargés).
 */

// ---------- rénovation ----------
tp('ren1', {
  t: 'Le fusible rechargé au gros fil',
  h: [
    'Un bricoleur a remplacé le fil d’un vieux fusible 16 A par un brin de cuivre de 1 mm. Il fondra vers…',
    '80 A',
    '16 A',
    '25 A'
  ],
  v: {
    d: ['Diamètre du brin', 'mm', [0.1, 0.2, 0.3, 0.5, 0.8, 1]],
    S: ['Fil dans le mur', 'mm²', [1.5, 2.5]]
  },
  f: s => {
    const I = 80 * s.d ** 1.5;
    return { I, q: (TP_RO * I * I) / s.S, k: I / (s.S === 1.5 ? 16 : 20) };
  },
  r: [
    ['I', 'Le brin fond vers', 'A', 1, (s, r) => (r.k > 1.45 ? 'ko' : 'ok')],
    ['q', 'Le fil du mur chauffe', 'W/m', 1, (s, r) => (r.q > 8 ? 'ko' : 'ok')]
  ],
  g: ['d', 'I', { lim: 16, limT: '16 A' }],
  sc: (s, r) => {
    const e = Math.min(1, (r.q - 3) / 40);
    return `${flR(36, 34, 108, 122, 14, '#f4efe4')}${flR(50, 50, 80, 90, 8, '#ded3bb')}${flC(90, 60, 7, '#b98a2e')}${flC(90, 130, 7, '#b98a2e')}${flL('M90 60Q80 95 90 130', '#d98849', 1.5 + s.d * 9)}${tpT(90, 182, `brin de ${tpFr(s.d)} mm`, 13)}${flL('M144 95H340', '#24315f', 30 + s.S * 3)}${flL('M144 95H340', tpFeu(e), 9 + s.S * 3)}${e > 0.25 ? [0, 1, 2, 3, 4].map(i => flL(`M${176 + i * 34} 70q7 -8 0 -16t0 -15`, tpFeu(e), 3, 'opacity=".9"')).join('') : ''}${tpT(244, 144, `${tpFr(r.q, 0)} W par mètre`, 16, e > 0.25 ? TPC.r : TPC.g)}${tpT(244, 166, 'juste avant que le brin fonde', 12, TPC.d)}`;
  },
  m: [
    [
      'Trouve le brin qui fond au plus près de 16 A sans dépasser.',
      (s, r, M) => M.max('d', q => q.I <= 16),
      'Augmente le diamètre et arrête-toi juste avant 16 A.',
      '0,3 mm, vers 13 A. Voilà ce qu’il fallait : un cheveu de cuivre, calibré.'
    ],
    [
      'Mets maintenant le brin de 1 mm du bricoleur, avec du 1,5 mm² dans le mur.',
      s => s.d === 1 && s.S === 1.5,
      '1 mm et 1,5 mm².',
      (s, r) =>
        `${tpFr(r.I, 0)} A avant de fondre : ${tpFr(r.q, 0)} W par mètre dans le mur, vingt-cinq fois la normale. Le mur brûle avant le fusible.`
    ],
    [
      'Avec du 2,5 mm² (20 A au plus), quel est le premier brin qui laisse passer trop ?',
      (s, r, M) => s.S === 2.5 && M.min('d', q => q.I > 20),
      'Règle 2,5 mm², puis cherche le plus petit brin qui dépasse 20 A.',
      '0,5 mm : 28 A. Un demi-millimètre, et la protection n’en est plus une.'
    ]
  ],
  l: [
    'I de fusion ≈ 80 × d × √d',
    'Le courant de fusion grimpe bien plus vite que le diamètre. La formule de Preece donne un ordre de grandeur pour un fil de cuivre nu, à l’air.',
    'Un porte-fusible rechargeable se remplace, il ne se recharge pas. En rénovation, on le dépose et on pose un disjoncteur adapté à la section trouvée.'
  ],
  a: () => [
    q(
      'Tu ouvres un vieux fusible : un bout de fil électrique remplace le fil calibré. Que fais-tu ?',
      [
        'Je coupe, je préviens le client et je remplace par un disjoncteur',
        'Je remets un fil plus fin au jugé',
        'Je laisse, ça n’a jamais fondu',
        'Je double le brin'
      ],
      'Ça n’a jamais fondu : c’est justement le problème.'
    ),
    num(
      'Un brin de 0,4 mm : 0,4 × √0,4 = 0,253. Courant de fusion, en ampères ?',
      20.2,
      'A',
      0.04,
      '80 × 0,253 = 20 A environ.'
    ),
    q(
      'Ligne en 1,5 mm² pour des prises, protégée par un ancien fusible 20 A. Ton avis ?',
      [
        'Protection trop forte pour ce fil : 16 A au plus',
        'C’est bon, le fusible est plus précis',
        'C’est bon si la ligne est courte',
        'Il faut un 25 A'
      ],
      'C’est la section trouvée dans le mur qui commande, pas l’étiquette du vieux tableau.'
    )
  ]
});
tp('ren2', {
  t: 'La terre et le différentiel, à deux',
  h: [
    'La prise de terre d’une vieille maison fait 180 Ω. Un seul différentiel de 500 mA en tête. C’est…',
    'Trop : la carcasse peut dépasser 50 V sans couper',
    'Bon, il y a une terre',
    'Bon, il y a un différentiel'
  ],
  v: {
    R: ['Prise de terre', 'Ω', [20, 50, 100, 180, 500, 1000, 1600], 3],
    D: [
      'Différentiel',
      '',
      [
        [0.5, '500 mA'],
        [0.3, '300 mA'],
        [0.03, '30 mA']
      ]
    ]
  },
  f: s => ({ U: s.R * s.D, I: 230 / (s.R + 10) }),
  r: [
    ['U', 'Tension possible sans coupure', 'V', 0, (s, r) => (r.U > 50 ? 'ko' : 'ok')],
    ['I', 'Courant d’un défaut franc', 'A', 2]
  ],
  g: ['R', 'U', { lim: 50, limT: '50 V', cat: 1 }],
  sc: (s, r) => {
    const c = r.U > 50 ? TPC.r : TPC.g;
    return `${flP('M0 150H360V210H0Z', '#5b3f28')}${flP('M0 150H360V158H0Z', '#4f8a4a')}${flP('M40 78L110 34L180 78V150H40Z', '#c9d4f5')}${flP('M32 80L110 28L188 80', 'none', 'stroke="#ff9d5c" stroke-width="8" stroke-linejoin="round"')}${flR(84, 92, 52, 58, 5, '#fff')}${flC(110, 122, 16, '#9ab4ff')}${flR(80, 88, 60, 66, 7, 'none', `stroke="${c}" stroke-width="4"`)}${tpFil('M136 146H214V196', TPC.T, Math.min(1, r.I / 4), 6)}${flL('M214 160V204', '#d9dfe8', 7)}${[14, 28, 42].map((z, i) => `<path d="M${214 - z} 184a${z} ${z * 0.5} 0 0 0 ${z * 2} 0" fill="none" stroke="#e39a55" stroke-width="2" opacity="${0.7 - i * 0.2}"/>`).join('')}${tpT(262, 190, `${tpFr(s.R)} Ω`, 15)}${tpT(282, 52, 'carcasse', 12, TPC.d)}${tpT(282, 88, r.U > 230 ? '230 V' : tpFr(r.U, 0) + ' V', 28, c)}${tpT(282, 110, r.U > 50 ? 'et rien ne coupe' : 'au pire, puis ça coupe', 12, c)}`;
  },
  m: [
    [
      'Différentiel de 500 mA : quelle est la plus mauvaise terre encore acceptable ?',
      (s, r, M) => s.D === 0.5 && M.max('R', q => q.U <= 50),
      'La tension sans coupure doit rester sous 50 V.',
      '100 Ω : 100 × 0,5 = 50 V. C’est d’où vient la valeur de 100 Ω qu’on entend partout.'
    ],
    [
      'La terre fait 500 Ω et le terrain est rocheux. Quel différentiel rend l’installation sûre ?',
      (s, r) => s.R === 500 && r.U <= 50,
      'Garde 500 Ω, change la sensibilité.',
      '30 mA : 15 V au plus. Il faut alors du 30 mA en tête de tous les circuits.'
    ],
    [
      'Avec le 30 mA, jusqu’où la terre peut-elle se dégrader ?',
      (s, r, M) => s.D === 0.03 && M.max('R', q => q.U <= 50),
      'Garde le 30 mA et monte la résistance.',
      '1 600 Ω, sur le papier. En vrai, une terre pareille change avec la pluie : on l’améliore toujours.'
    ]
  ],
  l: [
    'R de la terre × I du différentiel ≤ 50 V',
    'La terre et le différentiel forment un couple. Une terre moyenne avec un appareil sensible protège mieux qu’une bonne terre avec rien.',
    'En rénovation : mesure d’abord la terre. Au-dessus de 100 Ω, améliore-la (piquet plus long, plusieurs piquets reliés) et mets du 30 mA partout.'
  ],
  a: () => {
    const R = pick([40, 60, 80, 120]);
    return [
      num(
        `Terre de ${R} Ω, différentiel de 500 mA. Tension possible sur la carcasse avant coupure, en volts ?`,
        R * 0.5,
        'V',
        0.03,
        `${R} × 0,5 = ${tpFr(R * 0.5)} V. ${R > 100 ? 'Au-dessus de 50 V : pas acceptable.' : 'Sous 50 V : acceptable.'}`
      ),
      num(
        'Résistance de terre la plus haute pour un différentiel de 300 mA, en ohms ?',
        166.7,
        'Ω',
        0.03,
        '50 ÷ 0,3 = 167 Ω.'
      ),
      q(
        'Pas de terre du tout dans les chambres, mais un 30 mA en tête. Est-ce l’idéal ?',
        [
          'Non : il ne coupera que lorsque quelqu’un touchera',
          'Oui, le 30 mA remplace la terre',
          'Oui, si les appareils sont récents',
          'Non, le 30 mA ne marche pas sans terre'
        ],
        'Il marche, mais c’est la personne qui fait la fuite. Avec une terre, il coupe avant.'
      )
    ];
  }
});
tp('ren3', {
  t: 'La règle du tiers',
  h: [
    'Combien de place les fils peuvent-ils occuper dans une gaine ?',
    'Un tiers',
    'La moitié',
    'Tout, s’ils passent'
  ],
  v: {
    n: ['Nombre de fils', '', [2, 3, 4, 5, 6, 7, 8, 9], 4],
    S: ['Section', 'mm²', [1.5, 2.5]],
    g: ['Gaine ICTA', 'mm', [16, 20, 25]]
  },
  f: s => {
    const o = s.n * PF_SEC[s.S],
      t = PF_ICTA.find(z => z[0] === s.g)[1];
    return { o, t, p: (o / t) * 100, z: o <= t ? 'ça passe' : 'trop plein' };
  },
  r: [
    ['o', 'Place prise par les fils', 'mm²', 1],
    ['t', 'Tiers utile de la gaine', 'mm²', 0],
    ['z', 'Verdict', '', 0, (s, r) => (r.o <= r.t ? 'ok' : 'ko')]
  ],
  g: ['n', 'o', { lim: null }],
  sc: (s, r) => {
    const R = s.g * 3.4,
      a = s.S === 1.5 ? 11 : 13,
      C = ['#a35a2a', '#4aa8ff', '#2e9d57', '#e0453a', '#7a3fb0', '#ff8c1a', '#20283f', '#f0a8c8', '#c9d4f5'],
      P = [
        [0, 1],
        [-1, -0.1],
        [1, -0.1],
        [0, -1.05],
        [-1.95, 1],
        [1.95, 1],
        [-2, -1.2],
        [2, -1.2],
        [0, -2.9]
      ];
    return `${flC(118, 105, R + 9, '#7f90c6')}${flC(118, 105, R, '#0c1430')}${flC(118, 105, R / Math.sqrt(3), 'none', 'stroke="#ffcf1a" stroke-width="2" stroke-dasharray="5 5"')}${P.slice(
      0,
      s.n
    )
      .map(
        (p, i) =>
          flC(
            118 + p[0] * a,
            105 + 12 - p[1] * a * -1,
            a - 0.5,
            C[i],
            'stroke="#0c1430" stroke-width="1.5"'
          ) + flC(118 + p[0] * a, 105 + 12 + p[1] * a, a * 0.42, '#d98849')
      )
      .join(
        ''
      )}${tpBarre(224, 74, 116, Math.min(r.p, 200), 200, { t: 'remplissage du tiers', v: '', lim: 100, limT: 'le tiers', c: r.o <= r.t ? TPC.g : TPC.r })}${tpT(282, 146, tpFr(r.p, 0) + ' %', 26, r.o <= r.t ? TPC.g : TPC.r)}${tpT(282, 168, r.z, 14)}`;
  },
  m: [
    [
      'Un éclairage simple : 3 fils de 1,5 mm². La plus petite gaine ?',
      (s, r, M) => s.n === 3 && s.S === 1.5 && M.min('g', q => q.o <= q.t),
      '3 fils, 1,5 mm², puis la plus petite gaine qui passe.',
      'ICTA 16 : 26 mm² pour 30 disponibles.'
    ],
    [
      'Des prises repiquées en étoile : 6 fils de 2,5 mm² dans la même gaine. Laquelle ?',
      (s, r, M) => s.n === 6 && s.S === 2.5 && M.min('g', q => q.o <= q.t),
      '6 fils, 2,5 mm².',
      'ICTA 25 : 71 mm² pour 88. En 20, il faudrait forcer, et l’isolant se blesse.'
    ],
    [
      'Gaine de 20, en 1,5 mm² : combien de fils au plus ?',
      (s, r, M) => s.g === 20 && s.S === 1.5 && M.max('n', q => q.o <= q.t),
      'Gaine 20, 1,5 mm², ajoute des fils un par un.',
      '6 fils. Un va-et-vient avec sa terre et son retour y tient largement.'
    ]
  ],
  l: [
    'Somme des fils ≤ un tiers de la gaine',
    'On compte le fil avec son isolant : 8,55 mm² pour un 1,5 mm², 11,9 mm² pour un 2,5 mm². Le vide restant laisse la chaleur s’évacuer et permet de retirer un fil.',
    'En rénovation, avant d’ajouter un fil dans une vieille gaine, compte. Si ça dépasse le tiers, tire une deuxième gaine ou passe en goulotte.'
  ],
  a: () => {
    const n = pick([4, 5, 6]);
    return [
      num(
        `${n} fils de 1,5 mm² (8,55 mm² chacun). Place totale, en mm² ?`,
        n * 8.55,
        'mm²',
        0.02,
        `${n} × 8,55 = ${tpFr(n * 8.55)} mm².`
      ),
      q(
        `Pour ces ${n} fils, quelle gaine ? Tiers utile : 30 mm² en 16, 52 en 20, 88 en 25.`,
        ['ICTA 20', 'ICTA 16', 'ICTA 25', 'ICTA 32'],
        `${tpFr(n * 8.55)} mm² : trop pour du 16, ça passe en 20.`
      ),
      q(
        'Le tire-fil coince au milieu d’une gaine bien remplie. Le bon réflexe ?',
        [
          'Lubrifiant prévu pour ça, et revoir le nombre de fils',
          'Tirer à deux, très fort',
          'De l’huile de moteur',
          'Retirer la terre pour gagner de la place'
        ],
        'Forcer blesse l’isolant là où personne ne le verra.'
      )
    ];
  }
});
tp('ren4', {
  t: 'Remplacer les vieux spots',
  h: [
    'Un halogène de 50 W est remplacé par une LED de 8 W qui éclaire autant. Où passaient les 42 W ?',
    'En chaleur',
    'En lumière invisible utile',
    'Dans le transformateur'
  ],
  v: {
    k: [
      'Lampe',
      '',
      [
        [12, 'incandescence'],
        [18, 'halogène'],
        [60, 'fluocompacte'],
        [100, 'LED']
      ]
    ],
    F: ['Lumière voulue', 'lm', [400, 800, 1500], 1],
    h: ['Allumée chaque jour', 'h', [1, 3, 5, 8], 1]
  },
  f: s => ({ P: s.F / s.k, E: ((s.F / s.k) * s.h * 365) / 1000, c: (s.F / s.k) * (1 - s.k / 340) }),
  r: [
    ['P', 'Puissance', 'W', 1, (s, r) => (r.P < 20 ? 'ok' : '')],
    ['E', 'Énergie par an', 'kWh', 0]
  ],
  g: ['k', 'P', {}],
  sc: (s, r) => {
    const e = Math.min(1, s.F / 1500),
      ch = Math.min(1, r.P / 70);
    return `${flP(`M110 78L${40 - e * 10} 200H${180 + e * 10}Z`, '#ffe88a', `opacity="${(0.15 + e * 0.35).toFixed(2)}"`)}${flR(20, 20, 180, 16, 3, '#c9d4f5')}${flP('M88 36H132L126 62H94Z', '#8fa0cf')}${tpLampe(110, 72, 0.4 + e * 0.6, 16)}${Array.from({ length: Math.round(ch * 6) }, (_, i) => flL(`M${70 + i * 16} 16q6 -5 0 -12`, TPC.r, 3)).join('')}${tpBarre(222, 52, 120, r.P, 130, { t: 'consomme', v: tpFr(r.P, 0) + ' W', c: tpFeu(ch) })}${tpBarre(222, 104, 120, s.F, 1500, { t: 'éclaire', v: s.F + ' lm', c: TPC.v })}${tpBarre(222, 156, 120, r.c, 130, { t: 'chauffe', v: tpFr(r.c, 0) + ' W', c: TPC.r })}`;
  },
  m: [
    [
      'Obtiens 800 lumens avec moins de 10 W.',
      (s, r) => s.F === 800 && r.P < 10,
      'Garde 800 lumens et change de technologie.',
      '8 W en LED, contre 67 W pour l’ancienne ampoule.'
    ],
    [
      'Un client laisse un halogène de 800 lumens allumé. Combien d’heures par jour pour dépasser 100 kWh par an ?',
      (s, r, M) => s.k === 18 && s.F === 800 && M.min('h', q => q.E > 100),
      'Halogène, 800 lumens, puis allonge la durée.',
      (s, r) => `8 heures : ${tpFr(r.E, 0)} kWh par an pour un seul point. La LED en prendrait 23.`
    ],
    [
      'Fluocompactes, 3 heures par jour, moins de 15 kWh par an : combien de lumens au plus ?',
      (s, r, M) => s.k === 60 && s.h === 3 && M.max('F', q => q.E < 15),
      'Fluocompacte, 3 heures, puis monte la lumière.',
      '800 lumens. Correct, mais la LED fait mieux et s’allume d’un coup.'
    ]
  ],
  l: [
    'Lumens = efficacité × watts',
    'On choisit une lampe en lumens, plus en watts. Efficacités moyennes du labo : 12 lm/W pour l’incandescence, 18 pour l’halogène, 60 pour la fluocompacte, 100 pour la LED.',
    'En remplaçant des spots encastrés, vérifie la distance avec l’isolant (capot de protection), la compatibilité du variateur, et l’ancien transformateur 12 V : beaucoup ne supportent pas les très petites puissances.'
  ],
  a: () => {
    const F = pick([600, 900, 1200]);
    return [
      num(
        `Une LED de 100 lm/W doit donner ${F} lumens. Puissance, en watts ?`,
        F / 100,
        'W',
        0.03,
        `${F} ÷ 100 = ${F / 100} W.`
      ),
      num(
        'Dix spots de 50 W remplacés par dix LED de 6 W. Puissance économisée, en watts ?',
        440,
        'W',
        0.02,
        '10 × (50 − 6) = 440 W.'
      ),
      q(
        'Après remplacement, les LED clignotent faiblement, interrupteur ouvert. Cause classique ?',
        [
          'Un interrupteur à voyant laisse passer un petit courant',
          'Le neutre est coupé',
          'La LED est trop puissante',
          'Le disjoncteur est trop faible'
        ],
        'Le courant du voyant suffit à charger l’alimentation de la LED. On change le voyant ou on ajoute un module prévu pour cela.'
      )
    ];
  }
});
const TP_KT = { 30: 1, 35: 0.94, 40: 0.87, 45: 0.79, 50: 0.71, 55: 0.61 },
  TP_KG = { 1: 1, 2: 0.8, 3: 0.7, 4: 0.65, 6: 0.57 },
  TP_IZ = { 1.5: 17.5, 2.5: 24, 4: 32, 6: 41 };
tp('ren5', {
  t: 'Des câbles sous les combles en été',
  h: [
    'Le même fil de 2,5 mm² passe dans des combles à 50 °C. Il supporte…',
    'Moins de courant qu’à 30 °C',
    'Le même courant',
    'Plus de courant, il est au sec'
  ],
  v: {
    S: ['Section', 'mm²', [1.5, 2.5, 4, 6], 1],
    T: ['Température autour', '°C', [30, 35, 40, 45, 50, 55]],
    n: ['Circuits serrés ensemble', '', [1, 2, 3, 4, 6]]
  },
  f: s => {
    const I = TP_IZ[s.S] * TP_KT[s.T] * TP_KG[s.n];
    return { I, c: [32, 25, 20, 16, 10, 6].find(z => z <= I) || 0, k: TP_KT[s.T] * TP_KG[s.n] };
  },
  r: [
    ['I', 'Courant supporté', 'A', 1],
    ['c', 'Disjoncteur au plus', 'A', 0],
    ['k', 'Facteur appliqué', '', 2, (s, r) => (r.k < 0.7 ? 'ko' : '')]
  ],
  g: ['T', 'I', { lim: 20, limT: '20 A' }],
  sc: (s, r) =>
    `${flP('M0 140L180 22L360 140Z', '#4a2f24')}${flP('M20 140L180 36L340 140Z', '#24315f')}${flC(316, 34, 15, '#ffcf1a')}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => flL(`M${316 + 20 * Math.cos(i * 0.785)} ${34 + 20 * Math.sin(i * 0.785)}L${316 + 27 * Math.cos(i * 0.785)} ${34 + 27 * Math.sin(i * 0.785)}`, '#ffcf1a', 3)).join('')}${flP('M20 140H340V166H20Z', '#e9c46a', 'opacity=".55"')}${Array.from({ length: s.n }, (_, i) => flL(`M60 ${132 - (i % 3) * 13 - 0}H300`, tpFeu(1 - r.k), 5 + s.S * 0.8, i > 2 ? 'transform="translate(6 -39)"' : '')).join('')}${flR(24, 84, 12, 48, 6, '#fff')}${flR(27, 130 - (s.T - 25) * 1.3, 6, (s.T - 25) * 1.3, 3, TPC.r)}${flC(30, 134, 9, TPC.r)}${tpT(30, 76, s.T + ' °C', 12)}${tpT(180, 192, `${tpFr(TP_IZ[s.S])} A × ${tpFr(TP_KT[s.T])} × ${tpFr(TP_KG[s.n])} = ${tpFr(r.I, 1)} A`, 15, TPC.v)}`,
  m: [
    [
      'Un seul circuit en 2,5 mm². À partir de quelle température ne tient-il plus 20 A ?',
      (s, r, M) => s.S === 2.5 && s.n === 1 && M.min('T', q => q.I < 20),
      '2,5 mm², un circuit, puis monte la température.',
      '45 °C : 19 A. Sous des tuiles en été, c’est courant.'
    ],
    [
      'Trois circuits serrés, 45 °C, et il faut 20 A. La plus petite section ?',
      (s, r, M) => s.T === 45 && s.n === 3 && M.min('S', q => q.I >= 20),
      '45 °C, trois circuits, puis augmente la section.',
      (s, r) =>
        `6 mm² : ${tpFr(r.I, 1)} A. Ou bien, plus malin : écarter les câbles et les sortir de l’isolant.`
    ],
    [
      'À 30 °C, en 4 mm² : combien de circuits au plus en gardant 20 A ?',
      (s, r, M) => s.T === 30 && s.S === 4 && M.max('n', q => q.I >= 20),
      '30 °C, 4 mm², ajoute des circuits.',
      '4 circuits. Chaque câble chauffe ses voisins.'
    ]
  ],
  l: [
    'Courant supporté = valeur de base × température × groupement',
    'Un fil doit évacuer sa chaleur. Air chaud ou voisins qui chauffent : il en évacue moins, on lui demande moins. Ce calcul suppose tous les circuits à pleine charge en même temps.',
    'Dans un logement les circuits ne sont presque jamais tous à fond ensemble. Dans un atelier, une armoire ou une borne de recharge, si : c’est là que ce calcul est obligatoire.'
  ],
  a: () => {
    const [S, k, n, g] = pick([
      [4, 0.87, 2, 0.8],
      [6, 0.79, 2, 0.8],
      [2.5, 0.94, 3, 0.7]
    ]);
    return [
      num(
        `${tpFr(S)} mm² : ${tpFr(TP_IZ[S])} A de base. Facteurs : ${tpFr(k)} pour la chaleur, ${tpFr(g)} pour ${n} circuits. Courant supporté, en ampères ?`,
        TP_IZ[S] * k * g,
        'A',
        0.03,
        `${tpFr(TP_IZ[S])} × ${tpFr(k)} × ${tpFr(g)} = ${tpFr(TP_IZ[S] * k * g, 1)} A.`
      ),
      q(
        'Le calcul donne 18 A. Quel disjoncteur ?',
        ['16 A', '20 A', '18 A', '25 A'],
        'Toujours le calibre du dessous : le disjoncteur protège le fil.'
      ),
      q(
        'Un câble de borne de recharge traverse 8 m d’isolant soufflé. Le problème ?',
        [
          'Il évacue mal sa chaleur pendant des heures de charge',
          'L’isolant conduit le courant',
          'La tension y est plus forte',
          'Aucun, le câble est double isolation'
        ],
        'Charge longue et câble étouffé : le pire cas. On le sort de l’isolant ou on augmente la section.'
      )
    ];
  }
});

// ---------- tableaux ----------
const tpTemps = x => {
  const P = [
    [1.13, 3600],
    [1.45, 900],
    [2, 120],
    [2.55, 30],
    [5, 7],
    [10, 2],
    [20, 0.8]
  ];
  if (x < 1.13) return Infinity;
  for (let i = 1; i < P.length; i++)
    if (x <= P[i][0]) {
      const [a, b] = [P[i - 1], P[i]];
      return Math.exp(
        Math.log(a[1]) +
          ((Math.log(x) - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0]))) *
            (Math.log(b[1]) - Math.log(a[1]))
      );
    }
  return 0.8;
};
const TP_CB = { B: [3, 5], C: [5, 10], D: [10, 20] };
tp('tab1', {
  t: 'Dans le ventre du disjoncteur 16 A',
  h: [
    'Un disjoncteur 16 A est traversé par 18 A. Que fait-il ?',
    'Il tient, probablement plus d’une heure',
    'Il coupe aussitôt',
    'Il limite le courant à 16 A'
  ],
  v: {
    I: ['Courant', 'A', [16, 18, 23, 32, 48, 80, 120, 160, 320], 3],
    c: [
      'Courbe',
      '',
      [
        ['B', 'B'],
        ['C', 'C'],
        ['D', 'D']
      ],
      1
    ]
  },
  f: s => {
    const x = s.I / 16,
      [a, b] = TP_CB[s.c],
      th = tpTemps(x),
      z = x >= b ? 'mag' : x >= a ? 'dou' : x < 1.13 ? 'non' : 'the',
      dt = t =>
        t >= 60 ? `vers ${tpFr(Math.round(t / 60))} min` : t >= 1.5 ? `vers ${tpFr(t, 0)} s` : 'vers 1 s';
    return {
      x,
      z,
      tx: z === 'mag' ? 'aussitôt' : z === 'dou' ? 'aussitôt ou non' : z === 'non' ? 'ne coupe pas' : dt(th),
      t: z === 'mag' ? 0.01 : z === 'non' ? 7200 : th,
      q: z === 'mag' ? 'magnétique' : z === 'dou' ? 'incertain' : z === 'non' ? 'aucun' : 'thermique'
    };
  },
  r: [
    ['x', 'Fois le calibre', '×', 1],
    ['tx', 'Coupure', '', 0, (s, r) => (r.z === 'mag' ? 'ko' : r.z === 'non' ? 'ok' : '')],
    ['q', 'Déclencheur', '', 0]
  ],
  g: ['I', 't', { n: 'Temps', u: 's', log: 1, cat: 1 }],
  sc: (s, r) => {
    const X = x => 48 + (Math.log(x) / Math.log(22)) * 300,
      Y = t => 178 - ((Math.log10(t) + 2) / 5.86) * 160,
      [a, b] = TP_CB[s.c],
      P = [1.14, 1.3, 1.45, 2, 2.55, 3.5, 5, 7, 10, 14, 20].filter(x => x < a).concat(a);
    return `${flR(X(a), 18, X(b) - X(a), 160, 0, '#ffcf1a', 'opacity=".16"')}${flR(X(b), 18, 348 - X(b), 160, 0, '#ff6b5e', 'opacity=".16"')}${flL(P.map((x, i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(tpTemps(x)).toFixed(1)}`).join('') + `V${Y(0.01).toFixed(1)}H348`, TPC.v, 4)}${tpAxes(48, 178, 300, 160)}${[
      [0.01, '10 ms'],
      [1, '1 s'],
      [60, '1 min'],
      [3600, '1 h']
    ]
      .map(([t, n]) => tpT(44, Y(t) + 4, n, 10.5, TPC.d, 'end'))
      .join(
        ''
      )}${[1, 2, 5, 10, 20].map(x => tpT(X(x), 194, '× ' + x, 10.5, TPC.d)).join('')}${tpT((X(b) + 348) / 2, 32, 'aussitôt', 11, '#ffb3aa')}${flL(`M${X(r.x)} 18V178`, '#fff', 2, 'stroke-dasharray="4 5"')}${flC(X(r.x), r.z === 'non' ? 18 : Y(Math.max(0.01, r.z === 'mag' ? 0.01 : r.t)), 8, '#fff', 'stroke="#111b3d" stroke-width="3"')}`;
  },
  m: [
    [
      'Courbe C : quel est le plus petit courant qui coupe aussitôt, à coup sûr ?',
      (s, r, M) => s.c === 'C' && M.min('I', q => q.z === 'mag'),
      'Monte le courant jusqu’à la zone rouge, sans aller plus loin.',
      '160 A, dix fois le calibre. Entre 80 et 160 A, il peut le faire ou non : la norme laisse une plage.'
    ],
    [
      'Un moteur appelle 120 A au démarrage pendant une demi-seconde. Quelle courbe ne coupera pas aussitôt, à coup sûr ?',
      (s, r) => s.I === 120 && s.c === 'D',
      'Règle 120 A et cherche la courbe où l’on n’est ni en rouge ni en jaune.',
      'La courbe D : son magnétique ne réagit qu’à partir de 160 A. Pour un logement, on reste en C.'
    ],
    [
      'Quel est le plus fort courant que ce 16 A laisse passer sans couper dans l’heure ?',
      (s, r, M) => M.max('I', q => q.z === 'non'),
      'Redescends vers 16 A.',
      '18 A, soit 1,13 fois le calibre. À 1,45 fois, 23 A, il doit couper dans l’heure.'
    ]
  ],
  l: [
    'Deux déclencheurs : la chaleur, puis l’aimant',
    'Le bilame thermique attend, d’autant moins que le courant est fort. La bobine magnétique n’attend pas : B de 3 à 5 fois le calibre, C de 5 à 10, D de 10 à 20. La courbe du labo est une moyenne.',
    'Un disjoncteur qui saute au démarrage d’un moteur : regarde la courbe avant de monter le calibre. On ne change jamais le calibre pour « que ça tienne ».'
  ],
  a: () => {
    const c = pick([10, 20, 32]);
    return [
      num(
        `C${c} : courant qui le fait couper aussitôt à coup sûr, en ampères ?`,
        c * 10,
        'A',
        0.01,
        `Courbe C : 10 × ${c} = ${c * 10} A.`
      ),
      num(`B${c} : même question.`, c * 5, 'A', 0.01, `Courbe B : 5 × ${c} = ${c * 5} A.`),
      q(
        'Un C16 traversé par 30 A pendant une heure, est-ce possible ?',
        [
          'Non : il doit couper bien avant',
          'Oui, il est fait pour',
          'Oui, si la courbe est D',
          'Non, il coupe dès 16,1 A'
        ],
        '30 A, c’est 1,9 fois le calibre : la partie thermique coupe en quelques minutes.'
      )
    ];
  }
});
tp('tab2', {
  t: 'AC, A, F ou B : ce que le tore peut voir',
  h: [
    'Pourquoi un différentiel de type A pour une plaque ou un lave-linge ?',
    'Leur électronique peut faire une fuite que le type AC ne voit pas',
    'Ils consomment plus',
    'Ils sont près de l’eau'
  ],
  v: {
    o: [
      'Forme de la fuite',
      '',
      [
        [0, 'alternative'],
        [1, 'redressée'],
        [2, 'mélangée'],
        [3, 'continue']
      ]
    ],
    t: [
      'Type',
      '',
      [
        [0, 'AC'],
        [1, 'A'],
        [2, 'F'],
        [3, 'B']
      ]
    ]
  },
  f: s => ({
    v: s.t >= s.o ? 1 : 0,
    z: s.t >= s.o ? 'il coupe' : 'il est aveugle',
    a: ['un radiateur', 'une plaque', 'un moteur à variateur', 'une borne, du solaire'][s.o]
  }),
  r: [
    ['z', 'Résultat', '', 0, (s, r) => (r.v ? 'ok' : 'ko')],
    ['a', 'On trouve ça sur', '', 0]
  ],
  g: ['t', 'v', { n: 'Il coupe', max: 1 }],
  sc: (s, r) => {
    const F = [
        x => Math.sin(x * 12.57),
        x => Math.max(0, Math.sin(x * 12.57)),
        x => 0.7 * Math.sin(x * 12.57) + 0.3 * Math.sin(x * 90),
        () => 0.75
      ][s.o],
      V = r.v
        ? s.o === 3
          ? x => 0.8 * Math.sin(x * 25)
          : x => (F(Math.min(1, x + 0.02)) - F(x)) * 4
        : x => (s.o === 1 && s.t === 0 ? 0.08 * Math.sin(x * 12.57) : 0);
    return `${tpT(16, 22, 'la fuite', 12, TPC.d, 'start')}${flL('M16 66H170', '#33427a', 1.5)}${tpOnde(16, 66, 154, 34, F, TPC.r, 3.5)}${tpT(16, 122, 'ce que sent le tore', 12, TPC.d, 'start')}${flL('M16 162H170', '#33427a', 1.5)}${tpOnde(16, 162, 154, 32, x => Math.max(-1, Math.min(1, V(x))), r.v ? TPC.g : '#5b6da8', 3.5)}${flC(248, 96, 48, 'none', 'stroke="#7f90c6" stroke-width="18"')}${flC(248, 96, 48, 'none', 'stroke="#a9b8ea" stroke-width="4"')}${tpFil('M236 30V170', TPC.L, 0.5, 6)}${tpFil('M260 170V30', TPC.N, 0.5, 6)}${flL('M290 116Q312 126 312 146', TPC.v, 4)}${tpBoite(284, 146, 60, 36, r.v ? 'coupe' : 'rien', { c: r.v ? TPC.g : TPC.r, z: 14 })}${tpT(248, 22, 'type ' + ['AC', 'A', 'F', 'B'][s.t], 15, '#fff')}`;
  },
  m: [
    [
      'La plaque a un défaut d’isolement : fuite redressée. Le type le plus simple qui la voit ?',
      (s, r, M) => s.o === 1 && M.min('t', q => q.v),
      'Règle « redressée » et cherche le premier type qui coupe.',
      'Le type A. C’est pour cela que la norme l’impose sur la cuisson et le lave-linge.'
    ],
    [
      'Une borne de recharge peut laisser fuir du continu. Quel type le voit ?',
      (s, r) => s.o === 3 && r.v,
      'Le continu ne fait pas varier le flux : il faut un appareil spécial.',
      'Le type B. Souvent, la borne contient déjà sa propre détection de continu à 6 mA : un type A suffit alors.'
    ],
    [
      'Montre un danger : une fuite bien réelle que le type AC ne voit pas.',
      (s, r) => s.t === 0 && !r.v,
      'Type AC, et autre chose qu’une fuite alternative.',
      'La fuite est là, le tore ne sent presque rien. Pire : un peu de continu peut endormir un type AC ou A.'
    ]
  ],
  l: [
    'AC < A < F < B : chacun voit ce que voit le précédent, et plus',
    'Le tore ne réagit qu’à un flux qui change. Une fuite continue ne change pas : seul le type B sait la mesurer.',
    'Logement : type A pour la cuisson, le lave-linge et la borne de recharge, selon sa notice. Type F pour les moteurs monophasés à variateur, comme certaines pompes à chaleur, si le fabricant le demande.'
  ],
  a: () => [
    q(
      'Circuit du lave-linge : quel différentiel ?',
      ['30 mA type A', '30 mA type AC', '300 mA type A', '500 mA type AC'],
      'Son électronique peut produire une fuite redressée.'
    ),
    q(
      'La notice d’une borne dit : « détection de courant continu 6 mA intégrée ». Que mets-tu en amont ?',
      ['Un 30 mA type A', 'Un 30 mA type AC', 'Rien, tout est dans la borne', 'Un type B obligatoirement'],
      'La borne surveille le continu, le type A s’occupe du reste.'
    ),
    q(
      'Peut-on remplacer un type AC par un type A ?',
      [
        'Oui, il voit la même chose et plus',
        'Non, jamais',
        'Seulement en triphasé',
        'Seulement s’il est neuf'
      ],
      'L’inverse, lui, est interdit sur les circuits qui demandent un type A.'
    )
  ]
});
tp('tab3', {
  t: 'Le neutre sur la mauvaise barre',
  h: [
    'Après une refonte, le différentiel saute dès qu’on allume une lampe d’un autre groupe. Le plus probable ?',
    'Le neutre de ce circuit est revenu sur l’autre différentiel',
    'La lampe a un défaut de terre',
    'Le différentiel est trop sensible'
  ],
  v: {
    n: [
      'Neutre du circuit 1',
      '',
      [
        [1, 'sur la barre A'],
        [0, 'sur la barre B']
      ]
    ],
    a: [
      'Circuit 1 (groupe A)',
      '',
      [
        [0, 'éteint'],
        [5, 'LED 5 W'],
        [500, '500 W'],
        [2000, '2 000 W']
      ],
      2
    ],
    b: [
      'Circuit 2 (groupe B)',
      '',
      [
        [0, 'éteint'],
        [1000, '1 000 W']
      ]
    ]
  },
  f: s => {
    const i = (s.a / 230) * 1000,
      d = s.n ? 0 : i;
    return { A: d, B: d, z: d < 15 ? 'tiennent' : d < 30 ? 'hésitent' : 'sautent' };
  },
  r: [
    ['A', 'Écart vu par A', 'mA', 0, (s, r) => (r.A >= 30 ? 'ko' : r.A < 15 ? 'ok' : '')],
    ['B', 'Écart vu par B', 'mA', 0, (s, r) => (r.B >= 30 ? 'ko' : r.B < 15 ? 'ok' : '')],
    ['z', 'Les deux 30 mA', '', 0, (s, r) => (r.A >= 30 ? 'ko' : r.A < 15 ? 'ok' : '')]
  ],
  g: ['a', 'A', { lim: 30, limT: '30 mA' }],
  sc: (s, r) => {
    const v = s.a ? Math.max(0.15, Math.min(1, s.a / 2000)) : 0,
      w = s.b ? 0.6 : 0,
      df = (x, t, e) =>
        `${flR(x, 14, 66, 52, 7, '#f3f6fc', `stroke="${e >= 30 ? TPC.r : e >= 15 ? TPC.v : TPC.g}" stroke-width="4"`)}${flT(x + 33, 36, t, 16)}${flT(x + 33, 55, tpFr(e, 0) + ' mA', 12)}`;
    return `${df(40, 'A', r.A)}${df(232, 'B', r.B)}${flR(24, 84, 104, 9, 4, TPC.N)}${flR(216, 84, 104, 9, 4, TPC.N)}${tpT(134, 92, 'barre A', 11, TPC.d, 'start')}${tpT(210, 106, 'barre B', 11, TPC.d, 'end')}${tpFil('M56 66V150', TPC.L, v, 6)}${tpFil(s.n ? 'M96 150V93' : 'M96 150V122H232V93', TPC.N, v, 6)}${tpFil('M256 66V150', TPC.L, w, 6)}${tpFil('M296 150V93', TPC.N, w, 6)}${flR(40, 150, 72, 42, 8, '#24315f')}${tpLampe(76, 170, s.a ? 0.2 + v * 0.8 : 0, 13)}${flR(240, 150, 72, 42, 8, '#24315f')}${tpLampe(276, 170, s.b ? 0.8 : 0, 13)}`;
  },
  m: [
    [
      'Mets le neutre sur la mauvaise barre, sans que rien ne saute.',
      (s, r) => !s.n && r.A < 15,
      'Tant que rien ne consomme sur ce circuit…',
      'Circuit éteint, aucun écart : l’erreur dort. Elle se réveillera chez le client, le soir.'
    ],
    [
      'Toujours mal raccordé, trouve une charge qui fait hésiter les différentiels, entre 15 et 30 mA.',
      (s, r) => !s.n && r.A >= 15 && r.A < 30,
      'Une toute petite charge.',
      '5 W de LED, 22 mA d’écart : ça saute un jour, pas le lendemain. La panne la plus agaçante du métier.'
    ],
    [
      'Répare, et prouve-le avec la plus forte charge.',
      s => s.n === 1 && s.a === 2000,
      'Remets le neutre à sa place, puis charge le circuit.',
      '8,7 A dans la phase, 8,7 A dans le neutre : écart nul. On prouve toujours en charge.'
    ]
  ],
  l: [
    'Un neutre revient par le différentiel de sa phase',
    'Mal placé, le courant sort par A et rentre par B. Les deux voient un écart égal au courant du circuit : les deux peuvent sauter.',
    'À la refonte, on relève chaque neutre avec sa phase, on numérote les deux fils ensemble, et on essaie chaque circuit en charge avant de partir.'
  ],
  a: () => {
    const P = pick([10, 20, 60, 100]);
    return [
      num(
        `Neutre mal placé, lampe de ${P} W. Écart vu par les différentiels, en mA ?`,
        (P / 230) * 1000,
        'mA',
        0.03,
        `${P} ÷ 230 = ${tpFr(P / 230, 3)} A, soit ${tpFr((P / 230) * 1000, 0)} mA.`
      ),
      q(
        'Deux différentiels tombent ensemble quand on allume le salon. Tu cherches…',
        [
          'Un neutre partagé ou inversé entre les deux groupes',
          'Deux différentiels en panne',
          'Une terre coupée',
          'Une surcharge du salon'
        ],
        'Deux à la fois, c’est la signature d’un neutre qui passe d’un groupe à l’autre.'
      ),
      q(
        'Comment retrouver le neutre d’une phase sur un vieux tableau, hors tension ?',
        [
          'En suivant la paire à la continuité, circuit par circuit',
          'À la couleur du fil',
          'Au hasard, puis essai',
          'En prenant le plus proche'
        ],
        'Les couleurs anciennes mentent. La mesure, non.'
      )
    ];
  }
});
tp('tab4', {
  t: 'Les cinquante centimètres du parafoudre',
  h: [
    'Un parafoudre neuf est raccordé avec 1,50 m de fils. Problème ?',
    'Oui : la longueur des fils ajoute une tension que l’installation reçoit',
    'Non, seul le parafoudre compte',
    'Non, tant que la section est bonne'
  ],
  v: {
    L: ['Longueur totale des fils', 'm', [0.2, 0.5, 0.8, 1, 1.5, 2], 3],
    U: ['Niveau du parafoudre (Up)', 'kV', [1.2, 1.5, 1.8], 1]
  },
  f: s => ({ f: s.L, t: s.U + s.L }),
  r: [
    ['f', 'Ajouté par les fils', 'kV', 1, (s, r) => (s.L > 0.5 ? 'ko' : 'ok')],
    ['t', 'Reçu par les appareils', 'kV', 1, (s, r) => (r.t > 2.5 ? 'ko' : 'ok')]
  ],
  g: ['L', 't', { lim: 2.5, limT: '2,5 kV au plus' }],
  sc: (s, r) => {
    const b = s.L * 34;
    return `${flP('M40 8l26 -4l-14 34l16 -4l-34 50l10 -34l-14 3z', '#ffcf1a')}${tpFil('M70 60H330', TPC.L, 0.4, 6)}${flL(`M150 60V${74 + b / 2}`, TPC.L, 6)}${flR(126, 74 + b / 2, 48, 44, 6, '#f3f6fc')}${flP(`M150 ${80 + b / 2}l-9 17h8l-4 15l13 -20h-8l6 -12z`, '#1f9d55')}${flL(`M150 ${118 + b / 2}V${118 + b}`, TPC.T, 6)}${flL(`M90 ${118 + b}H210`, '#5fd07a', 8)}${tpT(182, 72 + b / 2, tpFr(s.L) + ' m', 13, s.L > 0.5 ? TPC.r : TPC.g, 'start')}${tpBoite(252, 84, 80, 44, 'télé, box', {})}${flL('M292 60V84', TPC.L, 5)}${tpT(292, 154, tpFr(r.t, 1) + ' kV', 24, r.t > 2.5 ? TPC.r : TPC.g)}${tpT(292, 174, r.t > 2.5 ? 'grillés' : 'sauvés', 13, r.t > 2.5 ? TPC.r : TPC.g)}`;
  },
  m: [
    [
      'Parafoudre de 1,5 kV et 2 m de fils. Que reçoivent les appareils ?',
      s => s.U === 1.5 && s.L === 2,
      '1,5 kV et 2 m.',
      '3,5 kV pour des appareils qui en tiennent 2,5. Le parafoudre a marché, et la télé est morte quand même.'
    ],
    [
      'Quel câblage le plus long respecte la règle des 50 cm ?',
      s => s.L === 0.5,
      'Cinquante centimètres en tout, aller et retour compris.',
      (s, r) => `${tpFr(r.t, 1)} kV avec ce parafoudre. La règle garde de la marge.`
    ],
    [
      'Avec un parafoudre de 1,8 kV, quelle est la plus grande longueur qui protège encore des appareils à 2,5 kV ?',
      (s, r, M) => s.U === 1.8 && M.max('L', q => q.t <= 2.5),
      '1,8 kV, puis allonge jusqu’à la limite.',
      '50 cm. Un parafoudre moins bon ne pardonne rien.'
    ]
  ],
  l: [
    'Tension reçue = Up + 1 kV par mètre de fil',
    'La foudre monte si vite que même un fil droit résiste : environ 1 µH par mètre, soit 1 000 V par mètre quand le courant grimpe de 1 000 A par microseconde.',
    'Place le parafoudre au plus près de la barrette de terre et du disjoncteur de tête. L plus L’ plus L’’ : 50 cm au total, sans boucle, avec son disjoncteur associé.'
  ],
  a: () => {
    const L = pick([0.4, 0.7, 1.2]);
    return [
      num(
        `Up de 1,3 kV et ${tpFr(L)} m de fils. Tension reçue, en kV ?`,
        1.3 + L,
        'kV',
        0.03,
        `1,3 + ${tpFr(L)} = ${tpFr(1.3 + L)} kV.`
      ),
      q(
        'Le voyant du parafoudre est rouge. Que fais-tu ?',
        [
          'Je remplace la cartouche ou le module : il ne protège plus',
          'Rien, il s’est déclenché',
          'Je réarme le disjoncteur',
          'Je le débranche'
        ],
        'Il a donné sa vie. L’installation marche, mais sans protection.'
      ),
      q(
        'Une maison alimentée par une ligne aérienne nue, dans une zone très orageuse. Le parafoudre ?',
        ['Obligatoire', 'Facultatif', 'Interdit en monophasé', 'Réservé aux immeubles'],
        'Alimentation aérienne et zone à plus de 25 jours d’orage par an : la norme l’impose. Une maison avec paratonnerre aussi.'
      )
    ];
  }
});
tp('tab5', {
  t: 'Équilibrer pour soulager le neutre',
  h: ['Trois phases chargées chacune à 20 A. Quel courant dans le neutre commun ?', '0 A', '60 A', '20 A'],
  v: {
    a: ['Phase 1', 'A', [0, 5, 10, 15, 20, 25], 5],
    b: ['Phase 2', 'A', [0, 5, 10, 15, 20, 25], 3],
    c: ['Phase 3', 'A', [0, 5, 10, 15, 20, 25]]
  },
  f: s => ({
    n: Math.sqrt(Math.max(0, s.a * s.a + s.b * s.b + s.c * s.c - s.a * s.b - s.b * s.c - s.a * s.c)),
    t: Math.max(s.a, s.b, s.c)
  }),
  r: [
    ['n', 'Courant dans le neutre', 'A', 1, (s, r) => (r.n < 6 ? 'ok' : r.n > 15 ? 'ko' : '')],
    ['t', 'Phase la plus chargée', 'A', 0]
  ],
  g: ['c', 'n', {}],
  sc: (s, r) => {
    const k = 2.5,
      A = [90, -30, 210].map(d => (d * Math.PI) / 180),
      I = [s.a, s.b, s.c],
      C = ['#d2773f', '#dfe7ff', '#9aa6c4'],
      o = [96, 108],
      S0 = I.reduce((z, i, j) => [z[0] + i * Math.cos(A[j]), z[1] - i * Math.sin(A[j])], [0, 0]);
    return `${flC(o[0], o[1], 62, 'none', 'stroke="#2b3a70" stroke-width="2"')}${I.map((i, j) => (i ? flL(`M${o[0]} ${o[1]}l${(k * i * Math.cos(A[j])).toFixed(1)} ${(-k * i * Math.sin(A[j])).toFixed(1)}`, C[j], 6) : '')).join('')}${r.n > 0.2 ? flL(`M${o[0]} ${o[1]}l${(k * S0[0]).toFixed(1)} ${(k * S0[1]).toFixed(1)}`, TPC.N, 7, 'stroke-dasharray="2 10"') : ''}${flC(o[0], o[1], 6, '#fff')}${I.map((i, j) => tpBarre(206, 34 + j * 40, 136, i, 25, { t: 'L' + (j + 1), v: i + ' A', c: C[j] })).join('')}${tpBarre(206, 158, 136, r.n, 25, { t: 'neutre', v: tpFr(r.n, 1) + ' A', c: TPC.N })}`;
  },
  m: [
    [
      'Charge les trois phases à 10 A au moins, et annule le courant du neutre.',
      (s, r) => r.n < 0.1 && s.a >= 10,
      'Les trois phases doivent se ressembler.',
      'Trois courants égaux, décalés d’un tiers de tour : ils s’annulent. Le neutre se repose.'
    ],
    [
      'Fais travailler le neutre autant qu’une phase à 25 A.',
      (s, r) => Math.abs(r.n - 25) < 0.1 && r.t === 25,
      'Une phase chargée, les autres vides.',
      '25 A : le pire des tableaux. Une phase au maximum pendant que deux dorment.'
    ],
    [
      'Phase 1 à 25 A et phase 2 à 15 A sont figées. Que mets-tu sur la phase 3 pour soulager le neutre au mieux ?',
      (s, r, M) => s.a === 25 && s.b === 15 && M.min('c', q => q.n < 8.7),
      'Garde 25 et 15. Essaie les valeurs de la phase 3 et regarde le neutre.',
      '20 A : entre les deux autres. Le neutre tombe à 8,7 A.'
    ]
  ],
  l: [
    'Équilibré : le neutre ne porte rien',
    'Le courant du neutre n’est pas la somme, c’est ce qui reste après compensation : √(a² + b² + c² − ab − bc − ca). Avec beaucoup d’électronique, un neutre peut quand même se charger.',
    'En triphasé chez un particulier, répartis les gros appareils : plaque sur une phase, chauffe-eau sur une autre, chauffage partagé. L’abonnement coupe dès qu’une seule phase dépasse.'
  ],
  a: () => [
    num(
      'Phases à 30 A, 0 A et 0 A. Courant du neutre, en ampères ?',
      30,
      'A',
      0.02,
      'Rien ne compense : tout revient par le neutre.'
    ),
    num(
      'Triphasé 9 kVA : 3 kVA par phase. Courant au plus sur une phase de 230 V, en ampères ?',
      13,
      'A',
      0.03,
      '3 000 ÷ 230 = 13 A. En triphasé, un gros appareil monophasé fait vite sauter.'
    ),
    q(
      'Triphasé 9 kVA : un four de 3,5 kW fait couper le compteur alors que tout le reste est éteint. Pourquoi ?',
      [
        'Sa phase dépasse les 3 kVA qui lui reviennent',
        'Le four est en court-circuit',
        'Le neutre est coupé',
        'Le total dépasse 9 kVA'
      ],
      'Chaque phase n’a que le tiers de l’abonnement.'
    )
  ]
});

// ---------- mesures ----------
tp('mes1', {
  t: 'Bien choisir son calibre',
  h: [
    'Tu mesures une pile de 1,5 V sur le calibre 600 V. Que lis-tu ?',
    'Un nombre inutilisable, 1 ou 2 V',
    '1,530 V, comme d’habitude',
    'Rien, l’appareil grille'
  ],
  v: {
    s: [
      'Ce que tu mesures',
      '',
      [
        [1.53, 'pile'],
        [12.64, 'batterie'],
        [231.4, 'prise']
      ],
      2
    ],
    c: ['Calibre', 'V', [2, 20, 200, 600]]
  },
  f: s => {
    const pas = s.c === 600 ? 1 : s.c / 2000,
      ol = s.s > s.c,
      a = Math.round(s.s / pas) * pas,
      e = s.s * 0.005 + 2 * pas;
    return {
      a: ol ? 'OL' : a.toFixed(Math.max(0, Math.round(-Math.log10(pas)))).replace('.', ','),
      e: ol ? 'dépassé' : '± ' + tpFr(e, 3) + ' V',
      p: ol ? 100 : (e / s.s) * 100,
      ol
    };
  },
  r: [
    ['a', 'Affichage', '', 0, (s, r) => (r.ol ? 'ko' : '')],
    ['e', 'Erreur possible', '', 0],
    ['p', 'Soit', '%', 1, (s, r) => (r.p > 5 ? 'ko' : r.p < 2 ? 'ok' : '')]
  ],
  g: ['c', 'p', { cat: 1 }],
  sc: (s, r) =>
    `${flR(196, 14, 140, 182, 18, '#ffcf1a')}${flR(210, 28, 112, 56, 8, '#cfe8d2')}${flT(314, 68, r.a, 30, { a: 'end' })}${flC(266, 140, 36, '#14204a')}${['2', '20', '200', '600'].map((t, i) => flT(266 + 47 * Math.cos(Math.PI * (1.2 + i * 0.2)), 145 + 47 * Math.sin(Math.PI * (1.2 + i * 0.2)), t, 11)).join('')}${flL(`M266 140L${266 + 28 * Math.cos(Math.PI * (1.2 + [2, 20, 200, 600].indexOf(s.c) * 0.2))} ${140 + 28 * Math.sin(Math.PI * (1.2 + [2, 20, 200, 600].indexOf(s.c) * 0.2))}`, '#fff', 6)}${s.s < 5 ? `${flR(46, 60, 56, 100, 8, '#c9742a')}${flR(62, 48, 24, 12, 3, '#d9dfe8')}${tpT(74, 116, '1,5 V', 13, '#fff')}` : s.s < 50 ? `${flR(24, 74, 104, 76, 8, '#c9d4f5')}${flR(38, 62, 16, 12, 2, TPC.r)}${flR(98, 62, 16, 12, 2, '#14204a')}${flT(76, 118, '12 V', 16)}` : `${flR(28, 62, 96, 96, 16, '#f3f6fc')}${flC(76, 110, 34, '#dfe4ee')}${flC(64, 110, 5, '#14204a')}${flC(88, 110, 5, '#14204a')}`}${flL('M206 186Q160 214 140 170T104 100', TPC.r, 4)}`,
  m: [
    [
      'Trouve le réglage le plus précis pour la pile.',
      (s, r, M) => s.s === 1.53 && M.min('c', q => !q.ol),
      'Le plus petit calibre qui ne dépasse pas.',
      (s, r) => `${r.a} V, à moins de 1 % près. Le bon calibre est juste au-dessus de la valeur.`
    ],
    [
      'Trouve le calibre qui convient à la prise.',
      (s, r) => s.s === 231.4 && !r.ol,
      'Un calibre plus grand que 231 V.',
      '600 V. Sur 200 V, il affiche OL : dépassé, pas « rien ».'
    ],
    [
      'Batterie : trouve le pire calibre qui affiche quand même un nombre.',
      (s, r, M) => s.s === 12.64 && M.max('c', q => !q.ol),
      'Le plus grand calibre écrase les décimales.',
      (s, r) => `${r.a} V à ${tpFr(r.p, 0)} % près : impossible de dire si la batterie est chargée.`
    ]
  ],
  l: [
    'Le plus petit calibre au-dessus de la valeur',
    'L’erreur a deux parts : un pourcentage de la lecture et quelques unités du dernier chiffre. Ici 0,5 % et 2 unités, comme un multimètre courant.',
    'Valeur inconnue : commence par le plus grand calibre, puis descends. Un appareil à calibre automatique le fait seul, mais c’est toujours à toi de choisir alternatif ou continu.'
  ],
  a: () => [
    q(
      'L’écran affiche OL en volts. Ça veut dire…',
      [
        'La valeur dépasse le calibre',
        'Il n’y a pas de tension',
        'La pile du multimètre est morte',
        'Le fil est coupé'
      ],
      'Danger : la tension est plus forte que prévu, pas absente.'
    ),
    num(
      'Précision : 1 % de la lecture. Tu lis 230 V. Erreur possible, en volts ?',
      2.3,
      'V',
      0.03,
      '1 % de 230 = 2,3 V.'
    ),
    q(
      'Pour mesurer 24 V, calibres 2, 20, 200 et 600. Lequel ?',
      ['200 V', '20 V', '600 V', '2 V'],
      '20 est trop petit. 200 est le premier au-dessus.'
    )
  ]
});
tp('mes2', {
  t: 'Ce que la pince voit vraiment',
  h: [
    'Tu mets tout le câble d’un four en marche dans la pince. Elle affiche…',
    'Presque 0 A',
    '10 A',
    '20 A : l’aller et le retour'
  ],
  v: {
    c: [
      'Dans la mâchoire',
      '',
      [
        [0, 'la phase'],
        [1, 'phase + neutre'],
        [2, 'tout le câble']
      ]
    ],
    n: ['Tours autour de la pince', '', [1, 5, 10]],
    I: ['L’appareil tire', 'A', [0.1, 2, 10], 2]
  },
  f: s => ({ a: [s.I, 0.02, 0][s.c] * s.n, v: s.c ? (s.c === 1 ? 'la fuite' : 'rien') : 'l’appareil' }),
  r: [
    ['a', 'La pince affiche', 'A', 2],
    ['v', 'Elle mesure', '', 0]
  ],
  g: ['c', 'a', {}],
  sc: (s, r) => {
    const F = [
      [TPC.L, 0],
      [TPC.N, 1],
      [TPC.T, 2]
    ].filter(([, k]) => k <= s.c);
    return `${flP('M150 104A62 62 0 1 1 150 106', 'none', 'stroke="#ff8c1a" stroke-width="17"')}${flR(60, 158, 60, 50, 8, '#ff8c1a')}${flR(66, 166, 48, 26, 4, '#cfe8d2')}${flT(90, 185, tpFr(r.a, 2), 14)}${F.map(
      ([c], i) => {
        const y = 92 + i * 16 - F.length * 6;
        return s.n === 1
          ? tpFil(`M8 ${y}H${250}`, c, Math.min(1, 0.2 + s.I / 12), 8)
          : `${flL(`M8 ${y}H70`, c, 7)}${Array.from({ length: Math.min(s.n, 7) }, (_, j) => flL(`M${66 + j * 9} ${y + 14}q-5 -26 6 -30`, c, 5)).join('')}${flL(`M${72 + Math.min(s.n, 7) * 9} ${y}H250`, c, 7)}`;
      }
    ).join(
      ''
    )}${flR(250, 56, 84, 88, 10, '#24315f', 'stroke="#5b6da8" stroke-width="2"')}${flR(262, 84, 60, 44, 4, s.I > 1 ? '#ff9d5c' : '#33427a')}${tpT(292, 74, tpFr(s.I) + ' A', 14)}${tpT(292, 166, s.n > 1 ? `${s.n} passages` : '', 13, TPC.v)}`;
  },
  m: [
    [
      'Le four tire 10 A. Fais afficher exactement zéro à la pince.',
      (s, r) => s.I === 10 && r.a === 0,
      'Tout ce qui part et tout ce qui revient, terre comprise.',
      'Aller, retour et terre : la somme fait toujours zéro. Si un débutant te dit « pas de courant », regarde ce qu’il a pincé.'
    ],
    [
      'Une box tire 0,1 A : trop peu pour bien lire. Obtiens 1 A à l’écran sans toucher à la box.',
      (s, r) => s.I === 0.1 && Math.abs(r.a - 1) < 0.01,
      'Fais passer la phase plusieurs fois dans la mâchoire.',
      '10 tours : 1 A affiché, donc 0,1 A réel. On divise par le nombre de tours.'
    ],
    [
      'L’appareil tire 10 A et perd 20 mA vers la terre. Ne lis que cette fuite, sans l’amplifier.',
      s => s.I === 10 && s.c === 1 && s.n === 1,
      'Phase et neutre ensemble, mais pas la terre.',
      '0,02 A : exactement ce que voit un différentiel. Une pince de fuite fait ça au dixième de milliampère.'
    ]
  ],
  l: [
    'La pince mesure la somme de ce qui la traverse',
    'Un courant qui part et le même qui revient s’annulent. Un fil qui passe dix fois compte dix fois.',
    'Pour un appareil : un seul fil. Pour une fuite : phase et neutre ensemble. Une rallonge « éclatée », gaine ouverte et fils séparés, évite de démonter quoi que ce soit.'
  ],
  a: () => {
    const n = pick([4, 5, 8]),
      a = pick([1.2, 2, 2.4]);
    return [
      num(
        `La phase fait ${n} tours dans la pince, qui affiche ${tpFr(a)} A. Courant réel, en ampères ?`,
        a / n,
        'A',
        0.03,
        `${tpFr(a)} ÷ ${n} = ${tpFr(a / n, 3)} A.`
      ),
      num(
        'Phase : 6,35 A. Neutre : 6,31 A. Que lit une pince posée sur les deux, en mA ?',
        40,
        'mA',
        0.05,
        '6,35 − 6,31 = 0,04 A, soit 40 mA.'
      ),
      q(
        'La pince affiche 0 A sur un câble de radiateur bien chaud. Pourquoi ?',
        [
          'Phase et neutre sont pincés ensemble',
          'Le radiateur est en panne',
          'La pince ne marche qu’en continu',
          'Le câble est trop gros'
        ],
        'Il faut isoler un seul conducteur.'
      )
    ];
  }
});
tp('mes3', {
  t: 'Un seul mauvais circuit, et tout paraît mauvais',
  h: [
    'Quatre circuits ensemble donnent 0,3 MΩ d’isolement. Il en faut 0,5. Combien sont en défaut ?',
    'Un seul peut suffire',
    'Les quatre',
    'Au moins deux'
  ],
  i: () => ri(0, 3),
  v: {
    a: [
      'Circuit 1',
      '',
      [
        [0, 'séparé'],
        [1, 'relié']
      ],
      1
    ],
    b: [
      'Circuit 2',
      '',
      [
        [0, 'séparé'],
        [1, 'relié']
      ]
    ],
    c: [
      'Circuit 3',
      '',
      [
        [0, 'séparé'],
        [1, 'relié']
      ]
    ],
    d: [
      'Circuit 4',
      '',
      [
        [0, 'séparé'],
        [1, 'relié']
      ]
    ]
  },
  f: s => {
    const Z = [200, 80, 500, 120].map((x, i) => (i === (s._ || 0) ? 0.3 : x)),
      g = [s.a, s.b, s.c, s.d].reduce((z, k, i) => z + (k ? 1 / Z[i] : 0), 0),
      R = g ? 1 / g : Infinity;
    return {
      R,
      M: Math.min(R, 100),
      A: g ? (R > 99 ? '> 99' : tpFr(R, 2)) : 'rien de relié',
      z: !g ? '' : R >= 0.5 ? 'conforme' : 'mauvais',
      n: s.a + s.b + s.c + s.d
    };
  },
  r: [
    ['A', 'Isolement, en MΩ', '', 0, (s, r) => (!r.n ? '' : r.R >= 0.5 ? 'ok' : 'ko')],
    ['z', 'Verdict (0,5 MΩ au moins)', '', 0, (s, r) => (!r.n ? '' : r.R >= 0.5 ? 'ok' : 'ko')]
  ],
  g: ['a', 'M', { n: 'Isolement', u: 'MΩ', lim: 0.5, limT: '0,5 MΩ' }],
  sc: (s, r) =>
    `${flR(14, 20, 112, 76, 10, '#d24a3a')}${flR(24, 30, 92, 36, 5, '#cfe8d2')}${flT(70, 55, r.n ? r.A : 'OL', 20)}${tpT(70, 86, '500 V continu', 11, '#fff')}${flL('M70 96V120H350', '#c9ccd4', 6)}${[
      s.a,
      s.b,
      s.c,
      s.d
    ]
      .map((k, i) => {
        const x = 104 + i * 66;
        return `${flL(k ? `M${x} 120V150` : `M${x} 120l14 22`, k ? TPC.v : '#5b6da8', 5)}${flC(x, 120, 5, '#fff')}${flC(x, 152, 5, '#fff')}${tpBoite(x - 26, 156, 52, 34, 'C' + (i + 1), { s: k ? '#ffcf1a' : '#5b6da8' })}`;
      })
      .join('')}${tpT(246, 60, r.z || 'relie un circuit', 18, r.z === 'mauvais' ? TPC.r : TPC.g)}`,
  m: [
    [
      'Relie les quatre circuits et mesure l’ensemble.',
      (s, r) => r.n === 4,
      'Les quatre sur « relié ».',
      'Mauvais. Mais qui ? Une mesure globale dit s’il y a un problème, pas où.'
    ],
    [
      'Trouve le coupable : laisse-le seul relié.',
      (s, r) => r.n === 1 && r.R < 0.5,
      'Essaie les circuits un par un : un seul fait chuter la valeur.',
      '0,3 MΩ à lui tout seul. Inutile d’ouvrir les trois autres.'
    ],
    [
      'Prouve maintenant que tous les autres sont sains.',
      (s, r) => r.n === 3 && r.R >= 0.5,
      'Relie tout, sauf lui.',
      (s, r) =>
        `${r.A} MΩ sur les trois. Tu peux remettre ces circuits en service et ne travailler que sur un.`
    ]
  ],
  l: [
    '1 ÷ R total = 1 ÷ R1 + 1 ÷ R2 + 1 ÷ R3…',
    'Les isolements sont en parallèle : le total est toujours plus bas que le plus mauvais. Un seul circuit malade fait échouer l’ensemble.',
    'Isolement mesuré sous 500 V continu, hors tension, appareils débranchés, entre les conducteurs actifs et la terre. Neuf, on attend bien plus que le minimum de 0,5 MΩ.'
  ],
  a: () => [
    num(
      'Deux circuits à 2 MΩ chacun, reliés ensemble. Isolement total, en MΩ ?',
      1,
      'MΩ',
      0.03,
      'Deux valeurs égales en parallèle : la moitié.'
    ),
    num(
      'Un circuit à 10 MΩ et un autre à 0,4 MΩ, ensemble. Total, en MΩ ?',
      0.385,
      'MΩ',
      0.04,
      '1 ÷ (1/10 + 1/0,4) = 0,385 MΩ : presque la valeur du mauvais.'
    ),
    q(
      'Pourquoi débrancher les appareils avant la mesure ?',
      [
        '500 V peuvent abîmer leur électronique, et ils faussent la mesure',
        'Pour consommer moins',
        'Pour que le différentiel ne saute pas',
        'Ce n’est pas nécessaire'
      ],
      'Box, variateurs, parafoudre : on isole tout ce qui n’est pas un fil.'
    )
  ]
});
tp('mes4', {
  t: 'La caméra thermique ment à mi-charge',
  h: [
    'Un serrage est contrôlé à la caméra un dimanche, atelier arrêté. Elle ne montre rien. Est-il bon ?',
    'Impossible à dire : sans courant, rien ne chauffe',
    'Oui, il est froid',
    'Non, un bon serrage doit être tiède'
  ],
  v: {
    c: ['Charge au moment du contrôle', '%', [20, 40, 60, 80, 100], 2],
    d: [
      'Gravité du défaut',
      '',
      [
        [10, 'léger'],
        [30, 'sérieux'],
        [60, 'grave']
      ],
      1
    ]
  },
  f: s => ({ m: s.d * (s.c / 100) ** 2, p: s.d }),
  r: [
    ['m', 'Écart vu par la caméra', '°C', 1, (s, r) => (r.m > 40 ? 'ko' : '')],
    ['p', 'Écart à pleine charge', '°C', 0, (s, r) => (r.p > 40 ? 'ko' : r.p <= 10 ? 'ok' : '')]
  ],
  g: ['c', 'm', { max: 60 }],
  sc: (s, r) => {
    const e = r.m / 50;
    return `${flR(20, 20, 190, 170, 10, '#1a1450')}${[0, 1, 2].map(i => `${flR(42 + i * 54, 60, 40, 74, 6, '#33257e')}${flL(`M${62 + i * 54} 20V60M${62 + i * 54} 134V190`, i === 1 ? tpFeu(0.15 + e * 0.6) : '#3f3192', 9)}`).join('')}${flC(116, 72, 14 + e * 16, tpFeu(e * 0.7), 'opacity=".5"')}${flC(116, 72, 9 + e * 5, e > 0.8 ? '#fff3c4' : tpFeu(0.2 + e))}${flL('M108 72H124M116 64V80', '#fff', 1.5)}${flR(226, 20, 14, 170, 4, '#1a1450')}${[0, 1, 2, 3, 4, 5].map(i => flR(226, 162 - i * 28, 14, 29, 0, ['#33257e', '#6c3fae', '#c2478f', '#ff7a3c', '#ffcf1a', '#fff3c4'][i])).join('')}${tpT(296, 66, '+' + tpFr(r.m, 0) + ' °C', 24, e > 0.7 ? TPC.r : TPC.v)}${tpT(296, 86, 'à l’écran', 12, TPC.d)}${tpT(296, 134, '+' + s.d + ' °C', 20)}${tpT(296, 154, 'à pleine charge', 12, TPC.d)}`;
  },
  m: [
    [
      'Un défaut grave existe. Trouve la charge où la caméra montre moins de 10 °C d’écart, mais plus de 5.',
      (s, r) => s.d === 60 && r.m < 10 && r.m > 5,
      'Défaut grave, puis baisse la charge.',
      '40 % de charge : 9,6 °C seulement. On classerait « à surveiller » un défaut à réparer aujourd’hui.'
    ],
    [
      'Fais apparaître presque la même image avec un défaut léger.',
      (s, r) => s.d === 10 && Math.abs(r.m - 9.6) < 1,
      'Défaut léger, cherche 10 °C.',
      'Léger à 100 %, grave à 40 % : la même tache. Sans noter la charge, l’image ne vaut rien.'
    ],
    [
      'Défaut sérieux : quelle charge au moins pour dépasser 15 °C d’écart ?',
      (s, r, M) => s.d === 30 && M.min('c', q => q.m > 15),
      'Défaut sérieux, puis monte la charge.',
      '80 %. On programme un contrôle quand l’atelier tourne, pas quand il dort.'
    ]
  ],
  l: [
    'Écart à pleine charge = écart lu × (pleine charge ÷ charge)²',
    'La chaleur d’un contact suit le carré du courant. En première approche, l’échauffement aussi.',
    'Note toujours le courant au moment de la photo, et compare la borne à ses voisines identiques. Un défaut se confirme ensuite, hors tension, à la clé dynamométrique.'
  ],
  a: () => {
    const d = pick([6, 8, 10]);
    return [
      num(
        `À 50 % de charge, un contact montre ${d} °C de plus que ses voisins. Écart attendu à pleine charge, en °C ?`,
        d * 4,
        '°C',
        0.03,
        `${d} × (100 ÷ 50)² = ${d} × 4 = ${d * 4} °C.`
      ),
      q(
        'Tu trouves un bornier à +50 °C sous 90 % de charge. Que fais-tu ?',
        [
          'Je signale tout de suite et je fais couper pour resserrer',
          'Je resserre sous tension',
          'Je note pour l’an prochain',
          'Je baisse le thermostat'
        ],
        'On ne touche pas une borne brûlante sous tension : coupure, consignation, reprise du contact.'
      ),
      q(
        'Une barre de cuivre brillante paraît froide à la caméra. Méfiance ?',
        [
          'Oui : le métal poli renvoie l’image d’autre chose',
          'Non, le cuivre ne chauffe pas',
          'Non, la caméra corrige toute seule',
          'Oui, elle est sûrement coupée'
        ],
        'On vise une zone mate, ou un morceau d’adhésif posé hors tension.'
      )
    ];
  }
});
tp('mes5', {
  t: 'Terre : le secret des 62 %',
  h: [
    'Pour mesurer une prise de terre avec deux piquets, où planter celui du milieu ?',
    'Vers 62 % de la distance',
    'Exactement au milieu',
    'Le plus près possible de la terre à mesurer'
  ],
  v: {
    D: ['Distance du piquet le plus loin', 'm', [5, 10, 20, 40], 1],
    x: ['Piquet du milieu, à', '%', [20, 30, 40, 52, 62, 72, 80, 90], 3]
  },
  f: s => {
    const a = 0.3183,
      d = (s.x / 100) * s.D,
      R = (100 / (2 * Math.PI)) * (1 / a - 1 / d - 1 / s.D + 1 / (s.D - d));
    return { R, e: ((R - 50) / 50) * 100, m: d };
  },
  r: [
    ['R', 'L’appareil affiche', 'Ω', 1, (s, r) => (Math.abs(r.e) < 1 ? 'ok' : Math.abs(r.e) > 5 ? 'ko' : '')],
    [
      'e',
      'Erreur (vraie valeur : 50 Ω)',
      '%',
      1,
      (s, r) => (Math.abs(r.e) < 1 ? 'ok' : Math.abs(r.e) > 5 ? 'ko' : '')
    ]
  ],
  g: ['x', 'R', { lim: 50, limT: 'vraie valeur, 50 Ω', bas: 1 }],
  sc: (s, r) => {
    const L = 60 + (s.D / 40) * 216,
      x0 = 48,
      xc = x0 + L,
      xs = x0 + (L * s.x) / 100,
      pk = (x, c, t) => `${flL(`M${x} 96V150`, '#d9dfe8', 6)}${flC(x, 96, 7, c)}${tpT(x, 84, t, 12, c)}`;
    return `${flP('M0 118H360V210H0Z', '#4b3422')}${flP('M0 118H360V125H0Z', '#4f8a4a')}${[1, 2, 3].map(i => `<ellipse cx="${x0}" cy="128" rx="${i * 22}" ry="${i * 15}" fill="none" stroke="#5fd07a" stroke-width="2" opacity="${0.75 - i * 0.2}"/><ellipse cx="${xc}" cy="128" rx="${i * 22}" ry="${i * 15}" fill="none" stroke="#ff9d5c" stroke-width="2" opacity="${0.75 - i * 0.2}"/>`).join('')}${flL(`M${x0} 96Q${(x0 + xc) / 2} 20 ${xc} 96`, '#ff9d5c', 3)}${flL(`M${x0} 96Q${(x0 + xs) / 2} 56 ${xs} 96`, TPC.v, 3)}${pk(x0, TPC.T, 'terre')}${pk(xs, TPC.v, '')}${pk(xc, '#ff9d5c', '')}${tpEcran(304, 32, 'telluromètre', tpFr(r.R, 1) + ' Ω', Math.abs(r.e) < 1 ? '#cfe8d2' : '#ffd0c8', 100)}${tpT(180, 198, `${s.D} m, piquet du milieu à ${tpFr(r.m, 1)} m`, 13)}`;
  },
  m: [
    [
      'Le piquet le plus loin est à 10 m. Trouve où planter celui du milieu pour lire la vraie valeur, à 1 % près.',
      (s, r) => s.D === 10 && Math.abs(r.e) < 1,
      'Garde 10 m, déplace le piquet du milieu et regarde l’erreur s’annuler.',
      '62 % : ni trop près de la terre mesurée, ni trop près de l’autre piquet. Leurs influences s’y compensent.'
    ],
    [
      'Un rocher t’oblige à planter à 80 %. Quelle distance au moins pour rester sous 5 % d’erreur ?',
      (s, r, M) => s.x === 80 && M.min('D', q => Math.abs(q.e) < 5),
      'Règle 80 %, puis éloigne le deuxième piquet.',
      '20 m. Plus c’est loin, plus l’emplacement est tolérant.'
    ],
    [
      'Trouve la mesure la plus trompeuse : celle qui fait croire à une terre bien meilleure.',
      (s, r) => s.D === 5 && s.x === 20,
      'Tout trop près.',
      (s, r) =>
        `${tpFr(r.R, 0)} Ω lus pour 50 réels. Une terre médiocre déclarée bonne : l’erreur la plus dangereuse.`
    ]
  ],
  l: [
    'Piquet du milieu à 62 % de la distance',
    'Chaque piquet crée autour de lui une zone d’influence. À 61,8 % exactement, l’effet des deux s’annule. Le labo prend un sol de 100 Ω·m et une terre de 50 Ω.',
    'Refais la mesure en décalant le piquet du milieu d’un mètre, avant puis après. Trois valeurs proches : c’est bon. Sinon, éloigne tout. Et ouvre la barrette de terre, installation coupée, le temps de la mesure.'
  ],
  a: () => {
    const D = pick([15, 25, 30]);
    return [
      num(
        `Le piquet lointain est à ${D} m. Où planter celui du milieu, en mètres ?`,
        D * 0.62,
        'm',
        0.04,
        `${D} × 0,62 = ${tpFr(D * 0.62, 1)} m.`
      ),
      q(
        'Trois mesures en décalant le piquet : 38, 52 et 71 Ω. Conclusion ?',
        [
          'Les zones se recouvrent : j’éloigne les piquets',
          'La terre vaut 54 Ω',
          'Je garde la meilleure',
          'L’appareil est en panne'
        ],
        'Des valeurs qui bougent autant ne mesurent pas la terre, elles mesurent la position.'
      ),
      q(
        'En ville, pas de place pour des piquets. Quelle autre mesure ?',
        [
          'La mesure de boucle à une prise, avec un contrôleur',
          'Un ohmmètre entre terre et tuyau d’eau',
          'Aucune, on estime',
          'Un VAT'
        ],
        'Elle inclut la terre du réseau : le résultat est un peu pessimiste, donc du bon côté.'
      )
    ];
  }
});
