/**
 * Module : l'électricité industrielle
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'industriel',
  t: "L'électricité industrielle",
  ic: 'motor',
  col: '#37474f',
  ep: 'EP1 · EP2 · EP3',
  gens: ['iMoteur', 'aMcal', 'ac3', 'thermiqueRange', 'tri', 'vitesse', 'cosRel'],
  wiring: ['auto', 'deuxpostes', 'sig', 'inv', 'dd3p', 'dd3c', 'inv3', 'etoile3', 'triangle3'],
  dm: true,
  cours: `
# 1. La distribution dans un site industriel
- L'énergie arrive souvent en **HTA** (20 kV) : le site possède son propre **poste de transformation HTA/BT** (transformateur, protections HTA).
- Le **TGBT** (tableau général basse tension) distribue vers des **tableaux divisionnaires** (ateliers, bureaux, éclairage) puis vers les **armoires** des machines.
- Canalisations : **chemins de câbles** (tôle perforée, dalles, échelles, fil), **canalisations électriques préfabriquées** (« gaines à barres ») avec boîtiers de dérivation, câbles **U1000 R2V** ou **H07RN-F** pour les liaisons souples.
- Le réseau est en **triphasé 230/400 V** ; les récepteurs puissants (moteurs, fours) sont triphasés.

# 2. Les schémas de liaison à la terre en industrie
- **TN-S** : neutre et PE **séparés** ; un défaut d'isolement = court-circuit, coupé par les **disjoncteurs ou fusibles** (on vérifie les longueurs de câble pour que la coupure soit assez rapide).
- **TN-C** : neutre et PE **confondus** en un conducteur **PEN** (vert-jaune repéré bleu aux extrémités). Interdit pour les sections inférieures à 10 mm² en cuivre et pour les canalisations mobiles ; **pas de DDR** possible en TN-C.
- **IT** : neutre **isolé** ; au **1er défaut**, rien ne coupe, le **CPI** (contrôleur permanent d'isolement) **signale** ; il faut chercher le défaut (localisateur) avant le 2e défaut, qui, lui, provoque une coupure. Pour les process qui ne doivent pas s'arrêter (four verrier, hôpital, chimie).
- On peut combiner : TN-S en tête, IT sur une partie sensible avec un transformateur d'isolement.

# 3. L'armoire électrique
- **Enveloppe** métallique ou polyester, indice **IP54** courant en atelier (IP65 en milieu humide/poussiéreux), porte reliée à la masse par **tresse**.
- **Plaque de montage**, **rails DIN** 35 mm, **goulottes à fentes**, **borniers** repérés (puissance, commande, capteurs), **presse-étoupe** pour les entrées de câbles.
- **Interrupteur-sectionneur général** cadenassable, poignée sur la porte (verrouillage de porte : on n'ouvre qu'hors tension).
- **Transformateur de commande** (400 V / 24 V ou 230 V / 24 V) : la commande est en **TBT** pour la sécurité ; **alimentation 24 V continu** pour l'automate et les capteurs.
- **Repérage** : chaque appareil (Q1, KM1, F1…), chaque fil (bagues de repérage), chaque borne (X1:1…) ; le **dossier** comprend les **folios** du schéma, la **nomenclature** et le plan d'implantation.
|Couleur des conducteurs (armoire, NF EN 60204-1)|Usage|
|Noir|circuits de **puissance** (AC et DC)|
|Rouge|circuits de **commande en alternatif**|
|Bleu foncé|circuits de **commande en continu**|
|Orange|circuits d'**interverrouillage** alimentés par une source extérieure (restent sous tension quand le sectionneur est ouvert)|
|Bleu clair|**neutre**|
|Vert-jaune|**protection** (PE)|

# 4. Le départ moteur
Les trois fonctions : **sectionner**, **protéger** (courts-circuits **et** surcharges), **commander**.
|Solution|Appareils|
|Classique « 3 produits »|**sectionneur porte-fusibles aM** (Q1) + **contacteur** (KM1) + **relais thermique** (F1)|
|« 2 produits »|**disjoncteur-moteur** magnétothermique (Q1 : sectionne et protège) + **contacteur** (KM1)|
|Intégré|démarreur-contrôleur ou **variateur de vitesse** avec protections intégrées|
- **Fusibles aM** : calibre choisi juste au-dessus du courant nominal du moteur ; ils supportent la pointe de démarrage (5 à 8 In) et coupent les courts-circuits.
- **Relais thermique** : réglé **sur l'In de la plaque** (à la tension du réseau). **Classe 10** pour un démarrage normal, classe 20 ou 30 pour un démarrage long (forte inertie).
- **Contacteur** : choisi selon la **catégorie d'emploi** : **AC-3** pour les moteurs à cage (démarrage et coupure moteur lancé) ; AC-1 pour les charges résistives ; AC-4 pour l'inversion et la marche par à-coups. Son calibre AC-3 doit être **≥ In du moteur**.
- Repère utile : en 400 V triphasé, un moteur asynchrone absorbe environ **2 A par kW** (ex. 4 kW ≈ 8,5 A).

# 5. Les démarrages et l'inversion
- **Direct** : simple, pointe de courant 5 à 8 In, couple maximal.
- **Étoile-triangle** : KM1 (ligne) + KM2 (étoile) + KM3 (triangle) + temporisation. Courant et couple de démarrage **divisés par 3**. Uniquement si le moteur fonctionne en **triangle** sur le réseau (plaque 400/690 V sur 400 V). KM2 et KM3 sont **verrouillés** entre eux.
- **Démarreur progressif** (gradateur) : monte la tension progressivement, réduit les à-coups mécaniques.
- **Variateur de fréquence** : règle la **vitesse** (f de 0 à 50 Hz et plus), **rampes** d'accélération et de décélération, protections intégrées, économies d'énergie sur pompes et ventilateurs. Il crée des harmoniques et des courants de fuite : différentiel de **type B** (ou adapté) en amont si nécessaire, câble moteur **blindé**.
- **Inversion du sens de marche** : deux contacteurs KM1 (avant) et KM2 (arrière) qui **permutent deux phases**, avec **verrouillage électrique** (contact NC de KM2 dans le circuit de KM1 et inversement) **et mécanique**. Sinon : court-circuit entre phases.

# 6. La commande : boutons, voyants, sécurité
|Voyant (NF EN 60204-1)|Signification|
|Rouge|**urgence**, condition dangereuse|
|Jaune|**anormal**, condition critique imminente|
|Vert|**normal**|
|Bleu|action **obligatoire** de l'opérateur|
|Blanc|information **neutre**|
- **Arrêt d'urgence** : coup de poing **rouge sur fond jaune**, contact **NC à ouverture positive**, à accrochage ; le réarmement ne doit **pas** redémarrer la machine tout seul.
- Bouton **marche** : blanc (préféré), gris, noir ou vert ; bouton **arrêt** : noir (préféré), gris ou blanc (rouge admis), jamais vert.
- **Sécurité des machines** : protecteurs (carters) avec **interrupteurs de position de sécurité**, **modules de sécurité** pour surveiller arrêts d'urgence et barrières immatérielles. Arrêt de **catégorie 0** = coupure immédiate de l'énergie ; **catégorie 1** = arrêt commandé puis coupure.

# 7. L'automate programmable (API)
- **Entrées** (TOR = tout ou rien, ou analogiques 0-10 V / 4-20 mA) : boutons, capteurs, fins de course. **Sorties** : à **relais** (polyvalentes) ou à **transistors** (rapides, 24 V DC) : bobines de contacteurs, voyants, distributeurs pneumatiques.
- Alimentation **24 V continu** ; langages : **Ladder** (à contacts), **Grafcet / SFC**, blocs fonctions, texte structuré.
- **Grafcet** : une suite d'**étapes** (carrés ; l'étape **initiale** a un **double carré**) et de **transitions** (traits) portant une **réceptivité** (condition). Une transition est franchie quand l'étape précédente est **active** et que la réceptivité est **vraie** ; les **actions** (rectangles à droite) sont exécutées tant que l'étape est active.
- **Capteurs** : **inductif** (métaux), **capacitif** (tous matériaux, liquides), **photoélectrique** (barrage, reflex, proximité), **fin de course** mécanique, **codeur** (position, vitesse), **sonde** de température (PT100), **pressostat**.
- Capteur **3 fils** : **marron = +24 V**, **bleu = 0 V**, **noir = sortie**. **PNP** : la sortie fournit le **+** à l'entrée de l'automate (logique positive, la plus répandue en Europe) ; **NPN** : la sortie ramène le **0 V**.

# 8. L'énergie réactive et la qualité de l'énergie
- Les moteurs consomment de l'énergie **réactive** : cos φ faible → courant plus élevé, pertes, pénalités. On installe une **batterie de condensateurs** (fixe ou en gradins automatiques) pour remonter le cos φ, objectif courant ≈ **0,93** (tan φ ≤ 0,4).
- **Harmoniques** (variateurs, alimentations électroniques) : échauffement du neutre, déclenchements intempestifs → filtres, neutre dimensionné.

# 9. Maintenance et sécurité en industrie
- **Consignation multi-énergies** : électrique, mais aussi **pneumatique** (purger), **hydraulique**, **mécanique** (charges suspendues, ressorts, volants d'inertie), **thermique**. Chaque intervenant pose **son cadenas** (moraillon multi-cadenas).
- Maintenance **préventive** (graissage, resserrage, thermographie des armoires, mesures d'isolement des moteurs au mégohmmètre), **corrective**, et suivi sur **GMAO**.
- Avant de raccorder un moteur : **ordre des phases**, **couplage** sur la plaque à bornes, **isolement** des enroulements, réglage du thermique, sens de rotation contrôlé par un bref essai.
`,
  gloss: [
    ['TGBT', "Tableau général basse tension, en tête de la distribution d'un site."],
    ['Chemin de câbles', 'Support métallique (tôle, échelle, fil) qui porte les câbles.'],
    ['Canalisation préfabriquée', '« Gaine à barres » avec boîtiers de dérivation.'],
    ['PEN', 'Conducteur commun neutre + protection en régime TN-C.'],
    ['CPI', "Contrôleur permanent d'isolement, signale le 1er défaut en IT."],
    ['Transformateur de commande', 'Abaisse la tension (ex. 400/24 V) pour la commande en TBT.'],
    ['AC-3', "Catégorie d'emploi des contacteurs pour moteurs à cage."],
    ['Disjoncteur-moteur', 'Sectionne et protège un moteur (thermique réglable + magnétique).'],
    ['Classe 10', 'Relais thermique pour démarrage normal (déclenche en moins de 10 s à 7,2 Ir).'],
    ['Étoile-triangle', 'Démarrage qui divise par 3 courant et couple de démarrage.'],
    ['Variateur de fréquence', "Règle la vitesse d'un moteur asynchrone par la fréquence."],
    ['Verrouillage', "Empêche deux contacteurs incompatibles d'être fermés ensemble."],
    ['TOR', 'Tout ou rien : entrée ou sortie à deux états.'],
    ['Grafcet', 'Représentation séquentielle : étapes, transitions, réceptivités, actions.'],
    ['Réceptivité', 'Condition associée à une transition du Grafcet.'],
    ['PNP', "Capteur dont la sortie fournit le + 24 V à l'entrée de l'automate."],
    ['Ouverture positive', "Contact NC dont l'ouverture est garantie mécaniquement (AU)."],
    ['Batterie de condensateurs', "Relève le cos φ d'une installation industrielle."],
    ['Consignation multi-énergies', 'Électrique + pneumatique + hydraulique + mécanique + thermique.'],
    ["Rouge (fil d'armoire)", 'Commande en courant alternatif.'],
    ["Noir (fil d'armoire)", 'Circuits de puissance.'],
    ["Orange (fil d'armoire)", 'Interverrouillage alimenté par une source extérieure.']
  ],
  ex: [
    q(
      "Quel appareil distribue l'énergie en tête d'un site industriel ?",
      ['Le TGBT', 'Le coffret de communication', 'Le contacteur jour/nuit', 'Le délesteur'],
      ''
    ),
    q(
      "En régime IT, que se passe-t-il au premier défaut d'isolement ?",
      [
        "Le CPI le signale, l'installation continue de fonctionner",
        'Tout disjoncte',
        'Le neutre fond',
        "Le transformateur s'arrête"
      ],
      ''
    ),
    q('Dans quel régime le neutre et le PE sont-ils confondus (PEN) ?', ['TN-C', 'TN-S', 'TT', 'IT'], ''),
    q(
      'Peut-on installer un différentiel en régime TN-C ?',
      ['Non', 'Oui, toujours', 'Seulement en 30 mA', 'Seulement en type B'],
      'Le courant de défaut repasse dans le PEN, le tore ne voit aucun déséquilibre exploitable.'
    ),
    q(
      "Quelle catégorie d'emploi pour un contacteur qui commande un moteur à cage ?",
      ['AC-3', 'AC-1', 'DC-1', 'AC-15'],
      ''
    ),
    q(
      'Un moteur de 4 kW en 400 V triphasé absorbe environ :',
      ['8 à 9 A', '4 A', '17 A', '40 A'],
      'Repère : environ 2 A par kW.'
    ),
    q(
      'Le relais thermique se règle sur :',
      [
        'Le courant nominal de la plaque, à la tension du réseau',
        'Le calibre des fusibles',
        '5 fois In',
        'La puissance en kW'
      ],
      ''
    ),
    q('Quels fusibles dans un sectionneur de départ moteur ?', ['aM', 'gG', 'gF', 'Aucun'], ''),
    q(
      'Quelle couleur pour les fils de commande en courant alternatif dans une armoire ?',
      ['Rouge', 'Noir', 'Bleu clair', 'Vert-jaune'],
      ''
    ),
    q(
      'Quelle couleur pour les fils de puissance dans une armoire ?',
      ['Noir', 'Rouge', 'Bleu foncé', 'Orange'],
      ''
    ),
    q(
      'Les fils de commande en courant continu (24 V DC) sont :',
      ['Bleu foncé', 'Rouge', 'Noir', 'Blanc'],
      ''
    ),
    q(
      'Que signifie un fil orange dans une armoire ?',
      ['Interverrouillage alimenté par une source extérieure', 'Neutre', 'Puissance', 'Terre'],
      'Il peut rester sous tension armoire sectionnée !'
    ),
    q(
      'Un voyant jaune signale :',
      ['Une condition anormale', 'Un fonctionnement normal', 'Une urgence', 'Une information neutre'],
      ''
    ),
    q(
      'Un voyant vert signale :',
      ['Un fonctionnement normal', 'Une urgence', 'Une action obligatoire', 'Un défaut'],
      ''
    ),
    q("Quelle couleur est interdite pour un bouton d'arrêt ?", ['Vert', 'Noir', 'Gris', 'Rouge'], ''),
    q(
      'Le démarrage étoile-triangle convient à un moteur de plaque :',
      [
        '400/690 V sur un réseau 400 V',
        '230/400 V sur un réseau 400 V',
        'Tous les moteurs',
        'Les moteurs monophasés'
      ],
      ''
    ),
    q(
      'Dans un démarrage étoile-triangle, quels contacteurs doivent être verrouillés entre eux ?',
      ['Étoile (KM2) et triangle (KM3)', 'Ligne et étoile', 'Ligne et triangle', 'Aucun'],
      ''
    ),
    q(
      "Quel appareil permet de régler la vitesse d'un moteur asynchrone ?",
      [
        'Le variateur de fréquence',
        'Le démarreur étoile-triangle',
        'Le relais thermique',
        'Le transformateur de commande'
      ],
      ''
    ),
    q(
      'Un capteur inductif 3 fils : le fil marron est raccordé au :',
      ['+ 24 V', '0 V', 'Signal de sortie', 'PE'],
      ''
    ),
    q(
      "Le fil noir d'un capteur 3 fils correspond à :",
      ['La sortie (signal)', 'Le + 24 V', 'Le 0 V', 'La terre'],
      ''
    ),
    q(
      'Un capteur PNP :',
      [
        "Fournit le + à l'entrée de l'automate quand il détecte",
        "Ramène le 0 V à l'entrée",
        'Fonctionne en 230 V',
        "N'a que 2 fils"
      ],
      ''
    ),
    q(
      "Dans un Grafcet, l'étape initiale est représentée par :",
      ['Un double carré', 'Un cercle', 'Un triangle', 'Un rectangle à droite'],
      ''
    ),
    q(
      'Une transition du Grafcet est franchie quand :',
      [
        "L'étape précédente est active et la réceptivité est vraie",
        "L'action est terminée",
        "L'étape suivante est active",
        'On appuie sur Arrêt'
      ],
      ''
    ),
    q(
      "Une sortie à transistors d'automate est adaptée :",
      [
        'Aux commandes rapides en 24 V continu',
        'Aux charges 230 V de forte puissance',
        'Aux moteurs directement',
        'Au réseau HTA'
      ],
      ''
    ),
    q(
      'Quel capteur détecte un objet en plastique ou un niveau de liquide ?',
      ['Capacitif', 'Inductif', 'Fin de course magnétique', 'Codeur'],
      ''
    ),
    q(
      'À quoi sert une batterie de condensateurs dans une usine ?',
      [
        "Relever le cos φ (compenser l'énergie réactive)",
        "Stocker l'énergie la nuit",
        'Remplacer le transformateur',
        'Protéger contre la foudre'
      ],
      ''
    ),
    q('Quel objectif de cos φ vise-t-on souvent ?', ['Environ 0,93', '0,5', '0,1', 'Exactement 0'], ''),
    q(
      'La consignation en industrie doit concerner :',
      [
        'Toutes les énergies : électrique, pneumatique, hydraulique, mécanique, thermique',
        "L'électricité seulement",
        'Le pneumatique seulement',
        "Rien si la machine est à l'arrêt"
      ],
      ''
    ),
    q(
      'Un arrêt de catégorie 0 correspond à :',
      [
        "Une coupure immédiate de l'énergie",
        'Un arrêt commandé puis coupure',
        'Un arrêt sans coupure',
        'Une mise en veille'
      ],
      ''
    ),
    q("Quel indice IP est courant pour une armoire d'atelier ?", ['IP54', 'IP20', 'IP00', 'IPX8'], ''),
    q(
      'Le disjoncteur-moteur remplace :',
      [
        'Le sectionneur porte-fusibles et le relais thermique',
        'Le contacteur',
        "L'automate",
        'Le transformateur'
      ],
      ''
    ),
    q(
      'Un relais thermique de classe 20 est choisi pour :',
      [
        'Un démarrage long (forte inertie)',
        'Un démarrage très court',
        'Un moteur monophasé uniquement',
        'Un éclairage'
      ],
      ''
    ),

    vf('En régime TN-S, le neutre et le PE sont séparés.', true, ''),
    vf(
      "Un défaut d'isolement en TN-S est coupé par les disjoncteurs ou fusibles.",
      true,
      "C'est un court-circuit phase-PE."
    ),
    vf('Le transformateur de commande permet de travailler en TBT dans le circuit de commande.', true, ''),
    vf(
      'Un fusible gG est le meilleur choix pour protéger un moteur contre les surcharges.',
      false,
      'On utilise aM + relais thermique, ou un disjoncteur-moteur.'
    ),
    vf("Le calibre AC-3 du contacteur doit être au moins égal à l'In du moteur.", true, ''),
    vf(
      "Le réarmement d'un arrêt d'urgence doit redémarrer la machine automatiquement.",
      false,
      'Jamais : il faut une action volontaire de remise en marche.'
    ),
    vf(
      'Un fil orange dans une armoire peut rester sous tension quand le sectionneur général est ouvert.',
      true,
      ''
    ),
    vf("Un variateur de fréquence peut faire des économies d'énergie sur une pompe.", true, ''),
    vf('Le PEN peut être utilisé sur une rallonge souple.', false, 'Interdit sur les canalisations mobiles.'),
    vf('En logique PNP, la sortie du capteur fournit le + 24 V.', true, ''),
    vf(
      'Dans un Grafcet, plusieurs étapes peuvent être actives en même temps.',
      true,
      'Avec des divergences en ET (séquences simultanées).'
    ),
    vf("L'inversion de sens de marche se fait en permutant deux phases.", true, ''),
    vf("Avant de raccorder un moteur, il est inutile de mesurer l'isolement de ses enroulements.", false, ''),

    tr(
      'Un départ moteur assure : [sectionner], [protéger] contre courts-circuits et surcharges, et [commander].',
      ['éclairer', 'mesurer'],
      ''
    ),
    tr(
      "Fils d'armoire : [noir] pour la puissance, [rouge] pour la commande alternative, [bleu foncé] pour la commande continue.",
      ['vert-jaune', 'bleu clair'],
      ''
    ),
    tr('Capteur 3 fils : marron = [+24 V], bleu = [0 V], noir = [sortie].', ['terre', 'phase'], ''),
    tr(
      "Le contacteur d'un moteur à cage est choisi en catégorie [AC-3] ; le relais thermique est réglé sur l'[In] de la plaque.",
      ['AC-1', 'Icc'],
      ''
    ),
    tr('En régime [IT], le premier défaut est signalé par un [CPI].', ['TT', 'DDR'], ''),
    tr('Voyants : [rouge] = urgence, [jaune] = anormal, [vert] = normal.', ['bleu', 'blanc'], ''),

    rel('Relie le régime de neutre à sa particularité', [
      ['TT', 'Masses à la terre, protection par DDR'],
      ['TN-S', 'N et PE séparés, défaut = court-circuit'],
      ['TN-C', 'PEN commun, pas de DDR'],
      ['IT', 'Neutre isolé, CPI']
    ]),
    rel("Relie la catégorie d'emploi à l'usage", [
      ['AC-1', 'Charges résistives'],
      ['AC-3', 'Moteurs à cage, coupure moteur lancé'],
      ['AC-4', 'Inversion, marche par à-coups']
    ]),
    rel('Relie la couleur du voyant à son sens', [
      ['Rouge', 'Urgence'],
      ['Jaune', 'Anormal'],
      ['Vert', 'Normal'],
      ['Bleu', 'Action obligatoire'],
      ['Blanc', 'Information']
    ]),
    rel("Relie le capteur à ce qu'il détecte", [
      ['Inductif', 'Métaux'],
      ['Capacitif', 'Tous matériaux, liquides'],
      ['Photoélectrique', "Coupure d'un faisceau"],
      ['Codeur', 'Position, vitesse'],
      ['PT100', 'Température']
    ]),

    cw("Mots croisés : l'industrie", [
      ['ARMOIRE', "Enveloppe des appareillages d'une machine"],
      ['AUTOMATE', 'Il exécute le programme'],
      ['GRAFCET', 'Étapes et transitions'],
      ['CONTACTEUR', 'Il commande le moteur'],
      ['VARIATEUR', 'Il règle la vitesse'],
      ['CAPTEUR', "Il informe l'automate"],
      ['CONDENSATEUR', 'Il relève le cos phi'],
      ['BORNIER', 'Rangée de bornes repérées'],
      ['SECTIONNEUR', 'Il isole avant intervention']
    ]),

    er("Le contacteur d'un moteur à cage est choisi en catégorie {AC-1|AC-3}.", ''),
    er("Les fils de puissance d'une armoire sont {rouges|noirs}.", ''),
    er('En régime IT, le premier défaut {provoque une coupure|est signalé par le CPI}.', ''),
    er("Le fil marron d'un capteur 3 fils va au {0 V|+24 V}.", ''),
    er('Un voyant vert signifie {une urgence|un fonctionnement normal}.', ''),
    er('Le démarrage étoile-triangle divise le courant de démarrage par {2|3}.', ''),

    ord("Remets dans l'ordre la mise en service d'un départ moteur", [
      'Vérifier la plaque signalétique et le couplage',
      "Mesurer l'isolement des enroulements",
      "Régler le relais thermique sur l'In de la plaque",
      "Vérifier l'ordre des phases",
      'Essai bref : contrôler le sens de rotation',
      'Mesurer le courant à la pince en fonctionnement'
    ]),
    ord("Remets dans l'ordre le trajet de l'énergie sur un site industriel", [
      'Réseau HTA 20 kV',
      'Poste de transformation HTA/BT',
      'TGBT',
      "Tableau divisionnaire d'atelier",
      'Armoire de la machine',
      'Départ moteur et moteur'
    ]),
    tri("Entrée ou sortie de l'automate ?", {
      Entrée: ['Bouton marche', 'Capteur inductif', 'Fin de course', 'Pressostat'],
      Sortie: ['Bobine de contacteur', 'Voyant', 'Distributeur pneumatique', 'Sirène']
    }),
    tri("Fil d'armoire : quelle couleur ?", {
      Noir: ['Alimentation moteur', 'Sortie de sectionneur vers contacteur'],
      Rouge: ['Commande 24 V alternatif de bobine', "Boucle d'arrêt d'urgence en 230 V AC"],
      'Bleu foncé': ['Capteur 24 V DC', 'Entrée automate 24 V DC']
    })
  ]
});
