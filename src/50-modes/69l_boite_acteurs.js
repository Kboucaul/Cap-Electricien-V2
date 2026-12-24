/**
 * Ma boîte : les personnages de l'histoire et leurs décors
 *
 * hiPerso(k, expr) dessine un buste (240 × 300). Expressions : n neutre, c content, i inquiet, f fâché, s surpris, t triste,
 * r rusé. HI_PERSO : nom, voix (celle de outils/voix.py), traits. hiDecor(lieu) : le fond d'une scène (360 × 520).
 */
const HI_PERSO = {
  morel: {
    n: 'Mme Morel',
    v: 'morel',
    pe: ['#f0c4a0', '#d9a47c'],
    ch: '#b9b4ae',
    co: 'carre',
    ha: ['veste', '#ffcf1a'],
    lu: 1,
    ri: 1,
    fem: 1
  },
  sofiane: {
    n: 'Sofiane',
    v: 'sofiane',
    pe: ['#c98f62', '#a97046'],
    ch: '#1f1c22',
    co: 'boucle',
    ha: ['veste', '#ffcf1a'],
    ba: 2
  },
  lou: {
    n: 'Lou',
    v: 'lou',
    pe: ['#f6d6b8', '#e2b592'],
    ch: '#b5522b',
    co: 'queue',
    ha: ['hoodie', '#3f8a63'],
    ta: 1,
    fem: 1
  },
  vasseur: {
    n: 'Vasseur',
    v: 'vasseur',
    pe: ['#f2c9a5', '#dda984'],
    ch: '#d0a052',
    co: 'plaque',
    ha: ['costume', '#2b3350', '#c2253c'],
    ba: 1
  },
  delmas: {
    n: 'M. Delmas',
    v: 'delmas',
    pe: ['#e6b38a', '#cc946a'],
    ch: '#4a3527',
    co: 'court',
    ha: ['costume', '#5a6478', '#2f6fb5'],
    lu: 1
  },
  sanchez: {
    n: 'Mme Sanchez',
    v: 'sanchez',
    pe: ['#f2cfae', '#dcae88'],
    ch: '#f1eeea',
    co: 'chignon',
    ha: ['gilet', '#7a5aa6'],
    ri: 2,
    fem: 1
  },
  marin: {
    n: 'M. Marin',
    v: 'marin',
    pe: ['#e9b792', '#cf9670'],
    ch: '#6d4526',
    co: 'toque',
    ha: ['tablier', '#ffffff'],
    ba: 3
  },
  kaba: {
    n: 'Mme Kaba',
    v: 'kaba',
    pe: ['#8d5a3a', '#724529'],
    ch: '#1a171c',
    co: 'tresses',
    ha: ['blouse', '#2a9d9a'],
    fem: 1
  },
  rey: {
    n: 'M. Rey',
    v: 'rey',
    pe: ['#f2c9a5', '#dda984'],
    ch: '#8a6a4a',
    co: 'degarni',
    ha: ['pull', '#8c5a2b'],
    ba: 1
  },
  lenoir: {
    n: 'M. Lenoir',
    v: 'rey',
    pe: ['#e6b38a', '#cc946a'],
    ch: '#2a2430',
    co: 'plaque',
    ha: ['pull', '#3a4a6b'],
    ba: 0,
    lu: 1
  },
  perrin: {
    n: 'M. Perrin',
    v: 'marin',
    pe: ['#f0c4a0', '#d9a47c'],
    ch: '#8a857f',
    co: 'court',
    ha: ['costume', '#4b4239', '#1f9d55'],
    ba: 1,
    ri: 1
  },
  nadia: {
    n: 'Nadia',
    v: 'nadia',
    pe: ['#d9a06f', '#bb8252'],
    ch: '#33211c',
    co: 'long',
    ha: ['chemise', '#e7eefb'],
    lu: 1,
    fem: 1
  },
  mathis: {
    n: 'Mathis',
    v: 'mathis',
    pe: ['#f2c9a5', '#dda984'],
    ch: '#7a4a24',
    co: 'court',
    ha: ['veste', '#d02f2f'],
    ba: 0
  }
};

const hiP = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`,
  hiL = (d, c, w, x = '') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,
  hiE = (x, y, a, b, f, z = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${z}/>`;

/** Les vêtements : tout ce qui est sous le cou. */
function hiHabit([g, c, c2], o, pe) {
  const corps = f => hiP('M18 300q2 -66 46 -82q22 -8 30 -16h52q8 8 30 16q44 16 46 82z', f),
    foncer = 'opacity=".16"';
  if (g === 'veste')
    return `${corps('#23407c')}${hiP('M94 202l26 40l26 -40l12 5l-24 93h-28l-24 -93z', '#f4f6fa')}${hiP('M94 202l26 34l-16 22l-22 -50z', '#2d4f97')}${hiP('M146 202l-26 34l16 22l22 -50z', '#2d4f97')}${hiL('M120 258v42', '#8fa3c9', 2)}${hiP('M22 268q40 -12 88 -10v12q-48 -2 -90 10zM218 268q-40 -12 -88 -10v12q48 -2 90 10z', c)}${hiP('M22 271q40 -12 88 -10v5q-48 -2 -89 10zM218 271q-40 -12 -88 -10v5q48 -2 89 10z', '#eef2f7', 'opacity=".85"')}<rect x="150" y="232" width="34" height="14" rx="3" fill="${c}"/>${hiP('M163 234l-5 6h4l-2 5l7 -7h-4z', '#14204a')}${hiL('M50 300q0 -34 8 -50M190 300q0 -34 -8 -50', '#16305f', 3, 'opacity=".6"')}`;
  if (g === 'hoodie')
    return `${corps('#23407c')}${hiP('M74 214q46 34 92 0l10 86h-112z', c)}${hiP('M78 206q42 40 84 0q14 6 8 18q-50 44 -100 0q-6 -12 8 -18z', c, 'stroke="#0a1230" stroke-opacity=".15" stroke-width="2"')}${hiL('M104 236v26M136 236v26', '#f4f6fa', 3)}${hiP('M64 214l8 86h-54q4 -64 46 -86zM176 214l-8 86h54q-4 -64 -46 -86z', '#2d4f97')}${hiP('M24 262l44 -8l1 11l-47 9zM216 262l-44 -8l-1 11l47 9z', '#ffcf1a')}`;
  if (g === 'costume')
    return `${corps(c)}${hiP('M92 203l28 97l28 -97l-14 -3h-28z', '#ffffff')}${hiP('M113 214h14l5 12l-7 74h-10l-7 -74z', c2)}${hiP('M112 212h16l-3 13h-10z', c2, 'stroke="#0a1230" stroke-opacity=".25" stroke-width="1.4"')}${hiP('M92 203l-14 12l10 14l-8 8l36 63l4 0zM148 203l14 12l-10 14l8 8l-36 63l-4 0z', c, 'stroke="#fff" stroke-opacity=".14" stroke-width="1.6"')}${hiP('M168 244h22l-3 8h-17z', '#ffffff', 'opacity=".85"')}${hiP('M120 242l36 58h-72z', '#0a1230', 'opacity=".0"')}`;
  if (g === 'gilet')
    return `${corps(c)}${hiP('M88 206q32 26 64 0l-10 94h-44z', '#fbf3e6')}${hiP('M88 206l12 94h-14l-14 -84zM152 206l-12 94h14l14 -84z', '#0a1230', foncer)}${[226, 248, 270].map(y => hiE(98, y, 3.4, 3.4, '#ffe9a0')).join('')}${hiL('M94 212q26 24 52 0', '#e9e2d6', 5, 'stroke-dasharray=".1 7"')}`;
  if (g === 'tablier')
    return `${corps('#f4f6fa')}${hiP('M92 206l28 24l28 -24l8 94h-72z', '#ffffff', 'stroke="#d5dbe6" stroke-width="2"')}${hiP('M80 236q40 14 80 0l8 64h-96z', '#d9e2ee')}${hiL('M82 236l12 -32M158 236l-12 -32', '#d9e2ee', 6)}${[214, 228].flatMap(y => [110, 130].map(x => hiE(x, y, 2.6, 2.6, '#9aa6ba'))).join('')}${hiP('M96 202l24 20l24 -20l4 10l-28 22l-28 -22z', '#d02f2f')}`;
  if (g === 'blouse')
    return `${corps(c)}${hiP('M92 204l28 44l28 -44l-12 -4h-32z', pe[0])}${hiP('M92 204l28 44l-6 10l-34 -46zM148 204l-28 44l6 10l34 -46z', '#ffffff', 'opacity=".35"')}<rect x="152" y="244" width="30" height="30" rx="3" fill="#0a1230" opacity=".14"/>${hiL('M160 238v16', '#ffcf1a', 4)}${hiL('M166 238v14', '#ffffff', 3)}<rect x="60" y="240" width="26" height="17" rx="3" fill="#fff"/><path d="M64 246h12M64 251h18" stroke="#2a9d9a" stroke-width="2"/>`;
  if (g === 'chemise')
    return `${corps(c)}${hiP('M96 202l24 30l24 -30l10 8l-22 32l-12 -12l-12 12l-22 -32z', '#ffffff', 'stroke="#b9c6de" stroke-width="1.6"')}${hiL('M120 234v66', '#b9c6de', 2)}${[250, 270, 290].map(y => hiE(120, y, 2.4, 2.4, '#8fa3c9')).join('')}${hiL('M84 218q-6 40 26 44', '#1f9d55', 4)}<rect x="100" y="260" width="24" height="16" rx="2" fill="#fff" stroke="#8fa3c9"/>`;
  return `${corps(c)}${hiP('M92 203q28 24 56 0l6 8q-34 30 -68 0z', '#0a1230', foncer)}${hiL('M46 300q4 -34 10 -46M194 300q-4 -34 -10 -46', '#0a1230', 3, foncer)}`;
}
/** Les cheveux : [derrière la tête, devant]. */
function hiCheveux(k, c) {
  const f = 'opacity=".22"';
  return {
    carre: [
      hiP('M62 116q-8 -76 58 -78t58 78q4 30 -6 44h-104q-10 -14 -6 -44z', c),
      hiP('M72 104q-4 -56 48 -58q52 2 48 58q-8 -26 -30 -34q-30 22 -66 34z', c) +
        hiL('M84 78q26 -4 48 -24M150 66q12 10 15 28', '#fff', 3, f)
    ],
    boucle: [
      '',
      [
        [78, 78, 15],
        [92, 62, 17],
        [112, 54, 18],
        [134, 55, 18],
        [152, 65, 16],
        [164, 82, 13],
        [72, 94, 9],
        [168, 97, 8]
      ]
        .map(([x, y, r]) => flC(x, y, r, c))
        .join('') + hiL('M92 58q6 -8 14 -6M124 48q10 -3 16 4', '#fff', 2.6, 'opacity=".16"')
    ],
    queue: [
      hiP('M160 70q44 10 40 66q-2 30 -18 44q4 -40 -10 -62q-14 -20 -26 -30z', c) +
        hiP('M66 108q-4 -66 54 -68t54 68v14h-108z', c),
      hiP('M72 108q-6 -62 48 -62t48 62q-6 -22 -16 -32q-38 8 -56 -6q-14 14 -24 38z', c) +
        hiL('M96 58q18 -8 40 -2', '#fff', 3, f) +
        hiE(164, 72, 7, 9, '#ffcf1a')
    ],
    plaque: [
      '',
      hiP('M72 102q-6 -58 46 -60q50 -2 52 56l-6 8q0 -22 -10 -32q-30 -6 -58 2q-14 8 -18 30z', c) +
        hiL('M88 62q30 -12 62 2M84 72q34 -12 70 0', '#fff', 2.4, 'opacity=".3"')
    ],
    court: [
      '',
      hiP(
        'M72 104q-8 -60 48 -62q56 2 48 62q-4 -4 -6 -16q-8 -14 -14 -14q-28 8 -56 0q-10 4 -14 14q-2 12 -6 16z',
        c
      ) + hiL('M94 56q24 -8 48 0', '#fff', 3, 'opacity=".18"')
    ],
    chignon: [
      hiE(120, 40, 25, 20, c) + hiP('M66 112q-4 -68 54 -68t54 68z', c),
      hiP('M72 106q-2 -54 48 -56q50 2 48 56q-10 -30 -48 -38q-38 8 -48 38z', c) +
        hiL('M88 76q14 -14 30 -16M152 76q-14 -14 -30 -16M106 34q14 -8 28 2', '#c9c3bb', 2.4)
    ],
    toque: [
      '',
      hiP('M72 104q0 -26 8 -34h80q8 8 8 34q-6 -14 -10 -18h-76q-6 4 -10 18z', c) +
        hiP(
          'M76 72q-22 -8 -14 -32q8 -16 28 -12q8 -20 32 -18q24 -2 32 18q20 -2 26 14q6 20 -16 30v8h-88z',
          '#ffffff',
          'stroke="#d5dbe6" stroke-width="2"'
        ) +
        hiL('M98 70v-22M120 70v-26M142 70v-22', '#d5dbe6', 2.4)
    ],
    tresses: [
      hiP('M64 110q-6 -70 56 -70t56 70q6 50 -4 92h-20v-90h-64v90h-20q-10 -42 -4 -92z', c),
      hiP('M72 104q-4 -54 48 -56q52 2 48 56q-8 -28 -48 -36q-40 8 -48 36z', c) +
        hiL('M98 54l-14 30M112 49l-6 22M128 49l6 22M142 54l14 30', '#3d3644', 2.4) +
        [130, 150, 170, 190].map(y => hiL(`M70 ${y}q6 6 14 0M156 ${y}q6 6 14 0`, '#3d3644', 2.4)).join('')
    ],
    degarni: [
      '',
      hiP('M72 116q-6 -26 6 -44q4 16 2 40zM168 116q6 -26 -6 -44q-4 16 -2 40z', c) +
        hiL('M100 58q18 -6 34 -1', c, 3, 'opacity=".6"')
    ],
    long: [
      hiP('M60 112q-6 -72 60 -74t60 74q8 60 -2 96q-30 14 -50 -6h-16q-20 20 -50 6q-10 -36 -2 -96z', c),
      hiP('M72 106q-4 -58 48 -60q52 2 48 60q-6 -30 -34 -44q-20 26 -62 44z', c) +
        hiL('M90 74q22 -6 40 -22M66 150q-2 26 4 44M174 150q2 26 -4 44', '#fff', 2.6, 'opacity=".16"')
    ]
  }[k];
}
const HI_SOU = {
  n: ['M80 97q10 -6 22 -2', 'M138 95q12 -4 22 2'],
  c: ['M79 94q11 -8 23 -2', 'M138 92q12 -6 23 2'],
  i: ['M80 99q9 -9 22 -8', 'M138 91q13 -1 22 8'],
  f: ['M80 92q12 0 23 8', 'M137 100q11 -8 23 -8'],
  s: ['M79 89q11 -9 23 -4', 'M138 85q12 -5 23 4'],
  t: ['M80 100q9 -9 22 -9', 'M138 91q13 0 22 9'],
  r: ['M80 96q11 -3 23 2', 'M138 90q12 -8 23 1']
};
const HI_BOU = {
  n: hiL('M106 162q14 5 28 0', '#9c4a3c', 4),
  c:
    hiP('M101 157q19 6 38 0q-3 20 -19 20t-19 -20z', '#7a2f2a') +
    hiP('M104 159q16 5 32 0l-2 6q-14 3 -28 0z', '#ffffff') +
    hiE(120, 172, 8, 4, '#e0766a'),
  i: hiL('M107 166q13 -7 26 0', '#9c4a3c', 4),
  f: hiL('M105 166q15 -8 30 0', '#8a3b30', 4.6),
  s: hiE(120, 165, 8, 10, '#7a2f2a') + hiE(120, 170, 5, 4, '#e0766a'),
  t: hiL('M107 168q13 -9 26 0', '#9c4a3c', 4),
  r: hiL('M104 162q18 6 32 -5', '#8a3b30', 4.4) + hiL('M138 154l4 -3', '#8a3b30', 3)
};
/** Un buste complet. */
function hiPerso(k, e = 'n') {
  const o = HI_PERSO[k];
  if (!o) return '';
  const [pe, om] = o.pe,
    [der, dev] = hiCheveux(o.co, o.ch),
    ou = e === 's' ? 1.12 : e === 'c' ? 0.86 : e === 'f' ? 0.84 : 1,
    oeil = x =>
      `<g class="hi-oe" style="transform-origin:${x}px 118px">${hiE(x, 118, 10, 10.5 * ou, '#fff')}${flC(x + (e === 'r' ? 3 : 0), 119, 6, o.fem ? '#4a3222' : '#3a2a20')}${flC(x + 2 + (e === 'r' ? 3 : 0), 116, 2, '#fff')}${hiL(`M${x - 11} ${118 - 7 * ou}q11 -${7 * ou} 22 0`, '#2a1f1a', o.fem ? 3.4 : 2.6)}${o.fem ? hiL(x < 120 ? `M${x - 11} 111l-5 -3` : `M${x + 11} 111l5 -3`, '#2a1f1a', 2.6) : ''}${e === 'c' ? hiP(`M${x - 11} 124q11 -5 22 0v7h-22z`, pe) : ''}</g>`,
    tache = o.ta
      ? [
          [88, 136],
          [96, 140],
          [104, 135],
          [137, 135],
          [145, 140],
          [153, 136]
        ]
          .map(([x, y]) => flC(x, y, 1.7, om))
          .join('')
      : '';
  return `<g class="hi-bu">${der}${hiHabit(o.ha, o, o.pe)}${hiP('M98 166h44v34q-22 26 -44 0z', om)}${hiP('M98 196q22 28 44 0v10q-22 26 -44 0z', pe)}${hiE(70, 124, 9, 13, om)}${hiE(170, 124, 9, 13, om)}${hiP('M72 104q0 -52 48 -54q48 2 48 54q2 40 -14 60q-14 18 -34 18t-34 -18q-16 -20 -14 -60z', pe)}${hiE(90, 142, 10, 6.5, '#e8705a', 'opacity=".22"')}${hiE(150, 142, 10, 6.5, '#e8705a', 'opacity=".22"')}${tache}${
    o.ba === 2
      ? hiP(
          'M73 128q4 44 24 54q23 12 46 0q20 -10 24 -54q-8 20 -20 22q-14 -8 -27 -5q-13 -3 -27 5q-12 -2 -20 -22z',
          o.ch
        )
      : o.ba === 3
        ? hiP('M96 154q12 -14 24 -5q12 -9 24 5q-10 7 -24 3q-14 4 -24 -3z', o.ch)
        : o.ba === 1
          ? hiP('M78 150q8 26 42 33q34 -7 42 -33q-4 34 -42 38q-38 -4 -42 -38z', om, 'opacity=".45"')
          : ''
  }${o.ri ? hiL('M94 158q-5 8 -3 14M146 158q5 8 3 14' + (o.ri > 1 ? 'M80 128l-6 -3M160 128l6 -3M78 133l-5 1M162 133l5 1M104 74q16 -5 32 0' : ''), om, 2.4) : ''}<g class="hi-bo">${HI_BOU[e] || HI_BOU.n}</g>${hiL('M119 122q-7 18 -4 22q5 4 11 1', om, 3.4)}${oeil(95)}${oeil(145)}${dev}${(HI_SOU[e] || HI_SOU.n).map(d => hiL(d, o.co === 'chignon' || o.co === 'carre' ? '#8a857f' : o.ch, 4.6)).join('')}${o.lu ? `<g fill="#fff" fill-opacity=".14" stroke="${o.fem ? '#7a3b52' : '#2a2f3d'}" stroke-width="3.2"><rect x="78" y="104" width="34" height="28" rx="11"/><rect x="128" y="104" width="34" height="28" rx="11"/><path d="M112 114q8 -5 16 0" fill="none"/></g>` : ''}</g>`;
}
const hiTete = (k, e = 'n') => `<svg viewBox="46 26 148 160" aria-hidden="true">${hiPerso(k, e)}</svg>`;

/** Une vignette : le personnage devant son décor, au format d'un poste de chantier. */
const hiVig = (k, e, dec) =>
  `<svg viewBox="0 34 360 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${hiDecor(dec)}<g transform="translate(60,34)">${hiPerso(k, e)}</g></svg>`;
/** Le fond d'une scène. nuit : lumière bleue. */
function hiDecor(l) {
  const R = flR,
    fen = (x, y, w, h, c = '#a9d8f2') =>
      `${R(x, y, w, h, 4, '#fff')}${R(x + 6, y + 6, w - 12, h - 12, 2, c)}${flL(`M${x + w / 2} ${y + 4}v${h - 8}`, '#fff', 5)}${flL(`M${x + 4} ${y + h / 2}h${w - 8}`, '#fff', 4)}`,
    sol = (c, y = 380) => R(0, y, 360, 200, 0, c),
    bob = (x, y, c, r = 20) =>
      `${flC(x, y, r, '#5b4632')}${flC(x, y, r * 0.8, c)}${[0.66, 0.5].map(k => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="#0a1230" stroke-opacity=".2" stroke-width="2"/>`).join('')}${flC(x, y, r * 0.3, '#5b4632')}`;
  const D = {
    depot: () =>
      `${R(0, 0, 360, 520, 0, '#d8cfc0')}${R(0, 0, 360, 60, 0, '#c4b9a6')}${[0, 1, 2, 3, 4].map(i => flL(`M${i * 90} 60v330`, '#c4b9a6', 3)).join('')}${fen(14, 84, 96, 84)}${R(130, 96, 220, 8, 2, '#7a5a3a')}${R(130, 176, 220, 8, 2, '#7a5a3a')}${R(130, 256, 220, 8, 2, '#7a5a3a')}${[
        ['#c0562f', 152],
        ['#2f7fd0', 196],
        ['#3aa35f', 240],
        ['#7d4a2a', 284],
        ['#ffcf1a', 328]
      ]
        .map(([c, x]) => bob(x, 154, c))
        .join(
          ''
        )}${[136, 176, 216].map((x, i) => R(x, 224, 34, 32, 3, ['#2457c5', '#e8590c', '#8c98a8'][i])).join('')}${[262, 296].map(x => R(x, 214, 28, 42, 2, '#f4f6fa', 'stroke="#aab2c2"')).join('')}${[138, 186, 234, 282].map((x, i) => R(x, 60 + 10, 40, 26, 2, ['#e9ddc7', '#cbb893', '#e9ddc7', '#cbb893'][i])).join('')}${sol('#9a9184')}${R(0, 376, 360, 6, 0, '#857c70')}`,
    camion: () =>
      `<defs><linearGradient id="gdCam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#eaf6fd"/></linearGradient></defs>${R(0, 0, 360, 520, 0, 'url(#gdCam)')}<g class="hi-def">${[0, 1].map(k => `<g transform="translate(${k * 360},0)">${flP('M0 260q60 -34 120 -10t120 -8t120 18v60h-360z', '#8fc27a')}${R(24, 196, 44, 60, 2, '#f7ecd8')}${flP('M18 198l28 -26l28 26z', '#cf6a45')}${R(150, 176, 56, 80, 2, '#dfe4ec')}${[0, 1, 2].map(i => R(158, 188 + i * 20, 14, 12, 1, '#8fb0c9') + R(182, 188 + i * 20, 14, 12, 1, '#8fb0c9')).join('')}${flL('M270 256v-40', '#7a5a3a', 6)}${flC(270, 200, 24, '#5fa85a')}</g>`).join('')}</g>${flP('M0 262h360v60h-360z', '#8d97a8')}${flP('M0 0h360v36q-180 -26 -360 0z', '#2a3350')}${flP('M0 0h26l-10 330h-16zM360 0h-26l10 330h16z', '#2a3350')}${flP('M0 318q180 -40 360 0v202h-360z', '#39435c')}${flP('M0 318q180 -40 360 0v12q-180 -38 -360 0z', '#4d5876')}<circle cx="70" cy="392" r="54" fill="none" stroke="#1b2233" stroke-width="13"/>${flL('M70 392v-50M70 392l-44 24M70 392l44 24', '#1b2233', 9)}${flC(70, 392, 13, '#4d5876')}${R(150, 340, 74, 34, 6, '#1b2233')}<text x="187" y="363" text-anchor="middle" font-size="16" font-weight="800" fill="#9ff0b4">07:42</text>${R(176, 22, 26, 34, 6, '#ffcf1a', 'transform="rotate(8 189 22)"')}`,
    cuisine: () =>
      `${R(0, 0, 360, 520, 0, '#f3e6d0')}${R(0, 250, 360, 60, 0, '#fff')}${Array.from({ length: 12 }, (_, i) => flL(`M${i * 32} 250v60`, '#dfe4ec', 2)).join('')}${flL('M0 280h360', '#dfe4ec', 2)}${fen(120, 70, 120, 110)}${R(8, 64, 92, 96, 5, '#7fb0a4')}${flL('M54 66v92', '#5f8f84', 3)}${R(262, 64, 92, 96, 5, '#7fb0a4')}${flL('M308 66v92', '#5f8f84', 3)}${R(0, 306, 360, 16, 0, '#c9a06a')}${R(0, 322, 360, 90, 0, '#6b9c90')}${[0, 1, 2, 3].map(i => R(8 + i * 90, 332, 76, 70, 4, '#7fb0a4')).join('')}${R(22, 268, 34, 38, 6, '#d0563f')}${flP('M56 276q14 0 14 12t-14 12', 'none', 'stroke="#d0563f" stroke-width="5"')}${R(300, 262, 40, 44, 4, '#c3cad6')}${flC(320, 284, 12, '#5b6780')}${sol('#b98b5e', 412)}`,
    chantier: () =>
      `${R(0, 0, 360, 520, 0, '#d9d3c8')}${[0, 1, 2, 3, 4, 5].map(i => flL(`M${20 + i * 66} 0v390`, '#b5bcc8', 7)).join('')}${R(0, 0, 360, 22, 0, '#b5bcc8')}${flP('M40 0q-6 90 30 130t26 140', 'none', 'stroke="#5b6fa8" stroke-width="11"')}${flP('M40 0q-6 90 30 130t26 140', 'none', 'stroke="#7f92c8" stroke-width="11" stroke-dasharray="3 4"')}${flP('M250 0q10 70 -10 120t20 150', 'none', 'stroke="#d98a35" stroke-width="10"')}${R(74, 264, 44, 40, 5, '#3f8a63')}${flC(86, 284, 5, '#2a5f44')}${flC(106, 284, 5, '#2a5f44')}${R(238, 264, 44, 40, 5, '#3f8a63')}${flL('M150 60l40 330M230 60l-20 330', '#e0b060', 9)}${[110, 170, 230, 290].map(y => flL(`M${156 + (y - 60) * 0.12} ${y}L${227 - (y - 60) * 0.06} ${y}`, '#e0b060', 7)).join('')}${sol('#a39c90', 386)}${R(20, 392, 70, 26, 4, '#c2503f')}${flL('M34 392q20 -18 42 0', '#7a2f2a', 5)}`,
    bureau: () =>
      `${R(0, 0, 360, 520, 0, '#e6ebf2')}${R(0, 0, 360, 300, 0, '#d3dbe8')}${fen(220, 60, 120, 130)}${R(20, 70, 90, 120, 3, '#8a6242')}${[0, 1, 2].map(i => `${R(26, 78 + i * 38, 78, 30, 1, '#5f4330')}${[0, 1, 2, 3, 4].map(j => R(30 + j * 14, 82 + i * 38, 10, 26, 1, ['#c2503f', '#2f6fb5', '#3f8a63', '#d69a35', '#7a5aa6'][(i + j) % 5])).join('')}`).join('')}${R(128, 86, 74, 54, 3, '#fff', 'stroke="#aab2c2" stroke-width="3"')}${flP('M136 128l16 -16l14 8l28 -26', 'none', 'stroke="#1f9d55" stroke-width="4"')}${R(0, 332, 360, 18, 0, '#a5744a')}${R(0, 350, 360, 170, 0, '#8a5d38')}${R(240, 296, 66, 38, 3, '#2a3350')}${R(236, 332, 76, 6, 2, '#5b6780')}`,
    rue: () =>
      `<defs><linearGradient id="gdRue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb877"/><stop offset="1" stop-color="#ffe9c9"/></linearGradient></defs>${R(0, 0, 360, 520, 0, 'url(#gdRue)')}${flC(280, 110, 30, '#fff3d0')}${R(0, 130, 88, 270, 0, '#e0bba6')}${R(88, 170, 90, 230, 0, '#c2d2df')}${R(178, 110, 96, 290, 0, '#f0dcb4')}${R(274, 160, 86, 240, 0, '#d5c6e6')}${flP('M0 132l44 -40l44 40zM178 112l48 -44l48 44z', '#b45535')}${[
        [14, 170],
        [52, 170],
        [14, 230],
        [52, 230],
        [102, 200],
        [140, 200],
        [194, 150],
        [234, 150],
        [194, 210],
        [234, 210],
        [290, 200],
        [326, 200]
      ]
        .map(([x, y], i) =>
          R(x, y, 22, 32, 2, i % 3 ? '#ffe08a' : '#8fb0c9', 'stroke="#fff" stroke-width="3"')
        )
        .join(
          ''
        )}${R(184, 290, 84, 100, 3, '#7a2f2a')}${flP('M176 286h100l-8 24h-84z', '#d02f2f')}${[0, 1, 2, 3].map(i => flP(`M${188 + i * 24} 286h12l-2 24h-10z`, '#fff')).join('')}${R(192, 318, 68, 60, 2, '#ffe08a')}${sol('#a9b3c0', 390)}${R(0, 384, 360, 10, 0, '#d8dee8')}`,
    ehpad: () =>
      `${R(0, 0, 360, 520, 0, '#f6e6da')}${R(0, 250, 360, 10, 0, '#c98b5f')}${R(0, 260, 360, 140, 0, '#ecd2bf')}${R(24, 100, 78, 290, 4, '#a5744a')}${flC(90, 250, 5, '#ffcf1a')}${R(38, 118, 50, 26, 3, '#fff')}<text x="63" y="136" text-anchor="middle" font-size="15" font-weight="900" fill="#8a5d38">12</text>${R(258, 100, 78, 290, 4, '#a5744a')}${flC(272, 250, 5, '#ffcf1a')}${R(272, 118, 50, 26, 3, '#fff')}<text x="297" y="136" text-anchor="middle" font-size="15" font-weight="900" fill="#8a5d38">14</text>${R(136, 70, 88, 34, 4, '#1f9d55')}${flP('M150 87h40M178 77l12 10l-12 10', 'none', 'stroke="#fff" stroke-width="5" stroke-linecap="round"')}${sol('#cdb8a6', 390)}`,
    fournil: () =>
      `${R(0, 0, 360, 520, 0, '#efe3cf')}${Array.from({ length: 9 }, (_, j) => Array.from({ length: 7 }, (_, i) => R(i * 56 - (j % 2) * 28, j * 28, 52, 24, 2, '#fff', 'opacity=".55"')).join('')).join('')}${R(16, 110, 150, 250, 8, '#5b6780')}${R(28, 128, 126, 60, 5, '#1b2233')}${R(28, 200, 126, 60, 5, '#1b2233')}${R(36, 136, 110, 44, 3, '#ff9d3c')}${R(36, 208, 110, 44, 3, '#ffb85c')}${[52, 84, 116].map(x => `${flP(`M${x - 14} 176q14 -18 28 0z`, '#b5743a')}${flP(`M${x - 14} 248q14 -18 28 0z`, '#b5743a')}`).join('')}${R(204, 200, 136, 14, 2, '#c9a06a')}${R(204, 282, 136, 14, 2, '#c9a06a')}${[218, 246, 274, 302].map(x => flP(`M${x} 200q-6 -52 8 -60q14 8 10 60z`, '#d39a55')).join('')}${[220, 262, 304].map(x => hiE(x + 6, 272, 18, 11, '#c98547')).join('')}${sol('#c9bca6', 392)}`,
    toit: () =>
      `<defs><linearGradient id="gdToi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb8ea"/><stop offset="1" stop-color="#e2f3fc"/></linearGradient></defs>${R(0, 0, 360, 520, 0, 'url(#gdToi)')}${flP('M40 90q20 -20 44 -8q20 -18 40 4q20 0 18 16h-110q-8 -8 8 -12z', '#fff', 'opacity=".9"')}${R(60, 130, 260, 270, 2, '#f7ecd8')}${flP('M40 134l150 -80l150 80z', '#b45535')}${[96, 226].map(x => fen(x, 170, 60, 66)).join('')}${flL('M150 400L196 122M190 400L222 122', '#c3cad6', 8)}${[150, 190, 230, 270, 310, 350].map(y => flL(`M${191 - (y - 150) * 0.165} ${y}L${219 - (y - 150) * 0.115} ${y}`, '#c3cad6', 6)).join('')}${sol('#9cc97e', 396)}`,
    fete: () =>
      `${R(0, 0, 360, 520, 0, '#4a3570')}${R(0, 0, 360, 80, 0, '#392858')}${flP('M0 90q90 60 180 0t180 0', 'none', 'stroke="#ffcf1a" stroke-width="3"')}${Array.from({ length: 13 }, (_, i) => flC(14 + i * 28, 104 + Math.sin(((i % 6.5) / 6.5) * Math.PI) * 24, 6, ['#ffcf1a', '#e8590c', '#3aa35f', '#5aa0ff'][i % 4])).join('')}${R(40, 200, 280, 170, 4, '#2c1f45')}${flP('M40 200h60q-10 90 -60 130zM320 200h-60q10 90 60 130z', '#a32638')}${R(140, 150, 80, 26, 4, '#1f9d55')}${flP('M154 163h34M178 155l10 8l-10 8', 'none', 'stroke="#fff" stroke-width="4" stroke-linecap="round"')}${R(30, 366, 300, 18, 2, '#8a6242')}${sol('#5f4a80', 384)}`
  };
  const n = l.endsWith('_n'),
    k = n ? l.slice(0, -2) : l;
  return `${(D[k] || D.depot)()}${n ? R(0, 0, 360, 520, 0, '#0a1440', 'opacity=".56"') : ''}`;
}
