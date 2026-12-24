/**
 * Bac à sable — expériences guidées
 *
 * Montages de départ prêts à tester : chacun montre un phénomène réel (court-circuit, surcharge,
 * défaut d'isolement, interrupteur sur le neutre, chute de tension, connexion desserrée…).
 * Les valeurs affichées pendant l'expérience sont calculées par le moteur, pas écrites à l'avance.
 */

// Appareil : [id, type, nom, x, y, réglages]
// Fil : [bout A, bout B, couleur, section, longueur en m, état du bout A, état du bout B]
// Un bout est soit une borne 'id.borne', soit un point libre [x, y].
const BAC_EXP = [
  {
    id: 'allumage',
    t: 'Simple allumage',
    d: 'Le circuit de base : disjoncteur, interrupteur, lampe.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['S', 'sw', 'Interrupteur', 20, 230],
      ['E', 'lamp', 'Lampe', 210, 230]
    ],
    w: [
      ['Q.L', 'S.L', 'L'],
      ['S.1', 'E.L', 'R'],
      ['E.N', 'Q.N', 'N'],
      ['E.PE', 'Q.PE', 'PE']
    ],
    obs: [
      'Touche le disjoncteur pour mettre sous tension, puis l’interrupteur : la lampe s’allume.',
      'Outil Mesurer, mode V : pose les pointes sur L et N de la lampe, puis sur L de la lampe et PE.',
      'Outil Toucher : touche la borne 1 de l’interrupteur, ouvert puis fermé. Regarde le journal.',
      'Outil Mesurer, mode A : touche le fil orange pour lire le courant (environ 0,26 A pour 60 W).'
    ]
  },
  {
    id: 'cc',
    t: 'Court-circuit franc',
    d: 'Phase et neutre se touchent : le déclencheur magnétique coupe instantanément.',
    dev: [
      ['Q', 'src', 'Disjoncteur 20 A', 20, 20, { In: 20, idg: 'ID1' }],
      ['P', 'prise', 'Prise', 40, 240]
    ],
    w: [
      ['Q.L', 'P.L', 'L', 2.5],
      ['Q.N', 'P.N', 'N', 2.5],
      ['Q.PE', 'P.PE', 'PE', 2.5]
    ],
    obs: [
      'Mets sous tension, touche la prise et branche « Rallonge écrasée (court-circuit) ».',
      'Lis le courant de court-circuit dans le journal : des centaines d’ampères, limités seulement par l’impédance de la boucle.',
      'Réarme. Avec l’outil Câbler, pose toi-même un fil entre L et N de la prise : même résultat.',
      'Allonge les fils (fiche du fil, 100 m) et recommence : le courant de court-circuit baisse.'
    ]
  },
  {
    id: 'surcharge',
    t: 'Surcharge',
    d: 'Trop d’appareils sur un même circuit : le thermique finit par déclencher.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['P1', 'prise', 'Prise 1', 20, 240, { app: 'radiateur' }],
      ['P2', 'prise', 'Prise 2', 190, 240, { app: 'bouilloire' }],
      ['P3', 'prise', 'Prise 3', 360, 240]
    ],
    w: [
      ['Q.L', 'P1.L', 'L'],
      ['Q.N', 'P1.N', 'N'],
      ['Q.PE', 'P1.PE', 'PE'],
      ['P1.L', 'P2.L', 'L'],
      ['P1.N', 'P2.N', 'N'],
      ['P1.PE', 'P2.PE', 'PE'],
      ['P2.L', 'P3.L', 'L'],
      ['P2.N', 'P3.N', 'N'],
      ['P2.PE', 'P3.PE', 'PE']
    ],
    obs: [
      'Mets sous tension : radiateur et bouilloire tirent environ 17 A. C’est au-dessus de 16 A mais sous 1,13 × In (18 A) : un disjoncteur ne déclenche pas à ce niveau (courant conventionnel de non-déclenchement).',
      'Branche l’aspirateur sur la prise 3 : on dépasse nettement 1,13 × In.',
      'Le bilame du déclencheur thermique chauffe et le disjoncteur coupe. Plus la surcharge est forte, plus il coupe vite (ici le temps est accéléré : en vrai, de quelques secondes à une heure).',
      'Regarde aussi les fils entre le disjoncteur et la prise 1 : ils transportent tout le courant.'
    ]
  },
  {
    id: 'defaut',
    t: 'Défaut d’isolement avec terre',
    d: 'Un appareil fuit à la masse : la terre écoule le courant, le différentiel coupe.',
    dev: [
      ['Q', 'src', 'Disjoncteur 20 A', 20, 20, { In: 20, idg: 'ID1' }],
      ['P', 'prise', 'Prise', 40, 240]
    ],
    w: [
      ['Q.L', 'P.L', 'L', 2.5],
      ['Q.N', 'P.N', 'N', 2.5],
      ['Q.PE', 'P.PE', 'PE', 2.5]
    ],
    obs: [
      'Mets sous tension et branche « Lave-linge avec défaut d’isolement ».',
      'Le courant part dans la terre au lieu de revenir par le neutre : le différentiel voit la différence et coupe.',
      'Réarme, puis outil Toucher sur la prise (sa carcasse) : la masse est reliée à la terre, le danger est écarté.'
    ]
  },
  {
    id: 'sansterre',
    t: 'Défaut d’isolement sans terre',
    d: 'Même appareil, mais la terre n’est pas raccordée : c’est toi qui fermes le circuit.',
    dev: [
      ['Q', 'src', 'Disjoncteur 20 A', 20, 20, { In: 20, idg: 'ID1' }],
      ['P', 'prise', 'Prise', 40, 240, { app: 'fuite' }]
    ],
    w: [
      ['Q.L', 'P.L', 'L', 2.5],
      ['Q.N', 'P.N', 'N', 2.5]
    ],
    obs: [
      'Mets sous tension : le lave-linge en défaut fonctionne, rien ne déclenche… sa carcasse est pourtant sous tension.',
      'Outil Mesurer : tension entre la borne PE de la prise et la terre du disjoncteur (PE).',
      'Outil Toucher sur la prise : le courant traverse ton corps vers la terre. Le différentiel 30 mA te protège.',
      'Pose le fil vert-jaune entre la prise et la barrette (PE du disjoncteur), réarme et recommence.'
    ]
  },
  {
    id: 'sansdiff',
    t: 'Sans différentiel',
    d: 'Le même défaut, sans interrupteur différentiel en amont.',
    dev: [
      ['Q', 'src', 'Disjoncteur sans différentiel', 20, 20, { In: 20, idg: 'none' }],
      ['P', 'prise', 'Prise', 40, 240, { app: 'fuite' }]
    ],
    w: [
      ['Q.L', 'P.L', 'L', 2.5],
      ['Q.N', 'P.N', 'N', 2.5]
    ],
    obs: [
      'Mets sous tension puis outil Toucher sur la prise : le courant dans le corps dépasse largement 30 mA et rien ne coupe.',
      'Le disjoncteur ne voit qu’une fraction d’ampère : il ne protège que les câbles, pas les personnes.',
      'Ouvre la fiche du disjoncteur (roue dentée), choisis un différentiel 30 mA et recommence.'
    ]
  },
  {
    id: 'neutre',
    t: 'Interrupteur sur le neutre',
    d: 'La lampe s’éteint… mais reste sous tension.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['S', 'sw', 'Interrupteur', 20, 230],
      ['E', 'lamp', 'Lampe', 210, 230]
    ],
    w: [
      ['Q.L', 'E.L', 'L'],
      ['E.N', 'S.1', 'R'],
      ['S.L', 'Q.N', 'N'],
      ['E.PE', 'Q.PE', 'PE']
    ],
    obs: [
      'Mets sous tension : l’interrupteur allume et éteint bien la lampe.',
      'Interrupteur ouvert, active la vue des tensions (œil) : les deux bornes de la lampe restent à 230 V.',
      'Outil Toucher sur la borne N de la lampe, interrupteur ouvert : changer l’ampoule devient dangereux.',
      'Corrige : l’interrupteur doit couper la phase. Le bouton Analyser le signale aussi.'
    ]
  },
  {
    id: 'longueur',
    t: 'Câble trop long',
    d: '100 m de 1,5 mm² : chute de tension et court-circuit trop faible.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['P', 'prise', 'Prise au fond du jardin', 40, 260, { app: 'radiateur' }]
    ],
    w: [
      ['Q.L', 'P.L', 'L', 1.5, 100],
      ['Q.N', 'P.N', 'N', 1.5, 100],
      ['Q.PE', 'P.PE', 'PE', 1.5, 100]
    ],
    obs: [
      'Mets sous tension puis mesure la tension aux bornes L et N de la prise : elle est bien sous 230 V.',
      'Avec la pince (mode A), lis le courant ; ΔU = 2 × 0,0225 × 100 × I / 1,5. Compare à la limite de 5 %.',
      'Branche la rallonge écrasée : le courant de court-circuit reste sous le seuil magnétique. C’est le thermique, plus lent, qui finit par couper.',
      'Passe les trois fils en 2,5 mm² ou à 25 m (fiche du fil) et compare.'
    ]
  },
  {
    id: 'serrage',
    t: 'Connexion desserrée',
    d: 'Une borne mal serrée chauffe à chaque passage du courant.',
    dev: [
      ['Q', 'src', 'Disjoncteur 20 A', 20, 20, { In: 20, idg: 'ID1' }],
      ['P', 'prise', 'Prise', 40, 240, { app: 'radiateur' }]
    ],
    w: [
      ['Q.L', 'P.L', 'L', 2.5, 5, 'ok', 'lache'],
      ['Q.N', 'P.N', 'N', 2.5],
      ['Q.PE', 'P.PE', 'PE', 2.5]
    ],
    obs: [
      'Mets sous tension : la borne L de la prise rougit, le journal donne la puissance perdue dans le contact.',
      'Le disjoncteur ne voit rien : le courant reste normal. Seul un bon serrage évite l’échauffement.',
      'Outil Dénuder sur le bout du fil marron côté prise : choisis « Dénudé à la bonne longueur ».'
    ]
  },
  {
    id: 'calibre',
    t: 'Câble mal protégé',
    d: 'Un disjoncteur 32 A sur du 1,5 mm² : rien ne coupe, le câble chauffe.',
    dev: [
      ['Q', 'src', 'Disjoncteur 32 A', 20, 20, { In: 32, idg: 'ID1' }],
      ['P1', 'prise', 'Prise 1', 20, 240, { app: 'radiateur' }],
      ['P2', 'prise', 'Prise 2', 190, 240, { app: 'bouilloire' }],
      ['P3', 'prise', 'Prise 3', 360, 240, { app: 'aspi' }]
    ],
    w: [
      ['Q.L', 'P1.L', 'L'],
      ['Q.N', 'P1.N', 'N'],
      ['Q.PE', 'P1.PE', 'PE'],
      ['P1.L', 'P2.L', 'L'],
      ['P1.N', 'P2.N', 'N'],
      ['P1.PE', 'P2.PE', 'PE'],
      ['P2.L', 'P3.L', 'L'],
      ['P2.N', 'P3.N', 'N'],
      ['P2.PE', 'P3.PE', 'PE']
    ],
    obs: [
      'Mets sous tension : radiateur, bouilloire et aspirateur font passer plus de 20 A dans du 1,5 mm², prévu pour 16 A au plus.',
      'Le disjoncteur de 32 A ne déclenche pas : il ne protège plus le câble, qui s’échauffe (les fils rougissent).',
      'Ouvre la fiche du disjoncteur et choisis 16 A : le thermique coupe au bout de quelques secondes. Le disjoncteur protège le câble, pas l’appareil.'
    ]
  },
  {
    id: 'reparer',
    t: 'Réparer un fil coupé',
    d: 'Le retour a été sectionné : dénude, puis raccorde dans une Wago.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['S', 'sw', 'Interrupteur', 20, 250],
      ['E', 'lamp', 'Lampe', 250, 250],
      ['W', 'wago2', 'Wago 2', 150, 400]
    ],
    w: [
      ['Q.L', 'S.L', 'L'],
      ['S.1', [150, 200], 'R', 1.5, 1.5, 'ok', 'coupe'],
      [[205, 205], 'E.L', 'R', 1.5, 1.5, 'coupe', 'ok'],
      ['E.N', 'Q.N', 'N'],
      ['E.PE', 'Q.PE', 'PE']
    ],
    obs: [
      'Sous tension, l’interrupteur ne fait plus rien : le retour est coupé. Coupe d’abord le disjoncteur (consignation).',
      'Outil Dénuder : touche chaque bout coupé et choisis « Dénudé à la bonne longueur ».',
      'Fais glisser chaque bout jusqu’à une entrée de la Wago (un seul fil par entrée).',
      'Remets sous tension et essaie l’interrupteur.'
    ]
  },
  {
    id: 'prises',
    t: 'Combien de prises ?',
    d: 'Un circuit de prises 16 A en 1,5 mm² : jusqu’où peut-on aller ?',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['P1', 'prise', 'Prise 1', 20, 240],
      ['P2', 'prise', 'Prise 2', 190, 240],
      ['P3', 'prise', 'Prise 3', 360, 240],
      ['P4', 'prise', 'Prise 4', 530, 240],
      ['P5', 'prise', 'Prise 5', 20, 420],
      ['P6', 'prise', 'Prise 6', 190, 420],
      ['P7', 'prise', 'Prise 7', 360, 420],
      ['P8', 'prise', 'Prise 8', 530, 420]
    ],
    w: [
      ['Q.L', 'P1.L', 'L'],
      ['Q.N', 'P1.N', 'N'],
      ['Q.PE', 'P1.PE', 'PE'],
      ['P1.L', 'P2.L', 'L'],
      ['P1.N', 'P2.N', 'N'],
      ['P1.PE', 'P2.PE', 'PE'],
      ['P2.L', 'P3.L', 'L'],
      ['P2.N', 'P3.N', 'N'],
      ['P2.PE', 'P3.PE', 'PE'],
      ['P3.L', 'P4.L', 'L'],
      ['P3.N', 'P4.N', 'N'],
      ['P3.PE', 'P4.PE', 'PE'],
      ['P4.L', 'P5.L', 'L'],
      ['P4.N', 'P5.N', 'N'],
      ['P4.PE', 'P5.PE', 'PE'],
      ['P5.L', 'P6.L', 'L'],
      ['P5.N', 'P6.N', 'N'],
      ['P5.PE', 'P6.PE', 'PE'],
      ['P6.L', 'P7.L', 'L'],
      ['P6.N', 'P7.N', 'N'],
      ['P6.PE', 'P7.PE', 'PE'],
      ['P7.L', 'P8.L', 'L'],
      ['P7.N', 'P8.N', 'N'],
      ['P7.PE', 'P8.PE', 'PE']
    ],
    obs: [
      'Touche ✓ (Analyser) : 8 prises en 16 A / 1,5 mm², c’est le maximum autorisé.',
      'Ouvre la fiche de la prise 8 (roue dentée) et touche « Repiquer une prise » : l’analyse signale la 9ᵉ.',
      'Passe le disjoncteur en 20 A : l’analyse exige alors du 2,5 mm² (fiche de chaque fil). En 20 A / 2,5 mm², on va jusqu’à 12 prises.',
      'Branche des appareils sur plusieurs prises et regarde le courant dans le premier fil : c’est lui qui transporte tout.'
    ]
  },
  {
    id: 'plaque',
    t: 'Plaque de cuisson',
    d: '7 200 W sur un circuit de prises : que se passe-t-il ?',
    dev: [
      ['Q', 'src', 'Disjoncteur 20 A', 20, 20, { In: 20, idg: 'ID1' }],
      ['K', 'rec', 'Plaque de cuisson', 40, 240, { P: 7200, kind: 'plaque' }]
    ],
    w: [
      ['Q.L', 'K.L', 'L', 2.5],
      ['Q.N', 'K.N', 'N', 2.5],
      ['Q.PE', 'K.PE', 'PE', 2.5]
    ],
    obs: [
      'Mets sous tension : la plaque tire environ 31 A. Le disjoncteur 20 A finit par déclencher (surcharge).',
      'Passe le disjoncteur en 32 A : il tient, mais les fils de 2,5 mm² dépassent les 20 A prévus pour leur section et rougissent.',
      'Passe les trois fils en 6 mm² (fiche du fil) : c’est le circuit réglementaire, 32 A / 6 mm², circuit dédié.',
      'Touche ✓ : l’analyse vérifie le calibre, la section et qu’aucun autre appareil ne partage ce circuit.'
    ]
  },
  {
    id: 'vmc',
    t: 'VMC 2 vitesses',
    d: 'Disjoncteur 2 A et commande de grande vitesse en cuisine.',
    dev: [
      ['Q', 'src', 'Disjoncteur VMC 2 A', 20, 20, { In: 2, idg: 'ID1' }],
      ['S', 'vv', 'Commande cuisine', 20, 240],
      ['V', 'vmc', 'VMC', 200, 240]
    ],
    w: [
      ['Q.L', 'S.C', 'L'],
      ['S.1', 'V.V1', 'R'],
      ['S.2', 'V.V2', 'R'],
      ['V.N', 'Q.N', 'N'],
      ['V.PE', 'Q.PE', 'PE']
    ],
    obs: [
      'Mets sous tension : la VMC tourne en petite vitesse (V1), en permanence.',
      'Touche la commande cuisine : grande vitesse (V2). Une seule vitesse à la fois grâce au va-et-vient.',
      'Relie V1 et V2 ensemble avec un fil : les deux bobinages sont alimentés en même temps, c’est ce qu’il ne faut jamais faire.',
      'Circuit VMC : disjoncteur 2 A, 1,5 mm², circuit dédié.'
    ]
  },
  {
    id: 'filpilote',
    t: 'Radiateurs et fil pilote',
    d: 'Deux radiateurs commandés par un programmateur.',
    dev: [
      ['Q', 'src', 'Disjoncteur chauffage 20 A', 20, 20, { In: 20, idg: 'ID1' }],
      ['PG', 'prog', 'Programmateur', 220, 20],
      ['R1', 'rad', 'Radiateur séjour', 20, 260, { P: 1500, kind: 'rad' }],
      ['R2', 'rad', 'Radiateur chambre', 200, 260, { P: 1500, kind: 'rad' }]
    ],
    w: [
      ['Q.L', 'R1.L', 'L', 2.5],
      ['Q.N', 'R1.N', 'N', 2.5],
      ['R1.L', 'R2.L', 'L', 2.5],
      ['R1.N', 'R2.N', 'N', 2.5],
      ['Q.L', 'PG.L', 'L', 2.5],
      ['Q.N', 'PG.N', 'N', 2.5],
      ['PG.FP', 'R1.FP', 'L2', 2.5],
      ['R1.FP', 'R2.FP', 'L2', 2.5]
    ],
    obs: [
      'Mets sous tension : ordre Confort, les deux radiateurs chauffent (environ 6,5 A chacun).',
      'Touche le programmateur : Éco (230 V sur le fil pilote), puis Hors-gel et Arrêt. Regarde les radiateurs et le journal.',
      'Débranche le fil pilote d’un radiateur : sans signal, il repasse en Confort.',
      'Radiateurs classe II : pas de borne de terre. Circuit chauffage 20 A / 2,5 mm² jusqu’à 4 500 W : repique des radiateurs et lance ✓.'
    ]
  },
  {
    id: 'tableau',
    t: 'Mini tableau électrique',
    d: 'AGCP, interrupteur différentiel, deux disjoncteurs divisionnaires.',
    dev: [
      ['A', 'src', 'AGCP 500 mA', 20, 20, { In: 45, idg: 'AGCP', idS: 0.5, kind: 'agcp' }],
      ['I', 'id2', 'ID 30 mA', 40, 230, { IdS: 0.03, In: 40, type: 'AC' }],
      ['D1', 'dj', 'Éclairage 16 A', 20, 430, { In: 16 }],
      ['D2', 'dj', 'Prises 20 A', 190, 430, { In: 20 }],
      ['S', 'sw', 'Interrupteur', 20, 650],
      ['E', 'lamp', 'Lampe', 170, 650],
      ['P', 'prise', 'Prise', 330, 650]
    ],
    w: [
      ['A.L', 'I.1', 'L', 10],
      ['A.N', 'I.3', 'N', 10],
      ['I.2', 'D1.1', 'L', 10],
      ['I.4', 'D1.3', 'N', 10],
      ['I.2', 'D2.1', 'L', 10],
      ['I.4', 'D2.3', 'N', 10],
      ['D1.2', 'S.L', 'L'],
      ['S.1', 'E.L', 'R'],
      ['D1.4', 'E.N', 'N'],
      ['A.PE', 'E.PE', 'PE'],
      ['D2.2', 'P.L', 'L', 2.5],
      ['D2.4', 'P.N', 'N', 2.5],
      ['A.PE', 'P.PE', 'PE', 2.5]
    ],
    obs: [
      'Enclenche l’AGCP (touche-le) : l’ID et les deux disjoncteurs sont déjà fermés. Allume la lampe.',
      'Branche « Lave-linge avec défaut d’isolement » sur la prise : l’ID 30 mA déclenche, l’AGCP 500 mA (retardé) reste fermé.',
      'Branche la rallonge écrasée : c’est le disjoncteur 20 A des prises qui coupe, l’éclairage reste allumé (sélectivité).',
      'Touche ✓ : la fiche de chaque circuit, et la règle de l’aval pour l’ID.'
    ]
  },
  {
    id: 'sonnette',
    t: 'Sonnette',
    d: 'Transformateur 8 V, bouton poussoir, carillon.',
    dev: [
      ['Q', 'src', 'Disjoncteur 2 A', 20, 20, { In: 2, idg: 'ID1' }],
      ['T', 'trf', 'Transfo sonnerie', 200, 20, { U2: 8, S: 8 }],
      ['BP', 'bp', 'Bouton de porte', 60, 260],
      ['C', 'car', 'Carillon', 240, 260, { U: 8, P: 4 }]
    ],
    w: [
      ['Q.L', 'T.L', 'L'],
      ['Q.N', 'T.N', 'N'],
      ['T.S1', 'BP.1', 'R'],
      ['BP.2', 'C.1', 'R'],
      ['C.2', 'T.S2', 'R']
    ],
    obs: [
      'Mets sous tension et maintiens le bouton de porte : ding dong.',
      'Mesure entre S1 et S2 : environ 8 V, bien en dessous de 50 V (TBTS).',
      'Outil Toucher sur S1 : le secondaire n’est relié ni au réseau ni à la terre, aucun courant ne te traverse.',
      'Relie le carillon directement au 230 V (déplace ses fils) : il grille.'
    ]
  },
  {
    id: 'spots',
    t: 'Spots 12 V',
    d: 'Un transformateur 60 VA et des spots halogènes de 20 W.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['T', 'trf', 'Transfo 12 V 60 VA', 200, 20, { U2: 12, S: 60 }],
      ['S1', 'lbt', 'Spot 1', 20, 260, { U: 12, P: 20 }],
      ['S2', 'lbt', 'Spot 2', 170, 260, { U: 12, P: 20 }],
      ['S3', 'lbt', 'Spot 3', 320, 260, { U: 12, P: 20 }]
    ],
    w: [
      ['Q.L', 'T.L', 'L'],
      ['Q.N', 'T.N', 'N'],
      ['T.S1', 'S1.1', 'R', 2.5],
      ['T.S2', 'S1.2', 'R', 2.5],
      ['S1.1', 'S2.1', 'R', 2.5],
      ['S1.2', 'S2.2', 'R', 2.5],
      ['S2.1', 'S3.1', 'R', 2.5],
      ['S2.2', 'S3.2', 'R', 2.5]
    ],
    obs: [
      'Mets sous tension : 3 × 20 W = 60 W, le transformateur est à sa puissance nominale (5 A au secondaire).',
      'Repique deux spots de plus (fiche d’un spot) : 100 W pour 60 VA, la protection thermique du transformateur coupe au bout de quelques secondes.',
      'En très basse tension, le courant est fort : 5 A pour 60 W. Regarde la chute de tension dans les fils fins ou longs.',
      'Branche un spot 12 V directement en 230 V : il grille aussitôt.'
    ]
  },
  {
    id: 'pile',
    t: 'Pile et ampoule',
    d: 'Le circuit le plus simple : une pile, un interrupteur, une ampoule.',
    dev: [
      ['B', 'pile', 'Pile 4,5 V', 20, 20, { E: 4.5, r: 0.6 }],
      ['S', 'sw', 'Interrupteur', 20, 230],
      ['L1', 'lbt', 'Ampoule 3,5 V', 200, 230, { U: 3.5, P: 0.7 }]
    ],
    w: [
      ['B.+', 'S.L', 'C'],
      ['S.1', 'L1.1', 'C'],
      ['L1.2', 'B.-', 'L2']
    ],
    obs: [
      'Ferme l’interrupteur : l’ampoule s’allume. Mesure la tension de la pile à vide puis en charge : elle baisse (résistance interne).',
      'Ajoute une seconde ampoule 3,5 V en série (bouton +, puis câble) : chacune brille moins. En parallèle : chacune brille normalement, la pile débite plus.',
      'Relie + et − avec un fil : court-circuit de la pile.',
      'Remplace la pile par une 9 V : l’ampoule de 3,5 V grille.'
    ]
  },
  {
    id: 'vv',
    t: 'Va-et-vient à câbler',
    d: 'Tout le matériel est posé : à toi de câbler.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['S1', 'vv', 'Va-et-vient 1', 20, 250],
      ['S2', 'vv', 'Va-et-vient 2', 170, 250],
      ['E', 'lamp', 'Lampe', 320, 250]
    ],
    w: [],
    obs: [
      'Phase (marron) vers le commun C du premier va-et-vient.',
      'Deux navettes (orange) : 1 vers 1 et 2 vers 2.',
      'Retour (orange) du commun C du second vers la lampe ; neutre (bleu) et terre (vert-jaune) directement à la lampe.',
      'Mets sous tension : chaque va-et-vient doit allumer et éteindre la lampe. Puis touche ✓.'
    ]
  },
  {
    id: 'telerupteur',
    t: 'Télérupteur à câbler',
    d: 'Deux poussoirs, un télérupteur, deux lampes : à toi de jouer.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['B1', 'bp', 'Poussoir 1', 20, 250],
      ['B2', 'bp', 'Poussoir 2', 160, 250],
      ['TL', 'tl', 'Télérupteur', 220, 20],
      ['E1', 'lamp', 'Lampe 1', 20, 420],
      ['E2', 'lamp', 'Lampe 2', 170, 420]
    ],
    w: [],
    obs: [
      'Les poussoirs, en parallèle, alimentent la bobine A1-A2 du télérupteur.',
      'Le contact 1-2 du télérupteur commande les lampes, en parallèle entre elles.',
      'Mets sous tension et maintiens un poussoir : chaque impulsion change l’état. Puis touche ✓.'
    ]
  },
  {
    id: 'etoile',
    t: 'Coupler un moteur',
    d: 'Moteur 230/400 V sur un réseau 400 V : étoile ou triangle ?',
    dev: [
      ['Q', 'src3', 'Arrivée 400 V', 20, 20, { In: 16, idg: 'ID1' }],
      ['M', 'm3b', 'Moteur 230/400 V', 20, 260, { un: 230 }]
    ],
    w: [
      ['Q.L1', 'M.U1', 'L'],
      ['Q.L2', 'M.V1', 'L2'],
      ['Q.L3', 'M.W1', 'L3'],
      ['Q.PE', 'M.PE', 'PE']
    ],
    obs: [
      'Mets sous tension : sans couplage, aucun courant ne circule dans les enroulements.',
      'Étoile : relie W2, U2 et V2 entre elles (deux petits fils, ou une Wago 3). Chaque enroulement reçoit 230 V.',
      'Inverse deux phases (déplace un bout de fil) : le moteur tourne dans l’autre sens.',
      'Retire un fil de phase : le moteur ronfle sans démarrer (marche en monophasé).'
    ]
  },
  {
    id: 'pv',
    t: 'Photovoltaïque et anti-îlotage',
    d: 'Un onduleur ne produit que si le réseau est là.',
    dev: [
      ['Q', 'src', 'Disjoncteur 16 A', 20, 20, { In: 16, idg: 'ID1' }],
      ['O', 'ond', 'Onduleur 3 kW', 40, 240, { P: 3000 }],
      ['P', 'prise', 'Prise', 220, 240, { app: 'lampe' }]
    ],
    w: [
      ['Q.L', 'O.L', 'L', 2.5],
      ['Q.N', 'O.N', 'N', 2.5],
      ['Q.PE', 'O.PE', 'PE', 2.5],
      ['O.L', 'P.L', 'L', 2.5],
      ['O.N', 'P.N', 'N', 2.5],
      ['O.PE', 'P.PE', 'PE', 2.5]
    ],
    obs: [
      'Mets sous tension puis touche l’onduleur (le soleil arrive) : il se synchronise et injecte.',
      'Le disjoncteur affiche la puissance injectée vers le réseau.',
      'Coupe le disjoncteur : l’onduleur s’arrête aussitôt. Sinon, un technicien travaillant sur le réseau serait en danger.'
    ]
  }
];

// classement des expériences dans le menu
const BAC_EXP_G = [
  ['Les bases', ['allumage', 'pile', 'vv', 'telerupteur', 'reparer']],
  [
    'Protections et dangers',
    ['cc', 'surcharge', 'defaut', 'sansterre', 'sansdiff', 'neutre', 'longueur', 'serrage', 'calibre']
  ],
  ['Circuits du logement', ['tableau', 'prises', 'plaque', 'filpilote', 'vmc']],
  ['Très basse tension', ['sonnette', 'spots']],
  ['Moteurs et énergie', ['etoile', 'pv']]
];
