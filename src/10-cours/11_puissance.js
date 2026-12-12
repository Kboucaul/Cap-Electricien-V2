/**
 * Modules : puissance, énergie et courant alternatif
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'puissance',
  t: 'Puissance, énergie et rendement',
  ic: 'bolt',
  col: '#ef6c00',
  ep: 'EP1 · EP2 · Maths-Sciences',
  gens: ['pui', 'courantP', 'energie', 'cout', 'rendement', 'joule'],
  cours: `
# 1. La puissance électrique (P)
La puissance, c'est la « force » d'un appareil : la vitesse à laquelle il consomme (ou fournit) de l'énergie. Unité : le **watt (W)**. 1 kW = 1 000 W.
= P = U × I   (en continu, ou en alternatif pour une résistance pure : radiateur, chauffe-eau, ampoule à filament)
= P = U × I × cos φ   (alternatif monophasé, récepteur avec bobinage ou électronique)
= P = R × I²   et   P = U² / R
- Pour trouver le courant d'un appareil : **I = P / U**. Exemple : four 3 000 W sous 230 V → I = 3 000 / 230 ≈ 13 A.
> Réflexe chantier : 230 V × 1 A ≈ 230 W. Donc 1 kW ≈ 4,3 A en monophasé 230 V.

# 2. Les plaques signalétiques
Sur chaque appareil, la plaque indique : tension nominale (230 V), puissance nominale (W ou kW), fréquence (50 Hz), classe (I, II, III), indice IP… La puissance « nominale » est celle prévue en fonctionnement normal.

# 3. L'énergie électrique (E)
L'énergie, c'est la puissance consommée **pendant un temps**.
= E = P × t
- Avec P en watts et t en heures → E en **wattheures (Wh)**. Avec P en kW → E en **kWh**.
- Avec P en watts et t en secondes → E en **joules (J)**. 1 Wh = 3 600 J.
- Exemple : un radiateur de 2 000 W allumé 5 h → E = 2 kW × 5 h = 10 kWh.
- **Coût** = énergie (kWh) × prix du kWh. Ex : 10 kWh × 0,25 € = 2,50 €.
! Ne confonds pas **kW** (puissance, ce que l'appareil « demande ») et **kWh** (énergie, ce que tu paies). C'est le piège n°1 à l'examen.
- Le **compteur** (Linky) mesure l'énergie en kWh (index). La **puissance souscrite** de l'abonnement est en **kVA** (3, 6, 9, 12 kVA…).

# 4. Puissance totale d'une installation
- Les puissances des appareils s'additionnent : P totale = P1 + P2 + P3…
- En pratique tout ne fonctionne pas en même temps : on applique un **coefficient de simultanéité** (ou de foisonnement) pour estimer la puissance réellement appelée.

# 5. Le rendement (η, « êta »)
Aucun appareil ne transforme 100 % de l'énergie reçue en énergie utile : il y a des **pertes** (chaleur, frottements…).
= η = P utile / P absorbée   (toujours < 1, ou < 100 %)
= P absorbée = P utile + pertes
- Ex : un moteur absorbe 2 000 W et fournit 1 700 W mécaniques → η = 1 700 / 2 000 = 0,85 = 85 %.
- La plaque d'un moteur indique la **puissance utile** (mécanique, sur l'arbre).
|Appareil|Rendement typique|
|Radiateur électrique (effet Joule)|≈ 100 % (tout devient chaleur)|
|Transformateur|95 à 99 %|
|Moteur asynchrone|75 à 95 %|
|Lampe LED|bien meilleure qu'une lampe à filament (≈ 5 % de lumière)|

# 6. Les pertes par effet Joule dans les câbles
= P pertes = R × I²
- Les pertes augmentent avec le **carré** du courant : si I double, les pertes sont × 4.
- C'est pourquoi on transporte l'électricité en **très haute tension** (courant plus faible pour la même puissance) et pourquoi on choisit des sections suffisantes.

# 7. Efficacité lumineuse
On compare les lampes en **lumens par watt (lm/W)** : une LED donne beaucoup plus de lumière par watt qu'une lampe à incandescence. Le lumen (lm) mesure le flux lumineux ; le **lux** mesure l'éclairement d'une surface (lm/m²).
`,
  gloss: [
    ['Puissance (P)', "Vitesse de consommation d'énergie, en watts (W). P = U × I."],
    ['Énergie (E)', 'Puissance × temps. En Wh ou kWh (facture), ou en joules.'],
    ['kWh', "Kilowattheure : énergie d'un appareil de 1 kW pendant 1 heure."],
    ['Rendement (η)', 'P utile / P absorbée, toujours inférieur à 1.'],
    ['Pertes Joule', 'Puissance perdue en chaleur dans un conducteur : P = R × I².'],
    ['Puissance souscrite', "Puissance de l'abonnement, en kVA (3, 6, 9, 12…)."],
    [
      'Coefficient de simultanéité',
      'Facteur qui tient compte du fait que tous les appareils ne marchent pas en même temps.'
    ],
    ['Plaque signalétique', "Étiquette d'un appareil donnant U, P, fréquence, classe, IP…"],
    ['Lumen (lm)', 'Unité du flux lumineux émis par une lampe.'],
    ['Lux (lx)', "Unité d'éclairement d'une surface (lumens par m²)."],
    ['Joule (J)', "Unité d'énergie : 1 Wh = 3 600 J."]
  ],
  ex: [
    q(
      'Quelle est la formule de la puissance en courant continu ?',
      ['P = U × I', 'P = U / I', 'P = R / I', 'P = U × R'],
      ''
    ),
    q(
      'Un four de 3 450 W est alimenté en 230 V. Son courant est :',
      ['15 A', '7,9 A', '793 500 A', '1,5 A'],
      'I = P / U = 3 450 / 230 = 15 A.'
    ),
    q(
      'Un radiateur de 2 kW fonctionne 6 heures. Il consomme :',
      ['12 kWh', '2 kWh', '12 kW', '3 kWh'],
      'E = P × t = 2 × 6 = 12 kWh.'
    ),
    q(
      'Le kWh mesure :',
      ['Une énergie', 'Une puissance', 'Une tension', 'Une intensité'],
      'kWh = énergie. kW = puissance.'
    ),
    q(
      "Ce que le client paie sur sa facture, c'est :",
      ["L'énergie consommée (kWh)", 'La tension (V)', 'Le courant (A)', 'La résistance (Ω)'],
      "Plus l'abonnement (puissance souscrite en kVA)."
    ),
    q(
      'Un moteur absorbe 1 000 W et fournit 800 W. Son rendement est :',
      ['80 %', '125 %', '20 %', '8 %'],
      'η = 800 / 1 000 = 0,8 = 80 %.'
    ),
    q(
      'Si le courant dans un câble double, les pertes Joule sont :',
      ['Multipliées par 4', 'Multipliées par 2', 'Divisées par 2', 'Inchangées'],
      'P = R × I² : (2I)² = 4I².'
    ),
    q(
      "Pourquoi transporte-t-on l'électricité en très haute tension ?",
      [
        'Pour réduire le courant et donc les pertes',
        'Pour augmenter le courant',
        "Parce que c'est moins dangereux",
        'Pour que le courant aille plus vite'
      ],
      'À puissance égale, U grand → I petit → pertes R×I² faibles.'
    ),
    q("La puissance souscrite d'un abonnement s'exprime en :", ['kVA', 'kWh', 'A', 'Wh'], '3, 6, 9, 12 kVA…'),
    q(
      'Quel appareil a un rendement proche de 100 % ?',
      ['Un radiateur électrique', 'Un moteur', 'Une lampe à incandescence (en lumière)', 'Une perceuse'],
      "Toute l'énergie devient chaleur, ce qui est l'effet voulu."
    ),
    q(
      '1 Wh = combien de joules ?',
      ['3 600 J', '60 J', '1 000 J', '100 J'],
      '1 Wh = 1 W pendant 3 600 s = 3 600 J.'
    ),
    q(
      'Une lampe de 60 W reste allumée 500 heures. Énergie consommée ?',
      ['30 kWh', '30 000 kWh', '3 kWh', '560 kWh'],
      '60 × 500 = 30 000 Wh = 30 kWh.'
    ),
    q(
      'Avec un kWh à 0,25 €, combien coûtent 40 kWh ?',
      ['10 €', '1 €', '160 €', '0,40 €'],
      '40 × 0,25 = 10 €.'
    ),
    q(
      'Une résistance de 10 Ω parcourue par 3 A dissipe :',
      ['90 W', '30 W', '300 W', '3,3 W'],
      'P = R × I² = 10 × 9 = 90 W.'
    ),
    q(
      "Quelle unité compare l'efficacité des lampes ?",
      ['Le lumen par watt (lm/W)', 'Le lux', 'Le kWh', 'Le volt-ampère'],
      ''
    ),

    vf(
      'Le kW et le kWh mesurent la même chose.',
      false,
      'kW = puissance ; kWh = énergie (puissance × temps).'
    ),
    vf('Un rendement peut être supérieur à 100 %.', false, 'Impossible : il y a toujours des pertes.'),
    vf(
      "Les puissances de plusieurs appareils se branchant sur la même installation s'additionnent.",
      true,
      'On applique ensuite éventuellement un coefficient de simultanéité.'
    ),
    vf('Pour une même puissance, augmenter la tension diminue le courant.', true, 'I = P / U.'),
    vf(
      "La plaque signalétique d'un moteur indique la puissance électrique absorbée.",
      false,
      "Elle indique la puissance utile (mécanique sur l'arbre)."
    ),
    vf(
      "Une LED produit plus de lumière par watt qu'une lampe à filament.",
      true,
      'Son efficacité lumineuse (lm/W) est bien supérieure.'
    ),
    vf(
      "Le lux mesure la puissance d'une lampe.",
      false,
      "Le lux mesure l'éclairement d'une surface. La puissance est en watts."
    ),
    vf(
      "Un câble trop fin chauffe plus qu'un câble de grosse section pour le même courant.",
      true,
      'Sa résistance est plus grande, donc R × I² aussi.'
    ),

    tr("La puissance se calcule avec P = [U] × [I] et s'exprime en [watts].", ['R', 'kWh', 'ohms'], ''),
    tr("L'énergie se calcule avec E = [P] × [t]. Sur la facture, elle est en [kWh].", ['U', 'kVA', 'A'], ''),
    tr(
      'Le rendement est le rapport entre la puissance [utile] et la puissance [absorbée]. Il est toujours [inférieur] à 1.',
      ['supérieur', 'réactive'],
      ''
    ),
    tr(
      'Les pertes Joule valent P = R × [I²] : si le courant double, elles sont multipliées par [4].',
      ['U', '2'],
      ''
    ),
    tr(
      "Pour connaître le courant d'un appareil, on fait I = [P] / [U].",
      ['R', 't'],
      'Ex : 2 300 W / 230 V = 10 A.'
    ),

    rel("Relie la formule à ce qu'elle calcule", [
      ['P = U × I', 'Puissance'],
      ['E = P × t', 'Énergie'],
      ['η = Pu / Pa', 'Rendement'],
      ['P = R × I²', 'Pertes Joule'],
      ['I = P / U', "Courant d'un appareil"]
    ]),
    rel("Relie l'appareil à sa puissance typique", [
      ['Lampe LED', '8 W'],
      ['Réfrigérateur', '150 W'],
      ['Lave-linge', '2 200 W'],
      ['Plaque de cuisson', '7 000 W'],
      ['Box internet', '15 W']
    ]),

    cw('Mots croisés : puissance et énergie', [
      ['WATT', 'Unité de puissance'],
      ['ENERGIE', 'Puissance multipliée par le temps'],
      ['RENDEMENT', 'Rapport utile sur absorbé'],
      ['PERTES', 'Énergie gaspillée en chaleur'],
      ['KILOWATTHEURE', "Unité d'énergie de la facture"],
      ['COMPTEUR', "Il mesure l'énergie consommée"],
      ['LUMEN', 'Unité de flux lumineux'],
      ['JOULE', "Unité d'énergie du système international"]
    ]),

    er('Un radiateur de 2 000 W allumé 3 h consomme {6 kW|6 kWh}.', "L'énergie s'exprime en kWh."),
    er("Le rendement d'un moteur est de {120 %|85 %}.", 'Un rendement est toujours inférieur à 100 %.'),
    er(
      "On transporte l'électricité en haute tension pour {augmenter|diminuer} le courant et donc les pertes.",
      'U élevé → I faible → pertes faibles.'
    ),
    er("La puissance souscrite d'un abonnement s'exprime en {kWh|kVA}.", ''),
    er("Pour trouver le courant d'un appareil, on calcule {I = U / P|I = P / U}.", ''),

    tri('Puissance ou énergie ?', {
      Puissance: ['W', 'kW', 'kVA (puissance apparente)', 'P = U × I'],
      Énergie: ['Wh', 'kWh', 'Joule', 'E = P × t', 'Index du compteur']
    }),
    ord('Range ces appareils du moins puissant au plus puissant', [
      'Chargeur de téléphone (10 W)',
      'Téléviseur (100 W)',
      'Aspirateur (800 W)',
      'Four (3 000 W)',
      'Plaque de cuisson (7 000 W)'
    ]),

    num(
      'Un chauffe-eau de 3 000 W chauffe 4 h par nuit. Quelle énergie consomme-t-il par nuit (en kWh) ?',
      12,
      'kWh',
      0.01,
      'E = 3 kW × 4 h = 12 kWh.'
    ),
    num(
      'Quel est le courant absorbé par une plaque de 7 360 W en 230 V (en A) ?',
      32,
      'A',
      0.02,
      'I = 7 360 / 230 = 32 A → circuit 32 A en 6 mm².'
    )
  ]
});

M({
  id: 'alternatif',
  t: 'Courant alternatif et triphasé',
  ic: 'sine',
  col: '#7b1fa2',
  ep: 'EP1 · EP2 · EP3',
  gens: ['crete', 'periode', 'cosphi', 'tri', 'triV'],
  cours: `
# 1. Le courant alternatif sinusoïdal
La tension du réseau change de sens en permanence, en suivant une courbe en forme de vague : la **sinusoïde**.
- **Période (T)** : durée d'une oscillation complète, en secondes.
- **Fréquence (f)** : nombre de périodes par seconde, en **hertz (Hz)**. En France : **50 Hz**.
= f = 1 / T     T = 1 / f
- À 50 Hz : T = 1 / 50 = 0,02 s = **20 ms**.
- **Valeur efficace (U)** : celle qu'affiche le voltmètre et qu'on utilise dans les calculs. 230 V est une valeur efficace (RMS).
- **Valeur maximale ou crête (Umax)** :
= Umax = U × √2  → 230 × 1,414 ≈ **325 V**
- Valeur crête à crête : 2 × Umax ≈ 650 V. Valeur moyenne d'une sinusoïde : **0**.
> Le voltmètre en position **AC (~)** affiche la valeur efficace. Pour voir la forme du signal (et lire Umax et T), on utilise un **oscilloscope**.

# 2. Le déphasage et le cos φ
- Avec une **résistance** pure (radiateur), courant et tension sont **en phase** : cos φ = 1.
- Avec une **bobine** (moteur, transformateur, ballast), le courant est **en retard** sur la tension.
- Avec un **condensateur**, le courant est **en avance** sur la tension.
- L'angle de décalage est φ (phi). Le **facteur de puissance** est **cos φ** (entre 0 et 1).

# 3. Les 3 puissances en alternatif monophasé
|Puissance|Formule|Unité|Rôle|
|Apparente S|S = U × I|volt-ampère (VA)|ce que le réseau doit fournir|
|Active P|P = U × I × cos φ|watt (W)|transformée en travail utile ou chaleur|
|Réactive Q|Q = U × I × sin φ|volt-ampère réactif (var)|sert à magnétiser les bobines|
= S² = P² + Q²     cos φ = P / S
- Un mauvais cos φ (faible) oblige à fournir plus de courant pour la même puissance utile → plus de pertes. On le **relève** avec des **condensateurs**.
- Les réactances : bobine XL = 2πfL ; condensateur XC = 1 / (2πfC). L'**impédance Z** (en Ω) remplace R en alternatif : I = U / Z.

# 4. Le réseau triphasé
Trois tensions alternatives décalées de **120°** (un tiers de période), sur 3 phases L1, L2, L3 (+ neutre N).
- **Tension simple V** : entre une phase et le neutre = **230 V**.
- **Tension composée U** : entre deux phases = **400 V**.
= U = V × √3   → 230 × 1,732 ≈ 400 V
- On note le réseau **230/400 V**. Avantages du triphasé : plus de puissance, moteurs plus simples et performants, meilleure répartition.
- Couleurs : phases en **marron, noir, gris** ; neutre **bleu** ; terre **vert-jaune**.
= P = U × I × √3 × cos φ   (U = tension composée 400 V, I = courant de ligne)
- Ex : moteur 400 V, 10 A, cos φ = 0,85 → P = 400 × 10 × 1,732 × 0,85 ≈ 5 889 W.

# 5. Couplage étoile et triangle
Un récepteur triphasé a 3 enroulements (ou 3 résistances). On peut les coupler :
- **Étoile (Y)** : chaque enroulement reçoit la tension **simple** (230 V sur un réseau 230/400 V). Point commun = point neutre.
- **Triangle (Δ)** : chaque enroulement reçoit la tension **composée** (400 V).
- Règle de la plaque moteur « 230/400 V » : la plus petite tension (230 V) est celle que supporte **un enroulement**. Sur un réseau 230/400 V → couplage **étoile**. Une plaque « 400/690 V » sur réseau 400 V → couplage **triangle**.
- Sur la plaque à bornes : U1 V1 W1 en haut, W2 U2 V2 en bas. Étoile : 3 barrettes horizontales en bas reliant W2-U2-V2. Triangle : 3 barrettes verticales (U1-W2, V1-U2, W1-V2).
> Un **récepteur équilibré** consomme le même courant sur les 3 phases : le courant dans le neutre est alors nul.
`,
  gloss: [
    ['Fréquence (f)', 'Nombre de périodes par seconde, en hertz. 50 Hz en France.'],
    ['Période (T)', "Durée d'une oscillation complète : 20 ms à 50 Hz."],
    ['Valeur efficace', 'Valeur affichée par le voltmètre (230 V). Umax = U × √2.'],
    ['Valeur crête', 'Valeur maximale de la sinusoïde : ≈ 325 V pour 230 V efficaces.'],
    ['Cos φ', 'Facteur de puissance : P / S, entre 0 et 1.'],
    ['Puissance apparente (S)', 'S = U × I, en VA.'],
    ['Puissance active (P)', 'P = U × I × cos φ, en W.'],
    ['Puissance réactive (Q)', 'Q = U × I × sin φ, en var.'],
    ['Tension simple (V)', 'Entre une phase et le neutre : 230 V.'],
    ['Tension composée (U)', 'Entre deux phases : 400 V.'],
    ['Couplage étoile', 'Chaque enroulement sous la tension simple.'],
    ['Couplage triangle', 'Chaque enroulement sous la tension composée.'],
    ['Impédance (Z)', '« Résistance » en alternatif, en ohms : I = U / Z.'],
    ['Oscilloscope', "Appareil qui affiche la forme d'un signal."]
  ],
  ex: [
    q(
      'Quelle est la fréquence du réseau français ?',
      ['50 Hz', '60 Hz', '230 Hz', '400 Hz'],
      "60 Hz, c'est aux États-Unis."
    ),
    q('La période à 50 Hz vaut :', ['20 ms', '50 ms', '2 ms', '0,2 s'], 'T = 1/f = 1/50 = 0,02 s = 20 ms.'),
    q(
      "La valeur maximale d'une tension de 230 V efficaces est environ :",
      ['325 V', '230 V', '400 V', '163 V'],
      '230 × √2 ≈ 325 V.'
    ),
    q(
      "La tension entre deux phases d'un réseau 230/400 V est :",
      ['400 V', '230 V', '690 V', '0 V'],
      "C'est la tension composée."
    ),
    q(
      'La tension entre une phase et le neutre est :',
      ['230 V', '400 V', '127 V', '325 V'],
      "C'est la tension simple."
    ),
    q('Le décalage entre deux phases du triphasé est :', ['120°', '90°', '180°', '60°'], '360° / 3 = 120°.'),
    q(
      'Une plaque moteur indique 230/400 V. Sur un réseau 230/400 V, on couple en :',
      ['Étoile', 'Triangle', 'Série', 'Parallèle'],
      'Chaque enroulement supporte 230 V : en étoile, il reçoit bien 230 V.'
    ),
    q(
      'Une plaque moteur indique 400/690 V. Sur un réseau 230/400 V, on couple en :',
      ['Triangle', 'Étoile', 'On ne peut pas', 'Mixte'],
      'Chaque enroulement supporte 400 V : en triangle il reçoit 400 V.'
    ),
    q(
      "Le cos φ d'un radiateur (résistance pure) vaut :",
      ['1', '0', '0,5', '0,85'],
      'Résistance pure : courant et tension en phase.'
    ),
    q("L'unité de la puissance apparente est :", ['Le VA', 'Le W', 'Le var', 'Le kWh'], ''),
    q("L'unité de la puissance réactive est :", ['Le var', 'Le VA', 'Le W', 'Le Hz'], ''),
    q(
      'Pour relever un cos φ trop faible, on installe :',
      ['Des condensateurs', 'Des résistances', 'Des fusibles', 'Un plus gros disjoncteur'],
      "Les condensateurs compensent l'énergie réactive des bobines."
    ),
    q(
      "Quel appareil permet de visualiser la forme d'une tension ?",
      ["L'oscilloscope", 'Le voltmètre', 'Le mégohmmètre', 'La pince ampèremétrique'],
      ''
    ),
    q(
      'La couleur NON autorisée pour une phase est :',
      ['Le bleu', 'Le marron', 'Le noir', 'Le gris'],
      'Le bleu est réservé au neutre (et le vert-jaune à la terre).'
    ),
    q(
      'Un moteur a S = 1 000 VA et P = 800 W. Son cos φ est :',
      ['0,8', '1,25', '0,2', '800'],
      'cos φ = P / S = 800 / 1 000.'
    ),
    q(
      'Dans un récepteur triphasé équilibré, le courant dans le neutre est :',
      ['Nul', 'Égal à 3 fois le courant de ligne', 'Égal au courant de ligne', 'Infini'],
      ''
    ),
    q(
      'Formule de la puissance active en triphasé :',
      ['P = U × I × √3 × cos φ', 'P = U × I', 'P = 3 × U × I', 'P = U × I / √3'],
      'Avec U = tension composée.'
    ),

    vf('Le voltmètre en position AC affiche la valeur efficace.', true, ''),
    vf(
      "La valeur moyenne d'une tension sinusoïdale est 230 V.",
      false,
      'Elle est nulle : la tension est autant positive que négative.'
    ),
    vf(
      'Dans une bobine, le courant est en retard sur la tension.',
      true,
      "D'où un cos φ < 1 pour les moteurs."
    ),
    vf(
      'En couplage étoile, chaque enroulement reçoit la tension composée.',
      false,
      'En étoile : tension simple. En triangle : tension composée.'
    ),
    vf('U = V × √3 en triphasé.', true, '400 = 230 × 1,732.'),
    vf(
      'Un cos φ faible augmente le courant appelé pour une même puissance utile.',
      true,
      'I = P / (U cos φ).'
    ),
    vf(
      "Le triphasé permet d'alimenter des moteurs plus simplement qu'en monophasé.",
      true,
      'Le champ tournant est créé naturellement par les 3 phases décalées.'
    ),
    vf('S² = P² + Q².', true, "C'est le triangle des puissances."),

    tr('Le réseau français a une fréquence de [50] Hz, soit une période de [20] ms.', ['60', '2', '230'], ''),
    tr(
      'En triphasé 230/400 V, la tension [simple] est 230 V et la tension [composée] est 400 V.',
      ['efficace', 'crête'],
      ''
    ),
    tr(
      'Les trois puissances : apparente S en [VA], active P en [W], réactive Q en [var].',
      ['kWh', 'Hz'],
      ''
    ),
    tr(
      'Pour une plaque moteur 230/400 V sur un réseau 400 V entre phases, on couple en [étoile]. Pour 400/690 V, on couple en [triangle].',
      ['série', 'parallèle'],
      ''
    ),
    tr(
      'La valeur maximale vaut la valeur efficace multipliée par [√2], soit environ [325] V pour 230 V.',
      ['√3', '400'],
      ''
    ),

    rel('Relie la grandeur à sa valeur sur le réseau français', [
      ['Fréquence', '50 Hz'],
      ['Période', '20 ms'],
      ['Tension simple', '230 V'],
      ['Tension composée', '400 V'],
      ['Tension crête (monophasé)', '≈ 325 V'],
      ['Décalage entre phases', '120°']
    ]),
    rel('Relie le récepteur au comportement du courant', [
      ['Résistance', 'En phase avec la tension'],
      ['Bobine', 'En retard sur la tension'],
      ['Condensateur', 'En avance sur la tension']
    ]),

    cw('Mots croisés : alternatif', [
      ['FREQUENCE', 'Nombre de périodes par seconde'],
      ['HERTZ', 'Unité de fréquence'],
      ['PERIODE', "Durée d'une oscillation"],
      ['ETOILE', 'Couplage sous tension simple'],
      ['TRIANGLE', 'Couplage sous tension composée'],
      ['SINUSOIDE', 'Forme de la tension du réseau'],
      ['OSCILLOSCOPE', "Il affiche la forme d'un signal"],
      ['CONDENSATEUR', 'Il relève le cos phi']
    ]),

    er('En France, la fréquence du réseau est de {60 Hz|50 Hz}.', ''),
    er('La tension entre deux phases est de {230 V|400 V}.', "230 V, c'est entre phase et neutre."),
    er('La puissance active se mesure en {VA|W}.', 'S en VA, P en W, Q en var.'),
    er('Un moteur 230/400 V sur réseau 230/400 V se couple en {triangle|étoile}.', ''),
    er('Pour améliorer le cos φ on ajoute des {bobines|condensateurs}.', ''),

    tri('Étoile ou triangle ?', {
      'Étoile (Y)': [
        'Enroulement sous 230 V (réseau 230/400)',
        'Barrettes horizontales W2-U2-V2',
        'Plaque 230/400 V sur réseau 400 V',
        'Point neutre commun'
      ],
      'Triangle (Δ)': ['Enroulement sous 400 V', 'Barrettes verticales', 'Plaque 400/690 V sur réseau 400 V']
    }),

    num(
      "Calcule la puissance active d'un moteur triphasé : U = 400 V, I = 8 A, cos φ = 0,82 (en W).",
      4545,
      'W',
      0.02,
      'P = 400 × 8 × 1,732 × 0,82 ≈ 4 545 W.'
    ),
    num(
      'Un récepteur monophasé consomme 6 A sous 230 V avec un cos φ de 0,9. Calcule P (en W).',
      1242,
      'W',
      0.02,
      'P = 230 × 6 × 0,9 = 1 242 W.'
    )
  ]
});
