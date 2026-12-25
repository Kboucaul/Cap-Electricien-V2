/**
 * Les appareils, un par un : les dessins.
 *
 * AP_D[id](s) dessine toute la scène (360 × 430) dans l'état s. Les nombres de s sont interpolés pendant les gestes
 * (pointes qui avancent, bouton qui tourne) ; les textes changent d'un coup.
 */
const apFond = (c = '#cbd8e4') =>
  `${flR(0, 0, 360, 430, 0, c)}${Array.from({ length: 11 }, (_, i) => flL(`M0 ${i * 40}H360`, '#ffffff', 1, 'opacity=".28"')).join('')}`;
/** Pointe de touche : bout en (x, y), cordon jusqu'en (fx, fy). a : inclinaison. */
const apPointe = (x, y, c, fx, fy, a = 0) => {
  const r = (a * Math.PI) / 180,
    bx = x - Math.sin(r) * 74,
    by = y + Math.cos(r) * 74,
    f = n => n.toFixed(1);
  return `${flL(`M${f(bx)} ${f(by)}C${f(bx)} ${f(by + 44)} ${f(fx)} ${f(fy - 46)} ${f(fx)} ${f(fy)}`, c, 5)}<g transform="translate(${f(x)},${f(y)}) rotate(${a})">${flL('M0 0V20', '#8d97ab', 4)}${flR(-4, 16, 8, 10, 2, '#e8ecf4')}${flR(-9, 25, 18, 8, 4, c)}${flR(-6.5, 31, 13, 44, 6, c)}${flR(-3.5, 38, 3, 28, 1.5, '#ffffff', 'opacity=".35"')}</g>`;
};
const apEcran = (x, y, w, h, t, u = '', p = '', c = '#d5e2c0') =>
  `${flR(x, y, w, h, 8, c, 'stroke="#0a1230" stroke-width="2"')}${t ? `<text x="${x + w - (u ? 44 : 10)}" y="${y + h * 0.7}" font-size="${String(t).length > 6 ? h * 0.42 : h * 0.6}" font-weight="900" fill="#18230f" text-anchor="end" class="flm-dig">${esc(t)}</text>${u ? flT(x + w - 8, y + h * 0.68, u, 16, { a: 'end', c: '#18230f' }) : ''}` : ''}${p ? flT(x + 9, y + 15, p, 11, { a: 'start', c: '#3c4a2c' }) : ''}`;
/** Sélecteur rotatif : L = [[angle, texte]], a : angle en cours. */
const apSel = (x, y, r, L, a) =>
  `${flC(x, y, r + 3, '#0a1230', 'opacity=".25"')}${L.map(([b, t, c]) => {
    const q = (b * Math.PI) / 180;
    return flT(x + Math.sin(q) * (r + 17), y - Math.cos(q) * (r + 15) + 5, t, 13, { c: c || '#fff' });
  }).join(
    ''
  )}${flC(x, y, r, '#39425e', 'stroke="#0a1230" stroke-width="2"')}<g transform="rotate(${a.toFixed(1)} ${x} ${y})">${flR(x - 7, y - r + 1, 14, r * 2 - 2, 7, '#56628a')}${flP(`M${x - 5} ${y - r + 13}L${x} ${y - r + 3}L${x + 5} ${y - r + 13}z`, '#ffcf1a')}</g>`;
const apBout = (x, y, w, h, t, on, c = '#ffcf1a') =>
  `${flR(x, y + 4, w, h, 11, '#0a1230', 'opacity=".45"')}${flR(x, y + (on ? 3 : 0), w, h, 11, c, 'stroke="#0a1230" stroke-width="2"')}${flT(x + w / 2, y + h / 2 + 6 + (on ? 3 : 0), t, 16, { c: c === '#ffcf1a' ? '#14204a' : '#fff' })}`;
/** Douille de l'appareil. */
const apDou = (x, y, t, c) =>
  `${flC(x, y, 12, '#0a1230')}${flC(x, y, 9, c)}${flC(x, y, 4, '#0a1230')}${t ? flT(x, y - 17, t, 11, { c: '#fff' }) : ''}`;
/** Prise murale : la phase à droite, le neutre à gauche, la broche de terre en haut. */
const apPrise = (x, y, k = 1, t = '') =>
  `<g transform="translate(${x},${y}) scale(${k})">${flR(-58, -58, 116, 122, 20, '#0a1230', 'opacity=".16"')}${flR(-58, -60, 116, 116, 20, '#ffffff', 'stroke="#c2cad8" stroke-width="2"')}${flC(0, -2, 42, '#e3e8f1', 'stroke="#b6c0d2" stroke-width="2"')}${flC(-17, 0, 6.5, '#1b2136')}${flC(17, 0, 6.5, '#1b2136')}${flR(-4, -32, 8, 16, 4, '#d9a72a', 'stroke="#8a6414" stroke-width="1.5"')}${t ? flT(0, 80, t, 13) : ''}</g>`;
/** Bornier de travail : trois bornes, L N PE. */
const apBornes = (x, y, dx = 46) =>
  `${flR(x - dx - 34, y - 34, dx * 2 + 68, 70, 12, '#dfe5ef', 'stroke="#9aa6bb" stroke-width="2"')}${[
    ['L', '#8b4513'],
    ['N', '#1e88e5'],
    ['PE', 'T']
  ]
    .map(([t, c], i) => {
      const X = x + (i - 1) * dx;
      return `${flFil(`M${X} ${y + 76}V${y + 14}`, c, 11)}${flVis(X, y, 12)}${flT(X, y - 18, t, 14)}`;
    })
    .join('')}`;
/** Boîtier du contrôleur d'installation. f : position du sélecteur, s.t : lecture. */
const apCont = (s, y = 236) =>
  `${flR(20, y, 320, 186, 24, '#0a1230', 'opacity=".25" transform="translate(3,7)"')}${flR(20, y, 320, 186, 24, '#e8a413', 'stroke="#7a5200" stroke-width="2"')}${flR(31, y + 10, 298, 166, 16, '#232b42')}${apEcran(44, y + 22, 176, 66, s.t, s.u, s.p)}${s.led ? flC(206, y + 37, 6, s.led) : ''}${apSel(
    272,
    y + 66,
    27,
    [
      [-62, 'RΩ', s.sel < -40 ? '#ffcf1a' : '#fff'],
      [-20, 'MΩ', s.sel > -40 && s.sel < 0 ? '#ffcf1a' : '#fff'],
      [22, 'IΔn', s.sel > 0 && s.sel < 40 ? '#ffcf1a' : '#fff'],
      [66, 'RE', s.sel > 40 ? '#ffcf1a' : '#fff']
    ],
    s.sel
  )}${apBout(226, y + 118, 94, 44, 'TEST', s.on, '#e53935')}${apDou(66, y + 142, 'L', '#d32f2f')}${apDou(108, y + 142, 'N', '#1e88e5')}${apDou(150, y + 142, 'PE', '#2e9d57')}${s.b2 ? apBout(172, y + 126, 44, 34, s.b2, 0, '#56628a') : ''}`;

const AP_D = {
  vat(s) {
    const V = [12, 50, 120, 230, 400, 690];
    return `${apFond()}${apPrise(82, 92, 0.86, 'prise vivante')}${apBornes(252, 82)}${flT(252, 190, 'où je vais travailler', 13)}
 ${apPointe(s.x1, s.y1, '#d32f2f', 142, 262, s.a1)}${apPointe(s.x2, s.y2, '#1b2136', 218, 262, s.a2)}
 ${flR(110, 250, 140, 172, 26, '#0a1230', 'opacity=".22" transform="translate(3,7)"')}${flR(110, 250, 140, 172, 26, '#3f5fa8', 'stroke="#14204a" stroke-width="2"')}${flR(121, 262, 118, 128, 14, '#1b2440')}${V.map((v, i) => `${flC(142, 278 + i * 20, 7, s.on && v <= s.v * 1.08 ? '#ff4b3a' : '#46527a')}${flT(166, 283 + i * 20, v + ' V', 13, { a: 'start', c: '#e3eaff' })}`).join('')}${flT(180, 411, 'VAT', 15, { c: '#fff' })}`;
  },
  multi(s) {
    return `${apFond()}${s.res ? `${flR(96, 40, 168, 84, 14, '#dfe5ef', 'stroke="#9aa6bb" stroke-width="2"')}${flL('M112 82H140M220 82H248', '#8d97ab', 5)}${flL('M140 82l7 -15l13 30l13 -30l13 30l13 -30l13 30l7 -15', '#c2500b', 5)}${flC(112, 82, 7, '#d9a72a', 'stroke="#8a6414" stroke-width="2"')}${flC(248, 82, 7, '#d9a72a', 'stroke="#8a6414" stroke-width="2"')}${flT(180, 28, 'résistance débranchée', 13)}` : `${apPrise(180, 88, 1.02)}${s.dj ? `${flR(290, 40, 44, 92, 7, '#f3f6fa', 'stroke="#9aa6bb" stroke-width="2"')}${flT(312, 58, 'C20', 13)}${flR(303, s.dj === 'on' ? 66 : 92, 18, 26, 4, s.dj === 'on' ? '#1f9d55' : '#e53935')}${flT(312, 150, s.dj === 'on' ? 'levé' : 'baissé', 12)}` : ''}`}
 ${s.c1 ? apPointe(s.x1, s.y1, '#d32f2f', s.jx, 384, s.a1) : ''}${s.c2 ? apPointe(s.x2, s.y2, '#1b2136', 180, 384, s.a2) : ''}
 ${flR(84, 200, 192, 222, 26, '#0a1230', 'opacity=".22" transform="translate(3,7)"')}${flR(84, 200, 192, 222, 26, '#f2b705', 'stroke="#7a5200" stroke-width="2"')}${flR(95, 211, 170, 200, 16, '#232b42')}${apEcran(106, 221, 148, 48, s.t, s.u)}${apSel(
   180,
   322,
   24,
   [
     [-70, 'OFF'],
     [-24, 'V~', s.sel > -40 && s.sel < 0 ? '#ffcf1a' : '#fff'],
     [24, 'V=', '#fff'],
     [70, 'Ω', s.sel > 50 ? '#ffcf1a' : '#fff']
   ],
   s.sel
 )}${apDou(128, 392, '10A', '#e8a413')}${apDou(180, 392, 'COM', '#1b2136')}${apDou(232, 392, 'VΩ', '#d32f2f')}
 ${s.c1 ? `${flR(s.jx - 8, 378, 16, 22, 5, '#d32f2f')}` : ''}${s.c2 ? flR(172, 378, 16, 22, 5, '#1b2136', 'stroke="#56628a" stroke-width="1.5"') : ''}`;
  },
  pince(s) {
    // à gauche les trois fils séparés, à droite le câble entier ; avec fu : phase et neutre côte à côte
    const F = s.fu
        ? ['M-10 58H370', 'M-10 78H370', 'M-10 168H370']
        : ['M-10 56H176Q214 56 226 100H370', 'M-10 110H370', 'M-10 164H176Q214 164 226 120H370'],
      cables = `${F.map((d, i) => flFil(d, ['#8b4513', '#1e88e5', 'T'][i], 13)).join('')}${s.fu ? '' : `${flR(232, 88, 140, 44, 12, '#5c6a8c', 'stroke="#2c3757" stroke-width="2"')}${flT(300, 78, 'câble entier', 13)}`}`;
    const g = s.g;
    return `${apFond()}${cables}${flT(14, 34, 'phase', 13, { a: 'start' })}
 <g transform="translate(${s.x.toFixed(1)},${s.y.toFixed(1)})">${flR(-45, 60, 90, 250, 24, '#0a1230', 'opacity=".22" transform="translate(4,8)"')}<g transform="rotate(${(-g * 24).toFixed(1)} -18 56)">${flP('M-20 62A${R} ${R} 0 0 1 0 -44L0 -26A33 33 0 0 0 -13 44z'.replace(/\$\{R\}/g, '56'), '#d8452e', 'stroke="#5e160c" stroke-width="2"')}</g><g transform="rotate(${(g * 24).toFixed(1)} 18 56)">${flP('M20 62A56 56 0 0 0 0 -44L0 -26A33 33 0 0 1 13 44z', '#d8452e', 'stroke="#5e160c" stroke-width="2"')}</g>${flR(-45, 52, 90, 250, 24, '#d8452e', 'stroke="#5e160c" stroke-width="2"')}${flR(-56, 72, 16, 56, 7, '#8f2415', 'stroke="#5e160c" stroke-width="2"')}${flR(-34, 74, 68, 212, 14, '#232b42')}${apEcran(-30, 84, 60, 42, s.t)}${flT(0, 141, s.u, 13, { c: '#fff' })}${apSel(
   0,
   196,
   20,
   [
     [-50, 'OFF'],
     [50, s.fu ? 'mA' : 'A~', s.sel > 0 ? '#ffcf1a' : '#fff']
   ],
   s.sel
 )}${apBout(-24, 236, 48, 34, 'HOLD', 0, '#56628a')}</g>`;
  },
  conti(s) {
    return `${apFond()}${apPrise(82, 88, 0.9)}${flR(218, 58, 122, 56, 9, '#dfe5ef', 'stroke="#9aa6bb" stroke-width="2"')}${[238, 266, 294, 322].map(x => flVis(x, 84, 9)).join('')}${[238, 266, 294, 322].map(x => flFil(`M${x} 96V150`, 'T', 8)).join('')}${flT(279, 48, 'barrette de terre', 13)}
 ${apPointe(s.x1, s.y1, '#d32f2f', 66, 378, s.a1)}${apPointe(s.x2, s.y2, '#2e9d57', 150, 378, s.a2)}${apCont(s)}`;
  },
  isol(s) {
    return `${apFond()}${apBornes(180, 82)}${flR(16, 40, 52, 100, 8, '#f3f6fa', 'stroke="#9aa6bb" stroke-width="2"')}${flT(42, 60, 'C20', 14)}${flR(32, s.dj ? 70 : 98, 20, 28, 4, s.dj ? '#1f9d55' : '#e53935')}${flT(42, 158, s.dj ? 'levé' : 'baissé', 13)}${s.pont ? flL('M134 82Q157 50 180 82', '#c2500b', 7) : ''}${s.app ? `${flR(286, 46, 60, 74, 9, '#fff', 'stroke="#9aa6bb" stroke-width="2"')}${flR(294, 54, 44, 34, 4, '#1b2136')}${flT(316, 108, 'télé', 13)}${flL('M286 84H262', '#1b2136', 6)}` : `${flR(292, 160, 54, 54, 9, '#fff', 'opacity=".75" stroke="#9aa6bb" stroke-width="2"')}${flT(319, 192, 'télé', 13)}`}
 ${s.c ? `${apPointe(s.x1, s.y1, '#d32f2f', 66, 378, s.a1)}${apPointe(s.x2, s.y2, '#2e9d57', 150, 378, s.a2)}` : ''}${apCont(s)}`;
  },
  diff(s) {
    return `${apFond()}${apPrise(92, 90, 0.95)}${flR(206, 34, 128, 118, 10, '#f3f6fa', 'stroke="#9aa6bb" stroke-width="2"')}${flT(248, 58, '40 A', 14)}${flT(248, 78, '30 mA', 14, { c: '#c62828' })}${flR(296, s.dj ? 54 : 90, 24, 34, 5, s.dj ? '#1f9d55' : '#e53935')}${flR(230, 96, 36, 26, 5, '#ffcf1a', 'stroke="#8a6414" stroke-width="2"')}${flT(248, 114, 'T', 15)}${flT(270, 172, s.dj ? 'différentiel levé' : 'il a sauté', 13, { c: s.dj ? '#14204a' : '#c62828' })}
 ${s.c ? `${flL('M92 140C92 190 108 210 108 240M92 140', '#1b2136', 13)}${flR(56, 52, 72, 76, 20, '#1b2136')}${flT(92, 95, 'fiche', 14, { c: '#fff' })}` : ''}${apCont(s)}${s.p2 ? flT(132, 318, s.p2, 13, { c: '#3c4a2c' }) : ''}`;
  },
  boucle(s) {
    return `${apFond('#cfe3f1')}${flR(0, 150, 360, 280, 0, '#8d6440')}${flR(0, 146, 360, 8, 0, '#5f9a45')}${apPrise(82, 82, 0.86)}${flFil('M106 128V214', 'T', 8)}${flL('M106 208V228', '#b0733a', 9)}${flL('M250 228V208', '#b0733a', 9)}${flFil('M250 214V128', 'T', 8)}${flR(206, 28, 118, 100, 10, '#aab6c8', 'stroke="#6d7a90" stroke-width="2"')}${flT(265, 62, 'transfo', 14)}${flT(265, 82, 'du quartier', 14)}${s.bou ? `<g class="flm-gou">${flL('M106 212C140 238 210 238 250 212', '#ffe14a', 5, 'stroke-dasharray="9 8"')}</g>` : ''}
 ${s.c ? `${flL('M82 122C82 180 108 190 108 240', '#1b2136', 13)}${flR(48, 44, 68, 74, 20, '#1b2136')}${flT(82, 86, 'fiche', 14, { c: '#fff' })}` : ''}${apCont(s)}`;
  },
  terre(s) {
    const X = v => 46 + v * 11.2;
    return `${apFond('#cfe3f1')}${flR(0, 118, 360, 320, 0, '#8d6440')}${flR(0, 114, 360, 8, 0, '#5f9a45')}${flGrain(0, 126, 360, 100, '#6f4c2c', 60)}
 ${flR(24, 28, 44, 62, 6, '#e6eaf2', 'stroke="#8d97ab" stroke-width="2"')}${flVis(46, 42, 8)}${flVis(46, 76, 8)}${s.ouv ? flL('M46 76L66 56', '#c98d4b', 7) : flL('M46 42V76', '#c98d4b', 7)}${flFil('M46 28V0', 'T', 8)}${flL('M46 84V196', '#b0733a', 7)}${flT(76, 24, s.ouv ? 'barrette ouverte' : 'barrette fermée', 12.5, { a: 'start' })}
 ${s.h ? `${flL(`M${X(25)} 88V160`, '#9aa6bb', 6)}${flR(X(25) - 7, 82, 14, 8, 2, '#6d7a90')}${flL(`M${X(25)} 86C${X(25)} 60 300 214 150 366`, '#1e88e5', 4)}${flT(X(25), 72, 'H', 15)}` : ''}${s.s ? `${flL(`M${X(s.d)} 88V160`, '#9aa6bb', 6)}${flR(X(s.d) - 7, 82, 14, 8, 2, '#6d7a90')}${flL(`M${X(s.d)} 86C${X(s.d)} 40 ${X(s.d) - 40} 220 108 366`, '#d32f2f', 4)}${flT(X(s.d), 72, 'S', 15)}` : ''}${s.e ? flL('M46 80C96 90 40 220 66 366', '#2e9d57', 4) : ''}
 ${s.h ? `${flCote(46, 214, X(25), 214, '25 m', '#23407c')}` : ''}${s.s ? flCote(46, 186, X(s.d), 186, `${fr(Math.round(s.d * 10) / 10)} m`, '#c62828') : ''}
 ${flR(20, 250, 320, 172, 24, '#0a1230', 'opacity=".25" transform="translate(3,7)"')}${flR(20, 250, 320, 172, 24, '#2f8a5b', 'stroke="#0e3f27" stroke-width="2"')}${flR(31, 260, 298, 152, 16, '#1d2a2a')}${apEcran(176, 272, 140, 62, s.t, s.u)}${apDou(66, 372, 'E', '#2e9d57')}${apDou(108, 372, 'S', '#d32f2f')}${apDou(150, 372, 'H', '#1e88e5')}${apBout(216, 356, 94, 44, 'TEST', s.on, '#e53935')}${flT(46, 296, 'mesureur', 13, { a: 'start', c: '#cfe8d9' })}${flT(46, 313, 'de terre', 13, { a: 'start', c: '#cfe8d9' })}`;
  },
  phases(s) {
    const C = ['#8b4513', '#1b2136', '#8a8f99'],
      o = s.inv ? [1, 0, 2] : [0, 1, 2];
    return `${apFond()}${flR(66, 30, 228, 76, 12, '#dfe5ef', 'stroke="#9aa6bb" stroke-width="2"')}${o.map((k, i) => `${flFil(`M${112 + i * 68} 0V48`, C[k], 11)}${flVis(112 + i * 68, 70, 12)}${flT(86 + i * 68, 76, 'L' + (i + 1), 15)}`).join('')}
 ${s.n > 0 ? apPointe(112, 82, '#8b4513', 140, 262, -4) : ''}${s.n > 1 ? apPointe(180, 82, '#1b2136', 180, 262, 0) : ''}${s.n > 2 ? apPointe(248, 82, '#8a8f99', 220, 262, 4) : ''}
 ${flR(92, 250, 176, 172, 26, '#0a1230', 'opacity=".22" transform="translate(3,7)"')}${flR(92, 250, 176, 172, 26, '#d8452e', 'stroke="#5e160c" stroke-width="2"')}${flR(103, 261, 154, 150, 16, '#232b42')}${[0, 1, 2].map(i => `${flC(140 + i * 40, 284, 8, s.n > 2 ? '#8dffae' : '#46527a')}${flT(140 + i * 40, 308, 'L' + (i + 1), 12, { c: '#fff' })}`).join('')}${flC(148, 352, 26, s.n > 2 && !s.inv ? '#1f9d55' : '#39425e')}${flL('M136 356a13 13 0 1 1 6 8M136 356l-5 -7M136 356l8 -3', '#fff', 3.4)}${flC(212, 352, 26, s.n > 2 && s.inv ? '#e53935' : '#39425e')}${flL('M224 356a13 13 0 1 0 -6 8M224 356l5 -7M224 356l-8 -3', '#fff', 3.4)}${flT(148, 396, 'direct', 13, { c: '#fff' })}${flT(212, 396, 'inverse', 13, { c: '#fff' })}`;
  },
  therm(s) {
    const T = [31, 33, s.ch ? 78 : 26, 32],
      col = t => (t > 60 ? '#fff3a0' : t > 40 ? '#ff7a2f' : t > 30 ? '#8a2f8c' : '#3a2a7a');
    return `${apFond()}${flR(26, 24, 308, 140, 12, '#f3f6fa', 'stroke="#9aa6bb" stroke-width="2"')}${[0, 1, 2, 3].map(i => `${flR(42 + i * 72, 40, 60, 108, 6, '#fff', 'stroke="#aab2c2" stroke-width="2"')}${flT(72 + i * 72, 66, ['C16', 'C20', 'C32', 'C16'][i], 15)}${flR(60 + i * 72, 78, 24, 34, 4, '#1f9d55')}${flVis(72 + i * 72, 130, 8)}`).join('')}${flT(180, 184, s.ch || s.pl ? 'plaque allumée depuis 20 minutes' : 'rien n’est allumé', 13)}
 ${flR(36, 204, 288, 206, 26, '#0a1230', 'opacity=".25" transform="translate(3,7)"')}${flR(36, 204, 288, 206, 26, '#2b3247', 'stroke="#0a1230" stroke-width="2"')}${flR(50, 218, 206, 178, 10, '#1a1440')}${s.vis ? `${[0, 1, 2, 3].map(i => `${flR(64 + i * 48, 240, 38, 92, 5, '#33246a')}${flC(83 + i * 48, 350, 21, col(T[i]), 'opacity=".95"')}${T[i] > 60 ? flC(83 + i * 48, 350, 32, '#ff7a2f', 'opacity=".45"') : ''}`).join('')}${flL(`M${(s.cx - 14).toFixed(1)} 350h28M${s.cx.toFixed(1)} 336v28`, '#fff', 2.5)}${flR(56, 222, 84, 28, 8, '#000', 'opacity=".55"')}${flT(98, 242, s.t, 17, { c: '#fff' })}` : flT(153, 312, 'éteinte', 15, { c: '#8a94c0' })}${flT(153, 388, '', 11)}${apBout(268, 226, 44, 44, 'ON', s.vis, '#1f9d55')}${apBout(268, 290, 44, 44, 'ε', 0, '#56628a')}${flT(290, 354, s.eps, 13, { c: '#fff' })}`;
  },
  rj(s) {
    const P = s.pan ? [1, 2, 6, 4, 5, 3, 7, 8] : [1, 2, 3, 4, 5, 6, 7, 8],
      col = ['#ff9d3c', '#ff7a00', '#7fd08e', '#2f7bff', '#9cc4ff', '#2f9d4f', '#c79a72', '#8b4513'];
    const bo = (x, t, L, n) =>
      `${flR(x, 222, 136, 196, 22, '#0a1230', 'opacity=".22" transform="translate(3,7)"')}${flR(x, 222, 136, 196, 22, '#6a4fb0', 'stroke="#2b1b5c" stroke-width="2"')}${flT(x + 68, 246, t, 14, { c: '#fff' })}${flR(x + 14, 256, 108, 148, 12, '#231b3c')}${L.map((k, i) => `${flC(x + 40, 272 + i * 17, 6, s.on && s.i >= i + 0.5 ? '#8dffae' : '#4a4270')}${flT(x + 60, 277 + i * 17, s.on && s.i >= i + 0.5 ? k : n ? i + 1 : '·', 14, { c: '#fff' })}`).join('')}`;
    return `${apFond()}${flR(24, 44, 88, 88, 14, '#fff', 'stroke="#c2cad8" stroke-width="2"')}${flR(50, 72, 36, 30, 4, '#1b2136')}${flT(68, 150, 'coffret', 13)}${flR(248, 44, 88, 88, 14, '#fff', 'stroke="#c2cad8" stroke-width="2"')}${flR(274, 72, 36, 30, 4, '#1b2136')}${flT(292, 150, 'bureau', 13)}${col.map((c, i) => flL(`M112 ${64 + i * 7}C160 ${64 + i * 7} 200 ${64 + P.indexOf(i + 1) * 7} 248 ${64 + P.indexOf(i + 1) * 7}`, c, 4)).join('')}
 ${s.a ? flL('M68 88V222', '#4a5262', 9) : ''}${s.b ? flL('M292 88V222', '#4a5262', 9) : ''}${bo(20, 'émetteur', [1, 2, 3, 4, 5, 6, 7, 8], 1)}${bo(204, 'récepteur', P, 0)}`;
  },
  mural(s) {
    return `${flR(0, 0, 360, 430, 0, '#ead9bb')}${flGrain(0, 0, 360, 430, '#dbc7a3', 60)}${s.vu ? `${flL('M236 0V430', '#4a5262', 20, 'opacity=".35"')}${flL('M236 0V430', '#f57c00', 7, 'opacity=".55"')}` : ''}${s.t1 ? `${flL('M212 40V300', '#23407c', 3, 'stroke-dasharray="7 6"')}` : ''}${s.t2 ? `${flL('M260 40V300', '#23407c', 3, 'stroke-dasharray="7 6"')}${flL('M236 60V280', '#c62828', 4)}${flT(236, 50, 'le câble', 14, { c: '#c62828' })}` : ''}
 <g transform="translate(${s.x.toFixed(1)},${s.y.toFixed(1)})">${flR(-52, -78, 104, 196, 30, '#0a1230', 'opacity=".25" transform="translate(4,8)"')}${flR(-52, -78, 104, 196, 30, '#1f8f8a', 'stroke="#073f3c" stroke-width="2"')}${flC(0, -34, 32, '#0a1230')}${flC(0, -34, 24, s.b ? '#ff4b3a' : s.cal ? '#2fae63' : '#46527a')}${flC(0, -34, 9, '#0a1230')}${flR(-38, 12, 76, 40, 7, '#d5e2c0', 'stroke="#0a1230" stroke-width="2"')}${flT(0, 38, s.b ? 'courant' : s.cal ? 'prêt' : '- -', 15, { c: '#18230f' })}${apBout(-26, 66, 52, 36, 'CAL', 0, '#ffcf1a')}</g>`;
  },
  lux(s) {
    return `${flR(0, 0, 360, 430, 0, '#e9e2d4')}${flR(0, 330, 360, 100, 0, '#c9b594')}${flR(110, 0, 140, 16, 4, '#8d97ab')}${flP('M120 16h120l70 214H50z', '#fff3b0', 'opacity=".55"')}${flR(22, 222, 316, 16, 4, '#b98b63', 'stroke="#7a5534" stroke-width="2"')}${flR(40, 238, 12, 110, 0, '#7a5534')}${flR(308, 238, 12, 110, 0, '#7a5534')}${s.om ? flP('M150 60q60 -30 92 20l20 142h-130z', '#23407c', 'opacity=".5"') : ''}${[70, 180, 290].map((x, i) => (s.p > i ? `${flC(x, 214, 5, '#1f9d55')}${flT(x, 202, [612, 548, 486][i], 14, { c: '#14703d' })}` : '')).join('')}
 ${flC(s.x, s.y, 19, '#1b2136')}${flC(s.x, s.y - 2, 14, '#fff', 'stroke="#b6c0d2" stroke-width="2"')}${flL(`M${s.x.toFixed(1)} ${(s.y + 18).toFixed(1)}C${s.x.toFixed(1)} 290 180 260 180 300`, '#1b2136', 5)}
 ${flR(110, 290, 140, 132, 22, '#0a1230', 'opacity=".22" transform="translate(3,7)"')}${flR(110, 290, 140, 132, 22, '#e8a413', 'stroke="#7a5200" stroke-width="2"')}${flR(120, 300, 120, 112, 14, '#232b42')}${apEcran(128, 308, 104, 46, s.t, 'lx')}${apBout(146, 366, 68, 34, 'HOLD', 0, '#56628a')}`;
  },
  dyna(s) {
    return `${apFond()}${flR(110, 20, 140, 128, 10, '#f3f6fa', 'stroke="#9aa6bb" stroke-width="2"')}${flT(180, 46, 'C20', 18)}${flT(180, 72, '2 N·m', 17, { c: s.lu ? '#c62828' : '#14204a' })}${s.lu ? flR(142, 54, 76, 24, 8, 'none', 'stroke="#c62828" stroke-width="3"') : ''}${flFil('M150 210V128', '#8b4513', 12)}${flFil('M210 210V128', '#1e88e5', 12)}${flVis(150, 116, 14)}${flVis(210, 116, 14)}
 <g transform="translate(${s.x.toFixed(1)},${s.y.toFixed(1)})">${flR(-4, 0, 8, 74, 2, '#aab6c8', 'stroke="#6d7a90" stroke-width="1.5"')}<g transform="rotate(0)">${flR(-26, 72, 52, 176, 22, '#0a1230', 'opacity=".25" transform="translate(4,8)"')}${flR(-26, 72, 52, 176, 22, '#d8452e', 'stroke="#5e160c" stroke-width="2"')}${[-14, -4, 6].map(x => flR(x + Math.sin(s.r / 16) * 3, 84, 7, 152, 3, '#a8301d')).join('')}${flR(-24, 128, 48, 48, 6, '#fff', 'stroke="#5e160c" stroke-width="2"')}${flT(0, 160, fr(Math.round(s.n * 10) / 10), 20)}</g></g>${flT(300, 318, 'réglage', 13)}${apBout(268, 326, 64, 44, '+', 0, '#56628a')}${s.clic ? `${flEcl(s.x + 44, s.y + 60, 24)}${flT(s.x + 90, s.y + 40, 'clic !', 20, { c: '#c62828' })}` : ''}`;
  }
};
