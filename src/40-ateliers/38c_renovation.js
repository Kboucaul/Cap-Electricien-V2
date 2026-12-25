/**
 * Atelier rénovation
 *
 * Détective de l'ancien (rnDetective) : on ouvre, on reconnaît, on décide. Par où passer (rnPassage) : trois tracés sur un mur, un seul est bon.
 * Le tri des priorités (rnTri) : tout ne se fait pas le même jour. État : S.rn = { det: {}, pas: {}, tri: {} } (meilleures notes).
 */
const rnS = () => S.rn || (S.rn = { det: {}, pas: {}, tri: {} });

// ---------- le détective de l'ancien ----------
/** [nom, dessin, verdict 0 on garde · 1 à remplacer · 2 on coupe, à quoi on le reconnaît, pourquoi, niveau]. */
const RN_D = [
  [
    'Des fils gainés de tissu',
    ['tissu', {}],
    1,
    'L’isolant tombe en poussière quand on le touche.',
    'Aucun ruban ne le ressuscite. Tant qu’on n’y touche pas, il tient ; dès qu’on le plie, il est nu. On remplace la ligne.',
    1
  ],
  [
    'Une prise à deux trous',
    ['rnprise2', {}],
    1,
    'Porcelaine ou bakélite, deux trous, pas de broche.',
    'Pas de terre derrière. On ne la remplace pas par une prise à broche sans tirer une terre.',
    1
  ],
  [
    'Une douille en laiton',
    ['rndouille', { lab: 'du métal qu’on touche' }],
    1,
    'Le corps de la douille est en métal.',
    'Si un fil la touche, la main qui change l’ampoule reçoit du 230 volts. Matériel d’un autre temps : on pose une douille isolante, sur DCL.',
    1
  ],
  [
    'Un interrupteur cassé',
    ['rninter', { ko: 1, lab: 'porcelaine fendue' }],
    2,
    'Un morceau manque : on voit l’intérieur.',
    'Des parties sous tension à portée de doigt. On coupe le circuit et on remplace tout de suite.',
    1
  ],
  [
    'Une gaine et des fils souples',
    ['gaine', {}],
    0,
    'Gaine annelée, fils à isolant plastique, bonnes couleurs.',
    'C’est la façon de faire d’aujourd’hui. On contrôle l’isolement, et on garde.',
    1
  ],
  [
    'Une boîte et ses connecteurs',
    ['boite', {}],
    0,
    'Un couvercle, des connecteurs, les fils par couleur.',
    'Boîte accessible, connexions propres : on referme.',
    1
  ],
  [
    'Des fusibles qu’on recharge',
    ['xfus', { e: 'fil', lab: 'un fil, choisi à la main' }],
    1,
    'Un brin de métal tendu entre deux vis.',
    'Ce type de protection n’est plus autorisé : chacun y met le fil qu’il veut. Disjoncteurs calibrés.',
    1
  ],
  [
    'Une moulure en bois',
    ['rnbois', { lab: 'deux rainures, deux fils' }],
    1,
    'Une baguette de bois, deux rainures, des fils au tissu.',
    'Le bois brûle et les fils dedans sont aussi vieux que lui. On la remplace par une moulure en plastique ou une ligne encastrée.',
    1
  ],
  [
    'Des dominos sous la laine',
    ['comble', {}],
    2,
    'Du ruban, du plastique bruni, aucune boîte.',
    'Une connexion qui chauffe sous un isolant, sans que personne le voie. On coupe et on refait dans une boîte accessible.',
    2
  ],
  [
    'Un tube en acier',
    ['rntube', { lab: 'le bord du tube est coupant' }],
    1,
    'Un tube rigide en métal, des fils gainés de tissu.',
    'Le bord du tube entaille les fils, et tout le tube peut se retrouver sous tension. Ligne neuve.',
    2
  ],
  [
    'Une prise de terre mesurée',
    ['terre', {}],
    0,
    'Barrette fermée, 38 Ω à la boucle.',
    'Peu importe son âge : elle se mesure, et elle est bonne.',
    2
  ],
  [
    'La terre sur un tuyau',
    ['rntuyau', { lab: 'le bas est en plastique' }],
    2,
    'Un collier sur le tuyau d’eau, et du plastique plus bas.',
    'Le jour où on a changé un bout de tuyau, la terre a disparu. Un défaut met tous les robinets sous tension.',
    2
  ],
  [
    'Un cordon cloué',
    ['rncordon', { lab: 'des clous dans le câble' }],
    1,
    'Du câble souple d’appareil, cloué sur la plinthe.',
    'Ce câble n’est pas fait pour être posé à demeure, et chaque clou peut l’avoir percé. Moulure et conducteurs adaptés.',
    2
  ],
  [
    'Une prise cassée',
    ['xprise', { ko: 1, lab: 'les bornes sont visibles' }],
    2,
    'La plaque est brisée.',
    'Tout est à portée d’un enfant. On coupe, on remplace, avant même de déballer les outils.',
    2
  ],
  [
    'Un différentiel de 1996',
    ['xddr', { s: '30 mA', t: 'AC', sur: 'il coupe en 31 ms' }],
    0,
    '30 mA, et 31 ms au contrôleur.',
    'Il fait son travail. Il suffit d’un type A en plus, pour la plaque et le lave-linge.',
    2
  ],
  [
    'Deux fils nus au plafond',
    ['xnu', {}],
    2,
    'Le lustre est parti, les fils sont restés.',
    'Personne ne sait s’ils sont sous tension. On coupe, on vérifie, puis un DCL dans une boîte.',
    2
  ],
  [
    'Un fil d’aluminium',
    ['rnalu', { lab: 'une poudre blanche' }],
    1,
    'Gris clair, mou, poudré de blanc.',
    'Il s’écrase sous la vis et s’oxyde : la borne se desserre et chauffe. Bornes prévues pour l’aluminium, ou ligne neuve en cuivre.',
    3
  ],
  [
    'Un vert et jaune sur la phase',
    ['xcoul', { ko: 1, lab: 'il va à l’interrupteur' }],
    2,
    'Le fil vert et jaune arrive sur la borne L.',
    'Le prochain qui le verra le croira à la terre. On ne laisse jamais ça derrière soi, même « juste pour ce soir ».',
    3
  ],
  [
    'Une broche qui ne mène à rien',
    ['tissu', { terre: 0, lab: 'deux fils, une prise à broche' }],
    1,
    'Une prise moderne, deux fils derrière.',
    'Elle promet une protection qui n’existe pas. On tire la terre, ou on retire la broche menteuse.',
    3
  ],
  [
    'Un tuyau relié à la barrette',
    ['barre', { lab: 'l’eau, le gaz, le chauffage' }],
    0,
    'Un collier propre, un fil vert et jaune jusqu’à la barrette principale.',
    'Là, c’est l’inverse : on relie le tuyau à la terre, on ne prend pas la terre sur le tuyau. C’est la liaison équipotentielle.',
    3
  ],
  [
    'Un lustre pendu à ses fils',
    ['lustre', {}],
    2,
    'Plus de crochet : les fils portent tout.',
    'Quand la connexion lâchera, le lustre tombera avec 230 volts au bout. On décroche aujourd’hui.',
    3
  ],
  [
    'Des fils apparents en plinthe',
    ['xfil', {}],
    1,
    'Des conducteurs tenus par des cavaliers.',
    'Un conducteur isolé ne se pose jamais seul : il lui faut un conduit, une moulure ou une plinthe. Un coup d’aspirateur suffit à le blesser.',
    3
  ],
  [
    'Des plaques grises de 1972',
    ['amiante', {}],
    1,
    'Des fibres visibles sur la cassure.',
    'On ne perce pas, on ne coupe pas : repérage amiante d’abord. Intactes, elles peuvent attendre.',
    3
  ]
];
const RN_V = [
  ['On garde', '#1f7a43'],
  ['À remplacer', '#b87400'],
  ['Je coupe tout de suite', '#c2352b']
];
/** Huit découvertes, du même niveau ou d'avant. */
function rnDetective(nv, back) {
  paCarnet();
  const J = {
      n: 'Le détective de l’ancien',
      cl: '',
      c: '#ffcf1a',
      F: { lieu: 'maison', dec: 'jour' },
      quit: back
    },
    N = shuf(RN_D.filter(d => d[5] === nv)),
    L = shuf([
      ...N.slice(0, 6),
      ...shuf(RN_D.filter(d => d[5] < nv || (nv === 1 && !N.slice(0, 6).includes(d) && d[5] === 1))).slice(
        0,
        2
      )
    ]);
  let i = 0,
    ok = 0;
  bacDefsOn();
  J.np = L.length;
  const pas = () => {
    if (i >= L.length) return bilan();
    const [n, art, v, voit, x] = L[i];
    J.ip = i;
    boCadre(J, {
      t: `Tu ouvres, et tu trouves…`,
      ...rfZoom(art, J.F)
    });
    boPa(
      `<h2 class="bo-q">${esc(n)}</h2><p class="bo-cons">${esc(voit)}</p><div class="rf-v">${RN_V.map((q, k) => `<button data-v="${k}" style="--q:${q[1]}">${q[0]}</button>`).join('')}</div><div id="bfb"></div>`
    );
    $$('[data-v]').forEach(
      b =>
        (b.onclick = () => {
          const k = +b.dataset.v,
            juste = k === v;
          if (juste) ok++;
          $$('[data-v]').forEach(z => {
            z.disabled = true;
            z.classList.toggle('ok', +z.dataset.v === v);
            z.classList.toggle('ko', z === b && !juste);
          });
          bump(juste, juste ? 5 : 1);
          fxSound(juste ? 'ok' : 'ko');
          prNote('norme', juste ? 1 : 0, 0.4);
          if (!juste)
            prFaute('norme', {
              p: 'Installation ancienne',
              q: `${n}. ${voit}`,
              toi: RN_V[k][0],
              b: RN_V[v][0],
              x
            });
          $('#bfb').innerHTML =
            `<div class="bo-fb ${juste ? 'ok' : 'ko'}"><b>${juste ? 'C’est ça.' : `${RN_V[v][0]}.`}</b><p>${esc(x)}</p></div><button class="btn y bo-go" id="bgo">${i + 1 < L.length ? 'Ouvrir la suivante' : 'Mon score'}</button>`;
          $('#bgo').onclick = () => (i++, pas());
          $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        })
    );
  };
  const bilan = () =>
    rnFin(
      'det',
      nv,
      ok / L.length,
      `${ok} sur ${L.length}`,
      'Le détective de l’ancien',
      () => rnDetective(nv, back),
      back
    );
  pas();
}
function rnFin(k, nv, n, score, titre, re, back) {
  const s = rnS();
  s[k][nv] = Math.max(s[k][nv] || 0, rd(n, 2));
  save();
  app.innerHTML = `<div class="wrap pa-b"><h2>${n >= 0.9 ? 'Un œil de vieux renard' : n >= 0.7 ? 'Bon œil' : n >= 0.5 ? 'Ça vient' : 'On rouvre les boîtes ensemble'}</h2><p class="pa-b-n"><b>${score}</b></p><p>${titre}</p>${paFautes()}<div class="acts"><button class="btn" id="re">Refaire</button><button class="btn y pa-nx" id="fi">Terminé</button></div></div>`;
  scrollTo(0, 0);
  if (n >= 0.9) fxConfetti($('.pa-b-n'), 50);
  fxSound(n >= 0.6 ? 'win' : 'tick');
  $('#re').onclick = () => go(re);
  $('#fi').onclick = () => go(back);
  paNote(n);
}

// ---------- par où passer ? ----------
/**
 * Un mur, trois tracés, un seul bon. M : le mur (repère de 69b, en mètres), a départ, b arrivée,
 * t: [[points du tracé], pourquoi] — le premier est le bon. mat : la matière du mur, écrite dessus.
 * art et noms : pas de tracé à lire, une image et trois façons de faire.
 */
const RN_COL = ['#d9480f', '#2457c5', '#7a3fb0'];
const RN_P = [
  {
    nv: 1,
    mat: 'cloison en briques',
    q: 'Une prise neuve à droite, la boîte est en haut à gauche. Où creuses-tu ?',
    M: { L: 3.6, H: 2.5 },
    a: ['b', 0.5, 2.3],
    b: ['prise', 2.6, 0.3],
    t: [
      [
        [
          [0.5, 2.3],
          [0.5, 2.44],
          [2.6, 2.44],
          [2.6, 0.3]
        ],
        'Par le haut, en faux plafond ou en moulure, puis une descente bien verticale. Le jour où quelqu’un plante un clou au-dessus de la prise, il saura.'
      ],
      [
        [
          [0.5, 2.3],
          [2.6, 0.3]
        ],
        'Une saignée en diagonale est interdite : elle fragilise la cloison et personne ne devine où passe le câble.'
      ],
      [
        [
          [0.5, 2.3],
          [0.5, 1.2],
          [2.6, 1.2],
          [2.6, 0.3]
        ],
        'Deux mètres à l’horizontale, à mi-hauteur : trop long pour une cloison, et pile à la hauteur où l’on accroche un cadre.'
      ]
    ]
  },
  {
    nv: 1,
    mat: 'cloison en carreaux de plâtre',
    q: 'Il faut passer de l’autre côté de la porte.',
    M: { L: 3.6, H: 2.5, por: [1.3, 0.83, 'd'] },
    a: ['prise', 0.6, 0.3],
    b: ['prise', 2.9, 0.3],
    t: [
      [
        [
          [0.6, 0.3],
          [0.6, 2.44],
          [2.9, 2.44],
          [2.9, 0.3]
        ],
        'On monte, on passe au-dessus dans le plafond ou en moulure, on redescend. Plus long, mais le mur reste entier.'
      ],
      [
        [
          [0.6, 0.3],
          [0.6, 2.16],
          [2.9, 2.16],
          [2.9, 0.3]
        ],
        'Juste au-dessus de la porte, la saignée est interdite : c’est là que le mur travaille.'
      ],
      [
        [
          [0.6, 0.3],
          [2.9, 0.3]
        ],
        'La gaine traverse le passage de la porte. Au sol, il faudrait ouvrir la dalle.'
      ]
    ]
  },
  {
    nv: 1,
    mat: 'cloison en briques',
    q: 'Un interrupteur près de l’angle. Où descends-tu ?',
    M: { L: 2.6, H: 2.5, por: [1.5, 0.83, 'g'] },
    a: ['b', 0.9, 2.42],
    b: ['inter', 1.3, 1.1],
    t: [
      [
        [
          [0.9, 2.42],
          [1.3, 2.42],
          [1.3, 1.1]
        ],
        'Droit au-dessus de l’appareil, à bonne distance de l’angle.'
      ],
      [
        [
          [0.9, 2.42],
          [0.06, 2.42],
          [0.06, 1.1],
          [1.3, 1.1]
        ],
        'Dans l’angle même : il faut au moins 20 cm, sinon les deux murs ne se tiennent plus. Et une longue horizontale en plus.'
      ],
      [
        [
          [0.9, 2.42],
          [1.3, 1.1]
        ],
        'En biais : interdit.'
      ]
    ]
  },
  {
    nv: 1,
    mat: 'plaques de plâtre sur rails',
    art: ['gaine', {}],
    q: 'Cette cloison est creuse. Comment descends-tu ?',
    M: { L: 3.4, H: 2.5 },
    a: ['b', 0.6, 2.42],
    b: ['prise', 2.2, 0.3],
    noms: [
      'Dans le vide, derrière la plaque',
      'Dans une saignée creusée dans la plaque',
      'Sur la plaque, sous l’enduit'
    ],
    t: [
      [
        [
          [0.6, 2.42],
          [2.2, 2.42],
          [2.2, 0.3]
        ],
        'La gaine descend entre deux montants, par un trou en tête de cloison. Rien à creuser, rien à reboucher.'
      ],
      [
        [
          [0.6, 2.42],
          [2.2, 2.42],
          [2.2, 0.36]
        ],
        'Une plaque de 13 mm n’a rien à creuser : elle se casserait en deux.'
      ],
      [
        [
          [0.6, 2.42],
          [2.2, 2.42],
          [2.2, 0.42]
        ],
        'Une gaine de 20 mm sous 2 mm d’enduit : bosse garantie, et aucune protection.'
      ]
    ]
  },
  {
    nv: 2,
    mat: 'béton armé, mur porteur',
    art: ['beton', {}],
    q: 'Immeuble de 1974. Le client veut une prise au milieu de ce mur.',
    M: { L: 3.8, H: 2.5 },
    a: ['prise', 0.4, 0.3],
    b: ['prise', 2.8, 0.3],
    noms: [
      'En plinthe électrique, devant le mur',
      'Une saignée de 2 cm, au ras du sol',
      'Une saignée verticale, elle ne coupe rien'
    ],
    t: [
      [
        [
          [0.4, 0.3],
          [0.4, 0.07],
          [2.8, 0.07],
          [2.8, 0.3]
        ],
        'On n’entaille pas un porteur en béton armé. Une plinthe à deux compartiments remplace l’ancienne : personne ne la remarque.'
      ],
      [
        [
          [0.4, 0.3],
          [2.8, 0.3]
        ],
        'Même peu profonde, elle atteint ou découvre les fers qui tiennent les étages du dessus.'
      ],
      [
        [
          [0.4, 0.3],
          [0.4, 2.44],
          [2.8, 2.44],
          [2.8, 0.3]
        ],
        'Verticale ou non, c’est un porteur en béton armé : il faudrait l’avis d’un bureau d’études.'
      ]
    ]
  },
  {
    nv: 2,
    mat: 'cloison en briques, 5 cm',
    q: 'De l’autre côté de cette cloison, dans la chambre, il y a déjà une saignée verticale au milieu.',
    M: { L: 3.6, H: 2.5, ghost: 1.8 },
    a: ['b', 0.6, 2.42],
    b: ['prise', 1.9, 0.3],
    t: [
      [
        [
          [0.6, 2.42],
          [0.9, 2.42],
          [0.9, 0.07],
          [1.9, 0.07],
          [1.9, 0.3]
        ],
        'On s’écarte, on descend ailleurs, et on finit en plinthe. La cloison garde son épaisseur partout.'
      ],
      [
        [
          [0.6, 2.42],
          [1.8, 2.42],
          [1.8, 0.3],
          [1.9, 0.3]
        ],
        'Dos à dos avec l’autre saignée : il ne resterait plus rien entre les deux.'
      ],
      [
        [
          [0.6, 2.42],
          [1.9, 0.3]
        ],
        'En biais, et en croisant l’autre saignée : deux interdits d’un coup.'
      ]
    ]
  },
  {
    nv: 2,
    mat: 'mur de cuisine, avant les meubles',
    q: 'Le cuisiniste vissera des meubles hauts demain. Comment alimentes-tu la prise du plan de travail ?',
    M: { L: 3.6, H: 2.5, meu: [['plan', 0.9, 2.3, 0, 0.9]] },
    a: ['b', 0.5, 2.42],
    b: ['prise', 2.3, 1.1],
    t: [
      [
        [
          [0.5, 2.42],
          [2.3, 2.42],
          [2.3, 1.1]
        ],
        'Tout droit au-dessus de la prise : le cuisiniste sait qu’on ne visse jamais à la verticale d’une prise.'
      ],
      [
        [
          [0.5, 2.42],
          [0.5, 1.7],
          [2.3, 1.7],
          [2.3, 1.1]
        ],
        'À 1,70 m, c’est exactement là qu’il posera ses rails et ses vis.'
      ],
      [
        [
          [0.5, 2.42],
          [0.5, 1.1],
          [2.3, 1.1]
        ],
        'Une longue horizontale au-dessus du plan : crédence, vis, supports… elle finira percée.'
      ]
    ]
  },
  {
    nv: 2,
    mat: 'séjour, sol chauffant',
    art: ['thermo', {}],
    q: 'Il faut une prise au milieu de la pièce, sur l’îlot. Le chauffage est dans la dalle.',
    M: { L: 3.8, H: 2.5, meu: [['plan', 1.7, 1.2, 0, 0.9]] },
    a: ['b', 0.4, 0.3],
    b: ['prise', 2.3, 0.62],
    noms: [
      'Par le vide sanitaire, au point repéré à la caméra thermique',
      'Une saignée dans la dalle, au plus court',
      'Un câble sur le sol, sous un passe-câble'
    ],
    t: [
      [
        [
          [0.4, 0.3],
          [0.4, -0.1],
          [2.3, -0.1],
          [2.3, 0.62]
        ],
        'On arrive par-dessous, là où la caméra ne montre aucun tube. On perce une fois, au bon endroit.'
      ],
      [
        [
          [0.4, 0.3],
          [0.4, 0.02],
          [2.3, 0.02],
          [2.3, 0.62]
        ],
        'La dalle est pleine de tubes d’eau chaude. Un coup de disqueuse, et c’est une inondation.'
      ],
      [
        [
          [0.4, 0.3],
          [2.3, 0.3],
          [2.3, 0.62]
        ],
        'Un câble en travers d’une cuisine : on marche dessus, on trébuche dessus. Pas à demeure.'
      ]
    ]
  },
  {
    nv: 2,
    mat: 'placo, gaine technique',
    art: ['plinthe', {}],
    q: 'Prise de courant et prise réseau, côte à côte. Combien de passages ?',
    M: { L: 3.4, H: 2.5, meu: [['tele', 1.4, 1.2, 0, 0.42]] },
    a: ['b', 0.5, 2.42],
    b: ['rj', 2.2, 0.3],
    noms: [
      'Deux gaines séparées',
      'Une seule gaine pour les deux',
      'Le réseau scotché sur la gaine du courant, sans gaine'
    ],
    t: [
      [
        [
          [0.5, 2.42],
          [2.2, 2.42],
          [2.2, 0.3]
        ],
        'Le courant d’un côté, le réseau de l’autre, chacun son conduit. En goulotte, une cloison les sépare.'
      ],
      [
        [
          [0.5, 2.42],
          [2.1, 2.42],
          [2.1, 0.3]
        ],
        'Jamais dans le même conduit : question de sécurité si l’isolant s’abîme, et de parasites.'
      ],
      [
        [
          [0.5, 2.42],
          [2.3, 2.42],
          [2.3, 0.3]
        ],
        'Sans gaine, on ne pourra plus jamais le changer. Et un câble réseau n’aime pas être écrasé.'
      ]
    ]
  },
  {
    nv: 2,
    mat: 'combles, sous la laine',
    art: ['comble', {}],
    q: 'Tu raccordes un plafonnier depuis les combles. Où mets-tu la boîte ?',
    M: { L: 3.6, H: 2.5 },
    a: ['b', 0.5, 2.3],
    b: ['plaf', 2.4, 2.5],
    noms: [
      'Vissée sur la charpente, au-dessus de la laine',
      'Posée sur le plafond, sous la laine',
      'Pas de boîte, des connecteurs suffisent'
    ],
    t: [
      [
        [
          [0.5, 2.3],
          [0.5, 2.62],
          [2.4, 2.62],
          [2.4, 2.5]
        ],
        'On la voit, on l’ouvre sans rien déplacer, et elle respire.'
      ],
      [
        [
          [0.5, 2.3],
          [0.5, 2.52],
          [2.4, 2.52]
        ],
        'Sous la laine, un contact qui chauffe ne se refroidit pas, et personne ne le voit.'
      ],
      [
        [
          [0.5, 2.3],
          [2.4, 2.4]
        ],
        'Toute connexion va dans une boîte, et la boîte reste accessible.'
      ]
    ]
  }
];
function rnPassage(nv, back) {
  paCarnet();
  const J = { n: 'Par où passer ?', cl: '', c: '#ffcf1a', F: { lieu: 'maison', dec: 'jour' }, quit: back },
    L = shuf(RN_P.filter(p => (nv === 1 ? p.nv === 1 : p.nv === 2)));
  let i = 0,
    ok = 0;
  bacDefsOn();
  J.np = L.length;
  const pas = () => {
    if (i >= L.length)
      return rnFin(
        'pas',
        nv,
        ok / L.length,
        `${ok} sur ${L.length}`,
        'Le bon chemin dans le bon mur',
        () => rnPassage(nv, back),
        back
      );
    const P = L[i],
      V = boVue(P.M),
      T = shuf(P.t.map((t, k) => ({ p: t[0], x: t[1], k })));
    let sel = null,
      fini = false;
    J.ip = i;
    const trace = (t, c, w, op) => {
      const d = t.p.map(([x, h], z) => `${z ? 'L' : 'M'}${V.X(x)} ${V.Y(h)}`).join('');
      return `${flL(d, '#fff', w + 5, `opacity="${op * 0.9}"`)}${flL(d, c, w, `opacity="${op}"`)}`;
    };
    // les lettres se posent le long des tracés, sans se chevaucher
    const L0 = [];
    const lettre = t => {
      const S = t.p.slice(1).map((q, z) => [t.p[z], q, Math.hypot(q[0] - t.p[z][0], q[1] - t.p[z][1])]),
        tot = S.reduce((q, z) => q + z[2], 0);
      const au = f => {
        let d = f * tot;
        for (const [u, v, l] of S) {
          if (d <= l) return [V.X(u[0] + ((v[0] - u[0]) * d) / l), V.Y(u[1] + ((v[1] - u[1]) * d) / l)];
          d -= l;
        }
        return [V.X(t.p[0][0]), V.Y(t.p[0][1])];
      };
      const C = [0.5, 0.4, 0.62, 0.3, 0.72, 0.8, 0.2].map(au),
        ok = C.find(c => L0.every(z => Math.hypot(z[0] - c[0], z[1] - c[1]) > 40)) || C[0];
      L0.push(ok);
      return ok;
    };
    if (!P.art) T.forEach(t => (t.l = lettre(t)));
    const dess = () => {
      if (P.art) {
        if (!fini) boCadre(J, { t: `Mur ${i + 1} sur ${L.length}`, ...rfZoom(P.art, J.F) });
        return;
      }
      const fond = `${boMur(P.M, V)}${P.M.ghost ? flL(`M${V.X(P.M.ghost)} ${V.Y(2.45)}V${V.Y(0.1)}`, '#8a7a5c', 12, 'opacity=".4" stroke-dasharray="3 9"') : ''}`;
      boCadre(J, { t: `Mur ${i + 1} sur ${L.length}`, h: 330 });
      $('#bsc').innerHTML = boSvg(
        `${fond}${T.map((t, z) => trace(t, fini ? (t.k === 0 ? '#1f9d55' : '#c2352b') : RN_COL[z], sel === z ? 9 : 6, sel == null || sel === z || (fini && t.k === 0) ? 1 : 0.35)).join('')}${P.a[0] === 'b' ? `${flR(V.X(P.a[1]) - 11, V.Y(P.a[2]) - 11, 22, 22, 4, '#4a5262', 'stroke="#fff" stroke-width="2"')}` : boItem(P.a[0], V.X(P.a[1]), V.Y(P.a[2]))}${boItem(P.b[0], V.X(P.b[1]), V.Y(P.b[2]), !fini)}${T.map(
          (t, z) =>
            `<g data-t="${z}" role="button" aria-label="Tracé ${'ABC'[z]}">${flC(t.l[0], t.l[1], 21, 'transparent')}${flC(t.l[0], t.l[1], 13, fini ? (t.k === 0 ? '#1f9d55' : '#c2352b') : RN_COL[z], 'stroke="#fff" stroke-width="2.5"')}${flT(t.l[0], t.l[1] + 5, 'ABC'[z], 14, { c: '#fff' })}</g>`
        ).join('')}${flR(70, 304, 220, 22, 11, '#14204a')}${flT(180, 319, P.mat, 12, { c: '#fff' })}`,
        360,
        330
      );
      if (!fini) $$('[data-t]').forEach(g => (g.onclick = () => choix(+g.dataset.t)));
    };
    const pan = () => {
      boPa(
        fini
          ? `<div class="bo-fb ${T[sel].k ? 'ko' : 'ok'}"><b>${T[sel].k ? 'Pas par là.' : 'Le bon chemin.'}</b><p>${esc(T[sel].x)}</p></div>${T[sel].k ? `<div class="bo-fb ok"><b>${P.noms ? esc(P.noms[0]) + '.' : 'Le tracé vert.'}</b><p>${esc(T.find(t => !t.k).x)}</p></div>` : ''}<button class="btn y bo-go" id="bgo">${i + 1 < L.length ? 'Mur suivant' : 'Mon score'}</button>`
          : `<h2 class="bo-q">${esc(P.q)}</h2><div class="${P.noms ? 'bo-r' : 'rn-abc'}">${T.map((t, z) => `<button data-c="${z}" style="--q:${RN_COL[z]}">${P.noms ? esc(P.noms[t.k]) : `Tracé ${'ABC'[z]}`}</button>`).join('')}</div>`
      );
      $$('[data-c]').forEach(b => (b.onclick = () => choix(+b.dataset.c)));
      if ($('#bgo')) $('#bgo').onclick = () => (i++, pas());
    };
    const choix = z => {
      sel = z;
      fini = true;
      const juste = T[z].k === 0;
      if (juste) ok++;
      else
        prFaute('pose', {
          p: 'Passage des gaines',
          q: P.q,
          toi: P.noms ? P.noms[T[z].k] : 'Un mauvais tracé',
          b: P.noms ? P.noms[0] : 'Le tracé qui respecte le mur',
          x: T[z].x
        });
      prNote('pose', juste ? 1 : 0, 0.5);
      bump(juste, juste ? 7 : 1);
      fxSound(juste ? 'ok' : 'ko');
      dess();
      pan();
      $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    dess();
    pan();
  };
  pas();
}

// ---------- le tri des priorités ----------
const RN_C = [
  ['Aujourd’hui', 'danger : je ne pars pas sans l’avoir traité', '#c2352b'],
  ['Dans les travaux', 'mise en sécurité : au devis, en premier', '#b87400'],
  ['Plus tard', 'confort : si le budget le permet', '#2457c5']
];
/** Trois logements par niveau : [titre, présentation, [[constat, colonne, pourquoi]…]]. */
const RN_T = [
  [
    1,
    'La maison de M. Nogaret, 1955',
    'Il hérite, et emménage dans deux mois avec deux enfants.',
    [
      [
        'Une prise sans plaque, dans la future chambre d’enfant',
        0,
        'Contact direct : on obture ou on coupe avant de partir.'
      ],
      ['Aucun différentiel 30 mA', 1, 'Deuxième des six points : au devis, en tête de liste.'],
      [
        'Une seule prise dans la cuisine',
        2,
        'Gênant, pas dangereux tant qu’on n’empile pas les multiprises. On le propose.'
      ],
      [
        'Des fils au tissu dans tout l’étage',
        1,
        'Tant qu’on n’y touche pas, ils tiennent. Mais la maison ne s’habite pas comme ça : lignes neuves dans les travaux.'
      ],
      [
        'Pas de prise réseau',
        2,
        'Confort. On passe quand même une gaine vide pendant que les murs sont ouverts.'
      ],
      [
        'Une douille nue qui pend au-dessus de la baignoire',
        0,
        'Eau, métal et 230 volts : on coupe ce circuit maintenant.'
      ]
    ]
  ],
  [
    1,
    'Le T3 de Mme Kessler, 1974',
    'Elle loue dans trois semaines.',
    [
      [
        'Un disjoncteur de 32 A sur l’éclairage en 1,5 mm²',
        0,
        'Le fil peut cuire sans que rien coupe. Un 16 A se pose en dix minutes.'
      ],
      [
        'Pas de liaison équipotentielle dans la salle de bains',
        1,
        'Un des six points : à prévoir dans les travaux.'
      ],
      [
        'Le disjoncteur de branchement derrière une armoire vissée',
        1,
        'La coupure générale doit être accessible : on déplace le meuble ou la coupure.'
      ],
      ['Des interrupteurs jaunis, qui fonctionnent', 2, 'Laids, mais sains : ça peut attendre.'],
      ['Un va-et-vient demandé dans le couloir', 2, 'Du confort : au devis en option.'],
      [
        'Une prise à 30 cm de la baignoire',
        0,
        'Volume 2 : on la condamne aujourd’hui, on la déplace ensuite.'
      ]
    ]
  ],
  [
    1,
    'Le garage de M. Ferry',
    'Il y bricole le dimanche, et sa fille y joue.',
    [
      ['Un coffret sans porte, barres visibles', 0, 'Du cuivre nu à portée de main : on ferme ou on coupe.'],
      [
        'Une prise à broche de terre, sans terre derrière',
        1,
        'Elle ment. Ligne neuve avec sa terre dans les travaux ; d’ici là, on prévient par écrit.'
      ],
      ['Un éclairage trop faible sur l’établi', 2, 'Du confort de travail : une réglette plus tard.'],
      [
        'Des conducteurs fixés au mur par des cavaliers',
        1,
        'Ils doivent être sous conduit ou en moulure. Protégés du choc, ils tiendront jusqu’aux travaux.'
      ],
      [
        'Une borne brûlée dans la boîte du plafond',
        0,
        'Un contact qui chauffe est un départ de feu : on coupe et on refait.'
      ],
      ['Il voudrait une prise dehors', 2, 'Une envie, pas un danger.']
    ]
  ],
  [
    2,
    'Le duplex de Mme Halimi, 1968',
    'La famille habite pendant les travaux. Le budget couvre la moitié du devis.',
    [
      [
        'Neutre partagé entre l’éclairage et les prises',
        1,
        'Il peut porter deux circuits à la fois. On le traite avec le tableau, pas avant : il faut retrouver les paires.'
      ],
      [
        'Un différentiel 30 mA qui ne coupe pas au contrôleur',
        0,
        'Tout le monde s’y fie et il ne protège personne : on le change aujourd’hui.'
      ],
      [
        'Des plaques grises au plafond de la buanderie, intactes',
        1,
        'Peut-être de l’amiante : on n’y touche pas, et on demande le repérage avant les travaux.'
      ],
      [
        'Des prises réseau en catégorie 5',
        2,
        'Elles fonctionnent. On les remplacera quand on ouvrira les murs.'
      ],
      [
        'Une prise de terre à 180 Ω',
        1,
        'Trop pour un 500 mA au branchement : terre à améliorer, 30 mA partout. Au devis, tout en haut.'
      ],
      [
        'La carcasse du lave-linge sans terre, sol mouillé',
        0,
        'On débranche la machine maintenant. La terre d’abord, la lessive après.'
      ]
    ]
  ],
  [
    2,
    'La boutique de M. Weber',
    'Il ouvre lundi. Des clients passeront dès 9 heures.',
    [
      [
        'Un arrêt d’urgence qui n’arrête plus rien',
        0,
        'Un organe de sécurité en panne : l’atelier ne redémarre pas sans lui.'
      ],
      [
        'Des spots sous la laine, noircis',
        0,
        'Déjà trop chaud, au-dessus du public : on coupe ce circuit avant lundi.'
      ],
      [
        'Aucun schéma, aucune étiquette',
        1,
        'On repère tout pendant les travaux, et on laisse le schéma dans la porte.'
      ],
      [
        'Le tableau dans la réserve, encombré',
        1,
        'La coupure doit rester accessible : on dégage et on marque la place au sol.'
      ],
      ['Il aimerait un variateur sur la vitrine', 2, 'Une belle idée, pour plus tard.'],
      ['Une seule prise à la caisse', 2, 'On l’ajoute au devis en option, avec une ligne pour elle.']
    ]
  ],
  [
    2,
    'Le gîte de Mme Santoni, 1983',
    'Les vacanciers arrivent samedi. Nous sommes jeudi.',
    [
      [
        'Le projecteur de la piscine en 230 V, ouvert et rempli d’eau',
        0,
        'Dans un bassin, on n’attend pas : circuit coupé et condamné.'
      ],
      [
        'Des tuyaux d’eau reliés à rien',
        1,
        'La liaison équipotentielle principale se fait dans les travaux, à l’entrée des canalisations.'
      ],
      [
        'Une chute de tension de 8 % au bungalow du fond',
        1,
        'Trop : câble sous-dimensionné. Rien ne brûle si la protection est au bon calibre, mais la ligne est à reprendre.'
      ],
      [
        'Un disjoncteur brûlant au toucher',
        0,
        'Mauvais serrage ou surcharge : on ouvre, on trouve, on répare aujourd’hui.'
      ],
      ['Un portail à motoriser', 2, 'Après la saison.'],
      ['Des radiateurs d’avant le fil pilote', 2, 'Des économies à la clé, mais aucun danger.']
    ]
  ]
];
function rnTri(nv, back) {
  paCarnet();
  const J = {
      n: 'Le tri des priorités',
      cl: '',
      c: '#ffcf1a',
      F: { lieu: 'maison', dec: 'jour' },
      quit: back
    },
    vus = rnS().vuT || [],
    P = RN_T.map((t, i) => [t, i]).filter(([t]) => t[0] === nv),
    [T, ix] = P.find(([, i]) => !vus.includes(i)) || pick(P),
    L = shuf(T[3]),
    C = [[], [], []];
  let i = 0,
    ok = 0,
    dit = null;
  rnS().vuT = [...vus.filter(z => z !== ix), ix].slice(-4);
  bacDefsOn();
  const dess = () => {
    const fin = i >= L.length;
    app.innerHTML = `<div class="bo-at"><header class="bo-h"><button class="bo-x" id="bx" aria-label="Quitter">${ic('x')}</button><div><b>${esc(T[1])}</b><small>${esc(T[2])}</small></div></header><div class="bo-pa rn-tri">
 ${
   dit
     ? `<div class="bo-fb ${dit[0] ? 'ok' : 'ko'}"><b>${dit[0] ? 'Oui.' : `Plutôt : ${dit[2].toLowerCase()}.`}</b><p>${esc(dit[1])}</p></div><button class="btn y bo-go" id="bgo">${fin ? 'Mon score' : 'Constat suivant'}</button>`
     : `<p class="bo-qui">Constat ${i + 1} sur ${L.length}</p><h2 class="bo-q">${esc(L[i][0])}</h2><div class="rn-c">${RN_C.map((c, k) => `<button data-k="${k}" style="--q:${c[2]}"><b>${c[0]}</b><small>${c[1]}</small></button>`).join('')}</div>`
 }
 <div class="rn-l">${RN_C.map((c, k) => (C[k].length ? `<section style="--q:${c[2]}"><b>${c[0]}</b><ul>${C[k].map(z => `<li>${esc(z)}</li>`).join('')}</ul></section>` : '')).join('')}</div></div></div>`;
    $('#bx').onclick = back;
    $$('[data-k]').forEach(
      b =>
        (b.onclick = () => {
          const [t, k, x] = L[i],
            c = +b.dataset.k,
            juste = c === k;
          if (juste) ok++;
          else prFaute('secu', { p: 'Tri des priorités', q: t, toi: RN_C[c][0], b: RN_C[k][0], x });
          bump(juste, juste ? 5 : 1);
          fxSound(juste ? 'ok' : 'ko');
          C[k].push(t);
          dit = [juste, x, RN_C[k][0]];
          i++;
          dess();
          scrollTo(0, 0);
        })
    );
    if ($('#bgo'))
      $('#bgo').onclick = () => {
        dit = null;
        if (fin)
          return rnFin(
            'tri',
            nv,
            ok / L.length,
            `${ok} sur ${L.length}`,
            esc(T[1]),
            () => rnTri(nv, back),
            back
          );
        dess();
      };
  };
  dess();
  scrollTo(0, 0);
  return J;
}

// ---------- la page ----------
function rnHome(back = home) {
  const s = rnS(),
    me = () => rnHome(back),
    E = (k, n) => (s[k][n] ? starsH(paEt(s[k][n])) : '');
  bacDefsOn();
  const F = { lieu: 'maison', dec: 'jour' };
  app.innerHTML = `<div class="wrap pa-at" style="--c:#8a5a2b;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button><header class="ht"><h1>Atelier rénovation</h1><p>L’ancien se lit avant de se démonter. Reconnais ce que tu trouves, choisis par où passer, trie ce qui presse.</p></header>
 ${[
   [
     'det',
     'Le détective de l’ancien',
     `${RN_D.length} choses qu’on trouve derrière une plaque`,
     ['tissu', {}],
     [1, 2, 3]
   ],
   ['pas', 'Par où passer ?', 'un mur, trois tracés, un seul est bon', ['beton', {}], [1, 2]],
   [
     'tri',
     'Le tri des priorités',
     'aujourd’hui, dans les travaux, ou plus tard',
     ['xprise', { ko: 1 }],
     [1, 2]
   ]
 ]
   .map(
     ([k, n, d, art, L]) =>
       `<section class="rn-s"><div>${boSvg(boArt(art, F), 360, 360, 'preserveAspectRatio="xMidYMid slice"')}</div><div><h2>${n}</h2><p>${d}</p><div class="rn-n">${L.map(z => `<button data-r="${k}/${z}">Niveau ${z} ${E(k, z)}</button>`).join('')}</div></div></section>`
   )
   .join('')}
 <h2 class="sec">Et ensuite</h2><div class="tools">${toolBtn('t-rf')}${toolBtn('t-exp')}</div></div>`;
  $('#bk').onclick = () => go(back);
  $$('[data-r]').forEach(b => (b.onclick = () => go(() => rnOuvre(b.dataset.r, me))));
  toolBind(app);
}
const rnOuvre = (r, back) => {
  const [k, n] = r.split('/');
  ({ det: rnDetective, detective: rnDetective, pas: rnPassage, passage: rnPassage, tri: rnTri })[k](+n, back);
};
