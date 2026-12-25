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
    sand: '<path d="M4 20h16M6 20l2-9h8l2 9M9 11V6a3 3 0 0 1 6 0v5"/>',
    reset: '<path d="M4 4v6h6"/><path d="M20 12a8 8 0 1 1-2.3-5.7L4 10"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    step: '<path d="M4 12h13M12 6l6 6-6 6"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
    redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    ortho: '<path d="M4 4v7h9v9"/><path d="M10 4v3h9v13"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    find: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
    flag: '<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>'
  };
  for (const k in add) if (!IC[k]) IC[k] = add[k];
}

// réglages proposés dans la fiche d'un appareil : [clé, nom, valeurs, affichage, valeur par défaut]
const BAC_PARAMS = {
  src: [
    ['In', 'Calibre', [2, 10, 16, 20, 25, 32, 40, 45], v => v + ' A', 16],
    [
      'idg',
      'Différentiel',
      ['ID1', 'ID2', 'AGCP', 'none'],
      v => ({ ID1: 'groupe n° 1', ID2: 'groupe n° 2', AGCP: 'propre (AGCP)', none: 'aucun' })[v],
      'ID1'
    ],
    ['idS', 'Sensibilité', [0.03, 0.3, 0.5], v => v * 1000 + ' mA', 0.03],
    ['ph', 'Phase du réseau', [1, 2, 3], v => 'L' + v, 1]
  ],
  src3: [
    ['In', 'Calibre', [10, 16, 20, 25, 32], v => v + ' A', 16],
    [
      'idg',
      'Différentiel',
      ['ID1', 'ID2', 'AGCP', 'none'],
      v => ({ ID1: 'groupe n° 1', ID2: 'groupe n° 2', AGCP: 'propre (AGCP)', none: 'aucun' })[v],
      'ID1'
    ],
    ['idS', 'Sensibilité', [0.03, 0.3, 0.5], v => v * 1000 + ' mA', 0.03]
  ],
  id2: [
    ['IdS', 'Sensibilité', [0.03, 0.3], v => v * 1000 + ' mA', 0.03],
    ['In', 'Calibre', [25, 40, 63], v => v + ' A', 40],
    ['type', 'Type', ['AC', 'A'], v => (v === 'A' ? 'A (plaque, lave-linge)' : 'AC'), 'AC']
  ],
  rec: [['P', 'Puissance', [200, 1000, 2000, 2200, 2500, 3500, 7200], v => bacNb(v) + ' W', 2000]],
  rad: [['P', 'Puissance', [500, 750, 1000, 1500, 2000], v => bacNb(v) + ' W', 1000]],
  trf: [
    ['U2', 'Tension secondaire', [8, 12, 24], v => v + ' V', 12],
    ['S', 'Puissance', [8, 60, 150], v => v + ' VA', 60]
  ],
  lamp: [['P', 'Puissance', [7, 60, 100], v => v + ' W', 60]],
  dj: [['In', 'Calibre', [2, 10, 16, 20, 25, 32, 40], v => v + ' A', 16]],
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

// ---------- atelier de câblage : un montage du CAP à câbler dans le plan de travail ----------
function cabIds(list) {
  const all = list || Object.keys(CIRCUITS);
  return isPro() ? all : all.filter(id => Object.keys(CIRCUITS).indexOf(id) < FREE.wiring);
}
function cabNext(cid, list) {
  const L = cabIds(list),
    i = L.indexOf(cid),
    R = [...L.slice(i + 1), ...L.slice(0, Math.max(0, i))];
  return R.find(id => !S.wiring[id]) || R[0] || null;
}
function cablageOpen(cid, back, list) {
  carnetAtelier('eclairage', carnetGuess('eclairage', CIRCUITS[cid] && CIRCUITS[cid].t));
  S.bac = S.bac || { cur: null, saves: [] };
  bacOpen(bacFromCircuit(cid, false), back, !S.cabSeen, { atelier: cid, list });
}

function bacOpen(B0, back, intro, opt = {}) {
  const AT = opt.atelier || null,
    PAN = opt.panne || null;
  let guesses = 0,
    solved = false;
  let solUsed = false,
    B = JSON.parse(JSON.stringify(B0)),
    sim = null,
    tool = 'main',
    mm = 'V',
    probes = [],
    col = 'auto',
    sec = 'auto',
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
    actx = null,
    sel = null, // appareil ou fil sélectionné : { d } ou { w }
    mag = null, // borne visée pendant qu'on tire un fil
    guides = [], // repères d'alignement pendant un déplacement
    hl = null, // ce que « Montre-moi » entoure
    tray = false, // tiroir de matériel ouvert
    trayG = 0,
    lastAct = null,
    lastW = ''; // dernier fil posé
  S.bac = S.bac || { cur: null, saves: [] };
  const st0 = S.bac;
  let vueT = st0.vueT !== false,
    vueI = st0.vueI !== false,
    ranges = st0.rg !== false, // fils rangés (droits) ou souples
    nuit = !!st0.nuit, // pièce sombre
    snd = st0.snd !== false,
    goalOpen = false,
    hintN = 0;
  const undo = [],
    redo = [],
    J = [];
  bacMig(B);
  bacDefsOn();

  const fb = (id, icn, lab, k = '') =>
    `<button id="${id}" class="bac-fb ${k}" aria-label="${lab}" title="${lab}">${ic(icn)}</button>`;
  app.innerHTML = `<div class="bac" id="bac">
 <div class="bac-top"><button class="bac-ib" id="bq" aria-label="Quitter">${ic('x')}</button><div class="bac-tt"><b>${PAN ? 'Dépannage sur platine' : AT ? 'Atelier de câblage' : 'Bac à sable'}</b><small id="bsub"></small></div><button class="bac-ib" id="bcn" aria-label="Le cours (carnet)" title="Le cours">${ic('book')}</button><button class="bac-ib" id="ban" aria-label="Analyser le montage" title="Analyser">${ic('okc')}</button><button class="bac-ib" id="bmn" aria-label="Menu">${ic('menu')}</button></div>
 <div class="bac-goal" id="bgoal" hidden></div>
 <div class="bac-stage" id="bst">
  <svg id="bsv" class="bac-svg" role="application" aria-label="Plan de travail"></svg>
  <div class="bac-empty" id="bempty" hidden><b>Ton plan est vide</b><p>Touche <i>${ic('plus')}</i> pour poser du matériel, puis glisse d'une borne à une autre pour tirer un fil.</p></div>
  <div class="bac-bub" id="bbub" hidden></div>
  <button class="bac-jr" id="bjr" aria-label="Journal : ce qui se passe" hidden></button>
  <div class="bac-float">
   <button id="bpow" class="bac-pow" aria-label="Interrupteur général">${ic('power')}<span>Général</span></button>
   ${fb('bvt', 'eye', 'Vue des tensions')}${fb('bvi', 'wave', 'Vue des courants')}${fb('brg', 'ortho', 'Fils rangés ou souples')}${fb('bnu', 'moon', 'Pièce sombre')}
  </div>
  <div class="bac-pill l" id="bpl">${fb('bun', 'undo', 'Annuler')}${fb('bre', 'redo', 'Rétablir')}${fb('bjb', 'list', 'Journal')}</div>
  <div class="bac-pill r">${fb('bzo', 'zout', 'Zoom arrière')}${fb('bfit', 'fit', 'Tout voir')}${fb('bzi', 'zin', 'Zoom avant')}</div>
 </div>
 <div class="bac-dock" id="bdock"><div class="bac-meter" id="bmeter" hidden></div><div class="bac-sub" id="bsb"></div></div>
 <div class="bac-tools" id="btl">${(PAN ? [...BAC_TOOLS.filter(t => ['main', 'meter', 'touch'].includes(t[0])), ['pick', 'target', 'Désigner']] : BAC_TOOLS).map(([k, i, n]) => `<button data-tool="${k}"><i>${ic(i)}</i><span>${n}</span></button>`).join('')}</div>
 <div class="bac-sheet" id="bsh" hidden><div class="bac-sh-in" id="bshi"></div></div>
</div>`;
  const svg = $('#bsv'),
    stage = $('#bst');

  // ---------- journal ----------
  // q : discret, inscrit au journal sans bulle (ce qui se voit déjà sur le plan)
  const jpush = (m, k = 'info', q = false) => {
    J.push({ m, k, t: Date.now(), q });
    if (J.length > 300) J.shift();
    if (!q) renderJ();
  };
  // la dernière chose importante s'affiche en bulle sur le plan, puis s'efface
  let jT = 0,
    jAt = 0;
  const renderJ = () => {
    const b = $('#bjr');
    if (!b || !J.length) return;
    const t = Date.now(),
      R = J.filter(e => !e.q && t - e.t < 700),
      rk = { ko: 3, warn: 2, ok: 1, info: 0 },
      e = R.reduce((a, x) => (rk[x.k] >= rk[a.k] ? x : a), R[0] || J[J.length - 1]);
    b.hidden = false;
    jAt = t;
    b.className = 'bac-jr ' + e.k;
    b.innerHTML = `<i>${ic(e.k === 'ko' ? 'bolt' : e.k === 'warn' ? 'info' : e.k === 'ok' ? 'okc' : 'info')}</i><span>${esc(e.m)}</span>${R.length > 1 ? `<em>+${R.length - 1}</em>` : ''}`;
    clearTimeout(jT);
    jT = setTimeout(() => (b.hidden = true), rk[e.k] > 1 ? 9500 : 4200);
  };
  // message bref de l'application (sans trace dans le journal)
  const say = m => {
    const b = $('#bjr');
    if (!b) return;
    b.hidden = false;
    jAt = Date.now();
    b.className = 'bac-jr';
    b.innerHTML = `<i>${ic('info')}</i><span>${esc(m)}</span>`;
    clearTimeout(jT);
    jT = setTimeout(() => (b.hidden = true), 4200);
  };
  const pullLog = () => {
    if (!sim) return;
    for (let i = sim.li; i < sim.log.length; i++) {
      const { m, k } = sim.log[i];
      jpush(m, k === 'ko' ? 'ko' : 'info', k !== 'ko' && / (fermé \(sous|ouvert \(hors)/.test(m));
    }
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
  // ---------- ce qui s'est passé depuis l'ouverture (étapes qui se cochent, défis) ----------
  let H, lastTrip, lastLit;
  const newH = () => {
    H = {
      on: false, // le montage a été mis sous tension
      trips: [], // déclenchements : { id, ty, kind, ws, len, on, lamp }
      meas: [], // mesures : { m: 'V' | 'R' | 'A', a, b, v }
      touch: [], // contacts : { n, mA, U2 }
      cmd: {}, // 'S1>E' → { 0, 1 } : la commande S1 a éteint, allumé E
      lit: {},
      unlit: {},
      mot: {},
      st: {},
      coil: {},
      ans: [], // analyses lancées (✓)
      jr: false, // journal ouvert
      prod: false, // une arrivée a reçu de la puissance (photovoltaïque)
      mOn: false,
      mOff: false, // une minuterie a allumé, puis éteint toute seule
      hold: false,
      stop: false // auto-maintien obtenu, puis coupé par un poussoir NF
    };
    lastTrip = {};
    lastLit = {};
  };
  newH();
  const X = {
    get sim() {
      return sim;
    },
    get B() {
      return B;
    },
    get h() {
      return H;
    },
    get on() {
      return bacAnyOn(sim);
    },
    lit: id => sim.lit(id),
    st: id => sim.st[id],
    plug: id => sim.S.plug[id],
    p: id => (devOf(id) || {}).p || {},
    ds: ty => B.devs.filter(d => d.ty === ty),
    V: (a, b) => sim.V(a, b),
    I: d => sim.cur({ prise: 'app:', rec: 'rec:', ce: 'ce:', rad: 'rad:' }[d.ty] + d.id),
    wf: (a, b) =>
      B.wires.find(w => {
        const x = bacNode(w, 'a'),
          y = bacNode(w, 'b');
        return (x === a && y === b) || (x === b && y === a);
      }),
    w: (a, b) => {
      const w = X.wf(a, b);
      return !!w && !bacWireOpen(w);
    },
    nw: n => B.wires.filter(w => bacNode(w, 'a') === n || bacNode(w, 'b') === n).length,
    mv: (a, b) => H.meas.some(m => m.m === 'V' && ((m.a === a && m.b === b) || (m.a === b && m.b === a))),
    ma: (a, b, min = 0) =>
      H.meas.some(m => m.m === 'A' && m.v >= min && ((m.a === a && m.b === b) || (m.a === b && m.b === a))),
    tch: (n, min = 0) => H.touch.filter(t => t.n === n && t.mA >= min).length,
    trip: (id, kind) => H.trips.filter(t => (!id || t.id === id) && (!kind || t.kind === kind)).length
  };
  const watch = () => {
    const S2 = sim.S,
      on = bacAnyOn(sim),
      now = {};
    if (on) H.on = true;
    for (const [id, k] of Object.entries(S2.trip)) if (k) now[id] = k;
    for (const g in S2.idTrip) if (S2.idTrip[g]) now[g] = 'dd';
    for (const id in S2.rtTrip) if (S2.rtTrip[id]) now[id] = 'th';
    for (const id in now)
      if (!lastTrip[id]) {
        const ws = new Set();
        for (const w of B.wires)
          if (!bacWireOpen(w)) {
            const a = bacNode(w, 'a'),
              b = bacNode(w, 'b');
            ws.add(a + '~' + b).add(b + '~' + a);
          }
        H.trips.push({
          id,
          ty: (devOf(id) || {}).ty,
          kind: now[id],
          ws,
          len: Math.max(0, ...B.wires.map(w => w.len)),
          on,
          lamp: B.devs.some(d => d.ty === 'lamp' && sim.lit(d.id))
        });
      }
    lastTrip = now;
    const lit = {};
    for (const d of B.devs) {
      if (['lamp', 'voy', 'lbt', 'rad', 'rec', 'car', 'ce', 'prise', 'ond'].includes(d.ty)) {
        const l = (lit[d.id] = !!sim.lit(d.id));
        if (l) H.lit[d.id] = 1;
        else if (lastLit[d.id]) H.unlit[d.id] = 1;
        if (lastAct && on && lastLit[d.id] != null && l !== lastLit[d.id] && ['lamp', 'lbt'].includes(d.ty)) {
          const k = lastAct + '>' + d.id;
          (H.cmd[k] = H.cmd[k] || {})[l ? 1 : 0] = 1;
        }
      } else if (['vmc', 'mvol', 'm3', 'm3b'].includes(d.ty)) {
        const o = (H.mot[d.id] = H.mot[d.id] || {});
        o[sim.motor(d.id)] = 1;
        if (d.ty === 'vmc' || d.ty === 'mvol') o.v = 1;
      } else if (d.ty === 'prog' && on) (H.st[d.id] = H.st[d.id] || {})[sim.st[d.id] || 0] = 1;
      if (['tl', 'km', 'kmi', 'km3', 'cjn'].includes(d.ty) && sim.coil(d.id)) H.coil[d.id] = 1;
      if (d.ty === 'src' && sim.srcOn(d.id) && sim.srcP(d.id) < -30) H.prod = true;
    }
    lastLit = lit;
    // minuterie : la lampe s'éteint sans qu'on touche à rien
    const lamp = B.devs.some(d => d.ty === 'lamp' && lit[d.id]),
      run = B.devs.some(d => d.ty === 'minu' && sim.S.timer[d.id] > 0);
    if (on && run && lamp && !pressed) H.mOn = true;
    else if (H.mOn && !run && on) {
      if (!lamp && !lastAct) H.mOff = true;
      H.mOn = false;
    } else if (!on) H.mOn = false;
    // auto-maintien : bobine alimentée, plus aucun poussoir appuyé, puis relâchée par un poussoir NF
    const kms = B.devs.filter(d => ['km', 'kmi', 'km3'].includes(d.ty)),
      glued = on && kms.some(d => sim.coil(d.id)),
      last = lastAct && devOf(lastAct);
    if (glued && !pressed && H.bpNo) H.hold = true;
    if (last && last.ty === 'bp' && pressed) H.bpNo = true;
    if (H.hold && on && !glued && last && last.ty === 'bpnc') H.stop = true;
    else if (!glued) H.hold = false;
  };
  const after = () => {
    pullLog();
    const s = bacSnap(sim, B);
    for (const m of bacSnapDiff(sim, B, prevSnap, s)) jpush(m, 'ok');
    prevSnap = s;
    watch();
    lastAct = null;
    events();
    draw();
    checkPas();
    if (sel && !$('#bac .bac-sheet:not([hidden])')) refreshSel();
  };
  const persist = () => {
    if (AT || PAN) return;
    clearTimeout(persistT);
    persistT = setTimeout(() => {
      S.bac.cur = B;
      save();
    }, 300);
  };
  const mark = () => {
    undo.push(JSON.stringify(B));
    if (undo.length > 40) undo.shift();
    redo.length = 0;
  };
  const mutate = (fn, wiring = true) => {
    mark();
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
    drawNuit(); // appelé aussi quand la pièce est claire : c'est lui qui retire le voile
  };
  const toWorld = (cx, cy) => {
    const r = rect();
    return { x: view.x + (cx - r.left) / view.z, y: view.y + (cy - r.top) / view.z };
  };
  let auto = true; // tant qu'on n'a ni déplacé ni zoomé, le plan se recadre tout seul
  let hFit = 0;
  const fit = () => {
    auto = true;
    const r = rect();
    hFit = r.height;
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
      inc(d.x - 14, d.y - 14);
      inc(d.x + g.w + 14, d.y + g.h + 14);
    }
    if (ranges)
      for (const w of B.wires) {
        const c = RC.m && RC.m.get(w.id);
        if (c)
          for (const p of c.pts) {
            inc(p.x - 9, p.y - 9);
            inc(p.x + 9, p.y + 9);
          }
      }
    for (const w of B.wires) for (const e of ['a', 'b']) if (!w[e].d) inc(w[e].x, w[e].y);
    if (!isFinite(x0)) {
      x0 = 0;
      y0 = 0;
      x1 = 400;
      y1 = 400;
    }
    const W = Math.max(120, r.width - 60); // marge à droite pour les boutons flottants
    const Hh = Math.max(120, r.height - 54); // marge en bas pour annuler et zoomer
    const z = Math.max(0.3, Math.min(1.35, W / (x1 - x0 + 16), Hh / (y1 - y0 + 16)));
    view = { z, x: (x0 + x1) / 2 - W / z / 2, y: (y0 + y1) / 2 - Hh / z / 2 };
    setVB();
  };
  const zoomAt = (f, cx, cy) => {
    const r = rect(),
      sx = cx == null ? r.left + r.width / 2 : cx,
      sy = cy == null ? r.top + r.height / 2 : cy,
      w = toWorld(sx, sy);
    auto = false;
    view.z = Math.max(0.25, Math.min(3, view.z * f));
    view.x = w.x - (sx - r.left) / view.z;
    view.y = w.y - (sy - r.top) / view.z;
    setVB();
  };

  // ---------- géométrie des fils ----------
  const R1 = x => Math.round(x * 10) / 10,
    RC = {}; // chemins rangés déjà calculés
  const wGeo = (w, i) => {
    const A = bacEndPos(B, w, 'a'),
      Z = bacEndPos(B, w, 'b');
    if (ranges) {
      if (!dragging) bacRoutes(B, RC);
      const c = RC.m && RC.m.get(w.id);
      if (c && c.key === `${A.x},${A.y},${A.s};${Z.x},${Z.y},${Z.s}`) return c.G || (c.G = bacTrace(c.pts));
    }
    return bacCourbe(A, Z, i);
  };
  const nearT = (G, p) => {
    let bt = 0.5,
      bd = Infinity;
    for (let k = 0; k <= 160; k++) {
      const q = G.at(k / 160),
        dd = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (dd < bd) {
        bd = dd;
        bt = k / 160;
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
  const termAt = (p, not) => {
    let best = null,
      bd = Math.max(24, 30 / view.z) ** 2; // les bornes attirent le fil, même vu de loin
    for (const t of allTerms()) {
      if (t.node === not) continue;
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
  // Des couches fixes ; dans chaque couche, seuls les éléments qui ont changé sont refaits :
  // les animations continuent sans à-coup et le déplacement reste fluide.
  const NS = 'http://www.w3.org/2000/svg',
    LY = {};
  svg.innerHTML =
    '<rect class="bplate" x="-20000" y="-20000" width="40000" height="40000" fill="url(#bgrid)"/>' +
    ['glow', 'dev', 'hit', 'wire', 'fe', 'term', 'fx', 'nuit'].map(k => `<g data-ly="${k}"></g>`).join('');
  $$('[data-ly]', svg).forEach(el => (LY[el.dataset.ly] = { el, m: new Map() }));
  const sync = el => {
    try {
      for (const a of el.getAnimations({ subtree: true }))
        if (a.effect && a.effect.getTiming().iterations === Infinity) a.startTime = 0;
    } catch (e) {}
  };
  // items : [clé, svg, transform]
  const put = (k, items) => {
    const { el, m } = LY[k],
      seen = new Set();
    let cur = el.firstChild;
    for (const [key, html, tf] of items) {
      seen.add(key);
      let c = m.get(key);
      if (!c) {
        c = { el: document.createElementNS(NS, 'g'), html: null, tf: null };
        m.set(key, c);
      }
      if (c.tf !== tf)
        (tf ? c.el.setAttribute('transform', tf) : c.el.removeAttribute('transform'), (c.tf = tf));
      if (c.html !== html) {
        c.el.innerHTML = html;
        c.html = html;
        if (/class="[^"]*(spin|hum|bflow|blink|heatw|slat|bhot)/.test(html)) sync(c.el);
      }
      if (c.el === cur) cur = cur.nextSibling;
      else el.insertBefore(c.el, cur);
    }
    for (const [key, c] of [...m]) if (!seen.has(key)) (c.el.remove(), m.delete(key));
  };
  // sources de lumière du montage : { x, y, r, o, c }
  const lights = () => {
    const L = [];
    for (const d of B.devs) {
      const g = bacG(d),
        x = d.x + g.w / 2,
        y = d.y + bacCy(d, g);
      if (d.ty === 'lamp' || d.ty === 'lbt') {
        if (sim.S.burnt[d.id]) continue;
        const o = Math.min(1, sim.bright(d.id));
        if (o > 0.02) L.push({ x, y, r: (d.ty === 'lamp' ? 240 : 170) * (0.45 + 0.55 * o), o, c: 'bglow' });
      } else if (d.ty === 'voy' && sim.lit(d.id)) L.push({ x, y, r: 80, o: 0.6, c: '' });
      else if (d.ty === 'prise' && sim.S.plug[d.id] === 'lampe' && sim.lit(d.id))
        L.push({ x: x + 33, y, r: 170, o: 0.8, c: 'bglow' });
      else if (
        ['rad', 'ce', 'rec'].includes(d.ty) &&
        sim.lit(d.id) &&
        (d.ty !== 'rec' || ['plaque', 'four'].includes((d.p || {}).kind))
      )
        L.push({ x, y, r: 90, o: 0.5, c: 'hglow' });
    }
    return L;
  };
  const drawNuit = () => {
    if (!nuit) return put('nuit', []);
    const r = rect(),
      w = r.width / view.z,
      h = r.height / view.z,
      bx = [R1(view.x - w), R1(view.y - h), R1(3 * w), R1(3 * h)],
      at = `x="${bx[0]}" y="${bx[1]}" width="${bx[2]}" height="${bx[3]}"`;
    put('nuit', [
      [
        'n',
        `<mask id="bnm" maskUnits="userSpaceOnUse" ${at}><rect ${at} fill="#fff"/>${lights()
          .map(
            l =>
              `<circle cx="${R1(l.x)}" cy="${R1(l.y)}" r="${R1(l.r)}" fill="url(#bnuit)" opacity="${bacN2(0.35 + 0.65 * l.o)}"/>`
          )
          .join('')}</mask><rect ${at} fill="#050a1b" opacity=".8" mask="url(#bnm)" pointer-events="none"/>`
      ]
    ]);
  };
  const badge = (x, y, t, cls = '') => {
    const w = t.length * 6.3 + 12;
    return `<g class="bwa${cls}"><rect x="${R1(x - w / 2)}" y="${R1(y - 9)}" width="${R1(w)}" height="18" rx="9"/><text x="${R1(x)}" y="${R1(y + 4)}">${t}</text></g>`;
  };
  const draw = () => {
    if (!view) fit();
    const pot = n => bacPot(sim, n),
      now = Date.now(),
      zw = zap && zap.until > now ? new Set(zap.ws) : null,
      // piles seules sur le plan : le courant est continu, il va toujours dans le même sens
      dc = !bacAnyOn(sim) && B.devs.some(d => d.ty === 'pile');
    put(
      'glow',
      lights()
        .filter(l => l.c)
        .map((l, i) => [
          'g' + i,
          `<circle cx="${R1(l.x)}" cy="${R1(l.y)}" r="${R1(l.r)}" fill="url(#${l.c})" opacity="${bacN2(0.18 + 0.3 * l.o)}"/>`
        ])
    );
    put(
      'dev',
      B.devs.map(d => [
        d.id,
        bacDevSvg({ ...d, x: 0, y: 0 }, bacG(d), sim, sel && sel.d === d.id),
        `translate(${d.x},${d.y})`
      ])
    );
    const HIT = [],
      WI = [],
      FE = [],
      FX = [],
      TAG = [];
    B.wires.forEach((w, i) => {
      const G = wGeo(w, i),
        I = bacWireI(sim, B, i),
        f = fil(w.c),
        sw = R1(4 + w.s * 0.5),
        live = vueT && Math.max(pot(bacNode(w, 'a')), pot(bacNode(w, 'b'))) > 50,
        imax = BAC_INMAX[w.s],
        P = [];
      if (sel && sel.w === w.id) P.push(`<path d="${G.d}" class="bwsel" stroke-width="${sw + 11}"/>`);
      P.push(`<path d="${G.d}" class="bwsh" stroke-width="${sw + 1.5}" transform="translate(1.5,3.5)"/>`);
      if (live) P.push(`<path d="${G.d}" class="bhalo" stroke-width="${sw + 8}"/>`);
      if (I > imax)
        P.push(
          `<path d="${G.d}" class="bhot" stroke-width="${sw + 11}" opacity="${R1(Math.min(0.85, 0.3 + ((I / imax) ** 2 - 1)))}"/>`
        );
      P.push(
        `<path d="${G.d}" class="bwo" stroke-width="${sw + 1.6}"/><path d="${G.d}" class="bw" stroke="${f.c}" stroke-width="${sw}"/><path d="${G.d}" class="bwl" stroke-width="${R1(sw * 0.26)}" transform="translate(-.7,-1)"/>`
      );
      if (vueI && I > 0.004) {
        const dur = Math.max(0.35, Math.min(2.4, 1.6 / (0.4 + Math.log10(1 + I * 4)))).toFixed(1),
          c = sim.R.cur['wireR:' + i] || [0, 0];
        P.push(
          `<path d="${G.d}" class="bflow${dc ? (c[0] >= 0 ? ' dc' : ' dcr') : ''}" stroke-width="${R1(Math.min(5, sw * 0.62))}" style="animation-duration:${dur}s"/>`
        );
      }
      if (zw && zw.has(i)) P.push(`<path d="${G.d}" class="bzapw" stroke-width="${sw + 6}"/>`);
      for (const e of ['a', 'b']) {
        const E = e === 'a' ? G.A : G.Z,
          q = G.at(e === 'a' ? Math.min(0.45, 14 / G.L) : 1 - Math.min(0.45, 14 / G.L)),
          L = Math.hypot(q.x - E.x, q.y - E.y) || 1,
          ux = (q.x - E.x) / L,
          uy = (q.y - E.y) / L,
          stt = w[e === 'a' ? 'ea' : 'eb'];
        if (w[e].d) {
          if (stt === 'trop')
            P.push(`<path d="M${R1(E.x)} ${R1(E.y)}l${R1(ux * 24)} ${R1(uy * 24)}" class="bcu"/>`);
          if (BAC_NOCONTACT.includes(stt))
            P.push(`<circle cx="${R1(E.x + ux * 17)}" cy="${R1(E.y + uy * 17)}" r="7" class="bnoc"/>`);
          if (stt === 'lache') {
            const pw = BAC_RCONTACT * I * I;
            P.push(`<circle cx="${R1(E.x + ux * 17)}" cy="${R1(E.y + uy * 17)}" r="8" class="bloose"/>`);
            if (pw > 0.5)
              FX.push([
                'h' + w.id + e,
                `<circle cx="${R1(E.x)}" cy="${R1(E.y)}" r="${R1(16 + Math.min(30, pw / 3))}" fill="url(#hglow)"/>${badge(E.x + 30, E.y - 26, Math.round(pw) + ' W', ' hot')}`
              ]);
          }
        } else {
          const bare = stt !== 'non',
            k = stt === 'coupe' ? 3 : 12;
          FE.push([
            w.id + e,
            `${bare ? `<path d="M${R1(E.x)} ${R1(E.y)}l${R1(-ux * k)} ${R1(-uy * k)}" class="bcu"/>` : ''}<g class="bfe${vueT && bare && pot(bacNode(w, e)) > 50 ? ' live' : ''}" data-fe="${i}:${e}"><circle cx="${R1(E.x)}" cy="${R1(E.y)}" r="20" fill="transparent"/><circle cx="${R1(E.x)}" cy="${R1(E.y)}" r="8.5" class="bfeh" style="fill:${bare ? BAC_COL.cu : f.c.startsWith('url') ? '#2e9d57' : f.c}"/></g>`
          ]);
        }
      }
      if (vueI && I > 0.009) {
        // l'étiquette glisse le long du fil jusqu'à une place libre
        const t = `${fr(I, I < 10 ? 2 : 1)} A`,
          tw = t.length * 6.3 + 16,
          q =
            [G.mid, ...[0.5, 0.38, 0.62, 0.28, 0.72, 0.18, 0.82].map(G.at)].find(
              a => !TAG.some(b => Math.abs(a.x - b.x) < (tw + b.w) / 2 && Math.abs(a.y - b.y) < 21)
            ) || G.mid;
        TAG.push({ x: q.x, y: q.y, w: tw });
        FX.push(['i' + w.id, badge(q.x, q.y, t, I > imax ? ' hot' : '')]);
      }
      WI.push([w.id, P.join('')]);
      HIT.push([w.id, `<path d="${G.d}" class="bwhit" data-w="${i}"/>`]);
    });
    put('hit', HIT);
    put('wire', WI);
    put('fe', FE);
    // borniers : un groupe par appareil
    put(
      'term',
      B.devs.map(d => [
        d.id,
        Object.entries(bacG(d).term)
          .map(([k, t]) => {
            const n = d.id + '.' + k,
              pr = probes.findIndex(p => p.n === n);
            return `<g class="bterm-g${vueT && pot(n) > 50 ? ' live' : ''}${selT && selT.node === n ? ' sel' : ''}${mag && mag.node === n ? ' mag' : ''}${pr >= 0 ? ' pr' + pr : ''}" data-t="${n}"><circle cx="${t.x}" cy="${t.y}" r="18" fill="transparent"/>${bacScrew(t.x, t.y, k)}</g>`;
          })
          .join(''),
        `translate(${d.x},${d.y})`
      ])
    );
    if (zw)
      for (const i of zap.ws)
        if (B.wires[i]) {
          const m = wGeo(B.wires[i], i).mid;
          FX.push([
            'z' + i,
            `<g transform="translate(${R1(m.x)},${R1(m.y)}) scale(1.4)" class="bspark"><path d="M0-22l5 13 14-5-9 11 13 7-15 1 3 15-11-11-11 11 3-15-15-1 13-7-9-11 14 5z"/></g>`
          ]);
        }
    for (const [k, p] of probes.entries())
      if (p.x != null)
        FX.push([
          'p' + k,
          `<g class="bprobe" transform="translate(${R1(p.x)},${R1(p.y)}) rotate(${k ? -34 : 34})"><path d="M0 0V13" stroke="#c9d0da" stroke-width="3" stroke-linecap="round"/><path d="M-3.5 12h7l2 9v34a5.5 5.5 0 0 1-11 0V21z" fill="${k ? '#1b2136' : '#e53935'}" stroke="#fff" stroke-width="1.2"/><path d="M-5 26h10M-5 31h10M-5 36h10" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/></g>`
        ]);
    if (preview) {
      const Z = preview.b,
        c = preview.c && preview.c !== 'auto' ? fil(preview.c).c : '#8b96ab',
        G = bacCourbe(preview.a, Z, 0);
      FX.push([
        'pv',
        `<path d="${G.d}" class="bwsh" stroke-width="7" transform="translate(1.5,4)"/><path d="${G.d}" class="bprev" stroke="${c}"/><circle cx="${R1(Z.x)}" cy="${R1(Z.y)}" r="${mag ? 17 : 6}" class="${mag ? 'bmag' : 'bprevb'}"/>`
      ]);
    }
    for (const [i, g] of guides.entries())
      FX.push(['gd' + i, `<path d="M${g.x1} ${g.y1}L${g.x2} ${g.y2}" class="bguide"/>`]);
    if (hl && hl.until > now)
      hl.t.forEach((t, i) => {
        const h = hlSvg(t);
        if (h) FX.push(['hl' + i, `<g class="bhl">${h}</g>`]);
      });
    put('fx', FX);
    setVB();
    if (!$('#bpow')) return;
    const on = bacAnyOn(sim);
    $('#bpow').classList.toggle('on', on);
    stage.classList.toggle('on', on);
    stage.classList.toggle('nuit', nuit);
    $('#bvt').classList.toggle('on', vueT);
    $('#bvi').classList.toggle('on', vueI);
    $('#brg').classList.toggle('on', ranges);
    $('#bnu').classList.toggle('on', nuit);
    $('#bempty').hidden = !!(B.devs.length || B.wires.length);
    $('#bun').disabled = !undo.length;
    $('#bre').disabled = !redo.length;
  };
  // « Montre-moi » : entoure un appareil 'Q', une borne 'Q.L' ou un fil 'Q.L~S.L'
  const hlSvg = t => {
    if (t.includes('~')) {
      const [a, b] = t.split('~'),
        w = X.wf(a, b);
      return w ? `<path d="${wGeo(w, B.wires.indexOf(w)).d}" class="bhlw"/>` : '';
    }
    if (t.includes('.')) {
      const T = allTerms().find(x => x.node === t);
      return T ? `<circle cx="${T.x}" cy="${T.y}" r="17"/>` : '';
    }
    const d = devOf(t);
    if (!d) return '';
    const g = bacG(d);
    return `<rect x="${d.x - 9}" y="${d.y - 9}" width="${g.w + 18}" height="${g.h + 18}" rx="20"/>`;
  };
  const showMe = (t, u) => {
    hl = { t, until: Date.now() + 4200 };
    setTimeout(() => draw(), 4300);
    // ce qu'on entoure doit être visible
    const r = rect(),
      out = t.some(x => {
        const d = devOf(x.split('~')[0].split('.')[0]);
        if (!d) return false;
        const g = bacG(d);
        return (
          d.x < view.x ||
          d.y < view.y ||
          d.x + g.w > view.x + r.width / view.z ||
          d.y + g.h > view.y + r.height / view.z
        );
      });
    if (out) fit();
    if (u === 'V' || u === 'A' || u === 'R') setTool('meter', u);
    else if (u && u !== 'an' && u !== 'jr') setTool(u);
    else if (!u && !['main', 'pick'].includes(tool)) setTool('main');
    const b =
      u === 'an'
        ? $('#ban')
        : u === 'jr'
          ? $('#bjb')
          : u
            ? $(`#btl [data-tool="${u.length === 1 ? 'meter' : u}"]`)
            : null;
    if (b) {
      b.classList.remove('bnudge');
      void b.offsetWidth;
      b.classList.add('bnudge');
    }
    draw();
  };

  // ---------- en-tête, objectif, barre d'outil ----------
  // indices disponibles : ceux de l'expérience, puis (montage du CAP) un réseau de bornes par indice
  const hints = () => {
    const e = B.exp && BAC_EXP.find(x => x.id === B.exp);
    if (e) return e.ind || [];
    const D = B.def && BAC_DEFIS.find(x => x.id === B.def);
    if (D) return D.ind;
    const C = B.cir && CIRCUITS[B.cir];
    if (!C) return [];
    return C.nets.map(n => {
      const c = n[n.length - 1],
        ends = n.slice(0, -1).map(x => {
          const [d, k] = [x.slice(0, x.indexOf('.')), x.slice(x.indexOf('.') + 1)];
          return `la borne ${k} de ${(devOf(d) || { lab: d }).lab}`;
        });
      return `Fil ${bacFilN(c)} : relie ${ends.join(', ')}.`;
    });
  };
  const stepsDone = {};
  const pasOf = id => {
    if (!stepsDone[id]) stepsDone[id] = new Set(((S.bac || {}).pas || {})[id] || []);
    return stepsDone[id];
  };
  let goalSeen = '';
  const savePas = id => {
    S.bac.pas = S.bac.pas || {};
    S.bac.pas[id] = [...pasOf(id)];
    save();
  };
  // une ou plusieurs étapes viennent d'être réussies
  const stepWin = (e, ks) => {
    const dn = pasOf(e.id),
      was = dn.size === e.obs.length;
    ks.forEach(k => dn.add(k));
    savePas(e.id);
    if (!was && dn.size === e.obs.length) {
      const first = !(S.bac.fini || {})[e.id];
      S.bac.fini = { ...(S.bac.fini || {}), [e.id]: 1 };
      paNote(1);
      if (first) bump(true, 15);
      save();
      fxConfetti(stage, 60);
      if (snd) fxSound('win');
      fxBuzz(30);
    } else if (snd) fxSound('ok');
    renderGoal();
    const g = $('#bgoal');
    g.classList.remove('hit');
    void g.offsetWidth;
    g.classList.add('hit');
  };
  let defOk = false;
  const checkPas = () => {
    if (PAN || AT) return;
    const test = f => {
      try {
        return !!f(X);
      } catch (err) {
        return false;
      }
    };
    const e = B.exp && BAC_EXP.find(x => x.id === B.exp);
    if (e) {
      const dn = pasOf(e.id),
        ks = [];
      (BAC_OBS[e.id] || []).forEach((o, k) => {
        if (dn.has(k) || !o.f || !test(o.f)) return;
        if (o.all) for (let j = 0; j < k; j++) if (!dn.has(j)) ks.push(j);
        ks.push(k);
      });
      if (ks.length) stepWin(e, ks);
    }
    const D = B.def && BAC_DEFIS.find(x => x.id === B.def);
    if (D && !defOk && test(D.f)) {
      const bad = D.net ? bacAnalyse(B, sim).filter(r => r.k === 'ko') : [];
      if (bad.length) {
        if (goalSeen !== bad[0].m) jpush('Ça marche, mais ✓ relève une erreur : ' + bad[0].m, 'warn');
        goalSeen = bad[0].m;
        return;
      }
      defOk = true;
      setTimeout(() => defWin(D), 500);
    }
  };
  const defWin = D => {
    const first = !(S.bac.def || {})[D.id];
    S.bac.def = { ...(S.bac.def || {}), [D.id]: 1 };
    paNote(1);
    if (first) bump(true, 30);
    save();
    if (!$('#bac')) return;
    fxConfetti(stage, 70);
    if (snd) fxSound('win');
    fxBuzz(30);
    const nx = bacDefNext(D.id);
    sheet(
      `<div class="cab-win"><b>Défi réussi !</b><span>${esc(D.t)}${first ? ' · +30 XP' : ''}</span></div><div class="bac-ret"><b>À retenir</b><p>${esc(D.ret)}</p></div><div class="cab-acts">${nx ? `<button class="btn y pa-nx" id="dnx">Défi suivant : ${esc(nx.t)} ›</button>` : ''}<button class="btn" id="dst">Rester sur mon montage</button></div>`,
      r => {
        const b = $('#dnx', r);
        if (b) b.onclick = () => load(bacFromDefi(nx));
        $('#dst', r).onclick = closeSheet;
      }
    );
    renderGoal();
  };
  // carte du haut : une étape à la fois, avec tout ce qu'il faut pour ne pas rester bloqué
  const gRing = (n, m, ok) =>
    `<span class="bg-ring${ok ? ' ok' : ''}" style="--p:${m ? Math.round((n / m) * 100) : 0}"><b>${ok ? ic('okc') : `${n}/${m}`}</b></span>`;
  const gChip = (id, icn, t, k = '') =>
    `<button id="${id}" class="${k}">${icn ? ic(icn) : ''}<span>${t}</span></button>`;
  const renderGoal = () => {
    const e = B.exp && BAC_EXP.find(x => x.id === B.exp),
      C = B.cir && CIRCUITS[B.cir],
      D = B.def && BAC_DEFIS.find(x => x.id === B.def);
    $('#bsub').textContent = PAN
      ? CIRCUITS[PAN.cid].t
      : e
        ? 'Expérience : ' + e.t
        : D
          ? 'Défi : ' + D.t
          : C
            ? 'Montage du CAP : ' + C.t
            : 'Plan libre';
    const g = $('#bgoal');
    if (!PAN && !e && !C && !D) return (g.hidden = true);
    g.hidden = false;
    const Hs = hints(),
      canStep = !!bacSolution(B) || !!(e && e.solP);
    let ring = '',
      cap = '',
      txt = '',
      chips = [],
      more = '',
      full = false;
    if (PAN) {
      ring = `<span class="bg-ring ico${solved ? ' ok' : ''}"><b>${ic(solved ? 'okc' : 'wrench')}</b></span>`;
      cap = solved
        ? 'Panne trouvée'
        : `Appel client${guesses ? ` · ${guesses} essai${guesses > 1 ? 's' : ''}` : ''}`;
      txt = symptom(PAN.f.sym);
      chips = solved
        ? [gChip('pfix', 'wrench', 'Réparer et réessayer', 'y'), gChip('pnx', 'step', 'Panne suivante')]
        : [
            gChip(
              'ppick',
              'target',
              tool === 'pick' ? 'Touche la panne sur la platine' : 'Désigner la panne',
              'y'
            )
          ];
      more =
        '<p>Mets sous tension avec la <b>Main</b>, essaie, mesure… puis touche <b>Désigner</b> et le fil ou l’appareil en défaut.</p>';
    } else if (e) {
      const dn = pasOf(e.id),
        n = e.obs.length,
        O = BAC_OBS[e.id] || [],
        k = e.obs.findIndex((_, i) => !dn.has(i)),
        all = k < 0,
        o = O[k] || {};
      ring = gRing(dn.size, n, all);
      cap = all ? 'Expérience terminée' : `Étape ${k + 1} sur ${n}`;
      txt = all ? e.ret || e.d : e.obs[k];
      full = all;
      if (all) {
        const nx = bacExpNext(e.id);
        chips = [
          nx ? gChip('gnx', 'step', 'Suivante : ' + esc(nx.t), 'y') : '',
          gChip('grd', 'reset', 'Refaire'),
          gChip('bgsol', 'key', 'Solution')
        ];
      } else
        chips = [
          o.t ? gChip('gsh', 'target', 'Montre-moi', 'y') : '',
          o.f ? '' : gChip('gok', 'okc', 'J’ai compris', 'y'),
          Hs.length
            ? gChip('bgi', 'bulb', `Indice${hintN ? ` ${hintN}/${Hs.length}` : ''}`, hintOpen ? 'on' : '')
            : '',
          canStep ? gChip('bgs', 'step', 'Pas à pas') : '',
          gChip('bgsol', 'key', 'Solution'),
          gChip('bgr', 'reset', 'Recommencer')
        ];
      more = `<ol class="bac-steps">${e.obs.map((q, i) => `<li><button class="bst${dn.has(i) ? ' on' : ''}${i === k ? ' cur' : ''}" data-o="${i}" aria-pressed="${dn.has(i)}"><i>${dn.has(i) ? '✓' : i + 1}</i><span>${esc(q)}</span></button></li>`).join('')}</ol><p class="bg-note">Les étapes se cochent toutes seules quand la simulation constate que c’est fait. Tu peux aussi les cocher à la main.</p>`;
    } else if (D) {
      const ok = defOk || (S.bac.def || {})[D.id];
      ring = `<span class="bg-ring ico${ok ? ' ok' : ''}"><b>${ic(ok ? 'okc' : 'flag')}</b></span>`;
      cap = `Défi · ${D.t}`;
      txt = D.d;
      chips = [
        Hs.length
          ? gChip('bgi', 'bulb', `Indice${hintN ? ` ${hintN}/${Hs.length}` : ''}`, hintOpen ? 'on' : 'y')
          : '',
        gChip('gadd', 'plus', 'Matériel'),
        gChip('bgr', 'reset', 'Recommencer'),
        gChip('gdf', 'list', 'Autres défis')
      ];
      more = `<p>${D.net ? 'La réussite est constatée par la simulation, et ✓ Analyser ne doit relever aucune erreur.' : 'La réussite est constatée par la simulation : à toi de choisir le matériel et le câblage.'}</p>`;
    } else {
      ring = `<span class="bg-ring ico${S.wiring[B.cir] ? ' ok' : ''}"><b>${ic(S.wiring[B.cir] ? 'okc' : 'plug')}</b></span>`;
      cap = `${C.t}`;
      txt = C.but;
      chips = [
        gChip('bchk', 'okc', 'Vérifier', 'y'),
        Hs.length
          ? gChip('bgi', 'bulb', `Indice${hintN ? ` ${hintN}/${Hs.length}` : ''}`, hintOpen ? 'on' : '')
          : '',
        canStep ? gChip('bgs', 'step', 'Pas à pas') : '',
        gChip('bgsol', 'key', 'Solution'),
        gChip('bgr', 'reset', 'Recommencer')
      ];
      more =
        '<p>« Vérifier » lance les essais de l’atelier : chaque commande est actionnée et le résultat contrôlé.</p>';
    }
    g.innerHTML = `<button class="bg-row" id="bgt" aria-expanded="${goalOpen}">${ring}<span class="bg-txt"><small>${esc(cap)}</small><b${goalOpen || full ? ' class="all"' : ''}>${esc(txt)}</b></span><span class="bg-chev${goalOpen ? ' up' : ''}">${ic('back')}</span></button>${goalOpen ? `<div class="bg-more">${more}</div>` : ''}<div class="bg-chips" id="bgc">${chips.join('')}</div>${
      hintOpen && hintN && Hs.length
        ? `<div class="bac-hint"><div class="bac-hint-h"><b>Indice ${hintAt + 1}/${Hs.length}</b><span><button id="bhp" aria-label="Indice précédent"${hintAt ? '' : ' disabled'}>‹</button><button id="bhn" aria-label="Indice suivant">›</button><button id="bhx" aria-label="Fermer">${ic('x')}</button></span></div><p>${esc(Hs[hintAt])}</p></div>`
        : ''
    }`;
    const on = (q, f) => {
      const b = $('#' + q, g);
      if (b) b.onclick = f;
    };
    on('bgt', () => {
      goalOpen = !goalOpen;
      renderGoal();
    });
    on('ppick', () => ((tool = tool === 'pick' ? 'main' : 'pick'), renderSub(), renderGoal()));
    on('pfix', repair);
    on('pnx', () => go(() => platine(null, back)));
    on('bchk', runCheck);
    on('gadd', () => openTray());
    on('gdf', () => library('def'));
    on('gsh', () => {
      const dn = pasOf(e.id),
        o = BAC_OBS[e.id][e.obs.findIndex((_, i) => !dn.has(i))];
      if (o) showMe(o.t, o.u);
    });
    on('gok', () => stepWin(e, [e.obs.findIndex((_, i) => !pasOf(e.id).has(i))]));
    on('gnx', () => load(bacFromExp(bacExpNext(e.id))));
    on('grd', () => {
      pasOf(e.id).clear();
      savePas(e.id);
      resetExp();
    });
    // étapes à cocher à la main
    $$('[data-o]', g).forEach(
      b =>
        (b.onclick = () => {
          const k = +b.dataset.o,
            dn = pasOf(e.id);
          if (!dn.has(k)) return stepWin(e, [k]);
          dn.delete(k);
          savePas(e.id);
          renderGoal();
        })
    );
    on('bgr', resetExp);
    on('bgs', stepSol);
    on('bgsol', fullSol);
    on('bgi', () => {
      if (hintOpen && hintAt < hintN - 1) hintAt = hintN - 1;
      else if (hintN < Hs.length) hintAt = hintN++;
      else if (hintOpen) {
        const sol = bacSolution(B);
        if (!sol) return say('Tous les indices sont affichés.' + (D ? '' : ' Il reste la solution.'));
        const df = bacSolDiff(B, sol),
          n = df.add.length + df.fix.length + df.extra.length;
        return say(
          n
            ? `Il reste ${df.add.length} fil(s) à poser, ${df.fix.length} à corriger, ${df.extra.length} en trop. Essaie « Pas à pas ».`
            : 'Ton câblage correspond à la solution !'
        );
      } else hintAt = hintN - 1;
      hintOpen = true;
      renderGoal();
    });
    on('bhp', () => ((hintAt = Math.max(0, hintAt - 1)), renderGoal()));
    on('bhn', () => {
      if (hintAt < hintN - 1) hintAt++;
      else if (hintN < Hs.length) hintAt = hintN++;
      else return say('C’était le dernier indice.');
      renderGoal();
    });
    on('bhx', () => ((hintOpen = false), renderGoal()));
  };
  let hintOpen = false,
    hintAt = 0;
  // ---------- réinitialiser, pas à pas, solution ----------
  const resetExp = () => {
    const e = B.exp && BAC_EXP.find(x => x.id === B.exp),
      D = B.def && BAC_DEFIS.find(x => x.id === B.def);
    if (e) load(bacFromExp(e));
    else if (D) load(bacFromDefi(D));
    else if (B.cir) load(bacFromCircuit(B.cir, B.cirW));
    say('Remis à zéro. La flèche ↶ ramène ton montage.');
  };
  const endsTxt = t => `de ${termLab(t.a.d, t.a.k)} à ${termLab(t.b.d, t.b.k)}`;
  const stepSol = () => {
    solUsed = true;
    const sp = bacSolP(B);
    if (sp.length) {
      const [id, k, v] = sp[0],
        d = devOf(id),
        P = (BAC_PARAMS[d.ty] || []).find(x => x[0] === k);
      mutate(() => {
        d.p[k] = v;
        if (k === 'In' && /\d+ A/.test(d.lab)) d.lab = d.lab.replace(/\d+ A/, v + ' A');
      }, false);
      return jpush(`Pas à pas : ${d.lab}, réglage « ${P ? P[1] : k} » → ${P ? P[3](v) : v}.`, 'ok');
    }
    const sol = bacSolution(B);
    if (!sol)
      return jpush(
        'Rien à câbler ou à régler ici : lis « Solution » pour comprendre ce qui se passe.',
        'info'
      );
    const D = bacSolDiff(B, sol);
    if (D.fix.length) {
      const { i, t, pb } = D.fix[0];
      mutate(() => {
        const w = B.wires[i];
        w.c = t.c;
        w.s = t.s;
        if (t.len) w.len = t.len;
        w.ea = w.eb = 'ok';
      });
      return jpush(
        `Pas à pas : fil ${endsTxt(t)} corrigé (${pb.join(', ')}) → ${bacFilN(t.c)}, ${fr(t.s, 1)} mm².`,
        'ok'
      );
    }
    if (D.extra.length) {
      const w = B.wires[D.extra[0]],
        txt = `de ${endLab(w, 'a')} à ${endLab(w, 'b')}`;
      mutate(() => B.wires.splice(D.extra[0], 1));
      return jpush(
        `Pas à pas : fil ${bacFilN(w.c)} ${txt} retiré (il ne fait pas partie de la solution proposée).`,
        'warn'
      );
    }
    if (D.add.length) {
      const t = D.add[0];
      mutate(() => B.wires.push(bacMkWire(B, t.a, t.b, t.c, t.s, t.len)));
      return jpush(
        `Pas à pas : fil ${bacFilN(t.c)} ${fr(t.s, 1)} mm² posé ${endsTxt(t)}.${D.add.length > 1 ? ` Encore ${D.add.length - 1}.` : ' C’est le dernier !'}`,
        'ok'
      );
    }
    jpush('Ton câblage correspond à la solution. Mets sous tension et essaie !', 'ok');
  };
  const fullSol = () => {
    solUsed = true;
    const e = B.exp && BAC_EXP.find(x => x.id === B.exp),
      sol = bacSolution(B),
      sp = bacSolP(B);
    if (sol || sp.length)
      mutate(() => {
        for (const [id, k, v] of sp) {
          const d = devOf(id);
          d.p[k] = v;
          if (k === 'In' && /\d+ A/.test(d.lab)) d.lab = d.lab.replace(/\d+ A/, v + ' A');
        }
        if (sol) B.wires = sol.map(t => bacMkWire(B, t.a, t.b, t.c, t.s, t.len));
      });
    const what = sol || sp.length;
    sheet(
      `<h3>Solution${e ? ' : ' + esc(e.t) : ''}</h3>${
        what
          ? `<p class="bac-desc">${sol ? 'Le câblage de la solution est posé' : 'Les réglages de la solution sont appliqués'}. Mets sous tension et essaie. La flèche ↶ ramène ton montage.</p>`
          : ''
      }${e && e.ret ? `<div class="bac-ret"><b>À retenir</b><p>${esc(e.ret)}</p></div>` : ''}${
        !e && B.cir ? `<div class="bac-ret"><b>À retenir</b><p>${esc(CIRCUITS[B.cir].but)}</p></div>` : ''
      }`
    );
  };
  // ---------- dépannage sur platine : désigner la panne ----------
  const HINTS = {
    open: 'un fil semble bien posé mais ne fait pas contact : cherche où la tension disparaît.',
    loose: 'un fil fait mal contact : cherche une chute de tension sous charge.',
    swap: 'deux fils sont inversés sur un même appareil.',
    npe: 'regarde où arrivent les fils bleus.',
    burnt: 'un récepteur ne consomme plus rien.',
    hs: 'un contact ne se ferme plus quand on l’actionne.',
    coil: 'une bobine reçoit sa tension mais ne colle pas.',
    isol: 'le différentiel saute dès qu’un appareil est alimenté.'
  };
  const guess = (k, v) => {
    const a = PAN.f.ans;
    guesses++;
    const ok = k === 'w' ? (a.w || []).includes(v) : a.d === v;
    if (ok) {
      solved = true;
      tool = 'main';
      const stp = S.platine || (S.platine = { n: 0, perfect: 0 }),
        stars = guesses === 1 ? 3 : guesses === 2 ? 2 : 1;
      stp.n++;
      if (guesses === 1) stp.perfect++;
      bump(true, guesses === 1 ? 30 : 15);
      save();
      sheet(
        `<div class="cab-win"><b>Bien vu, c'était ça !</b><span>${starsH(stars)} · +${guesses === 1 ? 30 : 15} XP · ${guesses} essai${guesses > 1 ? 's' : ''}</span></div><div class="bac-ret"><b>La panne</b><p>${esc(PAN.f.txt)}</p></div><div class="cab-acts"><button class="btn" id="pfix2">Réparer et réessayer</button><button class="btn y" id="pnx2">Panne suivante ›</button></div>`,
        r => {
          $('#pfix2', r).onclick = repair;
          $('#pnx2', r).onclick = () => go(() => platine(null, back));
        }
      );
      fxConfetti(stage, 60);
      fxSound('win');
      fxBuzz(30);
    } else {
      bump(false, 0);
      fxSound('ko');
      fxBuzz([50, 40, 50]);
      sheet(
        `<h3>Ce n'est pas ça</h3><p class="bac-desc">${guesses} essai${guesses > 1 ? 's' : ''}. Continue tes essais et tes mesures, puis désigne à nouveau.</p>${guesses >= 2 ? `<div class="bac-ret"><b>Indice</b><p>${esc(HINTS[PAN.f.k] || '')}</p></div>` : ''}`
      );
    }
    renderSub();
    renderGoal();
    draw();
  };
  const repair = () => {
    closeSheet();
    const dead = Object.keys((B.flt && B.flt.dev) || {});
    B.flt = null;
    B.wires = bacFromCircuit(PAN.cid, true).wires;
    rebuild();
    if (sim) dead.forEach(id => sim.S.burnt[id] && sim.lampFix(id));
    renderGoal();
    draw();
    jpush(
      'Réparé : la platine est recâblée comme le schéma. Mets sous tension et vérifie que tout fonctionne.',
      'ok'
    );
    say('Réparé ! Remets sous tension pour vérifier.');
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
    if (BO_EX && errs.length) BO_EX.er = String(errs[0]);
    // atelier de câblage : réussite enregistrée et XP (sauf si la solution a été utilisée)
    let rw = '';
    if (AT && B.cir === AT && !errs.length) {
      const first = !S.wiring[AT];
      paNote(solUsed ? 0.5 : 1);
      if (!solUsed) {
        S.wiring[AT] = true;
        const xp = first ? 50 : 10;
        bump(true, xp);
        save();
        rw = `<div class="cab-win"><b>${first ? 'Montage validé !' : 'Encore réussi !'}</b><span>+${xp} XP${first ? ' · nouveau montage dans ta collection' : ''}</span></div>`;
      } else
        rw = `<div class="cab-win sol"><b>Montage conforme</b><span>Tu as utilisé la solution : pas d'XP cette fois. Touche « Recommencer » et refais-le seul pour le valider.</span></div>`;
      const nx = cabNext(AT, opt.list);
      rw += `<div class="cab-acts">${nx ? `<button class="btn pa-nx" id="cnx">Montage suivant : ${esc(CIRCUITS[nx].t)} ›</button>` : ''}<button class="btn ghost" id="cls">${BO_EX ? 'Retour au chantier' : paOn() ? 'Quitter l’atelier' : 'Retour à la liste'}</button></div>`;
    }
    sheet(
      `<h3>Essais de l'atelier : ${esc(C.t)}</h3>${rw}${
        errs.length
          ? `<ul class="bac-res">${errs.map(m => `<li class="ko">${esc(m)}</li>`).join('')}</ul>`
          : '<ul class="bac-res"><li class="ok">Tous les essais passent : montage conforme et fonctionnel.</li></ul>'
      }`,
      r => {
        const nb = $('#cnx', r),
          lb = $('#cls', r);
        if (nb) nb.onclick = () => go(() => cablageOpen(cabNext(AT, opt.list), back, opt.list));
        if (lb) lb.onclick = () => go(back);
      }
    );
    if (!errs.length) {
      fxConfetti(stage, 60);
      fxSound('win');
      fxBuzz(30);
    } else fxSound('ko');
  };
  // ---------- tableau de bord du bas : outil en cours, sélection ou tiroir de matériel ----------
  const setTool = (k, m) => {
    tool = k;
    lastW = '';
    if (m) mm = m;
    selT = null;
    probes = [];
    tray = false;
    if (k !== 'main') sel = null;
    showMeter('');
    renderSub();
    if (PAN) renderGoal();
    draw();
  };
  const swatch = c =>
    `background:${fil(c).c.startsWith('url') ? 'repeating-linear-gradient(45deg,#2e9d57 0 5px,#ffd400 5px 10px)' : fil(c).c}`;
  const selWire = () => (sel && sel.w ? B.wires.findIndex(w => w.id === sel.w) : -1);
  // ligne « en direct » de l'élément sélectionné
  const selLine = () => {
    if (sel.d) {
      const d = devOf(sel.d);
      return d ? bacDevVis(d, bacG(d), sim).line : '';
    }
    const i = selWire();
    if (i < 0) return '';
    const w = B.wires[i],
      I = bacWireI(sim, B, i),
      V = Math.max(bacPot(sim, bacNode(w, 'a')), bacPot(sim, bacNode(w, 'b')));
    return `${fr(w.s, 1)} mm², ${fr(w.len, 1)} m · ${bacWireOpen(w) ? 'pas de contact' : fmtA(I)} · ${Math.round(V)} V${I > BAC_INMAX[w.s] ? ` · DÉPASSE ${BAC_INMAX[w.s]} A` : ''}`.replace(
      /(\d) (mm²|m|mA|A|V)(?![a-zé])/g,
      '$1\u00a0$2'
    );
  };
  const refreshSel = () => {
    const el = $('#bdl');
    if (!el || !sel) return;
    const t = selLine();
    if (el.textContent !== t) el.textContent = t;
  };
  const renderSub = () => {
    $$('#btl [data-tool]').forEach(b =>
      b.setAttribute('aria-pressed', tray ? b.dataset.tool === 'add' : b.dataset.tool === tool)
    );
    const sb = $('#bsb'),
      dk = $('#bdock');
    dk.className = 'bac-dock' + (tray ? ' tray' : '');
    if (tray) return renderTray(sb);
    const wi = selWire();
    if (sel && ((sel.d && !devOf(sel.d)) || (sel.w && wi < 0))) sel = null;
    if (sel && tool === 'main') {
      const d = sel.d && devOf(sel.d),
        w = !d && B.wires[wi];
      sb.innerHTML = `<div class="bd-sel"><span class="bd-th">${d ? bacThumb(d) : `<i style="${swatch(w.c)}"></i>`}</span><span class="bd-tx"><b>${esc(d ? d.lab : `Fil ${bacFilN(w.c)}`)}</b><small id="bdl">${esc(selLine())}</small></span><button id="bdf" class="bd-b" aria-label="Fiche et réglages">${ic('gear')}<span>Fiche</span></button>${
        PAN
          ? ''
          : d
            ? `<button id="bdc" class="bd-b" aria-label="Dupliquer">${ic('copy')}<span>Copier</span></button><button id="bdx" class="bd-b ko" aria-label="Supprimer">${ic('trash')}<span>Retirer</span></button>`
            : `<button id="bdk" class="bd-b" aria-label="Couper le fil">${ic('scis')}<span>Couper</span></button><button id="bdx" class="bd-b ko" aria-label="Supprimer">${ic('trash')}<span>Retirer</span></button>`
      }</div>`;
      $('#bdf').onclick = () => (d ? devSheet(d.id) : wireSheet(selWire()));
      const c = $('#bdc'),
        x = $('#bdx'),
        k = $('#bdk');
      if (c) c.onclick = () => dupDev(d);
      if (k) k.onclick = () => cutWire(selWire(), wGeo(w, selWire()).mid);
      if (x)
        x.onclick = () => {
          const i = selWire();
          sel = null;
          if (d) delDev(d.id);
          else mutate(() => B.wires.splice(i, 1));
          renderSub();
        };
      return;
    }
    if (tool === 'wire') {
      sb.innerHTML = `<div class="bac-cols"><button data-col="auto" aria-pressed="${col === 'auto'}">Auto</button>${FILS.map(f => `<button data-col="${f.k}" aria-pressed="${col === f.k}" aria-label="${esc(f.n)}"><i style="${swatch(f.k)}"></i></button>`).join('')}<span class="bac-sep"></span><button data-sec="auto" aria-pressed="${sec === 'auto'}">Auto</button>${BAC_SECTIONS.map(s => `<button data-sec="${s}" aria-pressed="${sec === s}">${fr(s, 1)}</button>`).join('')}</div><small>${lastW ? `<b>${esc(lastW)}</b> ` : ''}${selT ? `Départ : ${esc(termLabN(selT))}. Touche l'arrivée (ou le vide pour un bout libre).` : `${col === 'auto' ? 'Couleur selon la borne' : esc(fil(col).n)}, ${sec === 'auto' ? 'section selon le disjoncteur' : fr(sec, 1) + ' mm²'} · touche deux bornes, ou glisse de l'une à l'autre.`}</small>`;
      $$('[data-col]', sb).forEach(b => (b.onclick = () => ((col = b.dataset.col), renderSub(), draw())));
      $$('[data-sec]', sb).forEach(
        b => (b.onclick = () => ((sec = b.dataset.sec === 'auto' ? 'auto' : +b.dataset.sec), renderSub()))
      );
    } else if (tool === 'meter') {
      // le multimètre : écran, sélecteur, et ce qu'il faut faire
      const idle = { V: '- - -', R: 'OL', A: '- - -' }[mm];
      sb.innerHTML = `<div class="bm"><div class="bm-lcd" id="bmlcd">${meterTxt || `<span class="bmv">${idle}</span><small>${mm === 'A' ? 'Touche un fil : la pince mesure le courant qui le traverse.' : mm === 'R' ? 'Hors tension : touche deux points pour mesurer la résistance.' : 'Touche deux points (bornes ou bouts nus) : tension entre les deux.'}</small>`}</div><div class="bm-sel">${[
        ['V', 'V', 'Voltmètre'],
        ['R', 'Ω', 'Ohmmètre'],
        ['A', 'A', 'Pince']
      ]
        .map(
          ([k, n, l]) =>
            `<button data-mm="${k}" aria-pressed="${mm === k}" aria-label="${l}"><b>${n}</b><span>${l}</span></button>`
        )
        .join('')}</div></div>`;
      $('#bmlcd').classList.toggle('dan', meterK === 'hv');
      $$('[data-mm]', sb).forEach(
        b =>
          (b.onclick = () => {
            mm = b.dataset.mm;
            probes = [];
            showMeter('');
            renderSub();
            draw();
          })
      );
    } else
      sb.innerHTML = `<p class="bd-tip">${
        {
          main: PAN
            ? 'Touche un appareil pour l’actionner. Appui long : sa fiche.'
            : 'Touche un appareil pour l’actionner, glisse-le pour le déplacer. Glisse d’une borne à une autre pour câbler.',
          cut: 'Touche un fil pour le couper à cet endroit. Les deux bouts restent en place.',
          strip: 'Touche un fil près d’un de ses bouts pour choisir comment il est dénudé et serré.',
          touch:
            'Touche une borne, un bout de fil ou un appareil : on calcule le courant qui te traverse (main-pieds, environ 1 000 Ω).',
          pick: 'Touche le fil ou l’appareil que tu soupçonnes.'
        }[tool] || ''
      }</p>`;
  };
  const termLabN = s => (s.fe ? 'un bout libre' : termLab(s.d, s.k));
  // lecture du multimètre (dans son écran) ou potentiel d'une borne touchée avec la Main (au-dessus)
  let meterK = '';
  const showMeter = (html, k = '') => {
    meterTxt = html;
    meterK = k;
    const m = $('#bmeter'),
      lcd = tool === 'meter' && $('#bmlcd');
    if (lcd && html) {
      lcd.innerHTML = html;
      lcd.classList.toggle('dan', k === 'hv');
      lcd.classList.remove('pop');
      void lcd.offsetWidth;
      lcd.classList.add('pop');
      m.hidden = true;
      return;
    }
    m.hidden = !html || tool === 'meter';
    m.className = 'bac-meter' + (k ? ' dan' : '');
    m.innerHTML = html;
  };

  // ---------- fiches (feuille du bas) ----------
  const sheet = (html, bind) => {
    const sh = $('#bsh');
    if (!sh) return; // écran déjà quitté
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

  // ---------- câblage rapide ----------
  const prots = () => B.devs.filter(x => ['src', 'dj'].includes(x.ty));
  const feedable = d =>
    d.ty !== 'src' && d.ty !== 'dj' && termsOf(d).some(t => t.k === 'L') && termsOf(d).some(t => t.k === 'N');
  const peOf = () => {
    const bar = B.devs.find(x => x.ty === 'bar6' && (x.p || {}).kind === 'pe');
    if (bar) {
      const k = DEV.bar6.t.find(
        k => !B.wires.some(w => ['a', 'b'].some(e => w[e].d === bar.id && w[e].k === k))
      );
      if (k) return { d: bar.id, k };
    }
    const s0 = B.devs.find(x => x.ty === 'src' || x.ty === 'src3');
    return s0 ? { d: s0.id, k: 'PE' } : null;
  };
  // pose phase, neutre et terre entre une protection et un appareil
  const feed = (d, P) => {
    const In = (P.p || {}).In || 16,
      sc = BAC_SECTIONS.find(k => BAC_INMAX[k] >= In) || 10,
      L = P.ty === 'dj' ? '2' : 'L',
      N = P.ty === 'dj' ? '4' : 'N',
      pe = P.ty === 'dj' ? peOf() : { d: P.id, k: 'PE' },
      hasPE = termsOf(d).some(t => t.k === 'PE');
    mutate(() => {
      B.wires.push(bacMkWire(B, { d: P.id, k: L }, { d: d.id, k: 'L' }, 'L', sc));
      B.wires.push(bacMkWire(B, { d: P.id, k: N }, { d: d.id, k: 'N' }, 'N', sc));
      if (hasPE && pe) B.wires.push(bacMkWire(B, pe, { d: d.id, k: 'PE' }, 'PE', sc));
    });
    jpush(`${d.lab} raccordé à ${P.lab} en ${fr(sc, 1)} mm² (phase, neutre${hasPE ? ', terre' : ''}).`);
  };
  // ajoute le même appareil à côté, câblé en parallèle depuis celui-ci (repiquage)
  const repiquer = d => {
    const g = bacG(d),
      nd = JSON.parse(JSON.stringify(d)),
      inW = B.wires.find(w => w.c !== 'PE' && (w.a.d === d.id || w.b.d === d.id)),
      sc = inW ? inW.s : 1.5;
    nd.id = 'D' + B.n++;
    const base = d.lab.replace(/\s*(n° )?\d+$/, '') || bacItem(d).lab;
    let k = 2;
    while (B.devs.some(x => x.lab === `${base} ${k}`)) k++;
    nd.lab = `${base} ${k}`;
    let x = d.x + g.w + 36,
      y = d.y;
    const clash = (x, y) =>
      B.devs.some(
        o => x < o.x + bacG(o).w + 20 && x + g.w + 20 > o.x && y < o.y + bacG(o).h + 70 && y + g.h + 70 > o.y
      );
    for (let k = 0; k < 30 && clash(x, y); k++) {
      x += g.w + 36;
      if (k % 4 === 3) {
        x = d.x;
        y += g.h + 90;
      }
    }
    nd.x = x;
    nd.y = y;
    mutate(() => {
      B.devs.push(nd);
      for (const t of termsOf(d))
        B.wires.push(
          bacMkWire(
            B,
            { d: d.id, k: t.k },
            { d: nd.id, k: t.k },
            { L: 'L', N: 'N', PE: 'PE', FP: 'L2' }[t.k] || 'R',
            sc
          )
        );
    });
    jpush(
      `Repiquage : ${nd.lab} raccordé sur ${d.lab} (${fr(sc, 1)} mm²). Touche ✓ pour compter les points du circuit.`
    );
  };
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
${
  feedable(d)
    ? `<div class="bac-row"><span>Alimenter directement depuis</span><div class="chips">${
        prots()
          .map(x => `<button data-feed="${x.id}">${esc(x.lab)}</button>`)
          .join('') || '<small>Ajoute d’abord un disjoncteur.</small>'
      }</div><small>Pose la phase, le neutre${termsOf(d).some(t => t.k === 'PE') ? ' et la terre' : ''} avec la section adaptée au calibre.</small></div>`
    : ''
}
<div class="bac-acts">${['prise', 'lamp', 'rad', 'lbt'].includes(d.ty) ? `<button class="btn small" id="brep">${ic('plus')} Repiquer ${{ prise: 'une prise', lamp: 'un point lumineux', rad: 'un radiateur', lbt: 'un spot' }[d.ty]}</button>` : ''}<button class="btn small" id="bdup">${ic('copy')} Dupliquer</button><button class="btn small ko" id="bdel">${ic('trash')} Supprimer</button></div>`,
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
        $$('[data-feed]', r).forEach(
          b =>
            (b.onclick = () => {
              closeSheet();
              feed(d, devOf(b.dataset.feed));
            })
        );
        const rp = $('#brep', r);
        if (rp)
          rp.onclick = () => {
            closeSheet();
            repiquer(d);
          };
        const fx = $('#bfix', r);
        if (fx)
          fx.onclick = () => {
            sim.lampFix(id);
            after();
            devSheet(id);
          };
        $('#bdup', r).onclick = () => {
          closeSheet();
          dupDev(d);
        };
        $('#bdel', r).onclick = () => {
          closeSheet();
          sel = null;
          delDev(id);
          renderSub();
        };
      }
    );
  };
  const dupDev = d => {
    const nd = JSON.parse(JSON.stringify(d));
    nd.id = 'D' + B.n++;
    nd.lab = d.lab + ' bis';
    Object.assign(nd, freeSpot(bacG(d), d));
    sel = { d: nd.id };
    mutate(() => B.devs.push(nd));
    renderSub();
    seeDev(nd);
  };
  const delDev = id =>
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
  // un appareil qui vient d'arriver doit se voir
  const seeDev = d => {
    const r = rect(),
      g = bacG(d);
    if (
      d.x < view.x ||
      d.y < view.y ||
      d.x + g.w > view.x + (r.width - 50) / view.z ||
      d.y + g.h > view.y + (r.height - 40) / view.z
    )
      (fit(), draw());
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
          cutWire(i, wGeo(w, i).mid);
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
  // ---------- tiroir de matériel : on touche pour poser, ou on tire l'appareil sur le plan ----------
  const openTray = () => {
    tray = true;
    sel = null;
    showMeter('');
    renderSub();
    draw();
  };
  const closeTray = () => {
    tray = false;
    renderSub();
    draw();
  };
  const renderTray = sb => {
    const G = BAC_CAT[trayG];
    sb.innerHTML = `<div class="bt-h"><div class="bt-c">${BAC_CAT.map((g, i) => `<button data-tg="${i}" aria-pressed="${i === trayG}">${esc(g.g)}</button>`).join('')}</div><button class="bt-b" id="bts" aria-label="Chercher dans tout le matériel">${ic('find')}</button><button class="bt-b" id="btx" aria-label="Fermer le tiroir">${ic('x')}</button></div><div class="bt-r" id="btr">${G.items.map((it, k) => `<button data-ti="${k}">${bacThumb(it)}<span>${esc(it.n)}</span></button>`).join('')}</div>`;
    const act = $('[data-tg][aria-pressed="true"]', sb);
    if (act) act.parentNode.scrollLeft = act.offsetLeft - 40;
    $$('[data-tg]', sb).forEach(b => (b.onclick = () => ((trayG = +b.dataset.tg), renderTray(sb))));
    $('#btx').onclick = closeTray;
    $('#bts').onclick = palette;
    $$('[data-ti]', sb).forEach(b => {
      const it = G.items[+b.dataset.ti];
      let s = null,
        gh = null,
        drop = false;
      const end = e => {
        if (gh) {
          const r = rect(),
            inn =
              e.type === 'pointerup' &&
              e.clientX > r.left &&
              e.clientX < r.right &&
              e.clientY > r.top &&
              e.clientY - 40 < r.bottom;
          gh.remove();
          gh = null;
          if (inn) {
            const g = bacGeo({ ty: it.ty }),
              p = toWorld(e.clientX, e.clientY - 40);
            addDev(it, { x: p.x - g.w / 2, y: p.y - g.h / 2 });
          }
        }
        s = null;
      };
      b.onpointerdown = e => {
        s = { x: e.clientX, y: e.clientY };
        drop = false;
      };
      b.onpointermove = e => {
        if (!s) return;
        const dx = e.clientX - s.x,
          dy = e.clientY - s.y;
        if (!gh && dy < -14 && Math.abs(dy) > Math.abs(dx)) {
          try {
            b.setPointerCapture(e.pointerId);
          } catch (err) {}
          drop = true;
          const g = bacGeo({ ty: it.ty });
          gh = document.createElement('div');
          gh.className = 'bac-ghost';
          gh.style.width = (g.w + 28) * view.z + 'px';
          gh.innerHTML = bacThumb(it);
          $('#bac').append(gh);
        }
        if (gh) gh.style.transform = `translate(${e.clientX}px,${e.clientY - 40}px) translate(-50%,-50%)`;
      };
      b.onpointerup = end;
      b.onpointercancel = end;
      b.onclick = () => {
        if (drop) return (drop = false);
        addDev(it);
      };
    });
  };
  const palette = () => {
    sheet(
      `<h3>Ajouter du matériel</h3><input class="bac-search" id="bps" type="search" placeholder="Chercher : prise, radiateur, Wago, pile…" aria-label="Chercher du matériel">${BAC_CAT.map(
        (g, gi) =>
          `<div class="bac-pg"><h4 class="bac-cat">${esc(g.g)}</h4><div class="bac-pal">${g.items.map((it, k) => `<button data-it="${gi}:${k}" data-q="${esc((it.n + ' ' + it.lab + ' ' + g.g).toLowerCase())}">${bacThumb(it)}<span>${esc(it.n)}</span></button>`).join('')}</div></div>`
      ).join('')}`,
      r => {
        const norm = t =>
          t
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
        $('#bps', r).oninput = e => {
          const q = norm(e.target.value.trim());
          $$('[data-it]', r).forEach(b => (b.hidden = !!q && !norm(b.dataset.q).includes(q)));
          $$('.bac-pg', r).forEach(g => (g.hidden = !$$('[data-it]', g).some(b => !b.hidden)));
        };
        $$('[data-it]', r).forEach(
          b =>
            (b.onclick = () => {
              const [gi, k] = b.dataset.it.split(':').map(Number);
              closeSheet();
              trayG = gi;
              addDev(BAC_CAT[gi].items[k]);
            })
        );
      }
    );
  };
  // première place libre autour du centre de l'écran (en spirale), sans chevaucher un appareil
  const freeSpot = (g, near) => {
    const r = rect(),
      cx = near ? near.x : Math.round((view.x + (r.width - 50) / view.z / 2 - g.w / 2) / 12) * 12,
      cy = near ? near.y : Math.round((view.y + r.height / view.z / 2 - g.h / 2) / 12) * 12,
      clash = (x, y) =>
        B.devs.some(d => {
          const h = bacG(d);
          return x < d.x + h.w + 24 && x + g.w + 24 > d.x && y < d.y + h.h + 72 && y + g.h + 72 > d.y;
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
  const addDev = (it, at) => {
    const g = bacG({ ty: it.ty }),
      p = JSON.parse(JSON.stringify(it.p || {})),
      near = at && { x: Math.round(at.x / 6) * 6, y: Math.round(at.y / 6) * 6 },
      // lâché sur un voisin, l'appareil se décale pour laisser passer les fils
      hit =
        near &&
        B.devs.some(o => {
          const q = bacG(o);
          return (
            near.x < o.x + q.w + 6 &&
            near.x + g.w + 6 > o.x &&
            near.y < o.y + q.h + 34 &&
            near.y + g.h + 34 > o.y
          );
        }),
      pos = near && !hit ? near : freeSpot(g, near);
    const same = B.devs.filter(d => d.ty === it.ty).length,
      lab =
        it.ty === 'src' || it.ty === 'dj'
          ? `${it.lab} ${p.In || 16} A${same ? ' n° ' + (same + 1) : ''}`
          : `${it.lab} ${same + 1}`;
    const nd = { id: 'D' + B.n++, ty: it.ty, lab, p, x: pos.x, y: pos.y };
    mutate(() => B.devs.push(nd), false);
    if (snd) fxSound('pop');
    hl = { t: [nd.id], until: Date.now() + 900 };
    setTimeout(() => draw(), 950);
    if (!at || hit) seeDev(nd);
    draw();
  };
  // menu allégé de l'atelier de câblage
  const atMenu = () => {
    const C = CIRCUITS[AT || PAN.cid];
    sheet(
      `<h3>${esc(C.t)}</h3><p class="bac-desc">${esc(C.but)}</p>
<div class="bac-start">${PAN ? '' : `<button data-go="brief">${ic('info')}<b>Comment faire</b><small>Les 3 étapes du montage</small></button>`}<button data-go="help">${ic('book')}<b>Mode d'emploi</b><small>Tous les outils et les gestes</small></button><button data-go="memo">${ic('schema')}<b>Mémo</b><small>Sections et calibres</small></button><button data-go="calc">${ic('calc')}<b>Calculatrice</b><small>Puissances, chutes…</small></button><button data-go="list">${ic('plug')}<b>Autres montages</b><small>Retour à la liste de l'atelier</small></button></div>
<div class="bac-acts"><button class="btn small" id="bsnd">Son : ${snd ? 'activé' : 'coupé'}</button></div>`,
      r => {
        $$('[data-go]', r).forEach(
          b =>
            (b.onclick = () => {
              const g = b.dataset.go;
              if (g === 'brief') return start();
              if (g === 'help') return help();
              if (g === 'memo') return memo();
              if (g === 'calc') return (closeSheet(), calcOpen());
              go(back);
            })
        );
        $('#bsnd', r).onclick = () => {
          snd = !snd;
          S.bac.snd = snd;
          save();
          atMenu();
        };
      }
    );
  };
  // fiche de départ de l'atelier : le but, le matériel et les 3 étapes
  const atStart = () => {
    const C = CIRCUITS[AT],
      seen = new Set(),
      mat = C.dev.filter(d => !seen.has(d.ty) && seen.add(d.ty)).slice(0, 6);
    S.cabSeen = true;
    save();
    sheet(
      `<div class="cab-brief"><small>${esc(C.cat)} · ${'★'.repeat(C.lvl)}${'☆'.repeat(3 - C.lvl)}</small><h3>${esc(C.t)}</h3><p class="bac-desc">${esc(C.but)}</p>
<div class="cab-mat">${mat.map(d => `<figure>${bacThumb(d)}<figcaption>${esc(d.lab)}</figcaption></figure>`).join('')}</div>
<ol class="cab-steps"><li><i>1</i><span><b>Câble</b> : touche une borne puis une autre, ou glisse de l'une à l'autre. La couleur et la section se choisissent toutes seules (modifiables en bas).</span></li><li><i>2</i><span><b>Essaie</b> : avec l'outil <b>Main</b>, enclenche le disjoncteur et actionne les interrupteurs ou les boutons.</span></li><li><i>3</i><span><b>Valide</b> : touche « Vérifier » : les essais de l'atelier se lancent. Bloqué ? « Indice » ou « Pas à pas » (sans XP si tu prends la solution).</span></li></ol>
<button class="btn y" id="cgo" style="width:100%">C'est parti !</button></div>`,
      r => ($('#cgo', r).onclick = closeSheet)
    );
  };
  const start = () => (AT ? atStart() : null);
  // bibliothèque : expériences, défis, montages du CAP, montages enregistrés
  const library = tab =>
    sheet(`<div class="bib" id="bib"></div>`, () => bacBiblio($('#bib'), { tab, load, cur: B }));
  const menu = () => {
    if (AT || PAN) return atMenu();
    sheet(
      `<h3>Bac à sable</h3>
<div class="bm-grid">
<button data-go="new">${ic('plus')}<b>Plan vide</b><small>Tout construire</small></button>
<button data-go="save">${ic('save')}<b>Enregistrer</b><small>Garder ce montage</small></button>
<button data-go="mes">${ic('list')}<b>Mes montages</b><small>${(S.bac.saves || []).length} enregistré(s)</small></button>
<button data-go="exp">${ic('flask')}<b>Expériences</b><small>${bacFini()}/${BAC_EXP.length} terminées</small></button>
<button data-go="def">${ic('flag')}<b>Défis</b><small>${bacDefN()}/${BAC_DEFIS.length} réussis</small></button>
<button data-go="cap">${ic('plug')}<b>Montages du CAP</b><small>${Object.keys(CIRCUITS).length} schémas</small></button>
<button data-go="memo">${ic('schema')}<b>Mémo</b><small>Sections et calibres</small></button>
<button data-go="calc">${ic('calc')}<b>Calculatrice</b><small>Puissances, chutes…</small></button>
<button data-go="help">${ic('info')}<b>Mode d'emploi</b><small>Outils et gestes</small></button>
</div>
<div class="bac-acts"><button class="btn small" id="bsnd">Son : ${snd ? 'activé' : 'coupé'}</button></div>`,
      r => {
        $$('[data-go]', r).forEach(
          b =>
            (b.onclick = () => {
              const g = b.dataset.go;
              if (g === 'new') return load(bacNew());
              if (g === 'memo') return memo();
              if (g === 'help') return help();
              if (g === 'calc') return (closeSheet(), calcOpen());
              if (g === 'save') return saveSheet();
              library(g);
            })
        );
        $('#bsnd', r).onclick = () => {
          snd = !snd;
          S.bac.snd = snd;
          save();
          menu();
        };
      }
    );
  };
  const saveSheet = () =>
    sheet(
      `<h3>Enregistrer ce montage</h3><div class="bs-prev">${bacMini(B)}</div><div class="bac-saverow"><input id="bsn" placeholder="Nom du montage" maxlength="40" aria-label="Nom du montage"><button class="btn small y" id="bsv2">Enregistrer</button></div>`,
      r => {
        $('#bsv2', r).onclick = () => {
          const n = $('#bsn', r).value.trim() || 'Montage du ' + new Date().toLocaleDateString('fr-FR');
          S.bac.saves = [
            { n, t: Date.now(), B: JSON.parse(JSON.stringify(B)) },
            ...(S.bac.saves || [])
          ].slice(0, 30);
          save();
          library('mes');
        };
      }
    );
  const help = () =>
    sheet(`<h3>Mode d'emploi</h3><ul class="bac-help">
<li><b>Ajouter</b> ouvre le tiroir de matériel : touche un appareil pour le poser, ou tire-le vers le haut jusqu'à l'endroit voulu. Deux doigts pour zoomer, glisse le fond pour te déplacer. Un appareil déplacé s'aligne sur ses voisins.</li>
<li><b>Câbler</b> : glisse d'une borne à une autre (avec presque tous les outils), ou touche deux bornes avec l'outil Câbler. La borne visée grossit : lâche, c'est raccordé. En mode Auto, la couleur suit la borne (bleu pour N, vert-jaune pour PE, orange pour un retour…) et la section suit le calibre du disjoncteur. Lâche dans le vide : le fil garde un bout libre. Plus rapide : dans la fiche d'un appareil, « Alimenter directement depuis » pose phase, neutre et terre, et « Repiquer » ajoute une prise, un point lumineux ou un radiateur câblé en parallèle.</li>
<li><b>Contacts visibles</b> : sous les bornes d'un interrupteur, d'un poussoir ou d'un relais, le trait vert est un contact fermé, le trait gris un contact ouvert. La bobine devient jaune quand elle est alimentée.</li>
<li><b>Couper</b> : touche un fil. Les deux bouts coupés ne sont pas dénudés : avec <b>Dénuder</b>, prépare-les, puis fais glisser chaque bout dans une borne ou une Wago.</li>
<li><b>Dénuder</b> : pour chaque bout, choisis bien dénudé, isolant laissé (pas de contact), trop dénudé (cuivre apparent) ou mal serré (contact qui chauffe).</li>
<li><b>Main</b> : actionne les appareils (disjoncteurs, interrupteurs, poussoirs maintenus, prises…). Ce que tu touches s'affiche en bas avec ses valeurs en direct. La roue dentée ou un appui long ouvre la fiche : réglages, potentiels de chaque borne, courants, explication.</li>
<li><b>Mesurer</b> : voltmètre et ohmmètre entre deux points, pince ampèremétrique sur un fil.</li>
<li><b>Toucher</b> : ta main sur une borne, un bout nu ou une carcasse. Le courant dans le corps est calculé, avec ses effets.</li>
<li>À droite du plan : le <b>Général</b> (vert = sous tension). L'<b>œil</b> entoure de rouge ce qui est à plus de 50 V de la terre. La <b>vague</b> anime les fils parcourus par un courant et affiche sa valeur : les points vont et viennent en alternatif, ils avancent du + vers le − avec une pile (sens conventionnel). Les <b>fils rangés</b> contournent les appareils comme dans un tableau, ou redeviennent souples : le calcul ne change pas. La <b>lune</b> éteint la pièce pour voir ce qui éclaire.</li>
<li><b>Étapes et défis</b> : la simulation coche une étape quand elle constate que c'est fait. « Montre-moi » entoure ce qu'il faut toucher et choisit l'outil.</li>
<li><b>✓ Analyser</b> donne la fiche de chaque circuit (calibre, section, nombre de prises et de points lumineux, appareils) et vérifie le montage (couleurs, terre, coupure de la phase, sections et calibres, différentiel, bouts nus, chute de tension) et fait le contrôle à l'ohmmètre avant la mise sous tension.</li>
<li><b>Menu</b> : expériences guidées, défis, montages du CAP, tes montages enregistrés, la calculatrice et le mémo des sections et calibres.</li>
<li>Calculs : réseau 230/400 V, piles en courant continu, transformateurs de sécurité, fils en cuivre ρ = 0,0225 Ω·mm²/m, corps humain environ 1 000 Ω, différentiels 30 mA, disjoncteurs thermiques et magnétiques.</li></ul>`);
  const memo = () =>
    sheet(
      `<h3>Mémo : circuits du logement</h3><p class="bac-desc">NF C 15-100, conducteurs cuivre. Le disjoncteur protège le câble : on choisit son calibre d'après la section.</p><div class="bac-memo">${BAC_MEMO.map(
        ([a, b, c, d]) =>
          `<div><b>${esc(a)}</b><span>${esc(b)} · ${esc(c)}</span><small>${esc(d)}</small></div>`
      ).join('')}</div>`
    );
  const analyse = () => {
    H.ans.push({
      np: B.devs.filter(d => d.ty === 'prise').length,
      nr: B.devs.filter(d => d.ty === 'rad').length,
      In: Object.fromEntries(B.devs.map(d => [d.id, (d.p || {}).In])),
      minS: Math.min(99, ...B.wires.map(w => w.s))
    });
    checkPas();
    const A = bacAnalyse(B, sim),
      pc = bacPreCheck(B, sim),
      cs = bacCircuits(B).filter(c => c.loads.length);
    sheet(
      `<h3>Analyse du montage</h3>${
        cs.length
          ? `<h4 class="bac-cat">Tes circuits</h4><div class="bac-circs">${cs
              .map(
                c =>
                  `<div class="bac-circ ${c.msgs.some(m => m.k === 'ko') ? 'ko' : c.msgs.some(m => m.k === 'warn') ? 'warn' : 'ok'}"><b>${esc(c.p.lab)}</b><span>${c.In} A · ${c.minS ? fr(c.minS, 1) + ' mm²' : '—'}${c.has30 ? ' · 30 mA' : ' · sans 30 mA'}</span><small>${esc(bacCircDesc(c))}</small></div>`
              )
              .join('')}</div><h4 class="bac-cat">Remarques</h4>`
          : ''
      }<ul class="bac-res">${A.map(r => `<li class="${r.k}">${esc(r.m)}</li>`).join('')}</ul>${
        pc.length
          ? `<h4 class="bac-cat">Contrôle avant mise sous tension (ohmmètre, disjoncteurs ouverts)</h4><ul class="bac-res">${pc.map(r => `<li class="${r.k}">${esc(r.m)}</li>`).join('')}</ul>`
          : ''
      }`
    );
  };
  const journal = () => {
    H.jr = true;
    checkPas();
    $('#bjr').hidden = true;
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
  };
  const load = nb => {
    closeSheet();
    mark();
    B = bacMig(nb);
    goalOpen = false;
    hintN = 0;
    hintAt = 0;
    hintOpen = false;
    probes = [];
    selT = null;
    sel = null;
    hl = null;
    tray = false;
    tool = 'main';
    defOk = false;
    goalSeen = '';
    showMeter('');
    newH();
    rebuild(true);
    prevSnap = bacSnap(sim, B);
    watch();
    persist();
    renderGoal();
    renderSub();
    view = null;
    requestAnimationFrame(() => {
      bacRoutes(B, RC);
      fit();
      draw();
      if (B.def && !B.devs.length) openTray();
    });
    jpush(
      '— ' +
        ((B.exp && BAC_EXP.find(e => e.id === B.exp).t) ||
          (B.cir && CIRCUITS[B.cir].t) ||
          (B.def && 'Défi : ' + BAC_DEFIS.find(d => d.id === B.def).t) ||
          'Plan vide') +
        ' —',
      'info',
      true
    );
  };

  // ---------- actions ----------
  const act = (id, p) => {
    const d = devOf(id),
      T = DEV[d.ty];
    lastAct = id;
    // un réarmement suivi d'un nouveau déclenchement compte comme un deuxième déclenchement
    delete lastTrip[id];
    if ((d.p || {}).idg) delete lastTrip[d.p.idg];
    if (d.ty === 'src' || d.ty === 'src3') {
      sim.breaker(id);
      sound('clac');
    } else if (d.ty === 'lamp')
      return sim.S.burnt[id] && !(PAN && !solved) ? (sim.lampFix(id), after()) : null;
    else if (d.ty === 'qf3' && Object.values(sim.S.fuse[id] || {}).some(Boolean)) sim.fuseFix(id);
    else if (T.act === 'plug') return appSheet(id);
    else if (T.act === 'toggle' || T.act === 'toggle3' || T.act === 'toggle4') {
      sim.toggle(id);
      if (d.ty === 'dj' || d.ty === 'qf3' || d.ty === 'km3m') sound('clac');
    } else if (T.act === 'toggle2') sim.toggle(id, p.x < d.x + bacG(d).w / 2 ? 0 : 1);
    else if (T.act === 'rtt') sim.rtt(id);
    else if (T.act === 'pres') sim.presence(id);
    else return;
    if (snd && !['src', 'src3', 'dj', 'qf3', 'km3m'].includes(d.ty)) fxSound('tick');
    after();
  };
  const general = () => {
    const srcs = B.devs.filter(d => d.ty === 'src' || d.ty === 'src3');
    if (!srcs.length) return say('Pas d’arrivée 230 V sur ce plan : ajoute-la avec +.');
    if (bacAnyOn(sim)) srcs.filter(d => sim.srcOn(d.id)).forEach(d => sim.breaker(d.id));
    else srcs.forEach(d => sim.breaker(d.id));
    lastTrip = {};
    sound('clac');
    after();
  };
  // couleur et section proposées automatiquement (code des couleurs, calibre du disjoncteur)
  const PH_OUT = { src: ['L', 'L1', 'L2', 'L3'], src3: ['L1', 'L2', 'L3'], dj: ['1', '2'], id2: ['1', '2'] };
  const CMD = [
    'sw',
    'sw2',
    'vv',
    'perm',
    'bp',
    'bpnc',
    'minu',
    'det',
    'tl',
    'km',
    'kmi',
    'inv',
    'com3',
    'cjn',
    'linky',
    'rt'
  ];
  const autoCol = (a, b) => {
    const E = [a, b].filter(e => e && e.d).map(e => ({ d: devOf(e.d), k: e.k }));
    if (E.some(e => e.k === 'PE' || (e.d.ty === 'bar6' && (e.d.p || {}).kind === 'pe'))) return 'PE';
    if (E.some(e => e.k === 'N' || (['dj', 'id2'].includes(e.d.ty) && ['3', '4'].includes(e.k)))) return 'N';
    if (E.some(e => e.k === 'FP')) return 'L2';
    if (E.some(e => e.d.ty === 'pile')) return E.some(e => e.k === '-') ? 'L2' : 'C';
    if (E.some(e => e.d.ty === 'src3'))
      return { L2: 'L2', L3: 'L3' }[E.find(e => e.d.ty === 'src3').k] || 'L';
    if (E.some(e => (PH_OUT[e.d.ty] || []).includes(e.k))) return 'L';
    // entre un organe de commande et un récepteur : c'est un retour
    const REC = ['lamp', 'voy', 'prise', 'vmc', 'mvol', 'ce', 'rec', 'rad', 'lbt', 'car', 'm3', 'm3b', 've'];
    if (E.some(e => CMD.includes(e.d.ty) && e.k !== 'N') && E.some(e => REC.includes(e.d.ty))) return 'R';
    if (E.some(e => CMD.includes(e.d.ty) && !['L', 'C', 'A1', 'A2', 'N'].includes(e.k))) return 'R';
    if (E.some(e => e.d.ty === 'trf' || e.d.ty === 'lbt' || e.d.ty === 'car')) return 'R';
    return 'L';
  };
  // une borne déjà câblée impose sa couleur : le même conducteur continue
  const autoColW = (a, b) => {
    const c = autoCol(a, b);
    if (c === 'N' || c === 'PE') return c;
    const S = new Set();
    for (const w of B.wires)
      for (const e of ['a', 'b'])
        for (const E of [a, b])
          if (E && E.d && w[e].d === E.d && w[e].k === E.k && !['N', 'PE'].includes(w.c)) S.add(w.c);
    return S.size === 1 ? [...S][0] : c;
  };
  const autoSec = (a, b) => {
    const ids = [a, b].filter(e => e && e.d).map(e => e.d);
    let In = 0;
    for (const c of bacCircuits(B))
      if (ids.includes(c.p.id) || c.devs.some(d => ids.includes(d.id))) In = Math.max(In, c.In);
    return In ? BAC_SECTIONS.find(k => BAC_INMAX[k] >= In) || 10 : 1.5;
  };
  const connect = (from, to) => {
    if (PAN) return say('Sur la platine, on ne recâble pas : teste, mesure, puis désigne la panne.');
    // from / to : { node, d, k } (borne) · { fe: [i, e] } (bout libre) · { x, y } (point du plan)
    if (
      to.d &&
      to.d.length &&
      devOf(to.d).ty.startsWith('wago') &&
      B.wires.some(w => ['a', 'b'].some(e => w[e].d === to.d && w[e].k === to.k))
    )
      return say('Entrée déjà occupée : un seul fil par entrée de Wago.');
    if (from.fe && to.fe)
      return say('Deux bouts ne se raccordent pas en les torsadant : passe par une Wago ou une borne.');
    if (snd) fxSound('pop');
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
        const c = col === 'auto' ? autoColW(a, b) : col,
          sc = sec === 'auto' ? autoSec(a, b) : sec,
          w = bacMkWire(B, a, b, c, sc);
        B.wires.push(w);
        jpush(
          `Fil ${bacFilN(c)} ${fr(sc, 1)} mm² (${fr(w.len, 1)} m) : ${endLab(w, 'a')} → ${endLab(w, 'b')}.`,
          'info',
          true
        );
        // le fil posé reste sélectionné : sa couleur et sa section se lisent, et se changent, en bas
        sel = { w: w.id };
        lastW = `Posé : fil ${bacFilN(c)} ${fr(sc, 1)} mm².`;
      }
    });
    selT = null;
    renderSub();
  };
  const cutWire = (i, p) => {
    const w = B.wires[i],
      G = wGeo(w, i),
      t = Math.max(0.06, Math.min(0.94, nearT(G, p))),
      p1 = G.at(Math.max(0.01, t - Math.min(0.12, 14 / G.L))),
      p2 = G.at(Math.min(0.99, t + Math.min(0.12, 14 / G.L))),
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
    const [ti, tk] = [node.split('.')[0], node.split('.')[1]],
      U2 = /^S[12]$/.test(tk) && (devOf(ti) || {}).ty === 'trf' ? sim.V(ti + '.S1', ti + '.S2') : 0,
      r = sim.touchAt(node),
      b = bacBody(r.mA),
      mA = r.mA < 1 ? fr(r.mA, 1) : Math.round(r.mA);
    H.touch.push({ n: node, mA: r.mA, U2 });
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
  // « L – N · Lampe » ou « L (Disjoncteur) – 1 (Interrupteur) »
  const duo = (a, b) => {
    const q = n => {
        const j = n.indexOf('.'),
          d = devOf(n.slice(0, j));
        return d ? { k: n.slice(j + 1), n: d.lab, id: d.id } : { k: 'bout libre', n: '', id: n };
      },
      x = q(a),
      y = q(b),
      f = z => z.k + (z.n ? ` (${z.n})` : '');
    return x.id === y.id && x.n ? `${x.k} – ${y.k} · ${x.n}` : `${f(x)} – ${f(y)}`;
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
      if (snd) fxSound('tick');
      if (mm === 'V') {
        const U = sim.V(a.n, b.n);
        H.meas.push({ m: 'V', a: a.n, b: b.n, v: U });
        showMeter(
          `<span class="bmv">${U < 1 ? fr(U, 2) : U < 100 ? fr(U, 1) : Math.round(U)} V</span><small>${esc(duo(a.n, b.n))}${U > 50 ? ' · au-delà de 50 V : dangereux (local sec)' : ''}</small>`,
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
          `<span class="bmv">${R > 1e6 ? 'OL' : R < 1 ? fr(R, 3) + ' Ω' : R < 1000 ? fr(R, 1) + ' Ω' : fr(R / 1000, 1) + ' kΩ'}</span><small>${R > 1e6 ? 'circuit ouvert : pas de continuité' : R < 1 ? 'continuité : les deux points sont reliés' : 'un récepteur (ou une résistance) entre les deux points'} · ${esc(duo(a.n, b.n))}</small>`
        );
      }
    }
    draw();
    checkPas();
  };

  // ---------- gestes ----------
  const ptrs = new Map();
  let drag = null,
    pinch = null,
    longT = null;
  // bulle au-dessus du doigt pendant qu'on tire un fil
  const bubble = (html, x, y) => {
    const b = $('#bbub');
    b.hidden = !html;
    if (!html) return;
    const r = stage.getBoundingClientRect();
    b.innerHTML = html;
    b.style.left = Math.max(80, Math.min(r.width - 80, x - r.left)) + 'px';
    b.style.top = Math.max(26, y - r.top - 58) + 'px';
  };
  const stopLong = () => (clearTimeout(longT), (longT = null));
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
  // entre plusieurs fils côte à côte, on prend le plus proche du doigt
  const nearW = (h, p) => {
    if (h.k !== 'w') return h;
    let bi = h.i,
      bd = Infinity;
    B.wires.forEach((w, i) => {
      const G = wGeo(w, i),
        q = G.at(nearT(G, p)),
        dd = Math.hypot(q.x - p.x, q.y - p.y);
      if (dd < bd - 0.01) {
        bd = dd;
        bi = i;
      }
    });
    return { k: 'w', i: bi };
  };
  const endSpec = h => (h.k === 't' ? { node: h.node, d: h.d, k: h.k2 } : { fe: [h.i, h.e] });
  svg.onpointerdown = e => {
    try {
      svg.setPointerCapture(e.pointerId);
    } catch (err) {}
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // la bulle s'efface dès qu'on reprend la main
    if (jAt && Date.now() - jAt > 500) $('#bjr').hidden = true;
    if (ptrs.size === 2) {
      const [p, q] = [...ptrs.values()];
      if (pressed) (sim.release(pressed), (pressed = null));
      stopLong();
      drag = null;
      preview = null;
      mag = null;
      dragging = false;
      guides = [];
      bubble('');
      pinch = {
        d0: Math.hypot(p.x - q.x, p.y - q.y),
        z0: view.z,
        w: toWorld((p.x + q.x) / 2, (p.y + q.y) / 2)
      };
      return;
    }
    const h = nearW(hitOf(e.target), toWorld(e.clientX, e.clientY));
    drag = {
      h,
      sx: e.clientX,
      sy: e.clientY,
      moved: false,
      w0: toWorld(e.clientX, e.clientY),
      v0: { ...view }
    };
    if (tool === 'main' && h.k === 'd' && DEV[devOf(h.d).ty].act === 'push') {
      pressed = lastAct = h.d;
      sim.press(h.d);
      if (snd) fxSound('tick');
      after();
    } else if (tool === 'main' && ['d', 'w'].includes(h.k))
      longT = setTimeout(() => {
        longT = null;
        if (!drag || drag.moved) return;
        drag = null;
        ptrs.clear();
        fxBuzz(15);
        if (h.k === 'd') devSheet(h.d);
        else wireSheet(h.i);
      }, 520);
  };
  svg.onpointermove = e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size === 2) {
      const [p, q] = [...ptrs.values()],
        r = rect();
      view.z = Math.max(0.25, Math.min(3, (pinch.z0 * Math.hypot(p.x - q.x, p.y - q.y)) / pinch.d0));
      auto = false;
      view.x = pinch.w.x - ((p.x + q.x) / 2 - r.left) / view.z;
      view.y = pinch.w.y - ((p.y + q.y) / 2 - r.top) / view.z;
      return setVB();
    }
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 7) return;
    const h = drag.h,
      w = toWorld(e.clientX, e.clientY);
    if (!drag.moved) {
      stopLong();
      drag.moved = true;
      dragging = true;
      if (pressed) (sim.release(pressed), (pressed = null), after());
      if (h.k === 'd' || h.k === 'g' || h.k === 'fe') {
        mark();
        if (h.k === 'g') h.k = 'd';
        if (h.k === 'd') {
          const d = devOf(h.d);
          drag.o = { x: d.x, y: d.y };
        }
      }
    }
    if (h.k === 'd') {
      const d = devOf(h.d);
      d.x = Math.round((drag.o.x + w.x - drag.w0.x) / 6) * 6;
      d.y = Math.round((drag.o.y + w.y - drag.w0.y) / 6) * 6;
      // alignement magnétique sur le bord gauche, le milieu ou le haut d'un voisin
      const g = bacG(d);
      guides = [];
      let gx = null,
        gy = null;
      for (const o of B.devs) {
        if (o === d) continue;
        const q = bacG(o),
          dl = o.x - d.x,
          dm = o.x + q.w / 2 - d.x - g.w / 2,
          dt = o.y - d.y;
        for (const [v, m] of [
          [dl, 0],
          [dm, 1]
        ])
          if (Math.abs(v) < 9 && (!gx || Math.abs(v) < Math.abs(gx.v))) gx = { v, o, q, m };
        if (Math.abs(dt) < 9 && (!gy || Math.abs(dt) < Math.abs(gy.v))) gy = { v: dt, o, q };
      }
      if (gx) {
        d.x += gx.v;
        const x = gx.m ? d.x + g.w / 2 : d.x;
        guides.push({
          x1: x,
          x2: x,
          y1: Math.min(d.y, gx.o.y) - 14,
          y2: Math.max(d.y + g.h, gx.o.y + gx.q.h) + 14
        });
      }
      if (gy) {
        d.y += gy.v;
        guides.push({
          y1: d.y,
          y2: d.y,
          x1: Math.min(d.x, gy.o.x) - 14,
          x2: Math.max(d.x + g.w, gy.o.x + gy.q.w) + 14
        });
      }
      draw();
    } else if (h.k === 'fe') {
      const W = B.wires[h.i],
        t = termAt(w),
        was = mag && mag.node;
      mag = t;
      if (t && t.node !== was && snd) fxSound('tick');
      W[h.e] = t ? { x: t.x, y: t.y } : { x: Math.round(w.x), y: Math.round(w.y) };
      bubble(
        t ? `<b>${esc(t.k)}</b> ${esc(devOf(t.d).lab)}` : '<small>Glisse jusqu’à une borne</small>',
        e.clientX,
        e.clientY
      );
      draw();
    } else if (h.k === 't' && tool !== 'cut' && tool !== 'strip') {
      const T = allTerms().find(t => t.node === h.node),
        t = PAN ? null : termAt(w, h.node),
        was = mag && mag.node;
      mag = t;
      if (t && t.node !== was) {
        if (snd) fxSound('tick');
        fxBuzz(8);
      }
      const c = col === 'auto' ? autoColW({ d: T.d, k: T.k }, t ? { d: t.d, k: t.k } : null) : col;
      preview = {
        a: { x: T.x, y: T.y, s: bacG(devOf(T.d)).term[T.k].s === 'b' ? 1 : -1 },
        b: t
          ? { x: t.x, y: t.y, s: bacG(devOf(t.d)).term[t.k].s === 'b' ? 1 : -1 }
          : { x: w.x, y: w.y, s: 0 },
        c
      };
      bubble(
        t
          ? `<i style="${swatch(c)}"></i><b>${esc(t.k)}</b> ${esc(devOf(t.d).lab)}`
          : `<i style="${swatch(c)}"></i>Depuis <b>${esc(T.k)}</b> ${esc(devOf(T.d).lab)}`,
        e.clientX,
        e.clientY
      );
      draw();
    } else {
      auto = false;
      view.x = drag.v0.x - (e.clientX - drag.sx) / view.z;
      view.y = drag.v0.y - (e.clientY - drag.sy) / view.z;
      setVB();
    }
  };
  const up = e => {
    ptrs.delete(e.pointerId);
    stopLong();
    if (pinch) {
      if (ptrs.size < 2) pinch = null;
      return;
    }
    if (!drag) return;
    const h = drag.h,
      p = toWorld(e.clientX, e.clientY),
      moved = drag.moved,
      aim = mag;
    drag = null;
    dragging = false;
    mag = null;
    bubble('');
    if (guides.length) guides = [];
    if (pressed) {
      sim.release(pressed);
      pressed = null;
      after();
    }
    if (!moved) return tap(h, p);
    if (h.k === 'd') {
      persist();
      draw();
    } else if (h.k === 'fe') {
      const t = aim;
      if (t) {
        connect({ fe: [h.i, h.e] }, t);
      } else persist();
      draw();
    } else if (h.k === 't' && preview) {
      preview = null;
      const t = aim;
      if (PAN) connect();
      else if (t && t.node !== h.node) connect(endSpec(h), t);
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
    if (tool === 'pick') {
      if (solved) return say('Panne trouvée : répare ou passe à la suivante.');
      if (h.k === 'd' || h.k === 'g') return guess('d', h.d);
      if (h.k === 'w') return guess('w', B.wires[h.i].fi != null ? B.wires[h.i].fi : -1);
      return say("Touche le fil ou l'appareil que tu soupçonnes.");
    }
    if (tool === 'main') {
      if (h.k === 'g') return devSheet(h.d);
      if (h.k === 'd') {
        sel = { d: h.d };
        showMeter('');
        tray = false;
        act(h.d, p);
        renderSub();
        return draw();
      }
      if (h.k === 'w') {
        sel = { w: B.wires[h.i].id };
        showMeter('');
        tray = false;
        renderSub();
        return draw();
      }
      if (h.k === 't') {
        const v = bacPot(sim, h.node);
        if (tray) closeTray();
        return showMeter(
          `<span class="bmv">${Math.round(v)} V</span><small>${esc(termLab(h.d, h.k2))} par rapport à la terre${v > 50 ? ' · dangereux au toucher' : ''}</small>`,
          v > 50 ? 'hv' : ''
        );
      }
      if (h.k === 'fe') return wireSheet(h.i, h.e);
      sel = null;
      showMeter('');
      renderSub();
      return draw();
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
      return say('Touche un fil pour le couper.');
    }
    if (tool === 'strip') {
      if (h.k === 'fe') return wireSheet(h.i, h.e);
      if (h.k === 'w') {
        const G = wGeo(B.wires[h.i], h.i);
        return wireSheet(h.i, nearT(G, p) < 0.5 ? 'a' : 'b');
      }
      return say('Touche un fil près du bout à préparer.');
    }
    if (tool === 'meter') {
      if (mm === 'A') {
        if (h.k !== 'w') return say('Pince ampèremétrique : touche un fil.');
        const w = B.wires[h.i],
          I = bacWireI(sim, B, h.i);
        H.meas.push({ m: 'A', a: bacNode(w, 'a'), b: bacNode(w, 'b'), v: I });
        if (snd) fxSound('tick');
        showMeter(
          `<span class="bmv">${fmtA(I)}</span><small>pince sur le fil ${esc(bacFilN(w.c))} (${esc(endLab(w, 'a'))} → ${esc(endLab(w, 'b'))})${I > BAC_INMAX[w.s] ? ' · plus que les ' + BAC_INMAX[w.s] + ' A admis pour ' + fr(w.s, 1) + ' mm²' : ''}</small>`,
          I > BAC_INMAX[w.s] ? 'hv' : ''
        );
        checkPas();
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
          return say('Ce bout est encore isolé : la pointe ne touche pas le cuivre.');
        return probeAt(bacNode(w, h.e), bacEndPos(B, w, h.e), 'un bout libre');
      }
      return say('Touche une borne ou un bout de fil nu.');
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
        if (d.ty === 'rad')
          return jpush(
            `${d.lab} est de classe II (double isolation) : pas de masse à relier à la terre, rien ne passe en touchant son enveloppe.`,
            'ok'
          );
        return jpush(
          `${d.lab} est en matière isolante : pas de masse métallique à toucher. Touche une de ses bornes pour un contact direct.`,
          'info'
        );
      }
    }
  };

  // ---------- boutons ----------
  $('#bcn').onclick = () => carnetOpen();
  $('#bq').onclick = () => {
    clearInterval(timer);
    clearTimeout(persistT);
    if (!AT && !PAN) S.bac.cur = B;
    save();
    go(back);
  };
  const travel = (from, to, msg) => {
    if (!from.length) return say(msg);
    to.push(JSON.stringify(B));
    const cir = B.cir,
      id = (B.exp || '') + (B.def || '') + (cir || '');
    B = JSON.parse(from.pop());
    sel = null;
    probes = [];
    if ((B.exp || '') + (B.def || '') + (B.cir || '') !== id) newH();
    rebuild();
    persist();
    renderGoal();
    renderSub();
    after();
  };
  $('#bun').onclick = () => travel(undo, redo, 'Rien à annuler.');
  $('#bre').onclick = () => travel(redo, undo, 'Rien à rétablir.');
  $('#ban').onclick = analyse;
  if (PAN) ['#bun', '#bre', '#ban'].forEach(q => ($(q).style.display = 'none'));
  $('#bmn').onclick = menu;
  $('#bjr').onclick = $('#bjb').onclick = journal;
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
  $('#brg').onclick = () => {
    ranges = S.bac.rg = !ranges;
    save();
    say(ranges ? 'Fils rangés : ils contournent les appareils.' : 'Fils souples : au plus direct.');
    draw();
  };
  $('#bnu').onclick = () => {
    nuit = S.bac.nuit = !nuit;
    save();
    draw();
  };
  $('#bzi').onclick = () => zoomAt(1.25);
  $('#bzo').onclick = () => zoomAt(0.8);
  $('#bfit').onclick = () => (fit(), draw());
  $$('#btl [data-tool]').forEach(
    b =>
      (b.onclick = () => {
        if (b.dataset.tool === 'add') return tray ? closeTray() : openTray();
        setTool(b.dataset.tool);
      })
  );

  // ---------- démarrage ----------
  rebuild(true);
  prevSnap = bacSnap(sim, B);
  watch();
  renderGoal();
  renderSub();
  persist();
  requestAnimationFrame(() => {
    if (!$('#bac')) return;
    bacRoutes(B, RC);
    fit();
    draw();
    if (B.def && !B.devs.length) openTray();
    if (intro) start();
    else if (AT) jpush('Câble, essaie sous tension, puis « Vérifier ». Le menu ☰ rappelle les étapes.');
    else if (PAN)
      jpush('Le montage est déjà câblé. Mets sous tension, essaie, mesure, puis désigne la panne.');
  });
  // la zone change de taille (carte du haut dépliée, tiroir ouvert, écran tourné)
  let rs = 0;
  const seen = () => {
    if (!document.body.contains(svg)) return ob && ob.disconnect();
    if (!view) return;
    // une petite variation (une ligne de texte, le multimètre) ne doit pas faire bouger le montage
    if (!auto || drag || Math.abs(rect().height - hFit) < 90) return setVB();
    cancelAnimationFrame(rs);
    rs = requestAnimationFrame(() => (fit(), draw()));
  };
  const ob = 'ResizeObserver' in window ? new ResizeObserver(seen) : null;
  if (ob) ob.observe(stage);
  else window.addEventListener('resize', seen);
  const timer = setInterval(() => {
    if (!document.body.contains(svg)) return clearInterval(timer);
    if (!sim || dragging) return;
    if (!bacAnyOn(sim) && !Object.values(sim.S.timer).some(t => t > 0)) return;
    sim.tick(0.4);
    after();
  }, 400);
}
