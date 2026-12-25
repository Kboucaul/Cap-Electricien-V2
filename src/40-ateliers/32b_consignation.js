/**
 * Atelier consignation
 *
 * Les étapes de la consignation dans l'ordre, puis la déconsignation.
 */

const CONS_SC = [
  {
    t: 'Remplacer une prise de courant abîmée dans une chambre',
    lab: 'Prises chambres',
    eq: 'prise',
    cal: '20 A',
    org: 'le disjoncteur 20 A du circuit « prises chambres »',
    tri: false,
    malt: false
  },
  {
    t: 'Remplacer le thermostat du chauffe-eau',
    lab: 'Chauffe-eau',
    eq: 'ce',
    cal: '20 A',
    org: 'le disjoncteur 20 A du chauffe-eau (et son contacteur jour/nuit)',
    tri: false,
    malt: false
  },
  {
    t: 'Remplacer un luminaire dans la cuisine',
    lab: 'Éclairage cuisine',
    eq: 'lum',
    cal: '16 A',
    org: 'le disjoncteur 16 A du circuit éclairage',
    tri: false,
    malt: false
  },
  {
    t: 'Changer les contacts du contacteur d’une pompe en atelier',
    lab: 'Q1 Pompe',
    eq: 'moteur',
    cal: 'Q1',
    org: 'le sectionneur porte-fusibles Q1 du départ moteur',
    tri: true,
    malt: false
  },
  {
    t: 'Remplacer une réglette LED dans un atelier alimenté en triphasé + neutre',
    lab: 'Éclairage atelier',
    eq: 'reglette',
    cal: '16 A',
    org: 'le disjoncteur tétrapolaire du circuit éclairage',
    tri: true,
    malt: false
  },
  {
    t: 'Intervenir sur un départ qui peut être réalimenté par un groupe électrogène de secours',
    lab: 'Départ secouru',
    eq: 'groupe',
    cal: '25 A',
    org: 'l’inverseur de source et le disjoncteur du départ',
    tri: true,
    malt: true,
    why: 'risque de réalimentation par le groupe'
  },
  {
    t: 'Intervenir sur une batterie de condensateurs de compensation',
    lab: 'Condensateurs',
    eq: 'conde',
    cal: 'Q4',
    org: 'l’interrupteur-sectionneur de la batterie',
    tri: true,
    malt: true,
    why: 'les condensateurs restent chargés : il faut les décharger et les court-circuiter'
  },
  {
    t: 'Raccorder un branchement sur une ligne aérienne BT',
    lab: 'Branchement',
    eq: 'ligne',
    cal: 'F',
    org: 'les fusibles du coffret de branchement',
    tri: false,
    malt: true,
    why: 'une ligne aérienne peut recevoir une tension induite ou être réalimentée'
  },
  {
    t: 'Remplacer le moteur d’un volet roulant',
    lab: 'Volets',
    eq: 'volet',
    cal: '16 A',
    org: 'le disjoncteur 16 A du circuit volets',
    tri: false,
    malt: false
  },
  {
    t: 'Intervenir sur la prise de recharge du véhicule électrique',
    lab: 'Borne VE',
    eq: 'borne',
    cal: '20 A',
    org: 'le disjoncteur 20 A et l’ID dédiés à la borne',
    tri: false,
    malt: false
  }
];
const CONS_BAD = [
  [
    'Vérifier l’absence de tension avec le multimètre',
    'La VAT se fait avec un VAT conforme (NF EN 61243-3), pas un multimètre qui peut être mal réglé.'
  ],
  [
    'Couper simplement l’interrupteur de la pièce',
    'Un interrupteur n’est pas un organe de séparation : il ne coupe souvent que la phase et peut être remis par n’importe qui.'
  ],
  [
    'Prévenir oralement les occupants au lieu de cadenasser',
    'La condamnation doit être matérielle (cadenas personnel) et signalée (pancarte). Une consigne orale ne suffit pas.'
  ],
  [
    'Toucher les conducteurs du dos de la main pour vérifier',
    'Jamais ! Seule la VAT avec un appareil adapté prouve l’absence de tension.'
  ],
  [
    'Retirer l’étiquette du disjoncteur pour ne pas gêner',
    'Au contraire : on signale l’organe condamné avec une pancarte.'
  ]
];
function consSteps(s) {
  return [
    [
      'pre',
      'Pré-identifier l’ouvrage et son organe de séparation sur le schéma ou le plan',
      'Pré-identification : on repère sur les documents l’ouvrage et l’organe à ouvrir.'
    ],
    [
      'sep',
      `Séparer : ouvrir ${s.org}`,
      'Séparation : on ouvre l’organe de séparation sur tous les conducteurs actifs.'
    ],
    [
      'cond',
      'Condamner : cadenas personnel + pancarte « Ne pas manœuvrer, travaux en cours »',
      'Condamnation : l’organe ne peut plus être refermé par quelqu’un d’autre.'
    ],
    [
      'ident',
      'Identifier sur place l’ouvrage sur lequel on va travailler',
      'Identification : on vérifie sur le lieu de travail qu’on est bien sur le bon ouvrage.'
    ],
    [
      'vat1',
      'Tester le VAT sur une source de tension connue',
      'Avant la VAT : on vérifie que l’appareil fonctionne.'
    ],
    [
      'vat2',
      `Vérifier l’absence de tension entre tous les conducteurs actifs ${s.tri ? '(L1, L2, L3, N)' : '(phase et neutre)'} et entre chacun et la terre`,
      'VAT : sur tous les conducteurs, entre eux et par rapport à la terre.'
    ],
    [
      'vat3',
      'Re-tester le VAT sur la source connue',
      'Après la VAT : on revérifie l’appareil, sinon la mesure ne prouve rien.'
    ],
    s.malt
      ? [
          'malt',
          'Poser la mise à la terre et en court-circuit (MALT-CC)',
          `MALT-CC obligatoire ici : ${s.why}.`
        ]
      : [
          'nomalt',
          'Pas de MALT-CC : aucun risque de tension induite ni de réalimentation',
          'En BT, la MALT-CC n’est exigée qu’en cas de risque de tension induite, de réalimentation ou de charges résiduelles.'
        ]
  ];
}
function deconsSteps(s) {
  return [
    [
      'fin',
      'Vérifier que le travail est fini, les outils rangés et tout le personnel éloigné',
      'On ne rend l’ouvrage que lorsque plus personne n’y travaille.'
    ],
    ...(s.malt
      ? [
          [
            'rmalt',
            'Retirer la MALT-CC',
            'La MALT-CC doit être retirée avant toute remise sous tension, sinon c’est un court-circuit franc.'
          ]
        ]
      : []),
    ['rcond', 'Retirer le cadenas et la pancarte', 'On lève la condamnation…'],
    ['ferm', `Refermer ${s.org}`, '…puis on remet sous tension.'],
    [
      'essai',
      'Faire un essai de fonctionnement et prévenir l’utilisateur',
      'On termine par l’essai et l’information du client ou du responsable.'
    ]
  ];
}
// ---------- dessin de la scène ----------
const CONS_POOL = {
  mono: [
    'Éclairage séjour',
    'Prises séjour',
    'Lave-linge',
    'Four',
    'Plaque',
    'Chauffage',
    'VMC',
    'Prises cuisine'
  ],
  tri: [
    'Q2 Compresseur',
    'Prises atelier',
    'Éclairage hall',
    'Q3 Ventilation',
    'Pont roulant',
    'Chauffage atelier'
  ]
};
const CONS_ROOM = ['prise', 'lum', 'volet', 'reglette'];
// l'équipement sur lequel on intervient, dessiné dans la zone de travail (centre cx, cy)
function consEquip(eq, on, cx, cy) {
  const L = on ? '#ffeb3b' : '#eceff1';
  const g = {
    prise: `<rect x="${cx - 46}" y="${cy - 46}" width="92" height="92" rx="14" fill="#fff" stroke="#1d2b4f" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="30" fill="#e8edf0" stroke="#90a4ae" stroke-width="2"/><circle cx="${cx - 12}" cy="${cy}" r="5" fill="#1d2b4f"/><circle cx="${cx + 12}" cy="${cy}" r="5" fill="#1d2b4f"/><rect x="${cx - 3}" y="${cy - 26}" width="6" height="12" fill="#1d2b4f"/><path d="M${cx - 30} ${cy + 22}l14 -6" stroke="#8d6e63" stroke-width="3"/>${on ? `<circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="#2e9d3a" stroke-width="4" opacity=".6"/>` : ''}`,
    ce: `<rect x="${cx - 50}" y="${cy - 80}" width="100" height="160" rx="40" fill="#fafafa" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 50}" y="${cy - 50}" width="100" height="8" fill="#cfd8dc"/><rect x="${cx - 18}" y="${cy + 10}" width="36" height="20" rx="4" fill="#263238"/><rect x="${cx - 14}" y="${cy + 14}" width="28" height="12" rx="2" fill="${on ? '#4fc3f7' : '#455a64'}"/><path d="M${cx - 20} ${cy + 80}v20M${cx + 20} ${cy + 80}v20" stroke="#90a4ae" stroke-width="6"/>`,
    lum: `<path d="M${cx} ${cy - 90}v40" stroke="#1d2b4f" stroke-width="3"/><path d="M${cx - 60} ${cy + 10}Q${cx} ${cy - 70} ${cx + 60} ${cy + 10}Z" fill="#455a64" stroke="#1d2b4f" stroke-width="3"/><circle cx="${cx}" cy="${cy + 18}" r="20" fill="${L}" stroke="#1d2b4f" stroke-width="2.5"/>${on ? `<path d="M${cx - 70} ${cy + 80}L${cx - 30} ${cy + 20}h60L${cx + 70} ${cy + 80}Z" fill="#fff59d" opacity=".5"/>` : ''}`,
    moteur: `<rect x="${cx - 70}" y="${cy - 30}" width="110" height="70" rx="14" fill="#1565c0" stroke="#1d2b4f" stroke-width="3"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${cx - 60 + k * 20} ${cy - 30}v70" stroke="#0d47a1" stroke-width="3"/>`).join('')}<rect x="${cx + 40}" y="${cy - 6}" width="30" height="16" fill="#90a4ae" stroke="#1d2b4f" stroke-width="2"/><rect x="${cx - 40}" y="${cy - 70}" width="50" height="40" rx="5" fill="#eceff1" stroke="#1d2b4f" stroke-width="2.5"/><text x="${cx - 15}" y="${cy - 45}" text-anchor="middle" class="cs-t">KM1</text>${on ? `<g class="cs-spin" style="transform-origin:${cx + 70}px ${cy + 2}px"><path d="M${cx + 70} ${cy - 12}v28M${cx + 56} ${cy + 2}h28" stroke="#2e9d3a" stroke-width="4"/></g>` : ''}`,
    reglette: `<path d="M${cx - 80} ${cy - 70}v20M${cx + 80} ${cy - 70}v20" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 100}" y="${cy - 50}" width="200" height="34" rx="10" fill="#eceff1" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 90}" y="${cy - 40}" width="180" height="14" rx="6" fill="${L}"/>${on ? `<path d="M${cx - 110} ${cy + 70}L${cx - 90} ${cy - 16}h180L${cx + 110} ${cy + 70}Z" fill="#fff59d" opacity=".45"/>` : ''}`,
    groupe: `<rect x="${cx - 80}" y="${cy - 40}" width="160" height="90" rx="10" fill="#ffb300" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 60}" y="${cy - 24}" width="60" height="40" rx="4" fill="#37474f"/>${[0, 1, 2].map(k => `<path d="M${cx + 14 + k * 16} ${cy - 24}v44" stroke="#1d2b4f" stroke-width="3"/>`).join('')}<rect x="${cx - 80}" y="${cy + 50}" width="160" height="10" fill="#455a64"/><text x="${cx}" y="${cy - 52}" text-anchor="middle" class="cs-t">Groupe de secours</text>`,
    conde: `${[0, 1, 2].map(k => `<rect x="${cx - 75 + k * 52}" y="${cy - 50}" width="44" height="100" rx="20" fill="#78909c" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 62 + k * 52}" y="${cy - 62}" width="18" height="14" fill="#cfd8dc" stroke="#1d2b4f" stroke-width="2"/>`).join('')}<text x="${cx}" y="${cy + 74}" text-anchor="middle" class="cs-t">Condensateurs</text>`,
    ligne: `<path d="M${cx - 10} ${cy + 90}V${cy - 90}" stroke="#795548" stroke-width="14"/><path d="M${cx - 70} ${cy - 70}h120" stroke="#5d4037" stroke-width="6"/>${[-60, -25, 10, 45].map(dx => `<circle cx="${cx + dx}" cy="${cy - 74}" r="5" fill="#cfd8dc" stroke="#1d2b4f"/><path d="M${cx + dx} ${cy - 74}C${cx + dx + 40} ${cy - 40} ${cx + dx + 90} ${cy - 40} ${cx + dx + 140} ${cy - 76}" fill="none" stroke="#263238" stroke-width="2"/>`).join('')}<rect x="${cx + 20}" y="${cy + 10}" width="44" height="56" rx="4" fill="#eceff1" stroke="#1d2b4f" stroke-width="2.5"/>`,
    volet: `<rect x="${cx - 80}" y="${cy - 80}" width="160" height="150" rx="6" fill="#b3e5fc" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 80}" y="${cy - 80}" width="160" height="${on ? 40 : 100}" fill="#cfd8dc" stroke="#1d2b4f" stroke-width="2"/>${Array.from({ length: on ? 4 : 10 }, (_, k) => `<path d="M${cx - 80} ${cy - 70 + k * 10}h160" stroke="#90a4ae"/>`).join('')}<rect x="${cx - 90}" y="${cy - 96}" width="180" height="18" rx="4" fill="#90a4ae" stroke="#1d2b4f" stroke-width="2"/>`,
    borne: `<rect x="${cx - 45}" y="${cy - 75}" width="90" height="130" rx="14" fill="#f1f8e9" stroke="#1d2b4f" stroke-width="3"/><rect x="${cx - 30}" y="${cy - 55}" width="60" height="34" rx="4" fill="#263238"/><rect x="${cx - 24}" y="${cy - 49}" width="48" height="22" rx="2" fill="${on ? '#69f0ae' : '#455a64'}"/><circle cx="${cx}" cy="${cy + 20}" r="18" fill="#37474f"/><path d="M${cx + 18} ${cy + 26}C${cx + 70} ${cy + 50} ${cx + 40} ${cy + 100} ${cx - 10} ${cy + 90}" fill="none" stroke="#1d2b4f" stroke-width="5"/>`
  };
  return g[eq] || g.prise;
}
function consSvg(s, V) {
  const B = V.brks,
    W = 820,
    H = 400;
  let p = `<rect width="${W}" height="${H}" fill="var(--cs-wall)"/><rect y="${H - 40}" width="${W}" height="40" fill="var(--cs-floor)"/>`;
  // le tableau
  p += `<g class="cs-panel"><rect x="24" y="26" width="318" height="300" rx="14" fill="#eceff1" stroke="#1d2b4f" stroke-width="3"/><text x="40" y="50" class="cs-h">Tableau électrique</text>`;
  p += `<rect x="40" y="62" width="286" height="76" rx="8" fill="#fff" stroke="#b0bec5"/><rect x="56" y="70" width="70" height="60" rx="5" fill="#cfd8dc" stroke="#1d2b4f" stroke-width="2"/><text x="91" y="88" text-anchor="middle" class="cs-s">AGCP</text><rect x="80" y="94" width="22" height="28" rx="3" fill="#455a64"/><rect x="84" y="${V.sep && V.phase === 0 && s.lab === 'Branchement' ? 108 : 97}" width="14" height="10" rx="2" fill="#2e9d3a"/>`;
  p += `<rect x="140" y="70" width="70" height="60" rx="5" fill="#fff" stroke="#1d2b4f" stroke-width="2"/><text x="175" y="88" text-anchor="middle" class="cs-s">ID 30 mA</text><rect x="152" y="96" width="46" height="24" rx="3" fill="#1565c0"/><rect x="158" y="99" width="34" height="8" rx="2" fill="#fff"/>`;
  p += `<text x="290" y="104" text-anchor="middle" class="cs-s">peigne ↓</text>`;
  p += `<rect x="36" y="200" width="294" height="12" fill="#b0bec5"/>`;
  B.forEach((b, k) => {
    const x = 44 + k * 57,
      down = b.t ? V.sep && !V.closed : false,
      tg = b.t;
    p += `<g class="cs-hit cs-brk${tg && V.lock ? ' locked' : ''}" data-t="brk:${k}" data-l="${esc(b.l)}"><rect x="${x}" y="150" width="48" height="112" rx="6" fill="#fff" stroke="#1d2b4f" stroke-width="2.5"/><text x="${x + 24}" y="168" text-anchor="middle" class="cs-s">${esc(b.cal)}</text><rect x="${x + 12}" y="176" width="24" height="44" rx="4" fill="#263238"/><rect class="cs-lev" x="${x + 15}" y="${down ? 200 : 179}" width="18" height="16" rx="3" fill="${down ? '#d32f2f' : '#2e9d3a'}"/><text x="${x + 24}" y="236" text-anchor="middle" class="cs-s">${down ? 'O' : 'I'}</text>`;
    const words = b.l.split(' ');
    const l1 = words.slice(0, Math.ceil(words.length / 2)).join(' '),
      l2 = words.slice(Math.ceil(words.length / 2)).join(' ');
    p += `<text x="${x + 24}" y="280" text-anchor="middle" class="cs-l">${esc(l1)}</text><text x="${x + 24}" y="292" text-anchor="middle" class="cs-l">${esc(l2)}</text></g>`;
    if (tg && V.lock)
      p += `<g class="cs-hit cs-pop" data-t="lock"><path d="M${x + 14} ${y0(218)}v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#c62828" stroke-width="4"/><rect x="${x + 9}" y="${y0(218)}" width="30" height="24" rx="4" fill="#d32f2f" stroke="#1d2b4f" stroke-width="2"/><circle cx="${x + 24}" cy="${y0(230)}" r="3" fill="#1d2b4f"/></g>`;
    if (tg && V.pan)
      p += `<g class="cs-hit cs-pop" data-t="lock"><path d="M${x + 24} ${y0(242)}v22" stroke="#1d2b4f" stroke-width="2"/><rect x="${x - 22}" y="${y0(262)}" width="92" height="40" rx="4" fill="#fff59d" stroke="#d32f2f" stroke-width="3"/><text x="${x + 24}" y="${y0(278)}" text-anchor="middle" class="cs-pan">NE PAS</text><text x="${x + 24}" y="${y0(292)}" text-anchor="middle" class="cs-pan">MANŒUVRER</text></g>`;
  });
  p += `</g>`;
  function y0(v) {
    return v;
  }
  // le schéma (pré-identification)
  p += `<g class="cs-hit${V.pre ? ' done' : ''}" data-t="plan"><rect x="360" y="34" width="92" height="118" rx="6" fill="#fff" stroke="#1d2b4f" stroke-width="2.5" transform="rotate(-3 406 93)"/><rect x="388" y="28" width="36" height="12" rx="3" fill="#90a4ae"/><path d="M372 66h66M372 82h50M372 98h60M372 114h40" stroke="#90a4ae" stroke-width="3"/><path d="M380 130l10 -10 10 10 10 -10 10 10" fill="none" stroke="#1565c0" stroke-width="2"/><text x="406" y="170" text-anchor="middle" class="cs-s">Schéma</text>${V.pre ? '<text x="446" y="44" class="cs-ok">✓</text>' : ''}</g>`;
  // la source de contrôle du VAT
  p += `<g class="cs-hit" data-t="src"><rect x="362" y="214" width="86" height="76" rx="10" fill="#fff" stroke="#1d2b4f" stroke-width="2.5"/><circle cx="405" cy="246" r="18" fill="#e8edf0" stroke="#90a4ae" stroke-width="2"/><circle cx="398" cy="246" r="3" fill="#1d2b4f"/><circle cx="412" cy="246" r="3" fill="#1d2b4f"/><text x="405" y="280" text-anchor="middle" class="cs-s">230 V connu</text><text x="405" y="306" text-anchor="middle" class="cs-s">Source de contrôle</text></g>`;
  // zone de travail
  const zc = V.phase === 0 && V.vat2 ? '#2e9d3a' : '#e65100';
  p += `<rect x="470" y="26" width="326" height="300" rx="16" fill="${V.vat2 && !V.closed ? 'color-mix(in srgb,#2e9d3a 8%,transparent)' : 'transparent'}" stroke="${zc}" stroke-width="3" stroke-dasharray="10 7"/><text x="486" y="50" class="cs-h" style="fill:${zc}">Zone de travail${V.ident ? ' · identifiée ✓' : ''}${V.vat2 && !V.closed ? ' · hors tension' : ''}</text>`;
  if (CONS_ROOM.includes(s.eq))
    p += `<g class="cs-hit" data-t="switch"><rect x="492" y="150" width="44" height="44" rx="6" fill="#fff" stroke="#1d2b4f" stroke-width="2.5"/><rect x="503" y="158" width="22" height="28" rx="3" fill="#eceff1" stroke="#90a4ae"/><text x="514" y="212" text-anchor="middle" class="cs-s">Interrupteur</text></g>`;
  p += `<g class="cs-hit" data-t="equip">${consEquip(s.eq, V.essai, 650, 182)}<rect x="560" y="70" width="180" height="230" fill="transparent"/></g>`;
  if (V.malt)
    p += `<g class="cs-hit cs-pop" data-t="malt"><path d="M600 300C600 260 640 250 650 220M650 300C650 270 660 250 660 222M700 300C700 260 680 250 670 222" fill="none" stroke="#2e9d57" stroke-width="5"/><path d="M600 300C600 260 640 250 650 220M650 300C650 270 660 250 660 222M700 300C700 260 680 250 670 222" fill="none" stroke="#ffd400" stroke-width="5" stroke-dasharray="6 6"/><rect x="590" y="300" width="120" height="16" rx="4" fill="#455a64"/><text x="650" y="312" text-anchor="middle" class="cs-s" style="fill:#fff">MALT-CC</text><rect x="585" y="215" width="130" height="105" fill="transparent"/></g>`;
  if (V.work)
    p += `<g class="cs-worker"><circle cx="760" cy="250" r="14" fill="#ffcc80" stroke="#1d2b4f" stroke-width="2"/><path d="M746 244a14 14 0 0 1 28 0z" fill="#ffd400" stroke="#1d2b4f" stroke-width="2"/><rect x="748" y="266" width="24" height="40" rx="6" fill="#1565c0" stroke="#1d2b4f" stroke-width="2"/></g>`;
  // lecture du VAT
  if (V.read) {
    const [x, y, txt, ok] = V.read;
    p += `<g class="cs-read"><rect x="${x - 70}" y="${y - 22}" width="140" height="44" rx="10" fill="${ok ? '#e8f5e9' : '#fff3e0'}" stroke="#1d2b4f" stroke-width="2.5"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="cs-vat">${esc(txt)}</text></g>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="cs-svg" role="img" aria-label="Le chantier : tableau, schéma, source de contrôle et zone de travail">${p}</svg>`;
}

// ---------- accueil ----------
function consHome(back = home) {
  carnetAtelier('securite', 'La consignation (avant de travailler hors tension)');
  const st = S.cons || (S.cons = { n: 0, perfect: 0 });
  app.innerHTML = `<div class="wrap" style="--c:#d32f2f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Atelier consignation</h2><p style="margin:6px 0 0;font-weight:700">Tu es sur le chantier. Prends tes outils, agis directement sur le tableau, la source de contrôle et la zone de travail, dans le bon ordre (NF C 18-510). Puis le travail fait, déconsigne. Attention aux pièges !</p>
 <div class="ascstats"><div><b>${st.n}</b><small>consignations</small></div><div><b>${st.perfect}</b><small>sans faute</small></div><div><b>${CONS_SC.length}</b><small>chantiers</small></div></div></header>
 <div class="games" style="margin-top:16px"><button class="game big" id="go"><span class="gi">${ic('lock')}</span><span><b>Un chantier au hasard</b><small>consignation, travaux, déconsignation</small></span></button>
 ${CONS_SC.map((s, k) => `<button class="game" data-k="${k}"><span class="gi">${ic(s.malt ? 'bolt' : 'lock')}</span><span><b>${esc(s.t)}</b><small>${s.tri ? 'triphasé' : 'monophasé'}${s.malt ? ' · cas particulier' : ''}</small></span></button>`).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#go').onclick = () => go(() => consPlay(pick(CONS_SC), () => consHome(back)));
  $$('[data-k]').forEach(
    b => (b.onclick = () => go(() => consPlay(CONS_SC[+b.dataset.k], () => consHome(back))))
  );
}

// ---------- le chantier ----------
const CONS_TOOLS = [
  ['cad', '🔒', 'Cadenas'],
  ['pan', '🪧', 'Pancarte'],
  ['vat', '📟', 'VAT'],
  ['multi', '🟨', 'Multimètre'],
  ['maltk', '⏚', 'Kit MALT-CC']
];
function consPlay(s, back, exam) {
  carnetAtelier('securite', 'La consignation (avant de travailler hors tension)');
  const st = S.cons || (S.cons = { n: 0, perfect: 0 });
  const steps0 = consSteps(s),
    steps1 = deconsSteps(s);
  const pool = shuf(CONS_POOL[s.tri ? 'tri' : 'mono']).slice(0, 4);
  const brks = shuf([
    { l: s.lab, cal: s.cal, t: true },
    ...pool.map(l => ({
      l,
      cal: s.tri ? pick(['Q2', 'Q3', '25 A', '32 A']) : pick(['10 A', '16 A', '20 A', '32 A'])
    }))
  ]);
  const V = {
    brks,
    phase: 0,
    pre: false,
    sep: false,
    lock: false,
    pan: false,
    ident: false,
    vat1: false,
    vat2: false,
    vat3: false,
    malt: false,
    work: false,
    closed: false,
    essai: false,
    read: null
  };
  let tool = null,
    i = 0,
    errs = 0,
    hints = 0,
    miss = 0,
    msg = null,
    log = [],
    busy = false,
    t0 = Date.now();
  const steps = () => (V.phase === 0 ? steps0 : steps1);
  const want = () => steps()[i];
  const T = k => brks.findIndex(b => b.t) === k;
  const say = (m, cls) => (msg = { m, cls });
  const ok = (m, extra) => {
    fxSound('tick');
    say(`✓ ${m}`, 'ok');
    if (extra) extra();
    i++;
    miss = 0;
    if (i >= steps().length) return phaseDone();
    draw();
  };
  const bad = m => {
    errs++;
    miss++;
    fxSound('ko');
    fxBuzz([40, 60, 40]);
    log.push(m);
    say(`✗ ${m}${miss >= 2 ? ` <i>Indice : ${esc(want()[2])}</i>` : ''}`, 'ko');
    draw();
    const sv = $('.cs-stage');
    if (sv) shakeEl(sv);
  };
  const later = id => {
    const k = steps().findIndex(x => x[0] === id);
    return k > i;
  };
  // une action du joueur : un outil (ou rien) sur une cible de la scène
  const act = (tg, tl) => {
    if (busy) return;
    const w = want(),
      id = w[0];
    if (tl === 'multi') {
      tool = null;
      return bad(CONS_BAD[0][1]);
    }
    if (tg === 'switch') return bad(CONS_BAD[1][1]);
    // pendant la consignation, le cadenas et la pancarte font partie du disjoncteur
    if (tg === 'lock' && V.phase === 0) tg = 'brk:' + brks.findIndex(b => b.t);
    if (V.phase === 0) {
      if (tg === 'plan' && tl) return bad('Pas besoin d’outil pour lire le schéma.');
      if (tg === 'plan')
        return id === 'pre'
          ? ok(
              'Pré-identification faite : sur le schéma, ton ouvrage est alimenté par « ' + s.lab + ' ».',
              () => (V.pre = true)
            )
          : bad(V.pre ? 'Le schéma est déjà lu.' : 'Il manque une étape avant : ' + w[2]);
      if (tg && tg.startsWith('brk:')) {
        const k = +tg.slice(4);
        if (tl === 'cad' || tl === 'pan') {
          if (!T(k)) return bad('Ce n’est pas l’organe de ton ouvrage : on condamne celui qu’on a ouvert.');
          if (id !== 'cond')
            return bad(
              V.sep ? 'Ce n’est pas le moment.' : 'On ne condamne qu’un organe déjà ouvert : sépare d’abord.'
            );
          if (tl === 'cad') V.lock = true;
          else V.pan = true;
          tool = null;
          if (V.lock && V.pan)
            return ok(
              'Condamné : cadenas personnel et pancarte « Ne pas manœuvrer ». Personne ne pourra le refermer.'
            );
          fxSound('tick');
          say(
            tl === 'cad'
              ? '🔒 Cadenas posé. Il manque la signalisation.'
              : '🪧 Pancarte posée. Il manque le cadenas.',
            'ok'
          );
          return draw();
        }
        if (tl) return bad('Cet outil ne sert à rien sur le tableau.');
        if (!T(k))
          return bad(
            `Ce disjoncteur alimente « ${brks[k].l} », pas ton ouvrage. ${V.pre ? 'Relis le schéma.' : 'Commence par le schéma : pré-identifie !'}`
          );
        if (V.sep) return bad('Surtout pas ! On ne referme jamais l’organe tant que l’ouvrage est consigné.');
        if (id !== 'sep') return bad('Il manque une étape avant : ' + w[2]);
        return ok(
          'Séparé : « ' + s.lab + ' » est ouvert, sur tous les conducteurs actifs.',
          () => (V.sep = true)
        );
      }
      if (tg === 'src') {
        if (tl !== 'vat')
          return bad(
            tl
              ? 'Avec quel appareil ? Pour vérifier, il faut le VAT.'
              : 'Prends d’abord le VAT dans ta caisse à outils.'
          );
        if (id === 'vat1' || id === 'vat3') {
          V.read = [405, 200, '230 V · VAT OK', true];
          tool = 'vat';
          return ok(
            id === 'vat1'
              ? 'Le VAT fonctionne : il affiche bien 230 V sur la source connue.'
              : 'VAT re-testé : il fonctionne toujours, ta mesure est fiable.',
            () => (V[id] = true)
          );
        }
        return bad(
          later('vat1') ? 'Il manque une étape avant : ' + w[2] : 'Ce n’est pas le moment de tester le VAT.'
        );
      }
      if (tg === 'equip') {
        if (tl === 'cad' || tl === 'pan')
          return bad('Le cadenas et la pancarte se posent sur l’organe de séparation, au tableau.');
        if (tl === 'maltk') {
          if (id === 'malt') return malt(true);
          if (id === 'nomalt') return malt(true);
          return bad(
            V.vat3
              ? 'Ce n’est pas le moment.'
              : 'La MALT-CC se pose seulement après la vérification d’absence de tension.'
          );
        }
        if (tl === 'vat') {
          if (id === 'vat2') {
            busy = true;
            const pairs = s.tri ? ['L1-L2', 'L2-L3', 'L1-L3', 'L-N', 'L-PE'] : ['L-N', 'L-PE', 'N-PE'];
            let k = 0;
            const nx = () => {
              if (!app.contains($('.cs-svg'))) return;
              if (k < pairs.length) {
                V.read = [650, 330, `${pairs[k]} : 0 V`, true];
                k++;
                draw();
                fxSound('tick');
                return setTimeout(nx, 420);
              }
              busy = false;
              V.read = [650, 330, 'Absence de tension ✓', true];
              ok(
                'Absence de tension vérifiée entre tous les conducteurs et par rapport à la terre.',
                () => (V.vat2 = true)
              );
            };
            return nx();
          }
          return bad(
            !V.vat1
              ? 'Avant la VAT : on vérifie d’abord que l’appareil fonctionne, sur une source connue.'
              : !V.sep
                ? 'Sous tension ! Il faut d’abord séparer et condamner.'
                : 'Il manque une étape avant : ' + w[2]
          );
        }
        if (id === 'ident')
          return ok('Ouvrage identifié sur place : c’est bien lui.', () => (V.ident = true));
        if (V.ident) return bad(CONS_BAD[3][1]);
        return bad('Il manque une étape avant : ' + w[2]);
      }
    } else {
      // déconsignation
      if (tg === 'malt')
        return id === 'rmalt'
          ? ok('MALT-CC retirée.', () => (V.malt = false))
          : bad(
              id === 'fin'
                ? 'D’abord, le travail doit être fini et tout le monde éloigné.'
                : 'Ce n’est pas le moment.'
            );
      if (tg === 'lock') {
        if (id === 'rcond')
          return ok('Condamnation levée : cadenas et pancarte retirés.', () => (V.lock = V.pan = false));
        return bad(
          id === 'fin'
            ? 'Pas encore : le travail doit être fini, les outils rangés, le personnel éloigné.'
            : 'Retire d’abord la MALT-CC !'
        );
      }
      if (tg && tg.startsWith('brk:')) {
        const k = +tg.slice(4);
        if (!T(k)) return bad(`Ce disjoncteur alimente « ${brks[k].l} » : on n’y touche pas.`);
        if (V.lock)
          return bad(
            'Il est condamné : on lève la condamnation avant de refermer, et seulement quand tout est prêt.'
          );
        if (V.malt)
          return bad(
            'Court-circuit franc ! La MALT-CC est encore posée : retire-la avant toute remise sous tension.'
          );
        if (id === 'ferm') return ok('Remis sous tension.', () => (V.closed = true));
        return bad('Ce n’est pas le moment.');
      }
      if (tg === 'equip') {
        if (id === 'essai')
          return ok(
            'Essai réussi ! Tu préviens l’utilisateur : l’ouvrage lui est rendu.',
            () => (V.essai = true)
          );
        return bad('Il n’est pas encore sous tension : il manque des étapes avant l’essai.');
      }
      if (tg === 'src' || tg === 'plan') return bad('Ce n’est pas le moment.');
    }
    bad('Ce n’est pas ce qu’il faut faire maintenant.');
  };
  // décision MALT-CC
  const malt = pose => {
    const id = want()[0];
    if (pose === (id === 'malt')) {
      if (pose) V.malt = true;
      ok(
        pose
          ? `MALT-CC posée : ${s.why}.`
          : 'Bonne décision : en BT, pas de MALT-CC sans risque de tension induite, de réalimentation ou de charges résiduelles.'
      );
    } else
      bad(
        pose
          ? 'Pas nécessaire ici : en BT, on ne la pose qu’en cas de risque de tension induite, de réalimentation ou de charges résiduelles.'
          : `Si ! Ici la MALT-CC est obligatoire : ${s.why}.`
      );
  };
  const phaseDone = () => {
    if (V.phase === 0) {
      // l'intermède des travaux
      busy = true;
      V.work = true;
      V.read = null;
      say('🔧 Ouvrage consigné : tu travailles en sécurité…', 'ok');
      draw();
      setTimeout(() => {
        if (!app.contains($('.cs-svg'))) return;
        busy = false;
        V.phase = 1;
        i = 0;
        say('Travail terminé ! Maintenant, déconsigne dans le bon ordre.', 'info');
        draw();
      }, 1800);
      return;
    }
    finish();
  };
  const draw = () => {
    const S2 = steps();
    const isDec = id => ['malt', 'nomalt'].includes(id);
    const dec = V.phase === 0 && isDec(want() && want()[0]) && !busy;
    const listH = (arr, ph) =>
      arr
        .map((x, k) => {
          const done = V.phase > ph || (V.phase === ph && k < i);
          const cur = V.phase === ph && k === i;
          return `<li class="${done ? 'done' : cur ? 'cur' : ''}"><i>${done ? '✓' : k + 1}</i><span>${done ? esc(x[1]) : cur ? 'À toi : quelle est la prochaine action ?' : '…'}</span></li>`;
        })
        .join('');
    app.innerHTML = `<div class="wrap player csw" style="--c:#d32f2f"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${V.phase === 0 ? 'Consignation' : 'Déconsignation'}</b><small>${esc(s.t)}</small></div><span class="cs-err">${errs ? `✗ ${errs}` : '✓ 0'} erreur${errs > 1 ? 's' : ''}</span></div>
  <div class="cs-grid"><div>
   <div class="cs-stage">${consSvg(s, V)}</div>
   <div class="cs-msg ${msg ? msg.cls : ''}">${msg ? msg.m : 'Commence quand tu veux : touche un élément du chantier, ou prends un outil puis touche où l’utiliser.'}</div>
   ${
     dec
       ? `<div class="cs-dec"><b>Avant de commencer le travail : faut-il une mise à la terre et en court-circuit ?</b><div><button class="btn" id="m1">⏚ Poser la MALT-CC</button><button class="btn" id="m0">Pas nécessaire ici</button></div></div>`
       : `<div class="cs-tools" role="toolbar" aria-label="Caisse à outils">${CONS_TOOLS.map(([k, e, n]) => `<button class="cs-tool ${tool === k ? 'on' : ''}" data-tool="${k}" aria-pressed="${tool === k}"><span>${e}</span>${n}</button>`).join('')}${V.phase === 1 ? `<button class="cs-tool act" id="fin"><span>🧰</span>Travail fini : ranger, éloigner</button>` : ''}</div>`
   }
   <p class="cs-hint">${tool ? `En main : <b>${CONS_TOOLS.find(t => t[0] === tool)[2]}</b>. Touche où l’utiliser (ou retouche l’outil pour le reposer).` : 'Main libre : touche un élément pour agir dessus.'}</p>
  </div><aside class="cs-side">
   <div class="cs-list"><h4>Consignation</h4><ol>${listH(steps0, 0)}</ol><h4>Déconsignation</h4><ol>${listH(steps1, 1)}</ol></div>
   <button class="btn ghost" id="hint">💡 Un indice</button>
  </aside></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('.cs-tool[data-tool]').forEach(
      b =>
        (b.onclick = () => {
          tool = tool === b.dataset.tool ? null : b.dataset.tool;
          draw();
        })
    );
    const fb = $('#fin');
    if (fb)
      fb.onclick = () => {
        if (want()[0] === 'fin') {
          V.work = false;
          return ok('Travail fini, outils rangés, personnel éloigné : on peut rendre l’ouvrage.');
        }
        bad('C’est déjà fait.');
      };
    const m1 = $('#m1'),
      m0 = $('#m0');
    if (m1) m1.onclick = () => malt(true);
    if (m0) m0.onclick = () => malt(false);
    $('#hint').onclick = () => {
      hints++;
      say(`💡 ${esc(want()[2])}`, 'info');
      draw();
    };
    $$('.cs-hit').forEach(g =>
      g.addEventListener('click', e => {
        e.stopPropagation();
        const tg = g.dataset.t,
          tl = tool;
        if (tl && tl !== 'vat') tool = null;
        act(tg, tl);
      })
    );
  };
  const finish = () => {
    st.n++;
    const sc = errs + hints;
    if (!sc) st.perfect++;
    prNote('secu', Math.max(0.1, 1 - sc * 0.15));
    paNote(Math.max(0.2, 1 - sc * 0.12));
    bump(!sc, sc ? 8 : 25);
    save();
    if (exam) return exam(Math.max(0, 1 - sc * 0.15), errs, hints);
    const secs = Math.round((Date.now() - t0) / 1000);
    app.innerHTML = `<div class="wrap player" style="--c:#d32f2f"><div class="card res res2 go"><h2>${sc ? 'Ouvrage rendu !' : 'Consignation parfaite !'}</h2><p class="rstars">${starsH(sc === 0 ? 3 : sc <= 2 ? 2 : 1)}</p>
  <div class="rchips"><span>✗ ${errs} erreur${errs > 1 ? 's' : ''}</span><span>💡 ${hints} indice${hints > 1 ? 's' : ''}</span><span>⏱ ${secs < 60 ? secs + ' s' : Math.floor(secs / 60) + ' min ' + String(secs % 60).padStart(2, '0')}</span></div>
  ${log.length ? `<details class="rvall"><summary>Revoir mes erreurs (${log.length})</summary><ul class="chk">${log.map(l => `<li>${esc(l)}</li>`).join('')}</ul></details>` : ''}
  <div class="note" style="text-align:left;margin-top:10px"><b>À retenir : les étapes de la consignation</b><ol class="steps">${steps0.map(x => `<li>${esc(x[1])}</li>`).join('')}</ol><b>Puis la déconsignation</b><ol class="steps">${steps1.map(x => `<li>${esc(x[1])}</li>`).join('')}</ol></div>
  <div class="acts" style="justify-content:center"><button class="btn" id="fin">Retour</button><button class="btn y pa-nx" id="re">Autre chantier</button></div></div></div>`;
    if (!sc) {
      fxConfetti($('.res2'), 60);
      fxSound('win');
    }
    $('#fin').onclick = () => go(back);
    $('#re').onclick = () => go(() => consPlay(pick(CONS_SC.filter(x => x !== s)), back));
  };
  draw();
}
