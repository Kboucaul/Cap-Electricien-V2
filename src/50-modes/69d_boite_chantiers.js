/**
 * Ma boîte : les chantiers
 *
 * BO_CH[type] = { n, ch (chapitre minimum), v (niveau de câblage minimum), hab / form / out (exigés), d (demi-journées), px (prix du marché HT),
 *   g : famille de situations, f(alea) → J } ; J décrit les postes (voir 69b et 69c).
 * ph : [poste, demi-journées, nom] dans l'ordre. Les règles d'implantation et de calibre suivent la NF C 15-100.
 */
const BO_M_INT = [
    BO_RG.h(
      0.9,
      1.3,
      'Un interrupteur se place *entre 0,90 m et 1,30 m* du sol : atteignable debout comme assis.'
    )
  ],
  BO_M_POR = BO_RG.pres(
    0.35,
    'À côté de la porte, *côté poignée* : on allume en entrant, sans contourner la porte.'
  ),
  BO_M_PR = BO_RG.h(
    0.05,
    1.3,
    'L’axe d’une prise 16 A est à *5 cm du sol au moins*, et pas au-dessus de 1,30 m.'
  ),
  BO_M_PT = BO_RG.h(
    1,
    1.25,
    'Au-dessus d’un plan de travail : l’axe à *8 cm au moins* du plan, et assez bas pour rester sous la main (ici entre 1,00 m et 1,25 m).'
  );
const BO_LOIN = {
  evier: BO_RG.loin('evier', 0, 'Jamais de prise *au-dessus de l’évier*.'),
  feux: BO_RG.loin(
    'feux',
    0,
    'Jamais de prise *au-dessus des feux* : la chaleur et les éclaboussures la détruisent.'
  )
};
// ---------- contrôles courants ----------
const boQT = {
  terre: (n = 'la prise', a = {}) => ({
    k: 'terre',
    q: `Le conducteur de terre va-t-il bien jusqu’à ${n} ?`.replace('à le ', 'au ').replace('à les ', 'aux '),
    ap: 'C',
    st: 'h',
    g: a.g || 'prise',
    a: a.a,
    pts: ['T'],
    n: 'Terre vers la barrette',
    at: '2 Ω au plus',
    ok: [fr(ri(2, 6) / 10), 'Ω'],
    ko: ['OL', 'Ω'],
    x: 'pour un conducteur seul, sans courant, on vérifie la *continuité*.',
    px: 'L’autre cordon est déjà sur la barrette de terre du tableau.',
    def: {
      n: 'la terre est coupée',
      fix: [
        'Ouvrir, refaire la connexion du vert-jaune, tirer dessus, remesurer',
        'Relier la borne de terre au neutre dans la prise',
        'Le différentiel suffira'
      ],
      g: 'Relier terre et neutre dans une prise mettrait la carcasse des appareils sous tension à la première coupure du neutre.'
    }
  }),
  isol: () => ({
    k: 'isol',
    q: 'L’isolant des conducteurs a-t-il souffert pendant la pose ?',
    ap: 'M',
    st: 'h',
    g: 'cable',
    a: { t: 'bon' },
    pts: ['L', 'T'],
    alt: ['N'],
    n: 'Conducteurs vers la terre',
    at: 'plus de 0,5 MΩ',
    ok: [pick(['220', '340', '> 500', '180'])],
    ko: ['0,03'],
    x: 'l’isolement se mesure au *mégohmmètre*, sous 500 V. Un ohmmètre à pile ne voit pas un isolant fatigué.',
    px: 'On mesure entre un conducteur actif et la terre.',
    def: {
      n: 'l’isolement est mauvais',
      fix: [
        'Séparer le circuit en deux, trouver le tronçon blessé, le remplacer',
        'Mettre un différentiel moins sensible',
        'Recommencer la mesure jusqu’à ce qu’elle passe'
      ],
      g: 'Une vis de placo avait mordu le câble.'
    }
  }),
  tens: (n = 'à la prise', v = 231) => ({
    k: 'tens',
    q: `La tension arrive-t-elle bien ${n} ?`,
    ap: 'V',
    st: 's',
    g: 'prise',
    pts: ['L', 'N'],
    n: 'Phase et neutre',
    at: '230 V ± 10 %',
    ok: [String(v)],
    ko: ['0'],
    pi: ['V', 'C', 'M', 'T'],
    x: 'on cherche une *tension*.',
    px: 'La tension d’alimentation se lit entre phase et neutre.',
    def: {
      n: 'aucune tension',
      fix: [
        'Couper, reprendre les connexions entre la dernière prise bonne et celle-ci',
        'Remplacer le disjoncteur par un plus gros',
        'Alimenter la prise par une autre pièce'
      ],
      g: 'Un neutre était mal enfoncé dans la prise précédente.'
    }
  }),
  pol: () => ({
    k: 'pol',
    q: 'La phase est-elle du bon côté ?',
    ap: 'V',
    st: 's',
    g: 'prise',
    pts: ['L', 'T'],
    n: 'Alvéole de droite et terre',
    at: '230 V',
    ok: ['230'],
    ko: ['1'],
    pi: ['V', 'C', 'M', 'D'],
    x: 'on compare la phase et la terre, *sous tension*.',
    px: 'La polarité se contrôle avec la terre : phase et terre doivent donner 230.',
    y: 'Phase à droite, terre en haut. C’est l’usage, et certains appareils y tiennent.',
    def: {
      n: 'phase et neutre sont inversés',
      fix: [
        'Couper et remettre chaque fil à sa borne',
        'Laisser : les appareils marchent quand même',
        'Inverser la fiche des appareils'
      ],
      g: 'Avec une chaudière ou un interrupteur unipolaire, l’inversion devient une panne ou un danger.'
    }
  }),
  dif: () => ({
    k: 'dif',
    q: 'Le différentiel protège-t-il vraiment ce circuit ?',
    ap: 'D',
    st: 's',
    g: 'prise',
    pts: ['L'],
    n: 'Fuite de 30 mA provoquée',
    at: '300 ms au plus',
    ok: [String(ri(18, 32)), 'ms'],
    ko: ['> 300', 'ms'],
    pi: ['D', 'V', 'M', 'C'],
    x: 'il faut provoquer *une vraie fuite* de 30 mA et chronométrer.',
    px: 'La fuite part de la phase.',
    def: {
      n: 'le différentiel ne coupe pas',
      fix: [
        'Remplacer l’interrupteur différentiel, puis refaire l’essai',
        'Se contenter du bouton test',
        'Le remplacer par un 500 mA'
      ],
      g: 'Un 500 mA protège les biens, pas les personnes.'
    }
  }),
  terreP: v => ({
    k: 'terreP',
    q: 'La prise de terre du bâtiment est-elle bonne ?',
    ap: 'T',
    st: 'h',
    g: 'terre',
    a: { ouv: 1 },
    pts: ['a'],
    vis: ['a', 'b'],
    n: 'Barrette ouverte, côté piquet',
    at: '100 Ω au plus',
    ok: [String(v || ri(18, 62)), 'Ω'],
    ko: ['410', 'Ω'],
    pi: ['T', 'C', 'M', 'V'],
    x: 'la terre se mesure avec un *contrôleur de terre* et ses deux piquets, pas avec un ohmmètre.',
    px: 'On mesure *du côté du piquet*, barrette ouverte.',
    y: 'Conforme. Et tu *refermes la barrette* avant de partir.',
    def: {
      n: 'la terre est mauvaise',
      fix: [
        'Ajouter un piquet plus loin, relié au premier, et remesurer',
        'Raccorder la terre à la conduite de gaz',
        'Noter 90 Ω : personne ne vérifiera'
      ],
      g: 'La conduite de gaz ne sert jamais de prise de terre.'
    }
  }),
  coupe: () => ({
    k: 'coupe',
    q: 'Lampe éteinte, la phase est-elle vraiment coupée au plafond ?',
    ap: 'V',
    st: 's',
    g: 'dcl',
    pts: ['L', 'T'],
    n: 'Phase et terre, éteint',
    at: 'presque 0 V',
    ok: ['1'],
    ko: ['230'],
    pi: ['V', 'C', 'M', 'A'],
    x: 'on cherche une *tension* restée présente.',
    px: 'Entre phase et neutre tu lirais zéro dans les deux cas. C’est *la terre* qui dit la vérité.',
    y: 'Éteint veut bien dire hors tension.',
    def: {
      n: 'l’interrupteur coupe le neutre',
      fix: [
        'Remettre la phase sur l’interrupteur et le neutre en direct',
        'Prévenir le client de couper l’eau',
        'Changer l’ampoule'
      ],
      g: 'Celui qui aurait changé l’ampoule aurait pris 230 V, lampe éteinte.'
    }
  })
};
// ---------- le client ----------
/** Questions de visite : [question, réponse, utile ?, si on l'oublie] */
const boVi = {
  age: a => [
    'Quand le logement a-t-il été construit ?',
    a.neuf ? `« On nous l’a livré l’an dernier. »` : `« ${a.an}. On l’a acheté il y a longtemps. »`,
    1,
    'Tu ne sais pas quel taux de TVA appliquer : tu devras le deviner.',
    'age'
  ],
  mur: a => [
    'Les murs sont en quoi ?',
    a.beton ? '« Du béton. Mon perceur a abandonné. »' : '« Du placo, partout. »',
    1,
    a.beton ? 'Surprise en perçant : du *béton armé*. Une heure de plus.' : null,
    'mur'
  ],
  tab: () => [
    'Je peux voir le tableau ?',
    '« Il est dans l’entrée, derrière le manteau. » Tu notes la place libre et le type des différentiels.',
    1,
    'Tu découvres le tableau le jour du chantier. Une demi-heure perdue.',
    'tab'
  ],
  futur: a => [
    'Vous avez d’autres projets pour cette pièce ?',
    a.fut || '« Non, pas pour l’instant. »',
    a.fut ? 1 : 0,
    a.fut ? 'Il fallait prévoir *plus grand* : le client te le dira au milieu du chantier.' : null,
    'futur'
  ],
  usage: a => [
    'Qu’est-ce que vous allez brancher dessus ?',
    a.us || '« Une lampe, un chargeur, rien de gros. »',
    1,
    'Tu ne connais pas la puissance : le calcul se fait au hasard.',
    'usage'
  ],
  occ: () => [
    'Vous serez là pendant les travaux ?',
    '« Oui, avec le petit. » Tu prévois une bâche et une prise de courant qui reste en service.',
    1,
    'La sieste du petit : pas de perceuse avant 16 heures. Une demi-heure perdue.',
    'occ'
  ],
  prix: () => ['C’est quoi, votre budget ?', '« Le moins possible, comme tout le monde ! »', 0, null, 'prix'],
  prec: () => [
    'Qui a fait l’électricité avant ?',
    '« Mon beau-frère. Il est très bricoleur. » Tu regardes le tableau d’un autre œil.',
    0,
    null,
    'prec'
  ],
  comp: () => ['Vous avez demandé d’autres devis ?', '« Deux autres, oui. »', 0, null, 'comp']
};
const boClis = [
  'Mme Lacombe',
  'M. Ferreira',
  'Mme Nguyen',
  'M. Bensalem',
  'Mme Le Goff',
  'M. Diallo',
  'Mme Kovac',
  'M. Pons',
  'Mme Ricci',
  'M. Tessier',
  'Mme Ouali',
  'M. Weber',
  'Mme Baptiste',
  'M. Sauvage',
  'Mme Delorme',
  'M. Rey',
  'Mme Cordier',
  'M. Hamon',
  'Mme Sanchez',
  'M. Jolivet',
  'Mme Amrani',
  'M. Texier',
  'Mme Colas',
  'M. Morin'
];
const boLieu = () => {
  const neuf = Math.random() < 0.18,
    beton = Math.random() < 0.35;
  return { neuf, beton, an: `En ${pick([1964, 1972, 1978, 1985, 1991, 1998, 2004, 2011])}` };
};
// matériel : nom, unité, prix d'achat HT
const BO_MAT = {
  pc: ['Prise 2P+T encastrée', 6.5],
  bo: ['Boîte d’encastrement', 0.9],
  sa: ['Interrupteur', 5.9],
  vv: ['Va-et-vient', 6.9],
  bp: ['Bouton poussoir', 6.4],
  dcl: ['Socle DCL et douille', 4.6],
  c15: ['Conducteurs 3 × 1,5 mm², sous gaine', 1.3],
  c25: ['Conducteurs 3 × 2,5 mm², sous gaine', 1.7],
  c6: ['Conducteurs 3 × 6 mm², sous gaine', 4.4],
  c10: ['Câble 3G10 mm²', 7.9],
  d: ['Disjoncteur divisionnaire', 11.5],
  ida: ['Interrupteur différentiel 40 A type A', 78],
  tl: ['Télérupteur', 24],
  mi: ['Minuterie', 38],
  cjn: ['Contacteur jour/nuit', 29],
  sc32: ['Sortie de câble 32 A', 9],
  vmc: ['Groupe VMC hygroréglable et bouches', 240],
  vol: ['Motorisation de volet roulant', 165],
  pext: ['Prise étanche IP55', 13],
  app: ['Applique extérieure IP44', 34],
  det: ['Détecteur de mouvement IP55', 26],
  rj: ['Prise RJ45 grade 2 TV', 14],
  cr: ['Câble réseau grade 2 TV', 1.1],
  coff: ['Coffret de communication', 95],
  bve: ['Borne 7,4 kW avec délestage', 690],
  dve: ['Protection dédiée : 40 A et différentiel type F', 190],
  pvk: ['Kit 8 panneaux 3,4 kWc, onduleur, fixations', 2650],
  cpv: ['Coffrets de protection continu et alternatif', 280],
  mot: ['Contacteur, relais thermique, sectionneur', 210],
  arm: ['Armoire, boutons, bornes', 180],
  cons: ['Petites fournitures', 18],
  rad: ['Radiateur à inertie 1 500 W', 310],
  tabl: ['Coffret 3 rangées, peignes, borniers', 145],
  pf: ['Parafoudre', 88],
  baes: ['Bloc d’éclairage de sécurité', 62]
};
const boIt = (t, n, x, h, r) => ({ t, n, x, h, r });
const boTb = (n, nom, c = 'c', L2) => ({
  n,
  c,
  L: L2 || [
    [
      { k: 'id', n: 'ID 1' },
      { k: 'e', a: 16, n: 'Éclairage' },
      { k: 'c', a: 20, n: nom },
      { k: 'v', a: 16, n: 'Volets' },
      { k: 'x', a: 20, n: 'Chambres' }
    ],
    [
      { k: 'id', n: 'ID 2' },
      { k: 'p', a: 32, n: 'Plaque' },
      { k: 'f', a: 20, n: 'Four' },
      { k: 'l', a: 20, n: 'Lave-linge' }
    ]
  ]
});
const boTb2 = (o = {}) => [
  {
    t: 'AC',
    cal: 40,
    max: 7,
    c: [
      ['Éclairage', 16],
      ['Salon', 20],
      ['Volets', 16],
      ...(o.plein
        ? [
            ['Chambres', 20],
            ['Entrée', 16],
            ['Bureau', 20],
            ['Cave', 16]
          ]
        : [['Chambres', 20]])
    ]
  },
  {
    t: 'A',
    cal: 63,
    max: 7,
    c: [['Four', 20], ['Lave-linge', 20], ...(o.pl === false ? [] : [['Plaque', 32]])]
  }
];
/** Étapes habituelles. d : demi-journées de pose. */
const boPh = (L, d = 1) => {
  const N = {
    visite: 'Visite',
    etude: 'Étude',
    devis: 'Devis',
    camion: 'Camion',
    secu: 'Se protéger',
    impl: 'Implantation',
    pass: 'Gaines',
    fils: 'Fils',
    sit: 'Imprévus',
    brn: 'Raccordement',
    banc: 'Câblage',
    tab: 'Tableau',
    ctl: 'Contrôles',
    fin: 'Réception',
    at: 'Atelier'
  };
  return L.split(' ').map(z => {
    const [k, h] = z.split(':');
    return [k, h ? +h : 0, N[k.replace(/\d$/, '')]];
  });
};
const BO_CH = {
  prise: {
    n: 'Une prise de plus',
    px: 165,
    d: 1,
    cp: { cab: 14, ctl: 8 },
    g: ['mur', 'occ', 'gen'],
    f: () => {
      const a = { ...boLieu(), us: '« La télé, la box, une lampe. »' },
        n = ri(5, 9),
        x = ri(16, 24) / 10;
      return {
        q: 'Il me faut une prise derrière le meuble télé. Il y en a une juste à côté.',
        a,
        vis: ['age', 'mur', 'usage', 'comp', 'prix', 'occ'],
        mat: [
          ['pc', 1],
          ['bo', 1],
          ['c25', 3],
          ['cons', 1]
        ],
        h: 2,
        etu: [
          {
            q: `Le circuit existant est en 2,5 mm² sous 20 A. Tu comptes *${n} prises*. Peux-tu en ajouter une ?`,
            r: [
              'Oui : la limite est de 12 prises',
              'Non : la limite est de 8 prises',
              'Oui, il n’y a pas de limite'
            ],
            x: 'Circuit de prises en 2,5 mm² et 20 A : *12 prises au plus*. En 1,5 mm² et 16 A, ce serait 8.',
            a: ['borne', {}]
          }
        ],
        cam: {
          ok: [
            ['Prise 2P+T et sa plaque', 'Sans elle, pas de chantier.'],
            [
              'Boîte d’encastrement adaptée au mur',
              'Boîte maçonnerie ou boîte placo : ce ne sont pas les mêmes griffes.'
            ],
            ['Conducteurs 2,5 mm² : phase, neutre, terre', 'On garde la section du circuit.'],
            ['Gaine de 20', 'Pas de fil sans gaine dans un mur.'],
            ['Scie cloche de 67', 'Le trou ne se fait pas au tournevis.'],
            ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
          ],
          ko: [
            'Disjoncteur 32 A',
            'Conducteurs 6 mm²',
            'Contacteur jour/nuit',
            'Coffret 13 modules',
            'Tube de silicone sanitaire'
          ]
        },
        tb: boTb('les prises du salon', 'Salon'),
        M: {
          L: 3.2,
          H: 2.5,
          por: [0.2, 0.83, 'd'],
          meu: [['tele', x - 0.5, 1.2, 0, 0.42]],
          ex: [['prise', 1.25, 0.3]],
          dep: [1.25, 0.3, 'p'],
          q: 'Place la prise *derrière le meuble télé*. Celle qui existe est à 30 cm du sol.',
          it: [
            boIt('prise', 'Nouvelle prise', 2.9, 1.5, [
              BO_M_PR,
              BO_RG.sur('tele', 'Le client la veut *derrière le meuble*.'),
              BO_RG.h(0.25, 0.4, 'Aligne-la sur la prise existante, *à 30 cm* : l’œil voit le moindre écart.')
            ])
          ]
        },
        fils: [
          {
            n: 'De la prise existante à la nouvelle',
            f: ['L', 'N', 'T'],
            s: 2.5,
            x: 'Une prise reçoit phase, neutre et terre.'
          }
        ],
        leur: ['R', 'V'],
        brn: {
          t: 'Prise 2P+T',
          b: [
            ['N', 'N'],
            ['T', 'T'],
            ['L', 'L']
          ],
          f: ['L', 'N', 'T'],
          s: 2.5,
          mm: 11
        },
        ctl: [boQT.terre(), boQT.pol()],
        ph: boPh('visite etude devis camion:1 secu impl pass fils brn ctl:1 fin')
      };
    }
  },
  lampe: {
    n: 'Un point lumineux',
    px: 290,
    d: 2,
    cp: { cab: 18, ctl: 8 },
    g: ['mur', 'lum', 'occ', 'gen'],
    f: () => {
      const a = boLieu(),
        n = ri(3, 7);
      return {
        q: 'Dans la chambre, il n’y a qu’une lampe de chevet. Je voudrais un vrai plafonnier, avec un interrupteur.',
        a,
        vis: ['age', 'mur', 'tab', 'comp', 'prix', 'occ'],
        mat: [
          ['sa', 1],
          ['dcl', 1],
          ['bo', 2],
          ['c15', 9],
          ['cons', 1]
        ],
        h: 4,
        etu: [
          {
            q: `Le circuit d’éclairage alimente déjà *${n} points lumineux*. Tu peux reprendre dessus ?`,
            r: [
              `Oui : ${n + 1} points, la limite est 8`,
              'Non : 5 points au maximum',
              'Oui, sans limite pour des LED'
            ],
            x: 'Un circuit d’éclairage : *8 points lumineux au plus*, en 1,5 mm², protégé par 16 A au maximum.',
            a: ['led', { k: 0.9, jour: 1 }]
          },
          {
            q: 'Le client branchera un lustre en verre, sans borne de terre. Tu tires le vert-jaune quand même ?',
            r: ['Oui, jusqu’au plafond, toujours', 'Non, il ne servirait à rien', 'Seulement s’il insiste'],
            x: 'La terre va *à chaque point lumineux*. Le prochain luminaire sera peut-être en métal.',
            a: ['dcl', {}]
          }
        ],
        cam: {
          ok: [
            ['Interrupteur et sa plaque', 'Il manque la commande.'],
            ['Socle DCL, douille et crochet', 'Un fil nu au plafond n’est plus accepté : il faut un DCL.'],
            ['Boîtes : une murale, une de plafond', 'Le lustre s’accroche à la boîte, pas au placo.'],
            [
              'Conducteurs 1,5 mm² dont un orange',
              'Le retour de lampe a sa couleur : ni bleu, ni vert-jaune.'
            ],
            ['Gaine de 16 et de 20', ''],
            ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
          ].map(z => [z[0], z[1] || 'Pas de fil sans gaine.']),
          ko: ['Conducteurs 2,5 mm²', 'Permutateur', 'Sortie de câble 32 A', 'Parafoudre', 'Prise RJ45']
        },
        tb: boTb('l’éclairage', 'Salon', 'e'),
        M: {
          L: 3.2,
          H: 2.5,
          por: [0.45, 0.83, 'd'],
          meu: [['lit', 2, 1.1, 0, 0.55]],
          dep: [0.2, 2.35, 'p'],
          q: 'L’interrupteur *près de la porte*, la lampe au milieu du plafond. La gaine arrive en haut à gauche.',
          it: [
            boIt('inter', 'Interrupteur', 2.6, 1.6, [...BO_M_INT, BO_M_POR]),
            boIt('plaf', 'Lampe', 0.5, 2.5, [
              (i, M) => (Math.abs(i.x - M.L / 2) > 0.3 ? 'La lampe se place *au centre de la pièce*.' : '')
            ])
          ]
        },
        fils: [
          {
            n: 'De la lampe à l’interrupteur',
            f: ['L', 'R'],
            s: 1.5,
            x: 'L’interrupteur ne reçoit que la phase et rend le retour de lampe.'
          },
          {
            n: 'De l’arrivée à la lampe',
            f: ['L', 'N', 'T'],
            s: 1.5,
            x: 'La phase passe par le plafond pour redescendre à l’interrupteur ; neutre et terre s’arrêtent à la lampe.'
          }
        ],
        leur: ['R', 'V'],
        cir: 'sa',
        ctl: [boQT.terre('le plafond', { g: 'dcl' }), boQT.coupe(), boQT.isol()],
        ph: boPh('visite etude devis camion:1 secu impl pass fils banc:1 ctl fin')
      };
    }
  },
  vv: {
    n: 'Un va-et-vient dans le couloir',
    px: 340,
    d: 2,
    cp: { cab: 22, ctl: 8 },
    g: ['mur', 'lum', 'occ', 'gen'],
    f: () => {
      const a = boLieu();
      return {
        q: 'Un seul interrupteur pour douze mètres de couloir : on finit toujours dans le noir.',
        a,
        vis: ['age', 'mur', 'tab', 'futur', 'comp', 'prix'],
        mat: [
          ['vv', 2],
          ['bo', 2],
          ['c15', 16],
          ['cons', 1]
        ],
        h: 4.5,
        etu: [
          {
            q: 'Deux points de commande, une lampe. Que proposes-tu ?',
            r: [
              'Un va-et-vient',
              'Un télérupteur et deux poussoirs, obligatoirement',
              'Deux interrupteurs simples en parallèle'
            ],
            x: 'Deux points : *va-et-vient*. À partir de trois, le télérupteur devient plus simple. Deux interrupteurs en parallèle ne s’éteignent pas l’un l’autre.',
            a: [
              'bornier',
              {
                t: 'Va-et-vient',
                f: [
                  ['1', 'R'],
                  ['2', 'R'],
                  ['L', 'L']
                ]
              }
            ]
          },
          {
            q: 'Entre les deux boutons, combien de *navettes* ?',
            r: ['Deux', 'Une', 'Trois'],
            x: 'Deux navettes : selon la position, le courant prend l’une ou l’autre.',
            a: [
              'bornier',
              {
                t: 'Va-et-vient',
                f: [
                  ['1', 'R'],
                  ['2', 'R'],
                  ['L', 'L']
                ]
              }
            ]
          }
        ],
        cam: {
          ok: [
            ['Deux mécanismes va-et-vient', 'Un interrupteur simple n’a que deux bornes : impossible.'],
            ['Deux boîtes d’encastrement', 'Il manque de quoi fixer.'],
            ['Conducteurs 1,5 mm² pour les navettes', 'Sans navettes, pas de va-et-vient.'],
            ['Gaine de 20', 'Pas de fil sans gaine dans un mur.'],
            ['Rubans de repérage', 'Quatre fils de la même couleur, et tu ne sais plus lequel est lequel.'],
            ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
          ],
          ko: ['Télérupteur', 'Prise 2P+T', 'Conducteurs 6 mm²', 'Minuterie', 'Contacteur jour/nuit']
        },
        tb: boTb('l’éclairage', 'Salon', 'e'),
        M: {
          L: 4.6,
          H: 2.5,
          por: [0.5, 0.83, 'd'],
          dep: [2.3, 2.45, 'p'],
          q: 'Un bouton *près de la porte*, l’autre *au bout du couloir* (à droite).',
          it: [
            boIt('inter', 'Bouton 1', 2, 1.7, [...BO_M_INT, BO_M_POR]),
            boIt('inter', 'Bouton 2', 2.6, 0.6, [
              ...BO_M_INT,
              (i, M) => (i.x < M.L - 0.6 ? 'Le second bouton va *à l’autre bout*, là où on arrive.' : '')
            ])
          ]
        },
        fils: [
          {
            n: 'Entre les deux boutons',
            f: ['V', 'W'],
            s: 1.5,
            x: 'D’un bouton à l’autre : les deux navettes. Ici, la phase arrive au premier par sa propre gaine et le retour repart du second.'
          }
        ],
        leur: ['R', 'V', 'W'],
        cir: 'vv',
        ctl: [boQT.coupe(), boQT.isol()],
        ph: boPh('visite etude devis camion:1 secu impl pass fils banc:1 ctl fin')
      };
    }
  },
  bureau: {
    n: 'Un circuit de prises pour un bureau',
    px: 620,
    d: 3,
    cp: { cab: 24, tab: 10, ctl: 12 },
    g: ['mur', 'tab', 'occ', 'gen', 'res'],
    f: () => {
      const a = {
          ...boLieu(),
          us: '« Deux ordinateurs, une imprimante laser, un chauffage d’appoint l’hiver. »',
          fut: '« Dans un an, ma sœur viendra y travailler aussi. »'
        },
        n = ri(4, 6);
      return {
        q: 'Je me mets à mon compte. Le garage devient un bureau, et il n’y a qu’une prise.',
        a,
        vis: ['age', 'mur', 'usage', 'futur', 'tab', 'prix', 'comp'],
        mat: [
          ['pc', n],
          ['bo', n],
          ['c25', 24],
          ['d', 1],
          ['cons', 1]
        ],
        h: 7,
        etu: [
          {
            q: `*${n} prises* sur un circuit neuf. Quelle section, quel disjoncteur ?`,
            r: ['2,5 mm² et 20 A', '1,5 mm² et 20 A', '2,5 mm² et 32 A'],
            x: 'Du 1,5 mm² s’arrête à 16 A. Du 2,5 mm² à 20 A, pour 12 prises au plus. *32 A brûlerait le fil avant de couper.*',
            a: ['disj', { c: 'C20', s: '2,5 mm²' }]
          },
          {
            q: 'Le tableau est à 22 mètres. À pleine charge, 16 A, la chute de tension en 2,5 mm² fait environ :',
            r: ['6,3 V, soit 2,8 % : ça passe', '0,6 V : négligeable', '25 V : il faut du 10 mm²'],
            x: '2 × 0,0225 × 22 × 16 ÷ 2,5 = 6,3 V. Sur 230 V : 2,8 %, sous la limite de *5 %* pour les prises.',
            a: [
              'jauge',
              { min: 0, max: 6, v: 2.8, t: 'Chute de tension', n: '2,8 %', li: [[5, 'limite 5 %']], ok: 1 }
            ]
          }
        ],
        cam: {
          ok: [
            [`${n} prises 2P+T`, 'Il manque des prises : le client les a comptées.'],
            [`${n} boîtes d’encastrement`, 'Pas de boîte, pas de prise.'],
            ['Conducteurs 2,5 mm², trois couleurs', 'Du 1,5 sous 20 A serait dangereux.'],
            ['Gaine de 20', 'Pas de fil sans gaine.'],
            ['Disjoncteur 20 A', 'Le circuit neuf a sa protection.'],
            ['Étiquettes de repérage', 'Un disjoncteur sans nom, c’est la panne de demain.'],
            ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
          ],
          ko: ['Disjoncteur 32 A', 'Conducteurs 1,5 mm²', 'Socle DCL', 'Télérupteur', 'Sortie de câble 32 A']
        },
        tb: {
          ...boTb('le tableau entier', 'Salon'),
          n: 'le tableau (général)',
          c: 'g',
          L: [
            [
              { k: 'g', a: 45, n: 'Général' },
              { k: 'id', n: 'ID 1' },
              { k: 'e', a: 16, n: 'Éclairage' },
              { k: 'c', a: 20, n: 'Salon' }
            ],
            [
              { k: 'id', n: 'ID 2' },
              { k: 'p', a: 32, n: 'Plaque' },
              { k: 'f', a: 20, n: 'Four' }
            ]
          ]
        },
        nb: {
          n: `Prises bureau (${n})`,
          cal: 20,
          sec: 2.5,
          pq: `${n} prises 16 A`,
          q: 'Trouve une place, choisis le disjoncteur et la section. Les deux rangées ont un 30 mA.'
        },
        tb2: boTb2({ plein: true }),
        M: {
          L: 4,
          H: 2.5,
          por: [0.15, 0.83, 'd'],
          meu: [['bureau', 1.5, 1.5, 0, 0.74]],
          fen: [1.75, 1, 1.2, 2.1],
          dep: [3.8, 2.4, 'p'],
          q: 'Deux prises *au bureau*, juste au-dessus du plateau, une troisième près du sol pour l’aspirateur.',
          it: [
            boIt('prise', 'Bureau 1', 3.3, 0.4, [
              BO_M_PR,
              BO_RG.sur('bureau', 'Elle doit être *au-dessus du bureau*.'),
              BO_RG.h(0.8, 1.1, 'Juste au-dessus du plateau : *entre 0,80 et 1,10 m*, sous la fenêtre.')
            ]),
            boIt('prise', 'Bureau 2', 3.6, 0.4, [
              BO_M_PR,
              BO_RG.sur('bureau', 'Elle doit être *au-dessus du bureau*.'),
              BO_RG.h(0.8, 1.1, 'Juste au-dessus du plateau : *entre 0,80 et 1,10 m*, sous la fenêtre.')
            ]),
            boIt('prise', 'Ménage', 1.2, 1.4, [
              BO_M_PR,
              BO_RG.h(0.2, 0.4, 'Près du sol : *25 à 35 cm*, comme les autres.'),
              BO_RG.loin('bureau', -0.02, 'Pas derrière le bureau : elle serait inaccessible.')
            ])
          ]
        },
        fils: [
          {
            n: 'Du tableau à la première prise',
            f: ['L', 'N', 'T'],
            s: 2.5,
            x: 'Une seule ligne : phase, neutre, terre.'
          }
        ],
        cir: 'repiq',
        ctl: [
          boQT.terre('la prise la plus éloignée'),
          boQT.isol(),
          boQT.tens('à la dernière prise', 228),
          boQT.dif()
        ],
        ph: boPh('visite etude devis camion:1 secu impl pass fils banc:1 tab ctl:1 fin')
      };
    }
  },
  telerupteur: {
    n: 'Trois commandes pour l’escalier',
    px: 480,
    d: 2,
    v: 2,
    cp: { cab: 28, tab: 8, ctl: 8 },
    g: ['lum', 'mur', 'tab', 'gen'],
    f: () => ({
      q: 'Trois niveaux, trois portes, et une seule lampe d’escalier. Je veux pouvoir l’allumer de partout.',
      a: boLieu(),
      vis: ['age', 'mur', 'tab', 'futur', 'prix', 'comp'],
      mat: [
        ['bp', 3],
        ['bo', 3],
        ['tl', 1],
        ['c15', 30],
        ['cons', 1]
      ],
      h: 6,
      etu: [
        {
          q: 'Trois points de commande. Quelle solution est la plus simple à câbler et à agrandir ?',
          r: [
            'Un télérupteur et des poussoirs en parallèle',
            'Trois va-et-vient',
            'Trois interrupteurs en série'
          ],
          x: 'Chaque poussoir ajouté, c’est *deux fils en parallèle*. Avec des interrupteurs, il faudrait deux va-et-vient et un permutateur.',
          a: [
            'bornier',
            {
              t: 'Télérupteur',
              f: [
                ['1', 'L'],
                ['2', '#f57c00'],
                ['A1', '#f57c00'],
                ['A2', 'N']
              ]
            }
          ]
        },
        {
          q: 'Le client veut des poussoirs *à voyant lumineux*. Attention à quoi ?',
          r: [
            'Au courant des voyants, qui peut coller la bobine : télérupteur prévu pour, ou compensateur',
            'À rien, un voyant ne consomme pas',
            'À la section des fils : il faut du 6 mm²'
          ],
          x: 'Les voyants sont en parallèle des contacts : leur petit courant traverse *la bobine* en permanence. Trop de voyants, et elle reste collée.',
          a: ['inter', { voy: 1 }]
        }
      ],
      cam: {
        ok: [
          ['Télérupteur unipolaire 16 A', 'C’est le cœur du montage.'],
          [
            'Trois boutons poussoirs',
            'Un interrupteur laisserait la bobine sous tension, et elle brûlerait.'
          ],
          ['Trois boîtes d’encastrement', 'Pas de boîte, pas de bouton.'],
          ['Conducteurs 1,5 mm²', ''],
          ['Gaine de 16 et de 20', ''],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ].map(z => [z[0], z[1] || 'Tu ne peux rien relier.']),
        ko: [
          'Permutateur',
          'Contacteur jour/nuit',
          'Trois interrupteurs simples',
          'Conducteurs 2,5 mm²',
          'Prise étanche'
        ]
      },
      tb: boTb('l’éclairage', 'Salon', 'e'),
      cir: 'tl3',
      ctl: [boQT.isol(), boQT.coupe()],
      ph: boPh('visite etude devis camion:1 secu sit banc:1 ctl fin')
    })
  },
  linge: {
    n: 'Le circuit du lave-linge',
    px: 390,
    d: 2,
    cp: { cab: 16, tab: 12, ctl: 10 },
    g: ['tab', 'mur', 'occ', 'gen'],
    f: () => ({
      q: 'Le lave-linge est branché avec une rallonge depuis la cuisine. Ma fille dit que ce n’est pas normal.',
      a: {
        ...boLieu(),
        us: '« Un lave-linge, et un jour un sèche-linge. »',
        fut: '« Un sèche-linge, au printemps. »'
      },
      vis: ['age', 'mur', 'usage', 'futur', 'tab', 'prix'],
      mat: [
        ['pc', 1],
        ['bo', 1],
        ['c25', 14],
        ['d', 1],
        ['cons', 1]
      ],
      h: 4,
      etu: [
        {
          q: 'Lave-linge : quel circuit ?',
          r: [
            'Un circuit pour lui seul, 2,5 mm² et 20 A',
            'Celui des prises de la cuisine',
            'Un circuit 32 A en 6 mm²'
          ],
          x: 'C’est un gros appareil : *circuit spécialisé*, 2,5 mm², 20 A au plus, une seule prise dessus.',
          a: ['app', { q: 'll' }]
        },
        {
          q: 'Quel différentiel pour ce circuit ?',
          r: ['30 mA de type A', '30 mA de type AC', '500 mA'],
          x: 'Le lave-linge et la plaque veulent un *type A* : leur électronique crée des fuites que le type AC voit mal.',
          a: ['prise', {}]
        },
        {
          q: 'Et pour le sèche-linge du printemps ?',
          r: [
            'Prévoir *maintenant* un deuxième circuit, au moins la gaine vide',
            'Une multiprise sur la même prise',
            'Un disjoncteur plus gros le moment venu'
          ],
          x: 'Un appareil, un circuit. La gaine vide coûte quelques euros aujourd’hui, une saignée au printemps.',
          a: ['app', { q: 'multi' }]
        }
      ],
      cam: {
        ok: [
          ['Prise 2P+T', 'Sans elle, la rallonge reste.'],
          ['Conducteurs 2,5 mm²', 'Le 1,5 ne suffit pas pour 20 A.'],
          ['Disjoncteur 20 A', 'Le circuit a besoin de sa protection.'],
          ['Gaine de 20, dont une vide', 'Le sèche-linge du printemps te l’aurait rappelé.'],
          ['Boîte d’encastrement', 'Pas de boîte, pas de prise.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ],
        ko: ['Sortie de câble 32 A', 'Interrupteur', 'Conducteurs 1,5 mm²', 'Télérupteur', 'Fiche multiple']
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'p', a: 32, n: 'Plaque' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      nb: {
        n: 'Lave-linge',
        cal: 20,
        sec: 2.5,
        a: 1,
        pq: 'un lave-linge de 2 200 W',
        q: 'Attention au *type* du différentiel.'
      },
      tb2: [
        boTb2()[0],
        {
          t: 'A',
          cal: 63,
          max: 7,
          c: [
            ['Four', 20],
            ['Plaque', 32]
          ]
        }
      ],
      brn: {
        t: 'Prise 2P+T',
        b: [
          ['N', 'N'],
          ['T', 'T'],
          ['L', 'L']
        ],
        f: ['L', 'N', 'T'],
        s: 2.5,
        mm: 11
      },
      ctl: [boQT.terre(), boQT.isol(), boQT.dif()],
      ph: boPh('visite etude devis camion:1 secu brn tab ctl:1 fin')
    })
  },
  terrasse: {
    n: 'Prise et éclairage de terrasse',
    px: 690,
    d: 3,
    v: 2,
    cp: { cab: 26, tab: 10, ctl: 12 },
    g: ['ext', 'mur', 'tab', 'gen'],
    f: () => ({
      q: 'Une prise dehors pour la plancha, et une lampe qui s’allume quand on arrive avec les courses.',
      a: { ...boLieu(), us: '« Une plancha de 2 000 watts, et la guirlande de Noël. »' },
      vis: ['age', 'mur', 'usage', 'tab', 'futur', 'prix'],
      mat: [
        ['pext', 1],
        ['app', 1],
        ['det', 1],
        ['c25', 12],
        ['c15', 14],
        ['d', 2],
        ['cons', 1]
      ],
      h: 8,
      etu: [
        {
          q: 'Dehors, sous la pluie : quel indice de protection *au minimum* ?',
          r: ['IP44, mieux IP55', 'IP20', 'IP2X avec un joint de silicone'],
          x: 'Le premier chiffre arrête les objets, le second *l’eau*. IP44 : projections de tous côtés. IP55 : jets d’eau.',
          a: ['boite', { eau: 1 }]
        },
        {
          q: 'Prise et lampe sur le même circuit ?',
          r: [
            'Non : une prise de plancha en 2,5 mm², l’éclairage sur son circuit',
            'Oui, en 1,5 mm² avec un 20 A',
            'Oui, sans différentiel puisqu’elles sont dehors'
          ],
          x: 'On sépare *prises et éclairage*. Et dehors plus qu’ailleurs, le 30 mA est obligatoire.',
          a: ['disj', { c: 'C20', s: '2,5 mm²' }]
        },
        {
          q: 'Le câble arrive dans la boîte étanche…',
          r: [
            'par le bas, avec un presse-étoupe',
            'par le haut, c’est plus court',
            'par n’importe quel trou, et du ruban'
          ],
          x: 'L’eau suit le câble. *Par le bas*, elle goutte ; par le haut, elle entre.',
          a: ['boite', { lab: 'entrée par le bas' }]
        }
      ],
      cam: {
        ok: [
          ['Prise étanche IP55', 'Une prise d’intérieur ne passera pas l’hiver.'],
          ['Applique IP44', ''],
          ['Détecteur de mouvement extérieur', 'C’est la demande du client.'],
          ['Presse-étoupes', 'Sans eux, IP55 devient IP rien du tout.'],
          ['Câble pour l’extérieur', 'Le soleil casse un câble ordinaire en trois ans.'],
          ['Deux disjoncteurs', 'Deux circuits, deux protections.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ].map(z => [z[0], z[1] || 'Il manque la lampe !']),
        ko: [
          'Prise encastrée blanche',
          'Sortie de câble 32 A',
          'Plinthe électrique',
          'Mousse expansive',
          'Domino en plastique'
        ]
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'p', a: 32, n: 'Plaque' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      M: {
        L: 4,
        H: 2.6,
        dec: 'dehors',
        por: [1.5, 0.9, 'd'],
        dep: [3.8, 2.5, 'p'],
        q: 'La façade. Le détecteur voit *venir vers lui*, l’applique éclaire la porte, la prise reste loin des éclaboussures.',
        it: [
          boIt('prise', 'Prise', 3, 0.2, [
            BO_RG.h(
              0.95,
              1.3,
              'Dehors, on la monte à *1 m environ* : loin des flaques, de la neige et des ballons.'
            ),
            (i, M) => (i.x > M.por[0] - 0.1 && i.x < M.por[0] + M.por[1] + 0.1 ? 'Pas sur la porte.' : '')
          ]),
          boIt('app', 'Applique', 0.6, 1, [
            BO_RG.h(1.9, 2.3, 'Une applique se place *vers 2 m* : elle éclaire sans éblouir.'),
            (i, M) =>
              Math.abs(i.x - (M.por[0] + M.por[1] / 2)) > 0.9 ? 'Elle doit éclairer *la serrure*.' : ''
          ]),
          boIt('det', 'Détecteur', 0.4, 0.6, [
            BO_RG.h(1.8, 2.5, 'Trop bas, il ne voit que les chats. *Entre 1,80 et 2,50 m.*')
          ])
        ]
      },
      cir: 'det',
      nb: {
        n: 'Prise terrasse',
        cal: 20,
        sec: 2.5,
        pq: 'une plancha de 2 000 W et la marge',
        q: 'Les deux rangées ont un 30 mA. Choisis bien le couple fil et disjoncteur.'
      },
      tb2: boTb2({ plein: true }),
      ctl: [boQT.terre('la prise extérieure'), boQT.isol(), boQT.dif()],
      ph: boPh('visite etude devis camion:1 secu impl pass banc:1 tab ctl:1 fin')
    })
  },
  volets: {
    n: 'Motoriser les volets',
    px: 980,
    d: 3,
    v: 2,
    cp: { cab: 26, tab: 8, ctl: 8 },
    g: ['mur', 'tab', 'occ', 'gen'],
    f: () => ({
      q: 'Trois volets à sangle, et mon épaule n’en peut plus.',
      a: boLieu(),
      vis: ['age', 'mur', 'tab', 'futur', 'prix', 'comp'],
      mat: [
        ['vol', 3],
        ['sa', 3],
        ['c15', 32],
        ['d', 1],
        ['cons', 2]
      ],
      h: 9,
      etu: [
        {
          q: 'Un moteur de volet a quatre fils. Lesquels ?',
          r: ['Neutre, montée, descente, terre', 'Phase, neutre, terre, pilote', 'Trois phases et un neutre'],
          x: 'Un enroulement pour monter, un pour descendre, un neutre commun, une terre.',
          a: [
            'bornier',
            {
              t: 'Volet roulant',
              f: [
                ['▲', '#1b2136'],
                ['▼', 'L'],
                ['N', 'N'],
                ['PE', 'T']
              ]
            }
          ]
        },
        {
          q: 'Peut-on alimenter montée et descente *en même temps* ?',
          r: ['Non : la commande doit l’interdire', 'Oui, le moteur choisit', 'Oui, une seconde au plus'],
          x: 'Les deux enroulements ensemble : le moteur force, chauffe et grille. L’interrupteur a un *verrouillage mécanique*.',
          a: [
            'bornier',
            {
              t: 'Volet roulant',
              f: [
                ['▲', '#1b2136'],
                ['▼', 'L'],
                ['N', 'N'],
                ['PE', 'T']
              ]
            }
          ]
        },
        {
          q: 'Quel circuit pour les volets ?',
          r: ['Un circuit à part, 1,5 mm² et 16 A', 'Le circuit d’éclairage', 'Les prises du salon'],
          x: 'Les volets ont *leur circuit* : on pourra couper l’un sans bloquer l’autre.',
          a: ['disj', { c: 'C16', s: '1,5 mm²' }]
        }
      ],
      cam: {
        ok: [
          ['Trois moteurs tubulaires', 'Sans moteurs…'],
          [
            'Trois commandes à verrouillage',
            'Deux interrupteurs simples laisseraient monter et descendre ensemble.'
          ],
          ['Conducteurs 1,5 mm²', 'Tu ne peux rien relier.'],
          ['Disjoncteur 16 A', 'Le circuit dédié a sa protection.'],
          ['Clé de réglage des fins de course', 'Le volet ne saura pas où s’arrêter.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ],
        ko: ['Télérupteur', 'Va-et-vient', 'Conducteurs 6 mm²', 'Contacteur jour/nuit', 'Prises RJ45']
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'p', a: 32, n: 'Plaque' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      cir: 'volet',
      nb: {
        n: 'Volets roulants',
        cal: 16,
        sec: 1.5,
        pq: 'trois moteurs de 200 W',
        q: 'Petite puissance, circuit dédié.'
      },
      tb2: [
        {
          t: 'AC',
          cal: 40,
          max: 7,
          c: [
            ['Éclairage', 16],
            ['Salon', 20],
            ['Chambres', 20]
          ]
        },
        boTb2()[1]
      ],
      ctl: [
        boQT.terre('le caisson du volet', {
          g: 'bornier',
          a: {
            t: 'Volet roulant',
            f: [
              ['▲', '#1b2136'],
              ['▼', 'L'],
              ['N', 'N'],
              ['T', 'T']
            ]
          }
        }),
        boQT.isol()
      ],
      ph: boPh('visite etude devis camion:1 secu sit banc:1 tab ctl:1 fin')
    })
  },
  plaque: {
    n: 'Alimenter une plaque à induction',
    px: 460,
    d: 2,
    v: 2,
    cp: { cab: 18, tab: 16, ctl: 12 },
    g: ['cui', 'tab', 'mur', 'gen'],
    f: () => {
      const p = pick([7200, 7400, 6800]);
      return {
        q: `La plaque à gaz s’en va. L’induction arrive mardi : ${boN(p)} watts, il y a marqué.`,
        a: { ...boLieu(), us: `« Elle fait ${boN(p)} watts. »` },
        vis: ['age', 'mur', 'usage', 'tab', 'prix', 'comp'],
        mat: [
          ['sc32', 1],
          ['bo', 1],
          ['c6', 11],
          ['d', 1],
          ['cons', 1]
        ],
        h: 4,
        etu: [
          {
            q: `${boN(p)} W en 230 V. Quel courant ?`,
            r: [`${Math.round(p / 230)} A`, `${Math.round(p / 400)} A`, `${Math.round((p / 230) * 2)} A`],
            x: `${boN(p)} ÷ 230 = *${Math.round(p / 230)} A*. En monophasé, puissance divisée par tension.`,
            a: [
              'plaque',
              {
                t: 'TABLE INDUCTION',
                l: [
                  ['Tension', '230 V ~'],
                  ['Puissance', boN(p) + ' W', 1]
                ]
              }
            ]
          },
          {
            q: 'Section et protection ?',
            r: ['6 mm² et 32 A', '2,5 mm² et 32 A', '4 mm² et 40 A'],
            x: 'Cuisson en monophasé : *6 mm² et 32 A*. Un 32 A sur du 2,5 mm² mettrait le feu avant de couper.',
            a: ['disj', { c: 'C32', s: '6 mm²', gros: 17 }]
          },
          {
            q: 'Comment raccorder la plaque ?',
            r: [
              'Sur une sortie de câble 32 A, au bornier',
              'Avec une fiche 16 A sur la prise du four',
              'Avec des dominos dans le meuble'
            ],
            x: 'Une fiche 16 A fondrait. La *sortie de câble* tient le courant et retient le câble.',
            a: [
              'bornier',
              {
                t: 'Sortie de câble 32 A',
                f: [
                  ['L', 'L'],
                  ['N', 'N'],
                  ['PE', 'T']
                ]
              }
            ]
          }
        ],
        cam: {
          ok: [
            ['Conducteurs 6 mm², trois couleurs', 'Tout le chantier est là.'],
            ['Gaine de 25', 'Trois fils de 6 mm² n’entrent pas dans une gaine de 16.'],
            ['Sortie de câble 32 A', 'Il faut bien raccorder la plaque quelque part.'],
            ['Disjoncteur 32 A', 'La protection du circuit.'],
            ['Tournevis dynamométrique', 'À 32 A, une borne mal serrée brûle.'],
            ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
          ],
          ko: [
            'Conducteurs 1,5 mm²',
            'Prise 16 A et sa fiche',
            'Disjoncteur 20 A',
            'Télérupteur',
            'Socle DCL'
          ]
        },
        tb: {
          ...boTb('le tableau (général)', 'Salon'),
          c: 'g',
          L: [
            [
              { k: 'g', a: 45, n: 'Général' },
              { k: 'id', n: 'ID 1' },
              { k: 'e', a: 16, n: 'Éclairage' },
              { k: 'c', a: 20, n: 'Salon' }
            ],
            [
              { k: 'id', n: 'ID 2' },
              { k: 'l', a: 20, n: 'Lave-linge' },
              { k: 'f', a: 20, n: 'Four' }
            ]
          ]
        },
        brn: {
          t: 'Sortie de câble 32 A',
          b: [
            ['L', 'L'],
            ['N', 'N'],
            ['T', 'T']
          ],
          f: ['L', 'N', 'T'],
          s: 6,
          mm: 14
        },
        nb: {
          n: 'Plaque de cuisson',
          cal: 32,
          sec: 6,
          a: 1,
          pq: `${boN(p)} W, soit ${Math.round(p / 230)} A`,
          q: 'Attention au *type* du différentiel.',
          cals: [16, 20, 32, 40],
          secs: [2.5, 4, 6]
        },
        tb2: [
          boTb2()[0],
          {
            t: 'A',
            cal: 63,
            max: 7,
            c: [
              ['Four', 20],
              ['Lave-linge', 20]
            ]
          }
        ],
        ctl: [
          boQT.terre('la sortie de câble', {
            g: 'bornier',
            a: {
              t: 'Sortie de câble 32 A',
              f: [
                ['L', 'L'],
                ['N', 'N'],
                ['T', 'T']
              ]
            }
          }),
          boQT.isol(),
          {
            k: 'cou',
            q: 'Les quatre feux à fond : le circuit tient-il ?',
            ap: 'A',
            st: 's',
            g: 'bornier',
            a: {
              t: 'Sortie de câble 32 A',
              f: [
                ['L', 'L'],
                ['N', 'N'],
                ['T', 'T']
              ]
            },
            pts: ['L'],
            alt: ['N'],
            n: 'Courant à pleine puissance',
            at: '32 A au plus',
            ok: [fr(rd(p / 231, 1))],
            ko: ['0,00'],
            pi: ['A', 'V', 'C', 'M'],
            x: 'un courant se lit à la *pince*, autour d’un seul conducteur.',
            px: 'Autour d’un seul conducteur actif : phase et neutre ensemble donneraient zéro.',
            def: {
              n: 'aucun courant',
              fix: ['Couper et reprendre la connexion', 'Changer la plaque', 'Monter un 40 A']
            }
          }
        ],
        ph: boPh('visite etude devis camion:1 secu brn tab ctl:1 fin')
      };
    }
  },
  ballon: {
    n: 'Chauffe-eau et contacteur jour/nuit',
    px: 540,
    d: 2,
    v: 3,
    cp: { cab: 30, tab: 12, ctl: 10 },
    g: ['tab', 'gen', 'mur'],
    f: () => ({
      q: 'Le plombier a posé le ballon. Il a dit : « Pour les fils, voyez avec un électricien. »',
      a: { ...boLieu(), us: '« 200 litres, 2 200 watts. »' },
      vis: ['age', 'usage', 'tab', 'mur', 'prix', 'comp'],
      mat: [
        ['cjn', 1],
        ['d', 2],
        ['c25', 9],
        ['c15', 4],
        ['cons', 1]
      ],
      h: 5,
      etu: [
        {
          q: 'Qui donne au contacteur l’ordre de coller la nuit ?',
          r: [
            'Le contact du compteur, bornes C1 et C2',
            'Une horloge dans le ballon',
            'Le disjoncteur de branchement'
          ],
          x: 'Le compteur ferme son contact *C1-C2* en heures creuses : la bobine du contacteur est alimentée.',
          a: ['linky', { l1: 'HEURES CREUSES', l2: 'C1-C2 FERMÉ' }]
        },
        {
          q: 'Quelle protection pour la commande (la bobine) ?',
          r: ['2 A', '32 A', 'Aucune, c’est du petit fil'],
          x: 'Un disjoncteur de *2 A* protège la bobine et le petit fil. Puissance et commande sont deux circuits.',
          a: ['disj', { c: 'C2', s: '1,5 mm²' }]
        },
        {
          q: 'Résistance attendue aux bornes d’un ballon de 2 200 W ?',
          r: ['24 Ω', '2,4 Ω', '240 Ω'],
          x: '230 × 230 ÷ 2 200 = *24 Ω*.',
          a: ['ceau', {}]
        }
      ],
      cam: {
        ok: [
          ['Contacteur jour/nuit', 'Sans lui, le ballon chauffe au prix fort.'],
          ['Disjoncteur 20 A et disjoncteur 2 A', 'Puissance et commande ont chacune la leur.'],
          ['Conducteurs 2,5 mm²', ''],
          ['Conducteurs 1,5 mm² pour la commande', ''],
          ['Sortie de câble et gaine souple', 'Le ballon bouge un peu : pas de fil tendu.'],
          ['Multimètre', 'Pour contrôler la résistance avant de mettre le courant.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ].map(z => [z[0], z[1] || 'Tu ne peux rien relier.']),
        ko: ['Disjoncteur 32 A', 'Prise 16 A', 'Télérupteur', 'Conducteurs 6 mm²', 'Variateur']
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'l', a: 20, n: 'Lave-linge' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      cir: 'ce',
      ctl: [
        {
          k: 'res',
          q: 'Avant le courant : la résistance du ballon est-elle bonne ?',
          ap: 'C',
          st: 'h',
          g: 'ceau',
          a: {},
          pts: ['R1', 'R2'],
          vis: ['R1', 'R2', 'T'],
          n: 'Entre les bornes de la résistance',
          at: '24 Ω environ',
          ok: ['24', 'Ω'],
          ko: ['OL', 'Ω'],
          pi: ['C', 'V', 'A', 'T'],
          x: 'on mesure des *ohms*, fils débranchés.',
          px: 'Entre les deux bornes de la résistance.',
          def: {
            n: 'la résistance est coupée',
            fix: ['La remplacer avant de remplir', 'Mettre deux ballons en série', 'Forcer le contacteur']
          }
        },
        {
          k: 'cuve',
          q: 'Et l’isolement entre la résistance et la cuve ?',
          ap: 'M',
          st: 'h',
          g: 'ceau',
          a: {},
          pts: ['R1', 'T'],
          alt: ['R2'],
          vis: ['R1', 'R2', 'T'],
          n: 'Résistance vers la cuve',
          at: 'plus de 0,5 MΩ',
          ok: ['> 100'],
          ko: ['0,02'],
          pi: ['M', 'C', 'V', 'A'],
          x: 'l’isolement se mesure sous 500 V, au mégohmmètre.',
          px: 'Entre une borne de la résistance et le métal de la cuve.',
          def: {
            n: 'la résistance fuit vers la cuve',
            fix: [
              'Remplacer la résistance et son joint',
              'Enlever la terre du ballon',
              'Remplir le ballon : l’eau isole'
            ]
          }
        }
      ],
      ph: boPh('visite etude devis camion:1 secu banc:1 ctl fin')
    })
  },
  vmc: {
    n: 'Installer une VMC',
    px: 1150,
    d: 4,
    v: 2,
    cp: { cab: 24, tab: 8, ctl: 8 },
    g: ['mur', 'gen', 'sdb'],
    f: () => ({
      q: 'Il y a de la moisissure dans la salle de bains. Le médecin a dit : « Aérez. »',
      a: boLieu(),
      vis: ['age', 'mur', 'tab', 'occ', 'prix', 'comp'],
      mat: [
        ['vmc', 1],
        ['c15', 22],
        ['d', 1],
        ['sa', 1],
        ['cons', 2]
      ],
      h: 11,
      etu: [
        {
          q: 'Quel disjoncteur pour la VMC ?',
          r: ['2 A, sur un circuit dédié en 1,5 mm²', '20 A avec les prises', '10 A avec l’éclairage'],
          x: 'Un petit moteur a besoin d’une protection *à sa taille*. Et on ne doit pas pouvoir la couper en éteignant la lumière.',
          a: ['disj', { c: 'C2', s: '1,5 mm²' }]
        },
        {
          q: 'La commande en cuisine a combien de positions ?',
          r: ['Petite et grande vitesse, *sans arrêt*', 'Marche et arrêt', 'Trois vitesses et un arrêt'],
          x: 'Une VMC tourne *jour et nuit*. La commande choisit la vitesse, elle ne coupe jamais.',
          a: ['inter', {}]
        },
        {
          q: 'Où l’air doit-il entrer ?',
          r: ['Par les chambres et le séjour', 'Par la salle de bains', 'Par la cuisine'],
          x: 'L’air neuf entre par les *pièces sèches*, et sort par les pièces humides.',
          a: [
            'plaque',
            {
              t: 'CIRCULATION DE L’AIR',
              l: [
                ['Chambres, séjour', 'entrée', 1],
                ['Cuisine', 'sortie'],
                ['Salle de bains', 'sortie'],
                ['Toilettes', 'sortie']
              ]
            }
          ]
        }
      ],
      cam: {
        ok: [
          ['Caisson et bouches', 'Sans eux…'],
          ['Gaines isolées', 'Dans des combles froids, l’eau condense dans une gaine nue.'],
          ['Commande à deux vitesses', 'Sans elle, pas de grande vitesse en cuisine.'],
          ['Disjoncteur 2 A', 'Le moteur a sa protection.'],
          ['Cordelettes de suspension', 'Posé sur les solives, le caisson fait vibrer toute la maison.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ],
        ko: [
          'Disjoncteur 20 A',
          'Télérupteur',
          'Prise étanche',
          'Conducteurs 6 mm²',
          'Interrupteur marche-arrêt'
        ]
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'l', a: 20, n: 'Lave-linge' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      cir: 'vmc',
      nb: {
        n: 'VMC',
        cal: 2,
        sec: 1.5,
        pq: 'un moteur de 30 W',
        q: 'Un tout petit moteur, qui tourne sans arrêt.',
        cals: [2, 10, 16, 20],
        secs: [1.5, 2.5, 6]
      },
      tb2: boTb2(),
      ctl: [
        boQT.terre('le caisson', {
          g: 'bornier',
          a: {
            t: 'Caisson VMC',
            f: [
              ['N', 'N'],
              ['PV', '#1b2136'],
              ['GV', 'L'],
              ['T', 'T']
            ]
          }
        }),
        boQT.isol()
      ],
      ph: boPh('visite etude devis camion:1 secu sit banc:1 tab ctl:1 fin')
    })
  },
  sdb: {
    n: 'Refaire une salle de bains',
    px: 1480,
    d: 5,
    v: 3,
    cp: { cab: 28, tab: 14, ctl: 18 },
    g: ['sdb', 'mur', 'tab', 'gen'],
    f: () => ({
      q: 'On casse tout : baignoire, meuble, lumière. Et je veux une prise pour le sèche-cheveux.',
      a: { ...boLieu(), us: '« Sèche-cheveux, rasoir, un sèche-serviettes de 750 watts. »' },
      vis: ['age', 'mur', 'usage', 'tab', 'occ', 'prix'],
      mat: [
        ['pc', 2],
        ['dcl', 2],
        ['sa', 2],
        ['bo', 6],
        ['c25', 20],
        ['c15', 24],
        ['d', 2],
        ['cons', 3]
      ],
      h: 16,
      etu: [
        {
          q: 'Une prise 230 V dans une salle de bains : à quelle distance de la baignoire ?',
          r: [
            'Hors du volume 2 : plus de 60 cm du bord',
            'Dans le volume 2, si elle a un couvercle',
            'N’importe où, avec un 30 mA'
          ],
          x: 'Volume 1 : au-dessus de la baignoire. Volume 2 : *60 cm autour*. Les prises de courant commencent *après*.',
          a: ['prise', {}]
        },
        {
          q: 'Dans le volume 2, quel luminaire ?',
          r: [
            'Classe II (double carré) et IPX4',
            'Classe I avec terre, IP20',
            'N’importe lequel, au-dessus du miroir'
          ],
          x: 'Volume 2 : *classe II* ou très basse tension, et protégé contre les projections : *IPX4*.',
          a: ['led', { k: 0.9, jour: 1 }]
        },
        {
          q: 'Tuyaux en cuivre, huisserie en acier, sèche-serviettes. Que fais-tu ?',
          r: [
            'Une liaison équipotentielle qui les relie tous à la terre',
            'Rien, le 30 mA suffit',
            'Un joint isolant sur chaque tuyau'
          ],
          x: 'La *liaison équipotentielle supplémentaire* : 2,5 mm² sous gaine, 4 mm² sinon. Elle garde tout au même potentiel.',
          a: ['barre', {}]
        }
      ],
      cam: {
        ok: [
          ['Prises et boîtes', 'Le sèche-cheveux attendra…'],
          ['Luminaires classe II IPX4', 'Un luminaire ordinaire est interdit près de la baignoire.'],
          ['Vert-jaune 2,5 mm² et colliers', 'Pas de liaison équipotentielle, pas de salle de bains.'],
          ['Conducteurs 1,5 et 2,5 mm²', 'Tu ne peux rien relier.'],
          ['Toile émeri', 'Un collier sur de la peinture ne relie rien.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ],
        ko: [
          'Projecteur halogène',
          'Multiprise étanche',
          'Interrupteur à tirette en métal',
          'Conducteurs 10 mm²',
          'Rallonge'
        ]
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salle de b.' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'l', a: 20, n: 'Lave-linge' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      M: {
        L: 3.6,
        H: 2.5,
        dec: 'sdb',
        por: [2.65, 0.75, 'g'],
        meu: [
          ['baignoire', 0.1, 1.1, 0, 0.55],
          ['vasque', 1.85, 0.6, 0, 0.85]
        ],
        dep: [3.5, 2.4, 'p'],
        q: 'La prise près de la vasque, *hors volumes*. L’interrupteur près de la porte. Le sèche-serviettes aussi loin que possible de l’eau.',
        it: [
          boIt('prise', 'Prise', 1.4, 0.5, [
            BO_RG.vol(0.6, '*Volume 2* : à moins de 60 cm de la baignoire, aucune prise de courant.'),
            BO_RG.h(1, 1.3, 'Au-dessus de la vasque : *entre 1,00 et 1,30 m*.'),
            (i, M) => (i.x < 1.8 || i.x > 2.6 ? 'Le client la veut *près de la vasque*.' : '')
          ]),
          boIt('inter', 'Interrupteur', 0.8, 1.2, [
            BO_RG.vol(0.6, 'Un interrupteur 230 V n’a rien à faire *dans les volumes*.'),
            ...BO_M_INT,
            BO_M_POR
          ]),
          boIt('plaf', 'Plafonnier', 0.5, 2.5, [
            BO_RG.h(2.25, 2.6, ''),
            (i, M) =>
              i.x < 1.3 || i.x > 2.4 ? 'Au centre de la pièce, *pas au-dessus de la baignoire*.' : ''
          ])
        ]
      },
      fils: [
        {
          n: 'Du plafonnier à l’interrupteur',
          f: ['L', 'R'],
          s: 1.5,
          x: 'L’interrupteur reçoit la phase et rend le retour.'
        }
      ],
      leur: ['R', 'V'],
      cir: 'sa',
      ctl: [
        {
          k: 'les',
          q: 'Le tuyau d’eau et l’huisserie sont-ils au même potentiel ?',
          ap: 'C',
          st: 'h',
          g: 'barre',
          a: {},
          pts: ['a', 'b'],
          n: 'Tuyau vers huisserie',
          at: 'presque 0 Ω',
          ok: ['0,1', 'Ω'],
          ko: ['OL', 'Ω'],
          pi: ['C', 'V', 'M', 'A'],
          x: 'on vérifie une *continuité*.',
          px: 'D’un élément métallique à l’autre.',
          def: {
            n: 'l’huisserie n’est pas reliée',
            fix: [
              'Gratter la peinture sous le collier, resserrer, remesurer',
              'Relier l’huisserie au neutre',
              'Peindre par-dessus'
            ],
            g: 'Le collier était posé sur la peinture.'
          }
        },
        boQT.terre('la prise de la vasque'),
        boQT.dif(),
        boQT.isol()
      ],
      ph: boPh('visite etude devis camion:1 secu impl pass:1 fils banc:1 sit ctl:1 fin')
    })
  },
  tableau: {
    n: 'Remplacer un vieux tableau',
    px: 1380,
    d: 4,
    v: 3,
    hab: 'b1v',
    cp: { tab: 40, ctl: 18, cab: 10 },
    g: ['tab', 'anc', 'gen'],
    f: () => ({
      q: 'Des fusibles en porcelaine, et un câble dans du tissu. L’assurance fronce les sourcils.',
      a: { neuf: false, beton: false, an: `En ${pick([1958, 1964, 1971])}` },
      vis: ['age', 'tab', 'futur', 'usage', 'occ', 'prix'],
      mat: [
        ['tabl', 1],
        ['ida', 2],
        ['d', 9],
        ['pf', 1],
        ['cons', 3]
      ],
      h: 11,
      etu: [
        {
          q: 'Tu as ouvert le disjoncteur de branchement. Qu’est-ce qui reste sous tension ?',
          r: ['Ses bornes amont, venant du compteur', 'Plus rien', 'Le peigne des différentiels'],
          x: 'L’*amont* reste alimenté par le réseau. Écran, gants, tapis, et un cache isolant dessus.',
          a: [
            'bornier',
            {
              t: 'Arrivée du général',
              som: 1,
              f: [
                ['N', 'N'],
                ['L', 'L']
              ]
            }
          ]
        },
        {
          q: 'Les fils existants sont en 1,5 mm² sur le circuit des prises (6 prises). Quel disjoncteur ?',
          r: ['16 A', '20 A comme avant', '32 A pour être tranquille'],
          x: 'Le disjoncteur protège *le fil qui est dans le mur*. 1,5 mm² : 16 A, et 8 prises au plus.',
          a: ['disj', { c: 'C16', s: '1,5 mm²' }]
        },
        {
          q: 'Combien de circuits au plus sous un même différentiel ?',
          r: ['8', '12', '4'],
          x: '*8 circuits* au plus par 30 mA. Et on répartit éclairage et prises sur deux différentiels : une coupure ne plonge pas tout dans le noir.',
          a: ['prise', {}]
        }
      ],
      cam: {
        ok: [
          ['Coffret, peignes, borniers', 'Le chantier commence par là.'],
          ['Deux différentiels, dont un type A', 'La plaque et le lave-linge l’exigent.'],
          ['Disjoncteurs de tous les calibres', ''],
          ['Tournevis dynamométrique', 'Dans un tableau, on serre *au couple*.'],
          ['Repères et étiquettes', 'Un tableau muet est une panne à venir.'],
          ['Contrôleur d’installation', 'Sans contrôle, pas de remise en service.'],
          ['VAT, gants et écran facial', 'L’amont reste sous tension.']
        ].map(z => [z[0], z[1] || 'Il manque les protections.']),
        ko: [
          'Fusibles à broche neufs',
          'Va-et-vient',
          'Applique extérieure',
          'Prise RJ45',
          'Câble de terrasse'
        ]
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'e', a: 10, n: 'Lumière' },
            { k: 'c', a: 20, n: 'Prises' },
            { k: 'v', a: 16, n: 'Divers' }
          ]
        ]
      },
      at: 'tableau',
      ctl: [boQT.terreP(), boQT.isol(), boQT.terre('la prise la plus éloignée'), boQT.dif()],
      ph: boPh('visite etude devis camion:1 secu at:2 sit ctl:1 fin')
    })
  },
  reseau: {
    n: 'Câbler les prises réseau',
    px: 760,
    d: 3,
    v: 2,
    out: 'rjt',
    cp: { cab: 24, ctl: 14 },
    g: ['res', 'mur', 'gen'],
    f: () => ({
      q: 'Trois adolescents, un seul wifi. Sauvez-nous.',
      a: { ...boLieu(), fut: '« Une caméra au garage, peut-être. »' },
      vis: ['age', 'mur', 'futur', 'occ', 'prix', 'comp'],
      mat: [
        ['coff', 1],
        ['rj', 4],
        ['cr', 70],
        ['bo', 4],
        ['cons', 1]
      ],
      h: 8,
      etu: [
        {
          q: 'Comment relier quatre prises au coffret ?',
          r: ['En étoile : un câble par prise', 'En chaîne, de prise en prise', 'Deux prises par câble'],
          x: 'En réseau, *un câble par prise*, d’un seul tenant, jusqu’au coffret.',
          a: ['rj', {}]
        },
        {
          q: 'Le câble réseau peut-il passer dans la gaine du 230 V ?',
          r: ['Non : une gaine à part', 'Oui, il est écranté', 'Oui, sur moins de 10 mètres'],
          x: 'Courants forts et courants faibles ont *chacun leur gaine* : sécurité, et parasites.',
          a: ['cable', { t: 'bon' }]
        },
        {
          q: 'Un lien fait 94 Mb/s au lieu de 940. Le plus probable ?',
          r: ['Une paire mal raccordée', 'Un câble trop court', 'La box est vieille'],
          x: 'Le gigabit a besoin *des quatre paires*. Une paire en moins, le lien retombe à 100.',
          a: ['rj', { faux: 1 }]
        }
      ],
      cam: {
        ok: [
          ['Coffret de communication', 'Le point de départ de l’étoile.'],
          ['Prises RJ45 grade 2 TV', ''],
          ['Câble grade 2 TV, 70 mètres', ''],
          ['Pince à sertir ou outil d’insertion', 'Pas au tournevis…'],
          ['Testeur de câble', 'Une prise non testée est une prise à refaire.'],
          ['Gaine séparée', 'Pas avec le 230 V.']
        ].map(z => [z[0], z[1] || 'Il manque l’essentiel.']),
        ko: ['Conducteurs 2,5 mm²', 'Disjoncteur 20 A', 'Domino', 'Télérupteur', 'Câble d’antenne']
      },
      at: 'rj',
      ctl: [
        {
          k: 'rj',
          q: 'Les huit fils passent-ils, dans l’ordre ?',
          ap: 'RJ',
          st: 'h',
          g: 'rj',
          a: {},
          pts: ['p'],
          n: 'Du coffret à la chambre',
          at: '8 fils sur 8',
          ok: ['8 / 8', ''],
          ko: ['7-8 OUV', ''],
          pi: ['RJ', 'V', 'C', 'A'],
          x: 'il faut contrôler les *huit fils, leur ordre et leurs paires* : c’est le métier du testeur.',
          def: {
            n: 'la paire marron est ouverte',
            fix: [
              'Refaire la prise, torsades gardées jusqu’au contact',
              'Remplacer la box',
              'Se contenter de 100 Mb/s'
            ]
          }
        }
      ],
      ph: boPh('visite etude devis camion:1 sit at:1 ctl:1 fin')
    })
  },
  chauffage: {
    n: 'Chauffage électrique de l’étage',
    px: 2350,
    d: 5,
    v: 3,
    cp: { cab: 30, tab: 20, ctl: 14 },
    g: ['tab', 'mur', 'occ', 'gen'],
    f: () => {
      const n = ri(3, 4);
      return {
        q: `Quatre grille-pain au mur, et 14 degrés dans les chambres. On change tout : ${n} radiateurs à inertie.`,
        a: { ...boLieu(), us: `« ${n} radiateurs de 1 500 watts. »` },
        vis: ['age', 'usage', 'tab', 'futur', 'mur', 'prix'],
        mat: [
          ['rad', n],
          ['d', 2],
          ['c25', 42],
          ['cons', 3]
        ],
        h: 14,
        etu: [
          {
            q: `${n} radiateurs de 1 500 W. Un seul circuit 20 A en 2,5 mm² suffit ?`,
            r: [
              n * 1500 <= 4500
                ? `Oui : ${boN(n * 1500)} W, la limite est de 4 500 W`
                : `Non : ${boN(n * 1500)} W, la limite est de 4 500 W`,
              n * 1500 <= 4500 ? 'Non : jamais plus de deux radiateurs' : 'Oui : 20 A suffisent toujours',
              'Oui, avec un disjoncteur 25 A'
            ],
            x: 'Chauffage en 230 V : 2,5 mm² sous 20 A, *4 500 W au plus*. En 1,5 mm² sous 16 A : 3 500 W.',
            a: ['app', { q: 'rad', br: 1, on: 1 }]
          },
          {
            q: 'Le fil noir du radiateur, le *fil pilote*, tu ne t’en sers pas. Qu’en fais-tu ?',
            r: ['L’isoler au fond de la boîte', 'Le relier à la terre', 'Le relier au neutre'],
            x: 'Jamais à la terre ni au neutre : en Éco, il est à *230 V*. On l’isole.',
            a: [
              'bornier',
              {
                t: 'Sortie de câble',
                f: [
                  ['L', 'L'],
                  ['N', 'N'],
                  ['FP', '#22262e']
                ]
              }
            ]
          },
          {
            q: 'Le client a 6 kVA. Avec ce chauffage, que proposes-tu ?',
            r: [
              'Un gestionnaire d’énergie avec délestage, puis voir le contrat',
              'Rien, il verra bien',
              'Un disjoncteur général plus gros'
            ],
            x: 'Le *délestage* coupe un radiateur quand le four démarre. Souvent, il évite de payer un plus gros contrat.',
            a: [
              'jauge',
              { min: 0, max: 9, v: 7.8, t: 'Une soirée d’hiver', n: '7,8 kW', li: [[6, 'contrat 6 kVA']] }
            ]
          }
        ],
        cam: {
          ok: [
            [`${n} radiateurs et leurs supports`, 'Sans eux…'],
            ['Conducteurs 2,5 mm²', 'Le 1,5 ne suffit pas.'],
            ['Fil pilote noir', 'Il se tire *avec* les autres, ou jamais.'],
            ['Sorties de câble', 'Un radiateur fixe se raccorde sur bornier, pas sur une prise.'],
            ['Disjoncteurs 20 A', 'Les circuits ont besoin de leur protection.'],
            ['Niveau et perforateur', 'Un radiateur de travers, on ne voit que lui.'],
            ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
          ],
          ko: ['Prises étanches', 'Conducteurs 1,5 mm²', 'Multiprise', 'Télérupteur', 'Variateur']
        },
        tb: {
          ...boTb('le tableau (général)', 'Salon'),
          c: 'g',
          L: [
            [
              { k: 'g', a: 45, n: 'Général' },
              { k: 'id', n: 'ID 1' },
              { k: 'e', a: 16, n: 'Éclairage' },
              { k: 'c', a: 20, n: 'Salon' }
            ],
            [
              { k: 'id', n: 'ID 2' },
              { k: 'l', a: 20, n: 'Lave-linge' },
              { k: 'f', a: 20, n: 'Four' }
            ]
          ]
        },
        brn: {
          t: 'Sortie de câble du radiateur',
          b: [
            ['L', 'L'],
            ['N', 'N'],
            ['FP', 'FP']
          ],
          f: ['L', 'N', 'FP', 'T'],
          s: 2.5,
          mm: 10,
          x: 'Ce radiateur est de classe II : pas de borne de terre. Le vert-jaune s’isole au fond de la boîte.',
          q: 'Un fil ne servira pas : trouve lequel.'
        },
        nb: {
          n: 'Chauffage chambres',
          cal: 20,
          sec: 2.5,
          pq: 'trois radiateurs, 4 500 W',
          q: 'Le chauffage de l’étage, premier circuit.'
        },
        tb2: boTb2(),
        ctl: [
          boQT.isol(),
          {
            k: 'cou',
            q: 'Un radiateur chauffe à fond. Son courant est-il normal ?',
            ap: 'A',
            st: 's',
            g: 'bornier',
            a: {
              t: 'Sortie de câble du radiateur',
              f: [
                ['L', 'L'],
                ['N', 'N'],
                ['FP', '#22262e']
              ]
            },
            pts: ['L'],
            alt: ['N'],
            n: 'Radiateur de 1 500 W',
            at: '6,5 A environ',
            ok: ['6,4'],
            ko: ['0,02'],
            pi: ['A', 'V', 'C', 'M'],
            x: 'un courant se lit à la *pince*.',
            px: 'Autour d’un conducteur actif, phase ou neutre.',
            def: {
              n: 'le radiateur ne consomme rien',
              fix: [
                'Contrôler sa résistance, puis la garantie',
                'Augmenter le calibre',
                'Brancher le fil pilote au neutre'
              ]
            }
          },
          boQT.dif()
        ],
        ph: boPh('visite etude devis camion:1 secu brn:1 tab sit ctl:1 fin')
      };
    }
  },
  cuisine: {
    n: 'L’électricité d’une cuisine neuve',
    px: 2750,
    d: 6,
    v: 3,
    hab: 'b1v',
    cp: { cab: 34, tab: 34, ctl: 20 },
    g: ['cui', 'tab', 'mur', 'gen'],
    f: () => ({
      q: 'Le cuisiniste a tout prévu. Sauf l’électricité.',
      a: {
        ...boLieu(),
        us: '« Four, plaque, lave-vaisselle, hotte, frigo, et une cafetière qui fait du bruit. »',
        fut: '« Un petit îlot, l’an prochain. »'
      },
      vis: ['age', 'usage', 'mur', 'futur', 'tab', 'prix'],
      mat: [
        ['pc', 9],
        ['bo', 11],
        ['sc32', 1],
        ['dcl', 2],
        ['c25', 70],
        ['c6', 10],
        ['c15', 18],
        ['d', 6],
        ['ida', 1],
        ['cons', 4]
      ],
      h: 20,
      etu: [
        {
          q: 'Combien de prises au moins dans une cuisine de plus de 4 m², et combien au plan de travail ?',
          r: [
            '6, dont 4 au-dessus du plan de travail',
            '4, dont 2 au plan de travail',
            '10, toutes au plan de travail'
          ],
          x: '*Six prises*, dont quatre au plan de travail, en plus des circuits spécialisés.',
          a: ['prise', {}]
        },
        {
          q: 'Le lave-vaisselle peut-il partager le circuit du four ?',
          r: ['Non : chacun le sien', 'Oui, avec un 32 A', 'Oui, ils ne marchent jamais ensemble'],
          x: 'Four, lave-vaisselle, lave-linge, congélateur : *un circuit spécialisé chacun*, 2,5 mm² et 20 A.',
          a: ['app', { q: 'four' }]
        },
        {
          q: 'Les prises du plan de travail : quelle hauteur ?',
          r: ['L’axe à 8 cm au moins au-dessus du plan', 'Au ras du plan', 'À 60 cm au-dessus'],
          x: 'À *8 cm au moins* du plan de travail, et *jamais au-dessus de l’évier ou des feux*.',
          a: ['prise', {}]
        },
        {
          q: 'La hotte : prise à quelle hauteur ?',
          r: ['1,80 m au moins, derrière la hotte', '30 cm du sol', 'Au ras de la plaque'],
          x: 'Au-dessus de la plaque, une seule exception : la prise de la hotte, *à 1,80 m ou plus*.',
          a: ['app', { q: 'four' }]
        }
      ],
      cam: {
        ok: [
          ['9 prises et 11 boîtes', 'Il en manquera.'],
          ['Conducteurs 2,5 mm² en quantité', ''],
          ['Conducteurs 6 mm² et sortie de câble', 'La plaque a son circuit.'],
          ['Disjoncteurs : cinq 20 A, un 32 A', 'Un circuit par gros appareil.'],
          ['Différentiel type A', 'Il n’y a plus de place sur l’ancien.'],
          ['Plan du cuisiniste', 'Au centimètre près, sinon la prise tombe derrière le four.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ].map(z => [z[0], z[1] || 'Tu ne peux rien relier.']),
        ko: [
          'Multiprise à encastrer',
          'Conducteurs 1,5 mm² pour les prises',
          'Fiche 16 A pour la plaque',
          'Va-et-vient',
          'Applique IP65'
        ]
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'l', a: 20, n: 'Lave-linge' },
            { k: 'f', a: 20, n: 'Cuisine' }
          ]
        ]
      },
      M: {
        L: 4.2,
        H: 2.5,
        meu: [
          ['plan', 0.3, 3.6, 0, 0.92],
          ['evier', 0.6, 0.7, 0.92, 0.92],
          ['feux', 2.4, 0.7, 0.92, 0.92]
        ],
        dep: [4.05, 2.4, 'p'],
        q: 'Trois prises de *plan de travail* et celle de la *hotte*. L’évier est à gauche, la plaque à droite.',
        it: [
          boIt('prise', 'Plan 1', 0.9, 1.1, [BO_M_PT, BO_LOIN.evier, BO_LOIN.feux]),
          boIt('prise', 'Plan 2', 2.7, 1.1, [BO_M_PT, BO_LOIN.evier, BO_LOIN.feux]),
          boIt('prise', 'Plan 3', 3.6, 0.95, [BO_M_PT, BO_LOIN.evier, BO_LOIN.feux]),
          boIt('prise', 'Hotte', 1.8, 1.5, [
            BO_RG.sur('feux', 'La hotte est *au-dessus des feux*.'),
            BO_RG.h(1.8, 2.3, 'La prise de la hotte : *1,80 m au moins*.')
          ])
        ]
      },
      fils: [
        {
          n: 'Du tableau au four',
          f: ['L', 'N', 'T'],
          s: 2.5,
          x: 'Un circuit spécialisé : phase, neutre, terre.'
        }
      ],
      cir: 'etoile',
      nb: {
        n: 'Lave-vaisselle',
        cal: 20,
        sec: 2.5,
        pq: 'un lave-vaisselle de 2 000 W',
        q: 'Le premier de tes six départs. Les autres suivent le même raisonnement.'
      },
      tb2: boTb2(),
      ctl: [boQT.terre('la prise la plus éloignée'), boQT.isol(), boQT.pol(), boQT.dif()],
      ph: boPh('visite etude devis camion:1 secu impl pass:1 fils banc:1 sit tab:1 ctl:1 fin')
    })
  },
  borne: {
    n: 'Une borne de recharge',
    px: 1750,
    d: 3,
    v: 3,
    ch: 1,
    form: 'irve',
    out: 'ctrl',
    tva: 0.055,
    cp: { cab: 30, tab: 24, ctl: 24 },
    g: ['ve', 'tab', 'gen'],
    f: () => ({
      q: 'La voiture arrive dans trois semaines. Mon voisin charge sur une prise de jardin, mais elle fume.',
      a: { ...boLieu(), us: '« 45 kilomètres par jour, une berline. »' },
      vis: ['age', 'usage', 'tab', 'mur', 'futur', 'prix'],
      mat: [
        ['bve', 1],
        ['dve', 1],
        ['c10', 16],
        ['cons', 3]
      ],
      h: 9,
      etu: [
        {
          q: 'Une borne de 7,4 kW en monophasé tire :',
          r: ['32 A, pendant des heures', '16 A', '63 A'],
          x: '7 400 ÷ 230 = *32 A*, en continu. C’est ça qui change tout : le câble chauffe pendant des heures.',
          a: ['borneve', { t: '7,4 kW', ok: 1 }]
        },
        {
          q: 'Quelle TVA pour cette borne, chez un particulier, posée par ton entreprise qualifiée IRVE ?',
          r: ['5,5 %', '10 %', '20 %'],
          x: 'Borne à domicile, pour un particulier, posée par une entreprise qualifiée : *5,5 %*, sur une facture unique qui comprend le matériel et la pose.',
          a: ['borneve', { t: '7,4 kW', ok: 1 }]
        },
        {
          q: 'Contrat de 9 kVA. Borne, four et chauffage ensemble ?',
          r: [
            'Trop juste : borne avec délestage',
            'Aucun souci, 9 dépasse 7,4',
            'Il faut du triphasé, obligatoirement'
          ],
          x: '7,4 + 2,5 + 2 = 11,9 kW. Le *délestage* baisse la borne quand la maison consomme.',
          a: [
            'jauge',
            { min: 0, max: 16, v: 11.9, t: 'Un soir à 19 h', n: '11,9 kW', li: [[9, 'contrat 9 kVA']] }
          ]
        },
        {
          q: 'Quel différentiel pour la borne ?',
          r: [
            'Un 30 mA rien que pour elle, du type indiqué par la notice',
            'Celui de la cuisine',
            'Un 300 mA, pour éviter les coupures'
          ],
          x: 'Un point de charge, *un 30 mA dédié*. Type A, F ou B : cela dépend de la détection de courant continu intégrée à la borne. La notice décide.',
          a: ['disj', { c: 'C40', s: '10 mm²', gros: 20 }]
        }
      ],
      cam: {
        ok: [
          ['Borne 7,4 kW et son support', 'Évidemment.'],
          ['Câble 3G10 mm²', 'En 6 mm², ça chauffe et ça chute.'],
          ['Disjoncteur 40 A et différentiel dédié', 'La borne a ses propres protections.'],
          ['Module de délestage et son câble', 'Sans lui, la maison s’éteint à 19 heures.'],
          ['Contrôleur d’installation', 'La terre se *mesure*, elle ne se suppose pas.'],
          ['Simulateur de véhicule', 'La voiture n’est pas encore livrée.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ],
        ko: ['Prise de jardin', 'Câble 3G2,5 mm²', 'Rallonge 25 mètres', 'Télérupteur', 'Disjoncteur 16 A']
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'l', a: 20, n: 'Lave-linge' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      cir: 'irve',
      brn: {
        t: 'Bornier de la borne',
        b: [
          ['L', 'L'],
          ['N', 'N'],
          ['T', 'T']
        ],
        f: ['L', 'N', 'T'],
        s: 10,
        mm: 18
      },
      ctl: [
        boQT.terreP(),
        { ...boQT.terre('la borne', { g: 'borneve', a: { t: 'borne' } }) },
        boQT.dif(),
        boQT.isol()
      ],
      ph: boPh('visite etude devis camion:1 secu banc brn:1 sit ctl:1 fin')
    })
  },
  solaire: {
    n: 'Des panneaux en autoconsommation',
    px: 7400,
    d: 8,
    v: 4,
    ch: 2,
    form: 'pv',
    out: 'ctrl',
    cp: { cab: 44, tab: 24, ctl: 30 },
    g: ['pv', 'tab', 'gen'],
    f: () => ({
      q: 'Le toit est plein sud. Autant qu’il travaille.',
      a: {
        neuf: false,
        beton: false,
        an: 'En 1994',
        us: '« On est là la journée, avec une pompe de piscine. »'
      },
      vis: ['age', 'usage', 'tab', 'futur', 'prix', 'comp'],
      mat: [
        ['pvk', 1],
        ['cpv', 1],
        ['c6', 22],
        ['cons', 6]
      ],
      h: 34,
      etu: [
        {
          q: 'Huit panneaux en série, 46 V à vide chacun, un matin de gel. Que faut-il vérifier ?',
          r: [
            'Que la tension à vide, plus haute à froid, reste sous la limite de l’onduleur',
            'Rien : le froid réduit la tension',
            'Que le courant double'
          ],
          x: 'Plus il fait froid, *plus la tension à vide monte*. 8 × 46 = 368 V à 25 °C, plus de 400 par grand froid.',
          a: ['mc4', {}]
        },
        {
          q: 'En plein soleil, tu dois ouvrir un connecteur. Quel ordre ?',
          r: [
            'Couper l’alternatif, puis le sectionneur continu, puis ouvrir',
            'Ouvrir vite, d’un coup sec',
            'Couvrir un seul panneau'
          ],
          x: 'En continu, *l’arc ne s’éteint pas*. On annule le courant avant d’ouvrir quoi que ce soit.',
          a: ['mc4', { brule: 1 }]
        },
        {
          q: 'Coupure du réseau : que doit faire l’onduleur ?',
          r: ['S’arrêter tout seul', 'Continuer à alimenter la maison', 'Alimenter le quartier'],
          x: 'Découplage automatique : sinon le technicien du réseau travaillerait *sur une ligne vivante*.',
          a: ['ondul', { l1: 'ARRÊT', l2: 'réseau absent' }]
        },
        {
          q: 'Onduleur à 30 mètres du tableau, 16 A. Le câble alternatif ?',
          r: [
            '6 mm² : le moins de chute possible',
            '1,5 mm², c’est dans le bon sens',
            '2,5 mm², comme une prise'
          ],
          x: '2 × 0,0225 × 30 × 16 ÷ 6 = 3,6 V, soit 1,6 %. En 2,5 mm², 8,6 V. En plein soleil, ces volts *s’ajoutent* à ceux du réseau, et l’onduleur finit par se couper.',
          a: ['ondul', { l1: '3 400 W', l2: '248 V', ok: 1 }]
        }
      ],
      cam: {
        ok: [
          ['Panneaux, rails, crochets', 'Évidemment.'],
          ['Harnais et ligne de vie', 'Un toit sans harnais, c’est non. Pour toi comme pour les autres.'],
          ['Connecteurs de la même marque', 'Deux marques mélangées finissent par brûler.'],
          ['Coffrets continu et alternatif', 'Parafoudre, sectionneur, protections.'],
          ['Contrôleur d’installation', 'Terre, isolement, polarité avant la mise en service.'],
          [
            'Étiquettes « deux sources »',
            'Celui qui coupe le général doit savoir que le toit produit encore.'
          ],
          ['VAT, gants isolants', 'Une chaîne au soleil ne s’éteint pas.']
        ],
        ko: ['Batterie de voiture', 'Prise 16 A', 'Domino', 'Interrupteur simple', 'Rallonge']
      },
      tb: {
        ...boTb('le tableau (général)', 'Salon'),
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Éclairage' },
            { k: 'c', a: 20, n: 'Salon' }
          ],
          [
            { k: 'id', n: 'ID 2' },
            { k: 'l', a: 20, n: 'Lave-linge' },
            { k: 'f', a: 20, n: 'Four' }
          ]
        ]
      },
      cir: 'pvinj',
      ctl: [
        {
          k: 'voc',
          q: 'La chaîne de panneaux donne-t-elle sa tension ?',
          ap: 'DC',
          st: 's',
          g: 'mc4',
          a: {},
          pts: ['p', 'n'],
          n: 'Chaîne à vide',
          at: '365 V environ',
          ok: ['364'],
          ko: ['318'],
          pi: ['DC', 'V', 'C', 'M'],
          x: 'côté panneaux, c’est du *continu*.',
          px: 'Entre le plus et le moins de la chaîne.',
          def: {
            n: 'un panneau manque à l’appel',
            fix: [
              'Couper, trouver le connecteur mal enclenché, refaire',
              'Compter sur le soleil de demain',
              'Régler l’onduleur plus bas'
            ],
            g: 'Il manquait 46 V : exactement un panneau.'
          }
        },
        boQT.terreP(),
        boQT.isol(),
        boQT.dif()
      ],
      ph: boPh('visite etude devis camion:1 secu sit:3 banc:1 sit2:1 ctl:1 fin')
    })
  },
  moteur: {
    n: 'Un départ moteur à l’atelier',
    px: 1950,
    d: 4,
    v: 4,
    ch: 1,
    form: 'indus',
    pro: 1,
    cp: { cab: 44, tab: 16, ctl: 20 },
    g: ['mot', 'pro', 'gen'],
    f: () => ({
      q: 'Nouvelle machine, nouveau moteur : 1,5 kW. Il faut qu’elle démarre lundi.',
      lieu: 'atelier',
      a: { pro: 1, us: '« Une scie à ruban, huit heures par jour. »' },
      vis: ['usage', 'tab', 'futur', 'prix', 'comp'],
      mat: [
        ['mot', 1],
        ['arm', 1],
        ['c25', 26],
        ['cons', 4]
      ],
      h: 12,
      etu: [
        {
          q: 'Plaque : *230/400 V*. Le réseau de l’atelier est en 400 V entre phases. Quel couplage ?',
          r: ['Étoile', 'Triangle', 'Peu importe'],
          x: 'La plus petite tension de la plaque est celle d’*un enroulement* : 230. Sur un réseau 400, c’est l’étoile qui la lui donne.',
          a: ['moteur', { c: 'Y' }]
        },
        {
          q: 'Courant de la plaque en 400 V : 3,5 A. Tu règles le relais thermique à :',
          r: ['3,5 A', '6,1 A', '10 A, pour le démarrage'],
          x: 'Le relais se règle sur *le courant de la plaque*, au couplage utilisé. Il laisse passer le démarrage, il est fait pour.',
          a: ['therm', { r: '3,5', an: 8 }]
        },
        {
          q: 'Quels fusibles devant un moteur ?',
          r: ['Type aM', 'Type gG 2 A', 'Aucun, le thermique suffit'],
          x: '*aM* : accompagnement moteur. Ils laissent passer le démarrage et coupent les courts-circuits. Le thermique, lui, gère la surcharge.',
          a: ['fus', { c: '6 A aM' }]
        },
        {
          q: 'Après une coupure de courant, la machine doit :',
          r: ['Rester arrêtée jusqu’à un nouvel appui sur Marche', 'Redémarrer toute seule', 'Sonner'],
          x: 'C’est tout l’intérêt de l’*auto-maintien* : une scie qui repart seule, c’est une main en moins.',
          a: ['contact', { ferme: 1 }]
        }
      ],
      cam: {
        ok: [
          ['Contacteur, thermique, sectionneur', 'Le départ moteur, c’est eux.'],
          ['Fusibles aM', 'Des gG fondraient au démarrage.'],
          ['Boutons Marche et Arrêt, arrêt d’urgence', 'Une machine qui ne s’arrête pas…'],
          ['Embouts et pince à sertir', 'Du fil souple sans embout se desserre.'],
          ['Repères de fils', 'Dans une armoire, un fil sans numéro n’existe pas.'],
          ['VAT 400 V, cadenas', 'Entre phases, c’est 400 volts.']
        ],
        ko: ['Télérupteur', 'Prise 16 A', 'Socle DCL', 'Variateur de lumière', 'Contacteur jour/nuit']
      },
      tb: {
        n: 'le départ de la machine',
        c: 'm',
        L: [
          [
            { k: 'g', a: 63, n: 'Général' },
            { k: 'q', a: 16, n: 'Compress.' },
            { k: 'm', a: 10, n: 'Scie' },
            { k: 'x', a: 16, n: 'Prises' },
            { k: 'e', a: 10, n: 'Éclairage' }
          ]
        ]
      },
      cir: 'auto',
      ctl: [
        {
          k: 'im',
          q: 'Avant le premier démarrage : le moteur est-il bien isolé ?',
          ap: 'M',
          st: 'h',
          g: 'moteur',
          a: { c: 'Y' },
          pts: ['U', 'T'],
          alt: ['V', 'W'],
          vis: ['U', 'V', 'W', 'T'],
          n: 'Bobinage vers la carcasse',
          at: 'plus de 0,5 MΩ',
          ok: ['180'],
          ko: ['0,05'],
          pi: ['M', 'V', 'C', 'A'],
          x: 'l’isolement se mesure *sous 500 V*, hors tension.',
          px: 'Un bobinage, et la carcasse.',
          def: {
            n: 'le bobinage touche la carcasse',
            fix: ['Renvoyer le moteur au fabricant', 'Enlever la terre', 'Le faire tourner pour le sécher']
          }
        },
        {
          k: 'ph',
          q: 'L’ordre des phases est-il le bon ?',
          ap: 'PH',
          st: 's',
          g: 'bornier',
          a: {
            t: 'Arrivée triphasée',
            som: 1,
            f: [
              ['L1', 'L'],
              ['L2', '#1b2136'],
              ['L3', '#8d96a6']
            ]
          },
          pts: ['L1', 'L3'],
          alt: ['L2'],
          n: 'Rotation de phases',
          at: '1-2-3',
          ok: ['1-2-3', ''],
          ko: ['1-3-2', ''],
          pi: ['PH', 'V', 'C', 'M'],
          x: 'il donne le *sens* avant même de démarrer.',
          px: 'Il se branche sur les phases.',
          def: {
            n: 'deux phases sont inversées',
            fix: ['Échanger deux phases, puis vérifier', 'Échanger les trois phases', 'Tourner la lame']
          }
        },
        {
          k: 'cou',
          q: 'En charge, le moteur prend-il son courant normal ?',
          ap: 'A',
          st: 's',
          g: 'moteur',
          a: { c: 'Y' },
          pts: ['V'],
          alt: ['U', 'W'],
          vis: ['U', 'V', 'W'],
          n: 'Une phase, en charge',
          at: '3,5 A au plus',
          ok: ['3,2'],
          ko: ['5,9'],
          pi: ['A', 'V', 'C', 'M'],
          x: 'un courant se lit à la *pince*, une phase à la fois.',
          px: 'Autour d’une seule phase.',
          def: {
            n: 'il prend bien trop de courant',
            fix: [
              'Arrêter, contrôler le couplage et la mécanique',
              'Monter le thermique à 6 A',
              'Le laisser se roder'
            ],
            g: 'Les barrettes étaient en triangle.'
          }
        }
      ],
      ph: boPh('visite etude devis camion:1 secu banc:1 sit ctl:1 fin')
    })
  },
  portail: {
    n: 'Une machine à deux sens de marche',
    px: 2200,
    d: 4,
    v: 4,
    ch: 1,
    form: 'indus',
    pro: 1,
    cp: { cab: 50, ctl: 18 },
    g: ['mot', 'pro', 'gen'],
    f: () => ({
      q: 'Un convoyeur qui avance et qui recule. L’ancien a grillé : les deux sens se sont enclenchés ensemble.',
      lieu: 'atelier',
      a: { pro: 1, us: '« Marche avant pour emballer, arrière pour débourrer. »' },
      vis: ['usage', 'tab', 'prec', 'prix', 'comp'],
      mat: [
        ['mot', 2],
        ['arm', 1],
        ['c25', 22],
        ['cons', 5]
      ],
      h: 14,
      etu: [
        {
          q: 'Les deux contacteurs collent ensemble. Que se passe-t-il ?',
          r: [
            'Un court-circuit entre deux phases',
            'Le moteur s’arrête, sans dommage',
            'Il tourne deux fois plus vite'
          ],
          x: 'Pour inverser le sens, un contacteur *croise deux phases*. Les deux fermés : phases en contact direct.',
          a: ['contact', { sale: 1 }]
        },
        {
          q: 'Comment l’empêcher ?',
          r: [
            'Verrouillage mécanique et contacts NF croisés',
            'Une étiquette « Ne pas appuyer ensemble »',
            'Des fusibles plus gros'
          ],
          x: 'Deux barrières : un *verrou mécanique* entre les contacteurs, et le contact fermé de l’un dans la bobine de l’autre.',
          a: ['contact', { ferme: 1 }]
        },
        {
          q: 'Quels contacts servent au verrouillage électrique ?',
          r: ['21-22, fermés au repos', '13-14, ouverts au repos', 'A1-A2'],
          x: '21-22 : *normalement fermé*. Quand K1 colle, il ouvre le chemin de K2.',
          a: [
            'bornier',
            {
              t: 'Contacts auxiliaires',
              som: 1,
              f: [
                ['13', '#7a3fb0'],
                ['14', '#7a3fb0'],
                ['21', '#7a3fb0'],
                ['22', '#7a3fb0']
              ]
            }
          ]
        }
      ],
      cam: {
        ok: [
          ['Bloc inverseur et verrou mécanique', 'Sans verrou, ça recommencera.'],
          ['Contacts auxiliaires NF', 'Le verrouillage électrique en dépend.'],
          ['Deux boutons Marche, un Arrêt', ''],
          ['Relais thermique', 'Le moteur a besoin de sa protection.'],
          ['Embouts et repères', 'Vingt fils violets : sans repères, bon courage.'],
          ['VAT 400 V, cadenas', 'Entre phases, c’est 400 volts.']
        ].map(z => [z[0], z[1] || 'Pas de commande, pas de machine.']),
        ko: ['Va-et-vient', 'Télérupteur', 'Prises étanches', 'Disjoncteur 2 A type B', 'Fil d’aluminium']
      },
      tb: {
        n: 'le convoyeur',
        c: 'm',
        L: [
          [
            { k: 'g', a: 63, n: 'Général' },
            { k: 'q', a: 16, n: 'Compress.' },
            { k: 'm', a: 10, n: 'Convoyeur' },
            { k: 'x', a: 16, n: 'Prises' },
            { k: 'e', a: 10, n: 'Éclairage' }
          ]
        ]
      },
      cir: 'inv',
      ctl: [
        {
          k: 'cou',
          q: 'Marche avant, en charge : le courant est-il normal ?',
          ap: 'A',
          st: 's',
          g: 'moteur',
          a: { c: 'Y' },
          pts: ['V'],
          alt: ['U', 'W'],
          vis: ['U', 'V', 'W'],
          n: 'Une phase, en charge',
          at: '4,8 A au plus',
          ok: ['4,3'],
          ko: ['7,9'],
          pi: ['A', 'V', 'C', 'M'],
          x: 'un courant se lit à la *pince*, une phase à la fois.',
          px: 'Autour d’une seule phase.',
          def: {
            n: 'il prend trop de courant',
            fix: [
              'Arrêter, contrôler le couplage et la mécanique',
              'Monter le thermique',
              'Attendre qu’il refroidisse'
            ]
          }
        },
        boQT.isol()
      ],
      ph: boPh('visite etude devis camion:1 secu banc:1 sit ctl:1 fin')
    })
  },
  immeuble: {
    n: 'Les communs d’un immeuble',
    px: 3400,
    d: 6,
    v: 3,
    ch: 2,
    form: 'erp',
    pro: 1,
    cp: { cab: 36, tab: 18, ctl: 24 },
    g: ['pro', 'lum', 'gen'],
    f: () => ({
      q: 'Le syndic a voté : éclairage de la cage d’escalier, minuterie, et mise en sécurité.',
      lieu: 'immeuble',
      a: { pro: 1, us: '« Quatre étages, huit logements. »' },
      vis: ['usage', 'tab', 'prec', 'futur', 'prix', 'comp'],
      mat: [
        ['mi', 1],
        ['bp', 9],
        ['app', 9],
        ['c15', 110],
        ['d', 2],
        ['baes', 4],
        ['cons', 6]
      ],
      h: 24,
      etu: [
        {
          q: 'Cage d’escalier : pourquoi une minuterie plutôt qu’un télérupteur ?',
          r: ['Elle s’éteint toute seule', 'Elle consomme moins qu’une LED', 'Elle est obligatoire partout'],
          x: 'Un télérupteur reste allumé jusqu’au prochain appui. La *minuterie* compte, puis coupe. Et elle ne doit pas laisser quelqu’un dans le noir au milieu d’une marche : préavis d’extinction.',
          a: [
            'bornier',
            {
              t: 'Minuterie',
              f: [
                ['L', 'L'],
                ['N', 'N'],
                ['BP', '#f57c00'],
                ['S', '#f57c00']
              ]
            }
          ]
        },
        {
          q: 'Le syndic demande la TVA à 10 %. Est-ce possible ?',
          r: [
            'Oui : parties communes d’un immeuble d’habitation de plus de deux ans',
            'Non : un immeuble est un local professionnel',
            'Oui, même s’il est neuf'
          ],
          x: 'Les *parties communes d’immeubles d’habitation* suivent la règle des logements achevés depuis plus de deux ans.',
          a: [
            'plaque',
            {
              t: 'TAUX DE TVA',
              l: [
                ['Logement de plus de 2 ans', '10 %', 1],
                ['Neuf, local professionnel', '20 %'],
                ['Borne chez un particulier', '5,5 %']
              ]
            }
          ]
        },
        {
          q: 'Un bloc d’éclairage de sécurité sert à :',
          r: [
            'Guider vers la sortie quand le courant est coupé',
            'Éclairer plus fort la nuit',
            'Remplacer la minuterie'
          ],
          x: 'Il a sa batterie. On l’essaie *tous les mois*, et son autonomie tous les six mois.',
          a: ['led', { k: 0.35 }]
        }
      ],
      cam: {
        ok: [
          ['Minuterie à préavis', 'Personne n’aime finir l’escalier dans le noir.'],
          ['Neuf poussoirs lumineux', 'Il faut les trouver dans le noir.'],
          ['Neuf hublots LED', ''],
          ['Blocs de sécurité', 'La mise en sécurité est dans le devis.'],
          ['Conducteurs 1,5 mm², 110 mètres', ''],
          ['Échafaudage roulant', 'Une échelle dans un escalier, c’est une chute.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ].map(z => [z[0], z[1] || 'Il en manque la moitié.']),
        ko: ['Prises 32 A', 'Contacteur jour/nuit', 'Conducteurs 10 mm²', 'Applique de salon', 'Rallonge']
      },
      tb: {
        n: 'l’éclairage des communs',
        c: 'e',
        L: [
          [
            { k: 'g', a: 40, n: 'Général' },
            { k: 'id', n: 'ID 1' },
            { k: 'e', a: 16, n: 'Escalier' },
            { k: 'c', a: 16, n: 'Cave' },
            { k: 'v', a: 16, n: 'Interphone' }
          ]
        ]
      },
      cir: 'minu',
      ctl: [boQT.terre('le hublot du dernier étage', { g: 'dcl' }), boQT.isol(), boQT.dif()],
      ph: boPh('visite etude devis camion:1 secu banc:2 sit:1 ctl:1 fin')
    })
  },
  renove: {
    n: 'Rénover un appartement',
    px: 6900,
    d: 14,
    v: 4,
    ch: 1,
    hab: 'b1v',
    out: 'ctrl',
    cp: { cab: 60, tab: 50, ctl: 40, ges: 10 },
    g: ['anc', 'mur', 'tab', 'cui', 'sdb', 'gen'],
    f: () => ({
      q: 'Un trois-pièces de 1968, 62 mètres carrés. Tout est à refaire. *Tout.*',
      a: {
        neuf: false,
        beton: true,
        an: 'En 1968',
        us: '« Tout électrique, plaque à induction, chauffe-eau, sèche-linge. »',
        fut: '« Une borne au parking, un jour. »'
      },
      vis: ['age', 'mur', 'usage', 'futur', 'tab', 'prix'],
      mat: [
        ['tabl', 1],
        ['ida', 2],
        ['d', 13],
        ['pf', 1],
        ['pc', 26],
        ['sa', 6],
        ['vv', 4],
        ['dcl', 8],
        ['bo', 44],
        ['c15', 160],
        ['c25', 210],
        ['c6', 14],
        ['sc32', 1],
        ['rj', 4],
        ['cr', 50],
        ['coff', 1],
        ['cons', 12]
      ],
      h: 72,
      etu: [
        {
          q: 'Immeuble de 1968. Avant de percer le premier mur ?',
          r: [
            'Exiger le repérage amiante avant travaux',
            'Mettre un masque en papier',
            'Percer là où il n’y a pas de papier peint'
          ],
          x: 'Avant 1997, *l’amiante est possible* : colles, dalles, enduits. Le donneur d’ordre doit fournir le repérage.',
          a: ['cli', { n: 'M. Delmas' }]
        },
        {
          q: 'Séjour de 24 m². Combien de prises au moins ?',
          r: ['6 : une par tranche de 4 m²', '3', '12'],
          x: 'Une prise par tranche de 4 m², *cinq au minimum*. 24 ÷ 4 = 6. Plus celles près des prises réseau.',
          a: ['prise', {}]
        },
        {
          q: 'Combien de différentiels au minimum pour ce logement ?',
          r: ['Deux, et 8 circuits au plus sur chacun', 'Un seul, de 63 A', 'Un par pièce'],
          x: '*Deux au moins*, et 8 circuits au plus par différentiel. Avec 13 circuits, deux passent, trois donnent de la réserve.',
          a: ['disj', { c: 'C20', s: '2,5 mm²' }]
        },
        {
          q: 'Le client veut garder les fils en tissu du couloir « pour économiser ».',
          r: [
            'Non : l’isolant est mort, on remplace',
            'Oui, avec un disjoncteur 10 A',
            'Oui, s’il signe une décharge'
          ],
          x: 'Une décharge ne protège personne. *Ta décennale* te suivra dix ans.',
          a: ['cable', { t: 'chaud' }]
        }
      ],
      cam: {
        q: 'Premier jour : dépose et saignées. Que faut-il dans le camion *ce matin* ?',
        ok: [
          ['Rainureuse et aspirateur', 'Quarante mètres de saignées au burin ? Non.'],
          ['Rapport de repérage amiante', 'Sans lui, le chantier ne commence pas.'],
          ['Installation provisoire de chantier', 'Le reste de l’équipe a besoin de courant.'],
          ['Bâches et protections', 'L’escalier de l’immeuble n’est pas à refaire.'],
          ['Plans et traceur laser', 'On trace tout avant de percer le premier trou.'],
          [
            'EPI : lunettes, masque FFP3, casque anti-bruit',
            'La poussière de silice abîme les poumons pour toujours.'
          ],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ],
        ko: ['Plaques de finition', 'Radiateurs neufs', 'Lustre du salon', 'Prises RJ45', 'Ampoules LED']
      },
      tb: {
        n: 'l’ancien tableau (général)',
        c: 'g',
        L: [
          [
            { k: 'g', a: 45, n: 'Général' },
            { k: 'e', a: 10, n: 'Lumière' },
            { k: 'c', a: 20, n: 'Prises' },
            { k: 'v', a: 16, n: 'Divers' }
          ]
        ]
      },
      M: {
        L: 4.6,
        H: 2.5,
        por: [0.2, 0.83, 'd'],
        fen: [2.6, 1.3, 1, 2.2],
        dep: [4.45, 2.4, 'p'],
        q: 'Le séjour. Un interrupteur à la porte, une prise à chaque bout, une prise réseau avec sa prise de courant.',
        it: [
          boIt('inter', 'Interrupteur', 3.5, 1.5, [...BO_M_INT, BO_M_POR]),
          boIt('prise', 'Prise 1', 2, 1.2, [BO_M_PR, BO_RG.h(0.2, 0.4, 'Toutes alignées : *30 cm*.')]),
          boIt('prise', 'Prise 2', 3, 1.6, [
            BO_M_PR,
            BO_RG.h(0.2, 0.4, 'Toutes alignées : *30 cm*.'),
            (i, M) => (i.x < 3.6 ? 'À l’autre bout du mur : une par tranche de 4 m², *bien répartie*.' : '')
          ]),
          boIt('rj', 'Réseau', 1.4, 0.9, [BO_RG.h(0.2, 0.4, 'À la même hauteur que les prises : *30 cm*.')])
        ]
      },
      fils: [
        { n: 'Du tableau aux prises du séjour', f: ['L', 'N', 'T'], s: 2.5, x: 'Phase, neutre, terre.' },
        { n: 'Entre les deux va-et-vient de l’entrée', f: ['V', 'W'], s: 1.5, x: 'Deux navettes.' }
      ],
      leur: ['R', 'V', 'W'],
      cir: 'da',
      cir2: 'vv',
      at: 'tableau',
      ctl: [boQT.terreP(), boQT.terre('la prise la plus éloignée'), boQT.isol(), boQT.dif(), boQT.pol()],
      ph: boPh(
        'visite etude devis camion:1 secu sit:1 impl:1 pass:1 fils banc:2 sit2:1 banc2:1 at:2 sit3:1 ctl:2 fin'
      )
    })
  },
  boutique: {
    n: 'Équiper une boutique',
    px: 5200,
    d: 8,
    v: 4,
    ch: 2,
    form: 'erp',
    pro: 1,
    cp: { cab: 44, tab: 40, ctl: 30 },
    g: ['pro', 'tab', 'lum', 'gen'],
    f: () => ({
      q: 'J’ouvre une librairie dans cinq semaines. Lumière, caisses, vitrine, et la commission de sécurité qui passe.',
      lieu: 'immeuble',
      a: {
        pro: 1,
        us: '« Trente rails de spots, deux caisses, un frigo à limonade. »',
        fut: '« Un coin café, si ça marche. »'
      },
      vis: ['usage', 'futur', 'tab', 'prec', 'prix', 'comp'],
      mat: [
        ['tabl', 1],
        ['ida', 2],
        ['d', 10],
        ['pc', 16],
        ['bo', 20],
        ['c15', 150],
        ['c25', 120],
        ['baes', 3],
        ['rj', 4],
        ['cr', 40],
        ['cons', 10]
      ],
      h: 40,
      etu: [
        {
          q: 'Une boutique reçoit du public. Quel éclairage est obligatoire en plus ?',
          r: ['L’éclairage de sécurité', 'Un éclairage de vitrine', 'Aucun'],
          x: 'En cas de coupure, des blocs autonomes *balisent la sortie*. La commission de sécurité les essaiera.',
          a: ['led', { k: 0.3 }]
        },
        {
          q: 'Trente spots LED sur un seul disjoncteur 10 A. La somme ne fait que 2 A, mais il saute à l’allumage.',
          r: [
            'Le courant d’appel des alimentations : répartir ou choisir une courbe adaptée',
            'Un spot est en court-circuit',
            'Il faut du 6 mm²'
          ],
          x: 'À l’allumage, chaque alimentation charge ses condensateurs : *un appel très bref, très fort*. Trente ensemble, et le magnétique déclenche.',
          a: ['disj', { c: 'B10', s: '1,5 mm²' }]
        },
        {
          q: 'Quelle TVA pour ces travaux ?',
          r: ['20 % : local professionnel', '10 % : le bâtiment est ancien', '5,5 % : ce sont des LED'],
          x: 'Les taux réduits sont pour *les logements*. Une boutique : 20 %, qu’elle récupère.',
          a: [
            'plaque',
            {
              t: 'TAUX DE TVA',
              l: [
                ['Logement de plus de 2 ans', '10 %'],
                ['Local professionnel', '20 %', 1]
              ]
            }
          ]
        }
      ],
      cam: {
        ok: [
          ['Coffret et protections', ''],
          ['Rails et spots LED', ''],
          ['Blocs de sécurité', 'Sans eux, pas d’ouverture au public.'],
          ['Coupure d’urgence', 'Les pompiers doivent pouvoir tout couper.'],
          ['Prises et goulottes', 'Les caisses ne marchent pas sur piles.'],
          ['Contrôleur d’installation', 'Un vérificateur passera derrière toi.'],
          ['VAT, cadenas et étiquette', 'Sans VAT, on ne touche à aucun fil.']
        ].map(z => [z[0], z[1] || 'Il manque l’essentiel.']),
        ko: [
          'Contacteur jour/nuit',
          'Sèche-serviettes',
          'Plaque de cuisson',
          'Prise de terrasse',
          'Fusibles porcelaine'
        ]
      },
      tb: {
        n: 'l’arrivée de la boutique',
        c: 'g',
        L: [
          [
            { k: 'g', a: 60, n: 'Général' },
            { k: 'e', a: 10, n: 'Ancien 1' },
            { k: 'c', a: 20, n: 'Ancien 2' }
          ]
        ]
      },
      cir: 'gtbz',
      at: 'tableau',
      ctl: [boQT.terreP(), boQT.terre('la caisse'), boQT.isol(), boQT.dif()],
      ph: boPh('visite etude devis camion:1 secu sit:1 banc:2 at:2 sit2:1 ctl:1 fin')
    })
  }
};
/** Prix de revient du matériel et prix du marché d'un chantier. */
const boMat = J => J.mat.reduce((a, [k, n]) => a + BO_MAT[k][1] * n, 0);
const boPxM = J => boMat(J) * 1.35 + J.h * 58 + 45;
