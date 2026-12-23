/**
 * Module : le photovoltaïque
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'pv',
  t: 'Le photovoltaïque',
  ic: 'solar',
  col: '#f9a825',
  ep: 'EP1 · EP2',
  gens: ['pvVoc', 'pvNb', 'pvAuto', 'pvProd2', 'pvStr'],
  wiring: ['pvinj'],
  cours: `
# 1. De la lumière à l'électricité
- Une **cellule photovoltaïque** (silicium) transforme la lumière en **courant continu**. Plusieurs cellules en série forment un **module** (le « panneau »), plusieurs modules forment un **champ**.
- La puissance d'un module s'exprime en **Wc** (watt-crête) : sa puissance dans les **conditions standard de test (STC)** : ensoleillement de **1 000 W/m²** et cellules à **25 °C**.
- Un module courant de 2025 fait environ **400 à 500 Wc** pour 1,7 à 2 m².
- Ordre de grandeur en France : **1 kWc produit 1 000 à 1 400 kWh par an** (plus au sud qu'au nord).
- Orientation idéale : **plein sud**, inclinaison d'environ **30°**. L'est et l'ouest restent intéressants (production étalée sur la journée).

# 2. Les grandeurs d'un module (fiche technique)
|Grandeur|Symbole|Ce que c'est|
|Tension à vide|**Voc**|tension maximale, quand aucun courant ne circule|
|Courant de court-circuit|**Isc**|courant maximal, bornes reliées|
|Tension au point de puissance max.|**Vmpp**|tension de fonctionnement idéale|
|Courant au point de puissance max.|**Impp**|courant de fonctionnement idéal|
|Puissance crête|**Pc**|Vmpp × Impp en conditions STC|
- **Plus il fait froid, plus la tension monte** : le coefficient de température de Voc est négatif (environ **−0,3 %/°C**). On calcule donc la tension maximale de la chaîne au **froid** (souvent −10 °C) pour ne jamais dépasser la tension maximale d'entrée de l'onduleur.
- **Plus il y a de lumière, plus le courant monte** ; la tension, elle, varie peu avec l'ensoleillement.

# 3. Série et parallèle
- Modules en **série** = une **chaîne** (string) : les **tensions s'additionnent**, le courant reste celui d'un module.
- Chaînes en **parallèle** : les **courants s'additionnent**, la tension reste celle d'une chaîne.
- Toutes les chaînes branchées en parallèle doivent avoir le **même nombre de modules** et la même orientation.
- **Ombrage** : une seule cellule à l'ombre freine toute la chaîne. Les **diodes de dérivation (bypass)** limitent la perte ; les **optimiseurs** et **micro-onduleurs** rendent chaque module indépendant.

# 4. L'onduleur
- L'**onduleur** transforme le continu en **alternatif 230 V 50 Hz** synchronisé sur le réseau.
- Il cherche en permanence le point de puissance maximale : c'est le **MPPT** (Maximum Power Point Tracking).
- **Onduleur central** (ou « string ») : tout le continu descend jusqu'à lui. **Micro-onduleurs** : un par module, sous le panneau, il ne descend que de l'alternatif.
- **Protection de découplage (anti-îlotage)** : si le réseau disparaît, l'onduleur **s'arrête automatiquement** en quelques dixièmes de seconde. Il ne doit jamais alimenter le réseau coupé, où un agent intervient peut-être.
- L'onduleur se coupe aussi si la tension du réseau est trop haute (au-delà de **253 V**, soit 230 V + 10 %) ou la fréquence anormale.

# 5. L'installation côté continu (DC)
- **Câbles solaires** à double isolation, résistants aux UV (type **H1Z2Z2-K**), et **connecteurs** étanches (type **MC4**) : on ne mélange jamais deux marques de connecteurs.
- **Interrupteur-sectionneur DC** : il coupe **en charge** le courant continu avant l'onduleur.
- **Parafoudre DC** selon la longueur des câbles et la zone.
- **Fusibles de chaîne** nécessaires, en général, dès **3 chaînes en parallèle** (sinon un défaut ferait refluer le courant de toutes les autres chaînes dans une seule).
- **Liaison équipotentielle** : les cadres métalliques et les structures sont reliés à la terre.
! Le courant continu n'a **pas de passage par zéro** : un **arc électrique** ne s'éteint pas tout seul. On ne débranche **jamais un connecteur sous charge** : on ouvre d'abord le sectionneur DC.
! Les modules produisent une tension **dès qu'il y a de la lumière**. Pour intervenir sur le DC : sectionneur ouvert, et au besoin **bâche opaque** sur les modules. Habilitation **BP** (photovoltaïque).

# 6. L'installation côté alternatif (AC)
- Le **coffret AC** contient : un **disjoncteur** dédié au circuit de production, un **interrupteur différentiel 30 mA** (type selon l'onduleur), souvent un **parafoudre AC**.
- Le circuit de production est **dédié** : aucune prise ni lampe dessus.
- **Étiquetage obligatoire** : « Attention, deux sources de tension » sur le tableau, signalétique sur les coffrets et les boîtes de jonction.
- Avant la mise en service : **attestation de conformité visée par le Consuel**, puis raccordement par **Enedis** (compteur Linky qui compte l'injection).

# 7. Autoconsommation et revente
|Mode|Principe|
|**Autoconsommation totale**|on consomme tout, rien n'est vendu (le surplus est perdu ou stocké)|
|**Autoconsommation avec vente du surplus**|on consomme d'abord, le surplus part sur le réseau et est payé|
|**Vente totale**|toute la production est injectée et vendue|
- **Taux d'autoconsommation** = énergie autoconsommée ÷ énergie produite. **Taux d'autoproduction** = énergie autoconsommée ÷ énergie consommée.
- Pour autoconsommer plus : faire tourner le **chauffe-eau**, le lave-linge, la recharge de la voiture **en journée** (routeur solaire, programmation), ajouter une **batterie** (souvent lithium-fer-phosphate, LFP).

# 8. Contrôles et maintenance
- À la mise en service : polarité de chaque chaîne, **Voc** et **Isc** mesurés et comparés à la fiche, **isolement** côté DC, continuité de l'équipotentialité.
- En exploitation : suivre la production (application de l'onduleur), nettoyer si nécessaire, contrôler serrages et connecteurs, surveiller les messages de l'onduleur (défaut d'isolement, réseau absent, surtension).
`,
  gloss: [
    ['Wc', "Watt-crête : puissance d'un module en conditions standard (1 000 W/m², 25 °C)."],
    ['STC', 'Conditions standard de test : 1 000 W/m² et 25 °C.'],
    ['Voc', "Tension à vide d'un module (aucun courant)."],
    ['Isc', "Courant de court-circuit d'un module."],
    ['MPPT', "Recherche du point de puissance maximale, faite par l'onduleur."],
    ['Onduleur', 'Transforme le courant continu des modules en alternatif 230 V synchronisé sur le réseau.'],
    ['Micro-onduleur', 'Petit onduleur placé sous chaque module.'],
    ['Chaîne', 'Modules branchés en série (string).'],
    ['Anti-îlotage', "Arrêt automatique de l'onduleur quand le réseau disparaît (protection de découplage)."],
    ['Bypass', "Diode de dérivation qui contourne une partie du module à l'ombre."],
    ['Optimiseur', 'Boîtier sous un module qui le rend indépendant des autres.'],
    ['MC4', 'Connecteur étanche des câbles solaires.'],
    ['Autoconsommation', 'Consommer sa propre production.'],
    ['Consuel', "Organisme qui vise l'attestation de conformité avant la mise en service."],
    ['Productible', 'Énergie produite par an pour 1 kWc à un endroit donné (kWh/kWc/an).'],
    ['Routeur', 'Appareil qui envoie le surplus de production vers le chauffe-eau.'],
    ['LFP', 'Batterie lithium-fer-phosphate, courante pour le stockage solaire.'],
    ['BP', 'Habilitation pour intervenir sur une installation photovoltaïque.']
  ],
  ex: [
    q(
      'Un module photovoltaïque produit du courant :',
      ['Continu', 'Alternatif 230 V', 'Triphasé', 'Alternatif 50 Hz'],
      "Les cellules produisent du continu ; l'onduleur le transforme en alternatif."
    ),
    q(
      'La puissance crête (Wc) est mesurée avec :',
      ['1 000 W/m² et 25 °C', '500 W/m² et 20 °C', 'Le soleil de midi en été', '1 000 W/m² et 0 °C'],
      'Ce sont les conditions standard de test (STC).'
    ),
    q(
      'Des modules branchés en série :',
      [
        'Additionnent leurs tensions',
        'Additionnent leurs courants',
        'Divisent la tension',
        'Ne changent rien'
      ],
      "En série les tensions s'additionnent, le courant reste celui d'un module."
    ),
    q(
      'Deux chaînes identiques en parallèle :',
      [
        'Additionnent leurs courants',
        'Additionnent leurs tensions',
        'Divisent le courant',
        'Doublent la tension'
      ],
      ''
    ),
    q(
      "Quand la température baisse, la tension à vide d'un module :",
      ['Augmente', 'Baisse', 'Ne change pas', 'Devient nulle'],
      'Le coefficient de température de Voc est négatif : il fait froid, la tension monte.'
    ),
    q(
      "On calcule la tension maximale d'une chaîne :",
      ['Au froid (souvent −10 °C)', 'À 25 °C', 'À 70 °C, en plein été', 'La nuit'],
      "C'est au froid que la tension est la plus haute : elle ne doit pas dépasser le maximum de l'onduleur."
    ),
    q(
      "Le rôle du MPPT de l'onduleur :",
      [
        'Trouver le point de puissance maximale des modules',
        'Protéger contre la foudre',
        "Compter l'énergie vendue",
        'Couper la nuit'
      ],
      ''
    ),
    q(
      "Si le réseau Enedis est coupé, l'onduleur :",
      [
        "S'arrête automatiquement (anti-îlotage)",
        "Continue d'alimenter la maison",
        'Alimente tout le quartier',
        'Passe en batterie forcément'
      ],
      "C'est la protection de découplage : on ne doit jamais réalimenter un réseau en travaux."
    ),
    q(
      'Un onduleur réseau se découple si la tension réseau dépasse environ :',
      ['253 V', '230 V', '240 V', '400 V'],
      '253 V = 230 V + 10 %.'
    ),
    q(
      'Pourquoi ne jamais débrancher un connecteur MC4 sous charge ?',
      [
        "L'arc en continu ne s'éteint pas tout seul",
        'Le connecteur est fragile',
        'Ça vide la batterie',
        "Ça dérègle l'onduleur"
      ],
      "En continu, pas de passage par zéro : l'arc s'entretient et brûle."
    ),
    q(
      "L'onduleur est arrêté. Côté DC, on commence par :",
      [
        "Ouvrir l'interrupteur-sectionneur DC",
        'Débrancher les connecteurs MC4',
        'Couper le disjoncteur de la cuisine',
        'Arroser les modules'
      ],
      ''
    ),
    q(
      'Les fusibles de chaîne deviennent nécessaires à partir de :',
      ['3 chaînes en parallèle', '1 chaîne', '2 modules', '10 modules en série'],
      ''
    ),
    q(
      'Le câble solaire typique est de type :',
      ['H1Z2Z2-K', 'H07V-U', 'U1000 R2V', 'Câble téléphone'],
      'Double isolation, résistant aux UV.'
    ),
    q(
      'Un micro-onduleur est installé :',
      ['Sous chaque module', 'Dans le tableau', 'Sur le compteur', 'Dans le chauffe-eau'],
      ''
    ),
    q(
      "L'avantage principal des micro-onduleurs :",
      [
        "Chaque module est indépendant (moins sensible à l'ombre)",
        'Ils sont moins chers',
        'Ils produisent du continu',
        'Ils suppriment le besoin de terre'
      ],
      ''
    ),
    q(
      'Une installation de 3 kWc dans le centre de la France produit environ par an :',
      ['3 600 kWh', '360 kWh', '36 000 kWh', '30 kWh'],
      '1 kWc ≈ 1 200 kWh/an au centre : 3 × 1 200 = 3 600 kWh.'
    ),
    q(
      "Le taux d'autoconsommation, c'est :",
      ['Autoconsommé ÷ produit', 'Produit ÷ consommé', 'Consommé ÷ produit', 'Vendu ÷ produit'],
      ''
    ),
    q(
      'Pour autoconsommer davantage, on fait chauffer le chauffe-eau :',
      [
        'En journée, quand les panneaux produisent',
        'La nuit en heures creuses',
        'Jamais',
        "Seulement l'hiver"
      ],
      'Avec un routeur solaire ou une programmation en milieu de journée.'
    ),
    q(
      "Le document à obtenir avant la mise en service d'une installation PV :",
      [
        'Attestation de conformité visée par le Consuel',
        'Un permis de conduire',
        "Un certificat d'habilitation BR",
        'Rien'
      ],
      ''
    ),
    q(
      "L'habilitation pour intervenir sur une installation photovoltaïque :",
      ['BP', 'B0', 'H2', 'BE Manœuvre'],
      ''
    ),
    q(
      "Sur le tableau d'une maison avec PV, on doit trouver l'étiquette :",
      ['« Attention, deux sources de tension »', '« Courant faible »', '« Haute tension »', 'Aucune'],
      ''
    ),
    q(
      "L'orientation idéale des modules en France :",
      ['Plein sud, environ 30°', 'Plein nord, vertical', 'À plat, toujours', 'Plein est, 60°'],
      ''
    ),
    q(
      "Une seule cellule à l'ombre dans une chaîne :",
      [
        'Réduit la production de toute la chaîne',
        "N'a aucun effet",
        'Augmente la tension',
        "Coupe l'onduleur"
      ],
      ''
    ),
    q(
      'La protection placée au départ du circuit de production côté AC :',
      [
        'Disjoncteur dédié + différentiel 30 mA',
        "Rien, l'onduleur suffit",
        'Un simple fusible 2 A',
        'Une prise de courant'
      ],
      ''
    ),
    vf(
      'Un module ne produit plus de tension quand on ouvre le disjoncteur AC.',
      false,
      "Il produit dès qu'il y a de la lumière : le côté DC reste sous tension."
    ),
    vf(
      "On peut mettre des modules d'orientations différentes dans une même chaîne sans conséquence.",
      false,
      'Toute la chaîne se cale sur le module le moins éclairé.'
    ),
    vf(
      'Le circuit de production PV peut aussi alimenter une prise de courant.',
      false,
      "C'est un circuit dédié."
    ),
    vf("En micro-onduleurs, il n'y a pas de câble DC haute tension qui descend dans la maison.", true, ''),
    vf(
      "La tension d'un module dépend surtout de la température, le courant surtout de l'ensoleillement.",
      true,
      ''
    ),
    vf(
      "On peut mélanger des connecteurs MC4 de marques différentes s'ils se clipsent.",
      false,
      "Risque d'échauffement et d'arc : jamais de mélange."
    ),
    vf(
      "En cas de coupure du réseau, une installation PV sans batterie continue d'alimenter la maison.",
      false,
      "L'onduleur s'arrête (anti-îlotage) : la maison est aussi dans le noir."
    ),
    vf("Une batterie permet de consommer le soir l'énergie produite en journée.", true, ''),
    tr(
      "Les modules produisent du courant [continu], transformé en [alternatif] par l'[onduleur].",
      ['délesteur', 'triphasé'],
      ''
    ),
    tr(
      "En série, les [tensions] s'additionnent ; en parallèle, ce sont les [courants].",
      ['puissances', 'résistances'],
      ''
    ),
    tr('Quand il fait [froid], la tension Voc [augmente].', ['chaud', 'diminue'], ''),
    tr(
      "Si le réseau disparaît, l'onduleur s'arrête : c'est la protection de [découplage], ou [anti-îlotage].",
      ['surcharge', 'délestage'],
      ''
    ),
    rel('Relie chaque grandeur à sa définition', [
      ['Voc', 'Tension à vide'],
      ['Isc', 'Courant de court-circuit'],
      ['Wc', 'Puissance crête'],
      ['MPPT', 'Recherche du point de puissance maximale'],
      ['STC', '1 000 W/m² et 25 °C']
    ]),
    rel('Relie le matériel à son rôle', [
      ['Sectionneur DC', 'Couper le continu en charge'],
      ['Onduleur', 'Continu → alternatif'],
      ['Diode bypass', 'Contourner la zone ombrée'],
      ['Parafoudre', 'Protéger des surtensions'],
      ['Routeur solaire', 'Envoyer le surplus au chauffe-eau']
    ]),
    cw('Mots croisés : le soleil', [
      ['ONDULEUR', 'Il transforme le continu en alternatif'],
      ['CHAINE', 'Modules en série'],
      ['CRETE', 'Watt-…'],
      ['MPPT', 'Suivi du point de puissance maximale'],
      ['BYPASS', "Diode qui contourne l'ombre"],
      ['CONSUEL', "Il vise l'attestation de conformité"],
      ['SURPLUS', "Ce qu'on revend en autoconsommation"],
      ['CELLULE', 'Plus petit élément photovoltaïque']
    ]),
    er(
      "Plus il fait {chaud|froid}, plus la tension d'un module est élevée.",
      'Coefficient de température négatif.'
    ),
    er("En série, les {courants|tensions} des modules s'additionnent.", ''),
    er("Si le réseau est coupé, l'onduleur {continue|s'arrête} : c'est l'anti-îlotage.", ''),
    er('Les fusibles de chaîne sont nécessaires dès {2|3} chaînes en parallèle.', ''),
    ord("Remets dans l'ordre la mise hors tension d'une installation PV pour intervenir", [
      'Couper le disjoncteur AC du circuit de production',
      "Vérifier que l'onduleur s'est arrêté",
      "Ouvrir l'interrupteur-sectionneur DC",
      "Vérifier l'absence de tension côté AC",
      'Couvrir les modules ou mesurer la tension DC avant de déconnecter'
    ]),
    ord("Remets dans l'ordre le chemin de l'énergie", [
      'Cellules et modules',
      'Chaîne (série)',
      'Sectionneur et parafoudre DC',
      'Onduleur',
      'Coffret AC : disjoncteur et différentiel',
      'Tableau de la maison et compteur'
    ]),
    tri('Côté continu (DC) ou côté alternatif (AC) ?', {
      'Côté DC': [
        'Connecteurs MC4',
        'Fusibles de chaîne',
        'Interrupteur-sectionneur DC',
        'Câble H1Z2Z2-K',
        'Diodes bypass'
      ],
      'Côté AC': [
        'Disjoncteur de production',
        'Différentiel 30 mA',
        'Compteur Linky',
        'Étiquette « deux sources »',
        'Coffret AC'
      ]
    }),
    num(
      'Une chaîne de 10 modules de Voc = 41 V à 25 °C. Quelle est sa tension à vide à 25 °C ?',
      410,
      'V',
      0.01,
      'En série : 10 × 41 = 410 V.'
    ),
    num(
      'Une installation de 6 kWc à 1 300 kWh/kWc/an produit combien par an ?',
      7800,
      'kWh',
      0.01,
      '6 × 1 300 = 7 800 kWh.'
    ),
    num(
      "On a produit 4 000 kWh et autoconsommé 2 600 kWh. Taux d'autoconsommation ?",
      65,
      '%',
      0.01,
      '2 600 ÷ 4 000 = 0,65 = 65 %.'
    )
  ]
});
