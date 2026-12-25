/**
 * Parcours métier : les questions
 *
 * PQ : questions écrites pour les parcours, [niveau 1 à 5, question, bonne réponse, fausse, fausse, fausse, pourquoi, image].
 * PA_Q : séries thématiques puisées dans tout ce qui existe (cours, niveau expert, situations de chantier, PQ).
 * paPool(parcours) : toutes les questions d'une compétence, avec leur niveau. C'est là que les erreurs reviennent.
 */
const PQ = {
  ren: [
    [
      1,
      'Derrière une prise de 1955 : deux fils gainés de tissu, rien d’autre. Que manque-t-il ?',
      'Le conducteur de terre',
      'Le conducteur neutre',
      'Le fil pilote',
      'Le retour de lampe',
      'Les vieux circuits s’arrêtent souvent à deux fils : phase et neutre. Sans terre, un défaut dans un appareil en métal passe par la personne qui le touche.',
      ['tissu', {}]
    ],
    [
      1,
      'Dans une boîte de 1960 : un fil rouge, un gris, un vert uni. Lequel est la terre ?',
      'Impossible à dire : on mesure',
      'Le vert, comme aujourd’hui',
      'Le gris, forcément',
      'Le rouge, il signale un danger',
      'Selon l’époque et l’électricien, les mêmes couleurs ont servi à tout. On coupe, on vérifie l’absence de tension, puis on identifie chaque fil par la mesure.',
      [
        'bornier',
        {
          t: 'Boîte de 1960',
          f: [
            ['?', '#c2352b'],
            ['?', '#8d96a6'],
            ['?', '#2e9d57']
          ]
        }
      ]
    ],
    [
      1,
      'Mise en sécurité ou mise en conformité : quelle différence ?',
      'La première supprime les dangers, la seconde refait tout selon la norme actuelle',
      'La première concerne les appartements, la seconde les maisons',
      'La première est gratuite, la seconde est payante',
      'Aucune : ce sont deux mots pour la même chose',
      'La mise en sécurité traite les six points essentiels d’un logement existant. La conformité à la NF C 15-100 est exigée pour le neuf et la rénovation totale.'
    ],
    [
      1,
      'Combien de temps l’état de l’installation électrique reste-t-il valable ?',
      '3 ans pour une vente, 6 ans pour une location',
      '10 ans dans tous les cas',
      '1 an pour une vente, 2 ans pour une location',
      'Il n’a pas de limite',
      'C’est un constat, pas un certificat de conformité. Il est demandé quand l’installation a plus de 15 ans.'
    ],
    [
      1,
      'Par quoi commence une rénovation, avant même le devis ?',
      'Par un relevé de ce qui existe',
      'Par l’achat du tableau',
      'Par la dépose des vieux fils',
      'Par les saignées du séjour',
      'On ne chiffre pas ce qu’on n’a pas ouvert. Tableau, terre, boîtes, sections, état de l’isolant : on regarde et on note d’abord.',
      ['muet', {}]
    ],
    [
      2,
      'Dans un vieux tableau, tu trouves des fusibles à broche rechargeables. Que dit un diagnostic ?',
      'Ce type de protection n’est plus autorisé',
      'Ils sont acceptés si le fil est neuf',
      'Ils sont acceptés dans les chambres',
      'Ils valent un disjoncteur courbe C',
      'On peut les recharger avec n’importe quel fil : la protection ne vaut plus rien. Fusibles à broche rechargeables et à tabatière sont signalés comme anomalies.'
    ],
    [
      2,
      'Lequel ne fait pas partie des six points d’une mise en sécurité ?',
      'Le nombre de prises par pièce',
      'Une coupure générale accessible',
      'Un différentiel associé à une terre',
      'Des protections adaptées aux sections',
      'Le confort vient après. Les six points : coupure générale, différentiel et terre, surintensités, salle d’eau, rien de nu ni de vétuste, conducteurs protégés.'
    ],
    [
      2,
      'Séjour sans terre, murs refaits, pas question d’ouvrir. Quelle solution propre ?',
      'Une ligne neuve en moulure ou en plinthe, avec sa terre',
      'Relier la terre des prises à leur neutre',
      'Prendre la terre sur le tuyau du radiateur',
      'Poser des prises neuves et ne rien dire',
      'Une moulure passe partout sans ouvrir un mur, et elle apporte une vraie terre depuis le tableau.',
      ['moulure', {}]
    ],
    [
      2,
      'Une prise a une broche de terre, mais aucun fil derrière. Un 30 mA suffit-il à régler le problème ?',
      'Non : il protège, mais la broche vide continue de mentir',
      'Oui, la broche ne sert alors plus à rien',
      'Oui, si le différentiel est de type A',
      'Non, il faut aussi un parafoudre',
      'Le 30 mA est indispensable. Mais celui qui branche un appareil en métal se croit relié à la terre. On la tire, ou on retire la prise trompeuse.',
      ['prise', {}]
    ],
    [
      2,
      'Tu remplaces une ligne. Que deviennent les vieux fils restés dans le mur ?',
      'Débranchés et isolés aux deux bouts, et notés sur la fiche',
      'Laissés branchés au tableau, au cas où',
      'Coupés à ras du mur, sans rien dire',
      'Reliés entre eux et à la terre',
      'Un fil abandonné encore branché est un piège pour le prochain. Débranché des deux côtés, il ne peut plus être remis sous tension par erreur.'
    ],
    [
      2,
      'Dans une boîte, le cuivre est noir et le connecteur a bruni. Que fais-tu ?',
      'Je recoupe jusqu’au cuivre propre et je mets un connecteur neuf',
      'Je resserre bien fort',
      'Je gratte et je remets du ruban',
      'Je referme : ça a tenu vingt ans',
      'Le cuivre qui a chauffé ne se serre plus correctement. On coupe la partie abîmée, on dénude à nouveau, et on contrôle l’échauffement après.',
      ['comble', {}]
    ],
    [
      3,
      'Cloison en briques. Tu veux relier deux boîtes par une saignée en diagonale. Possible ?',
      'Non : une saignée est verticale ou horizontale',
      'Oui, c’est le chemin le plus court',
      'Oui, si elle fait moins de 2 mètres',
      'Oui, si la cloison n’est pas porteuse',
      'En diagonale, on fragilise la cloison sur toute sa longueur, et personne ne devine où passe le câble. Le prochain clou tombera dedans.'
    ],
    [
      3,
      'Où est-il interdit de faire une saignée ?',
      'Au-dessus d’une porte ou d’une fenêtre',
      'Sous une prise existante',
      'Le long d’un angle, à 30 cm',
      'Derrière un meuble',
      'Le mur travaille au-dessus d’une ouverture. On contourne, par le plafond ou par l’autre côté.'
    ],
    [
      3,
      'Une saignée verticale dans une cloison : à quelle distance de l’angle du mur ?',
      '20 cm au moins',
      '2 cm au moins',
      'Dans l’angle, c’est plus discret',
      '1 mètre au moins',
      'Trop près de l’angle, on affaiblit la liaison entre les deux murs.'
    ],
    [
      3,
      'Une saignée horizontale part d’un angle de mur. Jusqu’où peut-elle aller ?',
      '50 cm de chaque côté de l’angle',
      'D’un bout à l’autre de la pièce',
      '2 mètres de chaque côté',
      'Autant qu’on veut, si elle est peu profonde',
      'Une longue saignée horizontale coupe la cloison en deux. On préfère descendre à la verticale depuis le plafond.'
    ],
    [
      3,
      'Une saignée existe déjà d’un côté de la cloison. Tu en veux une en face, au même endroit.',
      'Non : une seule face, sinon la cloison ne tient plus',
      'Oui, si elles ont la même profondeur',
      'Oui, si on rebouche au plâtre',
      'Oui, si l’autre côté est un placard',
      'Deux saignées dos à dos ne laissent presque plus de matière entre elles.'
    ],
    [
      3,
      'Cloison en plaques de plâtre sur rails. Comment passe la gaine ?',
      'Dans le vide, derrière la plaque',
      'Dans une saignée faite dans la plaque',
      'Collée sur la plaque, puis enduite',
      'Dans le joint entre deux plaques',
      'La cloison est creuse : la gaine descend entre les montants, sans rien creuser. Boîte pour cloison creuse, trou de 67.',
      ['gaine', {}]
    ],
    [
      3,
      'Le couvercle d’une moulure électrique doit :',
      'Ne pouvoir s’ouvrir qu’avec un outil',
      'S’ouvrir à la main, pour contrôler',
      'Être vissé tous les 10 cm',
      'Être collé définitivement',
      'Les conducteurs dedans n’ont que leur isolant. Un enfant ne doit pas pouvoir les atteindre ; un électricien doit pouvoir y revenir.',
      ['moulure', {}]
    ],
    [
      3,
      'Les fils d’une vieille boîte sont trop courts pour la nouvelle prise. Que fais-tu ?',
      'Je les prolonge avec des connecteurs, même section, dans la boîte',
      'Je les étire en tirant doucement',
      'Je torsade une rallonge et je mets du ruban',
      'Je recule la prise dans le mur',
      'Un connecteur adapté, la même section, et une boîte qui reste accessible derrière la plaque.'
    ],
    [
      4,
      'Un vieux câble en aluminium arrive au tableau. Pourquoi pas une borne ordinaire ?',
      'Il s’écrase et s’oxyde : il lui faut une borne prévue pour lui',
      'Il ne laisse pas passer l’alternatif',
      'Il est trop conducteur pour la borne',
      'Il fausse le différentiel',
      'L’aluminium se tasse sous la vis : le contact se desserre et chauffe. Et au contact direct du cuivre, il se corrode.'
    ],
    [
      4,
      'Salle de bains de 1974 : une prise à 40 cm de la baignoire. Ta décision ?',
      'La supprimer, ou la reculer à plus de 60 cm',
      'La garder, avec un clapet',
      'La garder, avec un 10 mA',
      'La remonter à 1,80 m',
      'À moins de 60 cm du bord, on est dans le volume 2 : aucune prise ordinaire. La hauteur n’y change rien.',
      ['volumes', { x: 40 }]
    ],
    [
      4,
      'Rénovation totale : le distributeur a coupé le branchement. Qu’exige-t-il pour remettre le courant ?',
      'L’attestation de conformité visée par le Consuel',
      'La facture du tableau neuf',
      'Une photo du tableau terminé',
      'L’accord écrit des voisins',
      'L’électricien remplit et signe l’attestation, le Consuel la vise. Sans elle, pas de remise sous tension.'
    ],
    [
      4,
      'Tu remplaces seulement un tableau, sans faire couper le réseau par le distributeur. Le Consuel est-il obligatoire ?',
      'Non, mais le client peut demander une attestation',
      'Oui, dans tous les cas',
      'Oui, au-dessus de 1 000 €',
      'Non, et il est impossible d’en demander une',
      'L’obligation vise le neuf et la rénovation totale avec mise hors tension par le distributeur. En rénovation partielle, l’attestation est possible, à la demande du client.'
    ],
    [
      4,
      'Qui doit faire réaliser le repérage amiante avant travaux ?',
      'Celui qui commande les travaux, avant qu’ils commencent',
      'L’électricien, le premier jour',
      'Le voisin du dessous',
      'Personne, si l’on perce peu',
      'Il fait partie des documents à exiger pour un bâtiment dont le permis date d’avant juillet 1997. Sans lui, on ne perce pas un matériau suspect.',
      ['amiante', {}]
    ],
    [
      4,
      'Logement d’avant 1949. Outre l’amiante, quel risque dans les vieilles peintures ?',
      'Le plomb',
      'Le mercure',
      'Le cuivre',
      'Le chlore',
      'Poncer ou rainurer une peinture au plomb disperse des poussières toxiques, surtout pour les enfants. On se renseigne avant.'
    ],
    [
      4,
      'Tu fais vingt mètres de saignées. Quelle protection contre la poussière ?',
      'Rainureuse avec aspirateur, et masque FFP3',
      'Une fenêtre ouverte',
      'Un foulard humide',
      'Rien si tu fais vite',
      'La poussière de silice abîme les poumons sans retour possible. On l’aspire à la source, et on se protège quand même.'
    ],
    [
      4,
      'La famille reste chez elle. Tu coupes la cuisine trois jours. Que prévois-tu ?',
      'Une ligne provisoire, sous 30 mA, pour le réfrigérateur',
      'Une rallonge depuis le palier',
      'Un sac de glace',
      'Rien, ils iront au restaurant',
      'Un chantier habité se prépare avec les gens : ce qui doit rester alimenté, et quand on coupe. Le provisoire est protégé comme le reste.'
    ],
    [
      5,
      'Le client veut garder les circuits de 1995. Que vérifies-tu avant de les raccorder au tableau neuf ?',
      'Section, isolement, continuité de la terre, et le bon neutre avec chaque phase',
      'La couleur des plaques de finition',
      'La marque des anciennes prises',
      'La longueur des gaines seulement',
      'Un circuit ancien peut très bien resservir. Mais il se prouve par des mesures, pas par sa bonne mine.',
      ['cable', {}]
    ],
    [
      5,
      'Un circuit conservé donne 0,3 MΩ sous 500 V, rien de branché. Tu le raccordes ?',
      'Non : il faut au moins 0,5 MΩ, je cherche le défaut',
      'Oui : c’est bien plus que 100 Ω',
      'Oui, derrière un différentiel de 300 mA',
      'Oui, s’il ne fait pas sauter le disjoncteur',
      'En dessous de 0,5 MΩ, l’isolant est blessé ou humide. Coupe la ligne en deux, mesure chaque moitié : le défaut sera vite trouvé.',
      [
        'mes',
        {
          g: 'borne',
          a: {},
          me: { t: 'M', a: 'L', b: 'T', v: '0,3', n: 'Phase et terre', at: '0,5 MΩ au moins', ok: false }
        }
      ]
    ],
    [
      5,
      'Le client refuse de traiter un danger que tu as vu. Que fais-tu ?',
      'Je l’écris sur le devis ou par courrier, et j’en garde la trace',
      'Je n’insiste pas, c’est chez lui',
      'Je répare quand même et je facture',
      'Je lui fais signer une décharge et j’oublie',
      'C’est ton devoir de conseil. L’écrit protège les habitants, et toi aussi.'
    ],
    [
      5,
      'Rénovation complète : dans quel ordre passent les métiers ?',
      'Gaines et boîtes, puis plaquiste et peintre, puis appareillage',
      'Peintre, puis saignées, puis appareillage',
      'Appareillage, puis gaines, puis plaquiste',
      'Plaquiste, puis gaines, puis peintre',
      'L’électricien passe deux fois : avant la fermeture des murs, et tout à la fin. Entre les deux, il photographie ce qui va disparaître.'
    ]
  ],
  tab: [
    [
      1,
      'En venant de la rue, quel est le premier appareil de coupure du logement ?',
      'Le disjoncteur de branchement',
      'Le premier différentiel 30 mA',
      'Le parafoudre',
      'Le contacteur jour-nuit',
      'Compteur, puis disjoncteur de branchement : il coupe toute l’installation. Les différentiels et les divisionnaires viennent après.'
    ],
    [
      1,
      'Un module porte « 30 mA » et un bouton T. C’est :',
      'Un interrupteur différentiel',
      'Un disjoncteur divisionnaire',
      'Un télérupteur',
      'Un parafoudre',
      '30 mA, c’est la fuite qui le fait couper. Le bouton T crée une petite fuite pour vérifier que le mécanisme fonctionne.',
      ['xddr', { s: '30 mA', t: 'A', sur: 'prises' }]
    ],
    [
      1,
      'Que protège d’abord un disjoncteur divisionnaire ?',
      'Le câble de son circuit',
      'La personne qui touche un fil',
      'Le compteur',
      'Les lampes contre les surtensions',
      'Son calibre se choisit d’après la section du fil. Les personnes, elles, sont protégées par le différentiel.',
      ['disj', { c: 'C16', lab: 'fils de 1,5 mm²' }]
    ],
    [
      1,
      'À quoi sert un peigne ?',
      'À relier le différentiel à ses disjoncteurs, sans fil',
      'À tenir les étiquettes',
      'À relier les terres',
      'À refroidir la rangée',
      'Il distribue phase et neutre à toute la rangée. On le coupe à la bonne longueur et on protège ses bouts.'
    ],
    [
      2,
      '17 circuits dans un logement neuf. Combien de différentiels 30 mA au minimum ?',
      '3',
      '2',
      '1',
      '17',
      '8 circuits au plus par différentiel : 17 ÷ 8 donne un peu plus de 2, donc 3.'
    ],
    [
      2,
      'Quels circuits veulent un différentiel de type A ?',
      'La plaque de cuisson et le lave-linge',
      'L’éclairage et les volets',
      'La sonnette et la box',
      'Aucun : le type AC suffit partout',
      'Leur électronique peut créer des défauts qu’un type AC voit mal. Le type F convient aussi, il en fait un peu plus.'
    ],
    [
      2,
      '26 modules à loger, et 20 % de place libre. Quel coffret de rangées de 13 ?',
      '3 rangées',
      '2 rangées',
      '4 rangées',
      '6 rangées',
      '2 rangées font 26 : plein à craquer. 3 rangées font 39, il reste 13 places, soit un tiers.'
    ],
    [
      2,
      'Disjoncteur de branchement réglé à 60 A. Quel différentiel poser sans faire d’autre calcul ?',
      'Un 63 A',
      'Un 40 A',
      'Un 25 A',
      'Un 30 A',
      'Règle de l’amont : le différentiel supporte au moins le réglage du disjoncteur de branchement. Le calibre au-dessus de 60, c’est 63.'
    ],
    [
      2,
      'Tout l’éclairage sous le même différentiel. Qu’est-ce que ça change le jour d’un défaut ?',
      'Toute la maison est dans le noir',
      'Rien, les lampes consomment peu',
      'Le différentiel ne coupe plus',
      'Les ampoules éclatent',
      'On répartit : si une rangée tombe, l’autre éclaire encore le chemin jusqu’au tableau.'
    ],
    [
      3,
      'Un tableau sans une seule étiquette. Comment identifier les circuits ?',
      'Couper un circuit à la fois, regarder ce qui s’éteint, et l’écrire aussitôt',
      'Tout couper, puis tout remonter',
      'Se fier à la couleur des fils',
      'Regarder la place des disjoncteurs',
      'Deux circuits coupés en même temps, et tu ne sais plus lequel fait quoi. Un seul, une observation, une étiquette.',
      ['muet', {}]
    ],
    [
      3,
      'Dans un vieux tableau, tous les neutres arrivent sur une même barrette. Pourquoi est-ce gênant ?',
      'Chaque neutre doit revenir par le même différentiel que sa phase',
      'Le neutre risque de prendre la foudre',
      'La barrette attire l’humidité',
      'Le compteur compte double',
      'Avec deux différentiels, un neutre sur la mauvaise rangée, et les deux voient une fuite qui n’existe pas. Il faut retrouver qui va avec qui.'
    ],
    [
      3,
      'Hors tension, comment retrouver le neutre d’une phase parmi dix fils bleus ?',
      'Un pont phase-neutre au bout du circuit, puis je cherche le bip au tableau',
      'Je prends le bleu le plus proche',
      'Je remets le courant et je touche',
      'Je compare la longueur des fils',
      'Le pont relie les deux fils au bout de la ligne. Au tableau, un seul bleu sonne avec cette phase.',
      [
        'mes',
        {
          g: 'borne',
          a: {},
          me: { t: 'C', a: 'L', b: 'N', v: 'BIP', n: 'Phase et neutre', at: 'continuité', ok: true }
        }
      ]
    ],
    [
      3,
      'Tu as retrouvé tous les neutres avec un pont. Quel oubli ferait un court-circuit à la remise du courant ?',
      'Le pont resté au bout du circuit',
      'La barrette de terre fermée',
      'Une lampe restée allumée',
      'Une étiquette manquante',
      'Le pont relie directement phase et neutre. On les compte en les posant, on les recompte en les retirant.'
    ],
    [
      3,
      'Deux phases différentes sonnent avec le même neutre. Qu’as-tu trouvé ?',
      'Un neutre partagé par deux circuits',
      'Une inversion phase et neutre',
      'Un défaut de terre',
      'Un va-et-vient',
      'Fréquent dans l’ancien. Ce neutre reçoit le retour des deux circuits : il peut chauffer sans que rien ne coupe.'
    ],
    [
      3,
      'Que faire d’un neutre partagé par deux circuits ?',
      'Tirer un neutre, ou mettre les deux sur un seul disjoncteur au calibre du plus petit fil',
      'Le relier à la terre',
      'Le couper en deux au tableau',
      'Mettre un disjoncteur plus gros',
      'Un disjoncteur unique surveille le total. Son calibre suit le fil le plus fin, et on respecte le nombre de points du circuit.'
    ],
    [
      3,
      'Des fils de 1,5 mm² sortent d’un fusible de 25 A. Au nouveau tableau, tu poses :',
      'Un disjoncteur 16 A au plus',
      'Un disjoncteur 25 A, comme avant',
      'Un disjoncteur 20 A',
      'Un disjoncteur 32 A',
      'Ce n’est pas l’ancien calibre qui décide, c’est le fil. 1,5 mm² : 16 A au maximum.',
      ['xfus', { e: 'fil' }]
    ],
    [
      4,
      'Premier geste avant de déposer l’ancien tableau ?',
      'Photographier et étiqueter chaque conducteur',
      'Couper tous les fils au même endroit',
      'Visser le nouveau coffret par-dessus',
      'Retirer les fusibles un par un',
      'Une fois les fils décrochés, plus rien ne dit d’où ils venaient. Une photo et une étiquette par conducteur, et tu gagnes une heure.'
    ],
    [
      4,
      'Disjoncteur de branchement ouvert et cadenassé. Que reste-t-il sous tension dans le tableau ?',
      'Ses bornes amont, venant du compteur',
      'Plus rien',
      'Les bornes des différentiels',
      'La barrette de terre',
      'L’arrivée du réseau est toujours là. Cache isolant, gants, écran facial, et on ne travaille pas à côté sans ça.',
      [
        'bornier',
        {
          t: 'Arrivée du général',
          som: 1,
          f: [
            ['N', 'N'],
            ['L', 'L']
          ]
        }
      ]
    ],
    [
      4,
      'Avant de mesurer l’isolement sous 500 V, que débranches-tu ?',
      'Le parafoudre et les appareils électroniques',
      'La prise de terre',
      'Les disjoncteurs',
      'Les interrupteurs simples',
      'Le parafoudre conduit au-dessus d’un seuil : il fausserait la mesure. Et l’électronique n’aime pas 500 volts.',
      ['para', {}]
    ],
    [
      4,
      'Pourquoi serrer les bornes d’un tableau au tournevis dynamométrique ?',
      'Trop peu, ça chauffe ; trop fort, ça écrase le fil ou casse la borne',
      'Pour aller plus vite',
      'Pour ne pas rayer les vis',
      'Pour que le différentiel soit plus sensible',
      'Le couple est écrit sur l’appareil ou dans la notice. Un mauvais serrage est la première cause d’échauffement dans un tableau.'
    ],
    [
      4,
      'Dans quel ordre remettre sous tension un tableau neuf ?',
      'Général, un différentiel, puis ses disjoncteurs un par un',
      'Tous les disjoncteurs, puis le général',
      'Le général avec tout enclenché, pour gagner du temps',
      'Les disjoncteurs les plus gros d’abord',
      'Un défaut se voit tout de suite, et tu sais quel circuit l’a causé. Puis on teste chaque différentiel.'
    ],
    [
      4,
      'Tout est remonté. Un différentiel saute dès qu’on allume une lampe de l’autre rangée. Tu penses à :',
      'Un neutre raccordé sur la mauvaise rangée',
      'Une lampe trop puissante',
      'Un disjoncteur trop faible',
      'Un parafoudre usé',
      'Le courant part par un différentiel et revient par l’autre. Chacun croit voir une fuite.'
    ],
    [
      5,
      'Tableau triphasé : 10 A sur L1, 10 A sur L2, 10 A sur L3, des résistances. Courant dans le neutre ?',
      '0 A',
      '10 A',
      '30 A',
      '17 A',
      'Trois courants égaux, décalés de 120° : ils s’annulent. C’est tout l’intérêt d’équilibrer.'
    ],
    [
      5,
      'Un tableau pour l’atelier, au bout de 25 m de câble. Que pose-t-on au départ, dans la maison ?',
      'Un disjoncteur qui protège ce câble',
      'Rien : l’atelier a ses propres disjoncteurs',
      'Un télérupteur',
      'Un interrupteur va-et-vient',
      'Le câble de liaison doit être protégé dès son départ, au calibre de sa section. La chute de tension se calcule aussi.'
    ],
    [
      5,
      'Un client veut une borne de 7,4 kW. Son disjoncteur de branchement est réglé à 45 A. Que proposes-tu ?',
      'Un pilotage qui baisse la charge quand la maison tire, ou un abonnement plus fort',
      'La même chose, on verra bien',
      'Un différentiel de 300 mA',
      'Deux bornes, pour répartir',
      '7,4 kW, c’est 32 A à elle seule. Il ne reste que 13 A pour la plaque, le chauffe-eau et le reste.',
      ['borneve', {}]
    ],
    [
      5,
      'Des panneaux solaires arrivent au tableau. Quelle étiquette devient obligatoire ?',
      'Attention, deux sources de tension',
      'Attention, haute tension',
      'Installation neuve',
      'Ne pas ouvrir la nuit',
      'Celui qui coupe le disjoncteur de branchement doit savoir que l’onduleur est une deuxième arrivée.'
    ]
  ]
};
/** Les questions des parcours, au format du lecteur d'exercices. */
const PQI = Object.fromEntries(
  Object.entries(PQ).map(([d, L]) => [
    d,
    L.map(([lv, t, a, b, c, e, x, art], i) => ({
      k: 'qcm',
      t,
      a: [a, b, c, e].filter(Boolean),
      x,
      art,
      id: `pq:${d}:${i}`,
      nv: lv,
      _m: d === 'ren' ? 'pieces' : 'tableau'
    }))
  ])
);

/** Les situations de chantier de « Ma boîte », de l'école et de SOS, relues comme des questions. */
const paDeBo = (L, cle, nv, mod) =>
  L.map((q, i) => {
    const z = boQ(q);
    return {
      k: 'qcm',
      t: anTxt(z.q),
      a: z.r.map(anTxt),
      x: anTxt(z.x),
      art: z.a,
      id: `${cle}:${i}`,
      nv,
      _m: mod
    };
  });
let PA_BO = null;
/** Familles : mur, occ, gen, tab, cui, sdb, lum, ext, res, ve, pv, mot, pro, anc (69e), sal, bur, rec, cli, app, neu, momo, cha, sos. */
function paBo(f) {
  if (!PA_BO) {
    PA_BO = {};
    const md1 = {
      mur: 'cables',
      occ: 'maintenance',
      gen: 'securite',
      tab: 'tableau',
      cui: 'pieces',
      sdb: 'pieces',
      lum: 'eclairage',
      ext: 'pieces',
      res: 'comm',
      ve: 'irve',
      pv: 'pv',
      mot: 'moteurs',
      pro: 'industriel',
      anc: 'pieces'
    };
    for (const k in BO_SIT) PA_BO[k] = paDeBo(BO_SIT[k], 'bs:' + k, 3, md1[k]);
    PA_BO.sal = paDeBo(BO_SAQ, 'bs:sal', 4, 'depannage');
    PA_BO.bur = paDeBo(BO_BUR, 'bs:bur', 4, 'maintenance');
    PA_BO.rec = paDeBo(BO_REC, 'bs:rec', 2, 'maintenance');
    PA_BO.cli = paDeBo(EC_CLI, 'bs:cli', 2, 'maintenance');
    PA_BO.app = paDeBo(
      EC_APP.map(([q, ...z]) => [q + ' Que sors-tu ?', ...z]),
      'bs:app',
      2,
      'mesures'
    );
    PA_BO.neu = paDeBo(EC_NEU, 'bs:neu', 4, 'depannage');
    PA_BO.momo = paDeBo(EC_MOT, 'bs:momo', 3, 'moteurs');
    PA_BO.cha = paDeBo(EC_CHA, 'bs:cha', 3, 'depannage');
    PA_BO.sos = paDeBo(
      Object.entries(SOS_PQ).flatMap(([k, L]) =>
        L.filter(q => q[0] === 'k').map(q => [
          `Panne : ${FAULTS.find(f => f.k === k).name.toLowerCase()}. ${q[1]}`,
          ...q.slice(2)
        ])
      ),
      'bs:sos',
      3,
      'depannage'
    );
  }
  return PA_BO[f] || [];
}

/**
 * Séries d'exercices. m : [module, motif]… dans les cours, x : [thème expert, motif]…, bo : familles de situations, pq : [thème, niveaux], g : calculs à glisser.
 */
const PA_Q = {
  'sec-corps': {
    t: 'Le courant et le corps',
    m: [['securite', /corps|mA|contact|électris|électrocu|cœur|fibrill|50 V|tétan/i]]
  },
  'sec-cons': {
    t: 'Consigner et vérifier',
    m: [['securite', /consign|\bVAT\b|absence de tension|cadenas|condamn|attestation/i]]
  },
  'sec-hab': {
    t: 'Habilitation et zones',
    m: [['securite', /habilit|B1|B2|BR|BC|BS|B0|H0|zone|voisinage|NF C 18/i]],
    x: [['hab', null]]
  },
  'sec-epi': {
    t: 'EPI, accident, secours',
    m: [
      ['securite', /EPI|gant|écran|casque|secour|victime|incendie|extinct|arc/i],
      ['pse', /EPI|accident|secour|risque électrique|danger|SST|prévention/i]
    ]
  },
  'sec-ter': { t: 'Situations de chantier', bo: ['gen', 'pv'], x: [['hab', null]] },
  'ins-lum': { t: 'Commander la lumière', m: [['eclairage', null]] },
  'ins-cab': {
    t: 'Fils, câbles et connexions',
    m: [['cables', /couleur|H07|dénud|connex|borne|gaine|conducteur|section|câble/i]]
  },
  'ins-norme': { t: 'Les règles du logement', m: [['logement', null]] },
  'ins-piece': { t: 'Pièce par pièce', m: [['pieces', null]], bo: ['cui', 'sdb'] },
  'ins-ter': { t: 'Sur le chantier', bo: ['mur', 'cui', 'sdb', 'lum', 'ext', 'occ'], x: [['log', null]] },
  'ins-xp': {
    t: 'Logement, niveau expert',
    x: [
      ['log', null],
      ['cab', null]
    ]
  },
  'dep-meth': {
    t: 'La méthode',
    m: [
      ['maintenance', /méthode|étape|panne|symptôme|diagnost|dépann/i],
      ['depannage', /avant|méthode|ordre|première|d’abord|question/i]
    ]
  },
  'dep-prot': {
    t: 'Ce qui saute, et pourquoi',
    m: [['depannage', /disjoncteur|différentiel|déclench|surcharge|court-circuit|fuite|saute/i]]
  },
  'dep-circ': {
    t: 'Prises, lampes, chauffe-eau',
    m: [['depannage', /prise|lampe|éclairage|chauffe-eau|plaque|four|télérupteur|va-et-vient|neutre/i]]
  },
  'dep-ter': { t: 'Chez le client', bo: ['sos', 'cha', 'sal'] },
  'dep-neu': {
    t: 'Les tours du neutre',
    bo: ['neu'],
    m: [
      ['depannage', /neutre/i],
      ['tableau', /neutre/i]
    ]
  },
  'dep-xp': {
    t: 'Diagnostic, niveau expert',
    x: [
      ['mes', null],
      ['ddr', null]
    ],
    bo: ['sal', 'neu']
  },
  'ren-1': { t: 'Reconnaître l’ancien', pq: ['ren', 1, 2], x: [['ren', null]] },
  'ren-2': {
    t: 'Mettre en sécurité',
    pq: ['ren', 1, 2],
    bo: ['anc'],
    m: [
      ['pieces', /ancien|mise en sécurité|conformité|vétust/i],
      ['tableau', /fusible|rénov/i]
    ]
  },
  'ren-3': {
    t: 'Passer les fils',
    pq: ['ren', 3, 3],
    bo: ['mur'],
    m: [['cables', /saignée|goulotte|moulure|encastr|canalisation|plinthe|gaine/i]]
  },
  'ren-4': { t: 'Chantier occupé, bâtiment ancien', pq: ['ren', 4, 4], bo: ['occ', 'sdb', 'anc'] },
  'ren-5': { t: 'Rénovation, niveau expert', pq: ['ren', 4, 5], x: [['ren', null]] },
  'tab-1': {
    t: 'Lire un tableau',
    pq: ['tab', 1, 1],
    m: [['tableau', /AGCP|module|lire|interrupteur différentiel|borne|disjoncteur/i]]
  },
  'tab-2': {
    t: 'Composer un tableau',
    pq: ['tab', 2, 2],
    m: [['tableau', /circuit|ID|calibre|type A|8 |réserve|rangée|peigne/i]],
    g: ['idCal', 'modules', 'nbId']
  },
  'tab-3': {
    t: 'Préparer la refonte',
    pq: ['tab', 3, 3],
    m: [['tableau', /neutre|repér|fusible|rénov|étiquet/i]]
  },
  'tab-4': {
    t: 'Basculer sans se tromper',
    pq: ['tab', 4, 4],
    bo: ['tab'],
    m: [['tableau', /serr|couple|isolement|continuité|ordre|parafoudre/i]]
  },
  'tab-5': {
    t: 'Protections, niveau expert',
    pq: ['tab', 5, 5],
    x: [
      ['prot', null],
      ['ddr', null]
    ],
    m: [['tableau', /triphas|phase|délest/i]]
  },
  'mes-1': {
    t: 'Le multimètre',
    m: [['mesures', /multimètre|tension|intensité|résistance|calibre|ohm|volt|ampère/i]]
  },
  'mes-2': {
    t: 'Quel appareil sortir ?',
    bo: ['app'],
    m: [['mesures', /pince|\bVAT\b|contrôleur|CAT|appareil/i]]
  },
  'mes-3': {
    t: 'Isolement, terre, différentiel',
    m: [
      ['mesures', /isolement|terre|continuité|différentiel|boucle|500 V/i],
      ['maintenance', /isolement|continuité|terre|contrôl|mise en service/i]
    ]
  },
  'mes-4': {
    t: 'Conclure juste',
    x: [
      ['mes', null],
      ['ddr', null]
    ]
  },
  'pla-1': { t: 'Tension, courant, résistance', m: [['bases', null]] },
  'pla-2': { t: 'Symboles et repères', m: [['schemas', null]] },
  'pla-3': { t: 'Puissance et énergie', m: [['puissance', null]] },
  'pla-4': {
    t: 'Câbles et sections, expert',
    x: [
      ['cab', null],
      ['prot', null]
    ]
  },
  'con-1': {
    t: 'Chauffe-eau et chauffage',
    m: [
      ['energie', /chauff|eau|fil pilote|pompe|thermostat|heures creuses/i],
      ['pieces', /chauff|VMC|volet|fil pilote/i],
      ['tableau', /contacteur|heures creuses|jour/i]
    ]
  },
  'con-2': {
    t: 'Volets, VMC, minuteries',
    m: [
      ['moteurs', /volet|condensateur|monophas/i],
      ['eclairage', /minuterie|détecteur|télérupteur|variat/i],
      ['pieces', /VMC|volet/i]
    ]
  },
  'con-3': { t: 'Le bâtiment qui réfléchit', m: [['gtb', null]] },
  'con-4': {
    t: 'Confort, cas de terrain',
    bo: ['cha', 'lum'],
    x: [['log', /pilote|chauffe-eau|volet|VMC|LED|sonnette/i]]
  },
  'vdi-1': { t: 'Courants faibles', m: [['comm', null]] },
  'vdi-2': {
    t: 'Réseau, niveau expert',
    x: [['vdi', null]],
    bo: ['res'],
    m: [['comm', /fibre|catégorie|grade|paire|testeur|défaut/i]]
  },
  'vdi-3': {
    t: 'Les bus de terrain',
    m: [['gtb', /bus|KNX|DALI|Modbus|RS-485|adress|paire|topolog/i]]
  },
  'mot-1': {
    t: 'Le moteur et sa plaque',
    m: [['moteurs', /plaque|couplage|étoile|triangle|vitesse|moteur asynchrone|kW|cos/i]]
  },
  'mot-2': {
    t: 'La commande',
    m: [['moteurs', /contacteur|auto-maintien|bobine|marche|arrêt|relais|thermique|aM/i]],
    bo: ['mot', 'momo']
  },
  'mot-3': { t: 'Industrie et automatismes', m: [['industriel', null]] },
  'mot-4': {
    t: 'Industrie, niveau expert',
    x: [
      ['mot', null],
      ['ter', null]
    ],
    bo: ['pro', 'mot']
  },
  'nrj-1': { t: 'Le solaire', m: [['pv', null]] },
  'nrj-2': { t: 'La recharge', m: [['irve', null]] },
  'nrj-3': { t: 'Solaire et recharge, expert', x: [['ene', null]], bo: ['ve', 'pv'] },
  'cli-1': {
    t: 'Parler au client',
    bo: ['cli', 'rec', 'occ'],
    m: [['maintenance', /client|fiche|intervention|parler/i]]
  },
  'cli-2': {
    t: 'Chiffrer',
    m: [['maths', /devis|prix|TVA|remise|%|pourcent|coût|euro/i]],
    g: ['pct', 'regle3']
  },
  'cli-3': { t: 'Tenir une entreprise', bo: ['bur', 'sal'], x: [['cha', null]] }
};
/** Toutes les questions d'une série, sans doublon. */
function paDe(Q) {
  const L = [];
  for (const [id, r] of Q.m || [])
    L.push(...MODS.find(m => m.id === id).ex.filter(e => e.k !== 'cw' && (!r || r.test(paTx(e)))));
  for (const [id, r] of Q.x || [])
    L.push(...XPB.find(d => d.id === id).ex.filter(e => !r || r.test(paTx(e))));
  for (const f of Q.bo || []) L.push(...paBo(f));
  if (Q.pq) L.push(...PQI[Q.pq[0]].filter(e => e.nv >= Q.pq[1] && e.nv <= Q.pq[2]));
  return [...new Set(L)];
}
const paTx = e =>
  [e.t, e.x, Array.isArray(e.a) ? e.a.join(' ') : '', Array.isArray(e.s) ? e.s.join(' ') : ''].join(' ');
/** Tire n questions : les ratées et les jamais vues d'abord, puis celles qu'on risque d'oublier. */
function paTire(Q, n) {
  const L = paDe(Q),
    p = e => {
      const r = S.items[e.id];
      if (!r) return 1 + Math.random();
      if (r.b < 2 && r.n > r.ok) return Math.random();
      return paVieux(e) ? 1.5 + Math.random() : 3 + r.b + Math.random();
    },
    g = Q.g ? genItems(Q.g, 2) : [];
  return shuf([
    ...L.map(e => [p(e), e])
      .sort((a, b) => a[0] - b[0])
      .slice(0, n - g.length)
      .map(z => z[1]),
    ...g
  ]);
}
/** Question sue, mais il y a longtemps. */
const paVieux = e => {
  const r = S.items[e.id];
  return !!r && r.b >= 1 && r.b < 5 && Date.now() - r.t > [0, 1, 2, 5, 12, 30][r.b] * 864e5;
};
const paErreur = e => {
  const r = S.items[e.id];
  return !!r && r.b < 2 && r.n > r.ok;
};
/** Difficulté d'une question à niveau égal : son genre, sa source, sa longueur. */
const paDif = e =>
  ({ vf: 0, qcm: 1, trou: 1.5, rel: 2, tri: 2, ord: 2.5, err: 3, num: 3 })[e.k || 'qcm'] +
  (/^(x|bs):/.test(e.id) ? 2 : 0) +
  Math.min(2, (e.t || '').length / 120);
const PA_PL = {};
/** Toutes les questions d'un parcours : celles de ses séries. */
function paPool(p) {
  if (PA_PL[p]) return PA_PL[p];
  const M = new Map();
  PAR[p].niv.forEach((N, i) =>
    N.e.forEach(c => {
      const [k, r] = paCode(c);
      if (k === 'qs') for (const e of paDe(PA_Q[r])) if (!M.has(e.id)) M.set(e.id, { e, nv: e.nv || i + 1 });
    })
  );
  // cinq niveaux de même taille, du plus simple au plus dur : il y a toujours de quoi faire une épreuve
  const L = [...M.values()].map(z => ({ ...z, d: z.nv * 10 + paDif(z.e) })).sort((a, b) => a.d - b.d);
  L.forEach((z, i) => (z.nv = 1 + Math.floor((5 * i) / L.length)));
  // les questions des cas d'école, avec leur dossier : elles tiennent les niveaux au-dessus d'Expert
  for (const c of ceTout()[p] || [])
    c.S.forEach((_, i) => L.push({ e: ceItem(c, i, true), nv: c.nv, d: c.nv * 10 }));
  return (PA_PL[p] = L);
}
