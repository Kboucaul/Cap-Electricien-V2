/** Interventions filmées : chantiers d'installation (voir 59m_film_moteur.js) */
const FL_TBI = [
  ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
  ['ID2:A', 'cu:20', 'pl:32', 'll:20']
];

film(({ arr, cli, el, tab, gp, mur, ess, cr, sec }) => ({
  id: 'c_prise',
  g: 'ins',
  n: 1,
  t: 'Ajouter une prise',
  s: 'De la visite à la mesure, une prise de plus dans le salon',
  cl: 'Mme Vasseur',
  h: 'Lundi, 9 h',
  tb: FL_TBI,
  mur: {
    L: 3,
    por: 2.05,
    o: [
      { t: 'prise', x: 0.6, h: 0.3 },
      { t: 'prise', x: 1.6, h: 0.3, n: '30 cm' }
    ],
    ch: [[0.6, 0.3, 1.6, 0.3]]
  },
  p: [
    0,
    arr('Lundi, 9 h. Madame Vasseur veut une prise derrière son nouveau meuble télé.'),
    cli('Vous pouvez la prendre *sur celle d’à côté* ?', 1, { b: ['prise', 'Une de plus ici'] }),
    el('Peut-être. Il faut d’abord compter ce qu’il y a déjà sur ce circuit.', {
      b: ['quest', 'Combien déjà ?']
    }),
    tab(
      'Circuit 20 ampères, en 2,5 millimètres carrés : *12 prises au maximum*. J’en compte sept. Il reste de la place.',
      [],
      { sur: 'pr', pres: 1 }
    ),
    mur(
      'Je trace. L’axe d’une prise doit être *à 5 centimètres du sol au moins*. Ici, je m’aligne sur les autres : 30 centimètres.',
      'trace'
    ),
    1,
    ...sec('C20 prises salon', 0),
    2,
    mur(
      'Saignée droite, puis le trou de la boîte à la scie cloche. Je *vérifie au détecteur* avant de creuser : rien ne passe ici.',
      'saignee'
    ),
    mur(
      'Boîte d’encastrement et gaine : elle entre dans la boîte, et elle tient. *Pas de fil sans gaine* dans un mur.',
      'gaine'
    ),
    mur(
      'Je tire phase, neutre et terre en 2,5 millimètres carrés, la même section que le circuit. Quinze centimètres dépassent.',
      'fils'
    ),
    mur('Je rebouche et je laisse sécher.', 'rebouche'),
    3,
    gp(
      'Dénudage à la longueur gravée au dos de la prise. *Trop long, le cuivre dépasse. Trop court, la borne serre l’isolant.*',
      'denude',
      { a: { t: 'bon', cote: '11 mm', lab: 'la bonne longueur' } }
    ),
    gp('Bleu sur N, vert-jaune sur la terre, phase sur L. Je tire sur chaque fil.', 'borne', {
      a: { lab: 'tirés un par un' }
    }),
    4,
    gp('Avant de remettre le courant, la terre : *0,3 ohm* jusqu’au tableau.', 'borne', {
      a: {},
      me: { t: 'C', a: 'T', v: '0,3', n: 'Terre de la prise vers le tableau', at: 'moins de 2 Ω', ok: true }
    }),
    5,
    gp('Courant remis : *231 volts* entre phase et neutre.', 'prise', {
      a: {},
      me: { t: 'V', a: 'L', b: 'N', v: '231', n: 'Phase et neutre', at: '230 V', ok: true }
    }),
    ess('Derniers contrôles.', 4),
    cr('Je note le nouveau nombre de prises sur le schéma du tableau.')
  ],
  es: [['Terre', '0,3 Ω'], ['Tension', '231 V'], ['Bouton test : il coupe'], ['Prise droite, sans jeu']],
  cr: [
    'Une prise 16 A ajoutée sur le circuit salon.',
    'Terre 0,3 Ω, tension 231 V, différentiel testé.',
    'Schéma du tableau mis à jour : 8 prises.',
    'Il reste 4 prises possibles sur ce circuit.'
  ],
  ret: '2,5 mm² et 20 A : 12 prises au plus. 1,5 mm² et 16 A : 8 prises. On compte avant d’ajouter, et on reprend la même section.'
}));

film(({ arr, el, tab, ban, gp, mur, ess, cr, sec, cli }) => ({
  id: 'c_lampe',
  g: 'ins',
  n: 1,
  t: 'Créer un point lumineux',
  s: 'Un interrupteur, un DCL, et la phase au bon endroit',
  cl: 'M. Gillet',
  h: 'Mardi, 8 h 30',
  lieu: 'chantier',
  tb: FL_TBI,
  m: { cir: 'sa', on: [], lab: { Q: 'C16 éclairage', S: 'Interrupteur', E: 'Chambre' } },
  mur: {
    L: 3,
    por: 0.35,
    o: [
      { t: 'inter', x: 1.45, h: 1.1, n: '1,10 m' },
      { t: 'plaf', x: 2.3, h: 2.5 }
    ],
    ch: [
      [1.45, 1.1, 1.45, 2.5],
      [1.45, 2.47, 2.3, 2.47]
    ]
  },
  p: [
    0,
    arr('Mardi, 8 h 30. Une chambre neuve, des murs nus, et tout à faire.'),
    mur(
      'L’interrupteur se place *près de la porte, côté poignée*, entre 90 centimètres et 1 mètre 30 du sol. Je choisis 1 mètre 10.',
      'trace'
    ),
    tab(
      'Un circuit d’éclairage : 1,5 millimètre carré, 16 ampères au plus, et *8 points lumineux* au maximum. Celui-ci est le cinquième.',
      [],
      { sur: 'ec' }
    ),
    1,
    ...sec('C16 éclairage', 1),
    2,
    mur(
      'Boîte pour l’interrupteur, boîte au plafond, et les gaines entre les deux, sans coude serré.',
      'gaine'
    ),
    mur(
      'Fils tirés. Au plafond : phase commandée, neutre, *et la terre*, même si la lampe de demain n’en a pas besoin.',
      'fils'
    ),
    3,
    ban(
      'Le principe : la phase va *d’abord à l’interrupteur*, puis repart en orange vers la lampe. Neutre et terre y vont directement.',
      '',
      { sans: 1, hl: 'S' }
    ),
    gp('Au plafond, un *socle DCL* : la lampe se branchera comme une prise, sans toucher aux fils.', 'dcl', {
      a: {}
    }),
    4,
    gp('Hors tension : continuité de la terre jusqu’au DCL, *0,4 ohm*.', 'dcl', {
      a: {},
      me: { t: 'C', a: 'T', v: '0,4', n: 'Terre du DCL vers le tableau', at: 'moins de 2 Ω', ok: true }
    }),
    5,
    ban('Sous tension, interrupteur sur arrêt : *2 volts* à la lampe, autant dire rien.', '', {
      acts: ['Q'],
      me: { t: 'V', a: 'E.L', b: 'E.PE', n: 'Phase et terre, éteint', at: 'presque 0 V', ok: true }
    }),
    ban('Interrupteur sur marche : elle s’allume, avec *la tension du réseau* à ses bornes.', '', {
      acts: ['S'],
      me: { t: 'V', a: 'E.L', b: 'E.N', n: 'Phase et neutre, allumé', at: '230 V', ok: true }
    }),
    ess('Une ampoule de chantier sur le DCL, et je passe à la chambre suivante.', 3),
    cr('Le peintre peut venir : les boîtes sont protégées.')
  ],
  es: [['Éteint : phase coupée'], ['Allumé', '228 V'], ['Terre au DCL', '0,4 Ω']],
  cr: [
    'Un point lumineux en plafond, un interrupteur.',
    'Terre 0,4 Ω, phase coupée à l’arrêt.',
    'Socle DCL avec sa fiche et sa douille.',
    'Lampe à brancher sur la fiche DCL.'
  ],
  ret: 'Phase à l’interrupteur, retour à la lampe, neutre et terre en direct. Un DCL à chaque point lumineux, 8 points au plus par circuit.'
}));

film(({ arr, el, ban, gp, mur, ess, cr, sec, cli }) => ({
  id: 'c_vv',
  g: 'ins',
  n: 2,
  t: 'Monter un va-et-vient',
  s: 'Deux navettes, deux communs, quatre essais',
  cl: 'Mme Paris',
  h: 'Mercredi, 8 h',
  lieu: 'chantier',
  m: { cir: 'vv', on: [], lab: { Q: 'C16 éclairage', S1: 'Bas', S2: 'Haut', E: 'Escalier' } },
  mur: {
    L: 3,
    o: [
      { t: 'inter', x: 0.4, h: 1.1, n: '1,10 m' },
      { t: 'inter', x: 2.6, h: 1.1, n: '1,10 m' },
      { t: 'plaf', x: 1.5, h: 2.5 }
    ],
    ch: [
      [0.4, 1.1, 0.4, 2.5],
      [2.6, 1.1, 2.6, 2.5],
      [0.4, 2.47, 2.6, 2.47]
    ]
  },
  p: [
    0,
    arr('Mercredi, 8 h. Un escalier : on allume en bas, on éteint en haut.'),
    mur(
      'Un bouton à chaque bout. Un escalier doit s’allumer *de chaque niveau* : ce n’est pas du confort, c’est pour ne pas tomber.',
      'trace'
    ),
    el(
      'Je compte mes fils avant de choisir la gaine. Entre les deux boutons : *deux navettes*. Plus ce qui va à la lampe.',
      { b: ['outil', 'Compter les fils'] }
    ),
    1,
    ...sec('C16 éclairage', 2),
    2,
    mur(
      'Gaines posées. Les fils ne doivent remplir *qu’un tiers* de la gaine : sinon ils ne passent pas, et ils chauffent.',
      'gaine'
    ),
    mur('Fils tirés. Je les repère *tout de suite* : phase, navette 1, navette 2, retour.', 'fils'),
    3,
    gp('Bouton du bas : la *phase au commun*, marqué L. Les deux navettes sur 1 et 2.', 'bornier', {
      a: {
        t: 'Va-et-vient du bas',
        f: [
          ['1', 'R'],
          ['2', 'R'],
          ['L', 'L']
        ]
      }
    }),
    gp(
      'Bouton du haut : les navettes sur 1 et 2, dans l’ordre qu’on veut, et le *retour de lampe au commun*.',
      'bornier',
      {
        a: {
          t: 'Va-et-vient du haut',
          f: [
            ['1', 'R'],
            ['2', 'R'],
            ['L', '#f57c00']
          ]
        }
      }
    ),
    4,
    ban(
      'Je suis la phase du doigt : elle entre au commun du bas, prend une navette, ressort au commun du haut, *et va à la lampe*.',
      '',
      { sans: 1 }
    ),
    5,
    ban(
      'Sous tension, je fais les quatre combinaisons. *Chaque* bouton change *toujours* l’état de la lampe.',
      '',
      { acts: ['Q', 'S1', 'S2', 'S1', 'S2'] }
    ),
    ess('Quatre essais, jamais trois.', 3),
    cr('Je note la couleur des navettes sur le plan.')
  ],
  es: [['Quatre combinaisons'], ['Lampe éteinte : phase coupée'], ['Terre au DCL', '0,4 Ω']],
  cr: [
    'Va-et-vient d’escalier, deux commandes.',
    'Quatre combinaisons, terre 0,4 Ω.',
    'Plan avec le repérage des fils.',
    'Rien à prévoir.'
  ],
  ret: 'Phase au commun du premier, retour de lampe au commun du second, deux navettes entre les deux. Et on essaie les quatre positions.'
}));

film(({ arr, el, tab, ban, gp, mur, ess, cr, sec, cli }) => ({
  id: 'c_circuit',
  g: 'ins',
  n: 2,
  t: 'Un circuit de prises neuf',
  s: 'Du tableau à la dernière prise, en repiquage',
  cl: 'M. Charles',
  h: 'Jeudi, 8 h 15',
  lieu: 'chantier',
  tb: FL_TBI,
  m: { cir: 'repiq', on: [], lab: { Q: 'C20 bureau', P1: 'Prise 1', P2: 'Prise 2', P3: 'Prise 3' } },
  mur: {
    L: 3,
    o: [
      { t: 'prise', x: 0.5, h: 0.3 },
      { t: 'prise', x: 1.5, h: 0.3, n: '30 cm' },
      { t: 'prise', x: 2.5, h: 0.3 }
    ],
    ch: [
      [0.5, 0.3, 2.5, 0.3],
      [0.5, 0.3, 0.5, 2.5]
    ]
  },
  p: [
    0,
    arr('Jeudi, 8 h 15. Un garage devient un bureau : il lui faut son circuit.'),
    el(
      'Trois postes de travail, une imprimante. Je prévois *2,5 millimètres carrés et 20 ampères* : jusqu’à 12 prises.',
      { b: ['prise', '2,5 mm² et 20 A'] }
    ),
    mur(
      'Implantation au cordeau et au laser. Une descente depuis le plafond, puis une ligne droite.',
      'trace'
    ),
    1,
    ...sec('Général', 0),
    2,
    mur('Boîtes alignées, gaines clipsées. Je laisse un *tire-fil* dans chacune.', 'gaine'),
    mur(
      'Trois conducteurs, d’un seul tenant entre deux boîtes : *jamais de raccord dans une gaine*.',
      'fils'
    ),
    3,
    ban(
      'Le repiquage : la première prise nourrit la deuxième, qui nourrit la troisième. *Chaque borne reçoit deux fils*, un qui arrive, un qui repart.',
      '',
      { sans: 1, hl: 'P1 P2 P3' }
    ),
    gp(
      'Au tableau, phase et neutre sous le *même* disjoncteur, terre sur la barrette. Une étiquette, tout de suite.',
      'disj',
      { a: { c: 'C20', s: '2,5 mm²', lab: 'Prises bureau' } }
    ),
    4,
    gp('Isolement, rien de branché : *plus de 500 mégohms* entre les conducteurs et la terre.', 'cable', {
      a: { t: 'bon' },
      me: {
        t: 'M',
        a: 'L',
        b: 'T',
        v: '> 500',
        n: 'Conducteurs vers la terre',
        at: 'plus de 0,5 MΩ',
        ok: true
      }
    }),
    gp(
      'Terre mesurée à la prise *la plus éloignée* : 0,6 ohm. Si la dernière est bonne, le chemin est bon.',
      'borne',
      {
        a: {},
        me: { t: 'C', a: 'T', v: '0,6', n: 'Terre de la dernière prise', at: 'moins de 2 Ω', ok: true }
      }
    ),
    5,
    ban('Sous tension, je mesure à la dernière prise.', 'P2 P3', {
      acts: ['Q'],
      me: { t: 'V', a: 'P3.L', b: 'P3.N', n: 'Dernière prise', at: '230 V', ok: true }
    }),
    ess('Le différentiel se teste *depuis une prise*, pas seulement au bouton.', 4),
    cr('Le schéma du tableau est complété.')
  ],
  es: [
    ['Isolement', '> 500 MΩ'],
    ['Terre, dernière prise', '0,6 Ω'],
    ['Différentiel à 30 mA', '26 ms'],
    ['Polarité de chaque prise']
  ],
  cr: [
    'Circuit de 3 prises, 2,5 mm², C20.',
    'Isolement, terre et différentiel mesurés.',
    'Schéma et étiquettes à jour.',
    'Neuf prises encore possibles.'
  ],
  ret: 'Un circuit neuf se contrôle dans l’ordre : continuité de la terre, isolement, puis tension. On mesure toujours au point le plus éloigné.'
}));

film(({ arr, cli, el, tab, gp, ess, cr, sec }) => ({
  id: 'c_rangee',
  g: 'ins',
  n: 3,
  t: 'Une rangée de plus au tableau',
  s: 'Différentiel, disjoncteurs, peigne et repérage',
  cl: 'Mme Bertrand',
  h: 'Vendredi, 9 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'fo:20', 'pl:32', 'lv:20', 'll:20']
  ],
  tb0: ['gen-', 'ID2-', 'fo-', 'pl-', 'lv-', 'll-'],
  p: [
    0,
    arr('Vendredi, 9 h. Une cuisine neuve arrive : four, plaque, lave-vaisselle, lave-linge.'),
    el(
      'Quatre gros appareils, donc *quatre circuits spécialisés*. Et la plaque avec le lave-linge veulent un différentiel *type A*.',
      { b: ['outil', '4 circuits, type A'] }
    ),
    gp(
      'Le calibre du différentiel : les calibres de cuisson et de prises comptent *pour moitié*. 32, 20, 20 et 20 font 92, la moitié 46. Un *63 ampères* est tranquille.',
      'plaque',
      {
        a: {
          t: 'CUISINE',
          l: [
            ['Plaque', '32 A'],
            ['Four', '20 A'],
            ['Lave-vaisselle', '20 A'],
            ['Lave-linge', '20 A'],
            ['Différentiel', '63 A type A', 1]
          ]
        }
      }
    ),
    1,
    ...sec('Général', 1),
    el(
      'L’arrivée du général reste *sous tension*, même général coupé. Écran, gants, et un cache isolant dessus.',
      { b: ['eclair', 'L’amont reste vivant'] }
    ),
    2,
    tab(
      'Je clipse sur le rail : *le différentiel à gauche*, puis ses disjoncteurs. 32 ampères pour la plaque, 20 pour les autres.',
      [],
      { sur: 'ID2' }
    ),
    3,
    gp(
      'Le *peigne* relie le différentiel aux disjoncteurs, par le haut : phase et neutre en même temps, coupé à la bonne longueur, bouts protégés.',
      'disj',
      { a: { c: 'C20', s: '2,5 mm²', lab: 'peigne par le haut' } }
    ),
    gp(
      'Les départs par le bas. Chaque vert-jaune sur *sa* vis de la barrette, serré au couple indiqué.',
      'barre',
      { a: { lab: 'une vis par conducteur' } }
    ),
    4,
    tab('Hors tension, isolement de chaque départ. *Tous au-dessus de 200 mégohms.*', [], { rg: 1 }),
    5,
    tab('Remise sous tension dans l’ordre : général, différentiel, puis *un disjoncteur à la fois*.', [
      'gen+',
      'ID2+',
      'fo+',
      'pl+',
      'lv+',
      'll+'
    ]),
    tab('Bouton test : la rangée du bas tombe, *celle du haut reste*. C’est ce que je voulais voir.', [
      'ID2!',
      'ID2+'
    ]),
    ess('Je laisse de la place : *20 % de réserve* dans le coffret.', 4),
    cr('Schéma et repérage collés dans la porte.')
  ],
  es: [
    ['Isolement des 4 départs', '> 200 MΩ'],
    ['Test 30 mA', '21 ms'],
    ['Serrage au couple'],
    ['Étiquettes lisibles']
  ],
  cr: [
    'Rangée cuisine : ID 63 A type A, 4 circuits.',
    'Isolement, différentiel, serrages.',
    'Schéma et repérage dans la porte.',
    'Resserrer les bornes dans un an.'
  ],
  ret: 'Différentiel d’abord, disjoncteurs ensuite, peigne en haut, départs en bas. Plaque et lave-linge sous un type A. Et 8 circuits au plus par différentiel.'
}));

film(({ arr, el, tab, ban, gp, ess, cr, sec, cli }) => ({
  id: 'c_ballon',
  g: 'ins',
  n: 2,
  t: 'Brancher un chauffe-eau',
  s: 'Un circuit de puissance, un circuit de commande',
  cl: 'M. Royer',
  h: 'Lundi, 13 h 30',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ce:20', 'cj'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: {
    cir: 'ce',
    on: [],
    lab: { Q: 'C20 ballon', Q2: 'C2 commande', T: 'Compteur', K: 'Contacteur', CE: 'Ballon' }
  },
  p: [
    0,
    arr('Lundi, 13 h 30. Le plombier a posé un ballon de 200 litres. À moi de jouer.'),
    gp(
      'La plaque : *2 200 watts*. Divisés par 230, 9,6 ampères. Circuit dédié en 2,5 millimètres carrés, 20 ampères.',
      'plaque',
      {
        a: {
          t: 'CHAUFFE-EAU 200 L',
          l: [
            ['Tension', '230 V ~'],
            ['Puissance', '2 200 W', 1],
            ['Protection', 'IP24']
          ],
          lab: '2 200 ÷ 230 = 9,6 A'
        }
      }
    ),
    1,
    ...sec('Général', 2),
    2,
    tab(
      'Au tableau : un disjoncteur 20 ampères et un *contacteur jour/nuit* à côté. Il fermera le circuit pendant les heures creuses.',
      [],
      { sur: 'cj' }
    ),
    3,
    ban('La puissance, en gros fil : disjoncteur, *contacts du contacteur*, ballon.', '', {
      sans: 1,
      hl: 'Q K CE'
    }),
    ban(
      'La commande, en 1,5 : un disjoncteur de *2 ampères*, le contact du compteur, la bobine A1 et A2.',
      '',
      { sans: 1, hl: 'Q2 T K' }
    ),
    gp(
      'Au ballon, une *sortie de câble* fixée au mur, et une gaine souple. Phase, neutre, terre sur le bornier.',
      'ceau',
      { a: {} }
    ),
    4,
    gp(
      'Résistance : *24 ohms*, conforme à la plaque. Isolement vers la cuve : plus de 100 mégohms.',
      'ceau',
      {
        a: {},
        me: { t: 'R', a: 'R1', b: 'R2', v: '24', n: 'Résistance du ballon', at: '24 Ω environ', ok: true }
      }
    ),
    el(
      'Le ballon est *plein* ? J’ouvre un robinet d’eau chaude : l’eau coule sans air. Alors oui, je peux mettre le courant.',
      { b: ['eau', 'Plein, sans air'] }
    ),
    5,
    ban('Heures creuses simulées : le contacteur colle, le ballon chauffe.', 'K CE T', {
      acts: ['Q', 'Q2', 'T'],
      me: { t: 'A', a: 'K.2~CE.L', v: '9,5', n: 'Courant du ballon', at: '9,6 A environ', ok: true }
    }),
    ess('Contacteur sur AUTO avant de partir.', 4),
    cr('Je montre la marche forcée à monsieur Royer, et comment en sortir.')
  ],
  es: [['Courant en chauffe'], ['Terre du ballon', '0,3 Ω'], ['Positions 0, AUTO, I'], ['Remis sur AUTO']],
  cr: [
    'Circuit chauffe-eau 2,5 mm², C20, contacteur.',
    'Résistance, isolement, terre, commande.',
    'Mode d’emploi du contacteur au tableau.',
    'Groupe de sécurité : une fois par mois.'
  ],
  ret: 'Puissance et commande sont deux circuits séparés, avec chacun son disjoncteur : 20 A et 2 A. Et jamais de courant avant l’eau.'
}));

film(({ arr, el, tab, gp, mur, ess, cr, sec, cli }) => ({
  id: 'c_plaque',
  g: 'ins',
  n: 2,
  t: 'Alimenter une plaque de cuisson',
  s: '32 ampères, 6 mm², et une sortie de câble',
  cl: 'Mme Klein',
  h: 'Mardi, 9 h',
  lieu: 'chantier',
  tb: FL_TBI,
  mur: {
    L: 3,
    dec: 'cuisine',
    o: [
      { t: 'prise', x: 0.6, h: 1.1 },
      { t: 'prise', x: 1.5, h: 0.3 },
      { t: 'prise', x: 2.4, h: 1.1 }
    ],
    ch: [[1.5, 0.3, 1.5, 2.5]]
  },
  p: [
    0,
    arr('Mardi, 9 h. Cuisine à nu : c’est le moment, avant les meubles.'),
    mur(
      'La sortie de câble se place *derrière le meuble de la plaque*, accessible. Les prises du plan de travail, elles, à 8 centimètres au moins au-dessus, *jamais au-dessus des feux*.',
      'trace',
      { cote: false }
    ),
    gp(
      '7 200 watts, 31 ampères. Il faut du *6 millimètres carrés* et un disjoncteur 32. Aucune prise ordinaire n’accepte ça.',
      'plaque',
      {
        a: {
          t: 'TABLE INDUCTION',
          l: [
            ['Tension', '230 V ~'],
            ['Puissance', '7 200 W', 1]
          ],
          lab: '6 mm² et 32 A'
        }
      }
    ),
    1,
    ...sec('Général', 0),
    2,
    mur(
      'Une gaine de 25, large : trois fils de 6 millimètres carrés, ça tient de la place et ça *se tire droit*.',
      'gaine',
      { cote: false }
    ),
    mur('Phase, neutre, terre. Une seule longueur du tableau à la sortie, *sans aucun raccord*.', 'fils', {
      cote: false
    }),
    3,
    gp(
      'Sortie de câble 32 ampères : bornes propres, serrées *au tournevis dynamométrique*, câble bridé pour qu’il ne s’arrache pas.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble 32 A',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ],
          lab: 'serré au couple'
        }
      }
    ),
    tab(
      'Au tableau, 32 ampères sous un différentiel *type A* : l’électronique d’une plaque peut aveugler un type AC.',
      [],
      { sur: 'pl' }
    ),
    4,
    gp('Isolement avant de brancher la plaque : *plus de 500 mégohms*.', 'bornier', {
      a: {
        t: 'Sortie de câble 32 A',
        f: [
          ['L', 'L'],
          ['N', 'N'],
          ['PE', 'T']
        ]
      },
      me: { t: 'M', a: 'L', b: 'PE', v: '> 500', n: 'Phase vers la terre', at: 'plus de 0,5 MΩ', ok: true }
    }),
    5,
    gp(
      'Les quatre feux à fond : *30,8 ampères*. Après dix minutes, les bornes sont à peine tièdes.',
      'bornier',
      {
        a: {
          t: 'Sortie de câble 32 A',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T']
          ]
        },
        me: { t: 'A', a: 'L', v: '30,8', n: 'Quatre feux à fond', at: '32 A au plus', ok: true }
      }
    ),
    ess('Dernier tour.', 3),
    cr('Je note « 6 mm² » sur le schéma, à côté du 32 ampères.')
  ],
  es: [
    ['Isolement', '> 500 MΩ'],
    ['Terre', '0,2 Ω'],
    ['Courant à fond', '30,8 A']
  ],
  cr: [
    'Circuit cuisson 6 mm², C32, sortie de câble.',
    'Isolement, terre, essai à pleine puissance.',
    'Schéma complété.',
    'Pas de prise au-dessus des feux.'
  ],
  ret: 'Cuisson : 32 A, 6 mm², trois conducteurs, sortie de câble 32 A, différentiel type A. Et un seul appareil dessus.'
}));

film(({ arr, el, gp, ess, cr, sec, cli }) => ({
  id: 'c_les',
  g: 'ins',
  n: 3,
  t: 'La liaison invisible de la salle de bains',
  s: 'Équipotentielle supplémentaire : relier tout ce qui est métallique',
  cl: 'M. Dumas',
  h: 'Mercredi, 10 h',
  lieu: 'chantier',
  p: [
    0,
    arr('Mercredi, 10 h. Une salle de bains à refaire, et un travail que personne ne verra jamais.'),
    cli('Tout ce câble vert-jaune, pour *des tuyaux* ?', 0, { b: ['quest', 'Des tuyaux ?'] }),
    el(
      'Un corps mouillé résiste très mal au courant. Ici, *tout ce qui est métallique doit rester au même potentiel*.',
      { b: ['eau', 'Mouillé = fragile'] }
    ),
    gp(
      'Je fais la liste : tuyaux métalliques d’eau, vidange métallique, huisserie de porte en acier, corps du sèche-serviettes.',
      'plaque',
      {
        a: {
          t: 'À RELIER',
          l: [
            ['Tuyaux en cuivre', 'oui', 1],
            ['Huisserie acier', 'oui', 1],
            ['Sèche-serviettes', 'oui', 1],
            ['Tuyaux en PER', 'non'],
            ['Robinet seul', 'non']
          ]
        }
      }
    ),
    1,
    ...sec('Général', 1),
    2,
    gp(
      'Colliers sur les tuyaux, *au métal nu* : je gratte la peinture. Un collier sur de la peinture ne relie rien.',
      'terre',
      { a: { lab: 'contact métal sur métal' } }
    ),
    3,
    gp(
      'Conducteur vert-jaune en *2,5 millimètres carrés sous gaine*, ou 4 s’il est apparent. Tout revient à une petite barrette.',
      'barre',
      { a: { lab: 'barrette de la salle de bains' } }
    ),
    el(
      'Et cette barrette rejoint *la terre des prises et de l’éclairage* de la pièce. C’est elle, la supplémentaire.',
      { b: ['outil', 'Reliée à la terre'] }
    ),
    4,
    gp('Entre le tuyau d’eau et l’huisserie : *0,1 ohm*. Électriquement, c’est le même objet.', 'barre', {
      a: {},
      me: { t: 'C', a: 'a', b: 'b', v: '0,1', n: 'Tuyau vers huisserie', at: 'presque 0 Ω', ok: true }
    }),
    gp('Chaque élément l’un après l’autre, sans en sauter. Le sèche-serviettes : 0,1 aussi.', 'barre', {
      a: {},
      me: {
        t: 'C',
        a: 'a',
        b: 'b',
        v: '0,1',
        n: 'Sèche-serviettes vers barrette',
        at: 'presque 0 Ω',
        ok: true
      }
    }),
    5,
    ess('Je photographie avant la fermeture des cloisons.', 4),
    cr('Je laisse les photos : la prochaine personne saura que c’est fait.')
  ],
  es: [
    ['Tuyaux d’eau', '0,1 Ω'],
    ['Huisserie', '0,1 Ω'],
    ['Sèche-serviettes', '0,1 Ω'],
    ['Photos avant fermeture']
  ],
  cr: [
    'Liaison équipotentielle supplémentaire posée.',
    'Continuité de chaque élément : 0,1 Ω.',
    'Photos et schéma.',
    'La refaire si un tuyau est remplacé.'
  ],
  ret: 'Dans une salle de bains, on relie entre eux tous les éléments métalliques et la terre : 2,5 mm² sous gaine, 4 mm² sinon. On gratte, on serre, on mesure.'
}));

film(({ arr, cli, el, tab, gp, mur, ess, cr, sec }) => ({
  id: 'c_dehors',
  g: 'ins',
  n: 2,
  t: 'Une prise sur la terrasse',
  s: 'Eau, soleil et chocs : du matériel fait pour',
  cl: 'Mme Joly',
  h: 'Jeudi, 14 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'ex:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  mur: { L: 3, por: 0.3, o: [{ t: 'prise', x: 1.9, h: 1, n: '1 m' }], ch: [[1.9, 1, 1.9, 2.5]] },
  p: [
    0,
    arr('Jeudi, 14 h. Barbecue électrique et guirlandes : madame Joly veut une prise dehors.'),
    cli('Vous ne pouvez pas percer et prendre celle du salon, juste derrière ?', 0, {
      b: ['prise', 'Celle du salon ?']
    }),
    el('Je préfère *un circuit à part*. S’il prend l’eau un jour, vous ne perdrez que lui, pas le salon.', {
      b: ['non', 'Circuit séparé']
    }),
    mur('À un mètre du sol, sous l’avancée du toit : loin des éclaboussures et des ballons.', 'trace'),
    1,
    ...sec('Général', 2),
    2,
    mur('La gaine descend *à l’intérieur* du mur. Dehors, seule la prise dépasse.', 'gaine'),
    mur('Le trou du mur est légèrement *en pente vers l’extérieur* : l’eau ne remonte pas.', 'fils'),
    3,
    gp(
      'Matériel *IP44 au minimum*, IP55 en pleine pluie. Le câble entre *par le bas*, presse-étoupe serré, joint bien à plat.',
      'boite',
      { a: { lab: 'entrée par le bas' } }
    ),
    tab(
      'Au tableau : 16 ampères, sous différentiel *30 milliampères*. Et un interrupteur à voyant dedans, pour couper la prise en votre absence.',
      [],
      { sur: 'ex' }
    ),
    4,
    gp('Isolement : *400 mégohms*. Je note la valeur : dans cinq ans, on pourra comparer.', 'cable', {
      a: { t: 'bon' },
      me: { t: 'M', a: 'L', b: 'T', v: '400', n: 'Conducteurs vers la terre', at: 'plus de 0,5 MΩ', ok: true }
    }),
    5,
    gp('Différentiel essayé *depuis cette prise* : 25 millisecondes.', 'prise', {
      a: {},
      me: { t: 'D', a: 'L', v: '25', n: 'Fuite de 30 mA', at: '300 ms au plus', ok: true }
    }),
    ess('Volet fermé, je passe le jet d’eau.', 3),
    cr('Je lui conseille une rallonge prévue pour l’extérieur, pas celle du salon.')
  ],
  es: [['Isolement', '400 MΩ'], ['Différentiel', '25 ms'], ['Volet étanche, jet d’eau']],
  cr: [
    'Prise extérieure IP55 sur circuit dédié.',
    'Isolement 400 MΩ, différentiel 25 ms.',
    'Coupure depuis l’intérieur.',
    'Rallonge extérieure H07RN-F.'
  ],
  ret: 'Dehors : circuit séparé, 30 mA, IP44 au moins, câble par le bas. Et on essaie le différentiel depuis la prise elle-même.'
}));

film(({ arr, el, tab, ban, gp, ess, cr, sec, cli }) => ({
  id: 'c_vmc',
  g: 'ins',
  n: 2,
  t: 'Poser une VMC',
  s: 'Deux vitesses, un petit disjoncteur, jamais d’arrêt',
  cl: 'M. Baron',
  h: 'Vendredi, 8 h',
  lieu: 'chantier',
  tb: [
    ['ID1:AC', 'ec:16', 'vm:2', 'pr:20:Prises salon'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20']
  ],
  m: { cir: 'vmc', on: [], lab: { Q: 'VMC', C: 'PV / GV', V: 'Caisson' } },
  p: [
    0,
    arr('Vendredi, 8 h. Une maison bien isolée a besoin de respirer.'),
    el(
      'L’air entre par les chambres et le séjour, il sort par la cuisine, la salle de bains et les toilettes. *Toujours dans ce sens*.',
      { b: ['mot', 'Du propre vers l’humide'] }
    ),
    tab(
      'Son circuit à elle : 1,5 millimètre carré et *2 ampères*. Un si petit moteur mérite une protection à sa taille.',
      [],
      { sur: 'vm', pres: 1 }
    ),
    1,
    ...sec('Général', 0),
    2,
    el(
      'Caisson *suspendu*, pas posé sur les solives : sinon toute la maison l’entend. Gaines tendues, sans creux où l’eau s’arrêterait.',
      { b: ['son', 'Suspendu'] }
    ),
    3,
    ban(
      'La commande en cuisine choisit *entre deux enroulements*, jamais les deux ensemble, et n’a *pas de position arrêt*.',
      '',
      { sans: 1, hl: 'C' }
    ),
    gp('Au caisson : neutre commun, petite vitesse, grande vitesse, terre.', 'bornier', {
      a: {
        t: 'Caisson VMC',
        f: [
          ['N', 'N'],
          ['PV', '#1b2136'],
          ['GV', 'L'],
          ['PE', 'T']
        ]
      }
    }),
    4,
    ban(
      'Hors tension, l’enroulement de petite vitesse : environ *mille ohms*. L’autre en a moins, il est plus puissant.',
      'C V',
      {
        sans: 1,
        acts: ['C'],
        me: { t: 'R', a: 'V.V1', b: 'V.N', n: 'Enroulement petite vitesse', at: '≈ 1 kΩ', ok: true }
      }
    ),
    5,
    ban('En route, petite vitesse. Elle tournera ainsi *jour et nuit*.', 'C V', {
      acts: ['Q'],
      me: { t: 'V', a: 'V.V1', b: 'V.N', n: 'Moteur, petite vitesse', at: '230 V', ok: true }
    }),
    ban('Grande vitesse pour la cuisson : l’autre enroulement prend le relais.', 'C V', {
      acts: ['C'],
      me: { t: 'V', a: 'V.V2', b: 'V.N', n: 'Moteur, grande vitesse', at: '230 V', ok: true }
    }),
    ess('Une feuille de papier devant chaque bouche.', 3),
    cr('Les portes sont détalonnées d’un centimètre : sans ça, l’air ne circule pas.')
  ],
  es: [['Aspiration à chaque bouche'], ['Petite et grande vitesse'], ['Pas de vibration']],
  cr: [
    'VMC simple flux, circuit dédié 2 A.',
    'Deux vitesses, aspiration à chaque bouche.',
    'Notice et commande expliquées.',
    'Bouches à nettoyer tous les trois mois.'
  ],
  ret: 'Une VMC ne s’arrête jamais : circuit dédié, 2 A, 1,5 mm², et une commande à deux vitesses sans arrêt.'
}));

film(({ arr, cli, el, tab, gp, ess, cr, sec }) => ({
  id: 'c_borne',
  g: 'ins',
  n: 4,
  t: 'Installer une borne de recharge',
  s: '32 ampères pendant des heures : rien ne se fait à moitié',
  cl: 'Mme Dupont',
  h: 'Lundi, 8 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20'],
    ['ID3:F', 've:40']
  ],
  p: [
    0,
    arr('Lundi, 8 h. Une borne de 7,4 kilowatts dans le garage de madame Dupont.'),
    cli('Mon beau-frère dit qu’une prise renforcée suffit.', 0, { b: ['quest', 'Une prise ?'] }),
    el(
      'Pour 10 kilomètres par heure de charge, oui. Pour 40, non. Et au-dessus de 3,7 kilowatts, il faut un électricien *qualifié IRVE*.',
      { b: ['voit', 'Qualifié IRVE'] }
    ),
    gp(
      'Le contrat est de 9 kVA. Borne et chauffage ensemble : ça ne passe pas. Je prévois donc *le délestage* dès le départ.',
      'jauge',
      { a: { min: 0, max: 16, v: 12.5, t: 'Sans délestage', n: '12,5 kW', li: [[9, 'contrat 9 kVA']] } }
    ),
    1,
    ...sec('Général', 1),
    2,
    gp(
      'Quinze mètres jusqu’au garage, 32 ampères *pendant des heures* : je tire du 10 millimètres carrés. Moins de chute, moins de chaleur.',
      'disj',
      { a: { c: 'C40', s: '10 mm²', gros: 20, lab: '32 A en continu' } }
    ),
    tab(
      'Un circuit *rien que pour elle* : disjoncteur 40 ampères, et un différentiel 30 milliampères du type demandé par la notice de la borne.',
      [],
      { sur: 'ID3' }
    ),
    3,
    gp(
      'À la borne : phase, neutre, terre, et la petite ligne de *délestage* qui vient du tableau.',
      'bornier',
      {
        a: {
          t: 'Bornier de la borne',
          f: [
            ['L', 'L'],
            ['N', 'N'],
            ['PE', 'T'],
            ['DEL', '#7a3fb0']
          ]
        }
      }
    ),
    4,
    gp('La terre d’abord : *28 ohms* à la barrette. La voiture la vérifiera à chaque charge.', 'terre', {
      a: { ouv: 1 },
      me: { t: 'T', a: 'a', v: '28', n: 'Prise de terre, barrette ouverte', at: '100 Ω au plus', ok: true }
    }),
    gp('Différentiel : *20 millisecondes* à 30 milliampères.', 'prise', {
      a: {},
      me: { t: 'D', a: 'L', v: '20', n: 'Fuite de 30 mA', at: '300 ms au plus', ok: true }
    }),
    5,
    gp('Un simulateur de véhicule, puis la vraie voiture. Voyant vert, *32 ampères*.', 'borneve', {
      a: { t: 'en charge', ok: 1 }
    }),
    gp('J’allume le four et la plaque : la borne baisse d’elle-même. Total *8,7*.', 'jauge', {
      a: { min: 0, max: 16, v: 8.7, t: 'Avec délestage', n: '8,7 kW', li: [[9, 'contrat 9 kVA']], ok: 1 }
    }),
    ess('Une heure de charge, puis je touche chaque borne.', 4),
    cr('Je remets l’attestation : elle sert pour les aides et pour l’assurance.')
  ],
  es: [
    ['Prise de terre', '28 Ω'],
    ['Différentiel', '20 ms'],
    ['Courant de charge', '32 A'],
    ['Délestage essayé']
  ],
  cr: [
    'Borne 7,4 kW, 10 mm², C40, différentiel dédié.',
    'Terre, différentiel, charge réelle, délestage.',
    'Attestation et notice.',
    'Charger en heures creuses.'
  ],
  ret: 'Une borne : son circuit, son disjoncteur, son différentiel, une bonne terre. Section large, car le courant dure des heures. Et le délestage plutôt qu’un plus gros contrat.'
}));

film(({ arr, el, gp, mur, ess, cr, cli }) => ({
  id: 'c_reseau',
  g: 'ins',
  n: 2,
  t: 'Câbler une prise réseau',
  s: 'Du coffret de communication au bureau',
  cl: 'M. Meyer',
  h: 'Mardi, 13 h 30',
  lieu: 'chantier',
  mur: {
    L: 3,
    o: [
      { t: 'tab', x: 0.4, h: 1.5 },
      { t: 'rj', x: 2.3, h: 0.3, n: '30 cm' },
      { t: 'prise', x: 2.62, h: 0.3 }
    ],
    ch: [
      [0.4, 1.5, 0.4, 2.47],
      [0.4, 2.47, 2.3, 2.47],
      [2.3, 2.47, 2.3, 0.3]
    ]
  },
  p: [
    0,
    arr('Mardi, 13 h 30. Une maison neuve : chaque chambre aura sa prise réseau.'),
    mur(
      'Tout part *en étoile* du coffret de communication : un câble par prise, jamais deux prises sur le même câble.',
      'trace'
    ),
    el('Câble de grade 2 TV ou 3 TV, une gaine rien que pour lui. *Pas dans la gaine du 230 volts.*', {
      b: ['net', 'Sa propre gaine']
    }),
    2,
    mur(
      'Je tire sans forcer et sans pli : un câble réseau écrasé a l’air intact, et il ralentit pour toujours.',
      'fils'
    ),
    1,
    el(
      'Aucune tension dangereuse ici. Mais le *230 volts est à côté* : prise voisine coupée et vérifiée avant de travailler dans la boîte.',
      { b: ['coup', 'Le voisin en 230 V'] }
    ),
    3,
    gp(
      'Quatre paires, huit fils, dans l’ordre *T568B* : blanc-orange, orange, blanc-vert, bleu, blanc-bleu, vert, blanc-marron, marron.',
      'rj',
      { a: { lab: 'T568B' } }
    ),
    gp(
      'Je détorsade *le moins possible*, un centimètre environ. Ce sont les torsades qui protègent des parasites. Et l’écran se relie au connecteur.',
      'rj',
      { a: { lab: 'torsades gardées' } }
    ),
    4,
    gp('Testeur aux deux bouts : *8 sur 8*, dans l’ordre, écran compris.', 'rj', {
      a: {},
      me: { t: 'RJ', a: 'p', v: '8 / 8', n: 'Du coffret à la chambre', at: '8 fils sur 8', ok: true }
    }),
    mur('Prise posée, à côté de la prise de courant. L’ordinateur aura tout au même endroit.', 'pose'),
    5,
    cli('*940 mégas* ! Dans la chambre du fond !', 1, { b: ['net', '940 !'] }),
    ess('Chaque prise est testée et *étiquetée*, au mur et au coffret.', 3),
    cr('Le plan de repérage reste dans le coffret.')
  ],
  es: [['Huit fils, dans l’ordre'], ['Écran relié'], ['Débit mesuré', '940 Mb/s']],
  cr: [
    'Prise RJ45 grade 2 TV, câblage en étoile.',
    'Test des 8 fils et de l’écran, débit.',
    'Plan de repérage dans le coffret.',
    'La même norme T568B partout.'
  ],
  ret: 'En étoile depuis le coffret, une gaine à part, T568B aux deux bouts, torsades gardées jusqu’au contact. Et un test de chaque câble.'
}));

film(({ arr, el, ban, gp, ess, cr, sec, cli }) => ({
  id: 'c_moteur',
  g: 'ins',
  n: 4,
  t: 'Mettre en route un moteur',
  s: 'Puissance, commande, réglages, premier démarrage',
  cl: 'Mme Bailly',
  h: 'Mercredi, 7 h 30',
  lieu: 'atelier',
  m: {
    cir: 'dd3c',
    on: [],
    lab: {
      A: 'Réseau',
      Q: 'Sectionneur',
      S1: 'Arrêt',
      S2: 'Marche',
      K: 'Contacteur',
      F: 'Thermique',
      M: 'Moteur'
    }
  },
  p: [
    0,
    arr('Mercredi, 7 h 30. Un moteur neuf, une armoire vide, et une journée devant moi.'),
    gp(
      'Tout part de la plaque : *230/400 volts*, 3,5 ampères en 400. J’en déduis le couplage, le fusible, le contacteur et le réglage.',
      'plaque',
      {
        a: {
          t: 'MOTEUR 3~',
          l: [
            ['Tension', '230/400 V', 1],
            ['Courant', '6,1 / 3,5 A', 1],
            ['Puissance', '1,5 kW'],
            ['Vitesse', '1 420 tr/min']
          ]
        }
      }
    ),
    1,
    ...sec('Alimentation atelier', 0),
    2,
    gp('Réseau de 400, enroulements de 230 : *étoile*. Deux barrettes à l’horizontale.', 'moteur', {
      a: { c: 'Y', lab: 'étoile' }
    }),
    gp(
      'Fusibles *aM*, pour moteur : ils supportent le démarrage et coupent les courts-circuits. La surcharge, c’est le relais thermique.',
      'fus',
      { a: { c: '6 A aM' } }
    ),
    3,
    ban('La puissance descend en trois couleurs : sectionneur, contacteur, thermique, moteur.', 'Q K F M', {
      sans: 1
    }),
    ban(
      'La commande : thermique, *arrêt, marche*, bobine. Et le contact 13-14 en parallèle du bouton Marche, pour la mémoire.',
      'S1 S2 K F',
      { sans: 1, hl: 'S1 S2' }
    ),
    gp('Relais thermique réglé *sur la plaque* : 3,5 ampères.', 'therm', {
      a: { r: '3,5', an: 8, lab: 'courant de la plaque' }
    }),
    4,
    gp('Avant le premier démarrage, isolement du moteur : *plus de 200 mégohms*.', 'moteur', {
      a: { c: 'Y' },
      me: {
        t: 'M',
        a: 'U',
        b: 'T',
        v: '> 200',
        n: 'Bobinage vers la carcasse',
        at: 'plus de 0,5 MΩ',
        ok: true
      }
    }),
    ban(
      'J’essaie *la commande seule*, sectionneur de puissance ouvert quand l’armoire le permet. Ici, une impulsion : le contacteur colle et tient.',
      '',
      { acts: ['A', '+S2', '-S2'] }
    ),
    5,
    ban('Il tourne, dans le bon sens. À la pince, chaque phase sous la valeur de la plaque.', 'F M', {
      me: { t: 'A', a: 'F.2~M.U', n: 'Courant de la phase 1', at: '3,5 A, plaque', ok: true }
    }),
    ban('Et l’essai qui compte : *Arrêt*. Il s’arrête, et ne repart pas tout seul.', '', {
      acts: ['+S1', '-S1']
    }),
    ess('Dernier tour, machine en charge.', 4),
    cr('Schéma dans l’armoire, repères sur chaque fil.')
  ],
  es: [
    ['Trois phases', '3,4 A'],
    ['Sens de rotation'],
    ['Arrêt et arrêt d’urgence'],
    ['Bouton test du thermique']
  ],
  cr: [
    'Départ moteur direct, 1,5 kW.',
    'Isolement, courants, sens, arrêts.',
    'Schémas de puissance et de commande.',
    'Resserrage après un mois.'
  ],
  ret: 'La plaque décide de tout : couplage, fusibles aM, réglage du thermique. On essaie la commande avant la puissance, et l’arrêt avant de partir.'
}));

film(({ arr, el, tab, gp, ess, cr, cli }) => ({
  id: 'c_final',
  g: 'ins',
  n: 3,
  t: 'La mise en service complète',
  s: 'Tous les contrôles, dans le bon ordre, avant de rendre les clés',
  cl: 'M. et Mme Rey',
  h: 'Vendredi, 9 h',
  tb: [
    ['ID1:AC', 'ec:16', 'pr:20:Prises salon', 'vo:16', 'ce:20'],
    ['ID2:A', 'cu:20', 'pl:32', 'll:20', 'fo:20']
  ],
  tb0: ['gen-', 'ID1-', 'ID2-', 'ec-', 'pr-', 'vo-', 'ce-', 'cu-', 'pl-', 'll-', 'fo-'],
  p: [
    0,
    arr('Vendredi, 9 h. La maison est finie. Il manque la dernière page : la preuve que tout est sûr.'),
    el(
      'L’ordre a un sens : *d’abord hors tension*, ensuite sous tension. On ne découvre pas un défaut avec 230 volts dessus.',
      { b: ['outil', 'Hors tension d’abord'] }
    ),
    tab(
      'Je commence par les yeux : sections, calibres, serrages, repères, aucun cuivre visible. *Un bon œil trouve la moitié des défauts.*',
      []
    ),
    4,
    gp(
      '*Un.* Continuité de la terre, à chaque prise, chaque luminaire. La plus éloignée : 0,7 ohm.',
      'borne',
      { a: {}, me: { t: 'C', a: 'T', v: '0,7', n: 'Prise la plus éloignée', at: 'moins de 2 Ω', ok: true } }
    ),
    gp(
      '*Deux.* Isolement de toute l’installation, sous 500 volts continus, appareils débranchés : *120 mégohms*.',
      'cable',
      {
        a: { t: 'bon' },
        me: { t: 'M', a: 'L', b: 'T', v: '120', n: 'Installation complète', at: 'plus de 0,5 MΩ', ok: true }
      }
    ),
    gp('*Trois.* La prise de terre, barrette ouverte : *46 ohms*. Et je referme la barrette.', 'terre', {
      a: { ouv: 1 },
      me: { t: 'T', a: 'a', v: '46', n: 'Prise de terre', at: '100 Ω au plus', ok: true }
    }),
    5,
    tab('Maintenant, le courant : le général, les différentiels, puis *chaque circuit, un par un*.', [
      'gen+',
      'ID1+',
      'ID2+',
      'ec+',
      'pr+',
      'vo+',
      'ce+',
      'cu+',
      'pl+',
      'll+',
      'fo+'
    ]),
    gp('*Quatre.* Chaque différentiel, au contrôleur : 23 et 19 millisecondes.', 'prise', {
      a: {},
      me: { t: 'D', a: 'L', v: '23', n: 'Fuite de 30 mA', at: '300 ms au plus', ok: true }
    }),
    gp(
      '*Cinq.* Polarité et tension, prise par prise. La phase est bien coupée par chaque interrupteur.',
      'prise',
      { a: {}, me: { t: 'V', a: 'L', b: 'N', v: '232', n: 'Phase et neutre', at: '230 V', ok: true } }
    ),
    el(
      'Installation neuve : je remplis l’attestation pour le *Consuel*. Sans ce visa, le compteur n’est pas mis en service.',
      { b: ['oui', 'Le Consuel'] }
    ),
    ess('Cinq mesures, une feuille, et ma signature en bas.', 5),
    cr('Je fais le tour avec les clients : le bouton test, le général, et mon numéro.')
  ],
  es: [
    ['Continuité des terres', '0,7 Ω'],
    ['Isolement', '120 MΩ'],
    ['Prise de terre', '46 Ω'],
    ['Différentiels', '23 ms'],
    ['Polarité partout']
  ],
  cr: [
    'Installation complète d’un logement neuf.',
    'Terre, isolement, différentiels, polarité.',
    'Attestation, schémas, notices.',
    'Bouton test à essayer régulièrement.'
  ],
  ret: 'Voir, continuité, isolement, terre, puis sous tension : différentiels et polarité. Toujours dans cet ordre, et toujours écrit.'
}));
