/**
 * Ma boîte : les gestes du chantier, et la pièce qui prend forme
 *
 * chVue(J, e) dessine la pièce à l'étape e : 0 mur nu, 1 tracé, 2 saignées et gaines, 3 boîtes et fils, 4 appareils, 5 fini et allumé.
 * boNiveau : poser une boîte d'aplomb et à fleur. boSerre : dénuder à la bonne longueur, serrer au couple. boNettoie : rendre propre.
 */
/** Ce qu'on pose dans chaque chantier : appareils de gauche à droite, et le sol (0 intérieur, 1 dehors, 2 atelier). */
const CH_VU = {
  prise: [['pc'], 0],
  lampe: [['it', 'la'], 0],
  vv: [['it', 'la', 'it'], 0],
  bureau: [['pc', 'pc', 'pc'], 0],
  telerupteur: [['bp', 'la', 'bp', 'bp'], 0],
  linge: [['pc', 'll'], 0],
  terrasse: [['pc', 'ap'], 1],
  volets: [['it', 'vo'], 0],
  plaque: [['pq'], 0],
  ballon: [['ba'], 0],
  vmc: [['vm', 'it'], 0],
  sdb: [['pc', 'mi', 'la'], 0],
  tableau: [['tb'], 0],
  reseau: [['rj', 'rj'], 0],
  chauffage: [['ra', 'ra'], 0],
  cuisine: [['pc', 'pq', 'la', 'pc'], 0],
  borne: [['bo', 'au'], 1],
  solaire: [['pv', 'tb'], 1],
  moteur: [['mo', 'bp'], 2],
  portail: [['mo', 'bp', 'bp'], 2],
  immeuble: [['bp', 'la', 'la', 'bp'], 0],
  renove: [['pc', 'la', 'it', 'ra', 'pc'], 0],
  boutique: [['la', 'la', 'pc', 'la'], 0]
};
function chApp(k, x, e) {
  const on = e >= 5,
    R = flR,
    pl = (y, w = 26) => R(x - w / 2, y - 13, w, 26, 4, '#ffffff', 'stroke="#c3ccd9" stroke-width="1.4"');
  if (k === 'pc')
    return `${pl(168)}${flC(x, 168, 8.5, '#e8ecf3')}${flC(x - 3.4, 168, 1.6, '#4a5470')}${flC(x + 3.4, 168, 1.6, '#4a5470')}${flC(x, 163, 1.6, '#c0a040')}`;
  if (k === 'rj')
    return `${pl(168)}${R(x - 6, 163, 12, 10, 1.5, '#39435c')}${on ? flC(x + 9, 159, 2, '#2fd06a') : ''}`;
  if (k === 'it')
    return `${pl(122)}${R(x - 7, 113, 14, 18, 2, on ? '#dfe7f2' : '#f1f4f8', 'stroke="#c3ccd9"')}`;
  if (k === 'bp')
    return `${pl(122)}${flC(x, 122, 6.5, '#eef2f7', 'stroke="#c3ccd9"')}${on ? flC(x, 122, 2.2, '#ff9d3c') : ''}`;
  if (k === 'la')
    return `${flL(`M${x} 18v22`, '#5b6780', 2)}${on ? `<path d="M${x - 14} 54L${x - 74} 210h148L${x + 14} 54z" fill="#ffe27a" opacity=".26"/>` : ''}${flP(`M${x - 17} 56q17 -28 34 0z`, '#e8590c')}${flC(x, 57, 6, on ? '#fff3b0' : '#cfd6e2')}`;
  if (k === 'ap')
    return `${on ? `<path d="M${x - 8} 84L${x - 60} 210h120L${x + 8} 84z" fill="#ffe27a" opacity=".3"/>` : ''}${R(x - 10, 62, 20, 26, 5, '#39435c')}${R(x - 6, 74, 12, 11, 2, on ? '#fff3b0' : '#cfd6e2')}`;
  if (k === 'll')
    return `${R(x - 25, 150, 50, 56, 5, '#f4f6fa', 'stroke="#c3ccd9" stroke-width="1.6"')}${flC(x, 181, 15, '#8fa3c9')}${flC(x, 181, 11, on ? '#a9d8f2' : '#39435c')}${on ? flC(x + 17, 157, 2.4, '#2fd06a') : ''}`;
  if (k === 'pq')
    return `${R(x - 42, 160, 84, 46, 3, '#d8c2a0')}${R(x - 44, 152, 88, 9, 2, '#1b2233')}${[-24, 0, 24].map(d => `<ellipse cx="${x + d}" cy="152" rx="9" ry="2.4" fill="${on ? '#ff5a3c' : '#39435c'}"/>`).join('')}${flL(`M${x} 162v42`, '#b99d74', 2)}`;
  if (k === 'ba')
    return `${R(x - 24, 54, 48, 92, 18, '#ffffff', 'stroke="#c3ccd9" stroke-width="2"')}${flC(x, 128, 5, on ? '#2fd06a' : '#c3ccd9')}${flL(`M${x - 9} 146v18M${x + 9} 146v18`, '#c98b3f', 3.4)}`;
  if (k === 'vm')
    return `${flC(x, 44, 16, '#ffffff', 'stroke="#c3ccd9" stroke-width="2"')}${[-7, 0, 7].map(d => flL(`M${x - 9} ${44 + d}h18`, '#9aa6ba', 2)).join('')}${on ? flL(`M${x - 24} 84q8 -10 0 -20M${x + 24} 84q-8 -10 0 -20`, '#8fc3e6', 3, 'stroke-linecap="round"') : ''}`;
  if (k === 'mi')
    return `${R(x - 22, 74, 44, 58, 4, '#cfe7f5', 'stroke="#ffffff" stroke-width="4"')}${R(x - 16, 64, 32, 7, 3, on ? '#fff3b0' : '#cfd6e2')}${R(x - 28, 152, 56, 12, 5, '#ffffff', 'stroke="#c3ccd9"')}`;
  if (k === 'tb')
    return `${R(x - 34, 70, 68, 84, 4, '#f4f6fa', 'stroke="#aab2c2" stroke-width="2"')}${[82, 108, 134].map((y, r) => Array.from({ length: 6 }, (_, i) => R(x - 28 + i * 9.6, y - 6, 8, 16, 1, '#ffffff', 'stroke="#c3ccd9" stroke-width=".8"') + R(x - 26 + i * 9.6, on ? y - 3 : y + 3, 4, 5, 1, on ? '#2457c5' : '#d02f2f')).join('')).join('')}`;
  if (k === 'ra')
    return `${R(x - 34, 146, 68, 44, 5, '#ffffff', 'stroke="#c3ccd9" stroke-width="1.6"')}${[-20, -7, 6, 19].map(d => flL(`M${x + d} 154v28`, '#dfe4ec', 4)).join('')}${on ? [-18, 0, 18].map(d => flL(`M${x + d} 140q6 -7 0 -14`, '#ff9d5c', 2.6, 'stroke-linecap="round"')).join('') : ''}`;
  if (k === 'vo')
    return `${R(x - 36, 48, 72, 84, 3, '#a9d8f2', 'stroke="#ffffff" stroke-width="5"')}${Array.from({ length: on ? 3 : 10 }, (_, i) => R(x - 33, 51 + i * 8, 66, 7, 1, '#e4e8ef', 'stroke="#c3ccd9" stroke-width=".7"')).join('')}`;
  if (k === 'bo')
    return `${R(x - 17, 92, 34, 62, 9, '#ffffff', 'stroke="#aab2c2" stroke-width="2"')}${flC(x, 112, 8, '#39435c')}${R(x - 9, 134, 18, 4, 2, on ? '#2fd06a' : '#c3ccd9')}${flL(`M${x + 6} 154q30 40 64 20`, '#1b2233', 4)}`;
  if (k === 'au')
    return `${flP(`M${x - 62} 196q0 -20 22 -22l16 -18q6 -7 18 -7h28q12 0 20 12l10 13q14 2 14 14v8z`, '#2f7fd0')}${flP(`M${x - 22} 172l12 -14q4 -4 10 -4h10v18zM${x + 16} 154h8q8 0 13 8l7 10h-28z`, '#cfe7f5')}${flC(x - 38, 198, 11, '#1b2233')}${flC(x + 40, 198, 11, '#1b2233')}`;
  if (k === 'pv')
    return `${flP(`M${x - 64} 120l30 -62h104l-22 62z`, '#1d3f7a', 'stroke="#c3cad6" stroke-width="3"')}${[0, 1, 2].map(i => flL(`M${x - 40 + i * 26} 120l${22 - i * 5} -62`, '#8fb4e6', 1.4)).join('')}${flL(`M${x - 54} 98h108M${x - 44} 78h106`, '#8fb4e6', 1.4)}`;
  return `${R(x - 38, 146, 62, 42, 7, '#3f8a63')}${[-28, -18, -8, 2, 12].map(d => flL(`M${x + d} 150v34`, '#2f6b4c', 3)).join('')}${R(x + 24, 161, 18, 10, 2, '#c3cad6')}${R(x - 24, 134, 28, 13, 2, '#39435c')}${R(x - 44, 188, 76, 7, 2, '#39435c')}`;
}
/** La pièce, à l'étape e. */
function chVue(J, e) {
  const [L, so] = CH_VU[J.ty] || [['pc'], 0],
    n = L.length,
    xs = L.map((_, i) => (n === 1 ? 190 : 80 + (i * 220) / (n - 1))),
    mur = so === 2 ? '#cfd6e0' : so ? '#e9dcc4' : e >= 5 ? '#f3ead9' : '#ddd6c9',
    bas = {
      la: 40,
      ap: 74,
      vm: 34,
      it: 122,
      bp: 122,
      pc: 168,
      rj: 168,
      ll: 150,
      pq: 156,
      ba: 60,
      mi: 68,
      tb: 70,
      ra: 150,
      vo: 50,
      bo: 96,
      au: 0,
      pv: 0,
      mo: 140
    };
  let g = `${flR(0, 0, 360, 210, 0, mur)}${flR(0, 0, 360, 14, 0, so ? '#9fd4f4' : '#ffffff')}${flR(0, 206, 360, 44, 0, so === 1 ? '#a8c98a' : so ? '#9aa3b2' : '#c79f6d')}${flR(0, 200, 360, 7, 0, so === 1 ? '#8fb574' : '#ffffff', 'opacity=".85"')}`;
  if (!so) g += [40, 100, 160, 220, 280, 340].map(x => flL(`M${x} 207l-14 43`, '#b18a5b', 1.4)).join('');
  // le tableau d'où tout part
  g += `${flR(8, 74, 26, 44, 3, '#f4f6fa', 'stroke="#aab2c2" stroke-width="1.6"')}${[84, 98].map(y => [0, 1, 2].map(i => flR(12 + i * 6.6, y, 5, 9, 1, i === 1 && e >= 5 ? '#2457c5' : '#c3ccd9')).join('')).join('')}`;
  L.forEach((k, i) => {
    const x = xs[i],
      y = bas[k];
    if (y && e === 1)
      g += `${flL(`M21 74V24H${x}V${y}`, '#c2503f', 2, 'stroke-dasharray="7 6"')}${flL(`M${x - 8} ${y}h16M${x} ${y - 8}v16`, '#c2503f', 2.4)}`;
    if (y && e >= 2 && e < 5)
      g += `${flL(`M21 74V24H${x}V${y}`, '#b9b0a0', 11, 'stroke-linejoin="round"')}${flL(`M21 74V24H${x}V${y}`, ['#5b7fd0', '#d98a35', '#3aa35f', '#8a63b8'][i % 4], 6, 'stroke-linejoin="round"')}`;
    if (y && e === 3)
      g += `${flR(x - 11, y - 11, 22, 22, 5, '#3f8a63')}${flL(`M${x - 4} ${y}q-6 10 -9 15`, '#7d4a2a', 2.4)}${flL(`M${x} ${y}q0 10 0 16`, '#2f7fd0', 2.4)}${flL(`M${x + 4} ${y}q6 10 9 15`, '#3aa35f', 2.4)}`;
    if (e >= 4 || k === 'au') g += chApp(k, x, e);
  });
  if (e === 2 || e === 3)
    g += `<g opacity=".7">${[60, 150, 240, 310].map((x, i) => `<ellipse cx="${x}" cy="${212 + (i % 2) * 8}" rx="${24 + i * 3}" ry="5" fill="#efe8da"/>`).join('')}</g>`;
  if (e >= 1 && e < 5)
    g += `${flR(300, 214, 40, 20, 3, '#c2503f')}${flL('M308 214q12 -12 24 0', '#7a2f2a', 3.4)}`;
  return g;
}
/** Où en est la pièce, d'après les étapes déjà faites. */
function chEtape(J, ip) {
  const F = J.ph.slice(0, ip).map(p => p[0].replace(/\d$/, '')),
    a = (...k) => k.some(z => F.includes(z));
  return a('net', 'fin')
    ? 5
    : a('banc', 'brn', 'at', 'tab', 'ctl')
      ? 4
      : a('fils')
        ? 3
        : a('pass')
          ? 2
          : a('impl')
            ? 1
            : 0;
}
const chSvg = (J, e) => `<svg viewBox="0 0 360 250" class="ch-v" aria-hidden="true">${chVue(J, e)}</svg>`;

/** Les gestes s'ajoutent aux étapes d'un chantier. g : numéro tiré au départ, pour varier d'un chantier à l'autre. */
function chGestes(ph, g) {
  const L = [...ph],
    ap = (F, p) => {
      const i = L.reduce((a, q, k) => (F.includes(q[0].replace(/\d$/, '')) ? k : a), -1);
      if (i >= 0) L.splice(i + 1, 0, p);
      return i >= 0;
    };
  if (g % 3 !== 1) ap(['impl'], ['niv', 0, 'Les boîtes']);
  if (g % 3 !== 2) ap(['brn', 'banc'], ['den', 0, 'Le serrage']);
  const f = L.findIndex(q => q[0] === 'fin');
  L.splice(f < 0 ? L.length : f, 0, ['net', 0, 'Mise en service']);
  return L;
}

/** Poser une boîte d'encastrement : d'aplomb, et à fleur du plâtre. */
function boNiveau(J, fin) {
  let a0 = pick([-1, 1]) * rd(4 + Math.random() * 8, 1),
    a = a0,
    p = pick([-5, -4, 4, 5]),
    p0 = p,
    essais = 0;
  boCadre(J, { t: 'Poser la boîte', h: 250, sc: '<div id="gev"></div>' });
  const vue = () => {
    const b = Math.max(-26, Math.min(26, a * 3.4)),
      ok = Math.abs(a) < 0.8;
    $('#gev').innerHTML = boSvg(
      `${flR(0, 0, 360, 250, 0, '#ddd6c9')}<g transform="rotate(${a} 128 142)">${flR(74, 88, 108, 108, 16, '#b3a994')}${flR(82, 96, 92, 92, 12, '#3f8a63')}${flR(92, 106, 72, 72, 8, '#2f6b4c')}${flC(98, 142, 4, '#ffcf1a')}${flC(158, 142, 4, '#ffcf1a')}${flL('M114 178q-2 -30 -6 -44M128 178v-50M142 178q2 -30 6 -44', '#7d4a2a', 4)}${flL('M128 178v-50', '#2f7fd0', 4)}${flL('M142 178q2 -30 6 -44', '#3aa35f', 4)}<g>${flR(58, 54, 140, 26, 6, '#ffcf1a')}${flR(98, 59, 60, 16, 7, '#d6f2a0', 'stroke="#7a9a3a" stroke-width="1.6"')}${flL('M119 59v16M137 59v16', '#4a5a2a', 1.8)}<ellipse cx="${128 - b}" cy="67" rx="8" ry="5" fill="${ok ? '#2fae5a' : '#f7fff0'}" stroke="#4a5a2a" stroke-width="1"/></g></g>
 ${flR(236, 40, 100, 174, 8, '#ffffff', 'opacity=".92"')}${flT(286, 60, 'Vue de côté', 11)}${flR(286, 72, 34, 128, 0, '#cfc5b2')}${flR(286, 72, 6, 128, 0, '#f4efe4')}${flR(286, 104, 34, 64, 0, '#ffffff')}${flR(286 - p * 2.6, 108, 30, 56, 3, '#3f8a63')}${flL('M286 72v128', '#c2503f', 1.6, 'stroke-dasharray="4 3"')}`,
      360,
      250
    );
  };
  const dess = m => {
    boPa(
      `<h2 class="bo-q">De niveau, et à fleur du plâtre</h2><label class="ge-c">Tourner la boîte<input type="range" id="ga" min="-15" max="15" step="0.2" value="${a}"></label><label class="ge-c">L’enfoncer ou la ressortir<input type="range" id="gp" min="-7" max="7" step="0.5" value="${p}"></label>${m ? `<div class="bo-fb ko"><p>${boTx(m)}</p></div>` : ''}<button class="btn y bo-go" id="bgo">Sceller la boîte</button>`
    );
    $('#ga').oninput = e => ((a = +e.target.value), vue());
    $('#gp').oninput = e => ((p = +e.target.value), vue());
    $('#bgo').onclick = () => {
      const da = Math.abs(a),
        dp = Math.abs(p);
      if (da > 1.6 || dp > 1.5) {
        essais++;
        fxSound('ko');
        fxBuzz(40);
        return dess(
          dp > 1.5
            ? p > 0
              ? 'La boîte *dépasse* : la plaque ne touchera jamais le mur.'
              : 'La boîte est *trop enfoncée* : les vis de l’appareil n’attrapent plus rien.'
            : 'Regarde la *bulle* : elle doit rester entre les deux traits. Une prise de travers, on ne voit qu’elle.'
        );
      }
      fxSound('ok');
      const n = Math.max(0.35, 1 - essais * 0.22 - (da > 0.8 ? 0.08 : 0) - (dp > 0.5 ? 0.05 : 0));
      boPa(
        `<div class="bo-fb ok"><b>${n > 0.9 ? 'Parfait' : 'Scellée'}</b><p>Boîte d’aplomb et à fleur : la plaque plaquera, et les vis tiendront.</p></div><button class="btn y bo-go" id="bgo">Continuer</button>`
      );
      $('#bgo').onclick = () => fin({ n, h: Math.floor(essais / 2), x: [] });
    };
  };
  vue();
  dess();
}

/** Dénuder à la bonne longueur, puis serrer au couple marqué sur l'appareil. */
function boSerre(J, fin) {
  const cib = pick([10, 11, 12]),
    Nm = pick([1.2, 2]);
  let l = pick([5, 6, 16, 18]),
    err = 0,
    ph = 0, // 0 dénuder, 1 et 2 serrer
    c = 0,
    raf = 0,
    t0 = 0,
    etat = '';
  boCadre(J, { t: 'Dénuder et serrer', h: 250, sc: '<div id="gev"></div>' });
  const K = ['#7d4a2a', '#2f7fd0'],
    vue = () => {
      const col = K[Math.max(0, ph - 1)],
        entre = ph ? 1 : 0,
        lx = 214 - l * 5;
      $('#gev').innerHTML = boSvg(
        `${flR(0, 0, 360, 250, 0, '#e3e8f0')}${flR(214, 46, 120, 170, 8, '#ffffff', 'stroke="#aab2c2" stroke-width="2"')}${flR(214, 104, 66, 44, 3, '#d9b45a')}${flR(214, 114, 66, 24, 2, '#8a6b22')}${flR(238, 66, 22, 40, 2, '#c3cad6')}${flL(`M240 ${72 + Math.min(20, c * 7)}h18`, '#5b6780', 3)}<text x="296" y="186" text-anchor="middle" font-size="12.5" font-weight="900" fill="#39435c">${cib} mm</text><text x="296" y="203" text-anchor="middle" font-size="12.5" font-weight="900" fill="#39435c">${fr(Nm, 1)} N·m</text>
 <g transform="translate(${entre ? Math.min(62, l * 5) : 0},0)">${flR(lx, 119, l * 5, 13, 3, '#e08a4a')}${[0.3, 0.55, 0.8].map(q => flL(`M${lx + l * 5 * q} 120l-3 11`, '#b5652c', 1.4)).join('')}${flR(-80, 114, lx + 80, 23, 5, col)}</g>${
   ph
     ? `<g transform="translate(44,60)">${flP('M0 70a70 70 0 0 1 140 0', 'none', 'stroke="#c3cad6" stroke-width="15"')}<path d="M0 70a70 70 0 0 1 140 0" fill="none" stroke="#2fae5a" stroke-width="15" pathLength="100" stroke-dasharray="${14} 100" stroke-dashoffset="${-(((Nm - Nm * 0.12) / (Nm * 1.8)) * 100).toFixed(1)}"/>${(() => {
         const an = Math.PI * (1 - Math.min(1, c / (Nm * 1.8)));
         return (
           flL(
             `M70 70L${70 + Math.cos(an) * 58} ${70 - Math.sin(an) * 58}`,
             '#14204a',
             5,
             'stroke-linecap="round"'
           ) + flC(70, 70, 8, '#14204a')
         );
       })()}<text x="70" y="98" text-anchor="middle" font-size="17" font-weight="900" fill="#14204a">${fr(rd(c, 1), 1)} N·m</text></g>`
     : `${flL(`M${lx} 100V92H214V100`, '#c2503f', 2)}<text x="${(lx + 214) / 2}" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#c2503f">${l} mm</text>`
 }`,
        360,
        250
      );
    },
    den = m => {
      boPa(
        `<h2 class="bo-q">Dénude à la longueur marquée sur l’appareil</h2><label class="ge-c">Longueur de cuivre<input type="range" id="gl" min="4" max="20" step="1" value="${l}"></label>${m ? `<div class="bo-fb ko"><p>${boTx(m)}</p></div>` : ''}<button class="btn y bo-go" id="bgo">Couper l’isolant</button>`
      );
      $('#gl').oninput = e => ((l = +e.target.value), vue());
      $('#bgo').onclick = () => {
        if (Math.abs(l - cib) > 1) {
          err++;
          fxSound('ko');
          return den(
            l > cib
              ? '*Trop long* : du cuivre nu dépasse de la borne. On pourrait le toucher, ou faire un court-circuit.'
              : '*Trop court* : la vis serre l’isolant, pas le cuivre. Le contact chauffera.'
          );
        }
        fxSound('snip');
        ph = 1;
        serre();
      };
    },
    serre = m => {
      c = 0;
      vue();
      boPa(
        `<h2 class="bo-q">${ph === 1 ? 'La phase' : 'Le neutre'} : serre au couple marqué, ${fr(Nm, 1)} N·m</h2>${m ? `<div class="bo-fb ${m[0] ? 'ok' : 'ko'}"><p>${boTx(m[1])}</p></div>` : '<p class="bo-cons">Garde le doigt appuyé, relâche dans le vert.</p>'}<button class="btn y bo-go ge-s" id="bgo">Serrer</button>`
      );
      const b = $('#bgo'),
        tourne = t => {
          t0 = t0 || t;
          c = Math.min(Nm * 1.8, ((t - t0) / 1500) * Nm * 1.8);
          vue();
          raf = requestAnimationFrame(tourne);
        },
        stop = () => {
          if (!raf) return;
          cancelAnimationFrame(raf);
          raf = 0;
          t0 = 0;
          const e = c / Nm;
          if (e >= 0.85 && e <= 1.16) {
            fxSound('ok');
            if (ph === 2) return bilan();
            ph++;
            return serre([1, 'Serré juste. *Tire sur le fil* : il ne bouge pas.']);
          }
          err++;
          fxSound('ko');
          serre([
            0,
            e < 0.85
              ? '*Pas assez* : une borne qui bâille chauffe, et finit par brûler.'
              : '*Trop fort* : le cuivre s’écrase, le filetage aussi. Desserre et recommence.'
          ]);
        };
      b.onpointerdown = e => {
        e.preventDefault();
        if (!raf) raf = requestAnimationFrame(tourne);
      };
      b.onpointerup = b.onpointerleave = b.onpointercancel = stop;
      b.oncontextmenu = e => e.preventDefault();
      // au clavier : une pression démarre, la suivante arrête
      b.onkeydown = e => {
        if (e.key !== ' ' && e.key !== 'Enter') return;
        e.preventDefault();
        if (!e.repeat) raf ? stop() : (raf = requestAnimationFrame(tourne));
      };
    },
    bilan = () => {
      const n = Math.max(0.3, 1 - err * 0.16);
      boPa(
        `<div class="bo-fb ok"><b>${err ? 'Serré' : 'Du premier coup'}</b><p>Longueur et couple sont écrits sur l’appareil ou dans sa notice : on les lit, on ne les devine pas. Une borne bien serrée ne chauffe pas.</p></div><button class="btn y bo-go" id="bgo">Continuer</button>`
      );
      $('#bgo').onclick = () => fin({ n, h: Math.floor(err / 2), x: [] });
    };
  vue();
  den();
}

/** Nettoyer la pièce du doigt, puis enclencher : la pièce s'allume. */
function boNettoie(J, fin) {
  boCadre(J, {
    t: 'Rendre propre, et allumer',
    h: 250,
    sc: `<div class="ge-n" id="gev">${chSvg(J, 4)}<canvas id="gec" width="360" height="250" aria-label="Poussière à essuyer"></canvas></div>`
  });
  const cv = $('#gec'),
    x = cv.getContext('2d');
  // la poussière de plâtre
  x.fillStyle = 'rgba(226,219,204,.93)';
  x.fillRect(0, 0, 360, 250);
  for (let i = 0; i < 900; i++) {
    x.fillStyle = `rgba(${pick(['190,180,160', '245,240,230', '170,160,140'])},.35)`;
    x.beginPath();
    x.arc(Math.random() * 360, Math.random() * 250, 1 + Math.random() * 5, 0, 7);
    x.fill();
  }
  const G = new Uint8Array(18 * 12);
  let n = 0,
    fait = 0,
    der = null;
  boPa(
    `<h2 class="bo-q" id="geq">Passe le chiffon du bout du doigt</h2><i class="bo-bar"><u id="geb" style="width:0%"></u></i><button class="btn y bo-go" id="bgo" hidden>Enclencher le disjoncteur</button><button class="vi-no" id="gez">Passer un coup d’aspirateur</button>`
  );
  const pret = () => {
      if (fait) return;
      fait = 1;
      cv.classList.add('part');
      fxSound('ok');
      $('#geb').style.width = '100%';
      $('#geq').textContent = 'Propre. Tu peux mettre en service';
      $('#gez').remove();
      const b = $('#bgo');
      b.hidden = false;
      b.onclick = () => {
        $('#gev').innerHTML = chSvg(J, 5);
        $('#gev').classList.add('on');
        fxSound('win');
        fxConfetti($('#gev'), 40);
        boPa(
          `<div class="bo-fb ok"><b>Tout fonctionne</b><p>${pick(['Le client ne verra ni les gaines, ni les heures. Il verra que c’est propre, et que ça marche.', 'Avant de partir : gravats dans les sacs, chutes de câble au recyclage, sol balayé.', 'C’est la première chose que le client regarde, et la dernière qu’il oublie.'])}</p></div><button class="btn y bo-go" id="bgo">Appeler le client</button>`
        );
        $('#bgo').onclick = () => fin({ n: 1, h: 0, x: [] });
      };
    },
    efface = e => {
      if (fait) return;
      const r = cv.getBoundingClientRect(),
        px = ((e.clientX - r.left) / r.width) * 360,
        py = ((e.clientY - r.top) / r.height) * 250;
      x.globalCompositeOperation = 'destination-out';
      x.lineWidth = 58;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(...(der || [px, py]));
      x.lineTo(px, py + 0.1);
      x.stroke();
      const [ax, ay] = der || [px, py],
        pas = Math.max(1, Math.ceil(Math.hypot(px - ax, py - ay) / 12));
      for (let k = 0; k <= pas; k++) {
        const qx = ax + ((px - ax) * k) / pas,
          qy = ay + ((py - ay) * k) / pas;
        for (let i = 0; i < 18; i++)
          for (let j = 0; j < 12; j++)
            if (!G[j * 18 + i] && Math.hypot(i * 20 + 10 - qx, j * 20.8 + 10 - qy) < 30)
              ((G[j * 18 + i] = 1), n++);
      }
      der = [px, py];
      $('#geb').style.width = `${Math.min(100, (n / 216) * 108)}%`;
      if (n > 200) pret();
    };
  let bas = 0;
  cv.onpointerdown = e => {
    bas = 1;
    der = null;
    if (e.pointerId != null && cv.setPointerCapture)
      try {
        cv.setPointerCapture(e.pointerId);
      } catch {}
    efface(e);
  };
  cv.onpointermove = e => bas && efface(e);
  cv.onpointerup = cv.onpointercancel = () => ((bas = 0), (der = null));
  $('#gez').onclick = pret;
}

// ---------- entre deux demi-journées ----------
const CH_MOT = {
  b: [
    ['sofiane', 'Propre. On dirait que tu fais ça depuis dix ans.'],
    ['sofiane', 'Regarde-moi ces gaines. Parallèles. J’en ai presque les larmes aux yeux.'],
    ['morel', 'Rien à redire. Et pourtant, j’ai cherché.'],
    ['lou', 'Je peux prendre une photo ? C’est pour montrer au prof.']
  ],
  m: [
    ['sofiane', 'Ça avance. Prends le temps de relire avant de refermer.'],
    ['morel', 'Pas mal. Le détail que tu as laissé passer, c’est celui que le client verra.'],
    ['lou', 'On a fait une petite erreur, non ? On la corrige avant qu’elle grandisse ?']
  ],
  k: [
    ['sofiane', 'Mauvaise journée. Ça arrive. Demain, on reprend calmement.'],
    ['morel', 'Tu es allé trop vite. Le mur, lui, il a tout son temps.'],
    ['lou', 'Moi, quand je me trompe, je l’écris. Après, je ne le refais plus. Enfin, presque.']
  ]
};
function chMot(n) {
  const s = boS(),
    qui = s.ch === 0 ? ['sofiane', 'morel'] : s.ch === 1 ? ['morel'] : ['sofiane', 'lou'],
    L = CH_MOT[n >= 0.9 ? 'b' : n >= 0.6 ? 'm' : 'k'].filter(
      m => qui.includes(m[0]) && (m[0] !== 'lou' || s.eq.some(e => e.p === 'Lou'))
    );
  return L.length ? pick(L) : null;
}
/** Le tableau de chantier : la pièce telle qu'elle est, ce qui est fait, ce qui reste. */
function chTableau(c, J, r, oui, non) {
  const e = chEtape(J, c.ip),
    m = chMot(r.n);
  app.innerHTML = `<div class="bo-at ch-t"><header class="bo-h"><div><b>${esc(J.n)}</b><small>${esc(c.cl)}, ${boDate().toLowerCase()}</small></div></header><div class="bo-sc" style="aspect-ratio:360/250">${chSvg(J, e)}</div><div class="bo-pa">${m ? `<div class="ch-m"><i>${hiTete(m[0], r.n >= 0.9 ? 'c' : r.n >= 0.6 ? 'n' : 'i')}</i><p><b>${HI_PERSO[m[0]].n}</b>${boTx(m[1])}</p></div>` : `<h2 class="bo-q">${r.n >= 0.9 ? 'Belle demi-journée.' : r.n >= 0.6 ? 'Le chantier avance.' : 'Demi-journée difficile.'}</h2>`}<ol class="ch-l">${J.ph.map(([k, , t], i) => `<li class="${i < c.ip ? 'ok' : i === c.ip ? 'on' : ''}">${i < c.ip ? ic('okc') : `<i>${i + 1}</i>`}<span>${t}</span></li>`).join('')}</ol>${c.h ? `<p class="bo-pt">Retard accumulé : ${fr(c.h / 2, 1)} h.</p>` : ''}<button class="btn y bo-go" id="bgo">Continuer : ${esc((J.ph[c.ip] || ['', '', 'réception'])[2].toLowerCase())}</button><button class="btn" id="bg2">Rentrer au dépôt</button></div></div>`;
  scrollTo(0, 0);
  if (m && anS().voix) audioDit(anTxt(m[1]));
  $('#bgo').onclick = () => (audioStop(), oui());
  $('#bg2').onclick = () => (audioStop(), non());
}
