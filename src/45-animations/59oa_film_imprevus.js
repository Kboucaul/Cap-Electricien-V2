/**
 * Interventions filmées : les gros plans des chantiers à imprévu
 *
 * Mêmes conventions que FILM_GP (59o) : nom(réglages, temps, film) → { h, pts, fond }.
 */
const flPlatre = (y = 0) =>
  `${flR(0, 0, 360, 400, 0, '#e9dfcd')}${y ? flR(0, y, 360, 400 - y, 0, '#d5c6ab') : ''}`;
/** Grain d'un matériau vu en coupe. */
const flGrain = (x, y, w, h, c, n = 60, r = 2) =>
  Array.from({ length: n }, (_, i) =>
    flC(x + ((i * 83.7) % w), y + ((i * 47.3) % h), r + (i % 3) * 0.7, c)
  ).join('');
/** Cote horizontale ou verticale avec sa valeur. */
const flCote = (x1, y1, x2, y2, t, c = '#c62828') => {
  const v = Math.abs(x1 - x2) < 1,
    mx = (x1 + x2) / 2,
    my = (y1 + y2) / 2,
    w = t.length * 8 + 14;
  return `${flL(`M${x1} ${y1}L${x2} ${y2}${v ? `M${x1 - 7} ${y1}h14M${x1 - 7} ${y2}h14` : `M${x1} ${y1 - 7}v14M${x2} ${y1 - 7}v14`}`, c, 2.5)}${flR(mx - w / 2, my - 12, w, 24, 7, c)}${flT(mx, my + 5, t, 14, { c: '#fff' })}`;
};
/** Laine isolante : des bourrelets. */
const flLaine = (x, y, w, h, c = '#f3dd8e') =>
  `${flR(x, y + 8, w, h - 8, 6, c)}${Array.from({ length: Math.ceil(w / 22) }, (_, i) => flC(x + 11 + i * 22, y + 10 + (i % 2) * 4, 13, c)).join('')}${Array.from({ length: Math.ceil((w * h) / 520) }, (_, i) => flL(`M${x + 8 + ((i * 53) % Math.max(1, w - 24))} ${y + 14 + ((i * 31) % Math.max(1, h - 22))}q6 -6 12 0`, '#cda94a', 2)).join('')}`;
const flStop = (x, y, r = 24) =>
  `<g class="flm-pop">${flP(`M${x - r * 0.42} ${y - r}h${r * 0.84}l${r * 0.58} ${r * 0.58}v${r * 0.84}l${-r * 0.58} ${r * 0.58}h${-r * 0.84}l${-r * 0.58} ${-r * 0.58}v${-r * 0.84}z`, '#e53935', 'stroke="#fff" stroke-width="3"')}${flT(x, y + r * 0.24, 'STOP', r * 0.62, { c: '#fff' })}</g>`;

Object.assign(FILM_GP, {
  /** Boîte ancienne : deux fils gainés de tissu, sans terre. neuf : la ligne neuve arrive à côté */
  tissu(a) {
    const tresse = (x, c, y2) =>
      `${flL(`M${x} 400V${y2}`, '#0a1230', 19, 'opacity=".35"')}${flL(`M${x} 400V${y2}`, c, 16)}${flL(`M${x} 400V${y2}`, '#0a1230', 16, 'stroke-dasharray="3 7" opacity=".28"')}${flL(`M${x - 5} 400V${y2}`, '#fff', 2.4, 'stroke-dasharray="5 6" opacity=".5"')}`;
    return {
      fond: flPlatre(),
      pts: { L: [136, 128], N: [224, 128] },
      h: `${flC(180, 176, 122, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flC(180, 176, 122, '#6d5a44')}${flC(180, 176, 106, '#4d3f30')}${tresse(136, '#8a5a34', 190)}${tresse(224, '#77694f', 200)}${flL('M136 192V142', '#c8773a', 8)}${flL('M224 202V142', '#c8773a', 8)}${[
        [128, 214, 20],
        [142, 246, -30],
        [232, 226, 40],
        [216, 262, -15]
      ]
        .map(([x, y, r]) => flR(x, y, 9, 5, 1, '#b8956a', `transform="rotate(${r} ${x} ${y})"`))
        .join(
          ''
        )}${flGrain(112, 268, 140, 22, '#a5835a', 26, 1.6)}${a.terre === 0 ? `${flC(180, 96, 17, 'none', 'stroke="#ffcf1a" stroke-width="3.5" stroke-dasharray="6 5"')}${flT(180, 102, '?', 18, { c: '#ffcf1a' })}` : ''}${a.lab ? flLab(180, 332, a.lab, a.lx || 136, a.ly || 232) : ''}`
    };
  },
  /** Moulure en applique, du plafond à la prise, vue de face et en coupe */
  moulure(a) {
    return {
      fond: flPlatre(330),
      pts: {},
      h: `${flR(0, 322, 360, 12, 0, '#fff')}${flR(60, 0, 26, 246, 3, '#fff', 'stroke="#b9bfcc" stroke-width="2"')}${flL('M73 0v244', '#dfe4ec', 3)}${flR(38, 240, 70, 70, 10, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${flC(73, 275, 24, '#e6eaf2', 'stroke="#c3c9d6"')}${flC(64, 278, 3.4, '#1b2233')}${flC(82, 278, 3.4, '#1b2233')}${flC(73, 264, 3.4, 'url(#gMe)')}${flC(238, 160, 96, '#0a1230', 'opacity=".16" transform="translate(4,6)"')}${flC(238, 160, 96, '#f6f8fb', 'stroke="#14204a" stroke-width="3"')}${flL('M100 120L158 132', '#14204a', 2.5, 'stroke-dasharray="5 5"')}${flP('M172 212V132q0 -14 14 -14h104q14 0 14 14v80z', '#fff', 'stroke="#8b93a3" stroke-width="5"')}${flR(160, 212, 156, 12, 2, '#c9b594')}${[
        [206, FLC.L],
        [238, FLC.N],
        [270, 'T']
      ]
        .map(
          ([x, c]) =>
            `${flC(x, 176, 14, c === 'T' ? '#2e9d57' : c, 'stroke="#0a1230" stroke-opacity=".4" stroke-width="2"')}${c === 'T' ? flL(`M${x - 9} 168l18 16`, '#ffe14d', 6) : ''}${flC(x, 176, 5.5, '#d98849')}`
        )
        .join(
          ''
        )}${flT(238, 108, 'en coupe', 13, { c: '#4b5a78' })}${a.lab ? flLab(200, 354, a.lab, null) : ''}`
    };
  },
  /** Gaine dans la cloison. e : bloque, ouvre, passe. L'aiguille arrive de la gauche */
  gaine(a, te = 9) {
    const u = a.e === 'passe' ? aClamp((te - 0.6) / 1.6) : 1,
      bout = a.e === 'passe' ? 30 + u * 350 : 196,
      ouv = a.e !== 'bloque';
    return {
      fond: `${flPlatre()}${flGrain(0, 40, 360, 320, '#d7c7aa', 90)}`,
      pts: { p: [196, 186] },
      h: `${ouv ? `${flR(148, 116, 120, 140, 8, '#a98f68')}${flR(156, 124, 104, 124, 4, '#8a744f')}` : ''}${flL(`M-10 186H150Q176 186 ${ouv ? '190 186' : '186 194'}`, '#4a5262', 34)}${flL(`M${ouv ? 190 : 210} ${ouv ? 186 : 194}Q226 186 250 186H370`, '#4a5262', 34)}${flL('M-10 186H150M250 186H370', '#7d879b', 34, 'stroke-dasharray="3 6" opacity=".6"')}${ouv ? `${flL('M156 186H252', '#4a5262', 34)}${flL('M156 186H252', '#8e98ab', 34, 'stroke-dasharray="3 6" opacity=".6"')}${[158, 250].map(x => flR(x - 13, 164, 26, 44, 5, '#39435c', 'stroke="#0a1230" stroke-width="1.5"')).join('')}` : `${flP('M170 172q28 30 56 0l-6 44q-22 -20 -44 0z', '#39435c')}${!a.vis ? '' : `${flR(188, 96, 20, 10, 2, 'url(#gMe)', 'stroke="#6b7384"')}${flP('M193 106h10v74l-5 12l-5 -12z', 'url(#gMe)', 'stroke="#6b7384" stroke-width="1.5"')}${Array.from({ length: 7 }, (_, i) => flL(`M191 ${114 + i * 9}l14 5`, '#6b7384', 1.8)).join('')}`}`}${flL(`M-10 186H${bout - 10}`, '#ffcf1a', 7)}${flR(bout - 12, 180, 20, 12, 5, '#c98b1a')}${a.e === 'bloque' ? flEcl(210, 210, 24) : ''}${a.cote ? flCote(8, 268, 196, 268, a.cote) : ''}${a.lab ? flLab(180, 330, a.lab, a.cote ? null : 198, 210) : ''}`
    };
  },
  /** Mur porteur en béton armé, entamé */
  beton(a) {
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#ece6da')}`,
      pts: {},
      h: `${flP('M58 92l26 -14l64 10l70 -12l56 14l24 30l-6 66l10 54l-34 26l-78 -6l-70 10l-58 -22l-8 -58l10 -48z', '#8e959f', 'stroke="#6d747e" stroke-width="3"')}${flGrain(78, 100, 210, 146, '#a9b0b9', 60, 2.6)}${flGrain(80, 106, 206, 136, '#757c86', 40, 2)}${[128, 206].map(y => `${flL(`M66 ${y}H292`, '#5a3b26', 15)}${flL(`M66 ${y}H292`, '#a8653a', 11)}${flL(`M66 ${y}H292`, '#6e3f22', 11, 'stroke-dasharray="3 9"')}`).join('')}${flL('M180 88V256', '#5a3b26', 13)}${flL('M180 88V256', '#a8653a', 9)}${flL('M180 88V256', '#6e3f22', 9, 'stroke-dasharray="3 9"')}${a.stop ? flStop(300, 82, 32) : flEcl(180, 128, 30)}${a.lab ? flLab(180, 322, a.lab, 236, 212) : ''}`
    };
  },
  /** Plinthe électrique ouverte : deux compartiments séparés */
  plinthe(a) {
    return {
      fond: flPlatre(300),
      pts: {},
      h: `${flR(-10, 118, 380, 150, 8, '#0a1230', 'opacity=".16" transform="translate(0,7)"')}${flR(-10, 118, 380, 150, 6, '#f7f9fc', 'stroke="#aab2c2" stroke-width="3"')}${flR(-10, 184, 380, 10, 0, '#aab2c2')}${[138, 154, 170].map((y, i) => (i < 2 ? flFil(`M-10 ${y}H370`, [FLC.L, FLC.N][i], 11) : flFil(`M-10 ${y}H370`, 'T', 11))).join('')}${flL('M-10 228H370', '#0a1230', 17, 'opacity=".3"')}${flL('M-10 228H370', '#dfe4ec', 14)}${flL('M-10 224H370', '#fff', 3)}${flT(76, 252, 'réseau, télé', 13, { c: '#4b5a78' })}${flT(70, 110, 'courant fort', 13, { c: '#4b5a78' })}${flR(0, 290, 360, 12, 0, '#a98a63')}${a.lab ? flLab(196, 338, a.lab, 250, 190) : ''}`
    };
  },
  /** Plaques grises d'un vieux plafond ; labo : l'échantillon étiqueté */
  amiante(a) {
    if (a.labo)
      return {
        fond: `${flR(0, 0, 360, 400, 0, '#dfe6ef')}${flR(0, 286, 360, 114, 0, '#b7c2d0')}`,
        pts: {},
        h: `${flR(92, 60, 176, 220, 10, '#0a1230', 'opacity=".16" transform="translate(4,7)"')}${flR(92, 60, 176, 220, 10, '#ffffff', 'fill-opacity=".72" stroke="#8fa0b8" stroke-width="3"')}${flR(92, 60, 176, 26, 8, '#8fa0b8')}${flP('M126 226l22 -34l40 -8l34 20l-8 30l-44 10z', '#8e959f', 'stroke="#5f6670" stroke-width="2.5"')}${flL('M140 214l30 -12M158 226l34 -14M176 206l28 10', '#c3c9d1', 2.4)}${flR(108, 102, 144, 62, 5, '#fffef4', 'stroke="#c4a83a" stroke-width="2"')}${flT(180, 124, 'Prélèvement 1', 14)}${flT(180, 146, a.res || 'en analyse', 16, { c: a.res ? '#c62828' : '#4b5a78' })}${a.lab ? flLab(180, 336, a.lab, null) : ''}`
      };
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#c9ced6')}`,
      pts: {},
      h: `${[0, 1].map(j => [0, 1].map(i => `${flR(8 + i * 176, 30 + j * 128, 168, 120, 3, i + j === 1 ? '#a4aab2' : '#9aa1aa', 'stroke="#7b828c" stroke-width="2.5"')}${Array.from({ length: 26 }, (_, k) => flL(`M${18 + i * 176 + ((k * 43) % 140)} ${42 + j * 128 + ((k * 29) % 98)}l${6 + (k % 4) * 3} ${(k % 3) * 3 - 3}`, k % 2 ? '#c3c8cf' : '#858c96', 1.8)).join('')}${flC(18 + i * 176, 40 + j * 128, 3.5, '#5f6670')}${flC(166 + i * 176, 40 + j * 128, 3.5, '#5f6670')}`).join('')).join('')}${flP('M176 164l34 30l-8 22l26 24l-30 14l-28 -30l10 -26z', '#6d747e', 'stroke="#555c66" stroke-width="2"')}${Array.from({ length: 12 }, (_, k) => flL(`M${188 + ((k * 7) % 26)} ${196 + ((k * 11) % 40)}l${10 + (k % 3) * 4} ${8 - (k % 4) * 5}`, '#dfe3e8', 1.6)).join('')}${flT(92, 24, 'garage, 1972', 13, { c: '#39435c' })}${a.stop ? flStop(300, 96, 34) : ''}${a.lab ? flLab(180, 338, a.lab, 210, 226) : ''}`
    };
  },
  /** Salle de bains vue de dessus : la douche, les volumes, la prise. x : distance de la prise à la douche, en cm */
  volumes(a) {
    const E = 1.62, // points par centimètre
      x0 = 122,
      px = x0 + a.x * E;
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#e8eef5')}${Array.from({ length: 9 }, (_, i) => flL(`M${i * 45} 60V330M0 ${60 + i * 34}H360`, '#d3dce8', 1.5)).join('')}`,
      pts: {},
      h: `${flR(0, 46, 360, 16, 0, '#8b93a3')}${flR(0, 62, 16, 270, 0, '#8b93a3')}${flR(x0, 62, 60 * E, 220, 0, '#ff9d3c', 'opacity=".42"')}${flL(`M${x0 + 60 * E} 62V282`, '#e8590c', 3, 'stroke-dasharray="8 6"')}${flR(16, 62, x0 - 16, 190, 4, '#ffffff', 'stroke="#8fa0b8" stroke-width="3"')}${flR(24, 70, x0 - 32, 174, 4, '#5aa7e8', 'opacity=".35"')}${flC(68, 158, 9, '#8fa0b8')}${flC(68, 158, 4, '#5b6780')}${flC(68, 88, 13, '#c3ccd9', 'stroke="#8fa0b8" stroke-width="2"')}${flT(68, 214, 'douche', 14, { c: '#23407c' })}${flT(68, 232, 'volume 1', 12, { c: '#23407c' })}${flT(x0 + 30 * E, 232, 'volume 2', 14, { c: '#8a3b06' })}${flT(306, 232, 'hors', 14, { c: '#1f7a43' })}${flT(306, 249, 'volume', 14, { c: '#1f7a43' })}${flR(px - 15, 44, 30, 30, 5, a.x < 60 ? '#e53935' : '#1f9d55', 'stroke="#fff" stroke-width="3"')}${flC(px - 5, 60, 2.6, '#fff')}${flC(px + 5, 60, 2.6, '#fff')}${flCote(x0, 116, px, 116, a.x + ' cm', a.x < 60 ? '#c62828' : '#1f7a43')}${flL(`M${px} 76V108`, a.x < 60 ? '#c62828' : '#1f7a43', 2, 'stroke-dasharray="4 4"')}${a.lab ? flLab(180, 322, a.lab, null) : ''}`
    };
  },
  /** Spot encastré en coupe. e : nu (la laine touche), capot */
  spot(a) {
    const cap = a.e === 'capot';
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#3b3630')}${flR(0, 236, 360, 164, 0, '#fbf3e2')}`,
      pts: {},
      h: `${flLaine(-6, 70, 372, 152)}${cap ? `${flP('M104 224V130q0 -36 76 -36t76 36v94z', '#fbf3e2')}${flP('M104 224V132q0 -34 76 -34t76 34v92z', '#d9dee6', 'stroke="#6b7384" stroke-width="5"')}${flT(180, 128, 'capot', 14, { c: '#39435c' })}` : `${flC(180, 176, 74, '#ff5a1f', 'opacity=".28"')}${flC(180, 176, 50, '#ff3b1f', 'opacity=".38"')}${flFume(168, 112)}`}${flR(-6, 220, 142, 20, 0, '#efe7d6', 'stroke="#b9ad95" stroke-width="1.5"')}${flR(224, 220, 142, 20, 0, '#efe7d6', 'stroke="#b9ad95" stroke-width="1.5"')}${flP('M146 222V170q0 -14 14 -14h40q14 0 14 14v52z', 'url(#gMe)', 'stroke="#6b7384" stroke-width="2"')}${[168, 178, 188].map(y => flL(`M148 ${y}h64`, '#6b7384', 2)).join('')}${flR(126, 236, 108, 12, 5, '#fff', 'stroke="#b9bfcc" stroke-width="2"')}${flP('M150 248h60l54 92h-168z', '#ffe27a', 'opacity=".45"')}${flFil(cap ? 'M200 156Q214 140 236 138H370' : 'M200 156Q220 130 260 128H370', FLC.L, 9)}${a.lab ? flLab(180, 366, a.lab, null) : ''}`
    };
  },
  /** Tranchée vue en coupe. p : profondeur (cm), jaune : grillage de gaz découvert, plein : câble, sable et grillage rouge */
  tranchee(a) {
    const E = 2.7,
      y0 = 76,
      fd = y0 + a.p * E;
    return {
      fond: `${flR(0, 0, 360, y0, 0, '#bfe3f7')}${flR(0, y0, 360, 400 - y0, 0, '#8f6845')}${flGrain(0, y0 + 14, 360, 300, '#7a5636', 90, 2.6)}${flGrain(6, y0 + 20, 350, 300, '#a98058', 60, 2.2)}${flP(`M0 ${y0 - 6}h360v14h-360z`, '#6ea84f')}`,
      pts: {},
      h: `${flP(`M108 ${y0 - 7}h146l-10 ${fd - y0 + 7}h-126z`, '#5d4128')}${flP(`M108 ${y0 - 7}h146l-10 ${fd - y0 + 7}h-126z`, '#0a1230', 'opacity=".18"')}${
        a.plein
          ? `${flP(`M121 ${fd - 58}h118l-3 58h-112z`, '#e3cb90')}${flGrain(124, fd - 54, 108, 48, '#c9ae6d', 34, 1.6)}${flL(`M112 ${y0 + (a.p - 20) * E}h134`, '#e53935', 8, 'stroke-dasharray="12 6"')}${flC(181, fd - 24, 19, '#b3261e')}${flC(181, fd - 24, 14, '#e8ecf3')}${[
              [175, -28, FLC.L],
              [187, -28, FLC.N],
              [181, -18, '#2e9d57']
            ]
              .map(([x, d, c]) => flC(x, fd + d, 4.6, c))
              .join('')}`
          : ''
      }${a.jaune ? `${flL(`M96 ${fd - 6}q46 -9 86 0t88 -2`, '#ffd21f', 12)}${flL(`M96 ${fd - 6}q46 -9 86 0t88 -2`, '#c79400', 12, 'stroke-dasharray="3 9" opacity=".6"')}${flR(160, fd - 62, 9, 56, 3, '#b98b63', 'transform="rotate(16 164 ' + (fd - 10) + ')"')}${flEcl(206, fd - 16, 20)}` : ''}${flCote(64, y0, 64, fd, a.p + ' cm', a.jaune ? '#c62828' : '#1f7a43')}${a.plein ? flCote(304, y0 + (a.p - 20) * E, 304, fd - 24 + 0, '20 cm', '#23407c') : ''}${a.stop ? flStop(312, 120, 30) : ''}${a.lab ? flLab(180, 360, a.lab, null) : ''}`
    };
  },
  /** Chute de tension dans un long câble. L : longueur, v : volts à l'arrivée, s : section */
  long(a) {
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#cfe6f4')}${flR(0, 232, 360, 168, 0, '#8bb86d')}`,
      pts: {},
      h: `${flR(14, 146, 78, 88, 3, '#f4e8d2')}${flP('M4 150l49 -40l49 40z', '#b8523a')}${flR(38, 184, 28, 50, 2, '#2f6a4f')}${flR(286, 180, 58, 54, 2, '#a5744a')}${flP('M278 184l37 -26l37 26z', '#6a4a30')}${flL('M92 250H300', '#0a1230', a.s * 3 + 7, 'opacity=".25" transform="translate(0,4)"')}${flL('M92 250H300', a.ok ? '#1f9d55' : '#e8590c', a.s * 3 + 4)}${flCote(92, 290, 300, 290, a.L, '#23407c')}${flR(18, 70, 84, 34, 10, '#fff')}${flT(60, 93, '230 V', 17)}${flR(262, 112, 88, 34, 10, a.ok ? '#d9f2e1' : '#fde0d8')}${flT(306, 135, a.v, 17, { c: a.ok ? '#1f7a43' : '#c62828' })}${flR(134, 178, 120, 34, 10, '#14204a')}${flT(194, 201, a.t, 16, { c: '#fff' })}${a.lab ? flLab(180, 350, a.lab, null) : ''}`
    };
  },
  /** Une rangée sans étiquettes. n : nombre de circuits déjà identifiés, faux : numéro du disjoncteur trop fort */
  muet(a) {
    const N = ['Cuisine', 'Séjour', 'Four', 'Lave-l.', 'Lumière', 'Chambre'],
      C = ['20', '20', '20', '20', a.corr ? '16' : '32', '20'];
    return {
      pts: { d: [246, 176] },
      h: `${flR(8, 78, 344, 206, 10, '#0a1230', 'opacity=".16" transform="translate(3,6)"')}${flR(8, 78, 344, 206, 10, '#f3f6fa', 'stroke="#b7c0d0" stroke-width="2"')}${flR(8, 160, 344, 26, 0, 'url(#gMe)')}${N.map(
        (n, i) => {
          const x = 19 + i * 54,
            ok = i < a.n,
            f = a.faux === i;
          return `${flR(x, 100, 50, 118, 4, 'url(#gGr)', `stroke="${f ? '#e53935' : '#aeb0ae'}" stroke-width="${f ? 4 : 1.2}"`)}${flT(x + 25, 128, 'C' + C[i], 17, { c: f && !a.corr ? '#c62828' : '#14204a' })}${flR(x + 14, 140, 22, 46, 4, 'url(#gDk)')}${flR(x + 16, a.off === i ? 164 : 143, 18, 20, 3, 'url(#gLv)')}${flR(x, 228, 50, 34, 4, ok ? '#fff' : '#ffe9b0', `stroke="${ok ? '#1f9d55' : '#d69a35'}" stroke-width="2"`)}${flT(x + 25, 250, ok ? n : '?', ok ? 11.5 : 18, { c: ok ? '#14204a' : '#8a5a06' })}`;
        }
      ).join('')}${a.lab ? flLab(180, 334, a.lab, a.lx || null, 226) : ''}`
    };
  },
  /** Boîte d'interrupteur et module connecté. e : sans (pas de neutre), plafond (module au point lumineux) */
  module(a) {
    const pla = a.e === 'plafond';
    return {
      fond: pla ? `${flR(0, 0, 360, 400, 0, '#f1e2c9')}${flR(0, 0, 360, 54, 0, '#fff')}` : flPlatre(),
      pts: { L: [104, 126], N: [256, 126], S: [180, 126] },
      h: `${flC(180, 184, 140, '#0a1230', 'opacity=".16" transform="translate(4,6)"')}${flC(180, 184, 140, '#39435c')}${flC(180, 184, 126, '#4d5876')}${flFil(pla ? 'M104 0V120' : 'M104 400V240Q104 200 104 150', FLC.L, 12)}${pla ? flFil('M256 0V120', FLC.N, 12) : ''}${flFil(pla ? 'M180 400V262' : 'M250 400V300Q250 246 214 232Q180 220 180 150', FLC.R, 12)}${flR(86, 100, 188, 120, 14, '#ffffff', 'stroke="#b9c2d2" stroke-width="2.5"')}${[
        ['L', 104],
        ['S', 180],
        ['N', 256]
      ]
        .map(([t, x]) => `${flVis(x, 126, 12)}${flT(x, 156, t, 14)}`)
        .join(
          ''
        )}${flL('M168 196q12 -12 24 0M160 188q20 -20 40 0', '#2457c5', 4)}${flC(180, 203, 3.6, '#2457c5')}${pla ? '' : `${flC(256, 126, 23, 'none', 'class="flm-ko"')}${flT(256, 250, 'rien', 15, { c: '#ffcf1a' })}`}${a.lab ? flLab(180, 350, a.lab, null) : ''}`
    };
  },
  /** Deux volets. e : para (l'un renvoie du courant à l'autre), relais */
  volets(a, te = 9) {
    const r = a.e === 'relais',
      b = Math.sin(te * 5) * 4,
      V = (x, n, d) =>
        `${flR(x, 58, 112, 124, 4, '#fff')}${flR(x + 7, 65, 98, 110, 2, '#a9d8f2')}${Array.from({ length: n }, (_, i) => flR(x + 7, 65 + d + i * 11, 98, 10, 1.5, '#dfe4ec', 'stroke="#aab2c2" stroke-width="1"')).join('')}${flR(x - 4, 44, 120, 22, 6, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${flT(x + 56, 60, 'M', 14)}`;
    return {
      fond: flR(0, 0, 360, 400, 0, '#f1e2c9'),
      pts: {},
      h: `${V(32, 9, 0)}${V(216, r ? 9 : 4, r ? 0 : b)}${flFil('M88 182V214Q88 226 110 226H164', FLC.R, 9)}${flFil('M272 182V214Q272 226 250 226H196', FLC.R, 9)}${
        r
          ? `${[88, 272].map(x => `${flR(x - 32, 196, 64, 42, 6, '#23407c', 'stroke="#14204a" stroke-width="2"')}${flT(x, 222, 'relais', 14, { c: '#fff' })}`).join('')}`
          : `<g class="flm-gou">${flL('M92 206H268', '#e53935', 6, 'stroke-dasharray="11 8"')}${flP('M268 196l18 10l-18 10z', '#e53935')}</g>`
      }${flR(150, 226, 60, 78, 8, '#fff', 'stroke="#b9bfcc" stroke-width="2.5"')}${flP('M180 238l12 17h-24z', '#14204a')}${flP('M180 292l12 -17h-24z', '#14204a')}${a.lab ? flLab(180, 350, a.lab, null) : ''}`
    };
  },
  /** Le sol vu à la caméra thermique. ok : l'emplacement choisi */
  thermo(a) {
    const T = [56, 104, 152, 200, 248, 296];
    return {
      fond: '#1a2036',
      pts: {},
      h: `${flR(14, 34, 332, 280, 26, '#0a1230', 'opacity=".3" transform="translate(4,8)"')}${flR(14, 34, 332, 280, 26, '#2b3247', 'stroke="#0a1230" stroke-width="3"')}${flR(28, 48, 304, 220, 8, '#3a1d6e')}<g clip-path="url(#flthc)"><clipPath id="flthc"><rect x="28" y="48" width="304" height="220" rx="8"/></clipPath>${[
        ['#7a2a8c', 40],
        ['#c93b6a', 27],
        ['#ff7a2f', 15],
        ['#ffe27a', 6]
      ]
        .map(([c, w]) =>
          flL(
            `M${T.map((x, i) => (i % 2 ? `${x} 300L${x} 90` : `${x} 90L${x} 300`)).join('L')}`,
            c,
            w,
            'stroke-linejoin="round"'
          )
        )
        .join(
          ''
        )}</g>${a.ok ? `${flC(176, 170, 14, 'none', 'stroke="#fff" stroke-width="4"')}${flL('M176 146v14M176 180v14M152 170h14M186 170h14', '#fff', 4)}` : ''}${flT(60, 296, '21 °C', 14, { c: '#b9a6ff' })}${flT(300, 296, '34 °C', 14, { c: '#ffe27a' })}${flR(100, 284, 160, 14, 7, 'url(#flthg)')}<defs><linearGradient id="flthg"><stop offset="0" stop-color="#3a1d6e"/><stop offset=".5" stop-color="#ff7a2f"/><stop offset="1" stop-color="#ffe27a"/></linearGradient></defs>${a.lab ? flLab(180, 356, a.lab, null) : ''}`
    };
  },
  /** Traversée d'un mur coupe-feu, en coupe. e : trou, bouche */
  coupefeu(a) {
    const o = a.e === 'trou';
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#cfd6e0')}${flR(0, 320, 360, 80, 0, '#8c98a8')}`,
      pts: {},
      h: `${flR(116, 20, 128, 304, 0, '#9aa3b0')}${flGrain(122, 26, 116, 292, '#b3bbc6', 70, 2.6)}${flGrain(122, 30, 116, 286, '#7f8895', 40, 2)}${flR(116, 142, 128, 72, 0, o ? '#39435c' : '#c2503f')}${o ? '' : flGrain(120, 146, 120, 64, '#d9776a', 40, 2.4)}${o ? `<g class="flm-fum">${flL('M58 116q30 40 62 58t120 4t74 -56', '#5b6472', 15, 'opacity=".5"')}${flL('M50 156q40 34 80 28t110 -4t84 -40', '#7d8694', 11, 'opacity=".5"')}</g>${flP('M30 196q-16 -30 6 -52q0 18 10 22q4 -26 -4 -44q36 20 32 60q8 -4 8 -16q16 30 -6 52q-24 14 -46 -22z', '#ff7a2f')}${flP('M44 204q-8 -18 8 -32q2 16 10 20q8 14 -4 22q-10 4 -14 -10z', '#ffe27a')}` : ''}${flL('M-10 178H370', '#0a1230', 26, 'opacity=".3" transform="translate(0,5)"')}${flL('M-10 178H370', '#1b2136', 24)}${flL('M-10 172H370', '#5b6780', 4)}${flR(130, 44, 100, 48, 5, '#fff', 'stroke="#c62828" stroke-width="3"')}${flT(180, 64, 'MUR', 13, { c: '#c62828' })}${flT(180, 82, 'coupe-feu 2 h', 13, { c: '#c62828' })}${o ? '' : `${flR(132, 226, 96, 46, 4, '#fffef4', 'stroke="#c4a83a" stroke-width="2"')}${flT(180, 245, 'Rebouché', 12)}${flT(180, 262, 'produit, date', 12, { c: '#4b5a78' })}`}${a.lab ? flLab(180, 354, a.lab, null) : ''}`
    };
  },
  /** Combles. e : cache (dominos sous la laine), boite (boîte fixée, accessible) */
  comble(a) {
    const b = a.e === 'boite';
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#4a3c30')}${flP('M0 0h360v40L180 -60L0 40z', '#6a5442')}${Array.from({ length: 5 }, (_, i) => flL(`M${180 + (i - 2) * 86} 0L${180 + (i - 2) * 132} 130`, '#8a6a4c', 15)).join('')}`,
      pts: {},
      h: `${flLaine(-8, 196, 376, 140)}${b ? '' : `${flP('M96 232q84 -44 168 0q24 40 -10 66q-74 26 -150 0q-30 -28 -8 -66z', '#8a6a4c')}${flP('M104 236q76 -36 152 0q20 34 -8 56q-68 20 -136 0q-26 -24 -8 -56z', '#5b4632')}`}${flR(-10, 118, 380, 32, 2, '#a97c50', 'stroke="#6d4c2c" stroke-width="2"')}${flL('M0 128h360M0 140h360', '#93683f', 1.6)}${
        b
          ? `${flFil('M-10 172H70Q104 172 116 150', FLC.L, 9)}${flFil('M370 172H290Q256 172 244 150', FLC.L, 9)}${flR(110, 84, 140, 92, 12, '#0a1230', 'opacity=".2" transform="translate(3,5)"')}${flR(110, 84, 140, 92, 12, '#e6e9ef', 'stroke="#8b93a3" stroke-width="3"')}${[126, 234].map(x => [98, 162].map(y => flC(x, y, 5, 'url(#gMe)')).join('')).join('')}${flR(134, 112, 92, 36, 4, '#fffef4', 'stroke="#c4a83a" stroke-width="2"')}${flT(180, 135, 'Éclairage', 15)}`
          : `${flFil('M-10 262H96Q130 262 140 264', FLC.L, 10)}${flFil('M370 254H266Q232 254 222 262', FLC.L, 10)}${flFil('M-10 282H100Q130 284 142 282', FLC.N, 10)}${flFil('M370 278H262Q236 280 220 282', FLC.N, 10)}${flR(138, 250, 86, 46, 6, '#e9e2cf', 'stroke="#8a7c5a" stroke-width="2"')}${flSuie(168, 262, 30)}${flL('M146 246q34 -12 70 6M142 300q40 10 82 -6', '#2b2f3a', 11, 'opacity=".85"')}`
      }${a.lab ? flLab(180, 366, a.lab, null) : ''}`
    };
  },
  /** Transformateur de commande 400 / 24 V */
  trafo(a) {
    return {
      pts: { p1: [104, 84], p2: [180, 84], a: [220, 252], b: [276, 252] },
      h: `${flFil('M104 0V84', '#3a2b22', 11)}${flFil('M180 0V84', '#8a8f99', 11)}${flFil('M220 400V252', '#d32f2f', 9)}${flFil('M276 400V252', '#1b2136', 9)}${flR(52, 62, 256, 212, 14, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(52, 62, 256, 212, 14, 'url(#gDk)', 'stroke="#0a1230" stroke-width="2"')}${flVis(104, 84, 12)}${flVis(180, 84, 12)}${flVis(220, 252, 12)}${flVis(276, 252, 12)}${flR(76, 110, 208, 116, 8, '#c8773a')}${Array.from({ length: 11 }, (_, i) => flL(`M${86 + i * 19} 112V224`, '#9c5422', 5)).join('')}${flR(112, 144, 136, 48, 6, '#fff')}${flT(180, 164, '400 V / 24 V', 16)}${flT(180, 183, a.p || '63 VA', 13, { c: '#4b5a78' })}${a.lab ? flLab(180, 334, a.lab, null) : ''}`
    };
  },
  /** Le bord d'une piscine en coupe. x : distance du transformateur au bassin, en m */
  piscine(a) {
    const E = 46,
      b = 96,
      px = b + a.x * E;
    return {
      fond: `${flR(0, 0, 360, 230, 0, '#bfe3f7')}${flR(0, 230, 360, 170, 0, '#c9b28a')}${flGrain(0, 250, 360, 140, '#b59d74', 60, 2.4)}`,
      pts: {},
      h: `${flR(b, 116, 2 * E, 114, 0, '#ff7a2f', 'opacity=".36"')}${flR(b + 2 * E, 116, 1.5 * E, 114, 0, '#ffcf1a', 'opacity=".42"')}${flT(b + E, 138, 'volume 1', 13, { c: '#8a3b06' })}${flT(b + 2.75 * E, 138, 'vol. 2', 13, { c: '#6b5204' })}${flP(`M0 240h${b}v112H0z`, '#3aa0e6')}${flL(`M0 248q12 -8 24 0t24 0t24 0t${b - 72} 0`, '#d8f1ff', 4)}${flR(b, 226, 360 - b, 12, 0, '#efe3cb', 'stroke="#a98f68" stroke-width="1.5"')}${flC(b - 8, 300, 17, 'url(#gMe)', 'stroke="#6b7384" stroke-width="2"')}${flC(b - 8, 300, 10, '#fff6c9')}${flP(`M${b - 16} 290L0 262v78l${b - 16} -28z`, '#fff6c9', 'opacity=".5"')}${flL(`M${b + 8} 300Q${b + 30} 300 ${b + 30} 274Q${b + 30} 258 ${b + 50} 258H${px - 8}Q${px} 258 ${px} 230`, '#1b2136', a.gros ? 9 : 5)}${flR(px - 25, 178, 50, 50, 6, a.x >= 3.5 ? '#1f9d55' : '#e53935', 'stroke="#fff" stroke-width="3"')}${flT(px, 199, '230', 13, { c: '#fff' })}${flT(px, 216, '12 V', 13, { c: '#fff' })}${flCote(b, 84, px, 84, fr(a.x, a.x % 1 ? 1 : 0) + ' m', a.x >= 3.5 ? '#1f7a43' : '#c62828')}${a.lab ? flLab(180, 374, a.lab, null) : ''}`
    };
  },
  /** Le sol et la prise de terre. e : roche (le piquet bute), boucle (cuivre nu en tranchée) */
  sol(a) {
    const r = a.e === 'roche';
    return {
      fond: `${flR(0, 0, 360, 118, 0, '#cfe6f4')}${flR(0, 118, 360, 282, 0, '#8f6845')}${flGrain(0, 132, 360, 90, '#7a5636', 60, 2.6)}${flP('M0 232l50 -18l66 14l58 -20l70 18l56 -14l60 20v170h-360z', '#8b93a0')}${Array.from({ length: 9 }, (_, i) => flL(`M${20 + i * 40} ${258 + ((i * 37) % 90)}l26 10l10 20`, '#6d747e', 3)).join('')}${flP('M0 112h360v13h-360z', '#6ea84f')}`,
      pts: { a: [292, 92], b: [292, 60] },
      h: `${
        r
          ? `${flR(172, 64, 15, 150, 4, 'url(#gCu)', 'stroke="#6e3a14" stroke-width="2"')}${flP('M172 212h15l-3 10h-9z', '#6e3a14')}${flEcl(180, 214, 26)}${flP('M128 28h58v30h-58z', '#5b6780', 'stroke="#2f3b52" stroke-width="2"')}${flR(186, 37, 66, 12, 5, '#b98b63')}${flCote(120, 118, 120, 214, '40 cm')}`
          : `${flL('M28 200H262Q292 200 292 170V104', '#4a2c14', 13, 'opacity=".5" transform="translate(0,3)"')}${flL('M28 200H262Q292 200 292 170V104', '#d98849', 10)}${flL('M28 200H262Q292 200 292 170V104', '#a85f27', 10, 'stroke-dasharray="3 6"')}${flR(264, 46, 56, 62, 7, '#e6e9ef', 'stroke="#8b93a3" stroke-width="2.5"')}${flVis(292, 60, 9)}${flVis(292, 92, 9)}${flR(286, 58, 12, 36, 3, 'url(#gCu)')}${flCote(28, 160, 262, 160, a.L || '15 m', '#23407c')}`
      }${a.lab ? flLab(180, 356, a.lab, null) : ''}`
    };
  },
  /** L'entrée d'une pièce vue de dessus. inv : la porte s'ouvre dans l'autre sens ; bon : l'interrupteur est déplacé */
  porte(a, te = 9) {
    const u = aClamp((te - 0.5) / 1.4),
      an = a.inv ? 88 * u : -88 * u,
      gx = a.inv ? 226 : 116,
      ix = a.bon ? 78 : 264;
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#ece2cf')}${Array.from({ length: 8 }, (_, i) => flL(`M0 ${90 + i * 40}H360`, '#dccfb6', 2)).join('')}`,
      pts: {},
      h: `${flR(0, 62, 114, 26, 0, '#8b93a3')}${flR(228, 62, 132, 26, 0, '#8b93a3')}${flL('M116 75H226', '#c9b594', 4, 'stroke-dasharray="7 6"')}<g transform="rotate(${-an} ${gx} 84)">${flR(a.inv ? gx - 110 : gx, 78, 110, 12, 3, '#b98b63', 'stroke="#7a5534" stroke-width="2"')}${flC(a.inv ? gx - 98 : gx + 98, 96, 5, '#ffcf1a', 'stroke="#7a5534"')}</g>${flC(gx, 84, 6, '#5b6780')}${flR(ix - 15, 84, 30, 13, 3, a.bon || !a.inv ? '#1f9d55' : '#e53935', 'stroke="#fff" stroke-width="2.5"')}${flL(`M${ix} 98v22`, a.bon || !a.inv ? '#1f7a43' : '#c62828', 3)}${flT(a.inv && !a.bon ? ix + 44 : ix, 138, 'interrupteur', 13, { c: a.bon || !a.inv ? '#1f7a43' : '#c62828' })}<g transform="translate(171,236)">${flC(0, 0, 25, '#23407c')}${flC(0, 0, 14, '#e0a57a')}${flP('M-13 -4a13 13 0 0 1 26 0z', '#4a3022')}${flL('M-20 -10L-26 -34M20 -10L26 -34', '#23407c', 10)}</g>${a.lab ? flLab(180, 330, a.lab, null) : ''}`
    };
  },
  /** Un lustre lourd. e : dcl (pendu au crochet de la boîte), solive (fixé au bois) */
  lustre(a, te = 9) {
    const s = a.e === 'solive',
      an = s ? 0 : Math.sin(te * 2.2) * 2.2;
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#f6ead6')}${flR(0, 0, 360, 82, 0, '#5b4632')}`,
      pts: { T: [180, 146] },
      h: `${flR(128, 0, 104, 74, 2, '#b98b5a', 'stroke="#7a5534" stroke-width="2"')}${flL('M136 18q44 -8 88 0M136 40q44 -8 88 0M136 58q44 -8 88 0', '#9c7040', 2)}${flR(0, 74, 360, 14, 0, '#fff', 'stroke="#c9bfab" stroke-width="1.5"')}${s ? `${flL('M160 20V98M200 20V98', 'url(#gMe)', 7)}${flR(142, 88, 76, 11, 3, 'url(#gMe)', 'stroke="#6b7384" stroke-width="1.5"')}` : `${flR(150, 72, 60, 24, 6, '#39435c')}${flEcl(212, 90, 18)}${flL('M150 82l-20 -10M210 82l22 -12', '#c9bfab', 2.5)}`}<g transform="rotate(${an} 180 98)">${flL('M180 98V160', '#8a6b22', 7)}${flC(180, 146, 12, 'url(#gBb)', 'stroke="#6d5320" stroke-width="2"')}${flP('M160 166h40l-8 78q-12 16 -24 0z', 'url(#gBb)', 'stroke="#6d5320" stroke-width="2.5"')}${[-1, 1].map(d => `${flL(`M${180 + d * 8} 226q${d * 62} 44 ${d * 88} -22`, '#b98f2e', 9)}${flL(`M${180 + d * 6} 210q${d * 34} 26 ${d * 50} -14`, '#b98f2e', 7)}${flP(`M${180 + d * 88 - 15} 206h30l-6 12h-18z`, 'url(#gBb)')}${flR(180 + d * 88 - 5, 172, 10, 34, 3, '#fff6dc')}${flP(`M${180 + d * 88} 152q9 12 0 20q-9 -8 0 -20z`, '#ffcf1a')}${flR(180 + d * 50 - 4, 166, 8, 28, 3, '#fff6dc')}`).join('')}${flC(180, 262, 10, '#cfe7f5', 'stroke="#8fb0c9" stroke-width="2"')}</g>${flR(264, 262, 78, 38, 10, '#14204a')}${flT(303, 287, '32 kg', 18, { c: '#ffcf1a' })}${a.lab ? flLab(180, 348, a.lab, null) : ''}`
    };
  }
});
