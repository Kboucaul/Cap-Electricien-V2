/**
 * Atelier consignation
 *
 * Les étapes de la consignation dans l'ordre, puis la déconsignation.
 */

const CONS_SC = [
  {
    t: 'Remplacer une prise de courant abîmée dans une chambre',
    org: 'le disjoncteur 20 A du circuit « prises chambres »',
    tri: false,
    malt: false
  },
  {
    t: 'Remplacer le thermostat du chauffe-eau',
    org: 'le disjoncteur 20 A du chauffe-eau (et son contacteur jour/nuit)',
    tri: false,
    malt: false
  },
  {
    t: 'Remplacer un luminaire dans la cuisine',
    org: 'le disjoncteur 16 A du circuit éclairage',
    tri: false,
    malt: false
  },
  {
    t: 'Changer les contacts du contacteur d’une pompe en atelier',
    org: 'le sectionneur porte-fusibles Q1 du départ moteur',
    tri: true,
    malt: false
  },
  {
    t: 'Remplacer un réglette LED dans un atelier alimenté en triphasé + neutre',
    org: 'le disjoncteur tétrapolaire du circuit éclairage',
    tri: true,
    malt: false
  },
  {
    t: 'Intervenir sur un départ qui peut être réalimenté par un groupe électrogène de secours',
    org: 'l’inverseur de source et le disjoncteur du départ',
    tri: true,
    malt: true,
    why: 'risque de réalimentation par le groupe'
  },
  {
    t: 'Intervenir sur une batterie de condensateurs de compensation',
    org: 'l’interrupteur-sectionneur de la batterie',
    tri: true,
    malt: true,
    why: 'les condensateurs restent chargés : il faut les décharger et les court-circuiter'
  },
  {
    t: 'Raccorder un branchement sur une ligne aérienne BT',
    org: 'les fusibles du coffret de branchement',
    tri: false,
    malt: true,
    why: 'une ligne aérienne peut recevoir une tension induite ou être réalimentée'
  },
  {
    t: 'Remplacer le moteur d’un volet roulant',
    org: 'le disjoncteur 16 A du circuit volets',
    tri: false,
    malt: false
  },
  {
    t: 'Intervenir sur la prise de recharge du véhicule électrique',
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
function consHome(back = home) {
  const st = S.cons || (S.cons = { n: 0, perfect: 0 });
  app.innerHTML = `<div class="wrap" style="--c:#d32f2f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead"><h2>Atelier consignation</h2><p style="margin:6px 0 0;font-weight:700">Une intervention t'est confiée. Touche les actions dans le bon ordre pour consigner (NF C 18-510), puis pour déconsigner. Attention aux pièges et à la MALT-CC : est-elle nécessaire ou pas ?</p>
 <div class="ascstats"><div><b>${st.n}</b><small>consignations</small></div><div><b>${st.perfect}</b><small>sans faute</small></div><div><b>${CONS_SC.length}</b><small>situations</small></div></div></header>
 <div class="games" style="margin-top:16px"><button class="game big" id="go"><span class="gi">${ic('lock')}</span><span><b>Une intervention au hasard</b><small>consignation + déconsignation</small></span></button>
 ${CONS_SC.map((s, k) => `<button class="game" data-k="${k}"><span class="gi">${ic(s.malt ? 'bolt' : 'lock')}</span><span><b>${esc(s.t)}</b><small>${s.tri ? 'triphasé' : 'monophasé'}</small></span></button>`).join('')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $('#go').onclick = () => go(() => consPlay(pick(CONS_SC), () => consHome(back)));
  $$('[data-k]').forEach(
    b => (b.onclick = () => go(() => consPlay(CONS_SC[+b.dataset.k], () => consHome(back))))
  );
}
function consPlay(s, back) {
  const st = S.cons || (S.cons = { n: 0, perfect: 0 });
  const phases = [
    ['Consignation', consSteps(s)],
    ['Déconsignation', deconsSteps(s)]
  ];
  let ph = 0,
    done = [],
    errs = 0,
    log = [];
  const deck = () => {
    const steps = phases[ph][1];
    const bad =
      ph === 0
        ? shuf(CONS_BAD)
            .slice(0, 2)
            .map(([t, w]) => ['x', t, w])
        : [];
    if (ph === 0)
      bad.push(
        s.malt
          ? ['x', 'Pas de MALT-CC : aucun risque de tension induite ni de réalimentation', `Si : ${s.why}.`]
          : [
              'x',
              'Poser la mise à la terre et en court-circuit (MALT-CC)',
              'Pas nécessaire ici : en BT on ne la pose qu’en cas de risque de tension induite, de réalimentation ou de charges résiduelles.'
            ]
      );
    if (ph === 1)
      bad.push([
        'x',
        'Remettre sous tension pour vérifier, puis finir de ranger',
        'Jamais de remise sous tension tant que le personnel n’est pas éloigné et le travail terminé.'
      ]);
    return shuf([...steps, ...bad]);
  };
  let cards = deck(),
    dead = new Set();
  const draw = msg => {
    const steps = phases[ph][1];
    app.innerHTML = `<div class="wrap player" style="--c:#d32f2f"><div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>${phases[ph][0]}</b><small>étape ${done.length + 1} / ${steps.length} · ${errs} erreur${errs > 1 ? 's' : ''}</small></div></div>
  <div class="card"><div class="kind">${ic('lock')} Intervention</div><div class="qt">${esc(s.t)}</div>
  <ol class="steps">${done.map(d => `<li>${esc(d[1])}</li>`).join('')}</ol>
  <div id="fb">${msg || ''}</div>
  <p class="mlab">Que fais-tu maintenant ?</p>
  <div class="opts">${cards.map((c, k) => (done.includes(c) ? '' : `<button class="opt${dead.has(k) ? ' ko' : ''}" data-k="${k}" ${dead.has(k) ? 'disabled' : ''}>${esc(c[1])}</button>`)).join('')}</div></div></div>`;
    $('#quit').onclick = () => go(back);
    $$('[data-k]').forEach(b => (b.onclick = () => tap(+b.dataset.k)));
  };
  const tap = k => {
    const c = cards[k],
      steps = phases[ph][1],
      want = steps[done.length];
    if (c === want) {
      done.push(c);
      if (done.length === steps.length) {
        if (ph === 0) {
          ph = 1;
          done = [];
          cards = deck();
          dead = new Set();
          return draw(
            `<div class="fb ok">Ouvrage consigné : tu peux travailler en sécurité. ${s.malt ? '' : '(Pas de MALT-CC nécessaire.)'} Le travail est fait : maintenant, déconsigne.</div>`
          );
        }
        return finish();
      }
      return draw(`<div class="fb ok">${esc(c[2])}</div>`);
    }
    errs++;
    if (c[0] === 'x') {
      dead.add(k);
      log.push(c[1]);
      return draw(`<div class="fb ko">Non ! ${esc(c[2])}</div>`);
    }
    log.push(c[1]);
    draw(`<div class="fb ko">Pas encore : avant ça, il faut « ${esc(want[1])} ». ${esc(want[2])}</div>`);
  };
  const finish = () => {
    st.n++;
    if (!errs) st.perfect++;
    bump(!errs, errs ? 5 : 20);
    app.innerHTML = `<div class="wrap player" style="--c:#d32f2f"><div class="card res"><h2>${errs ? 'Intervention terminée' : 'Sans faute !'}</h2><div class="big">${errs} erreur${errs > 1 ? 's' : ''}</div><p>${starsH(errs === 0 ? 3 : errs <= 2 ? 2 : 1)}</p>
  <div class="note" style="text-align:left"><b>À retenir :</b><ol class="steps">${consSteps(s)
    .map(x => `<li>${esc(x[1])}</li>`)
    .join('')}</ol></div>
  <div class="acts" style="justify-content:center"><button class="btn" id="fin">Retour</button><button class="btn y" id="re">Autre intervention</button></div></div></div>`;
    $('#fin').onclick = () => go(back);
    $('#re').onclick = () => go(() => consPlay(pick(CONS_SC.filter(x => x !== s)), back));
  };
  draw();
}
