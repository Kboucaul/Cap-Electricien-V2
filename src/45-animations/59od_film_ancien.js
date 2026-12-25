/** Gros plans des installations anciennes, pour l'atelier rénovation (40-ateliers/38c). Même convention que FILM_GP. */
/** Petits dessins propres à l'ancien, à la convention de FILM_GP. */
Object.assign(FILM_GP, {
  /** Prise à deux trous, sans terre, porcelaine jaunie */
  rnprise2: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#e8d9bd')}${Array.from({ length: 7 }, (_, i) => flL(`M${i * 60} 0V400`, '#dccaa8', 6)).join('')}`,
    h: `${flC(184, 182, 92, '#0a1230', 'opacity=".16"')}${flC(180, 176, 92, '#efe3c6', 'stroke="#a8946a" stroke-width="4"')}${flC(180, 176, 62, '#f7efdb', 'stroke="#c5b288" stroke-width="3"')}${flC(158, 176, 9, '#2a2c33')}${flC(202, 176, 9, '#2a2c33')}${flVis(180, 116, 8)}${flVis(180, 236, 8)}${a.lab ? flLab(180, 330, a.lab, null) : ''}`
  }),
  /** Interrupteur rotatif en porcelaine */
  rninter: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#dfe3d4')}${flL('M180 0V90', '#8a7a5c', 14)}`,
    h: `${flC(184, 190, 88, '#0a1230', 'opacity=".16"')}${flC(180, 184, 88, '#f4f1e8', 'stroke="#b7ad95" stroke-width="4"')}${flC(180, 184, 50, '#fff', 'stroke="#cfc6b0" stroke-width="3"')}${flR(168, 144, 24, 80, 11, '#2a2430')}${a.ko ? `${flL('M108 132L146 162L132 188L162 214', '#6a5a44', 4)}${flP('M108 132l38 30l-14 26l-34 -8z', '#c9bfa6')}` : ''}${a.lab ? flLab(180, 336, a.lab, a.ko ? 140 : null, 176) : ''}`
  }),
  /** Douille en laiton au bout d'un fil torsadé */
  rndouille: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#efe2c8')}${flR(0, 0, 360, 46, 0, '#fff')}`,
    h: `${flL('M174 46q14 24 0 48t0 48', '#5f4a34', 7)}${flL('M186 46q-14 24 0 48t0 48', '#8a7050', 7)}${flP('M152 142h56l10 62h-76z', '#c99a3c', 'stroke="#7d5a18" stroke-width="3"')}${[160, 174, 188].map(y => flL(`M${150 - (y - 142) * 0.12} ${y}h${60 + (y - 142) * 0.24}`, '#a67a24', 2.5)).join('')}${flC(180, 250, 48, '#fdf3cf', 'stroke="#c9b98c" stroke-width="3"')}${flL('M168 250q12 -22 24 0', '#8a6414', 3)}${a.lab ? flLab(180, 344, a.lab, 206, 182) : ''}`
  }),
  /** Moulure en bois ouverte */
  rnbois: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#e8ddc6')}`,
    h: `${flR(110, -6, 140, 412, 4, '#9b6b3d', 'stroke="#6d4724" stroke-width="3"')}${flR(130, -6, 34, 412, 2, '#6d4724')}${flR(196, -6, 34, 412, 2, '#6d4724')}${flL('M147 -6V406', '#4a3b2c', 12, 'stroke-dasharray="6 3"')}${flL('M213 -6V406', '#6b5a46', 12, 'stroke-dasharray="6 3"')}${flP('M236 -6h60l18 180l-60 40z', '#b98250', 'stroke="#6d4724" stroke-width="3"')}${a.lab ? flLab(180, 340, a.lab, 147, 260) : ''}`
  }),
  /** Tube métallique avec fils au tissu */
  rntube: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#d8cdb8')}${flGrain(0, 0, 360, 400, '#b9ac92', 60, 3)}`,
    h: `${flR(-10, 150, 214, 54, 8, '#7e858f', 'stroke="#565c66" stroke-width="3"')}${flL('M-10 164H200', '#a9b0ba', 5)}${[166, 178, 190].map((y, i) => `${flL(`M196 ${y}Q250 ${y - 6 + i * 8} 306 ${130 + i * 44}`, ['#6b5a46', '#4a3b2c', '#8a7050'][i], 11, 'stroke-dasharray="5 2.5"')}${flL(`M306 ${130 + i * 44}l26 ${-6 + i * 5}`, '#b5743a', 5)}`).join('')}${a.lab ? flLab(180, 330, a.lab, 120, 178) : ''}`
  }),
  /** Fil d'aluminium oxydé dans une borne */
  rnalu: a => ({
    pts: {},
    h: `${flR(80, 90, 200, 120, 14, '#f3f6fa', 'stroke="#aab2c2" stroke-width="3"')}${flR(140, 104, 80, 80, 8, 'url(#gBb)', 'stroke="#8f6a22" stroke-width="2"')}${flVis(180, 128, 18)}${flFil('M180 400V214', '#2a2f3d', 22)}${flL('M180 214V160', '#b9c1cc', 14)}${[0, 1, 2, 3, 4].map(i => flC(172 + (i % 3) * 8, 170 + i * 8, 3.6, '#eef1f5')).join('')}${a.lab ? flLab(180, 320, a.lab, 180, 192) : ''}`
  }),
  /** Terre reprise sur un tuyau d'eau */
  rntuyau: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#dfe7ee')}${Array.from({ length: 5 }, (_, i) => flL(`M0 ${i * 84}H360`, '#cbd7e2', 2)).join('')}`,
    h: `${flL('M120 -10V410', '#8f5a32', 30)}${flL('M112 -10V410', '#c8824e', 8)}${flR(98, 176, 44, 26, 4, '#8b93a3', 'stroke="#565c66" stroke-width="2"')}${flVis(150, 189, 9)}${flFil('M156 189Q240 176 250 60V-10', 'T', 13)}${flR(100, 300, 40, 60, 4, '#e8edf4', 'stroke="#9aa6bb" stroke-width="2"')}${flT(120, 335, 'PER', 13)}${a.lab ? flLab(214, 286, a.lab, 142, 320) : ''}`
  }),
  /** Baguette clouée : cordon souple posé sur la plinthe */
  rncordon: a => ({
    pts: {},
    fond: `${flR(0, 0, 360, 400, 0, '#efe6d3')}${flR(0, 270, 360, 34, 0, '#fff', 'stroke="#d3c9b5" stroke-width="2"')}${flR(0, 304, 360, 96, 0, '#b98b63')}`,
    h: `${flL('M-10 258Q80 250 170 258T370 254', '#d8cfbb', 13)}${flL('M-10 256Q80 248 170 256T370 252', '#fff', 3)}${[40, 130, 220, 310].map(x => `${flC(x, 255, 7, '#8b93a3', 'stroke="#565c66" stroke-width="1.5"')}`).join('')}${a.lab ? flLab(180, 168, a.lab, 220, 248) : ''}`
  })
});
