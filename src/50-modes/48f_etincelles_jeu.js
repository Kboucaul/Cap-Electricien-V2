/**
 * Étincelles : une partie. Les règles (48c) calculent tout le coup d'avance, l'écran rejoue les phases l'une après l'autre.
 *
 * Tout ce qui bouge suit l'horloge du jeu (G.t) : la pause arrête les explosions en vol.
 * État enregistré : S.et = { lv niveau à jouer, et étoiles, vies, tv, out outils, ser victoires d'affilée, zen, cad }.
 */
const ET_VMAX = 5,
  ET_VMIN = 15; // un fusible se remet tout seul toutes les 15 minutes
const etS = () =>
  S.et ||
  (S.et = {
    lv: 1,
    et: {},
    vies: ET_VMAX,
    tv: 0,
    out: { m: 2, g: 2, x: 1 },
    ser: 0,
    zen: { best: 0, g: null },
    cad: ''
  });
/** Fusibles disponibles, avec ceux qui sont revenus depuis la dernière fois. */
function etVies() {
  const s = etS(),
    d = ET_VMIN * 60000;
  while (s.vies < ET_VMAX && s.tv && Date.now() - s.tv >= d) {
    s.vies++;
    s.tv += d;
  }
  if (s.vies >= ET_VMAX) s.tv = 0;
  else if (!s.tv || s.tv > Date.now()) s.tv = Date.now();
  return s.vies;
}
const etAttente = () => {
  const s = Math.max(0, Math.ceil((etS().tv + ET_VMIN * 60000 - Date.now()) / 1000));
  return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')}`;
};
const ET_OUT = {
  m: ['Marteau', 'casse une case de ton choix', '<path d="M14 4l6 6-3 3-6-6zM12 8L3 17l4 4 9-9"/>'],
  g: [
    'Gants',
    'échange deux pièces voisines, sans compter de coup',
    '<path d="M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4"/>'
  ],
  x: [
    'Mélange',
    'mélange toute la grille',
    '<path d="M3 7h4l10 10h4M18 14l3 3-3 3M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3"/>'
  ]
};
IC.etm = ET_OUT.m[2];
IC.etg = ET_OUT.g[2];
IC.etx = ET_OUT.x[2];
IC.fusi =
  '<rect x="7" y="3" width="10" height="4" rx="1"/><rect x="7" y="17" width="10" height="4" rx="1"/><path d="M9 7v10M15 7v10M12 7v3l-1.5 2 3 1.5L12 17"/>';
const ET_TIPS = {
  1: ['n0', 'Échange deux pièces voisines pour en aligner trois.'],
  2: ['h', 'Quatre en ligne donnent une décharge. Touche-la : elle vide toute la rangée.'],
  3: ['l', 'Quatre en carré donnent une luciole. Elle vole vers ce qui t’aide le plus.'],
  4: ['b', 'En L ou en T : un court-circuit, qui fait sauter tout autour.'],
  5: ['f', 'Cinq en ligne : la foudre. Échange-la avec une pièce, elle prend toute sa couleur.'],
  6: ['j', 'Les cases sombres sont éteintes. Fais des alignements dessus pour les allumer.'],
  8: ['f', 'Deux pièces spéciales côte à côte ? Échange-les, et regarde.'],
  11: ['x0', 'Du plâtre. Aligne des pièces juste à côté pour le casser.'],
  21: ['o', 'Fais descendre les caisses à outils jusqu’en bas : vide les cases dessous.'],
  31: ['g', 'Cette pièce est coincée dans une gaine. Aligne-la sur place pour la libérer.'],
  51: ['r', 'La rouille gagne une case à chaque coup. Casses-en une, elle s’arrête pour ce tour.']
};
const ET_MOTS = [
  '',
  '',
  'Joli !',
  'Superbe !',
  'Électrisant !',
  'Survolté !',
  'Foudroyant !',
  'Légendaire !'
];

let ET = null; // la partie en cours, pour les essais automatiques
/** Question de cours, dans un panneau du jeu. suite(ok) après l'explication ; rate : le haut de la carte si c'est faux. */
function etQuestion(ov, el, titre, sous, bouton, suite, rate) {
  const it = pick(runPool('tout'));
  ov(
    `<div class="rn-card et-q"><h3>${titre}</h3><p>${sous}</p><div id="etx"></div><div id="etf"></div></div>`
  );
  const E = i => document.getElementById(i);
  R[it.k](it, E('etx'), ok => {
    rec(it, ok);
    jxFx(ok ? 'juste' : 'faux');
    E('etf').innerHTML =
      `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div>${ok ? `<button class="btn y" id="etn">${bouton}</button>` : ''}`;
    if (ok) {
      E('etn').onclick = () => suite(true);
      E('etn').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else {
      const c = el.querySelector('.et-q');
      c.querySelector('h3').remove();
      c.querySelector('p').outerHTML = rate;
      suite(false);
      el.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

/** n : numéro du niveau, ou 0 pour le mode zen. */
function etGame(n, back) {
  const sv = etS(),
    zen = !n,
    niv = zen ? { n: 0, plan: ET_FO.carre, nc: 5, d: 'f', but: {}, coups: Infinity, lieu: 0 } : etNiveau(n),
    pal = zen ? [0, 1, 2, 3, 4, 5] : etPalette(n),
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches,
    bonus = zen ? [] : ['h', 'b', 'f'].slice(0, Math.min(3, sv.ser || 0));
  app.innerHTML = `<div class="cj-g et" id="eg"><div class="et-fd" id="efd"></div><canvas id="ec"></canvas>
 <div class="et-top"><button class="cj-ib" id="ep" aria-label="Pause">${ic('pause2')}</button><div class="et-but" id="eb"></div><div class="et-mv" id="ev"><b id="em"></b><small></small></div></div>
 <div class="et-b" id="ez"></div>
 <div class="et-tip" id="et" hidden></div>
 <div class="et-k" id="ek">${
   zen
     ? ''
     : Object.entries(ET_OUT)
         .map(
           ([k, o]) =>
             `<button data-o="${k}" aria-label="${o[0]} : ${o[1]}">${ic('et' + k)}<b></b><small>${o[0]}</small></button>`
         )
         .join('')
 }</div>
 <div class="rn-ov" id="eo" hidden></div></div>`;
  const E = i => document.getElementById(i),
    root = E('eg'),
    cv = E('ec'),
    x = cv.getContext('2d'),
    zone = E('ez');
  const B = etGrille(niv, (Date.now() ^ (n * 7919)) | 0, bonus);
  if (zen && sv.zen.g && sv.zen.g.length === B.p.length) {
    // on retrouve la grille laissée la dernière fois
    sv.zen.g.forEach((q, i) => (B.p[i] = { id: B.id++, k: q[0], c: q[1], g: 0 }));
    if (!etCoups(B).length || etTrouve(B).length) etRemplir(B);
  }
  const G = (ET = {
    B,
    n,
    t: 0,
    st: 'debut',
    occ: true,
    coups: niv.coups,
    cd: niv.coups,
    sc: zen ? sv.zen.sc || 0 : 0,
    vu: zen ? sv.zen.sc || 0 : 0,
    P: new Map(),
    j: B.j.slice(),
    j0: B.j.slice(),
    lit: B.j.map(() => 9),
    fx: [],
    parts: [],
    pops: [],
    vols: [],
    file: [],
    shake: 0,
    flash: 0,
    sel: -1,
    outil: '',
    repos: 0,
    aide: null,
    plus: 0,
    vite: 1,
    but: JSON.parse(JSON.stringify(B.but)),
    lieu: niv.lieu
  });
  const { w, h } = B;
  let cs = 40, // case, en points d'écran
    dp = 2,
    ox = 0,
    oy = 0,
    SP = null,
    fond = null;
  const X = i => (i % w) + 0.5,
    Y = i => Math.floor(i / w) + 0.5;

  // ============================================================ taille et décor
  const taille = () => {
    const r = root.getBoundingClientRect(),
      z = zone.getBoundingClientRect();
    dp = Math.min(2.5, devicePixelRatio || 1);
    cv.width = Math.round(r.width * dp);
    cv.height = Math.round(r.height * dp);
    cs = Math.min((z.width - 14) / w, (z.height - 14) / h, 58);
    ox = z.left - r.left + (z.width - cs * w) / 2;
    oy = z.top - r.top + (z.height - cs * h) / 2;
    SP = etSprites(cs * dp);
    decor();
  };
  const decor = () => {
    const L = ET_LIEUX[G.lieu % 10],
      c = document.createElement('canvas'),
      m = 7;
    root.style.background = L.c[1];
    if (E('efd').dataset.z !== String(G.lieu)) {
      // le quartier, derrière, avec ce qu'on y a déjà rallumé
      const z = G.lieu % 10,
        f = zen ? 1 : Array.from({ length: 10 }, (_, k) => sv.et[z * 10 + k + 1]).filter(Boolean).length / 10;
      E('efd').dataset.z = G.lieu;
      E('efd').innerHTML = etScene(z, f, true);
    }
    c.width = Math.ceil((cs * w + 2 * m) * dp);
    c.height = Math.ceil((cs * h + 2 * m) * dp);
    const f = c.getContext('2d');
    f.scale(dp, dp);
    f.translate(m, m);
    const D = (i, e, col) => {
      f.fillStyle = col;
      const a = (i % w) * cs,
        b = Math.floor(i / w) * cs;
      f.fillRect(a - e, b - e, cs + 2 * e, cs + 2 * e);
    };
    // le bord suit la forme de la grille
    f.lineJoin = 'round';
    for (const [e, col] of [
      [6, '#0a1230'],
      [4.5, '#7f93c9'],
      [2, '#141f4a']
    ])
      B.v.forEach((v, i) => v || D(i, e, col));
    B.v.forEach((v, i) => {
      if (v) return;
      const a = (i % w) * cs,
        b = Math.floor(i / w) * cs;
      f.fillStyle = ((i % w) + Math.floor(i / w)) % 2 ? '#24346f' : '#1f2d63';
      f.beginPath();
      f.roundRect(a + 1, b + 1, cs - 2, cs - 2, cs * 0.17);
      f.fill();
    });
    fond = { c, m };
  };
  const pose = i => {
    const q = B.p[i];
    if (!q) return;
    G.P.set(q.id, {
      id: q.id,
      k: q.k,
      c: q.c,
      g: q.g || 0,
      pv: q.pv || 0,
      x: X(i),
      y: Y(i),
      s: 1,
      a: 1,
      sq: 0,
      r: 0
    });
  };
  /** Remet l'image exactement sur les règles. */
  const cale = () => {
    const V = new Set();
    B.p.forEach((q, i) => {
      if (!q) return;
      V.add(q.id);
      const o = G.P.get(q.id);
      if (!o || o.k !== q.k || o.c !== q.c || Math.abs(o.x - X(i)) + Math.abs(o.y - Y(i)) > 0.02) pose(i);
      else Object.assign(o, { g: q.g || 0, pv: q.pv || 0, s: 1, a: 1, x: X(i), y: Y(i) });
    });
    for (const id of [...G.P.keys()]) if (!V.has(id)) G.P.delete(id);
    G.j = B.j.slice();
  };

  // ============================================================ horloge
  const apres = (s, f) => G.file.push({ t: G.t + s, f });
  const attends = s => new Promise(ok => apres(s, ok));
  const va = () => {
    for (let k = 0; k < G.file.length; k++)
      if (G.file[k].t <= G.t) {
        const f = G.file.splice(k--, 1)[0].f;
        f();
      }
  };

  // ============================================================ tableau de bord
  const cibles = () => {
    const L = [];
    if (G.but.j || B.bute.j) L.push(['j', G.but.j]);
    if (B.bute.x) L.push(['x', G.but.x]);
    if (B.bute.o) L.push(['o', G.but.o]);
    if (B.bute.r) L.push(['r', G.but.r]);
    for (const c in B.bute.c) L.push(['c' + c, G.but.c[c]]);
    return L;
  };
  const vig = k => {
    const c = document.createElement('canvas');
    c.width = c.height = 72;
    const f = c.getContext('2d'),
      S1 = etSprites(72);
    if (k === 'j') {
      f.fillStyle = '#050920';
      f.beginPath();
      f.roundRect(6, 6, 60, 60, 13);
      f.fill();
      f.strokeStyle = '#7f93c9';
      f.lineWidth = 5;
      f.stroke();
      f.globalAlpha = 0.5;
      f.drawImage(S1.n[0], 14, 14, 44, 44);
    } else f.drawImage(k[0] === 'c' ? S1.n[pal[+k.slice(1)]] : k === 'x' ? S1.x[0] : S1[k], 0, 0);
    return c;
  };
  const hudNeuf = () => {
    const H = E('eb');
    H.innerHTML = zen
      ? `<div class="et-z"><b id="ezs">0</b><small>record <span id="ezr">${dNum(sv.zen.best)}</span></small></div>`
      : cibles()
          .map(([k]) => `<div class="et-g" data-g="${k}"><b></b></div>`)
          .join('');
    if (!zen) H.querySelectorAll('.et-g').forEach(d => d.prepend(vig(d.dataset.g)));
    E('ev').querySelector('small').textContent = zen ? 'zen' : 'coups';
    hud();
  };
  const hud = () => {
    if (zen) {
      E('em').textContent = '∞';
      E('ezs').textContent = dNum(G.vu);
      return;
    }
    E('em').textContent = G.coups;
    E('ev').classList.toggle('peu', G.coups <= 5);
    cibles().forEach(([k, v]) => {
      const d = root.querySelector(`[data-g="${k}"]`);
      if (!d) return;
      d.classList.toggle('ok', !v);
      d.querySelector('b').textContent = v || '✓';
    });
    root.querySelectorAll('[data-o]').forEach(b => {
      const q = sv.out[b.dataset.o];
      b.querySelector('b').textContent = q || '+';
      b.classList.toggle('vide', !q);
      b.setAttribute('aria-pressed', G.outil === b.dataset.o);
    });
  };
  /** Une pièce utile s'envole vers son objectif. */
  const vole = (k, i, spr, d = 0) => {
    const g = root.querySelector(`[data-g="${k}"]`);
    if (!g) return false;
    const r = root.getBoundingClientRect(),
      q = g.getBoundingClientRect();
    G.vols.push({
      t: -d,
      d: 0.55,
      x0: ox + X(i) * cs,
      y0: oy + Y(i) * cs,
      x1: q.left - r.left + 20,
      y1: q.top - r.top + 18,
      cx: (Math.random() - 0.5) * 130,
      spr,
      fin: () => {
        if (k[0] === 'c') G.but.c[k.slice(1)] = Math.max(0, G.but.c[k.slice(1)] - 1);
        else G.but[k] = Math.max(0, G.but[k] - 1);
        hud();
        g.classList.remove('tic');
        void g.offsetWidth;
        g.classList.add('tic');
        jxFx('tac');
      }
    });
    return true;
  };

  // ============================================================ effets
  const eclats = (cx, cy, col, m, v = 5) => {
    if (calme) m = Math.ceil(m / 3);
    for (let i = 0; i < m && G.parts.length < 320; i++) {
      const a = Math.random() * 6.283,
        q = v * (0.3 + Math.random() * 0.8);
      G.parts.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * q,
        vy: Math.sin(a) * q - 1.5,
        t: 0,
        d: 0.35 + Math.random() * 0.4,
        r: 0.05 + Math.random() * 0.08,
        c: Math.random() < 0.3 ? '#fff' : col
      });
    }
  };
  const mot = (t, c = '#ffe14a', y = h / 2, g = 1.15, d = 1.05) =>
    G.pops.push({ x: w / 2, y, t: 0, d, s: t, g, c });

  // ============================================================ rejouer un coup
  const agir = e => {
    const px = X(e.i),
      py = Y(e.i);
    if (e.e === 'pop') {
      const o = G.P.get(e.id);
      if (!o) return;
      o.fin = 0;
      if (e.o >= 0) o.vers = [X(e.o), Y(e.o)];
      if (e.k === 'n') {
        const c = ET_PI[pal[e.c]];
        eclats(px, py, c.c, e.o >= 0 ? 3 : 6, 4.5);
        if (G.but.c[e.c] > 0 && vole('c' + e.c, e.i, SP.n[pal[e.c]])) o.net = true;
      } else eclats(px, py, '#bfe6ff', 12, 7);
    } else if (e.e === 'cree') {
      G.P.set(e.id, {
        id: e.id,
        k: e.k,
        c: -1,
        g: 0,
        pv: 0,
        x: px,
        y: py,
        s: 0,
        a: 1,
        sq: 0,
        r: 0,
        nait: -0.1
      });
      G.fx.push({ k: 'rond', x: px, y: py, t: 0, d: 0.45, R: 1.1, c: '#fff' });
      jxFx('cree');
    } else if (e.e === 'ligne') {
      G.fx.push({ k: 'ligne', d0: e.d, x: px, y: py, t: 0, d: 0.42 });
      G.shake = Math.max(G.shake, 0.16);
      jxFx('zip');
      fxBuzz(12);
    } else if (e.e === 'boum') {
      G.fx.push({ k: 'boum', x: px, y: py, t: 0, d: 0.5, R: e.R + 0.7 });
      G.shake = Math.max(G.shake, 0.2 + e.R * 0.09);
      G.flash = Math.max(G.flash, 0.16 + e.R * 0.05);
      eclats(px, py, '#ff9a3c', 24, 10);
      jxFx('boum');
      fxBuzz(25);
    } else if (e.e === 'foudre') {
      jxFx('survolte');
      e.L.forEach(([i, t], q) =>
        apres(t - e.t, () => {
          G.fx.push({ k: 'arc', x: px, y: py, x1: X(i), y1: Y(i), t: 0, d: 0.4, g: Math.random() * 99 });
          eclats(X(i), Y(i), '#e2b8ff', 3, 3);
          if (q % 2 === 0) jxFx('pling', Math.min(14, q >> 1));
          if (e.en) {
            const o = [...G.P.values()].find(
              z => Math.abs(z.x - X(i)) + Math.abs(z.y - Y(i)) < 0.1 && z.k === 'n'
            );
            if (o)
              ((o.k = e.en === 'h' || e.en === 'v' ? (q % 2 ? 'h' : 'v') : e.en), (o.c = -1), (o.sq = 1));
          }
        })
      );
    } else if (e.e === 'tout') {
      G.fx.push({ k: 'boum', x: px, y: py, t: 0, d: 1.1, R: 9 });
      G.flash = 0.7;
      G.shake = 0.8;
      jxFx('survolte');
      jxFx('boum');
    } else if (e.e === 'luciole') {
      G.fx.push({
        k: 'luciole',
        x: px,
        y: py,
        x1: X(e.vers),
        y1: Y(e.vers),
        t: 0,
        d: e.d,
        s: e.porte || '',
        q: Math.random() < 0.5 ? -1 : 1
      });
      jxFx('luciole');
    } else if (e.e === 'platre') {
      const o = G.P.get(e.id);
      eclats(px, py, '#efe6d6', 10, 5);
      jxFx('casse');
      if (!o) return;
      o.pv = e.pv;
      o.sq = 1;
      if (!e.pv) {
        o.fin = 0;
        vole('x', e.i, SP.x[0]);
      }
    } else if (e.e === 'rouille') {
      const o = G.P.get(e.id);
      if (o) o.fin = 0;
      eclats(px, py, '#c9652c', 12, 5);
      vole('r', e.i, SP.r);
      jxFx('casse');
    } else if (e.e === 'gaine') {
      const o = G.P.get(e.id);
      if (o) ((o.g = e.g), (o.sq = 1));
      eclats(px, py, '#8d9bbf', 10, 5);
      jxFx('casse');
    } else if (e.e === 'lumiere') {
      G.j[e.i] = e.j;
      G.lit[e.i] = 0;
      if (!e.j) vole('j', e.i, SP.halo);
      jxFx('pling', 4 + (e.i % 6));
    }
  };
  const joueEclate = async P => {
    const t0 = G.t;
    let fin = 0.16,
      sx = 0,
      sy = 0,
      m = 0;
    for (const e of P.ev) {
      apres(e.t, () => agir(e));
      fin = Math.max(
        fin,
        e.t + (e.e === 'luciole' ? e.d : e.e === 'pop' ? 0.15 : e.e === 'cree' ? 0.22 : 0.12)
      );
      if (e.e === 'pop') ((sx += X(e.i)), (sy += Y(e.i)), m++);
    }
    jxFx('coupe', Math.min(8, P.chaine - 1));
    fxBuzz(P.n > 6 ? 22 : 10);
    G.sc += P.pts;
    if (m)
      G.pops.push({
        x: Math.min(w - 0.8, Math.max(0.8, sx / m)),
        y: sy / m,
        t: 0,
        d: 0.9,
        s: '+' + dNum(P.pts),
        g: Math.min(1, 0.5 + P.pts / 1500),
        c: '#fff'
      });
    const k = Math.max(P.chaine >= 3 ? P.chaine - 1 : 0, P.n >= 26 ? 5 : P.n >= 17 ? 3 : 0);
    if (k) {
      apres(0.12, () => mot(ET_MOTS[Math.min(7, k)], '#ffe14a', h / 2, 1.05 + k * 0.06));
      G.flash = Math.max(G.flash, 0.05 * k);
    }
    await attends(fin);
    void t0;
  };
  const joueChute = async P => {
    for (const m of P.ch) {
      let o = G.P.get(m.p.id);
      if (!o) {
        const [, i0] = m.ch[0];
        G.P.set(
          m.p.id,
          (o = {
            id: m.p.id,
            k: m.p.k,
            c: m.p.c,
            g: 0,
            pv: 0,
            x: ((i0 + w) % w) + 0.5,
            y: Math.floor(i0 / w) + 0.5,
            s: 1,
            a: 0,
            sq: 0,
            r: 0
          })
        );
      }
      o.ch = m.ch;
      o.neuf = m.neuf;
    }
    const t0 = G.t,
      fin = P.n;
    // u : le temps en cases tombées, de plus en plus vite
    const U = t => 6 * t + 34 * t * t;
    G.chute = () => {
      const u = U(G.t - t0);
      for (const m of P.ch) {
        const o = G.P.get(m.p.id);
        if (!o || !o.ch) continue;
        const L = o.ch;
        let k = 0;
        while (k < L.length - 2 && L[k + 1][0] <= u) k++;
        const [ta, a] = L[k],
          [tb, b] = L[k + 1],
          q = aClamp((u - ta) / Math.max(1e-6, tb - ta)),
          xa = ((a + w) % w) + 0.5,
          ya = Math.floor(a / w) + 0.5;
        o.x = xa + (X(b) - xa) * q;
        o.y = ya + (Y(b) - ya) * q;
        if (o.neuf) o.a = aClamp(k ? 1 : q * 1.6);
        if (u >= tb && k >= L.length - 2) {
          o.x = X(b);
          o.y = Y(b);
          o.a = 1;
          o.ch = null;
          o.sq = 1;
        }
      }
      return u >= fin;
    };
    const dur = (-6 + Math.sqrt(36 + 136 * fin)) / 68;
    for (const s of P.sorties)
      apres((-6 + Math.sqrt(36 + 136 * s.t)) / 68, () => {
        const o = G.P.get(s.id);
        if (o) o.fin = 0;
        vole('o', s.i, SP.o);
        eclats(X(s.i), Y(s.i), '#ffd23a', 16, 6);
        jxFx('cadeau');
      });
    await attends(dur + 0.03);
    G.chute = null;
    for (const o of G.P.values()) o.ch = null;
    jxFx('atter');
    await attends(0.05);
  };
  const rejoue = async L => {
    for (const P of L) {
      if (P.t === 'eclate') await joueEclate(P);
      else if (P.t === 'chute') await joueChute(P);
      else if (P.t === 'rouille') {
        const o = G.P.get(P.ote);
        if (o) o.fin = 0;
        G.P.set(P.id, {
          id: P.id,
          k: 'r',
          c: -1,
          g: 0,
          pv: 1,
          x: X(P.i),
          y: Y(P.i),
          s: 0,
          a: 1,
          sq: 0,
          r: 0,
          nait: 0
        });
        G.but.r++;
        hud();
        jxFx('defaut');
        await attends(0.22);
      } else if (P.t === 'melange') {
        mot('On mélange', '#bfe0ff', h / 2, 1.05);
        jxFx('glisse');
        const D = P.L.map(([id, i, c]) => [G.P.get(id), i, c]).filter(q => q[0]);
        D.forEach(([o]) => (o.de = [o.x, o.y]));
        const t0 = G.t;
        G.chute = () => {
          const u = aClamp((G.t - t0) / 0.62);
          for (const [o, i, c] of D) {
            const z = u < 0.5 ? u * 2 : 2 - u * 2,
              e = z * z * (3 - 2 * z),
              S0 = u < 0.5 ? o.de : [X(i), Y(i)];
            o.x = S0[0] + (w / 2 - S0[0]) * e * 0.8;
            o.y = S0[1] + (h / 2 - S0[1]) * e * 0.8;
            o.r = u * 6.283;
            if (u >= 0.5) o.c = c;
          }
        };
        await attends(0.66);
        G.chute = null;
        D.forEach(([o]) => (o.r = 0));
      }
      if (!root.isConnected) return;
    }
    await attends(0.02);
    cale();
  };

  // ============================================================ le coup du joueur
  const joue = async (a, b, outil = '') => {
    if (G.occ || G.st !== 'jeu') return;
    G.occ = true;
    G.aide = null;
    G.sel = -1;
    E('et').hidden = true;
    const A = B.p[a],
      C = B.p[b];
    if (a !== b) {
      // les deux pièces se croisent
      const oa = G.P.get(A && A.id),
        ob = G.P.get(C && C.id);
      if (!oa || !ob) return void (G.occ = false);
      const ok = outil === 'g' ? etLibre(A) && etLibre(C) : etBon(B, a, b),
        glisse = (o, i, j, d) => (o.gl = { t: 0, d, x0: X(i), y0: Y(i), x1: X(j), y1: Y(j) });
      if (!etLibre(A) || !etLibre(C)) {
        oa.sec = 0.3;
        jxFx('faux');
        await attends(0.2);
        return void (G.occ = false);
      }
      jxFx('tourne');
      glisse(oa, a, b, 0.13);
      glisse(ob, b, a, 0.13);
      await attends(0.14);
      if (!ok) {
        glisse(oa, b, a, 0.13);
        glisse(ob, a, b, 0.13);
        jxFx('atter');
        await attends(0.15);
        cale();
        return void (G.occ = false);
      }
    }
    const L = etJoue(B, a, b, outil);
    if (!L) return void (G.occ = false);
    if (outil) {
      sv.out[outil]--;
      G.outil = '';
      save();
      if (outil === 'm') {
        G.fx.push({ k: 'marteau', x: X(a), y: Y(a), t: 0, d: 0.34 });
        await attends(0.26);
        G.shake = 0.2;
      }
    } else if (!zen) G.coups--;
    hud();
    await rejoue(L);
    if (!root.isConnected) return;
    suite();
  };
  const suite = async () => {
    if (zen) {
      if (G.sc > sv.zen.best) ((sv.zen.best = G.sc), (E('ezr').textContent = dNum(G.sc)));
      sv.zen.sc = G.sc;
      sv.zen.g = B.p.map(q => [q.k, q.c]);
      save();
      const l = Math.floor(G.sc / 6000) % 10;
      if (l !== G.lieu) {
        G.lieu = l;
        decor();
        tip('n0', jeuSavoir(), 6);
      }
      return void (G.occ = false);
    }
    if (!etReste(B)) return gagne();
    if (G.coups <= 0) {
      // on laisse les dernières pièces arriver à destination
      G.st = 'fin';
      await attends(0.6);
      return plusDeCoups();
    }
    if (G.coups === 5) mot('Plus que 5 coups', '#ffb0a0', h / 2, 0.95);
    G.occ = false;
    G.repos = 0;
  };

  // ============================================================ fin de niveau
  const ov = t => {
    E('eo').hidden = !t;
    E('eo').innerHTML = t || '';
    E('eo').scrollTop = 0;
  };
  const gagne = async () => {
    G.st = 'fete';
    const reste = G.coups,
      et = reste >= niv.coups * 0.3 ? 3 : reste >= niv.coups * 0.12 ? 2 : 1;
    jxMus(null);
    await attends(0.45);
    jxFx('record');
    mot('Lumière !', '#ffe14a', h / 2, 1.7, 1.4);
    G.flash = 0.4;
    await attends(1);
    // chaque coup gardé devient une décharge ; toucher l'écran accélère
    const L = B.p.map((q, i) => i).filter(i => B.p[i] && B.p[i].k === 'n' && !B.p[i].g);
    const pris = [];
    for (let k = 0; k < Math.min(12, reste) && L.length; k++) {
      const i = L.splice(ri(0, L.length - 1), 1)[0],
        q = B.p[i],
        o = G.P.get(q.id);
      q.k = k % 4 === 3 ? 'b' : k % 2 ? 'h' : 'v';
      q.c = -1;
      if (o) ((o.k = q.k), (o.c = -1), (o.sq = 1));
      eclats(X(i), Y(i), '#8fe0ff', 8, 5);
      jxFx('pling', k);
      G.coups = Math.max(0, G.coups - 1);
      hud();
      pris.push(q.id);
      await attends(0.09);
    }
    for (let z = 0; z < 14 && root.isConnected; z++) {
      const i = B.p.findIndex(q => q && etSpe(q));
      if (i < 0) break;
      const P = [],
        m = B.p.map((q, k) => k).filter(k => B.p[k] && pris.includes(B.p[k].id));
      P.push(
        etEclate(B, { coups: (m.length ? m : [i]).map((k, u) => [k, u * 0.07]), groupes: [], chaine: 1 })
      );
      pris.length = 0;
      etSuite(B, P, [], 1);
      await rejoue(P);
    }
    if (!root.isConnected) return;
    // enregistrer
    const neuf = !sv.et[n],
      mieux = et > (sv.et[n] || 0);
    if (mieux) sv.et[n] = et;
    if (n >= sv.lv) sv.lv = n + 1;
    sv.ser = Math.min(9, (sv.ser || 0) + 1);
    let cad = '';
    if (neuf && n % 5 === 0) {
      cad = pick(['m', 'g', 'x']);
      sv.out[cad]++;
    }
    save();
    bump(true, 6 + et * 3);
    jxFx('juste');
    const zf = neuf && n % 10 === 0 && n <= 100;
    ov(
      `<div class="rn-card jx-end et-w"><small>Niveau ${n}</small><h3>${zf ? `${esc(ET_LIEUX[n / 10 - 1].n)} : tout est allumé !` : pick(['Bien joué !', 'La lumière est revenue !', 'Du beau travail !', 'Propre et net !'])}</h3><div class="et-et">${[1, 2, 3].map(k => `<i class="${k <= et ? 'on' : ''}" style="animation-delay:${k * 0.22}s">${ic('bolt')}</i>`).join('')}</div><p>${dNum(G.sc)} points, ${reste} coup${reste > 1 ? 's' : ''} d’avance.${et < 3 ? ` Pour trois éclairs : ${Math.ceil(niv.coups * 0.3)} coups d’avance.` : ''}</p>${cad ? `<p class="et-cad">${ic('et' + cad)} Cadeau : un outil « ${ET_OUT[cad][0]} »</p>` : ''}${sv.ser > 1 ? `<p class="et-ser">${sv.ser} victoires d’affilée : ${sv.ser >= 3 ? 'trois pièces spéciales' : 'deux pièces spéciales'} offertes au prochain niveau.</p>` : ''}${jeuSavoir()}<button class="btn y rn-go" id="eok">Niveau ${n + 1}</button><button class="btn" id="eno">La carte</button></div>`
    );
    fxConfetti(E('eo').querySelector('h3'), zf ? 90 : 45);
    E('eok').onclick = () => go(() => etHome(back, n + 1));
    E('eno').onclick = () => go(() => etHome(back));
  };
  const resteTxt = () => {
    const L = cibles().filter(q => q[1]);
    return `<div class="et-r">${L.map(([k, v]) => `<span data-v="${k}"><b>${v}</b></span>`).join('')}</div>`;
  };
  const resteVig = () =>
    E('eo')
      .querySelectorAll('[data-v]')
      .forEach(d => d.prepend(vig(d.dataset.v)));
  const plusDeCoups = () => {
    G.but = JSON.parse(JSON.stringify(B.but));
    hud();
    jxMuffle(true);
    if (G.plus >= 2) return perdu('Plus de coups, et les deux coups de pouce sont pris.');
    jxFx('alerte');
    ov(
      `<div class="rn-card"><h3>Plus de coups</h3><p>Il te restait :</p>${resteTxt()}<p>Une bonne réponse, et tu as <b>5 coups de plus</b>. ${G.plus ? 'C’est la dernière fois pour ce niveau.' : 'Deux fois au plus par niveau.'}</p><button class="btn y rn-go" id="eok">La question</button><button class="btn" id="eno">Abandonner</button></div>`
    );
    resteVig();
    E('eno').onclick = () => perdu('Tu as rendu les clés du chantier.');
    E('eok').onclick = () => {
      G.plus++;
      etQuestion(
        ov,
        E('eo'),
        'Pour 5 coups de plus',
        'Prends ton temps, rien ne bouge.',
        'Reprendre, avec 5 coups',
        ok => {
          if (!ok) {
            perte();
            E('epr').onclick = () => go(() => etHome(back, n));
            E('epm').onclick = () => go(() => etHome(back));
            return;
          }
          ov('');
          jxMuffle(false);
          G.coups += 5;
          G.st = 'jeu';
          G.occ = false;
          G.repos = 0;
          hud();
          mot('+5 coups', '#8dffae', h / 2, 1.4);
          jxFx('cadeau');
        },
        verdict('Mauvaise réponse : pas de coups en plus.', sv.vies - 1)
      );
    };
  };
  let compte = false;
  const perte = () => {
    if (compte) return;
    compte = true;
    etVies();
    sv.vies = Math.max(0, sv.vies - 1);
    if (!sv.tv) sv.tv = Date.now();
    sv.ser = 0;
    save();
    jxMus(null);
    jxFx('mort');
  };
  const verdict = (quoi, v) =>
    `<div class="jx-per"><h3>C’est perdu</h3><p>${quoi}</p><div class="et-fus">${Array.from({ length: ET_VMAX }, (_, i) => `<i class="${i < v ? 'on' : i === v ? 'ko' : ''}">${ic('fusi')}</i>`).join('')}</div><p class="jx-pd">Un fusible a grillé. ${v > 0 ? `Il t’en reste ${v}.` : 'C’était le dernier, mais ça se répare.'}</p><button class="btn y" id="epr">Réessayer</button><button class="btn" id="epm">La carte</button></div>`;
  const perdu = quoi => {
    perte();
    ov(
      `<div class="rn-card">${verdict(quoi, sv.vies)}<p>Il te restait :</p>${resteTxt()}<p class="muted">Niveau ${n}, ${dNum(G.sc)} points.</p></div>`
    );
    resteVig();
    E('epr').onclick = () => go(() => etHome(back, n));
    E('epm').onclick = () => go(() => etHome(back));
  };
  const pause = () => {
    if (!E('eo').hidden || G.st === 'fete' || G.st === 'fin') return;
    G.pz = true;
    jxMuffle(true);
    ov(
      `<div class="rn-card"><h3>Pause</h3><p>${zen ? 'Mode zen : ta grille t’attend, même demain.' : `Niveau ${n}. Quitter maintenant grille un fusible${G.coups === niv.coups ? ', sauf si tu n’as encore rien joué' : ''}.`}</p><button class="btn y rn-go" id="eok">Reprendre</button><div class="sv-2"><button class="btn" id="eno">Quitter</button>${jxBtn('eso')}</div><ul class="rn-help"><li><b>Glisse</b> une pièce vers sa voisine pour les échanger.</li><li><b>Touche</b> une pièce spéciale pour la déclencher.</li><li>4 en ligne : décharge. 4 en carré : luciole. L ou T : court-circuit. 5 en ligne : foudre.</li></ul></div>`
    );
    E('eok').onclick = () => (ov(''), (G.pz = false), jxMuffle(false));
    E('eno').onclick = () => {
      if (!zen && G.coups < niv.coups) perte();
      jxMus(null);
      go(() => etHome(back));
    };
    jxBtnBind(E('eso'), () => 'etincelles');
  };
  E('ep').onclick = pause;

  // ============================================================ outils
  root.querySelectorAll('[data-o]').forEach(b => {
    b.onclick = () => {
      if (G.occ || G.st !== 'jeu' || G.pz) return;
      const k = b.dataset.o;
      if (!sv.out[k]) {
        G.pz = true;
        jxMuffle(true);
        const fin = () => (ov(''), (G.pz = false), jxMuffle(false), hud());
        ov(
          `<div class="rn-card"><h3>${ET_OUT[k][0]}</h3><p>Il ${ET_OUT[k][1]}. Tu n’en as plus : une bonne réponse, et je t’en donne un.</p><button class="btn y" id="eok">La question</button><button class="btn" id="eno">Plus tard</button></div>`
        );
        E('eno').onclick = fin;
        E('eok').onclick = () =>
          etQuestion(
            ov,
            E('eo'),
            'Pour un outil',
            ET_OUT[k][0] + ' : ' + ET_OUT[k][1] + '.',
            'Je le prends',
            ok => {
              if (ok) {
                sv.out[k]++;
                save();
                return fin();
              }
              E('epr').onclick = fin;
            },
            `<div class="jx-per"><h3>Raté</h3><p>Pas d’outil cette fois. Ta partie continue, rien n’est perdu.</p><button class="btn y" id="epr">Reprendre</button></div>`
          );
        return;
      }
      if (k === 'x') {
        sv.out.x--;
        save();
        G.occ = true;
        const P = [];
        etMelange(B, P, true);
        rejoue(P).then(() => ((G.occ = false), hud()));
        return hud();
      }
      G.outil = G.outil === k ? '' : k;
      G.sel = -1;
      if (G.outil)
        tip(
          '',
          G.outil === 'm' ? 'Touche la case à casser.' : 'Échange deux pièces voisines, comme tu veux.',
          5
        );
      else E('et').hidden = true;
      jxFx('tac');
      hud();
    };
  });
  /** Un conseil, avec son dessin, au-dessus des outils. */
  let tt = 0;
  const tip = (k, t, s = 0) => {
    const T = E('et');
    clearTimeout(tt);
    T.hidden = false;
    T.innerHTML = `<span>${t}</span>`;
    if (k) {
      const c = k === 'j' ? vig('j') : document.createElement('canvas');
      if (k !== 'j') {
        c.width = c.height = 96;
        const S1 = etSprites(96),
          f = c.getContext('2d');
        f.drawImage(k[0] === 'n' ? S1.n[0] : k[0] === 'x' ? S1.x[+k[1]] : k === 'g' ? S1.n[1] : S1[k], 0, 0);
        if (k === 'g') f.drawImage(S1.g, 0, 0);
      }
      T.prepend(c);
    }
    if (s) tt = setTimeout(() => T.isConnected && (T.hidden = true), s * 1000);
  };

  // ============================================================ le doigt
  let D = null;
  const caseDe = e => {
    const r = root.getBoundingClientRect(),
      a = Math.floor((e.clientX - r.left - ox) / cs),
      b = Math.floor((e.clientY - r.top - oy) / cs);
    return a >= 0 && a < w && b >= 0 && b < h && !B.v[b * w + a] ? b * w + a : -1;
  };
  zone.addEventListener('pointerdown', e => {
    if (G.st === 'fete') return void (G.vite = 3.5);
    if (G.st !== 'jeu' || G.pz) return;
    const i = caseDe(e);
    if (i < 0) return;
    D = { i, x: e.clientX, y: e.clientY, id: e.pointerId, neuf: G.sel !== i };
    G.repos = 0;
    if (G.occ) return;
    if (G.outil === 'm') {
      D = null;
      return joue(i, i, 'm');
    }
    // toucher la voisine de la pièce choisie : échange
    if (G.sel >= 0 && G.sel !== i) {
      const d = Math.abs(i - G.sel),
        v = d === w || (d === 1 && Math.floor(i / w) === Math.floor(G.sel / w));
      if (v) {
        const s = G.sel;
        D = null;
        return joue(s, i, G.outil);
      }
    }
    G.sel = etLibre(B.p[i]) ? i : -1;
  });
  zone.addEventListener('pointermove', e => {
    if (!D || e.pointerId !== D.id || G.occ || G.st !== 'jeu' || G.pz) return;
    const dx = e.clientX - D.x,
      dy = e.clientY - D.y,
      m = Math.max(Math.abs(dx), Math.abs(dy));
    if (m < cs * 0.36) return;
    const i = D.i,
      hz = Math.abs(dx) > Math.abs(dy),
      c = (i % w) + (hz ? Math.sign(dx) : 0),
      r = Math.floor(i / w) + (hz ? 0 : Math.sign(dy));
    D = null;
    G.sel = -1;
    if (c < 0 || c >= w || r < 0 || r >= h || B.v[r * w + c] || !B.p[r * w + c]) return;
    joue(i, r * w + c, G.outil);
  });
  const leve = e => {
    if (!D || e.pointerId !== D.id) return;
    const q = D;
    D = null;
    if (G.occ || G.st !== 'jeu' || G.pz) return;
    const p = B.p[q.i];
    if (etSpe(p) && !G.outil) {
      if (p.k === 'f')
        return tip('f', 'Fais-la glisser vers une pièce : la foudre prendra toute sa couleur.', 4);
      return joue(q.i, q.i);
    }
    if (!q.neuf) G.sel = -1;
  };
  zone.addEventListener('pointerup', leve);
  zone.addEventListener('pointercancel', () => (D = null));

  // ============================================================ une image
  const avance = dt => {
    G.t += dt;
    va();
    if (G.chute) G.chute();
    G.flash = Math.max(0, G.flash - dt * 1.8);
    G.shake = Math.max(0, G.shake - dt * 1.6);
    if (G.vu !== G.sc) {
      G.vu = Math.min(G.sc, G.vu + Math.max(1, Math.ceil((G.sc - G.vu) * Math.min(1, dt * 8))));
      if (zen) E('ezs').textContent = dNum(G.vu);
    }
    for (const [id, o] of G.P) {
      if (o.fin != null) {
        o.fin += dt;
        const u = o.fin / 0.17;
        if (u >= 1 || o.net) {
          G.P.delete(id);
          continue;
        }
        if (o.vers) {
          o.x += (o.vers[0] - o.x) * Math.min(1, dt * 16);
          o.y += (o.vers[1] - o.y) * Math.min(1, dt * 16);
          o.a = 1 - u * u;
        } else o.s = u < 0.3 ? 1 + u * 0.7 : 1.21 * (1 - (u - 0.3) / 0.7);
      }
      if (o.nait != null) {
        o.nait += dt;
        const u = aClamp(o.nait / 0.24);
        o.s = u < 0.65 ? (u / 0.65) * 1.28 : 1.28 - 0.28 * ((u - 0.65) / 0.35);
        if (u >= 1) ((o.nait = null), (o.s = 1));
      }
      if (o.sq) o.sq = Math.max(0, o.sq - dt * 5);
      if (o.sec) o.sec = Math.max(0, o.sec - dt);
      if (o.gl) {
        const q = o.gl;
        q.t += dt;
        const u = aClamp(q.t / q.d),
          e = u * u * (3 - 2 * u);
        o.x = q.x0 + (q.x1 - q.x0) * e;
        o.y = q.y0 + (q.y1 - q.y0) * e;
        if (u >= 1) o.gl = null;
      }
    }
    const viv = (L, f) => {
      for (let i = L.length - 1; i >= 0; i--) if (!f(L[i])) L.splice(i, 1);
    };
    viv(G.parts, q => {
      q.t += dt;
      q.vy += 13 * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      return q.t < q.d;
    });
    viv(G.fx, q => (q.t += dt) < q.d);
    viv(G.pops, q => (q.t += dt) < q.d);
    viv(G.vols, q => {
      q.t += dt;
      if (q.t < q.d) return true;
      q.fin();
      return false;
    });
    G.lit = G.lit.map(v => v + dt);
    // un indice après un long moment sans jouer
    if (G.st === 'jeu' && !G.occ) {
      G.repos += dt;
      // les compteurs du haut, une fois tout arrivé
      if (!zen && !G.vols.length && etReste({ but: G.but }) !== etReste(B)) {
        G.but = JSON.parse(JSON.stringify(B.but));
        hud();
      }
      if (G.repos > 7 && !G.aide) {
        const L = etCoups(B);
        G.aide = L.length ? pick(L) : null;
      }
      if (G.repos < 7) G.aide = null;
    }
  };
  const hasard = a => {
    const v = Math.sin(a * 127.1) * 43758.5;
    return v - Math.floor(v);
  };
  const arc = (x0, y0, x1, y1, g, l) => {
    const dx = x1 - x0,
      dy = y1 - y0,
      L = Math.hypot(dx, dy) || 1,
      m = Math.max(4, Math.round(L * 1.7));
    x.beginPath();
    x.moveTo(x0 * cs, y0 * cs);
    for (let k = 1; k < m; k++) {
      const u = k / m,
        z = (hasard(g + k * 7.3) - 0.5) * 0.62;
      x.lineTo((x0 + dx * u - (dy / L) * z) * cs, (y0 + dy * u + (dx / L) * z) * cs);
    }
    x.lineTo(x1 * cs, y1 * cs);
    x.lineWidth = l * cs;
    x.stroke();
  };
  const dessine = () => {
    x.setTransform(dp, 0, 0, dp, 0, 0);
    x.clearRect(0, 0, cv.width / dp, cv.height / dp);
    const s = calme ? 0 : G.shake * 9;
    x.translate(ox + (hasard(G.t * 61) - 0.5) * s, oy + (hasard(G.t * 47) - 0.5) * s);
    x.drawImage(fond.c, -fond.m, -fond.m, cs * w + 2 * fond.m, cs * h + 2 * fond.m);
    // cases éteintes et allumées
    for (let i = 0; i < w * h; i++) {
      if (!G.j0[i]) continue;
      const a = (i % w) * cs,
        b = Math.floor(i / w) * cs;
      x.beginPath();
      x.roundRect(a + 1, b + 1, cs - 2, cs - 2, cs * 0.17);
      if (G.j[i]) {
        x.fillStyle = G.j[i] > 1 ? '#02040f' : '#070c22';
        x.fill();
        x.strokeStyle = G.j[i] > 1 ? '#5a6694' : '#3a4678';
        x.lineWidth = 2;
        x.setLineDash(G.j[i] > 1 ? [] : [4, 4]);
        x.stroke();
        x.setLineDash([]);
        if (G.j[i] > 1) {
          x.beginPath();
          x.roundRect(a + 5, b + 5, cs - 10, cs - 10, cs * 0.12);
          x.stroke();
        }
      } else {
        const g = x.createRadialGradient(a + cs / 2, b + cs / 2, 2, a + cs / 2, b + cs / 2, cs * 0.72);
        g.addColorStop(0, '#f0bf4c');
        g.addColorStop(1, '#8a6420');
        x.fillStyle = g;
        x.fill();
      }
      if (G.lit[i] < 0.5) {
        x.globalAlpha = 1 - G.lit[i] / 0.5;
        x.fillStyle = '#ffe9a0';
        x.fill();
        x.globalAlpha = 1;
      }
    }
    // pièce choisie
    if (G.sel >= 0 && B.p[G.sel]) {
      x.strokeStyle = '#ffe14a';
      x.lineWidth = 3;
      x.beginPath();
      x.roundRect((G.sel % w) * cs + 1.5, Math.floor(G.sel / w) * cs + 1.5, cs - 3, cs - 3, cs * 0.2);
      x.stroke();
    }
    // les pièces, sans déborder au-dessus de la grille
    x.save();
    x.beginPath();
    x.rect(-20, -3, cs * w + 40, cs * h + cs);
    x.clip();
    const hint = G.aide && G.repos > 7 ? G.aide.map(i => B.p[i] && B.p[i].id) : null;
    for (const o of G.P.values()) {
      const im =
        o.k === 'n' ? SP.n[pal[o.c]] : o.k === 'x' ? SP.x[Math.max(0, Math.min(2, o.pv - 1))] : SP[o.k];
      if (!im) continue;
      let sx = o.s,
        sy = o.s,
        dx = 0,
        r = o.r || 0;
      if (o.sq) {
        const q = Math.sin(o.sq * Math.PI) * 0.13;
        sx *= 1 + q;
        sy *= 1 - q;
      }
      if (o.sec) dx = Math.sin(o.sec * 60) * 0.07;
      if (hint && hint.includes(o.id)) {
        const q = Math.sin(G.t * 9) * 0.07;
        sx *= 1 + q;
        sy *= 1 + q;
      }
      if (ET_SPE.includes(o.k) && !o.ch && o.fin == null) {
        const q = 1 + Math.sin(G.t * 4 + o.id) * 0.035;
        sx *= q;
        sy *= q;
        if (o.k === 'f') r += G.t * 0.7;
      }
      x.globalAlpha = o.a;
      x.save();
      x.translate((o.x + dx) * cs, o.y * cs + (sy < sx ? (cs * (sx - sy)) / 4 : 0));
      if (r) x.rotate(r);
      x.scale(sx, sy);
      const c = o.k === 'x' || o.k === 'r' ? cs : cs * 0.96;
      x.drawImage(im, -c / 2, -c / 2, c, c);
      if (o.g) x.drawImage(SP.g, -cs / 2, -cs / 2, cs, cs);
      x.restore();
    }
    x.globalAlpha = 1;
    x.restore();
    // effets
    for (const q of G.fx) {
      const u = q.t / q.d;
      if (q.k === 'rond' || q.k === 'boum') {
        x.globalAlpha = 1 - u;
        const R0 = q.R * (0.25 + 0.75 * (1 - (1 - u) ** 3)) * cs;
        if (q.k === 'boum') {
          const g = x.createRadialGradient(q.x * cs, q.y * cs, 0, q.x * cs, q.y * cs, R0);
          g.addColorStop(0, '#fff8d0');
          g.addColorStop(0.5, '#ffb03c');
          g.addColorStop(1, '#ff5a1f00');
          x.fillStyle = g;
          x.beginPath();
          x.arc(q.x * cs, q.y * cs, R0, 0, 6.283);
          x.fill();
        }
        x.strokeStyle = q.k === 'boum' ? '#fff' : q.c;
        x.lineWidth = (1 - u) * cs * 0.16;
        x.beginPath();
        x.arc(q.x * cs, q.y * cs, R0, 0, 6.283);
        x.stroke();
      } else if (q.k === 'ligne') {
        const H = q.d0 === 'h',
          L = H ? w : h,
          p0 = H ? q.x : q.y,
          e = Math.min(1, u * 2.3),
          a = p0 - (p0 + 0.3) * e,
          b = p0 + (L - p0 + 0.3) * e,
          ep = 0.62 * (1 - u) * cs,
          ax = H ? a * cs : q.x * cs - ep / 2,
          ay = H ? q.y * cs - ep / 2 : a * cs,
          lw = H ? (b - a) * cs : ep,
          lh = H ? ep : (b - a) * cs;
        x.globalAlpha = 0.85 * (1 - u);
        x.fillStyle = '#49c8ff';
        x.fillRect(ax, ay, lw, lh);
        x.fillStyle = '#fff';
        x.fillRect(H ? ax : ax + ep * 0.3, H ? ay + ep * 0.3 : ay, H ? lw : ep * 0.4, H ? ep * 0.4 : lh);
        x.globalAlpha = 1 - u;
        x.strokeStyle = '#e6fbff';
        const g = Math.floor(G.t * 24);
        H ? arc(a, q.y, b, q.y, g, 0.06) : arc(q.x, a, q.x, b, g, 0.06);
      } else if (q.k === 'arc') {
        x.globalAlpha = 1 - u;
        const g = q.g + Math.floor(G.t * 26);
        x.strokeStyle = '#b06bff';
        arc(q.x, q.y, q.x1, q.y1, g, 0.17);
        x.strokeStyle = '#fff';
        arc(q.x, q.y, q.x1, q.y1, g, 0.06);
        x.drawImage(SP.halo, (q.x1 - 0.8) * cs, (q.y1 - 0.8) * cs, 1.6 * cs, 1.6 * cs);
      } else if (q.k === 'luciole') {
        const e = u * u * (3 - 2 * u),
          dx = q.x1 - q.x,
          dy = q.y1 - q.y,
          L = Math.hypot(dx, dy) || 1,
          z = Math.sin(u * Math.PI) * (0.9 + L * 0.18) * q.q,
          a = q.x + dx * e - (dy / L) * z,
          b = q.y + dy * e + (dx / L) * z,
          k = 1 + Math.sin(u * Math.PI) * 0.5;
        if (Math.random() < 0.6 && G.parts.length < 300)
          G.parts.push({ x: a, y: b, vx: 0, vy: -0.6, t: 0, d: 0.4, r: 0.07, c: '#dcff6a' });
        if (q.s) x.drawImage(SP[q.s], (a - 0.3) * cs, (b + 0.1) * cs, 0.7 * cs, 0.7 * cs);
        x.save();
        x.translate(a * cs, b * cs);
        x.scale(k * (1 + Math.sin(G.t * 50) * 0.06), k);
        x.drawImage(SP.l, -cs / 2, -cs / 2, cs, cs);
        x.restore();
      } else if (q.k === 'marteau') {
        x.save();
        x.translate((q.x + 0.55) * cs, (q.y + 0.35) * cs);
        x.rotate(u < 0.55 ? 0.9 * (u / 0.55) : 0.9 - 1.7 * ((u - 0.55) / 0.45));
        x.fillStyle = '#b06a32';
        x.fillRect(-cs * 0.06, -cs * 0.1, cs * 0.13, cs * 0.85);
        x.fillStyle = '#e3e9f6';
        x.fillRect(-cs * 0.42, -cs * 0.3, cs * 0.62, cs * 0.28);
        x.fillStyle = '#7d8bb0';
        x.fillRect(-cs * 0.42, -cs * 0.1, cs * 0.62, cs * 0.08);
        x.restore();
      }
      x.globalAlpha = 1;
    }
    for (const q of G.parts) {
      x.globalAlpha = 1 - (q.t / q.d) ** 2;
      x.fillStyle = q.c;
      x.beginPath();
      x.arc(q.x * cs, q.y * cs, q.r * cs * (1 - (q.t / q.d) * 0.5), 0, 6.283);
      x.fill();
    }
    x.globalAlpha = 1;
    x.textAlign = 'center';
    x.lineJoin = 'round';
    for (const q of G.pops) {
      const u = q.t / q.d,
        k = u < 0.18 ? 0.5 + (u / 0.18) * 0.62 : u < 0.3 ? 1.12 - ((u - 0.18) / 0.12) * 0.12 : 1;
      x.globalAlpha = u > 0.72 ? (1 - u) / 0.28 : 1;
      x.save();
      x.translate(q.x * cs, (q.y - u * 0.7) * cs);
      const f = Math.min(q.g * cs * 0.82, (cs * w * 1.55) / q.s.length);
      x.scale(k, k);
      x.font = `800 ${f}px 'Bricolage Grotesque', Nunito, sans-serif`;
      x.lineWidth = f * 0.2;
      x.strokeStyle = '#0a1230';
      x.strokeText(q.s, 0, f * 0.34);
      x.fillStyle = q.c;
      x.fillText(q.s, 0, f * 0.34);
      x.restore();
    }
    x.globalAlpha = 1;
    if (G.flash > 0.01) {
      x.globalAlpha = Math.min(0.6, G.flash);
      x.fillStyle = '#fff';
      B.v.forEach((v, i) => v || x.fillRect((i % w) * cs, Math.floor(i / w) * cs, cs + 0.5, cs + 0.5));
      x.globalAlpha = 1;
    }
    // vers les objectifs, au-dessus de tout
    x.setTransform(dp, 0, 0, dp, 0, 0);
    for (const q of G.vols) {
      if (q.t < 0) continue;
      const u = q.t / q.d,
        e = u * u,
        a = q.x0 + (q.x1 - q.x0) * e + Math.sin(u * Math.PI) * q.cx,
        b = q.y0 + (q.y1 - q.y0) * e,
        z = cs * (1 + Math.sin(u * Math.PI) * 0.35) * (1 - u * 0.35);
      x.drawImage(q.spr, a - z / 2, b - z / 2, z, z);
    }
  };
  let last = 0;
  const boucle = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      if (ET === G) ET = null;
      return;
    }
    requestAnimationFrame(boucle);
    const dt = Math.min(0.04, (now - (last || now)) / 1000);
    last = now;
    if (document.hidden) return;
    if (!G.pz) avance(dt * G.vite);
    dessine();
  };
  const ro = new ResizeObserver(() => (taille(), dessine()));
  B.p.forEach((_, i) => pose(i));
  hudNeuf();
  taille();
  ro.observe(zone);
  jxMus('etincelles');
  // entrée : la grille tombe en place, colonne après colonne
  for (const o of G.P.values()) {
    o.s = 0;
    o.nait = -0.12 - ((o.x + (h - o.y)) / (w + h)) * 0.45;
  }
  requestAnimationFrame(boucle);
  apres(0.75, () => {
    G.st = 'jeu';
    G.occ = false;
    cale();
    const T = !zen && ET_TIPS[n];
    if (T) tip(T[0], T[1]);
    else if (bonus.length) mot(bonus.length > 1 ? 'Série : cadeaux !' : 'Cadeau !', '#8dffae', h / 2, 1);
  });
}
