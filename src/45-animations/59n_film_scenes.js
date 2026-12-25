/**
 * Interventions filmées : les scènes
 *
 * FILM_SC[genre](film, étape, état, temps) renvoie { fond, w: couches du décor, pts: points de mesure nommés,
 * cam: zone à cadrer, o: couches fixes, sig: change quand le plan change }. Écran de 360 × 400.
 * filmMesure() dessine l'appareil, ses pointes et la lecture par-dessus n'importe quelle scène.
 */
const flR = (x, y, w, h, r, f, m = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${m}/>`;
const flC = (x, y, r, f, m = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${m}/>`;
const flP = (d, f = 'none', m = '') => `<path d="${d}" fill="${f}" ${m}/>`;
const flL = (d, c, w = 3, m = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
const flT = (x, y, t, s = 13, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="${o.w || 800}" fill="${o.c || '#14204a'}" text-anchor="${o.a || 'middle'}"${o.m ? ' ' + o.m : ''}>${esc(t)}</text>`;
/** Fil gainé : ombre, couleur, reflet. */
const flFil = (d, c, w = 9) =>
  flL(d, '#0a1230', w + 2, 'opacity=".45"') +
  flL(d, c === 'T' ? '#2e9d57' : c, w) +
  (c === 'T'
    ? `<path d="${d}" fill="none" stroke="#ffd400" stroke-width="${w * 0.45}" stroke-dasharray="9 8"/>`
    : '') +
  flL(d, '#fff', w * 0.24, `opacity=".4" transform="translate(-${w * 0.14},-${w * 0.18})"`);
const FLC = { L: '#8b4513', N: '#1e88e5', T: 'T', R: '#f57c00', cu: '#d98849' };
/** Texte coupé en lignes de n lettres au plus. */
function flLi(t, n) {
  const L = [''];
  for (const m of t.split(' '))
    if ((L[L.length - 1] + ' ' + m).trim().length > n) L.push(m);
    else L[L.length - 1] = (L[L.length - 1] + ' ' + m).trim();
  return L;
}
const flTx = (x, y, t, n, s = 14, o = {}) =>
  flLi(t, n)
    .map((l, i) => flT(x, y + i * s * 1.24, l, s, o))
    .join('');
/** Étiquette avec un trait vers ce qu'elle montre. */
const flLab = (x, y, t, tx, ty, o = {}) => {
  const w = t.length * 6.9 + 20,
    x0 = Math.max(6, Math.min(354 - w, x - w / 2));
  return `${tx != null ? `${flL(`M${x0 + w / 2} ${y}L${tx} ${ty}`, o.f || '#ffcf1a', 3)}${flC(tx, ty, 5, o.f || '#ffcf1a', 'stroke="#14204a" stroke-width="2"')}` : ''}${flR(x0, y - 13, w, 26, 13, o.f || '#ffcf1a')}${flT(x0 + w / 2, y + 4.6, t, 13, { c: o.c || '#14204a' })}`;
};

// ---------- personnages ----------
const flPnj = (svg, x, y, w, parle) =>
  svg
    .replace(
      'class="pnj"',
      `class="pnj${parle ? ' dit' : ''}" x="${x}" y="${y}" width="${w}" height="${(w * 190) / 160}"`
    )
    .replace('class="chf"', `x="${x}" y="${y}" width="${w}" height="${(w * 190) / 160}"`);
/** L'électricien, en buste : veste bleue à bandes, lunettes de protection relevées. */
const FL_ELEC =
  `<svg class="pnj" viewBox="0 0 160 190" aria-hidden="true"><path d="M4 192q0 -52 46 -60h60q46 8 46 60z" fill="#23407c"/><path d="M58 130l22 24l22 -24l8 3l-30 36l-30 -36z" fill="#1a2f5e"/><path d="M20 162l22 -26M140 162l-22 -26" stroke="#ffcf1a" stroke-width="7"/><path d="M8 178h30M122 178h30" stroke="#e8eefc" stroke-width="6"/><path d="M65 108h30v24q-15 16 -30 0z" fill="#c98a5e"/><circle cx="45" cy="78" r="8" fill="#e0a57a"/><circle cx="115" cy="78" r="8" fill="#e0a57a"/><path d="M46 66q0 -30 34 -30t34 30v16q0 36 -34 36t-34 -36z" fill="#e0a57a"/><path d="M46 84q2 36 34 36t34 -36q-4 12 -14 11q-20 -9 -40 0q-10 1 -14 -11z" fill="#4a3022"/><path d="M42 64q-2 -36 38 -36t38 36q-6 -10 -12 -14q-26 -8 -52 0q-8 5 -12 14z" fill="#4a3022"/><path d="M44 50q36 -14 72 0l-3 12q-33 -11 -66 0z" fill="#ffcf1a"/><rect x="54" y="42" width="24" height="13" rx="6" fill="#bfe6ff" stroke="#14204a" stroke-width="2.5"/><rect x="82" y="42" width="24" height="13" rx="6" fill="#bfe6ff" stroke="#14204a" stroke-width="2.5"/><g class="pnj-y"><ellipse cx="65" cy="75" rx="4.2" ry="5.2" fill="#1d2233"/><ellipse cx="95" cy="75" rx="4.2" ry="5.2" fill="#1d2233"/><circle cx="66.5" cy="73" r="1.5" fill="#fff"/><circle cx="96.5" cy="73" r="1.5" fill="#fff"/></g><path d="M80 78q5 9 -1 12" fill="none" stroke="#c98a5e" stroke-width="3" stroke-linecap="round"/><path class="pnj-b" d="M70 101q10 6 20 0" fill="none" stroke="#7a2f22" stroke-width="3.5" stroke-linecap="round"/><ellipse class="pnj-o" cx="80" cy="102" rx="8" ry="6" fill="#6d2620"/></svg>`.replace(
    /(\.\d)00\b/g,
    '$1'
  );

// ---------- décors ----------
const FL_MUR = {
  jour: ['#f1e2c9', '#dcc6a0'],
  nuit: ['#575a80', '#43466a'],
  pluie: ['#dcdcd6', '#bfc0ba'],
  neige: ['#e4e8f0', '#c4ccda']
};
const FL_CIEL = {
  jour: ['#8fd0f5', '#dff2fc'],
  nuit: ['#141d45', '#38447c'],
  pluie: ['#7c8ea6', '#b9c6d4'],
  neige: ['#b9c7d9', '#e8eef6']
};
const flMeteo = (dec, w, h) =>
  dec === 'pluie' || dec === 'neige'
    ? `<g class="flm-${dec}" stroke="#fff" stroke-width="${dec === 'pluie' ? 2 : 5}" stroke-linecap="round" opacity=".75">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 67) % w} ${(i * 113) % h}${dec === 'pluie' ? 'l-3 13' : 'l.1 0'}"/>`).join('')}</g>`
    : '';
/** Intérieur : mur, fenêtre qui montre le temps, plinthe. */
function flDedans(F) {
  const d = F.dec || 'jour',
    [a, b] = FL_MUR[d],
    [c, e] = FL_CIEL[d];
  if (F.lieu === 'atelier')
    return `${flR(0, 0, 360, 400, 0, '#c3cdd9')}${flR(0, 270, 360, 130, 0, '#8c98a8')}${Array.from({ length: 7 }, (_, i) => flR(i * 56 - 8, 0, 3, 270, 0, '#a9b6c5')).join('')}${flR(0, 262, 360, 9, 0, '#ffcf1a')}${Array.from({ length: 13 }, (_, i) => flP(`M${i * 30} 271l12 -9h11l-12 9z`, '#14204a')).join('')}`;
  return `${flR(0, 0, 360, 400, 0, a)}${flR(0, 300, 360, 100, 0, b)}${flR(0, 294, 360, 8, 0, '#fff', 'opacity=".6"')}<defs><linearGradient id="flci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${e}"/></linearGradient><clipPath id="flfe"><rect x="222" y="34" width="106" height="118"/></clipPath></defs>${flR(214, 26, 122, 134, 6, '#fff')}${flR(222, 34, 106, 118, 2, 'url(#flci)')}<g clip-path="url(#flfe)">${d === 'jour' ? flC(300, 62, 14, '#ffe27a') : d === 'nuit' ? flC(300, 60, 11, '#fff3bf') : ''}<g transform="translate(222,34)">${flMeteo(d, 106, 118)}</g></g>${flL('M275 34v118M222 92h106', '#fff', 5)}`;
}
/** Le fond du circuit : un mur neutre qui laisse ressortir le matériel. */
const flAtelier = F =>
  F.lieu === 'atelier'
    ? `${flR(0, 0, 360, 400, 0, '#aebccb')}${Array.from({ length: 8 }, (_, i) => flR(i * 52, 0, 2, 400, 0, '#9fafc0')).join('')}`
    : `${flR(0, 0, 360, 400, 0, F.dec === 'nuit' ? '#8f9cbb' : '#cbd8e4')}${flR(0, 0, 360, 400, 0, 'url(#bgrid)', 'opacity=".18"')}`;

// ---------- pictogrammes de repérage du tableau (16 × 16) ----------
const FL_PI = {
  ec: ['Éclairage', 'M8 2a4 4 0 0 0-2.4 7.2V11h4.8V9.2A4 4 0 0 0 8 2zM6.2 13h3.6'],
  pr: ['Prises', 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM5.8 8h.1M10.2 8h.1M8 4.8v.1'],
  cu: ['Prises cuisine', 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM5.8 8h.1M10.2 8h.1M8 4.8v.1'],
  ll: ['Lave-linge', 'M3 2h10v12H3zM3 5h10M8 6.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  lv: ['Lave-vaisselle', 'M3 2h10v12H3zM3 5h10M5 8h6M5 11h6'],
  se: ['Sèche-linge', 'M3 2h10v12H3zM3 5h10M6 8q1 1.5 0 4M10 8q1 1.5 0 4'],
  fo: ['Four', 'M2.5 3h11v10h-11zM4.5 7h7v4h-7zM5 5h.1M11 5h.1'],
  pl: ['Plaque de cuisson', 'M2 3h12v10H2zM5.5 6.5h.1M10.5 6.5h.1M5.5 10h.1M10.5 10h.1'],
  ce: ['Chauffe-eau', 'M4.5 2h7v10h-7zM8 5q2 3 0 4q-2-1 0-4M6.5 12v2.5M9.5 12v2.5'],
  vo: ['Volets', 'M3 2h10v12H3zM3 5h10M3 8h10M3 11h10'],
  ch: ['Chauffage', 'M2.5 4h11v8h-11zM5 4v8M8 4v8M11 4v8'],
  vm: ['VMC', 'M8 8m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M8 8q0-4 3-4M8 8q4 0 4 3M8 8q0 4-3 4M8 8q-4 0-4-3'],
  ex: ['Extérieur', 'M8 14V9M8 9q-5 0-5-5q5 0 5 5zM8 9q5 0 5-4q-5 0-5 4z'],
  fr: ['Congélateur', 'M4 2h8v12H4zM4 7h8M6 4v1.5M6 9v2'],
  in: ['Bureau', 'M2 3h12v7H2zM8 10v3M5 13h6'],
  ve: ['Borne voiture', 'M2 10V8l2-3h6l2.5 3H14v3H2zM5 11.5h.1M11 11.5h.1'],
  pv: ['Panneaux solaires', 'M3 4h10l1.5 8h-13zM6 4l-1 8M10 4l1 8M2.5 8h11'],
  cg: ['Chaudière', 'M3.5 2h9v12h-9zM8 6q2.5 3 0 5q-2.5-2 0-5'],
  so: ['Sonnette', 'M4.5 10V7a3.5 3.5 0 0 1 7 0v3l1.5 2H3zM7 14h2'],
  bu: ['Buanderie', 'M3 2h10v12H3zM3 5h10M8 6.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  cj: ['Contacteur jour/nuit', 'M3 3h10v10H3zM8 5v3l2 1.5'],
  po: ['Portail', 'M3 3v11M13 3v11M3 6h10M3 11h10M6.5 6v5M9.5 6v5'],
  sb: ['Salle de bains', 'M2 8h12v2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zM4 8V4a1.5 1.5 0 0 1 3 0'],
  ga: ['Garage', 'M2 7l6-4 6 4v7H2zM5 14V9h6v5']
};
const flPic = (k, x, y, s = 1, c = '#14204a') =>
  `<g transform="translate(${x},${y}) scale(${s}) translate(-8,-8)"><path d="${((FL_PI[k] || [])[1] || '').replace(/(\.\d)00/g, '$1')}" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g>`.replace(
    '1.5"',
    '1.5"'
  );

/** Les rangées du tableau, avec la place de chaque module ; les modules prennent toute la largeur utile. */
const FL_RG = 128; // hauteur d'une rangée
function flRang(F) {
  if (F._tb) return F._tb;
  const vu = {},
    lu = s => {
      const [t, a, nom] = s.split(':'),
        id = /^ID/.test(t);
      return { t, a, nom, id, u: id || t === 'cj' || /^b/.test(a || '') ? 2 : 1 };
    },
    U = Math.max(...F.tb.map(L => L.map(lu).reduce((q, m) => q + m.u, 0))),
    w1 = Math.max(26, Math.min(46, 304 / U - 1.5)),
    R0 = F.tb.map((L, j) => {
      let x = 25;
      return L.map(lu).map(q => {
        vu[q.t] = (vu[q.t] || 0) + 1;
        const m = {
          ...q,
          k: vu[q.t] > 1 ? q.t + vu[q.t] : q.t,
          x,
          w: q.u * w1 + (q.u - 1) * 1.5,
          y: 112 + j * FL_RG,
          n: q.nom || (q.id ? 'Différentiel 30 mA' : (FL_PI[q.t] || [q.t])[0])
        };
        x += m.w + 1.5;
        return m;
      });
    });
  return (F._tb = { r: R0, h: 108 + F.tb.length * FL_RG, w1 });
}
const flMods = F => flRang(F).r.flat();

const FILM_SC = {
  // ---------- l'arrivée ----------
  arr(F, e, Z, te) {
    const d = F.dec || 'jour',
      [c1, c2] = FL_CIEL[d],
      l = F.lieu || 'maison',
      lu = d === 'nuit' && !F.noir ? '#ffd873' : F.noir ? '#2b3350' : '#a9d3ea',
      sol = d === 'neige' ? '#eef3fa' : d === 'nuit' ? '#2c3a45' : '#8fb97a',
      fen = (x, y, w = 40, h = 44) =>
        `${flR(x - 4, y - 4, w + 8, h + 8, 3, '#fff')}${flR(x, y, w, h, 1, lu)}${flL(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, '#fff', 3)}`;
    let b = '';
    if (l === 'atelier')
      b = `${flP('M96 128l62 -34v34l62 -34v34l62 -34v34l62 -34v210h-248z', '#9fb0c2')}${flR(96, 128, 264, 172, 0, '#b7c5d4')}${flR(120, 190, 84, 110, 3, '#6d7f94')}${[0, 1, 2, 3, 4].map(i => flL(`M120 ${206 + i * 20}h84`, '#5b6c80', 3)).join('')}${fen(236, 166, 88, 34)}${flR(250, 230, 44, 70, 2, '#23407c')}`;
    else if (l === 'immeuble')
      b = `${flR(120, 40, 220, 260, 4, '#e3d6c4')}${[0, 1, 2].map(j => [0, 1, 2].map(i => fen(140 + i * 66, 58 + j * 62, 38, 40)).join('')).join('')}${flR(206, 246, 48, 54, 3, '#6a4630')}${flR(196, 238, 68, 8, 2, '#c9b79d')}`;
    else if (l === 'chantier')
      b = `${flR(130, 150, 200, 150, 0, '#d5cfc6')}${[0, 1, 2, 3, 4, 5].map(j => flL(`M130 ${174 + j * 24}h200`, '#bdb5a8', 2)).join('')}${flP('M118 152l112 -66l112 66l-8 9l-104 -61l-104 61z', '#a8764a')}${flR(150, 184, 42, 46, 0, '#5a6478')}${flR(262, 184, 42, 46, 0, '#5a6478')}${flR(206, 214, 44, 86, 0, '#4a5468')}`;
    else
      b = `${flR(130, 148, 200, 152, 3, '#f4e8d2')}${flP('M112 154l118 -76l118 76l-12 12h-212z', '#b8523a')}${flR(286, 84, 22, 40, 2, '#a5482f')}${fen(150, 178)}${fen(268, 178)}${flR(208, 206, 46, 94, 3, '#2f6a4f')}${flC(246, 256, 3.5, '#ffcf1a')}${flR(200, 298, 62, 6, 1, '#cbbfa8')}`;
    const roule = te < 1.9;
    return {
      sig: F.id,
      cam: null,
      pts: {},
      fond: `<defs><linearGradient id="flc0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>${flR(0, 0, 360, 400, 0, 'url(#flc0)')}${d === 'jour' ? `${flC(58, 66, 24, '#ffe27a')}<g fill="#fff" opacity=".85"><ellipse cx="84" cy="112" rx="34" ry="11"/><ellipse cx="108" cy="104" rx="22" ry="12"/></g>` : d === 'nuit' ? `${flC(60, 62, 17, '#fff3bf')}${[20, 96, 122, 44, 88].map((x, i) => flC(x, 28 + ((i * 37) % 80), 1.6, '#fff')).join('')}` : ''}${b}${flR(0, 298, 360, 102, 0, sol)}${flR(0, 330, 360, 70, 0, d === 'nuit' ? '#39415a' : '#7d8797')}${flL('M0 366h360', '#fff', 3, 'stroke-dasharray="22 18" opacity=".7"')}${flMeteo(d, 360, 330)}`,
      w: [
        [
          'van',
          `<g class="${roule ? 'flm-van' : ''}">${flR(8, 300, 118, 52, 9, '#fff', 'stroke="#c4ccda" stroke-width="1.5"')}${flP('M92 300h22q8 0 12 8l12 20v24h-46z', '#fff', 'stroke="#c4ccda" stroke-width="1.5"')}${flP('M98 306h15q5 0 8 5l9 15h-32z', '#a9d3ea')}${flR(8, 332, 130, 8, 0, '#ffcf1a')}${flP('M50 304l-14 17h9l-5 13l16 -18h-9z', '#ffcf1a')}${flR(14, 292, 82, 4, 2, '#8a94a8')}${flL('M20 288h72M30 288v8M50 288v8M70 288v8', '#8a94a8', 3)}<g class="flm-roue">${flC(36, 354, 12, '#1b2233')}${flC(36, 354, 5, '#aab2c2')}</g><g class="flm-roue">${flC(112, 354, 12, '#1b2233')}${flC(112, 354, 5, '#aab2c2')}</g></g>`
        ],
        [
          'el',
          te > 2
            ? `<g class="flm-pas"><g transform="translate(176,346)">${flL('M-5 -34L-9 0M5 -34L9 0', '#1a2f5e', 9)}${flR(-13, -72, 26, 42, 10, '#23407c')}${flL('M-13 -50h26', '#ffcf1a', 5)}${flL('M11 -64l9 22', '#23407c', 8)}${flR(8, -44, 28, 17, 3, '#e8792a')}${flL('M15 -44v-6h14v6', '#14204a', 3)}${flC(0, -84, 11, '#e0a57a')}${flP('M-12 -85q0 -13 12 -13t12 13z', '#4a3022')}${flP('M-12 -88h24v5h-24z', '#ffcf1a')}</g></g>`
            : ''
        ]
      ],
      o: F.h
        ? [
            [
              'h',
              `${flR(12, 12, F.h.length * 8.2 + 24, 32, 16, '#14204a')}${flT(24, 33, F.h, 15, { a: 'start', c: '#fff' })}`
            ]
          ]
        : []
    };
  },
  // ---------- la conversation ----------
  cli(F, e, Z, te) {
    const q = e.qui;
    return {
      sig: F.id,
      cam: null,
      pts: {},
      fond: flDedans(F),
      w: [
        ['c', `<g class="flm-pj${q ? ' on' : ''}">${flPnj(pnjSvg(F.cl, e.hum || 0), 0, 178, 188, q)}</g>`],
        ['e', `<g class="flm-pj${q ? '' : ' on'}">${flPnj(FL_ELEC, 186, 190, 178, !q)}</g>`],
        [
          'b',
          `<g class="flm-bul">${flP(q ? 'M20 60h150a18 18 0 0 1 18 18v66a18 18 0 0 1-18 18h-42l-18 24l-10 -24h-80a18 18 0 0 1-18-18v-66a18 18 0 0 1 18-18z' : 'M190 60h140a18 18 0 0 1 18 18v66a18 18 0 0 1-18 18h-48l-14 24l-14 -24h-64a18 18 0 0 1-18-18v-66a18 18 0 0 1 18-18z', '#fff')}${flBulle(e, F, q ? 95 : 260)}</g>`
        ]
      ]
    };
  },
  // ---------- le tableau électrique ----------
  tab(F, e, Z, te) {
    const R1 = flRang(F),
      T = Z.T,
      A = e.acts || [],
      n = Math.floor((te - 0.7) / FILM_DT),
      vis = e.sur || (A.length ? A[Math.max(0, Math.min(A.length - 1, n))].slice(0, -1) : ''),
      cg = T.gen == null ? 1 : T.gen,
      noir = F.reseau0,
      pts = {},
      lev = (x, y, s, w) =>
        `${flR(x - w / 2 - 2, y - 13, w + 4, 27, 3, 'url(#gDk)')}<g class="flm-lv" style="transform:translateY(${[13, 0, 6.5][s]}px)">${flR(x - w / 2, y - 12, w, 12, 2.5, 'url(#gLv)', 'stroke="#0006" stroke-width=".7"')}<text x="${x}" y="${y - 3}" class="bmini w">${s === 1 ? 'I' : 'O'}</text></g>${s === 2 ? flR(x - w / 2, y + 16, w, 4, 1.5, '#e53935', 'class="blink"') : ''}`,
      G = R1.w1 > 34, // modules larges : textes plus grands et nom sous le pictogramme
      mod = m => {
        const s = T[m.k] == null ? 1 : T[m.k],
          cx = m.x + m.w / 2,
          y = m.y,
          dx = m.u > 1 ? m.w / 4 : G ? 11 : 6;
        pts[m.k] = [cx, y + 36];
        pts[m.k + '.hN'] = [cx - dx, y + 6];
        pts[m.k + '.hL'] = [cx + dx, y + 6];
        pts[m.k + '.bN'] = [cx - dx, y + 66];
        pts[m.k + '.bL'] = [cx + dx, y + 66];
        pts[m.k + '.b'] = [cx, y + 84];
        const vb = (yy, d) =>
            flC(cx + d * dx, yy, G ? 4 : 3.2, '#8f97a8', 'stroke="#6b7384" stroke-width=".8"'),
          nm = m.id ? m.k : m.n.replace(/^Prises /, ''),
          fs = Math.min(9, (m.w - 3) / (nm.length * 0.56));
        return `<g>${flR(m.x, y, m.w, 72, 3, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width=".8"')}${flR(m.x + 1.5, y + 13, m.w - 3, 45, 2, 'url(#gPl)')}${vb(y + 6, -1)}${vb(y + 6, 1)}${vb(y + 66, -1)}${vb(y + 66, 1)}${
          m.id
            ? `<text x="${cx}" y="${y + 23}" class="bmini ${G ? 'b' : 's'}">30 mA ${m.a || ''}</text>${lev(cx - m.w / 6, y + 40, s, G ? 20 : 15)}${flR(cx + m.w / 6 - 3, y + 32, G ? 15 : 12, G ? 14 : 11, 2, '#ffd23a', 'stroke="#a98500" stroke-width=".8"')}<text x="${cx + m.w / 6 + (G ? 4.5 : 3)}" y="${y + (G ? 42 : 40.5)}" class="bmini ${G ? '' : 's'}">T</text>`
            : m.t === 'cj'
              ? `<text x="${cx}" y="${y + 24}" class="bmini b">J/N</text>${flR(cx - 12, y + 29, 24, 20, 3, 'url(#gDk)')}<g class="flm-lv" style="transform:rotate(${[-34, 0, 34][s]}deg);transform-origin:${cx}px ${y + 40}px">${flR(cx - 2, y + 31, 4, 13, 2, '#fff')}</g><text x="${cx}" y="${y + 56}" class="bmini s">${['0', 'AUTO', 'I'][s]}</text>`
              : `<text x="${cx}" y="${y + 23}" class="bmini ${G ? 'b' : 's'}">C${m.a}</text>${lev(cx, y + 40, s, G ? 18 : 12)}`
        }${flR(m.x, y + 76, m.w, G ? 32 : 20, 2, '#fff', 'stroke="#c4ccda" stroke-width=".7"')}${m.id ? `<text x="${cx}" y="${y + (G ? 97 : 90)}" class="bmini b" style="font-size:${G ? 13 : 10}px">${m.k}</text>` : flPic(m.t, cx, y + 86, G ? 1.05 : 1)}${G && !m.id ? `<text x="${cx}" y="${y + 104}" class="bmini" style="font-size:${bacN2(fs)}px">${esc(nm)}</text>` : ''}</g>`;
      },
      w = [
        [
          'cof',
          `${flR(10, 14, 340, R1.h - 4, 14, '#0a1230', 'opacity=".18" transform="translate(3,6)"')}${flR(10, 14, 340, R1.h - 4, 14, '#fbfcfe', 'stroke="#b7c0d0" stroke-width="2"')}${flR(18, 22, 324, 80, 8, '#e4e9f1')}`
        ],
        [
          'cpt',
          `${flR(26, 26, 76, 72, 9, 'url(#gGr)', 'stroke="#a7ada0"')}${flP('M26 74h76v15a9 9 0 0 1-9 9h-58a9 9 0 0 1-9-9z', '#c9d957')}${flR(34, 34, 60, 26, 3, noir ? '#2b3440' : '#17202b')}<text x="64" y="51" class="bmini lcd" style="font-size:${(e.cpt || F.cpt || '6 kVA').length > 8 ? 8 : 11}px">${noir ? '' : esc(e.cpt || F.cpt || '6 kVA')}</text>${flC(46, 82, 4, '#fff', 'opacity=".9"')}${flC(82, 82, 4, '#fff', 'opacity=".9"')}<text x="64" y="69" class="bmini s">Linky</text>`
        ],
        [
          'gen',
          `${flR(236, 26, 98, 72, 6, 'url(#gDk)')}${flR(242, 32, 86, 60, 4, '#3a4460')}<text x="262" y="46" class="bmini w b">${esc(F.agcp || '45 A')}</text><text x="262" y="58" class="bmini w s">500 mA</text>${lev(300, 60, cg, 18)}<text x="262" y="80" class="bmini w s">général</text>${flC(250, 88, 2.5, '#aab2c2')}${flC(274, 88, 2.5, '#aab2c2')}${flC(294, 88, 2.5, '#aab2c2')}${flC(318, 88, 2.5, '#aab2c2')}`
        ],
        ...R1.r.map((L, j) => [
          'r' + j,
          `${flR(18, 106 + j * FL_RG, 324, FL_RG - 6, 6, '#eef2f8')}${flR(18, 138 + j * FL_RG, 324, 20, 0, 'url(#gMe)')}${L.map(mod).join('')}`
        ])
      ],
      M = flMods(F).find(m => m.k === vis);
    pts.gen = [300, 60];
    pts['gen.hN'] = [252, 32];
    pts['gen.hL'] = [286, 32];
    pts['gen.bN'] = [252, 90];
    pts['gen.bL'] = [286, 90];
    pts.cpt = [64, 47];
    let cam = [10, 14, 340, R1.h - 4];
    if (vis === 'gen' || vis === 'cpt') {
      const p = pts[vis];
      w.push([
        'hl',
        flR(vis === 'gen' ? 230 : 20, 20, vis === 'gen' ? 110 : 88, 84, 12, 'none', 'class="flm-hl"')
      ]);
      if (e.pres) cam = [vis === 'gen' ? 180 : 12, 12, 170, 112];
      else if (A.length) w.push(['do', flDoigt(p[0], p[1])]);
    } else if (M) {
      const nm = M.n + (M.id ? '' : ` ${/^\d/.test(M.a || '') ? M.a + ' A' : ''}`);
      w.push(['hl', flR(M.x - 3, M.y - 3, M.w + 6, G ? 114 : 102, 6, 'none', 'class="flm-hl"')]);
      if (A.length) w.push(['do', flDoigt(M.x + M.w / 2 - (M.id ? M.w / 6 : 0), M.y + 42)]);
      if (e.pres) {
        const cx = M.x + M.w / 2;
        cam = [Math.max(8, Math.min(182, cx - 85)), M.y - 22, 170, 128];
      }
      w.push(['nm', flLab(M.x + M.w / 2, M.y - 11, nm, null, null, { f: '#14204a', c: '#fff' })]);
    } else if (e.rg != null) {
      cam = [10, 104 + e.rg * FL_RG, 340, FL_RG];
    }
    return { sig: F.id, cam, pts, fond: flAtelier(F), w };
  },
  // ---------- le circuit ----------
  ban(F, e, Z) {
    const { B, sim } = Z,
      pts = {},
      w = [],
      foc = e.vue ? e.vue.split(' ') : B.devs.map(d => d.id),
      RC = F._rc || (F._rc = {}),
      rt = bacRoutes(B, RC);
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity;
    for (const d of B.devs) {
      const g = bacG(d);
      for (const [k, t] of Object.entries(g.term)) pts[d.id + '.' + k] = [d.x + t.x, d.y + t.y];
      pts[d.id] = [d.x + g.w / 2, d.y + bacCy(d, g)];
      w.push(['d' + d.id, bacDevSvg({ ...d, x: 0, y: 0 }, g, sim, false), `translate(${d.x},${d.y})`]);
      if (foc.includes(d.id)) {
        x0 = Math.min(x0, d.x);
        y0 = Math.min(y0, d.y);
        x1 = Math.max(x1, d.x + g.w);
        y1 = Math.max(y1, d.y + g.h);
      }
    }
    const S1 = [];
    B.wires.forEach((q, i) => {
      const c = rt.get(q.id),
        G = c ? c.G || (c.G = bacTrace(c.pts)) : bacCourbe(bacEndPos(B, q, 'a'), bacEndPos(B, q, 'b'), i),
        I = bacWireI(sim, B, i),
        f = FILS.find(z => z.k === q.c) || FILS[0],
        sw = 4 + q.s * 0.5,
        nm = bacNode(q, 'a') + '~' + bacNode(q, 'b'),
        hot = e.fil && (e.fil === nm || filmFil0(B, e.fil) === i),
        live = !e.sans && Math.max(bacPot(sim, bacNode(q, 'a')), bacPot(sim, bacNode(q, 'b'))) > 50;
      pts[nm] = pts[bacNode(q, 'b') + '~' + bacNode(q, 'a')] = [G.mid.x, G.mid.y];
      let h = hot ? `<path d="${G.d}" class="bwsel flm-cl" stroke-width="${sw + 12}"/>` : '';
      h +=
        `<path d="${G.d}" class="bwsh" stroke-width="${sw + 1.5}" transform="translate(1.5,3.5)"/>`.replace(
          '1.5,3.5',
          '1.5,3.5'
        );
      if (live) h += `<path d="${G.d}" class="bhalo" stroke-width="${sw + 7}"/>`;
      h += `<path d="${G.d}" class="bwo" stroke-width="${sw + 1.6}"/><path d="${G.d}" class="bw" stroke="${f.c}" stroke-width="${sw}"/><path d="${G.d}" class="bwl" stroke-width="${bacN2(sw * 0.26)}" transform="translate(-.7,-1)"/>`;
      if (I > 0.004)
        h += `<path d="${G.d}" class="bflow" stroke-width="${bacN2(Math.min(5, sw * 0.62))}" style="animation-duration:${Math.max(0.35, Math.min(2.4, 1.6 / (0.4 + Math.log10(1 + I * 4)))).toFixed(1)}s"/>`;
      for (const z of ['a', 'b']) {
        const st = q[z === 'a' ? 'ea' : 'eb'],
          E = z === 'a' ? G.A : G.Z,
          p = G.at(z === 'a' ? Math.min(0.45, 16 / G.L) : 1 - Math.min(0.45, 16 / G.L));
        if (st === 'coupe')
          h +=
            flC(p.x, p.y, 9, 'none', 'class="flm-ko"') +
            flL(`M${p.x - 5} ${p.y - 5}l10 10M${p.x + 5} ${p.y - 5}l-10 10`, '#e53935', 3);
        if (st === 'lache') h += flC(E.x, E.y, 15, 'none', 'class="flm-ko"');
      }
      w.push(['w' + q.id, h]);
    });
    w.push([
      'bo',
      B.devs
        .map(
          d =>
            `<g transform="translate(${d.x},${d.y})">${Object.entries(bacG(d).term)
              .map(([k, t]) => {
                const n = d.id + '.' + k,
                  on = !e.sans && bacPot(sim, n) > 50;
                return `<g class="bterm-g${on ? ' live' : ''}">${bacScrew(t.x, t.y, k)}</g>`;
              })
              .join('')}</g>`
        )
        .join('')
    ]);
    (e.hl || '').split(' ').forEach((n, i) => {
      if (!n || !pts[n]) return;
      const d = B.devs.find(q => q.id === n);
      if (d) {
        const g = bacG(d);
        S1.push(flR(d.x - 6, d.y - 6, g.w + 12, g.h + 12, 18, 'none', 'class="flm-hl"'));
      } else S1.push(flC(pts[n][0], pts[n][1], 15, 'none', 'class="flm-hl"'));
    });
    if (e.fait)
      for (const [i, s] of e.fait.entries()) {
        const p = pts[s.split('=')[0]];
        S1.push(flLab(p[0], p[1] + 34 + i * 30, s.split('=')[1], p[0], p[1]));
      }
    // un doigt sur ce qu'on manœuvre
    if ((e.acts || []).length) {
      const a = e.acts[e.acts.length - 1].replace(/^[+-]/, '').replace(/#.*|=.*/, '');
      if (pts[a] && !/^[xnep*]/.test(e.acts[e.acts.length - 1]) && !e.me)
        S1.push(flDoigt(pts[a][0] + 4, pts[a][1] + 6));
    }
    w.push(['s', S1.join('')]);
    const o = [];
    if (e.note) o.push(['nt', flNote(e.note)]);
    return {
      sig: F.id,
      cam: [x0 - 10, y0 - 10, x1 - x0 + 20, y1 - y0 + 20, 1.35],
      pts,
      fond: flAtelier(F),
      w,
      o
    };
  },
  // ---------- gros plan ----------
  gp(F, e, Z, te) {
    const r = FILM_GP[e.art](e.a || {}, te, F);
    return {
      sig: F.id + e.art + (e.v || ''),
      cam: e.me ? [0, 40, 360, 268, 1] : null,
      pts: r.pts || {},
      fond: r.fond || flAtelier(F),
      w: [['g', r.h]],
      o: e.note ? [['nt', flNote(e.note)]] : []
    };
  },
  // ---------- les hypothèses ----------
  hyp(F, e, Z, te) {
    const pr = [...F.st]
        .slice(0, F.st.indexOf(e))
        .reverse()
        .find(q => q.k === 'hyp' && q.hy === e.hy),
      hy = e.hy || F.hy,
      n = hy.length,
      hh = Math.min(74, 268 / n);
    return {
      sig: F.id,
      cam: null,
      pts: {},
      fond: `${flR(0, 0, 360, 400, 0, '#b58a5a')}${[70, 160, 250, 340].map(y => flL(`M0 ${y}q90 -8 180 0t180 0`, '#a67b4c', 2)).join('')}`,
      w: [
        [
          'p',
          `<g transform="rotate(-1.5 180 200)">${flR(24, 34, 312, 340, 6, '#0a1230', 'opacity=".22" transform="translate(4,7)"')}${flR(24, 34, 312, 340, 6, '#fffdf4')}${flR(24, 34, 312, 52, 6, '#ffcf1a')}${flT(44, 67, e.hy ? 'Que faire ?' : 'Qui peut être coupable ?', 19, { a: 'start', w: 800 })}${flR(150, 24, 60, 20, 5, '#5b6780')}${flC(180, 28, 5, '#fffdf4')}</g>`.replace(
            '-1.5',
            '-1.5'
          )
        ],
        ...hy.map((h, i) => {
          const m = e.m[i],
            y = 112 + i * hh,
            neuf = !pr || pr.m[i] !== m,
            ls = flLi(h, 27);
          return [
            'h' + i,
            `<g transform="rotate(-1.5 180 200)"${neuf && pr ? ' class="flm-nx"' : ''}>${m === 'o' ? flR(34, y - 20, 292, hh - 8, 12, '#ffe58a') : ''}${flR(44, y - 6, 24, 24, 6, m === 'o' ? '#e53935' : '#fff', 'stroke="#14204a" stroke-width="2.5"')}${m === 'o' ? flL(`M50 ${y + 6}l5 5l9 -10`, '#fff', 3.5) : ''}${ls.map((l, j) => flT(80, y + 11 - (ls.length - 1) * 8 + j * 18, l, 16, { a: 'start', c: m === 'x' ? '#8c93a6' : '#14204a' })).join('')}${m === 'x' ? ls.map((l, j) => `<path class="${neuf ? 'flm-bar' : ''}" pathLength="1" d="M76 ${y + 6 - (ls.length - 1) * 8 + j * 18}l${l.length * 8.3 + 8} -3" fill="none" stroke="#e53935" stroke-width="3.5" stroke-linecap="round"/>`).join('') : ''}</g>`.replace(
              /(\d\.\d)00\b/g,
              '$1'
            )
          ];
        })
      ]
    };
  },
  // ---------- mise en sécurité ----------
  cons(F, e, Z, te) {
    const P = [
        ['Séparer', 'M4 8l8 0M12 4v8'],
        ['Condamner', ''],
        ['Identifier', ''],
        ['Vérifier', '']
      ],
      n = e.n,
      nom = e.sur || F.org || 'Disjoncteur',
      bas = te > 1.2 || n > 1;
    return {
      sig: F.id,
      cam: null,
      pts: { L: [150, 236], N: [180, 236], T: [210, 236] },
      fond: flAtelier(F),
      w: [
        [
          'pas',
          P.map((p, i) => {
            const x = 49 + i * 87.5,
              on = i + 1 === n,
              ok = i + 1 < n;
            return `${i ? flL(`M${x - 68} 66h48`, ok || on ? '#1f9d55' : '#94a3b8', 4) : ''}${flC(x, 66, 17, ok ? '#1f9d55' : on ? '#ffcf1a' : '#fff', 'stroke="#14204a" stroke-width="2.5"')}${ok ? flL(`M${x - 7} 66l5 5l9 -10`, '#fff', 4) : flT(x, 72, i + 1, 17)}${flT(x, 102, p[0], 14, { c: on ? '#14204a' : '#4b5a78' })}`;
          }).join('')
        ],
        [
          'dj',
          `${flR(60, 168, 240, 30, 2, 'url(#gMe)', 'stroke="#8b93a3"')}${flR(118, 122, 124, 134, 10, '#0a1230', 'opacity=".18" transform="translate(3,5)"')}${flR(118, 122, 124, 134, 10, 'url(#gGr)', 'stroke="#aeb0ae" stroke-width="1.5"')}${flR(124, 150, 112, 72, 5, 'url(#gPl)')}${flT(180, 143, nom, 13)}${flR(160, 156, 40, 60, 5, 'url(#gDk)')}<g class="flm-lv" style="transform:translateY(${bas ? 28 : 0}px)">${flR(163, 159, 34, 26, 4, 'url(#gLv)')}${flT(180, 178, bas ? 'O' : 'I', 16, { c: '#fff' })}</g>${n === 4 ? [150, 180, 210].map((x, i) => `${flC(x, 236, 8, '#d4a640', 'stroke="#7d6420"')}${flT(x, 254 + 14, ['L', 'N', 'PE'][i], 12)}`).join('') : ''}`
        ],
        [
          'cad',
          n >= 2 && (n > 2 || te > 0.9)
            ? `<g class="${n === 2 ? 'flm-tombe' : ''}">${flP('M150 206v-16a14 14 0 0 1 28 0v16', 'none', 'stroke="#8b93a3" stroke-width="6"')}${flR(140, 204, 48, 40, 7, '#e53935', 'stroke="#8e1c1a" stroke-width="2"')}${flC(164, 222, 5, '#fff')}${flL('M164 224v8', '#fff', 4)}${flR(196, 208, 86, 62, 5, '#fff', 'stroke="#e53935" stroke-width="3" transform="rotate(5 236 238)"')}<g transform="rotate(5 236 238)">${flT(239, 232, 'NE PAS', 14, { c: '#e53935' })}${flT(239, 249, 'MANŒUVRER', 11.5, { c: '#e53935' })}${flT(239, 263, 'travaux en cours', 8.5, { c: '#14204a' })}</g></g>`
            : ''
        ],
        [
          'id',
          n === 3
            ? `<g class="flm-pop">${flR(42, 292, 276, 62, 14, '#fff')}${flTx(180, 318, e.idt || 'L’étiquette du tableau et la prise morte : c’est le bon circuit.', 38, 14)}</g>`
            : ''
        ]
      ],
      o: []
    };
  },
  // ---------- essais ----------
  ess(F, e, Z, te) {
    const n = Math.min(e.n == null ? 99 : e.n, F.es.length),
      h = Math.min(54, 270 / F.es.length),
      vus = e.tout ? n : Math.min(n, Math.floor((te - 0.4) / 0.8) + (e.des || 0) + 1);
    return {
      sig: F.id,
      cam: null,
      pts: {},
      fond: flAtelier(F),
      w: [
        [
          'c',
          `${flR(20, 48, 320, 330, 18, '#0a1230', 'opacity=".16" transform="translate(3,6)"')}${flR(20, 48, 320, 330, 18, '#fff')}${flT(40, 84, 'Essais avant de partir', 19, { a: 'start' })}`
        ],
        ...F.es.map(([t, v], i) => {
          const y = 118 + i * h,
            ok = i < vus;
          return [
            'e' + i,
            `<g class="${ok ? 'flm-ok' : ''}">${flC(50, y, 13, ok ? '#1f9d55' : '#e4e9f1')}${ok ? flL(`M44 ${y}l4.5 4.5l8 -9`, '#fff', 3.5) : ''}${flLi(
              t,
              v ? 23 : 34
            )
              .map((l, j, L) =>
                flT(74, y + 5 - (L.length - 1) * 8 + j * 16, l, 14.5, {
                  a: 'start',
                  w: 700,
                  c: ok ? '#14204a' : '#8c93a6'
                })
              )
              .join(
                ''
              )}${ok && v ? `${flR(328 - v.length * 7.6 - 16, y - 13, v.length * 7.6 + 14, 26, 8, '#d5e2c0')}${flT(328 - (v.length * 7.6 + 18) / 2, y + 5, v, 14)}` : ''}</g>`
          ];
        })
      ]
    };
  },
  // ---------- fiche d'intervention ----------
  cr(F, e, Z, te) {
    const T =
      F.c === 'c'
        ? ['Travaux', 'Contrôles', 'Remis au client', 'Conseil']
        : ['Constat', 'Cause', 'Réparation', 'Conseil'];
    let y = 116;
    return {
      sig: F.id,
      cam: null,
      pts: {},
      fond: flDedans(F),
      w: [
        [
          'p',
          `<g class="flm-pop">${flR(34, 40, 292, 336, 6, '#0a1230', 'opacity=".2" transform="translate(4,7)"')}${flR(34, 40, 292, 336, 6, '#fffefa')}${flR(34, 40, 292, 44, 6, '#23407c')}${flP('M56 48l-10 14h7l-4 12l14 -16h-7z', '#ffcf1a')}${flT(74, 68, 'Fiche d’intervention', 18, { a: 'start', c: '#fff' })}</g>${F.cr
            .map((t, i) => {
              const L = flLi(t, 37),
                y0 = y;
              y += 26 + L.length * 16.5;
              return `<g class="flm-ecr" style="animation-delay:${0.4 + i * 0.7}s">${flT(52, y0, T[i], 12.5, { a: 'start', c: '#2457c5' })}${L.map((l, j) => flT(52, y0 + 18 + j * 16.5, l, 14, { a: 'start', w: 700 })).join('')}</g>`;
            })
            .join('')}`
        ]
      ]
    };
  }
};
function filmFil0(B, n) {
  try {
    return filmFil(B, n);
  } catch (e) {
    return -1;
  }
}
/** Mot de l'épisode en bas de l'image. */
const flNote = t => {
  const L = flLi(t, 40),
    h = L.length * 19 + 16;
  return `<g class="flm-pop">${flR(16, 388 - h, 328, h, 14, '#14204a')}${L.map((l, i) => flT(180, 388 - h + 22 + i * 19, l, 14.5, { c: '#fff' })).join('')}</g>`;
};
/** Doigt ganté qui manœuvre. */
const flDoigt = (x, y) =>
  `<g transform="translate(${x},${y})"><g class="flm-dg">${flP('M-6 0a6 7 0 0 1 12 0v18q4 -3 8 0q4 -2 8 1q5 -1 7 4v16q0 14 -14 17h-14q-9 -2 -14 -12l-8 -14q-2 -6 4 -7l9 6z', '#f08a24', 'stroke="#8a4a0c" stroke-width="2" stroke-linejoin="round"')}${flL('M6 20v8M14 20v8M22 22v7', '#b8640f', 2)}${flR(-2, 54, 28, 12, 3, '#23407c')}</g></g>`;

/** Ce qu'il y a dans la bulle : quelques mots et un dessin, le texte complet est sous l'image. */
function flBulle(e, F, cx) {
  const [p, t] = e.b || ['pt', ''],
    L = t ? flLi(t.replace(/ ([:;!?»…])/g, '\u00a0$1'), 17) : [];
  return `<g transform="translate(${cx},${L.length ? 92 : 111}) scale(${L.length ? 1.9 : 2.6})">${FL_BU[p] || FL_BU.pt}</g>${L.map((l, i) => flT(cx, 135 + i * 17 - (L.length - 1) * 5, l, 15)).join('')}`;
}
const flTr = (d, c = '#14204a', w = 2) => flL(d, c, w);
const FL_BU = {
  pt: `<g class="flm-pts">${flC(-9, 0, 2.6, '#14204a')}${flC(0, 0, 2.6, '#14204a')}${flC(9, 0, 2.6, '#14204a')}</g>`,
  saute: `${flR(-9, -12, 18, 24, 3, '#eef2fb', 'stroke="#14204a" stroke-width="1.5"')}${flR(-4, 0, 8, 7, 1.5, '#e53935')}${flTr('M14 -8l4 -3M14 0h5M14 8l4 3', '#e53935')}`,
  noir: `${flP('M0 -12a7.5 7.5 0 0 0 -4 13.5v4h8v-4a7.5 7.5 0 0 0 -4 -13.5z'.replace(/00\b/g, ''), '#5b6780', 'stroke="#14204a" stroke-width="1.5"')}${flTr('M-3 9h6M-12 -12L12 12', '#e53935')}`,
  lampe: `${flP('M0 -12a7.5 7.5 0 0 0 -4 13.5v4h8v-4a7.5 7.5 0 0 0 -4 -13.5z', '#ffe066', 'stroke="#14204a" stroke-width="1.5"')}${flTr('M-3 9h6')}`,
  prise: `${flC(0, 0, 11, '#eef2fb', 'stroke="#14204a" stroke-width="1.5"')}${flC(-4, 1, 1.8, '#14204a')}${flC(4, 1, 1.8, '#14204a')}${flC(0, -6, 1.6, '#8a94a8')}`,
  eau: `${flP('M0 -12q9 11 9 16a9 9 0 0 1 -18 0q0 -5 9 -16z', '#6fbdf0', 'stroke="#14204a" stroke-width="1.5"')}`,
  froid: `${flTr('M0 -12v24M-10 -6l20 12M-10 6l20 -12', '#1e88e5', 2.4)}`,
  chaud: `${flP('M0 -13q3 6 7 9q3 4 1 10q-3 6 -8 6t-8 -6q-2 -6 3 -9q0 4 2 5q-1 -8 3 -15z', '#ff7a2a', 'stroke="#14204a" stroke-width="1.5"')}`,
  mot: `${flC(0, 0, 10, '#4d7099', 'stroke="#14204a" stroke-width="1.5"')}${flT(0, 4.5, 'M', 12, { c: '#fff' })}`,
  temps: `${flC(0, 0, 11, '#fff', 'stroke="#14204a" stroke-width="2"')}${flTr('M0 -6v6l4 3')}`,
  outil: `${flTr('M-9 9L4 -4', '#14204a', 4)}${flP('M2 -10a7 7 0 0 1 9 9l-4 -1l-3 -3z', '#8a94a8', 'stroke="#14204a" stroke-width="1.5"')}`,
  eclair: `${flP('M3 -13L-8 2h6l-3 11L9 -3h-7z', '#ffcf1a', 'stroke="#14204a" stroke-width="1.5" stroke-linejoin="round"')}`,
  voit: `${flP('M-13 5v-5l4 -6h13l5 6h4v5z', '#5b7fb5', 'stroke="#14204a" stroke-width="1.5"')}${flC(-7, 6, 3, '#14204a')}${flC(7, 6, 3, '#14204a')}`,
  sol: `${flC(0, 0, 6, '#ffcf1a', 'stroke="#14204a" stroke-width="1.5"')}${flTr('M0 -12v3M0 9v3M-12 0h3M9 0h3M-8 -8l2 2M6 6l2 2M-8 8l2 -2M6 -6l2 -2')}`,
  volet: `${flR(-10, -11, 20, 22, 2, '#eef2fb', 'stroke="#14204a" stroke-width="1.5"')}${flTr('M-10 -5h20M-10 0h20M-10 5h20')}`,
  son: `${flP('M-8 5v-5a8 8 0 0 1 16 0v5l3 4h-22z', '#ffcf1a', 'stroke="#14204a" stroke-width="1.5"')}`,
  net: `${flTr('M-11 -3q11 -9 22 0M-7 2q7 -6 14 0M-3 7q3 -3 6 0', '#14204a', 2.6)}`,
  oui: `${flC(0, 0, 11, '#1f9d55')}${flTr('M-5 0l4 4l7 -8', '#fff', 3)}`,
  non: `${flC(0, 0, 11, '#e53935')}${flTr('M-4 -4l8 8M4 -4l-8 8', '#fff', 3)}`,
  quest: `${flT(0, 9, '?', 27)}`,
  oeil: `${flP('M-13 0q13 -15 26 0q-13 15 -26 0z', '#fff', 'stroke="#14204a" stroke-width="1.8"')}${flC(0, 0, 5, '#2f7de1')}${flC(0, 0, 2.3, '#14204a')}`,
  pelle: `${flTr('M7 -12L-1 1', '#8a5a2b', 3)}${flTr('M4 -13l6 3', '#8a5a2b', 3)}${flP('M-5 -1l8 5q0 9 -10 9q-4 -7 2 -14z', '#8a94a8', 'stroke="#14204a" stroke-width="1.5"')}`,
  bois: `${flR(-13, -5, 26, 10, 1.5, '#c99a62', 'stroke="#6b4522" stroke-width="1.5"')}${flTr('M-9 -1q6 2 11 0M-4 2q7 1 13 -1', '#8f6636', 1.2)}`,
  doigt: `${flP('M-3 -10a3 3 0 0 1 6 0v9l7 2q2 1 1 4l-2 8h-11l-6 -9q1 -3 5 0z', '#f2c9a5', 'stroke="#14204a" stroke-width="1.5" stroke-linejoin="round"')}`,
  picote: `${flP('M-9 6q-2 -8 4 -8v-6q4 -3 4 1v5q4 -2 5 1q5 0 4 5q0 6 -5 7h-7z', '#f2c9a5', 'stroke="#14204a" stroke-width="1.5"')}${flTr('M9 -11l-3 4h5l-3 4', '#e53935')}`,
  coup: `${flR(-9, -11, 18, 22, 2, '#fff', 'stroke="#14204a" stroke-width="1.5"')}${flTr('M-5 -5h10M-5 0h10M-5 5h6')}`
};

// ---------- mesures ----------
const FL_AP = {
  V: ['#f2b705', 'Multimètre', 'V ~'],
  R: ['#f2b705', 'Multimètre', 'Ω'],
  C: ['#f2b705', 'Continuité', 'Ω'],
  VAT: ['#3f5fa8', 'VAT', 'V'],
  M: ['#2f8a5b', 'Isolement 500 V', 'MΩ'],
  A: ['#d8452e', 'Pince', 'A ~'],
  F: ['#d8452e', 'Pince de fuite', 'mA'],
  T: ['#2f8a5b', 'Contrôleur', 'Ω'],
  D: ['#2f8a5b', 'Test différentiel', 'ms'],
  U: ['#f2b705', 'Capacimètre', 'µF'],
  DC: ['#f2b705', 'Multimètre', 'V ='],
  RJ: ['#6a4fb0', 'Testeur réseau', ''],
  PH: ['#d8452e', 'Rotation de phases', '']
};
const flSeul = t => ['A', 'F', 'D', 'RJ', 'PH', 'T'].includes(t);
/** Pointes à l'écran, qui voyagent de l'appareil vers les bornes. */
function filmPointes(e, sc, cam, old, u) {
  const but = n => {
      const p = sc.pts[n];
      if (!p) throw Error('point de mesure absent : ' + n);
      return [p[0] * cam.z + cam.x, p[1] * cam.z + cam.y];
    },
    sig = [e.me.a, e.me.b].join('|') + sc.sig;
  const cible = [but(e.me.a), e.me.b ? but(e.me.b) : null],
    dep =
      old && old.sig !== sig
        ? old.p
        : old
          ? old.d
          : [
              [214, 262],
              [160, 262]
            ],
    w = 1 - (1 - u) ** 3,
    p = cible.map((c, i) => {
      const d = (dep && dep[i]) || [190, 262];
      return c ? [d[0] + (c[0] - d[0]) * w, d[1] + (c[1] - d[1]) * w] : null;
    });
  return { sig, d: dep, p };
}
function filmMesure(F, e, Z, sc, cam, lu, pr) {
  const m = e.me,
    P = (pr || filmPointes(e, sc, cam, null, 1)).p,
    [col, nom, un0] = FL_AP[m.t],
    val = m.v != null ? m.v : filmLit(Z.sim, Z.B, m.t, m.a, m.b),
    [nb, un] = m.u != null ? [val, m.u] : / k$/.test(val) ? [val.replace(' k', ''), 'kΩ'] : [val, un0],
    lit = lu > 0.4,
    j = [
      [206, 288],
      [184, 288]
    ];
  let h = '';
  // cordons et pointes
  if (flSeul(m.t)) {
    const [x, y] = P[0];
    if (m.t === 'A' || m.t === 'F')
      h += `<g transform="translate(${bacN2(x)},${bacN2(y)})">${flL('M12 20q10 40 -6 66', '#1b2136', 4)}${flP('M-15 7A17 17 0 1 1 15 7L10 4A11.5 11.5 0 1 0 -10 4z'.replace('.500', '.5'), col, 'stroke="#5e160c" stroke-width="1.5"')}${flR(-13, 8, 26, 44, 6, col, 'stroke="#5e160c" stroke-width="1.5"')}${flR(-9, 24, 18, 11, 2, '#d5e2c0')}</g>`;
    else
      h += `${flL(`M${bacN2(x)} ${bacN2(y)}C${bacN2(x)} ${bacN2(y + 60)} 200 230 200 288`, '#1b2136', 5)}${flC(bacN2(x), bacN2(y), 9, '#1b2136', 'stroke="#fff" stroke-width="2"')}`;
  } else
    P.forEach((p, i) => {
      if (!p) return;
      const [x, y] = p,
        a = i ? 24 : -24,
        r = (a * Math.PI) / 180,
        bx = x - Math.sin(r) * 62,
        by = y + Math.cos(r) * 62;
      h += `${flL(`M${bacN2(bx)} ${bacN2(by)}C${bacN2(bx - Math.sin(r) * 40)} ${bacN2(by + 40)} ${j[i][0]} ${j[i][1] - 50} ${j[i][0]} ${j[i][1]}`, i ? '#1b2136' : '#d32f2f', 4)}<g transform="translate(${bacN2(x)},${bacN2(y)}) rotate(${a})">${flL('M0 0V14', '#c9d0da', 3)}${flP('M-4 13h8l2.5 9v38a6.5 6.5 0 0 1-13 0V22z', i ? '#1b2136' : '#e53935', 'stroke="#fff" stroke-width="1.2"')}${flL('M-6 26h12M-6 31h12', '#fff', 1.5, 'opacity=".4"')}</g>`;
    });
  // appareil
  const an = m.t === 'VAT';
  h += `${flR(166, 286, 186, 106, 16, '#0a1230', 'opacity=".22" transform="translate(2,5)"')}${flR(166, 286, 186, 106, 16, col)}${flR(173, 293, 172, 92, 11, '#232b42')}`;
  if (an) {
    const v = parseFloat(String(val).replace(',', '.')) || 0;
    h += `${flT(259, 312, 'Vérificateur d’absence de tension', 9.5, { c: '#b9c6e6' })}${[12, 24, 50, 120, 230, 400].map((n, i) => `${flC(188 + i * 28.4, 332, 8, lit && v >= n * 0.85 ? '#ff4b3a' : '#48536f')}${flT(188 + i * 28.4, 352, n, 9.5, { c: '#dfe6f8' })}`).join('')}${flT(259, 376, lit ? (v > 12 ? 'TENSION !' : 'aucune tension') : '…', 15, { c: lit ? (v > 12 ? '#ff8a7a' : '#8df58d') : '#dfe6f8' })}`;
  } else {
    h += `${flR(180, 300, 158, 54, 7, '#d5e2c0')}${lit ? `<text x="${un ? 292 : 259}" y="341" font-size="${nb.length > 6 ? 24 : 36}" font-weight="900" fill="#18230f" text-anchor="${un ? 'end' : 'middle'}" class="flm-dig">${esc(nb)}</text>${flT(316, 340, un, 17)}` : flT(259, 336, '- - -', 26, { c: '#7d8a6c' })}${flT(259, 374, nom, 12.5, { c: '#dfe6f8' })}`;
  }
  // ce qu'on compare
  h += `${flR(8, 292, 152, 100, 14, '#fff')}${flTx(83, 317, m.n || (m.b ? `Entre ${m.a.split('.')[1] || m.a} et ${m.b.split('.')[1] || m.b}` : ''), 21, 12.5, { c: '#4b5a78' })}`;
  if (m.at) h += `${flT(83, 358, 'attendu', 11, { c: '#4b5a78', w: 700 })}${flT(83, 376, m.at, 15)}`;
  if (lit && m.ok != null)
    h += `<g class="flm-pop">${flC(154, 288, 16, m.ok ? '#1f9d55' : '#e53935', 'stroke="#fff" stroke-width="3"')}${m.ok ? flL('M147 288l5 5l9 -10', '#fff', 4) : flL('M148 282l12 12M160 282l-12 12', '#fff', 4)}</g>`;
  return h;
}
