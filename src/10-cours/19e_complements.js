/**
 * Compléments de contenu
 *
 * Exercices et vocabulaire ajoutés après coup. Marqués _new / _g0 pour ne pas changer l'ordre de l'Ascension.
 */

// Les ajouts sont marqués _new / _g0 pour que l'ordre de l'Ascension ne change pas.
const ADD = {
  reseau: {
    ex: [
      q(
        'En France, quelle est la tension la plus élevée du réseau de grand transport (RTE) ?',
        ['400 kV', '20 kV', '63 kV', '230 V'],
        'Le grand transport fonctionne en 400 kV (et 225 kV) ; le 63 et le 90 kV servent à la répartition régionale.'
      ),
      q(
        "Pourquoi transporte-t-on l'électricité en très haute tension ?",
        [
          'Pour réduire le courant, donc les pertes par effet Joule',
          'Pour augmenter le courant dans les lignes',
          'Parce que les pylônes sont plus petits',
          'Pour que les compteurs tournent moins vite'
        ],
        'À puissance égale, P = U × I : si U monte, I baisse, et les pertes R × I² chutent fortement.'
      ),
      vf(
        'Le poste de transformation de quartier abaisse la tension de 20 kV à 230/400 V.',
        true,
        'Le poste HTA/BT transforme le 20 kV de distribution en basse tension 230 V (phase-neutre) / 400 V (entre phases).'
      ),
      vf(
        'En France, la fréquence du réseau électrique est de 60 Hz.',
        false,
        "Elle est de 50 Hz en France et dans toute l'Europe ; 60 Hz aux États-Unis."
      ),
      q(
        'Quelle entreprise gère la plus grande partie du réseau de distribution en France ?',
        ['Enedis', 'RTE', 'Le Consuel', "L'ADEME"],
        'Enedis gère environ 95 % du réseau de distribution ; RTE gère le réseau de transport haute et très haute tension.'
      ),
      tr(
        "En courant alternatif, le domaine BT va jusqu'à [1000] V ; de 1 000 V à 50 000 V, c'est le domaine [HTA].",
        [],
        "Domaines de tension : BT jusqu'à 1 000 V en alternatif, HTA de 1 kV à 50 kV, HTB au-delà de 50 kV."
      ),
      q(
        "Quel mode de production fournit la plus grande part de l'électricité en France ?",
        ['Le nucléaire', "L'éolien", 'Le charbon', 'Le solaire'],
        "Le nucléaire produit environ les deux tiers de l'électricité française, devant l'hydraulique et l'éolien."
      )
    ]
  },
  schemas: {
    gloss: [
      ['Repère', "Code lettre + numéro d'un appareil sur le schéma (KM1, Q2, S3…)."],
      ['Folio', "Page numérotée d'un dossier de schémas."],
      ['Bornier', "Rangée de bornes qui raccorde l'armoire aux câbles extérieurs (repère X)."]
    ],
    ex: [
      q(
        'Sur un schéma développé, le repère KM1 désigne :',
        ['Un contacteur', 'Un disjoncteur', 'Un moteur', 'Un bouton-poussoir'],
        'K = relais ou contacteur (KM = contacteur moteur) ; Q = appareil de coupure de puissance, M = moteur, S = bouton ou interrupteur.'
      ),
      q(
        'Sur un schéma, la lettre repère Q désigne :',
        [
          'Un appareil de coupure de puissance (disjoncteur, sectionneur)',
          'Une lampe',
          'Un moteur',
          'Un bouton-poussoir'
        ],
        'Q repère les appareils qui coupent la puissance : disjoncteur, sectionneur, interrupteur-sectionneur.'
      ),
      vf(
        'Un schéma unifilaire représente chaque conducteur par un trait séparé.',
        false,
        "C'est le schéma multifilaire. L'unifilaire dessine plusieurs conducteurs avec un seul trait, barré d'autant de petits traits qu'il y a de fils."
      ),
      q(
        'Sur un schéma unifilaire, un trait barré de 3 petits traits obliques signifie :',
        ['3 conducteurs', '3 circuits', 'Une section de 3 mm²', 'Un courant de 3 A'],
        'Chaque petit trait oblique compte un conducteur.'
      ),
      q(
        'À quoi sert surtout le schéma architectural ?',
        [
          'À situer les appareils sur le plan des pièces',
          'À comprendre le fonctionnement électrique',
          'À calculer les sections',
          'À régler les protections'
        ],
        'Le plan architectural place prises, points lumineux et commandes dans le logement ; le schéma développé explique le fonctionnement.'
      ),
      vf(
        'Sur un schéma, les contacts sont dessinés en position repos, appareils non alimentés.',
        true,
        "C'est la convention : bobines hors tension, boutons non appuyés."
      ),
      q(
        'Sur un contacteur, le contact auxiliaire repéré 13-14 est :',
        [
          'Un contact à fermeture (NO)',
          'Un contact à ouverture (NC)',
          'Un contact de puissance',
          'La bobine'
        ],
        'Le chiffre des unités 3-4 indique une fermeture (NO) ; 1-2 une ouverture (NC). La bobine est repérée A1-A2.'
      ),
      q(
        "Comment sont repérées les bornes de la bobine d'un contacteur ?",
        ['A1 et A2', 'L1 et T1', '13 et 14', '95 et 96'],
        'A1-A2 = bobine ; 1/L1 à 6/T3 = pôles de puissance ; 95-96 = contact à ouverture du relais thermique.'
      )
    ]
  },
  comm: {
    ex: [
      q(
        "Quel câble utilise-t-on entre le coffret de communication et les prises RJ45 d'un logement neuf ?",
        [
          'Un câble à 4 paires torsadées blindé, catégorie 6 ou plus',
          'Un câble coaxial 75 Ω',
          'Un câble H07V-U',
          'Un fil pilote'
        ],
        'La NF C 15-100 impose un câble à paires torsadées de catégorie 6 minimum, qui transporte aussi la télévision en grade 2TV.'
      ),
      vf('Un connecteur RJ45 possède 8 contacts.', true, '4 paires torsadées = 8 fils, donc 8 contacts.'),
      q(
        'Où installe-t-on le coffret de communication ?',
        [
          'Dans la gaine technique logement (GTL), près du tableau',
          'Dans la salle de bains',
          'Dans les combles',
          "À l'extérieur du logement"
        ],
        "Il fait partie de l'ETEL, avec le tableau électrique."
      ),
      q(
        "Quelle est la longueur maximale d'un lien Ethernet en cuivre, cordons compris ?",
        ['100 m', '10 m', '500 m', '1 km'],
        "Au-delà de 100 m, le signal s'affaiblit trop : on passe à la fibre ou on ajoute un switch."
      ),
      vf(
        "On peut tirer un câble RJ45 dans le même conduit qu'un câble d'énergie 230 V.",
        false,
        'Courants faibles et courants forts passent dans des conduits séparés pour éviter les perturbations.'
      ),
      q(
        'En câblage T568B, quel fil va sur la broche 1 ?',
        ['Blanc-orange', 'Blanc-vert', 'Bleu', 'Marron'],
        'T568B : 1 blanc-orange, 2 orange, 3 blanc-vert, 4 bleu, 5 blanc-bleu, 6 vert, 7 blanc-marron, 8 marron.'
      ),
      q(
        'À quoi sert un testeur de câble réseau ?',
        [
          "À vérifier la continuité et l'ordre des 8 fils",
          'À mesurer la tension du secteur',
          'À tester un différentiel',
          'À mesurer la terre'
        ],
        'Il signale un fil coupé, inversé ou en court-circuit entre les deux extrémités.'
      ),
      q(
        'Quel câble raccorde une antenne TV râteau ?',
        ['Un câble coaxial 75 Ω', 'Un câble RJ45 sans adaptateur', 'Un câble H07RN-F', 'Un fil pilote'],
        "Le signal TV de l'antenne arrive sur câble coaxial ; il est ensuite redistribué par le coffret de communication."
      )
    ],
    gloss: [['T568B', "Ordre de câblage des 8 fils d'une prise RJ45."]]
  },
  maintenance: {
    ex: [
      q(
        'La maintenance préventive systématique se fait :',
        [
          'À intervalles fixes, selon un calendrier ou un compteur',
          'Seulement après une panne',
          "Selon l'état mesuré de l'équipement",
          'Jamais sur une installation électrique'
        ],
        "Systématique = échéancier fixe ; conditionnelle = selon l'état mesuré ; corrective = après une défaillance."
      ),
      q(
        "Contrôler les borniers d'un tableau à la caméra thermique, puis intervenir s'il y a un point chaud, c'est de la maintenance :",
        ['Préventive conditionnelle', 'Corrective', 'Palliative', 'Curative'],
        "On déclenche l'intervention d'après l'état mesuré (point chaud), avant la panne."
      ),
      vf(
        'Un dépannage provisoire en attendant la vraie réparation est une maintenance palliative.',
        true,
        'Palliative = provisoire ; curative = réparation définitive. Les deux sont des maintenances correctives.'
      ),
      q(
        "À quelle fréquence conseille-t-on d'appuyer sur le bouton test « T » d'un interrupteur différentiel ?",
        ['Tous les mois', 'Tous les 10 ans', "Jamais, ça l'abîme", "Seulement à l'installation"],
        'Les fabricants conseillent un essai mensuel : il vérifie que le mécanisme déclenche bien.'
      ),
      q(
        'Quel document garde la trace des interventions faites sur un équipement ?',
        ['Le carnet ou historique de maintenance', 'Le schéma unifilaire', 'Le devis', 'Le bon de livraison'],
        "Il permet de suivre les pannes, les pièces changées et les dates, et d'anticiper les prochaines."
      ),
      q(
        'Avant de remplacer un disjoncteur défectueux, que vérifie-t-on ?',
        [
          'Que le nouveau a le même calibre, la même courbe et un pouvoir de coupure suffisant',
          "Qu'il est de la même couleur",
          'Seulement son prix',
          "Rien : on remplace par n'importe quel modèle"
        ],
        "On remplace à l'identique ou par un équivalent compatible avec le circuit et l'installation."
      ),
      ord(
        "Remets dans l'ordre une intervention de maintenance corrective :",
        [
          'Recueillir les informations auprès du client',
          'Observer et mesurer pour localiser le défaut',
          'Consigner la partie concernée',
          "Réparer ou remplacer l'élément défectueux",
          'Déconsigner, faire les essais et remettre en service',
          "Rédiger le compte rendu d'intervention"
        ],
        "On s'informe, on localise, on sécurise, on répare, on vérifie, puis on laisse une trace écrite."
      )
    ],
    gloss: [
      [
        'Maintenance corrective',
        'Intervention après une panne : palliative (provisoire) ou curative (définitive).'
      ],
      [
        'Maintenance préventive',
        "Intervention avant la panne : systématique (échéancier) ou conditionnelle (selon l'état)."
      ],
      ['Thermographie', 'Recherche de points chauds avec une caméra infrarouge.'],
      ['Maintenance palliative', 'Dépannage provisoire en attendant la réparation définitive.'],
      ['Maintenance curative', 'Réparation définitive après une panne.'],
      [
        'Consignation',
        "Mise en sécurité d'un ouvrage : séparer, condamner, identifier, VAT, mise à la terre."
      ]
    ]
  },
  energie: {
    ex: [
      q(
        "Que signifie la classe A sur l'étiquette énergie d'un appareil ?",
        [
          "Qu'il fait partie des plus économes de sa catégorie",
          "Qu'il est le plus puissant",
          "Qu'il fonctionne en 230 V",
          "Qu'il est de classe II"
        ],
        "L'échelle va de A (le plus économe) à G (le plus gourmand)."
      ),
      num(
        'Un radiateur de 1 500 W fonctionne 6 h par jour pendant 30 jours. Quelle énergie consomme-t-il ?',
        270,
        'kWh',
        null,
        'E = P × t = 1,5 kW × 6 h × 30 jours = 270 kWh.'
      ),
      num('Le kWh coûte 0,25 €. Combien coûtent 270 kWh ?', 67.5, '€', null, 'Coût = 270 × 0,25 = 67,50 €.'),
      q(
        'On remplace une lampe halogène de 50 W par une LED de 5 W qui éclaire autant. La consommation est divisée par :',
        ['10', '2', '5', '50'],
        '50 W ÷ 5 W = 10 : la LED consomme 10 fois moins pour la même lumière.'
      ),
      vf(
        "Un détecteur de présence dans un couloir permet d'économiser de l'énergie.",
        true,
        "La lumière ne s'allume que lorsque quelqu'un passe, puis s'éteint toute seule."
      ),
      q(
        "À quoi sert surtout l'option tarifaire Heures pleines / Heures creuses ?",
        [
          'À faire chauffer le chauffe-eau la nuit à prix réduit',
          'À augmenter la puissance souscrite',
          "À supprimer l'abonnement",
          'À brancher plus de prises'
        ],
        'Le contacteur jour/nuit met le chauffe-eau en route pendant les heures creuses, moins chères.'
      ),
      q(
        'Que signifie le sigle CEE ?',
        [
          "Certificats d'économies d'énergie",
          "Contrôle électrique d'équipement",
          'Courant électrique efficace',
          "Centre d'essais électriques"
        ],
        "Ce dispositif oblige les fournisseurs d'énergie à financer des travaux d'économie d'énergie chez les particuliers et les entreprises."
      ),
      vf(
        "La RE2020 s'applique aux bâtiments neufs.",
        true,
        'Elle a remplacé la RT2012 pour les constructions neuves.'
      ),
      q(
        'Où une pompe à chaleur air/eau prend-elle ses calories ?',
        ["Dans l'air extérieur", 'Dans le sol', "Dans une nappe d'eau", 'Dans le gaz'],
        "Air/eau : elle capte la chaleur de l'air extérieur et la transmet à un circuit d'eau (radiateurs, plancher chauffant)."
      ),
      q(
        "Quel équipement permet d'afficher en temps réel la consommation d'un logement ?",
        [
          'Le compteur Linky, ou un afficheur branché sur sa sortie téléinformation',
          'Le disjoncteur différentiel',
          'Le parafoudre',
          'Le télérupteur'
        ],
        'La téléinformation client (TIC) du Linky donne la puissance instantanée et les index.'
      ),
      vf(
        'Un appareil en veille ne consomme rien.',
        false,
        'La veille consomme quelques watts en permanence, soit des dizaines de kWh par an pour un foyer.'
      ),
      q(
        "Que fait-on d'un tube fluorescent usagé ?",
        [
          'On le dépose dans un point de collecte agréé',
          'On le jette à la poubelle ménagère',
          'On le met avec le verre',
          'On le jette avec les gravats'
        ],
        'Il contient du mercure : il suit la filière de recyclage des lampes (DEEE).'
      ),
      tr(
        "Une VMC [hygroréglable] adapte son débit d'air à l'humidité de la pièce.",
        [],
        "Hygroréglable (hygro A ou B) : les bouches s'ouvrent plus quand l'air est humide (douche, cuisine)."
      )
    ],
    gloss: [
      ['CEE', "Certificats d'économies d'énergie."],
      ['Heures creuses', 'Plages horaires à tarif réduit, souvent la nuit.']
    ]
  },
  pse: {
    ex: [
      q(
        "Quel est le numéro d'appel d'urgence valable dans toute l'Union européenne ?",
        ['112', '15', '18', '17'],
        "Le 112 marche partout dans l'UE ; en France, 15 = SAMU, 18 = pompiers, 17 = police."
      ),
      q(
        "Une victime électrisée est encore en contact avec le conducteur. Que fait-on d'abord ?",
        [
          'On coupe le courant, ou on le fait couper, sans la toucher',
          'On la tire par le bras',
          "On lui jette de l'eau",
          "On appelle les secours sans rien faire d'autre"
        ],
        "Protéger d'abord : supprimer le danger électrique, sinon le sauveteur devient une deuxième victime."
      ),
      q(
        'Une victime est inconsciente et ne respire pas. Que fait-on ?',
        [
          'On alerte, on masse (RCP) et on utilise un défibrillateur',
          'On la met en PLS',
          'On lui donne à boire',
          "On attend qu'elle se réveille"
        ],
        'Inconscience + absence de respiration = arrêt cardiaque : alerte, massage cardiaque et DAE au plus vite.'
      ),
      vf(
        'Une victime inconsciente qui respire se place en position latérale de sécurité (PLS).',
        true,
        'La PLS garde les voies aériennes libres en attendant les secours.'
      ),
      q(
        'Quelle est la bonne posture pour soulever une charge ?',
        [
          'Dos droit, jambes fléchies, charge près du corps',
          'Dos rond, jambes tendues',
          'Bras tendus devant soi',
          'En tournant le buste'
        ],
        "Les jambes font l'effort ; on évite de se pencher et de se tordre."
      ),
      q(
        'Que veut dire TMS ?',
        [
          'Trouble musculo-squelettique',
          'Test de mise sous tension',
          'Tableau modulaire standard',
          'Tension maximale de sécurité'
        ],
        'Les TMS (dos, épaules, poignets) sont des maladies professionnelles liées aux gestes répétés et aux mauvaises postures.'
      ),
      q(
        "Qui rédige le document unique d'évaluation des risques (DUER) ?",
        ["L'employeur", "L'apprenti", 'Le client', 'Le médecin traitant'],
        "C'est une obligation de l'employeur ; il recense les risques de chaque poste et les mesures de prévention."
      ),
      vf(
        'À partir de 85 dB(A), le port de protections auditives est obligatoire.',
        true,
        "Dès 80 dB(A), l'employeur doit en fournir ; à partir de 85 dB(A), les porter est obligatoire."
      ),
      q(
        "Comment se déroule un contrat d'apprentissage ?",
        [
          "En alternance entre le centre de formation et l'entreprise",
          'Uniquement en classe',
          'Uniquement en entreprise',
          'En intérim'
        ],
        "L'apprenti est salarié et partage son temps entre le CFA et l'entreprise."
      )
    ]
  },
  maths: {
    ex: [
      num(
        'Une pièce mesure 4,2 m sur 3,5 m. Quelle est sa surface ?',
        14.7,
        'm²',
        null,
        'S = longueur × largeur = 4,2 × 3,5 = 14,7 m².'
      ),
      num(
        'On fait une saignée verticale de 2,40 m et 3 saignées horizontales de 1,50 m. Quelle longueur de saignées au total ?',
        6.9,
        'm',
        null,
        '2,40 + 3 × 1,50 = 2,40 + 4,50 = 6,90 m.'
      ),
      num('Un câble coûte 1,20 € le mètre. Combien coûtent 35 m ?', 42, '€', null, '35 × 1,20 = 42 €.'),
      num(
        'Un article coûte 80 € HT. Quel est son prix TTC avec une TVA à 20 % ?',
        96,
        '€',
        null,
        'TTC = HT × 1,20 = 80 × 1,20 = 96 €.'
      ),
      num(
        'Un prix TTC est de 132 € avec une TVA à 10 %. Quel est le prix HT ?',
        120,
        '€',
        null,
        'HT = TTC ÷ 1,10 = 132 ÷ 1,10 = 120 €.'
      ),
      num('Convertis 2 500 W en kilowatts.', 2.5, 'kW', null, '1 kW = 1 000 W, donc 2 500 W = 2,5 kW.'),
      num('Convertis 45 minutes en heures.', 0.75, 'h', null, '45 ÷ 60 = 0,75 h.'),
      num(
        'On fait une remise de 15 % sur 200 €. Quel est le prix après remise ?',
        170,
        '€',
        null,
        '200 × (1 − 0,15) = 200 × 0,85 = 170 €.'
      ),
      num(
        "Quelle est l'aire d'un disque de 1 mm de rayon (au centième) ?",
        3.14,
        'mm²',
        0.01,
        'Aire = π × r² = 3,14 × 1² ≈ 3,14 mm².'
      ),
      num(
        'Un touret contient 100 m de câble. On en utilise 27 m puis 38 m. Combien en reste-t-il ?',
        35,
        'm',
        null,
        '100 − 27 − 38 = 35 m.'
      ),
      q(
        'Résous 3x + 5 = 20. Que vaut x ?',
        ['5', '15', '25/3', '3'],
        '3x = 20 − 5 = 15, donc x = 15 ÷ 3 = 5.'
      ),
      q(
        'Dans la formule U = R × I, comment calcule-t-on R ?',
        ['R = U ÷ I', 'R = U × I', 'R = I ÷ U', 'R = U − I'],
        'On divise les deux côtés par I : R = U ÷ I.'
      ),
      num(
        "Sur un plan à l'échelle 1/50, un mur mesure 6 cm. Quelle est sa longueur réelle ?",
        3,
        'm',
        null,
        '6 cm × 50 = 300 cm = 3 m.'
      ),
      q(
        "Le théorème de Pythagore s'applique à :",
        ['Un triangle rectangle', "N'importe quel triangle", 'Un cercle', 'Un carré seulement'],
        'Dans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.'
      ),
      num(
        'Une échelle de 5 m est posée contre un mur, son pied à 3 m du mur. À quelle hauteur touche-t-elle le mur ?',
        4,
        'm',
        null,
        'Pythagore : √(5² − 3²) = √(25 − 9) = √16 = 4 m.'
      )
    ],
    gloss: [
      ['Hypoténuse', "Plus grand côté d'un triangle rectangle, face à l'angle droit."],
      ['Échelle', 'Rapport entre une longueur sur le plan et la longueur réelle.'],
      ['TVA', 'Taxe sur la valeur ajoutée : TTC = HT × (1 + taux).']
    ]
  },
  general: {
    ex: [
      q(
        "Que doit contenir un compte rendu d'intervention ?",
        [
          'Des faits précis : date, constat, travaux faits, mesures, suite à donner',
          'Son avis personnel sur le client',
          'Un texte le plus long possible',
          'Uniquement le prix'
        ],
        'Un compte rendu est factuel, clair et daté : un collègue doit pouvoir reprendre le chantier en le lisant.'
      ),
      q(
        'Que signifie « circuit breaker » en anglais ?',
        ['Disjoncteur', 'Interrupteur', 'Prise de courant', 'Câble'],
        'Breaker = qui coupe. Switch = interrupteur ; socket = prise.'
      ),
      q(
        'En anglais, « earth » (ou « ground ») désigne :',
        ['La terre de protection', 'Le neutre', 'La phase', 'Le fusible'],
        'Live = phase, neutral = neutre, earth = terre.'
      ),
      q(
        'Comment traduit-on « wire » ?',
        ['Fil électrique', 'Mur', 'Tableau', 'Lampe'],
        'Wire = fil ; wiring = câblage.'
      ),
      vf(
        "On vouvoie un client qu'on ne connaît pas.",
        true,
        "Le vouvoiement est la règle de politesse ; il donne aussi une bonne image de l'entreprise."
      ),
      q(
        "En quelle année a été adoptée la Déclaration des droits de l'homme et du citoyen ?",
        ['1789', '1848', '1905', '1958'],
        'Elle a été adoptée le 26 août 1789, au début de la Révolution française.'
      ),
      q(
        'En quelle année a été fondée la Ve République ?',
        ['1958', '1789', '1945', '1981'],
        'Sa Constitution date du 4 octobre 1958.'
      ),
      q(
        "Quelle invention de la fin du XIXe siècle a permis d'éclairer les villes à l'électricité ?",
        ['La lampe à incandescence', 'Le transistor', 'Le laser', 'La LED'],
        'La lampe à incandescence, mise au point par Swan et Edison vers 1879-1880.'
      ),
      q(
        'Où place-t-on la formule « Veuillez agréer, Madame, Monsieur, … » dans une lettre ?',
        ['À la fin, avant la signature', "Dans l'objet", 'Au tout début', 'Nulle part'],
        "C'est la formule de politesse finale, juste avant la signature."
      )
    ],
    gloss: [
      ['Compte rendu', 'Texte factuel qui relate une intervention.'],
      ['Wire', 'Fil électrique, en anglais (wiring = câblage).'],
      ['Earth', 'Terre de protection, en anglais (ground aux États-Unis).']
    ]
  },
  puissance: {
    ex: [
      num(
        'Un four de 3 600 W est alimenté en 230 V. Quel courant absorbe-t-il (au dixième) ?',
        15.7,
        'A',
        0.02,
        'I = P ÷ U = 3 600 ÷ 230 ≈ 15,7 A.'
      ),
      num(
        'Un moteur absorbe 2 000 W et fournit 1 700 W. Quel est son rendement ?',
        85,
        '%',
        null,
        'η = Pu ÷ Pa = 1 700 ÷ 2 000 = 0,85, soit 85 %.'
      ),
      q(
        'Le wattheure (Wh) mesure :',
        ['Une énergie', 'Une puissance', 'Une tension', 'Un courant'],
        "Énergie = puissance × temps : 1 Wh, c'est 1 W pendant 1 heure."
      ),
      vf(
        'Deux radiateurs de 1 000 W qui fonctionnent pendant 1 heure consomment 2 kWh.',
        true,
        'E = 2 × 1 kW × 1 h = 2 kWh.'
      ),
      num(
        'Une résistance de 46 Ω est alimentée en 230 V. Quelle puissance dissipe-t-elle ?',
        1150,
        'W',
        null,
        'P = U² ÷ R = 230² ÷ 46 = 52 900 ÷ 46 = 1 150 W.'
      )
    ],
    gloss: [
      ['Wattheure (Wh)', "Énergie d'un appareil de 1 W qui fonctionne 1 heure."],
      ['kWh', "Kilowattheure : énergie d'un appareil de 1 kW qui fonctionne 1 heure."],
      ['Puissance souscrite', "Puissance maximale de l'abonnement, en kVA."]
    ]
  },
  alternatif: {
    ex: [
      num(
        "Quelle est la période d'une tension de fréquence 50 Hz ?",
        20,
        'ms',
        null,
        'T = 1 ÷ f = 1 ÷ 50 = 0,02 s = 20 ms.'
      ),
      num(
        "Une tension a une valeur efficace de 230 V. Quelle est sa valeur maximale (à l'unité) ?",
        325,
        'V',
        0.01,
        'Umax = Ueff × √2 = 230 × 1,414 ≈ 325 V.'
      ),
      vf(
        'En triphasé 230/400 V, la tension entre deux phases est de 400 V.',
        true,
        'U = V × √3 = 230 × 1,73 ≈ 400 V.'
      ),
      q(
        "Que vaut le facteur de puissance (cos φ) d'un radiateur électrique à résistance ?",
        ['1', '0,5', '0', '0,8'],
        'Une charge purement résistive met le courant en phase avec la tension : cos φ = 1.'
      )
    ],
    gloss: [['Période', "Durée d'une oscillation complète : 20 ms en 50 Hz."]]
  },
  irve: {
    ex: [
      q(
        'Quel mode de recharge utilise une borne dédiée qui dialogue avec le véhicule ?',
        ['Le mode 3', 'Le mode 1', 'Le mode 2', 'Le mode 0'],
        'Mode 3 : borne ou wallbox sur circuit dédié, avec fil pilote. Mode 2 : câble avec boîtier de contrôle sur une prise.'
      ),
      num(
        'Une batterie de 50 kWh se recharge sur une borne de 7,4 kW. Combien de temps faut-il pour la remplir de 0 à 100 %, sans compter les pertes (au dixième) ?',
        6.8,
        'h',
        0.03,
        't = E ÷ P = 50 ÷ 7,4 ≈ 6,8 h. En réalité un peu plus, à cause des pertes et du ralentissement en fin de charge.'
      ),
      vf(
        'Une qualification IRVE est exigée pour installer une borne de plus de 3,7 kW.',
        true,
        "Au-delà de 3,7 kW, l'installateur doit être qualifié IRVE (décret de 2017)."
      )
    ]
  },
  gtb: {
    ex: [
      q(
        'Sur quel support fonctionne le plus souvent une installation KNX ?',
        ['Une paire torsadée (bus TP)', 'Un câble coaxial', 'Uniquement la fibre optique', 'Le réseau 400 V'],
        'KNX TP : bus 2 fils en très basse tension (environ 30 V continu). Il existe aussi en radio et sur IP.'
      ),
      vf(
        'Le protocole DALI permet de commander chaque luminaire individuellement.',
        true,
        "Chaque driver DALI a sa propre adresse, jusqu'à 64 par ligne."
      )
    ]
  },
  moteurs: {
    ex: [
      q(
        "Comment inverse-t-on le sens de rotation d'un moteur asynchrone triphasé ?",
        [
          'En permutant deux phases',
          'En permutant les trois phases',
          'En inversant le neutre et la terre',
          'En changeant la fréquence'
        ],
        'Permuter deux phases inverse le sens du champ tournant, donc du moteur.'
      ),
      num(
        'Un moteur à 4 pôles (2 paires de pôles) est alimenté en 50 Hz. Quelle est sa vitesse de synchronisme ?',
        1500,
        'tr/min',
        null,
        'n = 60 × f ÷ p = 60 × 50 ÷ 2 = 1 500 tr/min (le rotor tourne un peu moins vite : glissement).'
      )
    ]
  },
  mesures: {
    gloss: [
      ['Pince ampèremétrique', 'Mesure le courant sans couper le circuit, en enserrant un seul conducteur.'],
      ['VAT', "Vérificateur d'absence de tension, testé avant et après usage."],
      ['Mégohmmètre', "Mesure la résistance d'isolement sous 500 V continu."],
      ['Calibre', "Plage de mesure choisie sur l'appareil."],
      ['Telluromètre', 'Mesure la résistance de la prise de terre.'],
      ['Ohmmètre', 'Mesure une résistance, toujours hors tension.'],
      ['Wattmètre', 'Mesure la puissance active consommée.'],
      [
        "Contrôleur d'installation",
        'Appareil multifonction : isolement, terre, boucle, test des différentiels.'
      ],
      ['Analyseur de réseau', 'Enregistre tension, courant, puissances et harmoniques sur une période.']
    ]
  },
  logement: {
    gloss: [
      ['DCL', 'Dispositif de connexion pour luminaire : boîte et fiche au plafond ou au mur.'],
      ["Point d'utilisation", 'Prise ou point lumineux compté sur un circuit.'],
      ['Consuel', "Organisme qui vise l'attestation de conformité avant la mise en service."]
    ]
  },
  pieces: {
    gloss: [
      [
        'Liaison équipotentielle locale',
        "Relie à la terre les masses et éléments conducteurs de la salle d'eau."
      ],
      ['IPX4', "Protégé contre les projections d'eau venant de toutes les directions."],
      ['Plan de travail', 'En cuisine, au moins 4 des 6 prises sont au-dessus du plan de travail.']
    ]
  },
  depannage: {
    gloss: [
      ['Défaut franc', 'Court-circuit ou coupure nette, facile à localiser.'],
      ['Défaut fugitif', 'Défaut qui apparaît et disparaît (humidité, vibration, échauffement).'],
      ['Méthode par moitiés', 'Couper le circuit en deux pour localiser le défaut par élimination.']
    ]
  },
  cables: { gloss: [['Âme', "Partie conductrice d'un câble, en cuivre ou en aluminium."]] }
};
for (const id in ADD) {
  const m = MODS.find(x => x.id === id);
  if (!m) continue;
  const A = ADD[id];
  if (A.ex)
    for (const e of A.ex) {
      e._new = true;
      m.ex.push(e);
    }
  if (A.gloss) {
    m.gloss = m.gloss || [];
    if (m._g0 == null) m._g0 = m.gloss.length;
    const have = new Set(m.gloss.map(g => nrmT(g[0])));
    for (const g of A.gloss) if (!have.has(nrmT(g[0]))) m.gloss.push(g);
  }
}
function nrmT(s) {
  return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}
