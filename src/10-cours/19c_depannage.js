/**
 * Module : le dépannage pas à pas
 *
 * Cours, vocabulaire et exercices du module.
 */

M({
  id: 'depannage',
  t: 'Dépannage pas à pas',
  ic: 'err',
  col: '#b71c1c',
  ep: 'EP2 · EP3',
  gens: ['diagGen', 'mesureGen', 'contin', 'isolR'],
  sim: true,
  cours: `
# 1. Avant tout diagnostic : protéger les personnes
- **Ton rôle** : le dépannage électrique demande une habilitation adaptée (**BR** pour l'intervention générale, **BS** pour un remplacement simple, **B1V/B2V** pour des travaux). Hors de ton rôle → tu t'arrêtes et tu passes la main.
- **Arrête tout** et protège si : personne électrisée, **fumée**, odeur de brûlé forte, **eau** près du matériel électrique, appareil en feu. Coupe l'alimentation (AGCP), éloigne les personnes, alerte (18 / 112 / 15).
- **Repère toutes les sources** : réseau, mais aussi **panneaux photovoltaïques**, **batteries**, **onduleurs**, groupe électrogène. Couper le tableau ne suffit pas toujours !
- **EPI** (gants isolants vérifiés, écran facial, vêtements adaptés), outillage **isolé 1 000 V**, **balisage**.
- **Consignation** avant toute intervention hors tension : séparer, condamner, identifier, **VAT**, MALT-CC si nécessaire. Après : refermer, retirer ses cadenas, **déconsigner**, remettre en service, **restituer** au client.

# 2. La bonne question, le bon instrument
|Question|Instrument|État|
|Y a-t-il de la tension ? (sécurité)|**VAT**, testé avant et après|avant d'intervenir|
|Quelle tension ?|**multimètre** V~, CAT III ou IV|sous tension|
|Le conducteur est-il coupé ?|**continuité / ohmmètre**|**hors tension**|
|Quel courant consomme le circuit ?|**pince** autour **d'un seul** conducteur|sous tension|
|Y a-t-il une **fuite** à la terre ?|**pince de fuite** autour de **phase + neutre ensemble** (en mA)|sous tension|
|L'isolant est-il bon ?|**contrôleur d'isolement** 500 V|**hors tension**, appareils électroniques débranchés|
- Repères de tension : **230 V** phase-neutre, **230 V** phase-terre, ≈ **0 V** neutre-terre ; en triphasé **400 V** entre phases ; fréquence **50 Hz**.
- Le **bip** de continuité ne prouve pas un **bon contact** : une borne desserrée peut biper et chauffer en charge. Lis la valeur en ohms.
- Le **testeur de prise** (voyants) donne une indication rapide (inversion, absence de terre) mais ne mesure ni la qualité de la terre, ni le serrage, ni le différentiel.
- **Isolement** : < 0,5 MΩ = défaut ; quelques MΩ = à surveiller ; > 100 MΩ = sain.

# 3. Délimiter la panne AVANT de démonter
- **Interroger l'occupant** : depuis quand ? que faisait-on ? quel appareil était en marche ? travaux récents ? météo (pluie, orage) ? ça arrive à quelle heure ?
- **Arbre de départ** — quelle est l'étendue de la panne ?
- **Tout est coupé** : regarde l'AGCP et le **compteur** (message de dépassement de puissance ? écran éteint ?). Demande aux voisins (panne du réseau → **Enedis**). Si l'AGCP est enclenché et le compteur éteint, la cause est **en amont** : ce n'est pas à toi d'intervenir.
- **Une zone est coupée** : au tableau, repère **quel appareil a déclenché** : un **ID** (toute une rangée) ou un **disjoncteur** (un seul circuit).
- **Un seul appareil** : essaie-le sur une **autre prise** qui fonctionne. S'il marche ailleurs, cherche du côté de la prise ou du circuit ; sinon c'est l'appareil.
- **Linky « dépassement de puissance »** : trop d'appareils en même temps pour l'abonnement. On **réduit la consommation** puis on réarme ; si ça se répète : délesteur, étalement des usages ou augmentation de la puissance souscrite.
- **Panne intermittente** : **note** les circonstances (heure, appareils, météo) au lieu de réarmer sans fin.

# 4. Le différentiel déclenche : chercher une fuite à la terre
- **Méthode d'isolement** : abaisse **tous** les disjoncteurs sous cet ID → réarme l'ID → remonte les disjoncteurs **un par un**. Celui qui fait déclencher désigne le **circuit suspect**. Puis, sur ce circuit, débranche les appareils et rebranche-les un par un.
- Si l'ID déclenche **avec tous les disjoncteurs ouverts** : le défaut est **en amont** ou **dans l'ID** → arrête-toi, intervention d'un professionnel habilité sur le tableau.
- **Au branchement d'un appareil** : l'appareil a un défaut d'isolement (résistance de chauffe percée, moteur, câble écrasé). Vérifie-le sur une autre prise / au contrôleur d'isolement.
- **Après la pluie** : humidité dans une boîte ou un luminaire extérieur, câble enterré abîmé. Mesure l'isolement du circuit extérieur.
- **Fuites cumulées** : plusieurs appareils électroniques (box, ordinateurs, TV, LED) ont chacun une petite fuite normale ; additionnées, elles approchent 30 mA. Mesure à la **pince de fuite**, puis **répartis** les circuits sur plusieurs ID ou choisis un type adapté (A, F).
- **Le défaut persiste sans fuite mesurable** : pense au **neutre croisé** (neutre repris sur une autre rangée → deux ID sautent) ou à une **liaison neutre-terre en aval** (le neutre touche le PE dans une boîte : l'ID saute dès qu'il y a une charge).
- **Le bouton Test ne fait pas déclencher** : l'ID est **défectueux** → il ne protège plus personne, on le **remplace**. Le bouton test ne vérifie pas la valeur exacte de déclenchement : on utilise un contrôleur de différentiel.

# 5. Le disjoncteur déclenche : surcharge, court-circuit ou autre ?
- **Après quelques minutes** de fonctionnement : **surcharge** (trop d'appareils puissants sur le circuit). Vérifie à la **pince** : courant > calibre ? Solution : **répartir** les appareils, créer un circuit, jamais augmenter le calibre au hasard.
- **Immédiatement au réarmement** : **court-circuit**. Ne réarme **pas en boucle** ! Débranche tous les appareils : si ça déclenche encore → défaut sur le **câble** ou un **récepteur fixe** (consigner, mesurer la résistance phase-neutre hors tension ≈ 0 Ω = court-circuit, chercher : vis dans un câble, boîte écrasée, fils inversés). Si ça tient → rebranche les appareils un par un.
- **Au démarrage d'un appareil** (moteur, compresseur, transformateur) : fort **courant d'appel** ou appareil défectueux. Vérifie l'appareil avant d'envisager une autre courbe.
- **Déclenche alors que le courant mesuré est faible** (pince < calibre) : le **disjoncteur est défectueux** (fatigué) → le remplacer **à l'identique** (même calibre, même courbe).
- **Le calibre semble insuffisant** : vérifie la **section** du câble et l'usage avant tout ; si le besoin est réel, il faut un **nouveau circuit** adapté.

# 6. Les prises
- **Une seule prise HS**, rien n'a déclenché : appareil ? prise commandée par un interrupteur ? Mesure la tension à la prise ; si absente alors que la précédente est bonne → **connexion desserrée** dans cette prise ou dans la boîte.
- **Plusieurs prises coupées** à la suite : remonte vers le **premier point commun** (la dernière prise qui fonctionne et la première qui ne fonctionne plus) : connexion de repiquage desserrée ou coupée.
- **Prise par intermittence**, **chaude**, **borne brunie**, **odeur de brûlé** : **mauvais serrage** ou prise surchargée → **consigner**, remplacer la prise, refaire les connexions, vérifier le conducteur (couper la partie abîmée).
- **Tension affichée mais l'appareil ne marche pas** : un multimètre peut afficher une tension « fantôme » sur un conducteur coupé (couplage capacitif) ; et si le **neutre est coupé**, la mesure phase-neutre donne 0 V mais **neutre-terre ≈ 230 V** (le neutre « remonte » à travers les appareils). Mesure toujours **les trois** : L-N, L-PE, N-PE.
- **Un appareil « pique »** : sa carcasse est sous tension (défaut d'isolement) **et** le courant ne s'écoule pas → **conducteur de protection coupé** ou absent. Danger immédiat : débrancher, consigner, vérifier la **continuité du PE**, réparer l'appareil.

# 7. L'éclairage
- **Un point éteint** : lampe (essaie une lampe neuve compatible), luminaire, connexion, ou alimentation. Sous tension : mesure à la **douille** (ou au DCL) interrupteur fermé.
- **Plusieurs points éteints** : cherche la coupure **commune** (protection, boîte de dérivation commune, retour commun).
- **L'interrupteur ne commande plus** : tension à son entrée (L) ? Et en sortie (retour) quand il est fermé ? Entrée OK et sortie 0 V → **interrupteur HS**.
- **Va-et-vient qui ne fonctionne que dans certaines positions** : une **navette** est coupée (ou mal raccordée). Contrôle la continuité de chaque navette hors tension.
- **Télérupteur qui ne commute plus** : un seul poussoir ne marche pas → **ce poussoir** ; aucun poussoir ne marche, on n'entend pas de « clac » → **tension à la bobine** pendant l'appui ? présente = **bobine HS** ; absente = commande (protection, fil). On entend le « clac » mais pas de lumière → **contact du télérupteur** ou circuit d'éclairage.
- **LED qui clignote ou luit faiblement** éteinte : interrupteur **à voyant** non compatible, **neutre coupé** par l'interrupteur au lieu de la phase, ou longueur de câble (induction). Vérifier que l'interrupteur coupe bien la **phase**, ajouter un compensateur si besoin.

# 8. Chauffe-eau, plaques, four
- **Chauffe-eau qui ne chauffe plus** : disjoncteur ? **contacteur J/N** (position, voyant) ? tension aux bornes du chauffe-eau ?
- **Marche en forcé mais pas en automatique** : la **commande heures creuses** n'arrive pas à la bobine du contacteur (contact du compteur, fil de commande, programmation) → l'appareil n'est pas en cause.
- **Alimenté (230 V aux bornes) mais reste froid** : **thermostat de sécurité** déclenché (bouton à réarmer, en chercher la cause) ou **résistance coupée** (mesure hors tension : OL au lieu de quelques dizaines d'ohms).
- **Le différentiel saute la nuit** quand le chauffe-eau démarre : **résistance en défaut d'isolement** (entartrée, percée).
- **Plaques qui ne s'allument plus** : disjoncteur 32 A ? **boîte de connexion** (borne desserrée et brûlée) ? sinon défaut interne de l'appareil (SAV).
- **Four éteint** : programmation / horloge (affichage « 0:00 » clignotant après une coupure), sécurité de porte, puis alimentation ; s'il fait **déclencher**, défaut interne probable.

# 9. Clore le diagnostic
- Réparer **après consignation**, avec du matériel **équivalent** (même calibre, même section, même type).
- **Vérifier** : essais de fonctionnement + essais de sécurité (continuité PE, isolement, test ID).
- **Rendre compte** : fiche d'intervention (symptôme, mesures, cause, travaux, pièces, temps), conseils au client, et **recommandations** si l'installation présente d'autres anomalies.
`,
  gloss: [
    ['Arbre de départ', 'Première question : tout est coupé, une zone, ou un seul appareil ?'],
    ["Méthode d'isolement", "Abaisser tous les disjoncteurs, réarmer l'ID, remonter un par un."],
    ['Pince de fuite', 'Pince autour de phase + neutre : mesure la fuite à la terre en mA.'],
    ['Fuites cumulées', "Petites fuites normales d'appareils électroniques qui s'additionnent."],
    ['Liaison neutre-terre en aval', "Neutre en contact avec le PE après l'ID : déclenchements en charge."],
    ['Tension fantôme', 'Tension affichée par couplage sur un conducteur coupé, sans puissance.'],
    ['Neutre coupé', 'L-N = 0 V mais N-PE ≈ 230 V à travers les appareils.'],
    ['Premier point commun', 'Endroit où chercher quand plusieurs prises à la suite sont coupées.'],
    ['Thermostat de sécurité', 'Coupe le chauffe-eau en surchauffe ; bouton à réarmer.'],
    ['Réarmement en boucle', 'Erreur : réarmer sans chercher un court-circuit, dangereux.'],
    ['Dépassement de puissance', "Le compteur coupe : trop d'appareils pour l'abonnement."],
    ['Disjoncteur fatigué', "Déclenche sous son calibre : à remplacer à l'identique."]
  ],
  ex: [
    q(
      "Tout le logement est coupé, l'AGCP est enclenché, le compteur est éteint, les voisins aussi sont dans le noir. Que faire ?",
      [
        "Panne du réseau : prévenir Enedis, ne pas intervenir sur l'installation",
        "Remplacer l'AGCP",
        'Démonter le tableau',
        'Réarmer tous les disjoncteurs en boucle'
      ],
      ''
    ),
    q(
      'Le Linky affiche « dépassement de puissance ». Première action ?',
      [
        'Réduire la consommation (couper four, radiateurs…) puis réarmer',
        "Changer le calibre de l'AGCP soi-même",
        'Remplacer un ID',
        "Mesurer l'isolement"
      ],
      ''
    ),
    q(
      "L'ID de la rangée 2 a déclenché. Quelle méthode applique-t-on ?",
      [
        "Abaisser tous ses disjoncteurs, réarmer l'ID, remonter les disjoncteurs un par un",
        "Réarmer l'ID plusieurs fois jusqu'à ce qu'il tienne",
        "Remplacer l'ID par un 300 mA",
        'Débrancher la terre'
      ],
      ''
    ),
    q(
      "L'ID déclenche même avec tous ses disjoncteurs ouverts. Conclusion ?",
      [
        "Défaut en amont ou dans l'ID : arrêter et faire intervenir un professionnel habilité",
        'Un appareil est en défaut',
        'Une surcharge sur les prises',
        'Un court-circuit dans une lampe'
      ],
      ''
    ),
    q(
      'Le disjoncteur des prises de la cuisine saute 10 minutes après avoir lancé la bouilloire, le grille-pain et le micro-ondes. Cause ?',
      ['Surcharge', 'Court-circuit', "Défaut d'isolement", 'Neutre croisé'],
      ''
    ),
    q(
      "Un disjoncteur déclenche instantanément dès qu'on le réarme, appareils débranchés. Que fais-tu ?",
      [
        'Je ne réarme plus, je consigne et je cherche un court-circuit sur le câble ou un récepteur fixe',
        'Je réarme 10 fois',
        'Je mets un calibre plus gros',
        'Je shunte le disjoncteur'
      ],
      ''
    ),
    q(
      'Comment mesurer un courant de fuite à la pince ?',
      [
        'En enserrant phase et neutre ensemble',
        'En enserrant la phase seule',
        'En enserrant le PE et la phase',
        'Hors tension'
      ],
      'Courant aller – courant retour = fuite.'
    ),
    q(
      "Une prise n'a pas de tension, la précédente sur le circuit fonctionne. Où chercher ?",
      [
        'Connexion entre les deux (bornes de repiquage)',
        "À l'AGCP",
        'Au compteur',
        'Dans le différentiel 500 mA'
      ],
      ''
    ),
    q(
      'À une prise : L-N = 0 V, L-PE = 230 V, N-PE = 230 V (appareils branchés). Diagnostic ?',
      ['Neutre coupé en amont', 'Phase coupée', 'Terre coupée', 'Tout est normal'],
      'Le neutre « remonte » à 230 V à travers les appareils.'
    ),
    q(
      'À une prise : L-N = 230 V, L-PE = 0 V, N-PE = 0 V. Diagnostic ?',
      ['Conducteur de protection (terre) coupé ou absent', 'Neutre coupé', 'Phase coupée', 'Court-circuit'],
      ''
    ),
    q(
      'Un client se plaint que son lave-linge « pique ». Que soupçonner ?',
      [
        "Un défaut d'isolement de l'appareil ET un PE coupé ou absent",
        'Une surcharge',
        'Une lampe grillée',
        'Un dépassement de puissance'
      ],
      ''
    ),
    q(
      'Un va-et-vient fonctionne seulement dans certaines positions. Cause probable ?',
      [
        'Une navette coupée ou mal raccordée',
        'La lampe est HS',
        'Le disjoncteur est trop faible',
        'Le différentiel est type AC'
      ],
      ''
    ),
    q(
      "Télérupteur : aucun poussoir ne fonctionne, pas de « clac », 230 V aux bornes A1-A2 pendant l'appui. Cause ?",
      ['Bobine du télérupteur HS', 'Poussoir défectueux', 'Lampe grillée', 'Neutre croisé'],
      ''
    ),
    q(
      'Télérupteur : un seul des quatre poussoirs ne fonctionne pas. Cause ?',
      ['Ce poussoir (ou son câblage)', 'La bobine', 'Le contact du télérupteur', 'Le disjoncteur'],
      ''
    ),
    q(
      'Le chauffe-eau chauffe en marche forcée mais jamais en automatique. Cause ?',
      [
        "La commande heures creuses n'arrive pas au contacteur",
        'La résistance est coupée',
        'Le thermostat de sécurité',
        'Le disjoncteur 20 A'
      ],
      ''
    ),
    q(
      "230 V aux bornes du chauffe-eau, mais 0 A à la pince et l'eau reste froide. Que vérifier ?",
      [
        'Thermostat de sécurité déclenché ou résistance coupée (mesure hors tension)',
        'Le contacteur jour/nuit',
        "L'AGCP",
        'La pince de fuite'
      ],
      ''
    ),
    q(
      'Le différentiel saute chaque nuit vers 23 h 30 (début des heures creuses). Suspect n°1 ?',
      ["La résistance du chauffe-eau en défaut d'isolement", 'Une lampe LED', 'Le four', 'La box internet'],
      ''
    ),
    q(
      'Un disjoncteur 20 A déclenche alors que la pince mesure 9 A. Que conclure ?',
      [
        "Le disjoncteur est probablement défectueux : le remplacer à l'identique",
        'Il faut un 32 A',
        "C'est un court-circuit",
        'La prise de terre est mauvaise'
      ],
      ''
    ),
    q(
      'Une LED reste faiblement allumée interrupteur éteint. Que vérifier en premier ?',
      [
        "Que l'interrupteur coupe la phase (et pas le neutre) ou s'il a un voyant",
        'Le calibre du disjoncteur',
        'La prise de terre',
        'Le type du différentiel'
      ],
      ''
    ),
    q(
      "Le bouton test d'un ID ne le fait pas déclencher. Que faire ?",
      [
        'Le remplacer : il ne protège plus',
        "Rien, c'est normal",
        'Le réarmer plus fort',
        'Le passer en 300 mA'
      ],
      ''
    ),
    q(
      "Pour mesurer l'isolement d'un circuit, il faut :",
      [
        'Le consigner et débrancher les appareils électroniques',
        'Le laisser sous tension',
        'Brancher tous les appareils',
        "Ouvrir l'AGCP seulement, sans VAT"
      ],
      ''
    ),
    q(
      'Une prise est brunie et chaude. Cause la plus probable ?',
      [
        'Mauvais serrage (contact résistant qui chauffe)',
        'Différentiel trop sensible',
        'Prise de terre trop bonne',
        'Tension trop faible'
      ],
      ''
    ),
    q(
      'Le four affiche 0:00 qui clignote et ne chauffe pas après une coupure. Que faire ?',
      [
        "Régler l'horloge / sortir du mode programmation",
        'Changer la résistance',
        'Remplacer le disjoncteur',
        'Appeler Enedis'
      ],
      ''
    ),
    q(
      'Le bip de continuité retentit sur une borne. Cela prouve-t-il un bon contact ?',
      [
        'Non : lire la valeur en ohms, une borne desserrée peut biper et chauffer en charge',
        'Oui, toujours',
        'Seulement en 400 V',
        'Oui si le fil est rouge'
      ],
      ''
    ),

    vf("Avant de démonter une prise, on consigne le circuit et on vérifie l'absence de tension.", true, ''),
    vf(
      'Si tout le logement est coupé, on commence par démonter les prises.',
      false,
      'La cause est en amont : AGCP, compteur, réseau.'
    ),
    vf(
      'On peut réarmer un disjoncteur plusieurs fois de suite pour voir si un court-circuit disparaît.',
      false,
      "Chaque réarmement sur court-circuit est dangereux et use l'appareil."
    ),
    vf(
      'Un appareil qui fonctionne sur une autre prise est hors de cause.',
      true,
      "Le problème vient de la prise ou du circuit d'origine."
    ),
    vf(
      "Plusieurs petits courants de fuite d'appareils électroniques peuvent faire déclencher un ID 30 mA.",
      true,
      ''
    ),
    vf("Un neutre croisé fait déclencher les ID même sans défaut d'isolement.", true, ''),
    vf(
      'Le testeur de prise à voyants mesure la valeur de la prise de terre.',
      false,
      'Il donne seulement une indication.'
    ),
    vf(
      'Remplacer un disjoncteur défectueux par un calibre supérieur règle le problème.',
      false,
      "À l'identique, sinon le câble n'est plus protégé."
    ),
    vf(
      "Couper l'AGCP suffit toujours à supprimer toute tension, même avec des panneaux solaires.",
      false,
      "Les panneaux, batteries et onduleurs sont d'autres sources."
    ),
    vf('Une borne desserrée peut provoquer une panne intermittente et un échauffement.', true, ''),
    vf(
      'Si un ID déclenche avec tous les disjoncteurs ouverts, le défaut est sur un des circuits.',
      false,
      "Le défaut est en amont ou dans l'ID."
    ),
    vf('Après une réparation, on refait les essais de fonctionnement et de sécurité.', true, ''),

    tr(
      "Quand l'ID saute : on abaisse [tous] les disjoncteurs, on réarme l'[ID], puis on remonte les disjoncteurs [un par un].",
      ['aucun', 'AGCP', 'tous ensemble'],
      ''
    ),
    tr(
      'Disjoncteur qui saute [immédiatement] = court-circuit ; après quelques [minutes] = surcharge ; [différentiel] qui saute = fuite à la terre.',
      ['jamais', 'secondes', 'parafoudre'],
      ''
    ),
    tr(
      'Pour une fuite, la pince enserre la [phase] et le [neutre] ensemble ; pour un courant de charge, [un seul] conducteur.',
      ['terre', 'trois'],
      ''
    ),
    tr('Neutre coupé : L-N = [0] V et N-PE ≈ [230] V à travers les appareils.', ['400', '12'], ''),
    tr(
      "Chauffe-eau en marche forcée OK mais pas en auto : la commande [heures creuses] n'arrive pas à la [bobine] du contacteur.",
      ['résistance', 'LED'],
      ''
    ),
    tr(
      "Avant de démonter, on [consigne] le circuit et on vérifie l'absence de tension avec un [VAT].",
      ['réarme', 'tournevis testeur'],
      ''
    ),

    rel('Relie le symptôme au diagnostic', [
      ['Disjoncteur saute dès le réarmement', 'Court-circuit'],
      ['Disjoncteur saute après 10 min', 'Surcharge'],
      ['ID saute à chaque pluie', "Isolement d'un circuit extérieur"],
      ['Deux ID sautent ensemble', 'Neutre croisé'],
      ['Appareil qui pique', "Défaut d'isolement + PE coupé"],
      ['Test ID sans effet', 'ID défectueux']
    ]),
    rel('Relie la mesure au résultat attendu sur une prise saine', [
      ['L-N', '230 V'],
      ['L-PE', '230 V'],
      ['N-PE', '≈ 0 V'],
      ['Isolement (hors tension)', '> 100 MΩ'],
      ['Continuité PE', '< 1 Ω']
    ]),
    rel('Relie la panne de télérupteur à sa cause', [
      ['Un seul poussoir sans effet', 'Ce poussoir'],
      ['Pas de clac, 230 V à la bobine', 'Bobine HS'],
      ['Pas de clac, 0 V à la bobine', 'Commande / protection'],
      ['Clac mais pas de lumière', 'Contact du télérupteur ou lampe']
    ]),

    cw('Mots croisés : dépannage', [
      ['HYPOTHESE', 'Cause supposée à vérifier'],
      ['ISOLEMENT', 'Se mesure sous 500 V continu'],
      ['SURCHARGE', "Trop d'appareils sur un circuit"],
      ['NAVETTE', "Fil coupé d'un va-et-vient capricieux"],
      ['FUITE', 'Courant perdu vers la terre'],
      ['CONSIGNER', 'Obligatoire avant de démonter'],
      ['THERMOSTAT', 'De sécurité, sur le chauffe-eau'],
      ['PINCE', 'Elle mesure sans couper'],
      ['ENEDIS', 'À appeler en cas de panne du réseau']
    ]),

    er(
      "Le disjoncteur saute dès le réarmement : c'est une {surcharge|court-circuit}.",
      'Immédiat = court-circuit.'
    ),
    er(
      "Pour trouver le circuit qui fait sauter l'ID, on remonte les disjoncteurs {tous ensemble|un par un}.",
      ''
    ),
    er('Pour mesurer une fuite, la pince enserre {la phase seule|la phase et le neutre ensemble}.', ''),
    er(
      "Si l'appareil fonctionne sur une autre prise, le défaut vient {de l'appareil|de la prise ou du circuit d'origine}.",
      ''
    ),
    er('Un appareil qui pique signifie souvent que {le neutre|le conducteur de protection} est coupé.', ''),
    er('Un disjoncteur défectueux se remplace par un calibre {supérieur|identique}.', ''),
    er("Le test d'isolement se fait {sous tension|hors tension}.", ''),
    er('Panne générale chez tous les voisins : on appelle {le Consuel|Enedis}.', ''),

    ord("Remets dans l'ordre l'isolement d'un circuit qui fait sauter l'ID", [
      "Noter quand l'ID saute (réarmement, appareil, météo)",
      'Débrancher les appareils sensibles',
      'Abaisser tous les disjoncteurs sous cet ID',
      "Réarmer l'ID",
      'Remonter les disjoncteurs un par un',
      "Le circuit qui fait sauter l'ID est suspect : débrancher ses appareils et tester un par un",
      "Consigner et mesurer l'isolement du circuit ou de l'appareil fautif"
    ]),
    ord("Remets dans l'ordre la recherche d'un court-circuit", [
      'Ne pas réarmer en boucle',
      'Débrancher tous les appareils du circuit',
      "Réarmer une fois : s'il tient, rebrancher les appareils un par un",
      "S'il redéclenche : consigner le circuit",
      'Mesurer la résistance phase-neutre hors tension',
      'Rechercher le point du défaut (boîtes, prises, récepteurs fixes)',
      'Réparer, contrôler, remettre en service'
    ]),
    ord("Remets dans l'ordre l'arbre de départ", [
      "Écouter l'occupant et noter les circonstances",
      "Déterminer l'étendue : tout, une zone ou un appareil",
      'Regarder le tableau : AGCP, ID, disjoncteur déclenché ?',
      "Choisir l'arbre de diagnostic adapté",
      'Mesurer avec le bon instrument dans le bon état',
      'Conclure, réparer après consignation, vérifier'
    ]),
    tri('Mesure sous tension ou hors tension ?', {
      'Sous tension': [
        'Tension L-N à la prise',
        'Courant à la pince',
        'Fuite à la pince',
        "Test du bouton de l'ID",
        "Tension aux bornes de la bobine pendant l'appui"
      ],
      'Hors tension (après consignation)': [
        "Continuité d'une navette",
        "Isolement d'un circuit",
        'Résistance du chauffe-eau',
        "Résistance phase-neutre d'un câble"
      ]
    }),
    tri('Court-circuit, surcharge ou fuite à la terre ?', {
      'Court-circuit': [
        'Disjoncteur saute instantanément',
        'Vis plantée dans un câble',
        'Phase et neutre en contact dans une boîte'
      ],
      Surcharge: [
        'Saute après plusieurs minutes',
        'Radiateur + four sur le même circuit de prises',
        'Pince : 24 A sur un 20 A'
      ],
      'Fuite à la terre': ["L'ID saute", 'Résistance de chauffe-eau percée', "Boîte extérieure pleine d'eau"]
    })
  ]
});
