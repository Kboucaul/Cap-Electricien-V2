/**
 * Modules : logement NF C 15-100, pièces et schémas
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'logement',
  t: 'Le logement et la NF C 15-100',
  ic: 'house',
  col: '#1565c0',
  ep: 'EP1 · EP2',
  gens: ['nbId', 'prisesCircuit', 'ipCode'],
  wiring: ['deuxcirc', 'ce', 'vmc', 'volet', 'repiq', 'etoile'],
  cours: `
# 1. La norme NF C 15-100
C'est la norme française des installations électriques **basse tension**. Elle fixe les règles de sécurité et de confort dans les logements, bureaux, commerces… Depuis **2024**, c'est une **série de normes** (NF C 15-100-1 pour les règles générales, NF C 15-100-10 pour le logement, etc.), applicable aux nouveaux projets depuis le **1er septembre 2025**.
- Elle s'applique au **neuf** et aux **rénovations totales**. Sur l'existant, on parle de **mise en sécurité** (diagnostic électrique obligatoire à la vente ou à la location si l'installation a plus de 15 ans).

# 2. Le tableau de répartition et l'ETEL
- Toutes les arrivées sont regroupées dans l'**ETEL** (espace technique électrique du logement, anciennement **GTL**, gaine technique logement) : tableau de répartition, coffret de communication, souvent AGCP et compteur.
- ETEL / GTL : largeur d'au moins 600 mm, profondeur 250 mm, du sol au plafond.
- Tableau : **20 % de réserve** ; organes de manœuvre entre **1 m et 1,80 m** du sol fini.
- Chaque circuit est **repéré** (étiquettes) et le **schéma** de l'installation est fourni.

# 3. Les circuits obligatoires (logement)
|Circuit|Section|Disjoncteur|Règle|
|Éclairage|1,5 mm²|16 A (ou 10 A)|8 points lumineux max par circuit|
|Prises 16 A|1,5 mm²|16 A|**8 prises max**|
|Prises 16 A|2,5 mm²|20 A|**12 prises max**|
|Prises cuisine (plan de travail)|2,5 mm²|20 A|**circuit dédié, 6 prises max**|
|Circuits spécialisés (lave-linge, lave-vaisselle, four, sèche-linge, congélateur)|2,5 mm²|20 A|**1 appareil par circuit**, au moins 3|
|Plaque de cuisson / cuisinière (mono)|6 mm²|32 A|circuit dédié|
|Chauffe-eau électrique|2,5 mm²|20 A|circuit dédié, souvent via contacteur heures creuses|
|Chauffage électrique|2,5 mm²|20 A|1 circuit par tranche de 4 500 W environ|
|Volets roulants|1,5 mm²|16 A|au moins 1 circuit dédié|
|VMC|1,5 mm²|2 A|circuit dédié|
|Prise de recharge véhicule électrique|2,5 mm²|20 A|circuit dédié (borne : selon puissance)|
! Avant l'amendement A5 (applicable depuis le 27 novembre 2015), la règle était 5 prises en 1,5 mm² et 8 prises en 2,5 mm². Si un exercice cite l'ancienne norme, adapte-toi à son énoncé.
- Un chargeur USB intégré à une prise ne change pas le décompte des prises.

# 4. Les protections différentielles
- **Tous** les circuits protégés par des DDR **30 mA**.
- **Au moins 2** interrupteurs différentiels 30 mA, dont **un de type A** (plaque de cuisson, lave-linge, et selon le cas recharge VE) ; **8 circuits max** par ID.
- On répartit les circuits pour qu'un défaut ne plonge pas tout le logement dans le noir : éclairages et prises d'une même pièce sur des ID différents si possible.

# 5. Équipement minimal par pièce (logement)
|Pièce|Prises (minimum)|Éclairage|
|Séjour|1 par 4 m², au moins 5 (moins de 28 m²) ; au moins 7 au-delà|1 point (centre ou applique) commandé|
|Chambre|3|1 point commandé|
|Cuisine (> 4 m²)|6 dont 4 au-dessus du plan de travail|1 point commandé|
|Salle d'eau|1 (hors volumes)|1 point|
|Autre pièce > 4 m² (couloir, bureau…)|1 (WC dispensés)|1 point|
- Communication : prises **RJ45** dans le séjour et les chambres, reliées au **coffret de communication** de l'ETEL.

# 6. Hauteurs d'installation
- **Interrupteurs** et organes de commande : entre **0,90 m et 1,30 m** du sol (accessibilité).
- **Prises** : axe à **5 cm minimum** du sol fini pour les prises ≤ 20 A ; 12 cm pour les prises 32 A. Au moins une prise près de l'interrupteur de la pièce, entre 0,90 et 1,30 m, dans les logements accessibles.
- **Cuisine** : prises du plan de travail au-dessus de celui-ci (pas au-dessus de l'évier ni des plaques).

# 7. La salle de bain (salle d'eau)
|Volume|Où ?|Autorisé|
|**0**|intérieur de la baignoire ou du receveur|IPX7, **TBTS 12 V** seulement (source hors volumes)|
|**1**|au-dessus du volume 0, jusqu'à **2,25 m** du sol|IPX4 mini (IPX5 si jets) : appareils **TBTS 12 V**, chauffe-eau (classe I) autorisé|
|**2**|**0,60 m** autour du volume 1, jusqu'à 2,25 m|IPX4 mini : luminaires et chauffage **classe II**, prise rasoir avec transformateur de séparation. **Prises classiques interdites**|
|Hors volume|au-delà|prises 2P+T autorisées, interrupteurs, tout appareil (IPX1 recommandé)|
- Tous les circuits de la salle d'eau sous **différentiel 30 mA** ; **liaison équipotentielle supplémentaire (LES)**.
- Douche sans receveur (à l'italienne) : le volume 1 s'étend dans un rayon de **1,20 m** autour de la pomme fixe.
- Le volume **caché** (sous la baignoire) : seuls certains équipements très encadrés ; on n'y met pas d'appareillage.
- Le lavabo seul ne crée pas de volume.

# 8. Le Consuel et la mise en service
- Après une installation neuve, l'installateur remplit une **attestation de conformité** visée par le **Consuel** (contrôle éventuel sur place). Sans elle, le distributeur (Enedis) ne met pas l'installation sous tension.
- L'installateur remet au client : schémas, notices, PV d'essais (isolement, terre, différentiels).
`,
  gloss: [
    ['NF C 15-100', 'Norme des installations électriques BT en France (série depuis 2024).'],
    ['ETEL', 'Espace technique électrique du logement (ex-GTL) : tableau, coffret de communication…'],
    ['GTL', 'Gaine technique logement, regroupant les arrivées et le tableau.'],
    ['Circuit spécialisé', 'Circuit dédié à un seul appareil (lave-linge, four…).'],
    ['Volume 0', 'Intérieur de la baignoire ou du receveur : TBTS 12 V, IPX7.'],
    ['Volume 1', "Au-dessus du volume 0 jusqu'à 2,25 m."],
    ['Volume 2', 'Bande de 60 cm autour du volume 1 : classe II, IPX4.'],
    ['Hors volume', 'Zone de la salle de bain où les prises 2P+T sont autorisées.'],
    ['Coffret de communication', "Coffret de l'ETEL qui distribue internet, TV, téléphone vers les RJ45."],
    ['Attestation de conformité', 'Document visé par le Consuel avant la mise sous tension.'],
    ['Réserve de 20 %', 'Place libre obligatoire dans le tableau pour des extensions.'],
    ['Mise en sécurité', 'Travaux minimum pour sécuriser une installation ancienne.']
  ],
  ex: [
    q(
      'Combien de prises maximum sur un circuit 2,5 mm² protégé en 20 A (NF C 15-100 2024) ?',
      ['12', '8', '5', '16'],
      "C'était 8 avant l'amendement A5 de 2015."
    ),
    q(
      'Combien de prises maximum sur un circuit 1,5 mm² protégé en 16 A (NF C 15-100 2024) ?',
      ['8', '5', '12', '3'],
      "C'était 5 avant l'amendement A5 de 2015."
    ),
    q("Combien de points lumineux maximum par circuit d'éclairage ?", ['8', '5', '12', 'Illimité'], ''),
    q('Combien de prises au minimum dans un séjour ?', ['5', '3', '1', '8'], ''),
    q('Combien de prises au minimum dans une chambre ?', ['3', '1', '5', '2'], ''),
    q(
      'Dans une cuisine de plus de 4 m², combien de prises au-dessus du plan de travail au minimum ?',
      ['4', '2', '6', '1'],
      '6 prises au total dont 4 au-dessus du plan de travail.'
    ),
    q(
      'Quel circuit pour un lave-linge ?',
      [
        'Spécialisé 2,5 mm² / 20 A sous ID type A',
        'Prises 1,5 mm² / 16 A',
        '6 mm² / 32 A',
        'Éclairage 1,5 mm² / 10 A'
      ],
      ''
    ),
    q('Quelle réserve doit-on laisser dans le tableau ?', ['20 %', '5 %', '50 %', 'Aucune'], ''),
    q(
      'À quelle hauteur placer un interrupteur ?',
      ['Entre 0,90 m et 1,30 m', 'À 30 cm', 'Au-dessus de 1,80 m', 'À 5 cm'],
      ''
    ),
    q(
      "Hauteur minimale de l'axe d'une prise 16 A au-dessus du sol fini :",
      ['5 cm', '30 cm', '1 m', '0 cm'],
      ''
    ),
    q(
      'Dans quel volume de salle de bain une prise 2P+T classique est-elle autorisée ?',
      ['Hors volume', 'Volume 0', 'Volume 1', 'Volume 2'],
      ''
    ),
    q('Quelle est la hauteur limite des volumes 1 et 2 ?', ['2,25 m', '1,80 m', '2,50 m', '3 m'], ''),
    q('Quelle est la largeur du volume 2 autour du volume 1 ?', ['0,60 m', '1,20 m', '0,30 m', '1 m'], ''),
    q('Quel indice IP minimum dans le volume 0 ?', ['IPX7', 'IPX4', 'IPX1', 'IP20'], ''),
    q(
      'Dans le volume 0, quelle alimentation est permise ?',
      ['TBTS 12 V', '230 V classe II', '400 V', '230 V classe I'],
      ''
    ),
    q(
      "Quel organisme vise l'attestation de conformité ?",
      ['Le Consuel', "L'AFNOR", "L'INRS", 'La CARSAT'],
      ''
    ),
    q(
      "Que regroupe l'ETEL ?",
      [
        'Le tableau, le coffret de communication et les arrivées',
        'Uniquement le compteur',
        'Les prises de la cuisine',
        'La prise de terre'
      ],
      ''
    ),
    q(
      "Le diagnostic électrique est obligatoire à la vente si l'installation a plus de :",
      ['15 ans', '5 ans', '50 ans', '1 an'],
      ''
    ),
    q(
      'Un circuit chauffe-eau électrique se câble en :',
      ['2,5 mm² / 20 A', '1,5 mm² / 10 A', '6 mm² / 32 A', '10 mm² / 50 A'],
      ''
    ),
    q('Un circuit VMC est protégé par un disjoncteur de :', ['2 A', '32 A', '20 A', '63 A'], ''),

    vf("Tous les circuits d'un logement doivent être protégés par un différentiel 30 mA.", true, ''),
    vf(
      'Un seul interrupteur différentiel suffit dans un grand logement.',
      false,
      'Au moins 2, dont un type A.'
    ),
    vf(
      'On peut brancher le lave-linge et le lave-vaisselle sur le même circuit spécialisé.',
      false,
      '1 appareil par circuit spécialisé.'
    ),
    vf(
      'Les prises du plan de travail de la cuisine sont sur un circuit dédié.',
      true,
      '6 prises max sur ce circuit.'
    ),
    vf('Dans le volume 2, un luminaire classe II IPX4 est autorisé.', true, ''),
    vf(
      'Une prise 2P+T standard est autorisée dans le volume 1.',
      false,
      'Interdit dans les volumes 0, 1 et 2.'
    ),
    vf('La liaison équipotentielle supplémentaire est obligatoire dans la salle de bain.', true, ''),
    vf('Sans attestation Consuel, Enedis peut quand même mettre sous tension une maison neuve.', false, ''),
    vf("La NF C 15-100 s'applique aux installations neuves et aux rénovations complètes.", true, ''),
    vf(
      'Le lavabo seul crée des volumes de sécurité.',
      false,
      'Seuls la baignoire et la douche créent des volumes.'
    ),
    vf(
      'Un chargeur USB ajouté sur une prise change le décompte des prises du circuit.',
      false,
      'La norme 2024 ne le compte pas en plus.'
    ),

    tr(
      'Un circuit 20 A en [2,5] mm² alimente au plus [12] prises ; un circuit 16 A en [1,5] mm² au plus [8] prises.',
      ['6', '4'],
      ''
    ),
    tr("Le volume 1 monte jusqu'à [2,25] m et le volume 2 s'étend sur [0,60] m autour.", ['1,20', '3'], ''),
    tr(
      'Le tableau doit garder [20] % de réserve et ses organes de commande sont entre [1] m et [1,80] m.',
      ['50', '0,30'],
      ''
    ),
    tr(
      'Chaque logement a au moins [2] interrupteurs différentiels 30 mA, dont un de type [A].',
      ['AC', '3'],
      ''
    ),
    tr('La plaque de cuisson se câble en [6] mm² protégé par un disjoncteur [32] A.', ['2,5', '20'], ''),
    tr('Les interrupteurs se placent entre [0,90] m et [1,30] m du sol.', ['0,05', '2,25'], ''),

    rel('Relie le circuit à sa protection', [
      ['Éclairage', '1,5 mm² / 16 A'],
      ['Prises (12 max)', '2,5 mm² / 20 A'],
      ['Plaque de cuisson', '6 mm² / 32 A'],
      ['Lave-vaisselle', '2,5 mm² / 20 A dédié'],
      ['VMC', '1,5 mm² / 2 A']
    ]),
    rel('Relie la pièce au nombre minimal de prises', [
      ['Séjour', '5'],
      ['Chambre', '3'],
      ['Cuisine > 4 m²', '6'],
      ["Salle d'eau", '1']
    ]),
    rel('Relie le volume de la salle de bain à sa règle', [
      ['Volume 0', 'IPX7, TBTS 12 V'],
      ['Volume 1', "Jusqu'à 2,25 m, TBTS 12 V (et chauffe-eau)"],
      ['Volume 2', '60 cm, classe II, IPX4'],
      ['Hors volume', 'Prises 2P+T autorisées']
    ]),

    cw('Mots croisés : la norme au logement', [
      ['CONSUEL', "Il vise l'attestation de conformité"],
      ['RESERVE', '20 % de place libre dans le tableau'],
      ['VOLUME', 'Zone de sécurité de la salle de bain'],
      ['SPECIALISE', 'Circuit pour un seul appareil'],
      ['SEJOUR', 'Pièce avec au moins 5 prises'],
      ['ETEL', 'Espace technique électrique du logement'],
      ['DIAGNOSTIC', 'Obligatoire à la vente si installation de plus de 15 ans']
    ]),

    er('Un circuit 2,5 mm² / 20 A alimente au maximum {20|12} prises.', ''),
    er("Le volume 2 s'étend sur {1,20 m|0,60 m} autour du volume 1.", ''),
    er('Dans le volume 1, on peut installer {une prise 2P+T|un spot TBTS 12 V}.', ''),
    er('Il faut au moins {1|2} interrupteurs différentiels 30 mA par logement.', ''),
    er('Le four est alimenté par un circuit {de prises|spécialisé}.', ''),
    er('Le tableau doit conserver {10 %|20 %} de réserve.', ''),
    er("L'attestation de conformité est visée par {Enedis|le Consuel}.", ''),

    tri('Sous interrupteur différentiel type A ou type AC ?', {
      'Type A obligatoire': ['Plaque de cuisson', 'Lave-linge'],
      'Type AC (ou A) possible': ['Éclairage séjour', 'Prises chambres', 'Volets roulants', 'VMC']
    }),
    tri('Autorisé dans le volume 2 ?', {
      'Autorisé (volume 2)': [
        'Luminaire classe II IPX4',
        'Sèche-serviettes classe II',
        'Prise rasoir à transformateur de séparation',
        'Interrupteur TBTS'
      ],
      'Interdit (volume 2)': [
        'Prise 2P+T standard',
        'Lave-linge',
        'Boîte de dérivation',
        'Luminaire classe I non protégé'
      ]
    }),
    ord("Remets dans l'ordre les étapes d'un chantier de logement neuf", [
      "Étude et plan d'implantation",
      'Pose des boîtes et conduits (saignées, réservations)',
      'Tirage des fils',
      'Pose et câblage du tableau',
      'Raccordement des appareillages',
      'Contrôles hors tension (continuité, isolement)',
      'Attestation Consuel',
      'Mise sous tension et essais'
    ])
  ]
});

M({
  id: 'schemas',
  t: 'Schémas, symboles et repérage',
  ic: 'schema',
  col: '#283593',
  ep: 'EP1 · EP2 · EP3',
  gens: [],
  sym: true,
  cours: `
# 1. Les 4 types de schémas
|Schéma|Ce qu'il montre|Sert à|
|**Architectural** (plan d'implantation)|l'emplacement des appareils sur le plan du logement, avec des symboles « architecturaux »|implanter, chiffrer, discuter avec le client|
|**Unifilaire**|toute la canalisation en **un seul trait**, avec le **nombre de conducteurs** indiqué par des petits traits obliques|vue d'ensemble, tableau, dossier|
|**Multifilaire**|**chaque conducteur** dessiné, avec ses vrais raccordements entre les appareils|câbler, dépanner|
|**Développé**|le circuit « déplié » entre deux lignes d'alimentation (L et N), sans tenir compte de l'emplacement des appareils|comprendre le **fonctionnement**|
> Sur un schéma développé, les contacts sont toujours dessinés **au repos** (hors tension, sans action).

# 2. Lire un schéma
- Commence par la **légende** et le **cartouche** (titre, échelle, date, indice de révision).
- Repère l'**alimentation**, puis les **protections**, puis les **commandes**, puis les **récepteurs**.
- Suis le courant : de la phase, à travers les contacts, jusqu'au récepteur, puis retour au neutre.
- Échelle d'un plan : **1/50** → 1 cm sur le plan = 50 cm en réel ; **1/100** → 1 cm = 1 m.

# 3. Le repérage des appareils (lettres courantes)
|Repère|Appareil|
|Q|sectionneur, disjoncteur, interrupteur-sectionneur|
|KM|contacteur (de puissance)|
|KA|relais auxiliaire / contacteur auxiliaire|
|F|fusible, relais thermique, parafoudre|
|S|bouton poussoir, interrupteur, capteur à commande manuelle|
|H|voyant, signalisation (sonore ou lumineuse)|
|M|moteur|
|T|transformateur|
|E|lampe, élément chauffant|
|X|bornier|
|B|capteur, détecteur|

# 4. Le repérage des bornes
- **Bobine** : **A1 – A2**.
- **Contacts de puissance** (pôles principaux) : 1-2, 3-4, 5-6 (unités 1 et 2 : entrée/sortie).
- **Contacts auxiliaires** : 2 chiffres. Le 1er = numéro d'ordre ; le 2e = fonction.
- **x3 – x4** : contact **NO** (normalement ouvert, à fermeture). Ex : 13-14.
- **x1 – x2** : contact **NC** (normalement fermé, à ouverture). Ex : 21-22.
- **Relais thermique** : **95-96** contact NC (coupe la bobine en cas de surcharge) ; **97-98** contact NO (signalisation du défaut).
- Bornier : L, N, PE ; en triphasé L1, L2, L3, N, PE ; moteur U, V, W.

# 5. Les principaux symboles
Ouvre **Symboles** (Cours et examens, partie Réviser) pour les voir, les apprendre en jouant et t'entraîner à les dessiner. Points clés :
- Un **contact** est un trait avec une lame inclinée ; NO = ouvert au repos ; NC = la lame passe par-dessus le contact fixe.
- Une **lampe** = un cercle barré d'une croix.
- Un **fusible** = un rectangle traversé par un trait.
- Une **bobine** = un rectangle avec deux bornes.
- La **terre** = un trait suivi de 3 traits horizontaux de plus en plus courts.
- Un **moteur** = un cercle avec « M » (et « 3~ » s'il est triphasé).
- Sur le plan architectural : point lumineux ⊗, interrupteur = petit cercle avec un trait incliné, prise = demi-cercle.

# 6. Les règles de tracé
- Traits nets à la règle, pas de croisement inutile ; un **point** marque une **connexion** (croisement sans point = pas de connexion).
- Indique sections, calibres, repères des conducteurs et des appareils.
- Unifilaire : nombre de conducteurs par **traits obliques** (ou un trait avec le chiffre).
`,
  gloss: [
    ['Schéma architectural', "Plan d'implantation des appareils dans le bâtiment."],
    ['Schéma unifilaire', "Tous les conducteurs d'une canalisation en un seul trait."],
    ['Schéma multifilaire', 'Chaque conducteur dessiné avec ses raccordements réels.'],
    [
      'Schéma développé',
      "Circuit déplié entre deux lignes d'alimentation, pour comprendre le fonctionnement."
    ],
    ['Contact NO', 'Normalement ouvert (à fermeture), repéré x3-x4.'],
    ['Contact NC', 'Normalement fermé (à ouverture), repéré x1-x2.'],
    ['A1-A2', "Bornes d'une bobine."],
    ['95-96', 'Contact NC du relais thermique.'],
    ['KM', "Repère d'un contacteur."],
    ['Cartouche', "Cadre d'un plan donnant titre, échelle, date, auteur."],
    ['Échelle 1/50', '1 cm sur le plan = 50 cm en réalité.'],
    ['Légende', 'Liste qui explique les symboles utilisés.']
  ],
  ex: [
    q(
      'Quel schéma montre chaque conducteur avec ses raccordements réels ?',
      ['Multifilaire', 'Unifilaire', 'Architectural', 'Synoptique'],
      ''
    ),
    q(
      "Quel schéma sert d'abord à comprendre le fonctionnement ?",
      ['Développé', 'Architectural', 'Unifilaire', 'Plan de masse'],
      ''
    ),
    q(
      'Quel schéma représente toute une canalisation en un seul trait ?',
      ['Unifilaire', 'Multifilaire', 'Développé', 'Isométrique'],
      ''
    ),
    q(
      'Quel schéma place les appareils sur le plan du logement ?',
      ['Architectural', 'Développé', 'Multifilaire', 'Logique'],
      ''
    ),
    q(
      'Comment sont dessinés les contacts sur un schéma ?',
      ['Au repos', 'Actionnés', 'Au hasard', 'En mouvement'],
      ''
    ),
    q(
      'Les bornes 13-14 désignent un contact :',
      ['NO (à fermeture)', 'NC (à ouverture)', 'De puissance', 'De bobine'],
      ''
    ),
    q(
      'Les bornes 21-22 désignent un contact :',
      ['NC (à ouverture)', 'NO (à fermeture)', 'De bobine', 'De terre'],
      ''
    ),
    q(
      'Les bornes A1-A2 sont celles :',
      ["D'une bobine", "D'un contact NO", "D'un fusible", "D'un moteur"],
      ''
    ),
    q(
      "Le contact 95-96 d'un relais thermique est :",
      [
        'NC : il coupe la bobine en cas de surcharge',
        'NO : il alimente le moteur',
        'Un contact de puissance',
        'Une borne de terre'
      ],
      ''
    ),
    q('La lettre KM repère :', ['Un contacteur', 'Un moteur', 'Un voyant', 'Un fusible'], ''),
    q(
      'La lettre H repère :',
      ['Un voyant ou une signalisation', 'Un relais thermique', 'Un bouton', 'Un transformateur'],
      ''
    ),
    q(
      'La lettre S repère :',
      ['Un bouton poussoir ou un interrupteur', 'Un sectionneur', 'Une lampe', 'Un moteur'],
      ''
    ),
    q(
      "Sur un plan à l'échelle 1/50, 4 cm représentent :",
      ['2 m', '4 m', '50 cm', '20 m'],
      '4 × 50 = 200 cm = 2 m.'
    ),
    q(
      'Sur un schéma, un croisement de traits SANS point signifie :',
      ['Pas de connexion', 'Une connexion', 'Un court-circuit', 'Une terre'],
      ''
    ),
    q("Les bornes d'un moteur triphasé sont repérées :", ['U, V, W', 'L, N, PE', 'A1, A2', '13, 14'], ''),

    vf(
      'Sur un schéma développé, la position des appareils dans la pièce est respectée.',
      false,
      "C'est le schéma architectural qui montre l'emplacement."
    ),
    vf('Un contact NC est fermé au repos.', true, 'Normalement Fermé.'),
    vf('Les contacts auxiliaires NO se terminent par 3 et 4.', true, '13-14, 43-44…'),
    vf("Le cartouche indique notamment l'échelle du plan.", true, ''),
    vf('Sur un unifilaire, des petits traits obliques indiquent le nombre de conducteurs.', true, ''),
    vf('Le repère F peut désigner un relais thermique.', true, ''),
    vf(
      'On peut dessiner un schéma de mémoire sans légende pour aller plus vite.',
      false,
      'La légende évite les erreurs de lecture.'
    ),

    tr('Un contact [NO] est ouvert au repos ; un contact [NC] est fermé au repos.', ['NF'], ''),
    tr(
      "Les bornes d'une bobine sont [A1] et [A2] ; le contact NC du relais thermique est [95]-[96].",
      ['13', '14'],
      ''
    ),
    tr(
      'Le schéma [développé] explique le fonctionnement ; le schéma [multifilaire] sert à câbler ; le schéma [architectural] sert à implanter.',
      ['unifilaire'],
      ''
    ),
    tr("À l'échelle 1/100, 1 cm sur le plan représente [1] m en réalité.", ['10', '100'], ''),

    rel("Relie le repère à l'appareil", [
      ['Q', 'Disjoncteur / sectionneur'],
      ['KM', 'Contacteur'],
      ['F', 'Relais thermique / fusible'],
      ['S', 'Bouton poussoir'],
      ['H', 'Voyant'],
      ['M', 'Moteur']
    ]),
    rel('Relie les bornes à leur fonction', [
      ['A1-A2', 'Bobine'],
      ['13-14', 'Contact auxiliaire NO'],
      ['21-22', 'Contact auxiliaire NC'],
      ['95-96', 'NC du relais thermique'],
      ['1-2 / 3-4 / 5-6', 'Contacts de puissance']
    ]),
    rel('Relie le schéma à son usage', [
      ['Architectural', 'Implanter les appareils'],
      ['Unifilaire', "Vue d'ensemble, tableau"],
      ['Multifilaire', 'Câbler, raccorder'],
      ['Développé', 'Comprendre le fonctionnement']
    ]),

    cw('Mots croisés : les schémas', [
      ['UNIFILAIRE', 'Un seul trait par canalisation'],
      ['MULTIFILAIRE', 'Tous les conducteurs dessinés'],
      ['DEVELOPPE', 'Schéma de fonctionnement'],
      ['LEGENDE', 'Elle explique les symboles'],
      ['CARTOUCHE', 'Cadre avec titre et échelle'],
      ['ECHELLE', '1/50 par exemple'],
      ['BOBINE', 'Ses bornes sont A1-A2'],
      ['REPOS', 'État des contacts sur un schéma']
    ]),

    er("Les contacts d'un schéma sont dessinés en position {actionnée|de repos}.", ''),
    er('Les bornes 13-14 correspondent à un contact {NC|NO}.', ''),
    er('Le schéma {unifilaire|développé} sert à comprendre le fonctionnement.', ''),
    er("La bobine d'un contacteur est repérée {95-96|A1-A2}.", ''),
    er("À l'échelle 1/50, 2 cm représentent {50 cm|1 m}.", '2 × 50 = 100 cm.'),

    ord("Remets dans l'ordre la lecture d'un schéma", [
      'Lire le cartouche et la légende',
      "Repérer l'alimentation",
      'Repérer les protections',
      'Repérer les organes de commande',
      'Repérer les récepteurs',
      'Suivre le trajet du courant'
    ]),
    tri('NO ou NC ?', {
      'Contact NO (à fermeture)': ['13-14', '43-44', '97-98', 'Bouton marche'],
      'Contact NC (à ouverture)': ['21-22', '31-32', '95-96', 'Bouton arrêt', "Arrêt d'urgence"]
    })
  ]
});
