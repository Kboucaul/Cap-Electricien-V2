/**
 * Interventions filmées : gros plans et murs de chantier
 *
 * FILM_GP[nom](réglages, temps, film) → { h: dessin, pts: points de mesure, fond }. FILM_SC.mur : élévation cotée d'un mur.
 */
const flOmb = (h, dx = 4, dy = 7) => `<g opacity=".18" transform="translate(${dx},${dy})">${h}</g>`;
/** Vis de borne vue de près. */
const flVis = (x, y, r = 13, o = {}) =>
  `${flC(x, y, r, o.brule ? '#4a3020' : '#d4a640', 'stroke="#6d5320" stroke-width="1.5"')}${flC(x, y, r * 0.7, o.brule ? '#6a5648' : 'url(#gMe)')}${flL(`M${x - r * 0.45} ${y - r * 0.25}L${x + r * 0.45} ${y + r * 0.25}`, '#3f3a30', r * 0.22)}`;
/** Fumée et traces de chauffe. */
const flSuie = (x, y, r) =>
  `<g opacity=".85">${flC(x, y, r, '#3a2618', 'opacity=".35"')}${flC(x, y, r * 0.68, '#2a1a10', 'opacity=".5"')}${flC(x, y, r * 0.36, '#170d07', 'opacity=".7"')}</g>`;
const flFume = (x, y) =>
  `<g class="flm-fum" stroke="#5b6472" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"><path d="M${x} ${y}q-10 -14 0 -28t0 -28"/><path d="M${x + 16} ${y - 4}q-10 -14 0 -28t0 -26"/></g>`;
const flEcl = (x, y, r = 24) =>
  `<g class="flm-ecl" transform="translate(${x},${y})">${flP(`M0 ${-r}l${r * 0.22} ${r * 0.6}l${r * 0.6} ${-r * 0.26}l${-r * 0.36} ${r * 0.55}l${r * 0.55} ${r * 0.3}l${-r * 0.66} ${r * 0.06}l${r * 0.12} ${r * 0.66}l${-r * 0.47} ${-r * 0.47}l${-r * 0.47} ${r * 0.47}l${r * 0.12} ${-r * 0.66}l${-r * 0.66} ${-r * 0.06}l${r * 0.55} ${-r * 0.3}l${-r * 0.36} ${-r * 0.55}l${r * 0.6} ${r * 0.26}z`, '#ffeb3b', 'stroke="#f57f17" stroke-width="2.5" stroke-linejoin="round"')}</g>`;
const flFiche = (x, y, s = 1) =>
  `<g transform="translate(${x},${y}) scale(${s})">${flR(-22, -13, 44, 26, 8, '#2b3247')}${flR(22, -9, 15, 4, 2, 'url(#gMe)')}${flR(22, 5, 15, 4, 2, 'url(#gMe)')}</g>`;
/** Les appareils, en grand (centrés sur 0,0, environ 130 × 150). */
const FL_APP = {
  ll: o =>
    `${flR(-62, -76, 124, 152, 10, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="2"')}${flL('M-62 -48h124', '#c3c9d6', 2)}${flR(-52, -68, 40, 12, 3, o.on ? '#4fc3f7' : '#c3c9d6')}${flC(44, -62, 7, 'url(#gMe)', 'stroke="#8b93a3"')}${flC(0, 16, 42, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${flC(0, 16, 32, o.on ? '#8fc7f0' : '#7e8ba3', 'stroke="#56607a" stroke-width="2"')}${flP('M-32 22q16 -10 32 0t32 0a32 32 0 0 1 -64 0z', '#5da9dd', 'opacity=".8"')}`,
  frigo: () =>
    `${flR(-46, -84, 92, 166, 9, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="2"')}${flL('M-46 -24h92', '#aab2c2', 3)}${flL('M32 -64v26M32 -8v44', '#8b93a3', 6)}${flL('M-22 -68v22M-32 -62l20 10M-32 -52l20 -10', '#1e88e5', 3)}`,
  bouil: o =>
    `${flP('M-38 60h76l-10 -104h-56z', 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${flP('M34 -30q32 2 24 52q-4 20 -20 26', 'none', 'stroke="#2b3247" stroke-width="11" stroke-linecap="round"')}${flR(-34, -56, 62, 14, 6, '#2b3247')}${flR(-44, 60, 88, 12, 5, '#2b3247')}${o.on ? '<path class="heatw" d="M-18 -66q8 -10 0 -20M6 -66q8 -10 0 -20" fill="none" stroke="#90a4ae" stroke-width="4" stroke-linecap="round"/>' : ''}`,
  seche: () =>
    `${flP('M-60 -44h74q30 0 30 28t-30 28h-74z', '#b8326e', 'stroke="#6e1b41" stroke-width="2"')}${flR(-74, -38, 18, 44, 4, '#2b3247')}${flP('M6 12h30l10 60h-28z', '#9c275c', 'stroke="#6e1b41" stroke-width="2"')}${flC(18, -16, 12, '#7a1f49')}`,
  rad: o =>
    `${flR(-70, -48, 140, 92, 10, o.on ? 'url(#gRa)' : 'url(#gWl)', 'stroke="#8b93a3" stroke-width="2"')}${[-54, -36, -18, 0, 18, 36].map(x => flR(x, -36, 9, 68, 4, o.on ? '#ff8a5c' : '#d3d9e4')).join('')}${flR(52, -36, 12, 24, 3, '#fff', 'stroke="#8b93a3"')}${flL('M-50 44v12M50 44v12', '#8b93a3', 6)}${o.on ? '<path class="heatw" d="M-30 -56q8 -10 0 -20M0 -56q8 -10 0 -20M30 -56q8 -10 0 -20" fill="none" stroke="#ff6a33" stroke-width="4" stroke-linecap="round"/>' : ''}`,
  four: () =>
    `${flR(-64, -66, 128, 132, 9, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${flR(-52, -28, 104, 80, 7, '#263045', 'stroke="#56607a" stroke-width="2"')}${flL('M-44 6h88M-44 22h88', '#56607a', 2)}${flL('M-48 -38h96', '#56607a', 6)}${flC(-46, -53, 6, '#39435c')}${flC(46, -53, 6, '#39435c')}${flR(-18, -60, 36, 13, 3, '#17202b')}`,
  ordi: () =>
    `${flR(-66, -56, 132, 84, 8, '#2b3247', 'stroke="#14204a" stroke-width="2"')}${flR(-58, -48, 116, 68, 4, '#4d8fd6')}${flR(-10, 28, 20, 18, 0, '#7c869a')}${flR(-34, 46, 68, 9, 4, '#7c869a')}`,
  multi: () =>
    `${flR(-84, -18, 168, 40, 12, '#fff', 'stroke="#aab2c2" stroke-width="2"')}${[-58, -20, 18, 56].map(x => `${flC(x, 2, 14, '#e6eaf2', 'stroke="#c3c9d6"')}${flC(x - 5, 3, 2, '#1b2233')}${flC(x + 5, 3, 2, '#1b2233')}`).join('')}`,
  tond: () =>
    `${flP('M-52 30h84l14 -28h-70z', '#3f8a63', 'stroke="#22543a" stroke-width="2"')}${flL('M34 4L78 -70h-22', '#5b6780', 6)}${flC(-36, 36, 14, '#1b2233')}${flC(24, 36, 14, '#1b2233')}${flR(-34, -14, 46, 18, 6, '#ff7a1f')}`,
  pompe: () =>
    `${flR(-34, -50, 68, 96, 14, '#3f6fa8', 'stroke="#24466e" stroke-width="2"')}${flR(-42, 40, 84, 16, 5, '#24466e')}${flL('M34 -30h26v-34', '#8b93a3', 12)}${flL('M0 -50v-30', '#1b2136', 6)}`
};
const FILM_GP = {
  /** Bornes d'une prise ou d'un appareil, capot enlevé. a : { L, N, T } ∈ ok, lache, brule, absent, sorti */
  borne(a, te) {
    const X = { L: 98, N: 180, T: 262 },
      f = (k, c) => {
        const x = X[k],
          e = a[k] || 'ok',
          fin =
            e === 'sorti'
              ? `M${x - 14} 400V262q0 -20 -16 -30`
              : e === 'absent'
                ? `M${x + 6} 400V330q0 -14 14 -20`
                : `M${x} 400V${e === 'lache' ? 186 : 176}`;
        return `${flFil(fin, c, 15)}${e === 'absent' || e === 'sorti' ? flL(e === 'sorti' ? `M${x - 30} 232q-8 -6 -10 -16` : `M${x + 20} 310q10 -5 14 -14`, '#d98849', 7) : flL(`M${x} 190V160`, '#d98849', 7)}`;
      };
    return {
      pts: { L: [98, 128], N: [180, 128], T: [262, 128] },
      h: `${flR(40, 62, 280, 158, 20, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(40, 62, 280, 158, 20, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${Object.keys(
        X
      )
        .map(k => flR(X[k] - 30, 88, 60, 110, 10, '#cfd5e0', 'stroke="#a9b0be" stroke-width="1.5"'))
        .join('')}${f('L', FLC.L)}${f('N', FLC.N)}${f('T', 'T')}${Object.entries(X)
        .map(([k, x]) => {
          const e = a[k] || 'ok';
          return `${e === 'brule' ? flSuie(x, 146, 48) : ''}${flR(x - 20, 146, 40, 24, 4, e === 'brule' ? '#5a4030' : 'url(#gBb)', 'stroke="#8f6a22" stroke-width="1.5"')}${flVis(x, 128, 16, { brule: e === 'brule' })}${flT(x, 82, k === 'T' ? 'PE' : k, 17)}${e === 'brule' ? flFume(x - 6, 100) : ''}${e === 'lache' ? `<circle cx="${x}" cy="160" r="30" class="flm-ko" fill="none"/>` : ''}`;
        })
        .join('')}${a.lab ? flLab(a.lx || 180, 246, a.lab, X[a.lab2 || 'L'], 168) : ''}`
    };
  },
  /** Câble encastré, vu en coupe. t : vis, perce, ronge, chaud, bon */
  cable(a) {
    const y = [196, 220, 244],
      C = [FLC.L, FLC.N, 'T'];
    let b = '';
    if (a.t === 'vis' || a.t === 'perce') {
      const fin = a.t === 'vis' ? 252 : 232;
      b = `${flR(168, 74, 24, 14, 3, 'url(#gMe)', 'stroke="#6b7384"')}${flP(`M173 88h14v${fin - 100}l-7 14l-7 -14z`, 'url(#gMe)', 'stroke="#6b7384" stroke-width="1.5"')}${Array.from({ length: 10 }, (_, i) => flL(`M171 ${98 + i * 14}l18 6`, '#6b7384', 2)).join('')}${flEcl(180, a.t === 'vis' ? 222 : 208, 34)}`;
    } else if (a.t === 'ronge')
      b = `${flEcl(196, 206, 26)}<g transform="translate(268,164)">${flP('M-34 10q0 -26 34 -26q28 0 32 26z', '#7d7468', 'stroke="#4b443b" stroke-width="2"')}${flC(-28, -2, 9, '#a89d8d', 'stroke="#4b443b" stroke-width="1.5"')}${flC(-30, 6, 2.4, '#14204a')}${flP('M32 8q28 6 34 -14', 'none', 'stroke="#c99a90" stroke-width="4" stroke-linecap="round"')}</g>`;
    else if (a.t === 'use') b = flEcl(196, 206, 26);
    else if (a.t === 'chaud') b = `${flSuie(180, 214, 62)}${flFume(166, 176)}`;
    return {
      pts: { L: [66, 196], N: [66, 220], T: [66, 244] },
      fond: `${flR(0, 0, 360, 400, 0, '#e4d6bf')}${flR(0, 92, 360, 262, 0, '#c9b594')}${Array.from({ length: 40 }, (_, i) => flC((i * 83) % 360, 98 + ((i * 47) % 250), 2 + (i % 3), '#b39f7d')).join('')}${flR(0, 88, 360, 6, 0, '#fff', 'opacity=".7"')}`,
      h: `${flR(-10, 172, 380, 96, 44, '#4a5262', 'opacity=".9"')}${Array.from({ length: 25 }, (_, i) => flL(`M${i * 16} 174v92`, '#5f6879', 3)).join('')}${flR(-10, 184, 380, 74, 34, '#2b3140')}${C.map(
        (c, i) => {
          if (/ronge|use/.test(a.t) && i < 2)
            return `${flFil(`M-10 ${y[i]}H150`, c, 14)}${flFil(`M250 ${y[i]}H370`, c, 14)}${flL(`M150 ${y[i]}q50 ${i ? -10 : 12} 100 0`, '#d98849', 6)}`;
          return flFil(`M-10 ${y[i]}H370`, c, 14);
        }
      ).join(
        ''
      )}${b}${a.lab ? flLab(180, 322, a.lab, 180, 262) : ''}${flT(12, 78, 'dans la cloison', 13, { a: 'start', c: '#6a5636' })}`
    };
  },
  /** Boîte de dérivation ouverte. eau, sorti (fil échappé), chauffe */
  boite(a) {
    const CL = FLC[a.c || 'L'],
      W = (x, y, c, n = 3) =>
        `<g transform="translate(${x},${y})">${flR(-26, -16, 52, 34, 5, '#e9eff7', 'fill-opacity=".9" stroke="#8fa0b8" stroke-width="1.5"')}${[-16, 0, 16].map(q => flR(q - 6, -12, 12, 16, 2, 'url(#gWa)')).join('')}</g>`;
    return {
      pts: { L: [118, 132], N: [186, 200], T: [250, 146] },
      h: `${flC(184, 188, 134, '#0a1230', 'opacity=".18"')}${flC(180, 180, 132, '#e6e9ef', 'stroke="#aab2c2" stroke-width="4"')}${flC(180, 180, 114, '#cfd5df')}${flFil('M10 120H70Q104 120 104 146', CL, 11)}${a.sorti ? `${flFil('M350 96H290Q220 96 206 116', CL, 11)}${flL('M206 116l-14 10', '#d98849', 6)}` : flFil('M350 96H240Q134 96 134 146', CL, 11)}${flFil('M10 196H140Q170 196 170 214', FLC.N, 11)}${flFil('M350 190H230Q202 190 202 214', FLC.N, 11)}${flFil('M10 280H190Q238 280 238 170', 'T', 11)}${flFil('M350 262H300Q264 262 264 170', 'T', 11)}${W(118, 146)}${W(186, 214)}${W(250, 160)}${a.sorti ? `<circle cx="196" cy="124" r="26" fill="none" class="flm-ko"/>` : ''}${
        a.eau
          ? `${flP('M70 236q50 -14 110 0t112 -2q-22 60 -110 62q-86 -2 -112 -60z', '#6fbdf0', 'opacity=".55"')}<g class="flm-gou">${[
              [96, 98],
              [230, 82],
              [276, 140],
              [150, 268],
              [82, 176]
            ]
              .map(([x, y]) =>
                flP(
                  `M${x} ${y}q9 12 9 17a9 9 0 0 1 -18 0q0 -5 9 -17z`,
                  '#4fa8e8',
                  'stroke="#fff" stroke-width="1.5"'
                )
              )
              .join('')}</g>`
          : ''
      }${a.vert ? `${flC(186, 196, 26, '#4fae8a', 'opacity=".55"')}${flC(118, 128, 20, '#4fae8a', 'opacity=".55"')}` : ''}${a.lab ? flLab(180, 340, a.lab, a.sorti ? 196 : 186, a.sorti ? 126 : 232) : ''}`
    };
  },
  /** Bas du chauffe-eau, capot enlevé. secu : bouton déclenché, calc : tartre */
  ceau(a) {
    return {
      pts: { R1: [128, 236], R2: [208, 236], T: [292, 236], L: [96, 128], N: [146, 128] },
      h: `${flP('M40 40h280v196q0 46 -140 46t-140 -46z', '#0a1230', 'opacity=".16" transform="translate(4,8)"')}${flP('M40 40h280v196q0 46 -140 46t-140 -46z', 'url(#gWl)', 'stroke="#aab2c2" stroke-width="3"')}${flC(180, 170, 104, '#c3ccd9', 'stroke="#8b93a3" stroke-width="4"')}${flR(76, 96, 208, 62, 9, '#2b3247')}${flR(86, 104, 74, 44, 6, '#3a4460')}${flVis(96, 128, 10)}${flVis(146, 128, 10)}${flT(121, 116, 'L     N', 11, { c: '#fff' })}<g>${flC(196, 127, 17, 'url(#gMe)', 'stroke="#14204a" stroke-width="2"')}${flL('M196 127l9 -9', '#e8590c', 4)}</g>${flC(250, a.secu ? 122 : 127, 13, 'url(#gRo)', 'stroke="#5e160c" stroke-width="2"')}${flT(250, 152, 'sécurité', 9.5, { c: '#fff' })}${a.secu ? `<circle cx="250" cy="124" r="25" fill="none" class="flm-ko"/>` : ''}${flP('M128 236V206c0 -26 80 -26 80 0V236', 'none', `stroke="${a.calc ? '#d8cdb6' : '#8b93a3'}" stroke-width="15" stroke-linecap="round"`)}${a.calc ? Array.from({ length: 12 }, (_, i) => flC(126 + ((i * 29) % 86), 188 + ((i * 13) % 30), 6, '#efe7d4')).join('') : ''}${flVis(128, 236, 13)}${flVis(208, 236, 13)}${flL('M292 206v18', '#8b93a3', 8)}${flVis(292, 236, 12)}${flT(168, 268, 'résistance', 13)}${flT(292, 268, 'cuve', 13)}${a.lab ? (a.secu ? flLab(180, 40, a.lab, 270, 118) : flLab(180, 322, a.lab, 180, 206)) : ''}`
    };
  },
  /** Ampoule tenue à la main : filament coupé, LED, douille */
  ampoule(a) {
    return {
      pts: { a: [180, 268], b: [148, 236] },
      h: `<g transform="translate(180,150)">${flP('M-34 48h68c5 -30 44 -52 44 -96a78 78 0 0 0 -156 0c0 44 39 66 44 96z', a.led ? 'url(#gPl)' : 'url(#gGl)', 'stroke="#93a0b5" stroke-width="3" transform="translate(0,-6)"')}${a.led ? `${flR(-42, 14, 84, 30, 8, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width="2"')}` : `${flL('M-12 40L-28 -34M12 40L28 -34', '#8b93a3', 3)}${a.bon ? flL('M-28 -34l10 14l10 -14l8 14l9 -14l10 14l9 -14', '#e8890c', 4) : `${flL('M-28 -34l10 14l8 -10', '#4a3a2c', 4)}${flL('M28 -34l-9 14l-6 -4', '#4a3a2c', 4)}${flC(0, -46, 26, '#5b4a3a', 'opacity=".28"')}`}`}${flP('M-50 -60q-10 30 4 58', 'none', 'stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".7"')}${flR(-34, 46, 68, 54, 6, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${[56, 70, 84].map(y => flL(`M-34 ${y}q34 10 68 0`, '#7c869a', 3)).join('')}${flP('M-20 100h40l-10 16h-20z', '#2b3247')}</g>${a.lab ? flLab(180, 340, a.lab, 180, 130) : ''}`
    };
  },
  /** Interrupteur démonté. casse : lame cassée, voy : voyant au néon, bleu : c'est le neutre qui est coupé */
  inter(a) {
    const c1 = a.bleu ? FLC.N : FLC.L,
      c2 = a.bleu ? FLC.N : FLC.R;
    return {
      pts: { L: [118, 132], 1: [242, 132] },
      h: `${flR(56, 52, 248, 200, 24, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(56, 52, 248, 200, 24, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${flR(88, 96, 184, 116, 12, '#cfd5e0')}${flFil('M118 400V180', c1, 14)}${flFil('M242 400V180', c2, 14)}${flL('M118 188V150M242 188V150', '#d98849', 6)}${flR(98, 144, 40, 26, 4, 'url(#gBb)', 'stroke="#8f6a22"')}${flR(222, 144, 40, 26, 4, 'url(#gBb)', 'stroke="#8f6a22"')}${flVis(118, 132, 14)}${flVis(242, 132, 14)}${a.casse ? `${flL('M138 156h34', '#b87333', 9)}${flL('M188 140l30 -22', '#b87333', 9)}<circle cx="184" cy="146" r="28" fill="none" class="flm-ko"/>` : flL(a.ferme ? 'M138 156h84' : 'M138 156l74 -34', '#b87333', 9)}${a.voy ? `${flL('M118 112C130 72 150 72 162 80M242 112C230 72 210 72 198 80', '#8b93a3', 3)}<rect x="160" y="70" width="40" height="20" rx="10" fill="#ff9a4a" stroke="#8b4513" stroke-width="2" class="blink"/>` : ''}${flT(92, 118, 'L', 15)}${flT(268, 118, '1', 15)}${a.lab ? flLab(180, 286, a.lab, a.casse ? 184 : a.voy ? 180 : 118, a.casse ? 150 : a.voy ? 84 : 200) : ''}`
    };
  },
  /** Plaque signalétique */
  plaque(a) {
    return {
      h: `${flR(40, 74, 280, 214, 12, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(40, 74, 280, 214, 12, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${[
        [54, 88],
        [306, 88],
        [54, 274],
        [306, 274]
      ]
        .map(([x, y]) => flC(x, y, 5, '#7c869a'))
        .join('')}${flT(180, 112, a.t || '', 18)}${flL('M64 126h232', '#7c869a', 1.5)}${a.l
        .map(
          ([n, v, on], i) =>
            `${on ? flR(58, 136 + i * 30, 244, 26, 6, '#ffcf1a') : ''}${flT(68, 155 + i * 30, n, 15, { a: 'start', w: 700 })}${flT(292, 155 + i * 30, v, 16, { a: 'end' })}`
        )
        .join('')}${a.lab ? flLab(180, 336, a.lab, null) : ''}`
    };
  },
  /** Boîte à bornes d'un moteur. c : 'Y', 'D' ou '' */
  moteur(a) {
    const X = [104, 180, 256];
    return {
      pts: {
        U: [104, 190],
        V: [180, 190],
        W: [256, 190],
        U2: [180, 120],
        V2: [256, 120],
        W2: [104, 120],
        T: [312, 234]
      },
      h: `${flR(34, 56, 304, 208, 18, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(34, 56, 304, 208, 18, 'url(#gMo)', 'stroke="#2f3b52" stroke-width="3"')}${flR(52, 74, 252, 164, 10, '#26334d')}${a.c === 'Y' ? flR(92, 111, 176, 18, 8, 'url(#gCu)', 'stroke="#6e3a14" stroke-width="1.5"') : a.c === 'D' ? X.map(x => flR(x - 9, 110, 18, 90, 8, 'url(#gCu)', 'stroke="#6e3a14" stroke-width="1.5"')).join('') : ''}${X.map((x, i) => flFil(`M${x} 400V206`, ['#8b4513', '#222', '#8a8a8a'][i], 13)).join('')}${X.map((x, i) => `${flVis(x, 120, 14)}${flVis(x, 190, 14)}${flT(x, 98, ['W2', 'U2', 'V2'][i], 14, { c: '#fff' })}${flT(x + 24, 218, ['U1', 'V1', 'W1'][i], 14, { c: '#fff' })}`).join('')}${flFil('M312 400V250', 'T', 13)}${flVis(312, 234, 13)}${a.lab ? flLab(180, 292, a.lab, a.lx || 180, a.ly || 130) : ''}`
    };
  },
  /** Condensateur. gonfle */
  cond(a) {
    return {
      pts: { a: [150, 96], b: [210, 96] },
      h: `${flR(112, 118, 136, 160, 16, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(112, 118, 136, 160, 16, 'url(#gWl)', 'stroke="#8b93a3" stroke-width="2"')}${a.gonfle ? flP('M112 134q68 -44 136 0v-6q-68 -52 -136 0z', '#c9b273', 'stroke="#7c5a1a" stroke-width="2"') : ''}${flR(144, 92, 12, 32, 2, 'url(#gMe)', 'stroke="#7c869a"')}${flR(204, 92, 12, 32, 2, 'url(#gMe)', 'stroke="#7c869a"')}${flT(180, 190, a.v || '20 µF', 24)}${flT(180, 216, '450 V ~', 15)}${flL('M136 238h88', '#c3c9d6', 2)}${flT(180, 260, 'permanent', 12, { c: '#4b5a78' })}${a.lab ? flLab(180, 330, a.lab, 180, 128) : ''}`
    };
  },
  /** Connecteurs MC4 côté panneaux. brule */
  mc4(a) {
    return {
      pts: { p: [150, 200], n: [150, 262] },
      fond: `${flR(0, 0, 360, 400, 0, '#7da2d8')}${Array.from({ length: 5 }, (_, i) => flR(8 + i * 72, 8, 66, 120, 3, 'url(#gPv)', 'stroke="#c3ccda" stroke-width="2"')).join('')}${flR(0, 134, 360, 266, 0, '#b98b63')}${Array.from({ length: 7 }, (_, i) => flL(`M0 ${160 + i * 36}h360`, '#a5774f', 3)).join('')}`,
      h: `${flL('M-10 200H120M240 200H370M-10 262H120M240 262H370', '#1b2136', 13)}${[200, 262].map((y, i) => `${flR(112, y - 15, 66, 30, 7, '#2b3247', 'stroke="#0a1230" stroke-width="2"')}${flR(178, y - 12, 66, 24, 6, '#39435c', 'stroke="#0a1230" stroke-width="2"')}${flT(70, y - 14, i ? '−' : '+', 22, { c: '#fff' })}`).join('')}${a.brule ? `${flSuie(178, 200, 40)}${flFume(170, 172)}` : ''}${a.lab ? flLab(180, 326, a.lab, 178, 216) : ''}`
    };
  },
  /** Fiche ou prise RJ45, huit fils dans l'ordre T568B. faux : paire inversée */
  rj(a) {
    const C = [
        ['#fff', '#f57c00'],
        ['#f57c00'],
        ['#fff', '#2e9d57'],
        ['#1e88e5'],
        ['#fff', '#1e88e5'],
        ['#2e9d57'],
        ['#fff', '#8b5a2b'],
        ['#8b5a2b']
      ],
      O = a.faux ? [0, 1, 2, 3, 4, 7, 6, 5] : [0, 1, 2, 3, 4, 5, 6, 7];
    return {
      pts: { p: [180, 84] },
      h: `${flR(86, 60, 188, 150, 12, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(86, 60, 188, 150, 12, '#eaf2fb', 'fill-opacity=".9" stroke="#8fa0b8" stroke-width="2.5"')}${O.map(
        (k, i) => {
          const x = 104 + i * 21.8,
            c = C[k],
            d = `M${x} 92V214Q${x} 250 ${140 + i * 11} 290V400`;
          return `${flL(d, '#0a1230', 12, 'opacity=".4"')}${flL(d, c[0], 10)}${c[1] ? `<path d="${d}" fill="none" stroke="${c[1]}" stroke-width="10" stroke-dasharray="9 9"/>` : ''}${flR(x - 5, 66, 10, 30, 2, 'url(#gBb)')}${flT(x, 58, i + 1, 13)}`;
        }
      ).join(
        ''
      )}${flR(122, 316, 116, 90, 14, '#8a94a8', 'stroke="#5b6780" stroke-width="2"')}${a.faux ? `<rect x="198" y="96" width="78" height="100" rx="12" fill="none" class="flm-ko"/>` : ''}${a.lab ? flLab(180, 262, a.lab, null) : ''}`
    };
  },
  /** Relais thermique. r : réglage, def : déclenché */
  therm(a) {
    const an = a.an == null ? -20 : a.an;
    return {
      pts: { 95: [112, 238], 96: [160, 238] },
      h: `${flR(74, 54, 212, 216, 14, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(74, 54, 212, 216, 14, 'url(#gDk)', 'stroke="#0a1230" stroke-width="2"')}${flC(138, 130, 42, 'url(#gMe)', 'stroke="#0a1230" stroke-width="2"')}<g transform="rotate(${an} 138 130)">${flL('M138 130v-34', '#e8590c', 7)}</g>${flT(96, 96, a.min || '2,5', 12, { c: '#fff' })}${flT(182, 96, a.max || '4', 12, { c: '#fff' })}${flT(138, 192, a.r || '3,4 A', 19, { c: '#ffcf1a' })}${flR(210, 92, 52, 38, 7, '#1e6fd9', 'stroke="#0a1230" stroke-width="2"')}${flT(236, 116, 'RESET', 12, { c: '#fff' })}${flR(210, 150, 52, 30, 5, a.def ? '#e53935' : '#1f9d55')}${flT(236, 170, a.def ? 'déf.' : 'ok', 13, { c: '#fff' })}${[112, 160, 208, 256].map((x, i) => `${flVis(x, 238, 11)}${flT(x, 222, ['95', '96', '97', '98'][i], 11, { c: '#fff' })}`).join('')}${a.lab ? flLab(180, 312, a.lab, a.lx || 236, a.ly || 170) : ''}`
    };
  },
  /** Cartouche fusible. mort */
  fus(a) {
    return {
      pts: { a: [66, 170], b: [294, 170] },
      h: `${flR(44, 128, 272, 84, 20, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(84, 130, 192, 80, 10, 'url(#gCe)', 'stroke="#a98d6c" stroke-width="2"')}${flR(44, 124, 52, 92, 10, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${flR(264, 124, 52, 92, 10, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}${flT(180, 164, a.c || '6 A aM', 21)}${flT(180, 188, '10 × 38   500 V', 13, { c: '#6a5636' })}${a.lab ? flLab(180, 282, a.lab, a.mort ? 180 : null, 212) : ''}`
    };
  },
  /** Un appareil, sa fiche branchée (br) ou débranchée ; fi : la fiche tenue en main, pour y mesurer. q : clé de FL_APP */
  app(a, te, F) {
    const corps = `${flOmb(flR(40, 292, 168, 12, 6, '#0a1230'))}<g transform="translate(124,214) scale(1.14)">${(FL_APP[a.q] || FL_APP.ll)(a)}</g>`,
      terre = a.fuite
        ? `<g class="flm-gou">${flL('M124 226V272', '#e53935', 5, 'stroke-dasharray="7 7"')}${flL('M104 278h40M111 286h26M118 294h12', '#1f9d55', 4)}</g>`
        : '';
    if (a.fi)
      return {
        fond: flDedans(F),
        pts: { p: [300, 176], n: [300, 226], T: [262, 201], c: [110, 170] },
        h: `${corps}${terre}${flL('M190 262C214 300 222 262 222 240', '#2b3247', 9)}${flR(206, 156, 66, 92, 18, 'url(#gDk)', 'stroke="#0a1230" stroke-width="2"')}${flR(270, 170, 40, 12, 5, 'url(#gMe)', 'stroke="#7c869a"')}${flR(270, 220, 40, 12, 5, 'url(#gMe)', 'stroke="#7c869a"')}${flC(262, 201, 8, '#d4a640', 'stroke="#6d5320" stroke-width="2"')}${flT(322, 181, 'L', 13)}${flT(322, 231, 'N', 13)}${flT(240, 206, 'terre', 12, { c: '#fff' })}`
      };
    return {
      fond: flDedans(F),
      pts: { L: [283, 241], N: [303, 241], T: [293, 224], c: [110, 170] },
      h: `${corps}${terre}${flL(a.br ? 'M196 268C226 330 250 300 276 262' : 'M196 268C220 330 250 330 262 330', '#2b3247', 6)}${flR(254, 200, 78, 78, 14, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${flC(293, 239, 28, 'url(#gWl)', 'stroke="#c3c9d6"')}${flC(283, 241, 3.5, '#1b2233')}${flC(303, 241, 3.5, '#1b2233')}${flC(293, 224, 3.5, 'url(#gMe)')}${a.br ? flC(293, 239, 22, 'url(#gDk)') : flFiche(284, 330, 1)}${a.ecl ? flEcl(a.br ? 293 : 124, a.br ? 214 : 200, 30) : ''}${a.lab ? flLab(a.lx || 180, 374, a.lab, a.tx || null, a.ty) : ''}`
    };
  },
  /** L'écran du Linky, en grand */
  linky(a) {
    return {
      h: `${flR(66, 40, 228, 316, 26, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(66, 40, 228, 316, 26, 'url(#gGr)', 'stroke="#a7ada0" stroke-width="2"')}${flP('M66 250h228v80a26 26 0 0 1 -26 26h-176a26 26 0 0 1 -26 -26z', '#c9d957')}${flR(88, 74, 184, 90, 8, a.noir ? '#2b3440' : '#17202b')}${a.noir ? '' : `<text x="180" y="112" class="bmini lcd" style="font-size:${a.l1.length > 13 ? 17 : 21}px">${esc(a.l1)}</text><text x="180" y="144" class="bmini lcd" style="font-size:${(a.l2 || '').length > 15 ? 14 : 18}px">${esc(a.l2 || '')}</text>`}${flC(140, 296, 19, '#fff', 'stroke="#8b93a3" stroke-width="2"')}${flC(220, 296, 19, '#fff', 'stroke="#8b93a3" stroke-width="2"')}${flT(140, 303, '−', 22)}${flT(220, 303, '+', 22)}${flC(180, 200, 5, a.voy || '#8b93a3')}${flT(180, 226, 'Linky', 15, { c: '#6b7384' })}${a.lab ? flLab(180, 378, a.lab, null) : ''}`
    };
  },
  /** Prise vue de face. brule, vide (obturateurs), pointes dans les alvéoles */
  prise(a) {
    return {
      pts: { N: [152, 172], L: [208, 172], T: [180, 118] },
      fond: `${flR(0, 0, 360, 400, 0, '#f1e2c9')}${flR(0, 372, 360, 28, 0, '#fff')}`,
      h: `${flR(66, 46, 228, 228, 26, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(66, 46, 228, 228, 26, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${flC(180, 160, 88, 'url(#gWl)', 'stroke="#c3c9d6" stroke-width="3"')}${a.brule ? `${flSuie(210, 172, 44)}${flFume(212, 126)}` : ''}${flC(152, 172, 9, '#1b2233')}${flC(208, 172, 9, a.brule ? '#0b0502' : '#1b2233')}${flR(174, 88, 12, 34, 5, 'url(#gMe)', 'stroke="#7c869a"')}${a.rep ? `${flT(122, 178, 'N', 16)}${flT(238, 178, 'L', 16)}${flT(206, 110, 'PE', 14)}` : ''}${a.lab ? flLab(180, 312, a.lab, a.lx || 208, a.ly || 186) : ''}`
    };
  },
  /** Sortie de plafond : boîte DCL ouverte, ampoule enlevée */
  dcl(a) {
    return {
      pts: { L: [128, 158], N: [180, 158], T: [232, 158] },
      fond: `${flR(0, 0, 360, 400, 0, '#f1e2c9')}${flR(0, 0, 360, 66, 0, '#fff')}`,
      h: `${flFil('M128 0V130', FLC.R, 13)}${flFil('M180 0V130', FLC.N, 13)}${flFil('M232 0V130', 'T', 13)}${flR(78, 104, 204, 100, 16, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(78, 104, 204, 100, 16, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${[128, 180, 232].map((x, i) => `${flR(x - 16, 124, 32, 26, 4, 'url(#gBb)', 'stroke="#8f6a22"')}${flVis(x, 158, 13)}${flT(x, 194, ['L', 'N', 'PE'][i], 14)}`).join('')}${a.sorti ? `<circle cx="128" cy="140" r="30" fill="none" class="flm-ko"/>` : ''}${a.lab ? flLab(180, 252, a.lab, 180, 204) : ''}`
    };
  },
  /** Disjoncteur en gros plan avec son câble. c : calibre, s : section, brule, w : couleur de borne */
  disj(a) {
    return {
      pts: { N: [146, 250], L: [214, 250], hN: [146, 74], hL: [214, 74] },
      h: `${flR(0, 142, 360, 44, 0, 'url(#gMe)', 'stroke="#8b93a3"')}${flFil('M146 400V262', FLC.N, a.gros || 13)}${flFil('M214 400V262', FLC.L, a.gros || 13)}${flFil('M146 0V64', FLC.N, 16)}${flFil('M214 0V64', FLC.L, 16)}${flR(110, 50, 140, 226, 10, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width="2"')}${flR(116, 92, 128, 138, 6, 'url(#gPl)')}${flT(180, 116, a.c || 'C16', 22)}${flR(160, 126, 40, 74, 6, 'url(#gDk)')}${flR(163, a.off ? 164 : 129, 34, 33, 4, 'url(#gLv)')}${flT(180, a.off ? 186 : 151, a.off ? 'O' : 'I', 17, { c: '#fff' })}${flT(180, 220, a.i || '4 500 A', 11, { c: '#4b5a78' })}${a.brule ? flSuie(214, 250, 38) : ''}${flVis(146, 74, 13)}${flVis(214, 74, 13)}${flVis(146, 250, 13)}${flVis(214, 250, 13, { brule: a.brule })}${flT(120, 78, 'N', 12)}${flT(240, 78, 'L', 12)}${a.brule ? flFume(220, 222) : ''}${a.s ? flLab(a.sx || 288, 346, a.s, 220, 340) : ''}${a.lab ? flLab(a.lx || 86, 316, a.lab, a.tx || 206, a.ty || 262) : ''}`
    };
  },
  /** Borne de recharge */
  borneve(a) {
    return {
      pts: { T: [118, 250] },
      fond: `${flR(0, 0, 360, 400, 0, '#c9ced8')}${flR(0, 330, 360, 70, 0, '#8c93a3')}`,
      h: `${flR(66, 56, 128, 214, 26, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(66, 56, 128, 214, 26, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="3"')}${flR(86, 80, 88, 14, 7, a.ok ? '#43a047' : '#e53935', a.ok ? '' : 'class="blink"')}${flC(130, 160, 36, 'url(#gDk)')}${flC(130, 160, 19, '#0d1326')}${flT(130, 226, a.t || 'défaut terre', 13)}${flVis(118, 250, 9)}${flL('M160 178C210 260 220 220 236 282', '#1b2136', 9)}<g transform="translate(274,292) scale(2.5)">${bacAppIcon('voiture', a.ok, 0)}</g>${a.lab ? flLab(180, 372, a.lab, null) : ''}`
    };
  },
  /** Onduleur */
  ondul(a) {
    return {
      pts: { L: [118, 256], N: [150, 256] },
      fond: `${flR(0, 0, 360, 400, 0, '#d9cbb2')}`,
      h: `${flR(74, 50, 212, 226, 20, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(74, 50, 212, 226, 20, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width="3"')}${flR(98, 80, 164, 66, 8, '#17202b')}<text x="180" y="108" class="bmini lcd" style="font-size:18px">${esc(a.l1 || '')}</text><text x="180" y="132" class="bmini lcd" style="font-size:15px">${esc(a.l2 || '')}</text>${flC(180, 184, 11, a.ok ? '#43a047' : '#e53935', a.ok ? '' : 'class="blink"')}${flFil('M118 400V262', FLC.L, 10)}${flFil('M150 400V262', FLC.N, 10)}${flL('M214 276V400', '#d32f2f', 9)}${flL('M242 276V400', '#1b2136', 9)}${flVis(118, 256, 9)}${flVis(150, 256, 9)}${flT(134, 238, 'AC', 12)}${flT(228, 262, 'DC', 12)}${a.lab ? flLab(180, 372, a.lab, null) : ''}`
    };
  },
  /** Prise de terre : barrette de mesure et piquet */
  terre(a) {
    return {
      pts: { a: [180, 176], b: [180, 96] },
      fond: `${flR(0, 0, 360, 210, 0, '#e4d6bf')}${flR(0, 210, 360, 190, 0, '#8a6242')}${flL('M0 210h360', '#5f7f45', 9)}`,
      h: `${flFil('M180 0V84', 'T', 14)}${flR(130, 74, 100, 118, 10, '#e6e9ef', 'stroke="#8b93a3" stroke-width="2.5"')}${flVis(180, 96, 13)}${flVis(180, 176, 13)}<g ${a.ouv ? 'transform="rotate(58 180 176)"' : ''}>${flR(171, 90, 18, 92, 5, 'url(#gCu)', 'stroke="#6e3a14" stroke-width="1.5"')}</g>${flL('M180 192V244', '#c8773a', 8)}${flR(174, 238, 12, 146, 4, 'url(#gCu)', 'stroke="#6e3a14" stroke-width="1.5"')}<g stroke="#6fdc5c" stroke-width="3" fill="none" opacity=".8">${[24, 44, 64].map(r => `<path d="M${180 - r} 330a${r} ${r * 0.55} 0 0 0 ${2 * r} 0"/>`).join('')}</g>${a.lab ? flLab(a.lx || 180, 40, a.lab, null) : ''}`
    };
  },
  /** Contacteur ouvert : contact auxiliaire encrassé ou bobine */
  contact(a) {
    return {
      pts: { 13: [112, 92], 14: [112, 246], A1: [248, 92], A2: [248, 246] },
      h: `${flR(60, 56, 240, 224, 14, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(60, 56, 240, 224, 14, 'url(#gDk)', 'stroke="#0a1230" stroke-width="2"')}${flL('M112 104V140M112 200V234', '#c8773a', 9)}${a.ferme ? flR(84, 142, 56, 13, 4, 'url(#gCu)') : flR(84, 126, 56, 13, 4, 'url(#gCu)', 'transform="translate(0,-2)"')}${flR(84, 192, 56, 13, 4, a.sale ? '#241a14' : 'url(#gCu)')}${a.sale ? `${flSuie(112, 188, 26)}<circle cx="112" cy="184" r="34" fill="none" class="flm-ko"/>` : ''}${flR(212, 130, 72, 84, 8, a.col ? '#8a5a2a' : '#c8773a', 'stroke="#6e3a14" stroke-width="2"')}${[0, 1, 2, 3, 4, 5].map(i => flL(`M212 ${140 + i * 13}h72`, '#6e3a14', 2)).join('')}${a.col ? flFume(240, 126) : ''}${flL('M248 104V130M248 214V234', '#c8773a', 5)}${Object.entries(
        { 13: [112, 92], 14: [112, 246], A1: [248, 92], A2: [248, 246] }
      )
        .map(([k, [x, y]]) => `${flVis(x, y, 12)}${flT(x + 26, y + 5, k, 13, { c: '#fff' })}`)
        .join(
          ''
        )}${flT(248, 178, a.col ? 'grillée' : 'bobine', 13, { c: '#fff' })}${a.lab ? flLab(180, 322, a.lab, a.lx || 112, a.ly || 204) : ''}`
    };
  },
  /** Variation de tension : barre graphique */
  jauge(a) {
    const y = v => 300 - ((v - a.min) / (a.max - a.min)) * 220;
    return {
      h: `${flR(30, 48, 300, 300, 18, '#fff')}${flT(180, 78, a.t, 17)}${flR(150, 80, 60, 220, 8, '#e4e9f1')}${flR(150, y(a.v), 60, 300 - y(a.v), 8, a.ok ? '#1f9d55' : '#e53935')}${(a.li || []).map(([v, n]) => `${flL(`M136 ${y(v)}h88`, '#14204a', 2.5, 'stroke-dasharray="6 5"')}${flT(130, y(v) + 5, n, 13, { a: 'end' })}`).join('')}${flT(228, Math.max(98, y(a.v) + 8), a.n, 22, { a: 'start', c: a.ok ? '#1f7a43' : '#c62828' })}${flTx(180, 326, a.b || '', 40, 13)}`
    };
  },
  /** Fil dénudé et vis : bon ou mauvais */
  denude(a) {
    const n = { bon: 0, long: 34, court: -18 }[a.t || 'bon'];
    return {
      h: `${flR(74, 70, 212, 118, 14, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(74, 70, 212, 118, 14, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${flR(140, 92, 80, 96, 8, 'url(#gBb)', 'stroke="#8f6a22" stroke-width="2"')}${flL(`M180 ${200 + n}V${a.t === 'court' ? 184 : 130}`, '#d98849', 16)}${flFil(`M180 400V${204 + n}`, a.c === 'N' ? FLC.N : a.c === 'T' ? 'T' : FLC.L, 30)}${flVis(180, 118, 20)}${a.cote ? `${flL('M252 132v70M244 132h16M244 202h16', '#14204a', 2.5)}${flT(268, 172, a.cote, 15, { a: 'start' })}` : ''}${a.t === 'bon' ? flC(300, 90, 0, '#fff') : ''}${a.lab ? flLab(180, 330, a.lab, 180, 210 + n) : ''}`
    };
  },
  /** Bornier quelconque. f : [[nom, couleur, état]…], t : titre */
  bornier(a) {
    const n = a.f.length,
      pas = Math.min(74, 270 / n),
      X = i => 180 + (i - (n - 1) / 2) * pas,
      pts = {};
    a.f.forEach(([k], i) => (pts[k] = [X(i), 134]));
    return {
      pts,
      h: `${flR(34, 54, 292, 162, 16, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(34, 54, 292, 162, 16, a.som ? 'url(#gDk)' : 'url(#gGr)', 'stroke="#8b93a3" stroke-width="2"')}${a.t ? flT(180, 80, a.t, 15, { c: a.som ? '#fff' : '#14204a' }) : ''}${a.f
        .map(([k, c, e], i) => {
          const x = X(i),
            sorti = e === 'sorti';
          return `${flFil(sorti ? `M${x} 400V280q0 -22 -16 -30` : `M${x} 400V178`, c === 'T' ? 'T' : FLC[c] || c, 13)}${sorti ? flL(`M${x - 16} 250q-6 -4 -8 -10`, '#d98849', 6) : flL(`M${x} 188V160`, '#d98849', 6)}${e === 'brule' ? flSuie(x, 146, 42) : ''}${flR(x - 19, 150, 38, 26, 4, e === 'brule' ? '#5a4030' : 'url(#gBb)', 'stroke="#8f6a22" stroke-width="1.5"')}${flVis(x, 134, 14, { brule: e === 'brule' })}${flT(x, 108, k, k.length > 3 ? 12 : 16, { c: a.som ? '#fff' : '#14204a' })}${e === 'brule' ? flFume(x - 6, 100) : ''}${e === 'lache' || sorti ? `<circle cx="${sorti ? x - 16 : x}" cy="${sorti ? 246 : 164}" r="28" class="flm-ko" fill="none"/>` : ''}`;
        })
        .join('')}${a.lab ? flLab(180, 246, a.lab, a.lab2 ? pts[a.lab2][0] : null, 178) : ''}`
    };
  },
  /** Alimentation 12 V de spots. hs */
  driver(a) {
    return {
      pts: { L: [66, 146], N: [66, 190], p: [294, 146], n: [294, 190] },
      h: `${flFil('M-10 146H60', FLC.L, 11)}${flFil('M-10 190H60', FLC.N, 11)}${flFil('M300 146H370', '#d32f2f', 9)}${flFil('M300 190H370', '#1b2136', 9)}${flR(48, 104, 264, 128, 12, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(48, 104, 264, 128, 12, '#fff', 'stroke="#8b93a3" stroke-width="2"')}${flT(180, 134, 'Alimentation LED', 16)}${flT(180, 158, a.p || '30 W', 21)}${flT(180, 180, 'entrée 230 V ~', 12.5, { c: '#4b5a78' })}${flT(180, 198, 'sortie 12 V =', 12.5, { c: '#4b5a78' })}${[
        [66, 146],
        [66, 190],
        [294, 146],
        [294, 190]
      ]
        .map(([x, y]) => flVis(x, y, 11))
        .join('')}${a.hs ? flSuie(236, 206, 26) : ''}${a.lab ? flLab(180, 262, a.lab, null) : ''}`
    };
  },
  /** Parafoudre du tableau. hs : fenêtre rouge */
  para(a) {
    return {
      pts: { L: [146, 84], N: [180, 84], T: [214, 244] },
      h: `${flR(0, 148, 360, 40, 0, 'url(#gMe)', 'stroke="#8b93a3"')}${flFil('M146 0V84', FLC.L, 12)}${flFil('M180 0V84', FLC.N, 12)}${flFil('M180 400V250', 'T', 15)}${flR(112, 62, 136, 208, 10, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(112, 62, 136, 208, 10, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width="2"')}${flVis(146, 84, 11)}${flVis(180, 84, 11)}${flVis(180, 248, 11)}${flR(122, 108, 116, 116, 6, '#fff', 'stroke="#c4ccda"')}${flT(180, 130, 'Parafoudre', 15)}${flT(180, 147, 'type 2', 12.5, { c: '#4b5a78' })}${[146, 200].map((x, i) => `${flR(x - 16, 158, 46, 54, 5, '#e4e9f1', 'stroke="#aab2c2"')}${flR(x - 6, 168, 26, 14, 3, a.hs ? '#e53935' : '#43a047', a.hs ? 'class="blink"' : '')}${flT(x + 7, 202, i ? 'N' : 'L', 12)}`).join('')}${a.lab ? flLab(180, 300, a.lab, 180, 176) : ''}`
    };
  },
  /** Barrette de terre du tableau */
  barre(a) {
    return {
      pts: { a: [96, 150], b: [270, 150] },
      h: `${flR(40, 116, 280, 70, 10, '#0a1230', 'opacity=".18" transform="translate(4,7)"')}${flR(40, 116, 280, 70, 10, 'url(#gBb)', 'stroke="#8f6a22" stroke-width="2"')}${[70, 114, 158, 202, 246, 290].map((x, i) => `${flFil(i === a.def ? `M${x - 8} 400V250q0 -20 -12 -26` : `M${x} 400V176`, 'T', 13)}${flVis(x, 142, 13)}`).join('')}${a.def != null ? `<circle cx="${70 + a.def * 44}" cy="190" r="30" fill="none" class="flm-ko"/>` : ''}${a.lab ? flLab(180, 74, a.lab, a.def != null ? 70 + a.def * 44 : null, 128) : ''}`
    };
  },
  /** Tension à l'écran d'un oscillogramme : pour le variateur et le voyant LED */
  led(a, te) {
    return {
      fond: `${flR(0, 0, 360, 400, 0, a.jour ? '#d7dfec' : '#252b46')}`,
      h: `${flR(80, 0, 200, 22, 0, a.jour ? '#fff' : '#3a4266')}${flL('M180 22v60', '#8b93a3', 5)}${flC(180, 146, 110, 'url(#bglow)', `opacity="${a.k}"`)}<g transform="translate(180,146)">${flP('M-28 -26h56c4 18 30 26 30 58a58 58 0 0 1 -116 0c0 -32 26 -40 30 -58z', 'url(#gPl)', 'stroke="#93a0b5" stroke-width="2"')}${flP('M-28 -26h56c4 18 30 26 30 58a58 58 0 0 1 -116 0c0 -32 26 -40 30 -58z', '#ffd84a', `opacity="${a.k}"${a.cl ? ' class="flm-cl2"' : ''}`)}${flR(-26, -64, 52, 40, 6, 'url(#gMe)', 'stroke="#7c869a" stroke-width="2"')}</g>${a.lab ? flLab(180, 330, a.lab, 180, 236) : ''}`
    };
  }
};

/**
 * Le mur du chantier, en élévation. F.mur : { L: largeur en m, o: [{ t, x, h, n }], ch: [[x1, h1, x2, h2], …], por }
 * étape.etat : trace, saignee, boite, gaine, fils, rebouche, pose, essai (tout ce qui précède est fait).
 */
const FL_ET = ['trace', 'saignee', 'boite', 'gaine', 'fils', 'rebouche', 'pose', 'essai'];
FILM_SC.mur = (F, e, Z, te) => {
  const M = F.mur,
    n = FL_ET.indexOf(e.etat),
    ec = Math.min(118, 330 / M.L),
    X = x => 180 - (M.L * ec) / 2 + x * ec,
    sol = 352,
    Y = h => sol - h * ec,
    fait = k => n >= FL_ET.indexOf(k),
    ch = (M.ch || []).map(([a, b, c, d]) => `M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}`).join(''),
    w = [];
  w.push([
    'mur',
    `${flR(X(0), Y(2.5), M.L * ec, 2.5 * ec, 0, '#f4ead8', 'stroke="#cdbb9b" stroke-width="2"')}${M.por ? `${flR(X(M.por), Y(2.04), 0.83 * ec, 2.04 * ec, 2, '#b98b63', 'stroke="#8a6242" stroke-width="3"')}${flC(X(M.por) + 0.72 * ec, Y(1), 4, '#ffcf1a')}` : ''}${M.dec === 'cuisine' ? `${flR(X(0.2), Y(0.92), (M.L - 0.4) * ec, 0.92 * ec, 3, '#e6eaf2', 'stroke="#aab2c2" stroke-width="2"')}${flR(X(0.15), Y(0.95), (M.L - 0.3) * ec, 6, 2, '#6b5444')}` : ''}${flR(X(0), sol - 5, M.L * ec, 5, 0, '#fff')}${flR(0, sol, 360, 48, 0, '#a98a63')}`
  ]);
  if (ch && fait('saignee') && !fait('rebouche'))
    w.push(['sai', flL(ch, '#b7a27d', 15, 'style="stroke-linecap:butt"')]);
  if (ch && n === 0) w.push(['tr', flL(ch, '#2457c5', 2.5, 'stroke-dasharray="7 6"')]);
  if (ch && fait('gaine') && !fait('rebouche'))
    w.push(['ga', `${flL(ch, '#4a5262', 9)}${flL(ch, '#7d879b', 9, 'stroke-dasharray="2 3" opacity=".6"')}`]);
  if (ch && fait('fils') && !fait('rebouche'))
    w.push([
      'fi',
      `<g class="flm-fi">${flL(ch, '#8b4513', 2.5, 'transform="translate(-3,0)"')}${flL(ch, '#1e88e5', 2.5)}${flL(ch, '#2e9d57', 2.5, 'transform="translate(3,0)"')}</g>`
    ]);
  if (ch && fait('rebouche')) w.push(['re', flL(ch, '#fbf4e6', 15, `opacity="${n > 5 ? 0.45 : 1}"`)]);
  w.push([
    'ob',
    M.o
      .map(o => {
        const x = X(o.x),
          y = Y(o.h),
          s = 21;
        if (o.t === 'plaf')
          return `${flL(`M${x} ${Y(2.5)}v${fait('pose') ? 22 : 8}`, '#5b6780', 3)}${fait('pose') ? `${n > 6 ? flC(x, Y(2.5) + 34, 42, 'url(#bglow)') : ''}${flC(x, Y(2.5) + 34, 13, n > 6 ? '#ffe066' : '#eef2fb', 'stroke="#8b93a3" stroke-width="2"')}` : ''}`;
        if (o.t === 'tab')
          return `${flR(x - 20, y - 26, 40, 60, 4, '#fff', 'stroke="#8b93a3" stroke-width="2"')}${[0, 1, 2].map(i => flR(x - 15, y - 19 + i * 17, 30, 11, 2, '#c3ccd9')).join('')}`;
        if (!fait('boite'))
          return n === 0
            ? `${flC(x, y, s / 1.6, 'none', 'stroke="#2457c5" stroke-width="2.5" stroke-dasharray="5 4"')}${flL(`M${x - 18} ${y}h36M${x} ${y - 18}v36`, '#2457c5', 1.5)}`
            : flC(x, y, s / 1.6, '#b7a27d');
        if (!fait('pose'))
          return `${flC(x, y, s / 1.6, '#39435c', 'stroke="#8b93a3" stroke-width="2.5"')}${fait('fils') ? `${flL(`M${x - 4} ${y}q-6 8 -9 5`, '#8b4513', 2.5)}${flL(`M${x} ${y}q0 9 0 11`, '#1e88e5', 2.5)}${flL(`M${x + 4} ${y}q6 8 9 5`, '#2e9d57', 2.5)}` : ''}`;
        return `${flR(x - s / 1.4, y - s / 1.4, s * 1.42, s * 1.42, 4, '#fff', 'stroke="#aab2c2" stroke-width="1.5"')}${
          o.t === 'inter'
            ? flR(x - 7, y - 9, 14, 18, 2, '#e4e9f1', 'stroke="#aab2c2"')
            : o.t === 'rj'
              ? flR(x - 6, y - 5, 12, 10, 1.5, '#39435c')
              : `${flC(x, y, 9.5, '#e6eaf2', 'stroke="#c3c9d6"')}${flC(x - 3.5, y + 1, 1.5, '#14204a')}${flC(x + 3.5, y + 1, 1.5, '#14204a')}`
        }`;
      })
      .join('')
  ]);
  // cotes
  if (e.cote !== false && (n < 2 || e.cote))
    w.push([
      'co',
      M.o
        .filter(o => o.n && o.t !== 'plaf')
        .map(o => {
          const x = X(o.x) + (o.x > M.L / 2 ? 26 : -26),
            y = Y(o.h);
          return `${flL(`M${x} ${sol}V${y}M${x - 6} ${sol}h12M${x - 6} ${y}h12`, '#c62828', 2)}${flR(x - 26, (sol + y) / 2 - 11, 52, 22, 6, '#c62828')}${flT(x, (sol + y) / 2 + 5, o.n, 13, { c: '#fff' })}`;
        })
        .join('')
    ]);
  return {
    sig: F.id,
    cam: null,
    pts: {},
    fond: flR(0, 0, 360, 400, 0, '#d9e2ec'),
    w,
    o: e.note ? [['nt', flNote(e.note)]] : []
  };
};
