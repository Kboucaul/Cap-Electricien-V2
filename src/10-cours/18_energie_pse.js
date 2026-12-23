/**
 * Modules : énergies et PSE
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'energie',
  t: 'Énergies, efficacité et environnement',
  ic: 'leaf',
  col: '#558b2f',
  ep: 'EP1 · EP3',
  gens: ['pv', 'eco'],
  cours: `
# 1. La transition énergétique dans le métier
L'électricien installe de plus en plus d'équipements pour **produire**, **stocker** et **économiser** l'énergie. La réglementation des bâtiments neufs (**RE2020**) vise des bâtiments très économes et peu émetteurs de carbone.

# 2. Le solaire photovoltaïque
- Les **panneaux** produisent du **courant continu**. La puissance s'exprime en **kWc** (kilowatt-crête, dans des conditions standard d'ensoleillement).
- L'**onduleur** (central ou **micro-onduleurs** sous chaque panneau) transforme le continu en alternatif 230 V.
- **Autoconsommation** : on consomme sa propre production (avec ou sans revente du surplus) ; **vente totale** : tout est injecté sur le réseau.
- Une **batterie** peut stocker l'énergie pour la soirée.
- Ordre de grandeur en France : 1 kWc produit environ **1 000 à 1 400 kWh par an** selon la région.
! Un panneau produit une tension dès qu'il y a de la lumière : on ne peut pas le « couper » comme un circuit normal. Habilitation spécifique (**BP**) pour intervenir.

# 3. La recharge des véhicules électriques (IRVE)
- **Prise renforcée** (type Green'up) : circuit dédié 2,5 mm² / 20 A, recharge lente.
- **Borne murale (wallbox)** : 7,4 kW en monophasé (32 A), 11 ou 22 kW en triphasé. Circuit dédié, protection différentielle adaptée (type A + détection du courant continu selon la borne, ou type B / F selon le cas).
- Une installation de borne de plus de 3,7 kW doit être réalisée par un installateur **qualifié IRVE**.
- Pilotage de la recharge (heures creuses, délestage) pour ne pas dépasser la puissance souscrite.

# 4. Chauffage et eau chaude performants
- **Pompe à chaleur (PAC)** : prend les calories de l'air, de l'eau ou du sol. Son **COP** (coefficient de performance) vaut souvent 3 à 4 : pour 1 kWh électrique consommé, elle fournit 3 à 4 kWh de chaleur.
- **Chauffe-eau thermodynamique** : une petite PAC sur le ballon.
- **Radiateurs à inertie**, plancher chauffant, **thermostats programmables**, **fil pilote** (ordres confort / éco / hors-gel / arrêt envoyés aux radiateurs).
- **VMC** (ventilation mécanique contrôlée) **simple flux** ou **double flux** (récupère la chaleur de l'air extrait).

# 5. Économiser l'énergie dans une installation
- **LED** à la place des lampes énergivores ; **détecteurs de présence** et **crépusculaires** ; minuteries.
- **Programmation** (horloges, thermostats), **heures creuses** (contacteur jour/nuit pour le chauffe-eau).
- **Délesteur** : coupe temporairement des circuits non prioritaires (chauffage) pour ne pas dépasser la puissance souscrite.
- **Gestionnaire d'énergie** et **domotique** : suivi des consommations, scénarios.
- **Étiquette énergie** des appareils (A à G) ; éviter les veilles (prises commandées).
- **Variateur de vitesse** sur les moteurs de pompes et ventilateurs.

# 6. Les déchets de chantier
|Catégorie|Exemples|Destination|
|**Déchets dangereux**|lampes fluorescentes (mercure), piles, batteries, aérosols, solvants, condensateurs PCB|collecte spécifique, **bordereau de suivi des déchets dangereux (BSDD)**|
|**DEEE** (équipements électriques et électroniques)|appareils, luminaires, tableaux, câbles d'appareils|filière de recyclage (éco-organismes), reprise chez le distributeur|
|**Déchets non dangereux**|chutes de câbles (cuivre recyclable), emballages carton, plastiques, bois|tri sélectif, revalorisation (le cuivre se revend)|
|**Déchets inertes**|gravats de béton, brique, carrelage|centre de déchets inertes (le **plâtre** n'est pas inerte : filière à part)|
- Le **producteur** du déchet (l'entreprise) en est **responsable** jusqu'à son élimination.
- Gestes : commander juste, réutiliser, trier dès le chantier, ne jamais brûler ni jeter dans la nature.

# 7. Le chantier responsable
- Limiter le bruit, la poussière (aspirateur de chantier pour les saignées), protéger les lieux du client.
- Respecter l'**amiante** : dans les bâtiments construits avant **1997**, un repérage amiante est nécessaire avant de percer ou de faire des saignées. Ne jamais intervenir sur un matériau suspect sans formation (sous-section 4).
`,
  gloss: [
    ['kWc', "Kilowatt-crête : puissance d'un panneau photovoltaïque en conditions standard."],
    ['Autoconsommation', "Consommer l'électricité qu'on produit soi-même."],
    ['Micro-onduleur', 'Petit onduleur placé sous chaque panneau.'],
    ['IRVE', 'Infrastructure de recharge de véhicules électriques.'],
    ['Wallbox', 'Borne de recharge murale (7,4 kW en monophasé).'],
    ['COP', "Coefficient de performance d'une pompe à chaleur (3 à 4)."],
    ['Fil pilote', 'Fil qui transmet des ordres (confort, éco, hors-gel) aux radiateurs.'],
    ['Délesteur', 'Coupe des circuits non prioritaires pour ne pas dépasser la puissance.'],
    ['VMC double flux', "Ventilation qui récupère la chaleur de l'air extrait."],
    ['DEEE', "Déchets d'équipements électriques et électroniques."],
    ['BSDD', 'Bordereau de suivi des déchets dangereux.'],
    ['RE2020', 'Réglementation environnementale des bâtiments neufs.'],
    ['Amiante', "Matériau dangereux présent dans les bâtiments d'avant 1997."]
  ],
  ex: [
    q(
      'Les panneaux photovoltaïques produisent du courant :',
      ['Continu', 'Alternatif', 'Triphasé', 'Sinusoïdal'],
      ''
    ),
    q(
      "L'appareil qui transforme le courant des panneaux en 230 V alternatif est :",
      ["L'onduleur", 'Le transformateur', 'Le redresseur', 'Le délesteur'],
      ''
    ),
    q(
      'Une pompe à chaleur de COP 3 consomme 2 kWh. Quelle chaleur fournit-elle ?',
      ['6 kWh', '1,5 kWh', '2 kWh', '0,67 kWh'],
      'Chaleur = COP × énergie électrique.'
    ),
    q(
      'Quel appareil coupe le chauffage pour ne pas dépasser la puissance souscrite ?',
      ['Le délesteur', 'Le parafoudre', 'Le variateur', 'Le télérupteur'],
      ''
    ),
    q(
      'Les lampes fluocompactes usagées sont des :',
      ['Déchets dangereux (mercure)', 'Déchets inertes', 'Ordures ménagères', 'Déchets verts'],
      ''
    ),
    q(
      'Avant de faire des saignées dans un bâtiment de 1980, il faut :',
      ['Un repérage amiante', 'Un diagnostic plomb seulement', 'Rien de particulier', "Couper l'eau"],
      'Bâtiments construits avant 1997.'
    ),
    q('Une wallbox monophasée délivre généralement :', ['7,4 kW', '2,3 kW', '22 kW', '100 kW'], ''),
    q(
      'Que transmet un fil pilote aux radiateurs ?',
      ['Des ordres (confort, éco, hors-gel, arrêt)', 'La puissance de chauffe', 'Internet', 'La terre'],
      ''
    ),
    q(
      "Quelle VMC récupère la chaleur de l'air extrait ?",
      ['Double flux', 'Simple flux', 'Hygro B', 'Naturelle'],
      ''
    ),
    q(
      "Qui est responsable des déchets d'un chantier ?",
      ["L'entreprise qui les produit", 'Le client', 'La mairie', 'Le fournisseur de câbles'],
      ''
    ),
    q(
      'Un panneau de 1 kWc produit en France environ par an :',
      ['1 000 à 1 400 kWh', '10 kWh', '100 000 kWh', '1 kWh'],
      ''
    ),
    q(
      'Que fait-on des chutes de câble en cuivre ?',
      [
        'On les trie pour le recyclage (le cuivre se revend)',
        'On les brûle',
        'Dans les gravats',
        'Dans la nature'
      ],
      ''
    ),

    vf(
      'Un panneau photovoltaïque cesse de produire de la tension quand on coupe le disjoncteur.',
      false,
      "Il produit dès qu'il est éclairé : danger."
    ),
    vf(
      "Une PAC fournit plus de chaleur qu'elle ne consomme d'électricité.",
      true,
      "Elle puise des calories gratuites dans l'environnement."
    ),
    vf('Les DEEE peuvent être jetés avec les gravats.', false, 'Filière de recyclage dédiée.'),
    vf("La LED consomme moins qu'une lampe halogène pour la même lumière.", true, ''),
    vf("L'installation d'une borne de plus de 3,7 kW nécessite un installateur qualifié IRVE.", true, ''),
    vf('Le chauffe-eau est souvent commandé en heures creuses par un contacteur jour/nuit.', true, ''),
    vf("Un détecteur de présence permet d'éviter que l'éclairage reste allumé inutilement.", true, ''),

    tr(
      'Le photovoltaïque produit du courant [continu] transformé par un [onduleur].',
      ['alternatif', 'délesteur'],
      ''
    ),
    tr("Une PAC de [COP] 4 fournit 4 kWh de chaleur pour 1 kWh d'électricité.", ['kWc', 'IP'], ''),
    tr(
      'Les lampes fluorescentes contiennent du [mercure] : ce sont des déchets [dangereux].',
      ['plomb', 'inertes'],
      ''
    ),
    tr(
      'Le [délesteur] coupe des circuits non prioritaires ; le [fil pilote] donne des ordres aux radiateurs.',
      ['parafoudre'],
      ''
    ),

    rel('Relie le déchet à sa catégorie', [
      ['Tube fluorescent', 'Déchet dangereux'],
      ['Gravats de saignée', 'Déchet inerte'],
      ["Carton d'emballage", 'Déchet non dangereux'],
      ['Vieux luminaire', 'DEEE']
    ]),
    rel("Relie l'équipement à son rôle", [
      ['Onduleur', 'Continu vers alternatif'],
      ['Délesteur', 'Éviter de dépasser la puissance'],
      ['Fil pilote', 'Ordres aux radiateurs'],
      ['VMC double flux', 'Récupérer la chaleur'],
      ['Contacteur jour/nuit', 'Chauffe-eau en heures creuses']
    ]),
    cw('Mots croisés : énergie', [
      ['ONDULEUR', "Il fabrique l'alternatif à partir du continu"],
      ['DELESTEUR', 'Il coupe le non prioritaire'],
      ['POMPEACHALEUR', "Elle puise les calories de l'air"],
      ['AMIANTE', "Danger dans les bâtiments d'avant 1997"],
      ['RECYCLAGE', 'Destination des DEEE'],
      ['BATTERIE', "Elle stocke l'énergie"],
      ['AUTOCONSOMMATION', 'Consommer sa propre production']
    ]),
    er('Les panneaux solaires produisent du courant {alternatif|continu}.', ''),
    er('Les tubes fluorescents sont des déchets {inertes|dangereux}.', ''),
    er('Le repérage amiante concerne les bâtiments construits avant {2010|1997}.', ''),
    er("Une VMC {simple flux|double flux} récupère la chaleur de l'air extrait.", ''),
    tri('Trie ces actions', {
      "Économise l'énergie": [
        'Passer aux LED',
        'Détecteur de présence',
        'Programmation du chauffage',
        'Variateur sur une pompe',
        'VMC double flux'
      ],
      "Gaspille l'énergie": [
        'Laisser les appareils en veille',
        'Éclairage allumé dans un local vide',
        'Chauffage sans thermostat',
        'Lampe à incandescence'
      ]
    }),
    ord("Remets dans l'ordre le trajet de l'énergie solaire en autoconsommation", [
      'Lumière du soleil',
      'Panneaux (courant continu)',
      'Onduleur (230 V alternatif)',
      'Tableau électrique du logement',
      'Appareils de la maison',
      'Surplus vers le réseau ou la batterie'
    ])
  ]
});

M({
  id: 'pse',
  t: 'Prévention Santé Environnement (PSE)',
  ic: 'heart',
  col: '#ad1457',
  ep: 'EP1 (1 h de PSE)',
  gens: ['bruit'],
  cours: `
# 1. La PSE à l'examen
La PSE est évaluée **dans l'EP1** (1 heure en épreuve ponctuelle). On t'y demande d'analyser une situation (souvent professionnelle) et de proposer des mesures de prévention, de raisonner sur la santé, l'environnement, la consommation et le droit du travail.

# 2. Le vocabulaire de la prévention
- **Danger** : ce qui peut causer un dommage (le courant électrique, une échelle, un produit chimique).
- **Situation dangereuse** : une personne exposée à un danger (l'électricien travaille près d'un tableau ouvert).
- **Événement déclencheur** : ce qui transforme la situation en accident (il touche une borne).
- **Dommage** : la conséquence (brûlure, électrisation).
- **Risque** = probabilité × gravité du dommage.
> Pour chaque situation : repère **1 danger**, **1 dommage possible**, puis propose des **mesures de prévention**.

# 3. Les 9 principes généraux de prévention (Code du travail)
- 1. Éviter les risques. 2. Évaluer ceux qui ne peuvent être évités. 3. Combattre les risques à la source. 4. Adapter le travail à l'homme. 5. Tenir compte de l'évolution de la technique. 6. Remplacer ce qui est dangereux par ce qui l'est moins. 7. Planifier la prévention. 8. Prendre des mesures de **protection collective** en les faisant passer **avant** la protection individuelle. 9. Donner les instructions appropriées aux travailleurs.
- Ordre des mesures : **prévention intrinsèque** (supprimer le danger) → **protection collective** → **protection individuelle** → **information / formation**.

# 4. Les acteurs de la prévention
- **Employeur** : responsable de la sécurité de ses salariés ; rédige le **DUERP** (document unique d'évaluation des risques professionnels).
- **Salarié** : respecte les consignes, porte ses EPI, signale les dangers ; dispose d'un **droit d'alerte et de retrait** en cas de danger grave et imminent.
- **Médecin du travail** (service de prévention et de santé au travail) : visite d'information et de prévention, aptitude.
- **CSE** (comité social et économique) : représente les salariés, y compris sur la santé et la sécurité.
- **Inspection du travail** : contrôle l'application du Code du travail.
- **CARSAT** : prévention et tarification des accidents du travail ; **INRS** : recherche et documentation ; **OPPBTP** : prévention dans le BTP.

# 5. Les risques du métier d'électricien
|Risque|Prévention|
|**Électrique**|consignation, habilitation, VAT, EPI isolants|
|**Chute de hauteur**|plateforme individuelle roulante (PIRL), échafaudage avec garde-corps ; échelle = accès seulement, pas un poste de travail|
|**Chute de plain-pied**|chantier rangé, câbles et outils ramassés, éclairage|
|**TMS** (troubles musculosquelettiques)|bonnes postures, outils adaptés, charges allégées, aides à la manutention, pauses|
|**Bruit**|réduire à la source, casque antibruit / bouchons ; seuils : **80 dB(A)** (protections mises à disposition), **85 dB(A)** (port obligatoire), **87 dB(A)** (valeur limite à ne pas dépasser, protections comprises)|
|**Chimique** (colles, solvants, poussières)|lire l'**étiquette** et la **FDS** (fiche de données de sécurité), pictogrammes, ventilation, gants, masque|
|**Poussières / amiante**|aspiration à la source, masque, repérage amiante|
|**Coupures**|gants anti-coupure, outils en bon état (couteau d'électricien)|
- **Manutention** : dos droit, jambes fléchies, charge près du corps, pas de torsion.

# 6. Les pictogrammes de danger (SGH)
Losange à bord **rouge** sur fond blanc : explosif, inflammable, comburant, gaz sous pression, corrosif, toxique (tête de mort), nocif / irritant (point d'exclamation), danger grave pour la santé (silhouette), dangereux pour l'environnement (arbre et poisson).
- Signalisation de sécurité : **interdiction** (rond rouge), **obligation** (rond bleu), **avertissement** (triangle jaune), **sauvetage / secours** (carré vert), **incendie** (carré rouge).

# 7. Accident du travail et premiers secours
- **Accident du travail** : survenu par le fait ou à l'occasion du travail. **Accident de trajet** : entre domicile et travail. **Maladie professionnelle** : due à une exposition prolongée (TMS, surdité, amiante…).
- Le salarié prévient l'employeur dans les **24 h** ; l'employeur déclare à la CPAM dans les **48 h**.
- **Protéger – Alerter – Secourir** ; le **SST** (sauveteur secouriste du travail) est formé aux gestes.

# 8. La santé
- **Sommeil** (7 à 9 h pour un adulte), **alimentation** équilibrée (eau, légumes, féculents, protéines, limiter sucres et graisses), **activité physique**.
- **Addictions** (alcool, tabac, cannabis…) : danger accru au travail (vigilance, équilibre). Alcool : 0,5 g/L de sang maximum au volant (0,2 g/L pour les permis probatoires).

# 9. Le droit du travail (bases)
- **Contrats** : **CDI** (durée indéterminée, la règle), **CDD** (durée déterminée, cas précis), **contrat d'apprentissage** (formation en alternance), intérim.
- **Période d'essai**, **durée légale du travail** : 35 h / semaine. **Congés payés** : 2,5 jours ouvrables par mois (5 semaines par an).
- **Bulletin de paie** : salaire **brut** – cotisations salariales = salaire **net**. Le **SMIC** est le salaire minimum.
- **Convention collective** (bâtiment) : complète le Code du travail.
`,
  gloss: [
    ['Danger', 'Ce qui peut causer un dommage.'],
    ['Situation dangereuse', 'Personne exposée à un danger.'],
    ['Dommage', "Conséquence de l'accident (blessure…)."],
    ['Risque', "Probabilité qu'un dommage survienne × sa gravité."],
    ['DUERP', "Document unique d'évaluation des risques, rédigé par l'employeur."],
    ['Droit de retrait', "Droit du salarié de se retirer d'un danger grave et imminent."],
    ['TMS', 'Troubles musculosquelettiques (dos, épaules, poignets).'],
    ['FDS', "Fiche de données de sécurité d'un produit chimique."],
    ['dB(A)', 'Unité du niveau sonore : port obligatoire des protections dès 85 dB(A).'],
    ['SST', 'Sauveteur secouriste du travail.'],
    ['CDI', 'Contrat à durée indéterminée.'],
    ['CDD', 'Contrat à durée déterminée.'],
    ['Salaire net', 'Salaire brut moins les cotisations salariales.'],
    ['PIRL', 'Plateforme individuelle roulante légère, pour travailler en hauteur.'],
    ['CSE', 'Comité social et économique, représentant des salariés.']
  ],
  ex: [
    q(
      'Le courant électrique, dans le vocabulaire de la prévention, est :',
      ['Un danger', 'Un dommage', 'Un risque', 'Un événement déclencheur'],
      ''
    ),
    q(
      'Qui rédige le DUERP ?',
      ["L'employeur", 'Le médecin du travail', "L'inspecteur du travail", 'Le salarié'],
      ''
    ),
    q(
      'Quelle mesure est prioritaire ?',
      ['La protection collective', 'La protection individuelle', 'La consigne orale', "L'affichage"],
      ''
    ),
    q(
      'À partir de quel niveau sonore le port des protections auditives est-il obligatoire ?',
      ['85 dB(A)', '60 dB(A)', '120 dB(A)', '30 dB(A)'],
      ''
    ),
    q(
      'Une échelle est :',
      [
        "Un moyen d'accès, pas un poste de travail",
        'Le meilleur poste de travail en hauteur',
        'Interdite sur les chantiers',
        'Une protection collective'
      ],
      ''
    ),
    q(
      "Où trouver les dangers d'un produit chimique ?",
      ["Sur l'étiquette et la FDS", 'Sur la facture', 'Dans le DUERP du client', 'Sur le bon de livraison'],
      ''
    ),
    q(
      'Un panneau rond bleu signale :',
      ['Une obligation', 'Une interdiction', 'Un danger', 'Une issue de secours'],
      ''
    ),
    q(
      'Un panneau triangulaire jaune signale :',
      ['Un avertissement de danger', 'Une obligation', 'Un sauvetage', 'Un matériel incendie'],
      ''
    ),
    q('Combien de semaines de congés payés par an ?', ['5', '3', '4', '6'], '2,5 jours ouvrables par mois.'),
    q('La durée légale du travail est de :', ['35 h par semaine', '39 h', '40 h', '32 h'], ''),
    q(
      'Salaire net = ',
      [
        'Salaire brut – cotisations salariales',
        'Salaire brut + primes',
        'SMIC × 2',
        'Salaire brut – impôts sur le revenu seulement'
      ],
      ''
    ),
    q(
      'Un salarié face à un danger grave et imminent peut exercer :',
      ['Son droit de retrait', 'Une démission immédiate', 'Un congé maladie', 'Rien'],
      ''
    ),
    q(
      'Les TMS touchent surtout :',
      ['Les muscles, tendons et articulations', 'Les poumons', 'Les yeux', "L'audition"],
      ''
    ),
    q('Quel est le contrat de travail de droit commun ?', ['Le CDI', 'Le CDD', "L'intérim", 'Le stage'], ''),
    q(
      "En cas d'accident du travail, le salarié prévient l'employeur dans les :",
      ['24 heures', '15 jours', '1 mois', '1 an'],
      ''
    ),

    vf(
      "Le risque, c'est la même chose que le danger.",
      false,
      'Le risque combine la probabilité et la gravité du dommage.'
    ),
    vf('Pour porter une charge, il faut garder le dos droit et plier les jambes.', true, ''),
    vf('Les EPI passent avant les protections collectives.', false, "Collectif d'abord."),
    vf("La FDS donne les dangers et les précautions d'emploi d'un produit.", true, ''),
    vf('Un accident sur le trajet domicile-travail peut être reconnu comme accident de trajet.', true, ''),
    vf(
      'Le médecin du travail est employé par le salarié.',
      false,
      'Il dépend du service de prévention et de santé au travail.'
    ),
    vf('Le seuil de 87 dB(A) est une valeur limite à ne pas dépasser.', true, 'Protections comprises.'),

    tr(
      "Danger + personne exposée = [situation dangereuse] ; s'il se produit un [événement déclencheur], il y a un [dommage].",
      ['risque nul'],
      ''
    ),
    tr(
      "L'ordre des mesures : prévention [intrinsèque], protection [collective], protection [individuelle], puis information.",
      ['chimique'],
      ''
    ),
    tr('Port obligatoire des protections auditives à partir de [85] dB(A).', ['50', '120'], ''),
    tr('Salaire [net] = salaire [brut] – cotisations salariales.', ['minimum'], ''),

    rel('Relie le panneau à sa signification', [
      ['Rond rouge barré', 'Interdiction'],
      ['Rond bleu', 'Obligation'],
      ['Triangle jaune', 'Avertissement'],
      ['Carré vert', 'Secours / évacuation'],
      ['Carré rouge', 'Matériel incendie']
    ]),
    rel("Relie l'acteur à son rôle", [
      ['Employeur', 'Rédige le DUERP'],
      ['Médecin du travail', 'Suivi de la santé des salariés'],
      ['Inspection du travail', 'Contrôle le Code du travail'],
      ['CSE', 'Représente les salariés'],
      ['INRS', 'Recherche et documentation en prévention']
    ]),
    rel('Relie le risque à une mesure de prévention', [
      ['Électrique', 'Consignation'],
      ['Chute de hauteur', 'PIRL avec garde-corps'],
      ['Bruit', 'Casque antibruit'],
      ['TMS', 'Aide à la manutention'],
      ['Chimique', 'Lire la FDS, ventiler']
    ]),

    cw('Mots croisés : PSE', [
      ['DANGER', 'Ce qui peut causer un dommage'],
      ['RISQUE', 'Probabilité fois gravité'],
      ['DOMMAGE', "Conséquence d'un accident"],
      ['RETRAIT', 'Droit face à un danger grave'],
      ['DUERP', 'Document unique'],
      ['BRUIT', 'Se mesure en décibels'],
      ['MANUTENTION', 'Porter des charges'],
      ['SECOURISTE', 'Le S de SST']
    ]),
    er('Les protections {individuelles|collectives} sont prioritaires.', ''),
    er("Le DUERP est rédigé par {le salarié|l'employeur}.", ''),
    er('Un panneau rond bleu indique {une interdiction|une obligation}.', ''),
    er("Une échelle est {un poste de travail|un moyen d'accès}.", ''),
    ord("Remets dans l'ordre la démarche d'analyse d'un risque", [
      'Identifier le danger',
      'Repérer la situation dangereuse',
      "Imaginer l'événement déclencheur",
      'Décrire le dommage possible',
      'Proposer des mesures de prévention'
    ]),
    tri('Prévention intrinsèque, collective ou individuelle ?', {
      'Supprimer le danger / collective': [
        'Travailler hors tension',
        "Garde-corps sur l'échafaudage",
        'Aspiration des poussières à la source',
        'Balisage de la zone'
      ],
      Individuelle: [
        'Gants isolants',
        "Bouchons d'oreilles",
        'Masque anti-poussière',
        'Lunettes de protection'
      ]
    })
  ]
});
