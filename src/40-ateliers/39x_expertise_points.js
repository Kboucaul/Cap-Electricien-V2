/**
 * Labo d'expertise : ce qu'on contrôle dans une installation, et ce qu'on peut y trouver.
 *
 * XE_P[id] : { n quoi, ou pièce, d domaine (1 à 6, 0 : au-delà), q ce qu'on cherche, ap bon outil, alt outils admis, pq pourquoi cet outil,
 *   v: [ { g gravité, a:[dessin, réglages], me mesure (comme dans les films), r ce qu'on lit, x explication, t travaux } ] }
 * Gravité : 0 bon · 1 à refaire · 2 danger, on coupe.
 */
const XE_D = [
  ['Au-delà des six points', 'Isolement, fuites, tension : ce qu’un bon électricien regarde en plus.'],
  ['Coupure générale', 'Un seul geste pour tout couper, facile à atteindre.'],
  ['Différentiel et terre', 'Un différentiel adapté, et une vraie prise de terre.'],
  ['Surintensités', 'Chaque fil protégé par le bon calibre.'],
  ['Salle de bains', 'Les volumes et la liaison équipotentielle.'],
  ['Contacts directs', 'Rien de nu à portée de main.'],
  ['Matériel vétuste ou inadapté', 'Ce qui n’a plus sa place dans un logement.']
];
/** La valise : id → [nom, ce que l'outil dit]. Les ids sont ceux des tutos quand il y en a un. */
const XE_O = {
  oeil: ['Mes yeux', 'regarde, sans rien mesurer'],
  metre: ['Mètre ruban', 'donne une distance ou une hauteur'],
  vat: ['VAT', 'dit s’il reste de la tension'],
  multi: ['Multimètre', 'lit une tension, ou une résistance hors tension'],
  pince: ['Pince', 'lit le courant qui passe dans un fil'],
  fuite: ['Pince de fuite', 'lit ce qui s’échappe vers la terre'],
  conti: ['Contrôleur : continuité', 'vérifie un fil de terre, d’un bout à l’autre'],
  isol: ['Contrôleur : isolement', 'cherche un isolant blessé, sous 500 volts'],
  diff: ['Contrôleur : différentiel', 'chronomètre la coupure à 30 milliampères'],
  boucle: ['Contrôleur : terre', 'mesure la prise de terre, sans piquet'],
  therm: ['Caméra thermique', 'montre ce qui chauffe'],
  mural: ['Détecteur de câbles', 'cherche un câble dans un mur']
};

const XE_P = {
  // ---------- 1. coupure générale
  acces: {
    n: 'La coupure générale',
    ou: 'ent',
    d: 1,
    q: 'En cas de problème, peut-on tout couper vite, sans escabeau ?',
    ap: 'metre',
    alt: ['oeil'],
    pq: 'Une manette de coupure doit s’atteindre : entre 0,90 m et 1,80 m du sol, sans rien déplacer.',
    v: [
      {
        g: 0,
        a: ['xagcp', { h: '1,30 m', lab: 'dégagé, dans l’entrée' }],
        r: '1,30 m du sol, rien devant.',
        x: 'À portée de main, dans l’entrée : même un enfant à qui on l’a montré peut tout couper.'
      },
      {
        g: 1,
        a: ['xagcp', { ob: 1, h: '2,05 m', lab: 'derrière une armoire' }],
        r: '2,05 m du sol, derrière une armoire.',
        x: 'Le jour où il faut couper, il faudra d’abord vider une armoire. On dégage l’accès, ou on déplace la coupure.',
        t: 'Rendre la coupure générale accessible'
      }
    ]
  },
  coupe: {
    n: 'Coupe-t-elle vraiment tout ?',
    ou: 'gar',
    d: 1,
    q: 'Général baissé, reste-t-il de la tension quelque part ?',
    ap: 'vat',
    pq: 'Seul un VAT, testé avant et après, prouve l’absence de tension.',
    v: [
      {
        g: 0,
        a: [
          'bornier',
          {
            t: 'Circuit du garage',
            f: [
              ['L', 'L'],
              ['N', 'N'],
              ['PE', 'T']
            ]
          }
        ],
        me: { t: 'VAT', a: 'L', b: 'N', v: '0', n: 'Général baissé', at: '0 V', ok: true },
        r: 'Rien sur aucun conducteur.',
        x: 'Tout est mort, partout. La coupure générale fait son travail.'
      },
      {
        g: 2,
        a: [
          'bornier',
          {
            t: 'Circuit du garage',
            f: [
              ['L', 'L'],
              ['N', 'N'],
              ['PE', 'T']
            ]
          }
        ],
        me: { t: 'VAT', a: 'L', b: 'N', v: '230', n: 'Général baissé', at: '0 V', ok: false },
        r: '230 volts, alors que tout est baissé !',
        x: 'Quelqu’un a branché ce circuit avant la coupure générale. Le prochain qui se croira en sécurité touchera du 230 volts.',
        t: 'Reprendre ce circuit en aval de la coupure générale'
      }
    ]
  },
  // ---------- 2. différentiel et terre
  ddr: {
    n: 'Le différentiel des prises',
    ou: 'ent',
    d: 2,
    q: 'Quelle sensibilité protège les prises ?',
    ap: 'oeil',
    pq: 'C’est écrit dessus : il suffit de lire la face avant.',
    v: [
      {
        g: 0,
        a: ['xddr', { s: '30 mA', t: 'A', sur: 'prises et lave-linge' }],
        r: '30 milliampères, type A.',
        x: '30 milliampères : la sensibilité qui protège une personne. Le type A convient aux circuits du lave-linge et de la plaque.'
      },
      {
        g: 1,
        a: ['xddr', { s: '300 mA', t: 'AC', ko: 1, sur: 'seul différentiel du tableau' }],
        r: '300 milliampères, et aucun 30.',
        x: '300 milliampères limitent le risque d’incendie, mais ne protègent pas quelqu’un qui touche un fil. Il faut du 30 mA devant tous les circuits.',
        t: 'Poser des différentiels 30 mA'
      }
    ]
  },
  essai: {
    n: 'Le différentiel coupe-t-il ?',
    ou: 'sej',
    d: 2,
    q: 'À 30 milliampères, en combien de temps coupe-t-il ?',
    ap: 'diff',
    pq: 'Le bouton T dit seulement que le mécanisme bouge. Le contrôleur crée la vraie fuite et mesure le temps.',
    v: [
      {
        g: 0,
        a: ['prise', {}],
        me: {
          t: 'D',
          a: 'L',
          b: 'T',
          v: '26',
          n: 'Temps de coupure à 30 mA',
          at: 'moins de 300 ms',
          ok: true
        },
        r: 'Il coupe en 26 millisecondes.',
        x: 'Bien en dessous des 300 millisecondes permises.'
      },
      {
        g: 2,
        a: ['prise', {}],
        me: {
          t: 'D',
          a: 'L',
          b: 'T',
          v: '>300',
          n: 'Temps de coupure à 30 mA',
          at: 'moins de 300 ms',
          ok: false
        },
        r: 'Il ne coupe pas.',
        x: 'Le voyant est vert, la manette est en haut, et il ne protège personne. C’est pire que rien : tout le monde lui fait confiance.',
        t: 'Remplacer le différentiel aujourd’hui'
      }
    ]
  },
  terre: {
    n: 'La prise de terre',
    ou: 'ext',
    d: 2,
    q: 'Est-elle assez bonne pour le différentiel de branchement, un 500 mA ?',
    ap: 'boucle',
    pq: 'On cherche la résistance avec le sol. La continuité ne dit que l’état du fil.',
    v: [
      {
        g: 0,
        a: ['terre', {}],
        me: { t: 'T', a: 'a', v: '48', n: 'Boucle de terre', at: 'moins de 100 Ω', ok: true },
        r: '48 ohms.',
        x: '50 volts ÷ 0,5 ampère : 100 ohms au plus. À 48, on a de la marge, même en été.'
      },
      {
        g: 1,
        a: ['terre', {}],
        me: { t: 'T', a: 'a', v: '340', n: 'Boucle de terre', at: 'moins de 100 Ω', ok: false },
        r: '340 ohms.',
        x: 'Avec 500 mA, une carcasse pourrait monter à 170 volts avant que ça coupe. Il faut améliorer la terre, et du 30 mA partout en attendant.',
        t: 'Refaire ou améliorer la prise de terre'
      }
    ]
  },
  prise: {
    n: 'La terre d’une prise',
    ou: 'chb',
    d: 2,
    q: 'La broche est là. Est-elle reliée à quelque chose ?',
    ap: 'conti',
    pq: 'Une broche ne prouve rien. On mesure le fil, de la prise jusqu’à la barrette.',
    v: [
      {
        g: 0,
        a: ['borne', {}],
        me: {
          t: 'C',
          a: 'T',
          v: '0,4',
          n: 'Terre de la prise vers le tableau',
          at: 'moins de 2 Ω',
          ok: true
        },
        r: '0,4 ohm.',
        x: 'Le fil de terre arrive, et il est bien serré.'
      },
      {
        g: 1,
        a: ['tissu', { terre: 0, lab: 'rien derrière la broche' }],
        me: null,
        r: 'Pas de continuité : aucun fil n’arrive.',
        x: 'Une prise avec une broche qui ne sert à rien. Celui qui branche un appareil en métal se croit protégé. On tire une terre, ou une ligne neuve.',
        t: 'Relier la terre des prises'
      }
    ]
  },
  linge: {
    n: 'La terre du lave-linge',
    ou: 'gar',
    d: 2,
    q: 'Sa carcasse est en métal, et le sol est humide.',
    ap: 'conti',
    pq: 'On vérifie que la carcasse est reliée à la terre, d’un bout à l’autre.',
    v: [
      {
        g: 0,
        a: ['borne', {}],
        me: { t: 'C', a: 'T', v: '0,5', n: 'Carcasse vers la barrette', at: 'moins de 2 Ω', ok: true },
        r: '0,5 ohm.',
        x: 'S’il y a un défaut dans la machine, il partira par la terre et le différentiel coupera.'
      },
      {
        g: 2,
        a: ['borne', {}],
        me: { t: 'C', a: 'T', v: '>999', n: 'Carcasse vers la barrette', at: 'moins de 2 Ω', ok: false },
        r: 'Aucune continuité.',
        x: 'Une machine en métal, de l’eau, et pas de terre : au premier défaut, c’est la personne qui servira de fil de terre. On débranche tout de suite.',
        t: 'Rétablir la terre du lave-linge'
      }
    ]
  },
  eau: {
    n: 'Les tuyaux à la terre',
    ou: 'gar',
    d: 2,
    q: 'Eau et gaz en métal : sont-ils reliés à la terre de la maison ?',
    ap: 'conti',
    pq: 'La liaison équipotentielle principale relie tout ce qui entre en métal dans la maison.',
    v: [
      {
        g: 0,
        a: ['barre', {}],
        r: '0,3 ohm entre le tuyau et la barrette.',
        x: 'Tout ce qui est en métal est au même potentiel : aucune tension ne peut apparaître entre deux tuyaux.'
      },
      {
        g: 1,
        a: ['terre', { ouv: 1, lab: 'le tuyau n’est relié à rien' }],
        r: 'Aucune liaison.',
        x: 'Un défaut sur la chaudière pourrait mettre les tuyaux sous tension par rapport au reste. On relie, à l’entrée de la maison.',
        t: 'Créer la liaison équipotentielle principale'
      }
    ]
  },
  borne: {
    n: 'Le différentiel de la borne',
    ou: 'gar',
    d: 2,
    q: 'Une voiture électrique charge ici. Le bon type ?',
    ap: 'oeil',
    pq: 'Le type est écrit sur l’appareil, à côté d’un petit dessin.',
    v: [
      {
        g: 0,
        a: ['xddr', { s: '30 mA', t: 'F', sur: 'borne de recharge' }],
        r: '30 mA, type F, pour elle seule.',
        x: 'Une ligne et un différentiel dédiés, d’un type accepté par la notice de la borne.'
      },
      {
        g: 1,
        a: ['xddr', { s: '30 mA', t: 'AC', kt: 1, sur: 'borne de recharge' }],
        r: '30 mA, mais type AC.',
        x: 'Une voiture en charge peut créer des courants de défaut avec du continu. Un type AC ne les voit pas, et peut même se bloquer. La notice de la borne donne le type à poser : A, F ou B.',
        t: 'Remplacer par un différentiel du type demandé'
      }
    ]
  },
  // ---------- 3. surintensités
  calibre: {
    n: 'Calibre et section',
    ou: 'ent',
    d: 3,
    q: 'Le disjoncteur va-t-il avec la grosseur des fils ?',
    ap: 'oeil',
    pq: 'On lit le calibre sur l’appareil, et on regarde la section des fils qui en partent.',
    v: [
      {
        g: 0,
        a: ['disj', { c: 'C16', lab: 'fils de 1,5 mm²' }],
        r: '16 ampères sur du 1,5 mm².',
        x: 'C’est la limite pour du 1,5 mm². Le fil est protégé.'
      },
      {
        g: 2,
        a: ['disj', { c: 'C32', lab: 'fils de 1,5 mm²' }],
        r: '32 ampères sur du 1,5 mm² !',
        x: 'Le fil peut porter deux fois trop de courant sans que rien ne coupe. Il chauffera dans le mur. On remet un 16 ampères avant de partir.',
        t: 'Remplacer le 32 A par un 16 A'
      }
    ]
  },
  charge: {
    n: 'Le circuit de la cuisine',
    ou: 'cui',
    d: 3,
    q: 'Le midi, combien d’ampères passent dans ce circuit de 20 A ?',
    ap: 'pince',
    pq: 'La pince lit le courant sans rien couper, avec les appareils en marche.',
    v: [
      {
        g: 0,
        a: ['cable', { t: 'bon' }],
        me: { t: 'A', a: 'L', v: '12,6', n: 'Four, bouilloire et hotte', at: 'moins de 20 A', ok: true },
        r: '12,6 ampères.',
        x: 'Loin des 20 ampères. Les appareils sont bien répartis.'
      },
      {
        g: 1,
        a: ['cable', { t: 'chaud' }],
        me: { t: 'A', a: 'L', v: '24,8', n: 'Four, bouilloire, friteuse', at: 'moins de 20 A', ok: false },
        r: '24,8 ampères.',
        x: 'Il ne saute pas encore, mais le câble chauffe tous les midis. Le four doit avoir son propre circuit.',
        t: 'Créer un circuit dédié pour le four'
      }
    ]
  },
  serrage: {
    n: 'Les bornes du tableau',
    ou: 'ent',
    d: 3,
    q: 'Plaque allumée depuis vingt minutes : quelque chose chauffe-t-il ?',
    ap: 'therm',
    pq: 'Une borne desserrée ne se voit pas à l’œil. Elle chauffe, et la caméra la montre sans rien toucher.',
    v: [
      {
        g: 0,
        a: ['xtherm', { ch: 0 }],
        r: 'Toutes les bornes vers 31 °C.',
        x: 'Des éléments identiques, des températures identiques : rien à signaler.'
      },
      {
        g: 2,
        a: ['xtherm', { ch: 1 }],
        r: '78 °C sur une borne, 31 sur les autres.',
        x: 'Un mauvais serrage. C’est comme ça que commencent les feux de tableau. On coupe, on recoupe le fil, on resserre au couple.',
        t: 'Refaire la connexion et serrer au couple'
      }
    ]
  },
  fusible: {
    n: 'Les protections du vieux tableau',
    ou: 'ent',
    d: 3,
    q: 'Qu’y a-t-il derrière ce petit couvercle ?',
    ap: 'oeil',
    pq: 'On coupe, on ouvre, on regarde.',
    v: [
      {
        g: 0,
        a: ['xfus', { e: 'disj', lab: 'un disjoncteur divisionnaire' }],
        r: 'Un disjoncteur récent.',
        x: 'Il protège, et il se réarme sans rien bricoler.'
      },
      {
        g: 1,
        a: ['xfus', { e: 'fil', lab: 'un simple fil tendu' }],
        r: 'Un porte-fusible à fil, à recharger soi-même.',
        x: 'On y tend le fil qu’on a sous la main, souvent trop gros. Plus personne ne sait à combien il coupe. On remplace par des disjoncteurs.',
        t: 'Remplacer les porte-fusibles à fil'
      }
    ]
  },
  // ---------- 4. salle de bains
  volume: {
    n: 'La prise près de la douche',
    ou: 'sdb',
    d: 4,
    q: 'Est-elle assez loin ?',
    ap: 'metre',
    pq: 'Les volumes se mesurent. À l’œil, on se trompe toujours de quelques centimètres.',
    v: [
      {
        g: 0,
        a: ['volumes', { x: 82, lab: 'hors volume' }],
        r: '82 centimètres du bord.',
        x: 'Au-delà de 60 centimètres : elle est hors volume. Il faut quand même un 30 mA devant.'
      },
      {
        g: 1,
        a: ['volumes', { x: 42, lab: 'dans le volume 2' }],
        r: '42 centimètres du bord.',
        x: 'Volume 2 : aucune prise ordinaire n’y est admise. On la recule à plus de 60 centimètres.',
        t: 'Déplacer la prise hors volume'
      }
    ]
  },
  les: {
    n: 'La liaison cachée',
    ou: 'sdb',
    d: 4,
    q: 'Tuyaux, bac en métal, chauffage : sont-ils tous reliés entre eux ?',
    ap: 'conti',
    pq: 'La liaison équipotentielle est souvent derrière un carreau. On la prouve en la mesurant.',
    v: [
      {
        g: 0,
        a: ['borne', {}],
        me: { t: 'C', a: 'T', v: '0,2', n: 'Tuyau et terre de la pièce', at: 'moins de 2 Ω', ok: true },
        r: '0,2 ohm partout.',
        x: 'Mouillé, pieds nus, on peut toucher deux choses à la fois : elles sont au même potentiel.'
      },
      {
        g: 1,
        a: ['borne', {}],
        me: { t: 'C', a: 'T', v: '>999', n: 'Tuyau et terre de la pièce', at: 'moins de 2 Ω', ok: false },
        r: 'Le chauffage n’est relié à rien.',
        x: 'Entre le chauffage et le robinet, une tension peut apparaître. Là où la peau est mouillée, c’est le pire endroit. On crée la liaison.',
        t: 'Créer la liaison équipotentielle de la salle de bains'
      }
    ]
  },
  bain: {
    n: 'La lampe de la baignoire',
    ou: 'sdb',
    d: 4,
    q: 'Peut-elle être là ?',
    ap: 'oeil',
    alt: ['metre'],
    pq: 'On regarde ce que c’est, et ce qui est écrit dessus : l’indice de protection et la classe.',
    v: [
      {
        g: 0,
        a: ['xlum', { lab: 'au-dessus de 2,25 m, IPX5' }],
        r: 'Un spot IPX5, classe II, à 2,40 m.',
        x: 'Hors de portée, étanche, à double isolation. Rien à redire.'
      },
      {
        g: 2,
        a: ['xlum', { ko: 1, lab: 'une ampoule nue, à portée de main' }],
        r: 'Une ampoule sur un fil, à 1,70 m.',
        x: 'Debout dans la baignoire, mouillé, on la touche. On coupe ce circuit et on la dépose tout de suite.',
        t: 'Déposer l’ampoule, poser un luminaire adapté'
      }
    ]
  },
  // ---------- 5. contacts directs
  capot: {
    n: 'La façade du tableau',
    ou: 'ent',
    d: 5,
    q: 'Peut-on toucher du cuivre sans outil ?',
    ap: 'oeil',
    pq: 'On regarde. Et on garde ses doigts pour soi.',
    v: [
      {
        g: 0,
        a: ['xcapot', { lab: 'les places vides sont bouchées' }],
        r: 'Capot en place, obturateurs posés.',
        x: 'Aucun doigt ne peut passer, même un petit.'
      },
      {
        g: 2,
        a: ['xcapot', { ko: 1, lab: 'du cuivre sous tension' }],
        r: 'Deux obturateurs manquent : on voit les barres.',
        x: 'Un enfant y passe la main. Deux obturateurs à quelques euros, et on les pose avant de partir.',
        t: 'Poser les obturateurs manquants'
      }
    ]
  },
  casse: {
    n: 'La prise derrière le canapé',
    ou: 'sej',
    d: 5,
    q: 'Dans quel état est-elle ?',
    ap: 'oeil',
    pq: 'Il faut déplacer le canapé, et regarder.',
    v: [
      {
        g: 0,
        a: ['xprise', { lab: 'intacte' }],
        r: 'Entière, bien fixée.',
        x: 'Rien ne bouge, rien n’est noirci.'
      },
      {
        g: 2,
        a: ['xprise', { ko: 1, lab: 'les bornes sont à nu' }],
        r: 'La façade est cassée, on voit les fils.',
        x: 'Une borne sous tension à portée d’enfant. On coupe le circuit et on remplace la prise aujourd’hui.',
        t: 'Remplacer la prise cassée'
      }
    ]
  },
  plafond: {
    n: 'Le plafond de la chambre',
    ou: 'chb',
    d: 5,
    q: 'Il n’y a pas de lampe. Qu’y a-t-il ?',
    ap: 'oeil',
    pq: 'On lève la tête.',
    v: [
      {
        g: 0,
        a: ['dcl', {}],
        r: 'Une boîte DCL avec son couvercle.',
        x: 'Prête pour une lampe, et rien de nu en attendant.'
      },
      {
        g: 2,
        a: ['xnu', { lab: 'du cuivre nu, sous tension' }],
        r: 'Deux fils nus qui pendent.',
        x: 'Il suffit d’appuyer sur l’interrupteur pour qu’ils soient sous 230 volts. On isole tout de suite, puis on pose une boîte DCL.',
        t: 'Poser une boîte DCL au plafond'
      }
    ]
  },
  // ---------- 6. vétuste, inadapté
  tissu: {
    n: 'Les fils derrière une prise',
    ou: 'chb',
    d: 6,
    q: 'Circuit coupé, prise ouverte. En quoi sont-ils ?',
    ap: 'oeil',
    pq: 'La gaine d’un fil raconte son âge.',
    v: [
      {
        g: 0,
        a: ['borne', { lab: 'cuivre rigide, gaine souple' }],
        r: 'Des fils en plastique, aux bonnes couleurs.',
        x: 'Isolant sain, couleurs respectées.'
      },
      {
        g: 1,
        a: ['tissu', { terre: 0, lab: 'gainés de tissu' }],
        r: 'Des fils gainés de tissu, qui s’effritent.',
        x: 'L’isolant tombe en poussière dès qu’on le plie. Une ligne neuve, sans attendre dix ans de plus.',
        t: 'Remplacer les conducteurs anciens'
      }
    ]
  },
  domino: {
    n: 'Les combles',
    ou: 'com',
    d: 6,
    q: 'Comment sont faites les connexions ?',
    ap: 'oeil',
    pq: 'On soulève la laine, on suit les câbles.',
    v: [
      {
        g: 0,
        a: ['comble', { e: 'boite', lab: 'boîte fermée et accessible' }],
        r: 'Une boîte fixée à la charpente, étiquetée.',
        x: 'Accessible, fermée, repérée.'
      },
      {
        g: 2,
        a: ['comble', { e: 'cache', lab: 'dominos brunis, sous la laine' }],
        r: 'Des dominos noircis, noyés dans la laine.',
        x: 'Ça a déjà chauffé, au milieu d’un isolant, là où personne ne va. On coupe ce circuit, et on refait la connexion dans une boîte.',
        t: 'Refaire les connexions dans une boîte'
      }
    ]
  },
  apparent: {
    n: 'Les fils du séjour',
    ou: 'sej',
    d: 6,
    q: 'Quelqu’un a ajouté une prise. Comment passe la ligne ?',
    ap: 'oeil',
    pq: 'On suit la ligne des yeux, d’un bout à l’autre.',
    v: [
      {
        g: 0,
        a: ['moulure', { lab: 'sous moulure, bien fermée' }],
        r: 'Trois conducteurs dans une moulure.',
        x: 'Protégés des chocs sur toute la longueur.'
      },
      {
        g: 1,
        a: ['xfil', { lab: 'des fils agrafés à la plinthe' }],
        r: 'Des conducteurs agrafés, sans gaine ni terre.',
        x: 'Un conducteur isolé ne se pose jamais seul le long d’un mur : il lui faut un conduit, une moulure ou une goulotte.',
        t: 'Remettre la ligne sous moulure, avec une terre'
      }
    ]
  },
  multip: {
    n: 'Le bureau',
    ou: 'chb',
    d: 6,
    q: 'Un ordinateur, une imprimante, un chauffage d’appoint. Comment sont-ils branchés ?',
    ap: 'oeil',
    pq: 'On regarde sous le bureau.',
    v: [
      {
        g: 0,
        a: ['xprise', { lab: 'une prise par appareil' }],
        r: 'Assez de prises murales.',
        x: 'Chacun sa prise, rien à dire.'
      },
      {
        g: 1,
        a: ['xmulti', { lab: 'trois multiprises en chaîne' }],
        r: 'Trois multiprises l’une dans l’autre.',
        x: 'Tout le courant passe par la première. Avec un chauffage au bout, elle fond. Il manque des prises : on en ajoute.',
        t: 'Ajouter des prises au bureau'
      }
    ]
  },
  couleur: {
    n: 'L’interrupteur de l’entrée',
    ou: 'ent',
    d: 6,
    q: 'Circuit coupé, on l’ouvre. Les couleurs disent-elles vrai ?',
    ap: 'oeil',
    pq: 'La couleur d’un fil est une promesse faite à celui qui viendra après.',
    v: [
      {
        g: 0,
        a: ['xcoul', { lab: 'phase marron, retour orange' }],
        r: 'Phase marron, retour orange.',
        x: 'Chacun sait à quoi il a affaire.'
      },
      {
        g: 2,
        a: ['xcoul', { ko: 1, lab: 'la phase en vert et jaune !' }],
        r: 'La phase passe dans le fil vert et jaune.',
        x: 'Le vert et jaune, c’est la terre, et rien d’autre. Le prochain qui le prendra à pleine main croira toucher du sûr. On remplace ce fil.',
        t: 'Remplacer le conducteur vert et jaune utilisé en phase'
      }
    ]
  },
  // ---------- au-delà
  isole: {
    n: 'Le câble de la cave',
    ou: 'gar',
    d: 0,
    q: 'L’eau est montée ici l’hiver dernier. Le câble a-t-il souffert ?',
    ap: 'isol',
    pq: 'À l’ohmmètre, un isolant mouillé semble bon. Il faut 500 volts pour qu’il avoue.',
    v: [
      {
        g: 0,
        a: ['borne', {}],
        me: { t: 'M', a: 'L', b: 'T', v: '>200', n: 'Isolement sous 500 V', at: 'au moins 0,5 MΩ', ok: true },
        r: 'Plus de 200 mégohms.',
        x: 'L’eau est passée, l’isolant a tenu.'
      },
      {
        g: 2,
        a: ['borne', {}],
        me: {
          t: 'M',
          a: 'L',
          b: 'T',
          v: '0,06',
          n: 'Isolement sous 500 V',
          at: 'au moins 0,5 MΩ',
          ok: false
        },
        r: '0,06 mégohm.',
        x: 'Presque dix fois trop peu : l’humidité est dans le câble. On ne remet pas ce circuit sous tension.',
        t: 'Remplacer le câble de la cave'
      }
    ]
  },
  perdu: {
    n: 'Les petites fuites',
    ou: 'cui',
    d: 0,
    q: 'Le 30 mA saute une fois par semaine, sans raison. Combien s’échappe en permanence ?',
    ap: 'fuite',
    pq: 'Phase et neutre ensemble dans la pince : ce qui reste, c’est la fuite.',
    v: [
      {
        g: 0,
        a: ['cable', { t: 'bon' }],
        me: { t: 'F', a: 'L', v: '3,8', n: 'Phase et neutre ensemble', at: 'moins de 10 mA', ok: true },
        r: '3,8 milliampères.',
        x: 'Normal : chaque appareil électronique en laisse passer un peu.'
      },
      {
        g: 1,
        a: ['cable', { t: 'bon' }],
        me: { t: 'F', a: 'L', v: '21,5', n: 'Phase et neutre ensemble', at: 'moins de 10 mA', ok: false },
        r: '21,5 milliampères.',
        x: 'Trop d’appareils derrière le même 30 mA, qui a le droit de couper dès 15. On répartit les circuits sur deux différentiels.',
        t: 'Répartir les circuits sur un différentiel de plus'
      }
    ]
  },
  chute: {
    n: 'La prise du fond du jardin',
    ou: 'ext',
    d: 0,
    q: 'La tondeuse peine. Combien de volts arrivent, en charge ?',
    ap: 'multi',
    pq: 'On mesure la tension à la prise, avec un appareil en marche.',
    v: [
      {
        g: 0,
        a: ['prise', {}],
        me: { t: 'V', a: 'L', b: 'N', v: '225', n: 'En charge', at: '207 à 253 V', ok: true },
        r: '225 volts.',
        x: 'Cinq volts perdus en route : la section est bonne.'
      },
      {
        g: 1,
        a: ['prise', {}],
        me: { t: 'V', a: 'L', b: 'N', v: '201', n: 'En charge', at: '207 à 253 V', ok: false },
        r: '201 volts.',
        x: 'Trop de longueur pour des fils trop fins. Le moteur force et chauffe. On grossit la section.',
        t: 'Refaire la ligne en plus grosse section'
      }
    ]
  },
  bassin: {
    n: 'Le transformateur de la piscine',
    ou: 'ext',
    d: 0,
    q: 'À quelle distance de l’eau est-il ?',
    ap: 'metre',
    pq: 'Autour d’un bassin, tout se joue en mètres.',
    v: [
      {
        g: 0,
        a: ['piscine', { x: 5, gros: 1, lab: 'dans le local' }],
        r: '5 mètres, dans le local technique.',
        x: 'Hors des volumes : seul le 12 volts va vers l’eau.'
      },
      {
        g: 2,
        a: ['piscine', { x: 1, lab: 'sous la margelle' }],
        r: '1 mètre, sous la margelle.',
        x: 'Du 230 volts dans le volume 1, au bord de l’eau. On coupe, et personne ne se baigne avant qu’il soit déplacé.',
        t: 'Déplacer le transformateur hors des volumes'
      }
    ]
  }
};
