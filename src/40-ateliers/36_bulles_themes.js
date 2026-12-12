/**
 * Bulles de mots : les thèmes
 *
 * Banque de familles de mots du CAP Électricien pour le jeu « Bulles de mots ».
 * Chaque thème : n = nom affiché, f = famille (les thèmes d'une même famille se
 * mélangent dans les niveaux difficiles), d = explication montrée dans la correction,
 * w = mots (au moins 4). Un mot n'appartient qu'à un seul thème (vérifié au chargement).
 */

const BUL_THEMES = [
  // ---------- Protections ----------
  {
    n: 'Protections contre les surintensités',
    f: 'prot',
    d: 'Ils coupent le circuit en cas de surcharge ou de court-circuit.',
    w: ['Disjoncteur', 'Fusible gG', 'Fusible aM', 'Relais thermique', 'Disjoncteur moteur']
  },
  {
    n: 'Protection des personnes',
    f: 'prot',
    d: "Contre les contacts indirects : le différentiel détecte la fuite, la terre l'évacue.",
    w: [
      'Interrupteur différentiel',
      'Disjoncteur différentiel',
      'Prise de terre',
      'Conducteur PE',
      'Liaison équipotentielle'
    ]
  },
  {
    n: 'Courbes de déclenchement',
    f: 'prot',
    d: 'Seuil du déclenchement magnétique : B (3 à 5 In), C (5 à 10 In), D (10 à 20 In)…',
    w: ['Courbe B', 'Courbe C', 'Courbe D', 'Courbe K', 'Courbe Z']
  },
  {
    n: 'Types de différentiels',
    f: 'prot',
    d: 'Selon la forme du courant de fuite détecté : AC (sinusoïdal), A (+ continu pulsé), F, B (+ continu lisse)…',
    w: ['Type AC', 'Type A', 'Type F', 'Type B', 'Type Si']
  },
  {
    n: 'Régimes de neutre',
    f: 'prot',
    d: 'Liaison du neutre et des masses à la terre : TT en logement, TN et IT en industrie.',
    w: ['TT', 'TN-S', 'TN-C', 'IT', 'TN-C-S']
  },
  {
    n: "Caractéristiques d'un disjoncteur",
    f: 'prot',
    d: "Ce qu'on lit sur la face avant pour choisir le bon appareil.",
    w: ['Calibre', 'Pouvoir de coupure', 'Nombre de pôles', 'Tension assignée']
  },
  {
    n: 'Protection contre la foudre',
    f: 'prot',
    d: 'Le parafoudre protège les appareils des surtensions transitoires.',
    w: ['Parafoudre', 'Surtension', 'Paratonnerre', 'Onde de choc']
  },

  // ---------- Câbles et conducteurs ----------
  {
    n: 'Couleurs des conducteurs',
    f: 'cab',
    d: 'Vert-jaune = terre, bleu clair = neutre, les autres couleurs = phases.',
    w: ['Vert-jaune', 'Bleu clair', 'Marron', 'Noir', 'Gris']
  },
  {
    n: 'Sections de conducteurs',
    f: 'cab',
    d: 'En mm² : 1,5 éclairage, 2,5 prises, 6 plaque de cuisson, 10 à 16 alimentation.',
    w: ['1,5 mm²', '2,5 mm²', '6 mm²', '10 mm²', '16 mm²']
  },
  {
    n: 'Désignations de câbles',
    f: 'cab',
    d: 'Codes normalisés : H07 = harmonisé 450/750 V, U1000 = 1 000 V, R2V = isolant PR + gaine PVC.',
    w: ['H07V-U', 'H07V-R', 'H07V-K', 'U1000 R2V', 'H07RN-F', 'AR2V']
  },
  {
    n: 'Conduits et cheminements',
    f: 'cab',
    d: "Ce qui protège et guide les câbles jusqu'aux appareils.",
    w: ['ICTA', 'IRL', 'Goulotte', 'Moulure', 'Chemin de câbles', 'Fourreau']
  },
  {
    n: 'Matériaux isolants',
    f: 'cab',
    d: 'Ils ne laissent pas passer le courant : ils entourent les conducteurs.',
    w: ['PVC', 'Caoutchouc', 'Polyéthylène', 'Céramique', 'Verre']
  },
  {
    n: 'Matériaux conducteurs',
    f: 'cab',
    d: 'Ils laissent passer le courant : le cuivre est le plus utilisé.',
    w: ['Cuivre', 'Aluminium', 'Argent', 'Or', 'Laiton']
  },
  {
    n: 'Moyens de connexion',
    f: 'cab',
    d: 'Ils relient les conducteurs entre eux ou aux appareils.',
    w: ['Borne automatique', 'Domino', 'Cosse', 'Embout de câblage', 'Boîte de dérivation']
  },

  // ---------- Appareillage du logement ----------
  {
    n: "Commandes d'éclairage",
    f: 'hab',
    d: "Les appareils qu'on actionne au mur pour allumer.",
    w: ['Interrupteur', 'Va-et-vient', 'Bouton-poussoir', 'Permutateur', 'Variateur', 'Détecteur de présence']
  },
  {
    n: 'Appareils modulaires de commande',
    f: 'hab',
    d: 'Montés sur rail dans le tableau, ils commandent les circuits.',
    w: ['Télérupteur', 'Minuterie', 'Contacteur jour/nuit', 'Délesteur', 'Horloge programmable']
  },
  {
    n: "Montages d'éclairage",
    f: 'hab',
    d: "Les schémas de base de l'habitat.",
    w: [
      'Simple allumage',
      'Double allumage',
      'Montage va-et-vient',
      'Montage télérupteur',
      'Montage minuterie'
    ]
  },
  {
    n: 'Gaine technique logement (GTL)',
    f: 'hab',
    d: "Ce qu'on regroupe dans la GTL / ETEL à l'entrée du logement.",
    w: [
      'Tableau de répartition',
      'Coffret de communication',
      'Disjoncteur de branchement',
      'Compteur Linky',
      'Panneau de contrôle'
    ]
  },
  {
    n: 'Circuits spécialisés',
    f: 'hab',
    d: 'Ils ont chacun leur circuit et leur protection dédiés (NF C 15-100).',
    w: ['Lave-linge', 'Lave-vaisselle', 'Four', 'Plaque de cuisson', 'Congélateur', 'Sèche-linge']
  },
  {
    n: 'Volumes de la salle de bains',
    f: 'hab',
    d: 'Zones autour de la baignoire ou de la douche où le matériel est limité.',
    w: ['Volume 0', 'Volume 1', 'Volume 2', 'Hors volume']
  },
  {
    n: 'Indices de protection IP',
    f: 'hab',
    d: "1er chiffre = solides, 2e chiffre = eau. IPX4 = projections d'eau.",
    w: ['IPX4', 'IP44', 'IPX7', 'IP65', 'IP2X']
  },
  {
    n: "Classes d'appareils",
    f: 'hab',
    d: 'Protection contre les chocs : classe I = reliée à la terre, II = double isolation, III = TBTS.',
    w: ['Classe 0', 'Classe I', 'Classe II', 'Classe III']
  },
  {
    n: 'Prises et sorties',
    f: 'hab',
    d: 'Les points de raccordement des appareils.',
    w: ['Prise 16 A', 'Prise 32 A', 'Sortie de câble', 'DCL', 'Prise commandée']
  },

  // ---------- Mesures ----------
  {
    n: 'Appareils de mesure',
    f: 'mes',
    d: "Chacun mesure une grandeur précise sur l'installation.",
    w: ['Multimètre', 'Pince ampèremétrique', 'Mégohmmètre', 'Telluromètre', 'Wattmètre', 'VAT']
  },
  {
    n: 'Unités',
    f: 'mes',
    d: 'Volt (tension), ampère (intensité), ohm (résistance), watt (puissance), hertz (fréquence).',
    w: ['Volt', 'Ampère', 'Ohm', 'Watt', 'Hertz', 'Joule']
  },
  {
    n: 'Grandeurs électriques',
    f: 'mes',
    d: "Ce que l'on mesure ou calcule.",
    w: ['Tension', 'Intensité', 'Puissance', 'Fréquence', 'Énergie', 'Résistivité']
  },
  {
    n: "Symboles d'unités",
    f: 'mes',
    d: "L'abréviation officielle de chaque unité.",
    w: ['V', 'A', 'Ω', 'W', 'Hz', 'kWh']
  },
  {
    n: 'Préfixes',
    f: 'mes',
    d: 'kilo = ×1 000, méga = ×1 000 000, milli = ÷1 000, micro = ÷1 000 000.',
    w: ['Kilo', 'Méga', 'Milli', 'Micro', 'Giga']
  },
  {
    n: 'Formules',
    f: 'mes',
    d: 'Les relations à connaître par cœur.',
    w: ['U = R × I', 'P = U × I', 'E = P × t', 'R = ρ × L / S', 'f = 1 / T']
  },
  {
    n: 'Valeurs du réseau français',
    f: 'mes',
    d: 'Basse tension 230/400 V à 50 Hz, distribution HTA 20 kV, transport 400 kV.',
    w: ['230 V', '400 V', '50 Hz', '20 kV', '400 kV']
  },

  // ---------- Sécurité ----------
  {
    n: 'Étapes de la consignation',
    f: 'sec',
    d: "Dans l'ordre : séparer, condamner, identifier, vérifier l'absence de tension, mettre à la terre.",
    w: ['Séparation', 'Condamnation', 'Identification', 'MALT-CC']
  },
  {
    n: "Titres d'habilitation",
    f: 'sec',
    d: "Ce que l'électricien a le droit de faire (NF C 18-510).",
    w: ['B0', 'B1V', 'B2', 'BR', 'BC', 'H0']
  },
  {
    n: 'Équipements de protection individuelle',
    f: 'sec',
    d: 'Les EPI protègent celui qui les porte.',
    w: ['Gants isolants', 'Écran facial', 'Casque', 'Chaussures de sécurité', 'Vêtement de travail']
  },
  {
    n: 'Protections collectives',
    f: 'sec',
    d: 'Les EPC protègent tout le monde sur la zone.',
    w: ['Tapis isolant', 'Nappe isolante', 'Balisage', 'Garde-corps', 'Barrière']
  },
  {
    n: 'Effets du courant sur le corps',
    f: 'sec',
    d: "Du picotement à la mort selon l'intensité et la durée.",
    w: ['Électrisation', 'Électrocution', 'Tétanisation', 'Fibrillation', 'Brûlure']
  },
  {
    n: 'Secourisme',
    f: 'sec',
    d: 'Protéger, alerter, secourir.',
    w: ['Protéger', 'Alerter', 'Secourir', 'PLS', 'Massage cardiaque', 'Défibrillateur']
  },
  {
    n: "Numéros d'urgence",
    f: 'sec',
    d: '15 SAMU, 18 pompiers, 17 police, 112 urgence européenne, 114 par SMS.',
    w: ['15', '18', '17', '112', '114']
  },

  // ---------- Moteurs et industrie ----------
  {
    n: 'Démarrages de moteur',
    f: 'ind',
    d: 'Les façons de lancer un moteur asynchrone triphasé.',
    w: [
      'Démarrage direct',
      'Étoile-triangle',
      'Variateur de vitesse',
      'Démarreur progressif',
      'Deux sens de marche'
    ]
  },
  {
    n: "Parties d'un moteur",
    f: 'ind',
    d: "Ce qu'on trouve dans un moteur asynchrone.",
    w: ['Stator', 'Rotor', 'Plaque à bornes', 'Ventilateur', 'Roulement', 'Carcasse']
  },
  {
    n: 'Repères sur un schéma',
    f: 'ind',
    d: 'KM = contacteur, Q = sectionneur/disjoncteur, F = protection, S = commande, H = voyant, M = moteur.',
    w: ['KM1', 'Q1', 'F1', 'S1', 'H1', 'M1']
  },
  {
    n: 'Repères de bornes',
    f: 'ind',
    d: 'A1-A2 bobine, 13-14 contact NO, 95-96 contact NC du thermique, 1/L1 et 2/T1 puissance.',
    w: ['A1-A2', '13-14', '95-96', '1/L1', '2/T1']
  },
  {
    n: 'Capteurs',
    f: 'ind',
    d: "Ils informent l'automatisme de ce qui se passe.",
    w: [
      'Fin de course',
      'Capteur inductif',
      'Capteur capacitif',
      'Cellule photoélectrique',
      'Thermostat',
      'Pressostat'
    ]
  },
  {
    n: 'Préactionneurs',
    f: 'ind',
    d: "Ils distribuent l'énergie aux actionneurs sur ordre de la commande.",
    w: ['Contacteur', 'Relais', 'Relais statique', 'Distributeur pneumatique']
  },
  {
    n: 'Actionneurs',
    f: 'ind',
    d: "Ils transforment l'énergie en action (mouvement, chaleur…).",
    w: ['Moteur', 'Vérin', 'Résistance chauffante', 'Électrovanne', 'Électroaimant']
  },
  {
    n: 'Couplages',
    f: 'ind',
    d: "La façon de brancher les enroulements d'un moteur ou d'un récepteur triphasé.",
    w: ['Étoile', 'Triangle', 'Barrettes', 'Plaque signalétique']
  },

  // ---------- Énergies ----------
  {
    n: 'Énergies renouvelables',
    f: 'ene',
    d: "Des sources qui ne s'épuisent pas.",
    w: ['Solaire', 'Éolien', 'Hydraulique', 'Géothermie', 'Biomasse']
  },
  {
    n: 'Matériel photovoltaïque',
    f: 'ene',
    d: "La chaîne d'une installation PV.",
    w: ['Module PV', 'Onduleur', 'Micro-onduleur', 'Coffret DC', 'Optimiseur']
  },
  {
    n: "Caractéristiques d'un panneau PV",
    f: 'ene',
    d: 'kWc = puissance crête, Voc = tension à vide, Isc = courant de court-circuit, Impp/Vmpp = point de puissance max.',
    w: ['kWc', 'Voc', 'Isc', 'Impp', 'Vmpp']
  },
  {
    n: 'Recharge des véhicules électriques',
    f: 'ene',
    d: "Le matériel de l'IRVE.",
    w: ['Wallbox', 'Prise Type 2', 'Prise renforcée', 'Combo CCS', 'Câble de recharge']
  },
  {
    n: 'Modes de recharge',
    f: 'ene',
    d: 'Mode 1 prise simple (interdit), mode 2 câble avec boîtier, mode 3 borne dédiée, mode 4 courant continu.',
    w: ['Mode 1', 'Mode 2', 'Mode 3', 'Mode 4']
  },
  {
    n: 'Chauffage électrique',
    f: 'ene',
    d: 'Les émetteurs de chaleur électriques.',
    w: ['Convecteur', 'Panneau rayonnant', 'Radiateur à inertie', 'Plancher chauffant', 'Pompe à chaleur']
  },
  {
    n: 'Ventilation',
    f: 'ene',
    d: "Le renouvellement de l'air du logement.",
    w: ['VMC simple flux', 'VMC double flux', 'Hygroréglable', "Bouche d'extraction", "Entrée d'air"]
  },

  // ---------- Communication et GTB ----------
  {
    n: 'Protocoles domotiques et GTB',
    f: 'com',
    d: 'Les langages qui font dialoguer les équipements du bâtiment.',
    w: ['KNX', 'DALI', 'Modbus', 'BACnet', 'Zigbee', 'Z-Wave']
  },
  {
    n: 'Réseau de communication',
    f: 'com',
    d: 'Le matériel du réseau informatique et TV du logement.',
    w: ['RJ45', 'Fibre optique', 'Câble coaxial', 'Switch', 'Box internet']
  },
  {
    n: 'Grades de communication',
    f: 'com',
    d: 'Niveau de performance du câblage du logement (grade 2TV en neuf).',
    w: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 2TV']
  },

  // ---------- Schémas et documents ----------
  {
    n: 'Types de schémas',
    f: 'doc',
    d: "Chaque schéma montre l'installation sous un angle différent.",
    w: ['Unifilaire', 'Multifilaire', 'Développé', 'Architectural', 'Synoptique']
  },
  {
    n: 'Documents de chantier',
    f: 'doc',
    d: "Les papiers d'un chantier, de la commande à la réception.",
    w: ['Devis', 'Facture', 'Bon de commande', 'Bon de livraison', 'Compte rendu', 'PV de réception']
  },
  {
    n: 'Organismes',
    f: 'doc',
    d: 'Consuel (conformité), Enedis (distribution), RTE (transport), AFNOR (normes), INRS (prévention).',
    w: ['Consuel', 'Enedis', 'RTE', 'AFNOR', 'INRS']
  },
  {
    n: 'Normes et textes',
    f: 'doc',
    d: 'NF C 15-100 installations BT, NF C 18-510 habilitation, NF C 14-100 branchement.',
    w: ['NF C 15-100', 'NF C 18-510', 'NF C 14-100', 'Code du travail']
  },

  // ---------- Maintenance et dépannage ----------
  {
    n: 'Types de maintenance',
    f: 'mai',
    d: 'Préventive (avant la panne) ou corrective (après), avec leurs variantes.',
    w: ['Corrective', 'Préventive', 'Curative', 'Palliative', 'Conditionnelle', 'Systématique']
  },
  {
    n: "Outils de l'électricien",
    f: 'mai',
    d: "L'outillage de base du chantier.",
    w: ['Pince à dénuder', 'Tournevis isolé', 'Pince coupante', 'Niveau à bulle', 'Perforateur', 'Rainureuse']
  },
  {
    n: 'Défauts électriques',
    f: 'mai',
    d: 'Les pannes les plus courantes à diagnostiquer.',
    w: ['Court-circuit', 'Surcharge', "Défaut d'isolement", 'Coupure', 'Faux contact']
  },

  // ---------- Éclairage ----------
  {
    n: 'Sources lumineuses',
    f: 'ecl',
    d: 'Les types de lampes.',
    w: ['LED', 'Halogène', 'Fluocompacte', 'Tube fluorescent', 'Incandescence']
  },
  {
    n: "Grandeurs de l'éclairage",
    f: 'ecl',
    d: 'Lumen (flux), lux (éclairement), candela (intensité), kelvin (couleur), IRC (rendu des couleurs).',
    w: ['Lumen', 'Lux', 'Candela', 'Kelvin', 'IRC']
  },

  // ---------- Électrotechnique ----------
  {
    n: 'Composants électroniques',
    f: 'elt',
    d: 'Les composants de base des cartes électroniques.',
    w: ['Condensateur', 'Diode', 'Transistor', 'Bobine', 'Résistor']
  },
  {
    n: 'Transformateur',
    f: 'elt',
    d: 'Il modifie la tension alternative grâce à deux enroulements sur un circuit magnétique.',
    w: ['Primaire', 'Secondaire', 'Circuit magnétique', 'Rapport de transformation']
  },
  {
    n: 'Production et transport',
    f: 'elt',
    d: "Le chemin de l'électricité jusqu'au client.",
    w: ['Centrale', 'Ligne haute tension', 'Poste source', 'Poste HTA/BT', 'Branchement']
  }
];

// Contrôle au chargement : un mot ne doit appartenir qu'à un seul thème.
(() => {
  const seen = new Map();
  for (const t of BUL_THEMES)
    for (const w of t.w) {
      const k = w.toLowerCase();
      if (seen.has(k)) console.warn(`Bulles : « ${w} » est dans « ${seen.get(k)} » et « ${t.n} »`);
      seen.set(k, t.n);
    }
})();
