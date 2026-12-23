/**
 * Questions « As-tu bien compris ? » des parties de cours qui n'avaient pas encore d'exercice
 *
 * LQX[module][numéro de la partie]. Elles ne comptent pas dans la jauge du chapitre.
 */
const LQX = {
  puissance: {
    2: q(
      'Un appareil porte « 230 V – 2 000 W ». Quel courant prend-il ?',
      ['8,7 A', '20 A', '0,1 A', '4,6 A'],
      'La plaque donne U et P. I = P / U = 2 000 / 230 = 8,7 A. Avec ces deux nombres, on choisit déjà la protection et la section.'
    ),
    8: q(
      'Comment calcule-t-on la puissance d’un abonnement ?',
      [
        'Avec ce qui marche en même temps',
        'Avec la somme de tous les appareils',
        'Avec l’appareil le plus puissant',
        'Avec la surface du logement'
      ],
      'Tous les appareils ne fonctionnent jamais ensemble. On cherche le moment le plus chargé de la journée, puis on prend la valeur normalisée au-dessus.'
    ),
    9: q(
      'Un appareil de 5 W reste en veille toute l’année. Combien consomme-t-il ?',
      ['44 kWh', '4,4 kWh', '440 kWh', '5 kWh'],
      '5 W × 24 h × 365 j = 43 800 Wh, soit environ 44 kWh. Dix veilles comme celle-ci coûtent plus cher qu’on ne le croit.'
    ),
    11: q(
      'Une multiprise de 16 A alimente un radiateur de 2 000 W et un four de 2 500 W. Verdict ?',
      [
        'Surcharge : environ 20 A',
        'Correct : environ 10 A',
        'Correct : environ 16 A',
        'Surcharge : environ 45 A'
      ],
      '(2 000 + 2 500) / 230 = 19,6 A, au-dessus des 16 A admis. La multiprise chauffe, même si le disjoncteur de 20 A ne coupe pas.'
    )
  },
  alternatif: {
    6: q(
      'Pourquoi l’alternatif s’est-il imposé pour le réseau ?',
      [
        'Un transformateur change facilement sa tension',
        'Il est sans danger',
        'Il se stocke dans les câbles',
        'Il ne produit aucune perte'
      ],
      'On élève la tension pour transporter avec peu de pertes, puis on l’abaisse pour l’utiliser. Il facilite aussi la fabrication de moteurs simples et robustes.'
    ),
    9: q(
      'En triphasé 230/400 V, le neutre est coupé et les phases sont déséquilibrées. Que se passe-t-il ?',
      [
        'Certains appareils reçoivent trop de tension',
        'Tous les appareils s’arrêtent',
        'Les tensions restent à 230 V',
        'Le différentiel coupe toujours'
      ],
      'Sans neutre, les appareils se retrouvent en série entre deux phases. Les moins puissants peuvent recevoir bien plus de 230 V et griller.'
    ),
    10: q(
      'D’où viennent surtout les harmoniques ?',
      [
        'Des alimentations électroniques',
        'Des radiateurs à résistance',
        'Des câbles trop gros',
        'Des prises de terre'
      ],
      'LED, ordinateurs, variateurs : ils prennent le courant par à-coups. Le neutre peut alors être bien plus chargé que prévu.'
    )
  },
  mesures: {
    8: q(
      'Ton appareil affiche 0,00 V sur une prise. Que conclus-tu ?',
      [
        'Rien avant d’avoir testé l’appareil',
        'La prise est hors tension',
        'Le neutre est coupé',
        'La prise est neuve'
      ],
      'Un cordon coupé ou un mauvais réglage donnent aussi 0. On vérifie l’appareil sur une source connue, avant et après.'
    ),
    11: q(
      '230 V à vide, 180 V dès qu’on allume l’appareil. Quelle cause ?',
      [
        'Une mauvaise connexion en amont',
        'Un appareil trop petit',
        'Un disjoncteur trop gros',
        'Une prise de terre coupée'
      ],
      'Un mauvais contact est une résistance : sans courant, il ne perd rien ; avec du courant, il fait chuter la tension et chauffe. D’où l’intérêt de mesurer en charge.'
    )
  },
  reseau: {
    7: q(
      'Où s’arrête en général la responsabilité du distributeur chez un particulier ?',
      [
        'Au disjoncteur de branchement',
        'Au poteau dans la rue',
        'À chaque prise',
        'Au transformateur du quartier'
      ],
      'Le compteur et le disjoncteur de branchement appartiennent au réseau. Tout ce qui est après est l’installation du client, donc ton travail.'
    ),
    8: q(
      'Tu mesures 224 V sur une prise. Est-ce normal ?',
      [
        'Oui, la tension varie autour de 230 V',
        'Non, il faut exactement 230 V',
        'Non, le neutre est coupé',
        'Oui, mais seulement en triphasé'
      ],
      'La tension fournie varie selon la charge et la distance. Une plage d’environ 207 à 253 V reste dans les limites habituelles.'
    ),
    10: q(
      'En schéma TT, par où revient le courant de défaut ?',
      ['Par la terre', 'Par le neutre', 'Par une autre phase', 'Il ne revient pas'],
      'Il descend par la prise de terre du bâtiment, traverse le sol et remonte par celle du transformateur. Il est trop faible pour un disjoncteur : c’est le différentiel qui coupe.'
    )
  },
  securite: {
    9: q(
      'Avant de commencer, une question reste sans réponse : « d’où peut venir le courant ? ». Que fais-tu ?',
      [
        'Je m’arrête et je demande',
        'Je commence prudemment',
        'Je mets des gants et j’y vais',
        'Je coupe le plus proche disjoncteur'
      ],
      'Une alimentation oubliée (onduleur, autre tableau, panneaux solaires) suffit à tuer. On ne travaille pas avec un doute.'
    ),
    10: q(
      'À quoi sert le cadenas pendant une consignation ?',
      [
        'À empêcher la remise sous tension',
        'À protéger le matériel du vol',
        'À signaler une panne',
        'À remplacer la vérification au VAT'
      ],
      'Quelqu’un pourrait refermer l’appareil « pour rendre service ». La clé reste dans la poche de celui qui travaille.'
    ),
    12: q(
      'Peut-on être brûlé par un arc sans toucher de pièce sous tension ?',
      [
        'Oui, par la chaleur et les projections',
        'Non, il faut un contact',
        'Seulement en haute tension',
        'Seulement avec des mains mouillées'
      ],
      'L’arc atteint des milliers de degrés et projette du métal fondu. D’où l’écran facial, les vêtements non synthétiques et le travail hors tension.'
    ),
    13: q(
      'Que signifie H0 ?',
      [
        'Travaux non électriques en haute tension',
        'Travaux sous tension en basse tension',
        'Consignation en haute tension',
        'Dépannage en basse tension'
      ],
      'H = haute tension, 0 = opérations d’ordre non électrique. La personne n’opère pas sur l’installation, elle travaille à proximité en sécurité.'
    )
  },
  protections: {
    1: q(
      'Quels sont les trois défauts dont on protège un circuit ?',
      [
        'Surcharge, court-circuit, fuite à la terre',
        'Froid, chaleur, humidité',
        'Vol, bruit, poussière',
        'Tension, fréquence, puissance'
      ],
      'Surcharge et court-circuit : le disjoncteur. Fuite à la terre : le différentiel. Un appareil ne remplace jamais l’autre.'
    ),
    12: q(
      'Pourquoi garder un appareil général de 500 mA si l’on a des 30 mA dans le tableau ?',
      [
        'Il protège ce qui est en amont des 30 mA',
        'Il est plus sensible',
        'Il remplace les disjoncteurs',
        'Il protège de la foudre'
      ],
      'Un défaut peut arriver entre le disjoncteur de branchement et les différentiels. Moins sensible, il laisse aussi le 30 mA couper en premier.'
    ),
    14: q(
      'Dans quel ordre le courant de défaut rejoint-il le sol ?',
      [
        'Appareil, conducteur de protection, barrette, prise de terre',
        'Appareil, neutre, compteur, prise de terre',
        'Phase, disjoncteur, barrette, neutre',
        'Barrette, phase, appareil, sol'
      ],
      'Chaque maillon compte : une barrette ouverte ou un vert-jaune coupé, et toutes les masses en aval perdent leur protection.'
    )
  },
  cables: {
    9: q(
      'Quelle suite est la bonne pour choisir un câble ?',
      [
        'Courant, protection, section, chute de tension',
        'Section, courant, protection, longueur',
        'Prix, couleur, section, courant',
        'Longueur, prix, protection, section'
      ],
      'On part du besoin (Ib), on choisit le calibre (In), puis la section qui le supporte (Iz), et on vérifie la chute de tension. Ib ≤ In ≤ Iz.'
    ),
    10: q(
      'Le même câble est posé dans un isolant thermique. Que devient le courant admissible ?',
      ['Il diminue', 'Il augmente', 'Il ne change pas', 'Il double'],
      'La chaleur s’évacue mal, l’âme chauffe davantage. On applique un facteur de correction ou on prend une section supérieure.'
    ),
    11: q(
      'Quel geste facilite un tirage sans blesser les fils ?',
      [
        'Tirer d’un mouvement régulier, à deux',
        'Tirer par à-coups',
        'Tirer sur un seul conducteur',
        'Couper les bouts à la même longueur après'
      ],
      'L’un pousse et guide, l’autre tire. Les à-coups écorchent l’isolant dans les coudes, et le défaut n’apparaît qu’à la mesure d’isolement.'
    )
  },
  eclairage: {
    9: q(
      'Une pièce de 12 m² demande 300 lux. Combien de lumens, sans compter les pertes ?',
      ['3 600 lm', '25 lm', '312 lm', '36 000 lm'],
      'Lux = lumens par m². 300 × 12 = 3 600 lm. En pratique, on en prévoit davantage, car une partie de la lumière se perd.'
    ),
    10: q(
      'Un couloir avec cinq portes : quelle commande est la plus simple ?',
      ['Télérupteur et poussoirs', 'Cinq interrupteurs simples', 'Double allumage', 'Variateur'],
      'Dès trois points de commande, des poussoirs en parallèle demandent moins de fils et de réflexion qu’un va-et-vient avec permutateurs.'
    ),
    12: q(
      'Une lampe ne s’allume plus. Quel est le premier test ?',
      [
        'Essayer une lampe qui marche',
        'Démonter l’interrupteur',
        'Remplacer le disjoncteur',
        'Mesurer l’isolement'
      ],
      'On commence par le plus simple et le plus probable. Ensuite seulement : tension au point lumineux, puis interrupteur, puis boîte.'
    )
  },
  schemas: {
    5: q(
      'Sur un schéma, que représente un cercle avec une croix à l’intérieur ?',
      ['Une lampe', 'Un moteur', 'Une prise', 'Un fusible'],
      'Le moteur est un cercle avec un M. Le fusible est un petit rectangle traversé par un trait.'
    ),
    9: q(
      'Sur un plan d’implantation, à quoi sert la courbe en pointillés entre un interrupteur et une lampe ?',
      [
        'À montrer qui commande quoi',
        'À tracer le vrai chemin du câble',
        'À indiquer une panne',
        'À mesurer la distance'
      ],
      'Elle n’indique que la relation de commande. Le passage réel des conduits se décide sur le chantier et se note sur le plan d’exécution.'
    ),
    10: q(
      'Quel est le meilleur repérage pour un conducteur ?',
      [
        'Le même repère aux deux extrémités',
        'Un repère d’un seul côté',
        'Une couleur au hasard',
        'Aucun, le schéma suffit'
      ],
      'Celui qui dépannera n’aura peut-être pas le schéma. Avec le même numéro aux deux bouts, il retrouve le fil en quelques secondes.'
    )
  },
  logement: {
    9: q(
      'Dans l’étude d’un logement, par quoi commence-t-on ?',
      [
        'Les besoins de chaque pièce',
        'Le choix de la marque',
        'La couleur des plaques',
        'Le nombre de rangées du tableau'
      ],
      'On compte les points pièce par pièce, on les regroupe en circuits, puis on en déduit le tableau. Le coffret arrive à la fin.'
    ),
    10: q(
      'Où place-t-on la gaine technique du logement ?',
      [
        'Près de l’entrée, à l’intérieur',
        'Dans la salle de bains',
        'Au grenier',
        'Dans le placard d’une chambre du fond'
      ],
      'Tout ce qui arrive (énergie, communication) y passe. Près de l’entrée, elle est facile d’accès pour couper en urgence.'
    ),
    11: q(
      'Une personne âgée se lève la nuit. Quelle idée l’aide le plus ?',
      [
        'Un chemin lumineux automatique',
        'Un interrupteur derrière la porte',
        'Une prise à 5 cm du sol',
        'Un spot éblouissant'
      ],
      'Un éclairage doux déclenché par détecteur évite de chercher l’interrupteur et de tomber. Penser à l’usage, c’est déjà du métier.'
    ),
    12: q(
      'Quand fait-on la mesure d’isolement ?',
      [
        'Avant la mise sous tension',
        'Après la visite du client',
        'Pendant la pose des boîtes',
        'Un an après'
      ],
      'Les câbles sont tirés et raccordés, l’installation est encore hors tension. Un câble blessé se découvre maintenant, pas avec le courant.'
    )
  },
  pieces: {
    6: q(
      'À quoi servent deux prises RJ45 côte à côte dans le séjour ?',
      [
        'L’une pour la box, l’autre pour la télévision',
        'L’une pour la phase, l’autre pour le neutre',
        'Une seule sert, l’autre est décorative',
        'À doubler la tension'
      ],
      'La box peut envoyer Internet vers le coffret par une prise pendant que l’autre alimente un téléviseur ou une console.'
    ),
    10: q(
      'Que fait-on en dernier dans une pièce terminée ?',
      [
        'On essaie chaque point avec le client',
        'On perce les saignées',
        'On choisit le tableau',
        'On ferme le disjoncteur général'
      ],
      'Prises, commandes, éclairage, RJ45 : on teste tout, on explique et on note les réserves. Le client part avec des réponses, pas avec des doutes.'
    ),
    14: q(
      'Entre quelles hauteurs place-t-on une commande accessible en fauteuil ?',
      ['0,90 m et 1,30 m', '0,05 m et 0,30 m', '1,50 m et 1,80 m', '1,80 m et 2,25 m'],
      'Assis, on atteint facilement cette zone. Une commande à 1,60 m serait hors de portée.'
    )
  },
  tableau: {
    9: q(
      'Quel est le signe d’un tableau bien câblé ?',
      [
        'Fils rangés, repérés, aucun cuivre visible',
        'Beaucoup de fils en réserve en vrac',
        'Deux fils par borne partout',
        'Une seule couleur de fil'
      ],
      'Pas de cuivre qui dépasse, pas d’isolant pincé, des repères lisibles : le contrôle devient rapide et le prochain intervenant gagne du temps.'
    ),
    14: q(
      'Tout va bien, puis le différentiel saute dès qu’on branche un appareil. Erreur classique ?',
      [
        'Neutre repris sous un autre différentiel',
        'Disjoncteur trop petit',
        'Barrette de terre mal repérée',
        'Peigne trop court'
      ],
      'Sans appareil, aucun courant ne circule : rien ne se voit. Dès qu’il y a du courant, l’aller et le retour ne passent plus par le même différentiel.'
    )
  },
  moteurs: {
    10: q(
      'Plaque : 4 kW, 400 V, 8,3 A. Sur quelle valeur règles-tu le relais thermique ?',
      ['8,3 A', '4 A', '16 A', '10 A'],
      'On règle sur le courant nominal de la plaque, pour la tension utilisée. Plus haut, le moteur ne serait plus protégé.'
    ),
    11: q(
      'Un moteur ronfle, vibre et ne démarre pas. Que soupçonnes-tu d’abord ?',
      ['Une phase manque', 'Le sens est inversé', 'Le relais est trop haut', 'La terre est coupée'],
      'Avec deux phases, il n’y a pas de vrai champ tournant. On coupe tout de suite, puis on contrôle fusibles, contacts et bornes.'
    )
  },
  industriel: {
    13: q(
      'Tu dois arrêter une machine pour intervenir. Que fais-tu d’abord ?',
      [
        'Je préviens la production',
        'J’ouvre l’armoire',
        'J’appuie sur l’arrêt d’urgence',
        'Je débranche un capteur'
      ],
      'Un arrêt brutal peut abîmer des pièces ou mettre quelqu’un en danger. On prévient, on arrête normalement, puis on consigne toutes les énergies.'
    )
  },
  comm: {
    7: q(
      'Dans un logement fibré, que relie la jarretière optique ?',
      [
        'La prise terminale et la box',
        'Le tableau et la terre',
        'La box et le téléviseur',
        'Deux prises RJ45'
      ],
      'La prise terminale optique est le point d’arrivée. La jarretière est fragile : pas de pli serré, et on ne regarde jamais son extrémité.'
    ),
    10: q(
      'Le Wi-Fi est mauvais à l’étage. Quelle est la meilleure solution ?',
      [
        'Une borne Wi-Fi reliée par câble',
        'Une box plus puissante',
        'Une prise de courant de plus',
        'Un câble de terre'
      ],
      'Le câble apporte tout le débit jusqu’à l’étage, et la borne n’a plus qu’à couvrir quelques pièces. Un simple répéteur perd une partie du débit.'
    )
  },
  gtb: {
    12: q(
      'La supervision tombe en panne. Que doit-il se passer ?',
      [
        'Les commandes locales restent utilisables',
        'Tout s’arrête',
        'L’alarme incendie se coupe',
        'Les portes se verrouillent'
      ],
      'Un bâtiment doit rester vivable sans son ordinateur. Et la sécurité incendie ne dépend jamais seulement de la GTB.'
    )
  },
  maintenance: {
    5: q(
      'Tension présente à l’entrée d’un interrupteur fermé, absente à sa sortie. Où est le défaut ?',
      ['Dans l’interrupteur', 'Avant l’interrupteur', 'Dans la lampe', 'Dans la prise de terre'],
      'Le défaut est toujours entre la dernière mesure bonne et la première mauvaise. Ici, ces deux points sont les bornes de l’interrupteur.'
    ),
    7: q(
      'Le différentiel tient, lave-vaisselle débranché, et saute quand on le rebranche. Conclusion ?',
      [
        'L’appareil a une fuite',
        'Le circuit est surchargé',
        'Le différentiel est trop sensible',
        'Le tableau est trop petit'
      ],
      'Le circuit est sain sans l’appareil. On laisse le lave-vaisselle débranché, on l’explique au client et on contrôle quand même la ligne.'
    ),
    10: q(
      'En cours de dépannage, tu découvres un travail plus important que prévu. Que fais-tu ?',
      [
        'J’en parle avant de continuer',
        'Je termine et j’ajoute à la facture',
        'Je pars sans rien dire',
        'Je répare à moitié'
      ],
      'Le client doit donner son accord avant toute dépense supplémentaire. C’est honnête, et cela évite presque tous les litiges.'
    )
  },
  depannage: {
    9: q(
      'La panne est réparée. Que reste-t-il à faire ?',
      [
        'Essayer, contrôler, expliquer, noter',
        'Ranger et partir',
        'Remplacer aussi le voisin',
        'Attendre la prochaine panne'
      ],
      'On prouve que cela marche, on vérifie que la sécurité est intacte, on dit au client ce qui s’est passé et on remplit la fiche.'
    ),
    11: q(
      'Un seul circuit est coupé et son disjoncteur retombe aussitôt. Quelle branche suis-tu ?',
      ['Court-circuit', 'Panne de réseau', 'Surcharge', 'Neutre du quartier'],
      'Un seul circuit : le réseau et le général sont bons. Aussitôt : le magnétique a agi, donc court-circuit. Après un moment, ce serait une surcharge.'
    ),
    12: q(
      'Pourquoi ne changer qu’une seule chose à la fois ?',
      [
        'Pour savoir ce qui a réparé',
        'Pour facturer plus',
        'Pour aller plus vite',
        'Parce que la norme l’impose'
      ],
      'Si tu changes trois pièces et que tout remarche, tu ne sais pas laquelle était en cause. La panne peut revenir, et tu n’auras rien appris.'
    )
  },
  energie: {
    8: q(
      'Dans une maison tout électrique, où cherche-t-on d’abord des économies ?',
      ['Le chauffage', 'Les ampoules LED', 'Le réfrigérateur', 'La sonnette'],
      'C’est souvent plus de la moitié de la consommation. Une programmation bien réglée coûte peu et rapporte tout de suite.'
    ),
    10: q(
      'Que fais-tu d’un fil pilote que l’on n’utilise pas ?',
      ['Je l’isole', 'Je le relie à la terre', 'Je le relie au neutre', 'Je le relie à la phase'],
      'Relié à la terre ou au neutre, il créerait un défaut dès qu’il reçoit un ordre. Isolé, le radiateur reste simplement en confort.'
    ),
    11: q(
      'Où va une plaque de plâtre cassée ?',
      [
        'Dans la filière plâtre',
        'Avec les gravats de béton',
        'Dans le bac métaux',
        'Dans les déchets dangereux'
      ],
      'Le plâtre n’est pas dangereux, mais il n’est pas inerte non plus : il se dégrade au contact de l’eau. Il a donc son tri à part.'
    )
  },
  pv: {
    8: q(
      'Quel contrôle fait-on sur chaque chaîne avant de la raccorder ?',
      ['Polarité et tension à vide', 'Poids et couleur', 'Débit et pression', 'Fréquence et phase'],
      'Une chaîne inversée peut détruire l’onduleur ou créer un arc. La tension mesurée doit être proche de Voc × nombre de modules.'
    ),
    9: q(
      'Pourquoi vérifie-t-on la tension de la chaîne par grand froid ?',
      [
        'Elle est alors la plus élevée',
        'Elle est alors nulle',
        'Le courant est alors dangereux',
        'Les modules sont alors arrêtés'
      ],
      'La tension monte quand la température baisse. C’est un matin d’hiver ensoleillé qui peut dépasser la limite de l’onduleur.'
    ),
    11: q(
      'Pour arrêter une installation photovoltaïque, que coupe-t-on en premier ?',
      ['Le côté alternatif', 'Les connecteurs MC4', 'Les fixations', 'La prise de terre'],
      'L’onduleur s’arrête et le courant devient nul côté continu. On ouvre ensuite l’interrupteur DC. Un connecteur débranché en charge ferait un arc.'
    )
  },
  irve: {
    8: q(
      'Après la pose d’une borne, quel réglage est indispensable ?',
      ['Son courant maximal', 'Sa couleur', 'Sa tension', 'Sa fréquence'],
      'La borne annonce ce courant au véhicule. Il doit correspondre au câble et au disjoncteur du circuit, sinon il coupe ou chauffe.'
    ),
    10: q(
      'Il manque 22 kWh dans la batterie. La borne fournit 7,4 kW. Durée, sans les pertes ?',
      ['3 h', '7 h 24', '30 min', '16 h'],
      'Temps = énergie / puissance = 22 / 7,4 = 3 h environ. On ajoute une dizaine de pour cent pour les pertes.'
    )
  },
  pse: {
    1: q(
      'Avec quelle épreuve la PSE est-elle évaluée au CAP Électricien ?',
      ['Avec l’EP1', 'Avec l’oral de français', 'Avec les maths', 'Elle ne l’est pas'],
      'Elle dure une heure et compte dans l’EP1 avec son propre coefficient. Vérifie toujours sur ta convocation.'
    ),
    3: q(
      'Quel est le tout premier principe de prévention ?',
      ['Éviter les risques', 'Porter des gants', 'Afficher une consigne', 'Former le personnel'],
      'Le mieux est de supprimer le risque. Ensuite on évalue, on combat à la source, on adapte, et les consignes viennent en dernier.'
    ),
    8: q(
      'À quoi sert un vaccin ?',
      [
        'À préparer le corps à se défendre',
        'À soigner une maladie déjà là',
        'À remplacer l’hygiène',
        'À supprimer la douleur'
      ],
      'Il prévient, il ne guérit pas. L’électricien est concerné par le tétanos : une plaie sale sur un chantier suffit à l’attraper.'
    ),
    10: q(
      '« Il doit faire attention » : pourquoi cette réponse ne rapporte-t-elle rien ?',
      [
        'Elle ne donne aucune mesure précise',
        'Elle est trop longue',
        'Elle est mal écrite',
        'Elle contient un verbe'
      ],
      'On attend une mesure concrète : « installer un garde-corps », « porter des lunettes », « travailler hors tension ».'
    ),
    13: q(
      'Un collègue prend un médicament avec un pictogramme orange. Que doit-il faire ?',
      [
        'Demander l’avis d’un professionnel de santé',
        'Doubler la dose',
        'Conduire prudemment',
        'N’en parler à personne'
      ],
      'Orange signale un risque réel de somnolence. Travailler en hauteur ou conduire peut être déconseillé : le médecin du travail peut aussi l’aider.'
    )
  },
  maths: {
    1: q(
      'Combien font 3 + 4 × 2 ?',
      ['11', '14', '24', '9'],
      'La multiplication passe avant l’addition : 4 × 2 = 8, puis 3 + 8 = 11. Des parenthèses changeraient l’ordre.'
    ),
    9: q(
      'Que fait-on juste après avoir relevé les données d’un problème ?',
      ['On vérifie et on convertit les unités', 'On donne le résultat', 'On arrondit', 'On recopie l’énoncé'],
      'La plupart des erreurs viennent de là : kW au lieu de W, minutes au lieu d’heures. On convertit avant de toucher à la formule.'
    ),
    11: q(
      '60 cm sur un mur, 80 cm sur l’autre. Quelle diagonale prouve un angle droit ?',
      ['100 cm', '140 cm', '70 cm', '120 cm'],
      '60² + 80² = 3 600 + 6 400 = 10 000, dont la racine est 100. Un mètre suffit pour vérifier n’importe quel angle.'
    ),
    12: q(
      '652 € HT avec une TVA à 10 %. Total TTC ?',
      ['717,20 €', '662 €', '782,40 €', '586,80 €'],
      '652 × 1,10 = 717,20 €. Avec 20 %, on aurait 782,40 € : bien choisir le taux change tout pour le client.'
    )
  },
  general: {
    6: q(
      'Quel est le meilleur moment pour corriger ses fautes ?',
      ['À la relecture, après avoir écrit', 'À chaque mot', 'Jamais', 'Avant d’écrire'],
      'Écrire et corriger en même temps bloque les idées. On écrit d’abord, puis on relit trois fois : le sens, les verbes, les pluriels.'
    ),
    7: q(
      'La consigne dit « Comparez ». Que doit-on donner ?',
      [
        'Des points communs et des différences',
        'Une seule définition',
        'Son avis personnel',
        'Un résumé du texte'
      ],
      'Comparer, c’est mettre côte à côte. Une réponse avec seulement les différences ne rapporte que la moitié des points.'
    ),
    8: q(
      'Que met-on sur la feuille que l’on garde pendant un oral ?',
      ['Des mots-clés', 'Tout le texte rédigé', 'Rien du tout', 'Des dessins'],
      'Avec des phrases entières, on lit et on perd le jury. Quelques mots-clés suffisent pour garder le fil et regarder son public.'
    )
  }
};
