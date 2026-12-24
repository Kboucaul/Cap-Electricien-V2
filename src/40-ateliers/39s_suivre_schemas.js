/**
 * Suivre le courant : les schémas
 *
 * F(a, b, points, zone) : un trait entre deux nœuds électriques ; zone = partie du trait que l'on touche
 * C(type, x, y, nœuds, nom, {v, num}) : un appareil vertical, 52 de haut. v = la variable d'état qui le manœuvre
 *   contacts : dj (fermé), int, bp, no (ouverts au repos), bpn, nf, ther (fermés au repos), vv / vvb (deux directions,
 *   commun en haut / en bas), perm. Récepteurs : lampe, bob, res, mot, app.
 * Étapes : c = récepteur à alimenter (on trace) ; v = 1 marquer les traits sous tension ; p = élément en panne à trouver ;
 *   r = question (première réponse juste). s = état des appareils, k = élément coupé, x = l'explication.
 */
const suF = (a, b, p, h) => ({ k: 'f', nd: [a, b], p, h: h || p }),
  suC = (t, x, y, nd, n, o = {}) => ({ k: 'c', t, x, y, nd, n, ...o });
const SU_N = [
  {
    n: 'Simple allumage',
    H: 372,
    el: [
      suF('L', 1, [
        [150, 34],
        [150, 60]
      ]),
      suC('dj', 150, 86, [1, 2], 'Q1', { num: '16 A' }),
      suF(2, 3, [
        [150, 112],
        [150, 148]
      ]),
      suC('int', 150, 174, [3, 4], 'S1', { v: 'S1' }),
      suF(4, 5, [
        [150, 200],
        [150, 236]
      ]),
      suC('lampe', 150, 262, [5, 6], 'H1'),
      suF(6, 'N', [
        [150, 288],
        [150, 342]
      ])
    ],
    q: [
      {
        s: { S1: 1 },
        c: 'H1',
        q: 'S1 est fermé. Suis le courant, de la phase jusqu’au neutre.',
        x: 'Phase, disjoncteur, interrupteur, lampe, neutre. Une seule boucle : si un maillon s’ouvre, *tout s’arrête*.'
      },
      {
        s: {},
        v: 1,
        q: 'S1 est *ouvert*, la lampe est éteinte. Touche tous les traits où la phase est encore présente.',
        x: 'La phase attend jusqu’à la borne d’entrée de l’interrupteur. Après lui, plus rien : on peut changer l’ampoule. Mais pas ouvrir l’interrupteur sans couper Q1.'
      },
      {
        s: { S1: 1 },
        k: 6,
        v: 1,
        q: 'S1 est fermé, mais *le neutre est coupé* sous la lampe. Où la phase est-elle présente ?',
        x: 'La lampe est éteinte, et pourtant la phase *la traverse* et ressort par le fil bleu. Une lampe éteinte ne prouve rien : seul le VAT prouve.'
      },
      {
        s: { S1: 1 },
        k: 3,
        p: 1,
        q: 'S1 est fermé, la lampe reste éteinte. Tu as mesuré chaque borne par rapport au neutre du tableau. Touche l’élément en panne.',
        x: '230 V à l’entrée de l’interrupteur, 0 à la sortie, alors qu’il est fermé : *son contact est mort*.'
      },
      {
        r: [
          'La lampe s’éteint, mais la douille reste à 230 V',
          'Rien de grave, c’est pareil',
          'Le disjoncteur saute'
        ],
        q: 'Quelqu’un a mis l’interrupteur *sur le neutre*. Que se passe-t-il quand on éteint ?',
        x: 'La boucle est ouverte, donc la lampe s’éteint. Mais la phase arrive toujours à la douille. C’est pour cela qu’on coupe *toujours la phase*.'
      }
    ]
  },
  {
    n: 'Double allumage',
    H: 372,
    el: [
      suF('L', 1, [
        [180, 34],
        [180, 52]
      ]),
      suC('dj', 180, 78, [1, 2], 'Q1', { num: '16 A' }),
      suF(
        2,
        3,
        [
          [180, 104],
          [180, 124],
          [100, 124],
          [100, 150]
        ],
        [
          [168, 124],
          [100, 124],
          [100, 150]
        ]
      ),
      suF(
        2,
        4,
        [
          [180, 104],
          [180, 124],
          [260, 124],
          [260, 150]
        ],
        [
          [192, 124],
          [260, 124],
          [260, 150]
        ]
      ),
      suC('int', 100, 176, [3, 5], 'S1', { v: 'S1' }),
      suC('int', 260, 176, [4, 6], 'S2', { v: 'S2' }),
      suF(5, 7, [
        [100, 202],
        [100, 238]
      ]),
      suF(6, 8, [
        [260, 202],
        [260, 238]
      ]),
      suC('lampe', 100, 264, [7, 9], 'H1'),
      suC('lampe', 260, 264, [8, 10], 'H2'),
      suF(9, 'N', [
        [100, 290],
        [100, 342]
      ]),
      suF(10, 'N', [
        [260, 290],
        [260, 342]
      ])
    ],
    q: [
      {
        s: { S1: 1 },
        c: 'H1',
        q: 'Seul S1 est fermé. Suis le courant jusqu’au neutre.',
        x: 'Une phase commune, deux retours séparés : chaque touche commande sa lampe.'
      },
      {
        s: { S1: 1, S2: 1 },
        c: 'H2',
        q: 'Les deux sont fermés. Suis le courant qui allume *H2*.',
        x: 'Les deux boucles sont en *parallèle*. Celle de H2 ne passe jamais par S1.'
      },
      {
        s: { S2: 1 },
        v: 1,
        q: 'S1 ouvert, S2 fermé. Touche tous les traits où la phase est présente.',
        x: 'Côté S1, la phase s’arrête à l’interrupteur. Côté S2, elle va jusqu’à la lampe. Après la lampe, c’est le neutre.'
      },
      {
        s: { S1: 1, S2: 1 },
        k: 7,
        p: 1,
        q: 'H2 brille, H1 reste éteinte. Trouve l’élément en panne avec les mesures.',
        x: '230 V au départ du trait, 0 à l’arrivée : *le retour lampe est coupé*. Une connexion lâche dans la boîte, le plus souvent.'
      },
      {
        r: [
          'Quatre : neutre, terre et deux retours',
          'Trois : phase, neutre, terre',
          'Deux : phase et neutre'
        ],
        q: 'Un lustre à deux circuits. Combien de fils descendent au plafond ?',
        x: 'Le *neutre* est commun aux deux circuits, la *terre* aussi. Et chaque circuit a *son retour*. La phase, elle, s’arrête à l’interrupteur.'
      }
    ]
  },
  {
    n: 'Prise commandée',
    H: 372,
    el: [
      suF('L', 1, [
        [90, 34],
        [90, 52]
      ]),
      suC('dj', 90, 78, [1, 2], 'Q1', { num: '20 A' }),
      suF(
        2,
        3,
        [
          [90, 104],
          [90, 238]
        ],
        [
          [90, 146],
          [90, 238]
        ]
      ),
      suC('app', 90, 264, [3, 4], 'Box', { num: 'prise directe' }),
      suF(4, 'N', [
        [90, 290],
        [90, 342]
      ]),
      suF(
        2,
        5,
        [
          [90, 104],
          [90, 124],
          [224, 124],
          [224, 150]
        ],
        [
          [104, 124],
          [224, 124],
          [224, 150]
        ]
      ),
      suC('int', 224, 176, [5, 6], 'S1', { v: 'S1' }),
      suF(6, 7, [
        [224, 202],
        [224, 238]
      ]),
      suC('lampe', 224, 264, [7, 8], 'Lampe', { num: 'prise commandée' }),
      suF(8, 'N', [
        [224, 290],
        [224, 342]
      ])
    ],
    q: [
      {
        s: {},
        c: 'Box',
        q: 'S1 est ouvert. La box est branchée sur la prise directe. Suis son courant.',
        x: 'La prise directe ne passe *pas* par l’interrupteur : elle est toujours alimentée.'
      },
      {
        s: { S1: 1 },
        c: 'Lampe',
        q: 'On ferme S1. Suis le courant de la lampe de salon.',
        x: 'La prise commandée se câble comme une lampe : *la phase passe par S1*, le neutre va direct.'
      },
      {
        s: {},
        v: 1,
        q: 'S1 ouvert. Touche tous les traits où la phase est présente.',
        x: 'Du disjoncteur à la box, et jusqu’à l’entrée de S1. La prise commandée, elle, est sans phase.'
      },
      {
        s: { S1: 1 },
        k: 0,
        p: 1,
        q: 'Ni box, ni lampe. Aucune tension nulle part après l’arrivée. Quel trait est coupé ?',
        x: '0 V déjà à l’entrée du disjoncteur : le défaut est *en amont*. On ne démonte pas les prises, on remonte le courant.'
      },
      {
        r: ['Sur la prise directe', 'Sur la prise commandée', 'Peu importe'],
        q: 'Le client branche son congélateur. Sur laquelle ?',
        x: 'Sur la commandée, le premier qui éteint la lampe *dégivre le congélateur*. Et un congélateur mérite son propre circuit.'
      }
    ]
  },
  {
    n: 'Va-et-vient',
    H: 400,
    el: [
      suF('L', 1, [
        [160, 34],
        [160, 50]
      ]),
      suC('dj', 160, 76, [1, 2], 'Q1', { num: '16 A' }),
      suF(2, 3, [
        [160, 102],
        [160, 122]
      ]),
      suC('vv', 160, 148, [3, 'a', 'b'], 'S1', { v: 'S1' }),
      suF('a', 'c', [
        [134, 174],
        [134, 212]
      ]),
      suF('b', 'd', [
        [186, 174],
        [186, 212]
      ]),
      suC('vvb', 160, 238, [4, 'c', 'd'], 'S2', { v: 'S2' }),
      suF(4, 5, [
        [160, 264],
        [160, 286]
      ]),
      suC('lampe', 160, 312, [5, 6], 'H1'),
      suF(6, 'N', [
        [160, 338],
        [160, 370]
      ])
    ],
    q: [
      {
        s: {},
        c: 'H1',
        q: 'Les deux boutons sont du côté gauche. Suis le courant.',
        x: 'S1 et S2 choisissent *la même navette* : la lampe brille.'
      },
      {
        s: { S1: 1 },
        v: 1,
        q: 'Quelqu’un bascule S1. Touche tous les traits où la phase est présente.',
        x: 'La phase est partie sur la navette de droite, mais S2 attend sur celle de gauche. *Une navette est toujours sous tension*, même lampe éteinte.'
      },
      {
        s: { S1: 1, S2: 1 },
        c: 'H1',
        q: 'En haut de l’escalier, on bascule S2. Suis le courant.',
        x: 'Les deux boutons sont de nouveau d’accord, sur l’autre navette. Chacun peut allumer ou éteindre, *sans connaître l’autre*.'
      },
      {
        s: { S1: 1, S2: 1 },
        k: 5,
        p: 1,
        q: 'La lampe marche avec les boutons à gauche, jamais à droite. Voici les mesures à droite. Quel élément est en panne ?',
        x: '230 V au départ de la navette de droite, 0 à l’arrivée : *la navette est coupée*. Avec l’autre, tout marche : c’est ce qui trompe.'
      },
      {
        r: [
          'La phase sur le commun du premier, le retour lampe sur le commun du second',
          'La phase sur une navette',
          'Le neutre sur le commun du second'
        ],
        q: 'Où raccorde-t-on la phase et le retour lampe ?',
        x: 'Les bornes *communes* portent la phase d’un côté, le retour de l’autre. Entre les deux, seulement les navettes.'
      }
    ]
  },
  {
    n: 'Trois commandes, avec permutateur',
    H: 408,
    el: [
      suF('L', 1, [
        [160, 34],
        [160, 56]
      ]),
      suC('vv', 160, 82, [1, 'a', 'b'], 'S1', { v: 'S1' }),
      suF('a', 'c', [
        [134, 108],
        [134, 140]
      ]),
      suF('b', 'd', [
        [186, 108],
        [186, 140]
      ]),
      suC('perm', 160, 166, ['c', 'd', 'e', 'f'], 'S2', { v: 'S2' }),
      suF('e', 'g', [
        [134, 192],
        [134, 224]
      ]),
      suF('f', 'h', [
        [186, 192],
        [186, 224]
      ]),
      suC('vvb', 160, 250, [2, 'g', 'h'], 'S3', { v: 'S3' }),
      suF(2, 3, [
        [160, 276],
        [160, 300]
      ]),
      suC('lampe', 160, 326, [3, 4], 'H1'),
      suF(4, 'N', [
        [160, 352],
        [160, 378]
      ])
    ],
    q: [
      {
        s: {},
        c: 'H1',
        q: 'Tout est à gauche, le permutateur est droit. Suis le courant.',
        x: 'Le permutateur laisse passer chaque navette tout droit.'
      },
      {
        s: { S2: 1 },
        v: 1,
        q: 'On appuie au milieu du couloir : S2 *croise* les navettes. Où est la phase ?',
        x: 'La phase entre à gauche et ressort à droite. S3 attend à gauche : *lampe éteinte*. Un seul appui, de n’importe où, change l’état.'
      },
      {
        s: { S2: 1, S3: 1 },
        c: 'H1',
        q: 'On bascule S3. Suis le courant à travers le croisement.',
        x: 'Le permutateur ne coupe rien : il *échange* les deux navettes.'
      },
      {
        s: { S1: 1, S2: 1 },
        c: 'H1',
        q: 'S1 à droite, S2 croisé, S3 à gauche. Suis le courant.',
        x: 'De droite à gauche cette fois. Pour savoir si la lampe brille, on suit le trait : c’est plus sûr que de réfléchir.'
      },
      {
        r: [
          'Un permutateur de plus par commande, entre les deux va-et-vient',
          'Un va-et-vient de plus au bout',
          'Un interrupteur simple en série'
        ],
        q: 'Le client veut quatre commandes. Qu’ajoute-t-on ?',
        x: 'Les deux va-et-vient restent *aux extrémités*. Entre eux, autant de permutateurs que de commandes en plus. À partir de trois, un télérupteur est plus simple.'
      }
    ]
  },
  {
    n: 'Télérupteur',
    H: 384,
    el: [
      suF('L', 1, [
        [48, 34],
        [48, 52]
      ]),
      suC('dj', 48, 78, [1, 2], 'Q1', { num: '16 A' }),
      suF(2, 'b1', [
        [48, 104],
        [48, 140]
      ]),
      suF(
        2,
        'b2',
        [
          [48, 104],
          [48, 120],
          [130, 120],
          [130, 140]
        ],
        [
          [76, 120],
          [130, 120],
          [130, 140]
        ]
      ),
      suF(
        2,
        'b3',
        [
          [48, 104],
          [48, 120],
          [212, 120],
          [212, 140]
        ],
        [
          [146, 120],
          [212, 120],
          [212, 140]
        ]
      ),
      suF(
        2,
        'p1',
        [
          [48, 104],
          [48, 120],
          [304, 120],
          [304, 140]
        ],
        [
          [216, 120],
          [304, 120],
          [304, 140]
        ]
      ),
      suC('bp', 48, 166, ['b1', 'o1'], 'S1', { v: 'S1' }),
      suC('bp', 130, 166, ['b2', 'o2'], 'S2', { v: 'S2' }),
      suC('bp', 212, 166, ['b3', 'o3'], 'S3', { v: 'S3' }),
      suF(
        'o1',
        'a1',
        [
          [48, 192],
          [48, 212],
          [130, 212],
          [130, 244]
        ],
        [
          [48, 192],
          [48, 212],
          [114, 212]
        ]
      ),
      suF('o2', 'a1', [
        [130, 192],
        [130, 244]
      ]),
      suF(
        'o3',
        'a1',
        [
          [212, 192],
          [212, 212],
          [130, 212],
          [130, 244]
        ],
        [
          [212, 192],
          [212, 212],
          [146, 212]
        ]
      ),
      suC('bob', 130, 270, ['a1', 'a2'], 'KA', { num: 'A1  A2' }),
      suF('a2', 'N', [
        [130, 296],
        [130, 354]
      ]),
      suC('no', 304, 166, ['p1', 'p2'], 'KA', { v: 'KA', num: '1  2' }),
      suF('p2', 'h1', [
        [304, 192],
        [304, 244]
      ]),
      suC('lampe', 304, 270, ['h1', 'h2'], 'H1'),
      suF('h2', 'N', [
        [304, 296],
        [304, 354]
      ])
    ],
    q: [
      {
        s: { S2: 1 },
        c: 'KA',
        q: 'On appuie sur S2. Suis le courant *de commande*, jusqu’à la bobine et au neutre.',
        x: 'Une impulsion dans la bobine, et le contact change de position. Les poussoirs sont tous *en parallèle*.'
      },
      {
        s: { KA: 1 },
        c: 'H1',
        q: 'Le doigt est relâché, le contact est resté fermé. Suis le courant de la lampe.',
        x: 'Le contact tient *mécaniquement*, sans courant dans la bobine. Il faudra une autre impulsion pour l’ouvrir.'
      },
      {
        s: {},
        v: 1,
        q: 'Tout est au repos. Touche tous les traits où la phase est présente.',
        x: 'La phase attend devant *chaque poussoir* et devant le contact. Un boîtier de poussoir ouvert est donc sous tension, même la lampe éteinte.'
      },
      {
        s: { S1: 1 },
        k: 9,
        p: 1,
        q: 'S2 et S3 marchent, pas S1. On le tient appuyé. Quel élément est en panne ?',
        x: 'La phase sort du poussoir S1, mais n’arrive pas au fil commun : *le trait entre S1 et la bobine* est coupé.'
      },
      {
        r: [
          'En parallèle des autres : deux fils suffisent',
          'En série avec S3',
          'Entre la bobine et le neutre'
        ],
        q: 'Le client veut un quatrième poussoir. Comment le raccorder ?',
        x: 'Un poussoir de plus, c’est *la phase et le fil commun* des poussoirs. C’est toute la force du télérupteur.'
      },
      {
        r: [
          'Elle reste alimentée, bourdonne et chauffe',
          'Rien, la lampe reste allumée',
          'La lampe clignote'
        ],
        q: 'Un poussoir reste *coincé fermé*. Que devient la bobine ?',
        x: 'Une bobine de télérupteur est faite pour *des impulsions*. Alimentée en permanence, elle chauffe et finit par griller.'
      }
    ]
  },
  {
    n: 'Détecteur et marche forcée',
    H: 384,
    el: [
      suF('L', 1, [
        [70, 34],
        [70, 52]
      ]),
      suC('dj', 70, 78, [1, 2], 'Q1', { num: '16 A' }),
      suF(
        2,
        'd1',
        [
          [70, 104],
          [70, 244]
        ],
        [
          [70, 146],
          [70, 244]
        ]
      ),
      suC('app', 70, 270, ['d1', 'd2'], 'B1', { num: 'électronique' }),
      suF('d2', 'N', [
        [70, 296],
        [70, 354]
      ]),
      suF(
        2,
        'c1',
        [
          [70, 104],
          [70, 122],
          [190, 122],
          [190, 146]
        ],
        [
          [86, 122],
          [190, 122],
          [190, 146]
        ]
      ),
      suC('no', 190, 172, ['c1', 'c2'], 'B1', { v: 'B1', num: 'contact' }),
      suF(
        2,
        's1',
        [
          [70, 104],
          [70, 122],
          [290, 122],
          [290, 146]
        ],
        [
          [206, 122],
          [290, 122],
          [290, 146]
        ]
      ),
      suC('int', 290, 172, ['s1', 's2'], 'S1', { v: 'S1', num: 'forçage' }),
      suF('c2', 'h1', [
        [190, 198],
        [190, 244]
      ]),
      suF(
        's2',
        'h1',
        [
          [290, 198],
          [290, 220],
          [190, 220],
          [190, 244]
        ],
        [
          [290, 198],
          [290, 220],
          [206, 220]
        ]
      ),
      suC('lampe', 190, 270, ['h1', 'h2'], 'H1'),
      suF('h2', 'N', [
        [190, 296],
        [190, 354]
      ])
    ],
    q: [
      {
        s: {},
        c: 'B1',
        q: 'Personne ne passe. Le détecteur, lui, surveille. Suis le courant de *son électronique*.',
        x: 'Un détecteur trois fils a besoin *du neutre* pour vivre. C’est pour cela qu’il ne remplace pas toujours un simple interrupteur.'
      },
      {
        s: { B1: 1 },
        c: 'H1',
        q: 'Quelqu’un passe : le contact se ferme. Suis le courant de la lampe.',
        x: 'La phase traverse le contact du détecteur, puis la lampe.'
      },
      {
        s: { S1: 1 },
        c: 'H1',
        q: 'Personne ne passe, mais S1 est fermé. Suis le courant.',
        x: 'S1 est *en parallèle* du contact : il court-circuite le détecteur. La lampe reste allumée.'
      },
      {
        s: { S1: 1 },
        v: 1,
        q: 'S1 est toujours fermé. Où la phase est-elle présente ?',
        x: 'Elle revient jusqu’à *la sortie du détecteur*, par le trait de S1. Débrancher S1 ne suffit pas, couper Q1 oui.'
      },
      {
        r: [
          'La sortie du détecteur est sur la même borne que la phase',
          'Le détecteur est trop sensible',
          'La lampe est trop puissante'
        ],
        q: 'La lampe reste allumée *jour et nuit*, S1 ouvert et retiré. Première idée ?',
        x: 'Phase et retour lampe sur la même borne : *le contact ne sert plus à rien*. On relit le schéma collé au dos : L, N, et la sortie.'
      }
    ]
  },
  {
    n: 'VMC à deux vitesses',
    H: 372,
    el: [
      suF('L', 1, [
        [180, 34],
        [180, 52]
      ]),
      suC('dj', 180, 78, [1, 2], 'Q1', { num: '2 A' }),
      suF(2, 3, [
        [180, 104],
        [180, 128]
      ]),
      suC('vv', 180, 154, [3, 'a', 'b'], 'S1', { v: 'S1' }),
      suF('a', 'p', [
        [154, 180],
        [154, 204],
        [90, 204],
        [90, 232]
      ]),
      suF('b', 'g', [
        [206, 180],
        [206, 204],
        [270, 204],
        [270, 232]
      ]),
      suC('mot', 90, 258, ['p', 'n1'], 'PV', { num: 'petite' }),
      suC('mot', 270, 258, ['g', 'n2'], 'GV', { num: 'grande' }),
      suF('n1', 'N', [
        [90, 284],
        [90, 342]
      ]),
      suF('n2', 'N', [
        [270, 284],
        [270, 342]
      ])
    ],
    q: [
      {
        s: {},
        c: 'PV',
        q: 'Une journée ordinaire. Suis le courant du moteur.',
        x: 'La commutation choisit l’enroulement : ici *petite vitesse*, jour et nuit.'
      },
      {
        s: { S1: 1 },
        c: 'GV',
        q: 'On cuisine : grande vitesse. Suis le courant.',
        x: 'Le même fil arrive, mais il part vers *l’autre enroulement*. Jamais les deux à la fois.'
      },
      {
        s: { S1: 1 },
        v: 1,
        q: 'En grande vitesse, où la phase est-elle présente ?',
        x: 'Elle va jusqu’à l’enroulement GV. En fonctionnement réel, le trait PV peut aussi porter une tension *induite* par le moteur : on coupe Q1 avant de toucher.'
      },
      {
        s: {},
        k: 3,
        p: 1,
        q: 'La VMC est muette dans les deux positions. Voici les mesures. Quel élément est en panne ?',
        x: '230 V sur le commun, 0 sur la sortie choisie : *le commutateur* est à changer.'
      },
      {
        r: [
          'Aucune : une VMC ne s’arrête jamais',
          'Une position arrêt au milieu',
          'Un interrupteur dans les toilettes'
        ],
        q: 'Le client veut pouvoir l’éteindre le soir. Que prévois-tu ?',
        x: 'La ventilation est *permanente*. Pour l’entretien, on coupe au tableau.'
      }
    ]
  },
  {
    n: 'Volet roulant',
    H: 394,
    el: [
      suF('L', 1, [
        [180, 34],
        [180, 50]
      ]),
      suC('dj', 180, 76, [1, 2], 'Q1', { num: '16 A' }),
      suF(
        2,
        'm1',
        [
          [180, 102],
          [180, 120],
          [100, 120],
          [100, 140]
        ],
        [
          [166, 120],
          [100, 120],
          [100, 140]
        ]
      ),
      suF(
        2,
        'e1',
        [
          [180, 102],
          [180, 120],
          [260, 120],
          [260, 140]
        ],
        [
          [194, 120],
          [260, 120],
          [260, 140]
        ]
      ),
      suC('int', 100, 166, ['m1', 'm2'], 'S1', { v: 'MO', num: 'montée' }),
      suC('int', 260, 166, ['e1', 'e2'], 'S1', { v: 'DE', num: 'descente' }),
      suF('m2', 'm3', [
        [100, 192],
        [100, 214]
      ]),
      suF('e2', 'e3', [
        [260, 192],
        [260, 214]
      ]),
      suC('nf', 100, 240, ['m3', 'm4'], 'FCH', { v: 'FH', num: 'fin haute' }),
      suC('nf', 260, 240, ['e3', 'e4'], 'FCB', { v: 'FB', num: 'fin basse' }),
      suF('m4', 'm5', [
        [100, 266],
        [100, 288]
      ]),
      suF('e4', 'e5', [
        [260, 266],
        [260, 288]
      ]),
      suC('mot', 100, 314, ['m5', 'm6'], 'M haut', { num: 'enroulement' }),
      suC('mot', 260, 314, ['e5', 'e6'], 'M bas', { num: 'enroulement' }),
      suF('m6', 'N', [
        [100, 340],
        [100, 364]
      ]),
      suF('e6', 'N', [
        [260, 340],
        [260, 364]
      ])
    ],
    lien: [100, 260, 148],
    q: [
      {
        s: { MO: 1 },
        c: 'M haut',
        q: 'Le volet monte. Suis le courant.',
        x: 'Phase, commande, *fin de course haute*, enroulement de montée, neutre.'
      },
      {
        s: { MO: 1, FH: 1 },
        v: 1,
        q: 'Le volet est arrivé en haut, le doigt appuie encore. Où est la phase ?',
        x: 'La fin de course s’est ouverte : la phase s’arrête *dedans*, dans le tube. La borne de montée du moteur, elle, est toujours à 230 V.'
      },
      {
        s: { DE: 1, FH: 1 },
        c: 'M bas',
        q: 'On demande la descente. Suis le courant.',
        x: 'La fin de course *haute* est ouverte, mais ce n’est pas son chemin. La fin basse est fermée : le volet descend.'
      },
      {
        s: { MO: 1 },
        k: 8,
        p: 1,
        q: 'Le volet descend, mais ne remonte plus. Il est en bas. Quel élément est en panne ?',
        x: 'La fin de course haute devrait être *fermée* quand le volet est en bas. 230 V avant, 0 après : elle est bloquée ouverte, ou déréglée.'
      },
      {
        r: [
          'Un verrouillage : les deux touches ne peuvent pas se fermer ensemble',
          'Un fusible',
          'Un bouton plus grand'
        ],
        q: 'Que représente le trait pointillé entre les deux contacts ?',
        x: 'Les deux enroulements alimentés ensemble, le moteur force et grille. Le *verrouillage mécanique* l’empêche.'
      }
    ]
  },
  {
    n: 'Chauffe-eau en heures creuses',
    H: 424,
    el: [
      suF('L', 1, [
        [80, 34],
        [80, 52]
      ]),
      suC('dj', 80, 78, [1, 2], 'Q2', { num: '2 A' }),
      suF(2, 3, [
        [80, 104],
        [80, 148]
      ]),
      suC('no', 80, 174, [3, 4], 'C1 C2', { v: 'HC', num: 'compteur' }),
      suF(4, 5, [
        [80, 200],
        [80, 264]
      ]),
      suC('bob', 80, 290, [5, 6], 'KM1', { num: 'A1  A2' }),
      suF(6, 'N', [
        [80, 316],
        [80, 394]
      ]),
      suF('L', 7, [
        [240, 34],
        [240, 46]
      ]),
      suC('dj', 240, 72, [7, 8], 'Q1', { num: '20 A' }),
      suF(8, 9, [
        [240, 98],
        [240, 114]
      ]),
      suC('no', 240, 140, [9, 10], 'KM1', { v: 'KM', num: '1  2' }),
      suF(10, 11, [
        [240, 166],
        [240, 184]
      ]),
      suC('nf', 240, 210, [11, 12], 'TH', { v: 'CH', num: 'thermostat' }),
      suF(12, 13, [
        [240, 236],
        [240, 252]
      ]),
      suC('res', 240, 278, [13, 14], 'R', { num: 'résistance' }),
      suF(14, 15, [
        [240, 304],
        [240, 322]
      ]),
      suC('no', 240, 348, [15, 16], 'KM1 ', { v: 'KM', num: '3  4' }),
      suF(16, 'N', [
        [240, 374],
        [240, 394]
      ])
    ],
    q: [
      {
        s: { HC: 1, KM: 1 },
        c: 'KM1',
        q: '23 h 30 : le compteur ferme son contact. Suis le courant *de commande*.',
        x: 'Un tout petit courant, protégé par 2 A, suffit à faire coller le contacteur.'
      },
      {
        s: { HC: 1, KM: 1 },
        c: 'R',
        q: 'Le contacteur a collé. Suis maintenant le courant *de puissance*.',
        x: '13 A cette fois, par les contacts de puissance et le thermostat. Deux circuits, un seul appareil : *la commande décide, la puissance chauffe*.'
      },
      {
        s: { HC: 1, KM: 1, CH: 1 },
        v: 1,
        q: 'L’eau est chaude, le thermostat s’est ouvert. Où est la phase ?',
        x: 'La phase attend au thermostat. Et la bobine reste alimentée jusqu’à la fin des heures creuses : *contacteur collé, résistance froide*, c’est normal.'
      },
      {
        s: {},
        v: 1,
        q: 'Midi, heures pleines. Où la phase est-elle encore présente ?',
        x: 'Dans le tableau, à *deux endroits* : devant le contact du compteur et devant le contact de puissance. Pour travailler, on coupe Q1 *et* Q2.'
      },
      {
        s: { HC: 1 },
        k: 5,
        p: 1,
        q: 'Heures creuses. L’eau reste froide, le contacteur ne colle pas. Où est la panne ?',
        x: '230 V sur A1, 0 sur A2 : la bobine a tout ce qu’il lui faut, et rien ne bouge. *Elle est coupée.* À l’ohmmètre, hors tension : OL.'
      },
      {
        r: [
          'La puissance est bonne, la panne est côté commande',
          'La résistance est morte',
          'Le thermostat est déréglé'
        ],
        q: 'En *marche forcée*, l’eau chauffe. En automatique, jamais. Que sais-tu ?',
        x: 'La marche forcée ferme les contacts à la main. Donc la puissance va bien : la panne est *avant la bobine*, Q2, contact du compteur ou fil.'
      }
    ]
  },
  {
    n: 'Marche, arrêt et auto-maintien',
    H: 400,
    el: [
      suF('L', 1, [
        [120, 34],
        [120, 48]
      ]),
      suC('ther', 120, 74, [1, 2], 'F1', { v: 'F1', num: '95  96' }),
      suF(2, 3, [
        [120, 100],
        [120, 118]
      ]),
      suC('bpn', 120, 144, [3, 4], 'S0', { v: 'S0', num: 'arrêt' }),
      suF(
        4,
        5,
        [
          [120, 170],
          [120, 204]
        ],
        [
          [120, 188],
          [120, 204]
        ]
      ),
      suF(
        4,
        6,
        [
          [120, 170],
          [120, 186],
          [230, 186],
          [230, 204]
        ],
        [
          [136, 186],
          [230, 186],
          [230, 204]
        ]
      ),
      suC('bp', 120, 230, [5, 7], 'S1', { v: 'S1', num: 'marche' }),
      suC('no', 230, 230, [6, 8], 'KM1', { v: 'KM', num: '13  14' }),
      suF(7, 9, [
        [120, 256],
        [120, 292]
      ]),
      suF(
        8,
        9,
        [
          [230, 256],
          [230, 274],
          [120, 274],
          [120, 292]
        ],
        [
          [230, 256],
          [230, 274],
          [136, 274]
        ]
      ),
      suC('bob', 120, 318, [9, 10], 'KM1', { num: 'A1  A2' }),
      suF(10, 'N', [
        [120, 344],
        [120, 370]
      ])
    ],
    q: [
      {
        s: { S1: 1, KM: 1 },
        c: 'KM1',
        q: 'On appuie sur marche. Suis le courant *par le bouton S1*.',
        via: 'S1',
        x: 'Relais thermique, arrêt, marche, bobine : le contacteur colle.'
      },
      {
        s: { KM: 1 },
        c: 'KM1',
        q: 'Le doigt a relâché S1. La machine tourne toujours. Par où passe le courant ?',
        x: 'Par *13-14*, le contact du contacteur lui-même. Il se maintient tout seul : c’est l’auto-maintien.'
      },
      {
        s: { S0: 1 },
        v: 1,
        q: 'On appuie sur *arrêt*. Où la phase est-elle encore présente ?',
        x: 'S0 a ouvert la boucle : la bobine lâche, 13-14 s’ouvre. On relâche S0, et rien ne repart : *il faut un nouvel appui sur marche*.'
      },
      {
        s: { F1: 1 },
        v: 1,
        q: 'Le moteur a trop forcé : le relais thermique s’est déclenché. Où est la phase ?',
        x: 'Elle s’arrête à *95*. On peut appuyer sur marche toute la journée. On cherche pourquoi le moteur force, puis on réarme.'
      },
      {
        s: { S1: 1 },
        k: 5,
        p: 1,
        q: 'On tient marche enfoncé : rien. Trouve l’élément en panne.',
        x: 'La phase sort de S0 et n’arrive pas sur S1 : *le trait entre les deux* est coupé. Une vis de bornier, souvent.'
      },
      {
        r: [
          'Le contact 13-14 n’est pas raccordé, ou il est mort',
          'Le bouton arrêt est coincé',
          'La bobine est coupée'
        ],
        q: 'La machine tourne *tant qu’on appuie*, puis s’arrête. Que soupçonnes-tu ?',
        x: 'La bobine marche, l’arrêt aussi. Il ne manque que *le maintien* : le chemin par 13-14.'
      }
    ]
  },
  {
    n: 'Moteur à deux sens de marche',
    H: 396,
    el: [
      suF('L', 1, [
        [60, 34],
        [60, 48]
      ]),
      suC('bpn', 60, 74, [1, 2], 'S0', { v: 'S0', num: 'arrêt' }),
      suF(
        2,
        'a',
        [
          [60, 100],
          [60, 132]
        ],
        [
          [60, 118],
          [60, 132]
        ]
      ),
      suF(
        2,
        'b',
        [
          [60, 100],
          [60, 116],
          [125, 116],
          [125, 132]
        ],
        [
          [74, 116],
          [125, 116],
          [125, 132]
        ]
      ),
      suF(
        2,
        'c',
        [
          [60, 100],
          [60, 116],
          [225, 116],
          [225, 132]
        ],
        [
          [140, 116],
          [225, 116],
          [225, 132]
        ]
      ),
      suF(
        2,
        'd',
        [
          [60, 100],
          [60, 116],
          [295, 116],
          [295, 132]
        ],
        [
          [240, 116],
          [295, 116],
          [295, 132]
        ]
      ),
      suC('bp', 60, 158, ['a', 'e'], 'S1', { v: 'S1', num: 'avant' }),
      suC('no', 125, 158, ['b', 'f'], 'KM1', { v: 'K1', num: '13  14' }),
      suC('bp', 225, 158, ['c', 'g'], 'S2', { v: 'S2', num: 'arrière' }),
      suC('no', 295, 158, ['d', 'h'], 'KM2', { v: 'K2', num: '13  14' }),
      suF('e', 'i', [
        [60, 184],
        [60, 218]
      ]),
      suF(
        'f',
        'i',
        [
          [125, 184],
          [125, 202],
          [60, 202],
          [60, 218]
        ],
        [
          [125, 184],
          [125, 202],
          [76, 202]
        ]
      ),
      suF('g', 'j', [
        [225, 184],
        [225, 218]
      ]),
      suF(
        'h',
        'j',
        [
          [295, 184],
          [295, 202],
          [225, 202],
          [225, 218]
        ],
        [
          [295, 184],
          [295, 202],
          [241, 202]
        ]
      ),
      suC('nf', 60, 244, ['i', 'k'], 'KM2', { v: 'K2', num: '21  22' }),
      suC('nf', 225, 244, ['j', 'l'], 'KM1', { v: 'K1', num: '21  22' }),
      suF('k', 'm', [
        [60, 270],
        [60, 290]
      ]),
      suF('l', 'n', [
        [225, 270],
        [225, 290]
      ]),
      suC('bob', 60, 316, ['m', 'o'], 'KM1', { num: 'A1  A2' }),
      suC('bob', 225, 316, ['n', 'p'], 'KM2', { num: 'A1  A2' }),
      suF('o', 'N', [
        [60, 342],
        [60, 366]
      ]),
      suF('p', 'N', [
        [225, 342],
        [225, 366]
      ])
    ],
    q: [
      {
        s: { S1: 1, K1: 1 },
        via: 'S1',
        c: 'KM1',
        q: 'On appuie sur *avant*. Suis le courant, par le bouton, jusqu’à la bobine KM1.',
        x: 'Il passe par *21-22 de KM2*, fermé tant que KM2 est au repos. C’est le verrouillage électrique.'
      },
      {
        s: { K1: 1 },
        v: 1,
        q: 'Le moteur tourne en avant, plus personne n’appuie. Où est la phase ?',
        x: 'KM1 se maintient par son 13-14. Côté arrière, la phase attend devant S2 et devant le 13-14 de KM2.'
      },
      {
        s: { K1: 1, S2: 1 },
        v: 1,
        q: 'Marche avant, et quelqu’un appuie sur *arrière*. Où va la phase ?',
        x: 'Elle passe S2, mais bute sur *21-22 de KM1*, ouvert. Sans ce contact, les deux contacteurs colleraient : court-circuit entre phases.'
      },
      {
        s: { K2: 1 },
        c: 'KM2',
        q: 'Après un arrêt, on est reparti en arrière. Suis le courant de maintien.',
        x: '13-14 de KM2, puis 21-22 de KM1, puis la bobine. Chaque sens *vérifie que l’autre dort*.'
      },
      {
        s: { S2: 1 },
        k: 15,
        p: 1,
        q: 'La marche avant fonctionne. En arrière, rien. Trouve l’élément en panne.',
        x: 'KM1 est au repos : son contact 21-22 devrait être fermé. 230 V avant, 0 après : *ce contact est mort*, et c’est KM1 qu’on remplace.'
      },
      {
        r: ['Deux phases échangées par KM2', 'Le neutre inversé', 'Trois phases décalées'],
        q: 'Côté puissance, qu’est-ce qui fait tourner le moteur à l’envers ?',
        x: 'KM2 *croise deux phases*. D’où le danger si les deux collent ensemble.'
      }
    ]
  },
  {
    n: 'Démarrage étoile-triangle',
    H: 440,
    el: [
      suF('L', 1, [
        [50, 34],
        [50, 46]
      ]),
      suC('bpn', 50, 72, [1, 2], 'S0', { v: 'S0', num: 'arrêt' }),
      suF(
        2,
        'a',
        [
          [50, 98],
          [50, 128]
        ],
        [
          [50, 114],
          [50, 128]
        ]
      ),
      suF(
        2,
        'b',
        [
          [50, 98],
          [50, 112],
          [115, 112],
          [115, 128]
        ],
        [
          [64, 112],
          [115, 112],
          [115, 128]
        ]
      ),
      suC('bp', 50, 154, ['a', 'c'], 'S1', { v: 'S1', num: 'marche' }),
      suC('no', 115, 154, ['b', 'd'], 'KM1', { v: 'K1', num: '13  14' }),
      suF(
        'd',
        'c',
        [
          [115, 180],
          [115, 194],
          [50, 194]
        ],
        [
          [115, 180],
          [115, 194],
          [66, 194]
        ]
      ),
      suF(
        'c',
        'e',
        [
          [50, 180],
          [50, 330]
        ],
        [
          [50, 212],
          [50, 330]
        ]
      ),
      suC('bob', 50, 356, ['e', 'f'], 'KM1', { num: 'ligne' }),
      suF('f', 'N', [
        [50, 382],
        [50, 410]
      ]),
      suF(
        'c',
        'g',
        [
          [50, 180],
          [50, 194],
          [190, 194],
          [190, 210]
        ],
        [
          [132, 194],
          [190, 194],
          [190, 210]
        ]
      ),
      suF(
        'c',
        'h',
        [
          [50, 180],
          [50, 194],
          [290, 194],
          [290, 210]
        ],
        [
          [206, 194],
          [290, 194],
          [290, 210]
        ]
      ),
      suC('nf', 190, 236, ['g', 'i'], 'KT', { v: 'KT', num: '55  56' }),
      suC('no', 290, 236, ['h', 'j'], 'KT', { v: 'KT', num: '67  68' }),
      suF('i', 'k', [
        [190, 262],
        [190, 274]
      ]),
      suF('j', 'l', [
        [290, 262],
        [290, 274]
      ]),
      suC('nf', 190, 300, ['k', 'm'], 'KM3', { v: 'K3', num: '21  22' }),
      suC('nf', 290, 300, ['l', 'n'], 'KM2', { v: 'K2', num: '21  22' }),
      suF('m', 'o', [
        [190, 326],
        [190, 338]
      ]),
      suF('n', 'p', [
        [290, 326],
        [290, 338]
      ]),
      suC('bob', 190, 364, ['o', 'q'], 'KM2', { num: 'étoile' }),
      suC('bob', 290, 364, ['p', 'r'], 'KM3', { num: 'triangle' }),
      suF('q', 'N', [
        [190, 390],
        [190, 410]
      ]),
      suF('r', 'N', [
        [290, 390],
        [290, 410]
      ])
    ],
    q: [
      {
        s: { S1: 1, K1: 1, K2: 1 },
        via: 'S1',
        c: 'KM2',
        q: 'On appuie sur marche. Suis le courant jusqu’à la bobine *étoile*, par le bouton.',
        x: 'Le temporisé 55-56 est encore fermé, et KM3 au repos : *étoile d’abord*, pour démarrer en douceur.'
      },
      {
        s: { K1: 1, KT: 1, K3: 1 },
        c: 'KM3',
        q: 'Quelques secondes plus tard, KT a basculé. Suis le courant de la bobine *triangle*.',
        x: '67-68 s’est fermé, KM2 est retombé, son 21-22 aussi : *triangle*. Le moteur a toute sa puissance.'
      },
      {
        s: { K1: 1, KT: 1, K3: 1 },
        v: 1,
        q: 'En marche normale, en triangle. Où la phase est-elle présente ?',
        x: 'Côté étoile, elle s’arrête à 55-56, ouvert par la temporisation. *Double sécurité* : 21-22 de KM3 est ouvert aussi.'
      },
      {
        s: { K1: 1, KT: 1 },
        k: 17,
        p: 1,
        q: 'KT a basculé, mais le moteur reste sans couplage et ralentit. Trouve l’élément en panne.',
        x: 'KM2 est retombé, son contact 21-22 devrait laisser passer. 230 V avant, 0 après : *contact mort*, KM3 ne colle jamais.'
      },
      {
        r: [
          'Diviser par trois le courant de démarrage',
          'Faire tourner le moteur plus vite',
          'Se passer de relais thermique'
        ],
        q: 'À quoi sert ce montage ?',
        x: 'En étoile, le courant en ligne est *trois fois plus faible* qu’en triangle. Le couple aussi : la machine doit démarrer à vide.'
      }
    ]
  }
];
