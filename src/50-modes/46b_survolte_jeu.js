/**
 * Survolté, la course infinie : règles, commandes, écrans (le décor est dans 46a_survolte_monde.js)
 *
 * Trois couloirs : on change de couloir, on saute, on glisse. Éclairs → jauge → mode Survolté (invincible).
 * Une question de temps en temps (portique) offre une surprise ; à zéro vie, une série de questions sans faute réarme.
 * État enregistré : S.run = { best, by, n, mode, cfg, bourse, ten, own, mis, mlv, tuto }.
 */

// t : secondes pour répondre · v0 : vitesse de départ · acc : accélération · qe : secondes entre deux surprises
// base : questions sans faute pour repartir la première fois · dur : une mauvaise porte coûte une vie
const RUN_MODES = {
  calme: {
    n: 'Tranquille',
    d: '4 vies, 16 s par question',
    t: 16,
    vies: 4,
    v0: 13.5,
    acc: 0.65,
    qe: 17,
    base: 2,
    c: '#2e9e5b'
  },
  normal: {
    n: 'Sous tension',
    d: '3 vies, 11 s par question',
    t: 11,
    vies: 3,
    v0: 16,
    acc: 1,
    qe: 15,
    base: 3,
    c: '#f0a800'
  },
  dur: {
    n: 'Survolté',
    d: '3 vies, 7 s, ça décoiffe',
    t: 7,
    vies: 3,
    v0: 19.5,
    acc: 1.35,
    qe: 13,
    base: 4,
    dur: true,
    c: '#e0382f'
  },
  perso: {
    n: 'À ma façon',
    d: 'tu règles tout',
    t: 12,
    vies: 3,
    v0: 16,
    acc: 1,
    qe: 15,
    base: 3,
    c: '#2f7dff'
  }
};
const RUN_COL = ['#2f7dff', '#f39a00', '#e23b86'];
function runS() {
  const s = S.run || (S.run = {});
  // nouvelle course, nouveaux records : l'ancien est gardé de côté
  if (s.v !== 2)
    S.run = {
      v: 2,
      ancien: s.best || 0,
      best: 0,
      by: {},
      n: 0,
      mode: s.mode || 'normal',
      cfg: {},
      bourse: 0,
      ten: 'base',
      own: ['base'],
      mis: [],
      mlv: {}
    };
  return S.run;
}
const runCfg = mode => {
  const m = RUN_MODES[mode],
    c = mode === 'perso' ? runS().cfg : {};
  return {
    mode,
    t: c.t || m.t,
    vies: c.vies || m.vies,
    v0: c.vit ? [13, 16, 20][c.vit - 1] : m.v0,
    acc: c.vit ? [0.6, 1, 1.4][c.vit - 1] : m.acc,
    qe: c.q ? [28, 15, 9][c.q - 1] : m.qe,
    base: m.base,
    dur: c.dur == null ? !!m.dur : c.dur,
    src: c.src || 'tout'
  };
};
/** Questions assez courtes pour être lues en courant. */
function runPool(src) {
  const open = e => isPro() || ORDER.slice(0, FREE.modules).includes(e.m && e.m.id);
  let L = [...ALL, ...(isPro() ? XPALL : [])].filter(
    e =>
      (e.k === 'qcm' && e.t.length <= 105 && e.a.length >= 3 && e.a.every(a => a.length <= 34) && !e.dos) ||
      (e.k === 'vf' && e.t.length <= 105)
  );
  L = L.filter(e => !e.m || open(e));
  if (src === 'err') {
    const W = L.filter(e => S.items[e.id] && S.items[e.id].b < 2 && S.items[e.id].n > S.items[e.id].ok);
    return W.length >= 8 ? W : L;
  }
  const st = STAGES[+src];
  if (src !== 'tout' && st) L = L.filter(e => e.m && st[1].includes(e.m.id));
  return L;
}

const RUN_DIT = {
  menu: [
    'Tu cours ? Moi aussi.',
    'J’ai 400 volts de bonne humeur.',
    'Viens, je ne mords pas. Je pique.',
    'Je t’attends derrière.'
  ],
  coucou: [
    'Attends, tu as oublié ta monnaie !',
    'Tu as pensé à consigner ?',
    'On garde le contact ?',
    'Cours toujours, je suis alternative !',
    'Tu me mets en boule.',
    'J’ai un bon potentiel, tu sais.',
    'C’est par là, la prise ?',
    'Je n’ai aucune résistance face à toi.',
    'Tu manques un peu de terre, non ?',
    'Je fais 50 tours par seconde, et toi ?'
  ],
  choc: [
    'Ça, c’est du contact direct !',
    'Ohm… ça pique ?',
    'Zzzap !',
    'Et ton casque, il sert à quoi ?',
    'Un fusible de moins !'
  ],
  boss: ['À mon tour de jouer !', 'Météo du jour : foudre.', 'Attention à la tête !'],
  bossfin: ['Qui a posé un parafoudre ?!', 'Pfff… j’ai sauté.', 'Je reviendrai. Je suis sinusoïdale.'],
  boost: ['Hé ! C’est MOI, la survoltée !', 'Oh non. Oh non non non.'],
  juste: ['Grrr. Il a lu le cours.', 'Bon, celle-là était facile.', 'Qui t’a soufflé ?'],
  faux: ['Merci pour la mauvaise porte !', 'Relis le chapitre, je t’attends.'],
  mort: ['Et un apprenti bien cuit !', 'Disjoncté ! Ha ha !', 'Tu fais moins le malin.'],
  rearm: ['Quoi ?! Il repart ?', 'Tu as triché. Tu as révisé.']
};
const RUN_MIS = {
  saut: [n => `Saute ${n} obstacles`, [10, 30, 70, 150]],
  gliss: [n => `Glisse sous ${n} obstacles`, [5, 20, 45, 100]],
  ecl: [n => `Ramasse ${n} éclairs`, [120, 400, 900, 2000]],
  dist: [n => `Cours ${dNum(n)} m d’une traite`, [500, 1000, 2000, 4000]],
  porte: [n => `Passe ${n} bonnes portes`, [3, 8, 20, 50]],
  boost: [n => `Déclenche ${n} fois le mode Survolté`, [2, 6, 15, 30]],
  cad: [n => `Ouvre ${n} boîtes surprises`, [3, 10, 25, 60]],
  frole: [n => `Frôle ${n} obstacles`, [3, 10, 25, 60]],
  orage: [n => `Échappe à ${n} orage${n > 1 ? 's' : ''} de la Surtension`, [1, 3, 8, 15]],
  casse: [n => `Pulvérise ${n} obstacles en mode Survolté`, [5, 20, 60, 120]],
  rearm: [n => `Réarme ${n} fois sans faute`, [1, 3, 6, 12]]
};
const misN = m => RUN_MIS[m.k][1][Math.min(3, m.lv)] * (m.lv > 3 ? m.lv - 2 : 1);
const misPrix = m => 40 + 40 * Math.min(5, m.lv);
/** Remplace les missions finies ; il y en a toujours trois. */
function runMis() {
  const s = runS();
  s.mis = (s.mis || []).filter(m => RUN_MIS[m.k] && !m.ok);
  while (s.mis.length < 3) {
    const L = Object.keys(RUN_MIS).filter(k => !s.mis.some(m => m.k === k)),
      mn = Math.min(...L.map(k => s.mlv[k] || 0)),
      k = s.n
        ? pick(L.filter(q => (s.mlv[q] || 0) <= mn + 1))
        : ['saut', 'ecl', 'porte'].find(q => L.includes(q));
    s.mis.push({ k, lv: s.mlv[k] || 0, p: 0 });
  }
  return s.mis;
}

let RUN = null,
  RUN_T = null; // titre gagné pendant la course : la cérémonie attend l'arrivée
IC.pause2 = '<path d="M8 5v14M16 5v14"/>';
IC.veste = '<path d="M8 3l4 3 4-3 5 4-3 4v10H6V11L3 7z"/><path d="M12 6v15"/>';
IC.regl =
  '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>';

function runHome(back = home) {
  runS();
  runMis();
  app.innerHTML = `<div class="sv" id="sv"><div class="sv-3d" id="s3"><div class="l3-load"><i></i>On branche la ville…</div></div>
 <div class="sv-vit" id="svit"></div><div class="sv-rouge" id="srg"></div>
 <div class="sv-hud" id="shud" hidden><button class="sv-ib" id="sp" aria-label="Pause">${ic('pause2')}</button><div class="sv-m"><b id="sm1">0</b><span>m</span></div><div class="sv-e"><b id="se1">0</b>${ic('bolt')}</div>
  <div class="sv-v" id="sv1" aria-label="Vies"></div><div class="sv-pw" id="spw"></div></div>
 <div class="sv-info" id="sif" hidden></div>
 <div class="sv-q" id="sq" hidden><p id="sqt"></p><span class="sv-tm"><i id="sqb"></i></span></div>
 <div class="sv-say z" id="sz" hidden></div><div class="sv-say h" id="sh" hidden></div>
 <div class="sv-hint" id="shi" hidden><i></i><b></b></div>
 <div class="sv-pop" id="spo"></div>
 <button class="sv-boost" id="sb" hidden aria-label="Mode Survolté"><i id="sbr"></i>${ic('bolt')}</button>
 <div class="sv-doors" id="sd" hidden></div>
 <div class="sv-menu" id="sme" hidden></div><div class="rn-ov sv-ov" id="so" hidden></div></div>`;
  const E = id => document.getElementById(id);
  l3Load().then(
    () => {
      if (!E('s3')) return;
      try {
        runGame(back);
      } catch (e) {
        console.error(e);
        E('s3').innerHTML =
          `<div class="l3-load">La 3D n’a pas pu démarrer sur cet appareil.<br><br><button class="btn y" id="srt">Retour</button></div>`;
        E('srt').onclick = () => go(back);
      }
    },
    () => {
      if (!E('s3')) return;
      E('s3').innerHTML =
        `<div class="l3-load">Le moteur 3D n’est pas encore enregistré sur ton appareil. Connecte-toi à Internet une fois, puis reviens.<br><br><button class="btn y" id="srt">Retour</button></div>`;
      E('srt').onclick = () => go(back);
    }
  );
}

function runGame(back) {
  const sv = runS(),
    D = {};
  [
    'sv',
    's3',
    'svit',
    'srg',
    'shud',
    'sp',
    'sm1',
    'se1',
    'sv1',
    'spw',
    'sif',
    'sq',
    'sqt',
    'sqb',
    'sz',
    'sh',
    'shi',
    'spo',
    'sb',
    'sbr',
    'sd',
    'sme',
    'so'
  ].forEach(k => (D[k] = document.getElementById(k)));
  D.s3.innerHTML = '';
  const W = runWorld(D.s3),
    LX = [-2.4, 0, 2.4],
    VUE = 124, // distance générée d'avance
    GR = 39, // gravité et élan : 2 m de haut, 0,64 s
    JV = 12.5;
  W.setHero(sv.ten);
  W.reset(0);
  W.chauffe();
  let cfg = runCfg(sv.mode),
    G = null,
    pool = [],
    bag = [];

  // ============================================================ petits outils
  const pop = (t, c = '') => {
    D.spo.className = 'sv-pop';
    D.spo.textContent = t;
    void D.spo.offsetWidth;
    D.spo.className = 'sv-pop on ' + c;
  };
  const dit = (qui, t, d = 2.4) => {
    const e = qui === 'z' ? D.sz : D.sh;
    e.textContent = t;
    e.hidden = false;
    G.dit[qui] = d;
  };
  const info = (h, c = '', d = 4.2) => {
    D.sif.className = 'sv-info ' + c;
    D.sif.innerHTML = h;
    D.sif.hidden = false;
    G.infoT = d;
  };
  const cours1 = t => {
    const s = String(t || '').split(/(?<=[.!?])\s/)[0];
    return s.length > 120 ? s.slice(0, 117) + '…' : s;
  };
  const draw = () => {
    if (!bag.length) {
      const wk = e => (S.items[e.id] ? (S.items[e.id].b < 2 ? 0 : 2) : 1);
      bag = shuf(pool).sort((a, b) => wk(b) + Math.random() * 2.2 - (wk(a) + Math.random() * 2.2));
    }
    return bag.pop();
  };
  const note = (it, d) => {
    if (!G.miss.some(x => x.it === it)) G.miss.push({ it, d });
  };
  const score = (it, ok) => {
    if (it.id && (ok || !S.items[it.id] || S.items[it.id].b < 2)) rec(it, ok);
    else bump(ok, ok ? 6 : 1);
  };
  const stat = (k, n = 1) => {
    for (const m of sv.mis) {
      if (m.k !== k || m.ok) continue;
      m.p = k === 'dist' ? Math.max(m.p, n) : m.p + n;
      if (m.p >= misN(m)) {
        m.ok = 1;
        m.p = misN(m);
        sv.mlv[k] = m.lv + 1;
        sv.bourse += misPrix(m);
        info(`<b>Mission réussie</b>${RUN_MIS[k][0](misN(m))} · +${misPrix(m)} éclairs`, 'gold', 3.6);
        jxFx('cadeau');
      }
    }
  };

  // ============================================================ nouvelle course
  const neuf = () => ({
    st: 'menu',
    t: 0,
    m: 0,
    cv: 0,
    x: 0,
    y: 0,
    vy: 0,
    sol: 0,
    air: false,
    slide: 0,
    buf: 0,
    dsl: false,
    lane: 1,
    pl: 1,
    laneT: 9,
    n: 3,
    lean: 0,
    vies: cfg.vies,
    max: cfg.vies,
    rearm: 0,
    ecl: 0,
    jus: 0,
    sh: 0,
    inv: 0,
    stun: 0,
    bo: 0,
    fly: 0,
    aim: 0,
    dbl: 0,
    tsc: 1,
    tsT: 1,
    tsF: 0,
    obs: [],
    plat: [],
    bol: [],
    cad: [],
    q: null,
    orage: null,
    cur: 34,
    evAt: 0,
    evi: 0,
    safe: 1,
    zone: 0,
    ok: 0,
    serie: 0,
    miss: [],
    cause: '',
    hints: [],
    dit: { z: 0, h: 0 },
    infoT: 0,
    peek: 9,
    pk: 0,
    surge: 0,
    chain: 0,
    chT: 0,
    dead: 0,
    chute: 0,
    hud: {},
    play: false
  });
  const vide = () => {
    G.obs.forEach(o => W.put(o.t, o.g));
    G.plat.forEach(o => W.put('passerelle', o.g));
    G.cad.forEach(o => W.put('cadeau', o.g));
    W.ARC[2].visible = W.ARC[3].visible = false;
    W.warn.forEach(w => (w.visible = false));
    W.foud.forEach(w => (w.visible = false));
    G.obs = [];
    G.plat = [];
    G.cad = [];
    G.bol = [];
  };
  const vit = () => cfg.v0 + Math.min(14, (G.m / 190) * cfg.acc) + G.rearm * 1.1;
  const dif = () => Math.min(1, (G.m / 2600) * cfg.acc + G.rearm * 0.06 + (cfg.mode === 'dur' ? 0.12 : 0));
  const partir = () => {
    cfg = runCfg(sv.mode);
    pool = runPool(cfg.src);
    bag = [];
    if (G) vide();
    G = RUN = neuf();
    Object.assign(G, { tick, sim, stop, cfg, D, bouge, saute, glisse, boost, W });
    W.reset(0);
    G.st = 'run';
    G.play = true;
    G.cv = 4;
    G.evAt = cfg.v0 * cfg.qe * 0.8;
    G.vueT = 0;
    if (!sv.tuto) {
      ajoute('armoire', 1, 30);
      ajoute('longue', 1, 56);
      ajoute('chemin', 1, 82);
      G.hints = [
        [30, 'Glisse à gauche ou à droite', 'l', () => G.lane !== 1],
        [56, 'Glisse vers le haut : saute', 'u', () => G.air],
        [82, 'Glisse vers le bas : passe dessous', 'd', () => G.slide > 0]
      ];
      G.cur = 104;
      G.evAt += 90;
    }
    D.sme.hidden = true;
    D.so.hidden = true;
    D.shud.hidden = false;
    D.sif.hidden = true;
    hud(true);
    jxWake();
    jxMus('course');
    dit('z', pick(RUN_DIT.coucou), 2.2);
    sv.n++;
    save();
  };

  // ============================================================ génération de la piste
  const ajoute = (t, lane, s) => {
    const o = { t, d: RUN_OBS[t], lane, s, g: W.get(t) };
    o.g.position.set(o.d.w ? 0 : LX[lane], t === 'roule' ? 0.82 : 0, -s);
    if (t === 'caisse' || t === 'touret') o.g.rotation.y = (Math.random() - 0.5) * 0.4;
    G.obs.push(o);
    return o;
  };
  const eclair = (x, y, s) => G.bol.push({ x, y, s });
  const ligne = (lane, s, n, y = 0.95, pas = 1.7) => {
    for (let i = 0; i < n; i++) eclair(LX[lane], y, s + i * pas);
  };
  const boite = (lane, s, y = 1.05) => {
    const g = W.get('cadeau');
    g.position.set(LX[lane], y, -s);
    G.cad.push({ lane, s, y, g });
  };
  // un rang : m mur, b à sauter, h à passer dessous, B et H sur toute la largeur ; [couloirs, difficulté mini, poids]
  const RANGS = [
    ['m--', 0, 3],
    ['b--', 0, 2.4],
    ['h--', 0.03, 1.6],
    ['B', 0.03, 2],
    ['H', 0.06, 1.8],
    ['mm-', 0.08, 3],
    ['mb-', 0.1, 2],
    ['mh-', 0.12, 2],
    ['mbm', 0.25, 2.2],
    ['mhm', 0.25, 2.2],
    ['bmh', 0.2, 2],
    ['bhb', 0.35, 1.4],
    ['mmb', 0.3, 1.6],
    ['mmh', 0.32, 1.6]
  ];
  const TYPE = {
    b: ['barriere', 'cones', 'caisse', 'touret', 'flaque'],
    h: ['poutre'],
    m: ['armoire', 'transfo', 'camion']
  };
  const tire = () => {
    const d = dif(),
      L = RANGS.filter(r => r[1] <= d);
    let k = Math.random() * L.reduce((a, r) => a + r[2] * (1 + r[1] * d * 2), 0);
    for (const r of L) if ((k -= r[2] * (1 + r[1] * d * 2)) <= 0) return r[0];
    return L[0][0];
  };
  const rang = s => {
    let p = tire();
    if (p === 'B' || p === 'H') {
      ajoute(p === 'B' ? 'longue' : 'chemin', 1, s);
      p = p === 'B' ? 'bbb' : 'hhh';
    } else {
      p = shuf([...p]).join('');
      [...p].forEach((c, i) => c !== '-' && ajoute(pick(TYPE[c]), i, s));
    }
    // couloir conseillé par les éclairs : le plus proche qui passe, parfois un saut ou une glissade
    const L = [0, 1, 2]
      .filter(i => p[i] !== 'm')
      .sort(
        (a, b) =>
          Math.abs(a - G.safe) +
          (p[a] === '-' ? 0 : 0.6) * Math.random() -
          (Math.abs(b - G.safe) + (p[b] === '-' ? 0 : 0.6) * Math.random())
      );
    G.safe = L[0];
    const c = p[G.safe],
      x = LX[G.safe];
    if (c === 'b') for (let i = -3; i <= 3; i++) eclair(x, 1 + 1.55 * (1 - (i / 3.7) ** 2), s + i * 1.55);
    else if (c === 'h') ligne(G.safe, s - 3.4, 5, 0.5);
    else if (Math.random() < 0.75) ligne(G.safe, s - 4, 5);
  };
  const ecart = () => vit() * (1.32 - 0.5 * dif() + Math.random() * 0.28 + (cfg.mode === 'calme' ? 0.22 : 0));
  const evenement = () => {
    const v = vit(),
      k = ['q', 'p', 'q', 'o'][G.evi++ % 4],
      s0 = G.cur + 5;
    if (k === 'o') {
      G.orage = { s0, n: 5 + Math.min(4, Math.floor(G.m / 900)), k: 0, st: 0, t: 0 };
      G.cur = s0 + v * (2 + G.orage.n * 1.15);
    } else {
      let q;
      if (k === 'p') {
        const a = 10 * ri(2, 6),
          b = pick([2, 2, 3]);
        q = {
          bonus: true,
          t: 'Porte bonus : laquelle rapporte le plus ?',
          T: 4.6,
          D: shuf([
            { t: '+' + a, f: e => e + a },
            { t: '×' + b, f: e => Math.min(e * b, e + 150) }
          ])
        };
      } else {
        const it = draw(),
          lu = Math.max(0, (it.t.length + (it.a ? it.a.slice(0, 3).join('').length : 0) - 60) / 40);
        q = {
          it,
          t: (it.k === 'vf' ? 'Vrai ou faux ? ' : '') + it.t,
          T: cfg.t * (cfg.acc > 1.2 ? Math.pow(0.985, G.ok) : Math.pow(0.993, G.ok)) + lu,
          D:
            it.k === 'vf'
              ? [
                  { t: 'VRAI', ok: it.v === true },
                  { t: 'FAUX', ok: it.v === false }
                ]
              : shuf([
                  { t: it.a[0], ok: true },
                  ...shuf(it.a.slice(1))
                    .slice(0, 2)
                    .map(t => ({ t, ok: false }))
                ])
        };
      }
      const n = q.D.length;
      Object.assign(q, { n, st: 0, s0, s1: s0 + v * q.T, a: W.ARC[n] });
      q.D.forEach((d, i) => {
        d.c = RUN_COL[n === 2 ? i * 2 : i];
        W.porte(i, d.t, d.c, q.bonus || it2(q));
        q.a.vit[i].visible = true;
      });
      q.a.position.z = -q.s1;
      q.a.visible = true;
      G.q = q;
      G.cur = q.s1 + 14;
    }
    G.evAt = G.cur + v * cfg.qe * (0.85 + Math.random() * 0.3);
  };
  const it2 = q => q.it && q.it.k === 'vf';
  const prevoir = () => {
    while (G.cur < G.m + VUE) {
      if (G.cur >= G.evAt) {
        // un seul portique ou orage à la fois, jamais pendant un vol
        if (!G.q && !G.orage && !G.fly) {
          evenement();
          continue;
        }
        G.evAt = G.cur + vit() * 4;
      }
      const r = Math.random(),
        s = G.cur;
      if (r < 0.11 && G.m > 140) {
        // passerelle : une rampe, un plancher plein d'éclairs, des murs à côté
        const l = ri(0, 2),
          o = { lane: l, s, g: W.get('passerelle') };
        o.g.position.set(LX[l], 0, -s);
        G.plat.push(o);
        for (let i = 0; i < 3; i++) eclair(LX[l], 1 + i * 0.7, s + 1 + i * 1.7);
        ligne(l, s + 6.5, 11, 3, 1.9);
        if (Math.random() < 0.4) boite(l, s + 26, 3.1);
        const aut = [0, 1, 2].filter(i => i !== l),
          a = pick(aut);
        ajoute(pick(['armoire', 'transfo']), a, s + 8);
        ajoute(
          pick(TYPE.b),
          aut.find(i => i !== a),
          s + 15
        );
        ajoute(pick(['armoire', 'transfo']), a, s + 23);
        G.safe = l;
        G.cur += 28 + vit() * 0.95;
      } else if (r < 0.2 && G.m > 260) {
        // tourets fous qui roulent vers toi
        const l = ri(0, 2),
          k = (l + ri(1, 2)) % 3;
        ajoute('roule', l, s + 26).rl = 7;
        ajoute('roule', k, s + 48).rl = 7;
        G.safe = 3 - l - k;
        ligne(G.safe, s + 2, 9);
        G.cur += 36 + vit() * 0.6;
      } else if (r < 0.28) {
        // serpentin d'éclairs, sans danger
        let l = G.safe;
        for (let i = 0; i < 3; i++) {
          ligne(l, s + i * 9.5, 5);
          l = l === 1 ? pick([0, 2]) : 1;
        }
        G.safe = l;
        if (Math.random() < 0.6) boite(l, s + 28);
        G.cur += 28 + vit() * 0.5;
      } else {
        rang(s);
        if (Math.random() < 0.09) boite(G.safe, s + vit() * 0.62);
        G.cur += ecart();
      }
    }
  };

  // ============================================================ actions du joueur
  const bouge = d => {
    if (G.st !== 'run') return;
    const l = Math.max(0, Math.min(G.n - 1, G.lane + d));
    if (l === G.lane) return;
    G.pl = G.lane;
    G.lane = l;
    G.laneT = 0;
    jxFx('couloir');
    if (G.q && G.q.st === 1) portesOn();
  };
  const saute = () => {
    if (G.st !== 'run' || G.fly) return;
    if (G.air) return void (G.buf = 0.17);
    G.vy = JV;
    G.air = true;
    G.slide = 0;
    G.buf = 0;
    W.squash(-0.22);
    jxFx('saut');
  };
  const glisse = () => {
    if (G.st !== 'run' || G.fly) return;
    if (G.air) {
      G.vy = Math.min(G.vy, -24);
      G.dsl = true;
      return;
    }
    G.slide = 0.62;
    W.burst(G.x, 0.2, 0.4, '#ffd98a', 8, 3, 9, 0.6);
    jxFx('glisse');
  };
  const boost = () => {
    if (G.st !== 'run' || G.jus < 100 || G.bo > 0 || G.fly || (G.q && G.q.st === 1)) return;
    G.jus = 0;
    G.bo = 6;
    pop('SURVOLTÉ !', 'big');
    dit('z', pick(RUN_DIT.boost));
    W.flash(0.8);
    W.secoue(0.7);
    W.burst(G.x, G.y + 1, 0, '#ffd23d', 60, 9, 4);
    JXS.speed = 1.16;
    jxFx('survolte');
    fxBuzz(40);
    stat('boost');
  };

  // ============================================================ chocs, cadeaux
  const casse = (o, f = 1) => {
    o.hit = true;
    o.fv = [
      (o.d.w ? 0 : (Math.random() - 0.5) * 9) * f,
      7 + Math.random() * 6,
      -(G.cv * 0.6 + 8 + Math.random() * 8),
      4 + Math.random() * 7,
      3 + Math.random() * 6
    ];
    o.ft = 0;
  };
  const choc = o => {
    casse(o);
    W.burst(G.x, G.y + 1, 0, '#ff7a4a', 34, 8);
    if (G.hints.length) return pop('Raté, mais ça ne compte pas', 'small');
    G.serie = 0;
    G.inv = 1.7;
    G.stun = 0.5;
    G.xr = 0.45;
    W.secoue(1);
    W.flash(0.5);
    G.tsF = 0.14;
    jxFx('choc');
    if (G.sh) {
      G.sh--;
      pop('Le 30 mA a coupé !', 'blue');
      fxBuzz(40);
      return hud();
    }
    G.vies--;
    G.cause = o.d.n;
    G.surge = 1.5;
    rouge();
    fxBuzz([70, 40, 90]);
    hud();
    if (G.vies <= 0) return mort();
    pop(pick(['Aïe !', 'Ouille !', 'Zzzt !', 'Ça pique !']), 'ko');
    dit('z', pick(RUN_DIT.choc));
  };
  const rouge = () => {
    D.srg.classList.remove('on');
    void D.srg.offsetWidth;
    D.srg.classList.add('on');
  };
  const cadeau = () => {
    const libre = !G.orage && !(G.q && G.q.st < 2),
      L = ['aimant', 'aimant', 'x2', 'eclairs', 'jus'];
    if (G.vies < G.max) L.push('vie', 'vie', 'vie');
    if (G.sh < 2) L.push('bouclier', 'bouclier');
    if (libre && !G.bo) L.push('drone', 'drone');
    const k = pick(L);
    jxFx('cadeau');
    fxBuzz(20);
    if (k === 'aimant') G.aim = 9;
    if (k === 'x2') G.dbl = 10;
    if (k === 'bouclier') G.sh++;
    if (k === 'vie') G.vies++;
    if (k === 'eclairs') gagne(30);
    if (k === 'jus') G.jus = 100;
    if (k === 'drone') {
      G.fly = 6.6;
      G.air = false;
      G.slide = 0;
      const v = vit();
      let l = G.lane;
      for (let s = G.m + v * 0.9, i = 0; s < G.m + v * 6.2; s += 1.9, i++) {
        if (i && i % 7 === 0) l = l === 1 ? pick([0, 2]) : 1;
        eclair(LX[l], 5.7, s);
      }
    }
    hud(true);
    return {
      aimant: 'Électroaimant',
      x2: 'Éclairs ×2',
      bouclier: 'Bouclier 30 mA',
      vie: 'Un fusible neuf',
      eclairs: '+30 éclairs',
      jus: 'Jauge pleine',
      drone: 'Livraison par drone'
    }[k];
  };
  const gagne = n => {
    G.ecl += n;
    G.gain = (G.gain || 0) + n;
    if (!G.bo) G.jus = Math.min(100, G.jus + n * 1.6);
    stat('ecl', n);
  };

  // ============================================================ portiques
  const portesOn = () =>
    D.sd.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === G.lane));
  const qOuvre = q => {
    q.st = 1;
    G.bo = 0;
    JXS.speed = 1;
    if (q.n === 2) {
      G.n = 2;
      G.lane = G.lane === 1 ? (G.pl === 0 ? 0 : 1) : G.lane ? 1 : 0;
    }
    D.sqt.textContent = q.t;
    D.sq.className = 'sv-q' + (q.bonus ? ' bonus' : '') + (q.t.length > 74 ? ' long' : '');
    D.sq.hidden = false;
    D.sif.hidden = true;
    D.sd.className = 'sv-doors n' + q.n;
    D.sd.innerHTML = q.D.map(
      (d, i) => `<button data-d="${i}" style="--dc:${d.c}"><span>${esc(d.t)}</span></button>`
    ).join('');
    D.sd.hidden = false;
    D.sb.hidden = true;
    D.sd.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        if (G.st !== 'run' || !G.q) return;
        bouge(+b.dataset.d - G.lane);
        // réponse touchée : on accélère jusqu'à la porte
        G.q.go = true;
        portesOn();
      };
    });
    portesOn();
    jxFx('question');
    fxBuzz(15);
  };
  const qFin = q => {
    const d = q.D[G.lane],
      x = q.n === 2 ? (G.lane ? 1.9 : -1.9) : LX[G.lane];
    q.st = 2;
    D.sq.hidden = D.sd.hidden = true;
    D.sb.hidden = false;
    q.a.vit[G.lane].visible = false;
    if (G.n === 2) {
      G.n = 3;
      G.lane = G.lane ? 2 : 0;
    }
    W.burst(x, 1.6, 0, d.ok || q.bonus ? '#9dffb4' : '#ff5a4a', 46, 8);
    if (q.bonus) {
      const g = Math.round(d.f(G.ecl) - G.ecl);
      gagne(Math.max(0, g));
      jxFx('cadeau');
      return pop(`${d.t}  →  +${g}`, 'gold');
    }
    score(q.it, d.ok);
    if (d.ok) {
      G.ok++;
      G.serie++;
      stat('porte');
      jxFx('juste');
      gagne(8 + Math.min(12, G.serie * 2));
      const c = cadeau();
      pop(c, 'gold');
      info(`<b>✓ Exact${G.serie > 2 ? `, ${G.serie} de suite` : ''}</b>${esc(cours1(q.it.x))}`, 'ok', 3.8);
      if (Math.random() < 0.4) dit('z', pick(RUN_DIT.juste));
      return;
    }
    // la bonne porte s'illumine, la course ne s'arrête pas
    G.serie = 0;
    note(q.it, d.t);
    jxFx('faux');
    W.secoue(0.6);
    G.xr = 0.35;
    G.surge = 1.4;
    rouge();
    const b = q.D.find(y => y.ok).t;
    info(`<b>✗ La bonne porte : ${esc(b)}</b>${esc(cours1(q.it.x))}`, 'ko', 5.4);
    dit('z', pick(RUN_DIT.faux));
    if (cfg.dur) {
      G.vies--;
      G.cause = 'une mauvaise porte';
      hud();
      if (G.vies <= 0) return mort();
      pop('Une vie de moins', 'ko');
    } else {
      G.jus = Math.max(0, G.jus - 40);
      pop('Mauvaise porte', 'ko');
    }
  };

  // ============================================================ l'orage de la Surtension
  const orage = d => {
    const o = G.orage;
    o.t += d;
    if (o.st === 0) {
      if (G.m < o.s0) return;
      o.st = 1;
      o.t = 0;
      pop('Orage !', 'blue');
      dit('z', pick(RUN_DIT.boss), 2);
      jxFx('eclair');
      return;
    }
    if (o.st === 1 && o.t > 1.1) {
      if (o.k >= o.n) {
        // fini : elle a sauté, une pluie d'éclairs en récompense
        G.orage = null;
        dit('z', pick(RUN_DIT.bossfin), 2.6);
        pop('Orage passé !', 'gold');
        stat('orage');
        for (let i = 0; i < 3; i++) ligne(i, G.m + 26, 7);
        G.cur = Math.max(G.cur, G.m + 46);
        G.evAt = Math.max(G.evAt, G.cur + vit() * 5);
        return;
      }
      const deux = o.k > 1 && Math.random() < 0.35 + G.m / 6000;
      o.L = [G.lane];
      if (deux) o.L.push((G.lane + ri(1, 2)) % 3);
      o.st = 2;
      o.t = 0;
      jxFx('alerte');
    }
    if (o.st === 2) {
      const T = Math.max(0.62, 0.95 - o.k * 0.03 - dif() * 0.16);
      o.L.forEach(l => {
        W.warn[l].visible = true;
        W.warn[l].material.opacity = 0.2 + 0.32 * Math.abs(Math.sin(o.t * 15));
      });
      if (o.t >= T) {
        o.st = 3;
        o.t = 0;
        o.k++;
        W.warn.forEach(w => (w.visible = false));
        o.L.forEach(l => {
          W.foud[l].visible = true;
          W.burst(LX[l], 0.6, 0, '#bfe6ff', 26, 9);
        });
        W.flash(0.55);
        W.secoue(0.55);
        jxFx('eclair');
        if (!G.inv && !G.bo && o.L.some(l => Math.abs(G.x - LX[l]) < 1.05)) {
          const f = { d: { n: 'la foudre en personne' }, s: -99, g: null };
          choc(f);
        } else gagne(3);
      }
    }
    if (o.st === 3) {
      const e = Math.max(0, 1 - o.t / 0.24);
      W.foud.forEach(w => w.visible && (w.scale.set(e, e, 1), e <= 0 && (w.visible = false)));
      if (o.t > 0.26) {
        W.foud.forEach(w => (w.visible = false));
        o.st = 1;
        o.t = 0.86;
      }
    }
  };

  // ============================================================ mort, questionnaire, réarmement
  const mort = () => {
    G.st = 'mort';
    G.dead = 0;
    G.play = false;
    D.sq.hidden = D.sd.hidden = D.shi.hidden = D.sb.hidden = true;
    W.warn.forEach(w => (w.visible = false));
    W.foud.forEach(w => (w.visible = false));
    pop('DISJONCTÉ !', 'ko big');
    dit('z', pick(RUN_DIT.mort), 4);
    jxMus(null);
    jxFx('mort');
    stat('dist', Math.floor(G.m));
  };
  const need = () => cfg.base + G.rearm;
  const ov = h => {
    D.so.hidden = !h;
    D.so.innerHTML = h || '';
    D.so.scrollTop = 0;
  };
  const E = id => document.getElementById(id);
  const quiz = () => {
    G.st = 'quiz';
    const N = need();
    let k = 0,
      iv = 0;
    const etape = () => {
      const it = draw(),
        tot = Math.max(9, cfg.t * 1.5 + it.t.length / 22);
      let left = tot,
        t0 = performance.now(),
        fini = false;
      ov(
        `<div class="rn-card sv-card"><header><h3>Réarme le disjoncteur</h3><p>${N} réponses sans faute, et tu repars d’ici.</p></header><div class="rn-n">${Array.from({ length: N }, (_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div><span class="rn-tm"><i id="rqm"></i></span><div id="rex"></div><div id="rfb"></div></div>`
      );
      const fin1 = (ok, extra) => {
        if (fini) return;
        fini = true;
        clearInterval(iv);
        score(it, ok);
        jxFx(ok ? 'juste' : 'faux');
        if (ok) {
          k++;
          D.so.querySelectorAll('.rn-n i')[k - 1].className = 'on';
          E('rfb').innerHTML = `<div class="fb ok"><b>Juste.</b> ${esc(cours1(it.x))}</div>`;
          // on enchaîne tout seul, sans bouton
          const suite = () => {
            clearTimeout(tm);
            if (G.st !== 'quiz' || !D.so.isConnected) return;
            k >= N ? rearme() : etape();
          };
          const tm = setTimeout(suite, 1500);
          D.so.onclick = () => ((D.so.onclick = null), suite());
        } else {
          note(it, extra || 'trop tard');
          const pr = 100;
          E('rfb').innerHTML =
            `<div class="fb ko">${explainHTML(it, false, '')}</div>${sv.bourse >= pr ? `<button class="btn y" id="rre">Recommencer la série · ${pr} éclairs</button>` : ''}<button class="btn" id="rnx">Voir mon résultat</button>`;
          E('rnx').onclick = fin;
          if (E('rre'))
            E('rre').onclick = () => {
              sv.bourse -= pr;
              save();
              k = 0;
              etape();
            };
          E('rnx').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      };
      D.so.onclick = null;
      R[it.k](it, E('rex'), fin1);
      clearInterval(iv);
      iv = setInterval(() => {
        if (!E('rqm')) return clearInterval(iv);
        const n = performance.now();
        if (!document.hidden) left -= (n - t0) / 1000;
        t0 = n;
        E('rqm').style.width = Math.max(0, (left / tot) * 100) + '%';
        if (left <= 0) {
          E('rex')
            .querySelectorAll('button')
            .forEach(b => (b.disabled = true));
          fin1(false, 'trop tard');
        }
      }, 100);
    };
    etape();
  };
  const rearme = () => {
    ov('');
    D.so.onclick = null;
    G.rearm++;
    G.vies = 1;
    G.st = 'run';
    G.play = true;
    G.chute = 0;
    G.y = 0;
    G.air = false;
    G.lane = 1;
    G.n = 3;
    G.orage = null;
    if (G.q) {
      G.q.a.visible = false;
      G.q = null;
    }
    G.obs.filter(o => o.s < G.m + 60).forEach(o => casse(o));
    G.cv = 6;
    G.bo = 3.5;
    G.inv = 5;
    G.tsc = 1;
    D.sb.hidden = false;
    hud(true);
    pop('RÉARMÉ !', 'big');
    dit('z', pick(RUN_DIT.rearm));
    jxMus('course');
    jxFx('survolte');
    W.flash(1);
    stat('rearm');
  };
  const fin = () => {
    const m = Math.floor(G.m),
      r0 = m > (sv.best || 0),
      r1 = m > (sv.by[sv.mode] || 0);
    G.st = 'fin';
    G.play = false;
    jxMus(null);
    stat('dist', m);
    if (r0) sv.best = m;
    if (r1) sv.by[sv.mode] = m;
    sv.bourse += G.ecl;
    sv.tuto = 1;
    save();
    D.shud.hidden =
      D.sb.hidden =
      D.sz.hidden =
      D.sh.hidden =
      D.shi.hidden =
      D.sif.hidden =
      D.sq.hidden =
      D.sd.hidden =
        true;
    ov(`<div class="rn-card sv-card sv-fin"><small>${RUN_MODES[sv.mode].n}</small><b class="sv-dist">${dNum(m)} m</b><p class="${r0 && m ? 'rec' : ''}">${r0 && m ? 'Nouveau record !' : r1 && m ? 'Record dans cette difficulté !' : `Record : ${dNum(sv.best)} m`}</p>
 ${G.cause ? `<p class="sv-cause">Arrêté par <b>${esc(G.cause)}</b>.</p>` : ''}
 <div class="sv-st"><span><b>${G.ecl}</b>éclairs</span><span><b>${G.ok}</b>bonne${G.ok > 1 ? 's' : ''} porte${G.ok > 1 ? 's' : ''}</span><span><b>${G.rearm}</b>réarmement${G.rearm > 1 ? 's' : ''}</span></div>
 ${misHTML()}
 <button class="btn y rn-go" id="rag">${ic('run')} Recourir</button><button class="btn" id="rme">Menu</button>
 ${G.miss.length ? `<details class="sv-err"><summary>${G.miss.length} erreur${G.miss.length > 1 ? 's' : ''} à revoir</summary>${G.miss.map(({ it, d }) => `<article><p class="rn-qq">${esc(it.t)}</p><p class="rn-given">Tu avais pris : <b>${esc(d)}</b></p><div class="fb ko">${explainHTML(it, false, '')}</div></article>`).join('')}</details>` : ''}</div>`);
    E('rag').onclick = () => {
      runMis();
      partir();
    };
    E('rme').onclick = menu;
    if (r0 && m > 100) {
      jxFx('record');
      fxConfetti(D.so.querySelector('.sv-dist'), 60);
    }
    if (RUN_T) {
      const t = RUN_T;
      RUN_T = null;
      setTimeout(() => titreUp(t), 900);
    }
  };
  const pause = () => {
    if (G.st !== 'run') return;
    G.st = 'pause';
    G.play = false;
    jxMuffle(true);
    ov(`<div class="rn-card sv-card"><h3>Pause</h3><p>${dNum(Math.floor(G.m))} m · ${G.ecl} éclairs</p><button class="btn y rn-go" id="rgo">Reprendre</button><div class="sv-2"><button class="btn" id="rend">Arrêter la course</button>${jxBtn('rso')}</div>
 <ul class="rn-help"><li><b>Glisse</b> à gauche, à droite : couloir. Vers le haut, ou <b>touche</b> l’écran : saut. Vers le bas : glissade.</li><li>Clavier : flèches, espace pour sauter, Entrée pour le mode Survolté.</li></ul></div>`);
    E('rgo').onclick = () => {
      ov('');
      G.st = 'run';
      G.play = true;
      G.tsc = 0.12;
      G.inv = Math.max(G.inv, 0.6);
      jxMuffle(false);
    };
    E('rend').onclick = fin;
    jxBtnBind(E('rso'), () => 'course');
  };

  // ============================================================ menu, vestiaire, réglages
  const misHTML = () =>
    `<div class="sv-mis">${sv.mis.map(m => `<div class="${m.ok ? 'ok' : ''}"><span>${m.ok ? '✓ ' : ''}${RUN_MIS[m.k][0](misN(m))}</span><em>${misPrix(m)}${ic('bolt')}</em><i><u style="width:${Math.min(100, (m.p / misN(m)) * 100)}%"></u></i></div>`).join('')}</div>`;
  const feuille = (t, h) => {
    ov(`<div class="rn-card sv-card"><h3>${t}</h3>${h}<button class="btn y" id="sfe">Fermer</button></div>`);
    E('sfe').onclick = menu;
  };
  const noel = () => {
    const d = new Date(),
      m = d.getMonth(),
      j = d.getDate();
    return m === 11 || (m === 0 && j < 7);
  };
  const vestiaire = () => {
    G.vue = 1;
    const L = RUN_TEN.filter(t => !t.noel || noel() || sv.own.includes('noel'));
    let i = Math.max(
      0,
      L.findIndex(t => t.id === sv.ten)
    );
    const dessine = () => {
      const t = L[i],
        a = t.p === 0 || sv.own.includes(t.id);
      W.setHero(t.id);
      W.burst(0, 1.2, 0.6, t.neon || t.c[1], 26, 5, 5);
      D.sme.className = 'sv-menu vest';
      D.sme.innerHTML = `<header class="sv-t"><button class="sv-ib" id="vb" aria-label="Retour au menu">${ic('back')}</button><span class="sv-bourse">${dNum(sv.bourse)}${ic('bolt')}</span></header>
 <footer class="sv-f"><div class="sv-vest"><button class="sv-ib" id="vg" aria-label="Précédent">${ic('back')}</button><div><b>${t.n}</b><small>${a ? (sv.ten === t.id ? 'c’est ta tenue' : t.noel ? 'offert pour les fêtes' : 'dans ton vestiaire') : `${dNum(t.p)} éclairs`}</small></div><button class="sv-ib r" id="vd" aria-label="Suivant">${ic('back')}</button></div>
 <p class="sv-pts">${L.map((_, q) => `<i class="${q === i ? 'on' : ''}"></i>`).join('')}</p>
 <button class="btn y rn-go" id="vo"${!a && sv.bourse < t.p ? ' disabled' : ''}>${a ? (sv.ten === t.id ? 'Garder' : 'Porter cette tenue') : sv.bourse < t.p ? `Il te manque ${dNum(t.p - sv.bourse)} éclairs` : `Acheter · ${dNum(t.p)} éclairs`}</button></footer>`;
      E('vg').onclick = () => ((i = (i + L.length - 1) % L.length), jxFx('tac'), dessine());
      E('vd').onclick = () => ((i = (i + 1) % L.length), jxFx('tac'), dessine());
      E('vb').onclick = () => (W.setHero(sv.ten), menu());
      E('vo').onclick = () => {
        if (!a) {
          sv.bourse -= t.p;
          jxFx('cadeau');
        }
        if (!sv.own.includes(t.id)) sv.own.push(t.id);
        sv.ten = t.id;
        save();
        menu();
      };
    };
    dessine();
  };
  const reglages = () => {
    const c = sv.cfg,
      R1 = runCfg('perso'),
      seg = (id, n, L, v) =>
        `<div class="rn-f">${n}<div class="rn-seg" data-k="${id}" style="grid-template-columns:repeat(${L.length},1fr)">${L.map((x, i) => `<button data-v="${i + 1}" aria-pressed="${i + 1 === v}">${x}</button>`).join('')}</div></div>`;
    feuille(
      'À ma façon',
      `<div class="rn-cfg sv-cfg"><label>Temps pour répondre <b id="vt">${R1.t} s</b><input type="range" id="ct" min="4" max="30" value="${R1.t}"></label>
 <label>Vies au départ <b id="vv">${R1.vies}</b><input type="range" id="cv" min="1" max="6" value="${R1.vies}"></label>
 ${seg('vit', 'Vitesse', ['lente', 'normale', 'rapide'], c.vit || 2)}${seg('q', 'Questions', ['rares', 'normales', 'souvent'], c.q || 2)}
 <label>Sujets<select id="cs"><option value="tout">Tout le programme</option><option value="err">Mes erreurs d’abord</option>${STAGES.map(([t], i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select></label>
 <label class="rn-chk"><input type="checkbox" id="cd"${c.dur ? ' checked' : ''}> Une mauvaise porte coûte une vie</label></div>`
    );
    const set = (k, v) => ((c[k] = v), save());
    E('ct').oninput = e => ((E('vt').textContent = e.target.value + ' s'), set('t', +e.target.value));
    E('cv').oninput = e => ((E('vv').textContent = e.target.value), set('vies', +e.target.value));
    E('cs').value = c.src || 'tout';
    E('cs').onchange = e => set('src', e.target.value);
    E('cd').onchange = e => set('dur', e.target.checked);
    D.so.querySelectorAll('.rn-seg').forEach(g =>
      g.querySelectorAll('button').forEach(
        b =>
          (b.onclick = () => {
            set(g.dataset.k, +b.dataset.v);
            g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
          })
      )
    );
  };
  const menu = () => {
    runMis();
    ov('');
    if (G && G.m > 0) {
      vide();
      G = null;
    }
    if (!G) {
      G = RUN = neuf();
      Object.assign(G, { tick, sim, stop, cfg, D, bouge, saute, glisse, boost, W });
      W.reset(0);
    }
    G.st = 'menu';
    G.play = false;
    jxMus(null);
    save();
    D.shud.hidden = D.sb.hidden = D.shi.hidden = D.sif.hidden = D.sz.hidden = D.sh.hidden = true;
    D.sme.className = 'sv-menu';
    D.sme.hidden = false;
    D.sme.innerHTML = `<header class="sv-t"><button class="sv-ib" id="mb" aria-label="Quitter">${ic('back')}</button><span class="sv-bourse">${dNum(sv.bourse)}${ic('bolt')}</span>${jxBtn('ms')}</header>
 <div class="sv-logo"><h1>SURVOLTÉ</h1><p>${sv.best ? `Record : ${dNum(sv.best)} m` : 'Cours, saute, sème la Surtension'}</p></div>
 <footer class="sv-f"><div class="sv-bt"><button id="mv">${ic('veste')}Vestiaire</button><button id="mm">${ic('trophy')}Missions<em>${sv.mis.length}</em></button><button id="mr">${ic('regl')}Réglages</button></div>
 <div class="sv-md" role="radiogroup" aria-label="Difficulté">${Object.entries(RUN_MODES)
   .map(
     ([k, m]) =>
       `<button role="radio" data-md="${k}" style="--mc:${m.c}" aria-checked="${sv.mode === k}">${m.n}</button>`
   )
   .join('')}</div><p class="sv-ds" id="mds"></p>
 <button class="btn y rn-go" id="mg">${ic('run')} COURIR</button></footer>`;
    const ds = () => {
      const m = RUN_MODES[sv.mode],
        c = runCfg('perso');
      E('mds').textContent =
        (sv.mode === 'perso' ? `${c.vies} vie${c.vies > 1 ? 's' : ''}, ${c.t} s par question` : m.d) +
        (sv.by[sv.mode] ? ` · record ${dNum(sv.by[sv.mode])} m` : '');
    };
    ds();
    D.sme.querySelectorAll('[data-md]').forEach(
      b =>
        (b.onclick = () => {
          sv.mode = b.dataset.md;
          save();
          jxFx('tac');
          D.sme.querySelectorAll('[data-md]').forEach(x => x.setAttribute('aria-checked', x === b));
          ds();
          if (sv.mode === 'perso') reglages();
        })
    );
    E('mb').onclick = () => go(back);
    E('mg').onclick = partir;
    E('mv').onclick = vestiaire;
    E('mm').onclick = () =>
      feuille(
        'Missions',
        `<p>Trois à la fois, elles se renouvellent. Les éclairs gagnés servent au vestiaire.</p>${misHTML()}`
      );
    E('mr').onclick = () => {
      sv.mode = 'perso';
      save();
      reglages();
    };
    jxBtnBind(E('ms'), () => null);
    dit('z', pick(RUN_DIT.menu), 3.4);
  };

  // ============================================================ affichage
  const hud = tout => {
    const h = G.hud,
      m = Math.floor(G.m);
    if (h.m !== m) D.sm1.textContent = dNum((h.m = m));
    if (h.e !== G.ecl) D.se1.textContent = dNum((h.e = G.ecl));
    if (tout || h.v !== G.vies || h.s !== G.sh) {
      h.v = G.vies;
      h.s = G.sh;
      D.sv1.innerHTML =
        Array.from({ length: G.max }, (_, i) => `<i class="${i < G.vies ? 'on' : ''}"></i>`).join('') +
        (G.sh ? `<em>30 mA${G.sh > 1 ? ' ×' + G.sh : ''}</em>` : '');
    }
    const j = Math.round(G.bo > 0 ? (G.bo / 6) * 100 : G.jus);
    if (h.j !== j) {
      h.j = j;
      D.sbr.style.setProperty('--j', j + '%');
      const p = G.jus >= 100;
      if (h.p !== p) {
        h.p = p;
        D.sb.classList.toggle('plein', p);
        if (p) {
          jxFx('oh');
          if (!sv.vuB) {
            sv.vuB = 1;
            info('<b>Jauge pleine</b>Touche l’éclair en bas à droite : tu deviens invincible.', 'gold', 5);
          }
        }
      }
    }
    const w = [
      G.aim > 0 && 'Aimant|' + Math.ceil(G.aim),
      G.dbl > 0 && '×2|' + Math.ceil(G.dbl),
      G.fly > 0 && 'Drone|' + Math.ceil(G.fly)
    ]
      .filter(Boolean)
      .join(',');
    if (h.w !== w) {
      h.w = w;
      D.spw.innerHTML = w
        ? w
            .split(',')
            .map(z => `<span>${z.split('|')[0]} <b>${z.split('|')[1]}</b></span>`)
            .join('')
        : '';
    }
  };
  const bulles = d => {
    for (const [k, e, o, dy] of [
      ['z', D.sz, W.Z, 1],
      ['h', D.sh, W.hero.H, 2.35]
    ]) {
      if (e.hidden) continue;
      G.dit[k] -= d;
      if (G.dit[k] <= 0) {
        e.hidden = true;
        continue;
      }
      const [x, y] = W.ecran(o, dy),
        w = e.offsetWidth / 2 + 8,
        W0 = D.sv.clientWidth,
        H0 = D.sv.clientHeight;
      e.style.transform = `translate(${Math.max(w, Math.min(W0 - w, x))}px,${Math.max(150, Math.min(H0 - (D.sd.hidden ? 130 : 170), y))}px) translate(-50%,-100%)`;
    }
    if (G.infoT > 0 && (G.infoT -= d) <= 0) D.sif.hidden = true;
  };

  // ============================================================ une étape de simulation
  const sim = d0 => {
    // ralenti bref sur un choc, reprise en douceur après une pause
    if (G.tsF > 0) G.tsF -= d0;
    G.tsc += ((G.tsF > 0 ? 0.25 : G.tsT) - G.tsc) * Math.min(1, d0 * (G.tsF > 0 ? 40 : 5));
    const d = d0 * G.tsc;
    G.t += d;
    if (G.st === 'mort') {
      G.dead += d0;
      G.cv *= Math.exp(-d0 * 5);
      G.m += G.cv * d0;
      G.y = Math.max(0, G.y - 8 * d0);
      G.chute = Math.min(1, Math.max(0, (G.dead - 0.75) * 3.4));
      if (G.dead > 0.7 && Math.random() < d0 * 14) W.burst(G.x, 0.6, 0.4, '#8c95a8', 2, 1.4, -2.4, 0.6);
      if (G.dead > 1.9 && !G.choix) {
        G.choix = true;
        const N = need();
        ov(
          `<div class="rn-card sv-card sv-mort"><small>${dNum(Math.floor(G.m))} m</small><h3>Disjoncté !</h3><p>Arrêté par <b>${esc(G.cause)}</b>. Réponds à <b>${N} questions sans faute</b> pour repartir d’ici, avec un départ survolté.</p><button class="btn y rn-go" id="rgo">Réarmer</button><button class="btn" id="rend">Terminer la course</button></div>`
        );
        E('rgo').onclick = () => {
          G.choix = false;
          quiz();
        };
        E('rend').onclick = fin;
      }
      return;
    }
    if (G.st !== 'run') return;
    const q = G.q,
      vv = vit() * (G.bo > 0 ? 1.5 : 1) * (q && q.st === 1 && q.go ? 2.5 : 1) * (G.stun > 0 ? 0.72 : 1);
    G.cv += (vv - G.cv) * Math.min(1, d * 4);
    const pas = G.cv * d,
      m0 = G.m;
    G.m += pas;
    G.laneT += d;
    for (const k of ['inv', 'stun', 'bo', 'aim', 'dbl', 'surge', 'xr', 'chT'])
      if (G[k] > 0) G[k] = Math.max(0, G[k] - d);
    if (JXS.speed > 1 && !G.bo) JXS.speed = 1;

    // ---- déplacements
    const tx = G.n === 2 ? (G.lane ? 1.9 : -1.9) : LX[G.lane],
      dx = tx - G.x,
      px = G.x;
    G.x += Math.sign(dx) * Math.min(Math.abs(dx), Math.abs(dx) * (1 - Math.exp(-d * 17)) + 2.5 * d);
    G.lean += (Math.max(-1, Math.min(1, d ? (G.x - px) / d / 13 : 0)) - G.lean) * Math.min(1, d * 18);
    // hauteur du sol : passerelles
    let sol = 0;
    for (const p of G.plat) {
      const u = G.m - p.s;
      if (u < 0 || u > 28 || Math.abs(G.x - LX[p.lane]) > 1.2) continue;
      const h = u < 5 ? (u / 5) * 2 : 2;
      if (G.y >= h - 0.6) sol = Math.max(sol, h);
      else if (G.lane === p.lane && !G.fly && !G.bo) {
        // on rentre dans le côté : rebond dans le couloir d'avant
        G.lane = G.pl === p.lane ? (p.lane === 1 ? (G.x > 0 ? 2 : 0) : 1) : G.pl;
        W.secoue(0.35);
        jxFx('casse');
        dit('h', 'Oups !', 0.8);
      }
    }
    G.sol = sol;
    if (G.fly > 0) {
      G.fly = Math.max(0, G.fly - d);
      G.y += (4.7 - G.y) * Math.min(1, d * 5);
      G.vy = 0;
      if (!G.fly) {
        G.air = true;
        G.inv = Math.max(G.inv, 1.5);
      }
    } else {
      if (!G.air && G.y > sol + 0.05) {
        G.air = true;
        G.vy = 0;
      }
      if (G.air) {
        G.vy -= GR * d;
        G.y += G.vy * d;
        if (G.y <= sol && G.vy <= 0) {
          G.y = sol;
          G.air = false;
          W.squash(0.2);
          jxFx('atter');
          if (G.dsl) {
            G.dsl = false;
            glisse();
          } else if (G.buf > 0) saute();
        }
      } else G.y = sol;
      if (G.buf > 0) G.buf -= d;
      if (G.slide > 0) G.slide = Math.max(0, G.slide - d);
    }

    prevoir();

    // ---- obstacles
    const haut = G.slide > 0 ? 0.75 : 1.85;
    for (let i = G.obs.length - 1; i >= 0; i--) {
      const o = G.obs[i];
      if (o.hit) {
        o.ft += d;
        const f = o.fv;
        f[1] -= 22 * d;
        o.g.position.x += f[0] * d;
        o.g.position.y += f[1] * d;
        o.g.position.z += f[2] * d;
        o.g.rotation.x += f[3] * d;
        o.g.rotation.z += f[4] * d;
      } else {
        if (o.rl && o.s < G.m + 70) {
          o.s -= o.rl * d;
          o.g.position.z = -o.s;
          o.g.rotation.x += (o.rl / 0.8) * d;
        }
        const u = o.s - G.m,
          meme = o.d.w || Math.abs(G.x - LX[o.lane]) < 1.08;
        if (u < o.d.e + 0.34 && u + pas > -(o.d.e + 0.3)) {
          if (meme && !G.fly && !(G.y > 3.2)) {
            const touche =
              o.d.k === 'b'
                ? G.y < o.d.h - 0.2
                : o.d.k === 'h'
                  ? G.y + haut > o.d.lo + 0.12
                  : G.y < o.d.h - 0.2;
            if (touche) {
              if (G.bo > 0) {
                casse(o);
                W.burst(G.x, 1, -0.4, '#ffd23d', 18, 9);
                W.secoue(0.4);
                jxFx('casse');
                gagne(3);
                stat('casse');
              } else if (!G.inv) {
                choc(o);
                if (G.st !== 'run') return;
              }
            }
          }
        }
        // réussites : saut, glissade, frôlement
        if (!o.pass && u < -o.d.e) {
          o.pass = true;
          if (meme && !o.hit && !G.inv && !G.bo) {
            if (o.d.k === 'b') stat('saut');
            if (o.d.k === 'h') {
              stat('gliss');
              if (!o.d.w) gagne(2);
            }
          } else if (
            o.d.k === 'm' &&
            !o.d.w &&
            G.pl === o.lane &&
            G.laneT < 0.42 + o.d.e / 14 &&
            !G.bo &&
            !G.fly
          ) {
            gagne(5);
            stat('frole');
            pop(pick(['Au poil !', 'Tout juste !', 'Frôlé !']) + ' +5', 'small');
            if (Math.random() < 0.3) dit('h', pick(['Ouf !', 'Même pas peur.', 'Facile.']), 1);
          }
        }
      }
      if (o.s < G.m - 10 || (o.hit && o.ft > 1.3)) {
        if (o.g) W.put(o.t, o.g);
        G.obs.splice(i, 1);
      }
    }
    for (let i = G.plat.length - 1; i >= 0; i--)
      if (G.plat[i].s < G.m - 38) {
        W.put('passerelle', G.plat[i].g);
        G.plat.splice(i, 1);
      }

    // ---- éclairs et boîtes
    const cy = G.y + (G.slide > 0 ? 0.45 : 1.05),
      aim = G.aim > 0 || G.bo > 0;
    let pris = 0;
    for (let i = G.bol.length - 1; i >= 0; i--) {
      const b = G.bol[i],
        u = b.s - G.m;
      if (u < -2) {
        G.bol.splice(i, 1);
        continue;
      }
      if (aim && u < 15 && Math.abs(b.y - cy) < 4) b.a = Math.min(1, (b.a || 0) + d * 3.6);
      if (b.a) {
        const k = Math.min(1, d * 15 * b.a);
        b.x += (G.x - b.x) * k;
        b.y += (cy - b.y) * k;
        b.s += (G.m - b.s) * k;
      }
      if (
        b.s - G.m < 0.75 &&
        b.s - G.m + pas > -0.6 &&
        Math.abs(b.x - G.x) < 0.95 &&
        Math.abs(b.y - cy) < 1.15
      ) {
        pris++;
        W.burst(b.x, b.y, 0, '#ffe14a', 3, 3.4, 5, 0.3);
        G.bol.splice(i, 1);
      }
    }
    if (pris) {
      G.chain = G.chT > 0 ? G.chain + 1 : 0;
      G.chT = 0.75;
      gagne(pris * (G.dbl > 0 ? 2 : 1));
      jxFx('piece', Math.floor(G.chain / 2));
    }
    for (let i = G.cad.length - 1; i >= 0; i--) {
      const c = G.cad[i],
        u = c.s - G.m;
      c.g.rotation.y += d * 2.4;
      c.g.rotation.x = 0.3;
      c.g.position.y = c.y + Math.sin(G.t * 4 + c.s) * 0.14;
      if (u < 0.9 && u + pas > -0.8 && Math.abs(G.x - LX[c.lane]) < 1.15 && Math.abs(c.y - cy) < 1.5) {
        W.burst(G.x, cy, 0, '#c58bff', 34, 7);
        stat('cad');
        pop(cadeau(), 'gold');
      } else if (u > -8) continue;
      W.put('cadeau', c.g);
      G.cad.splice(i, 1);
    }

    // ---- portique, orage, consignes du premier départ
    if (G.q) {
      const k = G.q;
      if (k.st === 0 && G.m >= k.s0) qOuvre(k);
      if (k.st === 1) {
        const r = (k.s1 - G.m) / (k.s1 - k.s0);
        D.sqb.style.transform = `scaleX(${Math.max(0, r)})`;
        if (!k.bas && r < 0.32) ((k.bas = true), D.sq.classList.add('low'));
        if (G.m >= k.s1) {
          qFin(k);
          if (G.st !== 'run') return;
        }
      }
      // le portique passe tout près de la caméra : on l'efface dès qu'il est franchi
      if (k.st === 2 && G.m > k.s1 + 2.6) k.a.visible = false;
      if (k.st === 2 && G.m > k.s1 + 10) {
        G.q = null;
      }
    }
    if (G.orage) {
      orage(d);
      if (G.st !== 'run') return;
    }
    if (G.hints.length) {
      const [s, t, dir, ok] = G.hints[0],
        u = s - G.m;
      if (u < 17 && D.shi.hidden && !G.hok) {
        D.shi.hidden = false;
        D.shi.className = 'sv-hint ' + dir;
        D.shi.lastElementChild.textContent = t;
      }
      if (u < 17 && ok()) {
        G.hok = true;
        D.shi.hidden = true;
      }
      G.tsT = u < 13 && !G.hok ? 0.4 : 1;
      if (u < -2) {
        G.hints.shift();
        G.hok = false;
        D.shi.hidden = true;
        G.tsT = 1;
        if (!G.hints.length) {
          sv.tuto = 1;
          pop('À toi de jouer !', 'big');
        }
      }
    }

    // ---- changement de quartier
    const z = Math.floor((G.m + 24) / RUN_ZONE);
    if (z !== G.zone) {
      G.zone = z;
      const i = z % RUN_BIO.length;
      W.zone(i);
      if (!G.q) info(`<b>${RUN_BIO[i].n}</b>`, 'zone', 2.4);
      jxMuffle(!!RUN_BIO[i].tunnel, 1500);
    }
    if (Math.floor(G.m / 500) > Math.floor(m0 / 500)) stat('dist', Math.floor(G.m));
    if (sv.best > 150 && m0 < sv.best && G.m >= sv.best) {
      pop('Record battu !', 'gold big');
      jxFx('record');
    }

    // ---- la Surtension vient narguer
    if (!G.orage && !(G.q && G.q.st === 1)) {
      G.peek -= d;
      if (G.peek <= 0) {
        G.peek = 13 + Math.random() * 9;
        G.pk = 2.8;
        G.pks = Math.random() < 0.5 ? -1 : 1;
        dit('z', pick(RUN_DIT.coucou), 2.6);
      }
    }
    if (G.pk > 0) G.pk -= d;
  };

  /** Envoie l'état au décor. */
  const O = {};
  const montre = d => {
    const far = G.max > 1 ? (G.vies - 1) / (G.max - 1) : 0.5,
      menu0 = G.st === 'menu',
      or = G.orage && G.orage.st > 0;
    G.vueT = menu0 ? 0 : Math.min(1, (G.vueT || 0) + d * 1.25);
    O.m = G.m;
    O.x = G.x;
    O.y = G.y;
    O.sol = G.sol;
    O.v = G.cv;
    O.lean = G.lean;
    O.pose = menu0
      ? 'menu'
      : G.st === 'mort' || G.st === 'quiz' || (G.st === 'fin' && G.dead)
        ? 'mort'
        : G.fly > 0
          ? 'vol'
          : G.air
            ? 'saut'
            : G.slide > 0
              ? 'glisse'
              : 'cours';
    O.chute = G.chute;
    O.boost = G.bo > 0;
    O.vite = !!(G.q && G.q.st === 1 && G.q.go);
    O.sh = G.sh;
    O.invul = G.inv > 0 && G.st === 'run';
    O.xray =
      G.st === 'mort'
        ? G.dead < 0.85 && Math.floor(G.dead * 17) % 2 === 0
        : G.xr > 0 && Math.floor(G.xr * 20) % 2 === 0;
    O.rire = !D.sz.hidden || G.st === 'mort';
    if (menu0) [O.zx, O.zy, O.zz] = [1.55, 2.35, -2.6];
    else if (O.pose === 'mort') [O.zx, O.zy, O.zz] = [G.x + 1.5, 2.1, -0.4];
    else if (or) [O.zx, O.zy, O.zz] = [G.orage.L ? LX[G.orage.L[0]] * 0.8 : 0, 3.7, -15];
    else if (G.surge > 0) [O.zx, O.zy, O.zz] = [G.x * 0.9, 0.95, 1.25];
    else if (G.pk > 0) [O.zx, O.zy, O.zz] = [G.pks * (W.cam.aspect < 1 ? 3 : 4.6), 2.5, -2.4];
    else if (G.bo > 0) [O.zx, O.zy, O.zz] = [G.x * 0.6, 0.8, 5.2];
    else [O.zx, O.zy, O.zz] = [G.x * 0.75, 0.8, 2.3 + far * 2.7];
    W.menuK(G.vueT);
    W.step(d, O);
    W.bolts(G.bol);
  };
  const tick = d => {
    sim(d);
    if (!G) return;
    montre(d);
    if (G.st === 'run') hud();
    bulles(d);
    const b = G.bo > 0 || O.vite;
    if (G.hud.b !== b) D.svit.classList.toggle('on', (G.hud.b = b));
    W.render();
  };

  // ============================================================ commandes
  const root = D.sv;
  let p0 = null;
  const libre = e => G && G.st === 'run' && !e.target.closest('button');
  root.addEventListener('pointerdown', e => {
    jxWake();
    if (!libre(e)) return;
    p0 = { x: e.clientX, y: e.clientY, t: performance.now(), g: false };
  });
  // le geste compte dès 18 pixels, sans attendre que le doigt se lève ; on peut enchaîner sans lever
  root.addEventListener('pointermove', e => {
    if (!p0 || !G || G.st !== 'run') return;
    const dx = e.clientX - p0.x,
      dy = e.clientY - p0.y,
      ax = Math.abs(dx),
      ay = Math.abs(dy),
      sx = p0.g === 'h' ? 46 : 18,
      sy = p0.g === 'v' ? 46 : 20;
    if (ax > sx && ax > ay) {
      bouge(dx > 0 ? 1 : -1);
      p0 = { x: e.clientX, y: e.clientY, t: p0.t, g: 'h' };
    } else if (ay > sy && ay > ax) {
      dy < 0 ? saute() : glisse();
      p0 = { x: e.clientX, y: e.clientY, t: p0.t, g: 'v' };
    }
  });
  root.addEventListener('pointerup', () => {
    if (p0 && !p0.g && performance.now() - p0.t < 260 && !(G.q && G.q.st === 1)) saute();
    p0 = null;
  });
  root.addEventListener('pointercancel', () => (p0 = null));
  root.addEventListener('contextmenu', e => e.preventDefault());
  D.sb.addEventListener('pointerdown', e => {
    e.stopPropagation();
    e.preventDefault();
    boost();
  });
  D.sp.onclick = pause;
  const key = e => {
    if (!root.isConnected || !D.so.hidden || !G) return;
    const k = e.key;
    if (G.st === 'menu') return;
    if (k === 'ArrowLeft' || k === 'q') bouge(-1);
    else if (k === 'ArrowRight' || k === 'd') bouge(1);
    else if (k === 'ArrowUp' || k === ' ' || k === 'z') saute();
    else if (k === 'ArrowDown' || k === 's') glisse();
    else if (k === 'Enter' || k === 'Shift') G.q && G.q.st === 1 ? (G.q.go = true) : boost();
    else if (k === 'Escape' || k === 'p') pause();
    else if ('123'.includes(k) && G.q && G.q.st === 1 && +k <= G.n) bouge(+k - 1 - G.lane);
    else return;
    e.preventDefault();
  };
  addEventListener('keydown', key);
  const vis = () => document.hidden && pause();
  document.addEventListener('visibilitychange', vis);

  // ============================================================ boucle d'affichage
  let raf = 0,
    last = 0,
    dl = 1 / 60;
  const stop = () => {
    cancelAnimationFrame(raf);
    removeEventListener('keydown', key);
    document.removeEventListener('visibilitychange', vis);
    jxMus(null);
    if (G && G.st === 'run') {
      sv.bourse += G.ecl;
      if (G.m > sv.best) sv.best = Math.floor(G.m);
      save();
    }
    W.dispose();
    RUN = null;
    if (RUN_T) {
      const t = RUN_T;
      RUN_T = null;
      titreUp(t);
    }
  };
  const loop = now => {
    if (!root.isConnected) return stop();
    raf = requestAnimationFrame(loop);
    const ms = Math.min(100, now - (last || now - 16));
    last = now;
    if (document.hidden || G.hold) return;
    // la durée d'image est lissée : pas de tremblement quand le téléphone arrondit l'heure
    const d = Math.min(0.05, ms / 1000);
    dl += (d - dl) * (Math.abs(d - dl) > 0.012 ? 1 : 0.22);
    if (G.st === 'pause' || (G.st === 'quiz' && G.gel > 40)) return;
    G.gel = G.st === 'quiz' ? (G.gel || 0) + 1 : 0;
    W.perf(ms);
    tick(dl);
  };
  menu();
  last = 0;
  raf = requestAnimationFrame(loop);
}
