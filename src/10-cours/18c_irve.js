/**
 * Module : la recharge des véhicules électriques (IRVE)
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'irve',
  t: 'La recharge des véhicules (IRVE)',
  ic: 'car',
  col: '#0277bd',
  ep: 'EP1 · EP2',
  gens: ['irveTemps', 'irveI', 'irveCout', 'irvePwm', 'irveSec'],
  wiring: ['irve', 'prenf'],
  cours: `
# 1. L'IRVE, c'est quoi ?
- **IRVE** = **Infrastructure de Recharge pour Véhicules Électriques** : bornes, prises dédiées, câbles, protections et pilotage.
- La batterie du véhicule fonctionne en **courant continu**. En recharge « normale », c'est le **chargeur embarqué** de la voiture qui transforme l'alternatif ; en recharge **rapide**, la borne fournit directement du **continu**.
- Au-delà de **3,7 kW**, l'installation doit être réalisée par une entreprise **qualifiée IRVE** (et c'est obligatoire pour bénéficier des aides).
- Niveaux de qualification : **P1** (bornes sans configuration particulière, la maison), **P2** (bornes avec configuration et supervision, parkings), **P3** (recharge rapide en courant continu).

# 2. Les 4 modes de recharge
|Mode|Principe|Usage|
|**Mode 1**|prise domestique, câble simple sans protection|interdit pour les voitures (petits deux-roues)|
|**Mode 2**|prise domestique ou **renforcée** + câble avec **boîtier de contrôle** intégré|recharge d'appoint ou quotidienne lente|
|**Mode 3**|**borne dédiée** (wallbox) qui dialogue avec le véhicule|recharge normale à la maison, au travail|
|**Mode 4**|borne **rapide en courant continu**|stations, autoroutes|

# 3. Les connecteurs
- **Type 2** : le standard européen en alternatif (mode 3), 7 broches : **L1, L2, L3, N, PE, CP, PP**.
- **Combo CCS** : Type 2 + deux grosses broches **courant continu** pour la recharge rapide (mode 4).
- **CHAdeMO** : ancien standard japonais de recharge rapide, en voie de disparition en Europe.
- **Prise domestique (type E)** et **prise renforcée** : pour le mode 2.

# 4. Les puissances
|Installation|Courant|Puissance|
|Prise domestique (mode 2 bridé)|8 à 10 A|**1,8 à 2,3 kW**|
|Prise renforcée|16 A|**3,7 kW**|
|Wallbox monophasée|32 A|**7,4 kW**|
|Wallbox triphasée|16 A par phase|**11 kW**|
|Wallbox triphasée|32 A par phase|**22 kW**|
|Borne rapide DC|—|**50 à 350 kW**|
- Temps de charge ≈ **énergie à recharger ÷ puissance**, en comptant environ **10 % de pertes**.
- Une voiture consomme environ **15 à 20 kWh pour 100 km**.

# 5. Le circuit électrique
- Toujours un **circuit dédié** depuis le tableau, avec un point de charge par circuit.
- **Prise renforcée** : circuit **2,5 mm² / disjoncteur 20 A**.
- **Wallbox 7,4 kW** : disjoncteur **32 A**, section **6 mm²** en général (**10 mm²** si la longueur l'impose pour la chute de tension).
- **Protection différentielle 30 mA** par point de charge : **type A** si la borne détecte elle-même les fuites de **courant continu 6 mA**, sinon **type B**. Un différentiel de **type AC** est **inadapté**.
- Vérifier la **puissance souscrite** : 7,4 kW de plus le soir peut faire déclencher le disjoncteur d'abonné. Solutions : **délestage**, **pilotage** de la charge (heures creuses, gestionnaire d'énergie), augmentation de puissance.
- Une bonne **prise de terre** est indispensable : beaucoup de bornes refusent de charger si la terre est absente ou mauvaise.
! On ne recharge **jamais avec une rallonge ou un enrouleur** : plusieurs heures à 10 ou 16 A font chauffer les connexions.

# 6. Le dialogue borne ↔ véhicule (mode 3)
- Le fil **CP** (Control Pilot) permet à la borne et au véhicule de dialoguer. La tension sur CP indique l'**état** :
|État|Tension CP|Situation|
|A|**+12 V**|pas de véhicule|
|B|**+9 V**|véhicule branché, pas de charge|
|C|**+6 V**|charge en cours|
|D|**+3 V**|charge avec ventilation demandée|
|E / F|0 V / −12 V|défaut|
- La borne annonce le **courant maximal** autorisé par un signal à **rapport cyclique** (PWM) : **courant (A) = rapport cyclique (%) × 0,6**. Exemple : 53 % → 32 A.
- Le fil **PP** (Proximity) indique, par une **résistance** dans la fiche, le courant que supporte le **câble** (13, 20, 32 ou 63 A).

# 7. En copropriété et dans le tertiaire
- **Droit à la prise** : un copropriétaire ou un locataire peut faire installer une borne pour sa place de parking, à ses frais ; le syndic ne peut s'y opposer que pour un motif sérieux.
- Les parkings neufs doivent être **pré-équipés** (fourreaux, chemins de câbles, réserve de puissance au tableau).
- Les bornes collectives sont souvent **supervisées** (badge, facturation, répartition de puissance entre les véhicules) : niveau **P2**.

# 8. Mise en service et contrôle
- Contrôler : serrages, continuité de la **terre**, valeur de la **prise de terre**, test du **différentiel**, puissance configurée dans la borne (elle doit correspondre au calibre du disjoncteur), essai de charge avec un véhicule ou un **testeur de borne** (simulateur d'états A, B, C).
- Remettre au client : **attestation de conformité**, notice, schéma, réglages.
`,
  gloss: [
    ['IRVE', 'Infrastructure de recharge pour véhicules électriques.'],
    ['Wallbox', 'Borne murale de recharge (mode 3).'],
    ['Type 2', 'Connecteur européen de recharge en alternatif.'],
    ['CCS', 'Combo : Type 2 + broches continu pour la recharge rapide.'],
    ['CHAdeMO', 'Ancien standard japonais de recharge rapide en continu.'],
    ['CP', 'Control Pilot : fil de dialogue borne ↔ véhicule.'],
    ['PP', 'Proximity Pilot : indique le courant admissible du câble.'],
    ['Mode 3', 'Recharge sur borne dédiée qui dialogue avec le véhicule.'],
    ['Mode 2', 'Recharge sur prise avec boîtier de contrôle dans le câble.'],
    ['Prise renforcée', 'Prise prévue pour la recharge à 16 A pendant des heures.'],
    ['Délestage', 'Couper ou réduire un usage pour ne pas dépasser la puissance souscrite.'],
    ['P1', 'Qualification IRVE pour bornes sans configuration particulière.'],
    ['P3', 'Qualification IRVE pour la recharge rapide en courant continu.'],
    ['Chargeur embarqué', 'Convertisseur dans la voiture qui recharge en alternatif.'],
    ['PWM', 'Signal à rapport cyclique qui annonce le courant maximal.']
  ],
  ex: [
    q(
      'Au-delà de quelle puissance une borne doit-elle être posée par un installateur qualifié IRVE ?',
      ['3,7 kW', '1 kW', '22 kW', '50 kW'],
      ''
    ),
    q(
      'Une wallbox monophasée de 7,4 kW est protégée par un disjoncteur de :',
      ['32 A', '16 A', '20 A', '63 A'],
      '7 400 ÷ 230 ≈ 32 A.'
    ),
    q(
      'La prise renforcée est alimentée par un circuit :',
      ['2,5 mm² / 20 A dédié', '1,5 mm² / 16 A partagé', '6 mm² / 32 A', 'Sans différentiel'],
      ''
    ),
    q(
      "Le différentiel d'une borne qui ne détecte PAS le courant continu doit être de type :",
      ['B', 'AC', 'A', 'Aucun'],
      'Sans détection 6 mA DC dans la borne : type B.'
    ),
    q(
      'Le différentiel de type AC pour une borne de recharge est :',
      ['Inadapté', 'Recommandé', 'Obligatoire', 'Indifférent'],
      ''
    ),
    q(
      "Le mode 3, c'est :",
      [
        'Une borne dédiée qui dialogue avec le véhicule',
        'Une prise domestique sans protection',
        'La recharge rapide en continu',
        'Un chargeur solaire'
      ],
      ''
    ),
    q(
      'Le mode 4 correspond à :',
      [
        'La recharge rapide en courant continu',
        'La prise renforcée',
        'La recharge sans fil',
        'La recharge à vélo'
      ],
      ''
    ),
    q('Le connecteur européen standard en alternatif est le :', ['Type 2', 'CHAdeMO', 'Type E', 'USB-C'], ''),
    q(
      'Le fil CP sert à :',
      [
        'Faire dialoguer la borne et le véhicule',
        'Relier la terre',
        'Mesurer la température',
        'Alimenter les phares'
      ],
      ''
    ),
    q(
      'Une tension CP de +6 V indique :',
      ['Charge en cours (état C)', 'Pas de véhicule (état A)', 'Défaut', 'Véhicule branché sans charge'],
      ''
    ),
    q(
      'Une tension CP de +9 V indique :',
      [
        'Véhicule branché, pas encore en charge (état B)',
        'Charge en cours',
        'Pas de véhicule',
        'Ventilation'
      ],
      ''
    ),
    q(
      'Le rapport cyclique PWM annonce 25 %. Le courant maximal autorisé est :',
      ['15 A', '25 A', '32 A', '6 A'],
      '25 × 0,6 = 15 A.'
    ),
    q(
      'Le fil PP indique :',
      ['Le courant que supporte le câble', 'La tension du réseau', "L'état de la batterie", 'La température'],
      ''
    ),
    q('Une wallbox triphasée 32 A par phase délivre environ :', ['22 kW', '7,4 kW', '11 kW', '3,7 kW'], ''),
    q('Une wallbox triphasée 16 A par phase délivre environ :', ['11 kW', '22 kW', '3,7 kW', '7,4 kW'], ''),
    q(
      "Une borne refuse de charger et signale un défaut de terre. On vérifie d'abord :",
      [
        'La continuité du PE et la valeur de la prise de terre',
        'La pression des pneus',
        'Le Wi-Fi',
        'Le calibre de la plaque de cuisson'
      ],
      ''
    ),
    q(
      'Pour ne pas dépasser la puissance souscrite le soir, on installe :',
      [
        'Un délestage ou un pilotage de la charge',
        'Un deuxième compteur sans rien dire',
        'Un fusible plus gros',
        'Une rallonge'
      ],
      ''
    ),
    q('Le niveau de qualification IRVE pour une borne domestique simple :', ['P1', 'P2', 'P3', 'BR'], ''),
    q(
      "La consommation moyenne d'une voiture électrique :",
      ['15 à 20 kWh / 100 km', '1 à 2 kWh / 100 km', '100 kWh / 100 km', '5 L / 100 km'],
      ''
    ),
    q(
      'Une recharge sur prise domestique (mode 2 bridé) fournit environ :',
      ['2,3 kW', '22 kW', '50 kW', '0,2 kW'],
      ''
    ),
    vf(
      'On peut recharger une voiture tous les jours avec un enrouleur de jardin.',
      false,
      "Jamais de rallonge ni d'enrouleur : échauffement pendant des heures."
    ),
    vf('Chaque point de charge doit avoir sa protection différentielle 30 mA.', true, ''),
    vf(
      'Une borne de 7,4 kW peut se brancher sur le circuit des prises du garage.',
      false,
      'Circuit dédié obligatoire.'
    ),
    vf('En recharge rapide, la borne fournit directement du courant continu à la batterie.', true, ''),
    vf(
      "Un copropriétaire ne peut jamais installer de borne sans l'accord de tous les voisins.",
      false,
      "C'est le droit à la prise."
    ),
    vf('La borne doit être configurée au courant correspondant au calibre de son disjoncteur.', true, ''),
    vf(
      "En mode 3, la voiture peut charger même si la borne n'a pas détecté le véhicule.",
      false,
      "Pas de dialogue CP, pas de charge : c'est une sécurité."
    ),
    tr('Une wallbox [7,4] kW est protégée par un disjoncteur [32] A.', ['11', '16'], ''),
    tr(
      'Le dialogue borne-véhicule passe par le fil [CP] ; le courant admissible du câble est indiqué par le fil [PP].',
      ['PE', 'N'],
      ''
    ),
    tr('Courant maximal = rapport [cyclique] × [0,6].', ['moyen', '1,5'], ''),
    tr(
      'Sans détection du courant [continu] dans la borne, il faut un différentiel de type [B].',
      ['alternatif', 'AC'],
      ''
    ),
    rel('Relie le mode à sa description', [
      ['Mode 1', 'Prise domestique sans protection'],
      ['Mode 2', 'Câble avec boîtier de contrôle'],
      ['Mode 3', 'Borne dédiée qui dialogue'],
      ['Mode 4', 'Recharge rapide en continu']
    ]),
    rel("Relie la tension CP à l'état", [
      ['+12 V', 'Pas de véhicule'],
      ['+9 V', 'Véhicule branché'],
      ['+6 V', 'Charge en cours'],
      ['+3 V', 'Charge avec ventilation']
    ]),
    cw('Mots croisés : la recharge', [
      ['WALLBOX', 'Borne murale'],
      ['DELESTAGE', 'Pour ne pas dépasser la puissance souscrite'],
      ['COMBO', "CCS, c'est le …"],
      ['PILOTE', 'Le fil CP est le fil …'],
      ['RAPIDE', 'Recharge en mode 4'],
      ['RENFORCEE', 'Prise prévue pour la recharge à 16 A'],
      ['IRVE', 'Infrastructure de recharge']
    ]),
    er('Une wallbox 7,4 kW se protège par un disjoncteur {20|32} A.', ''),
    er("Une tension CP de +12 V signifie qu'un véhicule est {en charge|absent}.", ''),
    er("Le différentiel d'une borne peut être de type {AC|A avec détection DC dans la borne}.", ''),
    ord("Remets dans l'ordre une séance de recharge en mode 3", [
      'Le conducteur branche le câble (état B, CP à 9 V)',
      'La borne annonce le courant maximal par le signal PWM',
      'Le véhicule demande la charge (état C, CP à 6 V)',
      'La borne ferme son contacteur : la charge commence',
      'Le véhicule a fini : la borne ouvre son contacteur',
      "Le conducteur débranche (retour à l'état A)"
    ]),
    ord("Remets dans l'ordre la mise en service d'une borne", [
      'Contrôler serrages et continuité de la terre',
      'Mesurer la prise de terre',
      'Mettre sous tension et tester le différentiel',
      'Configurer le courant maximal de la borne',
      'Faire un essai de charge (véhicule ou testeur)',
      "Remettre l'attestation et la notice au client"
    ]),
    tri('Alternatif ou continu ?', {
      'Recharge en alternatif': [
        'Prise renforcée',
        'Wallbox 7,4 kW',
        'Type 2',
        'Mode 3',
        'Chargeur embarqué de la voiture'
      ],
      'Recharge en continu': ['Mode 4', 'Combo CCS', 'CHAdeMO', 'Borne de 150 kW', "Station d'autoroute"]
    }),
    num(
      'Une batterie de 60 kWh, à recharger de 20 % à 80 %, sur une borne de 7,4 kW avec 10 % de pertes. Temps de charge (en h) ?',
      5.4,
      'h',
      0.05,
      'Énergie : 60 × 0,6 = 36 kWh ; avec 10 % de pertes : 36 ÷ 0,9 = 40 kWh ; 40 ÷ 7,4 ≈ 5,4 h.'
    ),
    num(
      'Quel courant appelle une borne de 11 kW en triphasé 400 V (cos φ = 1) ?',
      15.9,
      'A',
      0.03,
      'I = P ÷ (√3 × U) = 11 000 ÷ (1,732 × 400) ≈ 15,9 A.'
    )
  ]
});
