/**
 * Bac à sable — indices, solutions et « à retenir » des expériences guidées
 *
 * Pour chaque expérience :
 *  - ind : indices, du plus général au plus précis (révélés un par un) ;
 *  - sol : câblage de la solution (même format que les fils d'une expérience) ;
 *    le bouton « Pas à pas » corrige ou pose un fil à la fois, « Solution » pose tout ;
 *  - solP : réglages de la solution [appareil, réglage, valeur] ;
 *  - ret : ce qu'il faut retenir (affiché avec la solution).
 */

const BAC_AIDES = {
  allumage: {
    ind: [
      'Le disjoncteur se met sous tension en le touchant (outil Main). Le bouton « Général » fait pareil pour tous.',
      'Pour une mesure, choisis Mesurer puis V et touche deux bornes l’une après l’autre.'
    ],
    ret: 'L’interrupteur coupe la phase : interrupteur ouvert, la lampe n’a plus de tension par rapport à la terre. Phase en marron, retour en orange, neutre en bleu, terre en vert-jaune.'
  },
  cc: {
    ind: [
      'Un court-circuit franc, c’est la phase reliée au neutre sans récepteur entre les deux.',
      'Seule l’impédance de la boucle (réseau + fils) limite le courant : plus les fils sont longs ou fins, plus le courant de court-circuit baisse.'
    ],
    ret: 'Le déclencheur magnétique coupe instantanément au-delà de quelques fois In (5 à 10 In en courbe C). Si les fils sont trop longs, le courant de court-circuit peut rester sous ce seuil : c’est pour cela que la longueur des circuits est limitée.'
  },
  surcharge: {
    ind: [
      'Le thermique ne réagit pas à 1,13 × In : il faut nettement plus pour qu’il déclenche.',
      'Additionne les courants : radiateur environ 8,7 A, bouilloire environ 9,6 A, aspirateur environ 5 A.'
    ],
    ret: 'Le déclencheur thermique (bilame) protège le câble contre les surcharges : plus le dépassement est fort, plus il coupe vite. Ici le temps est accéléré.'
  },
  defaut: {
    ind: [
      'Le courant de fuite part vers la terre au lieu de revenir par le neutre.',
      'Le différentiel compare ce qui part et ce qui revient.'
    ],
    ret: 'Avec une masse reliée à la terre, le défaut provoque un courant de fuite important : le différentiel 30 mA coupe avant que quelqu’un touche l’appareil.'
  },
  sansterre: {
    ind: [
      'Sans conducteur de protection, la carcasse en défaut reste sous tension sans que rien ne coupe.',
      'Il manque un fil : entre la borne PE de la prise et la terre du disjoncteur.'
    ],
    sol: [
      ['Q.L', 'P.L', 'L', 2.5],
      ['Q.N', 'P.N', 'N', 2.5],
      ['Q.PE', 'P.PE', 'PE', 2.5]
    ],
    ret: 'La mise à la terre des masses et le différentiel 30 mA vont ensemble : la terre fait passer le courant de défaut, le différentiel le détecte et coupe.'
  },
  sansdiff: {
    ind: [
      'Le disjoncteur seul ne voit qu’une fraction d’ampère : il ne protège que les câbles.',
      'Ouvre la fiche du disjoncteur (roue dentée) : le réglage « Différentiel » est sur « aucun ».'
    ],
    solP: [['Q', 'idg', 'ID1']],
    ret: 'Seul un différentiel 30 mA protège les personnes contre le contact avec une masse en défaut. Il est obligatoire sur tous les circuits du logement.'
  },
  neutre: {
    ind: [
      'Interrupteur ouvert, vue des tensions : les deux bornes de la lampe sont encore à 230 V.',
      'L’interrupteur doit être placé sur la phase, jamais sur le neutre.',
      'Phase du disjoncteur → L de l’interrupteur, 1 de l’interrupteur → L de la lampe, N de la lampe → N du disjoncteur.'
    ],
    sol: [
      ['Q.L', 'S.L', 'L'],
      ['S.1', 'E.L', 'R'],
      ['E.N', 'Q.N', 'N'],
      ['E.PE', 'Q.PE', 'PE']
    ],
    ret: 'Un interrupteur sur le neutre éteint la lampe mais laisse la douille sous tension : danger au changement d’ampoule. On coupe toujours la phase.'
  },
  longueur: {
    ind: [
      'La résistance d’un fil vaut R = ρ × L / S : plus il est long et fin, plus elle est grande.',
      'Deux leviers : raccourcir le circuit ou augmenter la section.',
      'En 6 mm² sur 100 m, la chute de tension passe sous 5 % et le court-circuit redevient franc.'
    ],
    sol: [
      ['Q.L', 'P.L', 'L', 6, 100],
      ['Q.N', 'P.N', 'N', 6, 100],
      ['Q.PE', 'P.PE', 'PE', 6, 100]
    ],
    ret: 'Sur un long circuit, on augmente la section pour limiter la chute de tension (5 % au plus hors éclairage) et garder un courant de court-circuit assez fort pour le magnétique.'
  },
  serrage: {
    ind: [
      'Le bout du fil marron côté prise est « mal serré ».',
      'Outil Dénuder : touche ce fil près de la prise et choisis « Dénudé à la bonne longueur ».'
    ],
    sol: [
      ['Q.L', 'P.L', 'L', 2.5, 5],
      ['Q.N', 'P.N', 'N', 2.5],
      ['Q.PE', 'P.PE', 'PE', 2.5]
    ],
    ret: 'Une connexion desserrée chauffe (P = R × I²) sans que le disjoncteur le voie. Bon dénudage et bon serrage évitent l’échauffement : c’est une cause majeure d’incendie.'
  },
  calibre: {
    ind: [
      'Le disjoncteur protège le câble : son calibre dépend de la section.',
      '1,5 mm² → 16 A au plus ; 2,5 mm² → 20 A.',
      'Radiateur et bouilloire (environ 17 A) : 20 A et 2,5 mm². L’aspirateur en plus dépasse 20 A : il lui faut un autre circuit.'
    ],
    solP: [['Q', 'In', 20]],
    sol: [
      ['Q.L', 'P1.L', 'L', 2.5],
      ['Q.N', 'P1.N', 'N', 2.5],
      ['Q.PE', 'P1.PE', 'PE', 2.5],
      ['P1.L', 'P2.L', 'L', 2.5],
      ['P1.N', 'P2.N', 'N', 2.5],
      ['P1.PE', 'P2.PE', 'PE', 2.5]
    ],
    ret: 'On choisit d’abord la section d’après le courant, puis un calibre qui protège cette section. Si un appareil fait dépasser 20 A sur des prises, on le met sur un autre circuit. Un calibre trop fort laisse le câble chauffer sans jamais couper.'
  },
  reparer: {
    ind: [
      'Coupe d’abord le disjoncteur : on ne répare jamais sous tension.',
      'Un bout « coupé net » ne fait pas contact dans une borne : il faut le dénuder (outil Dénuder).',
      'Glisse chaque bout dénudé dans une entrée différente de la Wago.'
    ],
    sol: [
      ['Q.L', 'S.L', 'L'],
      ['S.1', 'W.a', 'R', 1.5, 1.5],
      ['W.b', 'E.L', 'R', 1.5, 1.5],
      ['E.N', 'Q.N', 'N'],
      ['E.PE', 'Q.PE', 'PE']
    ],
    ret: 'Pour raccorder deux conducteurs : consignation, dénudage à la longueur indiquée sur la borne, un fil par entrée de Wago. Jamais de fils simplement torsadés.'
  },
  vv: {
    ind: [
      'La phase arrive sur le commun C du premier va-et-vient ; le commun C du second repart vers la lampe.',
      'Les deux navettes relient les bornes 1 et 2 des deux va-et-vient.',
      'La lampe reçoit le neutre et la terre directement depuis le disjoncteur.'
    ],
    sol: [
      ['Q.L', 'S1.C', 'L'],
      ['S1.1', 'S2.1', 'R'],
      ['S1.2', 'S2.2', 'R'],
      ['S2.C', 'E.L', 'R'],
      ['E.N', 'Q.N', 'N'],
      ['E.PE', 'Q.PE', 'PE']
    ],
    ret: 'Va-et-vient : phase sur le C du premier, deux navettes, retour depuis le C du second. Chaque appareil inverse l’état de la lampe.'
  },
  telerupteur: {
    ind: [
      'Deux circuits : la commande (poussoirs → bobine A1-A2) et la puissance (contact 1-2 → lampes).',
      'Les poussoirs sont en parallèle : la phase arrive sur la borne 1 de chacun, la borne 2 de chacun va sur A1.',
      'A2 au neutre. La phase arrive aussi sur la borne 1 du télérupteur, sa borne 2 alimente les lampes en parallèle.'
    ],
    sol: [
      ['Q.L', 'B1.1', 'L'],
      ['B1.1', 'B2.1', 'L'],
      ['B1.2', 'TL.A1', 'R'],
      ['B2.2', 'TL.A1', 'R'],
      ['TL.A2', 'Q.N', 'N'],
      ['Q.L', 'TL.1', 'L'],
      ['TL.2', 'E1.L', 'R'],
      ['E1.L', 'E2.L', 'R'],
      ['E1.N', 'Q.N', 'N'],
      ['E1.N', 'E2.N', 'N'],
      ['E1.PE', 'Q.PE', 'PE'],
      ['E1.PE', 'E2.PE', 'PE']
    ],
    ret: 'Le télérupteur change d’état à chaque impulsion sur sa bobine. On ajoute autant de poussoirs qu’on veut, tous en parallèle.'
  },
  etoile: {
    ind: [
      'Les enroulements sont prévus pour 230 V ; le réseau donne 400 V entre phases.',
      'En étoile, chaque enroulement est entre une phase et le point commun : il reçoit 400 / √3 = 230 V.',
      'Relie W2, U2 et V2 entre elles.'
    ],
    sol: [
      ['Q.L1', 'M.U1', 'L'],
      ['Q.L2', 'M.V1', 'L2'],
      ['Q.L3', 'M.W1', 'L3'],
      ['Q.PE', 'M.PE', 'PE'],
      ['M.W2', 'M.U2', 'L', 1.5, 0.5],
      ['M.U2', 'M.V2', 'L', 1.5, 0.5]
    ],
    ret: 'Moteur 230/400 V sur réseau 400 V : couplage étoile. Sur réseau 230 V entre phases, on le couplerait en triangle. Inverser deux phases inverse le sens de rotation.'
  },
  pv: {
    ind: ['Un onduleur raccordé au réseau a besoin du réseau pour se synchroniser.'],
    ret: 'Protection de découplage : sans réseau, l’onduleur s’arrête. Une coupure du réseau ne laisse jamais une ligne alimentée par une installation photovoltaïque.'
  },
  prises: {
    ind: [
      'Touche ✓ pour voir la fiche du circuit et le nombre de prises.',
      'Ouvre la fiche d’une prise (roue dentée) : le bouton « Repiquer une prise » en ajoute une, déjà câblée.'
    ],
    ret: 'Circuit de prises : 8 au plus en 16 A / 1,5 mm², 12 au plus en 20 A / 2,5 mm². Les prises de la cuisine ont leur propre circuit (6 au plus).'
  },
  plaque: {
    ind: [
      '7 200 W sous 230 V : I = P / U, environ 31 A.',
      'Il faut un disjoncteur qui tienne ce courant… et une section que ce calibre protège.',
      '32 A et 6 mm².'
    ],
    solP: [['Q', 'In', 32]],
    sol: [
      ['Q.L', 'K.L', 'L', 6],
      ['Q.N', 'K.N', 'N', 6],
      ['Q.PE', 'K.PE', 'PE', 6]
    ],
    ret: 'Plaque de cuisson monophasée : circuit dédié, 32 A, 6 mm², différentiel 30 mA de type A.'
  },
  vmc: {
    ind: ['Le va-et-vient envoie la phase soit vers V1, soit vers V2 : jamais les deux.'],
    ret: 'VMC 2 vitesses : circuit dédié en 2 A, 1,5 mm². La commande de grande vitesse est en cuisine.'
  },
  filpilote: {
    ind: [
      'Fil pilote sans signal = Confort ; 230 V pleine alternance = Éco.',
      'Le fil pilote relie la borne FP du programmateur à la borne FP de chaque radiateur.'
    ],
    ret: 'Le fil pilote transmet l’ordre sans couper l’alimentation des radiateurs. Radiateurs classe II : pas de terre. Circuit chauffage : 4 500 W au plus en 20 A / 2,5 mm².'
  },
  tableau: {
    ind: [
      'Ordre dans le tableau : AGCP, puis interrupteur différentiel 30 mA, puis disjoncteurs divisionnaires.',
      'Un défaut d’isolement fait couper le différentiel 30 mA ; l’AGCP, retardé, reste fermé.'
    ],
    ret: 'Sélectivité : seul l’appareil le plus proche du défaut coupe. Le différentiel protège les personnes, les disjoncteurs divisionnaires protègent chaque circuit.'
  },
  sonnette: {
    ind: ['Le carillon ne fonctionne qu’en très basse tension : le transformateur abaisse le 230 V à 8 V.'],
    ret: 'Transformateur de sécurité : secondaire en TBTS, isolé du réseau et de la terre. On peut toucher un conducteur du secondaire sans danger.'
  },
  spots: {
    ind: [
      'Puissance totale des spots = nombre × 20 W, à comparer aux 60 VA du transformateur.',
      'Courant au secondaire : I = P / U = 60 / 12 = 5 A.'
    ],
    ret: 'On dimensionne le transformateur d’après la somme des puissances. En 12 V, les courants sont forts : sections et longueurs comptent.'
  },
  pile: {
    ind: [
      'Une pile donne une tension continue entre + et −.',
      'En série, les tensions se partagent entre les ampoules ; en parallèle, chacune reçoit toute la tension.'
    ],
    ret: 'Une pile a une résistance interne : sa tension baisse quand elle débite. Une ampoule prévue pour 3,5 V grille sur 9 V.'
  }
};
for (const [id, a] of Object.entries(BAC_AIDES)) {
  const e = BAC_EXP.find(x => x.id === id);
  if (e) Object.assign(e, a);
}
