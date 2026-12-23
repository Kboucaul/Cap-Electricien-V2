/**
 * Module : le tableau électrique
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'tableau',
  t: 'Le tableau électrique module par module',
  ic: 'tab',
  col: '#0d47a1',
  ep: 'EP1 · EP2 · EP3',
  gens: ['idCal', 'idAval', 'modules', 'calibreDj', 'nbId'],
  atelier: true,
  cours: `
# 1. Du branchement aux circuits : la carte du tableau
Le courant traverse toujours les appareils dans le même ordre :
- **Compteur (Linky)** → **AGCP** (disjoncteur de branchement, différentiel 500 mA, souvent « S » sélectif) → **interrupteurs différentiels 30 mA** (ID, un en tête de chaque rangée) → **disjoncteurs divisionnaires** (un par circuit) → **circuits**.
- Les conducteurs de protection (PE) de tous les circuits arrivent sur le **bornier (répartiteur) de terre** du tableau, relié à la borne principale de terre par le conducteur principal de protection.
> Règle d'or : **1 circuit = 1 disjoncteur divisionnaire**, et chaque disjoncteur est placé **sous un ID 30 mA**.

# 2. L'AGCP (disjoncteur de branchement)
- Fonctions : **coupure générale** de l'installation (accessible à l'occupant), **protection** contre les surintensités selon l'abonnement, **protection différentielle 500 mA** (en régime TT, associée à la prise de terre).
- Il est **plombé** par le distributeur : l'électricien ne modifie ni son réglage ni ses connexions amont. Tout ce qui est en aval est sous sa responsabilité.
- Réglages courants en monophasé : 15 A (3 kVA), 30 A (6 kVA), 45 A (9 kVA), 60 A (12 kVA).

# 3. Phase, neutre, terre : trois rôles
- **Phase (L)** : amène la tension. **Neutre (N, bleu)** : ramène le courant. **PE (vert-jaune)** : ne transporte normalement **aucun courant** ; il écoule les courants de défaut.
- Dans le tableau, la phase et le neutre arrivent par le **haut** de l'ID (sauf indication contraire de la notice) et repartent par le **peigne** vers les disjoncteurs.

# 4. Lire un interrupteur différentiel
- **In** (courant assigné) : 25, 40 ou 63 A → courant maximal qui peut le **traverser** sans l'abîmer.
- **IΔn** (sensibilité) : **30 mA** pour la protection des personnes.
- **Type** : AC, A, F (ou B), marqué par un symbole sur la face avant.
- **Bornes** : repérées 1-2 (phase) et N, entrée en haut.
! L'ID ne protège **pas** contre les surcharges : il faut vérifier que le courant qui le traverse reste ≤ In.

# 5. Choisir le calibre de l'ID (deux méthodes de la NF C 15-100)
- **Règle de l'amont** : In de l'ID **≥ réglage de l'AGCP**. Ex : AGCP réglé à 45 A → ID **63 A** (40 A ne suffit pas).
- **Règle de l'aval** : In de l'ID ≥ **1 ×** (somme des calibres des disjoncteurs de **chauffage électrique, chauffe-eau, prise de recharge du véhicule**) + **0,5 ×** (somme des calibres de **tous les autres** disjoncteurs de la rangée).
= Exemple aval : convecteurs 20 A (× 1) + prises 16 A et éclairage 10 A (× 0,5) = 20 + 8 + 5 = 33 A → ID 40 A
- On prend ensuite le **calibre normalisé** juste au-dessus : 25, 40 ou 63 A.
> Une seule des deux règles doit être respectée. Si tu ajoutes un circuit sous un ID, **refais le calcul**.

# 6. Répartir les circuits entre les ID
- **Au moins 2 ID 30 mA** par logement, dont **au moins un de type A**.
- **8 circuits maximum** par ID.
- **Type A** : plaque de cuisson, lave-linge (et prise de recharge selon le matériel). **Type F** : recommandé pour les appareils à variateur de vitesse (lave-linge, congélateur, pompe à chaleur…). **Type AC** : éclairage, prises, chauffage, volets.
- **Continuité de service** : répartis l'éclairage et les prises d'une même zone sur **deux ID différents** (si un ID saute, la pièce n'est pas dans le noir complet). Équilibre les gros appareils entre rangées.
! **Neutres associés** : le neutre d'un circuit doit revenir **par le même ID** que sa phase. Un neutre pris sur le peigne d'une autre rangée = « **neutre croisé** » : les deux ID voient un déséquilibre et déclenchent sans aucun défaut d'isolement.

# 7. Les disjoncteurs divisionnaires
- Marquages : **calibre** (C16 = courbe C, 16 A), **pouvoir de coupure** (3 000, 4 500, 6 000 A…), **pôles** (1P+N en logement monophasé : il coupe phase et neutre).
- Le calibre se choisit **à partir de la section** du conducteur (et de son mode de pose) : 1,5 mm² → 16 A max ; 2,5 mm² → 20 A ; 4 mm² → 25 A ; 6 mm² → 32 A.
- **Courbe C** en habitation ; D pour les forts appels de courant (moteurs) ; B pour les grandes longueurs.
- On ne monte **jamais** le calibre pour « éviter qu'il saute » sans vérifier la section : le câble ne serait plus protégé.

# 8. Coffret, rails, peignes, borniers
- **Coffret** : 1 à 4 rangées de **13 modules** (souvent), 1 module = **17,5 / 18 mm**. Un ID occupe en général **2 modules**, un disjoncteur 1P+N **1 module**.
- **Réserve** : au moins **20 %** de modules libres pour les évolutions.
- **Peignes** (horizontaux) : distribuent phase et neutre de l'ID aux disjoncteurs d'une rangée. Ils doivent être **compatibles** avec la marque et la gamme des appareils (pas de mélange), coupés à la bonne longueur, avec **embouts de protection** aux extrémités.
- **Peignes verticaux / borniers de répartition** : alimentent les ID depuis l'AGCP. Respecter la section et le nombre de conducteurs admis par borne.
- **Plastron** et **obturateurs** sur les emplacements libres : aucune partie active accessible.

# 9. Câbler proprement
- Conducteurs **souples (H07V-K)** avec **embouts sertis** dans les bornes à vis ; longueur de dénudage selon la notice.
- **Cheminement** soigné (goulottes, pas de croisement inutile, rayons de courbure), arrivées par le haut, départs par le bas.
- **Serrage au couple** indiqué : un mauvais serrage = échauffement, borne noircie, incendie.
- **Repérage** : chaque disjoncteur est **étiqueté** (circuit, pièce), chaque conducteur repéré ; le **schéma unifilaire** est rangé dans le tableau ou remis au client.

# 10. Les autres modules du tableau
- **Parafoudre** (type 2) : protège contre les surtensions dues à la foudre. **Obligatoire** dans certains cas (bâtiment équipé d'un paratonnerre, ligne d'alimentation aérienne en zone à forte densité de foudroiement…), recommandé sinon. Placé en tête, protégé par son disjoncteur dédié, câblé **au plus court** (règle des 50 cm).
- **Contacteur jour/nuit (heures creuses)** : sa **bobine** est commandée par le signal heures creuses du compteur (contact Linky) ; son **contact de puissance** alimente le chauffe-eau. Trois positions : **Auto**, **Marche forcée (I)**, **Arrêt (0)**. Protégé en amont par le disjoncteur 20 A du chauffe-eau ; la commande a sa propre protection.
- **Délesteur** : coupe temporairement les circuits non prioritaires (chauffage) quand la puissance appelée approche la puissance souscrite.
- **Télérupteur** modulaire, **minuterie**, **interrupteur horaire** (horloge) : commandes d'éclairage ou de chauffage installées dans le tableau.
- **Prises dans l'ETEL** : 2 prises sur un circuit dédié (box, équipements du coffret de communication).

# 11. Le tableau triphasé
- Arrivée **L1, L2, L3, N**. On **répartit** les circuits monophasés sur les trois phases pour **équilibrer** les courants.
- ID **tétrapolaires** (4 pôles) en tête ou ID bipolaires alimentés chacun par une phase ; les récepteurs triphasés (plaque tri, PAC) ont des disjoncteurs 3P+N ou 3P.

# 12. Rénover un vieux tableau à fusibles
- **Mise en sécurité** (traiter les dangers : DDR 30 mA, terre, protections adaptées) ou **mise en conformité** (refaire selon la norme actuelle) : définir le périmètre avec le client.
- Ordre : **consigner** et vérifier l'absence de tension → **inventorier** les départs (repérer chaque circuit et **chaque paire phase-neutre**) → photographier/repérer → déposer → poser le nouveau coffret → raccorder (phase et neutre d'un même circuit sur le **même** disjoncteur et le **même** ID) → contrôler.
- Avant remise sous tension : serrages, repères, capots, **continuité du PE**, **isolement**, **résistance de terre** ; puis mise sous tension progressive et **test des différentiels**.
- Remettre le **dossier** : schéma unifilaire, étiquettes, relevés de mesures.
`,
  gloss: [
    ['AGCP', 'Disjoncteur de branchement : coupure générale, protection 500 mA, plombé par le distributeur.'],
    [
      'Interrupteur différentiel (ID)',
      'Appareil de tête de rangée, 30 mA, protège les personnes ; 8 circuits max.'
    ],
    ['In', "Courant assigné d'un appareil : 25, 40 ou 63 A pour un ID."],
    ['IΔn', 'Sensibilité différentielle : 30 mA pour les personnes.'],
    ["Règle de l'amont", "In(ID) ≥ réglage de l'AGCP."],
    ["Règle de l'aval", 'In(ID) ≥ 1 × (chauffage, chauffe-eau, VE) + 0,5 × (autres).'],
    ['Neutre croisé', "Neutre d'un circuit raccordé sur une autre rangée : fait déclencher deux ID."],
    ['Peigne', "Barre de distribution qui alimente les disjoncteurs d'une rangée."],
    ['Module', "Largeur standard d'un appareil modulaire : 17,5 à 18 mm."],
    ['Réserve', '20 % de modules libres dans le tableau.'],
    ['Bornier de terre', 'Répartiteur où arrivent tous les conducteurs PE du tableau.'],
    ['Contacteur jour/nuit', 'Commande le chauffe-eau en heures creuses : Auto, Marche forcée, Arrêt.'],
    ['Délesteur', 'Coupe les circuits non prioritaires pour éviter le dépassement de puissance.'],
    ['Parafoudre', 'Écoule les surtensions de foudre ; câblage au plus court (50 cm).'],
    ['Schéma unifilaire', 'Représentation du tableau : chaque circuit, sa protection, sa section.'],
    ['Mise en sécurité', "Travaux minimum pour supprimer les dangers d'une installation ancienne."],
    ['Pouvoir de coupure', 'Courant de court-circuit maximal coupable : 3 000, 4 500, 6 000 A…']
  ],
  ex: [
    q(
      'Dans quel ordre le courant traverse-t-il le tableau ?',
      [
        'AGCP → ID 30 mA → disjoncteurs divisionnaires → circuits',
        'ID → AGCP → disjoncteurs → circuits',
        'Disjoncteurs → ID → AGCP → circuits',
        'AGCP → disjoncteurs → ID → circuits'
      ],
      ''
    ),
    q(
      "L'AGCP est réglé à 45 A. Selon la règle de l'amont, l'ID doit faire au minimum :",
      ['63 A', '40 A', '25 A', '45 A'],
      'In(ID) ≥ 45 A → calibre normalisé 63 A.'
    ),
    q(
      "Un ID alimente : convecteurs 20 A + prises 20 A + éclairage 16 A. Règle de l'aval :",
      ['20 + 0,5 × 36 = 38 A → ID 40 A', '56 A → ID 63 A', '28 A → ID 25 A', '20 A → ID 25 A'],
      'Chauffage × 1, autres × 0,5.'
    ),
    q(
      "Quels circuits comptent pour 1 (et non 0,5) dans la règle de l'aval ?",
      [
        'Chauffage électrique, chauffe-eau, prise de recharge VE',
        'Éclairage et prises',
        'Plaque et four',
        'VMC et volets'
      ],
      ''
    ),
    q('Combien de modules occupe généralement un ID ?', ['2', '1', '4', '6'], ''),
    q(
      'Un coffret de 3 rangées de 13 modules : combien de modules libres au minimum (20 %) ?',
      ['8 (environ 7,8 arrondi au-dessus)', '3', '13', '1'],
      '39 × 0,2 = 7,8 → 8 modules libres.'
    ),
    q(
      "Les deux ID déclenchent dès qu'on allume la lumière de la cuisine, sans défaut d'isolement. Cause probable ?",
      [
        'Un neutre croisé entre deux rangées',
        'Un court-circuit',
        'Une surcharge',
        'Une prise de terre trop faible'
      ],
      "Le neutre revient par l'autre ID : les deux voient un déséquilibre."
    ),
    q(
      "Le neutre d'un circuit doit être raccordé :",
      [
        'Sur le même disjoncteur et le même ID que sa phase',
        "Sur n'importe quel peigne",
        'Sur le bornier de terre',
        "Directement à l'AGCP"
      ],
      ''
    ),
    q(
      "Quel type d'ID pour un lave-linge à variateur de vitesse ?",
      ['Type A ou mieux type F', 'Type AC', 'Type S', 'Aucun'],
      ''
    ),
    q(
      'Que signifie C20 sur un disjoncteur ?',
      ['Courbe C, calibre 20 A', '20 circuits', 'Classe C, 20 mA', '20 kA de pouvoir de coupure'],
      ''
    ),
    q(
      'Quelle commande alimente la bobine du contacteur jour/nuit ?',
      [
        'Le signal heures creuses du compteur',
        'Le thermostat du chauffe-eau',
        'Le différentiel',
        'Le délesteur uniquement'
      ],
      ''
    ),
    q(
      'Le contacteur jour/nuit est sur « I ». Que se passe-t-il ?',
      [
        'Marche forcée : le chauffe-eau est alimenté en permanence',
        'Arrêt total',
        'Fonctionnement en heures creuses seulement',
        'Le chauffe-eau est délesté'
      ],
      ''
    ),
    q(
      'Que fait un délesteur ?',
      [
        'Il coupe momentanément les circuits non prioritaires',
        'Il augmente la puissance souscrite',
        'Il protège contre la foudre',
        "Il remplace l'ID"
      ],
      ''
    ),
    q(
      'La règle des 50 cm concerne :',
      [
        'Le câblage du parafoudre',
        'La hauteur du tableau',
        'La distance entre deux ID',
        'La longueur des peignes'
      ],
      ''
    ),
    q(
      'Sur un fil souple raccordé dans une borne à vis, on doit :',
      ['Sertir un embout', 'Étamer à la soudure', 'Torsader sans embout', 'Le plier en deux'],
      ''
    ),
    q(
      'Les peignes doivent être :',
      [
        'Compatibles avec la marque et la gamme des appareils',
        "De n'importe quelle marque",
        'Plus longs que la rangée',
        "Sans embout d'extrémité"
      ],
      ''
    ),
    q(
      'En triphasé, pourquoi répartir les circuits sur L1, L2 et L3 ?',
      [
        'Pour équilibrer les courants',
        'Pour réduire la tension',
        'Pour supprimer le neutre',
        'Pour éviter les ID'
      ],
      ''
    ),
    q(
      "Lors de la rénovation d'un tableau à fusibles, que faut-il absolument retrouver ?",
      [
        'Les paires phase-neutre de chaque circuit',
        "La couleur d'origine du coffret",
        'La date de pose',
        'La marque des fusibles'
      ],
      ''
    ),
    q(
      'Que doit-on remettre au client avec un tableau neuf ?',
      [
        'Le schéma unifilaire, les étiquettes et les relevés de mesure',
        'Uniquement la facture',
        'Les emballages',
        'Rien'
      ],
      ''
    ),
    q(
      'Le disjoncteur de branchement (AGCP) est plombé par :',
      ['Le distributeur (Enedis)', "L'électricien", 'Le Consuel', 'Le client'],
      ''
    ),

    vf(
      'Un interrupteur différentiel protège les câbles contre les surcharges.',
      false,
      "Non : il doit lui-même être protégé (règle de l'amont ou de l'aval)."
    ),
    vf(
      'On peut ajouter un 9e circuit sous un ID si son calibre le permet.',
      false,
      '8 circuits maximum par ID.'
    ),
    vf("Chaque disjoncteur divisionnaire ne protège qu'un seul circuit.", true, ''),
    vf(
      'Mettre tous les circuits de prises sous le même ID est une bonne pratique.',
      false,
      'Un seul défaut couperait toutes les prises : on répartit.'
    ),
    vf("Un neutre croisé peut faire déclencher deux différentiels sans défaut d'isolement.", true, ''),
    vf(
      'Le conducteur PE transporte le courant de retour en fonctionnement normal.',
      false,
      "C'est le neutre ; le PE ne sert qu'en cas de défaut."
    ),
    vf(
      "Pour éviter qu'un disjoncteur 16 A saute, on peut le remplacer par un 20 A sans rien vérifier.",
      false,
      'Le calibre dépend de la section : sur du 1,5 mm², 16 A maximum.'
    ),
    vf(
      'Les emplacements libres du tableau doivent être fermés par des obturateurs.',
      true,
      'Aucune partie active ne doit être accessible.'
    ),
    vf('Le contacteur jour/nuit a trois positions : Auto, Marche forcée, Arrêt.', true, ''),
    vf(
      'Le parafoudre est obligatoire dans tous les logements.',
      false,
      'Obligatoire seulement dans certains cas (paratonnerre, ligne aérienne en zone exposée…), recommandé sinon.'
    ),
    vf(
      "Il suffit de respecter l'une des deux règles (amont ou aval) pour choisir le calibre d'un ID.",
      true,
      ''
    ),
    vf('Un disjoncteur 1P+N coupe la phase et le neutre.', true, ''),

    tr(
      "L'ID doit avoir un calibre ≥ au réglage de l'[AGCP] (règle de l'amont) ou ≥ 1 × chauffage + [0,5] × autres circuits (règle de l'[aval]).",
      ['compteur', '2', 'milieu'],
      ''
    ),
    tr(
      'Un logement compte au moins [2] ID 30 mA, dont un de type [A], avec au plus [8] circuits chacun.',
      ['5', 'AC', '12'],
      ''
    ),
    tr('Le tableau garde [20] % de modules libres ; un module mesure environ [18] mm.', ['50', '35'], ''),
    tr(
      "Le neutre d'un circuit revient par le [même] ID que sa phase ; sinon c'est un neutre [croisé].",
      ['autre', 'neutre-terre'],
      ''
    ),
    tr(
      'Le contacteur jour/nuit est commandé par le signal [heures creuses] et alimente le [chauffe-eau].',
      ['différentiel', 'four'],
      ''
    ),
    tr(
      'Les conducteurs souples reçoivent des [embouts] sertis et sont serrés au [couple] indiqué par le fabricant.',
      ['soudures', 'hasard'],
      ''
    ),

    rel("Relie l'appareil du tableau à son rôle", [
      ['AGCP', 'Coupure générale + 500 mA'],
      ['ID 30 mA', 'Protection des personnes'],
      ['Disjoncteur divisionnaire', "Protection d'un circuit"],
      ['Parafoudre', 'Surtensions de foudre'],
      ['Contacteur J/N', 'Chauffe-eau en heures creuses'],
      ['Délesteur', 'Éviter le dépassement de puissance']
    ]),
    rel('Relie le circuit au type de différentiel', [
      ['Plaque de cuisson', 'Type A'],
      ['Lave-linge à variateur', 'Type F (ou A)'],
      ['Éclairage séjour', 'Type AC'],
      ['Convecteurs', 'Type AC']
    ]),
    rel('Relie la valeur à sa signification', [
      ['C16', 'Courbe C, 16 A'],
      ['30 mA', "Sensibilité de l'ID"],
      ['63 A', "Courant assigné de l'ID"],
      ['4 500 A', 'Pouvoir de coupure'],
      ['1P+N', 'Coupe phase et neutre']
    ]),

    cw('Mots croisés : le tableau', [
      ['PEIGNE', 'Distribue phase et neutre dans une rangée'],
      ['RANGEE', 'Ligne de 13 modules'],
      ['RESERVE', '20 % de place libre'],
      ['DELESTEUR', 'Il coupe le chauffage en cas de pointe'],
      ['CONTACTEUR', 'Il pilote le chauffe-eau'],
      ['PARAFOUDRE', 'Contre la foudre'],
      ['EMBOUT', 'Se sertit sur un fil souple'],
      ['UNIFILAIRE', 'Schéma du tableau'],
      ['OBTURATEUR', 'Ferme un emplacement libre']
    ]),

    er("Selon la règle de l'amont, avec un AGCP à 45 A, on peut poser un ID de {40 A|63 A}.", ''),
    er("Dans la règle de l'aval, les circuits de chauffage comptent pour {0,5|1}.", ''),
    er("Un ID peut protéger jusqu'à {12|8} circuits.", ''),
    er(
      "Le neutre d'un circuit peut être repris {sur le peigne d'une autre rangée|uniquement sur sa propre rangée}.",
      ''
    ),
    er('Le contacteur jour/nuit en position « 0 » est en {marche forcée|arrêt}.', ''),
    er('Pour la plaque de cuisson, on utilise un ID de type {AC|A}.', ''),
    er(
      'Le parafoudre se raccorde avec des conducteurs {les plus longs possibles|les plus courts possibles}.',
      ''
    ),

    ord("Remets dans l'ordre le remplacement d'un tableau à fusibles", [
      "Consigner et vérifier l'absence de tension",
      'Inventorier les départs et repérer chaque paire phase-neutre',
      'Photographier et étiqueter les conducteurs',
      "Déposer l'ancien tableau",
      'Poser et câbler le nouveau coffret',
      'Contrôler serrages, repères et capots',
      'Mesurer continuité du PE, isolement et terre',
      'Remettre sous tension progressivement et tester les ID'
    ]),
    ord("Remets dans l'ordre la conception d'un tableau", [
      'Lister les circuits du logement',
      'Choisir section et calibre de chaque circuit',
      'Répartir les circuits entre les ID (type, 8 max, continuité)',
      'Calculer le calibre de chaque ID',
      'Choisir le coffret avec 20 % de réserve',
      'Dessiner le schéma unifilaire et étiqueter'
    ]),
    tri("Pour le calcul aval de l'ID : × 1 ou × 0,5 ?", {
      'Compte × 1': ['Convecteurs', 'Plancher chauffant', 'Chauffe-eau', 'Prise de recharge VE'],
      'Compte × 0,5': ['Éclairage', 'Prises', 'Lave-linge', 'Four', 'Volets roulants']
    }),
    num(
      "ID sous : chauffe-eau 20 A, prises 20 A, prises 16 A, éclairage 16 A. Règle de l'aval : intensité minimale (en A) ?",
      46,
      'A',
      0,
      '20 × 1 + (20 + 16 + 16) × 0,5 = 20 + 26 = 46 A → ID 63 A.'
    )
  ]
});

M({
  id: 'pieces',
  t: 'La NF C 15-100 pièce par pièce',
  ic: 'house',
  col: '#00695c',
  ep: 'EP1 · EP2',
  gens: ['prisesPiece', 'sdbVol', 'prisesCircuit', 'idCal', 'conformite'],
  cours: `
# 1. Deux règles à ne pas confondre
- Le **minimum de prises par pièce** (ce que la pièce doit avoir).
- Le **maximum de prises par circuit** (8 en 16 A / 1,5 mm², 12 en 20 A / 2,5 mm², 6 sur le circuit dédié du plan de travail).
> On compte d'abord les prises exigées **pièce par pièce**, puis on les **répartit** sur assez de circuits.

# 2. Minimum de prises par pièce (logement neuf)
|Pièce|Prises 16 A minimum|
|Séjour < 28 m²|**1 par tranche de 4 m²**, avec un minimum de **5**|
|Séjour ≥ 28 m²|**7**|
|Chambre|**3** (quelle que soit la surface)|
|Cuisine > 4 m²|**6**, dont **4 au-dessus du plan de travail**|
|Cuisine ≤ 4 m²|**3**|
|Autre pièce > 4 m² (salle d'eau, bureau, couloir…)|**1** (les WC en sont dispensés)|
|ETEL (gaine technique)|**2** prises sur un circuit dédié|
- En plus : **2 prises** à proximité des prises de communication **RJ45** (en priorité dans le séjour).
- Les circuits spécialisés (four, lave-vaisselle…) **ne comptent pas** dans ces minimums.
! Exemple : un séjour de 18 m² demande 5 prises, un séjour de 24 m² en demande 6 (24 / 4). À partir de 28 m², au moins 7. Vérifie la version de la norme utilisée par ton centre d'examen.

# 3. La cuisine
- Prises du **plan de travail** sur un **circuit dédié** 2,5 mm² / 20 A, **6 prises max**. Jamais au-dessus de l'évier ni des plaques de cuisson.
- Prise de **hotte** possible à **1,80 m** du sol au minimum.
- Circuits spécialisés : **plaque** (6 mm² / 32 A, sortie de câble + boîte de connexion), **four**, **lave-vaisselle** (2,5 mm² / 20 A chacun, un appareil par circuit). Le **réfrigérateur** peut être sur un circuit de prises (souvent conseillé sur un circuit séparé ou sous un autre ID).
- Les prises **cachées** derrière les meubles (lave-vaisselle intégré, frigo) doivent rester **accessibles** ou être commandées par un dispositif accessible.
- Éclairage : un point lumineux commandé, souvent complété par un éclairage du plan de travail.

# 4. La salle de bains
|Volume|Limite|Ce qui est permis|
|0|intérieur de la baignoire ou du receveur|IPX7, TBTS 12 V (source hors volumes)|
|1|au-dessus du volume 0 jusqu'à 2,25 m (douche sans receveur : 1,20 m autour de la pomme)|IPX4 au moins (IPX5 si jets), TBTS 12 V ; chauffe-eau électrique horizontal ou vertical autorisé|
|2|0,60 m autour du volume 1, jusqu'à 2,25 m|IPX4 au moins, luminaires et chauffage **classe II**, prise rasoir à transformateur de séparation|
|Hors volume|au-delà|prises 2P+T, interrupteurs, lave-linge, tout appareil (protégé 30 mA)|
- **Liaison équipotentielle supplémentaire (LES)** : relie entre eux les éléments conducteurs (canalisations métalliques, baignoire métallique, huisseries métalliques) et les PE des circuits de la pièce.
- **Sèche-serviettes** : classe II en volume 2 ; commande possible par fil pilote. Les interrupteurs hors volume (ou TBTS).
- Le **lavabo** seul ne crée **aucun volume**.

# 5. Séjour, chambres, circulations
- **Séjour** : 5 ou 7 prises selon la surface + prises RJ45 et TV ; un point d'éclairage commandé (plafond ou applique, ou prise commandée).
- **Chambre** : 3 prises, 1 RJ45, un point d'éclairage commandé (souvent en va-et-vient porte / lit).
- **Entrée, couloir, escalier** : éclairage commandé depuis **chaque accès** (va-et-vient ou télérupteur selon le nombre de points), 1 prise si > 4 m².
- **Hauteurs** : interrupteurs entre 0,90 et 1,30 m ; prises à 5 cm au moins (axe) ; prises de communication et prises proches à hauteur accessible dans les logements accessibles.
- **DCL** (dispositif de connexion pour luminaire) : boîte + douille/fiche normalisée à chaque point lumineux au plafond ou en applique.

# 6. La communication (VDI)
- Coffret de communication dans l'ETEL, câblage **en étoile**, un câble par prise RJ45.
- Repères : au moins **2 RJ45 dans le séjour** et **1 par chambre** (dans les logements de plus d'une pièce principale).
- Prévoir les prises de courant pour la box et les équipements dans l'ETEL.

# 7. Extérieur, dépendances, garage
- Matériel adapté à l'exposition : **IP44** minimum à l'extérieur abrité, plus (IP55, IK) aux intempéries ; tout circuit extérieur protégé par **30 mA**.
- **Liaison enterrée** vers une dépendance : câble **U1000 R2V** sous **fourreau TPC rouge**, à **0,50 m** au moins (0,85 m sous passage de véhicules), **grillage avertisseur rouge** au-dessus, protection en tête au tableau, éventuellement un petit tableau divisionnaire dans la dépendance.
- **Garage** : circuits prises et éclairage ; **recharge du véhicule électrique** sur un circuit dédié (prise renforcée 2,5 mm² / 20 A ou borne), différentiel adapté au matériel, installateur **qualifié IRVE** au-delà de 3,7 kW.

# 8. Chauffage, chauffe-eau, VMC, volets
- **Chauffage électrique** : circuits dédiés (par exemple 2,5 mm² / 20 A jusqu'à 4 500 W), régulation par **fil pilote** (confort, éco, hors-gel, arrêt) depuis un programmateur ou le gestionnaire d'énergie.
- **Chauffe-eau** : circuit dédié 2,5 mm² / 20 A, souvent via **contacteur jour/nuit** ; dans la salle de bains, respecter les volumes.
- **VMC** : circuit dédié protégé à **2 A**, commande accessible pour l'entretien (bouches à nettoyer).
- **Volets roulants** : au moins un circuit dédié 1,5 mm² / 16 A, commande montée/arrêt/descente ou centralisée.

# 9. Logement ancien : mise en sécurité ou mise en conformité ?
- **Mise en conformité** : l'installation est refaite selon la norme en vigueur (rénovation totale), avec Consuel si mise hors tension par le distributeur.
- **Mise en sécurité** : on traite les **6 points de sécurité** essentiels :
- 1. un **appareil général de commande et de protection** accessible (AGCP) ;
- 2. une **protection différentielle** adaptée (30 mA) associée à une **prise de terre** ;
- 3. une **protection contre les surintensités** adaptée à la section de chaque circuit ;
- 4. une **liaison équipotentielle** dans la salle d'eau ;
- 5. l'**absence de matériel dangereux** (parties actives accessibles, conducteurs nus) ;
- 6. l'**absence de matériel vétuste ou inadapté** (douilles en laiton, interrupteurs en porcelaine cassés…).
- Prises sans terre, matériel détérioré, circuits inconnus : à repérer, sécuriser et signaler au client.

# 10. Contrôler et réceptionner
- **Contrôles visuels** (implantation, volumes, sections/calibres, repérage, IP) puis **mesures** (continuité PE, isolement, terre, différentiels).
- **Consuel** : attestation de conformité visée pour toute installation neuve (ou rénovation totale avec coupure du distributeur), avec contrôle possible sur place. Sans attestation, pas de mise en service.
- Remettre au client : **plans**, **schémas**, **repérages**, **résultats des mesures**, notices et consignes d'utilisation.
`,
  gloss: [
    ['Minimum par pièce', 'Nombre de prises exigé dans chaque pièce (séjour 5, chambre 3, cuisine 6…).'],
    ['Maximum par circuit', '8 prises en 16 A / 1,5 mm², 12 en 20 A / 2,5 mm².'],
    ['Circuit plan de travail', 'Circuit dédié aux prises de la cuisine, 6 prises max, 2,5 mm² / 20 A.'],
    ['DCL', 'Dispositif de connexion pour luminaire (boîte + douille normalisée).'],
    ['LES', "Liaison équipotentielle supplémentaire de la salle d'eau."],
    ['Volume 2', '0,60 m autour du volume 1 : classe II, IPX4.'],
    ['Fil pilote', 'Commande des radiateurs : confort, éco, hors-gel, arrêt.'],
    ['Liaison enterrée', 'U1000 R2V sous TPC rouge, 0,50 m de profondeur, grillage rouge.'],
    ['Mise en sécurité', "Traitement des 6 points de sécurité d'une installation ancienne."],
    ['Mise en conformité', 'Installation refaite entièrement selon la norme actuelle.'],
    ['Consuel', "Vise l'attestation de conformité avant mise en service."],
    ['IRVE', 'Qualification pour installer des bornes de recharge > 3,7 kW.']
  ],
  ex: [
    q('Combien de prises minimum dans un séjour de 18 m² ?', ['5', '3', '7', '8'], ''),
    q('Combien de prises minimum dans un séjour de 32 m² ?', ['7', '5', '8', '12'], ''),
    q(
      'Combien de prises minimum dans une chambre de 18 m² ?',
      ['3', '5', '1', '4'],
      '3 quelle que soit la surface.'
    ),
    q(
      'Combien de prises au-dessus du plan de travail dans une cuisine de 9 m² ?',
      ['4 (sur 6 au total)', '2', '6', '1'],
      ''
    ),
    q('Combien de prises minimum dans une cuisine de 3,5 m² ?', ['3', '6', '1', '0'], ''),
    q('Combien de prises au maximum sur le circuit dédié du plan de travail ?', ['6', '8', '12', '4'], ''),
    q(
      "Combien de prises dans l'ETEL ?",
      ['2 sur un circuit dédié', '1 sur le circuit éclairage', 'Aucune', '5'],
      ''
    ),
    q(
      'Les WC de 1,5 m² doivent avoir :',
      ['Aucune prise obligatoire', '1 prise', '3 prises', 'Une prise 32 A'],
      ''
    ),
    q('À quelle hauteur minimale la prise de la hotte ?', ['1,80 m', '1,10 m', '0,05 m', '2,25 m'], ''),
    q(
      'Dans le volume 2, quel luminaire est autorisé ?',
      ['Classe II, IPX4 au moins', 'Classe I sans protection', "N'importe lequel", 'Aucun'],
      ''
    ),
    q(
      'Que relie la LES de la salle de bains ?',
      [
        'Les éléments conducteurs et les PE des circuits de la pièce',
        'Le neutre et la phase',
        "Le compteur et l'AGCP",
        'Les prises RJ45'
      ],
      ''
    ),
    q('Le lavabo seul crée :', ['Aucun volume', 'Un volume 1', 'Un volume 0', 'Un volume 2'], ''),
    q(
      "Profondeur minimale d'une liaison enterrée hors passage de véhicules :",
      ['0,50 m', '0,10 m', '1,50 m', '0,85 m'],
      '0,85 m sous passage de véhicules.'
    ),
    q(
      'Quel câble pour alimenter une dépendance en enterré ?',
      ['U1000 R2V sous fourreau TPC rouge', 'H07V-U sans fourreau', 'H05VV-F', 'Câble coaxial'],
      ''
    ),
    q('Quel calibre protège le circuit VMC ?', ['2 A', '16 A', '20 A', '32 A'], ''),
    q('Combien de points de sécurité dans une mise en sécurité ?', ['6', '3', '10', '1'], ''),
    q(
      "Lequel n'est PAS un point de la mise en sécurité ?",
      [
        'Installer des prises RJ45 dans chaque chambre',
        'Une protection différentielle avec prise de terre',
        "Une liaison équipotentielle dans la salle d'eau",
        'Un appareil général de commande et de protection'
      ],
      ''
    ),
    q('Combien de prises RJ45 au minimum dans le séjour ?', ['2', '0', '1', '5'], ''),
    q('Quel indice IP minimum pour une prise extérieure abritée ?', ['IP44', 'IP20', 'IPX0', 'IP00'], ''),
    q(
      'Un couloir de 6 m² doit avoir :',
      ['1 prise et un éclairage commandé de chaque accès', 'Aucune prise', '3 prises', 'Une prise 32 A'],
      ''
    ),

    vf(
      'Les prises du four et du lave-vaisselle comptent dans les 6 prises de la cuisine.',
      false,
      'Les circuits spécialisés ne comptent pas.'
    ),
    vf("Une prise 2P+T est interdite au-dessus de l'évier.", true, ''),
    vf(
      'Une chambre de 30 m² doit avoir 3 prises au minimum.',
      true,
      'La règle de la chambre ne dépend pas de la surface (3).'
    ),
    vf('Le chauffe-eau électrique peut être installé en volume 1.', true, ''),
    vf(
      'Une prise 2P+T standard est permise en volume 2.',
      false,
      'Seule la prise rasoir avec transformateur de séparation y est permise.'
    ),
    vf('Tous les circuits extérieurs doivent être protégés par un différentiel 30 mA.', true, ''),
    vf(
      'Une mise en conformité consiste à traiter seulement les 6 points de sécurité.',
      false,
      "Ça, c'est la mise en sécurité."
    ),
    vf("Le grillage avertisseur d'un câble électrique enterré est rouge.", true, ''),
    vf(
      'Les prises cachées derrière un meuble doivent rester accessibles ou commandées par un dispositif accessible.',
      true,
      ''
    ),
    vf(
      "Dans une douche sans receveur, le volume 1 s'étend à 1,20 m autour de la pomme de douche fixe.",
      true,
      ''
    ),

    tr(
      'Séjour de moins de 28 m² : [5] prises ; chambre : [3] prises ; cuisine de plus de 4 m² : [6] prises dont [4] sur le plan de travail.',
      ['8', '2', '12'],
      ''
    ),
    tr("Le volume 1 monte jusqu'à [2,25] m ; le volume 2 s'étend sur [0,60] m autour.", ['1,80', '1,20'], ''),
    tr(
      'La liaison vers une dépendance utilise un câble [U1000 R2V] sous fourreau [rouge] avec un grillage avertisseur.',
      ['H07V-U', 'vert'],
      ''
    ),
    tr(
      "La mise en [sécurité] traite 6 points ; la mise en [conformité] refait l'installation selon la norme.",
      ['service'],
      ''
    ),
    tr(
      'Le circuit VMC est protégé par un disjoncteur de [2] A ; les volets roulants par un [16] A en 1,5 mm².',
      ['32', '40'],
      ''
    ),

    rel('Relie la pièce à son minimum de prises', [
      ['Séjour 22 m²', '5'],
      ['Séjour 35 m²', '7'],
      ['Chambre', '3'],
      ['Cuisine 10 m²', '6'],
      ['Cuisine 3 m²', '3'],
      ['Bureau 9 m²', '1']
    ]),
    rel("Relie l'équipement à son emplacement autorisé (salle de bains)", [
      ['Spot TBTS 12 V', 'Volume 0 ou 1'],
      ['Chauffe-eau électrique', 'Volume 1 (ou plus loin)'],
      ['Sèche-serviettes classe II', 'Volume 2'],
      ['Prise 2P+T', 'Hors volume'],
      ['Lave-linge', 'Hors volume']
    ]),
    rel('Relie le point de mise en sécurité à son but', [
      ['AGCP accessible', "Couper toute l'installation"],
      ['Différentiel + terre', 'Protéger contre les contacts indirects'],
      ['Protection adaptée à la section', "Éviter l'échauffement des câbles"],
      ['Liaison équipotentielle', "Éviter les différences de potentiel en salle d'eau"],
      ['Suppression des matériels vétustes', 'Éviter les contacts directs']
    ]),

    cw('Mots croisés : pièce par pièce', [
      ['SEJOUR', 'Pièce avec 5 ou 7 prises'],
      ['CHAMBRE', '3 prises quelle que soit la surface'],
      ['CUISINE', '6 prises dont 4 au plan de travail'],
      ['VOLUME', 'Zone de la salle de bains'],
      ['HOTTE', 'Sa prise est à 1,80 m'],
      ['DEPENDANCE', "Elle s'alimente par une liaison enterrée"],
      ['CONFORMITE', 'Mise en … : tout refaire selon la norme'],
      ['SECURITE', 'Mise en … : 6 points essentiels']
    ]),

    er('Un séjour de 30 m² doit avoir au minimum {5|7} prises.', ''),
    er('Une chambre de 25 m² doit avoir au minimum {5|3} prises.', ''),
    er('Le circuit du plan de travail accepte au maximum {12|6} prises.', ''),
    er('Dans le volume 2, on peut installer un luminaire de classe {I|II}.', ''),
    er('Une liaison enterrée se pose à {0,20 m|0,50 m} au moins de profondeur.', ''),
    er('Le four est compté {dans les 6 prises de la cuisine|à part, sur un circuit spécialisé}.', ''),

    ord("Remets dans l'ordre la conception d'une pièce", [
      'Relever la surface et les usages de la pièce',
      'Compter le minimum de prises et de points lumineux',
      'Placer prises, interrupteurs et RJ45 sur le plan',
      'Vérifier les hauteurs et les volumes éventuels',
      'Affecter chaque point à un circuit sans dépasser le maximum',
      'Reporter les repères de circuits au tableau'
    ]),
    tri('Hors volume uniquement, ou autorisé dans un volume ?', {
      'Hors volume uniquement': [
        'Prise 2P+T standard',
        'Interrupteur 230 V',
        'Lave-linge',
        'Boîte de dérivation'
      ],
      'Autorisé dans un volume (selon le volume)': [
        'Spot TBTS 12 V',
        'Chauffe-eau électrique',
        'Luminaire classe II IPX4',
        'Prise rasoir à transformateur de séparation'
      ]
    }),
    tri('Compte dans le minimum de prises de la cuisine ?', {
      Compte: [
        'Prise au-dessus du plan de travail',
        'Prise près de la table',
        'Prise libre près de la porte'
      ],
      'Ne compte pas (circuit spécialisé)': ['Four', 'Lave-vaisselle', 'Plaque de cuisson', 'Lave-linge']
    })
  ]
});
