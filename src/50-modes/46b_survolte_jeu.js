/**
 * Survolté, la course infinie : règles, commandes, écrans (le décor est dans 46a_survolte_monde.js)
 *
 * Trois couloirs : on change de couloir, on saute, on glisse. Éclairs → jauge → mode Survolté (invincible).
 * De temps en temps un drone livre un colis : le temps ralentit, la bonne réponse fait tomber la surprise.
 * Tous les kilomètres, un boss (46c_survolte_boss.js) : esquiver ses attaques, puis répondre pour le toucher.
 * À zéro vie, une série de questions sans faute réarme.
 * État enregistré : S.run = { best, by, n, mode, cfg, bourse, ten, own, mis, mlv, tuto, boss: { n°: { n, e, t } } }.
 */

// t : secondes pour répondre · v0 : vitesse de départ · acc : accélération · qe : secondes entre deux surprises
// base : questions sans faute pour repartir la première fois · dur : une mauvaise réponse coûte une vie · bp : points de vie d'un boss
const RUN_MODES = {
  calme: {
    n: 'Tranquille',
    d: '4 vies, 16 s par question',
    t: 16,
    vies: 4,
    v0: 13.5,
    acc: 0.65,
    qe: 13,
    base: 2,
    bp: 8,
    c: '#2e9e5b'
  },
  normal: {
    n: 'Sous tension',
    d: '3 vies, 11 s par question',
    t: 11,
    vies: 3,
    v0: 16,
    acc: 1,
    qe: 11.5,
    base: 3,
    bp: 11,
    c: '#f0a800'
  },
  dur: {
    n: 'Survolté',
    d: '3 vies, 7 s, ça décoiffe',
    t: 7,
    vies: 3,
    v0: 19.5,
    acc: 1.35,
    qe: 10,
    base: 4,
    bp: 14,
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
    qe: 11.5,
    base: 3,
    bp: 11,
    c: '#2f7dff'
  }
};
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
    qe: c.q ? [24, 11.5, 7][c.q - 1] : m.qe,
    base: m.base,
    bp: m.bp,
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
  faux: ['Merci pour le colis !', 'Relis le chapitre, je t’attends.', 'Retour à l’expéditeur !'],
  tard: ['Trop lent ! Je le garde.', 'Le livreur n’attend pas.'],
  colis: ['Tiens, le livreur.', 'Touche pas à ce colis !', 'Il est pour moi, celui-là !'],
  mort: ['Et un apprenti bien cuit !', 'Disjoncté ! Ha ha !', 'Tu fais moins le malin.'],
  rearm: ['Quoi ?! Il repart ?', 'Tu as triché. Tu as révisé.']
};
const RUN_MIS = {
  saut: [n => `Saute ${n} obstacles`, [10, 30, 70, 150]],
  gliss: [n => `Glisse sous ${n} obstacles`, [5, 20, 45, 100]],
  ecl: [n => `Ramasse ${n} éclairs`, [120, 400, 900, 2000]],
  dist: [n => `Cours ${dNum(n)} m d’une traite`, [500, 1000, 2000, 4000]],
  porte: [n => `Gagne ${n} colis du drone`, [2, 6, 15, 40]],
  boss: [n => `Bats ${n} boss`, [1, 3, 7, 15]],
  boost: [n => `Déclenche ${n} fois le mode Survolté`, [2, 6, 15, 30]],
  cad: [n => `Ouvre ${n} boîtes surprises`, [3, 10, 25, 60]],
  frole: [n => `Frôle ${n} obstacles`, [3, 10, 25, 60]],
  orage: [n => `Échappe à ${n} orage${n > 1 ? 's' : ''} de la Surtension`, [1, 3, 8, 15]],
  casse: [n => `Pulvérise ${n} obstacles en mode Survolté`, [5, 20, 60, 120]],
  rearm: [n => `Réarme ${n} fois sans faute`, [1, 3, 6, 12]]
};
/** Récompenses au choix après un boss, valables jusqu'à la fin de la course. */
const RUN_UP = {
  max: ['Un fusible de plus', 'une vie en plus, tout de suite', 'heart'],
  aim: ['Aimant de poche', 'les éclairs proches viennent à toi', 'bolt'],
  jus: ['Gros condensateur', 'ta jauge se remplit bien plus vite', 'flash'],
  dur: ['Batterie longue durée', 'le mode Survolté dure 3 s de plus', 'run'],
  sh: ['Différentiel de poche', 'un bouclier à chaque colis gagné', 'shield'],
  or: ['Prime de risque', 'moitié plus d’éclairs', 'trophy'],
  temps: ['Sang-froid', 'un tiers de temps en plus pour répondre', 'clock'],
  crit: ['Main sûre', 'coups critiques bien plus faciles', 'target']
};
IC.heart =
  IC.heart ||
  '<path d="M12 20s-7-4.6-9-9c-1.500-3.600 1-7 4.200-7 2 0 3.700 1.200 4.800 3 1.100-1.800 2.800-3 4.800-3 3.200 0 5.700 3.400 4.200 7-2 4.400-9 9-9 9z"/>';
IC.flash = IC.flash || '<path d="M5 8h14v11H5zM9 8V4h6v4M12 11v5M9.500 13.500h5"/>';
IC.target =
  IC.target ||
  '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4"/><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4"/>';
IC.boss =
  '<path d="M4 9l2-5 3 3h6l3-3 2 5v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M8 11l2.500 1.500M16 11l-2.500 1.500M9 16h6"/>';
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
 <div class="sv-rep" id="sd" hidden></div>
 <div class="sv-bbar" id="sbb" hidden><b id="sbn"></b><span id="sbv"></span></div><div class="sv-alerte" id="sal" hidden></div>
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
    'so',
    'sbb',
    'sbn',
    'sbv',
    'sal'
  ].forEach(k => (D[k] = document.getElementById(k)));
  D.s3.innerHTML = '';
  const W = runWorld(D.s3),
    LX = [-2.4, 0, 2.4],
    VUE = 124, // distance générée d'avance
    GR = 39, // gravité et élan : 2 m de haut, 0,64 s
    JV = 12.5;
  W.setHero(sv.ten);
  W.reset(0, sv.mo || 0);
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
  const lieu = () => {
    const B = RUN_MONDES[G.mo % RUN_MONDES.length];
    info(`<b>${B.n}</b><span>${B.dit}</span>`, 'zone', 5.5);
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
    if (!G.vues.some(x => x.it === it && !x.ok)) G.vues.push({ it, d, ok: false });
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
    boss: null,
    bossAt: 620,
    bn: 0,
    defi: null,
    up: {},
    tirs: [],
    lance: 0,
    piste0: false,
    cur: 34,
    evAt: 0,
    evi: 0,
    safe: 1,
    mo: 0, // monde traversé, un de plus à chaque boss battu
    fr: 0, // distance où commence le suivant
    ok: 0,
    serie: 0,
    vues: [], // questions posées : { it, d, ok }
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
    W.warn.forEach(w => (w.visible = false));
    W.foud.forEach(w => (w.visible = false));
    G.obs = [];
    G.plat = [];
    G.cad = [];
    G.bol = [];
    W.bossMet(null);
    W.colis.visible = false;
    W.orbes.forEach(o => (o.visible = false));
    D.sbb.hidden = D.sal.hidden = true;
  };
  const vit = () => cfg.v0 + Math.min(14, (G.m / 190) * cfg.acc) + G.rearm * 1.1;
  const dif = () => Math.min(1, (G.m / 2600) * cfg.acc + G.rearm * 0.06 + (cfg.mode === 'dur' ? 0.12 : 0));
  const partir = defi => {
    cfg = runCfg(sv.mode);
    pool = runPool(cfg.src);
    bag = [];
    if (G) vide();
    G = RUN = neuf();
    Object.assign(G, { tick, sim, stop, cfg, D, bouge, saute, glisse, boost, W });
    G.mo = typeof defi === 'number' ? defi % RUN_MONDES.length : 0;
    W.reset(0, G.mo);
    if (sv.tuto) G.lieuA = 9;
    G.st = 'run';
    G.play = true;
    G.cv = 4;
    G.evAt = cfg.v0 * cfg.qe * 0.8;
    G.vueT = 0;
    if (typeof defi === 'number') {
      // duel direct contre un boss, depuis le menu
      G.defi = defi;
      G.cur = 26;
      G.evAt = 0;
      G.bossAt = 0;
    } else if (!sv.tuto) {
      ajoute('disj', 1, 30);
      ajoute('cable', 1, 56);
      ajoute('gaine', 1, 82);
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
    jxMus('survolte');
    jxWake() && jxCharge('boss').catch(() => {});
    dit('z', pick(RUN_DIT.coucou), 2.2);
    sv.n++;
    save();
  };

  // ============================================================ génération de la piste
  const ajoute = (t, lane, s) => {
    const o = { t, d: RUN_OBS[t], lane, s, g: W.get(t) };
    o.g.position.set(o.d.w ? 0 : LX[lane], t === 'roule' ? 0.82 : 0, -s);
    if (t === 'domino' || t === 'bobinage') o.g.rotation.y = (Math.random() - 0.5) * 0.4;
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
    b: ['fusible', 'resist', 'domino', 'bobinage', 'flaque'],
    h: ['agrafe'],
    m: ['disj', 'wago', 'condo', 'bornier']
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
      ajoute(p === 'B' ? 'cable' : 'gaine', 1, s);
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
      s0 = G.cur + 6;
    if (G.cur >= G.bossAt) {
      // la piste se vide : le boss a besoin de place
      G.boss = { i: G.defi != null ? G.defi : prochain(), st: 'attend', s0 };
      G.piste0 = true;
      return;
    }
    const k = ['q', 'q', 'o'][G.evi++ % 3];
    if (k === 'o') {
      G.orage = { s0, n: 5 + Math.min(4, Math.floor(G.m / 900)), k: 0, st: 0, t: 0 };
      G.cur = s0 + v * (2 + G.orage.n * 1.15);
    } else {
      G.q = { st: 0, s0 };
      G.piste0 = true;
      return;
    }
    G.evAt = G.cur + v * cfg.qe * (0.85 + Math.random() * 0.3);
  };
  /** Le prochain boss : au hasard parmi les moins battus, jamais deux fois dans la même course, ni deux fois le même thème. */
  const prochain = () => {
    const n = i => ((sv.boss || {})[i] || { n: 0 }).n,
      F = G.vusB || (G.vusB = []),
      th = F.length ? RUN_BOSS[F[F.length - 1]].th : -1;
    let L = RUN_BOSS.map((_, i) => i).filter(i => !F.includes(i) && RUN_BOSS[i].th !== th);
    if (!L.length) L = RUN_BOSS.map((_, i) => i);
    const m = Math.min(...L.map(n)),
      i = pick(L.filter(i => n(i) === m));
    F.push(i);
    return i;
  };
  /** Une question prête à afficher : { it, t, T, D: [{ t, ok }] }. */
  const poser = (it, k = 1) => {
    const lu = Math.max(0, (it.t.length + (it.a ? it.a.slice(0, 3).join('').length : 0) - 60) / 40);
    return {
      it,
      t: (it.k === 'vf' ? 'Vrai ou faux ? ' : '') + it.t,
      T:
        (cfg.t * k * (cfg.acc > 1.2 ? Math.pow(0.985, G.ok) : Math.pow(0.993, G.ok)) + lu) *
        (G.up.temps ? 1.34 : 1),
      D:
        it.k === 'vf'
          ? [
              { t: 'Vrai', ok: it.v === true },
              { t: 'Faux', ok: it.v === false }
            ]
          : shuf([
              { t: it.a[0], ok: true },
              ...shuf(it.a.slice(1))
                .slice(0, 2)
                .map(t => ({ t, ok: false }))
            ])
    };
  };
  /** La piste reprend, avec une pluie d'éclairs le temps que les obstacles reviennent. */
  const reprise = pluie => {
    G.piste0 = false;
    if (pluie)
      for (let i = 0; i < 3; i++)
        for (let k = 0; k < 9; k++)
          eclair(LX[i], 0.95 + (i === 1 ? 0 : Math.sin(k * 0.8) * 0.5), G.m + 13 + k * 3.1);
    else ligne(1, G.m + 14, 7);
    G.cur = G.m + 66;
    G.evAt = G.cur + vit() * cfg.qe * (0.85 + Math.random() * 0.3);
  };
  const prevoir = () => {
    while (!G.piste0 && G.cur < G.m + VUE) {
      if (G.cur >= G.evAt) {
        // une seule question ou un seul orage à la fois, jamais pendant un vol
        if (!G.q && !G.orage && !G.fly && !G.boss) {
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
        ajoute(pick(['disj', 'wago', 'condo']), a, s + 8);
        ajoute(
          pick(TYPE.b),
          aut.find(i => i !== a),
          s + 15
        );
        ajoute(pick(['disj', 'wago', 'condo']), a, s + 23);
        G.safe = l;
        G.cur += 28 + vit() * 0.95;
      } else if (r < 0.2 && G.m > 260) {
        // des tourets sans freins roulent vers toi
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
    const l = Math.max(0, Math.min(2, G.lane + d));
    if (l === G.lane) return;
    G.pl = G.lane;
    G.lane = l;
    G.laneT = 0;
    jxFx('couloir');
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
    if (G.st !== 'run' || G.jus < 100 || G.bo > 0 || G.fly || !D.sd.hidden) return;
    G.jus = 0;
    G.bo = G.up.dur ? 9 : 6;
    G.boM = G.bo;
    pop('SURVOLTÉ !', 'big');
    dit('z', pick(RUN_DIT.boost));
    W.flash(0.8);
    W.secoue(0.7);
    W.burst(G.x, G.y + 1, 0, '#ffd23d', 60, 9, 4);
    jxVite(1.06);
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
    const libre = !G.orage && !G.boss,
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
    if (G.up.or) {
      G.rab = (G.rab || 0) + n / 2;
      n += Math.floor(G.rab);
      G.rab %= 1;
    }
    G.ecl += n;
    if (!G.bo) G.jus = Math.min(100, G.jus + n * (G.up.jus ? 2.7 : 1.6));
    stat('ecl', n);
  };

  // ============================================================ questions
  /** Affiche une question et ses réponses ; rep(i) reçoit le choix (-1 : trop tard). Le temps ralentit. */
  const ouvre = (q, rep) => {
    G.pan = { q, rep, left: q.T, fait: false };
    G.tsT = 0.3;
    D.sqt.textContent = q.t;
    D.sq.className = 'sv-q' + (q.t.length > 74 ? ' long' : '') + (G.boss ? ' duel' : '');
    D.sq.hidden = false;
    D.sif.hidden = D.sb.hidden = true;
    D.sd.className = 'sv-rep' + (q.D.length === 2 ? ' n2' : '');
    D.sd.innerHTML = q.D.map(
      (d, i) => `<button data-d="${i}"><i>${'ABC'[i]}</i><span>${esc(d.t)}</span></button>`
    ).join('');
    D.sd.hidden = false;
    D.sd.querySelectorAll('button').forEach(b => (b.onclick = () => choisir(+b.dataset.d)));
    jxFx('question');
    fxBuzz(15);
  };
  const choisir = i => {
    const p = G.pan;
    if (!p || p.fait || G.st !== 'run') return;
    p.fait = true;
    const ok = i >= 0 && p.q.D[i].ok;
    D.sd.querySelectorAll('button').forEach((b, k) => {
      b.disabled = true;
      b.classList.add(p.q.D[k].ok ? 'ok' : k === i ? 'ko' : 'off');
    });
    D.sq.classList.add('fait');
    score(p.q.it, ok);
    if (ok) {
      G.ok++;
      G.serie++;
      jxFx('juste');
    } else {
      G.serie = 0;
      jxFx('faux');
      W.secoue(0.5);
      rouge();
    }
    // on laisse voir la bonne réponse, un peu plus longtemps après une erreur
    p.ok = ok;
    p.pris = i < 0 ? '' : p.q.D[i].t;
    p.lire = jxExplOn(ok);
    p.fin = p.lire ? (ok ? 0.55 : 0.9) : ok ? 0.5 : 1.5;
    G.vues.push({ it: p.q.it, d: p.pris || 'trop tard', ok });
    p.rep(i, ok, p.left / p.q.T);
  };
  const ferme = () => {
    G.pan = null;
    D.sq.hidden = D.sd.hidden = true;
    D.sb.hidden = false;
  };
  const panneau = d0 => {
    const p = G.pan;
    if (!p) return;
    if (!p.fait) {
      p.left -= d0;
      const k = Math.max(0, p.left / p.q.T);
      D.sqb.style.transform = `scaleX(${k})`;
      if (!p.bas && k < 0.32) ((p.bas = true), D.sq.classList.add('low'));
      if (p.left <= 0) choisir(-1);
    } else if ((p.fin -= d0) <= 0) {
      const f = p.suite,
        suite = () => {
          ferme();
          if (f) f();
        };
      if (!p.lire) return suite();
      G.st = 'lire';
      G.play = false;
      D.sq.hidden = D.sd.hidden = true;
      jxMuffle(true);
      jxExpl(ov, p.q.it, p.ok, p.q.D.find(x => x.ok).t, p.pris, () => {
        ov('');
        G.st = 'run';
        G.play = true;
        G.tsc = 0.12;
        G.inv = Math.max(G.inv, 0.8);
        jxMuffle(false);
        suite();
      });
    }
  };

  // ---- le drone et son colis
  const colisOuvre = q => {
    q.st = 1;
    q.t = 0;
    G.bo = 0;
    jxVite(1);
    jxMuffle(true, 1300);
    W.colis.visible = true;
    W.colis.position.set(7, 8, -16);
    W.colis.children[1].visible = W.colis.children[2].visible = true;
    if (Math.random() < 0.6) dit('z', pick(RUN_DIT.colis), 2.2);
    if (!sv.vuC) {
      sv.vuC = 1;
      dit('h', 'Une livraison ! Il veut le bon code.', 3.4);
    }
    Object.assign(q, poser(draw()));
    ouvre(q, (i, ok) => {
      q.st = ok ? 2 : 3;
      q.t = 0;
      G.pan.suite = () => {
        G.tsT = 1;
        jxMuffle(false);
        if (ok) return;
        const b = q.D.find(y => y.ok).t;
        if (!jxExplOn(false)) info(`<b>La bonne réponse : ${esc(b)}</b>${esc(cours1(q.it.x))}`, 'ko', 5.6);
        dit('z', pick(i < 0 ? RUN_DIT.tard : RUN_DIT.faux));
        G.q = null;
        if (cfg.dur) {
          G.vies--;
          G.cause = 'une mauvaise réponse';
          hud();
          if (G.vies <= 0) return mort();
          pop('Une vie de moins', 'ko');
        } else {
          G.jus = Math.max(0, G.jus - 30);
          pop('Colis perdu', 'ko');
        }
        reprise(false);
      };
    });
  };
  const colisVit = d0 => {
    const q = G.q,
      c = W.colis;
    if (!c.visible) return;
    if (q && q.it) q.t += d0;
    const k = Math.min(1, d0 * 4.5),
      vers = (x, y, z, f = k) => {
        c.position.x += (x - c.position.x) * f;
        c.position.y += (y - c.position.y) * f;
        c.position.z += (z - c.position.z) * f;
      };
    if (q && q.st === 1) vers(Math.sin(G.t * 2) * 0.7, W.cam.aspect < 1 ? 3.3 : 3.6, -4.6);
    else if (q && q.st === 2) {
      // gagné : il se pose devant toi et le colis s'ouvre
      vers(G.x, G.y + 2.5, -1.1, Math.min(1, d0 * 9));
      if (q.t > 0.42 && !q.pris) {
        q.pris = true;
        G.q = null;
        stat('porte');
        W.burst(G.x, G.y + 1.5, -0.6, '#c58bff', 60, 9);
        W.flash(0.35);
        gagne(8 + Math.min(12, G.serie * 2));
        if (G.up.sh && G.sh < 3) G.sh++;
        pop(cadeau(), 'gold');
        if (!jxExplOn(true))
          info(`<b>Exact${G.serie > 2 ? `, ${G.serie} de suite` : ''}</b>${esc(cours1(q.it.x))}`, 'ok', 3.8);
        if (Math.random() < 0.4) dit('z', pick(RUN_DIT.juste));
        c.children[1].visible = c.children[2].visible = false;
        reprise(true);
      }
    } else {
      c.position.y += d0 * 9;
      c.position.z -= d0 * 16;
      if (c.position.y > 13) c.visible = false;
    }
  };

  // ============================================================ boules d'énergie et boss
  const tir = (c, a, b, dur, fin) => {
    const o = W.orbes.find(x => !x.visible);
    if (!o) return fin();
    o.h.material.color.set(c);
    o.b.material.color.set('#ffffff');
    o.visible = true;
    G.tirs.push({ o, a, b, dur, t: 0, c, fin });
  };
  const tirs = d0 => {
    for (let i = G.tirs.length - 1; i >= 0; i--) {
      const q = G.tirs[i],
        b = q.b();
      q.t += d0;
      const u = Math.min(1, q.t / q.dur),
        o = q.o.position;
      o.set(
        q.a[0] + (b[0] - q.a[0]) * u,
        q.a[1] + (b[1] - q.a[1]) * u + Math.sin(u * Math.PI) * 1.1,
        q.a[2] + (b[2] - q.a[2]) * u
      );
      q.o.scale.setScalar(0.8 + Math.random() * 0.5);
      W.burst(o.x, o.y, o.z, q.c, 2, 1.6, 0, 0.3);
      if (u >= 1) {
        q.o.visible = false;
        G.tirs.splice(i, 1);
        q.fin();
      }
    }
  };
  const bpos = () => {
      const p = W.boss ? W.boss.G.position : { x: 0, y: 3, z: -10 };
      return [p.x, p.y, p.z + 1];
    },
    bpv = () => {
      const b = G.boss;
      D.sbv.innerHTML = Array.from(
        { length: b.max },
        (_, i) => `<i class="${i < b.hp ? 'on' : ''}"></i>`
      ).join('');
    };
  const bdit = (k, d = 2.4) => dit('z', typeof k === 'string' ? k : pick(k), d);
  const bossEntre = b => {
    const B = RUN_BOSS[b.i];
    Object.assign(b, {
      st: 'intro',
      t: 0,
      max: cfg.bp + Math.min(4, G.bn),
      tour: 0,
      err: 0,
      t0: G.t,
      bag: []
    });
    b.hp = b.max;
    W.bossMet(b.i);
    jxMus('boss');
    G.bo = 0;
    jxVite(1);
    D.sbb.style.setProperty('--bc', B.c);
    D.sbn.textContent = B.n;
    bpv();
    D.sal.innerHTML = `<small>Boss · ${esc(STAGES[RUN_BOSS[b.i].th][0])}</small><b>${esc(B.n)}</b><span>${esc(B.s)}</span>`;
    D.sal.style.setProperty('--bc', B.c);
    D.sal.hidden = false;
    D.sif.hidden = true;
    jxFx('alerte');
    fxBuzz([40, 60, 40]);
    W.secoue(0.6);
    // l'arrivée laisse le temps de voir : plus aucun obstacle devant
  };
  const bossQ = () => {
    const b = G.boss;
    if (!b.bag.length) {
      const L = runPool(String(RUN_BOSS[b.i].th));
      b.bag = shuf(L.length >= 10 ? L : pool);
    }
    const it = b.bag.pop();
    b.st = 'ques';
    ouvre(poser(it, 0.85), (i, ok, reste) => {
      const B = RUN_BOSS[b.i],
        crit = ok && reste > (G.up.crit ? 0.36 : 0.6);
      if (ok) {
        G.lance = 0.35;
        tir('#ffd23d', [G.x + 0.4, G.y + 1.6, -0.3], bpos, 0.3, () => {
          if (!W.boss || !G.boss) return;
          b.hp = Math.max(0, b.hp - (crit ? 2 : 1));
          W.boss.hit = crit ? 1.5 : 1;
          const p = bpos();
          W.burst(p[0], p[1], p[2], crit ? '#ffffff' : '#ffe14a', crit ? 60 : 34, crit ? 12 : 8);
          W.secoue(crit ? 0.8 : 0.4);
          if (crit) W.flash(0.6);
          jxFx(crit ? 'eclair' : 'casse');
          fxBuzz(crit ? 50 : 25);
          pop(
            crit ? 'COUP CRITIQUE !' : pick(['Touché !', 'Bien vu !', 'Dans les dents !']),
            crit ? 'gold' : ''
          );
          bpv();
          gagne(5);
          if (b.hp > 0 && Math.random() < 0.55) bdit(B.aie, 1.6);
        });
      } else {
        b.err++;
        const x = bpos();
        tir(
          B.c,
          x,
          () => [G.x, G.y + 1.1, 0],
          0.45,
          () => {
            if (G.st !== 'run') return;
            W.burst(G.x, G.y + 1, 0, B.c, 40, 9);
            W.secoue(0.9);
            jxFx('choc');
            G.xr = 0.45;
            if (G.sh) {
              G.sh--;
              pop('Le 30 mA a coupé !', 'blue');
              return hud();
            }
            G.vies--;
            G.cause = B.n;
            fxBuzz([70, 40, 90]);
            hud();
            if (G.vies <= 0) {
              ferme();
              return mort();
            }
            bdit(B.dit, 2);
          }
        );
      }
      G.pan.fin = ok ? 0.85 : 2.1;
      G.pan.suite = () => {
        if (G.st !== 'run') return;
        b.k++;
        if (b.hp <= 0) {
          b.st = 'ko';
          b.t = 0;
          G.tsT = 0.35;
          bdit(B.fin, 3);
          jxMus(null);
        } else if (b.k >= 4) {
          b.st = 'souffle';
          b.t = 0;
          G.tsT = 1;
        } else bossQ();
      };
    });
  };
  // ce que le boss lance : [genre, couloirs] ; tout se saute, se passe dessous ou s'évite
  const JETS = [
    ['cable', [1]],
    ['gaine', [1]],
    ['roule', [0, 1]],
    ['roule', [1, 2]],
    ['roule', [0, 2]],
    ['bobinage', [0, 1, 2]],
    ['domino', [0, 2]],
    ['disj', [0, 1]],
    ['disj', [1, 2]]
  ];
  const bossVit = (d, d0) => {
    const b = G.boss,
      B = RUN_BOSS[b.i];
    if (b.st === 'attend') {
      if (G.m >= b.s0) bossEntre(b);
      return;
    }
    b.t += d;
    if (b.st === 'intro') {
      if (b.t > 1 && !b.x) ((b.x = 1), bdit(B.dit, 2.6), (D.sbb.hidden = false));
      if (b.t > 2.7) {
        D.sal.hidden = true;
        b.st = 'att';
        b.t = 0;
        if (!sv.vuBoss) {
          sv.vuBoss = 1;
          info(
            '<b>Esquive, puis réponds</b>Chaque bonne réponse le touche. Vite et juste : coup critique !',
            'gold',
            5
          );
        }
      }
    } else if (b.st === 'att') {
      if (!b.go) {
        b.go = true;
        b.n = 3 + Math.min(3, b.tour + Math.floor(dif() * 3));
        b.j = 0;
        if (b.tour % 2 === 0) G.orage = { n: b.n, k: 0, st: 1, t: 0.4, boss: true };
      }
      if (b.tour % 2 === 0) {
        if (!G.orage) b.fini = 1;
      } else {
        // il lance des objets, un par un
        const gap = 1.12 - dif() * 0.25;
        if (b.j < b.n && b.t > 0.4 + b.j * gap) {
          const A = JETS.filter(j => !B.jets || B.jets.includes(j[0])),
            [k, L] = pick(A.length > 1 && Math.random() < 0.7 ? A : JETS),
            s = G.m + vit() * 1.75,
            P = bpos();
          L.forEach(l => {
            const o = ajoute(k, l, s);
            o.jet = { t: 0, x: P[0], y: P[1], z: G.m - P[2] };
            if (k === 'roule') o.rl = 3;
          });
          const lb = [0, 1, 2].filter(l => !L.includes(l));
          if (lb.length && k !== 'cable' && k !== 'gaine') ligne(pick(lb), s - 3, 4);
          b.j++;
          jxFx('couloir');
        }
        if (b.j >= b.n && !G.obs.some(o => !o.hit && o.s > G.m)) b.fini = 1;
      }
      if (b.fini) {
        b.fini = b.go = 0;
        b.tour++;
        b.k = 0;
        bossQ();
      }
    } else if (b.st === 'souffle') {
      if (b.t > 0.8) {
        b.st = 'att';
        b.t = 0;
        bdit(B.dit, 2);
      }
    } else if (b.st === 'ko') {
      b.r = (b.r || 0) + d0;
      if (Math.random() < d0 * 16) {
        const p = bpos();
        W.burst(
          p[0] + (Math.random() - 0.5) * 3,
          p[1] + (Math.random() - 0.5) * 3,
          p[2],
          pick([B.c, '#ffe14a', '#ffffff']),
          16,
          9
        );
        W.boss.hit = 1;
        W.secoue(0.35);
        jxFx('casse');
      }
      if (b.r > 1.9) bossMort(b);
    }
  };
  const bossMort = b => {
    const p = bpos(),
      B = RUN_BOSS[b.i],
      R1 = sv.boss || (sv.boss = {}),
      v = R1[b.i] || (R1[b.i] = { n: 0, e: 99 });
    for (const c of [B.c, '#ffe14a', '#ffffff']) W.burst(p[0], p[1], p[2], c, 60, 16, 5, 2);
    W.flash(1.2);
    W.secoue(1.4);
    jxFx('eclair');
    jxFx('record');
    fxBuzz([60, 40, 60, 40, 120]);
    W.bossMet(null);
    v.n++;
    v.e = Math.min(v.e, b.err);
    G.boss = null;
    G.bn++;
    G.bt = G.t - b.t0;
    G.berr = b.err;
    D.sbb.hidden = true;
    D.sz.hidden = true;
    stat('boss');
    gagne(60 + 20 * G.bn);
    if (G.vies < G.max) G.vies++;
    hud(true);
    save();
    G.tsT = 1;
    G.tsc = 0.5;
    pop('BOSS VAINCU !', 'big');
    G.inv = 3;
    G.bossAt = G.m + 1000 + 150 * G.bn;
    if (G.defi != null) return void (G.victoire = 1.7);
    jxMus('survolte');
    G.prime = 1.5;
  };
  /** Trois récompenses, on en garde une. */
  const prime = () => {
    const L = shuf(Object.keys(RUN_UP).filter(k => !G.up[k] || k === 'max')).slice(0, 3);
    G.st = 'choix';
    ov(
      `<div class="rn-card sv-card sv-prime"><small>Boss vaincu</small><h3>Choisis ta récompense</h3><p>Elle dure jusqu’à la fin de la course.</p>${L.map(k => `<button data-up="${k}">${ic(RUN_UP[k][2])}<span><b>${RUN_UP[k][0]}</b><small>${RUN_UP[k][1]}</small></span></button>`).join('')}</div>`
    );
    D.so.querySelectorAll('[data-up]').forEach(
      b =>
        (b.onclick = () => {
          const k = b.dataset.up;
          G.up[k] = 1;
          if (k === 'max') ((G.max = Math.min(8, G.max + 1)), (G.vies = Math.min(G.max, G.vies + 1)));
          ov('');
          G.st = 'run';
          G.tsc = 0.2;
          G.inv = 1.5;
          jxFx('cadeau');
          pop(RUN_UP[k][0], 'gold');
          hud(true);
          reprise(true);
          // un boss battu, un nouveau monde : son entrée est juste devant
          sv.mo = ++G.mo % RUN_MONDES.length;
          G.fr = G.m + 54;
          W.monde(sv.mo, G.fr);
        })
    );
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
        if (o.boss) return;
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
          const f = { d: { n: o.boss ? RUN_BOSS[G.boss.i].n : 'la foudre en personne' }, s: -99, g: null };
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
    W.orbes.forEach(o => (o.visible = false));
    G.tirs = [];
    G.pan = null;
    G.tsT = 1;
    D.sal.hidden = true;
    pop('DISJONCTÉ !', 'ko big');
    dit('z', G.boss && G.boss.max ? pick(RUN_BOSS[G.boss.i].dit) : pick(RUN_DIT.mort), 4);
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
          const lire = jxExplOn(true);
          G.vues.push({ it, d: '', ok: true });
          E('rfb').innerHTML = lire
            ? `<div class="fb ok">${explainHTML(it, true, '')}</div><button class="btn y" id="rnx">${k >= N ? 'Repartir' : 'Question suivante'}</button>`
            : `<div class="fb ok"><b>Juste.</b> ${esc(cours1(it.x))}</div>`;
          // sans explication, on enchaîne tout seul
          const suite = () => {
            clearTimeout(tm);
            if (G.st !== 'quiz' || !D.so.isConnected) return;
            k >= N ? rearme() : etape();
          };
          const tm = lire ? 0 : setTimeout(suite, 1500);
          if (lire) {
            E('rnx').onclick = suite;
            E('rnx').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          } else D.so.onclick = () => ((D.so.onclick = null), suite());
        } else {
          note(it, extra || 'trop tard');
          const pr = 100;
          const carte = D.so.querySelector('.sv-card'),
            bt = `${sv.bourse >= pr ? `<button class="btn y" id="rre">Retenter la série · ${pr} éclairs</button>` : ''}<button class="btn${sv.bourse >= pr ? '' : ' y'}" id="rnx">Voir mon résultat</button>`,
            m = Math.floor(G.m);
          E('rfb').innerHTML = `<div class="fb ko">${explainHTML(it, false, '')}</div>`;
          // le verdict d'abord : perdu, la distance, le record ; la correction est juste en dessous
          carte.querySelector('header').outerHTML =
            G.defi != null
              ? `<div class="jx-per"><h3>C’est perdu</h3><p>${esc(RUN_BOSS[G.defi].n)} gagne ce duel.</p>${bt}</div>`
              : jxPerdu(
                  m,
                  sv.best || 0,
                  ' m',
                  extra === 'trop tard'
                    ? 'Trop tard : la course s’arrête ici.'
                    : 'Mauvaise réponse : la course s’arrête ici.',
                  bt
                );
          carte.querySelector('.rn-tm').hidden = true;
          const ko = carte.querySelectorAll('.rn-n i')[k];
          if (ko) ko.className = 'ko';
          if (G.defi == null && m > (sv.best || 0) && m > 100) {
            jxFx('record');
            fxConfetti(carte.querySelector('.jx-pn b'), 50);
          }
          E('rnx').onclick = fin;
          if (E('rre'))
            E('rre').onclick = () => {
              sv.bourse -= pr;
              save();
              k = 0;
              etape();
            };
          D.so.scrollTo({ top: 0, behavior: 'smooth' });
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
    G.orage = null;
    G.q = null;
    if (G.piste0 && !G.boss) reprise(false);
    // un boss t'attend là où il en était
    if (G.boss && G.boss.max) Object.assign(G.boss, { st: 'souffle', t: -2.5, go: 0, fini: 0 });
    G.obs.filter(o => o.s < G.m + 60).forEach(o => casse(o));
    G.cv = 6;
    G.bo = 3.5;
    G.inv = 5;
    G.tsc = 1;
    D.sb.hidden = false;
    hud(true);
    pop('RÉARMÉ !', 'big');
    dit('z', pick(RUN_DIT.rearm));
    jxMus(G.boss && G.boss.max ? 'boss' : 'survolte');
    jxFx('survolte');
    W.flash(1);
    stat('rearm');
  };
  const fin = () => {
    const m = Math.floor(G.m),
      r0 = G.defi == null && m > (sv.best || 0),
      r1 = G.defi == null && m > (sv.by[sv.mode] || 0);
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
      D.sbb.hidden =
        true;
    ov(`<div class="rn-card sv-card sv-fin">${G.gagne != null ? `<small>Duel gagné</small><img src="${runBossImg(G.gagne)}" alt=""><h3>${esc(RUN_BOSS[G.gagne].n)} est vaincu !</h3><p>${G.berr ? `${G.berr} erreur${G.berr > 1 ? 's' : ''}` : 'Sans aucune erreur'} · ${Math.round(G.bt)} s</p>` : `<small>${RUN_MODES[sv.mode].n}</small><b class="sv-dist">${dNum(m)} m</b><p class="${r0 && m ? 'rec' : ''}">${r0 && m ? 'Nouveau record !' : r1 && m ? 'Record dans cette difficulté !' : `Record : ${dNum(sv.best)} m`}</p>`}
 ${G.cause && G.gagne == null ? `<p class="sv-cause">Arrêté par <b>${esc(G.cause)}</b>.</p>` : ''}
 <div class="sv-st"><span><b>${G.ecl}</b>éclairs</span><span><b>${G.ok}</b>bonne${G.ok > 1 ? 's' : ''} réponse${G.ok > 1 ? 's' : ''}</span><span><b>${G.bn}</b>boss battu${G.bn > 1 ? 's' : ''}</span></div>
 ${misHTML()}
 <button class="btn y rn-go" id="rag">${G.defi != null ? `${ic('boss')} ${G.gagne != null ? 'Le reprendre' : 'Réessayer'}` : `${ic('run')} Recourir`}</button><button class="btn" id="rme">Menu</button>
 ${jxRevoir(G.vues)}</div>`);
    E('rag').onclick = () => {
      runMis();
      partir(G.defi);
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
 <ul class="rn-help"><li><b>Glisse</b> à gauche, à droite : couloir. Vers le haut, ou <b>touche</b> l’écran : saut. Vers le bas : glissade.</li><li>Le drone et les boss posent des questions : le temps ralentit, touche la bonne réponse.</li><li>Clavier : flèches, espace pour sauter, Entrée pour le mode Survolté.</li></ul></div>`);
    E('rgo').onclick = () => {
      ov('');
      G.st = 'run';
      G.play = true;
      G.tsc = 0.12;
      G.inv = Math.max(G.inv, 0.6);
      jxMuffle(false);
    };
    E('rend').onclick = fin;
    jxBtnBind(E('rso'), () => (G.boss && G.boss.max ? 'boss' : 'survolte'));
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
  /** Les boss, trois par étape du programme, à défier directement. */
  const bosses = () => {
    const V = sv.boss || {};
    ov(
      `<div class="rn-card sv-card sv-bosses"><h3>Les boss</h3><p>Trois par grand thème du CAP. Ils surgissent pendant la course, ou tu vas les chercher.</p>${STAGES.map(
        (g, q) =>
          `<h4>${esc(g[0])}</h4>` +
          RUN_BOSS.map((b, i) => [b, i])
            .filter(z => z[0].th === q)
            .map(
              ([b, i]) =>
                `<button data-bo="${i}" style="--bc:${b.c}"><img src="${runBossImg(i)}" alt=""><span><b>${esc(b.n)}</b><small>${esc(b.s)}</small>${V[i] ? `<em>${ic('trophy')} battu ${V[i].n} fois${V[i].e ? '' : ', sans faute'}</em>` : '<em class="no">pas encore battu</em>'}</span></button>`
            )
            .join('')
      ).join('')}<button class="btn y" id="sfe">Fermer</button></div>`
    );
    E('sfe').onclick = menu;
    D.so.querySelectorAll('[data-bo]').forEach(b => (b.onclick = () => partir(+b.dataset.bo)));
  };
  const vestiaire = () => {
    G.vue = 1;
    const L = RUN_TEN.filter(t => !t.noel || noel() || sv.own.includes(t.id));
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
 <div class="sv-pal" id="vp">${L.map((x, q) => `<button data-q="${q}" aria-label="${esc(x.n)}" class="${q === i ? 'on' : ''}${x.p === 0 || sv.own.includes(x.id) ? '' : ' no'}" style="--a:${x.c[0]};--b:${x.neon || x.c[1]};--d:${x.c[2]}"></button>`).join('')}</div>
 <button class="btn y rn-go" id="vo"${!a && sv.bourse < t.p ? ' disabled' : ''}>${a ? (sv.ten === t.id ? 'Garder' : 'Porter cette tenue') : sv.bourse < t.p ? `Il te manque ${dNum(t.p - sv.bourse)} éclairs` : `Acheter · ${dNum(t.p)} éclairs`}</button></footer>`;
      E('vg').onclick = () => ((i = (i + L.length - 1) % L.length), jxFx('tac'), dessine());
      E('vd').onclick = () => ((i = (i + 1) % L.length), jxFx('tac'), dessine());
      const pal = E('vp'),
        cur = pal.querySelector('.on');
      pal.scrollLeft = cur.offsetLeft - pal.clientWidth / 2 + cur.offsetWidth / 2;
      pal
        .querySelectorAll('button')
        .forEach(b => (b.onclick = () => ((i = +b.dataset.q), jxFx('tac'), dessine())));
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
 ${seg('cmd', 'Changer de couloir', ['en glissant', 'en touchant un côté'], c.cmd || 1)}${jxExplSeg()}${seg('vit', 'Vitesse', ['lente', 'normale', 'rapide'], c.vit || 2)}${seg('q', 'Questions', ['rares', 'normales', 'souvent'], c.q || 2)}
 <label>Sujets<select id="cs"><option value="tout">Tout le programme</option><option value="err">Mes erreurs d’abord</option>${STAGES.map(([t], i) => `<option value="${i}">${esc(t)}</option>`).join('')}</select></label>
 <label class="rn-chk"><input type="checkbox" id="cd"${c.dur ? ' checked' : ''}> Une mauvaise réponse au drone coûte une vie</label></div>`
    );
    const set = (k, v) => ((c[k] = v), save());
    E('ct').oninput = e => ((E('vt').textContent = e.target.value + ' s'), set('t', +e.target.value));
    E('cv').oninput = e => ((E('vv').textContent = e.target.value), set('vies', +e.target.value));
    E('cs').value = c.src || 'tout';
    E('cs').onchange = e => set('src', e.target.value);
    E('cd').onchange = e => set('dur', e.target.checked);
    jxExplBind(D.so);
    D.so.querySelectorAll('.rn-seg[data-k]').forEach(g =>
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
      W.reset(0, sv.mo || 0);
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
 <footer class="sv-f"><div class="sv-bt"><button id="mv">${ic('veste')}Vestiaire</button><button id="mbo">${ic('boss')}Boss${Object.keys(sv.boss || {}).length ? `<em class="v">${Object.keys(sv.boss).length}/${RUN_BOSS.length}</em>` : ''}</button><button id="mm">${ic('trophy')}Missions</button><button id="mr">${ic('regl')}Réglages</button></div>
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
    E('mg').onclick = () => partir();
    E('mv').onclick = vestiaire;
    E('mbo').onclick = bosses;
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
    const j = Math.round(G.bo > 0 ? (G.bo / (G.boM || 6)) * 100 : G.jus);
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
      ['z', D.sz, W.boss && G.boss ? W.boss.G : W.Z, W.boss && G.boss ? 2.6 : 1],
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
      e.style.transform = `translate(${Math.max(w, Math.min(W0 - w, x))}px,${Math.max(D.sq.hidden ? 150 : D.sq.offsetTop + D.sq.offsetHeight + e.offsetHeight + 14, Math.min(H0 - (D.sd.hidden ? 130 : 260), y))}px) translate(-50%,-100%)`;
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
    panneau(d0);
    if (G.st !== 'run') return;
    tirs(d0);
    if (G.st !== 'run') return;
    colisVit(d0);
    if (G.st !== 'run') return;
    if (G.lance > 0) G.lance -= d0;
    if (G.prime > 0 && (G.prime -= d0) <= 0) return prime();
    if (G.victoire > 0 && (G.victoire -= d0) <= 0) {
      G.gagne = G.defi;
      return fin();
    }
    const vv = vit() * (G.bo > 0 ? 1.5 : 1) * (G.stun > 0 ? 0.72 : 1);
    G.cv += (vv - G.cv) * Math.min(1, d * 4);
    const pas = G.cv * d,
      m0 = G.m;
    G.m += pas;
    G.laneT += d;
    for (const k of ['inv', 'stun', 'bo', 'aim', 'dbl', 'surge', 'xr', 'chT'])
      if (G[k] > 0) G[k] = Math.max(0, G[k] - d);
    if (G.boP && !G.bo) jxVite(1);
    G.boP = G.bo > 0;

    // ---- déplacements
    const tx = LX[G.lane],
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
        if (o.jet) {
          // lancé par un boss : il part de ses mains et retombe à sa place
          const j = o.jet,
            u = Math.min(1, (j.t += d / 0.62)),
            sx = o.d.w ? 0 : LX[o.lane],
            y0 = o.t === 'roule' ? 0.82 : 0;
          o.g.position.set(
            j.x + (sx - j.x) * u,
            (j.y - y0) * (1 - u) + y0 + Math.sin(u * Math.PI) * 2.6,
            -(j.z + (o.s - j.z) * u)
          );
          o.g.scale.setScalar(0.3 + 0.7 * u);
          if (u >= 1) {
            o.jet = null;
            W.burst(sx, 0.3, G.m - o.s, '#d9c9a0', 10, 4);
          }
        } else if (o.rl && o.s < G.m + 70) {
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
      if ((aim ? u < 15 : G.up.aim && u < 7) && Math.abs(b.y - cy) < 4)
        b.a = Math.min(1, (b.a || 0) + d * 3.6);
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

    // ---- colis du drone, orage, consignes du premier départ
    if (G.q) {
      const k = G.q;
      if (k.st === 0 && G.m >= k.s0) colisOuvre(k);
    }
    if (G.boss) {
      bossVit(d, d0);
      if (G.st !== 'run') return;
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

    // ---- on entre dans le monde suivant
    if (G.fr && G.m >= G.fr) {
      G.fr = 0;
      lieu();
      jxFx('survolte');
      fxBuzz([25, 30, 60]);
      W.secoue(0.5);
    }
    if (G.lieuA && G.m > G.lieuA) {
      G.lieuA = 0;
      lieu();
    }
    if (Math.floor(G.m / 500) > Math.floor(m0 / 500)) stat('dist', Math.floor(G.m));
    if (sv.best > 150 && m0 < sv.best && G.m >= sv.best) {
      pop('Record battu !', 'gold big');
      jxFx('record');
    }

    // ---- la Surtension vient narguer
    if (!G.orage && !G.boss && !G.q) {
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
    O.vite = false;
    O.lance = G.lance > 0;
    O.sh = G.sh;
    O.invul = G.inv > 0 && G.st === 'run';
    O.xray =
      G.st === 'mort'
        ? G.dead < 0.85 && Math.floor(G.dead * 17) % 2 === 0
        : G.xr > 0 && Math.floor(G.xr * 20) % 2 === 0;
    O.rire = (!D.sz.hidden && !G.boss) || G.st === 'mort';
    const b = G.boss && W.boss ? G.boss : null;
    O.boss = !!b;
    if (b) {
      const q = b.st === 'ques',
        po = W.cam.aspect < 1;
      O.bx = q ? 0 : Math.sin(G.t * 0.7) * 1.6;
      O.by = b.st === 'ko' ? 1.6 : q ? 2.9 : 3.1;
      O.bz = q ? -7.5 : -11;
      O.bs = po ? 0.92 : 1.05;
      O.bk = b.st === 'intro' ? 1.7 : 3;
      O.bcalme = q;
      O.batk = b.st === 'att';
    }
    if (menu0) [O.zx, O.zy, O.zz] = [1.55, 2.35, -2.6];
    else if (b && O.pose !== 'mort') [O.zx, O.zy, O.zz] = [3.6, 4.6, -13];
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
  root.addEventListener('pointerdown', jxWake);
  gesteJeu(root, {
    libre: (e, suite) => G && G.st === 'run' && (suite || !e.target.closest('button')),
    h: bouge,
    v: s => (s < 0 ? saute() : glisse()),
    tap: x => {
      if (!D.sd.hidden) return;
      // au choix : toucher un côté change de couloir, toucher le milieu fait sauter
      if (sv.cfg.cmd === 2 && (x < 0.36 || x > 0.64)) return bouge(x < 0.5 ? -1 : 1);
      saute();
    }
  });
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
    else if (k === 'Enter' || k === 'Shift') boost();
    else if (k === 'Escape' || k === 'p') pause();
    else if ('123'.includes(k) && G.pan && +k <= G.pan.q.D.length) choisir(+k - 1);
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
    if (G.st === 'pause' || G.st === 'lire' || (G.st === 'quiz' && G.gel > 40)) return;
    G.gel = G.st === 'quiz' ? (G.gel || 0) + 1 : 0;
    W.perf(ms);
    tick(dl);
  };
  menu();
  last = 0;
  raf = requestAnimationFrame(loop);
}
