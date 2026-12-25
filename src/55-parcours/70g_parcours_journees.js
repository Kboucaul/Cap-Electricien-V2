/**
 * Une journée sur le terrain
 *
 * JO[id] = { t titre, cl client, d présentation, art, ve verdicts, L: [[heure, situation, image, bonne réponse, [fausse, conséquence], [fausse, conséquence], pourquoi, 1 si c'est une question de sécurité]…] }.
 * Trois jauges : la sécurité, la confiance du client, l'heure. Une faute de sécurité pèse double.
 */
const JO = {
  toit: {
    t: 'Vent sur la toiture',
    cl: 'Un hangar agricole',
    d: 'Contrôle d’une installation solaire de 36 panneaux. Il a plu cette nuit, et le vent se lève.',
    art: ['mc4', {}],
    L: [
      [
        '8 h 00',
        'Le bac acier est encore mouillé. Le chef de culture dit : « L’autre est monté direct, lui. »',
        ['cli', { n: 'M. Le Goff' }],
        'J’attends que ça sèche, et je prépare l’échafaudage',
        [
          'Je monte prudemment, en chaussures de sécurité',
          'Une semelle de sécurité glisse sur du bac acier mouillé. La chute de hauteur tue plus que le courant.'
        ],
        [
          'Je monte avec une corde autour de la taille',
          'Une corde n’est pas un harnais : elle coupe en deux au lieu de retenir.'
        ],
        'On ne travaille pas sur une toiture mouillée ou par grand vent. La protection collective, garde-corps ou échafaudage, passe avant le harnais.',
        1
      ],
      [
        '9 h 30',
        'Tu veux isoler la chaîne de panneaux. Par quoi commences-tu ?',
        ['ondul', {}],
        'Arrêter l’onduleur, couper côté alternatif, puis côté continu',
        [
          'Débrancher les connecteurs des panneaux tout de suite',
          'Un connecteur ouvert en charge fait un arc en continu, et il ne s’éteint pas tout seul.'
        ],
        [
          'Couper le disjoncteur de la maison, ça suffit',
          'Les panneaux produisent tant qu’il fait jour : le côté continu reste sous tension.'
        ],
        'D’abord on arrête la charge, ensuite on ouvre. L’ordre inverse crée l’arc.',
        1
      ],
      [
        '10 h 15',
        'Tout est coupé. Quelle tension reste-t-il aux bornes de la chaîne ?',
        ['mc4', {}],
        'Plusieurs centaines de volts, tant qu’il fait jour',
        [
          'Zéro, l’onduleur est arrêté',
          'L’onduleur arrêté, les panneaux continuent de donner leur tension à vide.'
        ],
        ['12 volts, comme une batterie', 'Un seul panneau en donne déjà 30 à 50, et ils sont en série.'],
        'Un panneau ne s’éteint pas. On travaille avec des gants adaptés, sans jamais toucher les deux pôles.',
        1
      ],
      [
        '11 h 00',
        'Un connecteur a fondu. Tu en as un dans la caisse, d’une autre marque, qui s’emboîte.',
        ['mc4', { fond: 1 }],
        'Je remplace les deux par des connecteurs de la même marque, avec la bonne pince',
        [
          'Je l’emboîte, ça clipse',
          'Deux marques différentes font un mauvais contact qui chauffe : c’est sans doute ce qui a fondu le premier.'
        ],
        ['Je dénude et je fais une épissure', 'Dehors, sous la pluie, en 600 V continu : non.'],
        'Les connecteurs vont par paires d’un même fabricant. Le mariage est une cause classique d’incendie.',
        1
      ],
      [
        '11 h 40',
        'Ton collègue touche un câble et reste collé. Que fais-tu en premier ?',
        ['moi', {}],
        'Je coupe ou je l’écarte avec un objet isolant, sans le toucher',
        ['Je le tire par le bras', 'Tu deviens le deuxième sur la ligne.'],
        [
          'J’appelle le 15 avant tout',
          'Il faut d’abord supprimer le danger, sinon les secours trouveront deux victimes.'
        ],
        'Protéger, alerter, secourir : dans cet ordre. Puis 15 ou 112, et on commence les gestes de secours.',
        1
      ],
      [
        '14 h 00',
        'Réparation faite. Que contrôles-tu avant de refermer ?',
        ['mc4', {}],
        'La polarité et la tension de chaque chaîne, puis l’isolement',
        ['Que l’onduleur s’allume', 'Il peut s’allumer avec une chaîne à l’envers… et la griller.'],
        ['La couleur des câbles', 'Une couleur ne prouve rien, surtout après une réparation.'],
        'Une chaîne inversée ou blessée se voit à la mesure, pas à l’œil.'
      ],
      [
        '15 h 30',
        'Tu remets en service. Dans quel ordre ?',
        ['ondul', { on: 1 }],
        'Côté continu d’abord, puis côté alternatif',
        [
          'Côté alternatif, puis tout le reste d’un coup',
          'La notice donne l’ordre : ici, on refait l’arrêt à l’envers.'
        ],
        ['L’ordre n’a aucune importance', 'Si : il évite de fermer un sectionneur en charge.'],
        'On remet dans l’ordre inverse de l’arrêt, et on suit la notice de l’onduleur.'
      ]
    ]
  },
  livraison: {
    t: 'La maison livrée vendredi',
    cl: 'M. et Mme Diallo',
    d: 'Le gros œuvre a trois semaines de retard, le peintre arrive demain, et les clients emménagent vendredi.',
    art: ['cli', { n: 'M. Diallo', h: 1 }],
    L: [
      [
        '7 h 45',
        'Le plaquiste veut fermer la cloison de la cuisine. Tu n’as pas testé tes gaines.',
        ['gaine', {}],
        'Je passe l’aiguille partout avant qu’il visse',
        [
          'Je le laisse fermer, j’ai confiance',
          'Une vis peut avoir traversé une gaine. Tu l’apprendras quand la peinture sera sèche.'
        ],
        [
          'Je lui demande de ne pas visser près des gaines',
          'Il ne sait pas où elles sont. Toi non plus, une fois la plaque posée.'
        ],
        'Dix minutes d’aiguille aujourd’hui valent une journée de réparation après la peinture. Et tu prends des photos.'
      ],
      [
        '9 h 00',
        'Madame Diallo a déplacé l’évier sur le plan. La boîte du lave-vaisselle est derrière.',
        ['cli', { n: 'Mme Diallo', h: 0 }],
        'Je la déplace maintenant, et je note la modification signée',
        [
          'Je laisse, le meuble cachera',
          'Une prise derrière un évier : fuite, et plus personne ne peut débrancher.'
        ],
        [
          'Je refuse, le plan était validé',
          'Le mur est ouvert : c’est le seul moment où ça coûte une demi-heure.'
        ],
        'On accepte ce qui est encore facile, et on l’écrit : un avenant évite la dispute du dernier jour.'
      ],
      [
        '10 h 30',
        'Il te manque du 1,5 mm² bleu. Il te reste du vert et jaune.',
        ['xcoul', { ko: 1 }],
        'J’attends d’avoir du bleu',
        [
          'Je mets du vert et jaune avec un ruban bleu',
          'Vert et jaune : terre, et rien d’autre. Aucun ruban n’y change quoi que ce soit.'
        ],
        ['Je prends du rouge pour le neutre', 'Le bleu est la couleur du neutre. Le prochain te maudira.'],
        'Bleu pour le neutre, vert et jaune pour la terre : ces deux couleurs ne se prêtent pas.',
        1
      ],
      [
        '13 h 30',
        'Salle de bains : le carreleur a percé pour un miroir lumineux, juste au-dessus du lavabo, à 70 cm de la douche.',
        ['volumes', { x: 70 }],
        'Hors volume, derrière un 30 mA : je le raccorde selon sa notice',
        [
          'Impossible : rien d’électrique dans une salle de bains',
          'Beaucoup de choses y sont permises, à la bonne distance et bien protégées.'
        ],
        [
          'Je prends l’alimentation sur la prise du couloir',
          'Les circuits de la salle de bains ont leurs protections : on ne bricole pas une rallonge dans le mur.'
        ],
        'À plus de 60 cm du bord de la douche, on sort du volume 2. On vérifie quand même l’indice de protection et la notice.'
      ],
      [
        '15 h 00',
        'Le client demande un interrupteur de plus, « juste là », dans un mur déjà peint.',
        ['plinthe', {}],
        'Je propose un interrupteur sans fil, ou une moulure, et je chiffre',
        ['J’ouvre le mur, il paiera la peinture', 'Sans accord écrit, c’est toi qui la paieras.'],
        [
          'Je dis que c’est impossible',
          'Il y a presque toujours une solution propre. À toi de la connaître.'
        ],
        'Une commande radio évite d’ouvrir. Le module a besoin d’un neutre ou d’une pile : tu vérifies avant de promettre.'
      ],
      [
        '16 h 30',
        'Tout est posé. Le client veut le courant ce soir pour essayer sa plaque.',
        [
          'plaque',
          {
            t: 'ESSAIS',
            l: [
              ['Terre', 'à faire'],
              ['Isolement', 'à faire'],
              ['Différentiels', 'à faire']
            ]
          }
        ],
        'Pas avant les essais : terre, isolement, puis différentiels',
        [
          'Je mets en service, je contrôlerai demain',
          'Un défaut se découvre alors avec quelqu’un chez lui, la nuit.'
        ],
        ['Je branche seulement la plaque', 'C’est justement le circuit qui tire le plus.'],
        'On prouve d’abord, on met sous tension ensuite. Une heure de mesures, et tout le monde dort.',
        1
      ],
      [
        '17 h 45',
        'Dernière signature. Que laisses-tu dans la porte du tableau ?',
        ['muet', { corr: 1, n: 6 }],
        'Le schéma, le repérage, et la date',
        ['Ta carte de visite', 'Utile pour toi. Lui, un soir de panne, cherchera le mot « cuisine ».'],
        ['Rien, tout est dans mon téléphone', 'Ton téléphone ne sera pas là à 22 heures.'],
        'Un tableau se livre lisible. C’est la première chose que regardera le prochain électricien.'
      ]
    ]
  },
  samedi: {
    t: 'Samedi soir, 21 heures',
    cl: 'Mme Ziani',
    d: 'Tu es d’astreinte. Une maison dans le noir, un bébé, et un congélateur plein.',
    art: ['cli', { n: 'Mme Ziani', h: 0 }],
    L: [
      [
        '21 h 05',
        '« Tout s’est éteint d’un coup, et ça sentait le brûlé. » Ta première phrase ?',
        ['cli', { n: 'Mme Ziani', h: 0 }],
        '« Coupez le disjoncteur général, n’approchez pas, et dites-moi où ça sentait. »',
        ['« J’arrive dans une heure, ne vous inquiétez pas. »', 'Une odeur de brûlé n’attend pas une heure.'],
        [
          '« Remontez le disjoncteur pour voir. »',
          'S’il y a un court-circuit qui chauffe, tu viens de le réalimenter.'
        ],
        'Au téléphone, on met d’abord les gens en sécurité. S’il y a de la fumée ou des flammes : le 18 ou le 112.',
        1
      ],
      [
        '21 h 50',
        'Sur place. Le différentiel des prises est tombé, un disjoncteur aussi. Que regardes-tu en premier ?',
        ['disj', { c: 'C20' }],
        'Ce qui est tombé, avant de toucher à quoi que ce soit',
        ['Je remonte tout, pour gagner du temps', 'Tu viens d’effacer la seule trace de la panne.'],
        ['Je démonte la première prise', 'Laquelle ? Il y en a vingt.'],
        'Un disjoncteur dit « trop de courant », un différentiel dit « fuite à la terre ». Les deux ensemble : un isolant détruit.'
      ],
      [
        '21 h 55',
        'Tu poses ta caisse. Elle demande : « Ça va me coûter combien ? »',
        ['cli', { n: 'Mme Ziani', h: 0 }],
        'Je lui remets un devis écrit, tarif de nuit compris, avant de commencer',
        [
          '« On verra à la fin. »',
          'En dépannage, c’est illégal, et c’est comme ça que naissent les litiges.'
        ],
        [
          '« Donnez-moi ce que vous voulez, en liquide. »',
          'Pas de facture : ni garantie, ni assurance, et une fraude.'
        ],
        'Le devis se remet avant de travailler, quel que soit le montant. Le tarif de nuit s’annonce aussi avant.'
      ],
      [
        '22 h 00',
        'C’est le circuit de la cuisine. Tu cherches l’endroit. Avec quoi ?',
        ['borne', {}],
        'Tout débrancher, puis mesurer l’isolement du circuit coupé',
        ['Remettre le courant et écouter', 'On ne remet pas sous tension un circuit qui a senti le brûlé.'],
        ['Ouvrir toutes les boîtes', 'Une mesure t’évite d’en ouvrir dix.'],
        'Débranché et coupé, on sépare l’appareil et le câble. Si la mesure est bonne, le coupable est au bout d’une fiche.',
        1
      ],
      [
        '22 h 20',
        'Isolement parfait. Le lave-vaisselle, lui, sent le brûlé. Que dis-tu ?',
        ['app', { a: 'll' }],
        '« Votre installation est saine, c’est l’appareil. Il ne se rebranche plus. »',
        ['« Il faut refaire la ligne. »', 'La mesure dit le contraire. Ce serait la voler.'],
        ['« Essayez-le demain matin. »', 'Un appareil qui a brûlé ne se réessaie pas.'],
        'Tu as une mesure, tu peux conclure. Tu notes les deux sur la fiche : l’isolement, et l’appareil mis de côté.'
      ],
      [
        '22 h 30',
        'Tu rends le courant. Dans quel ordre ?',
        ['disj', { c: 'C20' }],
        'Le général, le différentiel, puis les disjoncteurs un par un',
        ['Tout enclenché, puis le général', 'S’il reste un défaut, tout retombera et tu ne sauras pas où.'],
        [
          'Le général seulement, elle fera le reste',
          'On ne part pas en laissant la cliente devant son tableau.'
        ],
        'Un par un, tu vois tout de suite si quelque chose ne va pas. Puis tu testes le différentiel.'
      ],
      [
        '22 h 50',
        'Avant de partir, que lui apprends-tu ?',
        ['prise', {}],
        'Le bouton test, et comment remonter circuit par circuit',
        ['Rien, il est tard', 'Trois minutes qui t’éviteront le prochain samedi.'],
        ['À ne jamais toucher au tableau', 'Elle doit savoir couper le courant : c’est sa sécurité.'],
        'Un client qui comprend son tableau t’appelle moins souvent, et avec de meilleures informations.'
      ]
    ]
  },
  habite: {
    t: 'Une maison pleine de monde',
    cl: 'La famille Pons',
    d: 'Rénovation d’une maison de 1962. Cinq personnes y vivent, dont une grand-mère sous appareil respiratoire la nuit.',
    art: ['cli', { n: 'Mme Pons', h: 1 }],
    L: [
      [
        'Lundi 8 h',
        'Avant de couper quoi que ce soit, quelle question poses-tu ?',
        ['cli', { n: 'Mme Pons' }],
        '« Qu’est-ce qui ne doit jamais s’arrêter ici ? »',
        ['« Où est le café ? »', 'Sympathique. Et la grand-mère dort sous assistance respiratoire.'],
        ['« Vous pouvez partir quinze jours ? »', 'Ils ne peuvent pas. C’est à toi de t’organiser.'],
        'Appareil médical, congélateur, alarme, box : on fait la liste avec eux, on prévoit une alimentation de remplacement, et on fixe les horaires de coupure.',
        1
      ],
      [
        'Lundi 9 h',
        'La maison date de 1962. Tu vas percer un enduit.',
        ['amiante', {}],
        'Je demande le repérage amiante avant travaux',
        ['Je mouille et je perce', 'S’il y a de l’amiante, la famille entière respire ta poussière.'],
        ['Je mets un masque, ça suffit', 'Pour toi, peut-être. Pas pour ceux qui dînent à côté.'],
        'Bâtiment d’avant juillet 1997 : le repérage se fait avant le premier trou. C’est au donneur d’ordre de le commander.',
        1
      ],
      [
        'Mardi 10 h',
        'Tu poses le tableau neuf. Où, pendant les travaux ?',
        ['disj', { c: 'C20' }],
        'À côté de l’ancien, et je bascule les circuits un par un',
        ['À la place de l’ancien, dès aujourd’hui', 'Toute la maison dans le noir jusqu’à vendredi.'],
        ['Dans le garage, on verra plus tard', 'Tu tireras deux fois tous les câbles.'],
        'Les deux tableaux vivent côte à côte quelques jours. Chaque soir, tout ce qui doit marcher marche.'
      ],
      [
        'Mercredi 14 h',
        'Le petit de quatre ans suit tes fils avec les yeux. Tu dois partir au camion.',
        ['xprise', { ko: 1 }],
        'Je coupe, je ferme la boîte et la porte, même pour deux minutes',
        ['Je lui dis de ne pas toucher', 'Il a quatre ans.'],
        ['Je me dépêche', 'C’est toujours pendant ces deux minutes-là.'],
        'Chez les gens, une boîte ouverte se surveille ou se referme. Toujours.',
        1
      ],
      [
        'Jeudi 8 h',
        'La cuisine est coupée jusqu’à demain. Et le réfrigérateur ?',
        ['app', { a: 'frigo' }],
        'Une ligne provisoire, sous 30 mA, posée hors du passage',
        ['Une rallonge depuis l’étage, sous le tapis', 'Écrasée, chaude, et la grand-mère passe dessus.'],
        ['Ils mangeront vite', 'Un congélateur plein, c’est cher. Et ce n’est pas à eux de s’adapter.'],
        'Le provisoire respecte les mêmes règles que le définitif : protégé, fixé, repéré.'
      ],
      [
        'Vendredi 11 h',
        'Derrière la cloison, tu trouves un câble inconnu, sous tension, tableau coupé.',
        ['cable', {}],
        'Je m’arrête, je cherche d’où il vient, je le condamne à sa source',
        ['Je le coupe avec une pince isolée', 'Tu ne sais ni ce qu’il porte, ni ce qu’il alimente.'],
        ['Je le laisse et je referme', 'Tu viens de cacher un piège dans un mur neuf.'],
        'Parfois un ancien compteur, parfois le voisin. Tant qu’on ne sait pas, on n’y touche pas, et on ne referme pas.',
        1
      ],
      [
        'Vendredi 17 h',
        'Fin de semaine. Que laisses-tu derrière toi ?',
        ['muet', { corr: 1, n: 6 }],
        'Des pièces balayées, des boîtes fermées, et ce qui marche écrit au tableau',
        ['Tout en place, je reviens lundi', 'Deux jours avec des enfants dans un chantier ouvert.'],
        ['Ma caisse à outils au milieu du couloir', 'Quelqu’un la rencontrera dans le noir.'],
        'Un chantier habité se referme chaque soir. C’est ce que la famille retiendra de toi.'
      ]
    ]
  },
  contre: {
    t: 'Le deuxième avis',
    cl: 'Mme Aubert',
    d: 'Un artisan lui a dit : « Tout est à refaire, 14 000 euros. » Elle te demande ce que tu en penses.',
    art: ['cli', { n: 'Mme Aubert', h: 0 }],
    L: [
      [
        '9 h 00',
        'Elle te tend le devis du confrère. Que fais-tu ?',
        [
          'plaque',
          {
            t: 'DEVIS CONCURRENT',
            l: [
              ['Rénovation totale', '14 000 €'],
              ['Détail', 'aucun']
            ]
          }
        ],
        'Je le pose, et je regarde l’installation d’abord',
        ['Je dis que c’est un voleur', 'Tu n’as encore rien vu. Et il a peut-être raison.'],
        ['Je propose 13 000', 'Moins cher que quoi ? Tu ne sais pas ce qu’il y a à faire.'],
        'Un avis se fonde sur des constats. Le devis de l’autre se lit après la visite.'
      ],
      [
        '9 h 20',
        'Terre 52 Ω, un 30 mA qui coupe en 27 ms, fils de 1984 en cuivre, bien isolés. Ton impression ?',
        ['cable', {}],
        'La base est saine, on ne refait pas tout',
        ['Vingt ans passés, tout est à jeter', 'L’âge n’est pas une mesure. Celles-ci sont bonnes.'],
        [
          'Impossible à dire sans ouvrir les murs',
          'Les mesures d’isolement disent déjà beaucoup, sans rien casser.'
        ],
        'On juge avec des valeurs. Un câble en bon état peut servir encore longtemps.'
      ],
      [
        '10 h 00',
        'Dans la salle de bains, la prise du sèche-cheveux est à 45 cm de la douche.',
        ['volumes', { x: 45 }],
        'Danger : je la condamne aujourd’hui, et je propose de la déplacer',
        [
          'C’est pratique, je laisse',
          'Volume 2 : le jour où le sèche-cheveux tombe, il n’y a pas de deuxième chance.'
        ],
        ['Je mets une prise à clapet', 'Le clapet protège la prise de l’eau, pas la personne mouillée.'],
        'Moins de 60 cm : aucune prise ordinaire. Ce point-là, il ne se négocie pas.',
        1
      ],
      [
        '10 h 30',
        'Les six points sont faits. Trois choses à reprendre. Que dis-tu ?',
        ['cli', { n: 'Mme Aubert' }],
        '« Trois points, dans cet ordre. Le reste est bon, voici les mesures. »',
        [
          '« Je vous fais une rénovation complète à 12 000 »',
          'Elle t’a demandé un avis, pas un concours de prix.'
        ],
        ['« Ne faites rien, ça tiendra »', 'Il y a une prise dangereuse dans la salle de bains.'],
        'Un bon avis dit ce qui presse, ce qui peut attendre, et ce qui est bon. Avec des chiffres.'
      ],
      [
        '10 h 45',
        '« Et l’autre, il m’a menti ? »',
        ['cli', { n: 'Mme Aubert', h: 0 }],
        '« Il propose une remise à neuf, moi une mise en sécurité. Ce sont deux travaux différents. »',
        ['« Oui, évitez-le. »', 'Tu ne sais pas ce qu’elle lui a demandé.'],
        ['« Je ne peux rien dire. »', 'Elle a besoin de comprendre la différence, et tu peux l’expliquer.'],
        'La conformité refait tout, la sécurité traite les dangers. Un client qui comprend choisit bien.'
      ],
      [
        '11 h 00',
        'Elle veut un écrit. Que contient-il ?',
        [
          'plaque',
          {
            t: 'RAPPORT',
            l: [
              ['Constats', 'oui', 1],
              ['Mesures', 'oui', 1],
              ['Priorités', 'oui', 1]
            ]
          }
        ],
        'Les constats, les mesures, les priorités, et la date',
        ['Seulement le prix', 'Sans les constats, le prix ne veut rien dire.'],
        ['La liste des erreurs du confrère', 'Ce n’est ni ton rôle, ni ton intérêt.'],
        'Ton devoir de conseil s’écrit. Ce papier-là te protège autant qu’elle.'
      ]
    ]
  },
  controle: {
    t: 'Le contrôleur arrive à 14 heures',
    cl: 'Une maison neuve',
    d: 'L’installation est finie. Le Consuel passe cet après-midi, et tu as la matinée pour tout vérifier.',
    art: [
      'plaque',
      {
        t: 'CONTRÔLE',
        l: [
          ['Rendez-vous', '14 h'],
          ['Dossier', 'à compléter']
        ]
      }
    ],
    L: [
      [
        '8 h 00',
        'Par quel contrôle commences-tu ?',
        ['barre', {}],
        'La continuité des terres, hors tension',
        ['Le bouton test des différentiels', 'Il faut du courant pour ça : on n’en est pas là.'],
        ['La tension des prises', 'Pas de tension tant que rien n’est prouvé.'],
        'Examen visuel, puis essais hors tension : terres et équipotentielles, isolement. La mise sous tension vient après.',
        1
      ],
      [
        '8 h 40',
        'Continuité de la prise du garage : 7 Ω. Tu en penses quoi ?',
        [
          'mes',
          {
            g: 'borne',
            a: {},
            me: { t: 'C', a: 'T', v: '7', n: 'Terre du garage', at: 'moins de 2 Ω', ok: false }
          }
        ],
        'Trop : une borne mal serrée quelque part, je remonte la ligne',
        [
          'C’est bien en dessous de 100 Ω',
          'Tu confonds avec la prise de terre. Un fil de cuivre fait des dixièmes d’ohm.'
        ],
        ['Ça ira, le différentiel compensera', 'Le différentiel a justement besoin d’une bonne terre.'],
        'Un conducteur de terre de quelques mètres donne moins d’un ohm. 7 Ω, c’est un contact, pas une longueur.'
      ],
      [
        '9 h 30',
        'Isolement général : 0,2 MΩ. Tu n’as rien débranché.',
        [
          'mes',
          {
            g: 'borne',
            a: {},
            me: {
              t: 'M',
              a: 'L',
              b: 'T',
              v: '0,2',
              n: 'Toute l’installation',
              at: '0,5 MΩ au moins',
              ok: false
            }
          }
        ],
        'Je débranche parafoudre et appareils, et je recommence',
        [
          'L’installation est à refaire',
          'Le parafoudre conduit sous 500 V : tu mesures sa présence, pas un défaut.'
        ],
        ['Je divise la mesure par le nombre de circuits', 'Un isolement ne se calcule pas comme ça.'],
        'Rien de branché, parafoudre isolé, interrupteurs fermés. Alors seulement la valeur a un sens.'
      ],
      [
        '10 h 30',
        'Tout est bon. Premier essai sous tension : lequel ?',
        ['prise', {}],
        'La présence de tension aux bonnes bornes, puis les différentiels',
        ['Brancher la plaque à fond', 'Tu essaies d’abord ce qui protège.'],
        ['Allumer toutes les lampes', 'Joli, mais ça ne prouve rien.'],
        'Polarité, tension, puis chaque différentiel au contrôleur : il doit couper à 30 mA, dans les temps.'
      ],
      [
        '11 h 15',
        'Un différentiel coupe à 30 mA en 340 ms.',
        [
          'mes',
          {
            g: 'prise',
            a: {},
            me: { t: 'D', a: 'L', b: 'T', v: '340', n: 'Temps de coupure', at: '300 ms au plus', ok: false }
          }
        ],
        'Je le remplace : 300 ms au plus',
        ['C’est presque bon', 'Presque, c’est le cœur de quelqu’un.'],
        ['Je baisse la sensibilité du contrôleur', 'Tu changes la question, pas la réponse.'],
        'La limite est de 300 ms pour un différentiel ordinaire. En pratique, un bon appareil coupe en 20 à 40 ms.',
        1
      ],
      [
        '12 h 00',
        'Tu remplis l’attestation. Il te manque une valeur, celle de la prise de terre.',
        ['terre', {}],
        'Je retourne la mesurer',
        ['J’écris 50, c’est la valeur habituelle', 'Un faux, signé de ta main, dans un document officiel.'],
        ['Je laisse un blanc, personne ne regarde', 'C’est la première ligne qu’il lira.'],
        'On n’écrit que ce qu’on a mesuré. Cinq minutes de mesure, ou une signature qui ne vaut rien.',
        1
      ],
      [
        '14 h 20',
        'L’inspecteur relève une prise trop basse dans le garage. Ta réaction ?',
        ['xprise', {}],
        'Je note, je corrige, et je renvoie la preuve',
        [
          'Je discute, elle est à 3 cm de la bonne hauteur',
          'La norme donne un minimum. Il est mesuré, pas ressenti.'
        ],
        ['Je dis que c’est le maçon', 'C’est ton nom sur l’attestation.'],
        'Une remarque se corrige. C’est exactement à ça que sert un contrôle.'
      ]
    ]
  },
  hiver: {
    t: 'Moins six degrés dehors',
    cl: 'Mme Lacombe',
    d: 'Chauffage en panne, ballon froid, et une maison de 1990 où tout est électrique.',
    art: ['cli', { n: 'Mme Lacombe', h: 0 }],
    L: [
      [
        '8 h 10',
        '« Rien ne chauffe, et l’eau est froide. » Première question ?',
        ['cli', { n: 'Mme Lacombe', h: 0 }],
        '« Est-ce que la lumière et les prises marchent ? »',
        ['« Vous avez quel âge, le ballon ? »', 'Utile plus tard. D’abord, on délimite la panne.'],
        ['« Vous avez touché à quelque chose ? »', 'Ça sonne comme un reproche, et ça n’élimine rien.'],
        'Si le reste fonctionne, on exclut le réseau et le général. Deux appareils en panne ensemble : on cherche ce qu’ils ont en commun.'
      ],
      [
        '8 h 40',
        'Le compteur affiche un dépassement de puissance. Que comprends-tu ?',
        [
          'plaque',
          {
            t: 'COMPTEUR',
            l: [
              ['Puissance', 'DÉPASSÉE'],
              ['Souscrite', '9 kVA']
            ]
          }
        ],
        'Tout s’est mis en route en même temps, il a coupé',
        ['Le ballon est mort', 'Le compteur parle de la maison entière, pas du ballon.'],
        ['Il faut changer le compteur', 'Il a fait son travail.'],
        'Radiateurs, plaque et ballon ensemble dépassent vite 9 kVA. Il a coupé pour protéger. Reste à étaler, ou à délester.'
      ],
      [
        '9 h 10',
        'Tu rétablis. Les radiateurs repartent, sauf un, froid. Que mesures-tu ?',
        [
          'mes',
          {
            g: 'borne',
            a: {},
            me: { t: 'V', a: 'L', b: 'N', v: '230', n: 'À la sortie de câble', at: '230 V', ok: true }
          }
        ],
        'La tension à sa sortie de câble',
        [
          'Sa résistance, tout de suite, sous tension',
          'Un ohmmètre sous tension : fusible grillé, et une leçon.'
        ],
        ['La température du mur', 'Un détour. La panne est dans le radiateur ou avant lui.'],
        '230 V arrivent : c’est lui. Rien n’arrive : on remonte la ligne. Une seule mesure coupe le problème en deux.'
      ],
      [
        '9 h 40',
        '230 V présents, radiateur froid, thermostat à fond. Le fil pilote dit quoi ?',
        ['borne', { FP: 1 }],
        'Je l’isole au bout : s’il chauffe, l’ordre venait de la centrale',
        ['Je le coupe, il ne sert à rien', 'Il porte peut-être 230 V. On coupe d’abord, on isole ensuite.'],
        ['Je le relie au neutre', 'C’est donner un ordre au hasard.'],
        'Un programmateur qui envoie « arrêt » laisse un radiateur froid alors que tout va bien. On coupe, on isole le fil, on essaie.',
        1
      ],
      [
        '10 h 20',
        'Le ballon ne chauffe pas la journée. Le contacteur ?',
        ['ceau', {}],
        'Normal : il attend les heures creuses. Je le force pour vérifier',
        ['Il est mort, je le change', 'Force-le sur « I » : s’il chauffe, tu viens d’économiser un ballon.'],
        ['Je mesure la résistance sous tension', 'Coupe d’abord, toujours.'],
        'Forcé, il chauffe : l’appareil est bon, c’est la commande qui manque. Forcé et froid : on cherche côté résistance et thermostat.',
        1
      ],
      [
        '11 h 30',
        'Elle a peur de la prochaine facture. Que proposes-tu ?',
        ['cli', { n: 'Mme Lacombe' }],
        'Un délesteur, des ordres de fil pilote, et le ballon la nuit',
        ['Un abonnement plus gros, réglé', 'Il coûte plus cher tous les mois, et ne baisse rien.'],
        ['Des radiateurs plus petits', 'Elle aura froid, et ils tourneront tout le temps.'],
        'Étaler coûte moins cher que grossir. Le délesteur coupe quelques minutes le chauffage quand la plaque tire.'
      ],
      [
        '12 h 00',
        'Avant de partir, tu vérifies quoi ?',
        ['app', { a: 'rad' }],
        'Que les pièces montent en température, et la VMC tourne',
        ['Que le compteur affiche une petite valeur', 'Il fait moins six : ça ne prouve rien.'],
        ['Rien, elle rappellera', 'Il fait toujours moins six. Ce sera ce soir.'],
        'On essaie en vrai, dans la pièce la plus froide. Et une VMC arrêtée en hiver, c’est de l’humidité partout.'
      ]
    ]
  },
  bureau: {
    t: 'Vingt postes avant lundi',
    cl: 'Un cabinet d’architectes',
    d: 'Un plateau de bureaux à câbler en réseau et en courant, avec un déménagement qui arrive dimanche.',
    art: ['rj', {}],
    L: [
      [
        '8 h 00',
        'Le client veut des prises réseau « au plus court ». Comment câbles-tu ?',
        ['rj', {}],
        'En étoile : chaque prise part du coffret',
        [
          'En série, d’une prise à l’autre',
          'Une prise débranchée, et la moitié du bureau n’a plus d’Internet.'
        ],
        [
          'Une seule prise et des multiprises réseau',
          'Ça n’existe pas. Un boîtier caché, si, et il tombera en panne un lundi matin.'
        ],
        'Chaque câble revient au coffret : une panne ne touche qu’un poste, et on se rebranche ailleurs en dix secondes.'
      ],
      [
        '9 h 30',
        'Tu longes un chemin de câbles de puissance sur trente mètres.',
        ['plinthe', {}],
        'Je sépare les deux, avec une cloison ou de la distance',
        [
          'Je les attache ensemble, c’est propre',
          'Trente mètres de voisinage : le courant fort perturbe le réseau.'
        ],
        ['Je croise les câbles tous les mètres', 'Chaque croisement est un point faible. On sépare.'],
        'Courants forts et courants faibles ont chacun leur chemin. En goulotte, une cloison les sépare.'
      ],
      [
        '11 h 00',
        'Ton collègue a tiré les câbles en les pliant pour gagner de la place.',
        ['rj', { ko: 1 }],
        'On les retire : un angle vif déforme les paires',
        ['On laisse, ça passe au testeur', 'La continuité passe, le débit non.'],
        ['On met une plus grosse gaine', 'Le câble est déjà marqué.'],
        'Un câble réseau a un rayon de courbure à respecter, et on ne le tire pas comme une corde.'
      ],
      [
        '14 h 00',
        'Le testeur dit : paires 1 et 2 inversées avec 3 et 6.',
        ['rj', {}],
        'Un bout est en A, l’autre en B : je refais un bout',
        ['Le câble est coupé', 'Il ne le dirait pas comme ça : une coupure ne répond pas du tout.'],
        ['La prise est défectueuse', 'Refais d’abord le bout, avant de jeter du matériel neuf.'],
        'T568A ou T568B, peu importe, mais le même des deux côtés.'
      ],
      [
        '15 h 30',
        'Le wifi est mauvais au fond du plateau. Que proposes-tu ?',
        ['cli', { n: 'M. Osman' }],
        'Une prise réseau au plafond, et une borne wifi dessus',
        ['Une box plus chère', 'Elle sera toujours derrière trois murs.'],
        ['Un répétiteur dans une prise', 'Il répète aussi ce qui arrive mal, moitié moins vite.'],
        'Le wifi a besoin de câbles. Une borne alimentée par le réseau, au bon endroit, et le problème disparaît.'
      ],
      [
        '17 h 00',
        'Samedi soir. Comment rends-tu le travail ?',
        ['muet', { corr: 1, n: 6 }],
        'Chaque prise porte le même numéro qu’au coffret, et le plan est dedans',
        ['Tout marche, je n’ai pas numéroté', 'Lundi, quelqu’un changera de bureau, et il t’appellera.'],
        ['Je laisse mon numéro de téléphone', 'Un numéro sur la prise lui aurait suffi.'],
        'Un réseau non repéré se refait tous les six mois.'
      ]
    ]
  },
  usine: {
    t: 'La ligne est arrêtée',
    cl: 'Une usine d’embouteillage',
    d: 'Un convoyeur ne démarre plus. Quarante personnes attendent, et le chef d’atelier regarde sa montre.',
    art: ['contact', {}],
    L: [
      [
        '6 h 20',
        'Le chef d’atelier : « Shuntez la sécurité, on verra plus tard. »',
        ['cli', { n: 'M. Ferreira', h: 0 }],
        '« Non. Trouvons pourquoi elle est ouverte. »',
        ['« Juste le temps de finir la commande. »', 'Quelqu’un passera la main ce matin-là.'],
        ['« Je préviens d’abord mon patron. »', 'Il te dira la même chose, dix minutes plus tard.'],
        'Une sécurité ouverte protège quelqu’un. La shunter engage ta responsabilité, et peut coûter une main.',
        1
      ],
      [
        '6 h 35',
        'Au bouton, rien ne se passe. Au tableau, aucun disjoncteur tombé. Que mesures-tu ?',
        [
          'mes',
          {
            g: 'contact',
            a: {},
            me: {
              t: 'V',
              a: 'A1',
              b: 'A2',
              v: '0',
              n: 'Aux bornes de la bobine',
              at: '24 V à l’appui',
              ok: false
            }
          }
        ],
        'La tension aux bornes de la bobine, pendant l’appui',
        [
          'Le moteur, enroulement par enroulement',
          'Le contacteur n’a même pas claqué : le moteur n’y est pour rien.'
        ],
        ['La vitesse du moteur', 'Il ne tourne pas.'],
        'Rien ne claque : la panne est dans la commande. Une mesure à la bobine sépare l’amont de l’aval.'
      ],
      [
        '6 h 50',
        '0 V à la bobine. La chaîne de sécurité a six contacts en série. Comment trouves-tu lequel ?',
        ['contact', {}],
        'Je mesure au milieu, puis dans la moitié fautive',
        ['Un par un, depuis le début', 'Ça marche, et ça prend six mesures au lieu de trois.'],
        ['Je les démonte tous', 'Tu vas en casser un bon.'],
        'Couper en deux à chaque fois : six contacts, trois mesures. À l’échelle d’une armoire, ça change tout.'
      ],
      [
        '7 h 05',
        'C’est l’arrêt d’urgence du poste 4 : enclenché, mais son contact ne revient pas.',
        ['contact', {}],
        'Je le remplace par le même, à contacts d’ouverture',
        [
          'Je le ponte en attendant la pièce',
          'Le poste 4 n’a plus d’arrêt d’urgence, et personne ne le sait.'
        ],
        ['Je le nettoie à la bombe', 'Il a lâché une fois, il lâchera encore, à un moment moins poli.'],
        'Un organe de sécurité ne se répare pas à moitié. Contact à ouverture, et essai après remplacement.',
        1
      ],
      [
        '7 h 20',
        'Tu dois intervenir dans l’armoire. Que consignes-tu ?',
        ['muet', { off: 2 }],
        'Le sectionneur de la ligne, avec mon cadenas et mon nom',
        ['Je demande au chef de surveiller', 'Il part en réunion.'],
        ['Le bouton d’arrêt suffit', 'Un bouton arrête la machine. Il ne coupe pas le courant.'],
        'Séparer, condamner, identifier, vérifier l’absence de tension. La production attendra cinq minutes de plus.',
        1
      ],
      [
        '7 h 40',
        'Ça repart. Le chef veut relancer les quarante personnes tout de suite.',
        ['cli', { n: 'M. Ferreira' }],
        'J’essaie d’abord chaque arrêt d’urgence, un par un',
        ['D’accord, on gagne du temps', 'Tu viens de remplacer un contact de sécurité sans l’essayer.'],
        ['J’essaie seulement celui du poste 4', 'Ils sont tous sur la même chaîne.'],
        'Trois minutes d’essais, et la ligne est vraiment sûre. Il les a, ces trois minutes.',
        1
      ],
      [
        '8 h 00',
        'Que laisses-tu ?',
        [
          'plaque',
          {
            t: 'FICHE D’INTERVENTION',
            l: [
              ['Cause', 'écrite', 1],
              ['Pièce', 'écrite', 1],
              ['Essais', 'écrits', 1]
            ]
          }
        ],
        'La cause, la pièce remplacée, les essais faits, et l’heure',
        ['Rien, ils étaient pressés', 'La semaine prochaine, un autre refera tout le chemin.'],
        ['Une photo du cadran', 'Elle dira que ça marche, pas pourquoi c’était en panne.'],
        'Une fiche complète transforme une panne en maintenance. Et elle prouve que tu as essayé les sécurités.'
      ]
    ]
  },
  borne: {
    t: 'La borne du sous-sol',
    cl: 'Une copropriété',
    d: 'Un propriétaire veut une borne de 7,4 kW sur sa place de parking. L’immeuble a trente places.',
    art: ['borneve', {}],
    L: [
      [
        'Mardi 9 h',
        '« Je la branche sur la prise du parking, elle est à côté. »',
        ['cli', { n: 'M. Osman', h: 0 }],
        '« Cette prise n’est ni à vous, ni faite pour ça. Il faut une ligne dédiée. »',
        [
          '« Oui, elle fait 230 V aussi. »',
          'Des heures à 16 A sur une prise de service : elle fondra. Et ce sont les charges communes.'
        ],
        ['« Je vous mets une rallonge en 2,5. »', 'Une rallonge de recharge, dans un parking : non.'],
        'Une ligne pour la borne, un comptage, et l’accord de la copropriété.',
        1
      ],
      [
        'Mardi 9 h 30',
        'Que faut-il demander avant de tirer un câble ?',
        ['cli', { n: 'Mme Haddad' }],
        'L’accord du syndic, et le schéma du tableau des communs',
        ['Rien, il est propriétaire', 'De sa place, pas des murs ni des gaines techniques.'],
        ['Seulement l’avis du voisin', 'Il n’est pas gestionnaire des communs.'],
        'Le droit à la prise lui permet de demander l’installation. Le syndic reçoit le projet avant les travaux.'
      ],
      [
        'Mercredi 8 h',
        'La borne : 7,4 kW. Quel circuit ?',
        ['disj', { c: 'C32', lab: 'une borne de 7,4 kW' }],
        '32 A, sur une ligne à elle, section selon la longueur',
        [
          '20 A en 2,5 mm², ça ira',
          '7 400 W, c’est 32 A. Le disjoncteur sautera, et avant lui le fil chauffera.'
        ],
        [
          'Sur le circuit de l’éclairage du parking',
          'La première voiture mettra tout le monde dans le noir.'
        ],
        '7 400 ÷ 230 = 32 A, pendant des heures. Et à trente mètres, la chute de tension peut imposer du 10 mm².'
      ],
      [
        'Mercredi 10 h',
        'Le gaine technique traverse un mur coupe-feu du sous-sol.',
        ['coupefeu', {}],
        'Je rebouche le percement avec un produit coupe-feu, et je le note',
        ['De la mousse expansive', 'Elle brûle. Le mur ne vaut plus rien.'],
        ['Je laisse le trou, il est petit', 'La fumée passe par un trou plus petit que ça.'],
        'Un percement dans un mur coupe-feu se referme avec un procédé qui rend au mur sa résistance.',
        1
      ],
      [
        'Mercredi 14 h',
        'Quel différentiel pour cette borne ?',
        ['xddr', { s: '30 mA', t: 'A', sur: 'borne de recharge' }],
        '30 mA, du type demandé par la notice, pour elle seule',
        ['Celui des communs, il en reste', 'Un défaut sur la voiture, et les ascenseurs s’arrêtent.'],
        ['Un 300 mA, pour ne pas être dérangé', 'Ce n’est plus une protection des personnes.'],
        'Une protection par point de charge. Le type dépend de la détection déjà intégrée à la borne.',
        1
      ],
      [
        'Jeudi 11 h',
        'La borne fonctionne. Trois autres voisins la regardent avec envie.',
        ['cli', { n: 'M. Garrec' }],
        'Je propose une étude pour l’immeuble, avec pilotage de la puissance',
        [
          'Je fais les trois tout de suite',
          'Quatre voitures à 7,4 kW, c’est près de 30 kW : le tableau des communs n’est pas prévu pour ça.'
        ],
        ['Je leur dis que c’est impossible', 'C’est tout à fait possible, mais pas n’importe comment.'],
        'Au-delà de quelques bornes, on partage la puissance disponible, et on compte à part.'
      ],
      [
        'Jeudi 12 h',
        'Que laisses-tu avec la clé de la borne ?',
        [
          'plaque',
          {
            t: 'DOSSIER BORNE',
            l: [
              ['Schéma', 'fourni', 1],
              ['Essais', 'fournis', 1],
              ['Attestation', 'fournie', 1]
            ]
          }
        ],
        'Les essais, le schéma, la notice et l’attestation de l’installateur',
        ['La facture', 'Le prochain contrôle demandera autre chose que le prix.'],
        ['Le mode d’emploi de la voiture', 'Elle a déjà le sien.'],
        'Une borne au-dessus de 3,7 kW est posée par un électricien qualifié : la preuve reste au dossier.'
      ]
    ]
  },
  troisdevis: {
    t: 'Trois devis sur la table',
    cl: 'M. Tessier',
    d: 'Il a reçu trois devis, dont le tien. Il veut comprendre, et il veut décider ce soir.',
    art: ['cli', { n: 'M. Tessier', h: 0 }],
    L: [
      [
        '18 h 00',
        '« Vous êtes le plus cher. » Ta première phrase ?',
        ['cli', { n: 'M. Tessier', h: 0 }],
        '« Regardons ce qu’il y a dedans, ligne par ligne. »',
        ['« Je peux baisser de 20 %. »', 'Alors ton premier prix était faux, et il le sait maintenant.'],
        ['« La qualité, ça se paie. »', 'Une phrase que tout le monde dit, y compris ceux qui n’en ont pas.'],
        'On compare des contenus, pas des totaux. C’est là qu’on gagne, et là qu’on découvre parfois son propre oubli.'
      ],
      [
        '18 h 20',
        'Chez le concurrent, il manque la terre et les contrôles. Que fais-tu ?',
        [
          'plaque',
          {
            t: 'DEVIS CONCURRENT',
            l: [
              ['Terre', 'absente'],
              ['Contrôles', 'absents']
            ]
          }
        ],
        'Je montre l’absence, je ne juge pas l’homme',
        ['Je dis qu’il travaille mal', 'Il a peut-être simplement oublié une ligne.'],
        ['Je ne dis rien', 'Il va choisir un devis dangereux en croyant bien faire.'],
        '« Demandez-lui si la terre est comprise » : c’est une question honnête, et elle fait tout le travail.'
      ],
      [
        '18 h 40',
        'Il demande une facture sans TVA, « entre nous ».',
        ['cli', { n: 'M. Tessier', h: 0 }],
        '« Non. Sans facture, vous n’avez ni garantie ni assurance. »',
        ['« D’accord, mais vite. »', 'Tu viens de perdre ta décennale et ta réputation.'],
        ['« Je réfléchis. »', 'Il n’y a rien à réfléchir, et il le sentira.'],
        'Pas de facture : pas de garantie, pas d’assurance, et une fraude pour vous deux.'
      ],
      [
        '19 h 00',
        'Le logement a plus de deux ans, c’est chez lui. Quelle TVA ?',
        [
          'plaque',
          {
            t: 'DEVIS',
            l: [
              ['Logement', 'plus de 2 ans'],
              ['Travaux', 'amélioration']
            ]
          }
        ],
        '10 %',
        ['20 %', 'Il paierait plus que nécessaire, et il en trouvera un qui le sait.'],
        [
          '5,5 %',
          'C’est pour l’amélioration de la performance énergétique, et certaines bornes. Pas pour un tableau.'
        ],
        'Logement achevé depuis plus de deux ans, travaux d’amélioration : 10 %, avec l’attestation du client.'
      ],
      [
        '19 h 20',
        'Il veut commencer lundi, et il signe chez lui ce soir.',
        ['cli', { n: 'M. Tessier' }],
        'Je lui explique les 14 jours pour changer d’avis, et j’attends',
        ['Je commence lundi, il a signé', 'S’il se rétracte, le travail fait est perdu pour toi.'],
        ['Je lui fais signer une décharge', 'Une décharge n’efface pas la loi.'],
        'Contrat signé chez le client : 14 jours de rétractation, et rien à encaisser pendant les sept premiers. L’urgence demandée par écrit fait exception.'
      ],
      [
        '19 h 40',
        '« Et si le chantier dure plus longtemps que prévu ? »',
        ['cli', { n: 'M. Tessier', h: 0 }],
        '« Le devis est ferme. Un travail en plus, c’est un avenant signé avant. »',
        ['« Ce sera au réel. »', 'Il ne signera pas, et il aura raison.'],
        ['« Je n’ai jamais de retard. »', 'Il vient de se souvenir de la dernière fois qu’on lui a dit ça.'],
        'Ferme sur ce qui est écrit, honnête sur ce qui ne l’est pas. L’avenant se signe avant le travail, pas après.'
      ]
    ]
  },
  bascule: {
    t: 'Le jour où tout est coupé',
    cl: 'Refonte de tableau',
    d: 'Neuf heures, le tableau neuf attend au pied du mur. La maison doit retrouver le courant avant ce soir.',
    art: ['disj', { c: 'C20' }],
    L: [
      [
        '8 h 00',
        'Avant de couper, tu fais un tour avec les habitants. Pour quoi ?',
        ['cli', { n: 'Mme Garnier' }],
        'Noter ce qui ne peut pas s’arrêter : congélateur, box, appareil médical',
        ['Leur montrer le nouveau coffret', 'Ils le verront ce soir. Le congélateur, lui, n’attend pas.'],
        ['Prendre le café', 'Volontiers. Et le congélateur ?'],
        'On coupe pour la journée : on prévoit une alimentation provisoire, ou on prévient à temps.'
      ],
      [
        '8 h 20',
        'Dernier geste avant de démonter le vieux tableau ?',
        ['muet', {}],
        'Photographier et étiqueter chaque conducteur, phase et neutre ensemble',
        ['Compter les disjoncteurs', 'Compter ne dira pas quel bleu va avec quel marron.'],
        ['Enlever le capot et tirer', 'Trente fils anonymes, et la journée est perdue.'],
        'Une étiquette sur chaque paire. C’est la seule mémoire du tableau quand il sera au sol.'
      ],
      [
        '8 h 40',
        'Tu ouvres le disjoncteur de branchement. Et ensuite ?',
        [
          'bornier',
          {
            t: 'Arrivée',
            som: 1,
            f: [
              ['N', 'N'],
              ['L', 'L']
            ]
          }
        ],
        'Condamner, VAT testé avant, vérification, VAT testé après',
        [
          'Vérifier au tournevis testeur',
          'Il s’allume faiblement, ou pas du tout. On ne parie pas sa vie là-dessus.'
        ],
        ['Commencer, il est ouvert', 'Quelqu’un le remontera pour voir l’heure du micro-ondes.'],
        'Ouvrir ne suffit pas : on condamne, et on prouve l’absence de tension.',
        1
      ],
      [
        '9 h 00',
        'Le disjoncteur est ouvert et cadenassé. Reste-t-il un danger dans ce tableau ?',
        [
          'bornier',
          {
            t: 'Bornes amont',
            som: 1,
            f: [
              ['N', 'N'],
              ['L', 'L']
            ]
          }
        ],
        'Oui : ses bornes amont, alimentées par le réseau',
        ['Non, il est ouvert', 'L’aval est mort. L’amont ne l’est jamais.'],
        ['Seulement si le compteur tourne', 'Le réseau est là, que l’on consomme ou non.'],
        'Cache isolant sur l’amont, gants, écran facial, et on ne laisse rien tomber dans le coffret.',
        1
      ],
      [
        '10 h 30',
        'Tu raccordes le nouveau coffret. Par quoi commences-tu ?',
        ['barre', {}],
        'Les terres, une borne par fil, puis l’arrivée et les différentiels',
        ['Les circuits les plus faciles', 'Tu travailleras avec des terres en l’air.'],
        ['Les étiquettes', 'Elles viennent sur chaque circuit, au fur et à mesure.'],
        'La terre d’abord : c’est elle qui protège pendant tout le reste.'
      ],
      [
        '12 h 00',
        'Le peigne est posé. Comment serres-tu ?',
        ['denude', {}],
        'Au tournevis dynamométrique, au couple écrit sur l’appareil',
        ['Bien fort, à la main', 'Trop fort écrase le cuivre : dans six mois, la borne est desserrée.'],
        ['Pas trop, pour pouvoir reprendre', 'Une borne tiède aujourd’hui, brune dans un an.'],
        'Le couple est dans la notice, souvent sur la face avant. C’est le geste qui évite de revenir.'
      ],
      [
        '14 h 00',
        'Tout est raccordé. Tu mesures l’isolement. Que fais-tu d’abord ?',
        ['para', {}],
        'Je déconnecte le parafoudre et je débranche les appareils',
        ['Je mesure tout ensemble, tel quel', 'Le parafoudre répondra à la place de tes câbles.'],
        ['Je mesure sous tension', '500 V sur une installation vivante : l’appareil et toi le regretterez.'],
        'Rien de branché, parafoudre isolé. Entre phase-neutre et terre : 0,5 MΩ au moins, bien plus en pratique.',
        1
      ],
      [
        '15 h 30',
        'Mesures bonnes. Dans quel ordre remets-tu le courant ?',
        ['disj', { c: 'C20' }],
        'Le général, un différentiel, puis ses disjoncteurs un par un',
        ['Tout enclenché, puis le général', 'Au moindre défaut, tu ne sauras pas lequel.'],
        ['Les disjoncteurs, puis les différentiels', 'Dans le désordre, on ne voit rien.'],
        'Un à la fois, en écoutant. Puis le bouton test, et le contrôleur sur chaque différentiel.',
        1
      ],
      [
        '16 h 20',
        'La rangée 2 saute dès qu’on allume la chambre.',
        [
          'mes',
          {
            g: 'borne',
            a: {},
            me: { t: 'V', a: 'L', b: 'N', v: '230', n: 'Rangée 2', at: 'une fuite ?', ok: false }
          }
        ],
        'Un neutre est resté sur la mauvaise rangée : je le retrouve',
        ['Le différentiel est trop sensible, je le remplace', 'Tu remplacerais la seule chose qui marche.'],
        ['Il faut un disjoncteur plus gros', 'Le disjoncteur n’a rien à voir là-dedans.'],
        'La phase part par une rangée, le neutre revient par l’autre : les deux voient une fuite qui n’existe pas.'
      ],
      [
        '17 h 00',
        'Le courant est là, la lumière aussi. As-tu fini ?',
        ['muet', { corr: 1, n: 6 }],
        'Pas encore : schéma, repérage, mesures écrites, et un tour avec le client',
        ['Oui, je range', 'Dans dix ans, quelqu’un ouvrira cette porte en espérant y lire quelque chose.'],
        ['Oui, si elle signe', 'Elle signe quoi ? Il faut lui montrer.'],
        'La dernière demi-heure est celle qu’on te rappellera en bien.'
      ]
    ]
  }
};

const joS = () => S.jo || (S.jo = {});
/** Joue n situations (ou toutes), puis rend la note. J : le cadre du poste. */
function joPlace(id, J, fin, n = 0) {
  const D = JO[id],
    L =
      n && n < D.L.length
        ? [
            0,
            ...shuf(D.L.map((_, i) => i).slice(1, -1))
              .slice(0, n - 2)
              .sort((a, b) => a - b),
            D.L.length - 1
          ].map(i => D.L[i])
        : D.L;
  let i = 0,
    sec = 100,
    cnf = 60,
    pts = 0,
    tot = 0;
  J.np = L.length;
  bacDefsOn();
  const jauges = () =>
    `<div class="jo-j"><span style="--v:${sec}%;--q:#1f9d55"><b>Sécurité</b><i></i></span><span style="--v:${cnf}%;--q:#2457c5"><b>Confiance</b><i></i></span></div>`;
  const pas = () => {
    if (i >= L.length) return fin({ n: tot ? pts / tot : 1, h: 0, x: [], sec, cnf });
    const [h, q, art, bon, a, b, x, s] = L[i],
      O = shuf([
        [bon, 0, x],
        [a[0], 1, a[1]],
        [b[0], 2, b[1]]
      ]),
      po = s ? 2 : 1;
    const G = rfZoom(art, J.F);
    J.ip = i;
    boCadre(J, {
      t: D.t,
      h: G.h,
      sc: `${G.sc}<span class="jo-h">${h}</span>`
    });
    boPa(
      `${jauges()}<h2 class="bo-q">${boTx(q)}</h2><div class="bo-r">${O.map(([t], k) => `<button data-i="${k}">${boTx(t)}</button>`).join('')}</div><div id="bfb"></div>`
    );
    $$('[data-i]').forEach(
      z =>
        (z.onclick = () => {
          const [, k, r] = O[+z.dataset.i],
            juste = !k;
          tot += po;
          if (juste) pts += po;
          else if (s) sec = Math.max(0, sec - 34);
          cnf = Math.max(0, Math.min(100, cnf + (juste ? 9 : -14)));
          $$('.bo-r button').forEach((v, j) => {
            v.disabled = true;
            if (!O[j][1]) v.classList.add('ok');
          });
          if (!juste) {
            z.classList.add('ko');
            fxBuzz(s ? [70, 50, 70] : 30);
            prFaute(s ? 'secu' : 'cli', { p: D.t, q, toi: O[+z.dataset.i][0], b: bon, x });
          }
          prNote(s ? 'secu' : 'cli', juste ? 1 : 0, 0.5);
          bump(juste, juste ? 6 + po * 2 : 1);
          fxSound(juste ? 'ok' : 'ko');
          $('.jo-j').outerHTML = jauges();
          $('#bfb').innerHTML =
            `<div class="bo-fb ${juste ? 'ok' : 'ko'}"><b>${juste ? 'Voilà.' : s ? 'Ça aurait pu finir très mal.' : 'Mauvaise pioche.'}</b><p>${boTx(juste ? r : `${O[+z.dataset.i][2]} ${x}`)}</p></div><button class="btn y bo-go" id="bgo">${i + 1 < L.length ? 'Continuer la journée' : 'Fin de journée'}</button>`;
          $('#bgo').onclick = () => (i++, pas());
          $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        })
    );
  };
  pas();
}
/** Une journée entière, avec son bilan. */
function joJoue(id, back) {
  paCarnet();
  const D = JO[id],
    J = {
      n: D.cl,
      cl: '',
      c: '#ffcf1a',
      F: { lieu: id === 'usine' ? 'atelier' : 'maison', dec: 'jour' },
      quit: back
    };
  bacDefsOn();
  app.innerHTML = `<div class="bo-at" style="--mq:#ffcf1a"><header class="bo-h"><button class="bo-x" id="bx" aria-label="Quitter">${ic('x')}</button><div><b>${esc(D.t)}</b><small>${esc(D.cl)}</small></div></header><div class="bo-sc" style="aspect-ratio:360/250">${boSvg(boArt(D.art, J.F), 360, 330, 'preserveAspectRatio="xMidYMid slice"')}</div><div class="bo-pa"><p class="bo-qui">Une journée sur le terrain</p><h1 class="prf-h">${esc(D.t)}</h1><p class="bo-par">${esc(D.d)}</p><p class="bo-cons">${D.L.length} décisions. Une faute de sécurité pèse double, et il n’y a pas de retour en arrière.</p><button class="btn y bo-go" id="bgo">C’est parti</button></div></div>`;
  $('#bx').onclick = back;
  $('#bgo').onclick = () =>
    go(() =>
      joPlace(id, J, r => {
        const e = paEt(r.n);
        joS()[id] = Math.max(joS()[id] || 0, rd(r.n, 2));
        save();
        app.innerHTML = `<div class="wrap pa-b"><h2>${r.sec < 60 ? 'Tu es rentré entier. Cette fois.' : r.n >= 0.9 ? 'Une journée sans une fausse note' : r.n >= 0.7 ? 'Belle journée' : 'Journée difficile, bonne leçon'}</h2><div class="dx-st">${starsH(e)}</div><p>${esc(D.t)}. ${r.sec < 60 ? 'Relis les décisions de sécurité : ce sont elles qui comptent.' : r.cnf >= 80 ? 'Le client parlera de toi à ses voisins.' : 'Le travail est fait, l’explication aurait pu être meilleure.'}</p>${paFautes()}<div class="acts"><button class="btn" id="re">Rejouer</button><button class="btn y pa-nx" id="fi">Terminé</button></div></div>`;
        scrollTo(0, 0);
        if (e === 3) fxConfetti($('.dx-st'), 50);
        fxSound(r.n >= 0.6 ? 'win' : 'tick');
        $('#re').onclick = () => go(() => joJoue(id, back));
        $('#fi').onclick = () => go(back);
        paNote(r.n);
      })
    );
}
function joHome(back = home) {
  const s = joS(),
    me = () => joHome(back);
  bacDefsOn();
  app.innerHTML = `<div class="wrap pa-at" style="--c:#6a3fb8;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button><header class="ht"><h1>Journées de terrain</h1><p>Une histoire, une dizaine de décisions, et des conséquences. Rien à calculer : il faut choisir.</p></header>
 <div class="jo-l">${Object.entries(JO)
   .map(
     ([k, d]) =>
       `<button data-j="${k}">${boSvg(boArt(d.art, { lieu: k === 'usine' ? 'atelier' : 'maison', dec: 'jour' }), 360, 330, 'preserveAspectRatio="xMidYMid slice"')}<b>${esc(d.t)}</b><small>${esc(d.cl)}</small>${s[k] ? starsH(paEt(s[k])) : ''}</button>`
   )
   .join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-j]').forEach(b => (b.onclick = () => go(() => joJoue(b.dataset.j, me))));
}
