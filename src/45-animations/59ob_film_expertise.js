/** Gros plans propres au labo d'expertise (40-ateliers/39x), même convention que FILM_GP */
// ---------- dessins propres au labo (même convention que FILM_GP) ----------
Object.assign(FILM_GP, {
  /** Coupure générale sur un mur. h : hauteur écrite, ob : derrière un meuble */
  xagcp(a) {
    const y = a.ob ? 66 : 150;
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#ece2cf')}${flR(0, 344, 360, 56, 0, '#b98b63')}${flR(0, 336, 360, 9, 0, '#fff')}`,
      pts: {},
      h: `${flR(150, y, 74, 92, 8, '#f3f6fa', 'stroke="#9aa6bb" stroke-width="3"')}${flR(160, y + 10, 54, 20, 3, '#14204a')}${flT(187, y + 25, '45 A', 13, { c: '#fff' })}${flR(174, y + 40, 26, 38, 5, '#1f9d55')}${a.ob ? `${flR(120, 128, 136, 212, 6, '#8a5a34', 'stroke="#5c3a1e" stroke-width="3"')}${flL('M188 132V336', '#5c3a1e', 3)}${flC(178, 232, 5, '#ffcf1a')}${flC(198, 232, 5, '#ffcf1a')}` : ''}${flCote(296, 338, 296, y + 46, a.h, a.ob ? '#c62828' : '#1f7a43')}${a.lab ? flLab(130, 376, a.lab, null) : ''}`
    };
  },
  /** Différentiel, face avant. s : sensibilité, t : type */
  xddr(a) {
    return {
      pts: {},
      h: `${flR(0, 168, 360, 24, 0, 'url(#gMe)')}${flR(92, 60, 176, 240, 12, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(92, 60, 176, 240, 12, '#f7f9fc', 'stroke="#aab2c2" stroke-width="2.5"')}${flT(180, 100, '40 A', 26)}${flT(180, 134, a.s, 26, { c: a.ko ? '#c62828' : '#14703d' })}${flR(112, 154, 60, 66, 6, '#1b2440')}${flR(128, 162, 28, 32, 4, '#1f9d55')}${flR(188, 160, 58, 34, 6, '#ffcf1a', 'stroke="#8a6414" stroke-width="2"')}${flT(217, 183, 'T', 19)}${flT(180, 254, 'type ' + a.t, 21, { c: a.kt ? '#c62828' : '#14204a' })}${flT(180, 282, a.sur || '', 14, { c: '#4b5a78' })}${a.lab ? flLab(180, 340, a.lab, null) : ''}`
    };
  },
  /** Tableau vu à la caméra thermique. ch : une borne chaude */
  xtherm(a) {
    return {
      fond: apFond(),
      pts: {},
      h: `<g transform="translate(0,-14)">${AP_D.therm({ ch: a.ch, pl: 1, vis: 1, cx: a.ch ? 179 : 131, t: a.ch ? '78 °C' : '31 °C', eps: '0,95' })}</g>`
    };
  },
  /** Porte-fusible. e : fil (fil à recharger), cart (cartouche) */
  xfus(a) {
    return {
      pts: {},
      h:
        a.e === 'fil'
          ? `${flR(70, 70, 220, 220, 14, '#e9e3d6', 'stroke="#a59a84" stroke-width="3"')}${flR(96, 96, 168, 168, 10, '#d8cfbc')}${flVis(130, 130, 13)}${flVis(230, 230, 13)}${flL('M130 130Q190 140 176 184T230 230', '#d9853f', 5)}${flP('M150 170q30 -26 56 6q10 40 -24 44q-40 -6 -32 -50z', '#3a2a20', 'opacity=".42"')}${a.lab ? flLab(180, 330, a.lab, 180, 186) : ''}`
          : `${flR(100, 70, 160, 220, 14, '#f7f9fc', 'stroke="#aab2c2" stroke-width="3"')}${flT(180, 104, 'C16', 26)}${flR(146, 124, 68, 92, 8, '#1b2440')}${flR(158, 134, 44, 42, 6, '#1f9d55')}${flT(180, 256, '4 500 A', 16, { c: '#4b5a78' })}${a.lab ? flLab(180, 330, a.lab, null) : ''}`
    };
  },
  /** Luminaire au-dessus de la baignoire. ko : ampoule nue */
  xlum(a) {
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#dfeaf3')}${Array.from({ length: 9 }, (_, i) => flL(`M0 ${i * 44}H360M${i * 44} 0V400`, '#cbdae6', 1.5)).join('')}`,
      pts: {},
      h: `${flP('M40 290h280v34q0 40 -44 40H84q-44 0 -44 -40z', '#fff', 'stroke="#aab6c8" stroke-width="3"')}${flR(28, 276, 304, 20, 10, '#fff', 'stroke="#aab6c8" stroke-width="3"')}${flL('M300 276V190q0 -20 -26 -20', '#9aa6bb', 7)}${a.ko ? `${flL('M180 0V92', '#4a5262', 5)}${flR(166, 88, 28, 26, 5, '#1b2136')}${flC(180, 138, 27, '#ffe066', 'stroke="#a8842a" stroke-width="2.5"')}` : `${flR(116, 0, 128, 34, 10, '#f7f9fc', 'stroke="#9aa6bb" stroke-width="3"')}${flP('M126 34h108l-14 20h-80z', '#fff3b0')}${flT(180, 24, 'IPX5', 15)}${flR(252, 6, 22, 22, 3, 'none', 'stroke="#14204a" stroke-width="2.5"')}${flR(257, 11, 12, 12, 2, 'none', 'stroke="#14204a" stroke-width="2.5"')}`}${flCote(70, 276, 70, a.ko ? 166 : 54, a.ko ? '1,70 m' : '2,40 m', a.ko ? '#c62828' : '#1f7a43')}${a.lab ? flLab(180, 250, a.lab, null) : ''}`
    };
  },
  /** Tableau : capot et obturateurs. ko : barres visibles */
  xcapot(a) {
    return {
      pts: {},
      h: `${flR(24, 66, 312, 220, 14, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(24, 66, 312, 220, 14, '#f3f6fa', 'stroke="#b7c0d0" stroke-width="3"')}${[0, 1, 2, 3, 4].map(i => (a.ko && i > 2 ? `${flR(42 + i * 56, 102, 52, 148, 0, '#2a3148')}${flR(50 + i * 56, 110, 12, 132, 1, '#d9853f')}${flR(72 + i * 56, 110, 12, 132, 1, '#d9853f')}${flFil(`M${58 + i * 56} 242Q${66 + i * 56} 230 ${64 + i * 56} 214`, '#8b4513', 7)}` : i > 2 ? flR(42 + i * 56, 102, 52, 148, 3, '#dfe5ef', 'stroke="#b7c0d0" stroke-width="2"') : `${flR(42 + i * 56, 102, 52, 148, 4, '#fff', 'stroke="#aeb0ae" stroke-width="2"')}${flT(68 + i * 56, 130, ['C16', 'C20', 'C20'][i], 17)}${flR(56 + i * 56, 146, 24, 44, 5, '#1f9d55')}`)).join('')}${a.ko ? flEcl(238, 176, 26) : ''}${a.lab ? flLab(180, 334, a.lab, a.ko ? 238 : null, 176) : ''}`
    };
  },
  /** Prise. ko : enveloppe cassée */
  xprise(a) {
    return {
      fond: flPlatre(),
      pts: {},
      h: `${a.ko ? `${flC(180, 176, 84, '#2a2c33')}${flFil('M120 250Q130 200 158 182', '#8b4513', 9)}${flFil('M240 250Q232 206 206 184', FLC.N, 9)}${flR(150, 148, 62, 58, 8, '#d3d7de')}${flC(168, 176, 7, '#1b2136')}${flC(196, 176, 7, '#1b2136')}${flP('M92 88h176v60l-34 14l-20 -26l-30 12l-22 -10l-30 22l-40 -8z', '#fff', 'stroke="#b6c0d2" stroke-width="3"')}` : `<g transform="translate(180,176) scale(1.55)">${flR(-58, -60, 116, 116, 20, '#fff', 'stroke="#c2cad8" stroke-width="2"')}${flC(0, -2, 42, '#e3e8f1', 'stroke="#b6c0d2" stroke-width="2"')}${flC(-17, 0, 6.5, '#1b2136')}${flC(17, 0, 6.5, '#1b2136')}${flR(-4, -32, 8, 16, 4, '#d9a72a')}</g>`}${a.lab ? flLab(180, 340, a.lab, a.ko ? 158 : null, 184) : ''}`
    };
  },
  /** Plafond. Deux fils nus qui pendent */
  xnu(a) {
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#f6ead6')}${flR(0, 0, 360, 74, 0, '#fff')}`,
      pts: {},
      h: `${flC(180, 74, 30, '#2a2c33')}${flFil('M168 74Q150 130 146 176', '#8b4513', 10)}${flFil('M192 74Q214 126 216 172', FLC.N, 10)}${flL('M146 178L142 210', '#d98849', 6)}${flL('M216 174L222 206', '#d98849', 6)}${flEcl(142, 214, 20)}${a.lab ? flLab(180, 320, a.lab, 222, 206) : ''}`
    };
  },
  /** Conducteurs posés sans protection le long d'une plinthe */
  xfil(a) {
    return {
      fond: flPlatre(300),
      pts: {},
      h: `${flFil('M-10 250Q60 236 120 252T250 246T370 254', '#8b4513', 9)}${flFil('M-10 268Q60 254 120 270T250 264T370 272', FLC.N, 9)}${[60, 170, 290].map(x => `${flL(`M${x - 12} 276q12 -46 24 0`, '#8d97ab', 5)}`).join('')}${a.lab ? flLab(180, 160, a.lab, 170, 252) : ''}`
    };
  },
  /** Multiprises branchées l'une dans l'autre */
  xmulti(a) {
    return {
      fond: `${flR(0, 0, 360, 400, 0, '#ece2cf')}${flR(0, 260, 360, 140, 0, '#c9a878')}`,
      pts: {},
      h: `${[
        [40, 120],
        [130, 196],
        [40, 272]
      ]
        .map(
          ([x, y], i) =>
            `${flR(x, y, 190, 52, 14, '#0a1230', 'opacity=".2" transform="translate(3,6)"')}${flR(x, y, 190, 52, 14, i === 1 ? '#2b3247' : '#fff', 'stroke="#8d97ab" stroke-width="2.5"')}${[0, 1, 2, 3].map(k => flC(x + 30 + k * 43, y + 26, 16, i === 1 ? '#4a5262' : '#dfe5ef')).join('')}`
        )
        .join(
          ''
        )}${flL('M202 146C300 150 330 200 316 222', '#1b2136', 9)}${flL('M160 222C70 230 20 260 58 298', '#1b2136', 9)}${flL('M40 146H-10', '#1b2136', 9)}${[245, 288].map(x => flR(x - 13, 208, 26, 28, 5, '#1b2136')).join('')}${a.lab ? flLab(180, 78, a.lab, null) : ''}`
    };
  },
  /** Bornes d'un interrupteur. ko : le vert et jaune sert de phase */
  xcoul(a) {
    return {
      pts: {},
      h: `${flR(86, 70, 188, 150, 16, '#dfe5ef', 'stroke="#9aa6bb" stroke-width="3"')}${[0, 1].map(i => `${flFil(`M${136 + i * 88} 400V150`, i ? '#f57c00' : a.ko ? 'T' : '#8b4513', 15)}${flVis(136 + i * 88, 134, 17)}${flT(136 + i * 88, 104, ['L', 'retour'][i], 16)}`).join('')}${a.lab ? flLab(180, 300, a.lab, 136, 230) : ''}`
    };
  }
});
