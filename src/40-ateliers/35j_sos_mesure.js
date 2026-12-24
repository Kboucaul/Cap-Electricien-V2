/**
 * SOS Dépannage : la caisse à outils
 *
 * On prend un appareil, on touche l'endroit, on choisit où poser les pointes : la mesure s'affiche en image.
 * SOS_OUT : [clé, nom, couleur, à quoi il sert]
 * sosMes(st, outil, objet) : les mesures possibles à cet endroit { n, k/x/v : l'action du simulateur, h : circuit à consigner,
 *   t : appareil (FL_AP), g/a : gros plan (FILM_GP), p : points touchés, at : valeur attendue, z : quelle valeur lire }.
 * sosLit(m, texte, st) : [valeur, unité, ce qu'elle veut dire], lue dans la note du simulateur.
 */
const SOS_OUT = [
  ['main', 'Main', '#4b5a78', 'Touche un appareil ou une manette : allumer, débrancher, baisser, relever.'],
  ['V', 'Voltmètre', '#d79c00', 'La tension. Touche une prise, une lampe, un disjoncteur ou le contacteur.'],
  ['A', 'Pince', '#d8452e', 'Le courant, sans rien démonter. Touche un disjoncteur ou un appareil.'],
  [
    'R',
    'Ohmmètre',
    '#c07a00',
    'Est-ce que ça passe ? Hors tension. Touche un disjoncteur, une lampe ou le ballon.'
  ],
  [
    'M',
    'Isolement',
    '#2f8a5b',
    'Y a-t-il une fuite ? Hors tension, 500 V. Touche un disjoncteur ou un appareil.'
  ],
  ['D', 'Contrôleur', '#1f7a8a', 'Le différentiel coupe-t-il ? Touche ID1, ID2 ou ID3 au tableau.']
];
function sosMes(st, out, o) {
  const H = st.H,
    [ty, a, b] = o.split(':'),
    ap = ty === 'a' ? H.apps[a] : null,
    la = ty === 'l' ? H.lamps.find(l => l.key === a) : null,
    cid = ty === 'c' || ty === 'p' ? a : ap ? ap.c : la ? la.c : null,
    trois = (v, g, de = '') =>
      [
        ['Phase et neutre', 'L', 'N', 'ln', '230 V'],
        ['Phase et terre', 'L', 'T', 'lpe', '230 V'],
        ['Neutre et terre', 'N', 'T', 'npe', 'presque 0 V']
      ].map(([n, p, q, z, at]) => ({ n: n + de, k: 'doM', x: 'v', v, z, t: 'V', g, p: [p, q], at })),
    ballon = {
      n: 'Aux bornes du ballon',
      k: 'doM',
      x: 'cjs',
      t: 'V',
      g: 'ceau',
      p: ['L', 'N'],
      at: '230 V quand il chauffe'
    };
  if (out === 'V') {
    if (ty === 'p') return trois(a + ':' + b, 'prise');
    if (ap)
      return [...trois(ap.c + ':' + ap.p, ap.fixed ? 'borne' : 'prise'), ...(a === 'ce' ? [ballon] : [])];
    if (la)
      return [
        {
          n: 'Entrée de l’interrupteur',
          k: 'doM',
          x: 'ein',
          v: a,
          t: 'V',
          g: 'inter',
          p: ['L', 'N'],
          at: '230 V'
        },
        {
          n: 'Sortie de l’interrupteur',
          k: 'doM',
          x: 'eout',
          v: a,
          t: 'V',
          g: 'inter',
          p: ['1', 'N'],
          at: '230 V, allumé'
        },
        ...(la.cmd === 'tl'
          ? [
              {
                n: 'Bobine, pendant un appui',
                k: 'doM',
                x: 'eA1',
                v: a,
                t: 'V',
                g: 'contact',
                p: ['A1', 'A2'],
                at: '230 V'
              }
            ]
          : []),
        ...trois(la.c + ':' + la.p, 'dcl', ', à la lampe')
      ];
    if (ty === 'c') return trois(a + ':0', 'borne');
    if (ty === 'cj')
      return [
        {
          n: 'Sa bobine, A1 et A2',
          k: 'doM',
          x: 'cjb',
          t: 'V',
          g: 'contact',
          p: ['A1', 'A2'],
          at: '230 V en heures creuses'
        },
        ballon
      ];
  }
  if (out === 'A' && cid)
    return [
      {
        n: 'Courant de la ligne',
        k: 'doM',
        x: 'ich',
        v: cid,
        t: 'A',
        g: 'cable',
        p: ['L'],
        at: `${circ(H, cid).cal} A au plus`
      },
      {
        n: 'Fuite, phase et neutre ensemble',
        k: 'doM',
        x: 'ifu',
        v: cid,
        t: 'F',
        g: 'cable',
        p: ['N'],
        at: 'quelques mA'
      }
    ];
  if (out === 'R' && cid) {
    const L = [
      {
        n: 'Entre phase et neutre',
        k: 'doM',
        x: 'rln',
        v: cid,
        h: cid,
        t: 'R',
        g: 'cable',
        p: ['L', 'N'],
        at: 'OL'
      },
      {
        n: 'Terre, jusqu’au bout',
        k: 'doM',
        x: 'cpe',
        v: cid,
        h: cid,
        t: 'C',
        g: 'cable',
        p: ['T'],
        at: '2 Ω au plus'
      }
    ];
    H.lamps
      .filter(l => l.c === cid && l.cmd !== 'sa' && (!la || l === la))
      .slice(0, 1)
      .forEach(l => {
        L.push({
          n: l.cmd === 'vv' ? 'Les navettes' : 'Les poussoirs, appuyés',
          k: 'doM',
          x: 'cnav',
          v: cid,
          h: cid,
          t: 'C',
          g: 'inter',
          p: ['L', '1'],
          at: 'presque 0 Ω'
        });
        if (l.cmd === 'tl')
          L.push({
            n: 'Bobine du télérupteur',
            k: 'doM',
            x: 'rbob',
            v: cid,
            h: cid,
            t: 'R',
            g: 'contact',
            p: ['A1', 'A2'],
            at: 'environ 1 kΩ'
          });
      });
    if (cid === 'C10')
      L.unshift(
        {
          n: 'Résistance du ballon',
          k: 'doM',
          x: 'rce',
          v: cid,
          h: cid,
          z: 'r',
          t: 'R',
          g: 'ceau',
          p: ['R1', 'R2'],
          at: 'environ 22 Ω'
        },
        {
          n: 'Thermostat de sécurité',
          k: 'doM',
          x: 'rce',
          v: cid,
          h: cid,
          z: 's',
          t: 'C',
          g: 'ceau',
          p: ['L', 'N'],
          at: 'presque 0 Ω'
        }
      );
    return L;
  }
  if (out === 'M' && cid)
    return [
      ...(ap && !ap.fixed
        ? [
            {
              n: 'L’appareil : ses fils et sa carcasse',
              k: 'doX',
              x: 'iso:' + a,
              deb: st.apps[a].plug ? a : null,
              t: 'M',
              g: 'app',
              p: ['L', 'c'],
              at: 'plus de 0,5 MΩ'
            }
          ]
        : []),
      {
        n: `La ligne ${cid} : ses fils et la terre`,
        k: 'doM',
        x: 'iso',
        v: cid,
        h: cid,
        t: 'M',
        g: 'cable',
        p: ['L', 'T'],
        at: 'plus de 0,5 MΩ'
      }
    ];
  if (out === 'D' && ty === 'id')
    return [
      {
        n: 'Essai à 30 mA',
        k: 'doM',
        x: 'ctrl',
        v: a,
        t: 'D',
        u: 'mA',
        g: 'disj',
        p: ['L'],
        at: 'coupe entre 15 et 30 mA'
      }
    ];
  return [];
}
/** L'outil et la mesure qui correspondent à une action du simulateur. */
function sosOutil(st, o, x, v) {
  for (const [k] of SOS_OUT.slice(1)) {
    const L = sosMes(st, k, o),
      i = L.findIndex(m => m.x === x && (m.v == null || v == null || String(m.v) === String(v)));
    if (i >= 0) return [k, i];
  }
  return null;
}
function sosLit(m, s, st) {
  const num = r => {
      const z = r.exec(s);
      return z ? z[1] : null;
    },
    H = st.H;
  if (m.x === 'v') {
    if (/saute/.test(s))
      return m.z === 'npe'
        ? ['0', 'V', 'Normal entre neutre et terre.']
        : ['0…229', 'V', 'La valeur saute quand on bouge la fiche : un contact ne tient pas.'];
    const z = /L-N = (\d+) V · L-PE = (.*?) V · N-PE = \D*(\d+) V/.exec(s) || [],
      [, ln, lpe, npe] = z;
    if (m.z === 'ln')
      return ln === '0'
        ? ['0', 'V', 'Il manque la phase, ou le neutre. Mesure avec la terre : elle te dira lequel.']
        : [ln, 'V', 'Phase et neutre arrivent jusqu’ici.'];
    if (m.z === 'lpe')
      return /instable/.test(lpe)
        ? ['0…90', 'V', 'Une valeur basse et qui bouge : la broche de terre n’est reliée à rien.']
        : lpe === '0'
          ? ['0', 'V', 'La phase n’arrive pas jusqu’ici.']
          : [lpe, 'V', 'La phase est là, et la terre aussi.'];
    return npe === '0'
      ? ['0', 'V', 'Normal : neutre et terre sont presque au même niveau.']
      : [
          npe,
          'V',
          'Le neutre est coupé, et la phase revient par un appareil branché. Ce fil bleu est dangereux.'
        ];
  }
  const v = num(/:[^:]*?(230|\b0) V/);
  if (['ein', 'eout', 'eA1', 'cjb', 'cjs'].includes(m.x)) {
    const on = v === '230';
    return [
      on ? '230' : '0',
      'V',
      {
        ein: [
          'La phase n’arrive pas à l’interrupteur : la panne est avant.',
          'La phase arrive bien à l’interrupteur.'
        ],
        eout: [
          'Rien ne sort. Si la commande est sur « allumé », c’est elle.',
          'La commande laisse passer. On cherche plus loin, vers la lampe.'
        ],
        eA1: [
          'L’ordre n’arrive pas à la bobine : poussoir ou fil de commande.',
          'L’ordre arrive bien à la bobine.'
        ],
        cjb: [
          st.night
            ? 'En heures creuses, il devrait recevoir 230 V : l’ordre n’arrive pas.'
            : 'Normal en journée. Attends les heures creuses pour conclure.',
          'Le contacteur reçoit l’ordre de coller.'
        ],
        cjs: ['Le ballon ne reçoit rien. Regarde la position du contacteur.', 'Le ballon est alimenté.']
      }[m.x][on ? 1 : 0]
    ];
  }
  if (m.x === 'ich') {
    const I = num(/: ([\d,]+) A/),
      n = parseFloat(I.replace(',', '.')),
      cal = circ(H, m.v).cal;
    return [
      I,
      'A',
      n > cal
        ? `Plus que le calibre de ${cal} A : ce circuit est trop chargé.`
        : n
          ? `En dessous du calibre de ${cal} A.`
          : 'Aucun courant : la ligne est coupée, ou rien n’est en marche.'
    ];
  }
  if (m.x === 'ifu') {
    const z = /: ([\d,]+) (mA|A)/.exec(s),
      n = parseFloat(z[1].replace(',', '.'));
    return [
      z[1],
      z[2],
      z[2] === 'A'
        ? 'L’aller et le retour ne s’annulent pas : une partie du courant revient par un autre chemin.'
        : n >= 15
          ? 'Beaucoup : à partir de 15 mA, un différentiel de 30 mA peut tomber.'
          : 'Une petite fuite normale.'
    ];
  }
  if (m.x === 'rln') {
    if (/COURT/.test(s)) return ['0,2', 'Ω', 'Les deux fils se touchent : court-circuit dans la ligne.'];
    if (/OL/.test(s)) return ['OL', '', 'Aucun passage : la ligne n’est pas en court-circuit.'];
    const W = Object.values(H.apps)
      .filter(a => a.c === m.v && st.apps[a.key].plug && !a.fixed)
      .reduce((t, a) => t + a.w, 0);
    return [
      fr(rd(52900 / Math.max(1, W), 0)),
      'Ω',
      'Ce sont les appareils encore branchés que tu mesures. Débranche-les, et recommence.'
    ];
  }
  if (m.x === 'cpe')
    return /OL/.test(s)
      ? ['OL', '', 'La terre est coupée quelque part sur la ligne.']
      : ['0,4', 'Ω', 'La terre arrive jusqu’au dernier point.'];
  if (m.x === 'cnav')
    return /OL/.test(s)
      ? ['OL', '', s.replace(/^[^:]*: /, '')]
      : ['0,3', 'Ω', 'Tout passe : ' + s.replace(/^[^:]*: /, '')];
  if (m.x === 'rbob')
    return /OL/.test(s)
      ? ['OL', '', 'Le fil de la bobine est coupé.']
      : ['1,1', 'kΩ', 'La bobine conduit : elle est bonne.'];
  if (m.x === 'rce') {
    const r = /résistance OL/.test(s),
      t = /sécurité OL/.test(s);
    return m.z === 'r'
      ? r
        ? ['OL', '', 'La résistance est coupée : elle ne chauffera plus.']
        : ['22', 'Ω', '230 × 230 ÷ 22 donne 2 400 W : c’est la bonne valeur.']
      : t
        ? ['OL', '', 'La sécurité est ouverte : elle a déclenché.']
        : ['0', 'Ω', 'La sécurité est fermée, le courant peut passer.'];
  }
  if (m.x === 'ctrl') {
    const z = /à (\d+) mA en (\d+) ms/.exec(s);
    return z
      ? [
          z[1],
          'mA',
          `Il a coupé à ${z[1]} mA, en ${z[2]} millièmes de seconde : il protège. Pense à le relever.`
        ]
      : /aucun/.test(s)
        ? ['> 150', 'mA', 'Il n’a pas coupé : il ne protège plus personne.']
        : ['–', '', s];
  }
  // isolement
  const k = /([\d,]+) MΩ/.exec(s);
  if (/L \/ N ≈ 0/.test(s)) return ['0,00', 'MΩ', 'Phase et neutre se touchent : court-circuit.'];
  if (/N \/ PE ≈ 0/.test(s)) return ['0,00', 'MΩ', 'Le neutre touche la terre quelque part.'];
  if (/>/.test(s)) return ['> ' + (k ? k[1] : '200'), 'MΩ', 'Excellent : aucune fuite.'];
  return [k ? k[1] : '–', 'MΩ', 'Sous 0,5 MΩ : le courant fuit ici.'];
}
/** Le gros plan, avec les pointes posées. val vide : l'appareil attend. */
function sosVueM(m, val) {
  const r = FILM_GP[m.g](m.a || {}, 9, {}),
    P = { ...r.pts };
  let plus = '';
  // l'interrupteur se mesure par rapport au neutre
  if (m.g === 'inter' && m.p.includes('N')) {
    P.N = [306, 214];
    plus = `${flC(306, 214, 10, '#2f8fdc', 'stroke="#14204a" stroke-width="3"')}${flT(306, 194, 'neutre', 13)}`;
  }
  return boSvg(
    `${r.fond || flAtelier({})}<g transform="translate(0,-28)">${r.h}${plus}</g>${filmMesure(
      {},
      { me: { t: m.t, a: m.p[0], b: m.p[1], v: val ? val[0] : '', u: val ? val[1] : '', n: m.n, at: m.at } },
      null,
      { pts: P, sig: '' },
      { x: 0, y: -28, z: 1 },
      val ? 1 : 0
    )}`,
    360,
    396
  );
}
/** Le mode d'emploi, en quatre images. */
function sosAide(fin) {
  const prise = { t: 'V', g: 'prise', p: ['L', 'N'], n: 'Phase et neutre', at: '230 V' },
    bt = (k, on) =>
      `<span class="${on ? 'on' : ''}" style="--q:${SOS_OUT[k][2]}"><i>${k ? `<u></u>` : ic('hand')}</i>${SOS_OUT[k][1]}</span>`,
    P = [
      [
        'Écoute le client',
        `<div class="sos-am">${boSvg(boArt(['cli', { n: 'Mme Chevalier', h: 0 }]), 360, 300, 'preserveAspectRatio="xMidYMin slice"')}</div>`,
        'Onglet *Client*. Choisis un sujet, puis une question. Ce qu’il a vu te dit déjà où chercher.'
      ],
      [
        'Ouvre le tableau',
        ecTab({
          cpt: 'heures pleines',
          r: [
            [
              'ID1',
              1,
              [
                ['C1', 16, 1],
                ['C2', 20, 0],
                ['C3', 20, 1]
              ]
            ]
          ]
        }),
        'Onglet *Tableau*. Une manette en rouge est tombée. Touche-la pour la relever, la baisser ou la consigner.'
      ],
      [
        'Prends un appareil de mesure',
        `<div class="sos-ou demo">${[0, 1, 2, 3].map(k => bt(k, k === 1)).join('')}</div>`,
        'Ta caisse à outils est en bas, dans *Tableau* et dans *Maison*. Prends le voltmètre : les endroits à mesurer s’entourent de jaune.'
      ],
      [
        'Touche l’endroit, et lis',
        `<div class="sos-am">${sosVueM(prise, ['230', 'V'])}</div>`,
        'Touche une prise, puis choisis où poser les pointes. La valeur s’affiche, avec ce qu’elle veut dire. Tout est noté dans ton *Carnet*.'
      ],
      [
        'Conclus',
        `<div class="sos-am">${boSvg(boArt(['moi', {}]), 360, 300, 'preserveAspectRatio="xMidYMin slice"')}</div>`,
        'Tu sais ce que c’est ? *J’ai trouvé*, en haut à droite. Tu bloques ? Le chef te montre l’étape suivante.'
      ]
    ],
    d = document.createElement('div');
  let i = 0;
  d.className = 'sos-aid';
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-label', 'Comment ça marche');
  document.body.append(d);
  const ferme = () => {
      d.remove();
      sosS().vuA = 1;
      save();
      if (fin) fin();
    },
    vue = () => {
      const [t, v, x] = P[i];
      d.innerHTML = `<div><header><small>${i + 1} sur ${P.length}</small><button id="adx">Passer</button></header>${v}<h2>${t}</h2><p>${boTx(x)}</p><footer>${i ? `<button class="btn" id="adp">Retour</button>` : ''}<button class="btn y" id="ads">${i + 1 < P.length ? 'Suite' : 'C’est parti'}</button></footer></div>`;
      d.querySelector('#adx').onclick = ferme;
      d.querySelector('#ads').onclick = () => (++i < P.length ? vue() : ferme());
      if (i) d.querySelector('#adp').onclick = () => (i--, vue());
    };
  bacDefsOn();
  vue();
}
