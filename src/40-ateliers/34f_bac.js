/**
 * Bac à sable — l'atelier libre
 *
 * Un plan de travail sans limite : on pose le matériel où l'on veut, on câble borne à borne
 * (ou vers un bout libre), on coupe, on dénude, on raccorde dans des Wago, on met sous tension,
 * on actionne, on mesure (V, Ω, pince ampèremétrique), on touche, on provoque des défauts.
 * Tout ce qui s'affiche est calculé par le moteur de simulation (22_cablage.js).
 * Entrée : bacHome(retour).
 */

{
  const add = {
    hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5a1.5 1.5 0 0 1 3 0v8M17 13v-2a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
    scis: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5L20 18M8.5 16.5L20 6"/>',
    strip: '<path d="M2 12h8M16 12h6"/><path d="M10 9h6v6h-6z"/><path d="M13 5v2M13 17v2"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    power: '<path d="M12 3v9"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/>',
    zin: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>',
    zout: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/>',
    fit: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    okc: '<path d="M4 12l5 5L20 6"/>',
    wave: '<path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/>',
    sand: '<path d="M4 20h16M6 20l2-9h8l2 9M9 11V6a3 3 0 0 1 6 0v5"/>'
  };
  for (const k in add) if (!IC[k]) IC[k] = add[k];
}

// réglages proposés dans la fiche d'un appareil : [clé, nom, valeurs, affichage, valeur par défaut]
const BAC_PARAMS = {
  src: [
    ['In', 'Calibre', [10, 16, 20, 25, 32, 40], v => v + ' A', 16],
    [
      'idg',
      'Différentiel',
      ['ID1', 'ID2', 'none'],
      v => (v === 'none' ? 'aucun' : v === 'ID1' ? '30 mA n° 1' : '30 mA n° 2'),
      'ID1'
    ],
    ['ph', 'Phase du réseau', [1, 2, 3], v => 'L' + v, 1]
  ],
  src3: [
    ['In', 'Calibre', [10, 16, 20, 25, 32], v => v + ' A', 16],
    [
      'idg',
      'Différentiel',
      ['ID1', 'ID2', 'none'],
      v => (v === 'none' ? 'aucun' : v === 'ID1' ? '30 mA n° 1' : '30 mA n° 2'),
      'ID1'
    ]
  ],
  dj: [['In', 'Calibre', [2, 10, 16, 20, 32], v => v + ' A', 16]],
  qf3: [['In', 'Fusibles aM', [2, 4, 6, 10], v => v + ' A', 6]],
  minu: [['T', 'Durée', [10, 30, 60, 180], v => v + ' s', 20]],
  det: [['T', 'Temporisation', [10, 30, 60, 180], v => v + ' s', 20]],
  rt3: [['Ir', 'Réglage', [1.6, 2.5, 3.4, 4, 6], v => fr(v, 1) + ' A', 3.4]],
  m3b: [['un', 'Tension des enroulements', [230, 400], v => v + ' V', 230]],
  ve: [['P', 'Puissance', [3.7, 7.4], v => fr(v, 1) + ' kW', 7.4]],
  ond: [['P', 'Puissance', [1500, 3000, 6000], v => fr(v / 1000, 1) + ' kW', 3000]],
  bar6: [['kind', 'Usage', ['pe', 'rep'], v => (v === 'pe' ? 'terre' : 'répartition'), 'rep']],
  voy: [
    [
      'col',
      'Couleur',
      ['#ffd400', '#43a047', '#e53935'],
      v => ({ '#ffd400': 'jaune', '#43a047': 'vert', '#e53935': 'rouge' })[v],
      '#ffd400'
    ]
  ]
};
const BAC_TAGN = {
  lamp: 'Filament',
  app: 'Appareil branché',
  leak: 'Fuite vers la terre',
  coil: 'Bobine',
  wind: 'Enroulement',
  pole: 'Pôle',
  djp: 'Pôle',
  fuse: 'Fusible',
  rtp: 'Pôle',
  ce: 'Résistance',
  voy: 'Voyant',
  ve: 'Charge du véhicule',
  in: 'Électronique'
};
const BAC_TOOLS = [
  ['main', 'hand', 'Main'],
  ['wire', 'cable', 'Câbler'],
  ['cut', 'scis', 'Couper'],
  ['strip', 'strip', 'Dénuder'],
  ['meter', 'meter', 'Mesurer'],
  ['touch', 'bolt', 'Toucher'],
  ['add', 'plus', 'Ajouter']
];

function bacHome(back = home) {
  S.bac = S.bac || { cur: null, saves: [] };
  const first = !(S.bac.cur && S.bac.cur.devs);
  bacOpen(first ? bacFromExp(BAC_EXP[0]) : S.bac.cur, back, first);
}

function bacOpen(B0, back, intro) {
  let B = JSON.parse(JSON.stringify(B0)),
    sim = null,
    tool = 'main',
    mm = 'V',
    probes = [],
    col = 'L',
    sec = 1.5,
    selT = null,
    view = null,
    pressed = null,
    zap = null,
    lastSvg = '',
    warnT = 0,
    prevSnap = {},
    ccRef,
    ddRef,
    tripKey = '',
    preview = null,
    meterTxt = '',
    dragging = false,
    persistT = null,
    actx = null;
  const st0 = S.bac;
  let vueT = st0.vueT !== false,
    vueI = st0.vueI !== false,
    snd = st0.snd !== false,
    goalOpen = true;
  const undo = [],
    J = [];

  app.innerHTML = `<div class="bac" id="bac">
 <div class="bac-top"><button class="bac-ib" id="bq" aria-label="Quitter">${ic('x')}</button><div class="bac-tt"><b>Bac à sable</b><small id="bsub"></small></div><button class="bac-ib" id="bun" aria-label="Annuler">${ic('undo')}</button><button class="bac-ib" id="ban" aria-label="Analyser le montage">${ic('okc')}</button><button class="bac-ib" id="bmn" aria-label="Menu">${ic('menu')}</button></div>
 <div class="bac-goal" id="bgoal" hidden></div>
 <div class="bac-stage" id="bst">
  <svg id="bsv" class="bac-svg" role="application" aria-label="Plan de travail"></svg>
  <div class="bac-meter" id="bmeter" hidden></div>
  <div class="bac-float">
   <button id="bpow" class="bac-pow" aria-label="Interrupteur général">${ic('power')}<span>Général</span></button>
   <button id="bvt" class="bac-fb" aria-label="Vue des tensions">${ic('eye')}<span>Tensions</span></button>
   <button id="bvi" class="bac-fb" aria-label="Vue des courants">${ic('wave')}<span>Courants</span></button>
   <button id="bzi" class="bac-fb sm" aria-label="Zoom avant">${ic('zin')}</button>
   <button id="bzo" class="bac-fb sm" aria-label="Zoom arrière">${ic('zout')}</button>
   <button id="bfit" class="bac-fb sm" aria-label="Tout voir">${ic('fit')}</button>
  </div>
 </div>
 <div class="bac-sub" id="bsb"></div>
 <button class="bac-jr" id="bjr" aria-label="Journal : ce qui se passe"></button>
 <div class="bac-tools" id="btl">${BAC_TOOLS.map(([k, i, n]) => `<button data-tool="${k}">${ic(i)}<span>${n}</span></button>`).join('')}</div>
 <div class="bac-sheet" id="bsh" hidden><div class="bac-sh-in" id="bshi"></div></div>
</div>`;
  const svg = $('#bsv'),
    stage = $('#bst');

  // ---------- journal ----------
  const jpush = (m, k = 'info') => {
    J.push({ m, k, t: Date.now() });
    if (J.length > 300) J.shift();
    renderJ();
  };
  const renderJ = () => {
    const last = J.slice(-2).reverse();
    $('#bjr').innerHTML = last.length
      ? last.map((e, i) => `<span class="bjl ${e.k}${i ? ' old' : ''}">${esc(e.m)}</span>`).join('')
      : '<span class="bjl info">Ce qui se passe s’affichera ici. Touche pour tout relire.</span>';
  };
  const pullLog = () => {
    if (!sim) return;
    for (let i = sim.li; i < sim.log.length; i++) jpush(sim.log[i].m, sim.log[i].k === 'ko' ? 'ko' : 'info');
    sim.li = sim.log.length;
  };

  // ---------- son (clac de disjoncteur, claquement de court-circuit) ----------
  const sound = k => {
    if (!snd) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const len = k === 'zap' ? 0.4 : 0.05,
        buf = actx.createBuffer(1, Math.floor(actx.sampleRate * len), actx.sampleRate),
        ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++)
        ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, k === 'zap' ? 2 : 5);
      const s = actx.createBufferSource(),
        g = actx.createGain();
      s.buffer = buf;
      g.gain.value = k === 'zap' ? 0.6 : 0.3;
      s.connect(g).connect(actx.destination);
      s.start();
    } catch (e) {}
  };
  const shake = cls => {
    stage.classList.remove(cls);
    void stage.offsetWidth;
    stage.classList.add(cls);
    setTimeout(() => stage.classList.remove(cls), 700);
  };

  // ---------- simulation ----------
  const rebuild = (fresh = false) => {
    sim = bacSim(B, fresh ? null : sim);
    ccRef = sim.S.cc;
    ddRef = sim.S.dd;
  };
  const events = () => {
    const S2 = sim.S;
    if (S2.cc && S2.cc !== ccRef) {
      ccRef = S2.cc;
      const I = B.wires.map((w, i) => (S2.cc['wireR:' + i] ? cabs(S2.cc['wireR:' + i]) : 0)),
        mx = Math.max(0, ...I);
      zap = {
        until: Date.now() + 1600,
        ws: I.map((x, i) => (x > 20 && x >= mx * 0.3 ? i : -1)).filter(i => i >= 0)
      };
      sound('zap');
      shake('bshake');
      setTimeout(() => draw(), 1650);
    }
    if (S2.dd && S2.dd !== ddRef) {
      ddRef = S2.dd;
      sound('clac');
      shake('bflash');
    }
    const tk = JSON.stringify([S2.trip, S2.idTrip, S2.rtTrip, S2.fuse]);
    if (tk !== tripKey) {
      if (tripKey && tk.length > tripKey.length) sound('clac');
      tripKey = tk;
    }
  };
  const after = () => {
    pullLog();
    const s = bacSnap(sim, B);
    for (const m of bacSnapDiff(sim, B, prevSnap, s)) jpush(m, 'ok');
    prevSnap = s;
    events();
    draw();
  };
  const persist = () => {
    clearTimeout(persistT);
    persistT = setTimeout(() => {
      S.bac.cur = B;
      save();
    }, 300);
  };
  const mutate = (fn, wiring = true) => {
    undo.push(JSON.stringify(B));
    if (undo.length > 40) undo.shift();
    fn();
    if (wiring && bacAnyOn(sim) && Date.now() - warnT > 20000) {
      warnT = Date.now();
      jpush(
        'Câblage modifié sous tension ! En vrai, on consigne avant d’intervenir : séparer, condamner, identifier, vérifier l’absence de tension (VAT).',
        'warn'
      );
    }
    rebuild();
    persist();
    after();
  };

  // ---------- vue (déplacement, zoom) ----------
  const rect = () => svg.getBoundingClientRect();
  const setVB = () => {
    const r = rect();
    svg.setAttribute(
      'viewBox',
      `${view.x} ${view.y} ${Math.max(1, r.width) / view.z} ${Math.max(1, r.height) / view.z}`
    );
  };
  const toWorld = (cx, cy) => {
    const r = rect();
    return { x: view.x + (cx - r.left) / view.z, y: view.y + (cy - r.top) / view.z };
  };
  const fit = () => {
    const r = rect();
    let x0 = Infinity,
      y0 = Infinity,
      x1 = -Infinity,
      y1 = -Infinity;
    const inc = (x, y) => {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    };
    for (const d of B.devs) {
      const g = bacG(d);
      inc(d.x - 10, d.y - 40);
      inc(d.x + g.w + 10, d.y + g.h + 50);
    }
    for (const w of B.wires) for (const e of ['a', 'b']) if (!w[e].d) inc(w[e].x, w[e].y);
    if (!isFinite(x0)) {
      x0 = 0;
      y0 = 0;
      x1 = 400;
      y1 = 400;
    }
    const W = Math.max(120, r.width - 58); // marge à droite pour les boutons flottants
    const z = Math.max(0.3, Math.min(1.5, W / (x1 - x0 + 20), r.height / (y1 - y0 + 20)));
    view = { z, x: (x0 + x1) / 2 - W / z / 2, y: (y0 + y1) / 2 - r.height / z / 2 };
    setVB();
  };
  const zoomAt = (f, cx, cy) => {
    const r = rect(),
      sx = cx == null ? r.left + r.width / 2 : cx,
      sy = cy == null ? r.top + r.height / 2 : cy,
      w = toWorld(sx, sy);
    view.z = Math.max(0.25, Math.min(3, view.z * f));
    view.x = w.x - (sx - r.left) / view.z;
    view.y = w.y - (sy - r.top) / view.z;
    setVB();
  };

  // ---------- géométrie des fils ----------
  const R1 = x => Math.round(x * 10) / 10;
  const wGeo = (w, i) => {
    const A = bacEndPos(B, w, 'a'),
      Z = bacEndPos(B, w, 'b'),
      dist = Math.hypot(A.x - Z.x, A.y - Z.y),
      off = Math.min(90, Math.max(26, dist * 0.35)) + (i % 4) * 6;
    const c1 = A.s
        ? { x: A.x, y: A.y + A.s * off }
        : { x: A.x + (Z.x - A.x) * 0.3, y: A.y + (Z.y - A.y) * 0.3 },
      c2 = Z.s ? { x: Z.x, y: Z.y + Z.s * off } : { x: Z.x + (A.x - Z.x) * 0.3, y: Z.y + (A.y - Z.y) * 0.3 };
    return {
      A,
      Z,
      c1,
      c2,
      d: `M${R1(A.x)} ${R1(A.y)}C${R1(c1.x)} ${R1(c1.y)} ${R1(c2.x)} ${R1(c2.y)} ${R1(Z.x)} ${R1(Z.y)}`
    };
  };
  const bz = (G, t) => {
    const u = 1 - t,
      k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return {
      x: k[0] * G.A.x + k[1] * G.c1.x + k[2] * G.c2.x + k[3] * G.Z.x,
      y: k[0] * G.A.y + k[1] * G.c1.y + k[2] * G.c2.y + k[3] * G.Z.y
    };
  };
  const nearT = (G, p) => {
    let bt = 0.5,
      bd = Infinity;
    for (let k = 0; k <= 80; k++) {
      const q = bz(G, k / 80),
        dd = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (dd < bd) {
        bd = dd;
        bt = k / 80;
      }
    }
    return bt;
  };
  const allTerms = () =>
    B.devs.flatMap(d =>
      Object.entries(bacG(d).term).map(([k, t]) => ({
        d: d.id,
        k,
        x: d.x + t.x,
        y: d.y + t.y,
        node: d.id + '.' + k
      }))
    );
  const termAt = p => {
    let best = null,
      bd = 22 * 22;
    for (const t of allTerms()) {
      const dd = (t.x - p.x) ** 2 + (t.y - p.y) ** 2;
      if (dd < bd) {
        bd = dd;
        best = t;
      }
    }
    return best;
  };
  const devOf = id => B.devs.find(d => d.id === id);
  const termLab = (d, k) => `la borne ${k} de ${devOf(d) ? devOf(d).lab : d}`;
  const endLab = (w, e) => (w[e].d ? termLab(w[e].d, w[e].k) : 'un bout libre');
  const fil = c => FILS.find(f => f.k === c) || FILS[0];

  // ---------- dessin ----------
  const draw = () => {
    if (!view) fit();
    const P = [BAC_DEFS, '<rect x="-20000" y="-20000" width="40000" height="40000" fill="url(#bgrid)"/>'];
    const pot = n => bacPot(sim, n);
    for (const d of B.devs) P.push(bacDevSvg(d, bacG(d), sim));
    // zones de toucher des fils sous le dessin, bouts libres et bornes au-dessus
    const HIT = [],
      FE = [];
    const now = Date.now(),
      zw = zap && zap.until > now ? new Set(zap.ws) : null;
    B.wires.forEach((w, i) => {
      const G = wGeo(w, i),
        I = bacWireI(sim, B, i),
        f = fil(w.c),
        sw = R1(3 + w.s * 0.55),
        live = vueT && Math.max(pot(bacNode(w, 'a')), pot(bacNode(w, 'b'))) > 50;
      if (live) P.push(`<path d="${G.d}" class="bhalo" stroke-width="${sw + 9}"/>`);
      const imax = BAC_INMAX[w.s];
      if (I > imax)
        P.push(
          `<path d="${G.d}" class="bhot" stroke-width="${sw + 12}" opacity="${R1(Math.min(0.85, 0.3 + ((I / imax) ** 2 - 1)))}"/>`
        );
      P.push(
        `<path d="${G.d}" class="bwo" stroke-width="${sw + 2}"/><path d="${G.d}" class="bw" stroke="${f.c}" stroke-width="${sw}"/>`
      );
      if (vueI && I > 0.004) {
        const dur = Math.max(0.2, Math.min(2.2, 1.3 / (0.4 + Math.log10(1 + I * 4)))).toFixed(1);
        P.push(`<path d="${G.d}" class="bflow" style="animation-duration:${dur}s"/>`);
      }
      if (zw && zw.has(i)) P.push(`<path d="${G.d}" class="bzapw" stroke-width="${sw + 8}"/>`);
      // bouts
      for (const e of ['a', 'b']) {
        const E = e === 'a' ? G.A : G.Z,
          q = bz(G, e === 'a' ? 0.07 : 0.93),
          L = Math.hypot(q.x - E.x, q.y - E.y) || 1,
          ux = (q.x - E.x) / L,
          uy = (q.y - E.y) / L,
          stt = w[e === 'a' ? 'ea' : 'eb'];
        if (w[e].d) {
          if (stt === 'trop')
            P.push(`<path d="M${R1(E.x)} ${R1(E.y)}l${R1(ux * 14)} ${R1(uy * 14)}" class="bcu"/>`);
          if (BAC_NOCONTACT.includes(stt))
            P.push(`<circle cx="${R1(E.x + ux * 9)}" cy="${R1(E.y + uy * 9)}" r="6" class="bnoc"/>`);
          if (stt === 'lache') {
            const pw = BAC_RCONTACT * I * I;
            P.push(`<circle cx="${R1(E.x + ux * 9)}" cy="${R1(E.y + uy * 9)}" r="7" class="bloose"/>`);
            if (pw > 0.5)
              P.push(
                `<circle cx="${R1(E.x)}" cy="${R1(E.y)}" r="${R1(12 + Math.min(26, pw / 3))}" fill="url(#hglow)"/><text x="${R1(E.x + 14)}" y="${R1(E.y - 10)}" class="bwt hot">${Math.round(pw)} W</text>`
              );
          }
        } else {
          const bare = stt !== 'non';
          FE.push(
            `${bare ? `<path d="M${R1(E.x)} ${R1(E.y)}l${R1(-ux * (stt === 'coupe' ? 3 : 12))} ${R1(-uy * (stt === 'coupe' ? 3 : 12))}" class="bcu"/>` : ''}<g class="bfe${vueT && bare && pot(bacNode(w, e)) > 50 ? ' live' : ''}" data-fe="${i}:${e}"><circle cx="${R1(E.x)}" cy="${R1(E.y)}" r="17" fill="transparent"/><circle cx="${R1(E.x)}" cy="${R1(E.y)}" r="8" class="bfeh" style="fill:${bare ? BAC_COL.cu : f.c.startsWith('url') ? '#2e9d57' : f.c}"/></g>`
          );
        }
      }
      if (vueI && I > 0.009) {
        const m = bz(G, 0.5);
        P.push(
          `<text x="${R1(m.x + 6)}" y="${R1(m.y - 6)}" class="bwt${I > imax ? ' hot' : ''}">${fr(I, I < 10 ? 2 : 1)} A</text>`
        );
      }
      HIT.push(`<path d="${G.d}" class="bwhit" data-w="${i}"/>`);
    });
    P.splice(2 + B.devs.length, 0, ...HIT);
    P.push(...FE);
    if (zw)
      for (const i of zap.ws) {
        const m = bz(wGeo(B.wires[i], i), 0.5);
        P.push(
          `<g transform="translate(${R1(m.x)},${R1(m.y)})" class="bspark"><path d="M0-22l5 13 14-5-9 11 13 7-15 1 3 15-11-11-11 11 3-15-15-1 13-7-9-11 14 5z"/></g>`
        );
      }
    for (const t of allTerms()) {
      const v = pot(t.node),
        g = bacG(devOf(t.d)).term[t.k],
        pr = probes.findIndex(p => p.n === t.node);
      P.push(
        `<g class="bterm-g${vueT && v > 50 ? ' live' : ''}${selT && selT.node === t.node ? ' sel' : ''}${pr >= 0 ? ' pr' + pr : ''}" data-t="${t.node}"><circle cx="${t.x}" cy="${t.y}" r="16" fill="transparent"/><circle cx="${t.x}" cy="${t.y}" r="7" class="bterm"/><text x="${t.x}" y="${t.y + (g.s === 'b' ? 21 : -11)}" text-anchor="middle" class="btl">${esc(t.k)}</text></g>`
      );
    }
    for (const [k, p] of probes.entries())
      if (p.x != null) P.push(`<circle cx="${R1(p.x)}" cy="${R1(p.y)}" r="11" class="bprobe pr${k}"/>`);
    if (preview)
      P.push(
        `<path d="M${R1(preview.a.x)} ${R1(preview.a.y)}L${R1(preview.b.x)} ${R1(preview.b.y)}" class="bprev" stroke="${fil(col).c}"/>`
      );
    const html = P.join('');
    if (html !== lastSvg) {
      svg.innerHTML = html;
      lastSvg = html;
    }
    setVB();
    $('#bpow').classList.toggle('on', bacAnyOn(sim));
    $('#bvt').classList.toggle('on', vueT);
    $('#bvi').classList.toggle('on', vueI);
  };

  // ---------- en-tête, objectif, barre d'outil ----------
  const renderGoal = () => {
    const e = B.exp && BAC_EXP.find(x => x.id === B.exp),
      C = B.cir && CIRCUITS[B.cir];
    $('#bsub').textContent = e ? 'Expérience : ' + e.t : C ? 'Montage du CAP : ' + C.t : 'Plan libre';
    const g = $('#bgoal');
    if (!e && !C) return (g.hidden = true);
    g.hidden = false;
    g.innerHTML = `<button class="bac-gh" id="bgt"><b>${esc(e ? e.t : C.t)}</b><small>${esc(e ? e.d : C.but)}</small><span>${goalOpen ? '▴' : '▾'}</span></button>${
      goalOpen
        ? e
          ? `<ol>${e.obs.map(o => `<li>${esc(o)}</li>`).join('')}</ol>`
          : `<div class="bac-gb"><button class="btn" id="bchk">Vérifier avec les essais de l'atelier</button></div>`
        : ''
    }`;
    $('#bgt').onclick = () => {
      goalOpen = !goalOpen;
      renderGoal();
      fit();
    };
    const ck = $('#bchk');
    if (ck) ck.onclick = runCheck;
  };
  const runCheck = () => {
    const C = CIRCUITS[B.cir],
      circ = Object.assign({}, C, { dev: B.devs.map(d => ({ id: d.id, ty: d.ty, lab: d.lab, p: d.p })) }),
      wires = B.wires
        .filter(w => !bacWireOpen(w))
        .map(w => ({ a: bacNode(w, 'a'), b: bacNode(w, 'b'), c: w.c }));
    let errs;
    try {
      errs = checkWiring(circ, wires);
    } catch (e) {
      errs = ['Le montage ne correspond plus aux appareils de cet exercice.'];
    }
    sheet(
      `<h3>Essais de l'atelier : ${esc(C.t)}</h3>${
        errs.length
          ? `<ul class="bac-res">${errs.map(m => `<li class="ko">${esc(m)}</li>`).join('')}</ul>`
          : '<ul class="bac-res"><li class="ok">Tous les essais passent : montage conforme et fonctionnel.</li></ul>'
      }`
    );
  };
  const renderSub = () => {
    $$('#btl [data-tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === tool));
    const sb = $('#bsb');
    if (tool === 'wire') {
      sb.innerHTML = `<div class="bac-cols">${FILS.map(f => `<button data-col="${f.k}" aria-pressed="${col === f.k}" aria-label="${esc(f.n)}"><i style="background:${f.c.startsWith('url') ? 'repeating-linear-gradient(45deg,#2e9d57 0 5px,#ffd400 5px 10px)' : f.c}"></i></button>`).join('')}<span class="bac-sep"></span>${BAC_SECTIONS.map(s => `<button data-sec="${s}" aria-pressed="${sec === s}">${fr(s, 1)}</button>`).join('')}</div><small>${selT ? `Départ : ${esc(termLabN(selT))}. Touche l'arrivée (ou le vide pour un bout libre).` : `${esc(fil(col).n)}, ${fr(sec, 1)} mm² · touche deux bornes, ou glisse d'une borne à l'autre.`}</small>`;
      $$('[data-col]', sb).forEach(b => (b.onclick = () => ((col = b.dataset.col), renderSub(), draw())));
      $$('[data-sec]', sb).forEach(b => (b.onclick = () => ((sec = +b.dataset.sec), renderSub())));
    } else if (tool === 'meter') {
      sb.innerHTML = `<div class="bac-seg">${[
        ['V', 'Voltmètre'],
        ['R', 'Ohmmètre'],
        ['A', 'Pince A']
      ]
        .map(([k, n]) => `<button data-mm="${k}" aria-pressed="${mm === k}">${n}</button>`)
        .join(
          ''
        )}</div><small>${mm === 'A' ? 'Touche un fil : la pince mesure le courant qui le traverse.' : mm === 'R' ? 'Hors tension : touche deux points pour mesurer la résistance.' : 'Touche deux points (bornes ou bouts nus) : tension entre les deux.'}</small>`;
      $$('[data-mm]', sb).forEach(
        b =>
          (b.onclick = () => {
            mm = b.dataset.mm;
            probes = [];
            renderSub();
            draw();
          })
      );
    } else
      sb.innerHTML = `<small>${
        {
          main: 'Touche un appareil pour l’actionner, fais-le glisser pour le déplacer. La roue dentée ouvre sa fiche, un fil touché aussi.',
          cut: 'Touche un fil pour le couper à cet endroit. Les deux bouts restent en place.',
          strip: 'Touche un fil près d’un de ses bouts pour choisir comment il est dénudé et serré.',
          touch:
            'Touche une borne, un bout de fil ou un appareil : on calcule le courant qui te traverse (main-pieds, environ 1 000 Ω).'
        }[tool] || ''
      }</small>`;
  };
  const termLabN = s => (s.fe ? 'un bout libre' : termLab(s.d, s.k));
  const showMeter = (html, k = '') => {
    const m = $('#bmeter');
    m.hidden = !html;
    m.className = 'bac-meter ' + k;
    m.innerHTML = html;
    meterTxt = html;
  };

  // ---------- fiches (feuille du bas) ----------
  const sheet = (html, bind) => {
    const sh = $('#bsh');
    $('#bshi').innerHTML = `<button class="bac-shx" id="bshx" aria-label="Fermer">${ic('x')}</button>${html}`;
    sh.hidden = false;
    $('#bshx').onclick = closeSheet;
    sh.onclick = e => {
      if (e.target === sh) closeSheet();
    };
    if (bind) bind($('#bshi'));
  };
  const closeSheet = () => {
    $('#bsh').hidden = true;
  };
  const chips = (key, vals, cur, f) =>
    `<div class="chips">${vals.map(v => `<button data-${key}='${JSON.stringify(v)}' aria-pressed="${v === cur}">${esc(f(v))}</button>`).join('')}</div>`;
  const fmtA = I => (I < 0.01 ? Math.round(I * 1000) + ' mA' : fr(I, I < 10 ? 2 : 1) + ' A');

  const devSheet = id => {
    const d = devOf(id);
    if (!d) return;
    const it = bacItem(d),
      g = bacG(d),
      prm = BAC_PARAMS[d.ty] || [],
      on = bacAnyOn(sim);
    const pots = Object.keys(g.term)
        .map(k => `<span><b>${esc(k)}</b> ${Math.round(bacPot(sim, d.id + '.' + k))} V</span>`)
        .join(''),
      curs = Object.entries(sim.R.cur)
        .filter(([k, c]) => k.split(':')[1] === id && cabs(c) > 0.0005)
        .map(
          ([k, c]) =>
            `<span>${esc(BAC_TAGN[k.split(':')[0]] || k.split(':')[0])}${k.split(':')[2] ? ' ' + esc(k.split(':')[2]) : ''} : <b>${fmtA(cabs(c))}</b></span>`
        )
        .join(''),
      why = bacWhy(sim, B, d);
    sheet(
      `<div class="bac-dh">${bacThumb({ ty: d.ty, p: d.p })}<div><input id="bnm" value="${esc(d.lab)}" aria-label="Nom" maxlength="40"><small>${esc(it.n)}</small></div></div>
<p class="bac-desc">${esc(it.d)}</p>
${prm.map(([k, n, vals, f, def]) => `<div class="bac-row"><span>${esc(n)}</span>${chips('p-' + k, vals, d.p[k] != null ? d.p[k] : def, f)}</div>`).join('')}
${d.ty === 'prise' ? `<div class="bac-row"><span>Appareil branché</span><button class="btn small" id="bplug">${esc(APPS[sim.S.plug[id] || 'rien'].n)}</button></div>` : ''}
${d.ty === 'lamp' && sim.S.burnt[id] ? '<button class="btn small" id="bfix">Changer l’ampoule</button>' : ''}
<div class="bac-live"><h4>Mesures ${on ? 'en direct' : '(hors tension)'}</h4><div class="bac-pots"><small>Potentiel de chaque borne par rapport à la terre</small>${pots}</div>${curs ? `<div class="bac-pots"><small>Courants calculés</small>${curs}</div>` : ''}${why ? `<p class="bac-why">${esc(why)}</p>` : ''}</div>
<div class="bac-acts"><button class="btn small" id="bdup">${ic('copy')} Dupliquer</button><button class="btn small ko" id="bdel">${ic('trash')} Supprimer</button></div>`,
      r => {
        $('#bnm', r).onchange = e => {
          const v = e.target.value.trim();
          if (v) mutate(() => (d.lab = v), false);
        };
        for (const [k] of prm)
          $$(`[data-p-${k.toLowerCase()}]`, r).forEach(
            b =>
              (b.onclick = () => {
                const v = JSON.parse(b.getAttribute('data-p-' + k.toLowerCase()));
                mutate(() => {
                  d.p[k] = v;
                  if (k === 'In' && /\d+ A/.test(d.lab)) d.lab = d.lab.replace(/\d+ A/, v + ' A');
                }, false);
                devSheet(id);
              })
          );
        const pl = $('#bplug', r);
        if (pl) pl.onclick = () => appSheet(id);
        const fx = $('#bfix', r);
        if (fx)
          fx.onclick = () => {
            sim.lampFix(id);
            after();
            devSheet(id);
          };
        $('#bdup', r).onclick = () => {
          closeSheet();
          mutate(() => {
            const nd = JSON.parse(JSON.stringify(d));
            nd.id = 'D' + B.n++;
            nd.x += 30;
            nd.y += 30;
            nd.lab = d.lab + ' bis';
            B.devs.push(nd);
          });
        };
        $('#bdel', r).onclick = () => {
          closeSheet();
          mutate(() => {
            // les fils qui y étaient raccordés restent, avec un bout libre à l'emplacement de la borne
            for (const w of B.wires)
              for (const e of ['a', 'b'])
                if (w[e].d === id) {
                  const p = bacEndPos(B, w, e);
                  w[e] = { x: p.x, y: p.y + (p.s || 0) * 10 };
                }
            B.devs = B.devs.filter(x => x.id !== id);
          });
        };
      }
    );
  };
  const appSheet = id => {
    const cur = sim.S.plug[id] || 'rien';
    sheet(
      `<h3>Brancher sur ${esc(devOf(id).lab)}</h3><div class="bac-apps">${BAC_APPS.map(
        k =>
          `<button data-app="${k}" aria-pressed="${k === cur}"><svg viewBox="-17 -17 34 34" aria-hidden="true">${bacAppIcon(k, false, 0)}</svg><span>${esc(APPS[k].n)}</span></button>`
      ).join('')}</div>`,
      r =>
        $$('[data-app]', r).forEach(
          b =>
            (b.onclick = () => {
              const k = b.dataset.app;
              devOf(id).p.app = k;
              closeSheet();
              sim.plug(id, k);
              jpush(
                k === 'rien'
                  ? `${devOf(id).lab} : appareil débranché.`
                  : `On branche sur ${devOf(id).lab} : ${APPS[k].n}.`
              );
              persist();
              after();
            })
        )
    );
  };
  const wireSheet = (i, focusEnd) => {
    const w = B.wires[i];
    if (!w) return;
    const I = bacWireI(sim, B, i),
      R = bacWireR(w),
      open = bacWireOpen(w);
    const endRow = e =>
      `<div class="bac-row${focusEnd === e ? ' foc' : ''}"><span>Bout vers ${esc(endLab(w, e))}</span>${chips('end-' + e, w[e].d ? ['ok', 'non', 'trop', 'lache'] : ['ok', 'non', 'coupe'], w['e' + e], v => BAC_ENDS[v].n)}<small>${esc(BAC_ENDS[w['e' + e]].s)}</small></div>`;
    sheet(
      `<h3>Fil ${esc(bacFilN(w.c))} · ${fr(w.s, 1)} mm² · ${fr(w.len, 1)} m</h3>
<div class="bac-row"><span>Couleur</span>${chips(
        'c',
        FILS.map(f => f.k),
        w.c,
        v => fil(v).n
      )}</div>
<div class="bac-row"><span>Section</span>${chips('s', BAC_SECTIONS, w.s, v => fr(v, 1) + ' mm²')}</div>
<div class="bac-row"><span>Longueur</span>${chips(
        'l',
        [...new Set([...BAC_LENGTHS, w.len])].sort((a, b) => a - b),
        w.len,
        v => fr(v, 1) + ' m'
      )}</div>
${endRow('a')}${endRow('b')}
<div class="bac-live"><h4>Calculs</h4><div class="bac-pots">
<span>Résistance R = ρ × L / S = 0,0225 × ${fr(w.len, 1)} / ${fr(w.s, 1)}${R > (BAC_RHO * w.len) / w.s + 0.01 ? ' + contact' : ''} = <b>${fr(R, 3)} Ω</b></span>
<span>Courant : <b>${open ? 'aucun (pas de contact)' : fmtA(I)}</b></span>
<span>Chute de tension dans ce fil : <b>${fr(R * I, 2)} V</b></span>
<span>Puissance perdue en chaleur R × I² : <b>${fr(R * I * I, 1)} W</b></span>
<span>Calibre maxi pour ${fr(w.s, 1)} mm² : <b>${BAC_INMAX[w.s]} A</b>${I > BAC_INMAX[w.s] ? ' · <b class="kot">DÉPASSÉ : le fil chauffe</b>' : ''}</span></div></div>
<div class="bac-acts"><button class="btn small" id="bwc">${ic('scis')} Couper au milieu</button>${['a', 'b']
        .filter(e => w[e].d)
        .map(e => `<button class="btn small" data-un="${e}">Débrancher le bout vers ${esc(w[e].k)}</button>`)
        .join('')}<button class="btn small ko" id="bwd">${ic('trash')} Supprimer</button></div>`,
      r => {
        const set = (k, f) =>
          $$(`[data-${k}]`, r).forEach(
            b =>
              (b.onclick = () => {
                const v = JSON.parse(b.getAttribute('data-' + k));
                mutate(() => f(v), k !== 'c');
                wireSheet(i, focusEnd);
              })
          );
        set('c', v => (w.c = v));
        set('s', v => (w.s = v));
        set('l', v => (w.len = v));
        set('end-a', v => (w.ea = v));
        set('end-b', v => (w.eb = v));
        $('#bwc', r).onclick = () => {
          closeSheet();
          cutWire(i, bz(wGeo(w, i), 0.5));
        };
        $$('[data-un]', r).forEach(
          b =>
            (b.onclick = () => {
              const e = b.dataset.un;
              closeSheet();
              mutate(() => {
                const p = bacEndPos(B, w, e);
                w[e] = { x: p.x, y: p.y + (p.s || 0) * 24 };
              });
            })
        );
        $('#bwd', r).onclick = () => {
          closeSheet();
          mutate(() => B.wires.splice(i, 1));
        };
      }
    );
  };
  const palette = () => {
    sheet(
      `<h3>Ajouter du matériel</h3>${BAC_CAT.map(
        (g, gi) =>
          `<h4 class="bac-cat">${esc(g.g)}</h4><div class="bac-pal">${g.items.map((it, k) => `<button data-it="${gi}:${k}">${bacThumb(it)}<span>${esc(it.n)}</span></button>`).join('')}</div>`
      ).join('')}`,
      r =>
        $$('[data-it]', r).forEach(
          b =>
            (b.onclick = () => {
              const [gi, k] = b.dataset.it.split(':').map(Number);
              closeSheet();
              addDev(BAC_CAT[gi].items[k]);
            })
        )
    );
  };
  // première place libre autour du centre de l'écran (en spirale), sans chevaucher un appareil
  const freeSpot = g => {
    const r = rect(),
      cx = Math.round((view.x + r.width / view.z / 2 - g.w / 2) / 12) * 12,
      cy = Math.round((view.y + r.height / view.z / 2 - g.h / 2) / 12) * 12,
      clash = (x, y) =>
        B.devs.some(d => {
          const h = bacG(d);
          return x < d.x + h.w + 24 && x + g.w + 24 > d.x && y < d.y + h.h + 64 && y + g.h + 64 > d.y;
        });
    for (let ring = 0; ring < 40; ring++)
      for (let k = 0; k < Math.max(1, ring * 8); k++) {
        const a = (k / Math.max(1, ring * 8)) * Math.PI * 2,
          x = Math.round(cx + Math.cos(a) * ring * 60),
          y = Math.round(cy + Math.sin(a) * ring * 60);
        if (!clash(x, y)) return { x, y };
      }
    return { x: cx, y: cy };
  };
  const addDev = it => {
    const g = bacG({ ty: it.ty }),
      p = JSON.parse(JSON.stringify(it.p || {})),
      pos = freeSpot(g);
    const same = B.devs.filter(d => d.ty === it.ty).length,
      lab =
        it.ty === 'src' || it.ty === 'dj'
          ? `${it.lab} ${p.In || 16} A${same ? ' n° ' + (same + 1) : ''}`
          : `${it.lab} ${same + 1}`;
    mutate(() => B.devs.push({ id: 'D' + B.n++, ty: it.ty, lab, p, x: pos.x, y: pos.y }));
    jpush(`${lab} posé sur le plan. Fais-le glisser où tu veux.`);
  };
  const menu = () => {
    const saves = S.bac.saves || [];
    sheet(
      `<h3>Bac à sable</h3>
<h4 class="bac-cat">${ic('flask')} Expériences guidées</h4><div class="bac-list">${BAC_EXP.map(e => `<button data-exp="${e.id}"><b>${esc(e.t)}</b><small>${esc(e.d)}</small></button>`).join('')}</div>
<h4 class="bac-cat">${ic('plug')} Montages du CAP</h4><p class="bac-desc">Les ${Object.keys(CIRCUITS).length} montages de l'atelier de câblage : déjà câblés pour les tester et les casser, ou à câbler toi-même.</p><div class="bac-list">${Object.entries(
        CIRCUITS
      )
        .map(
          ([id, C]) =>
            `<div class="bac-li"><span><b>${esc(C.t)}</b><small>${esc(C.cat)} · ${'★'.repeat(C.lvl)}</small></span><button class="btn small" data-cir="${id}:1">câblé</button><button class="btn small" data-cir="${id}:0">à câbler</button></div>`
        )
        .join('')}</div>
<h4 class="bac-cat">${ic('save')} Mes montages</h4><div class="bac-saverow"><input id="bsn" placeholder="Nom du montage" maxlength="40"><button class="btn small" id="bsv2">Enregistrer</button></div><div class="bac-list">${
        saves.length
          ? saves
              .map(
                (s, k) =>
                  `<div class="bac-li"><span><b>${esc(s.n)}</b><small>${new Date(s.t).toLocaleDateString('fr-FR')} · ${s.B.devs.length} appareils, ${s.B.wires.length} fils</small></span><button class="btn small" data-ld="${k}">ouvrir</button><button class="btn small ko" data-rm="${k}" aria-label="Supprimer">${ic('trash')}</button></div>`
              )
              .join('')
          : '<p class="bac-desc">Aucun montage enregistré.</p>'
      }</div>
<div class="bac-acts"><button class="btn small" id="bnew">Nouveau plan vide</button><button class="btn small" id="bsnd">Son : ${snd ? 'activé' : 'coupé'}</button><button class="btn small" id="bhelp">${ic('info')} Mode d'emploi</button></div>`,
      r => {
        $$('[data-exp]', r).forEach(
          b => (b.onclick = () => load(bacFromExp(BAC_EXP.find(e => e.id === b.dataset.exp))))
        );
        $$('[data-cir]', r).forEach(b => {
          const [id, wd] = b.dataset.cir.split(':');
          b.onclick = () => load(bacFromCircuit(id, wd === '1'));
        });
        $('#bsv2', r).onclick = () => {
          const n = $('#bsn', r).value.trim() || 'Montage du ' + new Date().toLocaleDateString('fr-FR');
          S.bac.saves = [
            { n, t: Date.now(), B: JSON.parse(JSON.stringify(B)) },
            ...(S.bac.saves || [])
          ].slice(0, 30);
          save();
          toast('Montage enregistré');
          menu();
        };
        $$('[data-ld]', r).forEach(
          b => (b.onclick = () => load(JSON.parse(JSON.stringify(S.bac.saves[+b.dataset.ld].B))))
        );
        $$('[data-rm]', r).forEach(
          b =>
            (b.onclick = () => {
              S.bac.saves.splice(+b.dataset.rm, 1);
              save();
              menu();
            })
        );
        $('#bnew', r).onclick = () => load(bacNew());
        $('#bsnd', r).onclick = () => {
          snd = !snd;
          S.bac.snd = snd;
          save();
          menu();
        };
        $('#bhelp', r).onclick = help;
      }
    );
  };
  const help = () =>
    sheet(`<h3>Mode d'emploi</h3><ul class="bac-help">
<li><b>Ajouter</b> : choisis du matériel, il apparaît au centre. Fais-le glisser pour le placer. Deux doigts pour zoomer, glisse le fond pour te déplacer.</li>
<li><b>Câbler</b> : choisis la couleur et la section, puis touche deux bornes (ou glisse de l'une à l'autre, avec n'importe quel outil). Lâche dans le vide : le fil garde un bout libre, à raccorder plus tard.</li>
<li><b>Couper</b> : touche un fil. Les deux bouts coupés ne sont pas dénudés : avec <b>Dénuder</b>, prépare-les, puis fais glisser chaque bout dans une borne ou une Wago.</li>
<li><b>Dénuder</b> : pour chaque bout, choisis bien dénudé, isolant laissé (pas de contact), trop dénudé (cuivre apparent) ou mal serré (contact qui chauffe).</li>
<li><b>Main</b> : actionne les appareils (disjoncteurs, interrupteurs, poussoirs maintenus, prises…). La roue dentée ouvre la fiche : réglages, potentiels de chaque borne, courants, explication.</li>
<li><b>Mesurer</b> : voltmètre et ohmmètre entre deux points, pince ampèremétrique sur un fil.</li>
<li><b>Toucher</b> : ta main sur une borne, un bout nu ou une carcasse. Le courant dans le corps est calculé, avec ses effets.</li>
<li><b>Tensions</b> entoure de rouge ce qui est à plus de 50 V de la terre. <b>Courants</b> anime les fils parcourus par un courant (va-et-vient : c'est de l'alternatif) et affiche sa valeur.</li>
<li><b>✓ Analyser</b> vérifie le montage (couleurs, terre, coupure de la phase, sections et calibres, différentiel, bouts nus, chute de tension) et fait le contrôle à l'ohmmètre avant la mise sous tension.</li>
<li>Calculs : réseau 230/400 V, fils en cuivre ρ = 0,0225 Ω·mm²/m, corps humain environ 1 000 Ω, différentiels 30 mA, disjoncteurs thermiques et magnétiques.</li></ul>`);
  const analyse = () => {
    const A = bacAnalyse(B, sim),
      pc = bacPreCheck(B, sim);
    sheet(
      `<h3>Analyse du montage</h3><ul class="bac-res">${A.map(r => `<li class="${r.k}">${esc(r.m)}</li>`).join('')}</ul>${
        pc.length
          ? `<h4 class="bac-cat">Contrôle avant mise sous tension (ohmmètre, disjoncteurs ouverts)</h4><ul class="bac-res">${pc.map(r => `<li class="${r.k}">${esc(r.m)}</li>`).join('')}</ul>`
          : ''
      }`
    );
  };
  const journal = () =>
    sheet(
      `<h3>Ce qui s'est passé</h3>${
        J.length
          ? `<ul class="bac-res">${[...J]
              .reverse()
              .map(
                e =>
                  `<li class="${e.k}"><small>${new Date(e.t).toLocaleTimeString('fr-FR')}</small> ${esc(e.m)}</li>`
              )
              .join('')}</ul>`
          : '<p class="bac-desc">Rien pour l’instant.</p>'
      }`
    );
  const load = nb => {
    closeSheet();
    undo.push(JSON.stringify(B));
    B = nb;
    goalOpen = true;
    probes = [];
    selT = null;
    rebuild(true);
    prevSnap = bacSnap(sim, B);
    persist();
    renderGoal();
    view = null;
    requestAnimationFrame(() => {
      fit();
      draw();
    });
    jpush(
      '— ' +
        ((B.exp && BAC_EXP.find(e => e.id === B.exp).t) || (B.cir && CIRCUITS[B.cir].t) || 'Plan vide') +
        ' —'
    );
  };

  // ---------- actions ----------
  const act = (id, p) => {
    const d = devOf(id),
      T = DEV[d.ty];
    if (d.ty === 'src' || d.ty === 'src3') {
      sim.breaker(id);
      sound('clac');
    } else if (d.ty === 'lamp') return sim.S.burnt[id] ? (sim.lampFix(id), after()) : devSheet(id);
    else if (d.ty === 'qf3' && Object.values(sim.S.fuse[id] || {}).some(Boolean)) sim.fuseFix(id);
    else if (T.act === 'plug') return appSheet(id);
    else if (T.act === 'toggle' || T.act === 'toggle3') {
      sim.toggle(id);
      if (d.ty === 'dj' || d.ty === 'qf3' || d.ty === 'km3m') sound('clac');
    } else if (T.act === 'toggle2') sim.toggle(id, p.x < d.x + bacG(d).w / 2 ? 0 : 1);
    else if (T.act === 'rtt') sim.rtt(id);
    else if (T.act === 'pres') sim.presence(id);
    else if (T.act === 'push') return;
    else return devSheet(id);
    after();
  };
  const general = () => {
    const srcs = B.devs.filter(d => d.ty === 'src' || d.ty === 'src3');
    if (!srcs.length) return toast('Ajoute d’abord une arrivée (bouton +).');
    if (bacAnyOn(sim)) srcs.filter(d => sim.srcOn(d.id)).forEach(d => sim.breaker(d.id));
    else srcs.forEach(d => sim.breaker(d.id));
    sound('clac');
    after();
  };
  const connect = (from, to) => {
    // from / to : { node, d, k } (borne) · { fe: [i, e] } (bout libre) · { x, y } (point du plan)
    if (
      to.d &&
      to.d.length &&
      devOf(to.d).ty.startsWith('wago') &&
      B.wires.some(w => ['a', 'b'].some(e => w[e].d === to.d && w[e].k === to.k))
    )
      return toast('Entrée déjà occupée : un seul fil par entrée de Wago.');
    if (from.fe && to.fe)
      return toast('Deux bouts ne se raccordent pas en les torsadant : passe par une Wago ou une borne.');
    mutate(() => {
      if (from.fe || to.fe) {
        const [fe, other] = from.fe ? [from, to] : [to, from],
          w = B.wires[fe.fe[0]];
        w[fe.fe[1]] = other.d
          ? { d: other.d, k: other.k }
          : { x: Math.round(other.x), y: Math.round(other.y) };
        if (other.d)
          jpush(
            `Bout raccordé sur ${termLab(other.d, other.k)}${BAC_NOCONTACT.includes(w['e' + fe.fe[1]]) ? ' — mais il n’est pas dénudé : pas de contact.' : '.'}`,
            BAC_NOCONTACT.includes(w['e' + fe.fe[1]]) ? 'warn' : 'info'
          );
      } else {
        const a = from.d ? { d: from.d, k: from.k } : { x: from.x, y: from.y },
          b = to.d ? { d: to.d, k: to.k } : { x: Math.round(to.x), y: Math.round(to.y) };
        if (a.d && b.d && a.d === b.d && a.k === b.k) return;
        const w = bacMkWire(B, a, b, col, sec);
        B.wires.push(w);
        jpush(
          `Fil ${bacFilN(col)} ${fr(sec, 1)} mm² (${fr(w.len, 1)} m) : ${endLab(w, 'a')} → ${endLab(w, 'b')}.`
        );
      }
    });
    selT = null;
    renderSub();
  };
  const cutWire = (i, p) => {
    const w = B.wires[i],
      G = wGeo(w, i),
      t = Math.max(0.06, Math.min(0.94, nearT(G, p))),
      p1 = bz(G, Math.max(0.01, t - 0.035)),
      p2 = bz(G, Math.min(0.99, t + 0.035)),
      I = bacWireI(sim, B, i),
      V = Math.max(bacPot(sim, bacNode(w, 'a')), bacPot(sim, bacNode(w, 'b')));
    mutate(() => {
      const w1 = {
          ...w,
          id: 'w' + B.n++,
          b: { x: Math.round(p1.x), y: Math.round(p1.y) },
          eb: 'coupe',
          len: Math.max(0.1, Math.round(w.len * t * 10) / 10)
        },
        w2 = {
          ...w,
          id: 'w' + B.n++,
          a: { x: Math.round(p2.x), y: Math.round(p2.y) },
          ea: 'coupe',
          len: Math.max(0.1, Math.round(w.len * (1 - t) * 10) / 10)
        };
      B.wires.splice(i, 1, w1, w2);
    }, false);
    jpush(
      I > 0.05
        ? `Fil coupé en charge : ${fmtA(I)} interrompus par la pince (arc à l'ouverture). Couper sous tension est interdit : on consigne d'abord.`
        : V > 50
          ? 'Fil coupé SOUS TENSION : le bout côté source reste à ' + Math.round(V) + ' V. Ne le touche pas.'
          : 'Fil coupé. Les deux bouts ne sont pas dénudés.',
      I > 0.05 || V > 50 ? 'ko' : 'info'
    );
    if (I > 0.05) sound('clac');
  };
  const touchNode = (node, what) => {
    const r = sim.touchAt(node),
      b = bacBody(r.mA),
      mA = r.mA < 1 ? fr(r.mA, 1) : Math.round(r.mA);
    jpush(
      `Main sur ${what} : ${Math.round(r.U)} V par rapport à la terre → ${mA} mA dans le corps (main-pieds, environ 1 000 Ω) : ${b.n}.` +
        (r.cut
          ? ' Le différentiel 30 mA a vu ce courant de fuite et a coupé (moins de 300 ms, 40 ms à 5 × 30 mA).'
          : r.mA >= 30
            ? ' RIEN N’A COUPÉ !'
            : r.mA >= 10
              ? ' Sous 30 mA, le différentiel ne coupe pas.'
              : ''),
      b.k === 'ok' ? 'ok' : b.k
    );
    if (r.mA >= 10) {
      shake('bflash');
      sound('zap');
    }
    after();
  };
  const probeAt = (node, pos, lab) => {
    if (probes.length >= 2) probes = [];
    probes.push({ n: node, x: pos.x, y: pos.y, lab });
    if (probes.length === 1)
      showMeter(
        `<span class="bmv">— — —</span><small>Pointe rouge sur ${esc(lab)}. Touche le second point.</small>`
      );
    else {
      const [a, b] = probes;
      if (mm === 'V') {
        const U = sim.V(a.n, b.n);
        showMeter(
          `<span class="bmv">${U < 1 ? fr(U, 2) : U < 100 ? fr(U, 1) : Math.round(U)} V</span><small>entre ${esc(a.lab)} et ${esc(b.lab)}${U > 50 ? ' · au-delà de 50 V : dangereux (local sec)' : ''}</small>`,
          U > 50 ? 'hv' : ''
        );
      } else if (bacAnyOn(sim))
        showMeter(
          '<span class="bmv">ERR</span><small>Sous tension, l’ohmmètre mesure faux et peut être détruit : coupe et vérifie l’absence de tension d’abord.</small>',
          'hv'
        );
      else {
        const R = sim.ohm(a.n, b.n);
        showMeter(
          `<span class="bmv">${R > 1e6 ? 'OL' : R < 1 ? fr(R, 3) + ' Ω' : R < 1000 ? fr(R, 1) + ' Ω' : fr(R / 1000, 1) + ' kΩ'}</span><small>${R > 1e6 ? 'circuit ouvert : pas de continuité' : R < 1 ? 'continuité : les deux points sont reliés' : 'un récepteur (ou une résistance) entre les deux points'} · ${esc(a.lab)} ↔ ${esc(b.lab)}</small>`
        );
      }
    }
    draw();
  };

  // ---------- gestes ----------
  const ptrs = new Map();
  let drag = null,
    pinch = null;
  const hitOf = el => {
    const h = el && el.closest && el.closest('[data-t],[data-fe],[data-g],[data-w],[data-d]');
    if (!h) return { k: 'bg' };
    if (h.dataset.t) {
      const n = h.dataset.t,
        j = n.indexOf('.');
      return { k: 't', node: n, d: n.slice(0, j), k2: n.slice(j + 1) };
    }
    if (h.dataset.fe) {
      const [i, e] = h.dataset.fe.split(':');
      return { k: 'fe', i: +i, e };
    }
    if (h.dataset.g) return { k: 'g', d: h.dataset.g };
    if (h.dataset.w) return { k: 'w', i: +h.dataset.w };
    return { k: 'd', d: h.dataset.d };
  };
  const endSpec = h => (h.k === 't' ? { node: h.node, d: h.d, k: h.k2 } : { fe: [h.i, h.e] });
  svg.onpointerdown = e => {
    svg.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) {
      const [p, q] = [...ptrs.values()];
      if (pressed) (sim.release(pressed), (pressed = null));
      drag = null;
      preview = null;
      pinch = {
        d0: Math.hypot(p.x - q.x, p.y - q.y),
        z0: view.z,
        w: toWorld((p.x + q.x) / 2, (p.y + q.y) / 2)
      };
      return;
    }
    const h = hitOf(e.target);
    drag = {
      h,
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      w0: toWorld(e.clientX, e.clientY),
      v0: { ...view }
    };
    if (tool === 'main' && h.k === 'd' && DEV[devOf(h.d).ty].act === 'push') {
      pressed = h.d;
      sim.press(h.d);
      after();
    }
  };
  svg.onpointermove = e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size === 2) {
      const [p, q] = [...ptrs.values()],
        r = rect();
      view.z = Math.max(0.25, Math.min(3, (pinch.z0 * Math.hypot(p.x - q.x, p.y - q.y)) / pinch.d0));
      view.x = pinch.w.x - ((p.x + q.x) / 2 - r.left) / view.z;
      view.y = pinch.w.y - ((p.y + q.y) / 2 - r.top) / view.z;
      return setVB();
    }
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 7) return;
    const h = drag.h,
      w = toWorld(e.clientX, e.clientY);
    if (!drag.moved) {
      drag.moved = true;
      dragging = true;
      if (pressed) (sim.release(pressed), (pressed = null), after());
      if (h.k === 'd' || h.k === 'g' || h.k === 'fe') {
        undo.push(JSON.stringify(B));
        if (h.k === 'g') h.k = 'd';
        if (h.k === 'd') {
          const d = devOf(h.d);
          drag.o = { x: d.x, y: d.y };
        }
      }
    }
    if (h.k === 'd') {
      const d = devOf(h.d);
      d.x = Math.round(drag.o.x + w.x - drag.w0.x);
      d.y = Math.round(drag.o.y + w.y - drag.w0.y);
      draw();
    } else if (h.k === 'fe') {
      const W = B.wires[h.i];
      W[h.e] = { x: Math.round(w.x), y: Math.round(w.y) };
      draw();
    } else if (h.k === 't' && tool !== 'cut' && tool !== 'strip') {
      const T = allTerms().find(t => t.node === h.node);
      preview = { a: T, b: w };
      draw();
    } else {
      view.x = drag.v0.x - (e.clientX - drag.sx) / view.z;
      view.y = drag.v0.y - (e.clientY - drag.sy) / view.z;
      setVB();
    }
  };
  const up = e => {
    ptrs.delete(e.pointerId);
    if (pinch) {
      if (ptrs.size < 2) pinch = null;
      return;
    }
    if (!drag) return;
    const h = drag.h,
      p = toWorld(e.clientX, e.clientY),
      moved = drag.moved;
    drag = null;
    dragging = false;
    if (pressed) {
      sim.release(pressed);
      pressed = null;
      after();
    }
    if (!moved) return tap(h, p);
    if (h.k === 'd') persist();
    else if (h.k === 'fe') {
      const t = termAt(p);
      if (t) {
        connect({ fe: [h.i, h.e] }, t);
      } else persist();
      draw();
    } else if (h.k === 't' && preview) {
      preview = null;
      const t = termAt(p);
      if (t && t.node !== h.node) connect(endSpec(h), t);
      else if (!t) connect(endSpec(h), p);
      draw();
    }
  };
  svg.onpointerup = up;
  svg.onpointercancel = up;
  svg.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY / 300), e.clientX, e.clientY);
    },
    { passive: false }
  );
  const tap = (h, p) => {
    if (tool === 'main') {
      if (h.k === 'g') return devSheet(h.d);
      if (h.k === 'd') return act(h.d, p);
      if (h.k === 'w') return wireSheet(h.i);
      if (h.k === 't') {
        const v = bacPot(sim, h.node);
        return showMeter(
          `<span class="bmv">${Math.round(v)} V</span><small>${esc(termLab(h.d, h.k2))} par rapport à la terre${v > 50 ? ' · dangereux au toucher' : ''}</small>`,
          v > 50 ? 'hv' : ''
        );
      }
      if (h.k === 'fe') return wireSheet(h.i, h.e);
      return showMeter('');
    }
    if (tool === 'wire') {
      if (h.k === 't' || h.k === 'fe') {
        const s = endSpec(h);
        if (!selT) selT = s;
        else if ((selT.node && selT.node === s.node) || (selT.fe && s.fe && selT.fe + '' === s.fe + ''))
          selT = null;
        else return connect(selT, s.node ? allTerms().find(t => t.node === s.node) : s);
        renderSub();
        return draw();
      }
      if (selT) return connect(selT, p);
      if (h.k === 'g' || h.k === 'd') return devSheet(h.d);
      if (h.k === 'w') return wireSheet(h.i);
      return;
    }
    if (tool === 'cut') {
      if (h.k === 'w') return cutWire(h.i, p);
      return toast('Touche un fil pour le couper.');
    }
    if (tool === 'strip') {
      if (h.k === 'fe') return wireSheet(h.i, h.e);
      if (h.k === 'w') {
        const G = wGeo(B.wires[h.i], h.i);
        return wireSheet(h.i, nearT(G, p) < 0.5 ? 'a' : 'b');
      }
      return toast('Touche un fil près du bout à préparer.');
    }
    if (tool === 'meter') {
      if (mm === 'A') {
        if (h.k !== 'w') return toast('Pince ampèremétrique : touche un fil.');
        const w = B.wires[h.i],
          I = bacWireI(sim, B, h.i);
        showMeter(
          `<span class="bmv">${fmtA(I)}</span><small>pince sur le fil ${esc(bacFilN(w.c))} (${esc(endLab(w, 'a'))} → ${esc(endLab(w, 'b'))})${I > BAC_INMAX[w.s] ? ' · plus que les ' + BAC_INMAX[w.s] + ' A admis pour ' + fr(w.s, 1) + ' mm²' : ''}</small>`,
          I > BAC_INMAX[w.s] ? 'hv' : ''
        );
        return draw();
      }
      if (h.k === 't')
        return probeAt(
          h.node,
          allTerms().find(t => t.node === h.node),
          termLab(h.d, h.k2)
        );
      if (h.k === 'fe') {
        const w = B.wires[h.i];
        if (w['e' + h.e] === 'non')
          return toast('Ce bout est encore isolé : la pointe ne touche pas le cuivre.');
        return probeAt(bacNode(w, h.e), bacEndPos(B, w, h.e), 'un bout libre');
      }
      return toast('Touche une borne ou un bout de fil nu.');
    }
    if (tool === 'touch') {
      if (h.k === 't') return touchNode(h.node, termLab(h.d, h.k2));
      if (h.k === 'fe') {
        const w = B.wires[h.i];
        if (w['e' + h.e] === 'non')
          return jpush('Tu touches un bout encore isolé : l’isolant te protège, rien ne passe.', 'ok');
        return touchNode(bacNode(w, h.e), 'un bout de fil nu');
      }
      if (h.k === 'w')
        return jpush(
          'Tu touches l’isolant du fil : il te protège (contact direct impossible tant qu’il est intact).',
          'ok'
        );
      if (h.k === 'd' || h.k === 'g') {
        const d = devOf(h.d);
        if (DEV[d.ty].cl1 && DEV[d.ty].t.includes('PE'))
          return touchNode(d.id + '.PE', 'la carcasse métallique de ' + d.lab);
        return jpush(
          `${d.lab} est en matière isolante : pas de masse métallique à toucher. Touche une de ses bornes pour un contact direct.`,
          'info'
        );
      }
    }
  };

  // ---------- boutons ----------
  $('#bq').onclick = () => {
    clearInterval(timer);
    clearTimeout(persistT);
    S.bac.cur = B;
    save();
    go(back);
  };
  $('#bun').onclick = () => {
    if (!undo.length) return toast('Rien à annuler.');
    B = JSON.parse(undo.pop());
    rebuild();
    persist();
    renderGoal();
    after();
  };
  $('#ban').onclick = analyse;
  $('#bmn').onclick = menu;
  $('#bjr').onclick = journal;
  $('#bpow').onclick = general;
  $('#bvt').onclick = () => {
    vueT = S.bac.vueT = !vueT;
    save();
    draw();
  };
  $('#bvi').onclick = () => {
    vueI = S.bac.vueI = !vueI;
    save();
    draw();
  };
  $('#bzi').onclick = () => zoomAt(1.25);
  $('#bzo').onclick = () => zoomAt(0.8);
  $('#bfit').onclick = fit;
  $$('#btl [data-tool]').forEach(
    b =>
      (b.onclick = () => {
        if (b.dataset.tool === 'add') return palette();
        tool = b.dataset.tool;
        selT = null;
        probes = [];
        showMeter('');
        renderSub();
        draw();
      })
  );

  // ---------- démarrage ----------
  rebuild(true);
  prevSnap = bacSnap(sim, B);
  renderGoal();
  renderSub();
  renderJ();
  requestAnimationFrame(() => {
    fit();
    draw();
    if (intro) help();
  });
  window.addEventListener('resize', () => view && setVB());
  const timer = setInterval(() => {
    if (!document.body.contains(svg)) return clearInterval(timer);
    if (!sim || dragging) return;
    if (!bacAnyOn(sim) && !Object.values(sim.S.timer).some(t => t > 0)) return;
    sim.tick(0.4);
    after();
  }, 400);
}
