/**
 * Refonte de tableau : les dossiers
 *
 * RF[i] = { id, t, cl client, an année, h l'histoire, B logement pour l'atelier tableau (mkBrief, 24), tri triphasé,
 *   rel: [[place, nom, dessin, verdict 0 on garde · 1 à refaire · 2 danger, ce qu'on voit, pourquoi]…],
 *   pi: { pièce: [nom, x, y, l, h] } (plan 340 × 200),
 *   ci: [{ n nom, u: [[pièce, picto, dx, dy]…] ce que le circuit alimente, s section, f fil ('tissu'), nb points, a protection actuelle,
 *         ok décision ('2' '16' '20' '32' calibre, 'R' refaire la ligne, 'S' séparer en deux), x pourquoi, su surprise, nuit: ne s'éteint pas de jour, nn: pas de neutre à apparier }],
 *   nt: [i, j] deux circuits qui partagent un neutre, nq: décision { r: [bonne, fausse, fausse], x } }
 */
const RF = [
  {
    id: 'studio',
    t: 'Le studio aux fusibles',
    cl: 'Mme Bonnet',
    an: 1971,
    h: '« Dès que je mets le four et la bouilloire, un plomb saute. Mon fils en remet un plus gros. »',
    B: { kind: 'T2', nCh: 1, sej: 22, cui: 3.5, ce: true, kva: 6 },
    rel: [
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { h: '1,40 m', lab: 'dans l’entrée, dégagé' }],
        0,
        'À 1,40 m du sol, rien devant, il coupe tout.',
        'Il est à portée de main et il fonctionne : on ne change pas ce qui va bien.'
      ],
      [
        'fus',
        'Les protections',
        ['xfus', { e: 'fil', lab: 'on y remet un fil soi-même' }],
        1,
        'Des fusibles à broche, rechargés à la main.',
        'N’importe quel fil peut finir là-dedans. Ce type n’est plus autorisé : on passe aux disjoncteurs.'
      ],
      [
        'fils',
        'Les fils de l’éclairage',
        ['disj', { c: 'C25', lab: 'fils de 1,5 mm²' }],
        2,
        'Du 1,5 mm² derrière un fusible de 25 A.',
        'Le fil peut porter bien plus que ses 16 A sans que rien ne coupe : il chauffe dans le mur. On baisse la protection avant de partir, même si le chantier est dans un mois.'
      ],
      [
        'dif',
        'La protection des personnes',
        ['xddr', { s: '500 mA', t: 'S', ko: 1, sur: 'au disjoncteur de branchement' }],
        1,
        'Un 500 mA au branchement, aucun 30 mA.',
        '500 mA protège les biens, pas quelqu’un qui touche un fil. Il faut du 30 mA devant tous les circuits.'
      ],
      [
        'terre',
        'La barrette de terre',
        ['barre', { lab: 'serrée, 0,4 Ω jusqu’à la prise' }],
        0,
        'Toutes les terres arrivent, bien serrées.',
        'Une vraie terre, qui se mesure. On la garde et on la reprend sur le nouveau tableau.'
      ],
      [
        'capot',
        'Le capot',
        ['xcapot', { ko: 1, lab: 'du cuivre à portée de main' }],
        2,
        'Un trou, et derrière, des barres nues.',
        'Un doigt d’enfant suffit. On obture tout de suite, avant même de parler du devis.'
      ],
      [
        'etiq',
        'Les repères',
        ['muet', {}],
        1,
        'Aucune étiquette.',
        'Personne ne sait ce qu’il coupe. Le repérage est la première heure du chantier.'
      ]
    ],
    pi: {
      ent: ['Entrée', 4, 4, 92, 82],
      sdb: ['Bains', 4, 90, 92, 106],
      cui: ['Cuisine', 100, 4, 112, 82],
      sej: ['Pièce à vivre', 100, 90, 236, 106],
      bal: ['Alcôve', 216, 4, 120, 82]
    },
    ci: [
      {
        n: 'Éclairage',
        u: [
          ['ent', 'ec', 0.5, 0.6],
          ['sdb', 'ec', 0.3, 0.45],
          ['cui', 'ec', 0.2, 0.6],
          ['sej', 'ec', 0.5, 0.45],
          ['bal', 'ec', 0.5, 0.6]
        ],
        s: 1.5,
        nb: '5 lampes',
        a: 'fusible 25 A',
        ok: '16',
        x: '1,5 mm² : 16 A au plus. L’ancien 25 A ne protégeait rien.'
      },
      {
        n: 'Prises',
        u: [
          ['sej', 'pr', 0.14, 0.75],
          ['sej', 'pr', 0.86, 0.75],
          ['bal', 'pr', 0.8, 0.6],
          ['ent', 'pr', 0.8, 0.6]
        ],
        s: 2.5,
        nb: '7 prises',
        a: 'fusible 20 A',
        ok: '20',
        x: '2,5 mm² et 7 prises : 20 A, jusqu’à 12 prises.',
        su: 'La prise de l’entrée est dessus aussi. Tu l’écris.'
      },
      {
        n: 'Plaque de cuisson',
        u: [['cui', 'pl', 0.55, 0.6]],
        s: 6,
        nb: 'une plaque',
        a: 'fusible 32 A',
        ok: '32',
        x: '6 mm² pour une plaque en monophasé : 32 A.'
      },
      {
        n: 'Chauffe-eau',
        u: [['sdb', 'ce', 0.72, 0.45]],
        nuit: 1,
        s: 2.5,
        nb: 'un ballon de 100 L',
        a: 'fusible 20 A',
        ok: '20',
        x: '2,5 mm², pour lui seul : 20 A.'
      }
    ]
  },
  {
    id: 't2',
    t: 'Tous les neutres ensemble',
    cl: 'M. Delmas',
    an: 1968,
    h: '« L’ancien électricien m’a dit : surtout, ne touchez pas aux fils bleus. »',
    B: { kind: 'T3', nCh: 2, sej: 24, cui: 6, ce: false, kva: 9 },
    rel: [
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { ob: 1, h: '2,05 m', lab: 'derrière l’armoire' }],
        1,
        'À 2,05 m, derrière une armoire.',
        'Le jour où il faut couper vite, il faudra une chaise. Une coupure doit s’atteindre entre 0,90 et 1,80 m : on déplace, ou on ajoute une coupure accessible.'
      ],
      [
        'neutre',
        'Les neutres',
        ['muet', { lab: 'sept fils bleus, une barrette' }],
        1,
        'Tous les neutres sur une seule barrette.',
        'Impossible de poser deux différentiels tant qu’on ne sait pas quel neutre va avec quelle phase.'
      ],
      [
        'fils',
        'Une borne du haut',
        ['borne', { L: 'brule' }],
        2,
        'Le plastique a bruni, le fil est noir.',
        'Un mauvais contact qui chauffe depuis des mois. On coupe ce circuit aujourd’hui, on recoupe le fil jusqu’au cuivre propre.'
      ],
      [
        'disj',
        'Les disjoncteurs ajoutés en 1998',
        ['xfus', { lab: '16 A sur du 1,5 mm²' }],
        0,
        '16 A, 4 500 A de pouvoir de coupure, fils de 1,5 mm².',
        'Le bon calibre pour ce fil. Ils pourraient resservir, mais on repart sur du neuf, de la même gamme que le coffret.'
      ],
      [
        'dif',
        'La protection des personnes',
        ['xddr', { s: '30 mA', t: 'AC', sur: 'seulement la salle de bains' }],
        1,
        'Un seul 30 mA, pour la salle de bains.',
        'C’est mieux que rien, mais le reste du logement n’en a pas. Tous les circuits passent sous 30 mA.'
      ],
      [
        'terre',
        'La terre',
        ['terre', { ouv: 1, lab: 'barrette ouverte' }],
        2,
        'La barrette de coupure est restée ouverte.',
        'Aucune prise n’est reliée à la terre, et personne ne le sait. On referme, on mesure, et on cherche qui a oublié.'
      ]
    ],
    pi: {
      cui: ['Cuisine', 4, 4, 104, 92],
      sdb: ['Bains', 4, 100, 76, 96],
      cou: ['Couloir', 84, 100, 68, 96],
      sej: ['Séjour', 112, 4, 128, 92],
      ch1: ['Chambre 1', 156, 100, 88, 96],
      ch2: ['Chambre 2', 248, 4, 88, 192]
    },
    ci: [
      {
        n: 'Éclairage jour',
        u: [
          ['cui', 'ec', 0.5, 0.42],
          ['sej', 'ec', 0.5, 0.45],
          ['cou', 'ec', 0.5, 0.45]
        ],
        s: 1.5,
        nb: '4 lampes',
        a: 'fusible 10 A',
        ok: '16',
        x: '1,5 mm² : 16 A au plus, 8 lampes au plus.'
      },
      {
        n: 'Éclairage nuit',
        u: [
          ['ch1', 'ec', 0.5, 0.45],
          ['ch2', 'ec', 0.5, 0.3],
          ['sdb', 'ec', 0.5, 0.45]
        ],
        s: 1.5,
        nb: '3 lampes',
        a: 'fusible 10 A',
        ok: '16',
        x: '1,5 mm² encore : 16 A au plus.'
      },
      {
        n: 'Prises séjour',
        u: [
          ['sej', 'pr', 0.14, 0.72],
          ['sej', 'pr', 0.86, 0.72],
          ['cou', 'pr', 0.5, 0.78]
        ],
        s: 2.5,
        nb: '9 prises',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm² : 20 A, jusqu’à 12 prises.'
      },
      {
        n: 'Prises chambres',
        u: [
          ['ch1', 'pr', 0.2, 0.75],
          ['ch2', 'pr', 0.3, 0.72]
        ],
        s: 1.5,
        nb: '6 prises',
        a: 'disjoncteur 20 A',
        ok: '16',
        x: '1,5 mm² sur 20 A, c’était faux. 16 A, et 8 prises au plus : à 6, ça passe.'
      },
      {
        n: 'Prises cuisine',
        u: [
          ['cui', 'pr', 0.18, 0.75],
          ['cui', 'fr', 0.8, 0.45]
        ],
        s: 2.5,
        nb: '6 prises',
        a: 'fusible 20 A',
        ok: '20',
        x: '2,5 mm², 6 prises au plus pour le plan de travail : 20 A.',
        su: 'Le réfrigérateur est dessus : on ne laissera pas ce circuit coupé longtemps.'
      },
      {
        n: 'Lave-linge',
        u: [['sdb', 'll', 0.5, 0.76]],
        s: 2.5,
        nb: 'une machine',
        a: 'fusible 20 A',
        ok: '20',
        x: 'Un circuit pour lui seul, 2,5 mm², 20 A, et un différentiel de type A.'
      }
    ],
    nt: [0, 1],
    nq: {
      r: [
        'Regrouper les deux éclairages sur un seul disjoncteur 16 A : 7 lampes en tout',
        'Laisser le neutre partagé, chaque phase sur son disjoncteur',
        'Relier ce neutre à la barrette de terre'
      ],
      x: 'À 7 lampes, la limite de 8 est respectée. Un seul disjoncteur coupe alors la phase et le neutre des deux, et il surveille le courant total du neutre.'
    }
  },
  {
    id: 'pavillon',
    t: 'Le pavillon de 1981',
    cl: 'Mme Garnier',
    an: 1981,
    h: '« On refait tout avant l’hiver. Je garde ce qui est bon, le budget n’est pas élastique. »',
    B: { kind: 'T4', maison: true, nCh: 3, sej: 32, cui: 10, ce: true, heat: true, kva: 12, lv: true },
    rel: [
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { h: '1,30 m', lab: 'dans le garage' }],
        0,
        '45 A, dans le garage, bien dégagé.',
        'Accessible et en bon état. Il reste.'
      ],
      [
        'disj',
        'Le circuit du chauffage',
        ['disj', { c: 'C32', lab: 'fils de 2,5 mm²' }],
        2,
        '32 A devant du 2,5 mm².',
        'Quelqu’un a monté le calibre parce que ça sautait. Le fil tient 20 A : au-delà, il cuit. On remet le bon calibre et on sépare les radiateurs.'
      ],
      [
        'dif',
        'La protection des personnes',
        ['xddr', { s: '30 mA', t: 'AC', ko: 0, sur: 'il coupe en 28 ms' }],
        1,
        'Un seul 30 mA, type AC, pour onze circuits.',
        'Il fonctionne, mais 8 circuits au plus par différentiel, et il faut un type A pour la plaque et le lave-linge.'
      ],
      [
        'neutre',
        'Les conducteurs',
        ['cable', {}],
        0,
        'Cuivre, isolant souple, bonnes couleurs.',
        'Des fils de 1981 en bon état se gardent. On mesurera l’isolement avant de les raccorder.'
      ],
      [
        'terre',
        'La prise de terre',
        ['terre', {}],
        0,
        '38 Ω à la boucle.',
        'Bien en dessous de 100 Ω : rien à refaire.'
      ],
      [
        'etiq',
        'Les repères',
        ['muet', {}],
        1,
        'Des étiquettes effacées depuis longtemps.',
        'On identifie tout avant de démonter.'
      ]
    ],
    pi: {
      gar: ['Garage', 4, 4, 82, 92],
      cui: ['Cuisine', 90, 4, 96, 92],
      sej: ['Séjour', 190, 4, 146, 92],
      sdb: ['Bains', 4, 100, 72, 96],
      ch1: ['Ch. 1', 80, 100, 82, 96],
      ch2: ['Ch. 2', 166, 100, 82, 96],
      ch3: ['Ch. 3', 252, 100, 84, 96]
    },
    ci: [
      {
        n: 'Éclairage jour',
        u: [
          ['cui', 'ec', 0.5, 0.42],
          ['sej', 'ec', 0.5, 0.42],
          ['gar', 'ec', 0.5, 0.42]
        ],
        s: 1.5,
        nb: '6 lampes',
        a: 'disjoncteur 10 A',
        ok: '16',
        x: '1,5 mm² : 16 A au plus.'
      },
      {
        n: 'Éclairage nuit',
        u: [
          ['ch1', 'ec', 0.5, 0.42],
          ['ch2', 'ec', 0.5, 0.42],
          ['ch3', 'ec', 0.5, 0.42],
          ['sdb', 'ec', 0.5, 0.42]
        ],
        s: 1.5,
        nb: '5 lampes',
        a: 'disjoncteur 10 A',
        ok: '16',
        x: '1,5 mm² : 16 A au plus.'
      },
      {
        n: 'Prises jour et garage',
        u: [
          ['sej', 'pr', 0.12, 0.72],
          ['sej', 'pr', 0.5, 0.78],
          ['gar', 'pr', 0.5, 0.78]
        ],
        s: 2.5,
        nb: '16 prises',
        a: 'disjoncteur 20 A',
        ok: 'S',
        x: '16 prises pour 12 au plus : on sépare le garage du séjour, chacun son disjoncteur 20 A.',
        su: 'Le garage est sur les prises du séjour.'
      },
      {
        n: 'Prises chambres',
        u: [
          ['ch1', 'pr', 0.2, 0.75],
          ['ch2', 'pr', 0.2, 0.75],
          ['ch3', 'pr', 0.2, 0.75]
        ],
        s: 2.5,
        nb: '9 prises',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm², 9 prises : 20 A.'
      },
      {
        n: 'Radiateurs',
        u: [
          ['sej', 'ch', 0.86, 0.72],
          ['ch1', 'ch', 0.78, 0.75],
          ['ch2', 'ch', 0.78, 0.75],
          ['ch3', 'ch', 0.78, 0.75]
        ],
        s: 2.5,
        nb: '6 500 W',
        a: 'disjoncteur 32 A',
        ok: 'S',
        x: '6 500 W, c’est 28 A : trop pour du 2,5 mm². Deux circuits de 20 A, sous 4 500 W chacun.'
      },
      {
        n: 'Plaque de cuisson',
        u: [['cui', 'pl', 0.22, 0.75]],
        s: 6,
        nb: 'une plaque',
        a: 'disjoncteur 32 A',
        ok: '32',
        x: '6 mm² : 32 A, sous un différentiel de type A.'
      },
      {
        n: 'Lave-linge',
        u: [['sdb', 'll', 0.5, 0.76]],
        s: 2.5,
        nb: 'une machine',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm², pour lui seul : 20 A, sous un type A.'
      },
      {
        n: 'Chauffe-eau',
        u: [['gar', 'ce', 0.84, 0.6]],
        nuit: 1,
        s: 2.5,
        nb: '200 L, 2 200 W',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2 200 W, c’est moins de 10 A. 2,5 mm² : 20 A, avec son contacteur jour-nuit.'
      }
    ]
  },
  {
    id: 'cuisine',
    t: 'Une cuisine neuve, un vieux tableau',
    cl: 'M. Diallo',
    an: 1994,
    h: '« Le cuisiniste a posé quatre appareils. Il a tout branché là où il y avait une prise. »',
    B: { kind: 'T3', nCh: 2, sej: 28, cui: 12, ce: true, kva: 9, lv: true, volets: true },
    rel: [
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { h: '1,50 m', lab: 'dans l’entrée' }],
        0,
        'Accessible, il coupe franchement.',
        'Rien à dire.'
      ],
      [
        'disj',
        'Le circuit de la cuisine',
        ['disj', { c: 'C20', brule: 1, lab: 'four, lave-vaisselle et bouilloire' }],
        2,
        'Le disjoncteur est brûlant, il saute tous les midis.',
        'Trois gros appareils sur une seule ligne. Four et lave-vaisselle ont chacun droit à leur circuit.'
      ],
      [
        'dif',
        'Le différentiel des prises',
        ['xddr', { s: '30 mA', t: 'AC', kt: 1, sur: 'plaque et lave-linge dessus' }],
        1,
        '30 mA, type AC, avec la plaque dessus.',
        'La plaque et le lave-linge veulent un type A. Leur électronique peut aveugler un type AC.'
      ],
      [
        'capot',
        'Les places libres',
        ['xcapot', { lab: 'deux obturateurs, deux places' }],
        1,
        'Il reste deux modules.',
        'Il faut ajouter trois circuits et un différentiel. On passe à un coffret plus grand, avec 20 % de réserve.'
      ],
      [
        'terre',
        'La barrette de terre',
        ['barre', {}],
        0,
        'Un fil par borne, tout est serré.',
        'Rien à reprendre.'
      ],
      [
        'fils',
        'Dans le coffret',
        ['xcoul', { ko: 1, lab: 'une phase en vert et jaune' }],
        2,
        'Un fil vert et jaune sert de phase au four.',
        'Le vert et jaune est réservé à la terre, sans exception. Le prochain qui le croira à la terre le prendra à pleine main.'
      ]
    ],
    pi: {
      ent: ['Entrée', 4, 4, 70, 92],
      cui: ['Cuisine', 78, 4, 148, 92],
      sej: ['Séjour', 230, 4, 106, 192],
      sdb: ['Bains', 4, 100, 70, 96],
      ch1: ['Ch. 1', 78, 100, 72, 96],
      ch2: ['Ch. 2', 154, 100, 72, 96]
    },
    ci: [
      {
        n: 'Éclairage',
        u: [
          ['ent', 'ec', 0.5, 0.42],
          ['cui', 'ec', 0.5, 0.36],
          ['sej', 'ec', 0.5, 0.24],
          ['ch1', 'ec', 0.5, 0.42],
          ['ch2', 'ec', 0.5, 0.42],
          ['sdb', 'ec', 0.5, 0.42]
        ],
        s: 1.5,
        nb: '11 lampes',
        a: 'disjoncteur 16 A',
        ok: 'S',
        x: '11 lampes pour 8 au plus : deux circuits, et sous deux différentiels.'
      },
      {
        n: 'Four, lave-vaisselle, prises',
        u: [
          ['cui', 'fo', 0.42, 0.74],
          ['cui', 'lv', 0.62, 0.74],
          ['cui', 'pr', 0.84, 0.74]
        ],
        s: 2.5,
        nb: 'deux gros appareils et 4 prises',
        a: 'disjoncteur 20 A',
        ok: 'S',
        x: 'Un circuit spécialisé par gros appareil : on tire deux lignes de plus.'
      },
      {
        n: 'Plaque de cuisson',
        u: [['cui', 'pl', 0.16, 0.74]],
        s: 2.5,
        nb: '7 200 W',
        a: 'disjoncteur 32 A',
        ok: 'R',
        x: '32 A dans du 2,5 mm² : la ligne est à refaire en 6 mm². Baisser à 20 A ferait sauter la plaque sans arrêt.'
      },
      {
        n: 'Prises séjour',
        u: [
          ['sej', 'pr', 0.24, 0.6],
          ['sej', 'pr', 0.76, 0.84]
        ],
        s: 2.5,
        nb: '8 prises',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm², 8 prises : 20 A.'
      },
      {
        n: 'Prises chambres',
        u: [
          ['ch1', 'pr', 0.5, 0.76],
          ['ch2', 'pr', 0.5, 0.76],
          ['ent', 'pr', 0.5, 0.78]
        ],
        s: 2.5,
        nb: '7 prises',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm², 7 prises : 20 A.'
      },
      {
        n: 'Lave-linge',
        u: [['sdb', 'll', 0.5, 0.76]],
        s: 2.5,
        nb: 'une machine',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '20 A, sous un type A.'
      }
    ]
  },
  {
    id: 'bricolo',
    t: 'Trois propriétaires, trois bricoleurs',
    cl: 'Mme Pereira',
    an: 1976,
    h: '« Le dernier avait un cousin dans le bâtiment. Quand on allume le garage, la télé s’éteint. »',
    B: { kind: 'T4', maison: true, nCh: 3, sej: 26, cui: 8, ce: true, kva: 9, lv: true, congel: true },
    rel: [
      [
        'fils',
        'Dans le fond du coffret',
        ['comble', { lab: 'des dominos sous du scotch' }],
        2,
        'Des dominos en vrac, sous du ruban adhésif.',
        'Une connexion se fait dans une boîte, avec des bornes adaptées, et elle se voit. Celles-ci ont déjà chauffé.'
      ],
      [
        'disj',
        'Une borne, trois fils',
        ['borne', { L: 'brule' }],
        2,
        'Trois conducteurs forcés sous la même vis.',
        'Une borne ordinaire tient un fil, deux si la notice le dit. À trois, un seul est serré : les autres chauffent.'
      ],
      [
        'dif',
        'Le différentiel',
        ['xddr', { s: '30 mA', t: 'A', sur: 'il ne coupe pas au contrôleur', ko: 1 }],
        2,
        'Il porte « 30 mA »… et il ne coupe pas quand on crée la fuite.',
        'Tout le monde lui fait confiance et il ne protège personne. On le remplace avant de repartir.'
      ],
      [
        'terre',
        'Le fil de terre',
        ['xcoul', { ko: 0, lab: 'vert et jaune sur la terre' }],
        0,
        'Le bon fil, à la bonne place.',
        'Au moins un point que personne n’a touché.'
      ],
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { h: '1,60 m', lab: 'sous le porche fermé' }],
        0,
        'Accessible, il coupe tout, partout.',
        'Vérifié au VAT dans chaque pièce : plus rien nulle part.'
      ],
      [
        'capot',
        'Le coffret',
        ['xcapot', { ko: 1, lab: 'le capot a été scié' }],
        2,
        'Capot scié pour faire passer un câble.',
        'Du cuivre nu derrière une découpe. Obturateur ou carton isolant fixé, tout de suite, puis coffret neuf.'
      ]
    ],
    pi: {
      gar: ['Garage', 4, 4, 92, 92],
      cui: ['Cuisine', 100, 4, 96, 92],
      sej: ['Séjour', 200, 4, 136, 92],
      sdb: ['Bains', 4, 100, 76, 96],
      cou: ['Couloir', 84, 100, 72, 96],
      ch1: ['Ch. 1', 160, 100, 84, 96],
      ch2: ['Ch. 2', 248, 100, 88, 96]
    },
    ci: [
      {
        n: 'Garage et télé du séjour',
        u: [
          ['gar', 'ec', 0.3, 0.42],
          ['gar', 'pr', 0.3, 0.76],
          ['sej', 'pr', 0.86, 0.72]
        ],
        s: 1.5,
        nb: 'lampes et prises mélangées',
        a: 'disjoncteur 20 A',
        ok: 'R',
        x: 'Éclairage et prises ne se mélangent pas, et 20 A sur du 1,5 mm² ne protège rien. On tire une vraie ligne de prises.',
        su: 'Voilà pourquoi la télé s’éteignait avec le garage.'
      },
      {
        n: 'Éclairage',
        u: [
          ['cui', 'ec', 0.5, 0.42],
          ['sej', 'ec', 0.5, 0.42],
          ['cou', 'ec', 0.5, 0.42],
          ['ch1', 'ec', 0.5, 0.42],
          ['ch2', 'ec', 0.5, 0.42],
          ['sdb', 'ec', 0.5, 0.42]
        ],
        s: 1.5,
        nb: '8 lampes',
        a: 'disjoncteur 16 A',
        ok: '16',
        x: '8 lampes, 1,5 mm², 16 A : pile à la limite.'
      },
      {
        n: 'Prises séjour et chambres',
        u: [
          ['sej', 'pr', 0.14, 0.72],
          ['ch1', 'pr', 0.5, 0.76],
          ['ch2', 'pr', 0.5, 0.76]
        ],
        s: 2.5,
        nb: '11 prises',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm², 11 prises pour 12 au plus : 20 A.'
      },
      {
        n: 'Congélateur',
        u: [['gar', 'fr', 0.8, 0.6]],
        s: 2.5,
        nb: 'un congélateur',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: 'Son circuit à lui, 20 A : s’il saute, un seul appareil est en cause.'
      },
      {
        n: 'Cuisine',
        u: [
          ['cui', 'pr', 0.8, 0.74],
          ['cui', 'fo', 0.5, 0.74]
        ],
        s: 2.5,
        nb: 'le four et 5 prises',
        a: 'disjoncteur 20 A',
        ok: 'S',
        x: 'Le four prend sa ligne. Les prises du plan de travail gardent la leur.'
      },
      {
        n: 'Plaque de cuisson',
        u: [['cui', 'pl', 0.2, 0.74]],
        s: 6,
        nb: 'une plaque',
        a: 'disjoncteur 32 A',
        ok: '32',
        x: '6 mm² : 32 A.'
      },
      {
        n: 'VMC',
        u: [['sdb', 'vm', 0.5, 0.76]],
        s: 1.5,
        nb: 'un groupe',
        a: 'disjoncteur 16 A',
        ok: '2',
        x: 'La VMC a son circuit, protégé par 2 A : le moteur consomme très peu, et un défaut doit couper vite.'
      }
    ],
    nt: [2, 4],
    nq: {
      r: [
        'Tirer un neutre neuf pour la cuisine',
        'Regrouper le tout sur un seul disjoncteur 20 A',
        'Mettre les deux disjoncteurs sous le même différentiel et ne rien changer'
      ],
      x: 'Ensemble, cela ferait 16 prises et un four sur un seul circuit : impossible. Et sous le même différentiel, rien ne saute, mais le neutre porte jusqu’à 40 A dans du 2,5 mm².'
    }
  },
  {
    id: 'ferme',
    t: 'La ferme en triphasé',
    cl: 'M. Le Goff',
    an: 1965,
    tri: 1,
    h: '« La nuit, quand la chambre froide démarre, les lampes du salon baissent. »',
    B: {
      kind: 'T5',
      maison: true,
      nCh: 4,
      sej: 36,
      cui: 12,
      ce: true,
      kva: 12,
      lv: true,
      congel: true,
      ext: true
    },
    rel: [
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { h: '1,35 m', lab: 'quatre pôles : trois phases et neutre' }],
        0,
        'Tétrapolaire, accessible.',
        'Il coupe les trois phases et le neutre d’un seul geste.'
      ],
      [
        'neutre',
        'La borne du neutre général',
        ['borne', { N: 'brule' }],
        2,
        'La vis du neutre tourne à la main.',
        'En triphasé, un neutre qui lâche envoie jusqu’à 400 V sur les prises. C’est la première vis à resserrer de la maison.'
      ],
      [
        'fils',
        'La répartition',
        ['xtherm', { ch: 1, lab: 'une phase chaude, deux froides' }],
        1,
        'Presque tout est sur la première phase.',
        'Une phase à 28 A, les autres à 4 : elle chauffe, sa tension baisse, et le disjoncteur saute alors qu’il reste de la puissance.'
      ],
      [
        'disj',
        'Le départ de la chambre froide',
        ['xfus', { e: 'fil', lab: 'un fusible rechargeable' }],
        1,
        'Un fusible rechargé au fil.',
        'Plus autorisé. Et si un seul des trois fusibles fond, le moteur reste sur deux phases et grille.'
      ],
      [
        'dif',
        'La protection des personnes',
        ['xddr', { s: '300 mA', t: 'AC', ko: 1, sur: 'toute la ferme' }],
        1,
        'Un 300 mA pour toute la maison.',
        'Il limite le risque d’incendie, il ne sauve pas quelqu’un. 30 mA devant tous les circuits de l’habitation.'
      ],
      [
        'terre',
        'La prise de terre',
        ['terre', {}],
        0,
        '22 Ω.',
        'Un beau piquet dans une terre humide : parfait.'
      ]
    ],
    pi: {
      sal: ['Salon', 4, 4, 108, 92],
      cui: ['Cuisine', 116, 4, 104, 92],
      ate: ['Atelier', 224, 4, 112, 92],
      sdb: ['Bains', 4, 100, 72, 96],
      ch1: ['Chambres', 80, 100, 140, 96],
      fro: ['Froid', 224, 100, 112, 96]
    },
    ci: [
      {
        n: 'Éclairage maison',
        u: [
          ['sal', 'ec', 0.5, 0.42],
          ['cui', 'ec', 0.5, 0.42],
          ['ch1', 'ec', 0.3, 0.42],
          ['sdb', 'ec', 0.5, 0.42]
        ],
        s: 1.5,
        nb: '7 lampes',
        a: 'fusible 10 A',
        ok: '16',
        x: '1,5 mm², 7 lampes : 16 A au plus.'
      },
      {
        n: 'Prises salon et chambres',
        u: [
          ['sal', 'pr', 0.5, 0.76],
          ['ch1', 'pr', 0.3, 0.76],
          ['ch1', 'pr', 0.7, 0.76]
        ],
        s: 2.5,
        nb: '10 prises',
        a: 'fusible 20 A',
        ok: '20',
        x: '2,5 mm², 10 prises : 20 A.'
      },
      {
        n: 'Prises cuisine',
        u: [
          ['cui', 'pr', 0.24, 0.76],
          ['cui', 'fr', 0.76, 0.76]
        ],
        s: 2.5,
        f: 'tissu',
        nb: '5 prises',
        a: 'fusible 20 A',
        ok: 'R',
        x: 'Fils gainés de tissu : peu importe la section, l’isolant est mort. Ligne neuve.'
      },
      {
        n: 'Atelier',
        u: [
          ['ate', 'ec', 0.3, 0.42],
          ['ate', 'pr', 0.7, 0.76]
        ],
        s: 2.5,
        nb: '4 prises et 2 réglettes',
        a: 'fusible 25 A',
        ok: 'S',
        x: 'Éclairage d’un côté, prises de l’autre. Si une machine saute, l’atelier n’est pas dans le noir avec elle.'
      },
      {
        n: 'Chambre froide',
        nn: 1,
        u: [['fro', 'fr', 0.5, 0.56]],
        s: 2.5,
        nb: 'un compresseur triphasé',
        a: '3 fusibles 20 A',
        ok: '20',
        x: 'Un disjoncteur tétrapolaire ou tripolaire de 20 A : les trois phases coupent ensemble. Le moteur garde son relais thermique.'
      },
      {
        n: 'Chauffe-eau',
        u: [['sdb', 'ce', 0.5, 0.76]],
        nuit: 1,
        s: 2.5,
        nb: '300 L, 3 000 W',
        a: 'fusible 20 A',
        ok: '20',
        x: '3 000 W : 13 A. 2,5 mm² et 20 A.'
      }
    ]
  },
  {
    id: 'voiture',
    t: 'La borne et les panneaux',
    cl: 'M. Osman',
    an: 2008,
    h: '« Trois installateurs sont passés : la borne, le solaire, la climatisation. Chacun a mis son petit coffret. »',
    B: {
      kind: 'T4',
      maison: true,
      nCh: 3,
      sej: 34,
      cui: 10,
      ce: true,
      kva: 9,
      lv: true,
      ve: true,
      volets: true
    },
    rel: [
      [
        'agcp',
        'Disjoncteur de branchement',
        ['xagcp', { h: '1,40 m', lab: 'réglé à 45 A' }],
        0,
        '45 A, accessible.',
        'Il va falloir compter : la borne prend 32 A à elle seule.'
      ],
      [
        'dif',
        'Le différentiel de la borne',
        ['xddr', { s: '30 mA', t: 'AC', kt: 1, sur: 'borne de recharge' }],
        1,
        '30 mA, type AC.',
        'Une voiture en charge peut créer un défaut avec du courant continu, qu’un type AC ne voit pas. On suit la notice de la borne : type A, F ou B.'
      ],
      [
        'capot',
        'Le départ des panneaux',
        ['xcoul', { ko: 0, lab: 'aucune étiquette « deux sources »' }],
        1,
        'L’onduleur arrive au tableau, rien ne le signale.',
        'Celui qui baisse le général croit avoir tout coupé. L’étiquette « Attention, deux sources de tension » est obligatoire.'
      ],
      [
        'fils',
        'Les raccordements de la borne',
        ['xtherm', { ch: 1, lab: '78 °C après une heure de charge' }],
        2,
        'Une borne à 78 °C en charge.',
        'Des heures à 32 A sur un serrage approximatif. On coupe la recharge, on reprend le raccordement au couple.'
      ],
      [
        'disj',
        'Les protections de 2008',
        ['xfus', { lab: 'disjoncteurs en bon état' }],
        0,
        'Des disjoncteurs corrects, bien calibrés.',
        'La base est saine. On regroupe, on ne jette pas tout.'
      ],
      [
        'terre',
        'La barrette de terre',
        ['barre', {}],
        0,
        'Terre unique pour les trois coffrets.',
        'Une seule prise de terre pour toute la maison, y compris les cadres des panneaux.'
      ]
    ],
    pi: {
      gar: ['Garage', 4, 4, 96, 92],
      cui: ['Cuisine', 104, 4, 100, 92],
      sej: ['Séjour', 208, 4, 128, 92],
      sdb: ['Bains', 4, 100, 76, 96],
      ch1: ['Chambres', 84, 100, 164, 96],
      toi: ['Toit', 252, 100, 84, 96]
    },
    ci: [
      {
        n: 'Borne de recharge',
        u: [['gar', 've', 0.3, 0.6]],
        s: 6,
        nb: '7 400 W',
        a: 'disjoncteur 32 A',
        ok: '32',
        x: '7 400 W, c’est 32 A, en 6 mm² sur une ligne courte. Rien d’autre sur ce circuit, et un différentiel pour elle seule.'
      },
      {
        n: 'Éclairage',
        u: [
          ['gar', 'ec', 0.7, 0.42],
          ['cui', 'ec', 0.5, 0.42],
          ['sej', 'ec', 0.5, 0.42],
          ['ch1', 'ec', 0.5, 0.42],
          ['sdb', 'ec', 0.5, 0.5]
        ],
        s: 1.5,
        nb: '8 lampes',
        a: 'disjoncteur 16 A',
        ok: '16',
        x: '1,5 mm², 8 lampes : 16 A.'
      },
      {
        n: 'Prises séjour',
        u: [
          ['sej', 'pr', 0.2, 0.74],
          ['sej', 'pr', 0.8, 0.74]
        ],
        s: 2.5,
        nb: '8 prises',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '2,5 mm² : 20 A.'
      },
      {
        n: 'Climatisation',
        u: [['ch1', 'vm', 0.8, 0.6]],
        s: 2.5,
        nb: 'une unité extérieure',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '20 A, sous un différentiel de type F : le compresseur a un variateur.'
      },
      {
        n: 'Plaque de cuisson',
        u: [['cui', 'pl', 0.3, 0.74]],
        s: 6,
        nb: 'une plaque',
        a: 'disjoncteur 32 A',
        ok: '32',
        x: '6 mm² : 32 A.'
      },
      {
        n: 'Onduleur solaire',
        nn: 1,
        u: [['toi', 'pv', 0.5, 0.56]],
        s: 2.5,
        nb: '3 000 W produits',
        a: 'disjoncteur 20 A',
        ok: '20',
        x: '3 000 W : 13 A au plus. 20 A en 2,5 mm², avec son différentiel et l’étiquette « deux sources ».',
        su: 'En le coupant, rien ne s’éteint dans la maison. C’est l’onduleur qui s’arrête, tout seul.'
      }
    ]
  }
];
