/**
 * Épreuves pratiques du CAP — EP1, EP2, EP3
 *
 * Trois épreuves blanches construites sur les compétences du référentiel (arrêté du 8 février 2018 modifié) :
 *   EP1 réalisation : CO1, CO2, CO3, CO8 + PSE (coef. 7 dont 1) · 8 h de pratique + 1 h de PSE
 *   EP2 mise en service : CO4, CO5, CO7 (coef. 4) · 2 h
 *   EP3 maintenance : CO6, CO9 (coef. 2) · 2 h
 * Ici les durées sont réduites : l'entraînement porte sur la méthode, les ateliers de l'appli servent de postes.
 * Une épreuve = une copie { k, suj, end, parts:[{ n, co, w, s }] } gardée en mémoire jusqu'à sa remise.
 */

const EPD = {
  ep1: {
    n: 'EP1 · Réalisation d’une installation',
    c: '#1565c0',
    i: 'plug',
    coef: 7,
    off: '8 h de pratique et 1 h de PSE',
    min: 60
  },
  ep2: { n: 'EP2 · Mise en service', c: '#00695c', i: 'check', coef: 4, off: '2 h', min: 40 },
  ep3: { n: 'EP3 · Maintenance', c: '#c62828', i: 'wrench', coef: 2, off: '2 h', min: 40 }
};

// ---------- sujets EP1 ----------
// mat : [désignation, nécessaire ?] · circ : [circuit, section, calibre]
const EP1 = [
  {
    n: 'Studio étudiant',
    ctx: 'Rénovation complète d’un studio de 24 m² au 2e étage d’un immeuble de 1974 occupé. Alimentation monophasée 230 V, schéma TT. Tu équipes la cellule d’essai : entrée, séjour et coin cuisine.',
    wire: ['vv', 'repiq'],
    circ: [
      ['Éclairage (6 points)', '1,5', '16'],
      ['Prises séjour (11 prises)', '2,5', '20'],
      ['Prises plan de travail', '2,5', '20'],
      ['Plaque de cuisson', '6', '32'],
      ['VMC', '1,5', '2'],
      ['Chauffe-eau', '2,5', '20']
    ],
    mat: [
      ['2 mécanismes va-et-vient', 1],
      ['3 prises 2P+T 16 A', 1],
      ['Conducteurs H07V-U 1,5 mm² et 2,5 mm²', 1],
      ['Gaine ICTA et boîtes d’encastrement', 1],
      ['1 boîte et 1 socle DCL', 1],
      ['Connexions rapides', 1],
      ['1 permutateur', 0],
      ['Câble U1000 R2V 5G16', 0],
      ['1 contacteur triphasé', 0],
      ['Prises 32 A triphasées', 0]
    ],
    ex: [
      q(
        'L’immeuble date de 1974. Quel document exiges-tu avant de percer ?',
        [
          'Le repérage amiante avant travaux',
          'Le diagnostic de performance énergétique',
          'Le carnet d’entretien de l’immeuble',
          'Le certificat du Consuel d’origine'
        ],
        'Permis antérieur au 1er juillet 1997 : le donneur d’ordre doit le fournir.'
      ),
      q(
        'L’immeuble est occupé. Quelle mesure pour les autres habitants ?',
        [
          'Baliser, limiter bruit et poussière, ne rien laisser ouvert',
          'Couper l’immeuble entier pendant toute la durée des travaux',
          'Demander aux habitants de rester chez eux la journée',
          'Travailler le soir, quand les couloirs sont vides'
        ],
        'On protège les tiers autant que soi.'
      ),
      num(
        'Au plan 1/50, le mur du séjour mesure 9,6 cm. Longueur réelle ?',
        4.8,
        'm',
        0.01,
        '9,6 × 50 = 480 cm = 4,80 m.'
      ),
      q(
        'À quelle hauteur poses-tu les commandes d’éclairage ?',
        ['Entre 0,90 et 1,30 m', 'À 1,80 m', 'À 0,30 m', 'Au choix du client, sans limite'],
        'Et près de la porte, côté poignée.'
      ),
      q(
        'Tu travailles comme exécutant hors tension, à côté d’un tableau resté alimenté. Quelle habilitation ?',
        ['B1V', 'B0', 'BS', 'Aucune'],
        'V autorise la zone de voisinage renforcé ; ton employeur délivre l’habilitation.'
      )
    ]
  },
  {
    n: 'Cage d’escalier et caves',
    ctx: 'Une copropriété de 1992 refait l’éclairage de l’escalier (3 niveaux) et ajoute deux circuits en cave, sous conduits IRL. Local sec, passage fréquent. Schéma TT.',
    wire: ['tl3', 'deuxcirc'],
    circ: [
      ['Éclairage escalier', '1,5', '16'],
      ['Prises de service (8 prises, 1,5 mm²)', '1,5', '16'],
      ['Prises atelier (12 prises)', '2,5', '20'],
      ['VMC collective, circuit dédié 1,5 mm² sous 16 A', '1,5', '16'],
      ['Borne 7,4 kW monophasée (40 A, notice)', '10', '40']
    ],
    mat: [
      ['1 télérupteur modulaire', 1],
      ['3 boutons-poussoirs', 1],
      ['Tube IRL, attaches et accessoires', 1],
      ['Boîtes de dérivation étanches', 1],
      ['Conducteurs H07V-U', 1],
      ['2 interrupteurs différentiels 30 mA', 1],
      ['2 mécanismes va-et-vient', 0],
      ['1 permutateur', 0],
      ['Gaine ICTA orange', 0],
      ['1 relais thermique', 0]
    ],
    ex: [
      q(
        'Pourquoi un télérupteur plutôt que des va-et-vient ici ?',
        [
          'Avec trois commandes, de simples poussoirs en parallèle suffisent',
          'Il éteint automatiquement au bout d’une durée réglée',
          'Il est le seul autorisé dans les parties communes',
          'Les va-et-vient ne peuvent pas commander plusieurs lampes'
        ],
        'Pour une extinction automatique, on prendrait une minuterie.'
      ),
      q(
        'L’escalier est passant. Quel moyen d’accès pour travailler au plafond d’un palier ?',
        [
          'Une plateforme adaptée aux escaliers, zone balisée',
          'Un escabeau à cheval sur deux marches, tenu par un collègue',
          'Une échelle posée contre la rampe et attachée',
          'Un échafaudage roulant avec une roue sur la première marche'
        ],
        'Le risque de chute est le premier risque mortel du bâtiment.'
      ),
      num(
        'Trois tronçons d’IRL : 6,40 m, 4,75 m et 3,10 m. Avec 10 % de chutes, longueur à prévoir ?',
        15.7,
        'm',
        0.01,
        '14,25 × 1,10 = 15,7 m, soit 6 barres de 3 m.'
      ),
      q(
        'Dans un conduit IRL de 13 mm intérieur utile (133 mm²), section maximale occupée ?',
        ['Environ 44 mm²', 'Environ 66 mm²', 'Environ 100 mm²', 'Environ 133 mm²'],
        'Règle du tiers : 133 / 3 ≈ 44 mm².'
      ),
      q(
        'Qui préviens-tu avant de couper l’éclairage commun ?',
        [
          'Le syndic ou le gardien, avec un affichage',
          'Le fournisseur d’énergie de la copropriété',
          'Les pompiers, pour chaque coupure prévue',
          'Le Consuel, avec un formulaire de coupure'
        ],
        'Une coupure non annoncée dans un escalier est dangereuse.'
      )
    ]
  },
  {
    n: 'Petit atelier de menuiserie',
    ctx: 'Un artisan s’installe dans un local neuf. Alimentation 3 × 400 V + N. Tu câbles le départ moteur de l’aspirateur à copeaux et un circuit d’éclairage. Poussières de bois : dépoussiérage obligatoire des matériels.',
    wire: ['auto', 'dd3p'],
    circ: [
      ['Éclairage (LED)', '1,5', '16'],
      ['Prises 16 A établi (10 prises)', '2,5', '20'],
      ['Scie à ruban triphasée 16 A', '2,5', '16'],
      ['Prise 32 A triphasée', '6', '32']
    ],
    mat: [
      ['1 contacteur triphasé, bobine à la tension de commande', 1],
      ['1 relais thermique réglable autour du courant nominal', 1],
      ['1 porte-fusibles sectionneur avec cartouches aM', 1],
      ['Boutons Marche et Arrêt', 1],
      ['Conducteurs souples H07V-K et embouts', 1],
      ['Bornes et repères', 1],
      ['1 télérupteur', 0],
      ['Socles DCL', 0],
      ['1 minuterie d’escalier', 0],
      ['Cartouches gG à la place des aM et du thermique', 0]
    ],
    ex: [
      q(
        'Plaque de l’aspirateur : 230/400 V, 5,9/3,4 A. Couplage et réglage du thermique ?',
        ['Étoile, 3,4 A', 'Triangle, 5,9 A', 'Étoile, 5,9 A', 'Triangle, 3,4 A'],
        'Réseau 400 V : étoile, et on règle au courant correspondant.'
      ),
      q(
        'Quel indice de protection viser dans un atelier poussiéreux ?',
        [
          'IP5X au minimum, protégé contre les poussières',
          'IPX5 au minimum, protégé contre les jets d’eau',
          'IP2X au minimum, protégé contre les doigts',
          'IK10 au minimum, protégé contre les chocs'
        ],
        'Le premier chiffre concerne les corps solides et la poussière. Des poussières combustibles peuvent imposer des règles spéciales (zones ATEX).'
      ),
      q(
        'Quel risque particulier crée la poussière de bois ?',
        ['Incendie et explosion', 'Corrosion des bornes', 'Brouillage radio', 'Usure du cuivre'],
        'Elle s’accumule sur les parties chaudes : on nettoie et on ventile.'
      ),
      num(
        'Longueur de câble : 14,5 m et 9,5 m, 10 % de marge. Longueur à couper au total ?',
        26.4,
        'm',
        0.01,
        '24 × 1,10 = 26,4 m.'
      ),
      q(
        'Que commande le bouton d’arrêt d’urgence ?',
        [
          'L’arrêt sûr de la machine, sans redémarrage au déverrouillage',
          'L’arrêt de la machine, qui repart dès qu’on le déverrouille',
          'La consignation complète de la machine avant l’entretien',
          'La coupure du différentiel de tête de l’atelier'
        ],
        'Il s’ajoute aux autres protections, il ne les remplace pas.'
      )
    ]
  }
];
const EP_CR = [
  [
    q(
      'Fin de journée : que contient un compte rendu utile à ton chef ?',
      [
        'Fait, reste à faire, problèmes et décisions attendues',
        'Heure d’arrivée, heure de départ et temps de pause',
        'Liste complète des outils utilisés dans la journée',
        'Prix du matériel posé et marge de l’entreprise'
      ],
      'Court, précis, daté, avec le lieu.'
    ),
    q(
      'Il manque 2 mécanismes à la livraison. Le bon message ?',
      [
        '« Chantier Studio : il manque 2 va-et-vient. Besoin demain 8 h, sinon l’entrée est bloquée. »',
        '« Bonjour, la livraison n’est pas complète, il manque des mécanismes, merci de voir. »',
        '« Le fournisseur s’est encore trompé, je ne peux pas travailler dans ces conditions. »',
        '« Il manque 2 va-et-vient, mais ce n’est pas grave, je verrai la semaine prochaine. »'
      ],
      'Quoi, combien, où, pour quand et la conséquence.'
    ),
    ord(
      'Range les phrases de ton message à la hiérarchie.',
      [
        'Je suis sur le chantier du 2e étage',
        'La saignée tombe sur une gaine non prévue',
        'J’ai arrêté et protégé la zone',
        'Je propose de passer en plinthe',
        'Peux-tu me confirmer avant 14 h ?'
      ],
      'Lieu, fait, action, proposition, demande.'
    )
  ],
  [
    q(
      'Le plaquiste veut fermer la cloison avant ton contrôle. Tu dis :',
      [
        '« Laisse-moi 10 minutes pour contrôler, puis je te libère la zone. »',
        '« Ferme, on percera s’il y a un problème plus tard. »',
        '« Ferme ce côté, je contrôlerai par les boîtes. »',
        '« Attends la semaine prochaine, je n’ai pas le temps. »'
      ],
      'Une boîte oubliée derrière une cloison coûte très cher.'
    ),
    q(
      'Tu constates une erreur sur le plan. À qui en parles-tu ?',
      [
        'À ton responsable, avec le numéro du plan et l’endroit',
        'Au client, pour qu’il fasse refaire le plan',
        'À personne : tu corriges sur place au mieux',
        'Au plaquiste, qui adaptera ses cloisons'
      ],
      'On ne modifie jamais un plan sans validation et sans trace.'
    ),
    q(
      'Où notes-tu une modification réalisée ?',
      [
        'Sur le plan de récolement et le compte rendu',
        'Sur le mur, au crayon, à côté de l’appareil',
        'Sur ton téléphone, pour t’en souvenir',
        'Sur le devis, à la ligne des imprévus'
      ],
      'Le dossier final doit montrer ce qui existe vraiment.'
    )
  ]
];

// ---------- sujets EP2 : réglages et notices ----------
const EP2 = [
  {
    n: 'Cabinet médical',
    ctx: 'L’installation du cabinet est terminée. Avant la livraison : contrôles, réglages, essais et levée des réserves.',
    not: 'Horloge : enseigne allumée de 7 h 30 à 19 h, du lundi au vendredi. — Détecteur du couloir (notice) : LUX = seuil de luminosité, de 5 (nuit) à 2 000 (jour) ; TIME = durée, de 5 s à 10 min ; SENS = portée, de 2 à 8 m. — Volet roulant : fins de course réglables, durée de montée 25 s.',
    reg: [
      q(
        'Le couloir est aveugle (sans fenêtre). Où règles-tu LUX ?',
        [
          'Au maximum : il doit détecter même s’il fait clair',
          'Au minimum : il ne fait jamais assez clair',
          'Au milieu : c’est le réglage neutre conseillé',
          'Sur 5 lux : le couloir est considéré comme la nuit'
        ],
        'Avec un seuil bas, la lumière d’à côté l’empêcherait de fonctionner.'
      ),
      q(
        'Le client veut que la lumière reste 2 minutes. Tu agis sur :',
        ['TIME', 'LUX', 'SENS', 'Le disjoncteur'],
        'TIME règle la durée après la dernière détection.'
      ),
      num(
        'Combien d’heures d’allumage de l’enseigne par semaine ?',
        57.5,
        'h',
        0.005,
        '11 h 30 par jour × 5 = 57 h 30 = 57,5 h.'
      ),
      q(
        'Pour essayer le détecteur rapidement, tu mets provisoirement TIME sur :',
        [
          '5 s, puis je remets la durée demandée',
          '10 min, puis je chronomètre l’extinction',
          '2 min, et j’attends à chaque essai',
          '5 s, et je laisse ce réglage au client'
        ],
        'On vérifie la zone de détection sans attendre, puis on fait le réglage définitif.'
      ),
      q(
        'Le volet s’arrête 10 cm avant le bas. Tu règles :',
        ['La fin de course basse', 'La fin de course haute', 'Le disjoncteur', 'Le condensateur'],
        'Selon la procédure de la notice du moteur.'
      )
    ],
    num: [
      q(
        'Tu cherches la notice du détecteur. La source la plus fiable ?',
        [
          'Le site du fabricant, avec la référence exacte',
          'Un forum, avec une photo de l’appareil',
          'Une vidéo d’installation très regardée',
          'La notice d’un modèle voisin de la même marque'
        ],
        'La référence complète évite un mauvais réglage.'
      ),
      q(
        'L’horloge se programme par une application. Le client doit :',
        [
          'Être propriétaire du compte et choisir son mot de passe',
          'Utiliser ton compte pour que tu puisses le dépanner',
          'Garder le mot de passe d’usine pour ne pas l’oublier',
          'T’envoyer son mot de passe par message pour l’archiver'
        ],
        'Usage responsable du numérique : les accès appartiennent au client.'
      ),
      q(
        'Tu photographies le tableau pour le dossier. Précaution ?',
        [
          'Ne montrer ni personne ni donnée privée, et prévenir le client',
          'Publier la photo sur la page de l’entreprise avec l’adresse',
          'Cadrer large pour montrer le bureau et les dossiers',
          'Garder la photo sur ton téléphone sans en parler'
        ],
        'Un cabinet médical contient des informations confidentielles.'
      )
    ],
    res: [
      er(
        'Réserve 1 : le circuit prises en 1,5 mm² est protégé par un disjoncteur {20|16} A.',
        '1,5 mm² : 16 A au maximum.'
      ),
      er(
        'Réserve 2 : les blocs de secours sont raccordés en {aval|amont} de l’interrupteur d’éclairage.',
        'Ils doivent rester alimentés quand on éteint la lumière.'
      ),
      q(
        'Réserve 3 : le repérage du tableau est absent. Pour la lever, tu :',
        [
          'Repères chaque circuit, l’essaies et mets le schéma à jour',
          'Recopies le repérage d’un cabinet du même modèle',
          'Notes les calibres sous chaque disjoncteur, sans les circuits',
          'Demandes au client de repérer lui-même à l’usage'
        ],
        'Un repère faux est pire que pas de repère : on contrôle circuit par circuit.'
      )
    ]
  },
  {
    n: 'Atelier de réparation de vélos',
    ctx: 'Le local comporte un compresseur triphasé, un éclairage et des prises. Tu mets en service et tu règles les protections.',
    not: 'Compresseur : 2,2 kW, 230/400 V, 8,3/4,8 A, 1 430 tr/min. — Relais thermique : plage 4 à 6 A, bouton RESET manuel ou automatique, bouton TEST. — Interrupteur crépusculaire de la vitrine : seuil 5 à 200 lux, retard à la commutation 60 s. — Pressostat : coupure à 8 bar, reprise à 6 bar.',
    reg: [
      q(
        'Réglage du relais thermique (réseau 3 × 400 V) ?',
        ['4,8 A', '8,3 A', '6 A', '4 A'],
        'Couplage étoile en 400 V : 4,8 A.'
      ),
      q(
        'RESET manuel ou automatique ?',
        [
          'Manuel : on cherche la cause avant de repartir',
          'Automatique : le compresseur repart sans perte de temps',
          'Automatique : cela protège mieux le moteur',
          'Manuel : cela évite de régler le courant'
        ],
        'Un redémarrage automatique après surcharge peut surprendre quelqu’un.'
      ),
      q(
        'À quoi sert le bouton TEST du relais thermique ?',
        [
          'À vérifier que 95-96 coupe bien la commande',
          'À vérifier que le moteur démarre dans le bon sens',
          'À afficher le courant absorbé par le moteur',
          'À remettre le relais en service après un défaut'
        ],
        'Le contacteur doit retomber.'
      ),
      num(
        'Différentiel de pression du pressostat ?',
        2,
        'bar',
        0.01,
        '8 − 6 = 2 bar : le moteur ne redémarre qu’à 6 bar.'
      ),
      q(
        'La vitrine s’allume et s’éteint au passage des phares. Tu agis sur :',
        [
          'Le retard à la commutation et la place du capteur',
          'Le calibre du disjoncteur de la vitrine',
          'Le seuil, réglé au maximum de 200 lux',
          'La section du câble du capteur'
        ],
        'Le retard évite de réagir à une lumière brève.'
      )
    ],
    num: [
      q(
        'Quelle recherche donne le plus vite la bonne notice ?',
        [
          'Marque + référence exacte + « notice »',
          'Marque + couleur + « relais compresseur »',
          '« Relais thermique qui déclenche » + ville',
          '« Schéma électrique compresseur » + image'
        ],
        'La référence est gravée sur l’appareil.'
      ),
      q(
        'La notice trouvée est en anglais. « Rated current » signifie :',
        ['Courant assigné', 'Courant de fuite', 'Courant de court-circuit', 'Tension de bobine'],
        'Rated = assigné, nominal.'
      ),
      q(
        'Tu envoies le procès-verbal au client par courriel. Tu vérifies :',
        [
          'Le destinataire, le fichier joint et la lisibilité des valeurs',
          'Que toute l’entreprise est en copie visible',
          'Que l’objet est vide, pour rester discret',
          'Que les valeurs non conformes ont été effacées'
        ],
        'Un PV contient des données du client.'
      )
    ],
    res: [
      er(
        'Réserve 1 : le relais thermique est réglé sur {8,3|4,8} A alors que le moteur est couplé en étoile sous 400 V.',
        'À 8,3 A, le moteur grillerait avant la coupure.'
      ),
      er(
        'Réserve 2 : le conducteur de protection du compresseur est {bleu|vert-jaune}.',
        'Le vert-jaune est réservé à la protection, et la protection au vert-jaune.'
      ),
      q(
        'Réserve 3 : le compresseur tourne à l’envers. Tu la lèves ainsi :',
        [
          'Consigner, permuter deux phases, déconsigner, essayer',
          'Consigner, passer en triangle, déconsigner, essayer',
          'Consigner, décaler les trois phases d’un cran, essayer',
          'Consigner, inverser A1 et A2, déconsigner, essayer'
        ],
        'Puis on note l’essai sur la fiche.'
      )
    ]
  }
];

// ---------- sujets EP3 ----------
const EP3 = [
  {
    n: 'Éclairage d’un couloir d’école',
    ctx: 'Le gardien signale un défaut sur l’éclairage. Les enfants sont en classe. Tu diagnostiques, tu remplaces, tu remets en service et tu expliques.',
    pan: ['vv', 'tl', 'da'],
    dev: 'Télérupteur unipolaire 16 A, bobine 230 V ~, 1 module',
    ex: [
      q(
        'Tu remplaces un télérupteur 16 A, bobine 230 V ~. Lequel est équivalent ?',
        [
          '16 A, 230 V ~, même nombre de contacts',
          '16 A, 12 V ~, même nombre de contacts',
          '10 A, 230 V ~, même nombre de contacts',
          '16 A, 24 V ⎓, même nombre de contacts'
        ],
        'Tension de bobine, courant du contact, nombre de pôles.'
      ),
      q(
        'Avant de déposer l’ancien appareil, tu :',
        [
          'Repères chaque conducteur et prends une photo',
          'Coupes les conducteurs au ras des bornes',
          'Regroupes les conducteurs de même couleur',
          'Retires d’abord les vis du rail DIN'
        ],
        'Un bon repérage évite les erreurs au remontage.'
      ),
      ord(
        'Remets les opérations de remplacement dans l’ordre.',
        [
          'Consigner et vérifier l’absence de tension',
          'Repérer les conducteurs',
          'Déposer l’appareil',
          'Poser et raccorder le nouveau',
          'Contrôler le serrage',
          'Déconsigner et essayer',
          'Remplir le carnet de maintenance'
        ],
        'L’essai se fait toujours avant de partir.'
      )
    ],
    cli: [
      q(
        'Le gardien demande : « C’était quoi ? »',
        [
          '« Un contact usé dans l’appareil de commande. Je l’ai remplacé et testé. »',
          '« Le 1-2 du TL était HS, j’ai mis un 16 A bobine 230, c’est bon. »',
          '« Une petite panne, rien d’important, ne vous inquiétez pas. »',
          '« Je l’ai noté sur la fiche, demandez à mon responsable. »'
        ],
        'Mots simples, cause, action, résultat.'
      ),
      q(
        'Il te demande de laisser le local technique ouvert « pour la prochaine fois ».',
        [
          'Tu refuses et expliques le danger pour les enfants',
          'Tu acceptes s’il promet de surveiller la porte',
          'Tu laisses ouvert avec une pancarte « danger »',
          'Tu lui donnes la clé et le laisses décider'
        ],
        'Accès réservé aux personnes autorisées.'
      ),
      q(
        'Quel conseil de prévention lui donnes-tu ?',
        [
          'Signaler vite un bruit, une odeur ou un allumage capricieux',
          'Resserrer lui-même les bornes une fois par an',
          'Couper le disjoncteur chaque soir pour le reposer',
          'Mettre des ampoules plus puissantes pour bien voir'
        ],
        'Un signalement tôt évite une panne ou un incendie.'
      )
    ]
  },
  {
    n: 'Départ moteur d’une boulangerie',
    ctx: 'Le pétrin ne démarre plus depuis ce matin. Le boulanger est pressé. Tu gardes ta méthode.',
    pan: ['auto', 'dd3c', 'dd3p'],
    dev: 'Contacteur triphasé AC-3 9 A, bobine 230 V ~, 1 contact NO',
    ex: [
      q(
        'L’ancien contacteur : AC-3 9 A, bobine 24 V ⎓, 1 NO. Lequel poses-tu ?',
        [
          'AC-3 12 A, bobine 24 V ⎓, 1 NO',
          'AC-3 9 A, bobine 230 V ~, 1 NO',
          'AC-1 9 A, bobine 24 V ⎓, 1 NO',
          'AC-3 6 A, bobine 24 V ⎓, 1 NO'
        ],
        'Un courant supérieur en AC-3 convient. La bobine doit être à la bonne tension.'
      ),
      q(
        'L’ancien contacteur a les contacts brûlés. Que fais-tu en plus du remplacement ?',
        [
          'Je cherche la cause : surcharge, démarrages trop fréquents',
          'J’augmente le réglage du relais thermique pour soulager',
          'Je lime les anciens contacts et je les garde en secours',
          'Je mets un contacteur AC-1 plus robuste à la chaleur'
        ],
        'Sinon le neuf subira le même sort.'
      ),
      ord(
        'Remets l’intervention dans l’ordre.',
        [
          'Écouter le client et observer',
          'Mesurer pour localiser la panne',
          'Consigner et vérifier l’absence de tension',
          'Remplacer l’appareil défectueux',
          'Déconsigner et essayer à vide puis en charge',
          'Compléter la fiche et expliquer'
        ],
        'Diagnostic, remplacement, essai, trace, explication.'
      )
    ],
    cli: [
      q(
        'Le boulanger dit : « Shuntez la protection, j’ai 200 pains à faire ! »',
        [
          '« Non, le moteur ou le câble peut brûler. Je fais vite, en sécurité. »',
          '« D’accord, mais seulement pour la fournée de ce matin. »',
          '« Signez-moi une décharge et je vous le fais tout de suite. »',
          '« Je monte le réglage à fond, c’est moins risqué que de shunter. »'
        ],
        'On ne neutralise jamais une protection.'
      ),
      q(
        'Il demande quand il pourra repartir. Tu réponds :',
        [
          'Un délai réaliste, et tu préviens si ça change',
          'Un délai très court, pour qu’il se calme',
          'Que tu ne peux jamais donner de délai',
          'Qu’il doit voir cela avec ton entreprise'
        ],
        'La confiance vient d’une information honnête.'
      ),
      q(
        'Quelle action préventive lui proposes-tu ?',
        [
          'Un dépoussiérage et un contrôle des serrages, notés au carnet',
          'Un remplacement du moteur chaque année, par précaution',
          'Un nettoyage du coffret à l’eau savonneuse chaque mois',
          'Un réglage du thermique au maximum pendant les fêtes'
        ],
        'La farine encrasse et surchauffe les appareils.'
      )
    ]
  },
  {
    n: 'Chauffe-eau d’un gîte',
    ctx: 'Plus d’eau chaude au gîte, des clients arrivent ce soir. La propriétaire est présente.',
    pan: ['ce', 'prise', 'deuxcirc'],
    dev: 'Contacteur jour-nuit 25 A, bobine 230 V ~, manette Auto / I / O',
    ex: [
      q(
        'L’ancien appareil : contacteur jour-nuit 20 A bipolaire, bobine 230 V ~. Lequel convient ?',
        [
          '25 A bipolaire, bobine 230 V ~, 3 positions',
          '10 A bipolaire, bobine 230 V ~, 3 positions',
          '25 A bipolaire, bobine 24 V ~, 3 positions',
          '25 A unipolaire, bobine 230 V ~, 3 positions'
        ],
        'Courant au moins égal, même bobine, même nombre de pôles, même fonction.'
      ),
      q(
        'La résistance du chauffe-eau (2 400 W, 230 V) doit mesurer environ :',
        ['22 Ω', '2 Ω', '220 Ω', '0 Ω'],
        '230² / 2 400 = 22 Ω.'
      ),
      ord(
        'Remets les contrôles du chauffe-eau dans l’ordre.',
        [
          'Vérifier le disjoncteur et la position du contacteur',
          'Forcer la marche et mesurer la tension au chauffe-eau',
          'Consigner et vérifier l’absence de tension',
          'Mesurer la résistance et son isolement',
          'Remplacer la pièce en défaut',
          'Remettre en service et mesurer le courant'
        ],
        'On va du plus simple au plus invasif.'
      )
    ],
    cli: [
      q(
        'La propriétaire demande à quoi servent les positions Auto, I et O.',
        [
          '« Auto : heures creuses. I : chauffe forcée. O : arrêt. »',
          '« Auto : chauffe forcée. I : heures creuses. O : arrêt. »',
          '« Auto : arrêt. I : heures creuses. O : chauffe forcée. »',
          '« Laissez sur I, les autres positions servent au dépanneur. »'
        ],
        'Et on lui montre, en la laissant essayer.'
      ),
      q(
        'Elle veut économiser. Ton conseil sûr ?',
        [
          'Garder l’eau à 55 °C au moins et isoler les tuyaux',
          'Baisser l’eau à 40 °C et isoler les tuyaux',
          'Couper le chauffe-eau une nuit sur deux',
          'Forcer la marche en journée, quand il fait plus chaud'
        ],
        'En dessous, des bactéries dangereuses se développent.'
      ),
      q(
        'Que lui remets-tu en partant ?',
        [
          'La fiche d’intervention et les consignes d’utilisation',
          'La clé du tableau et l’ancien contacteur à remonter',
          'Le schéma complet de la NF C 15-100 du logement',
          'Rien : la facture arrivera avec les explications'
        ],
        'L’appareil usagé part en filière de recyclage.'
      )
    ]
  }
];

let EPC = null; // copie en cours
/** Partie orale : une question par thème demandé, sans doublon. */
const epOral = (P, th) => {
  const L = [];
  th.forEach(t => L.push(pick(JQ.filter(x => x.th === t && !L.includes(x)))));
  go(() => juryOral(L, epCopie, n => epNote(P, n)));
};
/** Garde la copie en cours : les sujets sont reproductibles, il suffit du numéro, des notes et de l'heure de fin. */
const epSave = () => {
  xS().cur = EPC
    ? { k: EPC.k, num: EPC.sj.no, end: EPC.end, full: EPC.full, s: EPC.parts.map(p => p.s) }
    : null;
  save();
};
function epRestore() {
  const c = xS().cur;
  if (EPC || !c) return;
  if (c.end <= Date.now()) return (xS().cur = null);
  const sj = anSujet(c.k, c.num);
  EPC = { k: c.k, sj, end: c.end, full: c.full, parts: epBuild(c.k, sj) };
  EPC.parts.forEach((p, i) => (p.s = c.s[i] == null ? null : c.s[i]));
}
/** Démarre le sujet n° num ; full : épreuve d'un CAP blanc complet. */
function epStart(k, num, full) {
  const sj = anSujet(k, num),
    r = EPR[xS().ry || 'n'][1];
  EPC = { k, sj, full: !!full, end: Date.now() + Math.round(EPD[k].min * r) * 60e3, parts: epBuild(k, sj) };
  epSave();
  go(epCopie);
}
const EPR = { t: ['Tranquille', 1.6], n: ['Normal', 1], s: ['Serré', 0.7] };
const epLeft = () => Math.max(0, Math.round((EPC.end - Date.now()) / 1000));
const epPlay = (P, items) =>
  go(() =>
    play(items, {
      title: P.n,
      c: EPD[EPC.k].c,
      back: epCopie,
      onEnd: r => epNote(P, r.filter(Boolean).length / items.length)
    })
  );
/** Range la note (0 à 1) d'une partie et revient à la copie. */
function epNote(P, n) {
  if (!EPC) return go(examTab);
  if (epLeft() > 0 && P.s == null) P.s = n;
  epSave();
  go(epCopie);
}
function epBuild(k, sj) {
  const cl = a => a.map(e => ({ ...e })),
    L = [];
  const add = (n, co, w, d, run) => L.push({ n, co, w, d, run, s: null });
  if (k === 'ep1') {
    const ind = sj.wire.some(w => CIRCUITS[w].cat === 'Industrie' || CIRCUITS[w].cat === 'Moteurs');
    add('Étude du dossier', 'CO1', 3, `${sj.ex.length} questions sur le chantier et ses risques`, P =>
      epPlay(P, cl(sj.ex))
    );
    add('Bon de sortie du matériel', 'CO2', 3, 'Choisis ce qu’il faut, et rien d’autre', P =>
      go(() => epMat(P, sj))
    );
    sj.wire.forEach((w, i) =>
      add(
        `Câblage ${i + 1} : ${CIRCUITS[w].t}`,
        'CO3',
        8 / sj.wire.length,
        'Sur le banc, puis autocontrôle',
        P => go(() => bench(w, epCopie, { exam: n => epNote(P, n) }))
      )
    );
    add('Tableau : sections et calibres', 'CO3', 3, `${sj.circ.length} circuits à définir`, P =>
      go(() => epTab(P, sj))
    );
    add('Compte rendu à la hiérarchie', 'CO8', 2, 'Informer vite et bien', P => epPlay(P, cl(pick(EP_CR))));
    add('Explications au jury', 'CO8', 2, '3 questions à l’oral sur ton travail', P =>
      epOral(P, ['dem', ind ? 'mot' : 'nor', pick(['pro', 'sec', 'env'])])
    );
    add('Partie écrite de PSE', 'PSE', 0, '8 questions de prévention, santé, environnement', P =>
      epPlay(
        P,
        shuf(MODS.find(m => m.id === 'pse').ex.filter(e => ['qcm', 'vf', 'trou', 'err'].includes(e.k))).slice(
          0,
          8
        )
      )
    );
  } else if (k === 'ep2') {
    add('Contrôles et mesures', 'CO4', 8, '12 contrôles en 3D, trois défauts cachés', P =>
      go(() => msvView(epCopie, n => epNote(P, n)))
    );
    add('Réglages et essais', 'CO5', 5, sj.not, P => epPlay(P, cl(sj.reg)));
    add('Levée des réserves', 'CO5', 3, `${sj.res.length} réserves au procès-verbal`, P =>
      epPlay(P, cl(sj.res))
    );
    add('Outils numériques', 'CO7', 4, 'Notice, application, données du client', P => epPlay(P, cl(sj.num)));
    add('Explications au jury', 'CO5', 2, '3 questions sur tes mesures et réglages', P =>
      epOral(P, ['mes', 'mes', 'pro'])
    );
  } else {
    const cid = pick(sj.pan),
      F = platineFaults(cid),
      kk = pick([...new Set(F.map(x => x.k))]),
      f = pick(F.filter(x => x.k === kk));
    const sc = pick(CONS_SC);
    add('Diagnostic', 'CO6', 5, `${CIRCUITS[cid].t} : essaie, mesure, désigne la panne`, P =>
      go(() => bench(cid, epCopie, { fault: f, exam: n => epNote(P, n) }))
    );
    add('Consignation et déconsignation', 'CO6', 4, sc.t, P =>
      go(() => consPlay(sc, epCopie, n => epNote(P, n)))
    );
    add('Choix de la pièce et remplacement', 'CO6', 4, sj.dev, P => epPlay(P, cl(sj.ex)));
    add('Carnet de maintenance', 'CO6', 2, 'Remplis la fiche', P => go(() => epCarnet(P, sj)));
    add('Explication au client', 'CO9', 5, `${sj.cli.length} situations de dialogue`, P =>
      epPlay(P, cl(sj.cli))
    );
    add('Explications à l’oral', 'CO9', 2, '3 questions du client et du jury', P =>
      epOral(P, ['cli', 'dep', 'sec'])
    );
  }
  return L;
}
/** Note sur 20, avec le détail par compétence. */
function epScore(C) {
  const pr = C.parts.filter(p => p.w),
    n = (pr.reduce((s, p) => s + p.w * (p.s || 0), 0) / pr.reduce((s, p) => s + p.w, 0)) * 20,
    ps = C.parts.find(p => p.co === 'PSE'),
    co = {};
  C.parts.forEach(p => {
    const w = p.w || 1,
      c = co[p.co] || (co[p.co] = [0, 0]);
    c[0] += w * (p.s || 0);
    c[1] += w;
  });
  return {
    n: rd(ps ? (n * 6 + (ps.s || 0) * 20) / 7 : n, 1),
    co: Object.fromEntries(Object.entries(co).map(([k, [a, b]]) => [k, rd(a / b, 2)]))
  };
}

/** Ancienne entrée : tout l'examen est maintenant dans « Cours et examens », partie Examens. */
function epHome() {
  examTab();
}
/** Liste des sujets d'une épreuve. */
function epSujet(k) {
  const E = EPD[k],
    A = xS().ann || {},
    N = AN_N[k],
    fait = n => A[k + '-' + n],
    free = [];
  for (let n = 1; n <= N; n++) if (fait(n) == null) free.push(n);
  const ry = xS().ry || 'n';
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Examen</button><h2 class="l3-t">${E.n}</h2><p class="l3-sub">${N} sujets différents · ${N - free.length} déjà passé${N - free.length > 1 ? 's' : ''}. Le sujet n° 12 reste toujours le même : tu peux le refaire pour comparer tes notes.${EPC ? ' <b class="ko">Commencer un sujet remplace ta copie en cours.</b>' : ''}</p>
 <div class="l3-panel"><div><div class="l3-lbl" style="margin-bottom:6px">Rythme</div>${l3Seg(
   'ry',
   Object.entries(EPR).map(([a, [n, x]]) => [a, `${n}<br><small>${Math.round(E.min * x)} min</small>`]),
   ry
 )}</div><button class="btn y" id="sur">${ic('bolt')} Tirer un sujet au sort</button>
 <div class="xp-ann">${Array.from({ length: N }, (_, i) => {
   const s = anSujet(k, i + 1),
     v = fait(i + 1);
   return `<button data-s="${i + 1}" class="${v == null ? '' : v >= 10 ? 'ok' : 'ko'}" style="--c:${E.c}"><i>${i + 1}</i><span><b>${esc(s.n)}</b><small>${esc(s.sub)}</small></span><em>${v == null ? '' : fr(v, 1) + '/20'}</em></button>`;
 }).join('')}</div></div></div>`;
  $('#bk').onclick = () => go(examTab);
  l3SegOn('ry', v => {
    xS().ry = v;
    save();
  });
  $('#sur').onclick = () => epStart(k, pick(free.length ? free : Array.from({ length: N }, (_, i) => i + 1)));
  $$('[data-s]').forEach(b => (b.onclick = () => epStart(k, +b.dataset.s)));
}
function epCopie() {
  if (!EPC) return examTab();
  const E = EPD[EPC.k],
    P = EPC.parts,
    fait = P.filter(p => p.s != null).length;
  carnetAtelier({ ep1: 'logement', ep2: 'maintenance', ep3: 'depannage' }[EPC.k]);
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Examen</button><div class="xp-cop" style="--c:${E.c}"><header><div><small>${E.n} · sujet n° ${EPC.sj.no}${EPC.full ? ' · CAP blanc' : ''}</small><h2>${esc(EPC.sj.n)}</h2></div><b id="ept"></b></header><p>${esc(EPC.sj.ctx)}</p>
 ${P.map((p, i) => `<button data-i="${i}" class="${p.s != null ? 'fini' : ''}" ${p.s != null ? 'disabled' : ''}><i>${p.s != null ? '✓' : i + 1}</i><span><b>${esc(p.n)}</b><small>${p.co}${CO_N[p.co] ? ' · ' + CO_N[p.co] : ''}</small><small>${esc(p.d)}</small></span><em>${p.s != null ? fr(p.s * 20, 1) + '/20' : ''}</em></button>`).join('')}</div>
 <button class="btn ${fait === P.length ? 'y' : 'ghost'}" id="epf" style="margin-top:14px">Rendre ma copie (${fait} / ${P.length})</button><p class="l3-note">Tu choisis l’ordre des parties. Quitter une partie avant la fin ne la note pas, mais le temps tourne.</p></div>`;
  $('#bk').onclick = () => go(examTab);
  $$('[data-i]').forEach(b => (b.onclick = () => P[+b.dataset.i].run(P[+b.dataset.i])));
  let sure = fait === P.length;
  $('#epf').onclick = e => {
    if (!sure) {
      sure = true;
      e.currentTarget.textContent = 'Il reste des parties à zéro : toucher encore pour rendre';
      return;
    }
    epRendre();
  };
  const tick = () => {
    const t = $('#ept');
    if (!t) return clearInterval(iv);
    const l = epLeft();
    t.textContent = `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`;
    t.classList.toggle('low', l < 300);
    if (l <= 0) {
      clearInterval(iv);
      toast('Temps écoulé : copie ramassée.');
      epRendre();
    }
  };
  const iv = setInterval(tick, 1000);
  tick();
}
function epRendre() {
  const C = EPC;
  if (!C) return go(examTab);
  EPC = null;
  xS().cur = null;
  const r = epScore(C),
    s = xS(),
    L = C.parts.filter(p => (p.s || 0) < 0.9).sort((a, b) => (a.s || 0) - (b.s || 0)),
    st = r.n >= 16 ? 3 : r.n >= 12 ? 2 : r.n >= 10 ? 1 : 0;
  s.hist.push({ k: C.k, sj: C.sj.n, num: C.sj.no, n: r.n, co: r.co, d: today() });
  const an = s.ann || (s.ann = {}),
    ak = C.k + '-' + C.sj.no;
  an[ak] = Math.max(an[ak] || 0, r.n);
  if (C.full && s.full) s.full.n[C.k] = r.n;
  if (s.hist.length > 60) s.hist.shift();
  bump(r.n >= 10, Math.round(r.n * 4));
  go(() => {
    app.innerHTML = `<div class="wrap l3 xp"><div class="l3-panel" style="margin-top:20px"><div class="l3-end"><div class="l3-stars">${starsH(st)}</div><h3>${fr(r.n, 1)} / 20</h3><p>${EPD[C.k].n} · ${esc(C.sj.n)}<br>${r.n >= 16 ? 'Niveau excellent.' : r.n >= 10 ? 'Au-dessus de la moyenne : consolide les points faibles.' : 'Pas encore. Reprends les parties les plus basses, une par une.'}</p></div>
 <div class="xp-co">${Object.entries(r.co)
   .map(
     ([c, v]) =>
       `<div><span><b>${c}</b> ${esc(CO_N[c] || 'Prévention, santé, environnement')}</span><span class="bar"><i style="width:${Math.max(2, Math.round(v * 100))}%"></i></span><b>${Math.round(v * 100)} %</b></div>`
   )
   .join('')}</div>
 ${
   L.length
     ? `<div class="l3-read"><b>À travailler en premier :</b><ul>${L.slice(0, 2)
         .map(p => `<li>${esc(p.n)} (${fr((p.s || 0) * 20, 1)}/20)</li>`)
         .join('')}</ul></div>`
     : ''
 }
 <div class="l3-row"><button class="btn y" id="xa">${C.full ? 'Suite du CAP blanc' : 'Un autre sujet'}</button><button class="btn" id="xb">Examen</button></div></div></div>`;
    $('#xa').onclick = () => go(C.full ? capBlanc : () => epSujet(C.k));
    $('#xb').onclick = () => go(examTab);
  });
}

// ---------- parties propres aux épreuves ----------
function epMat(P, sj) {
  const L = shuf(sj.mat),
    sel = new Set();
  const draw = done => {
    app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Ma copie</button><h2 class="l3-t">Bon de sortie</h2><p class="l3-sub">Chantier : ${sj.wire.map(w => CIRCUITS[w].t.toLowerCase()).join(', puis ')}. Coche le matériel nécessaire à ces montages.</p><div class="l3-panel"><div class="xp-mat">${L.map((m, i) => `<button data-i="${i}" ${done ? 'disabled' : ''} class="${sel.has(i) ? 'on' : ''} ${done ? (sel.has(i) === !!m[1] ? 'ok' : 'ko') : ''}"><i>${sel.has(i) ? '✓' : ''}</i>${esc(m[0])}${done && sel.has(i) !== !!m[1] ? `<small>${m[1] ? 'manquait' : 'inutile ici'}</small>` : ''}</button>`).join('')}</div><button class="btn y" id="ok">${done ? 'Retour à ma copie' : 'Valider le bon'}</button></div></div>`;
    $('#bk').onclick = () => go(epCopie);
    $$('[data-i]').forEach(
      b =>
        (b.onclick = () => (sel.has(+b.dataset.i) ? sel.delete(+b.dataset.i) : sel.add(+b.dataset.i), draw()))
    );
    $('#ok').onclick = () => {
      const faux = L.filter((m, i) => sel.has(i) !== !!m[1]).length,
        n = Math.max(0, 1 - faux * 0.2);
      if (done) return epNote(P, n);
      bump(n > 0.7, Math.round(n * 20));
      draw(true);
    };
  };
  draw();
}
function epTab(P, sj) {
  const V = sj.circ.map(() => ['', '']),
    SE = ['1,5', '2,5', '4', '6', '10'],
    CA = ['2', '10', '16', '20', '32', '40'];
  const draw = done => {
    const sl = (i, j, L, u) =>
      `<select data-i="${i}" data-j="${j}" aria-label="${j ? 'Calibre' : 'Section'} : ${esc(sj.circ[i][0])}" ${done ? 'disabled' : ''} class="${done ? (V[i][j] === sj.circ[i][j + 1] ? 'ok' : 'ko') : ''}"><option value="">…</option>${L.map(x => `<option ${V[i][j] === x ? 'selected' : ''} value="${x}">${x} ${u}</option>`).join('')}</select>`;
    app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Ma copie</button><h2 class="l3-t">Sections et calibres</h2><p class="l3-sub">Section en cuivre et calibre <b>maximal</b> ou imposé pour chaque circuit.</p><div class="l3-panel"><div class="xp-tab">${sj.circ.map((c, i) => `<div><span>${esc(c[0])}</span>${sl(i, 0, SE, 'mm²')}${sl(i, 1, CA, 'A')}${done && (V[i][0] !== c[1] || V[i][1] !== c[2]) ? `<small>Attendu : ${c[1]} mm², ${c[2]} A</small>` : ''}</div>`).join('')}</div><button class="btn y" id="ok">${done ? 'Retour à ma copie' : 'Valider'}</button></div></div>`;
    $('#bk').onclick = () => go(epCopie);
    $$('select').forEach(s => (s.onchange = () => (V[+s.dataset.i][+s.dataset.j] = s.value)));
    $('#ok').onclick = () => {
      const n =
        V.reduce((a, v, i) => a + (v[0] === sj.circ[i][1] ? 1 : 0) + (v[1] === sj.circ[i][2] ? 1 : 0), 0) /
        (V.length * 2);
      if (done) return epNote(P, n);
      if (V.some(v => !v[0] || !v[1])) return toast('Complète tous les circuits.');
      bump(n > 0.7, Math.round(n * 25));
      draw(true);
    };
  };
  draw();
}
function epCarnet(P, sj) {
  // chaque information va dans la bonne rubrique de la fiche
  const R = {
      'Date et lieu': `Aujourd’hui, ${sj.n.toLowerCase()}`,
      'Symptôme constaté': 'Ne fonctionne plus depuis ce matin',
      'Cause trouvée': 'Contact défectueux, mis en évidence par la mesure',
      'Action réalisée': `Remplacement : ${sj.dev}`,
      'Contrôle après travaux': 'Essai de fonctionnement et mesure du courant : bons',
      'Suite à donner': 'Contrôle des serrages à la prochaine visite'
    },
    K = Object.keys(R),
    L = shuf(K),
    V = {};
  let sel = null;
  const draw = done => {
    const pris = new Set(Object.values(V));
    app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Ma copie</button><h2 class="l3-t">Carnet de maintenance</h2><p class="l3-sub">Touche une information, puis la rubrique où elle va.</p><div class="l3-panel"><div class="xp-fic">${K.map(k => `<button data-k="${esc(k)}" ${done ? 'disabled' : ''} class="${done ? (V[k] === k ? 'ok' : 'ko') : ''}"><small>${k}</small>${V[k] ? esc(R[V[k]]) : '…'}</button>`).join('')}</div><div class="l3-as">${L.filter(
      k => !pris.has(k)
    )
      .map(k => `<button data-v="${esc(k)}" class="${sel === k ? 'sel' : ''}">${esc(R[k])}</button>`)
      .join(
        ''
      )}</div><button class="btn y" id="ok">${done ? 'Retour à ma copie' : 'Signer la fiche'}</button></div></div>`;
    $('#bk').onclick = () => go(epCopie);
    $$('[data-v]').forEach(b => (b.onclick = () => ((sel = b.dataset.v), draw())));
    $$('[data-k]').forEach(
      b => (b.onclick = () => (sel ? ((V[b.dataset.k] = sel), (sel = null)) : delete V[b.dataset.k], draw()))
    );
    $('#ok').onclick = () => {
      const n = K.filter(k => V[k] === k).length / K.length;
      if (done) return epNote(P, n);
      if (Object.keys(V).length < K.length) return toast('Remplis toutes les rubriques.');
      bump(n > 0.7, Math.round(n * 15));
      draw(true);
    };
  };
  draw();
}
