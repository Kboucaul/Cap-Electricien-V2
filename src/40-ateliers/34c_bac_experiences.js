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
      ['P2', 'prise', 'Prise 2', 190, 240, { app: 'bouilloire' }]
    ],
    w: [
      ['Q.L', 'P1.L', 'L'],
      ['Q.N', 'P1.N', 'N'],
      ['Q.PE', 'P1.PE', 'PE'],
      ['P1.L', 'P2.L', 'L'],
      ['P1.N', 'P2.N', 'N'],
      ['P1.PE', 'P2.PE', 'PE']
    ],
    obs: [
      'Mets sous tension : environ 18 A circulent dans du 1,5 mm², prévu pour 16 A au plus.',
      'Le disjoncteur de 32 A ne déclenche pas : il ne protège plus le câble, qui s’échauffe (les fils rougissent).',
      'Ouvre la fiche du disjoncteur et choisis 16 A : le thermique coupe. Le disjoncteur protège le câble, pas l’appareil.'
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
      'Retour (orange) du commun C du second vers la lampe, neutre (bleu) et terre (vert-jaune) directement à la lampe.',
      'Mets sous tension : chaque va-et-vient doit allumer et éteindre. Puis clique Analyser.'
    ]
  },
  {
    id: 'telerupteur',
    t: 'Télérupteur à câbler',
    d: 'Trois poussoirs, un télérupteur, deux lampes : à toi de jouer.',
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
      'Les poussoirs en parallèle alimentent la bobine A1-A2 du télérupteur.',
      'Le contact 1-2 du télérupteur commande les lampes, en parallèle entre elles.',
      'Mets sous tension et maintiens un poussoir : chaque impulsion change l’état.'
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
