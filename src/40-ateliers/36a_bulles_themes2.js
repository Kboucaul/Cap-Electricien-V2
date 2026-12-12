/**
 * Bulles de mots : thèmes supplémentaires
 *
 * Deuxième banque de thèmes, ajoutée à BUL_THEMES. Même format :
 * n = nom, f = famille, d = explication, w = mots (un mot = un seul thème).
 * Nouvelles familles : sci (maths-sciences) et gen (culture et métier).
 */

BUL_THEMES.push(
  // ---------- Protections ----------
  {
    n: 'Appareils de sectionnement',
    f: 'prot',
    d: 'Ils isolent un circuit de son alimentation pour travailler en sécurité.',
    w: [
      'Sectionneur',
      'Interrupteur-sectionneur',
      'Sectionneur porte-fusibles',
      'Interrupteur général',
      "Coupure d'urgence"
    ]
  },
  {
    n: 'Sensibilités des différentiels',
    f: 'prot',
    d: "30 mA protège les personnes ; 300 et 500 mA protègent surtout contre l'incendie.",
    w: ['10 mA', '30 mA', '100 mA', '300 mA', '500 mA', '1 A']
  },
  {
    n: 'Pouvoirs de coupure',
    f: 'prot',
    d: "Le courant de court-circuit maximal qu'un disjoncteur sait couper, en kA.",
    w: ['3 kA', '4,5 kA', '6 kA', '10 kA', '25 kA', '50 kA']
  },
  {
    n: 'Calibres de protection',
    f: 'prot',
    d: 'Les calibres de disjoncteurs les plus courants en logement.',
    w: ['2 A', '10 A', '16 A', '20 A', '32 A', '40 A']
  },

  // ---------- Câbles ----------
  {
    n: "Types d'âme",
    f: 'cab',
    d: 'U = rigide, R = câblée, K = souple, F = très souple.',
    w: ['Âme rigide', 'Âme câblée', 'Âme souple', 'Âme très souple']
  },
  {
    n: "Parties d'un câble",
    f: 'cab',
    d: "De l'intérieur vers l'extérieur : âme, isolant, bourrage, écran, gaine.",
    w: ['Âme', 'Isolant', 'Gaine', 'Bourrage', 'Écran', 'Armure']
  },
  {
    n: 'Modes de pose',
    f: 'cab',
    d: 'La façon dont les câbles sont installés change la section admissible.',
    w: ['Encastré', 'En saillie', 'Enterré', 'Noyé dans le béton', 'Aérien', 'Vide de construction']
  },
  {
    n: 'Outils de tirage et de connexion',
    f: 'cab',
    d: 'Pour passer les fils dans les conduits et les raccorder.',
    w: [
      'Aiguille tire-fil',
      'Pince à sertir',
      'Dénudeur automatique',
      'Lubrifiant de tirage',
      'Dérouleur de câble'
    ]
  },

  // ---------- Logement ----------
  {
    n: 'Éclairage de sécurité',
    f: 'hab',
    d: "Il guide l'évacuation quand le courant est coupé.",
    w: ['BAES', 'BAEH', 'Pictogramme sortie', 'Télécommande de mise au repos', 'Source centrale']
  },
  {
    n: 'Courants faibles du logement',
    f: 'hab',
    d: 'Les équipements en très basse tension autour du logement.',
    w: ['Interphone', 'Visiophone', 'Sonnette', 'Alarme intrusion', 'Gâche électrique', 'DAAF']
  },
  {
    n: "Motorisations de l'habitat",
    f: 'hab',
    d: 'Les ouvrants motorisés et leur commande.',
    w: ['Volet roulant', 'Store banne', 'Portail motorisé', 'Porte de garage', 'Inverseur']
  },
  {
    n: 'Chauffe-eau électrique',
    f: 'hab',
    d: "Les éléments d'un ballon d'eau chaude.",
    w: ['Groupe de sécurité', 'Résistance stéatite', 'Anode', 'Cuve', 'Limiteur de température']
  },
  {
    n: "Composants d'un tableau",
    f: 'hab',
    d: "Ce qu'on trouve dans un tableau électrique, en plus des appareils.",
    w: [
      'Rail DIN',
      "Peigne d'alimentation",
      'Bornier de terre',
      'Porte-étiquettes',
      'Obturateur',
      'Répartiteur'
    ]
  },
  {
    n: 'Indices IK',
    f: 'hab',
    d: 'Résistance aux chocs mécaniques, de IK00 à IK10.',
    w: ['IK02', 'IK05', 'IK07', 'IK08', 'IK10']
  },

  // ---------- Mesures ----------
  {
    n: 'Vérifications à la mise en service',
    f: 'mes',
    d: 'Les contrôles avant de mettre une installation sous tension.',
    w: [
      'Continuité des PE',
      'Résistance de terre',
      "Résistance d'isolement",
      'Test des différentiels',
      'Polarité'
    ]
  },
  {
    n: 'Fonctions du multimètre',
    f: 'mes',
    d: 'Les positions du sélecteur.',
    w: ['Position V~', 'Position A', 'Position Ω', 'Bip de continuité', 'Position Hz', 'Test diode']
  },
  {
    n: 'Valeurs en alternatif',
    f: 'mes',
    d: 'Ce qui décrit une tension ou un courant alternatif.',
    w: ['Valeur efficace', 'Valeur maximale', 'Période', 'Déphasage', 'Facteur de puissance']
  },
  {
    n: 'Types de puissance',
    f: 'mes',
    d: "Active en W, réactive en var, apparente en VA ; installée et souscrite pour l'abonnement.",
    w: [
      'Puissance active',
      'Puissance réactive',
      'Puissance apparente',
      'Puissance installée',
      'Puissance souscrite'
    ]
  },
  {
    n: 'Lois et théorèmes',
    f: 'mes',
    d: 'Les lois de base pour calculer un circuit.',
    w: ["Loi d'Ohm", 'Loi de Joule', 'Loi des nœuds', 'Loi des mailles', 'Théorème de Pythagore']
  },

  // ---------- Sécurité ----------
  {
    n: "Zones d'environnement",
    f: 'sec',
    d: 'NF C 18-510 : distance aux pièces nues sous tension (zone 0 = hors de portée, zone 4 = contact).',
    w: ['Zone 0', 'Zone 1', 'Zone 2', 'Zone 3', 'Zone 4']
  },
  {
    n: 'Domaines de tension',
    f: 'sec',
    d: 'TBT ≤ 50 V, BT ≤ 1 000 V, HTA ≤ 50 kV, HTB au-delà (en alternatif).',
    w: ['TBT', 'BT', 'HTA', 'HTB']
  },
  {
    n: 'Panneaux de sécurité',
    f: 'sec',
    d: 'Triangle jaune = danger, rond rouge = interdiction, rond bleu = obligation, carré vert = secours.',
    w: ['Triangle jaune', 'Rond rouge', 'Rond bleu', 'Carré vert', 'Carré rouge']
  },
  {
    n: 'Risques professionnels',
    f: 'sec',
    d: "Les principaux dangers du métier d'électricien.",
    w: ['Chute de hauteur', 'Risque électrique', 'Amiante', 'Bruit', 'Poussières', 'TMS']
  },
  {
    n: 'Travail en hauteur',
    f: 'sec',
    d: 'Les équipements pour travailler en hauteur en sécurité.',
    w: ['Échafaudage', 'PIRL', 'Nacelle', 'Escabeau', 'Harnais']
  },
  {
    n: "Lutte contre l'incendie",
    f: 'sec',
    d: "Sur un feu électrique : extincteur CO2 ou poudre, jamais d'eau sous tension.",
    w: ['Extincteur CO2', 'Extincteur à poudre', 'Extincteur à eau', 'Couverture anti-feu', 'RIA']
  },
  {
    n: 'Classes de feux',
    f: 'sec',
    d: 'A solides, B liquides, C gaz, D métaux, F huiles de cuisson.',
    w: ['Feu de classe A', 'Feu de classe B', 'Feu de classe C', 'Feu de classe D', 'Feu de classe F']
  },

  // ---------- Industrie ----------
  {
    n: 'Types de contacts',
    f: 'ind',
    d: 'NO = fermeture, NF = ouverture, inverseur = les deux, temporisé = avec retard.',
    w: [
      'Contact à fermeture',
      'Contact à ouverture',
      'Contact inverseur',
      'Contact temporisé',
      'Contact de puissance'
    ]
  },
  {
    n: 'Automatisme',
    f: 'ind',
    d: "Le matériel et le vocabulaire d'un automate programmable.",
    w: ['API', 'Entrée TOR', 'Sortie TOR', 'Entrée analogique', 'Ladder', 'Programme']
  },
  {
    n: 'Grafcet',
    f: 'ind',
    d: "Les éléments d'un grafcet : étapes, transitions, réceptivités, actions.",
    w: ['Étape', 'Étape initiale', 'Transition', 'Réceptivité', 'Action']
  },
  {
    n: "Plaque signalétique d'un moteur",
    f: 'ind',
    d: "Les informations lues sur la plaque d'un moteur.",
    w: ['Puissance utile', 'Vitesse nominale', 'Cos φ', 'Rendement', 'Courant nominal']
  },
  {
    n: "Réglages d'un variateur",
    f: 'ind',
    d: "Les paramètres principaux d'un variateur de vitesse.",
    w: ["Rampe d'accélération", 'Rampe de décélération', 'Fréquence de sortie', 'Freinage', 'Courant moteur']
  },
  {
    n: 'Pneumatique',
    f: 'ind',
    d: "L'air comprimé pour les mouvements.",
    w: ["Compresseur d'air", 'Vérin double effet', 'Distributeur 5/2', 'Raccord rapide', 'Silencieux']
  },
  {
    n: 'Signalisation',
    f: 'ind',
    d: "Ce qui informe l'opérateur de l'état de la machine.",
    w: ['Voyant vert', 'Voyant rouge', 'Colonne lumineuse', 'Klaxon', 'Gyrophare']
  },
  {
    n: 'Organes de commande',
    f: 'ind',
    d: "Ce que l'opérateur actionne sur un pupitre.",
    w: ['Bouton marche', 'Bouton arrêt', "Arrêt d'urgence", 'Sélecteur', 'Commutateur à clé']
  },

  // ---------- Énergies ----------
  {
    n: "Stockage de l'énergie",
    f: 'ene',
    d: 'Les batteries et leurs caractéristiques.',
    w: ['Batterie lithium', 'Batterie plomb', 'Capacité en Ah', 'BMS', 'Cycle de charge']
  },
  {
    n: 'Installations PV',
    f: 'ene',
    d: "Ce que devient l'électricité produite par les panneaux.",
    w: ['Autoconsommation', 'Revente totale', 'Vente du surplus', 'Site isolé']
  },
  {
    n: 'Production solaire',
    f: 'ene',
    d: "Ce qui fait varier la production d'un panneau.",
    w: ['Plein sud', 'Inclinaison', 'Ombrage', 'Irradiance', 'Température des cellules']
  },
  {
    n: 'Pompe à chaleur',
    f: 'ene',
    d: "Le circuit frigorifique d'une PAC ; le COP mesure son efficacité.",
    w: ['Évaporateur', 'Condenseur', 'Compresseur frigorifique', 'Détendeur', 'Fluide frigorigène', 'COP']
  },
  {
    n: 'Réglementation énergétique',
    f: 'ene',
    d: "Les textes et étiquettes liés à l'énergie des bâtiments.",
    w: ['DPE', 'Étiquette énergie', 'RE2020', 'CEE', 'Audit énergétique']
  },
  {
    n: 'Puissances de recharge',
    f: 'ene',
    d: '2,3 kW sur prise, 3,7 à 22 kW sur borne en courant alternatif.',
    w: ['2,3 kW', '3,7 kW', '7,4 kW', '11 kW', '22 kW']
  },

  // ---------- Communication ----------
  {
    n: 'Câblage RJ45',
    f: 'com',
    d: 'Le vocabulaire du câblage réseau en cuivre.',
    w: ['T568A', 'T568B', 'Paire torsadée', 'Blindage', 'Testeur réseau']
  },
  {
    n: 'Maison connectée',
    f: 'com',
    d: 'Les objets connectés du logement.',
    w: [
      'Box domotique',
      'Prise connectée',
      'Ampoule connectée',
      "Capteur d'ouverture",
      'Application smartphone'
    ]
  },
  {
    n: 'Réception TV',
    f: 'com',
    d: "De l'antenne à la prise TV.",
    w: ['Antenne râteau', 'Parabole', 'Répartiteur TV', 'Prise TV', 'Amplificateur']
  },
  {
    n: "Fonctions d'une GTB",
    f: 'com',
    d: 'Ce que fait une gestion technique du bâtiment.',
    w: ['Supervision', 'Comptage', 'Alarme technique', 'Programmation horaire', 'Pilotage du chauffage']
  },

  // ---------- Chantier et documents ----------
  {
    n: 'Corps de métier du bâtiment',
    f: 'doc',
    d: "Les autres métiers avec qui l'électricien travaille.",
    w: ['Maçon', 'Plaquiste', 'Plombier', 'Menuisier', 'Peintre', 'Couvreur']
  },
  {
    n: 'Lire un plan',
    f: 'doc',
    d: "Les éléments d'un plan de bâtiment.",
    w: ['Échelle', 'Cote', 'Cartouche', 'Légende', 'Orientation']
  },
  {
    n: "Acteurs d'un chantier",
    f: 'doc',
    d: "Qui fait quoi : le maître d'ouvrage commande, le maître d'œuvre conçoit et suit.",
    w: ["Maître d'ouvrage", "Maître d'œuvre", 'Conducteur de travaux', 'Chef de chantier', 'Artisan']
  },
  {
    n: 'Contrats de travail',
    f: 'doc',
    d: 'Les contrats possibles dans une entreprise.',
    w: ['CDI', 'CDD', "Contrat d'apprentissage", 'Intérim', 'Contrat de professionnalisation']
  },

  // ---------- Maintenance ----------
  {
    n: 'Méthodes de recherche de panne',
    f: 'mai',
    d: 'Comment on trouve un défaut, du plus simple au plus fin.',
    w: [
      'Méthode par moitiés',
      'Mesure de tension',
      'Test de continuité',
      'Inspection visuelle',
      'Questionner le client'
    ]
  },
  {
    n: "Signes d'un problème",
    f: 'mai',
    d: 'Ce qui doit alerter sur une installation.',
    w: ['Prise noircie', 'Odeur de brûlé', 'Grésillement', 'Disjonctions répétées', 'Lumière qui scintille']
  },
  {
    n: 'Outillage électroportatif',
    f: 'mai',
    d: 'Les machines du chantier.',
    w: ['Perforateur', 'Rainureuse', 'Visseuse', 'Scie cloche', 'Aspirateur de chantier', 'Meuleuse']
  },

  // ---------- Éclairage ----------
  {
    n: 'Luminaires',
    f: 'ecl',
    d: "Les appareils d'éclairage.",
    w: ['Plafonnier', 'Applique', 'Spot encastré', 'Réglette', 'Hublot', 'Lampadaire']
  },
  {
    n: 'Culots de lampes',
    f: 'ecl',
    d: 'E = à vis (Edison), B = à baïonnette, GU / G = à broches.',
    w: ['E27', 'E14', 'B22', 'GU10', 'G9']
  },
  {
    n: 'Températures de couleur',
    f: 'ecl',
    d: '2 700 K blanc chaud, 4 000 K blanc neutre, 6 500 K lumière du jour.',
    w: ['2 700 K', '3 000 K', '4 000 K', '6 500 K']
  },

  // ---------- Électrotechnique ----------
  {
    n: 'Effets du courant électrique',
    f: 'elt',
    d: 'Ce que produit le passage du courant.',
    w: ['Effet thermique', 'Effet magnétique', 'Effet chimique', 'Effet lumineux', 'Effet physiologique']
  },
  {
    n: "L'atome",
    f: 'elt',
    d: "Le courant, c'est un déplacement d'électrons.",
    w: ['Électron', 'Proton', 'Neutron', 'Noyau', 'Ion']
  },
  {
    n: 'Formes de courant',
    f: 'elt',
    d: 'Continu (piles, PV) ou alternatif (réseau), en mono ou triphasé.',
    w: ['Continu', 'Alternatif', 'Monophasé', 'Triphasé', 'Sinusoïdal']
  },
  {
    n: 'Groupements de récepteurs',
    f: 'elt',
    d: 'Série : même courant ; parallèle : même tension.',
    w: ['Série', 'Parallèle', 'Mixte', 'Résistance équivalente']
  },
  {
    n: 'Magnétisme',
    f: 'elt',
    d: 'Le magnétisme fait tourner les moteurs et fonctionner les transformateurs.',
    w: ['Aimant', 'Champ magnétique', 'Pôle nord', 'Pôle sud', 'Induction', 'Boussole']
  },
  {
    n: "Générateurs d'électricité",
    f: 'elt',
    d: "Ce qui fournit l'énergie électrique à un circuit.",
    w: ['Pile', 'Accumulateur', 'Alternateur', 'Dynamo', 'Groupe électrogène']
  },

  // ---------- Maths-sciences ----------
  {
    n: 'Unités de longueur',
    f: 'sci',
    d: 'Du plus petit au plus grand : mm, cm, dm, m, km.',
    w: ['Millimètre', 'Centimètre', 'Décimètre', 'Mètre', 'Kilomètre']
  },
  {
    n: 'Figures géométriques',
    f: 'sci',
    d: 'Les formes pour calculer des surfaces.',
    w: ['Carré', 'Rectangle', 'Cercle', 'Losange', 'Trapèze']
  },
  {
    n: 'Opérations',
    f: 'sci',
    d: 'Les opérations de base du calcul.',
    w: ['Addition', 'Soustraction', 'Multiplication', 'Division', 'Racine carrée']
  },
  {
    n: 'Grandeurs physiques',
    f: 'sci',
    d: 'Des grandeurs qui ne sont pas électriques.',
    w: ['Masse', 'Volume', 'Température', 'Pression', 'Vitesse']
  },
  {
    n: 'Unités physiques',
    f: 'sci',
    d: 'kg (masse), L (volume), °C (température), Pa (pression), N (force).',
    w: ['Kilogramme', 'Litre', 'Degré Celsius', 'Pascal', 'Newton']
  },
  {
    n: "Changements d'état",
    f: 'sci',
    d: 'Les passages entre solide, liquide et gaz.',
    w: ['Fusion', 'Solidification', 'Vaporisation', 'Condensation', 'Sublimation']
  },

  // ---------- Culture et métier ----------
  {
    n: 'Anglais technique',
    f: 'gen',
    d: 'wire = fil, plug = fiche, socket = prise, fuse = fusible, earth = terre.',
    w: ['Wire', 'Plug', 'Socket', 'Fuse', 'Earth', 'Lamp']
  },
  {
    n: "Savants de l'électricité",
    f: 'gen',
    d: "Ceux qui ont fait avancer l'électricité (certains ont donné leur nom à une unité).",
    w: ['Edison', 'Tesla', 'Faraday', 'Franklin', 'Maxwell', 'Galvani']
  }
);

// Des mots en plus dans certains thèmes de départ, pour varier les tirages
(() => {
  const add = (name, words) => {
    const t = BUL_THEMES.find(x => x.n === name);
    if (t) t.w.push(...words);
  };
  add('Couleurs des conducteurs', ['Rouge', 'Violet']);
  add('Sections de conducteurs', ['4 mm²', '25 mm²']);
  add('Circuits spécialisés', ['Chaudière', 'Pompe de piscine']);
  add('Indices de protection IP', ['IP55', 'IP68']);
  add("Titres d'habilitation", ['B1', 'B2V', 'BE Mesurage', 'BP']);
  add('Protections collectives', ['Écran de protection', 'Cadenas de consignation']);
  add('Sources lumineuses', ['Sodium haute pression', 'Iodures métalliques']);
  add('Énergies renouvelables', ['Énergie marémotrice']);
  add('Protocoles domotiques et GTB', ['LonWorks', 'EnOcean']);
  add('Organismes', ['Promotelec', 'Qualifelec']);
  add('Défauts électriques', ['Échauffement', 'Neutre coupé']);
  add('Préfixes', ['Nano']);
  add("Grandeurs de l'éclairage", ['Efficacité lumineuse']);
})();
