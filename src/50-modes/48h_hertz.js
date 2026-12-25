/**
 * 50 Hertz : une étincelle glisse sur trois sinusoïdes décalées de 120°. On saute de l'une à l'autre, en rythme.
 *
 * Le temps se compte en battements (G.b) : la musique, les pièges et les perles sont calés dessus. HZ_PB points par battement.
 * La piste (T) est échantillonnée tous les huitièmes de battement : A amplitude, ph angle, h harmonique 3, on[k] phase présente.
 * Le générateur trace d'abord un chemin sûr, puis pose les pièges ailleurs : il y a toujours une solution.
 * État enregistré : S.hz = { best, by, mode, pe perles, sk étincelle, ok étincelles gagnées, q questions }.
 */
const HZ_PB = 116,
  HZ_BPM = 120,
  HZ_C = [
    ['#ffae3b', '#ffe3b0'],
    ['#36c9ff', '#c9f1ff'],
    ['#ff5fa8', '#ffd0e4']
  ];
const HZ_M = {
  calme: { n: 'Tranquille', d: 'pour se laisser porter', c: '#2e9e5b', v: 0.8, m: 1.1, dens: 0.7 },
  normal: { n: 'Normal', d: 'le bon tempo', c: '#f0a800', v: 1, m: 1.45, dens: 1 },
  dur: { n: 'Survolté', d: 'tu l’auras voulu', c: '#e0382f', v: 1.2, m: 1.75, dens: 1.25 }
};
const HZ_FOND = [
  ['#1a1450', '#070620', '#6a5cff'],
  ['#0b2b52', '#04101f', '#36c9ff'],
  ['#40124f', '#14051f', '#ff5fa8'],
  ['#0d3f3a', '#041614', '#43e8b0'],
  ['#4a2410', '#190a08', '#ffae3b'],
  ['#2c1a5e', '#0b0620', '#c78bff']
];
/** Étincelles : prix en perles, couleur, traînée. */
const HZ_SK = [
  { n: 'Électron', p: 0, c: '#ffffff', t: 'ligne' },
  { n: 'Braise', p: 400, c: '#ff8a3c', t: 'feu' },
  { n: 'Luciole', p: 900, c: '#d8ff5a', t: 'points' },
  { n: 'Glaçon', p: 1600, c: '#9fe8ff', t: 'ligne' },
  { n: 'Comète', p: 2600, c: '#ffe14a', t: 'feu' },
  { n: 'Plasma', p: 4000, c: '#c78bff', t: 'arc' },
  { n: 'Arc-en-ciel', p: 6500, c: '#ff5fa8', t: 'arc-en-ciel' },
  { n: 'Foudre', p: 10000, c: '#fff6b0', t: 'arc' }
];
const HZ_EV = {
  coup: ['Coupures', 'Une phase s’interrompt : change de courbe avant le trou.'],
  harmo: ['Harmoniques', 'Les alimentations électroniques déforment la sinusoïde. Elle ondule plus vite.'],
  surt: ['Surtension', 'L’amplitude grimpe. Les courbes s’écartent.'],
  perdue: ['Phase perdue', 'Il n’en reste que deux. Un moteur ronflerait, à ta place.'],
  freq: ['La fréquence monte', 'Ailleurs dans le monde, c’est 60 hertz.'],
  serre: ['Phases serrées', 'Tout se croise au milieu : regarde loin devant.'],
  calme: ['Heures creuses', 'Souffle un peu. Ramasse tout.']
};
const hzS = () => S.hz || (S.hz = { best: 0, by: {}, mode: 'normal', pe: 0, sk: 0, ok: [0], q: 1 });
let HZ = null; // la partie en cours, pour les essais automatiques

function hzHome(back = home) {
  const s = hzS();
  app.innerHTML = `<div class="wrap jx" style="--c:#1a1450;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="jx-hero hz"><canvas id="hzd" width="720" height="300" aria-hidden="true"></canvas><h2>50 Hertz</h2><p>Trois phases, une étincelle. <b>Touche à gauche ou à droite</b> pour sauter d’une courbe à l’autre, dans le rythme.</p>${s.best ? `<p>Record : <b>${dNum(s.best)}</b></p>` : ''}</header>
 <div class="rn-modes" role="radiogroup" aria-label="Vitesse">${Object.entries(HZ_M)
   .map(
     ([k, m]) =>
       `<button role="radio" data-md="${k}" style="--mc:${m.c}"><b>${m.n}</b><small>${s.by[k] ? `record ${dNum(s.by[k])}` : m.d}</small></button>`
   )
   .join('')}</div>
 <button class="btn y rn-go" id="go">${ic('lire')} Jouer</button>
 <h2 class="sec">Ton étincelle <small>${dNum(s.pe)} perles</small></h2><div class="hz-sk">${HZ_SK.map(
   (k, i) =>
     `<button data-sk="${i}" aria-pressed="${s.sk === i}" class="${s.ok.includes(i) ? '' : 'no'}" style="--k:${k.c}"><i></i><b>${k.n}</b><small>${s.ok.includes(i) ? (s.sk === i ? 'choisie' : 'à toi') : `${dNum(k.p)} perles`}</small></button>`
 ).join('')}</div>
 <div class="rn-f">Portes à question<div class="rn-seg" id="hzq" style="grid-template-columns:repeat(3,1fr)">${['jamais', 'parfois', 'souvent'].map((n, i) => `<button data-q="${i}" aria-pressed="${s.q === i}">${n}</button>`).join('')}</div></div>${jxExplSeg()}
 <details class="fold"><summary>${ic('info')} Comment on joue</summary><ul class="rn-help"><li><b>Touche à gauche</b> : tu sautes sur la courbe à ta gauche. <b>À droite</b> : sur celle de droite.</li><li>Les perles montrent le bon chemin, et elles jouent la mélodie. Douze de suite : tes points comptent double, puis triple…</li><li>Évite les défauts et les trous dans les courbes. Trois fusibles, et une question pour repartir.</li><li>Aux portes à question, passe par la courbe qui porte la bonne réponse.</li><li>Pourquoi trois courbes ? C’est le vrai triphasé : la même sinusoïde, trois fois, décalée d’un tiers de tour.</li></ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const show = () => $$('[data-md]').forEach(b => b.setAttribute('aria-checked', b.dataset.md === s.mode));
  $$('[data-md]').forEach(b => (b.onclick = () => ((s.mode = b.dataset.md), save(), show())));
  show();
  jxExplBind(app);
  $$('[data-q]').forEach(
    b =>
      (b.onclick = () => {
        s.q = +b.dataset.q;
        save();
        $$('[data-q]').forEach(x => x.setAttribute('aria-pressed', x === b));
      })
  );
  $$('[data-sk]').forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.sk,
          k = HZ_SK[i];
        if (!s.ok.includes(i)) {
          if (s.pe < k.p) return toast(`Encore ${dNum(k.p - s.pe)} perles.`);
          s.pe -= k.p;
          s.ok.push(i);
          jxFx('cadeau');
        }
        s.sk = i;
        save();
        const y = scrollY;
        hzHome(back);
        scrollTo(0, y);
      })
  );
  // décor : le triphasé, qui défile
  const cv = $('#hzd'),
    x = cv.getContext('2d'),
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop = now => {
    if (!cv.isConnected) return;
    if (!calme) requestAnimationFrame(loop);
    const t = now / 1000;
    x.clearRect(0, 0, 720, 300);
    x.globalCompositeOperation = 'lighter';
    x.lineJoin = 'round';
    for (let k = 0; k < 3; k++) {
      const f = u => 150 + 96 * Math.sin(u / 58 - t * 2.4 + (k * 6.2832) / 3);
      for (const [w, a, c] of [
        [22, 0.13, HZ_C[k][0]],
        [9, 0.5, HZ_C[k][0]],
        [3.4, 1, HZ_C[k][1]]
      ]) {
        x.beginPath();
        for (let u = -10; u <= 730; u += 10) x.lineTo(u, f(u));
        x.lineWidth = w;
        x.globalAlpha = a;
        x.strokeStyle = c;
        x.stroke();
      }
    }
    const k = Math.floor(t / 1.6) % 3,
      y = 150 + 96 * Math.sin(420 / 58 - t * 2.4 + (k * 6.2832) / 3),
      g = x.createRadialGradient(420, y, 0, 420, y, 46);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.3, HZ_SK[s.sk].c);
    g.addColorStop(1, '#0000');
    x.globalAlpha = 1;
    x.fillStyle = g;
    x.fillRect(370, y - 50, 100, 100);
    x.globalCompositeOperation = 'source-over';
  };
  requestAnimationFrame(loop);
  $('#go').onclick = () => {
    jxWake();
    go(() => hzGame(s.mode, () => hzHome(back)));
  };
}

function hzGame(mode, back) {
  const sv = hzS(),
    M = HZ_M[mode],
    rec0 = sv.best || 0,
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  app.innerHTML = `<div class="cj-g hz-g" id="hg"><canvas id="hc"></canvas><div class="hz-top"><button class="cj-ib" id="hp" aria-label="Pause">${ic('pause2')}</button><div class="cj-sc"><b id="hs">0</b><small id="hx"></small></div><div class="hz-v" id="hv" aria-label="Fusibles"></div></div>
 <div class="hz-q" id="hq" hidden></div><div class="hz-ev" id="he" hidden></div><div class="hz-aide" id="ha" hidden><span>${ic('back')}<b>Touche ici</b></span><span><b>ou ici</b>${ic('back')}</span></div><div class="rn-ov" id="ho" hidden></div></div>`;
  const E = i => document.getElementById(i),
    root = E('hg'),
    cv = E('hc'),
    x = cv.getContext('2d');
  let W = 390,
    H = 780,
    kk = 1;
  const G = (HZ = {
    b: -3,
    k: 1,
    off: 0,
    hop: 1,
    px: 195,
    st: 'jeu',
    vies: 3,
    sc: 0,
    vu: 0,
    combo: 0,
    mult: 1,
    pe: 0,
    inv: 0,
    slow: 0,
    x2: 0,
    bou: false,
    rate: M.v,
    flash: 0,
    shake: 0,
    parts: [],
    pops: [],
    tr: [],
    obs: [], // { b, k, t:'d'|'p'|'P'|'C'|'X'|'porte', … }
    sec: 0,
    fond: 0,
    vues: [],
    rel: 0,
    cause: '',
    t: 0
  });

  // ============================================================ la piste
  const T = {
    i0: 0,
    A: [],
    ph: [],
    h: [],
    on: [[], [], []],
    n: 0,
    cur: { A: 118, L: 11, h: 0, on: [1, 1, 1] },
    vis: { A: 118, L: 11, h: 0 }
  };
  const Q8 = 8;
  const allonge = b => {
    // prolonge les courbes jusqu'au battement b
    while (T.n / Q8 < b + 1) {
      const c = T.cur,
        v = T.vis;
      v.A += (c.A - v.A) * 0.05;
      v.L += (c.L - v.L) * 0.05;
      v.h += (c.h - v.h) * 0.05;
      T.A.push(v.A);
      T.ph.push((T.ph.length ? T.ph[T.ph.length - 1] : 0) + 6.28319 / (v.L * Q8));
      T.h.push(v.h);
      for (let k = 0; k < 3; k++) T.on[k].push(1);
      T.n++;
    }
  };
  const B0 = 6; // la piste commence six battements avant zéro
  const ix = b => Math.max(0, Math.min(T.n - 2, (b + B0) * Q8));
  const X = (k, b) => {
    const f = ix(b),
      i = Math.floor(f),
      u = f - i,
      A = T.A[i] + (T.A[i + 1] - T.A[i]) * u,
      p = T.ph[i] + (T.ph[i + 1] - T.ph[i]) * u + k * 2.0944,
      h = T.h[i];
    return 195 + A * (Math.sin(p) + h * Math.sin(3 * p));
  };
  const ON = (k, b) => T.on[k][Math.floor(ix(b))];
  const etend = b => allonge(b + B0);

  // ---------- le générateur : un chemin sûr, puis des pièges à côté ----------
  const Gn = { non: -1, b: 0, w: 1, dern: '', q: 0, bonus: 0 };
  /** Courbes voisines de w au battement b (celle de gauche, celle de droite). */
  const voisines = (w, b) => {
    const L = [0, 1, 2].filter(k => ON(k, b)).sort((p, q) => X(p, b) - X(q, b)),
      i = L.indexOf(w);
    return [L[i - 1], L[i + 1]].filter(
      k => k != null && k !== Gn.non && [0.7, 1.4, 2.1, 2.8].every(q => ON(k, b + q))
    );
  };
  const perles = (w, a, b, pas = 0.5) => {
    for (let q = Math.ceil(a / pas - 1e-6) * pas; q < b - 1e-6; q += pas) G.obs.push({ t: 'p', k: w, b: q });
  };
  /** Un piège au battement e : change parfois de courbe, bloque les autres. dur : nombre de courbes bloquées. */
  const piege = (e, dur, bouge) => {
    const h = e - 0.7;
    let w = Gn.w;
    if (Math.random() < bouge) {
      const V = voisines(w, h);
      if (V.length) w = pick(V);
    }
    perles(Gn.w, Gn.b, w === Gn.w ? e : h - 0.2);
    if (w !== Gn.w) perles(w, h + 0.45, e);
    const xs = X(w, e);
    let L = [0, 1, 2].filter(k => k !== w && ON(k, e) && Math.abs(X(k, e) - xs) > 47);
    if (w !== Gn.w && L.includes(Gn.w))
      L = [Gn.w, ...L.filter(k => k !== Gn.w)]; // celle qu'on quitte d'abord
    else L.sort(() => Math.random() - 0.5);
    L.slice(0, dur).forEach(k => G.obs.push({ t: 'd', k, b: e, c: ri(0, 2) }));
    Gn.w = w;
    Gn.b = e;
  };
  /** Un trou dans la courbe k, de a à b. */
  const trou = (k, a, b) => {
    for (let i = Math.floor(ix(a)); i < ix(b); i++) T.on[k][i] = 0;
  };
  const section = () => {
    const n = G.gen++,
      b0 = Gn.b,
      niv = Math.min(10, n * M.dens),
      c = T.cur;
    let ty;
    if (n === 0) ty = 'debut';
    else if (sv.q && Gn.q++ >= (sv.q === 2 ? 1 : 3)) ((ty = 'porte'), (Gn.q = 0));
    else if (n > 3 && n % 5 === 0) ty = 'calme';
    else {
      const L = ['simple', 'simple'];
      if (n > 1) L.push('coup', 'surt');
      if (n > 2) L.push('harmo', 'serre');
      if (n > 3) L.push('perdue', 'freq');
      do ty = pick(L);
      while (ty === Gn.dern && L.length > 2);
    }
    Gn.dern = ty;
    // réglage des courbes
    c.A = ty === 'surt' || ty === 'porte' ? 138 : ty === 'serre' ? 84 : 118;
    c.L = Math.max(
      6.5,
      (ty === 'debut' ? 12 : ty === 'freq' ? 7.4 : ty === 'serre' ? 8.4 : 10.4) - niv * 0.16
    );
    c.h = ty === 'harmo' ? 0.26 : 0;
    const lg = ty === 'debut' ? 24 : ty === 'porte' ? 20 : ty === 'calme' ? 16 : 28,
      fin = b0 + lg;
    etend(fin + 4);
    if (HZ_EV[ty]) G.obs.push({ t: 'ev', b: b0 + 0.5, k: 0, e: ty });
    G.obs.push({ t: 'fond', b: b0, k: 0 });
    if (ty === 'porte') return porte(b0, fin);
    if (ty === 'debut') {
      perles(Gn.w, b0, b0 + 4);
      Gn.b = b0 + 4;
      for (let e = b0 + 7; e < fin - 1; e += 4) piege(e, 1, 0.8);
    } else if (ty === 'calme') {
      for (let e = b0 + 4; e < fin; e += 4) piege(e, 0, 1);
      G.obs.push({ t: pick(['P', 'C', 'X']), k: Gn.w, b: Gn.b + 0.5 });
    } else {
      const pas = niv > 7 ? 2 : niv > 3 ? 2.5 : 3.5,
        dur = niv > 4 ? 2 : niv > 1.5 ? 1 + (Math.random() < 0.5) : 1;
      let perd = -1;
      if (ty === 'perdue') {
        perd = pick([0, 1, 2].filter(k => k !== Gn.w));
        trou(perd, b0 + 5, fin - 3);
        Gn.non = perd; // le chemin sûr n'y passe pas
      }
      let j = 0;
      for (let e = b0 + 4; e < fin - 1; e += Math.round(pas * 2) / 2, j++) {
        if (ty === 'coup' && j % 2) {
          // la courbe où l'on est s'interrompt : il faut partir
          const V = voisines(Gn.w, e - 0.7);
          if (V.length) {
            const a = Gn.w,
              w = pick(V);
            perles(a, Gn.b, e - 0.9);
            trou(a, e, e + 1.6 + Math.random() * 1.2);
            perles(w, e - 0.2, e + 0.5);
            Gn.w = w;
            Gn.b = e + 0.5;
            continue;
          }
        }
        piege(e, dur, 0.72);
      }
      if (++Gn.bonus % 2 === 0) G.obs.push({ t: pick(['P', 'C', 'X']), k: Gn.w, b: Gn.b + 0.5 });
    }
    perles(Gn.w, Gn.b, fin);
    Gn.b = fin;
    Gn.non = -1;
  };
  /** Trois courbes, trois réponses. */
  const POOL = runPool('tout').filter(
    q => q.t.length <= 92 && (q.k === 'vf' || q.a.every(a => a.length <= 18))
  );
  const porte = (b0, fin) => {
    const it = pick(POOL),
      cherche = fin - 5;
    // l'instant où les courbes sont le plus écartées
    let bg = cherche,
      best = 0;
    for (let q = cherche - 2; q < cherche + 3; q += 0.25) {
      const P = [0, 1, 2].map(k => X(k, q)).sort((p, r) => p - r),
        e = Math.min(P[1] - P[0], P[2] - P[1]);
      if (e > best) ((best = e), (bg = q));
    }
    let R0;
    if (it.k === 'vf')
      R0 = [
        ['Vrai', !!it.v],
        ['Faux', !it.v]
      ];
    else {
      const ok = it.a[0],
        autres = it.a.filter(a => a !== ok).sort(() => Math.random() - 0.5);
      R0 = [
        [ok, true],
        [autres[0], false],
        [autres[1], false]
      ];
    }
    const K = [0, 1, 2].sort(() => Math.random() - 0.5);
    if (R0.length === 2) trou(K[2], bg - 1.5, bg + 1);
    G.obs.push(
      { t: 'q', b: b0 + 1, k: 0, it },
      { t: 'porte', b: bg, k: 0, it, r: R0.map(([t, ok], i) => ({ t, ok, k: K[i] })) }
    );
    perles(Gn.w, b0, bg - 4);
    Gn.b = bg + 1.5;
    Gn.w = K[0];
    perles(Gn.w, bg + 0.5, fin);
    Gn.b = fin;
  };
  G.gen = 0;
  etend(8);

  // ============================================================ mesures d'écran
  const taille = () => {
    const r = root.getBoundingClientRect(),
      d = Math.min(2.5, devicePixelRatio || 1);
    kk = Math.min(r.width, 520) / 390;
    W = r.width / kk;
    H = r.height / kk;
    cv.width = Math.round(r.width * d);
    cv.height = Math.round(r.height * d);
    G.d = d * kk;
    G.ox = (W - 390) / 2;
  };
  const YJ = () => H * 0.74;

  // ============================================================ actions
  const saute = d => {
    if (G.st !== 'jeu') return;
    E('ha').hidden = true;
    const b = G.b + 0.16,
      L = [0, 1, 2]
        .filter(k => k !== G.k && ON(k, G.b + 0.3))
        .map(k => [k, (X(k, b) - (G.hop < 1 ? X(G.k, b) : X(G.k, b))) * d])
        .filter(q => q[1] > 3)
        .sort((p, q) => p[1] - q[1]);
    if (!L.length) {
      G.cogne = d * 0.16;
      return;
    }
    G.k = L[0][0];
    G.off = G.px - X(G.k, G.b);
    G.off0 = G.off;
    G.hop = 0;
    jxFx('hop');
    for (let i = 0; i < 6; i++)
      G.parts.push({
        x: G.px,
        y: 0,
        vx: -d * (40 + Math.random() * 90),
        vy: 60 * (Math.random() - 0.3),
        t: 0,
        d: 0.3,
        c: HZ_SK[sv.sk].c,
        r: 2.4
      });
  };
  const pop = (s, c = '#ffe14a', g = 26) => G.pops.push({ s, c, g, t: 0, d: 0.9, x: G.px });
  const vies = () =>
    (E('hv').innerHTML = Array.from(
      { length: 3 },
      (_, i) => `<i class="${i < G.vies ? 'on' : ''}">${ic('fusi')}</i>`
    ).join(''));
  const touche = cause => {
    if (G.inv > 0 || G.st !== 'jeu') return;
    G.combo = 0;
    G.mult = 1;
    G.cause = cause;
    G.inv = 1.5;
    G.flash = 0.7;
    G.shake = 1;
    fxBuzz(60);
    if (G.bou) {
      G.bou = false;
      jxFx('defaut');
      return pop('Protégé !', '#8dffae');
    }
    G.vies--;
    vies();
    jxFx('choc');
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * 6.28,
        v = 90 + Math.random() * 260;
      G.parts.push({
        x: G.px,
        y: 0,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        t: 0,
        d: 0.55,
        c: i % 2 ? '#fff' : '#ff6a4a',
        r: 3
      });
    }
    if (G.vies <= 0) mort();
  };
  /** Passe sur une courbe qui existe, quand la sienne s'arrête. */
  const sauve = () => {
    const L = [0, 1, 2]
      .filter(k => k !== G.k && ON(k, G.b + 0.5))
      .sort((p, q) => Math.abs(X(p, G.b) - G.px) - Math.abs(X(q, G.b) - G.px));
    if (!L.length) return;
    G.k = L[0];
    G.off = G.off0 = G.px - X(G.k, G.b);
    G.hop = 0;
  };
  const NOTE = [0, 2, 4, 7, 9, 7, 4, 2];
  const prend = o => {
    if (o.t === 'p') {
      G.combo++;
      G.pe++;
      const m = Math.min(8, 1 + Math.floor(G.combo / 12));
      if (m > G.mult) {
        jxFx('cree');
        pop('×' + m, '#ffe14a', 40);
      }
      G.mult = m;
      G.sc += 10 * m * (G.x2 > 0 ? 2 : 1);
      jxFx('perle', NOTE[Math.floor(o.b * 2) % 8] + 7 * (G.mult > 3));
      G.parts.push({
        x: X(o.k, o.b),
        y: (G.b - o.b) * HZ_PB,
        vx: 0,
        vy: 0,
        t: 0,
        d: 0.28,
        c: HZ_C[o.k][0],
        r: 13,
        rond: 1
      });
      return;
    }
    jxFx('cadeau');
    if (o.t === 'P') ((G.bou = true), pop('Parafoudre', '#8dffae'));
    else if (o.t === 'C') ((G.slow = 5), pop('Condensateur : ralenti', '#8fe0ff', 22));
    else ((G.x2 = 9), pop('Transformateur : ×2', '#ffe14a', 22));
  };
  const annonce = (t, s) => {
    const e = E('he');
    e.hidden = false;
    e.innerHTML = `<b>${t}</b><span>${s}</span>`;
    e.style.animation = 'none';
    void e.offsetWidth;
    e.style.animation = '';
    clearTimeout(G.te);
    G.te = setTimeout(() => (e.hidden = true), 3600);
  };
  const passePorte = o => {
    E('hq').hidden = true;
    const r = o.r.slice().sort((p, q) => Math.abs(X(p.k, o.b) - G.px) - Math.abs(X(q.k, o.b) - G.px))[0],
      bon = o.r.find(q => q.ok).t;
    rec(o.it, r.ok);
    G.vues.push({ it: o.it, d: r.t, ok: r.ok });
    if (r.ok) {
      G.sc += 400 * G.mult;
      G.combo += 6;
      if (!G.bou && Math.random() < 0.5) G.bou = true;
      pop('Exact ! +' + dNum(400 * G.mult), '#8dffae');
      jxFx('juste');
    } else {
      G.combo = 0;
      G.mult = 1;
      G.flash = 0.35;
      pop('Raté', '#ff9a86');
      jxFx('faux');
    }
    if (jxExplOn(r.ok)) {
      G.st = 'lire';
      jxMuffle(true);
      jxVite(0.6);
      jxExpl(ov, o.it, r.ok, bon, r.t, () => {
        ov('');
        G.st = 'jeu';
        G.inv = Math.max(G.inv, 1);
        jxMuffle(false);
      });
    }
  };

  // ============================================================ écrans
  const ov = t => {
    E('ho').hidden = !t;
    E('ho').innerHTML = t || '';
    E('ho').scrollTop = 0;
  };
  const garde = () => {
    if (G.pe) sv.pe += G.pe - (G.peg || 0);
    G.peg = G.pe;
    save();
  };
  const mort = () => {
    G.st = 'mort';
    G.t0 = G.t;
    E('hq').hidden = E('he').hidden = true;
    jxMus(null);
    jxFx('mort');
    garde();
    setTimeout(() => root.isConnected && apresMort(), 900);
  };
  const apresMort = () => {
    const N = 1 + G.rel;
    ov(
      `<div class="rn-card sv-card sv-mort"><small>${dNum(G.sc)} points</small><h3>Fusibles grillés</h3><p>Arrêté par <b>${G.cause}</b>. ${N > 1 ? `${N} questions sans faute` : 'Une bonne réponse'}, et tu repars d’ici avec trois fusibles.</p><button class="btn y rn-go" id="h1">La question</button><button class="btn" id="h2">Terminer</button></div>`
    );
    E('h2').onclick = fin;
    E('h1').onclick = () => {
      let k = 0;
      const pas = () => {
        const it = pick(runPool('tout'));
        ov(
          `<div class="rn-card sv-card"><h3>${N > 1 ? `Question ${k + 1} sur ${N}` : 'Pour repartir'}</h3>${N > 1 ? `<div class="rn-n">${Array.from({ length: N }, (_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div>` : ''}<div id="hex"></div><div id="hfb"></div></div>`
        );
        R[it.k](it, E('hex'), ok => {
          rec(it, ok);
          jxFx(ok ? 'juste' : 'faux');
          G.vues.push({ it, d: 'question de secours', ok });
          E('hfb').innerHTML =
            `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div>${ok ? `<button class="btn y" id="h1">${k + 1 >= N ? 'Repartir' : 'Suivante'}</button>` : ''}`;
          if (!ok) {
            E('ho').querySelector('.sv-card h3').outerHTML = jxPerdu(
              G.sc,
              rec0,
              ' points',
              'Mauvaise réponse : la partie s’arrête ici.',
              '<button class="btn y" id="h1">Voir mon résultat</button>'
            );
            E('h1').onclick = fin;
            return E('ho').scrollTo({ top: 0, behavior: 'smooth' });
          }
          E('h1').onclick = () => (++k >= N ? relance() : pas());
          E('h1').scrollIntoView({ block: 'nearest' });
        });
      };
      pas();
    };
  };
  const relance = () => {
    ov('');
    G.rel++;
    G.vies = 3;
    G.st = 'jeu';
    G.inv = 3;
    // la voie est libre pour quelques battements
    G.obs = G.obs.filter(o => o.t !== 'd' || o.b > G.b + 8);
    for (let k = 0; k < 3; k++) for (let i = Math.floor(ix(G.b - 1)); i < ix(G.b + 8); i++) T.on[k][i] = 1;
    vies();
    jxMus('hertz');
    jxFx('survolte');
    pop('C’est reparti !', '#ffe14a', 34);
  };
  const fin = () => {
    G.st = 'fin';
    garde();
    const r0 = G.sc > rec0,
      r1 = G.sc > (sv.by[mode] || 0);
    if (r0) sv.best = G.sc;
    if (r1) sv.by[mode] = G.sc;
    save();
    bump(true, Math.min(25, 3 + Math.floor(G.sc / 900)));
    ov(`<div class="rn-card sv-card sv-fin"><small>${M.n}</small><b class="sv-dist">${dNum(G.sc)}</b><p class="${r0 ? 'rec' : ''}">${r0 ? `Nouveau record !${rec0 ? ` L’ancien était de ${dNum(rec0)}.` : ''}` : `Ton record : ${dNum(sv.best)}. Il te manquait ${dNum(sv.best - G.sc)} points.`}</p>
 <div class="sv-st"><span><b>${dNum(G.pe)}</b>perles</span><span><b>${Math.round(Math.max(0, G.b))}</b>battements</span><span><b>${G.vues.filter(v => v.ok).length}</b>bonnes réponses</span></div>
 <button class="btn y rn-go" id="h1">${ic('lire')} Rejouer</button><button class="btn" id="h2">Menu</button>${jxRevoir(G.vues)}</div>`);
    if (r0 && G.sc > 300) {
      jxFx('record');
      fxConfetti(E('ho').querySelector('.sv-dist'), 60);
    }
    E('h1').onclick = () => go(() => hzGame(mode, back));
    E('h2').onclick = () => go(back);
  };
  const pause = () => {
    if (G.st !== 'jeu') return;
    G.st = 'pause';
    jxMuffle(true);
    ov(
      `<div class="rn-card sv-card"><h3>Pause</h3><p>${dNum(G.sc)} points.</p><button class="btn y rn-go" id="h1">Reprendre</button><div class="sv-2"><button class="btn" id="h2">Arrêter</button>${jxBtn('hso')}</div></div>`
    );
    E('h1').onclick = () => (ov(''), (G.st = 'jeu'), (G.inv = Math.max(G.inv, 1.2)), jxMuffle(false));
    E('h2').onclick = fin;
    jxBtnBind(E('hso'), () => 'hertz');
  };
  E('hp').onclick = pause;
  root.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || !E('ho').hidden) return;
    const r = root.getBoundingClientRect();
    saute(e.clientX - r.left < r.width / 2 ? -1 : 1);
  });
  const touches = e => {
    if (!root.isConnected) return removeEventListener('keydown', touches);
    if (e.key === 'ArrowLeft') saute(-1);
    else if (e.key === 'ArrowRight') saute(1);
    else if (e.key === 'Escape') pause();
    else return;
    e.preventDefault();
  };
  addEventListener('keydown', touches);

  // ============================================================ avancer
  const avance = dt => {
    G.t += dt;
    for (const c of ['inv', 'slow', 'x2']) G[c] = Math.max(0, G[c] - dt);
    G.flash = Math.max(0, G.flash - dt * 2);
    G.shake = Math.max(0, G.shake - dt * 2.4);
    G.cogne = (G.cogne || 0) * (1 - Math.min(1, dt * 12));
    if (G.vu !== G.sc) {
      G.vu = Math.min(G.sc, G.vu + Math.max(1, Math.ceil((G.sc - G.vu) * Math.min(1, dt * 9))));
      E('hs').textContent = dNum(G.vu);
    }
    E('hx').textContent = G.mult > 1 || G.x2 > 0 ? `×${G.mult * (G.x2 > 0 ? 2 : 1)}` : '';
    const viv = (L, f) => {
      for (let i = L.length - 1; i >= 0; i--) if (!f(L[i])) L.splice(i, 1);
    };
    viv(G.parts, q => ((q.t += dt), (q.x += q.vx * dt), (q.y += q.vy * dt + (q.rond ? 0 : 0)), q.t < q.d));
    viv(G.pops, q => (q.t += dt) < q.d);
    if (G.st !== 'jeu' && G.st !== 'mort') return;
    // la vitesse monte avec les battements, la musique suit
    const but =
      (M.v + (M.m - M.v) * Math.min(1, Math.max(0, G.b) / 420)) *
      (G.slow > 0 ? 0.68 : 1) *
      (G.st === 'mort' ? 0.25 : 1);
    G.rate += (but - G.rate) * Math.min(1, dt * 3);
    if (Math.abs(G.rate - (G.rv || 1)) > 0.004) jxVite((G.rv = G.rate));
    let db = (dt * HZ_BPM * G.rate) / 60;
    // on se cale doucement sur le battement de la musique
    if (JX_SRC && JX_SRC.k === 'hertz' && JX_SRC.t0 != null) {
      if (G.src !== JX_SRC)
        ((G.src = JX_SRC), (G.sb = Math.max(0, ((JXS.ac.currentTime - JX_SRC.t0) * HZ_BPM * G.rate) / 60)));
      else G.sb += db;
      let e = G.sb - G.b;
      e -= Math.round(e);
      db += Math.max(-db * 0.25, Math.min(db * 0.25, e * 0.1));
    }
    const av = G.b;
    G.b += db;
    while (Gn.b < G.b + 16) section();
    etend(G.b + 12);
    G.sc += Math.floor(G.b) > Math.floor(av) && G.b > 0 && G.st === 'jeu' ? 2 * G.mult : 0;
    // l'étincelle
    if (G.hop < 1) {
      G.hop = Math.min(1, G.hop + dt / 0.13);
      const u = 1 - G.hop;
      G.off = G.off0 * u * u * (3 - 2 * u);
    } else G.off = 0;
    G.px = X(G.k, G.b) + G.off + G.cogne * 40;
    G.tr.push([G.px, G.b]);
    if (G.tr.length > 46) G.tr.shift();
    if (G.st !== 'jeu') return;
    if (G.b > 0 && !ON(G.k, G.b) && G.hop >= 1) {
      touche('une coupure');
      sauve();
    }
    for (let i = 0; i < G.obs.length; i++) {
      const o = G.obs[i];
      if (o.b > G.b + 0.6 || o.fait) continue;
      if (o.t === 'ev') {
        if (o.b <= G.b) ((o.fait = 1), annonce(...HZ_EV[o.e]));
      } else if (o.t === 'fond') {
        if (o.b <= G.b) ((o.fait = 1), G.sec++, (G.fond = G.sec % HZ_FOND.length), (G.fu = 0));
      } else if (o.t === 'q') {
        if (o.b <= G.b) {
          o.fait = 1;
          E('hq').hidden = false;
          E('hq').innerHTML = `<p>${esc(o.it.t)}</p>`;
          jxFx('question');
        }
      } else if (o.t === 'porte') {
        if (o.b <= G.b) ((o.fait = 1), passePorte(o));
      } else {
        const dy = Math.abs(o.b - G.b) * HZ_PB,
          dx = Math.abs(X(o.k, o.b) - G.px);
        if (o.t === 'd') {
          if (dy < 17 && dx < 25 && !G.inv) ((o.fait = 1), touche('un défaut'));
        } else if (dy < (o.t === 'p' ? 22 : 30) && dx < (o.t === 'p' ? 24 : 34)) ((o.fait = 1), prend(o));
        // une perle manquée casse la série, sans plus
        else if (o.t === 'p' && o.b < G.b - 0.25) ((o.fait = 1), (G.combo = Math.max(0, G.combo - 2)));
      }
    }
    G.obs = G.obs.filter(o => o.b > G.b - 3 && !(o.fait && o.t !== 'd' && o.t !== 'porte'));
  };

  // ============================================================ dessiner
  const SPD = cjSprites(84);
  const halo = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const f = c.getContext('2d'),
      g = f.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.3, '#ffffff90');
    g.addColorStop(1, '#ffffff00');
    f.fillStyle = g;
    f.fillRect(0, 0, 64, 64);
    return c;
  })();
  const teinte = {};
  const lueur = c => {
    if (teinte[c]) return teinte[c];
    const q = document.createElement('canvas');
    q.width = q.height = 64;
    const f = q.getContext('2d');
    f.drawImage(halo, 0, 0);
    f.globalCompositeOperation = 'source-in';
    f.fillStyle = c;
    f.fillRect(0, 0, 64, 64);
    return (teinte[c] = q);
  };
  const ET1 = Array.from({ length: 46 }, () => [
    Math.random() * 390,
    Math.random(),
    0.3 + Math.random() * 0.7
  ]);
  G.fu = 1;
  const dessine = () => {
    const f0 = HZ_FOND[G.fond],
      d = G.d,
      yj = YJ(),
      bt = G.b - Math.floor(G.b),
      pou = Math.max(0, 1 - bt * 2.6), // le battement
      s = calme ? 0 : G.shake * 8;
    G.fu = Math.min(1, G.fu + 0.02);
    x.setTransform(d, 0, 0, d, 0, 0);
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, f0[0]);
    g.addColorStop(1, f0[1]);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.translate(G.ox + (Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
    const Yb = b => yj - (b - G.b) * HZ_PB;
    // étoiles et lignes de battement
    x.fillStyle = '#fff';
    for (const [a, b, v] of ET1) {
      x.globalAlpha = 0.18 + 0.3 * v;
      x.fillRect(a, (b * H + G.b * HZ_PB * v * 0.35) % H, 1.6 + v, 2 + v * 5 * G.rate);
    }
    for (let q = Math.ceil(G.b - 2.5); Yb(q) > -20; q++) {
      x.globalAlpha = q % 4 ? 0.07 : 0.17;
      x.fillStyle = f0[2];
      x.fillRect(-60, Yb(q) - 1, 510, q % 4 ? 2 : 3);
    }
    // bords qui battent
    x.globalAlpha = 0.1 + 0.3 * pou;
    x.drawImage(lueur(f0[2]), -95, -60, 150, H + 120);
    x.drawImage(lueur(f0[2]), 335, -60, 150, H + 120);
    // les trois phases
    x.globalCompositeOperation = 'lighter';
    x.lineJoin = x.lineCap = 'round';
    const pas = 0.09,
      b1 = G.b - (H - yj) / HZ_PB - 0.2,
      b2 = G.b + yj / HZ_PB + 0.2,
      ordre = [0, 1, 2].filter(k => k !== G.k).concat(G.k);
    for (const k of ordre) {
      const P = new Path2D();
      let leve = true;
      for (let b = Math.floor(b1 / pas) * pas; b <= b2; b += pas) {
        if (!ON(k, b)) {
          leve = true;
          continue;
        }
        const a = X(k, b),
          c = Yb(b);
        leve ? P.moveTo(a, c) : P.lineTo(a, c);
        leve = false;
      }
      const moi = k === G.k ? 1 : 0.62;
      for (const [l, a, c] of [
        [20 + pou * 8, 0.13, 0],
        [8, 0.42, 0],
        [2.8, 0.95, 1]
      ]) {
        x.globalAlpha = a * moi;
        x.lineWidth = l;
        x.strokeStyle = HZ_C[k][c];
        x.stroke(P);
      }
      // les bouts d'un trou crépitent
      for (let i = Math.floor(ix(b1)); i < ix(b2); i++)
        if (T.on[k][i] !== T.on[k][i + 1]) {
          const b = (i + 1) / Q8 - B0,
            z = 26 + Math.random() * 16;
          x.globalAlpha = 0.9;
          x.drawImage(lueur('#ff6a4a'), X(k, b) - z / 2, Yb(b) - z / 2, z, z);
        }
    }
    // perles et cadeaux
    for (const o of G.obs) {
      if (o.fait && o.t !== 'd') continue;
      const y = Yb(o.b);
      if (y < -40 || y > H + 40) continue;
      if (o.t === 'p') {
        const a = X(o.k, o.b),
          z = 13 + pou * 4;
        x.globalAlpha = 1;
        x.drawImage(lueur(HZ_C[o.k][0]), a - z, y - z, z * 2, z * 2);
        x.fillStyle = '#fff';
        x.beginPath();
        x.arc(a, y, 3.6, 0, 6.283);
        x.fill();
      }
    }
    // la traînée
    const sk = HZ_SK[sv.sk];
    for (let i = 1; i < G.tr.length; i++) {
      const [a0, b0] = G.tr[i - 1],
        [a1, bb] = G.tr[i],
        u = i / G.tr.length;
      x.globalAlpha = u * 0.75;
      x.strokeStyle = sk.t === 'arc-en-ciel' ? `hsl(${(G.t * 200 + i * 9) % 360} 100% 65%)` : sk.c;
      x.lineWidth = u * (sk.t === 'feu' ? 15 : 9);
      if (sk.t === 'points' && i % 3) continue;
      const zz = sk.t === 'arc' ? (Math.random() - 0.5) * 12 : 0;
      x.beginPath();
      x.moveTo(a0, Yb(b0));
      x.lineTo(a1 + zz, Yb(bb));
      x.stroke();
    }
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = 1;
    for (const o of G.obs) {
      const y = Yb(o.b);
      if (y < -60 || y > H + 60) continue;
      if (o.t === 'd') {
        const a = X(o.k, o.b),
          z = 46 + pou * 5;
        x.globalAlpha = o.fait ? 0.35 : 1;
        x.drawImage(SPD.d[o.c][Math.floor(G.t * 11 + o.b * 3) % 8], a - z / 2, y - z / 2, z, z);
        x.globalAlpha = 1;
      } else if ('PCX'.includes(o.t) && !o.fait) {
        const a = X(o.k, o.b),
          c = { P: '#43e88a', C: '#36c9ff', X: '#ffcf1a' }[o.t];
        x.drawImage(lueur(c), a - 38, y - 38, 76, 76);
        x.fillStyle = '#0a1230';
        x.strokeStyle = c;
        x.lineWidth = 3.5;
        x.beginPath();
        x.arc(a, y, 19, 0, 6.283);
        x.fill();
        x.stroke();
        x.beginPath();
        if (o.t === 'P')
          ((x.moveTo(a + 4, y - 11),
          x.lineTo(a - 6, y + 2),
          x.lineTo(a, y + 2),
          x.lineTo(a - 3, y + 11),
          x.lineTo(a + 7, y - 2),
          x.lineTo(a + 1, y - 2)),
            x.closePath());
        else if (o.t === 'C')
          (x.moveTo(a - 12, y),
            x.lineTo(a - 4, y),
            x.moveTo(a - 4, y - 9),
            x.lineTo(a - 4, y + 9),
            x.moveTo(a + 4, y - 9),
            x.lineTo(a + 4, y + 9),
            x.moveTo(a + 4, y),
            x.lineTo(a + 12, y));
        else (x.arc(a - 5, y, 7, 0, 6.283), x.moveTo(a + 12, y), x.arc(a + 5, y, 7, 0, 6.283));
        x.stroke();
      } else if (o.t === 'porte') {
        x.font = '800 15.5px Nunito, sans-serif';
        x.textAlign = 'center';
        const P = o.r
          .map(q => {
            const m = q.t.length > 10 ? flLi(q.t, 10) : [q.t],
              l = Math.max(...m.map(v => x.measureText(v).width)) + 18;
            return { q, m, l, a: Math.max(l / 2 + 3, Math.min(387 - l / 2, X(q.k, o.b))) };
          })
          .sort((p, q) => p.a - q.a);
        // les étiquettes se poussent plutôt que de se chevaucher
        for (let z = 0; z < 6; z++)
          for (let i = 1; i < P.length; i++) {
            const e = (P[i].l + P[i - 1].l) / 2 + 4 - (P[i].a - P[i - 1].a);
            if (e <= 0) continue;
            P[i].a = Math.min(387 - P[i].l / 2, P[i].a + e / 2);
            P[i - 1].a = Math.max(P[i - 1].l / 2 + 3, P[i - 1].a - e / 2);
          }
        for (const { q, m, l, a } of P) {
          const hh = 13 + m.length * 17;
          x.fillStyle = o.fait ? (q.ok ? '#1f9d55' : '#4a2030') : '#fff';
          x.strokeStyle = HZ_C[q.k][0];
          x.lineWidth = 4;
          x.beginPath();
          x.roundRect(a - l / 2, y - hh / 2, l, hh, 13);
          x.fill();
          x.stroke();
          x.fillStyle = o.fait ? '#fff' : '#14204a';
          m.forEach((v, i) => x.fillText(v, a, y - hh / 2 + 19.5 + i * 17));
        }
      }
    }
    // l'étincelle
    if (G.st !== 'fin' && !(G.inv > 0 && Math.floor(G.t * 14) % 2 && G.st === 'jeu')) {
      const z = 30 + pou * 9,
        c = sk.t === 'arc-en-ciel' ? `hsl(${(Math.floor((G.t * 200) / 30) * 30) % 360} 100% 65%)` : sk.c;
      x.globalCompositeOperation = 'lighter';
      x.drawImage(lueur(c), G.px - z, yj - z, z * 2, z * 2);
      x.drawImage(halo, G.px - 17, yj - 17, 34, 34);
      x.globalCompositeOperation = 'source-over';
      if (G.bou) {
        x.strokeStyle = '#8dffae';
        x.lineWidth = 3;
        x.beginPath();
        x.arc(G.px, yj, 25 + Math.sin(G.t * 8) * 2, 0, 6.283);
        x.stroke();
      }
    }
    for (const q of G.parts) {
      const u = 1 - q.t / q.d;
      x.globalAlpha = u;
      if (q.rond) {
        x.strokeStyle = q.c;
        x.lineWidth = 3 * u;
        x.beginPath();
        x.arc(q.x, yj + q.y, q.r + (1 - u) * 22, 0, 6.283);
        x.stroke();
      } else {
        x.fillStyle = q.c;
        x.beginPath();
        x.arc(q.x, yj + q.y, q.r * u + 0.5, 0, 6.283);
        x.fill();
      }
    }
    x.textAlign = 'center';
    for (const q of G.pops) {
      const u = q.t / q.d;
      x.globalAlpha = u > 0.65 ? (1 - u) / 0.35 : 1;
      x.font = `800 ${q.g}px 'Bricolage Grotesque', Nunito, sans-serif`;
      x.lineWidth = 6;
      x.strokeStyle = '#0a0a24';
      const a = Math.max(110, Math.min(280, q.x)),
        y = yj - 66 - u * 46;
      x.strokeText(q.s, a, y);
      x.fillStyle = q.c;
      x.fillText(q.s, a, y);
    }
    x.globalAlpha = 1;
    if (G.flash > 0.02) {
      x.globalAlpha = G.flash * 0.55;
      x.fillStyle = '#ff3a2a';
      x.fillRect(-G.ox - 10, -10, W + 20, H + 20);
      x.globalAlpha = 1;
    }
  };

  let last = 0;
  const boucle = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      if (HZ === G) HZ = null;
      return;
    }
    requestAnimationFrame(boucle);
    const dt = Math.min(0.04, (now - (last || now)) / 1000);
    last = now;
    if (document.hidden) {
      if (G.st === 'jeu') pause();
      return;
    }
    if (G.st !== 'pause' && G.st !== 'lire') avance(dt);
    dessine();
  };
  G.api = { saute, avance, X, ON, Gn };
  const ro = new ResizeObserver(taille);
  taille();
  ro.observe(root);
  vies();
  jxMus('hertz');
  E('ha').hidden = false;
  setTimeout(() => root.isConnected && (E('ha').hidden = true), 5200);
  requestAnimationFrame(boucle);
}
