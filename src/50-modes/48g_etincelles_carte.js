/**
 * Étincelles : la carte. Une guirlande qui traverse dix quartiers éteints ; chaque niveau réussi rallume une ampoule et des fenêtres.
 */
const ET_CH = 640, // hauteur d'un quartier
  etPx = n => 195 + 112 * Math.sin(n * 0.86 + 0.4),
  etPy = k => ET_CH - 100 - k * 56.5; // k : 0 à 9 dans le quartier, de bas en haut

/** Décor d'un quartier. f : part allumée, de 0 à 1 ; nu : sans la guirlande (derrière la grille de jeu). */
function etScene(z, f, nu) {
  const L = ET_LIEUX[z],
    r = etHasard(z * 991 + 7),
    S0 = ET_CH - 96, // ligne du sol
    j = L.h,
    o = '#0a102a',
    R = (x, y, w, h, c, q = 0, e = '') =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}" ${e}/>`,
    C = (x, y, q, c, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${c}" ${e}/>`,
    P = (d, c, e = '') => `<path d="${d}" fill="${c}" ${e}/>`,
    T = (d, c, w, e = '') =>
      `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
  // une fenêtre s'allume quand assez de niveaux sont gagnés
  const F = (x, y, w, h) => {
    const on = r() < f;
    return R(x, y, w, h, on ? j : '#1a2450', 2, on ? 'opacity=".95"' : '');
  };
  const bat = (x, w, h, c, toit = 0) => {
    let s = toit ? P(`M${x - 6} ${S0 - h}L${x + w / 2} ${S0 - h - toit}L${x + w + 6} ${S0 - h}z`, o) : '';
    s += R(x, S0 - h, w, h, c);
    const m = Math.max(1, Math.floor((w - 8) / 19));
    for (let y = S0 - h + 12; y < S0 - 24; y += 25)
      for (let i = 0; i < m; i++) s += F(x + (w - m * 19) / 2 + i * 19 + 4, y, 11, 14);
    return s;
  };
  const lamp = (x, h = 92) =>
    `${f >= 0.5 ? P(`M${x} ${S0 - h}l-34 ${h}h68z`, j, 'opacity=".13"') : ''}${R(x - 2, S0 - h, 4, h, '#2b3768')}${C(x, S0 - h, 7, f >= 0.5 ? j : '#33407a')}`;
  const arbre = (x, h, c) =>
    `${R(x - 3, S0 - h * 0.4, 6, h * 0.4, '#241c33')}${C(x, S0 - h * 0.66, h * 0.32, c)}`;
  const etoiles = Array.from({ length: 34 }, () =>
    C(
      Math.round(r() * 390),
      Math.round(r() * (ET_CH - 190)),
      (0.7 + r() * 1.3).toFixed(1),
      '#fff',
      `opacity="${(0.15 + r() * 0.45).toFixed(2)}"`
    )
  ).join('');
  let d = '';
  if (z === 0)
    d = `${bat(0, 78, 190, '#141d48', 46)}${bat(84, 62, 150, '#1b2658', 34)}${bat(236, 70, 170, '#182251', 40)}${bat(312, 82, 214, '#121a42', 50)}${lamp(168)}${lamp(222)}${P(`M340 ${S0 - 264}q4 -12 12 -4l8 -7l1 10q5 8 -2 14h-17z`, '#05081a')}`;
  else if (z === 1)
    d = `${bat(0, 390, 96, '#2a1238')}${[14, 110, 206, 302].map((x, i) => `${R(x, S0 - 58, 4, 58, '#160820')}${R(x + 70, S0 - 58, 4, 58, '#160820')}${R(x + 2, S0 - 26, 70, 26, '#3b1a4a')}${Array.from({ length: 6 }, (_, k) => P(`M${x - 3 + k * 13.4} ${S0 - 62}h13.4v14a6.7 7 0 0 1 -13.4 0z`, k % 2 ? '#f5e9ee' : ['#d8456b', '#e8883a', '#4a9be0', '#5bb36a'][i])).join('')}${[0, 1, 2, 3].map(k => C(x + 14 + k * 15, S0 - 30, 6, ['#ff9d3c', '#e0503c', '#8ec24a', '#f2c94a'][(k + i) % 4])).join('')}`).join('')}${T(`M0 ${S0 - 120}Q98 ${S0 - 82} 195 ${S0 - 120}T390 ${S0 - 120}`, '#160820', 2)}${Array.from({ length: 11 }, (_, k) => C(18 + k * 35, S0 - 116 + Math.abs(Math.sin((k * 35 + 18) / 62)) * 17, 5, k / 11 < f ? ['#ffd23a', '#ff8fb0', '#8fe0ff'][k % 3] : '#3b2450')).join('')}`;
  else if (z === 2)
    d = `${arbre(24, 150, '#0d3a36')}${arbre(74, 110, '#12494a')}${arbre(350, 164, '#0b3331')}${arbre(304, 104, '#114543')}${P(`M130 ${S0 - 74}L195 ${S0 - 122}L260 ${S0 - 74}z`, '#0a2a30')}${[140, 168, 218, 246].map(x => R(x, S0 - 74, 5, 62, '#1c5a58')).join('')}${R(130, S0 - 14, 130, 14, '#1c5a58', 3)}${f >= 0.4 ? P(`M146 ${S0 - 74}h98v60h-98z`, j, 'opacity=".22"') : ''}${P(`M0 ${S0 + 26}Q120 ${S0 + 6} 260 ${S0 + 26}T390 ${S0 + 22}V${ET_CH}H0z`, '#0a3a4a', 'opacity=".8"')}${Array.from({ length: 16 }, () => C(Math.round(r() * 390), Math.round(S0 - 20 - r() * 260), 2.6, r() < f ? '#d8ff7a' : '#2a5a4a')).join('')}`;
  else if (z === 3)
    d = `${P(`M318 ${S0 - 196}h34l8 196h-50z`, '#e8edf8')}${[0, 1, 2].map(k => P(`M${316 - k * 2} ${S0 - 160 + k * 58}h${39 + k * 4}l1 26h-${41 + k * 4}z`, '#d8453c')).join('')}${R(314, S0 - 226, 42, 30, '#0a1a34')}${R(320, S0 - 222, 30, 22, f >= 0.7 ? '#fff3a6' : '#24406a', 2)}${P(`M312 ${S0 - 226}l23 -18l23 18z`, '#d8453c')}${f >= 0.7 ? `${P(`M320 ${S0 - 212}L0 ${S0 - 300}V${S0 - 190}z`, '#fff3a6', 'opacity=".2"')}` : ''}${R(36, S0 - 150, 8, 150, '#d88a2c')}${R(10, S0 - 158, 116, 8, '#d88a2c')}${T(`M40 ${S0 - 190}L16 ${S0 - 154}M40 ${S0 - 190}L122 ${S0 - 154}M40 ${S0 - 190}V${S0 - 150}M112 ${S0 - 150}V${S0 - 92}`, '#d88a2c', 3)}${R(96, S0 - 92, 34, 22, '#3f8fd0', 2)}${P(`M150 ${S0 - 26}h132l-18 34h-96z`, '#7a2433')}${R(178, S0 - 56, 48, 30, '#e8edf8', 3)}${F(184, S0 - 50, 9, 9)}${F(198, S0 - 50, 9, 9)}${F(212, S0 - 50, 9, 9)}${T(`M250 ${S0 - 26}V${S0 - 84}`, '#e8edf8', 3)}${P(`M0 ${S0 + 2}q24 -9 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0V${ET_CH}H0z`, '#0b2c52')}`;
  else if (z === 4)
    d = `${R(40, S0 - 132, 310, 132, '#3a2218')}${P(`M28 ${S0 - 132}Q195 ${S0 - 226} 362 ${S0 - 132}z`, '#23130f')}${C(195, S0 - 158, 22, '#f5efe2')}${T(`M195 ${S0 - 158}V${S0 - 172}M195 ${S0 - 158}h10`, '#23130f', 3)}${[62, 112, 162, 212, 262, 312].map(x => P(`M${x - 12} ${S0 - 40}v-44a14 14 0 0 1 28 0v44z`, r() < f ? j : '#1a1020')).join('')}${R(0, S0 - 30, 390, 34, '#5c6a8c', 3)}${R(0, S0 - 30, 390, 7, '#d8453c')}${[20, 76, 132, 188, 244, 300, 356].map(x => F(x, S0 - 19, 26, 13)).join('')}${T(`M0 ${S0 + 14}H390M0 ${S0 + 24}H390`, '#8d9bbf', 2.5)}`;
  else if (z === 5)
    d = `${[30, 74].map((x, i) => `${P(`M${x} ${S0 - 230 + i * 34}h22l5 ${230 - i * 34}h-32z`, '#5b3f3c')}${R(x - 2, S0 - 214 + i * 34, 27, 10, '#d8453c')}${[0, 1, 2].map(k => C(x + 14 + k * 13, S0 - 246 + i * 34 - k * 17, 11 + k * 5, '#8d86a8', 'opacity=".3"')).join('')}`).join('')}${P(`M120 ${S0 - 90}l44 -34v34l44 -34v34l44 -34v34l44 -34v124H120z`, '#2c2444')}${[132, 164, 196, 228, 260].map(x => F(x, S0 - 66, 20, 22)).join('')}${R(312, S0 - 132, 62, 132, '#3f3560', 30)}${T(`M312 ${S0 - 96}h62M312 ${S0 - 60}h62`, '#241c3c', 4)}${T(`M296 ${S0 - 40}H312M343 ${S0 - 132}V${S0 - 160}H270V${S0 - 104}`, '#9c4a1f', 8)}`;
  else if (z === 6)
    d = `${P(`M20 ${S0}Q30 ${S0 - 96} 195 ${S0 - 108}Q360 ${S0 - 96} 370 ${S0}z`, '#15392a')}${P(`M44 ${S0}Q60 ${S0 - 64} 195 ${S0 - 72}Q330 ${S0 - 64} 346 ${S0}z`, '#0c2419')}${Array.from({ length: 26 }, (_, k) => C(50 + k * 11.6, S0 - 78 + Math.abs(k - 12.5) * 1.6, 3, ['#ffcf1a', '#ff8fb0', '#8fc0ff', '#fff'][k % 4], 'opacity=".55"')).join('')}${P(`M96 ${S0 + 40}L132 ${S0 - 24}H258L294 ${S0 + 40}z`, '#2f9d4f')}${T(`M195 ${S0 - 24}V${S0 + 40}M118 ${S0 + 6}H272`, '#fff', 2)}${[34, 356].map((x, i) => `${R(x - 3, S0 - 214, 6, 214, '#8d9bbf')}${R(x - 24, S0 - 240, 48, 30, '#28324f', 3)}${[0, 1, 2, 3, 4, 5].map(k => C(x - 15 + (k % 3) * 15, S0 - 232 + Math.floor(k / 3) * 14, 5, r() < f ? '#fff' : '#3d4a70')).join('')}${f >= 0.6 ? P(`M${x} ${S0 - 224}L${i ? 60 : 200} ${S0 + 30}H${i ? 200 : 330}z`, '#fff', 'opacity=".12"') : ''}`).join('')}`;
  else if (z === 7)
    d = `${R(30, S0 - 176, 330, 176, '#3a1020')}${P(`M18 ${S0 - 176}L195 ${S0 - 244}L372 ${S0 - 176}z`, '#250a16')}${[48, 102, 270, 324].map(x => `${R(x, S0 - 164, 18, 150, '#e6d6c4')}${R(x - 4, S0 - 170, 26, 8, '#c9b49c')}${R(x - 4, S0 - 16, 26, 8, '#c9b49c')}`).join('')}${P(`M134 ${S0 - 8}V${S0 - 150}Q195 ${S0 - 176} 256 ${S0 - 150}V${S0 - 8}z`, f >= 0.3 ? '#ffcf5c' : '#190812')}${P(`M134 ${S0 - 154}Q178 ${S0 - 140} 158 ${S0 - 74}Q150 ${S0 - 40} 134 ${S0 - 30}zM256 ${S0 - 154}Q212 ${S0 - 140} 232 ${S0 - 74}Q240 ${S0 - 40} 256 ${S0 - 30}z`, '#c22a3a')}${R(110, S0 - 200, 170, 22, '#120710', 4)}${Array.from({ length: 13 }, (_, k) => C(120 + k * 12.5, S0 - 189, 4, k / 13 < f ? '#ffe14a' : '#4a2a34')).join('')}${R(0, S0 - 8, 390, 12, '#5a2a36')}`;
  else if (z === 8)
    d = `${P(`M-20 ${S0}L96 ${S0 - 254}L150 ${S0 - 150}L230 ${S0 - 312}L410 ${S0}z`, '#3d567f')}${P(`M96 ${S0 - 254}l-29 64l20 -8l14 14l18 -10l-1 -16zM230 ${S0 - 312}l-40 80l24 -10l16 18l20 -16l22 8z`, '#f3f8ff')}${T(`M60 ${S0 - 60}L330 ${S0 - 226}`, '#101a34', 2.5)}${R(180, S0 - 130, 30, 24, '#d8453c', 5)}${F(185, S0 - 125, 9, 9)}${F(197, S0 - 125, 9, 9)}${[24, 268].map(x => `${R(x, S0 - 50, 88, 50, '#6b4630')}${P(`M${x - 14} ${S0 - 46}L${x + 44} ${S0 - 96}L${x + 102} ${S0 - 46}z`, '#f3f8ff')}${F(x + 12, S0 - 36, 18, 18)}${F(x + 56, S0 - 36, 18, 18)}`).join('')}${[132, 162, 236].map(x => P(`M${x} ${S0 - 74}l20 40h-10l14 34h-48l14 -34h-10z`, '#17384a')).join('')}${Array.from({ length: 22 }, () => C(Math.round(r() * 390), Math.round(r() * S0), 2.2, '#fff', 'opacity=".7"')).join('')}`;
  else
    d = `${P(`M0 ${S0 - 60}L70 ${S0 - 210}L70 ${S0}H0zM390 ${S0 - 60}L320 ${S0 - 210}L320 ${S0}H390z`, '#16303f')}${P(`M64 ${S0 - 178}Q195 ${S0 - 150} 326 ${S0 - 178}L306 ${S0}H84z`, '#8fa3b8')}${P(`M64 ${S0 - 178}Q195 ${S0 - 150} 326 ${S0 - 178}v14Q195 ${S0 - 134} 64 ${S0 - 164}z`, '#c9d6e4')}${[118, 176, 234].map(x => P(`M${x} ${S0 - 140}h38l-3 140h-32z`, f >= 0.3 ? '#7ae0f0' : '#5a7086', f >= 0.3 ? 'opacity=".8"' : '')).join('')}${R(100, S0 - 22, 190, 26, '#33485a', 3)}${[112, 140, 168, 196, 224, 252].map(x => F(x, S0 - 16, 18, 13)).join('')}${T(`M34 ${S0 - 214}V${S0 - 290}M14 ${S0 - 272}H54M20 ${S0 - 254}H48M34 ${S0 - 290}L18 ${S0 - 214}M34 ${S0 - 290}L50 ${S0 - 214}M354 ${S0 - 214}V${S0 - 290}M334 ${S0 - 272}H374M354 ${S0 - 290}L338 ${S0 - 214}M354 ${S0 - 290}L370 ${S0 - 214}`, '#5c7288', 3)}${T(`M54 ${S0 - 272}Q195 ${S0 - 236} 334 ${S0 - 272}`, f >= 0.9 ? '#ffe14a' : '#33485a', 2.5)}`;
  // la guirlande
  const pt = k => [etPx(z * 10 + k + 1), etPy(k)],
    fil = (a, b) => {
      let s = '';
      for (let k = a; k <= b; k++) {
        const [X, Y] = pt(k);
        if (k === a) s = `M${X.toFixed(1)} ${Y}`;
        else {
          const [px, py] = pt(k - 1);
          s += `Q${((px + X) / 2 + (X > px ? -16 : 16)).toFixed(1)} ${(py + Y) / 2 + 22} ${X.toFixed(1)} ${Y}`;
        }
      }
      return s;
    };
  const fait = Math.round(f * 10);
  return `<svg viewBox="0 0 390 ${ET_CH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="etg${z}${nu ? 'n' : ''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.c[1]}"/><stop offset=".55" stop-color="${L.c[0]}"/><stop offset="1" stop-color="${L.c[1]}"/></linearGradient></defs><rect width="390" height="${ET_CH}" fill="url(#etg${z}${nu ? 'n' : ''})"/>${etoiles}<g opacity=".92">${d}</g><rect y="${S0}" width="390" height="${ET_CH - S0}" fill="${z === 3 ? '#0b2c52' : L.c[1]}" ${z === 3 || z === 2 || z === 6 ? 'opacity="0"' : ''}/>${nu ? '' : `${T(fil(-1, 10), '#060a1e', 9, 'opacity=".55"')}${T(fil(-1, 10), '#33407a', 4.5)}${fait ? T(fil(-1, Math.min(9, fait - 1)), '#ffd23a', 4.5) : ''}`}</svg>`;
}

function etHome(back = home, but = 0) {
  const s = etS(),
    N = ET_NIV.length,
    v = etVies(),
    jour = s.cad !== today(),
    tot = Object.values(s.et).reduce((a, b) => a + b, 0);
  jxMus(null);
  const zmax = 9;
  app.innerHTML = `<div class="et-map" id="eg"><header class="et-mh"><button class="cj-ib" id="bk" aria-label="Retour">${ic('back')}</button><button class="et-vie" id="evi" aria-label="${v} fusibles sur ${ET_VMAX}">${Array.from({ length: ET_VMAX }, (_, i) => `<i class="${i < v ? 'on' : ''}">${ic('fusi')}</i>`).join('')}<small id="evt"></small></button><button class="et-zb" id="ezn">${ic('coffee')} Zen</button></header>
 <div class="et-sc" id="esc"><div class="et-mt"><h1>Étincelles</h1><p>La ville est dans le noir. Rallume-la, un niveau à la fois.</p><p class="et-tt">${ic('bolt')} ${tot} / ${N * 3}</p></div>
 ${Array.from({ length: zmax + 1 }, (_, i) => {
   const z = zmax - i,
     g = Array.from({ length: 10 }, (_, k) => z * 10 + k + 1),
     f = g.filter(n => s.et[n]).length / 10;
   return `<section class="et-zo" data-z="${z}">${etScene(z, f)}<div class="et-pn"><b>${ET_LIEUX[z].n}</b><span>${f === 1 ? 'Tout est allumé !' : f ? `${Math.round(f * 10)} sur 10 allumés` : ET_LIEUX[z].s}</span></div>${g
     .map((n, k) => {
       const e = s.et[n],
         ouv = n <= s.lv,
         d = ET_NIV[n - 1].slice(-1);
       return `<button class="et-n ${e ? 'ok' : ''} ${n === s.lv ? 'ici' : ''} ${d === 'd' || d === 'x' ? 'dur' : ''}" data-n="${n}" style="left:${((etPx(n) / 390) * 100).toFixed(2)}%;top:${((etPy(k) / ET_CH) * 100).toFixed(2)}%" ${ouv ? '' : 'disabled'} aria-label="Niveau ${n}${e ? `, ${e} éclair${e > 1 ? 's' : ''}` : ouv ? '' : ', fermé'}"><b>${n}</b>${e ? `<span>${'<i></i>'.repeat(e)}</span>` : ''}</button>`;
     })
     .join('')}</section>`;
 }).join('')}<div class="et-pied"></div></div>
 <div class="et-bas">${jour ? `<button class="et-cd" id="ecd">${ic('gift')} Cadeau du jour</button>` : ''}<button class="btn y rn-go" id="ego">${ic('lire')} Niveau ${s.lv}</button></div>
 <div class="rn-ov" id="eo" hidden></div></div>`;
  const E = i => document.getElementById(i),
    ov = t => {
      E('eo').hidden = !t;
      E('eo').innerHTML = t || '';
      E('eo').scrollTop = 0;
    };
  E('bk').onclick = () => go(back);
  // temps avant le prochain fusible
  const tic = () => {
    const el = E('evt');
    if (!el) return;
    const q = etVies();
    root.querySelectorAll('.et-vie i').forEach((i, k) => i.classList.toggle('on', k < q));
    el.textContent = q >= ET_VMAX ? 'plein' : etAttente();
    setTimeout(tic, 1000);
  };
  const root = E('eg');
  tic();
  const carte = n => {
    const niv = etNiveau(n),
      B = etGrille(niv, n),
      pal = etPalette(n),
      e = s.et[n] || 0,
      L = [];
    if (B.but.j) L.push(['j', 'à allumer', B.but.j]);
    if (B.but.x) L.push(['x', 'à casser', B.but.x]);
    if (B.but.o) L.push(['o', 'à descendre', B.but.o]);
    if (B.but.r) L.push(['r', 'à enlever', B.but.r]);
    for (const c in B.but.c) L.push(['n' + pal[c], ET_PI[pal[c]].n, B.but.c[c]]);
    if (!etVies()) return repare();
    ov(
      `<div class="rn-card et-ca"><small>${n <= N ? ET_LIEUX[niv.lieu].n : 'Nuit suivante'}${{ d: ' · niveau difficile', x: ' · niveau très difficile' }[niv.d] || ''}</small><h3>Niveau ${n}</h3><div class="et-et sm">${[1, 2, 3].map(k => `<i class="${k <= e ? 'on' : ''}">${ic('bolt')}</i>`).join('')}</div><div class="et-ob">${L.map(([k, t, q]) => `<span data-v="${k}"><b>${q}</b>${t}</span>`).join('')}</div><p>${niv.coups} coups.${s.ser ? ` Série de ${s.ser} : ${['', 'une pièce spéciale offerte', 'deux pièces spéciales offertes'][s.ser] || 'trois pièces spéciales offertes'}.` : ''}</p><button class="btn y rn-go" id="eok">${ic('lire')} Jouer</button><button class="btn" id="eno">Fermer</button></div>`
    );
    E('eo')
      .querySelectorAll('[data-v]')
      .forEach(d => {
        const c = document.createElement('canvas'),
          k = d.dataset.v,
          S1 = etSprites(96),
          f = c.getContext('2d');
        c.width = c.height = 96;
        if (k === 'j') {
          f.fillStyle = '#070c22';
          f.beginPath();
          f.roundRect(8, 8, 80, 80, 17);
          f.fill();
          f.strokeStyle = '#7f93c9';
          f.lineWidth = 6;
          f.stroke();
        } else f.drawImage(k[0] === 'n' ? S1.n[+k[1]] : k === 'x' ? S1.x[0] : S1[k], 0, 0);
        d.prepend(c);
      });
    E('eno').onclick = () => ov('');
    E('eok').onclick = () => {
      jxWake();
      go(() => etGame(n, back));
    };
  };
  const repare = () => {
    const q = etVies();
    ov(
      `<div class="rn-card"><h3>${q ? 'Tes fusibles' : 'Plus de fusibles'}</h3><div class="et-fus sm">${Array.from({ length: ET_VMAX }, (_, i) => `<i class="${i < q ? 'on' : 'ko'}">${ic('fusi')}</i>`).join('')}</div><p>${q >= ET_VMAX ? 'Tout est en état. Un niveau raté en grille un.' : `Une bonne réponse répare un fusible, autant de fois que tu veux. Sinon, il en revient un tout seul dans ${etAttente()}.`}</p>${q < ET_VMAX ? '<button class="btn y rn-go" id="eok">Réparer un fusible</button>' : ''}<button class="btn" id="ezz">Jouer en zen, sans fusible</button><button class="btn" id="eno">Fermer</button></div>`
    );
    E('eno').onclick = () => ov('');
    E('ezz').onclick = () => (jxWake(), go(() => etGame(0, back)));
    if (E('eok'))
      E('eok').onclick = () =>
        etQuestion(
          ov,
          E('eo'),
          'Répare un fusible',
          'Une seule bonne réponse suffit.',
          'Fusible réparé',
          ok => {
            if (ok) {
              s.vies = Math.min(ET_VMAX, etVies() + 1);
              if (s.vies >= ET_VMAX) s.tv = 0;
              save();
              jxFx('cadeau');
              return repare();
            }
            E('epr').onclick = () => E('eo').isConnected && repare();
          },
          `<div class="jx-per"><h3>Raté</h3><p>Le fusible n’est pas réparé. Lis la correction, et retente avec une autre question.</p><button class="btn y" id="epr">Une autre question</button></div>`
        );
  };
  E('evi').onclick = repare;
  E('ezn').onclick = () => (jxWake(), go(() => etGame(0, back)));
  E('ego').onclick = () => carte(s.lv);
  if (E('ecd'))
    E('ecd').onclick = () => {
      const k = pick(['m', 'g', 'x']);
      s.cad = today();
      s.out[k]++;
      save();
      jxFx('cadeau');
      E('ecd').remove();
      ov(
        `<div class="rn-card jx-end"><h3>Un outil offert</h3><p class="et-cad">${ic('et' + k)} ${ET_OUT[k][0]} : ${ET_OUT[k][1]}.</p><p>Tu en as ${s.out[k]}. Reviens demain pour le suivant.</p><button class="btn y" id="eno">Merci</button></div>`
      );
      fxConfetti(E('eo').querySelector('h3'), 40);
      E('eno').onclick = () => ov('');
    };
  root.querySelectorAll('[data-n]').forEach(b => (b.onclick = () => carte(+b.dataset.n)));
  // la carte s'ouvre sur le niveau en cours
  const n0 = Math.min(N, but || s.lv),
    b0 = root.querySelector(`[data-n="${n0}"]`);
  if (b0) {
    const sc = E('esc');
    sc.scrollTop += b0.getBoundingClientRect().top - sc.getBoundingClientRect().top - sc.clientHeight * 0.52;
  }
  if (but) carte(but);
}
IC.gift =
  '<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M3 7h18v3H3zM12 7v13M12 7c-4 0-6-1-6-2.6S8.5 2.5 12 7c3.5-4.5 6-4 6-2.6S16 7 12 7z"/>';
