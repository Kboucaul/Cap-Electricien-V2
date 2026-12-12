/**
 * Module : GTB, domotique et bâtiment connecté
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'gtb',
  t: 'GTB, domotique et bâtiment connecté',
  ic: 'building',
  col: '#6d4c41',
  ep: 'EP1 · EP2',
  gens: ['daliL', 'knxAdr', 'gtbEco', 'co2'],
  wiring: ['gtbz'],
  cours: `
# 1. GTB, GTC, domotique : de quoi parle-t-on ?
- **Domotique** : automatisation d'un **logement** (éclairage, volets, chauffage, alarme, scénarios).
- **GTC** (gestion technique **centralisée**) : un poste qui **surveille et commande** les équipements techniques d'un bâtiment (états, alarmes, commandes à distance).
- **GTB** (gestion technique du **bâtiment**) : va plus loin, elle **pilote et optimise** l'ensemble (chauffage, ventilation, climatisation, éclairage, stores, comptage) pour le confort et les **économies d'énergie**.
- Dans le tertiaire, on parle aussi de **BACS** (Building Automation and Control System).
- Réglementation : le **décret BACS** impose un système d'automatisation dans les bâtiments tertiaires dont le chauffage ou la climatisation dépasse **290 kW** (depuis 2025), puis **70 kW** (2030). Le **décret tertiaire** impose de réduire la consommation des bâtiments de plus de 1 000 m² : **−40 % en 2030**, −50 % en 2040, −60 % en 2050.

# 2. L'architecture en 3 niveaux
|Niveau|Contenu|Exemples|
|**Terrain**|capteurs et actionneurs|détecteur, sonde, vanne motorisée, module de commutation|
|**Automatisme**|contrôleurs, automates, passerelles|automate, contrôleur CVC, passerelle KNX/IP|
|**Supervision**|poste de pilotage, IHM, historiques|écran de supervision, application, tableau de bord énergie|
- **Capteurs** : présence, luminosité (lux), température, humidité, **CO2**, contact de fenêtre, anémomètre, compteurs.
- **Actionneurs** : relais de commutation, **variateurs**, actionneurs de stores, vannes et registres motorisés, contacteurs.
- Signaux : **TOR** (tout ou rien, un contact ouvert ou fermé) ou **analogiques** (**0-10 V**, **4-20 mA**, sondes **Pt100 / Pt1000**).

# 3. Les protocoles et bus
|Protocole|Support|Usage typique|
|**KNX**|bus 2 fils (TP), IP, radio|domotique et tertiaire, toutes fonctions|
|**DALI**|bus 2 fils|éclairage (gradation, scènes)|
|**Modbus**|RS-485 (RTU) ou Ethernet (TCP)|compteurs, automates, CVC|
|**BACnet**|Ethernet / IP|supervision CVC dans le tertiaire|
|**M-Bus**|bus 2 fils|relève des compteurs (eau, chaleur)|
|**EnOcean**|radio sans pile|interrupteurs et capteurs autonomes|
|**Zigbee / Z-Wave / Wi-Fi**|radio|domotique résidentielle|
|**LoRaWAN**|radio longue portée|capteurs dispersés, peu de données|

# 4. Le bus KNX
- **Standard ouvert** : des centaines de fabricants, tous compatibles. Programmation avec le logiciel **ETS**.
- Câble bus **vert** à paires torsadées : on utilise la paire **rouge (+) et noire (−)**, alimentée en **30 V continu** par une **alimentation KNX**.
- Chaque appareil (participant) a une **adresse physique** du type **zone.ligne.participant** (ex. **1.1.12**) et communique par **adresses de groupe** (ex. **1/2/3**) : un bouton envoie sur 1/2/3, tous les actionneurs abonnés à 1/2/3 réagissent.
- Une ligne compte jusqu'à **64 participants** (plus avec des répéteurs). Les **coupleurs** relient lignes et zones.
- Topologie libre (ligne, étoile, arbre) mais **pas de boucle** ; respecter les longueurs maximales.

# 5. Le bus DALI (éclairage)
- Chaque luminaire a son **driver DALI** adressable : jusqu'à **64 adresses** par ligne, **16 groupes**, **16 scènes**.
- Le bus est à **2 fils, sans polarité**. Son isolation est de niveau « basique » : il peut passer dans le **même câble** que l'alimentation 230 V (par exemple 5G1,5 : L, N, PE + 2 fils DALI). Ce n'est **pas** de la TBTS.
- Un luminaire remplacé doit être **adressé** et **affecté** à ses groupes et scènes.

# 6. Le bus Modbus RS-485
- Liaison **maître / esclaves** : le maître (automate, supervision) interroge chaque esclave par son **numéro** (1 à 247).
- Câble **paire torsadée blindée**, topologie en **bus** (pas en étoile), **résistances de fin de ligne de 120 Ω** aux deux extrémités, polarité **A/B** à respecter, même **vitesse** et même parité pour tous.

# 7. Les fonctions qui font économiser
- **Éclairage** : détection de présence et d'absence, **gradation selon la lumière du jour**, extinction programmée.
- **Chauffage / climatisation** : programmation horaire, **consignes réduites** en inoccupation, **arrêt du chauffage fenêtre ouverte**, régulation pièce par pièce.
- **Ventilation** : débit selon le **CO2** (au-delà d'environ **1 000 ppm** l'air est confiné, on ventile davantage).
- **Stores** : gestion solaire l'été, **sécurité vent** (le store remonte si l'anémomètre détecte un vent fort).
- **Comptage et sous-comptage** : mesurer chaque usage pour repérer les dérives.
- **Délestage** : couper des usages non prioritaires pour rester sous la puissance souscrite.

# 8. Le travail de l'électricien
- **Séparer courants forts et courants faibles** (cheminements distincts ou séparateurs), respecter les distances et les **blindages**.
- **Repérer** chaque câble de bus et chaque appareil, tenir à jour le **plan des adresses**.
- Contrôler le bus avant la programmation : tension d'alimentation (KNX ≈ 30 V), absence de court-circuit, polarité.
- Remettre au client : **export du projet** (fichier ETS), mots de passe, schémas, notice d'utilisation.
`,
  gloss: [
    ['GTB', 'Gestion technique du bâtiment : pilote et optimise tous les équipements techniques.'],
    ['GTC', 'Gestion technique centralisée : surveillance et commande à distance.'],
    ['BACS', "Système d'automatisation et de contrôle des bâtiments."],
    ['KNX', 'Bus standard ouvert pour la domotique et le bâtiment.'],
    ['ETS', 'Logiciel de programmation KNX.'],
    ['DALI', "Bus numérique dédié à l'éclairage."],
    ['Modbus', 'Protocole maître/esclaves, souvent sur RS-485.'],
    ['BACnet', 'Protocole de supervision du CVC dans le tertiaire.'],
    ['EnOcean', "Radio sans pile : l'appui fournit l'énergie."],
    ['TOR', 'Tout ou rien : signal ouvert ou fermé.'],
    ['Supervision', 'Poste qui affiche les états, alarmes et historiques.'],
    ['Actionneur', 'Appareil qui agit : relais, variateur, moteur de store, vanne.'],
    ['Capteur', 'Appareil qui mesure ou détecte : présence, température, CO2…'],
    ['Passerelle', 'Traduit un protocole dans un autre (KNX/IP, Modbus/BACnet…).'],
    ['Anémomètre', 'Capteur de vitesse du vent (sécurité des stores).'],
    ['CVC', 'Chauffage, ventilation, climatisation.'],
    ['Sous-comptage', 'Compter séparément chaque usage pour suivre les consommations.']
  ],
  ex: [
    q(
      'La GTB sert surtout à :',
      [
        "Piloter et optimiser les équipements techniques d'un bâtiment",
        'Remplacer le tableau électrique',
        "Faire des mesures d'isolement",
        "Produire de l'électricité"
      ],
      ''
    ),
    q(
      "Les trois niveaux d'une GTB sont :",
      [
        'Terrain, automatisme, supervision',
        'Phase, neutre, terre',
        'Cave, rez-de-chaussée, étage',
        'Courant, tension, puissance'
      ],
      ''
    ),
    q('Un détecteur de CO2 est :', ['Un capteur', 'Un actionneur', 'Une supervision', 'Une passerelle'], ''),
    q('Une vanne motorisée est :', ['Un actionneur', 'Un capteur', 'Un protocole', 'Un logiciel'], ''),
    q(
      'Le bus KNX est alimenté en :',
      ['30 V continu environ', '230 V alternatif', '12 V alternatif', '400 V'],
      ''
    ),
    q(
      'Sur le câble bus KNX vert, on utilise :',
      [
        'La paire rouge (+) et noire (−)',
        'Le fil vert-jaune',
        'Les 4 fils en parallèle',
        'Le blindage seulement'
      ],
      ''
    ),
    q(
      "L'adresse physique KNX 1.3.12 signifie :",
      [
        'Zone 1, ligne 3, participant 12',
        'Groupe 1, scène 3, canal 12',
        '1 h 03 min 12 s',
        'Étage 1, pièce 3, prise 12'
      ],
      ''
    ),
    q(
      'Un bouton KNX commande une lumière grâce à :',
      [
        "Une adresse de groupe commune avec l'actionneur",
        "Un fil direct jusqu'à la lampe",
        'Le Wi-Fi uniquement',
        'Un télérupteur'
      ],
      ''
    ),
    q("Le logiciel de programmation KNX s'appelle :", ['ETS', 'DALI', 'BACnet', 'Modbus'], ''),
    q("Combien d'adresses sur une ligne DALI ?", ['64', '16', '255', '1 000'], ''),
    q(
      'Le bus DALI :',
      [
        'Peut passer dans le même câble que le 230 V',
        'Est de la TBTS obligatoirement',
        'A une polarité stricte',
        'Est sans fil'
      ],
      'Isolation basique, sans polarité.'
    ),
    q(
      "Aux deux extrémités d'un bus Modbus RS-485, on place :",
      ['Une résistance de 120 Ω', 'Un fusible', 'Un condensateur de 1 F', 'Rien'],
      ''
    ),
    q(
      "La topologie d'un bus RS-485 doit être :",
      ['En bus (chaîne)', 'En étoile', 'En boucle', 'Indifférente'],
      ''
    ),
    q(
      "Le protocole radio dont les interrupteurs n'ont pas de pile :",
      ['EnOcean', 'Zigbee', 'Wi-Fi', 'LoRaWAN'],
      ''
    ),
    q(
      'Le protocole le plus utilisé pour la supervision CVC dans le tertiaire :',
      ['BACnet', 'DALI', 'EnOcean', 'Type 2'],
      ''
    ),
    q('Un signal 4-20 mA est :', ['Analogique', 'Tout ou rien', 'Radio', 'Numérique KNX'], ''),
    q(
      "Au-delà d'environ 1 000 ppm de CO2 dans une salle, on :",
      ['Augmente la ventilation', 'Coupe la ventilation', 'Allume le chauffage', 'Ferme les stores'],
      ''
    ),
    q(
      "Un store remonte tout seul par grand vent. C'est :",
      ['La sécurité vent (anémomètre)', 'Une panne du moteur', 'Un court-circuit', 'Le délestage'],
      ''
    ),
    q(
      'Le décret tertiaire fixe pour 2030 une baisse de consommation de :',
      ['40 %', '10 %', '90 %', '5 %'],
      ''
    ),
    q(
      "Le décret BACS concerne d'abord les bâtiments tertiaires dont le CVC dépasse :",
      ['290 kW', '3 kW', '36 kVA', '1 MW'],
      ''
    ),
    q(
      'Pour éviter les perturbations, les câbles de bus et les câbles 230 V :',
      [
        'Cheminent séparément ou avec séparateur',
        'Sont torsadés ensemble',
        'Partagent le même conducteur',
        'Sont reliés à la terre ensemble'
      ],
      'Sauf cas prévus comme DALI.'
    ),
    vf(
      'KNX est un standard ouvert : des appareils de fabricants différents fonctionnent ensemble.',
      true,
      ''
    ),
    vf('Une ligne KNX peut former une boucle.', false, 'Pas de boucle sur un bus KNX.'),
    vf(
      'Un luminaire DALI remplacé fonctionne directement dans ses scènes sans rien faire.',
      false,
      "Il faut l'adresser et l'affecter à ses groupes."
    ),
    vf("La GTB peut couper le chauffage d'une pièce quand une fenêtre est ouverte.", true, ''),
    vf('Un bus Modbus RS-485 peut être câblé en étoile sans problème.', false, ''),
    vf('Le sous-comptage aide à repérer les dérives de consommation.', true, ''),
    vf(
      'Le bus DALI est de la très basse tension de sécurité.',
      false,
      "Isolation basique : ce n'est pas de la TBTS."
    ),
    tr("Les trois niveaux d'une GTB : [terrain], [automatisme] et supervision.", ['tableau', 'comptage'], ''),
    tr("L'adresse physique KNX s'écrit zone.[ligne].[participant].", ['groupe', 'scène'], ''),
    tr("Une ligne DALI compte jusqu'à [64] adresses et [16] groupes.", ['128', '8'], ''),
    tr(
      'Un bus RS-485 se termine par une résistance de [120] Ω à chaque [extrémité].',
      ['1 000', 'milieu'],
      ''
    ),
    rel('Relie le protocole à son usage', [
      ['DALI', 'Éclairage'],
      ['KNX', 'Domotique et tertiaire, toutes fonctions'],
      ['Modbus', 'Compteurs et automates'],
      ['BACnet', 'Supervision CVC'],
      ['EnOcean', 'Interrupteurs radio sans pile'],
      ['M-Bus', 'Relève de compteurs']
    ]),
    rel('Capteur ou actionneur : relie à sa fonction', [
      ['Sonde Pt100', 'Mesurer une température'],
      ['Anémomètre', 'Mesurer le vent'],
      ['Actionneur de store', 'Monter ou descendre le store'],
      ['Variateur DALI', 'Faire varier la lumière'],
      ['Détecteur de présence', 'Détecter une personne']
    ]),
    cw('Mots croisés : le bâtiment intelligent', [
      ['CAPTEUR', 'Il mesure ou détecte'],
      ['ACTIONNEUR', "Il agit sur l'installation"],
      ['SUPERVISION', 'Le niveau du poste de pilotage'],
      ['PASSERELLE', 'Elle traduit un protocole dans un autre'],
      ['KNX', 'Bus standard ouvert'],
      ['DALI', "Bus de l'éclairage"],
      ['ANEMOMETRE', 'Il mesure le vent'],
      ['ETS', 'Logiciel de programmation KNX']
    ]),
    er('Le bus KNX est alimenté en {230 V alternatif|30 V continu}.', ''),
    er('Une ligne DALI accepte {255|64} adresses.', ''),
    er('Un bus RS-485 se câble en {étoile|chaîne}, avec 120 Ω aux extrémités.', ''),
    ord("Remets dans l'ordre la mise en service d'une installation KNX", [
      'Poser les appareils et le câble bus (repérés)',
      "Vérifier la tension du bus (≈ 30 V) et l'absence de court-circuit",
      'Charger les adresses physiques avec ETS',
      'Charger les adresses de groupe et paramètres',
      'Tester chaque fonction avec le client',
      'Remettre le fichier du projet et la notice'
    ]),
    ord("Remets dans l'ordre une économie d'éclairage dans un bureau", [
      'Le détecteur voit que la pièce est vide',
      'Il attend la fin de sa temporisation',
      "Il envoie l'ordre d'extinction sur le bus",
      "L'actionneur coupe les luminaires",
      "La supervision enregistre l'économie"
    ]),
    tri('Capteur ou actionneur ?', {
      Capteur: [
        'Sonde de température',
        'Détecteur de présence',
        'Anémomètre',
        'Contact de fenêtre',
        "Compteur d'énergie"
      ],
      Actionneur: [
        'Vanne motorisée',
        'Module de commutation',
        'Variateur DALI',
        'Moteur de store',
        'Contacteur de délestage'
      ]
    }),
    num(
      'Un bâtiment compte 150 luminaires DALI. Combien de lignes DALI au minimum (64 adresses par ligne) ?',
      3,
      'lignes',
      0,
      '150 ÷ 64 = 2,3 → 3 lignes.'
    ),
    num(
      '50 luminaires de 36 W restent allumés 4 h de trop par jour ouvré (220 jours). Énergie gaspillée par an ?',
      1584,
      'kWh',
      0.01,
      '50 × 36 W = 1,8 kW ; 1,8 × 4 × 220 = 1 584 kWh.'
    )
  ]
});
