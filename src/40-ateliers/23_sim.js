/**
 * Simulateur de dépannage
 *
 * Logement virtuel, catalogue de pannes, moteur et interface.
 */

const CLIENTS = [
  'Mme Martin',
  'M. Bernard',
  'Mme Petit',
  'M. Durand',
  'Mme Leroy',
  'M. Moreau',
  'Mme Girard',
  'M. Fontaine',
  'Mme Lambert',
  'M. Rousseau',
  'Mme Faure',
  'M. Garnier',
  'Mme Chevalier',
  'M. Blanc',
  'Mme Robin',
  'M. Henry'
];
function mkHouse(kind, rnd = Math.random) {
  const P = a => a[Math.floor(rnd() * a.length)];
  const H = { kind, client: P(CLIENTS), ids: [], C: [], apps: {}, lamps: [] };
  const cfg = { T2: [30, 6, 'Appartement T2'], T3: [45, 9, 'Appartement T3'], T5: [60, 12, 'Maison T5'] }[
    kind
  ];
  [H.agcp, H.kva, H.lab] = cfg;
  const idc = H.agcp > 40 ? 63 : 40;
  H.ids = [
    { id: 'ID1', ty: 'AC', cal: idc },
    { id: 'ID2', ty: 'A', cal: idc },
    { id: 'ID3', ty: kind === 'T2' ? 'AC' : 'F', cal: idc }
  ];
  const C = (id, n, k, cal, s, idr, pts) => {
    const c = { id, n, k, cal, s, idr, pts: pts.map((p, i) => ({ ...p, i, c: id })) };
    H.C.push(c);
    return c;
  };
  const A = (key, n, w, c, p, o = {}) => {
    H.apps[key] = { key, n, w, c, p, el: 0, metal: 0, mot: 0, fixed: 0, on: 0, plug: 1, ...o };
  };
  const L = (c, p, n, cmd, nbp) => H.lamps.push({ c, p, n, cmd, nbp: nbp || 0, key: c + '-' + p });
  // éclairage
  C('C1', 'Éclairage séjour, entrée, couloir', 'ecl', 16, 1.5, 'ID1', [
    { n: 'Plafonnier séjour', t: 'lampe' },
    { n: 'Plafonnier couloir', t: 'lampe' },
    { n: 'Plafonnier entrée', t: 'lampe' }
  ]);
  L('C1', 0, 'Plafonnier séjour', 'sa');
  L('C1', 1, 'Plafonnier couloir', 'vv');
  L('C1', 2, 'Plafonnier entrée', 'tl', 3);
  if (kind !== 'T2') {
    C('C2', 'Éclairage chambres, salle de bains', 'ecl', 16, 1.5, 'ID2', [
      { n: 'Plafonnier chambre 1', t: 'lampe' },
      { n: 'Plafonnier chambre 2', t: 'lampe' },
      { n: 'Applique salle de bains', t: 'lampe' }
    ]);
    L('C2', 0, 'Plafonnier chambre 1', 'vv');
    L('C2', 1, 'Plafonnier chambre 2', 'sa');
    L('C2', 2, 'Applique salle de bains', 'sa');
  } else {
    C('C2', 'Éclairage chambre, salle de bains', 'ecl', 16, 1.5, 'ID2', [
      { n: 'Plafonnier chambre', t: 'lampe' },
      { n: 'Applique salle de bains', t: 'lampe' }
    ]);
    L('C2', 0, 'Plafonnier chambre', 'vv');
    L('C2', 1, 'Applique salle de bains', 'sa');
  }
  // prises
  C(
    'C3',
    'Prises séjour',
    'pr',
    20,
    2.5,
    'ID1',
    [
      "Prise séjour 1 (près de l'entrée)",
      'Prise séjour 2',
      'Prise séjour 3 (meuble TV)',
      'Prise séjour 4',
      'Prise séjour 5 (fenêtre)'
    ].map(n => ({ n, t: 'prise' }))
  );
  A('box', 'Box internet', 15, 'C3', 2, { el: 1, on: 1 });
  A('tv', 'Téléviseur', 120, 'C3', 2, { el: 1, on: 1 });
  A('console', 'Console de jeux', 150, 'C3', 1, { el: 1 });
  A('aspi', 'Aspirateur', 1600, 'C3', 3, { mot: 1 });
  A('lampad', 'Lampadaire LED', 20, 'C3', 4, { el: 1, on: 1 });
  const ch =
    kind === 'T2'
      ? ['Prise chambre 1', 'Prise chambre 2', 'Prise chambre 3']
      : [
          'Prise chambre 1 n°1',
          'Prise chambre 1 n°2',
          'Prise chambre 1 n°3',
          'Prise chambre 2 n°1',
          'Prise chambre 2 n°2',
          'Prise chambre 2 n°3'
        ];
  C(
    'C4',
    'Prises chambres',
    'pr',
    16,
    1.5,
    'ID2',
    ch.map(n => ({ n, t: 'prise' }))
  );
  A('ordi', 'Ordinateur', 200, 'C4', 0, { el: 1, on: 1 });
  A('radapp', "Radiateur d'appoint", 2000, 'C4', 2, { metal: 1 });
  A('fer', 'Fer à repasser', 2200, 'C4', 1, {});
  A('charg', 'Chargeur de téléphone', 10, 'C4', ch.length - 1, { el: 1, on: 1 });
  C(
    'C5',
    'Prises plan de travail cuisine',
    'pr',
    20,
    2.5,
    'ID3',
    [
      'Prise cuisine 1',
      'Prise cuisine 2',
      'Prise cuisine 3',
      'Prise cuisine 4',
      'Prise cuisine 5',
      'Prise cuisine 6 (réfrigérateur)'
    ].map(n => ({ n, t: 'prise' }))
  );
  A('bouil', 'Bouilloire', 2200, 'C5', 0, { metal: 1 });
  A('grille', 'Grille-pain', 900, 'C5', 1, { metal: 1 });
  A('micro', 'Micro-ondes', 1200, 'C5', 2, { el: 1, metal: 1 });
  A('cafe', 'Cafetière', 1000, 'C5', 3, {});
  A('frigo', 'Réfrigérateur', 150, 'C5', 5, { mot: 1, metal: 1, on: 1 });
  C('C6', 'Lave-linge', 'spec', 20, 2.5, 'ID2', [{ n: 'Prise du lave-linge', t: 'prise' }]);
  A('ll', 'Lave-linge', 2200, 'C6', 0, { metal: 1, mot: 1, el: 1 });
  if (kind !== 'T2') {
    C('C7', 'Lave-vaisselle', 'spec', 20, 2.5, 'ID3', [{ n: 'Prise du lave-vaisselle', t: 'prise' }]);
    A('lv', 'Lave-vaisselle', 2000, 'C7', 0, { metal: 1, mot: 1, el: 1 });
  }
  C('C8', 'Four', 'spec', 20, 2.5, 'ID3', [{ n: 'Prise du four', t: 'prise' }]);
  A('four', 'Four', 3000, 'C8', 0, { metal: 1, el: 1 });
  C('C9', 'Plaque de cuisson', 'pl', 32, 6, 'ID2', [{ n: 'Boîte de connexion de la plaque', t: 'boite' }]);
  A('plaque', 'Plaque de cuisson', 7000, 'C9', 0, { metal: 1, el: 1, fixed: 1 });
  C('C10', 'Chauffe-eau (via contacteur J/N)', 'ce', 20, 2.5, 'ID1', [
    { n: 'Bornes du chauffe-eau', t: 'ce' }
  ]);
  A('ce', 'Chauffe-eau 200 L', 2400, 'C10', 0, { metal: 1, fixed: 1, on: 1 });
  C('C11', 'Convecteurs', 'chauf', 20, 2.5, 'ID1', [
    { n: 'Convecteur séjour', t: 'conv' },
    { n: 'Convecteur chambre', t: 'conv' }
  ]);
  A('conv1', 'Convecteur séjour', 1500, 'C11', 0, { metal: 1, fixed: 1, on: 1 });
  A('conv2', 'Convecteur chambre', 1000, 'C11', 1, { metal: 1, fixed: 1, on: 1 });
  C('C12', 'VMC', 'vmc', 2, 1.5, 'ID3', [{ n: 'Caisson VMC', t: 'boite' }]);
  A('vmc', 'VMC', 30, 'C12', 0, { mot: 1, fixed: 1, on: 1 });
  C('C13', 'Prises salle de bains et couloir', 'pr', 20, 2.5, 'ID3', [
    { n: 'Prise salle de bains', t: 'prise' },
    { n: 'Prise couloir', t: 'prise' }
  ]);
  A('seche', 'Sèche-cheveux', 1800, 'C13', 0, {});
  if (kind === 'T5') {
    C('C14', 'Extérieur : éclairage et prise de terrasse', 'ext', 16, 1.5, 'ID1', [
      { n: 'Hublot de terrasse', t: 'lampe' },
      { n: 'Applique du jardin', t: 'lampe' },
      { n: 'Prise extérieure étanche', t: 'prise' }
    ]);
    L('C14', 0, 'Hublot de terrasse', 'sa');
    L('C14', 1, 'Applique du jardin', 'sa');
    A('tondeuse', 'Tondeuse électrique', 1200, 'C14', 2, { mot: 1 });
    C('C15', 'Prises garage', 'pr', 20, 2.5, 'ID2', [
      { n: 'Prise garage 1', t: 'prise' },
      { n: 'Prise garage 2 (congélateur)', t: 'prise' },
      { n: 'Prise établi', t: 'prise' }
    ]);
    A('congel', 'Congélateur', 150, 'C15', 1, { mot: 1, metal: 1, el: 1, on: 1 });
    A('perceuse', 'Perceuse', 800, 'C15', 2, { mot: 1 });
    H.ids[0].cal = 63;
  }
  return H;
}
const lampOf = (H, c, p) => H.lamps.find(l => l.c === c && l.p === p);
const circ = (H, id) => H.C.find(c => c.id === id);
const cLab = (H, id) => `${id} « ${circ(H, id).n} »`;

/** Nom d'un appareil avec son article : « la bouilloire », « l'aspirateur ». */
const appLe = a =>
  (['aspi', 'ordi'].includes(a.key)
    ? "l'"
    : ['box', 'console', 'bouil', 'cafe', 'tondeuse', 'perceuse', 'vmc', 'plaque'].includes(a.key)
      ? 'la '
      : 'le ') +
  a.n
    .toLowerCase()
    .replace(' led', ' LED')
    .replace(' 200 l', '')
    .replace('vmc', 'VMC');

// ---------- Catalogue des pannes ----------
const TRAPS = [
  'Remplacer le disjoncteur par un calibre supérieur',
  "Réarmer jusqu'à ce que ça tienne",
  "Remplacer l'ID 30 mA par un 300 mA moins sensible",
  "Débrancher le conducteur de terre de l'appareil"
];
const FAULTS = [
  {
    k: 'cc_cable',
    fam: 'Disjoncteur',
    name: 'Court-circuit sur le câble du circuit',
    fix: "Consigner, localiser le point du court-circuit (boîte, vis dans le câble), remplacer la portion de câble, contrôler l'isolement",
    cand: H => H.C.filter(c => ['pr', 'ecl'].includes(c.k)).map(c => ({ c: c.id })),
    where: (H, t) => `Câble / boîtes du circuit ${cLab(H, t.c)}`,
    call: (H, t) =>
      `Depuis ce matin, le disjoncteur ${t.c} (${circ(H, t.c).n.toLowerCase()}) a sauté et il re-saute dès qu'on le remonte.`,
    ask: {
      quand: 'Ce matin, juste après que mon fils a fixé une plinthe dans la pièce.',
      quoi: "Rien de spécial, il n'y avait rien d'allumé sur ce circuit.",
      travaux: 'Oui ! Hier on a posé des plinthes et vissé une étagère.',
      meteo: 'Il fait beau.'
    },
    clue: 'Une vis de fixation de plinthe a traversé le câble : phase et neutre se touchent dans la gaine.',
    expert: (H, t) => [
      `Constater que ${t.c} est déclenché et questionner : des travaux récents (vis, perçage).`,
      'Ne pas réarmer en boucle : une seule tentative, appareils débranchés.',
      `Ça redéclenche à vide → défaut sur le câble : consigner ${t.c}, VAT.`,
      'Mesurer la résistance phase-neutre hors tension : ≈ 0 Ω = court-circuit.',
      'Inspecter le parcours et les boîtes → vis dans le câble.',
      "Remplacer la portion abîmée, contrôler l'isolement, remettre en service."
    ]
  },
  {
    k: 'cc_app',
    fam: 'Disjoncteur',
    name: "Court-circuit dans l'appareil",
    fix: "Débrancher et mettre l'appareil hors service (réparation ou remplacement), remettre le circuit en service",
    cand: H =>
      Object.values(H.apps)
        .filter(a => !a.fixed && ['C3', 'C4', 'C5', 'C13', 'C15', 'C14', 'C8', 'C6', 'C7'].includes(a.c))
        .map(a => ({ a: a.key, c: a.c })),
    where: (H, t) => `${H.apps[t.a].n} (sur ${t.c})`,
    setup: (st, t) => {
      st.apps[t.a].on = 1;
    },
    call: (H, t) =>
      `Le disjoncteur ${t.c} a sauté d'un coup avec un « clac » quand j'ai allumé ${appLe(H.apps[t.a])}.`,
    ask: {
      quand: "Il y a une heure, au moment où j'ai allumé l'appareil.",
      quoi: (H, t) => `J'ai mis en marche ${appLe(H.apps[t.a])}.`,
      travaux: 'Non, aucun travaux.',
      meteo: 'Rien de particulier.'
    },
    clue: "Le cordon de l'appareil est écrasé et noirci près de la fiche.",
    expert: (H, t) => [
      'Observer : le disjoncteur a déclenché instantanément → court-circuit probable.',
      `Débrancher ${appLe(H.apps[t.a])}, réarmer une fois : le circuit tient.`,
      "Remettre l'appareil en marche (ou l'essayer ailleurs) : déclenchement immédiat → appareil en cause.",
      "Laisser l'appareil débranché et conseiller réparation ou remplacement."
    ]
  },
  {
    k: 'surch',
    fam: 'Disjoncteur',
    name: 'Surcharge du circuit',
    fix: "Répartir les appareils sur d'autres circuits ou créer un circuit supplémentaire, sans changer le calibre",
    cand: H =>
      H.C.filter(
        c =>
          c.k === 'pr' &&
          Object.values(H.apps)
            .filter(a => a.c === c.id)
            .reduce((s, a) => s + a.w, 0) >
            c.cal * 230 * 1.13
      ).map(c => ({ c: c.id })),
    where: (H, t) => `Circuit ${cLab(H, t.c)} (trop d'appareils puissants)`,
    setup: (st, t, H) => {
      for (const a of Object.values(H.apps)) if (a.c === t.c && a.w >= 600) st.apps[a.key].on = 1;
    },
    call: (H, t) =>
      `Le disjoncteur ${t.c} saute régulièrement, toujours au bout d'un moment, pas tout de suite.`,
    ask: {
      quand: 'Ça tient 10 ou 15 minutes, puis ça saute.',
      quoi: (H, t) =>
        `J'utilisais ${Object.values(H.apps)
          .filter(a => a.c === t.c && a.w >= 600)
          .map(a => a.n.toLowerCase())
          .join(', ')} en même temps.`,
      travaux: 'Non.',
      meteo: 'Il fait froid, alors on se chauffe un peu plus.'
    },
    clue: "Rien d'anormal visuellement : bornes propres, câble en bon état.",
    expert: (H, t) => [
      'Noter que le déclenchement est différé (quelques minutes) → surcharge probable.',
      `Mesurer à la pince le courant de ${t.c} avec les appareils habituels : il dépasse le calibre de ${circ(H, t.c).cal} A.`,
      "Vérifier qu'il n'y a pas d'échauffement anormal aux bornes.",
      'Conseiller de répartir les appareils ou créer un circuit ; ne jamais augmenter le calibre (section du câble).'
    ]
  },
  {
    k: 'disj_faible',
    fam: 'Disjoncteur',
    name: 'Disjoncteur divisionnaire défectueux (déclenche sous son calibre)',
    fix: "Remplacer le disjoncteur à l'identique (même calibre, même courbe)",
    cand: H =>
      H.C.filter(
        c =>
          c.k === 'pr' &&
          Object.values(H.apps).some(a => a.c === c.id && a.w / 230 > c.cal * 0.4 && a.w / 230 < c.cal)
      ).map(c => ({ c: c.id })),
    where: (H, t) => `Disjoncteur ${t.c} au tableau`,
    setup: (st, t, H) => {
      const a = Object.values(H.apps).find(a => a.c === t.c && a.w / 230 > circ(H, t.c).cal * 0.4);
      st.apps[a.key].on = 1;
    },
    call: (H, t) => `Le disjoncteur ${t.c} saute alors qu'il n'y a presque rien de branché dessus.`,
    ask: {
      quand: 'Depuis quelques semaines, de plus en plus souvent.',
      quoi: "Juste un appareil en marche, rien d'autre.",
      travaux: 'Non, mais le tableau a plus de 20 ans.',
      meteo: 'Rien à voir.'
    },
    clue: 'Le disjoncteur est ancien, son levier est mou ; ses bornes sont propres.',
    expert: (H, t) => [
      "Observer : déclenchement différé avec peu d'appareils.",
      `Mesurer à la pince : le courant est nettement inférieur à ${circ(H, t.c).cal} A au moment du déclenchement.`,
      "Vérifier qu'il n'y a pas d'échauffement ni de défaut sur le circuit.",
      "Conclure à un disjoncteur fatigué : le remplacer à l'identique après consignation."
    ]
  },
  {
    k: 'fuite_app',
    fam: 'Différentiel',
    name: "Défaut d'isolement d'un appareil (fuite à la terre)",
    fix: "Débrancher l'appareil, le faire réparer (isolement mesuré trop faible) ; le circuit peut être remis en service",
    cand: H =>
      Object.values(H.apps)
        .filter(a => a.metal && !a.fixed)
        .map(a => ({ a: a.key, c: a.c })),
    where: (H, t) => `${H.apps[t.a].n} (sur ${t.c})`,
    setup: (st, t) => {
      st.apps[t.a].on = 1;
    },
    call: (H, t) =>
      `L'interrupteur différentiel ${circ(H, t.c).idr} saute dès que je mets en route ${appLe(H.apps[t.a])}.`,
    ask: {
      quand: "À chaque fois que je l'allume, depuis deux jours.",
      quoi: (H, t) => `J'ai mis en route ${appLe(H.apps[t.a])}.`,
      travaux: 'Non.',
      meteo: 'Il fait sec.'
    },
    clue: "L'appareil ne montre rien de visible de l'extérieur.",
    expert: (H, t) => [
      `Constater que ${circ(H, t.c).idr} est déclenché.`,
      `Méthode d'isolement : abaisser les disjoncteurs de la rangée, réarmer ${circ(H, t.c).idr}, remonter un par un → ${t.c} est suspect.`,
      `Sur ${t.c}, débrancher les appareils un par un : sans ${appLe(H.apps[t.a])}, plus de déclenchement.`,
      "Mesurer l'isolement de l'appareil débranché : bien en dessous de 0,5 MΩ.",
      "Laisser l'appareil débranché et conseiller la réparation."
    ]
  },
  {
    k: 'fuite_ext',
    fam: 'Différentiel',
    name: "Défaut d'isolement par humidité sur le circuit extérieur",
    fix: "Consigner, assécher et remplacer la boîte/le luminaire par du matériel IP adapté (presse-étoupe), contrôler l'isolement",
    cand: H => H.C.filter(c => c.k === 'ext').map(c => ({ c: c.id })),
    where: (H, t) => `Boîte de dérivation / hublot extérieur du circuit ${t.c}`,
    setup: st => {
      st.rain = 1;
    },
    call: (H, t) => `L'interrupteur différentiel ${circ(H, t.c).idr} saute à chaque fois qu'il pleut fort.`,
    ask: {
      quand: 'Seulement les jours de pluie, depuis cet automne.',
      quoi: 'Rien de spécial, ça saute tout seul.',
      travaux: 'On a refait la terrasse cet été, le hublot a été déplacé.',
      meteo: 'Il pleut depuis ce matin.'
    },
    clue: "De l'eau stagne dans la boîte de dérivation du hublot de terrasse : le presse-étoupe n'a pas été remis.",
    expert: (H, t) => [
      'Questionner : déclenchements liés à la pluie.',
      `Isoler par élimination : ${t.c} fait déclencher l'ID.`,
      `Consigner ${t.c}, VAT, mesurer l'isolement : très faible.`,
      "Inspecter le matériel extérieur : boîte pleine d'eau.",
      "Remplacer par du matériel IP adapté avec presse-étoupe, re-mesurer l'isolement."
    ]
  },
  {
    k: 'ncross',
    fam: 'Différentiel',
    name: 'Neutre croisé : le neutre revient par une autre rangée',
    fix: 'Consigner le tableau et raccorder le neutre du circuit sur le peigne de sa propre rangée (même ID que la phase)',
    cand: H =>
      H.C.filter(c => ['ecl', 'pr'].includes(c.k)).map(c => ({
        c: c.id,
        o: H.ids.find(i => i.id !== c.idr).id
      })),
    where: (H, t) => `Raccordement du neutre de ${t.c} au tableau`,
    setup: (st, t, H) => {
      const a = Object.values(H.apps).find(a => a.c === t.c);
      if (a) st.apps[a.key].on = 1;
      const l = H.lamps.find(l => l.c === t.c);
      if (l) st.lamps[l.key] = l.cmd === 'vv' ? [1, 1] : 1;
      if (l && l.cmd === 'tl') st.tl[l.key] = 1;
    },
    call: (H, t) =>
      `Depuis le changement d'un disjoncteur, deux différentiels sautent en même temps quand on utilise ${circ(H, t.c).n.toLowerCase()}.`,
    ask: {
      quand: "Depuis qu'un voisin bricoleur a remplacé un disjoncteur dans le tableau.",
      quoi: 'On allume, et les deux rangées sautent ensemble.',
      travaux: 'Oui, on a remplacé le disjoncteur la semaine dernière.',
      meteo: 'Aucun lien.'
    },
    clue: "Le neutre bleu du circuit est raccordé sur le peigne de l'autre rangée.",
    expert: (H, t) => [
      'Constater que deux ID déclenchent ensemble → pas une fuite classique.',
      `Isoler : ${t.c} provoque le déclenchement dès qu'il y a une charge.`,
      `Mesurer l'isolement de ${t.c} : bon (> 100 MΩ) → ce n'est pas une fuite.`,
      'Consigner tout le tableau, VAT, inspecter le raccordement : neutre sur la mauvaise rangée.',
      'Raccorder phase et neutre sous le même ID, vérifier, remettre en service.'
    ]
  },
  {
    k: 'npe',
    fam: 'Différentiel',
    name: "Liaison neutre-terre en aval de l'ID (neutre en contact avec le PE)",
    fix: "Consigner, séparer et isoler correctement le neutre et le PE dans la boîte, contrôler l'isolement N-PE",
    cand: H => H.C.filter(c => c.k === 'pr').map(c => ({ c: c.id })),
    where: (H, t) => `Boîte de dérivation du circuit ${t.c}`,
    setup: (st, t, H) => {
      const a = Object.values(H.apps).find(a => a.c === t.c);
      if (a) st.apps[a.key].on = 1;
    },
    call: (H, t) =>
      `L'interrupteur différentiel ${circ(H, t.c).idr} saute dès qu'on branche n'importe quoi sur ${circ(H, t.c).n.toLowerCase()}.`,
    ask: {
      quand: "Depuis qu'on a ajouté une prise la semaine dernière.",
      quoi: "N'importe quel appareil, même une petite lampe.",
      travaux: 'Oui, un ami a ajouté une prise en repiquant dans une boîte.',
      meteo: 'Aucun lien.'
    },
    clue: 'Dans la boîte de dérivation, le neutre dénudé touche la borne de terre.',
    expert: (H, t) => [
      "Constater : l'ID saute avec n'importe quel appareil sur ce circuit.",
      `Isoler : ${t.c} fait déclencher l'ID dès qu'un courant circule.`,
      `Consigner ${t.c}, VAT, mesurer l'isolement entre neutre et terre : ≈ 0 → contact N-PE.`,
      'Inspecter la boîte modifiée récemment : neutre contre la terre.',
      'Refaire les connexions, re-mesurer, remettre en service.'
    ]
  },
  {
    k: 'cumul',
    fam: 'Différentiel',
    name: "Fuites cumulées d'appareils électroniques sur un même ID",
    fix: "Répartir les circuits d'appareils électroniques sur plusieurs ID (et choisir un type adapté, A ou F)",
    cand: H =>
      H.ids
        .filter(
          i => Object.values(H.apps).filter(a => a.el && a.w < 400 && circ(H, a.c).idr === i.id).length >= 4
        )
        .map(i => ({ i: i.id })),
    where: (H, t) => `Ensemble des circuits sous ${t.i}`,
    setup: (st, t, H) => {
      for (const a of Object.values(H.apps))
        if (a.el && circ(H, a.c).idr === t.i && a.w < 400) st.apps[a.key].on = 1;
    },
    call: (H, t) =>
      `L'interrupteur différentiel ${t.i} saute de temps en temps, sans raison apparente, souvent le soir.`,
    ask: {
      quand: 'Au hasard, plutôt le soir quand toute la famille est là.',
      quoi: 'La télé, la box, les ordinateurs, la console… tout tourne.',
      travaux: 'Non, mais on a acheté plusieurs appareils récemment.',
      meteo: 'Aucun lien.'
    },
    clue: 'Aucune anomalie visible.',
    expert: (H, t) => [
      "Noter : déclenchements aléatoires, aucun appareil seul n'est en cause.",
      `Mesurer à la pince de fuite chaque circuit de ${t.i} : plusieurs mA sur chacun.`,
      'Additionner : la fuite totale approche 30 mA.',
      'Proposer de répartir les circuits sur plusieurs ID et un type adapté (A/F).'
    ]
  },
  {
    k: 'id_hs',
    fam: 'Différentiel',
    name: 'Interrupteur différentiel défectueux (ne déclenche plus)',
    fix: "Remplacer l'interrupteur différentiel par un modèle identique (calibre, type, 30 mA) après consignation",
    cand: H => H.ids.map(i => ({ i: i.id })),
    where: (H, t) => `Interrupteur différentiel ${t.i}`,
    call: (H, t) =>
      `En faisant l'essai mensuel, le bouton « Test » de ${t.i} ne fait rien du tout. Est-ce grave ?`,
    ask: {
      quand: "Je viens de m'en apercevoir en testant.",
      quoi: "J'ai appuyé sur le bouton T comme indiqué sur la notice.",
      travaux: "Non. Le tableau a une quinzaine d'années.",
      meteo: 'Aucun lien.'
    },
    clue: "L'ID ne présente pas de trace visible.",
    expert: (H, t) => [
      `Appuyer sur le bouton test de ${t.i} : aucun déclenchement.`,
      'Confirmer au contrôleur de différentiel : pas de déclenchement à 30 mA.',
      'Expliquer au client : les personnes ne sont plus protégées sur cette rangée.',
      "Consigner et remplacer l'ID à l'identique, refaire le test."
    ]
  },
  {
    k: 'id_amont',
    fam: 'Différentiel',
    name: "Défaut dans l'ID ou en amont (déclenche à vide)",
    fix: "Arrêter : consigner le tableau et faire intervenir un professionnel habilité sur le tableau (remplacement de l'ID / recherche en amont)",
    cand: H => H.ids.map(i => ({ i: i.id })),
    where: (H, t) => `Interrupteur différentiel ${t.i} ou son alimentation`,
    call: (H, t) => `L'interrupteur différentiel ${t.i} saute et je n'arrive plus du tout à le remonter.`,
    ask: {
      quand: "Depuis l'orage de cette nuit.",
      quoi: 'Rien, il a sauté pendant la nuit.',
      travaux: 'Non.',
      meteo: 'Gros orage cette nuit.'
    },
    clue: "L'ID présente une légère trace de chauffe sur sa borne d'arrivée.",
    expert: (H, t) => [
      `Abaisser tous les disjoncteurs sous ${t.i}.`,
      `Réarmer ${t.i} : il déclenche quand même, à vide.`,
      "Conclure : défaut en amont ou dans l'ID → ne pas insister.",
      "Consigner le tableau et faire intervenir une personne habilitée pour remplacer l'ID ou chercher en amont."
    ]
  },
  {
    k: 'open_N',
    fam: 'Prises',
    name: 'Neutre desserré ou coupé à une borne de repiquage',
    fix: 'Consigner, refaire la connexion du neutre au point de repiquage (borne, embout, serrage), vérifier les prises suivantes',
    cand: H =>
      H.C.filter(c => c.k === 'pr' && c.pts.length >= 3).flatMap(c =>
        c.pts.slice(1).map(p => ({ c: c.id, p: p.i }))
      ),
    where: (H, t) => `Connexion entre ${circ(H, t.c).pts[t.p - 1].n} et ${circ(H, t.c).pts[t.p].n}`,
    call: (H, t) =>
      `Une partie des prises (${circ(H, t.c).n.replace(/^Prises /, '')}) ne marche plus, mais rien n'a sauté au tableau.`,
    ask: {
      quand: 'Depuis hier soir.',
      quoi: "J'ai passé l'aspirateur et bougé un meuble contre le mur.",
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: "Le conducteur bleu est sorti de la borne de repiquage : il n'était pas serré.",
    expert: (H, t) => [
      'Faire le tour des prises du circuit : trouver la dernière qui marche et la première qui ne marche pas.',
      `Mesurer à ${circ(H, t.c).pts[t.p].n} : L-N = 0 V, L-PE = 230 V, N-PE ≈ 230 V (avec des appareils branchés) → neutre coupé.`,
      `Consigner ${t.c}, VAT, ouvrir les prises au premier point commun.`,
      'Refaire la connexion du neutre, vérifier le serrage des autres bornes, remettre en service.'
    ]
  },
  {
    k: 'open_L',
    fam: 'Prises',
    name: 'Phase desserrée ou coupée à une borne de repiquage',
    fix: 'Consigner, refaire la connexion de la phase au point de repiquage, vérifier les prises suivantes',
    cand: H =>
      H.C.filter(c => c.k === 'pr' && c.pts.length >= 3).flatMap(c =>
        c.pts.slice(1).map(p => ({ c: c.id, p: p.i }))
      ),
    where: (H, t) => `Connexion entre ${circ(H, t.c).pts[t.p - 1].n} et ${circ(H, t.c).pts[t.p].n}`,
    call: (H, t) =>
      `Plusieurs prises (${circ(H, t.c).n.replace(/^Prises /, '')}) ne fonctionnent plus, le disjoncteur est pourtant enclenché.`,
    ask: {
      quand: 'Depuis ce matin.',
      quoi: 'On a remplacé une prise nous-mêmes hier.',
      travaux: "Oui, j'ai changé une prise abîmée.",
      meteo: 'Aucun lien.'
    },
    clue: 'Le conducteur de phase est mal enfoncé dans la borne automatique : il est sorti.',
    expert: (H, t) => [
      'Repérer la dernière prise qui marche et la première qui ne marche pas.',
      `Mesurer à ${circ(H, t.c).pts[t.p].n} : L-N = 0 V, L-PE = 0 V → phase absente.`,
      `Consigner ${t.c}, VAT, ouvrir la prise remplacée.`,
      'Refaire la connexion de la phase, remettre en service.'
    ]
  },
  {
    k: 'borne',
    fam: 'Prises',
    name: 'Mauvais serrage : borne qui chauffe (contact intermittent)',
    fix: 'Consigner, remplacer la prise, couper la partie noircie des conducteurs et refaire les connexions avec un serrage correct',
    cand: H =>
      H.C.filter(c => c.k === 'pr').flatMap(c =>
        c.pts
          .filter(p => Object.values(H.apps).some(a => a.c === c.id && a.p === p.i && a.w >= 600))
          .map(p => ({ c: c.id, p: p.i }))
      ),
    where: (H, t) => `${circ(H, t.c).pts[t.p].n}`,
    setup: (st, t, H) => {
      const a = Object.values(H.apps).find(a => a.c === t.c && a.p === t.p && a.w >= 600);
      st.apps[a.key].on = 1;
    },
    call: (H, t) => `${circ(H, t.c).pts[t.p].n} marche une fois sur deux, et ça sent un peu le brûlé.`,
    ask: {
      quand: 'Ça coupe et ça revient, depuis une semaine.',
      quoi: (H, t) =>
        `J'y branche ${Object.values(H.apps)
          .find(a => a.c === t.c && a.p === t.p && a.w >= 600)
          .n.toLowerCase()} tous les jours.`,
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: 'La borne de phase est brunie, le plastique a fondu par endroits, le fil est noirci sur 1 cm.',
    expert: (H, t) => [
      'Observer et sentir : la prise est tiède, odeur de brûlé.',
      'Mesurer sous tension : la tension varie (contact intermittent).',
      `Consigner ${t.c}, VAT, ouvrir la prise : borne brunie.`,
      'Remplacer la prise, couper la partie abîmée du conducteur, resserrer au bon couple.'
    ]
  },
  {
    k: 'pique',
    fam: 'Prises',
    name: "Appareil en défaut d'isolement avec conducteur de protection coupé",
    fix: "Danger immédiat : débrancher l'appareil, consigner, rétablir la continuité du PE à la prise, faire réparer l'appareil, tester l'ID",
    cand: H =>
      Object.values(H.apps)
        .filter(a => a.metal && !a.fixed && circ(H, a.c).k !== 'ext')
        .map(a => ({ a: a.key, c: a.c, p: a.p })),
    where: (H, t) => `${H.apps[t.a].n} et le PE de ${circ(H, t.c).pts[t.p].n}`,
    setup: (st, t) => {
      st.apps[t.a].on = 1;
    },
    call: (H, t) =>
      `Quand je touche ${appLe(H.apps[t.a])}, je sens des picotements dans les doigts ! Rien ne saute au tableau.`,
    ask: {
      quand: "Depuis quelques jours, surtout quand j'ai les mains humides.",
      quoi: 'Je touche simplement la carcasse.',
      travaux: "On a changé la prise derrière l'appareil le mois dernier.",
      meteo: 'Aucun lien.'
    },
    clue: "Le conducteur vert-jaune n'est pas raccordé sur la borne de terre de la prise.",
    expert: (H, t) => [
      "Danger : faire débrancher l'appareil immédiatement, ne plus le toucher.",
      `Mesurer à la prise : L-PE instable / ≈ 0 V et N-PE ≈ 0 V → PE absent.`,
      `Consigner ${t.c}, VAT, mesurer la continuité du PE jusqu'à la prise : OL.`,
      "Mesurer l'isolement de l'appareil débranché : trop faible.",
      "Rétablir le PE, faire réparer l'appareil, tester l'ID."
    ]
  },
  {
    k: 'lampe',
    fam: 'Éclairage',
    name: 'Lampe hors service',
    fix: 'Remplacer la lampe par une lampe compatible (culot, puissance, dimmable si besoin)',
    cand: H => H.lamps.map(l => ({ c: l.c, p: l.p })),
    where: (H, t) => lampOf(H, t.c, t.p).n,
    call: (H, t) => `${lampOf(H, t.c, t.p).n} ne s'allume plus. Les autres lumières marchent.`,
    ask: {
      quand: 'Depuis hier soir, elle a fait « pop ».',
      quoi: "J'ai juste allumé.",
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: "La lampe est noircie à l'intérieur.",
    expert: (H, t) => [
      'Vérifier que le reste du circuit fonctionne : oui.',
      'Commande fermée, mesurer à la douille : 230 V présents.',
      "Essayer une lampe neuve compatible : ça s'allume."
    ]
  },
  {
    k: 'inter',
    fam: 'Éclairage',
    name: 'Interrupteur défectueux',
    fix: "Consigner et remplacer l'interrupteur",
    cand: H => H.lamps.filter(l => l.cmd === 'sa').map(l => ({ c: l.c, p: l.p })),
    where: (H, t) => `Interrupteur de « ${lampOf(H, t.c, t.p).n} »`,
    call: (H, t) =>
      `L'interrupteur de ${lampOf(H, t.c, t.p).n.toLowerCase()} ne fait plus rien, et j'ai déjà changé l'ampoule.`,
    ask: {
      quand: 'Depuis deux jours, le bouton fait un bruit bizarre.',
      quoi: "J'ai appuyé un peu fort.",
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: "Le mécanisme de l'interrupteur est cassé : le contact ne se ferme plus.",
    expert: (H, t) => [
      'Constater : lampe neuve, toujours rien ; le reste du circuit marche.',
      "Mesurer à l'entrée de l'interrupteur : 230 V (phase présente).",
      'Interrupteur fermé, mesurer en sortie (retour) : 0 V → interrupteur HS.',
      "Consigner, remplacer l'interrupteur, essayer."
    ]
  },
  {
    k: 'vvnav',
    fam: 'Éclairage',
    name: 'Navette de va-et-vient coupée ou mal raccordée',
    fix: 'Consigner, refaire la connexion de la navette (ou la remplacer), essayer toutes les combinaisons',
    cand: H => H.lamps.filter(l => l.cmd === 'vv').map(l => ({ c: l.c, p: l.p })),
    where: (H, t) => `Navette du va-et-vient de « ${lampOf(H, t.c, t.p).n} »`,
    call: (H, t) =>
      `${lampOf(H, t.c, t.p).n} ne s'allume que de temps en temps, selon les interrupteurs qu'on touche.`,
    ask: {
      quand: "Depuis qu'on a repeint et démonté les plaques des interrupteurs.",
      quoi: "On appuie sur un interrupteur, puis l'autre… ça marche une fois sur deux.",
      travaux: 'On a repeint le couloir.',
      meteo: 'Aucun lien.'
    },
    clue: "Une navette est sortie de sa borne sur l'un des va-et-vient.",
    expert: (H, t) => [
      "Essayer les 4 combinaisons des deux interrupteurs : la lampe ne s'allume que dans une seule.",
      'Conclure à une navette coupée (un seul chemin fonctionne).',
      "Consigner, VAT, contrôler la continuité de chaque navette : l'une est OL.",
      'Refaire la connexion, essayer toutes les positions.'
    ]
  },
  {
    k: 'tlbob',
    fam: 'Éclairage',
    name: 'Bobine du télérupteur hors service',
    fix: 'Consigner et remplacer le télérupteur',
    cand: H => H.lamps.filter(l => l.cmd === 'tl').map(l => ({ c: l.c, p: l.p })),
    where: (H, t) => `Télérupteur de « ${lampOf(H, t.c, t.p).n} » (au tableau)`,
    call: (H, t) => `${lampOf(H, t.c, t.p).n} ne s'allume plus avec aucun des boutons.`,
    ask: {
      quand: 'Depuis ce matin.',
      quoi: 'On appuie sur les boutons, rien ne se passe.',
      travaux: 'Non.',
      meteo: 'Orage hier.'
    },
    clue: 'Aucun signe visible sur le télérupteur.',
    expert: (H, t) => [
      'Appuyer sur chaque poussoir : aucun « clac » au tableau.',
      'Mesurer aux bornes A1-A2 pendant un appui : 230 V → la commande arrive.',
      'Consigner, mesurer la résistance de la bobine : OL → bobine coupée.',
      'Remplacer le télérupteur.'
    ]
  },
  {
    k: 'tlbp',
    fam: 'Éclairage',
    name: 'Un bouton poussoir défectueux',
    fix: 'Consigner et remplacer le poussoir défectueux',
    cand: H => H.lamps.filter(l => l.cmd === 'tl').flatMap(l => [0, 1, 2].map(b => ({ c: l.c, p: l.p, b }))),
    where: (H, t) => `Poussoir n°${t.b + 1} de « ${lampOf(H, t.c, t.p).n} »`,
    call: (H, t) =>
      `Pour ${lampOf(H, t.c, t.p).n.toLowerCase()}, un des boutons ne marche plus, les autres oui.`,
    ask: {
      quand: 'Depuis une semaine.',
      quoi: 'Le bouton reste parfois enfoncé.',
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: 'Le mécanisme du poussoir est bloqué, le contact ne se ferme plus.',
    expert: (H, t) => [
      'Essayer chaque poussoir : un seul ne commande pas le télérupteur.',
      'La bobine fonctionne avec les autres → bobine et contact hors de cause.',
      'Consigner, contrôler la continuité du poussoir appuyé : OL.',
      'Remplacer le poussoir.'
    ]
  },
  {
    k: 'tlcont',
    fam: 'Éclairage',
    name: 'Contact du télérupteur défectueux',
    fix: 'Consigner et remplacer le télérupteur',
    cand: H => H.lamps.filter(l => l.cmd === 'tl').map(l => ({ c: l.c, p: l.p })),
    where: (H, t) => `Télérupteur de « ${lampOf(H, t.c, t.p).n} » (au tableau)`,
    call: (H, t) =>
      `On entend bien le « clac » dans le tableau, mais ${lampOf(H, t.c, t.p).n.toLowerCase()} ne s'allume pas.`,
    ask: {
      quand: 'Depuis hier.',
      quoi: 'On appuie sur les boutons normalement.',
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: 'Le télérupteur est très chaud au toucher (contact charbonné).',
    expert: (H, t) => [
      'Appuyer : le télérupteur claque → poussoirs et bobine OK.',
      "Mesurer à la sortie du contact du télérupteur : 0 V alors qu'il a basculé.",
      'Essayer une lampe neuve : rien → le contact est en cause.',
      'Consigner et remplacer le télérupteur.'
    ]
  },
  {
    k: 'cehc',
    fam: 'Chauffe-eau et cuisson',
    name: "Commande heures creuses absente (le contacteur n'est pas piloté)",
    fix: "Vérifier et rétablir la liaison de commande compteur → contacteur (contact heures creuses, fil, protection de la commande) ; l'appareil n'est pas en cause",
    cand: H => [{ c: 'C10' }],
    where: () => 'Liaison de commande heures creuses du contacteur J/N',
    call: () => "Plus d'eau chaude depuis trois jours. Si je mets le contacteur sur « I », ça chauffe.",
    ask: {
      quand: 'Depuis le changement de compteur.',
      quoi: "Rien, l'eau est froide le matin.",
      travaux: 'Enedis a posé un Linky la semaine dernière.',
      meteo: 'Aucun lien.'
    },
    clue: "Le fil de commande heures creuses n'est pas raccordé au contact du nouveau compteur.",
    expert: (H, t) => [
      'Contacteur en « Auto » : il ne colle jamais ; en marche forcée, le chauffe-eau chauffe.',
      'Passer en heures creuses et mesurer aux bornes de la bobine du contacteur : 0 V.',
      "Conclure : l'ordre heures creuses n'arrive pas (liaison compteur → contacteur).",
      'Rétablir la liaison de commande, revenir en « Auto », vérifier en heures creuses.'
    ]
  },
  {
    k: 'cethermo',
    fam: 'Chauffe-eau et cuisson',
    name: 'Thermostat de sécurité du chauffe-eau déclenché',
    fix: 'Consigner, réarmer le thermostat de sécurité, puis rechercher la cause (thermostat de régulation, entartrage)',
    cand: H => [{ c: 'C10' }],
    where: () => 'Thermostat du chauffe-eau',
    setup: st => {
      st.ceMode = 'I';
    },
    call: () => "L'eau reste froide même en mettant le contacteur sur marche forcée.",
    ask: {
      quand: 'Depuis deux jours.',
      quoi: "J'ai mis sur « I » pour forcer, rien ne change.",
      travaux: 'Non.',
      meteo: 'Aucun lien.'
    },
    clue: 'Capot ouvert : le bouton du thermostat de sécurité est sorti (déclenché).',
    expert: (H, t) => [
      'Contacteur sur « I » : 230 V aux bornes du chauffe-eau.',
      'Pince sur le circuit : 0 A → aucun courant ne passe dans la résistance.',
      'Consigner, ouvrir le capot : thermostat de sécurité déclenché (continuité OL).',
      'Le réarmer, chercher la cause (régulation défaillante, entartrage), essayer.'
    ]
  },
  {
    k: 'ceres',
    fam: 'Chauffe-eau et cuisson',
    name: 'Résistance du chauffe-eau coupée',
    fix: "Consigner et remplacer la résistance (ou l'élément chauffant), puis essayer",
    cand: H => [{ c: 'C10' }],
    where: () => 'Résistance du chauffe-eau',
    setup: st => {
      st.ceMode = 'I';
    },
    call: () => "Plus d'eau chaude du tout, même en marche forcée.",
    ask: {
      quand: 'Depuis ce week-end.',
      quoi: 'Rien de spécial.',
      travaux: 'Non, le chauffe-eau a 12 ans.',
      meteo: 'Aucun lien.'
    },
    clue: 'Capot ouvert : thermostat de sécurité enclenché, aucune trace visible.',
    expert: (H, t) => [
      '230 V aux bornes du chauffe-eau, 0 A à la pince.',
      'Consigner, ouvrir le capot : thermostat de sécurité enclenché.',
      "Mesurer la résistance de l'élément chauffant : OL au lieu d'environ 22 Ω.",
      'Remplacer la résistance, essayer.'
    ]
  },
  {
    k: 'cefuite',
    fam: 'Chauffe-eau et cuisson',
    name: "Résistance du chauffe-eau en défaut d'isolement",
    fix: "Consigner et remplacer la résistance du chauffe-eau, contrôler l'isolement",
    cand: H => [{ c: 'C10' }],
    where: () => 'Résistance du chauffe-eau',
    setup: st => {
      st.night = 1;
    },
    call: () => "L'interrupteur différentiel ID1 saute toutes les nuits vers 22 h 30.",
    ask: {
      quand: 'Chaque nuit, toujours vers la même heure.',
      quoi: 'On dort ! Le matin tout est coupé sur une rangée.',
      travaux: "Non, le chauffe-eau a 15 ans et l'eau est très calcaire.",
      meteo: 'Aucun lien.'
    },
    clue: 'Capot ouvert : traces de rouille et de calcaire autour de la résistance.',
    expert: (H, t) => [
      "Relever l'heure : début des heures creuses → chauffe-eau suspect.",
      "En marche forcée, l'ID saute dès que le chauffe-eau se met à chauffer.",
      "Consigner C10, VAT, mesurer l'isolement de la résistance : très faible.",
      "Remplacer la résistance, contrôler l'isolement, revenir en Auto."
    ]
  },
  {
    k: 'plaque',
    fam: 'Chauffe-eau et cuisson',
    name: 'Connexion de la plaque desserrée et brûlée (boîte de connexion)',
    fix: 'Consigner, refaire la connexion dans la boîte (couper la partie brûlée, bornier adapté au 6 mm², serrage)',
    cand: H => [{ c: 'C9' }],
    where: () => 'Boîte de connexion de la plaque',
    setup: st => {
      st.apps.plaque.on = 1;
    },
    call: () =>
      "Les plaques ne s'allument plus du tout et l'écran est éteint. Le disjoncteur est pourtant levé.",
    ask: {
      quand: 'Depuis hier midi, après une odeur de brûlé.',
      quoi: 'Je cuisinais sur deux foyers à fond.',
      travaux: 'La cuisine a été posée il y a 6 mois.',
      meteo: 'Aucun lien.'
    },
    clue: 'Dans la boîte de connexion, la borne de phase est noircie et le conducteur desserré.',
    expert: (H, t) => [
      'Vérifier le disjoncteur 32 A : enclenché.',
      'Mesurer dans la boîte de connexion (sous tension, avec précaution) : L-N = 0 V, L-PE = 0 V.',
      'Consigner C9, VAT, ouvrir la boîte : borne brûlée.',
      'Refaire la connexion avec un bornier adapté, serrer au couple, essayer.'
    ]
  },
  {
    k: 'four',
    fam: 'Chauffe-eau et cuisson',
    name: 'Four en mode horloge / programmation après une coupure',
    fix: "Régler l'horloge du four (sortir du mode programmation) et expliquer au client",
    cand: H => [{ a: 'four', c: 'C8' }],
    where: () => "Four (réglage de l'horloge)",
    setup: st => {
      st.fourClock = 0;
      st.apps.four.on = 1;
    },
    call: () => "Mon four ne chauffe plus depuis la coupure de courant d'hier. L'affichage clignote.",
    ask: {
      quand: "Depuis la coupure d'hier soir.",
      quoi: "Je l'allume, la lumière s'allume, mais il ne chauffe pas.",
      travaux: 'Non.',
      meteo: 'Il y a eu une coupure du réseau hier.'
    },
    clue: "L'afficheur clignote « 0:00 ».",
    expert: (H, t) => [
      'Observer le four : affichage « 0:00 » clignotant.',
      "Mesurer à la prise du four : 230 V, l'alimentation est bonne.",
      "Régler l'horloge : le four chauffe à nouveau.",
      'Expliquer la manipulation au client.'
    ]
  },
  {
    k: 'linky',
    fam: 'Panne générale',
    name: 'Dépassement de la puissance souscrite (le compteur coupe)',
    fix: "Réduire les usages simultanés, réarmer ; conseiller un délesteur, l'étalement des usages ou une hausse de la puissance souscrite",
    cand: H => [{}],
    where: () => 'Compteur (puissance souscrite)',
    setup: (st, t, H) => {
      for (const k of ['four', 'plaque', 'conv1', 'conv2', 'ce']) if (st.apps[k]) st.apps[k].on = 1;
      st.ceMode = 'I';
    },
    call: () => 'Tout le logement est coupé ! Ça arrive souvent à midi quand je cuisine.',
    ask: {
      quand: 'Plusieurs fois par semaine, vers midi ou le soir.',
      quoi: 'Je faisais cuire au four et sur les plaques, le chauffage était allumé.',
      travaux: 'Non.',
      meteo: 'Il fait très froid.',
      voisins: 'Oui, les voisins ont du courant.'
    },
    clue: 'Le compteur affiche « dépassement de puissance ».',
    expert: (H, t) => [
      'Tout est coupé : regarder le compteur → message de dépassement.',
      'Faire couper les gros appareils (four, plaques, chauffage…).',
      'Réarmer : tout revient.',
      "Conseiller un délesteur, l'étalement des usages ou une hausse de la puissance souscrite."
    ]
  },
  {
    k: 'reseau',
    fam: 'Panne générale',
    name: 'Panne du réseau public de distribution',
    fix: "Ne pas intervenir sur l'installation : contacter Enedis (dépannage) et attendre le rétablissement",
    cand: H => [{}],
    where: () => 'Réseau public (en amont du compteur)',
    call: () => 'Plus rien ne marche dans tout le logement !',
    ask: {
      quand: 'Depuis 20 minutes.',
      quoi: 'Rien de spécial.',
      travaux: 'Non.',
      meteo: 'Tempête avec beaucoup de vent.',
      voisins: "Les voisins n'ont plus de courant non plus, la rue est dans le noir."
    },
    clue: "Le compteur est complètement éteint ; l'AGCP est enclenché.",
    expert: (H, t) => [
      'Tout est coupé : AGCP enclenché, compteur éteint.',
      'Demander : les voisins sont aussi coupés.',
      "Conclure : panne du réseau → appeler Enedis, ne pas toucher à l'installation."
    ]
  }
];
const FAM_ORDER = [
  'Panne générale',
  'Différentiel',
  'Disjoncteur',
  'Prises',
  'Éclairage',
  'Chauffe-eau et cuisson'
];
function simCount() {
  let n = 0;
  for (const k of ['T2', 'T3', 'T5']) {
    const H = mkHouse(k);
    for (const f of FAULTS) n += f.cand(H).length;
  }
  return n;
}

// ---------- Moteur ----------
function newSim(opts = {}) {
  let kinds = shuf(['T2', 'T3', 'T3', 'T5']);
  if (opts.k) {
    const f = FAULTS.find(f => f.k === opts.k);
    kinds = kinds.filter(k => f.cand(mkHouse(k)).length);
  }
  if (opts.fam) kinds = kinds.filter(k => FAULTS.some(f => f.fam === opts.fam && f.cand(mkHouse(k)).length));
  const H = mkHouse(opts.kind || kinds[0] || 'T3');
  let pool = FAULTS.filter(f => (!opts.fam || f.fam === opts.fam) && f.cand(H).length);
  if (!pool.length) pool = FAULTS.filter(f => f.cand(H).length);
  const F = opts.k ? FAULTS.find(f => f.k === opts.k) : pick(pool);
  const cands = F.cand(H),
    t = opts.ti != null ? cands[opts.ti % cands.length] : pick(cands);
  const st = {
    H,
    F,
    t,
    agcp: 1,
    ids: {},
    brk: {},
    cons: {},
    consAll: 0,
    apps: {},
    lamps: {},
    tl: {},
    ceMode: 'A',
    night: 0,
    rain: 0,
    linkyCut: 0,
    fourClock: 1,
    log: [],
    n: 0,
    safety: [],
    rearm: {},
    lastInstant: {},
    tested: {},
    ok: null
  };
  H.ids.forEach(i => (st.ids[i.id] = 1));
  H.C.forEach(c => {
    st.brk[c.id] = 1;
    st.cons[c.id] = 0;
  });
  for (const a of Object.values(H.apps)) st.apps[a.key] = { on: a.on, plug: 1 };
  for (const l of H.lamps) ((st.lamps[l.key] = l.cmd === 'vv' ? [0, 0] : 0), (st.tl[l.key] = 0));
  if (F.setup) F.setup(st, t, H);
  simEval(st, true);
  st.log = [];
  return st;
}
const fk = (st, k) => st.F.k === k;
function powered(st, c) {
  if (fk(st, 'reseau') || st.linkyCut || !st.agcp) return false;
  c = typeof c === 'string' ? circ(st.H, c) : c;
  return !!(st.ids[c.idr] && st.brk[c.id] && !st.cons[c.id] && !st.consAll);
}
function nPresent(st, c, p) {
  const t = st.t;
  if (fk(st, 'reseau') || st.linkyCut || !st.agcp || !st.brk[c.id] || st.cons[c.id] || st.consAll)
    return false;
  const idr = fk(st, 'ncross') && t.c === c.id ? t.o : c.idr;
  if (!st.ids[idr]) return false;
  if (fk(st, 'open_N') && t.c === c.id && p >= t.p) return false;
  return true;
}
function lPresent(st, c, p) {
  const t = st.t;
  if (!powered(st, c)) return false;
  if (fk(st, 'open_L') && t.c === c.id && p >= t.p) return false;
  if (fk(st, 'plaque') && c.id === 'C9') return false;
  if (fk(st, 'borne') && t.c === c.id && p === t.p && st.n % 3 === 1) return false;
  return true;
}
function pePresent(st, c, p) {
  return !(fk(st, 'pique') && st.t.c === c.id && p >= st.t.p);
}
function appHeats(st, a) {
  // l'appareil consomme-t-il ?
  const A = st.apps[a.key],
    c = circ(st.H, a.c);
  if (!A.plug || !A.on) return false;
  const at = A.moved ? A.moved : { c: a.c, p: a.p };
  const cc = circ(st.H, at.c);
  if (!(lPresent(st, cc, at.p) && nPresent(st, cc, at.p))) return false;
  if (a.key === 'ce') return ceRunning(st);
  if (a.key === 'four' && !st.fourClock) return false;
  return true;
}
function hcSignal(st) {
  return st.night && !fk(st, 'cehc');
}
function ceClosed(st) {
  return st.ceMode === 'I' || (st.ceMode === 'A' && hcSignal(st));
}
function ceRunning(st) {
  const c = circ(st.H, 'C10');
  return (
    ceClosed(st) &&
    lPresent(st, c, 0) &&
    nPresent(st, c, 0) &&
    !fk(st, 'cethermo') &&
    !fk(st, 'ceres') &&
    st.apps.ce.on
  );
}
function circI(st, cid) {
  let w = 0;
  for (const a of Object.values(st.H.apps)) {
    const A = st.apps[a.key],
      at = A.moved ? A.moved.c : a.c;
    if (at === cid && appHeats(st, a)) w += a.w;
  }
  for (const l of st.H.lamps) if (l.c === cid && lampLit(st, l)) w += 10;
  return w / 230;
}
function cmdClosed(st, l) {
  const s = st.lamps[l.key],
    t = st.t,
    me = t.c === l.c && t.p === l.p;
  if (l.cmd === 'sa') return !!s && !(fk(st, 'inter') && me);
  if (l.cmd === 'vv') {
    if (fk(st, 'vvnav') && me) return s[0] === 1 && s[1] === 1;
    return s[0] === s[1];
  }
  if (l.cmd === 'tl') return !!st.tl[l.key] && !(fk(st, 'tlcont') && me);
}
function lampLit(st, l) {
  const c = circ(st.H, l.c);
  if (!(lPresent(st, c, l.p) && nPresent(st, c, l.p) && cmdClosed(st, l))) return false;
  if (fk(st, 'lampe') && st.t.c === l.c && st.t.p === l.p && !st.newLamp) return false;
  return true;
}
function leakOf(st, idId) {
  let mA = 0,
    cross = 0;
  const t = st.t;
  for (const c of st.H.C) {
    if (!powered(st, c)) continue;
    const I = circI(st, c.id);
    if (c.idr === idId) {
      if (fk(st, 'fuite_ext') && t.c === c.id && st.rain) mA += 40;
      if (fk(st, 'npe') && t.c === c.id && I > 0.03) mA += 35;
      if (fk(st, 'ncross') && t.c === c.id && I > 0.01) mA += I * 1000;
      if (c.id === 'C10' && fk(st, 'cefuite') && ceRunning(st)) mA += 55;
    }
    if (fk(st, 'ncross') && t.c === c.id && t.o === idId && I > 0.01) cross += I * 1000;
  }
  for (const a of Object.values(st.H.apps)) {
    const A = st.apps[a.key],
      at = A.moved ? A.moved.c : a.c;
    if (circ(st.H, at).idr !== idId || !appHeats(st, a)) continue;
    if (fk(st, 'fuite_app') && t.a === a.key) mA += 45;
    if (a.el) mA += fk(st, 'cumul') && t.i === idId ? 6 : 0.8;
  }
  return mA + cross;
}
function simEval(st, init) {
  const H = st.H,
    msgs = [];
  for (let it = 0; it < 6; it++) {
    let ch = false;
    // compteur
    if (fk(st, 'linky') && !st.linkyCut && st.agcp) {
      let w = 0;
      for (const c of H.C) w += circI(st, c.id) * 230;
      if (w > H.kva * 1000) {
        st.linkyCut = 1;
        ch = true;
        msgs.push(
          `Le compteur coupe toute l'installation : « dépassement de puissance » (${Math.round(w)} W appelés pour ${H.kva} kVA).`
        );
      }
    }
    for (const c of H.C) {
      if (!st.brk[c.id] || !powered(st, c)) continue;
      const I = circI(st, c.id);
      let why = null;
      if (fk(st, 'cc_cable') && st.t.c === c.id) why = 'instantanément, avec un claquement sec';
      for (const a of Object.values(H.apps)) {
        const A = st.apps[a.key];
        if (fk(st, 'cc_app') && st.t.a === a.key && A.plug && A.on && (A.moved ? A.moved.c : a.c) === c.id)
          why = 'instantanément, avec un claquement sec';
      }
      const lim = fk(st, 'disj_faible') && st.t.c === c.id ? c.cal * 0.4 : c.cal * 1.13;
      if (!why && I > lim)
        why = `au bout de quelques minutes (${String(Math.round(I * 10) / 10).replace('.', ',')} A appelés)`;
      if (why) {
        st.brk[c.id] = 0;
        ch = true;
        st.lastInstant[c.id] = why.startsWith('inst');
        msgs.push(`Le disjoncteur ${c.id} « ${c.n} » déclenche ${why}.`);
      }
    }
    const trip = H.ids
      .filter(
        i =>
          st.ids[i.id] &&
          st.agcp &&
          !fk(st, 'reseau') &&
          !st.linkyCut &&
          !(fk(st, 'id_hs') && st.t.i === i.id)
      )
      .map(i => [i, fk(st, 'id_amont') && st.t.i === i.id, leakOf(st, i.id)])
      .filter(([, am, mA]) => am || mA >= 22);
    for (const [i, amont] of trip) {
      st.ids[i.id] = 0;
      ch = true;
      msgs.push(
        `L'interrupteur différentiel ${i.id} déclenche${amont ? ', même sans charge' : ''} : toute sa rangée est coupée.`
      );
    }
    if (!ch) break;
  }
  if (!init) msgs.forEach(m => st.log.unshift({ t: 'trip', m }));
  return msgs;
}
function logS(st, m, t = 'obs') {
  st.log.unshift({ t, m });
  st.n++;
}
function needCons(st, cid, what) {
  if (st.consAll || st.cons[cid]) return true;
  st.safety.push(`${what} sans avoir consigné ${cid}`);
  logS(
    st,
    `Stop ! ${what} : il faut d'abord consigner ${cid} (séparer, condamner, identifier, VAT).`,
    'warn'
  );
  return false;
}
const f1 = x => String(Math.round(x * 10) / 10).replace('.', ',');

// mesures sous tension
function measPoint(st, c, p) {
  const L = lPresent(st, c, p),
    N = nPresent(st, c, p),
    PE = pePresent(st, c, p);
  const loads = Object.values(st.H.apps).some(
    a => a.c === c.id && st.apps[a.key].plug && a.p >= (fk(st, 'open_N') ? st.t.p : 0)
  );
  const ln = L && N ? 230 : 0,
    lpe = L ? (PE ? 230 : 'instable, 0 à 90') : 0;
  let npe = N ? '≈ 0' : L && loads ? '≈ 230' : '≈ 0';
  if (!N && !L && fk(st, 'open_N')) npe = '≈ 0';
  if (fk(st, 'borne') && st.t.c === c.id && st.t.p === p)
    return `L-N : la valeur saute entre 0 et 229 V quand on bouge la fiche ; L-PE : idem ; N-PE ≈ 0 V.`;
  return `L-N = ${ln} V · L-PE = ${lpe} V · N-PE = ${npe} V`;
}

// ---------- Interface ----------
function simHome(back = home) {
  carnetAtelier('depannage');
  const n = simCount(),
    sd = S.sim || { n: 0, ok: 0, best: {} },
    mast = FAULTS.filter(f => (sd.best[f.k] || 0) >= 2).length,
    ICF = {
      'Panne générale': 'house',
      Différentiel: 'shield',
      Disjoncteur: 'bolt',
      Prises: 'plug',
      Éclairage: 'bulb',
      'Chauffe-eau et cuisson': 'flame'
    };
  app.innerHTML = `<div class="wrap dxh" style="--c:#b71c1c;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="dxh-hero"><div class="dxh-ph sm-ph" aria-hidden="true"><span>${ic('wrench')}</span></div><div><h2>Simulateur de dépannage</h2><p>Tu arrives chez le client. Observe le tableau, manipule, mesure, consigne… puis pose ton diagnostic. ${n} scénarios dans 3 logements.</p></div></header>
 <div class="dxh-stats"><div><b>${sd.n}</b><small>interventions</small></div><div><b>${sd.ok}</b><small>réussies</small></div><div><b>${mast}/${FAULTS.length}</b><small>pannes maîtrisées</small></div></div>
 <button class="dxh-go sm-go" data-f=""><span class="dxh-ring">${ic('wrench')}</span><span><b>Intervention surprise</b><small>Une panne au hasard, tous types confondus</small></span></button>
 <h3 class="cab-h">Choisis un type de panne</h3><div class="dxh-fams sm-fams">${FAM_ORDER.map(f => {
   const ks = FAULTS.filter(x => x.fam === f),
     done = ks.filter(x => (sd.best[x.k] || 0) >= 2).length;
   return `<button data-f="${esc(f)}"><span class="sm-fi">${ic(ICF[f])}</span><b>${esc(f)}</b><small>${done}/${ks.length}</small><i style="--p:${Math.round((done / ks.length) * 100)}"></i></button>`;
 }).join('')}</div>
 <details class="sm-list"><summary>Les ${FAULTS.length} pannes à maîtriser</summary><ul>${FAULTS.map(f => `<li>${starsH(sd.best[f.k] || 0)}<span>${esc(f.name)}</span></li>`).join('')}</ul></details>
 <div class="sm-rules">${ic('helmet')}<p><b>Règles du jeu.</b> Chaque action compte. Mesures hors tension et démontage : consignation obligatoire. Réarmer en boucle un court-circuit, oublier de consigner ou choisir un remède dangereux coûte des points de sécurité.</p></div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-f]').forEach(
    b => (b.onclick = () => go(() => simRun(newSim({ fam: b.dataset.f || null }), () => simHome(back))))
  );
}
const short = n =>
  n
    .replace(/^Prises /, 'Pr. ')
    .replace(/^Éclairage /, 'Écl. ')
    .replace(/ \(.*\)$/, '')
    .replace(' plan de travail', '')
    .split(/[,:]/)[0];
/**
 * Tout ce que l'on peut faire dans un logement : manipuler (doA), agir et inspecter (doX), mesurer (doM).
 * h.after(messages) : après chaque action · h.val(id) : appareil ou circuit choisi · h.close() : referme le panneau.
 */
function simActs(st, h) {
  const H = st.H,
    F = st.F,
    t = st.t,
    act = f => {
      f();
      h.after(simEval(st));
    };
  const doA = a =>
    act(() => {
      const [k, v] = a.split(':');
      if (k === 'agcp1') {
        if (st.agcp && !st.linkyCut) {
          st.agcp = 0;
          logS(st, "Tu ouvres l'AGCP : tout est coupé.", 'act');
        } else {
          st.agcp = 1;
          st.linkyCut = 0;
          logS(
            st,
            "Tu abaisses puis relèves l'AGCP." +
              (fk(st, 'reseau') ? ' Rien ne revient : le compteur reste éteint.' : ''),
            'act'
          );
        }
      }
      if (k === 'cjA' || k === 'cjI' || k === 'cj0') {
        st.ceMode = k.slice(2);
        logS(
          st,
          `Contacteur jour/nuit en position ${{ A: 'Auto', I: 'I (marche forcée)', 0: '0 (arrêt)' }[st.ceMode]}.`,
          'act'
        );
      }
      if (k === 'idr') {
        if (st.ids[v]) {
          st.ids[v] = 0;
          logS(st, `Tu ouvres ${v}.`, 'act');
        } else {
          st.ids[v] = 1;
          logS(st, `Tu réarmes ${v}.`, 'act');
        }
      }
      if (k === 'idt') {
        if (!st.ids[v]) logS(st, `${v} est déjà ouvert : réarme-le avant de tester.`);
        else if (fk(st, 'id_hs') && t.i === v) {
          st.tested[v] = 1;
          logS(st, `Tu appuies sur Test : ${v} ne déclenche PAS. Il ne protège plus.`, 'trip');
        } else {
          st.ids[v] = 0;
          logS(st, `Tu appuies sur Test : ${v} déclenche normalement.`);
        }
      }
      if (k === 'idall') {
        H.C.filter(c => c.idr === v).forEach(c => {
          if (!st.cons[c.id]) st.brk[c.id] = 0;
        });
        logS(st, `Tu abaisses tous les disjoncteurs sous ${v}.`, 'act');
      }
      if (k === 'brk') {
        if (st.brk[v]) {
          st.brk[v] = 0;
          logS(st, `Tu ouvres ${v}.`, 'act');
        } else {
          st.rearm[v] = (st.rearm[v] || 0) + 1;
          if (st.lastInstant[v] && st.rearm[v] >= 3 && !st.safety.some(s => s.includes('boucle'))) {
            st.safety.push(`Réarmement en boucle de ${v} sur un déclenchement instantané`);
            logS(
              st,
              `Attention : tu réarmes ${v} pour la ${st.rearm[v]}e fois alors qu'il déclenche instantanément. On ne réarme pas en boucle un court-circuit !`,
              'warn'
            );
          }
          st.brk[v] = 1;
          logS(st, `Tu réarmes ${v}.`, 'act');
        }
      }
      if (k === 'con') {
        st.brk[v] = 0;
        st.cons[v] = 1;
        logS(
          st,
          `Consignation de ${v} : disjoncteur ouvert, cadenas et pancarte, identification, VAT testé avant/après → absence de tension confirmée.`,
          'act'
        );
      }
      if (k === 'dec') {
        st.cons[v] = 0;
        logS(
          st,
          `Déconsignation de ${v} (cadenas retiré). Le disjoncteur reste ouvert : réarme-le pour remettre en service.`,
          'act'
        );
      }
      if (k === 'consall') {
        if (st.consAll) {
          st.consAll = 0;
          logS(st, 'Tableau déconsigné.', 'act');
        } else {
          st.agcp = 0;
          st.consAll = 1;
          logS(
            st,
            "Consignation de tout le tableau : AGCP ouvert et condamné, VAT sur l'arrivée et les rangées → absence de tension.",
            'act'
          );
        }
      }
      h.close();
    });
  const doX = x =>
    act(() => {
      const [k, v, w] = x.split(':');
      if (k === 'plug') {
        st.apps[v].plug ^= 1;
        if (!st.apps[v].plug) st.apps[v].moved = null;
        logS(st, `${H.apps[v].n} ${st.apps[v].plug ? 'rebranché' : 'débranché'}.`, 'act');
      }
      if (k === 'on') {
        st.apps[v].on ^= 1;
        logS(st, `${H.apps[v].n} ${st.apps[v].on ? 'mis en marche' : 'arrêté'}.`, 'act');
      }
      if (k === 'mv') {
        const A = st.apps[v];
        if (A.moved) {
          A.moved = null;
          logS(st, `${H.apps[v].n} remis sur sa prise d'origine.`, 'act');
        } else {
          const a = H.apps[v];
          const other =
            H.C.find(c => c.k === 'pr' && c.id !== a.c && circ(H, c.id).idr !== circ(H, a.c).idr) ||
            H.C.find(c => c.k === 'pr' && c.id !== a.c);
          A.moved = { c: other.id, p: 0 };
          A.plug = 1;
          logS(
            st,
            `Tu branches ${a.n.toLowerCase()} sur ${other.pts[0].n} (circuit ${other.id}, sous ${other.idr}).`,
            'act'
          );
        }
      }
      if (k === 'iso') {
        const a = H.apps[v];
        const bad = (fk(st, 'fuite_app') || fk(st, 'pique')) && t.a === v;
        logS(
          st,
          `Isolement de ${a.n.toLowerCase()} débranché (L+N réunis / carcasse, 500 V) : ${bad ? "0,15 MΩ → défaut d'isolement !" : '> 200 MΩ, appareil sain.'}`,
          'mes'
        );
      }
      if (k === 'clock') {
        st.fourClock = 1;
        logS(
          st,
          "Tu règles l'horloge du four : l'affichage ne clignote plus." +
            (fk(st, 'four') ? ' Le four se remet à chauffer.' : ''),
          'act'
        );
      }
      if (k === 'sa') {
        st.lamps[v] = st.lamps[v] ? 0 : 1;
        logS(st, `Interrupteur actionné.`, 'act');
      }
      if (k === 'vv0' || k === 'vv1') {
        const s = [...st.lamps[v]];
        s[+k[2]] ^= 1;
        st.lamps[v] = s;
        logS(
          st,
          `Va-et-vient ${k === 'vv0' ? 'A' : 'B'} basculé (positions ${s[0] + 1}/${s[1] + 1}).`,
          'act'
        );
      }
      if (k.startsWith('bp')) {
        const b = +k[2],
          l = H.lamps.find(l => l.key === v),
          c = circ(H, l.c);
        const coil =
          lPresent(st, c, l.p) &&
          nPresent(st, c, l.p) &&
          !(fk(st, 'tlbp') && t.c === l.c && t.p === l.p && t.b === b);
        const dead = fk(st, 'tlbob') && t.c === l.c && t.p === l.p;
        if (coil && !dead) {
          st.tl[v] ^= 1;
          logS(st, `Appui sur le poussoir ${b + 1} : « clac » au tableau.`, 'act');
        } else logS(st, `Appui sur le poussoir ${b + 1} : aucun bruit au tableau.`, 'act');
      }
      if (k === 'nl') {
        const l = H.lamps.find(l => l.key === v);
        if (fk(st, 'lampe') && t.c === l.c && t.p === l.p) st.newLamp = 1;
        logS(st, `Tu poses une lampe neuve sur « ${l.n} ».`, 'act');
      }
      if (k === 'hc') {
        st.night ^= 1;
        logS(
          st,
          st.night ? 'Tu attends le passage en heures creuses (22 h 30).' : 'Retour en heures pleines.',
          'act'
        );
      }
      if (k === 'look') {
        const bits = [];
        if (fk(st, 'linky') || st.linkyCut)
          bits.push(
            st.linkyCut ? 'Le compteur affiche « dépassement de puissance ».' : 'Le compteur fonctionne.'
          );
        if (fk(st, 'reseau'))
          bits.push('Le compteur est totalement éteint ; par la fenêtre, la rue est dans le noir.');
        if (fk(st, 'borne')) bits.push(`${circ(H, t.c).pts[t.p].n} est tiède et sent le brûlé.`);
        if (fk(st, 'plaque')) bits.push('Légère odeur de brûlé près du plan de cuisson.');
        if (fk(st, 'four')) bits.push("L'afficheur du four clignote « 0:00 ».");
        if (fk(st, 'tlcont')) bits.push('Un module du tableau est anormalement chaud.');
        if (fk(st, 'cefuite')) bits.push('Traces de calcaire au pied du chauffe-eau.');
        if (fk(st, 'fuite_ext')) bits.push('Le hublot de terrasse ruisselle sous la pluie.');
        if (!bits.length) bits.push("Rien d'anormal à l'œil ni à l'odeur.");
        logS(st, bits.join(' '), 'obs');
      }
      if (k === 'insp' || k === 'inspb') {
        if (!needCons(st, v, 'Démontage')) return;
        const P = w == null ? -1 : +w,
          same = st.t.c === v;
        let hit = false;
        if (k === 'inspb') hit = same && ['cc_cable', 'npe', 'fuite_ext'].includes(F.k);
        else if (same) {
          if (['open_N', 'open_L'].includes(F.k)) hit = P === st.t.p || P === st.t.p - 1;
          else if (['borne', 'pique', 'inter', 'vvnav', 'lampe'].includes(F.k)) hit = P === st.t.p;
          else if (['plaque', 'cethermo', 'ceres', 'cefuite'].includes(F.k)) hit = true;
        }
        logS(
          st,
          hit
            ? `Inspection : ${F.clue}`
            : "Inspection : connexions serrées, isolants en bon état, rien d'anormal ici.",
          'mes'
        );
      }
      if (k === 'insptab') {
        if (!st.consAll) {
          st.safety.push('Ouverture du tableau sans consignation générale');
          logS(st, 'Stop ! Pour travailler dans le tableau, consigne tout le tableau (AGCP).', 'warn');
          return;
        }
        logS(
          st,
          ['ncross', 'id_amont', 'cehc'].includes(F.k)
            ? `Inspection du tableau : ${F.clue}`
            : 'Inspection du tableau : peignes, serrages et repérages corrects.',
          'mes'
        );
      }
    });
  const doM = m =>
    act(() => {
      const g = h.val;
      if (m === 'v') {
        const [c, p] = g('m1').split(':');
        const C2 = circ(H, c);
        logS(st, `${C2.pts[+p].n} : ${measPoint(st, C2, +p)}`, 'mes');
      }
      if (m === 'ein' || m === 'eout' || m === 'eA1') {
        const l = H.lamps.find(l => l.key === g('m5')),
          c = circ(H, l.c);
        const L = lPresent(st, c, l.p);
        if (m === 'ein')
          logS(
            st,
            `${l.n}, entrée de la commande (phase) : ${L ? '230 V' : '0 V'} par rapport au neutre.`,
            'mes'
          );
        if (m === 'eout')
          logS(
            st,
            `${l.n}, sortie de la commande (retour) : ${L && nPresent(st, c, l.p) && cmdClosed(st, l) ? '230 V' : '0 V'}${l.cmd === 'tl' ? ' (sortie du contact du télérupteur)' : ''}.`,
            'mes'
          );
        if (m === 'eA1') {
          if (l.cmd !== 'tl') logS(st, `${l.n} n'est pas commandé par un télérupteur.`);
          else
            logS(
              st,
              `Bornes A1-A2 du télérupteur pendant l'appui sur le poussoir 1 : ${L && nPresent(st, c, l.p) && !(fk(st, 'tlbp') && t.c === l.c && t.p === l.p && t.b === 0) ? '230 V' : '0 V'}.`,
              'mes'
            );
        }
      }
      if (m === 'ich') {
        const c = g('m2');
        logS(
          st,
          `Pince sur la phase de ${c} : ${f1(powered(st, c) ? circI(st, c) : 0)} A (calibre ${circ(H, c).cal} A).`,
          'mes'
        );
      }
      if (m === 'ifu') {
        const c = g('m2'),
          C2 = circ(H, c);
        let mA = 0;
        if (powered(st, C2)) {
          const save = { ...st.ids };
          H.ids.forEach(i => {
            if (i.id !== C2.idr) st.ids[i.id] = st.ids[i.id];
          });
          const others = H.C.filter(x => x.idr === C2.idr && x.id !== c);
          const keep = others.map(x => [x.id, st.brk[x.id]]);
          others.forEach(x => (st.brk[x.id] = 0));
          mA = leakOf(st, C2.idr);
          keep.forEach(([id, v]) => (st.brk[id] = v));
          Object.assign(st.ids, save);
          if (fk(st, 'ncross') && t.c === c) mA = circI(st, c) * 1000;
        }
        logS(
          st,
          `Pince de fuite (L+N) sur ${c} : ${mA > 999 ? f1(mA / 1000) + ' A (!)' : f1(mA) + ' mA'}.`,
          'mes'
        );
      }
      if (m === 'cjb') {
        const ok = hcSignal(st) && st.agcp && !st.linkyCut;
        logS(
          st,
          `Bobine du contacteur J/N (A1-A2) : ${ok ? '230 V' : '0 V'}${st.night ? '' : ' (on est en heures pleines)'}.`,
          'mes'
        );
      }
      if (m === 'cjs') {
        const c = circ(H, 'C10');
        logS(
          st,
          `Bornes du chauffe-eau : ${ceClosed(st) && lPresent(st, c, 0) && nPresent(st, c, 0) ? '230 V' : '0 V'} (contacteur ${ceClosed(st) ? 'fermé' : 'ouvert'}).`,
          'mes'
        );
      }
      if (m === 'ctrl') {
        const i = g('m4');
        if (!st.ids[i] || !st.agcp) logS(st, `${i} est ouvert : réarme-le pour l'essai.`);
        else if (fk(st, 'id_hs') && t.i === i)
          logS(st, `Contrôleur sur ${i} : aucun déclenchement à 30 mA ni à 150 mA. ID défectueux.`, 'mes');
        else {
          st.ids[i] = 0;
          logS(
            st,
            `Contrôleur sur ${i} : déclenchement à ${ri(17, 26)} mA en ${ri(12, 30)} ms. Conforme.`,
            'mes'
          );
        }
      }
      const hc = ['rln', 'iso', 'cpe', 'cnav', 'rbob', 'rce'];
      if (hc.includes(m)) {
        const c = g('m3');
        if (!needCons(st, c, 'Mesure hors tension')) return;
        const C2 = circ(H, c);
        if (m === 'rln') {
          const plugged = Object.values(H.apps).filter(a => a.c === c && st.apps[a.key].plug && !a.fixed);
          logS(
            st,
            `Résistance phase-neutre de ${c} : ${fk(st, 'cc_cable') && t.c === c ? '0,2 Ω → COURT-CIRCUIT sur le câble !' : plugged.length ? 'valeur faible : des appareils sont encore branchés, débranche-les.' : 'OL (infinie) : pas de court-circuit.'}`,
            'mes'
          );
        }
        if (m === 'iso') {
          const el = Object.values(H.apps).filter(a => a.c === c && st.apps[a.key].plug && a.el && !a.fixed);
          if (el.length) {
            st.safety.push(`Isolement de ${c} avec des appareils électroniques branchés`);
            logS(
              st,
              `Attention : ${el.map(a => a.n.toLowerCase()).join(', ')} encore branché(s) : les 500 V peuvent les abîmer et fausser la mesure !`,
              'warn'
            );
          }
          let r = '> 500 MΩ';
          if (fk(st, 'fuite_ext') && t.c === c) r = "0,08 MΩ (L+N / PE) → défaut d'isolement";
          if (fk(st, 'npe') && t.c === c) r = 'L / PE > 500 MΩ ; N / PE ≈ 0 MΩ → le neutre touche la terre';
          if (fk(st, 'cc_cable') && t.c === c) r = 'L / N ≈ 0 MΩ → court-circuit entre phase et neutre';
          if (fk(st, 'cefuite') && c === 'C10')
            r = "0,12 MΩ (résistance du chauffe-eau incluse) → défaut d'isolement";
          if (fk(st, 'plaque') && c === 'C9') r = '> 500 MΩ';
          logS(st, `Isolement de ${c} sous 500 V : ${r}.`, 'mes');
        }
        if (m === 'cpe') {
          const bad = fk(st, 'pique') && t.c === c;
          logS(
            st,
            `Continuité du PE de ${c} : ${bad ? `OL à partir de ${C2.pts[t.p].n} → conducteur de protection coupé !` : "0,4 Ω jusqu'au dernier point : continuité correcte."}`,
            'mes'
          );
        }
        if (m === 'cnav') {
          const ls = H.lamps.filter(l => l.c === c && l.cmd !== 'sa');
          if (!ls.length) logS(st, `Pas de va-et-vient ni de poussoir sur ${c}.`);
          else
            ls.forEach(l => {
              if (l.cmd === 'vv')
                logS(
                  st,
                  `${l.n} : navette 1 ${fk(st, 'vvnav') && t.c === l.c && t.p === l.p ? 'OL (coupée !)' : '0,3 Ω'} · navette 2 0,3 Ω.`,
                  'mes'
                );
              else
                logS(
                  st,
                  `${l.n} : poussoirs appuyés → ${[0, 1, 2].map(b => `P${b + 1} ${fk(st, 'tlbp') && t.c === l.c && t.p === l.p && t.b === b ? 'OL' : '0,2 Ω'}`).join(' · ')}.`,
                  'mes'
                );
            });
        }
        if (m === 'rbob') {
          const l = H.lamps.find(l => l.c === c && l.cmd === 'tl');
          if (!l) logS(st, `Pas de télérupteur sur ${c}.`);
          else
            logS(
              st,
              `Résistance de la bobine du télérupteur : ${fk(st, 'tlbob') && t.c === c ? 'OL → bobine coupée !' : '≈ 1,1 kΩ, bobine saine.'}`,
              'mes'
            );
        }
        if (m === 'rce') {
          if (c !== 'C10') logS(st, 'Choisis le circuit du chauffe-eau (C10).');
          else
            logS(
              st,
              `Chauffe-eau : résistance ${fk(st, 'ceres') ? 'OL → élément chauffant coupé !' : '≈ 22 Ω'} · thermostat de sécurité ${fk(st, 'cethermo') ? 'OL → déclenché !' : 'fermé (0 Ω)'}.`,
              'mes'
            );
        }
      }
    });
  return { doA, doX, doM, act };
}
function simRun(st, back) {
  carnetAtelier('depannage');
  {
    const tb = [
      ...st.H.ids.filter(i => !st.ids[i.id]).map(i => `${i.id} (toute la rangée)`),
      ...st.H.C.filter(c => !st.brk[c.id]).map(c => `${c.id} « ${c.n} »`)
    ];
    st.log.push({
      t: 'obs',
      m: `À ton arrivée : ${st.linkyCut ? 'tout est coupé, ' : ''}${tb.length ? 'déclenché(s) au tableau : ' + tb.join(', ') + '.' : 'aucun appareil de protection déclenché au tableau.'}`
    });
  }
  const H = st.H,
    F = st.F,
    t = st.t;
  const sel = { tab: 'act' };
  let prevDev = null,
    seenLog = st.log.length - 1;
  const rnd = () => {
    const cur = {},
      newN = st.log.length - seenLog;
    seenLog = st.log.length;
    const devB = (lab, on, sub, act, cls = '') => {
      cur[act] = on ? 1 : 0;
      const chg = prevDev && act in prevDev && prevDev[act] !== cur[act];
      return `<button class="tb ${on ? 'on' : 'off'} ${cls}${chg ? ' chg' : ''}" data-dev="${act}"><b>${esc(lab)}</b><small>${esc(sub)}</small><i>${on ? 'I' : 'O'}</i></button>`;
    };
    const rows = H.ids
      .map(
        i =>
          `<div class="trow"><div class="tid">${devB(i.id, st.ids[i.id], `30 mA ${i.cal} A type ${i.ty}`, 'id:' + i.id, 'idb')}</div><div class="tbrk">${H.C.filter(
            c => c.idr === i.id
          )
            .map(c =>
              devB(
                c.id,
                st.brk[c.id] && !st.cons[c.id],
                `${c.cal} A · ${short(c.n)}${st.cons[c.id] ? ' · consigné' : ''}`,
                'c:' + c.id,
                st.cons[c.id] ? 'lock' : ''
              )
            )
            .join('')}</div></div>`
      )
      .join('');
    const linky = fk(st, 'reseau')
      ? 'Écran éteint'
      : st.linkyCut
        ? 'COUPURE · Dépassement de puissance'
        : `${st.night ? 'Heures creuses' : 'Heures pleines'} · ${f1(H.C.reduce((s, c) => s + circI(st, c.id) * 230, 0) / 1000)} kVA`;
    const saf = [...new Set(st.safety)].length,
      fresh = st.log.slice(0, Math.max(1, Math.min(3, newN)));
    app.innerHTML = `<div class="wrap player sm" style="--c:#b71c1c;max-width:820px">
  <div class="sm-top"><button class="dx-x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="dx-av">🏠</div><div class="dx-who"><b>Chez ${esc(H.client)}</b><small>${esc(H.lab)} · ${st.night ? '🌙 22 h 45' : '☀️ 10 h'}${st.rain ? ' · 🌧️ pluie' : ''}</small></div><div class="sm-chips"><span>${st.n} action${st.n > 1 ? 's' : ''}</span><span class="${saf ? 'bad' : 'good'}">${saf ? `⚠ ${saf} faute${saf > 1 ? 's' : ''}` : '🦺 sécurité OK'}</span></div></div>
  <div class="sm-call"><div class="dx-msg c first">« ${esc(F.call(H, t))} »</div><small>Abonnement ${H.kva} kVA · AGCP ${H.agcp} A. Touche un appareil du tableau pour le manipuler.</small></div>
  <h3 class="sm-h">${ic('bolt')} Le tableau</h3>
  <div class="tableau"><div class="trow trh"><div class="linky"><b>Compteur</b><small>${esc(linky)}</small></div>${devB('AGCP', st.agcp, `500 mA S · ${H.agcp} A`, 'agcp')}${H.C.find(c => c.id === 'C10') ? `<button class="tb cj" data-dev="cj"><b>Contacteur J/N</b><small>position ${{ A: 'Auto', I: 'Marche forcée', 0: 'Arrêt' }[st.ceMode]}</small><i>${st.ceMode}</i></button>` : ''}</div>${rows}</div>
  <div id="sheet"></div>
  <div class="sm-tabs" role="tablist">${[
    ['act', 'Agir', 'hand'],
    ['mes', 'Mesurer', 'meter'],
    ['ask', 'Questionner', 'phone'],
    ['log', `Journal · ${st.log.length}`, 'book']
  ]
    .map(
      ([k, n, i]) =>
        `<button role="tab" data-tb="${k}" aria-selected="${sel.tab === k}">${IC[i] ? ic(i) : ''}<span>${n}</span></button>`
    )
    .join('')}</div>
  <div id="pane" class="note sm-pane"></div>
  <div class="sm-dock"><div class="sm-feed">${fresh.map((l, k) => `<div class="lg ${l.t}${newN > 0 && k < newN ? ' new' : ''}">${esc(l.m)}</div>`).join('')}</div><div class="sm-dacts"><button class="sm-jr" id="jr">${ic('book')} Journal</button><button class="dx-found" id="diag">${ic('exam')} Mon diagnostic</button></div></div></div>`;
    prevDev = cur;
    $('#jr').onclick = () => {
      sel.tab = 'log';
      rnd();
      $('#pane').scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    $('#sheet').onclick = e => e.target.id === 'sheet' && ($('#sheet').innerHTML = '');
    $('#quit').onclick = () => go(back);
    $('#diag').onclick = () => diag();
    $$('[data-tb]').forEach(
      b =>
        (b.onclick = () => {
          sel.tab = b.dataset.tb;
          rnd();
        })
    );
    $$('[data-dev]').forEach(b => (b.onclick = () => devSheet(b.dataset.dev)));
    pane();
  };
  const lg = l => `<div class="lg ${l.t}">${esc(l.m)}</div>`;
  const { doA, doX, doM } = simActs(st, {
    after: () => rnd(),
    val: id => $('#' + id).value,
    close: () => ($('#sheet').innerHTML = '')
  });
  const devSheet = d => {
    const box = $('#sheet');
    let html = '';
    if (d === 'agcp')
      html = `<b>AGCP</b><div class="acts" style="justify-content:flex-start"><button class="btn" data-a="agcp1">${st.agcp && !st.linkyCut ? 'Ouvrir (abaisser)' : 'Réarmer (abaisser puis relever)'}</button></div>`;
    else if (d === 'cj')
      html = `<b>Contacteur jour/nuit</b><div class="acts" style="justify-content:flex-start"><button class="btn" data-a="cjA">Auto</button><button class="btn" data-a="cjI">I · Marche forcée</button><button class="btn" data-a="cj0">0 · Arrêt</button></div>`;
    else if (d.startsWith('id:')) {
      const i = d.slice(3);
      html = `<b>Interrupteur différentiel ${i}</b><div class="acts" style="justify-content:flex-start"><button class="btn" data-a="idr:${i}">${st.ids[i] ? 'Ouvrir' : 'Réarmer'}</button><button class="btn" data-a="idt:${i}">Appuyer sur Test</button><button class="btn" data-a="idall:${i}">Abaisser tous ses disjoncteurs</button></div>`;
    } else {
      const c = d.slice(2),
        C2 = circ(H, c);
      html = `<b>${esc(cLab(H, c))}</b><div class="acts" style="justify-content:flex-start">${st.cons[c] ? `<button class="btn" data-a="dec:${c}">Déconsigner</button>` : `<button class="btn" data-a="brk:${c}">${st.brk[c] ? 'Ouvrir' : 'Réarmer'}</button><button class="btn" data-a="con:${c}">${ic('helmet')} Consigner</button>`}</div><p style="margin:4px 0 0;font-size:14px;color:var(--ink2)">${C2.pts.map(p => esc(p.n)).join(' · ')}</p>`;
    }
    html += `<div class="acts" style="justify-content:flex-start;margin-top:6px"><button class="btn ghost" data-a="consall">${st.consAll ? 'Déconsigner tout le tableau' : 'Consigner tout le tableau'}</button><button class="btn ghost" id="cls">Fermer</button></div>`;
    box.innerHTML = `<div class="note sheet">${html}</div>`;
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    $('#cls', box).onclick = () => (box.innerHTML = '');
    $$('[data-a]', box).forEach(b => (b.onclick = () => doA(b.dataset.a)));
  };
  const pane = () => {
    const p = $('#pane');
    if (sel.tab === 'log') {
      p.innerHTML = `<div class="logbox">${st.log.map(lg).join('') || 'Journal vide.'}</div>`;
      return;
    }
    if (sel.tab === 'ask') {
      const Q = [
        ['quand', 'Depuis quand / à quel moment ça arrive ?'],
        ['quoi', 'Que faisiez-vous à ce moment-là ?'],
        ['travaux', 'Y a-t-il eu des travaux ou des changements récents ?'],
        ['meteo', 'Quel temps faisait-il ?'],
        ['voisins', 'Les voisins ont-ils du courant ?']
      ];
      p.innerHTML = `<div class="opts">${Q.map(([k, q]) => `<button class="opt" data-q="${k}">${esc(q)}</button>`).join('')}</div>`;
      $$('[data-q]', p).forEach(
        b =>
          (b.onclick = () => {
            const k = b.dataset.q;
            let r = F.ask && F.ask[k];
            if (typeof r === 'function') r = r(H, t);
            if (!r)
              r = k === 'voisins' ? 'Oui, je crois que les voisins ont du courant.' : 'Je ne sais pas trop.';
            logS(st, `« ${r} »`, 'ask');
            rnd();
          })
      );
      return;
    }
    if (sel.tab === 'act') {
      const groups = H.C.map(c => {
        const apps = Object.values(H.apps).filter(a => a.c === c.id),
          lamps = H.lamps.filter(l => l.c === c.id);
        if (!apps.length && !lamps.length) return '';
        return `<details class="grp"><summary><b>${c.id}</b> ${esc(c.n)} ${powered(st, c) ? '' : '<span class="tag" style="background:var(--kobg)">coupé</span>'}</summary>
    ${apps
      .map(a => {
        const A = st.apps[a.key],
          on = appHeats(st, a);
        return `<div class="itm"><span><b>${esc(a.n)}</b><small>${A.plug ? (A.moved ? 'branché ailleurs' : 'branché') : 'débranché'} · ${A.on ? 'en marche' : 'arrêté'}${on ? ' · fonctionne' : A.on && A.plug ? ' · ne fonctionne pas' : ''}</small></span><span class="mini">${a.fixed ? '' : `<button data-x="plug:${a.key}">${A.plug ? 'Débrancher' : 'Brancher'}</button>`}<button data-x="on:${a.key}">${A.on ? 'Arrêter' : 'Mettre en marche'}</button>${!a.fixed && A.plug === 0 ? `<button data-x="iso:${a.key}">Isolement de l'appareil</button>` : ''}${!a.fixed ? `<button data-x="mv:${a.key}">${A.moved ? 'Remettre à sa place' : 'Essayer sur une autre prise'}</button>` : ''}${a.key === 'four' ? `<button data-x="clock">Régler l'horloge</button>` : ''}</span></div>`;
      })
      .join('')}
    ${lamps
      .map(l => {
        const s = st.lamps[l.key];
        const lit = lampLit(st, l);
        let ctr = '';
        if (l.cmd === 'sa') ctr = `<button data-x="sa:${l.key}">Interrupteur : ${s ? 'ON' : 'off'}</button>`;
        if (l.cmd === 'vv')
          ctr = `<button data-x="vv0:${l.key}">Va-et-vient A : pos. ${s[0] + 1}</button><button data-x="vv1:${l.key}">Va-et-vient B : pos. ${s[1] + 1}</button>`;
        if (l.cmd === 'tl')
          ctr = [0, 1, 2].map(b => `<button data-x="bp${b}:${l.key}">Poussoir ${b + 1}</button>`).join('');
        return `<div class="itm"><span><b>${esc(l.n)}</b><small>${lit ? 'allumé' : 'éteint'} · commande ${{ sa: 'simple allumage', vv: 'va-et-vient', tl: 'télérupteur' }[l.cmd]}</small></span><span class="mini">${ctr}<button data-x="nl:${l.key}">Essayer une lampe neuve</button></span></div>`;
      })
      .join('')}</details>`;
      }).join('');
      p.innerHTML = `<div class="mini" style="margin-bottom:8px"><button data-x="look">Regarder et sentir (sans démonter)</button><button data-x="hc">${st.night ? 'Revenir en heures pleines' : 'Attendre les heures creuses (22 h 30)'}</button></div>${groups}
   <details class="grp"><summary><b>Démonter / inspecter</b> (consignation exigée)</summary>${H.C.map(c => `<div class="itm"><span><b>${c.id}</b><small>${esc(c.n)}</small></span><span class="mini">${c.pts.map(pt => `<button data-x="insp:${c.id}:${pt.i}">${esc(pt.n)}</button>`).join('')}<button data-x="inspb:${c.id}">Boîtes de dérivation et parcours</button></span></div>`).join('')}<div class="itm"><span><b>Tableau</b><small>raccordements des rangées</small></span><span class="mini"><button data-x="insptab">Ouvrir le tableau</button></span></div></details>`;
      $$('[data-x]', p).forEach(b => (b.onclick = () => doX(b.dataset.x)));
      return;
    }
    if (sel.tab === 'mes') {
      const ptOpts = H.C.flatMap(c =>
        c.pts.map(pt => `<option value="${c.id}:${pt.i}">${c.id} · ${esc(pt.n)}</option>`)
      ).join('');
      const cOpts = H.C.map(c => `<option value="${c.id}">${c.id} · ${esc(c.n)}</option>`).join('');
      const lOpts = H.lamps.map(l => `<option value="${l.key}">${esc(l.n)}</option>`).join('');
      p.innerHTML = `<div class="mform"><b>${ic('meter')} Multimètre sous tension (EPI, CAT III)</b><select id="m1">${ptOpts}</select><button class="btn" data-m="v">Mesurer L-N, L-PE, N-PE</button></div>
   <div class="mform"><b>${ic('bulb')} Éclairage sous tension</b><select id="m5">${lOpts}</select><div class="mini"><button data-m="ein">Entrée de la commande</button><button data-m="eout">Sortie de la commande (retour)</button><button data-m="eA1">Bobine A1-A2 pendant un appui</button></div></div>
   <div class="mform"><b>${ic('meter')} Pince ampèremétrique</b><select id="m2">${cOpts}</select><div class="mini"><button data-m="ich">Courant de charge (un conducteur)</button><button data-m="ifu">Courant de fuite (L + N ensemble)</button></div></div>
   ${H.C.find(c => c.id === 'C10') ? `<div class="mform"><b>${ic('flame')} Chauffe-eau sous tension</b><div class="mini"><button data-m="cjb">Bobine du contacteur J/N</button><button data-m="cjs">Bornes du chauffe-eau</button></div></div>` : ''}
   <div class="mform"><b>${ic('shield')} Contrôleur de différentiel</b><select id="m4">${H.ids.map(i => `<option>${i.id}</option>`).join('')}</select><button class="btn" data-m="ctrl">Essai à 30 mA</button></div>
   <div class="mform hors"><b>${ic('helmet')} Hors tension — consignation obligatoire</b><select id="m3">${cOpts}</select><div class="mini"><button data-m="rln">Résistance phase-neutre (appareils débranchés)</button><button data-m="iso">Isolement du circuit 500 V</button><button data-m="cpe">Continuité du PE jusqu'au dernier point</button><button data-m="cnav">Continuité des navettes / poussoirs</button><button data-m="rbob">Résistance bobine du télérupteur</button><button data-m="rce">Résistance et thermostat du chauffe-eau</button></div></div>`;
      $$('[data-m]', p).forEach(b => (b.onclick = () => doM(b.dataset.m)));
    }
  };
  const diag = () => {
    const fams = shuf(FAULTS.filter(f => f.k !== F.k)).sort((a, b) => (b.fam === F.fam) - (a.fam === F.fam));
    const causes = shuf([F.name, ...fams.slice(0, 3).map(f => f.name)]);
    const right = F.where(H, t);
    const locPool = [
      ...new Set([
        ...H.C.map(c => `Câble / boîtes du circuit ${cLab(H, c.id)}`),
        ...Object.values(H.apps).map(a => `${a.n} (sur ${a.c})`),
        ...H.lamps.map(l => l.n),
        ...H.ids.map(i => `Interrupteur différentiel ${i.id}`),
        'Compteur (puissance souscrite)',
        'Réseau public (en amont du compteur)',
        ...H.C.map(c => `Disjoncteur ${c.id} au tableau`)
      ])
    ].filter(x => x !== right);
    const locs = shuf([right, ...shuf(locPool).slice(0, 3)]);
    const fixes = shuf([
      F.fix,
      ...shuf(FAULTS.filter(f => f.k !== F.k && f.fix !== F.fix))
        .slice(0, 2)
        .map(f => f.fix),
      pick(TRAPS)
    ]);
    const sb = $('#sheet');
    sb.innerHTML = `<div class="card" style="--c:#b71c1c"><div class="kind">${ic('exam')} Mon diagnostic</div>
  <div class="lbl">1. Quelle est la cause ?</div><div class="opts" data-g="c">${causes.map((x, i) => `<button class="opt" data-v="${i}">${esc(x)}</button>`).join('')}</div>
  <div class="lbl">2. Où se trouve le défaut ?</div><div class="opts" data-g="l">${locs.map((x, i) => `<button class="opt" data-v="${i}">${esc(x)}</button>`).join('')}</div>
  <div class="lbl">3. Que fais-tu ?</div><div class="opts" data-g="f">${fixes.map((x, i) => `<button class="opt" data-v="${i}">${esc(x)}</button>`).join('')}</div>
  <div class="acts"><button class="btn ghost" id="cn">Continuer l'enquête</button><button class="btn y" id="vd" disabled>Valider</button></div></div>`;
    const ch = {};
    $$('[data-g]', sb).forEach(g =>
      $$('.opt', g).forEach(
        b =>
          (b.onclick = () => {
            $$('.opt', g).forEach(x => x.classList.remove('sel'));
            b.classList.add('sel');
            ch[g.dataset.g] = +b.dataset.v;
            $('#vd', sb).disabled = Object.keys(ch).length < 3;
          })
      )
    );
    $('#cn', sb).onclick = () => (sb.innerHTML = '');
    $('#vd', sb).onclick = () =>
      finish(
        causes[ch.c] === F.name,
        locs[ch.l] === right,
        fixes[ch.f] === F.fix,
        TRAPS.includes(fixes[ch.f]) ? fixes[ch.f] : null
      );
    sb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const finish = (okC, okL, okF, trap) => {
    let sc = (okC ? 40 : 0) + (okL ? 30 : 0) + (okF ? 30 : 0);
    const saf = [...new Set(st.safety)];
    if (trap) saf.push(`Remède dangereux choisi : « ${trap} »`);
    sc = Math.max(0, sc - saf.length * 10);
    const nAct = st.n,
      ideal = F.expert(H, t).length * 2 + 2;
    const stars = sc >= 90 ? 3 : sc >= 65 ? 2 : sc >= 40 ? 1 : 0;
    const sd = S.sim || (S.sim = { n: 0, ok: 0, best: {} });
    sd.n++;
    if (stars >= 2) sd.ok++;
    sd.best[F.k] = Math.max(sd.best[F.k] || 0, stars);
    bump(stars >= 2, Math.round(20 + sc / 2));
    window.scrollTo(0, 0);
    if (stars >= 2) setTimeout(() => (fxConfetti(app, stars === 3 ? 70 : 40), fxSound('win')), 250);
    else setTimeout(() => fxSound('ko'), 250);
    app.innerHTML = `<div class="wrap player" style="--c:#b71c1c"><div class="card res"><div class="dx-emo">${['😬', '🤔', '✅', '🏆'][stars]}</div><h2>${stars === 3 ? "Dépannage d'expert !" : stars === 2 ? 'Panne trouvée !' : stars === 1 ? 'Presque…' : 'Panne non résolue'}</h2><div class="big">${sc}/100</div><p>${starsH(stars)}</p><p style="font-weight:700">${nAct} actions${nAct <= ideal ? ' : démarche efficace.' : ' : tu peux être plus direct (objectif : ' + ideal + ' environ).'}</p></div>
  <div class="note" style="margin-top:14px"><p style="margin:0 0 6px"><b>La panne :</b> ${esc(F.name)}</p><p style="margin:0 0 6px"><b>Où :</b> ${esc(F.where(H, t))}</p><p style="margin:0"><b>Remède :</b> ${esc(F.fix)}</p>
  <div class="sm-ver">${[
    [okC, 'Cause'],
    [okL, 'Localisation'],
    [okF, 'Remède']
  ]
    .map(([o, n]) => `<span class="${o ? 'ok' : 'ko'}">${o ? '✓' : '✗'} ${n}</span>`)
    .join('')}</div></div>
  ${saf.length ? `<div class="fb ko">Points de sécurité (–10 chacun) :<ul class="chk ex">${saf.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>` : '<div class="fb ok">Aucune faute de sécurité. Bravo.</div>'}
  <h3 class="sec" style="font-size:24px">La démarche experte</h3><ol class="note" style="padding-left:34px">${F.expert(
    H,
    t
  )
    .map(s => `<li style="margin:4px 0">${esc(s)}</li>`)
    .join('')}</ol>
  <p class="note" style="margin-top:10px">Et toujours pour finir : déconsigner, remettre en service, essayer, tester l'ID concerné, remplir la fiche d'intervention et expliquer au client.</p>
  <div class="acts"><button class="btn" id="again">Même panne, autre logement</button><button class="btn" id="back2">Menu</button><button class="btn y" id="next">Panne suivante</button></div></div>`;
    $('#again').onclick = () => go(() => simRun(newSim({ k: F.k }), back));
    $('#back2').onclick = () => go(back);
    $('#next').onclick = () => go(() => simRun(newSim({}), back));
  };
  rnd();
}
