/**
 * Diagnostic express : cas supplémentaires et niveaux
 *
 * Une centaine de nouveaux appels, et un niveau pour chaque cas :
 * 1 = facile, 2 = moyen, 3 = avancé, 4 = expert.
 * Format compact : D(famille, niveau, diagnostic, pourquoi, que faire, [appels], {réponses}).
 */

Object.assign(DFAM, { chauf: 'chauffage', com: 'réseau et TV' });
const DLVL = ['Facile', 'Moyen', 'Avancé', 'Expert'];
const D = (fam, lvl, diag, why, fix, calls, a) => ({ fam, lvl, diag, why, fix, calls, a });

const DCASES3 = [
  // ---------- Différentiel ----------
  D(
    'diff',
    1,
    "Bouilloire en défaut d'isolement",
    'La résistance de la bouilloire laisse fuir du courant vers la terre : le différentiel le détecte et coupe.',
    'Ne plus utiliser la bouilloire et la remplacer. Vérifier que le différentiel tient sans elle.',
    [
      'Bonjour, dès que je branche ma bouilloire, tout saute dans la cuisine !',
      "Allô, ma bouilloire fait sauter le courant, c'est normal ?"
    ],
    {
      quoi: 'Le différentiel de la rangée de la cuisine.',
      appareil: 'Ma vieille bouilloire.',
      debranch: 'Sans la bouilloire, plus aucun souci.',
      autre: "Branchée au salon, c'est l'autre différentiel qui saute.",
      repet: "À chaque fois que je l'allume."
    }
  ),
  D(
    'diff',
    1,
    'Guirlande lumineuse extérieure abîmée',
    "L'eau entre dans la guirlande ou sa rallonge posée dehors : fuite vers la terre, le différentiel coupe.",
    'Débrancher la guirlande, la remplacer par un modèle extérieur IP44 et une rallonge adaptée, sur une prise extérieure protégée.',
    [
      "Bonjour, depuis que j'ai mis les décorations de Noël, ça saute tous les soirs.",
      'Allô, le différentiel coupe quand il pleut, depuis les illuminations.'
    ],
    {
      meteo: 'Surtout quand il pleut ou avec la rosée du soir.',
      exterieur: 'Une guirlande sur la haie, branchée avec une rallonge.',
      debranch: 'Guirlande débranchée, ça tient toute la nuit.',
      depuis: 'Depuis les illuminations de Noël.'
    }
  ),
  D(
    'diff',
    2,
    "Rallonge posée dans l'herbe mouillée : défaut d'isolement",
    "La fiche ou la gaine abîmée de la rallonge prend l'humidité : le courant fuit à la terre.",
    'Remplacer la rallonge par un modèle extérieur (H07RN-F), ne jamais laisser de connexion au sol mouillé.',
    [
      'Bonjour, quand je tonds la pelouse, le courant saute dans la maison.',
      'Allô, le différentiel coupe dès que je travaille dans le jardin.'
    ],
    {
      appareil: 'La tondeuse électrique, avec une longue rallonge.',
      exterieur: "La rallonge traîne dans l'herbe.",
      meteo: "Surtout le matin quand l'herbe est mouillée.",
      autre: 'Avec une autre rallonge, ça marche.'
    }
  ),
  D(
    'diff',
    2,
    "Pompe d'aquarium en défaut d'isolement",
    "L'appareil immergé fuit dans l'eau : on peut le sentir en touchant l'eau, et le différentiel finit par couper.",
    "Débrancher tout le matériel de l'aquarium, les tester un par un, remplacer la pompe ou le chauffage en défaut.",
    [
      "Bonjour, le différentiel du salon saute de temps en temps, et l'eau de l'aquarium picote !",
      "Allô, j'ai un picotement en mettant la main dans l'aquarium."
    ],
    {
      picote: "Oui, en mettant la main dans l'eau de l'aquarium !",
      appareil: "Le filtre et le chauffage de l'aquarium.",
      debranch: 'Aquarium débranché, plus de déclenchement.'
    }
  ),
  D(
    'diff',
    2,
    "Résistance du chauffe-eau en défaut d'isolement",
    'Le ballon démarre la nuit en heures creuses : sa résistance percée fuit vers la terre et le différentiel coupe.',
    "Mesurer l'isolement de la résistance au mégohmmètre, la remplacer (et souvent le joint).",
    [
      'Bonjour, le courant saute toutes les nuits vers 22 h 30.',
      'Allô, chaque nuit à la même heure le différentiel tombe.'
    ],
    {
      heure: 'Vers 22 h 30, au début des heures creuses.',
      eau: 'Froide le matin depuis que ça saute.',
      quoi: 'Le différentiel de la rangée du chauffe-eau.',
      tableau: 'Le contacteur du chauffe-eau est juste sous ce différentiel.'
    }
  ),
  D(
    'diff',
    2,
    'Vis plantée dans un câble : la phase touche la terre',
    "La vis a percé l'isolant et met la phase en contact avec le conducteur de terre : défaut franc, le différentiel coupe immédiatement.",
    "Couper, localiser le câble abîmé, le remplacer ou faire une boîte de dérivation accessible, mesurer l'isolement.",
    [
      "Bonjour, depuis que j'ai accroché un cadre, le différentiel saute et ne se remonte plus.",
      "Allô, j'ai percé le mur et maintenant impossible de remonter le différentiel."
    ],
    {
      quoi: "C'est le différentiel, pas un petit disjoncteur.",
      reset: 'Il redescend aussitôt.',
      travaux: "J'ai vissé un cadre au mur ce matin.",
      debranch: 'Même tout débranché, il ne tient pas.',
      repet: 'À chaque fois, impossible de le remonter.'
    }
  ),
  D(
    'diff',
    3,
    'Plaque à induction sur un différentiel de type AC',
    "L'électronique de la plaque produit des courants de fuite non sinusoïdaux qu'un type AC détecte mal ou de façon intempestive. La norme impose un type A pour la plaque.",
    'Remplacer le différentiel du circuit plaque par un type A 30 mA.',
    [
      'Bonjour, le différentiel saute quand je cuisine sur ma nouvelle plaque.',
      'Allô, depuis la nouvelle cuisine, ça coupe pendant la cuisson.'
    ],
    {
      appareil: 'La plaque à induction neuve.',
      travaux: 'On a refait la cuisine il y a un mois.',
      tableau: "Sur le différentiel, il y a juste un petit sinus dessiné, rien d'autre.",
      repet: 'Pas toujours, surtout à forte puissance.'
    }
  ),
  D(
    'diff',
    3,
    "Pompe de relevage immergée en défaut d'isolement",
    "La pompe dans le puisard démarre quand l'eau monte ; son isolement est abîmé et elle fuit à la terre.",
    'Isoler la pompe, mesurer son isolement, la remplacer ; vérifier le presse-étoupe et la prise étanche.',
    [
      "Bonjour, le courant saute quand il pleut beaucoup, depuis qu'on a une pompe à la cave.",
      'Allô, chez moi ça disjoncte pendant les grosses pluies.'
    ],
    {
      meteo: 'Oui, pendant les fortes pluies.',
      exterieur: 'Une pompe de relevage dans le puisard de la cave.',
      debranch: 'Pompe débranchée, ça tient… mais la cave se remplit.',
      bruit: 'On entend la pompe démarrer juste avant.'
    }
  ),
  D(
    'diff',
    3,
    'Résistance de dégivrage du congélateur en défaut',
    'Le dégivrage automatique se déclenche à heure fixe ; la résistance de dégivrage fuit et fait sauter le différentiel.',
    'Faire réparer le congélateur (résistance de dégivrage) ou le remplacer.',
    [
      'Bonjour, le différentiel saute toutes les nuits, à peu près à la même heure.',
      'Allô, ça saute la nuit, mais jamais quand on est debout.'
    ],
    {
      heure: 'Toujours la nuit, vers 3 heures.',
      appareil: "La nuit il n'y a que le frigo et le congélateur.",
      debranch: "Congélateur débranché une nuit : rien n'a sauté.",
      repet: 'Presque toutes les nuits.'
    }
  ),
  D(
    'diff',
    4,
    "Différentiel trop sensible avec l'âge (déclenche bien en dessous de 30 mA)",
    'Un différentiel ancien peut dériver et déclencher vers 10 à 15 mA : les petites fuites normales suffisent alors.',
    "Mesurer son seuil de déclenchement au contrôleur d'installation ; s'il est très bas, le remplacer.",
    [
      'Bonjour, mon différentiel saute pour un rien depuis des mois.',
      'Allô, on a tout vérifié, les appareils sont bons, mais ça saute.'
    ],
    {
      age: "L'installation a plus de 25 ans, jamais rien changé.",
      test: 'Le bouton T le fait sauter, oui.',
      repet: 'Au hasard, sans lien avec un appareil.',
      debranch: 'On a tout essayé de débrancher, ça saute quand même parfois.'
    }
  ),
  D(
    'diff',
    4,
    'Pas de sélectivité : le différentiel de tête 300 mA saute pour un défaut en aval',
    "Le 300 mA de tête n'est pas de type S (retardé) : sur un défaut, il déclenche en même temps que le 30 mA du circuit et coupe tout le bâtiment.",
    'Remplacer le différentiel de tête par un modèle sélectif (S) pour que seul le 30 mA concerné déclenche.',
    [
      "Bonjour, dans mon atelier, au moindre défaut c'est tout le bâtiment qui se coupe.",
      "Allô, ça coupe partout dès qu'un appareil a un souci."
    ],
    {
      quoi: 'Le gros différentiel en tête du tableau, et parfois aussi un petit.',
      tableau: 'Un 300 mA en tête, des 30 mA dessous, aucun marqué S.',
      zone: 'Tout le bâtiment.'
    }
  ),

  // ---------- Disjoncteur ----------
  D(
    'disj',
    1,
    "Radiateur d'appoint sur un circuit déjà chargé : surcharge",
    "Le radiateur (2 000 W) s'ajoute aux autres appareils du circuit : le courant dépasse le calibre et le disjoncteur déclenche par effet thermique au bout de quelques minutes.",
    'Brancher le radiateur sur un autre circuit, ou prévoir un circuit dédié au chauffage.',
    [
      "Bonjour, le disjoncteur de la chambre saute le soir depuis que j'ai un radiateur d'appoint.",
      'Allô, ça disjoncte dans la chambre quand il fait froid.'
    ],
    {
      quoi: 'Le petit disjoncteur « prises chambres ».',
      appareil: "Le radiateur d'appoint, la télé et l'ordinateur.",
      quand: "Au bout d'un quart d'heure de chauffage.",
      debranch: 'Sans le radiateur, aucun problème.'
    }
  ),
  D(
    'disj',
    1,
    'Ampoule qui grille en claquant : court-circuit bref',
    "En grillant, le filament d'une lampe peut créer un arc : un court-circuit très bref qui fait déclencher le disjoncteur éclairage.",
    "Remplacer l'ampoule, réarmer le disjoncteur. Si ça se répète, vérifier la douille.",
    [
      "Bonjour, en allumant la lumière, il y a eu un flash et tout l'éclairage s'est coupé.",
      'Allô, une ampoule a fait « pop » et plus de lumière nulle part.'
    ],
    {
      quoi: 'Le disjoncteur « éclairage ».',
      reset: 'Il remonte très bien.',
      lumiere: 'Tout remarche, sauf une ampoule du salon.',
      repet: "C'est arrivé une seule fois."
    }
  ),
  D(
    'disj',
    1,
    'Sèche-cheveux en court-circuit',
    "Un défaut dans l'appareil met la phase et le neutre en contact : le disjoncteur coupe instantanément.",
    'Jeter le sèche-cheveux ; réarmer le disjoncteur et vérifier que le circuit tient.',
    [
      "Bonjour, dès que j'allume le sèche-cheveux, clac, plus de courant dans la salle de bains.",
      'Allô, mon sèche-cheveux fait tout sauter.'
    ],
    {
      quoi: 'Le petit disjoncteur de la salle de bains.',
      appareil: 'Le sèche-cheveux.',
      odeur: 'Il sentait un peu le brûlé ces derniers temps.',
      autre: 'Dans une autre pièce, il fait sauter aussi.'
    }
  ),
  D(
    'disj',
    2,
    'Four et lave-vaisselle sur le même circuit de prises',
    'Deux gros appareils chauffants sur un circuit de prises 16 A : ensemble ils dépassent le calibre. Ils doivent avoir chacun leur circuit spécialisé.',
    'Créer des circuits spécialisés (20 A en 2,5 mm²) pour le four et le lave-vaisselle.',
    [
      'Bonjour, le disjoncteur de la cuisine saute quand le four et le lave-vaisselle tournent ensemble.',
      'Allô, ma cuisine disjoncte le soir.'
    ],
    {
      quand: 'Quand le four et le lave-vaisselle marchent en même temps.',
      travaux: 'On a refait la cuisine nous-mêmes, branchés sur les prises.',
      debranch: 'Un seul des deux, ça tient.'
    }
  ),
  D(
    'disj',
    2,
    'Four défectueux : court-circuit à la mise en chauffe',
    'Une résistance du four touche la masse ou se coupe en court-circuit : le disjoncteur du four déclenche dès la chauffe.',
    'Faire réparer le four ; vérifier le circuit et le disjoncteur.',
    [
      "Bonjour, mon four fait sauter son disjoncteur dès que je l'allume.",
      'Allô, le four disjoncte à chaque fois.'
    ],
    {
      quoi: 'Le disjoncteur marqué « four ».',
      reset: "Il remonte, et ressaute dès qu'on lance le four.",
      repet: 'À chaque fois.',
      appareil: 'Seulement le four.'
    }
  ),
  D(
    'disj',
    3,
    "Disjoncteur courbe B au démarrage d'un compresseur",
    'Le moteur du compresseur appelle 6 à 8 fois son courant au démarrage : un disjoncteur courbe B (3 à 5 In) déclenche sur le magnétique.',
    'Passer en courbe C (ou D si besoin) en vérifiant la section du câble et la longueur du circuit.',
    [
      "Bonjour, le disjoncteur saute au démarrage du compresseur de l'atelier.",
      "Allô, mon compresseur fait disjoncter dès qu'il démarre."
    ],
    {
      quand: 'Juste au démarrage, instantanément.',
      appareil: "Le compresseur, rien d'autre.",
      tableau: 'Le disjoncteur est marqué B16.',
      mouv: 'Il essaie de démarrer et tout coupe tout de suite.'
    }
  ),
  D(
    'disj',
    3,
    'Disjoncteur fatigué qui chauffe',
    'Un disjoncteur ancien ou mal serré chauffe : son déclencheur thermique coupe bien en dessous de son calibre.',
    "Couper, resserrer les bornes, mesurer le courant à la pince ; remplacer le disjoncteur s'il chauffe encore.",
    [
      'Bonjour, le disjoncteur des prises saute pour un rien, même avec juste la télé.',
      'Allô, ça disjoncte sans raison sur le même circuit.'
    ],
    {
      tableau: 'Ce disjoncteur est chaud au toucher et un peu décoloré.',
      autre: 'Avec les mêmes appareils sur un autre circuit, aucun souci.',
      age: 'Le tableau a 30 ans.'
    }
  ),
  D(
    'disj',
    3,
    'Disjoncteur trop gros sur un câble trop fin : le câble chauffe',
    "On a mis un disjoncteur 32 A pour qu'il ne saute plus, mais le câble en 1,5 mm² n'est plus protégé : il chauffe dangereusement.",
    "Remettre le bon calibre (16 A max en 1,5 mm²) et répartir les appareils ; vérifier l'état du câble.",
    [
      "Bonjour, j'ai mis un plus gros disjoncteur pour que ça ne saute plus, et maintenant ça sent le chaud.",
      'Allô, mon beau-frère a changé un disjoncteur, depuis une prise chauffe.'
    ],
    {
      travaux: 'Mon beau-frère a mis un 32 A à la place du 16 A.',
      odeur: "Une odeur de plastique chaud près d'une prise.",
      tableau: 'Il y a un disjoncteur 32 A, avec des fils fins.'
    }
  ),
  D(
    'disj',
    4,
    "Disjoncteur de branchement réglé trop bas après changement d'abonnement",
    "Le disjoncteur de branchement doit être réglé selon la puissance souscrite. S'il est resté sur l'ancien réglage, il coupe avant la nouvelle puissance.",
    'Demander au fournisseur / Enedis le réglage du disjoncteur de branchement sur la nouvelle puissance.',
    [
      'Bonjour, on est passé de 6 à 9 kVA et ça coupe toujours autant.',
      "Allô, j'ai augmenté mon abonnement, rien n'a changé."
    ],
    {
      abo: '9 kVA depuis le mois dernier, avant 6.',
      quoi: 'Le gros disjoncteur gris à côté du compteur.',
      tableau: 'Sur le disjoncteur de branchement, il y a un réglage marqué 30 A.',
      zone: 'Toute la maison.'
    }
  ),

  // ---------- Coupures ----------
  D(
    'cut',
    1,
    'Interrupteur général du tableau abaissé',
    "Quelqu'un a baissé l'interrupteur général (ou interrupteur différentiel de tête) : plus rien n'est alimenté, mais le compteur fonctionne.",
    "Relever l'interrupteur général ; s'il redescend, chercher le circuit en défaut.",
    [
      "Bonjour, plus de courant du tout chez moi, mais le compteur s'allume.",
      "Allô, tout est coupé, je n'ose rien toucher."
    ],
    {
      quoi: "Je ne sais pas, je n'ose pas toucher.",
      tableau: 'En haut du tableau, une grosse manette est baissée.',
      voisins: 'Oui, ils ont du courant.',
      linky: "L'écran du compteur s'allume normalement."
    }
  ),
  D(
    'cut',
    1,
    'Coupure pour travaux sur le réseau, prévue par Enedis',
    'Enedis coupe parfois un quartier pour des travaux, en prévenant par courrier ou par affichage.',
    "Vérifier l'avis de coupure ; attendre la remise en service, rien à faire sur l'installation.",
    [
      'Bonjour, plus de courant depuis ce matin, ni chez moi ni chez les voisins.',
      'Allô, toute la rue est coupée.'
    ],
    {
      voisins: 'Toute la rue est coupée.',
      linky: "L'écran du compteur est éteint.",
      travaux: "Il y a des camions d'Enedis dans la rue.",
      quoi: "Rien n'a sauté dans mon tableau."
    }
  ),
  D(
    'cut',
    2,
    'Logement sans contrat : compteur Linky coupé à distance',
    "À l'emménagement, sans contrat actif, le compteur peut être ouvert à distance : l'électricité n'arrive pas.",
    "Souscrire un contrat auprès d'un fournisseur : la remise en service se fait à distance.",
    [
      "Bonjour, je viens d'emménager et je n'ai pas de courant.",
      'Allô, dans mon nouvel appartement rien ne marche.'
    ],
    {
      depuis: 'On a emménagé hier.',
      linky: "L'écran du Linky fonctionne, mais rien ne passe derrière.",
      voisins: 'Les voisins ont du courant.',
      quoi: 'Tout est levé dans le tableau.'
    }
  ),
  D(
    'cut',
    3,
    'Fusible de branchement fondu (côté Enedis)',
    "Le fusible du coffret de branchement a fondu : plus de courant chez le client seul, alors que la rue est alimentée. Ce coffret appartient au réseau : on ne l'ouvre pas.",
    'Appeler le dépannage Enedis ; chercher ensuite la cause (court-circuit violent).',
    [
      'Bonjour, il y a eu un gros claquement et plus rien chez moi.',
      'Allô, tout est coupé mais le voisin a du courant.'
    ],
    {
      voisins: 'Oui, chez eux tout va bien.',
      linky: "L'écran du compteur est complètement éteint.",
      quoi: "Rien n'a sauté dans mon tableau.",
      bruit: 'Un gros claquement juste avant.'
    }
  ),
  D(
    'cut',
    3,
    'Disjoncteur de branchement différentiel 500 mA déclenché par un gros défaut',
    "Le disjoncteur d'abonné est souvent différentiel (500 mA) : un défaut d'isolement important, non vu par les 30 mA, le fait couper toute la maison.",
    "Remonter, puis couper les circuits un par un pour trouver celui en défaut ; mesurer l'isolement.",
    [
      'Bonjour, le gros disjoncteur près du compteur saute plusieurs fois par jour.',
      "Allô, tout se coupe d'un coup, puis ça remarche quand je relève le disjoncteur."
    ],
    {
      quoi: 'Le gros disjoncteur gris près du compteur.',
      zone: 'Toute la maison.',
      meteo: 'Plus souvent quand il pleut.',
      exterieur: "Il y a un ancien câble qui part vers l'abri de jardin."
    }
  ),
  D(
    'cut',
    4,
    "Perte d'une phase sur un branchement triphasé",
    'En triphasé, si une phase manque (fusible de branchement), seuls les circuits branchés sur cette phase sont coupés : une partie de la maison seulement.',
    'Vérifier les tensions au disjoncteur de branchement ; si une phase manque en amont, appeler Enedis.',
    [
      "Bonjour, une partie de la maison n'a plus de courant, le reste marche.",
      "Allô, la moitié des pièces sont dans le noir, rien n'a sauté."
    ],
    {
      zone: 'Une partie des pièces seulement, sans logique.',
      quoi: "Rien n'a sauté.",
      linky: "Le compteur indique qu'il est en triphasé et affiche un défaut sur une phase.",
      mouv: 'La pompe à chaleur triphasée ne démarre plus.'
    }
  ),
  D(
    'cut',
    4,
    'Neutre coupé sur le réseau : surtension chez plusieurs abonnés',
    'Si le neutre du réseau casse, les tensions se déséquilibrent : certains logements reçoivent plus de 230 V, des appareils grillent.',
    "Couper tout, appeler immédiatement Enedis ; noter les appareils abîmés pour l'assurance.",
    [
      'Bonjour, les lumières sont très fortes et la télé a grillé !',
      "Allô, chez moi et chez le voisin, des appareils ont grillé d'un coup."
    ],
    {
      lumiere: 'Elles éclairent beaucoup trop fort, certaines ont grillé.',
      voisins: 'Le voisin a aussi des appareils grillés.',
      quoi: "Rien n'a sauté.",
      odeur: 'Ça sent le brûlé du côté de la télé.'
    }
  ),

  // ---------- Éclairage ----------
  D(
    'lum',
    1,
    'Ampoule mal vissée dans sa douille',
    "Le contact se fait mal entre le culot et la douille : la lampe clignote ou s'éteint quand on touche le luminaire.",
    "Couper, revisser l'ampoule ; si la douille est abîmée, la remplacer.",
    [
      'Bonjour, la lumière de la cuisine clignote quand on ferme une porte.',
      "Allô, mon lustre s'allume ou pas selon les jours."
    ],
    {
      lumiere: 'Elle clignote quand on tape le lustre.',
      travaux: "J'ai changé l'ampoule la semaine dernière.",
      repet: 'Quand ça vibre.'
    }
  ),
  D(
    'lum',
    1,
    'Minuterie réglée trop courte',
    "La durée de la minuterie est trop courte pour monter les étages : la lumière s'éteint avant qu'on arrive.",
    "Régler la temporisation de la minuterie (molette sur l'appareil modulaire).",
    [
      "Bonjour, la lumière de l'escalier s'éteint avant qu'on arrive au 3e.",
      'Allô, la minuterie du couloir est beaucoup trop courte.'
    ],
    {
      lumiere: "Elle s'allume bien, mais s'éteint au bout de 20 secondes.",
      travaux: "L'électricien a changé la minuterie la semaine dernière.",
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'lum',
    1,
    'Tube fluorescent ou starter en fin de vie',
    "Un tube usé ou un starter fatigué : le tube clignote, met longtemps à s'allumer, ou reste rougeâtre aux extrémités.",
    'Changer le starter, puis le tube si besoin ; ou passer à une réglette LED.',
    [
      "Bonjour, le néon du garage clignote et met longtemps à s'allumer.",
      "Allô, mon tube fluo fait des flashs sans s'allumer."
    ],
    {
      lumiere: 'Il clignote, les bouts sont noircis.',
      bruit: 'Ça grésille un peu.',
      age: 'Il a au moins 15 ans.'
    }
  ),
  D(
    'lum',
    1,
    'Interrupteur cassé',
    "Le mécanisme de l'interrupteur est cassé : il ne fait plus contact (ou plus franchement).",
    "Couper le circuit, remplacer le mécanisme de l'interrupteur.",
    [
      "Bonjour, l'interrupteur de la chambre ne fait plus rien.",
      "Allô, il faut appuyer plusieurs fois pour que la lumière s'allume."
    ],
    {
      lumiere: "L'ampoule marche, je l'ai essayée ailleurs.",
      bruit: "L'interrupteur ne fait plus de clic.",
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'lum',
    2,
    'Driver de spot LED hors service',
    "Le petit boîtier d'alimentation (driver) du spot LED est fatigué : le spot clignote puis s'éteint.",
    'Remplacer le driver (ou le spot complet), en respectant la puissance et le courant indiqués.',
    [
      "Bonjour, un spot du plafond clignote puis s'éteint, les autres marchent.",
      'Allô, un seul spot ne marche plus.'
    ],
    {
      lumiere: "Un seul spot sur six clignote puis s'éteint.",
      travaux: "On a changé l'ampoule, pareil.",
      repet: 'De plus en plus souvent.'
    }
  ),
  D(
    'lum',
    2,
    "Projecteur extérieur rempli d'eau",
    "Le projecteur n'est pas assez étanche (IP insuffisant) ou son joint est abîmé : l'eau y entre, il ne s'allume plus.",
    "Remplacer par un projecteur IP65 minimum, refaire l'entrée de câble étanche.",
    [
      "Bonjour, le projecteur de la terrasse ne s'allume plus depuis l'orage.",
      'Allô, ma lumière extérieure a de la buée dedans.'
    ],
    {
      meteo: 'Depuis les grosses pluies.',
      exterieur: 'Un projecteur LED sur la terrasse.',
      lumiere: "Il y a de l'eau dans le verre."
    }
  ),
  D(
    'lum',
    2,
    "Horloge d'éclairage déréglée après le changement d'heure",
    "L'horloge programmable n'a pas changé d'heure (ou a perdu l'heure après une coupure) : l'éclairage s'allume au mauvais moment.",
    "Remettre l'horloge à l'heure et vérifier sa réserve de marche.",
    [
      "Bonjour, l'éclairage du parking s'allume en plein jour depuis dimanche.",
      "Allô, les lumières de la vitrine s'allument une heure trop tôt."
    ],
    {
      heure: 'Toujours une heure trop tôt.',
      depuis: "Depuis le changement d'heure.",
      tableau: 'Il y a une horloge avec un petit écran.'
    }
  ),
  D(
    'lum',
    2,
    'BAES dont la batterie est en fin de vie',
    'Le bloc de secours fait son test automatique et signale que sa batterie ne tient plus la durée réglementaire.',
    "Remplacer la batterie (ou le BAES) et refaire un essai d'autonomie.",
    [
      'Bonjour, le bloc de secours au-dessus de la porte clignote en jaune.',
      'Allô, un BAES de mon magasin a un voyant qui clignote.'
    ],
    {
      voyant: 'Un voyant clignote en jaune.',
      age: 'Ils ont été posés il y a 6 ans.',
      lumiere: "Le reste de l'éclairage est normal."
    }
  ),
  D(
    'lum',
    3,
    'Va-et-vient mal raccordé : navettes et commun inversés',
    "Si le commun et une navette sont inversés sur un interrupteur, la lampe ne s'allume que dans certaines positions de l'autre interrupteur.",
    'Repérer le commun de chaque va-et-vient (borne L) et le raccorder correctement.',
    [
      "Bonjour, dans l'escalier la lumière ne s'allume d'en bas que si celui du haut est dans un certain sens.",
      'Allô, mon va-et-vient marche une fois sur deux.'
    ],
    {
      travaux: 'On a changé les interrupteurs nous-mêmes.',
      lumiere: "Ça dépend de la position de l'autre interrupteur.",
      repet: 'Toujours le même comportement.'
    }
  ),
  D(
    'lum',
    3,
    'Télérupteur bloqué mécaniquement en position fermée',
    "Le mécanisme du télérupteur est coincé : la lumière reste allumée, et les poussoirs n'y font rien. La bobine n'est pas alimentée en permanence : pas de bourdonnement.",
    'Couper, remplacer le télérupteur.',
    [
      'Bonjour, la lumière du couloir reste allumée, les boutons ne font plus rien.',
      "Allô, impossible d'éteindre le couloir."
    ],
    {
      lumiere: 'Allumée en permanence.',
      bruit: 'Plus de « clac » quand on appuie, aucun bourdonnement.',
      tableau: 'Le télérupteur est froid, sa manette est bloquée.'
    }
  ),
  D(
    'lum',
    3,
    'Transformateur des spots 12 V surchargé',
    'On a ajouté des spots sur un transformateur électronique trop petit : il chauffe et coupe par sécurité, puis repart en refroidissant.',
    'Calculer la puissance totale et mettre un transformateur adapté, ou deux.',
    [
      "Bonjour, depuis qu'on a ajouté deux spots, ils s'éteignent tous au bout de 10 minutes.",
      "Allô, mes spots s'éteignent et se rallument tout seuls."
    ],
    {
      travaux: 'On a ajouté deux spots halogènes.',
      repet: "Toujours au bout d'un moment, puis ils se rallument.",
      odeur: 'Le transformateur est très chaud.'
    }
  ),
  D(
    'lum',
    4,
    'Chute de tension : les lampes baissent quand un gros appareil démarre',
    'Une mauvaise connexion (souvent sur le neutre) ou un câble trop long fait chuter la tension quand un appareil puissant démarre : les lampes baissent.',
    'Mesurer la tension à vide et en charge, resserrer les connexions, vérifier la section et la longueur des câbles.',
    [
      'Bonjour, les lumières baissent à chaque démarrage de la pompe.',
      "Allô, l'éclairage faiblit quand le chauffage se met en route."
    ],
    {
      lumiere: "Elles baissent d'un coup, puis reviennent.",
      quand: 'Au démarrage de la pompe ou du chauffage.',
      tableau: 'Une borne de neutre est un peu marquée.'
    }
  ),

  // ---------- Chauffe-eau ----------
  D(
    'ce',
    1,
    'Disjoncteur du chauffe-eau déclenché',
    "Le disjoncteur du circuit chauffe-eau a déclenché : le ballon n'est plus alimenté.",
    "Réarmer ; s'il redéclenche, chercher le défaut (résistance, câble).",
    ["Bonjour, je n'ai plus d'eau chaude depuis hier.", "Allô, l'eau est froide ce matin."],
    {
      eau: 'Complètement froide.',
      tableau: 'Le disjoncteur « chauffe-eau » est baissé.',
      quoi: 'Le disjoncteur du chauffe-eau.'
    }
  ),
  D(
    'ce',
    1,
    'Thermostat du chauffe-eau réglé trop bas',
    "Le thermostat a été baissé (ou mal réglé) : l'eau chauffe à peine.",
    'Régler le thermostat vers 55 à 60 °C (bonne hygiène et économie).',
    [
      "Bonjour, l'eau chaude est seulement tiède.",
      "Allô, on n'a jamais assez d'eau chaude depuis la visite du technicien."
    ],
    {
      eau: 'Tiède, jamais vraiment chaude.',
      travaux: 'Un technicien est passé faire un réglage.',
      tableau: 'Tout est en marche au tableau.'
    }
  ),
  D(
    'ce',
    2,
    'Groupe de sécurité qui fuit (soupape usée)',
    "Pendant la chauffe, le groupe de sécurité goutte normalement (l'eau se dilate). S'il coule en permanence, sa soupape est usée.",
    "Manœuvrer le groupe de sécurité ; s'il fuit toujours, le faire remplacer (plombier).",
    [
      'Bonjour, ça goutte sans arrêt sous mon chauffe-eau.',
      "Allô, il y a de l'eau qui coule du tuyau sous le ballon."
    ],
    {
      eau: "L'eau chaude est normale.",
      repet: 'Ça coule tout le temps, même quand il ne chauffe pas.',
      age: 'Le chauffe-eau a 8 ans.'
    }
  ),
  D(
    'ce',
    3,
    'Ballon entartré : chauffe lente et bruits',
    "Le calcaire recouvre la résistance : elle chauffe mal, fait des bruits de bouillonnement et s'use vite.",
    "Vidanger et détartrer le ballon, changer l'anode ; prévoir un adoucisseur en eau dure.",
    [
      "Bonjour, mon chauffe-eau fait des bruits et l'eau est tiède.",
      'Allô, le ballon crépite pendant la nuit.'
    ],
    {
      bruit: 'Ça crépite et ça bouillonne.',
      eau: 'Tiède le matin.',
      age: "Il a une dizaine d'années, jamais détartré."
    }
  ),
  D(
    'ce',
    4,
    'Anode en titane (ACI) non alimentée en permanence',
    'Un chauffe-eau à anode ACI doit rester alimenté 24 h/24 pour protéger la cuve. Coupé par une prise programmable, il signale un défaut et la cuve rouille.',
    "Supprimer la coupure programmée : l'alimentation de l'anode doit être permanente.",
    [
      'Bonjour, le voyant de mon chauffe-eau clignote en rouge.',
      'Allô, depuis que je coupe le ballon la journée, il affiche un défaut.'
    ],
    {
      voyant: "Le voyant de l'anode clignote en rouge.",
      depuis: "Depuis qu'on le coupe la journée avec une prise programmable.",
      eau: "L'eau chaude est normale."
    }
  ),

  // ---------- Chauffage ----------
  D(
    'chauf',
    1,
    'Thermostat du radiateur réglé au minimum',
    'Le thermostat du radiateur est tourné au minimum : il ne chauffe presque plus.',
    'Remonter le réglage ; vérifier les autres radiateurs.',
    ['Bonjour, le radiateur de la chambre ne chauffe plus.', 'Allô, un radiateur reste froid.'],
    {
      voyant: 'Le voyant est allumé, mais le bouton est sur le flocon.',
      autre: 'Les autres radiateurs chauffent bien.',
      travaux: 'Les enfants ont joué avec les boutons.'
    }
  ),
  D(
    'chauf',
    2,
    'Programmateur fil pilote resté sur hors-gel',
    "Le programmateur envoie l'ordre « hors-gel » par le fil pilote : tous les radiateurs maintiennent seulement 7 à 8 °C.",
    'Remettre le programmateur en mode automatique ou confort.',
    [
      'Bonjour, tous les radiateurs sont tièdes depuis le retour de vacances.',
      'Allô, la maison ne chauffe plus, les radiateurs sont à peine tièdes.'
    ],
    {
      autre: 'Tous les radiateurs font pareil.',
      depuis: 'Depuis notre retour de vacances.',
      tableau: 'Un programmateur affiche un petit flocon.'
    }
  ),
  D(
    'chauf',
    2,
    'Résistance de convecteur coupée',
    "La résistance du convecteur est coupée : le voyant s'allume mais il ne chauffe plus.",
    'Mesurer la résistance (ohmmètre, hors tension) ; remplacer le convecteur.',
    [
      'Bonjour, un convecteur a le voyant allumé mais il reste froid.',
      'Allô, mon radiateur ne chauffe plus du tout.'
    ],
    {
      voyant: 'Le voyant est allumé.',
      autre: 'Les autres radiateurs chauffent.',
      age: 'Il a plus de 20 ans.'
    }
  ),
  D(
    'chauf',
    3,
    'Fil pilote coupé : un radiateur reste en confort permanent',
    'Sans ordre sur le fil pilote, un radiateur reste en mode confort : il chauffe même quand les autres baissent.',
    'Contrôler la continuité du fil pilote entre programmateur et radiateur, refaire la connexion.',
    [
      'Bonjour, un radiateur chauffe tout le temps, même la nuit quand les autres baissent.',
      'Allô, la chambre est toujours trop chaude la nuit.'
    ],
    {
      autre: 'Les autres baissent bien la nuit.',
      travaux: 'On a refait la peinture et décroché ce radiateur.',
      heure: 'Même la nuit, en mode éco.'
    }
  ),
  D(
    'chauf',
    3,
    'Délesteur réglé trop bas : le chauffage est coupé trop souvent',
    "Le délesteur coupe le chauffage pour ne pas dépasser la puissance souscrite ; son seuil est trop bas, il coupe dès qu'on cuisine.",
    "Régler le seuil du délesteur selon l'abonnement et les priorités de délestage.",
    [
      "Bonjour, les radiateurs s'arrêtent dès qu'on fait la cuisine.",
      'Allô, il fait froid le soir, les radiateurs se coupent tout seuls.'
    ],
    {
      quand: 'Quand le four ou la plaque marchent.',
      tableau: "Il y a un délesteur avec des voyants qui s'allument.",
      abo: '9 kVA.'
    }
  ),
  D(
    'chauf',
    3,
    'Radiateur qui chauffe en permanence : thermostat bloqué',
    'Le contact du thermostat est soudé : le radiateur chauffe sans arrêt, quelle que soit la consigne.',
    'Remplacer le thermostat ou le radiateur ; vérifier le fil pilote.',
    [
      'Bonjour, un radiateur chauffe à fond même au minimum.',
      'Allô, la pièce est à 26 °C, le radiateur ne coupe jamais.'
    ],
    {
      voyant: 'Le voyant reste allumé tout le temps.',
      autre: 'Les autres radiateurs régulent bien.',
      odeur: 'Ça sent la poussière chaude.'
    }
  ),
  D(
    'chauf',
    3,
    'Pompe à chaleur en sécurité (unité extérieure en givre)',
    "Par grand froid, l'unité extérieure givre ; si le dégivrage échoue, la PAC se met en sécurité avec un code d'erreur.",
    "Noter le code, vérifier que l'unité extérieure est dégagée ; faire intervenir le frigoriste si le défaut revient.",
    [
      'Bonjour, ma pompe à chaleur ne chauffe plus depuis les gelées.',
      'Allô, la PAC affiche une erreur depuis cette nuit.'
    ],
    {
      meteo: "Depuis qu'il gèle.",
      voyant: "Un code d'erreur sur la télécommande.",
      exterieur: "L'unité extérieure est couverte de glace."
    }
  ),
  D(
    'chauf',
    4,
    'Sonde de régulation du plancher chauffant hors service',
    'La sonde de température du plancher est coupée : le régulateur ne sait plus la température et coupe ou chauffe à fond par sécurité.',
    'Mesurer la résistance de la sonde (valeur selon température) et la remplacer.',
    [
      'Bonjour, le plancher chauffant ne chauffe plus du tout.',
      'Allô, mon thermostat de plancher affiche une erreur.'
    ],
    {
      voyant: 'Le thermostat affiche « E2 », une erreur de sonde.',
      travaux: 'On a refait le carrelage dans la pièce.',
      autre: 'Les autres pièces chauffent.'
    }
  ),

  // ---------- Moteurs ----------
  D(
    'mot',
    1,
    'Courroie qui patine',
    'Le moteur tourne mais la courroie glisse : la machine ne suit pas.',
    "Retendre ou remplacer la courroie, contrôler l'alignement des poulies.",
    [
      "Bonjour, le moteur de ma machine tourne mais l'outil ne tourne pas.",
      'Allô, ma scie fait du bruit et la lame tourne au ralenti.'
    ],
    {
      mouv: 'Le moteur tourne bien, la machine pas.',
      bruit: 'Un sifflement aigu.',
      odeur: 'Une odeur de caoutchouc.'
    }
  ),
  D(
    'mot',
    2,
    'Roulements de moteur usés',
    'Les roulements usés font du bruit, chauffent et forcent le moteur.',
    "Remplacer les roulements ; vérifier l'alignement et la charge.",
    ['Bonjour, mon moteur fait un bruit de ferraille.', 'Allô, le moteur de la pompe grince et chauffe.'],
    {
      bruit: 'Un bruit de grincement, de ferraille.',
      odeur: 'Il est très chaud au toucher.',
      age: 'Il tourne tous les jours depuis 12 ans.'
    }
  ),
  D(
    'mot',
    2,
    'Pompe bloquée par des débris : protection thermique du moteur',
    'La roue de la pompe est bloquée : le moteur force, chauffe et sa protection thermique interne le coupe.',
    'Couper, nettoyer la pompe et son filtre, vérifier que le rotor tourne librement.',
    [
      "Bonjour, la pompe de la piscine s'arrête toute seule après quelques minutes.",
      'Allô, ma pompe démarre puis se coupe.'
    ],
    {
      mouv: "Elle ronfle fort, puis s'arrête.",
      exterieur: 'Une pompe de piscine.',
      repet: 'Après quelques minutes, à chaque fois.'
    }
  ),
  D(
    'mot',
    3,
    'Condensateur de démarrage hors service (moteur monophasé)',
    "Un moteur monophasé a besoin de son condensateur pour démarrer : sans lui, il ronfle sans démarrer, mais part si on lance l'arbre à la main.",
    'Remplacer le condensateur par la même valeur (µF et tension).',
    [
      'Bonjour, mon compresseur ronfle mais ne démarre pas.',
      'Allô, le moteur de la bétonnière bourdonne sans tourner.'
    ],
    {
      mouv: 'Il ronfle ; si je pousse la courroie à la main, il démarre.',
      bruit: 'Un ronflement.',
      quoi: "Rien n'a sauté tout de suite."
    }
  ),
  D(
    'mot',
    4,
    "Moteur couplé en triangle au lieu d'étoile",
    'La plaque indique 230/400 V : sur un réseau 400 V, le moteur doit être couplé en étoile. En triangle, chaque enroulement reçoit 400 V : il chauffe et la protection coupe.',
    'Remettre les barrettes en étoile selon la plaque signalétique.',
    [
      'Bonjour, le moteur neuf chauffe énormément et le relais thermique déclenche.',
      'Allô, mon nouveau moteur tourne mais devient brûlant.'
    ],
    {
      travaux: 'On vient de remplacer le moteur.',
      mouv: 'Il démarre fort, puis le thermique coupe.',
      tableau: 'Les barrettes sont en triangle, la plaque dit 230/400 V.'
    }
  ),
  D(
    'mot',
    4,
    "Rampe d'accélération trop courte : le variateur se met en défaut",
    "Avec une rampe d'accélération trop courte, le moteur demande trop de courant au démarrage : le variateur coupe en surintensité.",
    "Allonger la rampe d'accélération et vérifier les paramètres moteur.",
    [
      'Bonjour, le variateur affiche une erreur au démarrage du tapis.',
      'Allô, le convoyeur ne démarre plus, le variateur se met en défaut.'
    ],
    {
      voyant: 'Le variateur affiche « OC », surintensité.',
      travaux: "Quelqu'un a modifié les réglages hier.",
      mouv: "Il démarre une seconde puis tout s'arrête."
    }
  ),

  // ---------- Commande et automatisme ----------
  D(
    'cmd',
    1,
    "Arrêt d'urgence resté enfoncé",
    "Le bouton d'arrêt d'urgence est verrouillé enfoncé : la commande est coupée tant qu'on ne le déverrouille pas.",
    "Vérifier la raison de l'arrêt, puis déverrouiller le bouton (tourner ou tirer) et réarmer.",
    [
      'Bonjour, la machine ne démarre plus du tout, mais les voyants sont allumés.',
      "Allô, rien ne se passe quand j'appuie sur Marche."
    ],
    {
      mouv: 'Rien ne bouge.',
      voyant: 'Le voyant « défaut » est rouge.',
      tableau: 'Le gros bouton rouge coup de poing est enfoncé.'
    }
  ),
  D(
    'cmd',
    2,
    'Fusible du circuit de commande fondu',
    "Le circuit de commande (souvent en 24 V par un transformateur) est protégé par un petit fusible : s'il fond, plus aucune commande ne fonctionne.",
    'Trouver la cause (court-circuit dans la commande), remplacer le fusible par le même calibre.',
    [
      'Bonjour, plus aucun bouton ne marche sur la machine, aucun voyant.',
      'Allô, le pupitre est tout éteint.'
    ],
    {
      voyant: 'Tous les voyants du pupitre sont éteints.',
      tableau: 'Le transformateur de commande a un petit fusible noirci.',
      mouv: 'Rien ne se passe.'
    }
  ),
  D(
    'cmd',
    3,
    'Bouton arrêt (contact NF) coupé',
    "Le contact à ouverture du bouton Arrêt est en série dans la commande : s'il est cassé ou son fil coupé, la marche ne peut plus s'alimenter.",
    'Contrôler la continuité du contact NF au repos et son câblage ; remplacer le bloc contact.',
    [
      "Bonjour, quand j'appuie sur Marche, rien ne se passe, pas d'arrêt d'urgence enclenché.",
      'Allô, ma machine refuse de démarrer.'
    ],
    {
      mouv: 'Rien, même pas un bruit de contacteur.',
      voyant: 'Le voyant sous tension est allumé.',
      travaux: 'Le pupitre a pris un coup de chariot.'
    }
  ),
  D(
    'cmd',
    3,
    'Relais thermique réglé trop bas',
    "Le relais thermique est réglé sous le courant nominal du moteur : il déclenche alors que le moteur n'est pas en surcharge.",
    'Régler le thermique sur le courant nominal lu sur la plaque du moteur.',
    [
      "Bonjour, le moteur s'arrête au bout de quelques minutes, même à vide.",
      'Allô, le relais thermique saute sans arrêt sur le moteur neuf.'
    ],
    {
      mouv: "Il démarre, puis s'arrête au bout de quelques minutes.",
      tableau: 'Le thermique est réglé sur 2,5 A, la plaque du moteur indique 4,1 A.',
      travaux: 'Moteur remplacé la semaine dernière.'
    }
  ),
  D(
    'cmd',
    3,
    "Capteur inductif décalé : le convoyeur ne s'arrête plus",
    "Le capteur inductif détecte les pièces métalliques à quelques millimètres : s'il est décalé ou encrassé, il ne détecte plus et le cycle continue.",
    'Repositionner le capteur à la bonne distance, le nettoyer, vérifier sa LED.',
    [
      "Bonjour, le convoyeur ne s'arrête plus en fin de course.",
      'Allô, les pièces tombent au bout du tapis.'
    ],
    {
      voyant: "La petite LED du capteur ne s'allume plus au passage des pièces.",
      travaux: 'On a nettoyé la machine au jet hier.',
      mouv: 'Le moteur tourne normalement.'
    }
  ),
  D(
    'cmd',
    4,
    'Bobine de contacteur 24 V alimentée en 230 V',
    'Une bobine 24 V branchée en 230 V grille immédiatement : le contacteur ne colle plus et sent le brûlé.',
    'Remplacer le contacteur par un modèle à la bonne tension de bobine, vérifier le schéma.',
    [
      'Bonjour, on a changé un contacteur et ça a fumé.',
      'Allô, le contacteur neuf ne fonctionne pas et sent le brûlé.'
    ],
    {
      travaux: 'On a remplacé le contacteur hier par celui du magasin.',
      odeur: 'Une odeur de brûlé sur le contacteur.',
      tableau: 'La bobine indique 24 V, le circuit de commande est en 230 V.'
    }
  ),
  D(
    'cmd',
    4,
    'Automate en STOP après une coupure (pile de sauvegarde vide)',
    "Sans pile de sauvegarde, l'automate perd une partie de sa mémoire ou redémarre en STOP après une coupure de courant.",
    "Remplacer la pile, recharger le programme si besoin, repasser l'automate en RUN.",
    [
      'Bonjour, depuis la coupure de cette nuit, la ligne ne redémarre pas.',
      "Allô, après la panne de courant, l'automate ne fait plus rien."
    ],
    {
      voyant: "Sur l'automate, le voyant RUN est éteint et BATT est allumé.",
      depuis: 'Depuis la coupure de cette nuit.',
      mouv: 'Plus rien ne bouge.'
    }
  ),

  // ---------- Prises ----------
  D(
    'pri',
    1,
    'Prise commandée par un interrupteur',
    'Certaines prises sont commandées par un interrupteur (pour une lampe) : elles ne marchent que quand il est allumé.',
    "Repérer l'interrupteur qui commande la prise ; c'est normal.",
    [
      'Bonjour, une prise du salon ne marche que quand la lumière est allumée.',
      'Allô, ma prise marche une fois sur deux.'
    ],
    {
      lumiere: "Quand on allume l'interrupteur près de la porte, la prise marche.",
      quoi: "Rien n'a sauté.",
      autre: 'Les autres prises marchent.'
    }
  ),
  D(
    'pri',
    1,
    'Multiprises en cascade surchargées',
    'Plusieurs multiprises branchées les unes dans les autres avec des appareils puissants : la première chauffe.',
    'Supprimer les cascades, répartir sur plusieurs prises, ajouter des prises si besoin.',
    ['Bonjour, ma multiprise est toute chaude.', 'Allô, ça sent le chaud derrière la télé.'],
    {
      odeur: 'La multiprise est chaude et sent le plastique.',
      appareil: 'Radiateur, bouilloire et ordinateur sur la même multiprise.',
      debranch: 'Le radiateur débranché, elle refroidit.'
    }
  ),
  D(
    'pri',
    1,
    'Prise détachée du mur (griffes desserrées)',
    'Les griffes de fixation ne tiennent plus : la prise sort du mur quand on débranche, les fils risquent de se desserrer.',
    "Couper le circuit, refixer la prise (vis ou nouvelle boîte d'encastrement).",
    ['Bonjour, la prise vient avec la fiche quand je débranche.', 'Allô, ma prise sort du mur.'],
    { quoi: "Rien n'a sauté.", travaux: 'Elle bougeait depuis longtemps.', odeur: "Non, pas d'odeur." }
  ),
  D(
    'pri',
    2,
    'Rallonge enroulée sur son touret qui chauffe',
    "Un câble enroulé chauffe beaucoup plus : avec un appareil puissant, l'isolant peut fondre.",
    'Toujours dérouler complètement le touret, ou utiliser une rallonge adaptée à la puissance.',
    ['Bonjour, ma rallonge sur enrouleur est devenue brûlante.', 'Allô, le touret sent le plastique fondu.'],
    {
      odeur: 'Ça sent le plastique fondu.',
      appareil: 'Un radiateur électrique de chantier.',
      travaux: "La rallonge n'était pas déroulée."
    }
  ),

  // ---------- Divers ----------
  D(
    'div',
    1,
    'Pile du bouton de sonnette sans fil vide',
    "Le bouton d'une sonnette sans fil fonctionne sur pile : quand elle est vide, le carillon ne reçoit plus rien.",
    'Remplacer la pile du bouton (et parfois réappairer).',
    ['Bonjour, ma sonnette sans fil ne sonne plus.', 'Allô, plus personne ne peut sonner chez moi.'],
    {
      exterieur: 'Le bouton sans fil est au portail.',
      voyant: "Le voyant du bouton ne s'allume plus quand on appuie.",
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'div',
    1,
    'Détecteur de fumée qui bipe : pile faible',
    'Un DAAF qui émet un bip toutes les 30 à 60 secondes signale une pile faible.',
    "Remplacer la pile (ou le détecteur s'il est à pile scellée et en fin de vie).",
    [
      'Bonjour, il y a un bip toutes les minutes dans le couloir.',
      'Allô, mon détecteur de fumée bipe tout seul.'
    ],
    {
      bruit: 'Un petit bip aigu toutes les minutes.',
      voyant: 'Le voyant rouge clignote en même temps.',
      age: 'Le détecteur a 5 ou 6 ans.'
    }
  ),
  D(
    'div',
    1,
    "VMC à l'arrêt : disjoncteur de la VMC déclenché",
    "La VMC a son propre circuit : si son disjoncteur est baissé, plus d'aspiration et de l'humidité apparaît.",
    "Réarmer ; s'il redéclenche, vérifier le moteur de la VMC.",
    ['Bonjour, il y a de la buée partout dans la salle de bains.', 'Allô, la VMC ne fait plus de bruit.'],
    {
      bruit: "On n'entend plus la VMC.",
      tableau: 'Le disjoncteur « VMC » est baissé.',
      quoi: 'Le petit disjoncteur de la VMC.'
    }
  ),
  D(
    'div',
    2,
    'Cellules photoélectriques du portail masquées',
    'Les cellules de sécurité ne se voient plus (feuilles, saleté, désalignement) : le portail croit à un obstacle et se rouvre.',
    'Nettoyer et réaligner les cellules, vérifier leur voyant.',
    [
      'Bonjour, mon portail se ferme puis se rouvre tout seul.',
      'Allô, impossible de fermer le portail électrique.'
    ],
    {
      exterieur: 'Un portail motorisé avec deux cellules.',
      voyant: "Le voyant d'une cellule ne s'allume plus.",
      meteo: 'Il y a eu du vent, plein de feuilles.'
    }
  ),
  D(
    'div',
    2,
    'Télécommande du portail : pile vide',
    "La pile de la télécommande est faible : la portée diminue jusqu'à ne plus fonctionner.",
    'Remplacer la pile de la télécommande.',
    [
      'Bonjour, le portail ne répond plus à la télécommande, mais marche avec le bouton.',
      "Allô, je dois être collé au portail pour qu'il s'ouvre."
    ],
    {
      voyant: 'Le voyant de la télécommande est très faible.',
      autre: "Avec l'autre télécommande, ça marche.",
      exterieur: 'Portail coulissant motorisé.'
    }
  ),
  D(
    'div',
    2,
    "Alimentation de l'interphone hors service",
    "L'interphone est alimenté par un petit module dans le tableau : s'il ne fonctionne plus, plus de son ni d'ouverture.",
    "Mesurer la tension de sortie de l'alimentation ; la remplacer.",
    ["Bonjour, l'interphone ne marche plus du tout, ni la gâche.", "Allô, plus de son dans l'interphone."],
    {
      tableau: "Un petit boîtier « interphone » n'a plus de voyant.",
      quoi: "Rien n'a sauté.",
      meteo: "Depuis l'orage."
    }
  ),
  D(
    'div',
    3,
    'Volet roulant radio qui a perdu ses fins de course',
    "Après une coupure ou une mauvaise manipulation, un moteur radio peut perdre ses réglages de fins de course : le volet s'arrête n'importe où.",
    'Refaire le réglage des fins de course selon la notice du moteur.',
    [
      "Bonjour, mon volet roulant s'arrête à mi-hauteur.",
      "Allô, le volet ne descend plus jusqu'en bas depuis la coupure."
    ],
    {
      depuis: 'Depuis la coupure de courant de mardi.',
      mouv: "Il monte et descend, mais s'arrête au mauvais endroit.",
      autre: 'Les autres volets vont bien.'
    }
  ),
  D(
    'div',
    4,
    'Chaudière en défaut : phase et neutre inversés sur son alimentation',
    "Certaines chaudières détectent la flamme par ionisation : avec phase et neutre inversés, elles se mettent en défaut d'allumage.",
    "Vérifier la polarité de l'alimentation de la chaudière, remettre la phase sur la borne L.",
    [
      "Bonjour, depuis qu'on a changé la prise de la chaudière, elle se met en défaut.",
      "Allô, la chaudière ne s'allume plus, erreur de flamme."
    ],
    {
      voyant: 'La chaudière affiche « défaut flamme ».',
      travaux: 'On a remplacé la prise de la chaudière.',
      test: 'Le différentiel fonctionne.'
    }
  ),

  // ---------- Recharge ----------
  D(
    'irve',
    1,
    'Câble de recharge mal enfoncé ou non verrouillé',
    "Si la fiche n'est pas complètement enfoncée et verrouillée, la voiture et la borne refusent de démarrer la charge.",
    "Débrancher, rebrancher à fond jusqu'au clic, vérifier le verrouillage.",
    [
      'Bonjour, ma voiture ne charge pas, la borne attend.',
      'Allô, rien ne se passe quand je branche la voiture.'
    ],
    {
      voyant: 'La borne clignote en bleu, « en attente ».',
      autre: 'Rebranché à fond, ça démarre.',
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'irve',
    1,
    'Charge programmée en heures creuses',
    "La voiture ou la borne est programmée pour ne charger qu'en heures creuses : branchée le soir, elle attend.",
    "Vérifier la programmation dans la voiture ou l'appli, ou forcer une charge immédiate.",
    [
      'Bonjour, je branche la voiture en rentrant et elle ne charge pas.',
      "Allô, ma voiture ne charge qu'à partir de 22 h."
    ],
    {
      heure: 'La charge démarre toute seule vers 22 h.',
      voyant: "L'appli indique « charge programmée ».",
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'irve',
    2,
    'Disjoncteur de la borne déclenché',
    'La borne a son circuit dédié ; si son disjoncteur est baissé, la borne est éteinte.',
    "Réarmer ; s'il redéclenche, chercher le défaut.",
    ['Bonjour, ma borne est complètement éteinte.', 'Allô, plus aucun voyant sur la wallbox.'],
    {
      voyant: 'Aucun voyant, la borne est éteinte.',
      tableau: 'Le disjoncteur « borne » est baissé.',
      quoi: 'Le disjoncteur de la borne.'
    }
  ),
  D(
    'irve',
    3,
    'Borne en surchauffe dans un garage chaud : puissance réduite',
    'Par forte chaleur, la borne réduit sa puissance pour protéger son électronique.',
    'Ventiler le garage, éviter le soleil direct, vérifier les serrages qui pourraient chauffer.',
    [
      "Bonjour, l'été ma voiture charge deux fois moins vite.",
      "Allô, la borne baisse la puissance l'après-midi."
    ],
    {
      meteo: 'Les jours de canicule.',
      voyant: "L'appli indique « limitation température ».",
      heure: "L'après-midi surtout."
    }
  ),
  D(
    'irve',
    4,
    'Délestage dynamique mal configuré (pince de mesure mal placée)',
    "La borne mesure la consommation de la maison avec une pince pour ne pas dépasser l'abonnement. Mal placée, elle croit la maison très chargée et réduit la charge au minimum.",
    "Replacer la pince sur l'arrivée générale, dans le bon sens, et vérifier la puissance paramétrée.",
    ['Bonjour, ma borne charge seulement à 6 A, même la nuit.', 'Allô, la recharge est toujours au minimum.'],
    {
      voyant: "L'appli affiche 6 A seulement.",
      travaux: "L'installateur a ajouté une pince de mesure au tableau.",
      abo: '12 kVA.'
    }
  ),

  // ---------- Photovoltaïque ----------
  D(
    'pv',
    1,
    'Onduleur éteint la nuit (fonctionnement normal)',
    "Un onduleur photovoltaïque s'éteint quand il n'y a plus de soleil : c'est normal.",
    'Rien à faire ; vérifier la production le lendemain en journée.',
    [
      "Bonjour, mon onduleur est tout éteint, l'écran ne montre rien.",
      "Allô, l'onduleur ne s'allume plus le soir."
    ],
    { heure: 'Le soir, après le coucher du soleil.', voyant: 'Aucun voyant.', quoi: "Rien n'a sauté." }
  ),
  D(
    'pv',
    1,
    'Panneaux couverts de neige ou de saleté',
    'La neige ou une couche de saleté masque les cellules : la production chute.',
    "Attendre la fonte, ou nettoyer à l'eau claire sans monter sur le toit sans protection.",
    [
      'Bonjour, ma production solaire est presque nulle depuis deux jours.',
      'Allô, les panneaux ne produisent quasiment rien.'
    ],
    {
      meteo: 'Il a neigé.',
      exterieur: 'Les panneaux sont sur le toit.',
      voyant: "L'onduleur fonctionne, mais produit peu."
    }
  ),
  D(
    'pv',
    2,
    "L'onduleur a perdu le wifi : la supervision n'affiche plus rien",
    "La production continue, seule la communication est coupée : l'appli n'a plus de données.",
    "Reconnecter l'onduleur au wifi (nouveau mot de passe, nouvelle box), vérifier sur l'écran de l'onduleur.",
    [
      'Bonjour, mon appli solaire affiche zéro depuis une semaine.',
      'Allô, je ne vois plus ma production sur le téléphone.'
    ],
    {
      voyant: "Sur l'onduleur lui-même, la production s'affiche normalement.",
      travaux: 'On a changé de box internet.',
      linky: "Le Linky montre de l'injection en journée."
    }
  ),
  D(
    'pv',
    3,
    "Micro-onduleur d'un panneau hors service",
    "Chaque panneau a son micro-onduleur : si l'un tombe en panne, seul ce panneau ne produit plus.",
    'Repérer le panneau à zéro dans la supervision, remplacer son micro-onduleur.',
    [
      "Bonjour, ma production a baissé d'environ un dixième.",
      'Allô, il manque un peu de production, sans raison.'
    ],
    {
      voyant: "Dans l'appli, un seul panneau est à 0 W.",
      meteo: "Il fait beau, pas d'ombre.",
      exterieur: '10 panneaux sur le toit.'
    }
  ),
  D(
    'pv',
    3,
    'Parafoudre DC en fin de vie',
    'Après un orage, le parafoudre côté continu a fonctionné : sa cartouche est à remplacer, son voyant le signale.',
    "Remplacer la cartouche du parafoudre, vérifier l'isolement de la partie DC.",
    [
      "Bonjour, un voyant rouge est apparu dans le coffret solaire après l'orage.",
      'Allô, mon coffret DC a un témoin rouge.'
    ],
    {
      voyant: 'Le parafoudre du coffret DC a une fenêtre rouge.',
      meteo: 'Depuis le gros orage.',
      tableau: 'Le reste du tableau est normal.'
    }
  ),
  D(
    'pv',
    4,
    "Pince d'autoconsommation montée à l'envers",
    "Le système d'autoconsommation mesure le courant avec une pince : montée à l'envers, il prend l'injection pour de la consommation et pilote tout de travers.",
    "Retourner la pince sur l'arrivée (flèche vers la maison) et vérifier l'affichage.",
    [
      'Bonjour, mon appli dit que je consomme beaucoup en plein soleil.',
      'Allô, le routeur ne chauffe pas le ballon quand je produis.'
    ],
    {
      voyant: "L'appli affiche une grosse consommation à midi.",
      travaux: "Le routeur solaire vient d'être installé.",
      eau: "L'eau chaude n'est pas chauffée par le surplus."
    }
  ),

  // ---------- GTB et domotique ----------
  D(
    'gtb',
    1,
    'Pile du thermostat sans fil vide',
    'Le thermostat sans fil ne communique plus avec la chaudière ou le récepteur : le chauffage ne suit plus les consignes.',
    'Changer les piles du thermostat, vérifier la liaison radio.',
    [
      'Bonjour, le chauffage ne suit plus le thermostat.',
      "Allô, mon thermostat d'ambiance ne s'allume plus."
    ],
    {
      voyant: "L'écran du thermostat est éteint ou affiche une pile.",
      quoi: "Rien n'a sauté.",
      age: 'Les piles ont deux ans.'
    }
  ),
  D(
    'gtb',
    2,
    "Programmation horaire pas mise à jour au changement d'heure",
    "Le superviseur n'a pas basculé à l'heure d'hiver : chauffage et éclairage démarrent une heure trop tôt ou trop tard.",
    "Corriger l'heure (ou activer la synchronisation automatique) du superviseur.",
    [
      'Bonjour, le chauffage du bureau démarre une heure trop tard.',
      "Allô, les lumières du hall s'allument une heure trop tôt."
    ],
    {
      heure: 'Toujours une heure de décalage.',
      depuis: "Depuis le changement d'heure.",
      voyant: "L'écran du superviseur affiche une heure fausse."
    }
  ),
  D(
    'gtb',
    2,
    "Passerelle IP éteinte : l'appli ne commande plus rien",
    "Les interrupteurs marchent (le bus fonctionne), mais la passerelle qui relie le bus à internet est éteinte : plus d'accès depuis l'appli.",
    "Vérifier l'alimentation et le câble réseau de la passerelle, la redémarrer.",
    [
      'Bonjour, mon appli domotique ne commande plus rien, mais les interrupteurs marchent.',
      'Allô, impossible de piloter la maison depuis le téléphone.'
    ],
    {
      voyant: 'La passerelle dans le tableau a tous ses voyants éteints.',
      lumiere: 'Avec les interrupteurs, tout marche.',
      travaux: 'On a débranché la box pour la déplacer.'
    }
  ),
  D(
    'gtb',
    3,
    'Sonde de température extérieure placée au soleil',
    "La sonde extérieure exposée au soleil croit qu'il fait doux : la régulation coupe le chauffage alors qu'il fait froid.",
    "Déplacer la sonde sur un mur nord, à l'ombre.",
    [
      "Bonjour, le chauffage se coupe l'après-midi alors qu'il fait froid.",
      'Allô, il fait froid dans les bureaux quand il y a du soleil.'
    ],
    {
      heure: "L'après-midi, quand le soleil tape.",
      exterieur: 'La sonde est sur le mur côté sud.',
      meteo: 'Les jours de grand soleil.'
    }
  ),
  D(
    'gtb',
    4,
    'Deux équipements avec la même adresse sur le bus',
    'Deux appareils ont la même adresse : les messages se mélangent, les équipements réagissent de façon incohérente.',
    'Lister les adresses, corriger le doublon, recharger la configuration.',
    [
      "Bonjour, quand j'allume une salle, une autre s'allume aussi.",
      "Allô, depuis l'ajout d'un module, ça réagit n'importe comment."
    ],
    {
      travaux: 'On a ajouté un module copié sur un autre.',
      lumiere: "Deux salles s'allument ensemble.",
      repet: 'À chaque fois.'
    }
  ),

  // ---------- Réseau et TV ----------
  D(
    'com',
    1,
    'Antenne TV désorientée après une tempête',
    "Le vent a tourné l'antenne : elle ne vise plus l'émetteur, plus de chaînes ou image pixelisée.",
    "Réorienter l'antenne vers l'émetteur avec un mesureur de champ, resserrer le mât.",
    ['Bonjour, plus aucune chaîne depuis la tempête.', "Allô, l'image de la télé est pixelisée."],
    {
      meteo: 'Depuis la tempête.',
      exterieur: "L'antenne râteau sur le toit a l'air de travers.",
      autre: 'Sur toutes les prises TV, pareil.'
    }
  ),
  D(
    'com',
    2,
    'Prise RJ45 non raccordée au coffret (brassage absent)',
    "Le câble de la prise arrive au coffret de communication mais n'est pas brassé vers la box : la prise est « morte ».",
    'Brancher un cordon de brassage entre la prise concernée et la box ou le switch.',
    [
      'Bonjour, la prise réseau du bureau ne marche pas.',
      "Allô, mon ordinateur n'a pas internet sur la prise murale."
    ],
    {
      autre: 'Sur la prise du salon, ça marche.',
      tableau: "Dans le coffret, ce câble n'est relié à rien.",
      voyant: "Le voyant de la carte réseau ne s'allume pas."
    }
  ),
  D(
    'com',
    3,
    'Répartiteur TV ou amplificateur sans alimentation',
    "L'amplificateur TV du coffret de communication est débranché ou en panne : le signal est trop faible sur toutes les prises.",
    "Rebrancher ou remplacer l'amplificateur, contrôler le signal sur les prises.",
    [
      "Bonjour, plus de télé sur aucune prise depuis qu'on a rangé le coffret.",
      'Allô, toutes les télés disent « aucun signal ».'
    ],
    {
      voyant: "Le petit boîtier TV dans le coffret n'a plus de voyant.",
      travaux: 'On a fait du rangement dans le coffret.',
      autre: 'Toutes les prises TV font pareil.'
    }
  ),
  D(
    'com',
    4,
    'Paire mal sertie : le réseau plafonne à 100 Mbit/s',
    'Le gigabit utilise les 4 paires : si une paire est mal sertie, la carte réseau se replie à 100 Mbit/s.',
    'Tester le lien au testeur réseau, refaire le sertissage ou le raccordement de la prise.',
    [
      'Bonjour, ma connexion fibre est lente sur la prise du bureau, mais rapide en wifi.',
      'Allô, je plafonne à 94 Mbit/s en filaire.'
    ],
    {
      voyant: "L'ordinateur indique une liaison à 100 Mbit/s.",
      travaux: "C'est moi qui ai serti la prise.",
      autre: 'Avec un autre câble direct sur la box, 1 Gbit/s.'
    }
  ),
  D(
    'com',
    1,
    'Box internet éteinte (multiprise coupée)',
    "La box est branchée sur une multiprise à interrupteur qu'on a éteinte avec la télé : plus d'internet ni de téléphone.",
    'Rallumer la multiprise ; brancher la box sur une prise qui reste toujours alimentée.',
    ["Bonjour, plus d'internet ni de téléphone fixe depuis ce matin.", "Allô, ma box ne s'allume plus."],
    {
      voyant: 'Aucun voyant sur la box.',
      travaux: "J'ai éteint la multiprise de la télé hier soir.",
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'com',
    2,
    'Câble coaxial écrasé derrière un meuble',
    'Un câble TV écrasé ou plié à angle vif perd son signal : une seule télé est touchée.',
    'Remplacer le cordon coaxial, éviter les plis serrés.',
    [
      "Bonjour, une seule télé n'a plus de chaînes, les autres marchent.",
      'Allô, la télé de la chambre dit « aucun signal ».'
    ],
    {
      autre: 'Les autres télés de la maison marchent.',
      travaux: "On a poussé l'armoire contre le mur.",
      meteo: 'Rien à voir avec le temps.'
    }
  ),
  D(
    'pri',
    1,
    'Obturateurs de la prise bloqués (sécurité enfant)',
    'Les prises ont des éclipses de protection : il faut enfoncer les deux broches en même temps et bien droit, sinon la fiche bloque.',
    'Enfoncer la fiche droite et franchement ; si les éclipses sont cassées, remplacer le mécanisme.',
    [
      'Bonjour, ma fiche ne rentre pas dans la prise neuve.',
      'Allô, impossible de brancher quoi que ce soit sur la nouvelle prise.'
    ],
    {
      travaux: "Les prises viennent d'être changées.",
      autre: 'Sur les anciennes prises, ça rentre.',
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'pri',
    2,
    "Fiche d'appareil abîmée qui chauffe la prise",
    "C'est la fiche de l'appareil qui est abîmée (broche oxydée, desserrée) : elle chauffe et noircit la prise.",
    "Remplacer la fiche ou l'appareil, puis la prise si elle est noircie.",
    ['Bonjour, la prise du radiateur est noircie.', "Allô, la prise de mon chauffage d'appoint chauffe."],
    {
      odeur: 'Ça sent le chaud et la prise est noircie.',
      autre: 'Avec un autre appareil, la prise ne chauffe pas.',
      appareil: "Un vieux radiateur bain d'huile."
    }
  ),
  D(
    'pri',
    3,
    'Terre non raccordée dans la prise',
    "Le fil vert-jaune n'est pas raccordé à la borne de terre de la prise : les appareils de classe I ne sont plus protégés.",
    'Couper, raccorder le conducteur de protection, mesurer la continuité du PE.',
    [
      'Bonjour, mon testeur de prise indique un problème de terre.',
      "Allô, le petit testeur que j'ai acheté allume un voyant rouge sur une prise."
    ],
    {
      voyant: 'Le testeur de prise allume « terre absente ».',
      autre: 'Sur les autres prises, le testeur est vert.',
      travaux: 'Prise changée par un ami le mois dernier.'
    }
  ),
  D(
    'mot',
    3,
    'Condensateur permanent affaibli : moteur qui tourne lentement',
    'Sur un moteur monophasé à condensateur permanent (ventilateur, extracteur), un condensateur affaibli fait tourner le moteur lentement et chauffer.',
    'Mesurer la capacité du condensateur et le remplacer par la même valeur.',
    [
      "Bonjour, le ventilateur de l'atelier tourne au ralenti.",
      "Allô, l'extracteur tourne mollement depuis quelque temps."
    ],
    { mouv: 'Il démarre mal, tourne lentement.', odeur: 'Le moteur est chaud.', age: 'Il a 15 ans.' }
  ),
  D(
    'cmd',
    2,
    'Sécurité de carter ouvert : la machine refuse de démarrer',
    "Le capteur de sécurité du carter ou de la porte détecte qu'il est ouvert : la commande est bloquée volontairement.",
    "Fermer correctement le carter ; vérifier le capteur s'il reste bloqué.",
    [
      "Bonjour, la machine ne veut pas démarrer depuis qu'on a nettoyé.",
      'Allô, rien ne se passe sur la presse après le nettoyage.'
    ],
    {
      travaux: 'On a démonté le carter pour nettoyer.',
      voyant: 'Le voyant « porte ouverte » est allumé.',
      mouv: 'Rien ne bouge.'
    }
  ),
  D(
    'irve',
    2,
    'Badge RFID non reconnu par la borne',
    "La borne est réservée aux badges enregistrés : un badge neuf est refusé tant qu'il n'est pas déclaré.",
    "Enregistrer le badge dans la borne (appli ou interface), ou désactiver l'authentification si elle n'est pas voulue.",
    ['Bonjour, la borne refuse mon nouveau badge.', 'Allô, ma femme ne peut pas charger avec son badge.'],
    {
      voyant: 'La borne clignote en rouge quand on passe le badge.',
      autre: 'Avec mon ancien badge, ça marche.',
      travaux: 'Nouveau badge reçu cette semaine.'
    }
  ),
  D(
    'pv',
    4,
    "Limitation d'injection paramétrée à zéro",
    "L'onduleur est réglé pour ne rien injecter sur le réseau (export à 0) : il bride la production quand la maison consomme peu.",
    "Vérifier le contrat (autoconsommation avec ou sans vente) et le paramètre de limitation d'injection.",
    [
      'Bonjour, en plein soleil mon onduleur produit peu quand on est absents.',
      'Allô, la production chute à midi quand la maison ne consomme rien.'
    ],
    {
      voyant: "L'onduleur affiche « limitation de puissance active ».",
      heure: "À midi, quand personne n'est là.",
      linky: "Le Linky n'indique jamais d'injection."
    }
  ),
  D(
    'gtb',
    3,
    'Mauvaise localisation dans la domotique : volets fermés trop tôt',
    'Le scénario « coucher du soleil » est calculé sur une mauvaise ville ou un mauvais fuseau : les volets se ferment au mauvais moment.',
    'Corriger la localisation et le fuseau horaire dans la box domotique.',
    [
      'Bonjour, mes volets se ferment en plein après-midi.',
      'Allô, le scénario du soir ferme tout bien trop tôt.'
    ],
    {
      heure: 'Vers 16 h, alors que le soleil se couche à 18 h.',
      travaux: 'On a réinstallé la box domotique.',
      mouv: 'Les volets fonctionnent bien sinon.'
    }
  ),
  D(
    'div',
    2,
    'Sécurité de porte du lave-linge défaillante',
    "Le lave-linge ne démarre pas si la sécurité du hublot ne se verrouille pas : c'est un défaut de l'appareil, pas de l'installation.",
    'Vérifier la prise avec un autre appareil, puis faire réparer la sécurité de porte.',
    [
      "Bonjour, mon lave-linge s'allume mais ne démarre pas.",
      'Allô, la machine affiche le programme et rien ne se passe.'
    ],
    {
      voyant: 'Le voyant du hublot clignote.',
      autre: 'La prise marche avec un autre appareil.',
      quoi: "Rien n'a sauté."
    }
  ),
  D(
    'diff',
    3,
    'Un seul différentiel pour toute la maison',
    'Avec un seul différentiel 30 mA en tête, le moindre défaut coupe tout le logement. La norme impose plusieurs différentiels pour répartir les circuits.',
    'Mettre le tableau en conformité : au moins deux différentiels, circuits répartis (8 au plus par différentiel).',
    [
      "Bonjour, à chaque fois qu'il y a un souci, toute la maison est coupée.",
      "Allô, un appareil fait sauter et c'est le noir partout."
    ],
    {
      zone: 'Toute la maison à chaque fois.',
      tableau: 'Il y a un seul interrupteur différentiel en haut, et tous les disjoncteurs dessous.',
      age: 'Le tableau date de 1990.'
    }
  ),
  D(
    'lum',
    4,
    'Détecteur de présence 2 fils : LED qui clignotent faiblement',
    "Un détecteur sans neutre (2 fils) laisse passer un petit courant pour s'alimenter : des LED de faible puissance clignotent ou luisent.",
    'Utiliser un détecteur 3 fils avec neutre, ou ajouter un compensateur aux bornes de la lampe.',
    [
      'Bonjour, les LED du couloir clignotent faiblement même éteintes.',
      'Allô, depuis le nouveau détecteur, les lampes scintillent la nuit.'
    ],
    {
      lumiere: "Elles clignotent faiblement quand c'est éteint.",
      travaux: "On a remplacé l'interrupteur par un détecteur de présence.",
      tableau: "Rien d'anormal au tableau."
    }
  )
];

// ---------- Niveaux des cas d'origine ----------
const DLVL_OLD = {
  "Défaut d'isolement sur le circuit extérieur (humidité dans une prise ou un luminaire de jardin)": 2,
  "Défaut d'isolement dans le lave-linge (résistance de chauffe)": 2,
  "Cumul des courants de fuite : trop d'appareils électroniques sur le même différentiel": 3,
  'Neutres mélangés entre deux circuits protégés par deux différentiels différents': 4,
  'Différentiel de type AC inadapté pour la borne de recharge du véhicule': 3,
  "Défaut sur l'interrupteur différentiel lui-même ou sur le câblage du peigne": 3,
  "Absence de terre sur la prise et appareil en défaut d'isolement": 3,
  "Déclenchements intempestifs dus aux surtensions d'orage": 2,
  "Surcharge du circuit prises de la cuisine (trop d'appareils puissants en même temps)": 1,
  'Court-circuit dans un câble abîmé par un perçage': 1,
  "Dépassement de la puissance souscrite (le disjoncteur d'abonné coupe)": 1,
  'Circuit sous-dimensionné : la plaque de cuisson est sur un disjoncteur et un câble trop faibles': 3,
  'Panne du réseau de distribution (Enedis)': 1,
  'Coupure du neutre (neutre desserré sur un circuit)': 3,
  'Coupure du neutre en triphasé : déséquilibre et surtension': 4,
  "Disjoncteur d'abonné déclenché après un défaut, puis réarmé correctement": 2,
  'Lampes grillées (le télérupteur fonctionne)': 1,
  'Bouton poussoir coincé : la bobine du télérupteur est alimentée en permanence': 3,
  'Bobine du télérupteur coupée (ou fil de commande coupé)': 3,
  'Interrupteur qui coupe le neutre au lieu de la phase': 3,
  "Lueur des LED due à l'interrupteur à voyant lumineux": 2,
  'Variateur non compatible avec les lampes LED': 2,
  'Minuterie réglée en marche forcée (ou poussoir bloqué)': 2,
  'Réglage crépusculaire du détecteur (seuil de luminosité)': 2,
  'Contacteur jour/nuit resté sur la position 0': 2,
  'Résistance du chauffe-eau hors service': 2,
  'Thermostat de sécurité du chauffe-eau déclenché': 3,
  'Contact heures creuses du Linky non raccordé ou non programmé': 3,
  "Manque d'une phase (fusible fondu) : le moteur ronfle": 3,
  "Deux phases inversées : le moteur tourne à l'envers": 2,
  'Relais thermique qui protège un moteur en surcharge mécanique': 2,
  'Protection thermique du moteur de volet roulant (moteur trop sollicité)': 2,
  'Auto-maintien défaillant (contact 13-14 ou son fil)': 3,
  'Contacteur qui vibre : bobine mal alimentée ou noyau encrassé': 4,
  'Mauvais serrage dans la prise : la borne chauffe': 2,
  'Fil desserré dans une prise du repiquage : les prises suivantes ne sont plus alimentées': 3,
  'Transformateur de sonnette hors service': 2,
  'Défaut de terre : la borne contrôle la terre et refuse de charger': 3,
  'Recharge sur une prise ordinaire usée : échauffement, le câble de recharge coupe par sécurité': 2,
  'Dépassement de la puissance souscrite pendant la charge (il faut délester ou piloter la recharge)': 2,
  'La borne ou le câble limitent le courant à 16 A (réglage ou câble de recharge 16 A)': 3,
  "Défaut d'isolement dans la voiture ou son câble : le différentiel de la borne déclenche": 3,
  "Disjoncteur du circuit de production (côté AC) déclenché : l'onduleur ne voit plus le réseau": 2,
  "Ombrage d'une partie des modules (arbre, cheminée, antenne)": 2,
  "Défaut d'isolement côté continu (connecteur MC4 abîmé ou câble pincé)": 4,
  'Une chaîne coupée : sectionneur DC resté ouvert ou connecteur débranché': 3,
  "Tension réseau trop haute : l'onduleur se découple au-delà de 253 V": 4,
  'Détecteur de présence mal réglé (temporisation trop courte ou sensibilité trop faible)': 2,
  "Le nouveau module KNX n'a pas été programmé (adresses à charger avec ETS)": 3,
  'Alimentation du bus KNX en défaut (ou court-circuit sur le bus)': 3,
  'Bus Modbus mal terminé ou mal câblé (résistance de fin de ligne, blindage, polarité A/B)': 4,
  "Fonction de sécurité vent normale (seuil de l'anémomètre réglé trop bas)": 3,
  "Le nouveau driver DALI n'est pas adressé ni affecté à son groupe": 4
};

(() => {
  DCASES.forEach(c => (c.lvl = c.lvl || DLVL_OLD[c.diag] || 2));
  const ci0 = DCASES.length;
  DCASES.push(...DCASES3);
  DCASES3.forEach((c, i) => c.calls.forEach((call, k) => DSC.push({ ci: ci0 + i, k, call })));
})();
