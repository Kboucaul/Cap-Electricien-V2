/**
 * Diagnostic express
 *
 * Appels de clients : questions, réponses, diagnostic et notation.
 */

IC.phone =
  '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>';
// Questions que l'on peut poser (toujours les mêmes) et réponses par défaut
const DQ = [
  [
    'quoi',
    "Qu'est-ce qui a sauté exactement : le disjoncteur général, un interrupteur différentiel ou un petit disjoncteur ?",
    "Rien n'a sauté, tout est levé dans le tableau."
  ],
  ['reset', 'Quand vous le remontez, il tient ou il redescend aussitôt ?', "Je n'ai rien eu à remonter."],
  [
    'quand',
    "Ça arrive à quel moment : tout de suite, au bout d'un moment, quand on allume quelque chose ?",
    "Je ne saurais pas vous dire, c'est comme ça depuis ce matin."
  ],
  [
    'zone',
    "C'est toute la maison qui est touchée, ou seulement une partie ?",
    'Juste ce dont je vous parle, le reste marche.'
  ],
  ['appareil', 'Quels appareils étaient en marche à ce moment-là ?', 'Rien de spécial, la vie normale.'],
  [
    'debranch',
    'Si vous débranchez tout sur ce circuit, est-ce que ça tient ?',
    "Je n'ai pas essayé, ça ne me paraît pas lié."
  ],
  [
    'meteo',
    "Est-ce que ça arrive surtout quand il pleut ou qu'il fait humide ?",
    "Non, je n'ai pas remarqué de lien avec la météo."
  ],
  ['travaux', 'Il y a eu des travaux, un perçage ou un nouvel appareil récemment ?', 'Non, rien de nouveau.'],
  [
    'odeur',
    'Vous sentez une odeur de brûlé, vous voyez des traces noires ou quelque chose qui chauffe ?',
    'Non, aucune odeur, rien de noirci.'
  ],
  [
    'bruit',
    'Vous entendez un bruit : claquement, grésillement, bourdonnement ?',
    'Non, pas de bruit particulier.'
  ],
  [
    'lumiere',
    "Les lumières baissent, clignotent ou sont plus fortes que d'habitude ?",
    "Non, l'éclairage est normal."
  ],
  ['voisins', 'Est-ce que vos voisins ont du courant ?', 'Oui, chez eux tout va bien.'],
  [
    'linky',
    "Qu'est-ce qui est écrit sur l'écran du compteur Linky ?",
    "L'écran défile normalement, je ne vois rien de spécial."
  ],
  ['heure', 'Ça se produit à une heure précise, la nuit par exemple ?', "Non, pas d'heure particulière."],
  ['picote', "Quelqu'un a ressenti un picotement en touchant un appareil ?", "Non, personne n'a rien senti."],
  ['age', "L'installation électrique date de quand ?", null]
];
const DFAM = {
  diff: 'différentiel',
  disj: 'disjoncteur',
  cut: 'coupure',
  lum: 'éclairage',
  ce: 'chauffe-eau',
  mot: 'moteur',
  cmd: 'commande',
  pri: 'prises',
  div: 'divers'
};
// Cas réels : fam, diag (bonne réponse), why (explication), fix (ce qu'on fait), calls (variantes d'appel), a (réponses)
const DCASES = [
  {
    fam: 'diff',
    diag: "Défaut d'isolement sur le circuit extérieur (humidité dans une prise ou un luminaire de jardin)",
    why: "Le différentiel ne saute que par temps humide : l'eau s'infiltre dans un appareillage extérieur et crée une fuite vers la terre.",
    fix: "Mesurer l'isolement des circuits extérieurs au mégohmmètre (500 V, ≥ 0,5 MΩ), remplacer l'appareillage abîmé par du matériel IP44 minimum, refaire l'étanchéité.",
    calls: [
      "Bonjour, mon différentiel n'arrête pas de sauter, c'est infernal !",
      "Allô ? Depuis l'automne, le courant saute dans une partie de la maison, plusieurs fois par semaine.",
      'Bonjour, chez moi le différentiel du bas déclenche régulièrement, souvent le matin.'
    ],
    a: {
      quoi: "C'est un des interrupteurs différentiels, celui de la rangée du bas.",
      reset: 'Il se remonte, puis ça recommence quelques heures après.',
      quand: 'Souvent la nuit ou tôt le matin.',
      meteo: "Ah oui… maintenant que vous le dites, c'est quand il pleut !",
      zone: 'Tout ce qui est sur ce différentiel est coupé : cuisine, salon et le jardin.',
      debranch: "J'ai débranché le frigo, ça a quand même sauté.",
      travaux: "On a mis des spots dans le jardin l'été dernier."
    }
  },
  {
    fam: 'diff',
    diag: "Défaut d'isolement dans le lave-linge (résistance de chauffe)",
    why: "Le déclenchement survient quand le lave-linge commence à chauffer l'eau : sa résistance laisse fuir du courant vers la carcasse, donc vers la terre.",
    fix: "Débrancher le lave-linge et tester : si ça tient, mesurer l'isolement de la résistance et la faire remplacer. L'installation, elle, est saine.",
    calls: [
      'Bonjour, à chaque lessive le courant saute dans la buanderie !',
      'Allô, le différentiel coupe quand je lance une machine, mais pas toujours tout de suite.',
      "Bonjour, j'ai un différentiel qui saute, je crois que c'est lié au lavage."
    ],
    a: {
      quoi: "C'est l'interrupteur différentiel, pas un petit disjoncteur.",
      reset: "Il remonte très bien, jusqu'à la prochaine lessive.",
      quand: 'Quelques minutes après le début du cycle, quand ça commence à chauffer.',
      appareil: 'Le lave-linge, en programme 40 ou 60 degrés.',
      debranch: 'Quand le lave-linge est débranché, plus aucun souci !',
      picote: 'Ma fille dit que la machine pique un peu quand on la touche pieds nus.'
    }
  },
  {
    fam: 'diff',
    diag: "Cumul des courants de fuite : trop d'appareils électroniques sur le même différentiel",
    why: 'Chaque appareil électronique (box, ordinateurs, télé, plaque à induction…) laisse fuir quelques mA vers la terre. Additionnés sur un seul différentiel, ils approchent les 30 mA et la moindre fuite en plus le fait sauter.',
    fix: 'Répartir les circuits sur plusieurs différentiels (8 circuits maximum par ID), utiliser un différentiel de type A ou Hi/Si pour les circuits informatiques.',
    calls: [
      'Bonjour, mon différentiel saute de temps en temps, sans raison !',
      "Allô, depuis que j'ai installé mon bureau à la maison, ça disjoncte au hasard.",
      'Bonjour, ça saute une ou deux fois par semaine, jamais au même moment.'
    ],
    a: {
      quoi: 'Un des différentiels, celui qui alimente presque toute la maison.',
      reset: 'Il remonte toujours sans problème.',
      quand: "N'importe quand, aucun lien avec ce qu'on fait.",
      appareil: 'Toujours la même chose : deux ordinateurs, la box, la télé, la plaque à induction…',
      debranch: "Si je débranche le bureau, c'est plus rare, mais ça arrive encore.",
      travaux: "On a ajouté deux ordinateurs et une imprimante l'an dernier.",
      age: "La maison est de 2008, le tableau n'a pas bougé depuis."
    }
  },
  {
    fam: 'diff',
    diag: 'Neutres mélangés entre deux circuits protégés par deux différentiels différents',
    why: "Le courant part par la phase d'un circuit et revient par le neutre d'un autre : chaque différentiel voit un déséquilibre, et les deux sautent ensemble.",
    fix: "Repérer les circuits modifiés et faire revenir chaque neutre sur son propre disjoncteur. Contrôler à l'ohmmètre (hors tension) qu'aucun neutre n'est relié à celui d'un autre circuit.",
    calls: [
      "Bonjour, depuis qu'on a refait le salon, deux différentiels sautent en même temps !",
      "Allô, quand j'allume la lumière du séjour, PAF, deux interrupteurs du tableau tombent.",
      'Bonjour, mon beau-frère a ajouté une applique et maintenant ça disjoncte.'
    ],
    a: {
      quoi: 'Deux interrupteurs différentiels sautent EN MÊME TEMPS !',
      reset: "Ils remontent, tant qu'on n'allume pas cette lumière.",
      quand: 'Pile quand on allume le plafonnier du salon.',
      travaux: "Oui, on a ajouté une applique, raccordée sur la boîte d'à côté.",
      zone: 'Les deux différentiels, donc la moitié de la maison.',
      debranch: "Il n'y a rien de branché, c'est juste la lumière."
    }
  },
  {
    fam: 'diff',
    diag: 'Différentiel de type AC inadapté pour la borne de recharge du véhicule',
    why: 'Le chargeur de la voiture produit des courants de fuite à composante continue : un différentiel de type AC les détecte mal et finit par déclencher (ou par ne plus protéger).',
    fix: "Remplacer par un différentiel de type A si la borne détecte le courant continu 6 mA, ou de type B sinon, comme l'exige la norme IRVE.",
    calls: [
      'Bonjour, la recharge de ma voiture fait sauter le courant !',
      "Allô, depuis que j'ai ma voiture électrique, le garage disjoncte la nuit.",
      "Bonjour, j'ai un problème avec ma borne : ça coupe pendant la charge."
    ],
    a: {
      quoi: "Le différentiel du garage, qui n'alimente que la borne.",
      quand: "Pendant la charge, souvent au bout d'une heure.",
      appareil: 'Uniquement la voiture qui charge.',
      debranch: 'Sans la voiture, rien ne saute jamais.',
      travaux: "La borne a été installée par un ami, avec un différentiel 30 mA classique que j'avais.",
      heure: 'La nuit, pendant la recharge en heures creuses.'
    }
  },
  {
    fam: 'diff',
    diag: "Défaut sur l'interrupteur différentiel lui-même ou sur le câblage du peigne",
    why: "Le différentiel saute même avec tous ses disjoncteurs ouverts : le défaut ne vient d'aucun circuit, il est entre l'ID et les disjoncteurs, ou dans l'ID.",
    fix: "Contrôler le peigne et les serrages, mesurer l'isolement entre l'ID et les disjoncteurs, tester l'ID (bouton test, appareil de contrôle) et le remplacer s'il est défectueux.",
    calls: [
      "Bonjour, j'ai un différentiel qui refuse de rester levé !",
      "Allô, je n'arrive plus à remonter un interrupteur dans mon tableau.",
      'Bonjour, un différentiel redescend tout de suite, même tout coupé.'
    ],
    a: {
      quoi: 'Un interrupteur différentiel.',
      reset: "Il redescend aussitôt, même quand j'ai baissé tous les petits disjoncteurs en dessous.",
      debranch: "J'ai tout débranché et tout baissé, il ne tient toujours pas.",
      odeur: 'Il y a une petite trace noire sur la barre de cuivre en haut.',
      age: 'Le tableau a été refait il y a 15 ans.'
    }
  },
  {
    fam: 'diff',
    diag: "Absence de terre sur la prise et appareil en défaut d'isolement",
    why: "La carcasse de l'appareil est sous tension, mais sans conducteur de terre le courant de défaut ne peut pas partir : le différentiel ne voit rien… jusqu'à ce qu'un corps fasse le chemin.",
    fix: "Couper le circuit, vérifier la continuité du conducteur de protection jusqu'à la barrette de terre et mesurer la prise de terre (≤ 100 Ω avec un ID 30 mA). Faire réparer l'appareil.",
    calls: [
      'Bonjour, je prends des petites décharges en touchant ma machine à laver !',
      "Allô, le frigo me pique les doigts quand je le touche, c'est normal ?",
      'Bonjour, mon fils dit que le four le chatouille…'
    ],
    a: {
      quoi: "Rien n'a sauté, justement !",
      picote: 'Oui, ça picote, surtout pieds nus sur le carrelage.',
      travaux: 'On a changé la prise de la cuisine nous-mêmes le mois dernier.',
      age: "La maison date des années 60, l'électricité a été un peu bricolée.",
      debranch: 'Débranché, plus rien évidemment.'
    }
  },
  {
    fam: 'diff',
    diag: "Déclenchements intempestifs dus aux surtensions d'orage",
    why: "Les surtensions de foudre font fuir un bref courant à travers les filtres des appareils : un différentiel standard déclenche sans qu'il y ait de défaut.",
    fix: 'Installer un parafoudre en tête de tableau et un différentiel de type « Si » (haute immunité) sur les circuits sensibles.',
    calls: [
      'Bonjour, à chaque orage tout se coupe chez moi !',
      "Allô, dès qu'il y a de l'orage, le courant saute, même de loin.",
      "Bonjour, on vit à la campagne et l'orage fait tout disjoncter."
    ],
    a: {
      quoi: 'Un ou deux différentiels, jamais les mêmes.',
      reset: 'Ça se remonte tout de suite et ça tient.',
      meteo: "Uniquement quand il y a de l'orage, même si l'éclair tombe loin.",
      quand: 'Pendant les orages, sinon jamais.',
      voisins: 'Les voisins aussi ont des coupures pendant les orages.'
    }
  },
  {
    fam: 'disj',
    diag: "Surcharge du circuit prises de la cuisine (trop d'appareils puissants en même temps)",
    why: "Le petit disjoncteur ne saute qu'au bout de quelques secondes, quand plusieurs appareils puissants fonctionnent ensemble : c'est son déclencheur thermique qui protège le câble.",
    fix: 'Répartir les appareils : la norme prévoit des circuits spécialisés (four, lave-vaisselle, lave-linge) et 6 prises maximum sur le circuit du plan de travail.',
    calls: [
      'Bonjour, le matin quand je prépare le petit-déjeuner, ça disjoncte !',
      'Allô, dans la cuisine ça coupe tout le temps quand on cuisine.',
      'Bonjour, un disjoncteur de la cuisine saute plusieurs fois par jour.'
    ],
    a: {
      quoi: 'Un petit disjoncteur, celui marqué « prises cuisine ».',
      reset: 'Il se remonte, ça tient tant que je ne rallume pas tout.',
      quand: 'Au bout de quelques secondes, quand tout tourne en même temps.',
      appareil: 'La bouilloire, le grille-pain et le micro-ondes, en même temps.',
      debranch: 'Avec un seul appareil à la fois, ça tient.',
      odeur: 'Non, rien de brûlé.'
    }
  },
  {
    fam: 'disj',
    diag: 'Court-circuit dans un câble abîmé par un perçage',
    why: 'Le disjoncteur saute instantanément au réarmement, même sans rien de branché : la vis ou le clou a mis la phase et le neutre en contact dans le mur.',
    fix: 'Laisser le disjoncteur baissé, localiser le câble endommagé (ohmmètre phase-neutre hors tension), le remplacer ou ajouter une boîte de dérivation accessible.',
    calls: [
      "Bonjour, j'ai voulu poser une étagère et maintenant tout un circuit est coupé !",
      'Allô, depuis ce midi un disjoncteur ne veut plus remonter.',
      "Bonjour, il y a eu un « clac » et depuis la chambre n'a plus de courant."
    ],
    a: {
      quoi: 'Un petit disjoncteur, celui de la chambre.',
      reset: 'Il redescend immédiatement, avec un petit claquement.',
      travaux: "J'ai percé le mur pour une étagère, juste au-dessus de la prise…",
      debranch: "J'ai tout débranché, il ne tient toujours pas.",
      odeur: 'Il y avait un peu de fumée qui sortait du trou de la cheville.'
    }
  },
  {
    fam: 'disj',
    diag: "Dépassement de la puissance souscrite (le disjoncteur d'abonné coupe)",
    why: "C'est le disjoncteur général (ou le Linky) qui coupe quand la puissance appelée dépasse l'abonnement : toute la maison s'éteint, puis on peut relancer.",
    fix: 'Délester (ne pas tout lancer en même temps) ou demander une puissance souscrite plus élevée. Un délesteur peut couper le chauffage automatiquement.',
    calls: [
      "Bonjour, plusieurs fois par jour tout s'éteint chez moi !",
      'Allô, chaque soir vers 19 h toute la maison se coupe.',
      'Bonjour, en hiver, la maison entière disjoncte quand on cuisine.'
    ],
    a: {
      quoi: "Le gros disjoncteur gris, celui d'EDF, en haut.",
      reset: "Il se remonte, ça tient jusqu'à ce qu'on rallume tout.",
      zone: 'Toute la maison, absolument tout.',
      appareil: "Les radiateurs, le four et les plaques, à l'heure du repas.",
      linky: 'Il y a écrit « dépassement » ou quelque chose comme ça.',
      heure: 'Le soir, quand tout le monde cuisine et que les radiateurs sont à fond.'
    }
  },
  {
    fam: 'disj',
    diag: 'Circuit sous-dimensionné : la plaque de cuisson est sur un disjoncteur et un câble trop faibles',
    why: 'La plaque (7 kW environ) demande un circuit spécialisé en 6 mm² protégé par 32 A en monophasé. Sur un 20 A, le disjoncteur protège le câble en déclenchant.',
    fix: 'Créer un circuit plaque conforme : câble 6 mm², disjoncteur 32 A, sans augmenter le calibre sur le câble existant !',
    calls: [
      "Bonjour, ma nouvelle plaque fait disjoncter dès que j'allume trois feux !",
      "Allô, j'ai changé de plaque de cuisson et ça coupe tout le temps.",
      "Bonjour, ma plaque à induction s'arrête en pleine cuisson."
    ],
    a: {
      quoi: 'Le petit disjoncteur de la plaque, marqué 20 A.',
      quand: "Quand j'allume plusieurs foyers à fond.",
      appareil: 'Uniquement la plaque de cuisson.',
      travaux: "J'ai remplacé l'ancienne plaque gaz-électrique par une plaque à induction.",
      odeur: 'La prise de la plaque est un peu tiède après la cuisson.'
    }
  },
  {
    fam: 'cut',
    diag: 'Panne du réseau de distribution (Enedis)',
    why: 'Plus de courant du tout et les voisins non plus : le problème est en amont du compteur, sur le réseau public.',
    fix: "Ne rien démonter : appeler le dépannage Enedis (numéro sur la facture), vérifier l'information de coupure en ligne.",
    calls: [
      "Bonjour, je n'ai plus de courant du tout, plus rien ne marche !",
      "Allô, c'est le noir complet chez moi, vous pouvez venir ?",
      'Bonjour, tout est coupé depuis une heure.'
    ],
    a: {
      quoi: "Rien n'a sauté, tout est en haut dans le tableau.",
      zone: 'Toute la maison, même le compteur.',
      voisins: 'Non… la rue entière est dans le noir en fait.',
      linky: "L'écran du compteur est complètement éteint.",
      meteo: 'Il y a eu beaucoup de vent cette nuit.'
    }
  },
  {
    fam: 'cut',
    diag: 'Coupure du neutre (neutre desserré sur un circuit)',
    why: "La phase arrive encore (le tournevis testeur s'allume), mais le retour par le neutre est coupé : aucun courant ne peut circuler et rien ne marche sur ce circuit.",
    fix: 'Couper, chercher le neutre desserré (au disjoncteur, dans une boîte de dérivation ou dans une prise en repiquage) et le resserrer ou refaire la connexion.',
    calls: [
      "Bonjour, plusieurs prises ne marchent plus, mais rien n'a disjoncté !",
      'Allô, la moitié de mes prises est morte et pourtant le tableau est normal.',
      "Bonjour, j'ai une pièce sans courant, je ne comprends pas."
    ],
    a: {
      quoi: "Rien n'a sauté, tout est levé.",
      zone: 'Les prises du salon et de la chambre, celles qui sont sur le même disjoncteur.',
      travaux: "J'ai déplacé une prise dans le salon la semaine dernière.",
      lumiere: "La lumière marche, c'est seulement les prises.",
      odeur: "La prise qu'on a déplacée est un peu noircie."
    }
  },
  {
    fam: 'cut',
    diag: 'Coupure du neutre en triphasé : déséquilibre et surtension',
    why: "En triphasé, si le neutre commun est coupé, les phases se « répartissent » la tension : certaines pièces reçoivent près de 400 V (ampoules très fortes, appareils qui grillent), d'autres trop peu.",
    fix: "COUPER immédiatement le disjoncteur général. Contrôler et resserrer le neutre à l'arrivée (ou appeler Enedis si c'est en amont). Faire vérifier les appareils.",
    calls: [
      'Bonjour, au secours, mes ampoules sont super fortes et la télé vient de griller !',
      "Allô, il se passe un truc bizarre : certaines lumières sont très fortes, d'autres faibles.",
      'Bonjour, la box a fumé et les lampes de la cuisine clignotent.'
    ],
    a: {
      lumiere: "Oui ! Dans le salon c'est éblouissant, dans la cuisine c'est tout faible.",
      odeur: 'La box et le chargeur ont dégagé une odeur de brûlé.',
      zone: 'Toute la maison, mais pas pareil partout.',
      linky: "C'est un compteur triphasé, il affiche des choses normales.",
      quoi: "Rien n'a sauté, justement !",
      bruit: 'Le frigo fait un bruit bizarre.'
    }
  },
  {
    fam: 'cut',
    diag: "Disjoncteur d'abonné déclenché après un défaut, puis réarmé correctement",
    why: "Le disjoncteur général coupe tout ; s'il se réarme et tient, c'était un défaut passager ou un dépassement ponctuel.",
    fix: 'Réarmer, puis relancer les circuits un par un en observant : si un circuit refait sauter, chercher le défaut sur celui-ci.',
    calls: [
      "Bonjour, je rentre de vacances et je n'ai plus de courant !",
      'Allô, plus de courant ce matin, mais le voisin en a.',
      'Bonjour, tout est coupé chez moi, que dois-je faire ?'
    ],
    a: {
      quoi: "Le gros disjoncteur du haut, celui de l'abonnement, est baissé.",
      reset: "Je viens de le relever pendant qu'on parle… et tout remarche !",
      voisins: 'Oui, eux ont du courant.',
      linky: "L'écran est normal.",
      zone: 'Toute la maison.'
    }
  },
  {
    fam: 'lum',
    diag: 'Lampes grillées (le télérupteur fonctionne)',
    why: "On entend le télérupteur claquer à chaque appui : la commande fonctionne, c'est la partie « puissance » qui ne suit pas, le plus souvent les lampes elles-mêmes.",
    fix: 'Changer les lampes (hors tension). Si ça ne suffit pas, mesurer la tension en sortie du contact 1-2 du télérupteur.',
    calls: [
      "Bonjour, la lumière du couloir ne s'allume plus !",
      "Allô, dans l'escalier, plus de lumière, pourtant on entend le clic.",
      'Bonjour, mon couloir est dans le noir depuis hier.'
    ],
    a: {
      bruit: 'Oui, on entend un « clac » dans le tableau à chaque appui !',
      quoi: "Rien n'a sauté.",
      lumiere: 'Les autres lumières de la maison sont normales.',
      zone: 'Juste le couloir.',
      travaux: 'Non, mais les ampoules ont plus de dix ans.'
    }
  },
  {
    fam: 'lum',
    diag: 'Bouton poussoir coincé : la bobine du télérupteur est alimentée en permanence',
    why: 'Un poussoir bloqué en position appuyée alimente la bobine sans arrêt : le télérupteur claque en boucle ou chauffe, et la lumière ne se commande plus.',
    fix: "Couper le circuit, chercher le poussoir bloqué (souvent le plus utilisé ou un poussoir extérieur), le débloquer ou le remplacer. Vérifier que la bobine n'a pas brûlé.",
    calls: [
      'Bonjour, mon télérupteur fait un bruit bizarre dans le tableau !',
      "Allô, ça bourdonne dans le tableau et la lumière de l'entrée ne répond plus.",
      "Bonjour, la lumière du couloir reste allumée, on n'arrive plus à l'éteindre."
    ],
    a: {
      bruit: 'Ça bourdonne en continu, et le télérupteur est chaud.',
      quand: 'Depuis que les enfants ont joué dans le couloir.',
      lumiere: 'La lumière du couloir reste allumée en permanence.',
      odeur: 'Il y a une petite odeur de chaud près du tableau.'
    }
  },
  {
    fam: 'lum',
    diag: 'Bobine du télérupteur coupée (ou fil de commande coupé)',
    why: "Aucun claquement quand on appuie : la commande n'agit plus. Si les poussoirs envoient bien la phase, c'est la bobine qui est coupée.",
    fix: "Mesurer la tension aux bornes A1-A2 pendant l'appui : présente → bobine HS, remplacer le télérupteur ; absente → fil de commande coupé ou poussoir défectueux.",
    calls: [
      "Bonjour, plus rien ne se passe quand j'appuie sur les boutons du couloir !",
      "Allô, les poussoirs de l'escalier ne font plus rien.",
      "Bonjour, l'éclairage de la cage d'escalier ne fonctionne plus."
    ],
    a: {
      bruit: 'Non, aucun bruit dans le tableau quand on appuie.',
      quoi: "Rien n'a sauté.",
      odeur: "Le télérupteur a l'air un peu noirci sur le côté.",
      zone: "Seulement ce circuit d'éclairage.",
      lumiere: 'Les autres lumières vont bien.'
    }
  },
  {
    fam: 'lum',
    diag: 'Interrupteur qui coupe le neutre au lieu de la phase',
    why: "Interrupteur éteint, la douille reste reliée à la phase : on peut s'électriser en changeant l'ampoule. Les LED gardent parfois une faible lueur.",
    fix: "Inverser les conducteurs : la phase doit arriver sur l'interrupteur et le neutre directement sur le luminaire. Contrôler au VAT.",
    calls: [
      "Bonjour, j'ai pris une décharge en changeant une ampoule, pourtant c'était éteint !",
      "Allô, j'ai senti un choc dans la main en touchant la douille, interrupteur coupé.",
      "Bonjour, mon testeur s'allume sur la douille alors que l'interrupteur est éteint."
    ],
    a: {
      picote: "Oui, moi, en changeant l'ampoule interrupteur éteint !",
      travaux: 'Mon voisin a refait le plafonnier de la chambre le mois dernier.',
      lumiere: 'Avec les LED, il y a une très légère lueur même éteint.',
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'lum',
    diag: "Lueur des LED due à l'interrupteur à voyant lumineux",
    why: "Le petit voyant de l'interrupteur laisse passer un très faible courant à travers la lampe : une ampoule à incandescence ne le voyait pas, une LED s'allume faiblement.",
    fix: 'Remplacer par un interrupteur sans voyant (ou à voyant avec neutre), ou ajouter un compensateur aux bornes de la lampe.',
    calls: [
      'Bonjour, mes nouvelles ampoules LED restent un peu allumées la nuit !',
      "Allô, depuis que j'ai mis des LED, la lumière ne s'éteint jamais complètement.",
      'Bonjour, ma lampe LED clignote faiblement quand elle est éteinte.'
    ],
    a: {
      lumiere: "Une faible lueur, ou un petit clignotement, quand c'est éteint.",
      travaux: 'On a juste remplacé les ampoules classiques par des LED.',
      quoi: "Rien n'a sauté.",
      picote: "Non, personne n'a rien senti."
    }
  },
  {
    fam: 'lum',
    diag: 'Variateur non compatible avec les lampes LED',
    why: 'Beaucoup de variateurs anciens sont prévus pour des lampes à incandescence : avec des LED, la lumière grésille, scintille ou ne descend pas.',
    fix: 'Installer un variateur compatible LED (et des lampes « dimmables »), régler son seuil minimum.',
    calls: [
      'Bonjour, mes LED clignotent et grésillent dans le salon !',
      'Allô, la lumière du séjour fait des stroboscopes.',
      'Bonjour, mes spots LED font un bruit et scintillent.'
    ],
    a: {
      lumiere: 'Ça scintille surtout quand je baisse la lumière.',
      bruit: 'On entend un petit grésillement dans les spots.',
      travaux: 'On a mis des spots LED à la place des halogènes, sur le même variateur.',
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'lum',
    diag: 'Minuterie réglée en marche forcée (ou poussoir bloqué)',
    why: "Une minuterie en position « marche forcée » (ou un poussoir coincé) maintient l'éclairage allumé en permanence.",
    fix: 'Remettre le sélecteur de la minuterie sur « auto » et vérifier les poussoirs.',
    calls: [
      "Bonjour, l'éclairage de l'escalier de l'immeuble reste allumé jour et nuit !",
      "Allô, dans la cage d'escalier la lumière ne s'éteint plus.",
      'Bonjour, la minuterie du hall ne coupe plus.'
    ],
    a: {
      lumiere: "C'est allumé en permanence, même en pleine nuit.",
      travaux: "Le technicien de l'ascenseur est passé dans le local technique hier.",
      bruit: 'Non, rien.',
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'lum',
    diag: 'Réglage crépusculaire du détecteur (seuil de luminosité)',
    why: "Le détecteur n'allume que sous un certain niveau de luminosité : mal réglé, il s'allume en plein jour ou ne s'allume jamais.",
    fix: 'Régler le potentiomètre de luminosité (lux) et la temporisation du détecteur.',
    calls: [
      "Bonjour, l'éclairage de mon entrée s'allume en plein jour !",
      "Allô, mon détecteur extérieur ne s'allume plus le soir.",
      "Bonjour, le projecteur du jardin fait n'importe quoi."
    ],
    a: {
      quand: 'Il réagit bien aux passages, mais pas au bon moment de la journée.',
      travaux: "J'ai nettoyé le détecteur et touché aux petites molettes.",
      lumiere: "Le reste de l'éclairage est normal.",
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'ce',
    diag: 'Contacteur jour/nuit resté sur la position 0',
    why: "Le sélecteur du contacteur jour/nuit a trois positions : 0 (arrêt), Auto (heures creuses) et I (marche forcée). Sur 0, le chauffe-eau n'est plus jamais alimenté.",
    fix: 'Remettre le contacteur sur Auto. Vérifier que le Linky pilote bien le contact heures creuses.',
    calls: [
      "Bonjour, je n'ai plus d'eau chaude depuis deux jours !",
      "Allô, mon ballon d'eau chaude reste froid.",
      "Bonjour, plus d'eau chaude depuis le passage de l'électricien."
    ],
    a: {
      quoi: "Rien n'a sauté.",
      travaux: 'Un électricien est venu remplacer une prise dans le tableau, avant-hier.',
      heure: 'Normalement le ballon chauffe la nuit.',
      linky: 'Il affiche bien les heures creuses.',
      odeur: 'Non, rien.'
    }
  },
  {
    fam: 'ce',
    diag: 'Résistance du chauffe-eau hors service',
    why: "Même en marche forcée, le ballon ne chauffe pas alors que le contacteur colle : c'est la résistance (ou le thermostat) du chauffe-eau qui est en cause.",
    fix: "Mesurer la tension aux bornes du chauffe-eau (230 V présent ?) puis la résistance à l'ohmmètre (≈ 17 Ω pour 3 000 W). Remplacer la résistance si elle est coupée.",
    calls: [
      "Bonjour, l'eau de la douche est froide même la journée !",
      'Allô, mon cumulus ne chauffe plus du tout.',
      'Bonjour, eau froide au robinet depuis hier.'
    ],
    a: {
      quoi: "Rien n'a sauté.",
      travaux: "J'ai mis le contacteur sur « I » pour forcer, ça ne change rien.",
      bruit: "On entend le contacteur claquer le soir, comme d'habitude.",
      age: "Le chauffe-eau a 14 ans, l'eau est très calcaire ici."
    }
  },
  {
    fam: 'ce',
    diag: 'Thermostat de sécurité du chauffe-eau déclenché',
    why: 'Le thermostat a un bouton de sécurité qui coupe en cas de surchauffe : il faut le réarmer, mais aussi comprendre pourquoi il a déclenché (thermostat déréglé, calcaire).',
    fix: "Couper le circuit, réarmer le bouton de sécurité du thermostat, vérifier le réglage et l'entartrage. S'il redéclenche, remplacer le thermostat.",
    calls: [
      "Bonjour, l'eau était brûlante hier et ce matin plus d'eau chaude !",
      "Allô, plus d'eau chaude après une période où elle était très chaude.",
      'Bonjour, mon ballon ne chauffe plus, il faisait un bruit de bouilloire avant.'
    ],
    a: {
      quoi: "Rien n'a sauté dans le tableau.",
      bruit: 'Le ballon faisait comme une bouilloire ces derniers jours.',
      heure: 'Ça chauffe la nuit en heures creuses normalement.',
      age: "Le ballon a une dizaine d'années."
    }
  },
  {
    fam: 'ce',
    diag: 'Contact heures creuses du Linky non raccordé ou non programmé',
    why: 'Le contacteur jour/nuit est commandé par le contact sec du compteur (C1-C2). Après un changement de compteur, ce contact peut ne pas être raccordé ou programmé.',
    fix: "Vérifier le raccordement C1-C2 au contacteur jour/nuit et demander au fournisseur d'activer le pilotage heures creuses.",
    calls: [
      "Bonjour, depuis qu'on m'a posé le Linky, plus d'eau chaude !",
      'Allô, le ballon ne chauffe plus la nuit depuis le changement de compteur.',
      "Bonjour, mon eau chaude ne marche qu'en marche forcée."
    ],
    a: {
      travaux: "Enedis a remplacé l'ancien compteur par un Linky la semaine dernière.",
      heure: 'Avant ça chauffait la nuit, maintenant plus jamais en automatique.',
      linky: "L'écran affiche un tarif de base, je ne vois pas d'heures creuses.",
      quoi: "Rien n'a sauté."
    }
  },
  {
    fam: 'mot',
    diag: "Manque d'une phase (fusible fondu) : le moteur ronfle",
    why: 'Un moteur triphasé alimenté par deux phases seulement ne démarre pas : il ronfle, chauffe, et le relais thermique finit par déclencher.',
    fix: 'Couper, contrôler les fusibles aM du sectionneur (ohmmètre ou voyant de fusion), chercher pourquoi il a fondu, mesurer les trois tensions entre phases.',
    calls: [
      "Bonjour, le compresseur de l'atelier ronfle mais ne tourne pas !",
      'Allô, la pompe fait un bourdonnement et le thermique saute.',
      'Bonjour, ma machine ne démarre plus, elle grogne.'
    ],
    a: {
      bruit: 'Un gros bourdonnement, puis ça coupe tout seul.',
      quoi: 'Le relais thermique de la machine déclenche après quelques secondes.',
      odeur: 'Le moteur sent le chaud.',
      travaux: "Hier il y a eu un gros « clac » dans l'armoire.",
      zone: 'Seulement cette machine.'
    }
  },
  {
    fam: 'mot',
    diag: "Deux phases inversées : le moteur tourne à l'envers",
    why: "Le sens de rotation dépend de l'ordre des phases. Après un raccordement, un déménagement de machine ou une intervention, deux phases ont été croisées.",
    fix: "Couper, consigner, permuter deux phases (et seulement deux) à l'arrivée du moteur. Vérifier avec un contrôleur d'ordre des phases.",
    calls: [
      "Bonjour, depuis qu'on a déplacé la machine, la pompe ne pompe plus !",
      "Allô, le tapis roulant part dans l'autre sens !",
      "Bonjour, le ventilateur de l'atelier souffle à l'envers."
    ],
    a: {
      travaux: "On a déménagé la machine à l'autre bout de l'atelier et rebranché la prise.",
      bruit: 'Non, il tourne normalement, sans bruit.',
      quoi: "Rien n'a sauté, il tourne bien.",
      zone: 'Seulement cette machine.'
    }
  },
  {
    fam: 'mot',
    diag: 'Relais thermique qui protège un moteur en surcharge mécanique',
    why: 'Le moteur force (pompe colmatée, roulements usés, courroie trop tendue) : son courant dépasse le réglage et le relais thermique déclenche après un moment.',
    fix: 'Mesurer le courant à la pince et le comparer à la plaque signalétique. Chercher la cause mécanique avant de toucher au réglage du relais.',
    calls: [
      'Bonjour, le relais thermique de ma pompe saute tous les après-midi !',
      "Allô, la machine s'arrête toute seule au bout d'une heure.",
      'Bonjour, le thermique déclenche de plus en plus souvent.'
    ],
    a: {
      quoi: 'Le relais thermique, on le réarme avec le bouton bleu.',
      quand: 'Après une ou deux heures de fonctionnement.',
      bruit: "La pompe fait plus de bruit qu'avant, comme si elle forçait.",
      odeur: 'Le moteur est très chaud au toucher.',
      reset: 'Il se réarme quand le moteur a refroidi.'
    }
  },
  {
    fam: 'mot',
    diag: 'Protection thermique du moteur de volet roulant (moteur trop sollicité)',
    why: "Le moteur tubulaire a une protection thermique interne : après plusieurs manœuvres d'affilée, il s'arrête le temps de refroidir.",
    fix: 'Attendre 15 à 20 minutes. Si ça arrive souvent, vérifier que le volet ne force pas (coulisses, lames, fins de course).',
    calls: [
      'Bonjour, mon volet roulant ne répond plus !',
      "Allô, le volet s'est arrêté en plein milieu.",
      'Bonjour, les enfants ont joué avec le volet et il ne marche plus.'
    ],
    a: {
      quand: "Après l'avoir monté et descendu plusieurs fois de suite.",
      quoi: "Rien n'a sauté.",
      reset: "Rien à réarmer, mais tout à l'heure il refonctionnait un peu.",
      bruit: "Aucun bruit quand j'appuie."
    }
  },
  {
    fam: 'cmd',
    diag: 'Auto-maintien défaillant (contact 13-14 ou son fil)',
    why: "Le moteur tourne tant qu'on garde le doigt sur Marche, puis s'arrête : le contact d'auto-maintien 13-14, en parallèle sur le bouton Marche, ne fait plus son travail.",
    fix: "Contrôler à l'ohmmètre le contact 13-14 (contacteur collé à la main, hors tension) et ses fils. Remplacer le bloc de contacts auxiliaires.",
    calls: [
      "Bonjour, ma machine s'arrête dès que je lâche le bouton marche !",
      'Allô, je dois rester appuyé sur le vert pour que ça tourne.',
      "Bonjour, le tapis s'arrête quand on relâche le bouton."
    ],
    a: {
      quand: "Tant que j'appuie ça tourne, dès que je lâche ça s'arrête.",
      travaux: 'On a changé le bloc de contacts du contacteur le mois dernier.',
      bruit: "Le contacteur colle bien quand j'appuie.",
      quoi: 'Rien ne saute.'
    }
  },
  {
    fam: 'cmd',
    diag: 'Contacteur qui vibre : bobine mal alimentée ou noyau encrassé',
    why: 'Un contacteur qui bourdonne fort ou « bat » reçoit une tension trop faible, a une bobine de mauvaise tension, ou son noyau magnétique est sale ou cassé (spire de Frager).',
    fix: 'Mesurer la tension aux bornes A1-A2, vérifier la tension de la bobine (marquée dessus), nettoyer le noyau ou remplacer le contacteur.',
    calls: [
      "Bonjour, un contacteur fait un bruit terrible dans l'armoire !",
      'Allô, ça vibre très fort dans le coffret de la pompe.',
      'Bonjour, le contacteur du moteur claque et vibre.'
    ],
    a: {
      bruit: 'Un bourdonnement très fort, et parfois il claque plusieurs fois.',
      travaux: 'On a remplacé la bobine par une de récupération.',
      odeur: 'La bobine est très chaude.',
      quoi: 'Rien ne saute.'
    }
  },
  {
    fam: 'pri',
    diag: 'Mauvais serrage dans la prise : la borne chauffe',
    why: 'Une connexion desserrée présente une résistance : au passage du courant elle chauffe, noircit le plastique et peut provoquer un incendie.',
    fix: 'Couper le circuit, démonter la prise, refaire les connexions (dénudage, serrage), remplacer la prise noircie et contrôler les conducteurs.',
    calls: [
      'Bonjour, ma prise de salon est toute noire autour des trous !',
      'Allô, une prise sent le plastique fondu.',
      'Bonjour, la prise du radiateur est brûlante.'
    ],
    a: {
      odeur: "Oui, ça sent le plastique chaud et c'est noirci.",
      appareil: "Un radiateur d'appoint de 2 000 W y est branché tout l'hiver.",
      quoi: "Rien n'a sauté.",
      bruit: 'Ça grésille un peu quand je branche.'
    }
  },
  {
    fam: 'pri',
    diag: 'Fil desserré dans une prise du repiquage : les prises suivantes ne sont plus alimentées',
    why: 'En repiquage, chaque prise alimente la suivante : une connexion desserrée dans une prise coupe toutes celles qui sont après elle.',
    fix: 'Mesurer la tension prise par prise : la première sans tension indique que le défaut est juste avant, dans la dernière prise qui fonctionne. Refaire les connexions.',
    calls: [
      'Bonjour, dans ma chambre, deux prises sur trois ne marchent plus !',
      'Allô, les prises du fond du salon sont mortes.',
      'Bonjour, les prises près de la fenêtre ne donnent plus rien.'
    ],
    a: {
      quoi: "Rien n'a sauté.",
      zone: 'Les prises du fond ; la première près de la porte marche encore.',
      travaux: "J'ai branché et débranché souvent l'aspirateur sur la première prise.",
      odeur: 'La première prise est un peu tiède.'
    }
  },
  {
    fam: 'div',
    diag: 'Transformateur de sonnette hors service',
    why: "Le carillon est alimenté en très basse tension par un petit transformateur modulaire : s'il est coupé, plus rien ne sonne alors que le bouton est bon.",
    fix: 'Mesurer la tension au secondaire du transformateur (8 à 12 V) : absente avec 230 V au primaire → remplacer le transformateur.',
    calls: [
      'Bonjour, ma sonnette ne sonne plus !',
      "Allô, les gens sonnent et on n'entend rien.",
      'Bonjour, le carillon de la porte ne marche plus.'
    ],
    a: {
      quoi: "Rien n'a sauté.",
      odeur: 'Le petit module de la sonnette dans le tableau est tout jauni.',
      meteo: 'Non, même par beau temps.',
      bruit: 'Plus aucun son, même pas un petit bruit.'
    }
  }
];
// Personnages (pour varier les appels)
const DPERS = [
  ['Mme Martin', 'maison de 1985', 'La maison date de 1985.'],
  [
    'M. Bernard',
    'appartement des années 70',
    'L’immeuble est des années 70, le tableau a été refait en 2005.'
  ],
  ['Mme Dubois', 'pavillon de 2012', 'La maison est de 2012.'],
  ['M. Petit', 'longère rénovée', 'On a tout rénové en 2018.'],
  ['Mme Robert', 'maison de ville de 1960', 'Elle date de 1960, l’électricité a été refaite partiellement.'],
  ['M. Richard', 'atelier de menuiserie', 'L’atelier a été câblé en 1998.'],
  ['Mme Durand', 'appartement neuf', 'L’appartement a 3 ans.'],
  ['M. Moreau', 'ferme rénovée', 'On a refait l’électricité il y a 10 ans.'],
  ['Mme Laurent', 'maison de 1978', 'La maison est de 1978.'],
  ['M. Simon', 'petite usine agroalimentaire', 'L’installation date de 2001.'],
  ['Mme Michel', 'maison avec jardin', 'La maison a une trentaine d’années.'],
  ['M. Lefebvre', 'garage automobile', 'Le garage est câblé depuis 1995.']
];
const DSC = DCASES.flatMap((c, ci) => c.calls.map((call, k) => ({ ci, k, call })));

function diagHome(back = home) {
  carnetAtelier('depannage');
  const st = S.diag || (S.diag = { n: 0, ok: 0, perfect: 0, done: {} }),
    seenOf = L => L.filter(x => st.done[x.ci + '-' + x.k]).length,
    pc = Math.round((Object.keys(st.done).length / DSC.length) * 100);
  app.innerHTML = `<div class="wrap dxh" style="--c:#5e35b1;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="dxh-hero"><div class="dxh-ph" aria-hidden="true"><span>${ic('phone')}</span></div><div><h2>Diagnostic express</h2><p>Un client appelle et décrit sa panne avec ses mots. Pose toutes les questions que tu veux, et trouve la panne avant de prendre la route.</p></div></header>
 <div class="dxh-stats"><div><b>${st.n}</b><small>appels</small></div><div><b>${st.ok}</b><small>bons diagnostics</small></div><div><b>${st.perfect || 0}</b><small>★★★</small></div><div><b>${pc} %</b><small>des ${DSC.length} cas</small></div></div>
 <button class="dxh-go" id="go"><span class="dxh-ring">${ic('phone')}</span><span><b>Décrocher le téléphone</b><small>Un appel au hasard, tous niveaux</small></span></button>
 <h3 class="cab-h">Par niveau</h3><div class="dlevels">${DLVL.map((n, i) => {
   const cs = DCASES.map((c, ci) => [c, ci]).filter(([c]) => c.lvl === i + 1),
     seen = cs.filter(([, ci]) => Object.keys(st.done).some(k => k.startsWith(ci + '-'))).length;
   return `<button class="dlv l${i + 1}" data-l="${i + 1}"><b>${n}</b><small>${seen}/${cs.length} pannes vues</small><span class="dots">${'●'.repeat(i + 1)}${'○'.repeat(3 - i)}</span></button>`;
 }).join('')}</div>
 <h3 class="cab-h">Par famille de pannes</h3><div class="dxh-fams">${Object.entries(DFAM)
   .map(([k, n]) => {
     const L = DSC.filter(x => DCASES[x.ci].fam === k),
       sn = seenOf(L);
     return `<button data-f="${k}"><b>${n.charAt(0).toUpperCase() + n.slice(1)}</b><small>${sn}/${L.length}</small><i style="--p:${Math.round((sn / L.length) * 100)}"></i></button>`;
   })
   .join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  const me = () => diagHome(back);
  $('#go').onclick = () => go(() => diagCall(null, me));
  $$('[data-l]').forEach(b => (b.onclick = () => go(() => diagCall(null, me, +b.dataset.l))));
  if (!isPro())
    $$('[data-l]').forEach(b => +b.dataset.l > FREE.diagLevel && lockBtn(b, 'ce niveau de diagnostic', me));
  $$('[data-f]').forEach(b => (b.onclick = () => go(() => diagCall(b.dataset.f, me))));
}
// Intitulés courts des questions (les « indices »)
const DQS = {
  quoi: "Qu'est-ce qui a sauté ?",
  reset: 'Ça se réarme ?',
  quand: 'À quel moment ?',
  zone: 'Toute la maison ?',
  appareil: 'Quels appareils ?',
  debranch: 'Et en débranchant tout ?',
  meteo: 'Lié à la pluie ?',
  travaux: 'Des travaux récents ?',
  odeur: 'Odeur, traces, chaleur ?',
  bruit: 'Un bruit ?',
  lumiere: 'Et les lumières ?',
  voisins: 'Et chez les voisins ?',
  linky: "L'écran du Linky ?",
  heure: 'À une heure précise ?',
  picote: 'Un picotement ?',
  age: "L'âge de l'installation ?"
};
// autres mots qui mènent au même indice, pour les questions écrites à la main
const DQ_MOTS = {
  quoi: 'saute tombe disjoncte declenche baisse',
  reset: 'remonte rearme relever tient',
  quand: 'moment instant minutes commence',
  zone: 'maison piece partie partout etage coupe',
  appareil: 'marche allume utilise machine',
  debranch: 'debranche enlever retirer',
  meteo: 'pluie pleut pleuvait humide orage temps',
  travaux: 'travaux perce bricole peinture renovation',
  odeur: 'odeur brule sent fumee chaud noir',
  bruit: 'bruit claque gresille bourdonne entend',
  lumiere: 'lumiere lampe ampoule eclairage clignote',
  voisins: 'voisin rue quartier immeuble',
  linky: 'compteur linky ecran',
  heure: 'heure nuit soir matin',
  picote: 'picote decharge electrise chatouille touche',
  age: 'age ancien vieux date annee neuf'
};
/** Étoiles selon le nombre de fausses pistes : les questions, elles, sont libres. */
const diagStars = n => Math.max(1, 3 - n);

/**
 * Un appel : le client raconte, on pose autant de questions qu'on veut (proposées ou écrites à la main),
 * et on donne son diagnostic quand on veut. Une fausse piste ne termine pas l'appel : elle coûte une étoile.
 */
function diagCall(fam, back, lvl = 0) {
  carnetAtelier('depannage');
  if (!isPro()) lvl = FREE.diagLevel; // version découverte : niveau Facile seulement
  const st = S.diag || (S.diag = { n: 0, ok: 0, perfect: 0, done: {} });
  const pool = DSC.filter(x => (!fam || DCASES[x.ci].fam === fam) && (!lvl || DCASES[x.ci].lvl === lvl)),
    fresh = pool.filter(x => !st.done[x.ci + '-' + x.k]);
  const sc = pick(fresh.length ? fresh : pool),
    c = DCASES[sc.ci],
    indus = ['mot', 'cmd', 'gtb'].includes(c.fam),
    who = pick(DPERS.filter((p, i) => indus === [5, 9, 11].includes(i)));
  const ans = Object.fromEntries(
    DQ.map(([k, , d]) => [
      k,
      c.a[k] ||
        (k === 'age'
          ? who[2]
          : k === 'reset' && ['diff', 'disj'].includes(c.fam)
            ? 'Oui, il se remonte sans problème… pour un temps.'
            : DQ_VAR[k]
              ? pick(DQ_VAR[k])
              : d)
    ])
  );
  const useful = new Set(Object.keys(c.a));
  // pistes proposées : plus le niveau monte, plus elles sont proches (même famille) et nombreuses
  const same = shuf(DCASES.filter((x, i) => i !== sc.ci && x.fam === c.fam)),
    diff = shuf(DCASES.filter(x => x.fam !== c.fam)),
    nSame = [0, 1, 3, 4, 5][c.lvl] || 2,
    nOpt = c.lvl >= 4 ? 7 : c.lvl >= 2 ? 6 : 5,
    picks = same
      .slice(0, nSame)
      .concat(diff)
      .slice(0, nOpt - 1);
  const opts = shuf([c.diag, ...picks.map(x => x.diag)]);
  const asked = [],
    rates = [], // diagnostics déjà écartés
    calm = FX_CALM(),
    av = indus ? '👷' : who[0].startsWith('Mme') ? '👩' : '👨',
    groups = DQ_GROUPS.map(([t, keys]) => [t, keys.filter(k => DQ.some(q => q[0] === k))]),
    gShort = ['Ce qui se passe', 'Contexte', 'Il remarque', 'Vérifier'];
  let answered = false,
    grp = 0,
    busy = false,
    t0 = 0,
    timer = null;
  const qTxt = k => DQS[k] || DQ.find(x => x[0] === k)[1];
  const mm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  // ---------- le téléphone : cadre, barre d'état, voix du client ----------
  const hhmm = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const phone = (inner, dark) =>
    `<div class="dx-phone"><div class="dx-screen${dark ? ' dark' : ''}"><div class="dx-sb" aria-hidden="true"><b>${hhmm()}</b><span><i class="sig"><i></i><i></i><i></i><i></i></i>4G<i class="bat"><i></i></i></span></div>${inner}</div></div>`;
  const fem = av === '👩';
  const voiceOf = () => {
    const V = (speechSynthesis.getVoices() || []).filter(v => /^fr/i.test(v.lang));
    if (!V.length) return null;
    const rx = fem
      ? /female|femme|amelie|amélie|audrey|marie|julie|virginie|celine|céline|denise|hortense|aurelie|léa|lea/i
      : /\bmale|homme|thomas|nicolas|paul|henri|claude|daniel|mathieu|antoine|remy|rémy|guillaume/i;
    return V.find(v => rx.test(v.name)) || V[0];
  };
  const say = t => {
    if (!S.dxVoice || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t.replace(/[«»]/g, ''));
      u.lang = 'fr-FR';
      const v = voiceOf();
      if (v) u.voice = v;
      u.rate = 1.05;
      u.pitch = fem ? 1.15 : 0.85;
      speechSynthesis.speak(u);
    } catch (e) {}
  };
  const hush = () => {
    try {
      window.speechSynthesis && speechSynthesis.cancel();
    } catch (e) {}
  };
  const spk = () =>
    `<button class="dx-spk${S.dxVoice ? ' on' : ''}" id="spk" aria-pressed="${!!S.dxVoice}">${S.dxVoice ? '🔊' : '🔈'}<span>Haut-parleur</span></button>`;
  const bindSpk = () => {
    const b = $('#spk');
    if (b)
      b.onclick = () => {
        S.dxVoice = !S.dxVoice;
        save();
        b.outerHTML = spk();
        bindSpk();
        if (S.dxVoice && t0) say(lastSaid);
        else hush();
      };
  };
  let lastSaid = '';
  // le client a tout son temps : seule une fausse piste le fait douter
  const mood = () =>
    rates.length > 1
      ? [0, '😕', 'il doute un peu']
      : rates.length
        ? [0, '🤔', 'il réfléchit']
        : asked.length > 3
          ? [0, '🙂', 'en confiance']
          : [0, '😊', 'à l’écoute'];
  const leave = () => {
    hush();
    go(back);
  };

  // ---------- 1. le téléphone sonne ----------
  const ring = () => {
    app.innerHTML = phone(
      `<div class="dx-ringing" style="--c:#5e35b1"><button class="dx-x" id="quit" aria-label="Retour">${ic('x')}</button>
  <small>Appel entrant · ${DLVL[c.lvl - 1]}</small><div class="dx-av big">${av}</div><h2>${esc(who[0])}</h2><p>${esc(who[1])}</p>
  <div class="dx-rbtns"><button class="dx-no" id="no" aria-label="Refuser">${ic('x')}</button><button class="dx-yes" id="yes" aria-label="Décrocher">${ic('phone')}</button></div><small>Décroche pour écouter le client</small>${window.speechSynthesis ? spk() : ''}</div>`,
      true
    );
    $('#quit').onclick = $('#no').onclick = leave;
    $('#yes').onclick = start;
    bindSpk();
    fxSound('ring');
    fxBuzz([120, 80, 120]);
  };
  // ---------- 2. la conversation ----------
  const start = () => {
    t0 = Date.now();
    app.innerHTML = phone(`<div class="dx" style="--c:#5e35b1">
  <div class="dx-top"><button class="dx-x hang" id="quit" aria-label="Raccrocher">${ic('phone')}</button><div class="dx-av">${av}<em id="mood">😊</em></div><div class="dx-who"><b>${esc(who[0])}</b><small><span class="rec"></span><span id="tm">0:00</span> · <span id="md">calme</span></small></div>${window.speechSynthesis ? spk() : ''}<div class="dx-stars" id="stars"></div><i class="dx-pat" id="pat"></i></div>
  <div class="dx-chat" id="chat"><div class="dx-sys">${ic('phone')} Appel de ${esc(who[0])} · ${esc(who[1])} · ${hhmm()}</div></div>
  <div class="dx-dock" id="dock"></div></div>`);
    $('#quit').onclick = leave;
    bindSpk();
    timer = setInterval(() => {
      const e = $('#tm');
      if (!e) {
        hush();
        return clearInterval(timer);
      }
      if (!answered) e.textContent = mm(Math.round((Date.now() - t0) / 1000));
    }, 1000);
    bubble('c', `« ${sc.call} »`, true);
    dock();
  };
  const toEnd = () => {
    const ch = $('#chat');
    if (!ch || !ch.lastElementChild) return;
    if (getComputedStyle(ch).overflowY === 'auto')
      ch.scrollTo({ top: ch.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
    else ch.lastElementChild.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
  };
  const bubble = (wh, txt, first) => {
    $('#chat').insertAdjacentHTML(
      'beforeend',
      `<div class="dx-msg ${wh}${first ? ' first' : ''}">${esc(txt)}</div>`
    );
    toEnd();
    if (wh === 'c') say((lastSaid = txt));
  };
  const starsLive = () => {
    const nu = asked.filter(k => useful.has(k)).length,
      M = mood();
    $('#stars').innerHTML =
      `${starsH(diagStars(rates.length))}<small>${nu ? `${nu} indice${nu > 1 ? 's' : ''} qui parle${nu > 1 ? 'nt' : ''}` : 'questions illimitées'}</small>`;
    const me = $('#mood');
    if (me && me.textContent !== M[1]) {
      me.textContent = M[1];
      me.classList.remove('pop');
      void me.offsetWidth;
      me.classList.add('pop');
    }
    $('#md').textContent = M[2];
    $('#pat').style.setProperty('--p', Math.min(100, (nu / Math.max(1, useful.size)) * 100));
  };
  const dock = () => {
    starsLive();
    const n = asked.length,
      d = $('#dock');
    if (answered) return;
    d.innerHTML = `${
      n < DQ.length
        ? `<div class="dx-tabs">${groups.map(([, keys], i) => (keys.some(k => !asked.includes(k)) ? `<button data-g="${i}" aria-pressed="${i === grp}">${gShort[i] || groups[i][0]}</button>` : '')).join('')}</div>
  <div class="dx-qs">${groups[grp][1]
    .filter(k => !asked.includes(k))
    .map(k => `<button data-q="${k}"${busy ? ' disabled' : ''}>${esc(qTxt(k))}</button>`)
    .join('')}</div>`
        : ''
    }
  <form class="dx-libre" id="dxf"><input id="dxl" autocomplete="off" enterkeyhint="send" placeholder="Ou écris ta question…" aria-label="Ta question"><button class="dx-found" type="button" id="found">${ic('okc')} J'ai trouvé</button></form>`;
    $('#dxf').onsubmit = e => {
      e.preventDefault();
      const v = $('#dxl').value.trim();
      if (v) libre(v);
    };
    $$('[data-g]', d).forEach(b => (b.onclick = () => ((grp = +b.dataset.g), dock())));
    $$('[data-q]', d).forEach(b => (b.onclick = () => askQ(b.dataset.q)));
    $('#found', d).onclick = choose;
  };
  /** Question écrite à la main : on retrouve l'indice qui lui ressemble le plus. */
  const libre = txt => {
    if (busy || answered) return;
    const M = nrm(txt)
        .split(/[^a-z0-9]+/)
        .filter(w => w.length > 3 && !STOPW.has(w)),
      L = DQ.map(q => {
        const K = nrm(q[1] + ' ' + (DQS[q[0]] || '') + ' ' + (DQ_MOTS[q[0]] || '')).split(/[^a-z0-9]+/);
        return [
          M.reduce(
            (a, w) =>
              a +
              (K.includes(w)
                ? 2
                : w.length > 4 && K.some(k => k.length > 4 && k.slice(0, 5) === w.slice(0, 5))
                  ? 1.5
                  : 0),
            0
          ),
          q[0]
        ];
      }).sort((a, b) => b[0] - a[0]);
    if (L[0][0] >= 1.5) return askQ(L[0][1], txt);
    bubble('m', txt);
    bubble(
      'c',
      pick([
        'Euh… je ne suis pas sûr de comprendre. Demandez-moi ce que j’ai vu, senti ou entendu.',
        'Vous pouvez me le dire plus simplement ?'
      ])
    );
    dock();
  };
  const askQ = (k, txt) => {
    if (busy || answered) return;
    busy = true;
    if (!asked.includes(k)) asked.push(k);
    if (!groups[grp][1].some(x => !asked.includes(x)))
      grp = groups.findIndex(([, ks]) => ks.some(x => !asked.includes(x)));
    if (grp < 0) grp = 0;
    hush();
    bubble('m', txt || qTxt(k));
    fxSound('tick');
    dock();
    $('#chat').insertAdjacentHTML(
      'beforeend',
      '<div class="dx-msg c typing"><span class="dx-wave"><i></i><i></i><i></i><i></i><i></i></span><small>parle…</small></div>'
    );
    toEnd();
    setTimeout(
      () => {
        const ty = $('.dx-msg.typing');
        if (!ty) return;
        ty.remove();
        bubble('c', ans[k]);
        fxSound('pop');
        busy = false;
        dock();
      },
      calm ? 80 : 700 + Math.min(800, ans[k].length * 7)
    );
  };
  // ---------- 3. le diagnostic ----------
  const sheet = (html, bind) => {
    let sh = $('#dxs');
    if (!sh) {
      $('.dx').insertAdjacentHTML(
        'beforeend',
        '<div class="dx-sheet" id="dxs"><div class="dx-shi" id="dxsi"></div></div>'
      );
      sh = $('#dxs');
      sh.onclick = e => e.target === sh && !answered && sh.remove();
    }
    $('#dxsi').innerHTML = html;
    $('#dxsi').scrollTop = 0;
    bind && bind($('#dxsi'));
  };
  const choose = () =>
    sheet(
      `<button class="dx-x sm" id="shx" aria-label="Revenir à l'appel">${ic('x')}</button><h3>Ton diagnostic</h3><p class="dx-sub">${starsH(diagStars(rates.length))} si c'est juste. Une fausse piste n’arrête pas l’appel, elle coûte une étoile.</p>
  <div class="dx-opts">${opts.map((o, i) => `<button data-o="${i}"${rates.includes(i) ? ' disabled' : ''}><i>${String.fromCharCode(65 + i)}</i><span>${esc(o)}</span></button>`).join('')}</div>`,
      r => {
        $('#shx', r).onclick = () => $('#dxs').remove();
        $$('[data-o]', r).forEach(b => (b.onclick = () => answer(+b.dataset.o)));
      }
    );
  const answer = i => {
    if (answered || rates.includes(i)) return;
    // fausse piste : le client dit ce qui ne colle pas, et l'appel continue
    if (opts[i] !== c.diag && rates.length < 2) {
      rates.push(i);
      $('#dxs').remove();
      hush();
      bubble('m', 'Je pense que c’est : ' + opts[i]);
      const k = pick([...useful].filter(q => !asked.includes(q) && ans[q] && DQ.some(z => z[0] === q)));
      setTimeout(
        () => {
          if (!$('#chat')) return;
          bubble(
            'c',
            k
              ? `Hmm, ça m’étonnerait. ${DQS[k]} ${ans[k]}`
              : 'Hmm, avec tout ce que je vous ai dit, ça m’étonnerait. Relisez mes réponses ?'
          );
          if (k) asked.push(k);
          dock();
        },
        calm ? 60 : 800
      );
      fxSound('ko');
      return dock();
    }
    answered = true;
    clearInterval(timer);
    hush();
    const ok = opts[i] === c.diag,
      n = asked.length,
      nu = asked.filter(k => useful.has(k)).length,
      stars = ok ? diagStars(rates.length) : 0,
      xp = (ok ? 10 + stars * 5 : 2) + Math.min(8, nu),
      dur = mm(Math.round((Date.now() - t0) / 1000)),
      now = new Date();
    st.n++;
    st.done[sc.ci + '-' + sc.k] = 1;
    if (ok) st.ok++;
    if (stars === 3) st.perfect = (st.perfect || 0) + 1;
    bump(ok, xp);
    save();
    $('#dock').innerHTML = `<div class="dx-ended">${ic('phone')} Appel terminé · ${dur}</div>`;
    bubble('m', 'Je pense que c’est : ' + opts[i]);
    fxSound('hang');
    $('.dx-top').classList.add('off');
    setTimeout(
      () => {
        if (!$('.dx')) return;
        sheet(
          `<div class="dx-res ${ok ? 'ok' : 'ko'}"><div class="dx-emo">${ok ? (stars === 3 ? '🏆' : '✅') : '🤔'}</div><h3>${ok ? (stars === 3 ? 'Diagnostic parfait !' : 'Bon diagnostic !') : 'Pas tout à fait…'}</h3>${ok ? `<div class="dx-st">${starsH(stars)}</div>` : ''}<p class="dx-sub">+${xp} XP</p></div>
  <div class="dx-fiche ${ok ? 'ok' : 'ko'}"><div class="dx-fh"><b>Fiche d'appel</b><small>N° ${now.getFullYear()}-${String(st.n).padStart(4, '0')}</small></div>
  <dl><dt>Date</dt><dd>${now.toLocaleDateString('fr-FR')} à ${hhmm()}</dd><dt>Client</dt><dd>${esc(who[0])} · ${esc(who[1])}</dd><dt>Motif</dt><dd>« ${esc(sc.call)} »</dd><dt>Échange</dt><dd>${n} question${n > 1 ? 's' : ''}${n ? `, dont ${nu} utile${nu > 1 ? 's' : ''}` : ''} · ${dur}</dd><dt>Diagnostic</dt><dd class="${ok ? 'good' : 'bad'}">${esc(opts[i])}</dd>${ok ? '' : `<dt>La panne</dt><dd class="good">${esc(c.diag)}</dd>`}</dl>
  <div class="dx-stamp">${ok ? 'Validé' : 'À revoir'}</div></div>
  <div class="dx-why"><b>Pourquoi</b><p>${esc(c.why)}</p><b>Sur place</b><p>${esc(c.fix)}</p><b>Les questions qui menaient à la piste</b><div class="dx-keys">${[
    ...useful
  ]
    .filter(k => DQ.some(q => q[0] === k))
    .map(
      k =>
        `<span class="${asked.includes(k) ? 'on' : ''}">${asked.includes(k) ? '✓ ' : ''}${esc(qTxt(k))}</span>`
    )
    .join('')}</div></div>
  <div class="dx-acts"><button class="btn ghost" id="fin">Terminer</button><button class="btn y" id="nx">Appel suivant</button></div>`,
          r => {
            $('#fin', r).onclick = leave;
            $('#nx', r).onclick = () => go(() => diagCall(fam, back, lvl));
            setTimeout(() => fxSound('stamp'), calm ? 0 : 650);
            if (ok) {
              fxConfetti($('#dxsi'), stars === 3 ? 70 : 35);
              fxSound('win');
            } else fxSound('ko');
            fxBuzz(ok ? 30 : [60, 40, 60]);
          }
        );
      },
      calm ? 0 : 900
    );
  };
  ring();
}
