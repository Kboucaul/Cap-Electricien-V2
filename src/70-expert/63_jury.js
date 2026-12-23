/**
 * Questions du jury
 *
 * Questions que l'examinateur, le client ou un recruteur peut poser, avec une réponse modèle courte (à dire à voix haute)
 * et les points attendus. JQ : [thème, épreuve, question, réponse modèle, [points attendus]].
 * Suivi dans S.xp2.jury : { indice stable « t-n » : 0 à 1 }.
 */

const JTH = {
  dem: ['Ma démarche et mon installation', 'plug', '#1565c0'],
  sec: ['Sécurité et habilitation', 'lock', '#d32f2f'],
  nor: ['Normes et logement', 'house', '#00695c'],
  pro: ['Protections et terre', 'shield', '#2e7d32'],
  mes: ['Mesures et mise en service', 'probe', '#00838f'],
  mot: ['Moteurs et commande', 'motor', '#4527a0'],
  dep: ['Dépannage et maintenance', 'wrench', '#e65100'],
  cli: ['Parler au client', 'phone', '#6a1b9a'],
  env: ['Environnement et énergie', 'sun', '#f9a825'],
  moi: ['Moi et le métier', 'user', '#37474f']
};
const JQ = [
  // ---- démarche
  [
    'dem',
    'EP1',
    'Expliquez-moi le fonctionnement de ce que vous venez de câbler.',
    'Je pars de l’alimentation : la phase sort du disjoncteur, passe par la commande, alimente le récepteur, et le courant revient par le neutre. La terre relie les masses. Quand j’actionne la commande, voici ce qui se passe…',
    [
      'Partir du disjoncteur et suivre le courant',
      'Nommer chaque appareil et son rôle',
      'Dire ce qui se passe quand on agit sur la commande',
      'Parler de la terre et de la protection'
    ]
  ],
  [
    'dem',
    'EP1',
    'Par quoi avez-vous commencé, et pourquoi ?',
    'J’ai lu tout le dossier, repéré les risques, vérifié mon matériel avec la liste, puis tracé l’implantation. Poser avant de lire, c’est risquer de tout refaire.',
    ['Lecture complète du dossier', 'Risques et EPI', 'Contrôle du matériel', 'Traçage avant la pose']
  ],
  [
    'dem',
    'EP1',
    'Comment avez-vous choisi la section de ce câble ?',
    'Selon le courant du circuit et son disjoncteur, puis la longueur pour la chute de tension. Ici, ce circuit de prises est en 2,5 mm² sous 20 A.',
    ['Courant ou nature du circuit', 'Calibre de la protection', 'Chute de tension selon la longueur']
  ],
  [
    'dem',
    'EP1',
    'Quelle est la différence entre un va-et-vient et un télérupteur ?',
    'Le va-et-vient commande depuis deux endroits avec deux interrupteurs reliés par des navettes. Le télérupteur commande depuis autant de poussoirs que l’on veut : chaque impulsion sur sa bobine change l’état du contact.',
    [
      'Deux points contre plusieurs',
      'Navettes contre poussoirs en parallèle',
      'Rôle de la bobine à impulsion'
    ]
  ],
  [
    'dem',
    'EP1',
    'Pourquoi l’interrupteur coupe-t-il la phase et pas le neutre ?',
    'Pour que la douille soit hors tension quand la lampe est éteinte. Si on coupait le neutre, elle resterait à 230 V et celui qui change l’ampoule pourrait s’électriser.',
    ['Récepteur hors tension à l’arrêt', 'Danger en changeant l’ampoule']
  ],
  [
    'dem',
    'EP1',
    'Comment avez-vous vérifié votre travail avant d’appeler ?',
    'Contrôle visuel, serrages, couleurs, repérage. Puis, hors tension : continuité des terres et absence de court-circuit entre phase et neutre. Ensuite seulement je demande la mise sous tension.',
    [
      'Contrôle visuel',
      'Serrage et repérage',
      'Continuité de la terre hors tension',
      'Accord du jury avant la mise sous tension'
    ]
  ],
  [
    'dem',
    'EP1',
    'Que faites-vous si vous vous rendez compte d’une erreur ?',
    'Je coupe, je vérifie l’absence de tension, je corrige proprement, puis je refais tous les contrôles concernés. Et je le signale si cela change le plan ou le délai.',
    ['Couper et vérifier', 'Corriger proprement', 'Refaire les contrôles', 'Le signaler']
  ],
  [
    'dem',
    'EP1',
    'À quoi sert un schéma unifilaire ? Et un développé ?',
    'L’unifilaire montre les circuits, les sections et les protections en un seul trait par liaison : il sert à lire un tableau. Le développé montre chaque fil et chaque contact : il sert à comprendre et à câbler.',
    ['Unifilaire : vue d’ensemble', 'Développé : chaque conducteur', 'Un usage pour chacun']
  ],
  [
    'dem',
    'EP1',
    'Pourquoi avoir utilisé des embouts sur ces fils ?',
    'Ce sont des conducteurs souples. L’embout rassemble tous les brins : pas de brin qui dépasse, un meilleur serrage et moins d’échauffement.',
    ['Conducteur souple', 'Aucun brin dehors', 'Serrage fiable']
  ],
  [
    'dem',
    'EP1',
    'Comment organisez-vous votre poste de travail ?',
    'Je balise, je garde les outils à portée, un bac pour chaque type de déchet, et je range au fur et à mesure. Un poste encombré, c’est une chute ou une blessure.',
    ['Zone balisée et dégagée', 'Outils rangés', 'Tri des déchets au fil du travail']
  ],
  // ---- sécurité
  [
    'sec',
    'EP3',
    'Citez-moi les étapes d’une consignation.',
    'Séparation, condamnation avec cadenas et pancarte, identification de l’ouvrage, vérification d’absence de tension, et mise à la terre et en court-circuit si nécessaire.',
    ['Séparation', 'Condamnation', 'Identification', 'VAT', 'MALT-CC quand elle est nécessaire']
  ],
  [
    'sec',
    'EP3',
    'Comment faites-vous une VAT ?',
    'Je mets mes EPI, je teste le VAT sur une source connue, je mesure entre chaque conducteur actif et la terre, puis entre conducteurs, neutre compris, et je reteste aussitôt le VAT.',
    ['EPI', 'Test du VAT avant', 'Toutes les combinaisons, neutre compris', 'Test du VAT après']
  ],
  [
    'sec',
    'EP3',
    'Pourquoi pas un multimètre pour vérifier l’absence de tension ?',
    'Un multimètre peut être sur le mauvais calibre, avoir une pile vide ou un cordon coupé : il afficherait zéro. Le VAT est conçu et normalisé pour cet usage.',
    ['Risque de mauvais calibre ou de pile vide', 'Le VAT est fait pour cela']
  ],
  [
    'sec',
    'Toutes',
    'Qu’est-ce que l’habilitation B1V ?',
    'B pour basse tension, 1 pour exécutant de travaux hors tension, V pour travaux autorisés dans la zone de voisinage renforcé. C’est l’employeur qui la délivre, après une formation.',
    ['B : basse tension', '1 : exécutant', 'V : voisinage', 'Délivrée par l’employeur']
  ],
  [
    'sec',
    'Toutes',
    'Quelle est la différence entre BR et BS ?',
    'Le BS fait des interventions élémentaires hors tension : changer une prise, une lampe. Le BR dépanne, mesure et peut consigner pour lui-même, dans la limite de 63 A en alternatif.',
    ['BS : remplacement simple, hors tension', 'BR : dépannage et mesures', 'Limites d’intensité']
  ],
  [
    'sec',
    'Toutes',
    'Votre collègue est électrisé et reste collé. Que faites-vous ?',
    'Je ne le touche pas. Je coupe le courant, je m’assure qu’il n’y a plus de danger, je regarde s’il répond et respire, je fais alerter le 15 ou le 112, et je masse s’il ne respire pas, avec le défibrillateur.',
    ['Ne pas toucher', 'Couper le courant', 'Alerter 15 ou 112', 'Massage et défibrillateur']
  ],
  [
    'sec',
    'Toutes',
    'Quels sont les risques du métier d’électricien ?',
    'Le risque électrique, mais aussi les chutes de hauteur, les coupures, la poussière, l’amiante dans l’ancien, le bruit et les mauvaises postures.',
    ['Électrisation et brûlure', 'Chute de hauteur', 'Poussières et amiante', 'Gestes et postures']
  ],
  [
    'sec',
    'Toutes',
    'Quels EPI portez-vous et quand ?',
    'Chaussures de sécurité toujours. Lunettes pour percer ou couper, gants anticoupure pour manipuler. Près de pièces sous tension : gants isolants, écran facial, outils isolés 1 000 V.',
    [
      'Chaussures toujours',
      'Lunettes pour percer',
      'Gants isolants et écran près de la tension',
      'Outils isolés'
    ]
  ],
  [
    'sec',
    'Toutes',
    'Pourquoi préférer une protection collective à un EPI ?',
    'Elle protège tout le monde, sans dépendre du comportement de chacun. L’EPI vient en dernier, quand on ne peut pas supprimer le risque.',
    ['Protège tout le monde', 'Ordre des principes de prévention']
  ],
  [
    'sec',
    'Toutes',
    'À partir de quel courant est-ce dangereux pour l’homme ?',
    'Vers 10 mA, les muscles se contractent et on ne peut plus lâcher. Vers 30 mA, il y a un risque de paralysie respiratoire. Au-delà, le cœur peut entrer en fibrillation selon la durée.',
    ['10 mA : non-lâcher', '30 mA : respiration', 'La durée compte aussi']
  ],
  [
    'sec',
    'Toutes',
    'On vous demande de travailler sous tension pour gagner du temps. Que répondez-vous ?',
    'Je refuse : ces travaux demandent une habilitation spéciale et une justification. Je propose de consigner au moment le moins gênant. Face à un danger grave, j’ai un droit de retrait.',
    ['Refus poli et clair', 'Proposer une consignation', 'Droit de retrait']
  ],
  [
    'sec',
    'EP1',
    'Vous devez percer dans un immeuble de 1970. Quelle précaution ?',
    'Je demande le repérage amiante avant travaux. Sans document, je ne perce pas. Je vérifie aussi qu’aucun câble ni tuyau ne passe dans le mur.',
    ['Repérage amiante', 'Ne pas commencer sans', 'Détecter les réseaux dans le mur']
  ],
  // ---- normes
  [
    'nor',
    'EP1',
    'Quelle norme s’applique ici, et que dit-elle en résumé ?',
    'La NF C 15-100, pour les installations électriques à basse tension. Elle fixe les protections, les sections, les équipements minimaux, les volumes de salle de bains, pour protéger les personnes et les biens.',
    ['NF C 15-100', 'Basse tension', 'But : protéger personnes et biens']
  ],
  [
    'nor',
    'EP1',
    'Combien de prises maximum sur un circuit ?',
    'En 2,5 mm² sous 20 A, douze prises. En 1,5 mm² sous 16 A, huit prises. En cuisine, le circuit du plan de travail en compte six au maximum.',
    ['12 en 2,5 mm² sous 20 A', '8 en 1,5 mm² sous 16 A', '6 sur le circuit cuisine']
  ],
  [
    'nor',
    'EP1',
    'Combien de points lumineux sur un circuit d’éclairage ?',
    'Huit au maximum, en 1,5 mm² sous 16 A. Un logement de plus de 35 m² a au moins deux circuits d’éclairage.',
    ['8 points', '1,5 mm² et 16 A', 'Au moins deux circuits au-delà de 35 m²']
  ],
  [
    'nor',
    'EP1',
    'À quelle hauteur placez-vous les prises et les interrupteurs ?',
    'Les prises 16 A à 5 cm du sol au minimum, axe des alvéoles. Les commandes entre 0,90 et 1,30 m. Dans un logement accessible, les prises et commandes restent à 1,30 m au plus.',
    ['5 cm au minimum pour les prises', '0,90 à 1,30 m pour les commandes']
  ],
  [
    'nor',
    'EP1',
    'Expliquez les volumes de la salle de bains.',
    'Volume 0 : dans la baignoire ou le receveur. Volume 1 : au-dessus, jusqu’à 2,25 m. Volume 2 : 60 cm autour. Plus on est près de l’eau, plus c’est restrictif : pas de prise ordinaire dans ces volumes.',
    ['Volume 0, 1 et 2 situés', '60 cm autour pour le volume 2', 'Aucune prise ordinaire dans les volumes']
  ],
  [
    'nor',
    'EP1',
    'Citez des circuits spécialisés.',
    'La plaque de cuisson en 6 mm² sous 32 A, et le four, le lave-linge, le lave-vaisselle, le sèche-linge en 2,5 mm² sous 20 A. Aussi le chauffe-eau et la VMC.',
    ['Plaque : 6 mm², 32 A', 'Gros appareils : 2,5 mm², 20 A', 'Au moins un autre exemple']
  ],
  [
    'nor',
    'EP1',
    'Quelles couleurs de conducteurs utilisez-vous ?',
    'Bleu clair pour le neutre, vert-jaune pour la terre et rien d’autre. Les phases en marron, noir, gris ou rouge ; pour les retours, toute couleur sauf bleu et vert-jaune.',
    ['Bleu : neutre', 'Vert-jaune : terre exclusivement', 'Autres couleurs pour phases et retours']
  ],
  [
    'nor',
    'EP2',
    'Qu’est-ce que le Consuel ?',
    'L’organisme qui vise l’attestation de conformité établie par l’installateur. Sans ce visa, le distributeur ne met pas sous tension une installation neuve.',
    ['Attestation de conformité', 'Établie par l’installateur', 'Obligatoire avant la mise sous tension']
  ],
  [
    'nor',
    'EP1',
    'Que contient un tableau de logement ?',
    'L’appareil général de coupure, des interrupteurs différentiels 30 mA, les disjoncteurs divisionnaires, le bornier de terre, le repérage des circuits, et une réserve d’au moins 20 %.',
    ['Coupure générale', 'Différentiels 30 mA et disjoncteurs', 'Bornier de terre', 'Repérage et réserve']
  ],
  [
    'nor',
    'EP1',
    'Pourquoi séparer les courants forts et les courants faibles ?',
    'Pour éviter qu’un défaut amène du 230 V sur un réseau informatique, et pour limiter les perturbations. Chacun a son conduit ou son compartiment.',
    ['Sécurité', 'Perturbations', 'Conduits ou compartiments séparés']
  ],
  [
    'nor',
    'EP1',
    'À quoi sert une boîte DCL ?',
    'À raccorder un luminaire sans toucher aux conducteurs : le socle reste au plafond, le client branche une fiche. Elle comporte toujours la terre.',
    ['Raccordement par fiche', 'Terre toujours présente', 'Le client change son lustre sans risque']
  ],
  // ---- protections
  [
    'pro',
    'Toutes',
    'À quoi sert un disjoncteur ? Et un différentiel ?',
    'Le disjoncteur protège le câble contre les surcharges et les courts-circuits. Le différentiel compare phase et neutre et coupe s’il y a une fuite à la terre : il protège les personnes.',
    [
      'Disjoncteur : surcharge et court-circuit',
      'Différentiel : fuite à la terre',
      'Matériel contre personnes'
    ]
  ],
  [
    'pro',
    'Toutes',
    'Comment fonctionne un interrupteur différentiel ?',
    'La phase et le neutre traversent un tore. Si le courant qui revient est plus faible que celui qui part, un flux apparaît, un relais déclenche et ouvre les contacts.',
    ['Tore', 'Comparaison aller et retour', 'Relais qui ouvre le circuit']
  ],
  [
    'pro',
    'Toutes',
    'Un différentiel 30 mA me protège-t-il si je touche phase et neutre ?',
    'Non. Le courant qui passe dans le corps revient par le neutre : il n’y a pas de différence. Seule la mise hors tension protège.',
    ['Non', 'Aucune différence mesurée', 'Consigner']
  ],
  [
    'pro',
    'Toutes',
    'Quelle différence entre type AC, type A et type F ?',
    'Le type AC détecte les défauts alternatifs. Le type A détecte aussi les défauts à composante continue : on le met sur la plaque, le lave-linge et la recharge de véhicule. Le type F supporte mieux les appareils à variateur.',
    ['AC : alternatif', 'A : aussi composante continue', 'Plaque et lave-linge en type A']
  ],
  [
    'pro',
    'Toutes',
    'Qu’est-ce qu’une surcharge ? Un court-circuit ?',
    'Surcharge : trop d’appareils sur le circuit, le courant dépasse un peu le calibre et le câble chauffe. Court-circuit : contact direct entre conducteurs, le courant devient énorme en un instant.',
    [
      'Surcharge : un peu trop, longtemps',
      'Court-circuit : contact direct, énorme',
      'Thermique et magnétique'
    ]
  ],
  [
    'pro',
    'Toutes',
    'Pourquoi relier les masses à la terre ?',
    'Pour que le courant de défaut s’écoule par la terre au lieu du corps, et que le différentiel le voie et coupe aussitôt.',
    ['Évacuer le défaut', 'Faire déclencher le différentiel']
  ],
  [
    'pro',
    'EP2',
    'Quelle valeur maximale pour une prise de terre, et d’où vient-elle ?',
    '100 ohms avec un appareil général de 500 mA : c’est 50 volts divisés par 0,5 ampère. 50 volts est la tension limite de sécurité.',
    ['100 Ω', '50 V / 0,5 A']
  ],
  [
    'pro',
    'Toutes',
    'Que signifie C16 sur un disjoncteur ?',
    '16 ampères de calibre, courbe C : le déclenchement magnétique se fait entre 5 et 10 fois le calibre. C’est la courbe courante en logement.',
    ['16 A de calibre', 'Courbe C : 5 à 10 In']
  ],
  [
    'pro',
    'Toutes',
    'Peut-on mettre un disjoncteur 20 A sur du 1,5 mm² ?',
    'Non : en logement, le 1,5 mm² est limité à 16 A. Le câble pourrait chauffer sans que le disjoncteur coupe.',
    ['Non', '16 A au maximum', 'Risque d’échauffement']
  ],
  [
    'pro',
    'Toutes',
    'Qu’est-ce que la sélectivité ?',
    'Quand un défaut arrive, seul l’appareil le plus proche du défaut coupe, et le reste de l’installation continue de fonctionner.',
    ['Seul l’appareil proche coupe', 'Le reste reste alimenté']
  ],
  [
    'pro',
    'Toutes',
    'Que veut dire IP44 ?',
    'Premier 4 : protégé contre les corps solides de plus de 1 mm. Second 4 : protégé contre les projections d’eau de toutes les directions.',
    ['Premier chiffre : solides', 'Second chiffre : eau']
  ],
  [
    'pro',
    'Toutes',
    'Qu’est-ce qu’un appareil de classe II ?',
    'Un appareil à double isolation, reconnaissable aux deux carrés emboîtés. On ne le relie pas à la terre, mais on amène quand même la terre au point d’utilisation.',
    ['Double isolation', 'Symbole des deux carrés', 'Pas de raccordement à la terre']
  ],
  // ---- mesures
  [
    'mes',
    'EP2',
    'Dans quel ordre faites-vous les contrôles avant la mise sous tension ?',
    'Contrôle visuel, continuité des conducteurs de protection, isolement, prise de terre. Tout cela hors tension. Puis je mets sous tension et je contrôle tensions, différentiels et fonctionnement.',
    ['Visuel', 'Continuité', 'Isolement et terre hors tension', 'Tension et différentiels ensuite']
  ],
  [
    'mes',
    'EP2',
    'Comment mesurez-vous l’isolement et quelle valeur attendez-vous ?',
    'Installation hors tension, récepteurs débranchés, interrupteurs fermés, sous 500 V continu entre conducteurs actifs et terre. Il faut au moins 0,5 mégohm.',
    ['Hors tension, appareils débranchés', '500 V continu', '0,5 MΩ au minimum']
  ],
  [
    'mes',
    'EP2',
    'Comment branchez-vous un voltmètre ? Et un ampèremètre ?',
    'Le voltmètre en parallèle, aux bornes de l’appareil. L’ampèremètre en série, ou mieux : une pince autour d’un seul conducteur, sans rien débrancher.',
    ['Voltmètre en parallèle', 'Ampèremètre en série', 'Pince autour d’un seul conducteur']
  ],
  [
    'mes',
    'EP2',
    'Comment vérifiez-vous un différentiel ?',
    'Avec le bouton test, puis au contrôleur : il doit couper en moins de 300 millisecondes à 30 milliampères, et son seuil est entre 15 et 30 milliampères.',
    ['Bouton test', 'Contrôleur', '300 ms au plus à 30 mA']
  ],
  [
    'mes',
    'EP2',
    'Vous trouvez 0,1 mégohm sur un circuit. Que faites-vous ?',
    'Ce n’est pas conforme : je ne mets pas sous tension. Je débranche ce qui reste, je sépare le circuit en tronçons et je mesure chacun pour localiser le défaut. Je répare et je remesure.',
    ['Non conforme, pas de tension', 'Séparer par tronçons', 'Réparer puis remesurer']
  ],
  [
    'mes',
    'EP2',
    'Que notez-vous sur la fiche d’autocontrôle ?',
    'Chaque point contrôlé, la valeur mesurée avec son unité, conforme ou non, les corrections faites, la date et ma signature.',
    ['Valeur et unité', 'Conforme ou non', 'Date et signature']
  ],
  [
    'mes',
    'EP2',
    'Quelles tensions attendez-vous sur une prise ?',
    'Environ 230 V entre phase et neutre, 230 V entre phase et terre, et presque 0 V entre neutre et terre.',
    ['230 V phase-neutre', '230 V phase-terre', 'Environ 0 V neutre-terre']
  ],
  [
    'mes',
    'EP2',
    'Que signifie OL sur votre appareil ?',
    'Dépassement : la valeur est au-delà du calibre. En continuité, cela veut dire que le circuit est ouvert, donc un fil coupé ou une borne débranchée.',
    ['Dépassement de calibre', 'Circuit ouvert en continuité']
  ],
  [
    'mes',
    'EP2',
    'Pourquoi débrancher les appareils avant la mesure d’isolement ?',
    'Le 500 volts peut détruire l’électronique, et l’appareil lui-même fausse la mesure du circuit.',
    ['Protéger l’électronique', 'Ne mesurer que le câblage']
  ],
  [
    'mes',
    'EP2',
    'Qu’est-ce qu’une réserve et comment la lève-t-on ?',
    'Un défaut noté à la réception. Je le corrige, je refais le contrôle, je le note, et le client ou le responsable signe la levée.',
    ['Défaut noté', 'Corriger et recontrôler', 'Signature']
  ],
  [
    'mes',
    'EP2',
    'Comment réglez-vous un détecteur de mouvement ?',
    'Trois réglages : le seuil de luminosité, la durée d’allumage et la portée. Je mets d’abord la durée au minimum pour tester la zone, puis je règle selon la demande du client.',
    ['Luminosité', 'Durée', 'Portée', 'Essai puis réglage définitif']
  ],
  // ---- moteurs
  [
    'mot',
    'EP1',
    'Expliquez l’auto-maintien.',
    'Quand j’appuie sur marche, la bobine du contacteur s’alimente et ferme son contact 13-14, placé en parallèle sur le bouton. Je relâche : le courant passe par ce contact et le contacteur reste collé.',
    ['Contact 13-14', 'En parallèle sur marche', 'Reste collé quand on relâche']
  ],
  [
    'mot',
    'EP1',
    'Quel est le rôle de chaque appareil d’un départ-moteur ?',
    'Le sectionneur isole, les fusibles aM protègent des courts-circuits, le contacteur commande, le relais thermique protège des surcharges.',
    ['Sectionneur : isoler', 'Fusibles : court-circuit', 'Contacteur : commander', 'Thermique : surcharge']
  ],
  [
    'mot',
    'EP1',
    'Comment choisissez-vous le couplage d’un moteur ?',
    'Je lis la plaque et la tension du réseau. La plus petite tension de la plaque est celle d’un enroulement. 230/400 sur un réseau 400 : étoile. 400/690 sur 400 : triangle.',
    ['Lire la plaque', 'Comparer au réseau', 'Un exemple juste']
  ],
  [
    'mot',
    'EP1',
    'Comment inverser le sens de rotation ?',
    'En croisant deux phases, moteur consigné. Avec deux contacteurs, il faut un verrouillage électrique et mécanique, sinon les deux fermés font un court-circuit entre phases.',
    ['Deux phases croisées', 'Consigner', 'Verrouillage entre contacteurs']
  ],
  [
    'mot',
    'EP2',
    'Sur quelle valeur réglez-vous le relais thermique ?',
    'Sur le courant nominal de la plaque, pour la tension du réseau et le couplage utilisés.',
    ['Courant de la plaque', 'Selon la tension et le couplage']
  ],
  [
    'mot',
    'EP1',
    'Pourquoi le bouton d’arrêt est-il à ouverture ?',
    'Pour que la machine s’arrête aussi si un fil se coupe ou se débranche. C’est la sécurité positive.',
    ['Contact fermé au repos', 'Un fil coupé arrête la machine']
  ],
  [
    'mot',
    'EP2',
    'Que se passe-t-il après une coupure de courant ?',
    'Le contacteur retombe et l’auto-maintien s’ouvre. Au retour du courant, la machine ne redémarre pas seule : il faut appuyer à nouveau sur marche.',
    ['Le contacteur retombe', 'Pas de redémarrage seul']
  ],
  [
    'mot',
    'EP3',
    'Un moteur grogne et ne démarre pas. Pourquoi ?',
    'Il manque probablement une phase : fusible fondu, contact défectueux ou fil desserré. Je coupe vite, car il chauffe, puis je contrôle les trois phases.',
    ['Phase manquante', 'Couper vite', 'Contrôler les trois phases']
  ],
  // ---- dépannage
  [
    'dep',
    'EP3',
    'Quelle est votre méthode de dépannage ?',
    'J’écoute le client, je constate, je fais des hypothèses, je mesure de l’amont vers l’aval, je remplace hors tension, j’essaie, puis j’explique et je note.',
    ['Écouter et constater', 'Hypothèses et mesures', 'Réparer hors tension', 'Essayer et noter']
  ],
  [
    'dep',
    'EP3',
    'Le différentiel saute. Comment trouvez-vous le circuit en cause ?',
    'J’ouvre tous les disjoncteurs qu’il alimente, je réarme, puis je les referme un par un. Celui qui le fait sauter désigne le circuit. Ensuite, je débranche les appareils un par un.',
    ['Tout ouvrir', 'Refermer un par un', 'Puis débrancher les appareils']
  ],
  [
    'dep',
    'EP3',
    'Comment choisissez-vous la pièce de remplacement ?',
    'Je relève la référence, le calibre, la tension de bobine, le nombre de pôles, la courbe ou le type. Le remplaçant doit être identique ou équivalent.',
    ['Relever les caractéristiques', 'Identique ou équivalent', 'Citer au moins trois critères']
  ],
  [
    'dep',
    'EP3',
    'Vous venez de remplacer un contacteur. Que faites-vous avant de partir ?',
    'Je contrôle les serrages, je déconsigne, j’essaie toutes les fonctions, je mesure le courant, je remplis le carnet, je trie l’ancienne pièce et j’explique au client.',
    ['Serrages', 'Essai complet', 'Carnet de maintenance', 'Tri et explication']
  ],
  [
    'dep',
    'EP3',
    'Quelle différence entre maintenance préventive et corrective ?',
    'Préventive : j’interviens avant la panne, selon un calendrier ou l’état du matériel. Corrective : j’interviens après la panne, pour réparer ou dépanner.',
    ['Avant la panne', 'Après la panne', 'Un exemple de chaque']
  ],
  [
    'dep',
    'EP3',
    'Que contrôlez-vous lors d’une visite préventive de tableau ?',
    'La propreté, les traces d’échauffement, les serrages hors tension, le repérage, le bouton test des différentiels et le voyant du parafoudre. Une caméra thermique peut aider.',
    ['Échauffements', 'Serrages', 'Test des différentiels', 'Repérage']
  ],
  [
    'dep',
    'EP3',
    'Un client a une prise qui chauffe. Que pensez-vous et que faites-vous ?',
    'Mauvais serrage ou surcharge. Je fais arrêter l’usage tout de suite, je consigne, j’ouvre, je vérifie les fils, je remplace la prise et je contrôle la section et le calibre.',
    ['Mauvais contact ou surcharge', 'Arrêter l’usage', 'Remplacer et contrôler le circuit']
  ],
  [
    'dep',
    'EP3',
    'Pourquoi ne pas réarmer un disjoncteur plusieurs fois ?',
    'S’il y a un court-circuit, chaque réarmement renvoie un courant énorme : on abîme l’appareil et on chauffe le câble. On cherche d’abord la cause.',
    ['Danger du court-circuit', 'Chercher la cause d’abord']
  ],
  [
    'dep',
    'EP3',
    'Que mettez-vous dans le carnet de maintenance ?',
    'La date, l’appareil, le défaut constaté, la cause, ce que j’ai remplacé avec la référence, les essais, et ce qu’il faut surveiller.',
    ['Date et appareil', 'Défaut et cause', 'Action et référence', 'Essais et suite']
  ],
  // ---- client
  [
    'cli',
    'EP3',
    'Je suis le client. Expliquez-moi ce que vous avez fait.',
    'Bonjour. Votre éclairage ne marchait plus parce qu’un appareil du tableau était usé. Je l’ai remplacé, j’ai essayé toutes les commandes et tout fonctionne. Avez-vous des questions ?',
    ['Mots simples', 'Cause, action, résultat', 'Politesse et question finale']
  ],
  [
    'cli',
    'EP3',
    'À quoi sert ce bouton marqué T ? (client)',
    'Il vérifie que la protection contre les électrocutions fonctionne. Appuyez dessus régulièrement, comme l’indique la notice : le courant doit se couper. Sinon, appelez un électricien.',
    ['Rôle expliqué simplement', 'Quand l’utiliser', 'Que faire s’il ne coupe pas']
  ],
  [
    'cli',
    'EP3',
    'Pourquoi est-ce si cher pour une petite pièce ? (client)',
    'Vous payez aussi le déplacement, la recherche de la panne, la mise en sécurité et la garantie que tout a été contrôlé. Je peux vous détailler la facture.',
    ['Rester calme', 'Expliquer le travail et la sécurité', 'Proposer le détail']
  ],
  [
    'cli',
    'EP3',
    'Mon voisin ferait ça lui-même. C’est vraiment dangereux ? (client)',
    'Oui : une erreur invisible peut provoquer un incendie ou une électrocution des mois plus tard. Un professionnel contrôle avec des appareils et engage sa responsabilité.',
    ['Danger expliqué sans faire peur', 'Contrôles et responsabilité']
  ],
  [
    'cli',
    'EP3',
    'Pouvez-vous ajouter une prise tout de suite ? (client)',
    'Je peux regarder si c’est possible sur ce circuit. Je vous fais d’abord un chiffrage à signer, puis je programme l’intervention.',
    ['Vérifier la faisabilité', 'Accord écrit avant', 'Ne pas promettre trop vite']
  ],
  [
    'cli',
    'EP3',
    'Comment utiliser mon contacteur jour-nuit ? (client)',
    'Sur Auto, l’eau chauffe en heures creuses. Sur I, elle chauffe tout de suite, par exemple si vous avez des invités : pensez à revenir sur Auto. Sur O, c’est arrêté.',
    ['Auto', 'I : forcé', 'O : arrêt', 'Conseil pratique']
  ],
  [
    'cli',
    'EP3',
    'Un client est en colère. Comment réagissez-vous ?',
    'Je le laisse parler, je reste calme, je reformule son problème et j’annonce ce que je peux faire et quand. Si cela me dépasse, j’appelle mon responsable.',
    ['Écouter', 'Reformuler', 'Proposer une solution', 'Prévenir le responsable si besoin']
  ],
  [
    'cli',
    'EP3',
    'Comment économiser sur ma facture ? (client)',
    'Passer aux LED, programmer le chauffage, isoler l’eau chaude, couper les veilles, et vérifier que votre abonnement correspond à vos besoins.',
    ['Au moins trois conseils', 'Adaptés au logement']
  ],
  // ---- environnement
  [
    'env',
    'EP1',
    'Que faites-vous de vos déchets de chantier ?',
    'Je trie : cuivre et métaux, plastiques, cartons, gravats. Les appareils électriques, lampes et piles partent dans leur filière spéciale. Je ne brûle rien.',
    ['Tri par matière', 'Appareils et lampes en filière', 'Jamais brûler ni enfouir']
  ],
  [
    'env',
    'Toutes',
    'Comment une installation peut-elle faire des économies d’énergie ?',
    'Avec des LED, des détecteurs, une programmation du chauffage par pièce, la gestion des heures creuses et la mesure des consommations.',
    ['Éclairage', 'Chauffage programmé', 'Suivi des consommations']
  ],
  [
    'env',
    'Toutes',
    'Que faut-il pour installer une borne de recharge ?',
    'Un circuit dédié, une section adaptée, un disjoncteur, un différentiel 30 mA adapté à la borne, une bonne terre, et la qualification IRVE au-delà de 3,7 kW.',
    ['Circuit dédié', 'Différentiel adapté', 'Qualification IRVE']
  ],
  [
    'env',
    'Toutes',
    'Pourquoi un panneau solaire est-il dangereux même si on coupe le compteur ?',
    'Dès qu’il y a de la lumière, il produit du courant continu à une tension élevée. On coupe l’onduleur et on ne débranche jamais un connecteur en charge.',
    ['Produit dès qu’il fait jour', 'Courant continu : arc', 'Ne pas débrancher en charge']
  ],
  [
    'env',
    'EP1',
    'À quoi sert une prise RJ45 et comment la testez-vous ?',
    'Elle apporte téléphone, Internet ou télévision. Je câble les huit fils avec le même code couleur aux deux bouts, puis je passe un testeur qui vérifie chaque fil.',
    ['Usages', 'Même code aux deux bouts', 'Testeur']
  ],
  // ---- moi
  [
    'moi',
    'Toutes',
    'Pourquoi avez-vous choisi ce métier ?',
    'Trois temps : ce qui m’a donné envie, ce que j’ai déjà fait, ce que je veux faire ensuite. Avec un exemple vrai d’un chantier ou d’un travail dont je suis fier.',
    ['Une motivation vraie', 'Un exemple concret', 'Un projet']
  ],
  [
    'moi',
    'Toutes',
    'Parlez-moi d’un chantier que vous avez fait.',
    'Le lieu et le besoin, mon rôle exact, une difficulté et comment je l’ai réglée, puis le résultat et ce que j’ai appris.',
    ['Lieu et besoin', 'Mon rôle', 'Une difficulté réglée', 'Résultat']
  ],
  [
    'moi',
    'Toutes',
    'Quelle est votre qualité principale ? Et un défaut ?',
    'Une qualité utile au métier avec une preuve : « je suis soigneux, je vérifie toujours mes serrages ». Un défaut réel que je corrige : « je voulais aller vite, maintenant je suis ma liste de contrôle ».',
    ['Qualité avec preuve', 'Défaut avec solution']
  ],
  [
    'moi',
    'Toutes',
    'Comment travaillez-vous avec les autres corps de métier ?',
    'On se coordonne : je préviens avant de bloquer une zone, je respecte le planning, je signale les problèmes tôt et je laisse la place propre.',
    ['Se coordonner', 'Prévenir tôt', 'Respecter le travail des autres']
  ],
  [
    'moi',
    'Toutes',
    'Vous ne connaissez pas la réponse. Que dites-vous ?',
    '« Je ne le sais pas avec certitude. Je vérifierais dans la notice ou la norme, ou je demanderais à mon responsable. » C’est mieux que d’inventer.',
    ['Honnêteté', 'Où chercher l’information']
  ],
  [
    'moi',
    'Toutes',
    'Où vous voyez-vous dans cinq ans ?',
    'Un projet réaliste : prendre de l’expérience, une spécialité comme les bornes ou le solaire, un BP ou une mention complémentaire, puis chef d’équipe ou mon entreprise.',
    ['Projet réaliste', 'Une étape de formation']
  ]
].map((x, i, L) => ({
  th: x[0],
  ep: x[1],
  q: x[2],
  r: x[3],
  pt: x[4],
  id: x[0] + '-' + L.slice(0, i).filter(y => y[0] === x[0]).length
}));
IC.user = '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>';

const jS = () => {
  const s = xS();
  return s.jury || (s.jury = {});
};
const jOk = L => L.filter(x => (jS()[x.id] || 0) >= 0.75).length;

/** Lit un texte à voix haute si l'appareil le permet. */
function jSay(t) {
  if (!window.speechSynthesis) return toast('Lecture vocale indisponible sur cet appareil.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t.replace(/\(client\)/, ''));
  u.lang = 'fr-FR';
  u.rate = 0.98;
  speechSynthesis.speak(u);
}

function juryHome(back = examTab) {
  const me = () => juryHome(back);
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Examen</button><h2 class="l3-t">Les questions du jury</h2><p class="l3-sub">${JQ.length} questions à prévoir, avec une réponse modèle et les points attendus. Pendant les épreuves pratiques, l’examinateur peut te demander d’expliquer ce que tu fais.</p>
 <div class="l3-row" style="margin:14px 0"><button class="btn y" id="j-go">${ic('phone')} Simuler un oral (5 questions)</button><button class="btn" id="j-weak">Mes points faibles</button></div>
 <div class="l3-read"><b>Répondre en 4 temps :</b><ul><li><b>Reformuler</b> en quelques mots pour être sûr d’avoir compris.</li><li><b>Répondre</b> tout de suite à la question.</li><li><b>Prouver</b> avec une valeur, une règle ou un exemple sur ton montage.</li><li><b>Conclure</b> par la sécurité ou le contrôle que tu ferais.</li></ul></div>
 <h3 class="cab-h">Réviser par thème</h3><div class="l3-cards">${Object.entries(JTH)
   .map(([k, [n, i, c]]) => {
     const L = JQ.filter(x => x.th === k);
     return `<button class="l3-card" data-t="${k}" style="--c:${c}"><span class="l3-ci" style="color:${onC(c)}">${ic(i)}</span><span><b>${n}</b><small>${L.length} questions</small><em>${jOk(L)} / ${L.length} maîtrisées</em></span></button>`;
   })
   .join('')}</div>
 <h3 class="cab-h">Les phrases à éviter</h3><div class="xp-trap"><ul><li>« J’ai toujours fait comme ça. » Dis plutôt : « La règle est…, donc j’ai choisi… »</li><li>« Normalement c’est hors tension. » Dis plutôt : « J’ai vérifié l’absence de tension avec le VAT. »</li><li>« Le différentiel me protège. » Dis plutôt : « Je consigne ; le différentiel est une protection complémentaire. »</li><li>Un long silence. Dis plutôt : « Laissez-moi un instant pour réfléchir. »</li></ul></div>
 <p class="l3-note" style="margin-top:12px">Questions rédigées pour l’entraînement, d’après les compétences évaluées. Ce ne sont pas des questions officielles : le jury pose les siennes.</p></div>`;
  $('#bk').onclick = () => go(back);
  $('#j-go').onclick = () =>
    go(() =>
      juryOral(
        shuf(Object.keys(JTH))
          .slice(0, 5)
          .map(t => pick(JQ.filter(x => x.th === t))),
        me
      )
    );
  $('#j-weak').onclick = () => {
    const s = jS(),
      L = shuf(JQ).sort((a, b) => (s[a.id] == null ? 0.5 : s[a.id]) - (s[b.id] == null ? 0.5 : s[b.id]));
    go(() => juryOral(L.slice(0, 5), me));
  };
  $$('[data-t]').forEach(b => (b.onclick = () => go(() => juryTheme(b.dataset.t, me))));
}
function juryTheme(k, back) {
  const L = JQ.filter(x => x.th === k),
    s = jS();
  app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Questions du jury</button><h2 class="l3-t">${JTH[k][0]}</h2><p class="l3-sub">Cherche ta réponse à voix haute, puis ouvre la question.</p><div class="l3-panel"><button class="btn y" id="jg">${ic('phone')} M’interroger sur ce thème</button>${L.map(x => `<details class="l3-ret jq"><summary><span>${esc(x.q)}${(s[x.id] || 0) >= 0.75 ? ' <i class="ok">✓</i>' : ''}</span></summary><p>${esc(x.r)}</p><b>Points attendus</b><ul>${x.pt.map(p => `<li>${esc(p)}</li>`).join('')}</ul><small>${x.ep === 'Toutes' ? 'Peut tomber dans toutes les épreuves' : 'Plutôt en ' + x.ep}</small></details>`).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#jg').onclick = () => go(() => juryOral(shuf(L).slice(0, 5), () => juryTheme(k, back)));
}
/**
 * Oral simulé : on répond à voix haute, puis on coche honnêtement les points donnés.
 * done(note 0 à 1) remplace l'écran de fin (partie d'une épreuve).
 */
function juryOral(L, back, done) {
  let i = 0,
    sum = 0,
    iv = null;
  const quit = f => {
    clearInterval(iv);
    if (window.speechSynthesis) speechSynthesis.cancel();
    f();
  };
  const step = () => {
    clearInterval(iv);
    if (i >= L.length) {
      const n = sum / L.length;
      if (done) return quit(() => done(n));
      const st = n >= 0.85 ? 3 : n >= 0.6 ? 2 : n >= 0.35 ? 1 : 0;
      return quit(() =>
        go(() =>
          xpEnd({
            stars: st,
            t: `${Math.round(n * 100)} % des points`,
            m:
              st === 3
                ? 'Réponses solides. Entraîne-toi maintenant devant quelqu’un.'
                : 'Relis les réponses modèles, puis redis-les avec tes mots.',
            again: back,
            back
          })
        )
      );
    }
    const x = L[i],
      max = 75;
    let t = 0,
      run = false;
    app.innerHTML = `<div class="wrap l3 xp"><button class="back" id="bk">${ic('back')} Arrêter</button><div class="l3-panel"><div class="l3-bar"><span>Question ${i + 1} / ${L.length}</span><b id="jt">1:15</b></div>
 <div class="jbox"><small>${/\(client\)|Je suis le client/.test(x.q) ? 'Le client' : 'Le jury'}</small><p>${esc(x.q.replace(' (client)', ''))}</p><button class="btn ghost" id="js">🔈 Écouter</button></div>
 <div id="jz"><p class="l3-note">Réponds <b>à voix haute</b>, comme devant le jury. Rien n’est enregistré.</p><div class="l3-row" style="margin-top:10px"><button class="btn y" id="jr">Je réponds</button><button class="btn" id="jv">Voir la réponse</button></div></div></div></div>`;
    $('#bk').onclick = () => quit(() => go(back));
    $('#js').onclick = () => jSay(x.q);
    const show = () => {
      clearInterval(iv);
      const ck = new Set();
      $('#jz').innerHTML =
        `<div class="l3-read"><b>Réponse modèle</b><p style="margin:6px 0 0">${esc(x.r)}</p></div><p class="l3-lbl" style="margin:12px 0 8px">Coche ce que tu as vraiment dit</p><div class="xp-mat">${x.pt.map((p, j) => `<button data-i="${j}" aria-pressed="false"><i></i>${esc(p)}</button>`).join('')}</div><button class="btn y" id="jn" style="margin-top:12px">Continuer</button>`;
      $$('#jz [data-i]').forEach(
        b =>
          (b.onclick = () => {
            const j = +b.dataset.i;
            ck.has(j) ? ck.delete(j) : ck.add(j);
            b.classList.toggle('on', ck.has(j));
            b.setAttribute('aria-pressed', ck.has(j));
            $('i', b).textContent = ck.has(j) ? '✓' : '';
          })
      );
      $('#jn').onclick = () => {
        const n = ck.size / x.pt.length;
        jS()[x.id] = n;
        sum += n;
        bump(n >= 0.5, Math.round(4 + n * 8));
        i++;
        step();
        scrollTo(0, 0);
      };
    };
    $('#jv').onclick = show;
    $('#jr').onclick = () => {
      if (run) return show();
      run = true;
      $('#jr').textContent = 'J’ai fini';
      iv = setInterval(() => {
        const e = $('#jt');
        if (!e) return clearInterval(iv);
        t++;
        const l = Math.max(0, max - t);
        e.textContent = `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`;
        if (!l) show();
      }, 1000);
    };
  };
  step();
}
