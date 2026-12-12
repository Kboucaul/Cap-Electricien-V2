/**
 * Module : les bases de l'électricité
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'bases',
  t: "Les bases de l'électricité",
  ic: 'atom',
  col: '#f4b400',
  ep: 'EP1 · EP2 · Maths-Sciences',
  gens: ['ohm', 'serie', 'para', 'conv', 'resistivite'],
  cours: `
# 1. D'où vient le courant ?
La matière est faite d'**atomes**. Un atome a un **noyau** (protons +, neutrons) et des **électrons** (–) qui tournent autour.
- Dans un **conducteur** (cuivre, aluminium, or, argent), certains électrons sont **libres** : ils peuvent se déplacer d'atome en atome.
- Dans un **isolant** (PVC, caoutchouc, verre, céramique, air sec, bois sec), les électrons restent liés : le courant ne passe pas.
- Un **semi-conducteur** (silicium, germanium) est entre les deux : on l'utilise dans les diodes, transistors, LED.
> Le **courant électrique** est un déplacement ordonné d'électrons dans un circuit **fermé**. Circuit ouvert = pas de courant.

# 2. Les 3 grandeurs à connaître par cœur
|Grandeur|Symbole|Unité|Appareil de mesure|Branchement|
|Tension|U|volt (V)|voltmètre|en **parallèle** (en dérivation)|
|Intensité|I|ampère (A)|ampèremètre ou pince|en **série** (ou pince autour d'1 seul fil)|
|Résistance|R|ohm (Ω)|ohmmètre|**hors tension**, composant isolé|
- La **tension** est une différence de potentiel entre 2 points : c'est la « pression » qui pousse les électrons. Exemple : 230 V entre phase et neutre.
- L'**intensité** est le débit d'électrons : la quantité de charges qui passe par seconde.
- La **résistance** est l'opposition au passage du courant. Plus elle est grande, moins le courant passe.
> Image de l'eau : la tension = la pression, l'intensité = le débit, la résistance = l'étroitesse du tuyau.

# 3. La loi d'Ohm
= U = R × I
= I = U / R        R = U / I
- Astuce du triangle : U en haut, R et I en bas. Tu caches la grandeur cherchée : U = R×I, I = U/R, R = U/I.
- Exemple : un radiateur de 26,5 Ω sous 230 V → I = 230 / 26,5 ≈ 8,7 A.
! Toujours travailler en unités de base (V, A, Ω) : convertis les mA en A et les kΩ en Ω **avant** de calculer.

# 4. Multiples et sous-multiples
|Préfixe|Symbole|Valeur|Exemple|
|méga|M|× 1 000 000|1 MΩ = 1 000 000 Ω|
|kilo|k|× 1 000|2,3 kW = 2 300 W|
|milli|m|÷ 1 000|30 mA = 0,030 A|
|micro|µ|÷ 1 000 000|10 µF = 0,000 010 F|
- Pour passer de mA à A : on **divise** par 1 000. De A à mA : on **multiplie** par 1 000.

# 5. Associations de résistances
## En série (les unes à la suite des autres)
= Réq = R1 + R2 + R3 ...
- Le **même courant** traverse toutes les résistances.
- Les tensions s'additionnent : U = U1 + U2 (loi des mailles).
- Si un élément est coupé, **tout** le circuit s'arrête (ex. vieilles guirlandes).
## En parallèle (en dérivation)
= 1/Réq = 1/R1 + 1/R2 ...   et pour 2 résistances : Réq = (R1 × R2) / (R1 + R2)
- Chaque branche a la **même tension**.
- Les courants s'additionnent : I = I1 + I2 (loi des nœuds).
- Réq est toujours **plus petite** que la plus petite des résistances.
> Toutes les prises et lampes d'une maison sont branchées **en parallèle** : chacune reçoit 230 V et fonctionne indépendamment.

# 6. Lois de Kirchhoff
- **Loi des nœuds** : la somme des courants qui arrivent à un nœud = la somme des courants qui en repartent.
- **Loi des mailles** : dans une boucle fermée, la somme algébrique des tensions est nulle (la tension du générateur = la somme des tensions des récepteurs en série).

# 7. Résistance d'un conducteur
= R = ρ × L / S
- ρ (rhô) : résistivité du matériau. Cuivre ≈ 0,017 Ω·mm²/m (à 20 °C) ; aluminium ≈ 0,028 Ω·mm²/m. Pour les calculs de chute de tension on prend souvent 0,0225 pour le cuivre (conducteur chaud, en service).
- L : longueur en mètres (attention : **aller + retour** = 2 × la longueur du câble).
- S : section en mm².
> Plus le câble est **long**, plus R augmente. Plus la section est **grosse**, plus R diminue. La résistance augmente aussi avec la **température**.

# 8. Courant continu et alternatif
- **Continu (DC, =)** : le courant circule toujours dans le même sens (pile, batterie, panneau solaire, alimentation 12 V / 24 V). Il a une **polarité** (+ et –).
- **Alternatif (AC, ~)** : le courant change de sens périodiquement (réseau EDF/Enedis : 230 V, 50 Hz).

# 9. Effets du courant
- **Effet thermique (Joule)** : chauffage, fusible, grille-pain… mais aussi échauffement dangereux des câbles.
- **Effet magnétique** : bobines, moteurs, relais, contacteurs, disjoncteurs (déclencheur magnétique).
- **Effet chimique** : électrolyse, charge des batteries.
- **Effet lumineux** : LED, lampes.
- **Effet physiologique** : sur le corps humain (électrisation) → danger !
`,
  gloss: [
    ['Tension (U)', 'Différence de potentiel entre 2 points, en volts (V). Se mesure en parallèle.'],
    ['Intensité (I)', 'Débit des charges électriques, en ampères (A). Se mesure en série.'],
    ['Résistance (R)', 'Opposition au passage du courant, en ohms (Ω). Se mesure hors tension.'],
    ["Loi d'Ohm", 'U = R × I'],
    ['Conducteur', 'Matériau qui laisse passer le courant (cuivre, aluminium).'],
    ['Isolant', 'Matériau qui ne laisse pas passer le courant (PVC, caoutchouc, verre).'],
    ['Semi-conducteur', 'Matériau intermédiaire (silicium) utilisé en électronique.'],
    ['Résistivité (ρ)', "Caractéristique d'un matériau : cuivre ≈ 0,017 Ω·mm²/m."],
    ['Montage série', "Éléments à la suite : même courant, les tensions s'additionnent."],
    ['Montage parallèle', "Éléments en dérivation : même tension, les courants s'additionnent."],
    ['Loi des nœuds', 'Somme des courants entrants = somme des courants sortants.'],
    ['Loi des mailles', 'Dans une boucle, la somme algébrique des tensions est nulle.'],
    ['Effet Joule', "Échauffement d'un conducteur parcouru par un courant."],
    ['Courant continu', 'Courant qui circule toujours dans le même sens (DC, symbole =).'],
    ['Courant alternatif', 'Courant qui change de sens périodiquement (AC, symbole ~).'],
    ['Électron', 'Particule de charge négative qui se déplace dans les conducteurs.']
  ],
  ex: [
    q(
      "Quelle est l'unité de la tension ?",
      ['Le volt (V)', "L'ampère (A)", "L'ohm (Ω)", 'Le watt (W)'],
      "La tension U s'exprime en volts."
    ),
    q(
      "Quelle est l'unité de l'intensité ?",
      ["L'ampère (A)", 'Le volt (V)', 'Le joule (J)', 'Le hertz (Hz)'],
      "L'intensité I s'exprime en ampères."
    ),
    q(
      'Comment branche-t-on un voltmètre ?',
      [
        "En parallèle sur l'élément",
        "En série avec l'élément",
        'Hors tension uniquement',
        "Autour d'un seul conducteur"
      ],
      "Le voltmètre se branche en dérivation (parallèle), aux bornes de l'élément."
    ),
    q(
      'Comment branche-t-on un ampèremètre ?',
      [
        'En série dans le circuit',
        'En parallèle sur la charge',
        'Entre phase et terre',
        'Sur la prise de terre'
      ],
      "Le courant doit traverser l'ampèremètre : il se place en série. Branché en parallèle, il crée un court-circuit !"
    ),
    q(
      "Quelle formule est la loi d'Ohm ?",
      ['U = R × I', 'P = U × I', 'R = U × I', 'I = R / U'],
      'U = R × I, donc I = U/R et R = U/I.'
    ),
    q(
      'Un récepteur de 46 Ω est alimenté en 230 V. Quel courant le traverse ?',
      ['5 A', '10 580 A', '0,2 A', '184 A'],
      'I = U / R = 230 / 46 = 5 A.'
    ),
    q(
      'Lequel de ces matériaux est un isolant ?',
      ['Le PVC', 'Le cuivre', "L'aluminium", "L'argent"],
      "Le PVC sert d'isolant autour des conducteurs."
    ),
    q(
      'Le silicium est :',
      ['Un semi-conducteur', 'Un excellent conducteur', 'Un isolant parfait', 'Un métal magnétique'],
      'Le silicium est la base des composants électroniques (diodes, transistors).'
    ),
    q("30 mA, c'est :", ['0,030 A', '0,3 A', '3 A', '30 000 A'], 'On divise par 1 000 : 30 mA = 0,030 A.'),
    q(
      'Deux résistances de 10 Ω en série font :',
      ['20 Ω', '5 Ω', '10 Ω', '100 Ω'],
      'En série, on additionne : 10 + 10 = 20 Ω.'
    ),
    q(
      'Deux résistances de 10 Ω en parallèle font :',
      ['5 Ω', '20 Ω', '10 Ω', '0,2 Ω'],
      'Deux résistances identiques en parallèle : R/2 = 5 Ω.'
    ),
    q(
      "Dans un montage en parallèle, qu'est-ce qui est identique pour toutes les branches ?",
      ['La tension', "L'intensité", 'La puissance', 'La résistance'],
      'Toutes les branches sont reliées aux mêmes points : même tension.'
    ),
    q(
      "Dans un montage en série, qu'est-ce qui est identique pour tous les éléments ?",
      ["L'intensité", 'La tension', 'La puissance', 'La résistance'],
      "Il n'y a qu'un seul chemin, donc le même courant partout."
    ),
    q(
      "Si on double la longueur d'un câble, sa résistance :",
      ['Double', 'Est divisée par 2', 'Ne change pas', 'Est multipliée par 4'],
      'R = ρL/S : R est proportionnelle à la longueur.'
    ),
    q(
      "Si on double la section d'un câble, sa résistance :",
      ['Est divisée par 2', 'Double', 'Ne change pas', 'Est multipliée par 4'],
      'R = ρL/S : R est inversement proportionnelle à la section.'
    ),
    q(
      'Quel effet du courant utilise un fusible ?',
      ["L'effet thermique (Joule)", "L'effet chimique", "L'effet lumineux", "L'effet physiologique"],
      'Le fil du fusible chauffe et fond si le courant est trop fort.'
    ),
    q(
      'Quel effet du courant fait tourner un moteur ?',
      ["L'effet magnétique", "L'effet chimique", "L'effet Joule", "L'effet lumineux"],
      'Les bobines créent des champs magnétiques qui font tourner le rotor.'
    ),
    q(
      "Le courant d'une pile est :",
      ['Continu', 'Alternatif', 'Triphasé', 'Sinusoïdal'],
      'Une pile fournit un courant continu, toujours dans le même sens.'
    ),
    q('2,2 kΩ correspond à :', ['2 200 Ω', '220 Ω', '22 Ω', '0,0022 Ω'], 'kilo = × 1 000.'),
    q(
      'Une résistance laisse passer 0,5 A sous 12 V. Sa valeur est :',
      ['24 Ω', '6 Ω', '12,5 Ω', '0,04 Ω'],
      'R = U / I = 12 / 0,5 = 24 Ω.'
    ),

    vf(
      'Le courant circule dans un circuit ouvert.',
      false,
      'Il faut un circuit fermé (une boucle complète) pour que le courant circule.'
    ),
    vf(
      "On mesure une résistance avec l'installation sous tension.",
      false,
      "Toujours hors tension et composant isolé, sinon mesure fausse et risque d'abîmer l'appareil."
    ),
    vf(
      'Un ampèremètre branché en parallèle sur une source crée un court-circuit.',
      true,
      "L'ampèremètre a une résistance quasi nulle : en parallèle, il court-circuite la source."
    ),
    vf(
      'En parallèle, la résistance équivalente est plus petite que la plus petite résistance.',
      true,
      'On ajoute des chemins au courant, donc on diminue la résistance totale.'
    ),
    vf(
      "Le cuivre est un meilleur conducteur que l'aluminium.",
      true,
      "Résistivité cuivre ≈ 0,017 contre ≈ 0,028 Ω·mm²/m pour l'aluminium."
    ),
    vf(
      "Les prises d'un logement sont branchées en série.",
      false,
      'Elles sont en parallèle : chacune reçoit 230 V.'
    ),
    vf(
      "La résistance d'un conducteur augmente quand il chauffe.",
      true,
      "C'est pourquoi on prend ρ = 0,0225 Ω·mm²/m pour le cuivre en service."
    ),
    vf('1 MΩ = 1 000 Ω.', false, '1 MΩ = 1 000 000 Ω (méga = million).'),
    vf(
      'La tension se mesure entre deux points.',
      true,
      "C'est une différence de potentiel : toujours entre 2 points."
    ),
    vf(
      "L'effet Joule peut provoquer un incendie si un câble est sous-dimensionné.",
      true,
      "Un câble trop fin pour le courant chauffe : c'est le rôle des protections d'éviter ça."
    ),
    vf('Le courant du réseau domestique français est continu.', false, 'Il est alternatif : 230 V, 50 Hz.'),
    vf(
      'Dans une maille, la tension du générateur est égale à la somme des tensions des récepteurs en série.',
      true,
      "C'est la loi des mailles."
    ),

    tr(
      'La tension se mesure en [volts] avec un [voltmètre] branché en [parallèle].',
      ['ampères', 'série', 'ohmmètre'],
      'Voltmètre = parallèle, ampèremètre = série.'
    ),
    tr(
      "L'intensité se mesure en [ampères] avec un [ampèremètre] branché en [série].",
      ['volts', 'parallèle', 'wattmètre'],
      "Le courant doit traverser l'appareil."
    ),
    tr(
      "La loi d'Ohm s'écrit U = [R] × [I]. Si R = 10 Ω et I = 2 A, alors U = [20] V.",
      ['P', '5', '12'],
      'U = 10 × 2 = 20 V.'
    ),
    tr(
      "En série, les résistances s'[additionnent] et le [courant] est le même partout.",
      ['divisent', 'tension'],
      ''
    ),
    tr(
      "En parallèle, la [tension] est la même dans chaque branche et les [courants] s'additionnent.",
      ['résistance', 'puissances'],
      'Loi des nœuds pour les courants.'
    ),
    tr(
      "La résistance d'un câble vaut R = ρ × [L] / [S] : elle augmente avec la [longueur] et diminue avec la [section].",
      ['I', 'U', 'tension'],
      'R = ρL/S.'
    ),
    tr(
      "Le cuivre et l'aluminium sont des [conducteurs] ; le PVC et le caoutchouc sont des [isolants].",
      ['semi-conducteurs', 'aimants'],
      ''
    ),
    tr('1 kΩ = [1 000] Ω et 1 mA = [0,001] A.', ['100', '0,01', '1 000 000'], ''),

    rel('Relie chaque grandeur à son unité', [
      ['Tension', 'Volt (V)'],
      ['Intensité', 'Ampère (A)'],
      ['Résistance', 'Ohm (Ω)'],
      ['Puissance', 'Watt (W)'],
      ['Énergie', 'Wattheure (Wh)'],
      ['Fréquence', 'Hertz (Hz)']
    ]),
    rel("Relie chaque appareil à ce qu'il mesure", [
      ['Voltmètre', 'Tension'],
      ['Ampèremètre', 'Intensité'],
      ['Ohmmètre', 'Résistance'],
      ['Wattmètre', 'Puissance'],
      ['Mégohmmètre', 'Isolement']
    ]),
    rel('Relie le préfixe à sa valeur', [
      ['méga (M)', '× 1 000 000'],
      ['kilo (k)', '× 1 000'],
      ['milli (m)', '÷ 1 000'],
      ['micro (µ)', '÷ 1 000 000']
    ]),
    rel("Relie l'effet du courant à un exemple", [
      ['Effet thermique', 'Radiateur'],
      ['Effet magnétique', 'Moteur'],
      ['Effet chimique', "Charge d'une batterie"],
      ['Effet lumineux', 'LED'],
      ['Effet physiologique', 'Électrisation']
    ]),

    cw('Mots croisés : les bases', [
      ['TENSION', 'Différence de potentiel, en volts'],
      ['INTENSITE', "Débit d'électrons, en ampères"],
      ['OHM', 'Unité de résistance'],
      ['SERIE', 'Montage où le courant est le même partout'],
      ['PARALLELE', 'Montage où la tension est la même partout'],
      ['CUIVRE', 'Le conducteur le plus utilisé'],
      ['ISOLANT', 'Ne laisse pas passer le courant'],
      ['ELECTRON', 'Particule négative qui se déplace'],
      ['JOULE', 'Effet qui fait chauffer les conducteurs'],
      ['VOLTMETRE', 'Il se branche en parallèle']
    ]),

    er(
      "Pour mesurer l'intensité, on branche l'ampèremètre en {parallèle|série} dans le circuit.",
      "L'ampèremètre se branche en série."
    ),
    er(
      'En série, la résistance équivalente est {plus petite|plus grande} que chaque résistance.',
      'En série on additionne : Réq est plus grande.'
    ),
    er("La loi d'Ohm s'écrit {U = R / I|U = R × I}.", 'U = R × I.'),
    er('Plus un câble est long, plus sa résistance {diminue|augmente}.', 'R est proportionnelle à L.'),
    er('Le PVC est un très bon {conducteur|isolant}.', 'Le PVC est isolant.'),
    er(
      "Pour mesurer une résistance, l'installation doit être {sous tension|hors tension}.",
      'Toujours hors tension.'
    ),
    er(
      "En parallèle, les {tensions|courants} des branches s'additionnent.",
      "Ce sont les courants qui s'additionnent (loi des nœuds)."
    ),

    tri('Classe ces matériaux', {
      Conducteurs: ['Cuivre', 'Aluminium', 'Or', 'Eau salée'],
      Isolants: ['PVC', 'Caoutchouc', 'Verre', 'Céramique', 'Air sec']
    }),
    tri('Série ou parallèle ?', {
      'Montage série': [
        'Même courant partout',
        "Les tensions s'additionnent",
        "Un élément coupé = tout s'arrête",
        'Réq = R1 + R2'
      ],
      'Montage parallèle': [
        'Même tension partout',
        "Les courants s'additionnent",
        "Les prises d'une maison",
        'Réq plus petite que chaque R'
      ]
    }),
    ord('Range du plus petit au plus grand', ['1 µA', '1 mA', '0,1 A', '1 A', '1 kA'], 'µ < m < unité < k.'),

    num(
      "Un convecteur de 1 500 W a une résistance de 35,3 Ω. Sous 230 V, calcule l'intensité (en A).",
      6.52,
      'A',
      0.03,
      'I = U / R = 230 / 35,3 ≈ 6,5 A.'
    ),
    num(
      "Calcule la résistance d'un câble cuivre de 50 m (aller-retour = 100 m) en 2,5 mm² (ρ = 0,017 Ω·mm²/m).",
      0.68,
      'Ω',
      0.03,
      'R = 0,017 × 100 / 2,5 = 0,68 Ω.'
    )
  ]
});
