/**
 * Haut Voltige : une ampoule ailée vole entre les lignes ; toucher l'écran donne un coup d'aile.
 *
 * Après quelques obstacles, une question : les réponses s'affichent à droite, chacune à la hauteur de son portail.
 * Il faut traverser le bon. Unités : l'écran fait toujours 800 unités de haut (U = pixels par unité).
 * État enregistré : S.vol = { best, by, n, mode, tuto }.
 */
const HV_M = {
  calme: {
    n: 'Brise',
    d: 'doucement, 5 vies',
    c: '#2e9e5b',
    v: 158,
    gap: 262,
    vies: 5,
    t: 11,
    p: 3,
    esp: 330
  },
  normal: {
    n: 'Vent',
    d: 'le bon rythme, 3 vies',
    c: '#f0a800',
    v: 188,
    gap: 226,
    vies: 3,
    t: 8.5,
    p: 3,
    esp: 310
  },
  dur: {
    n: 'Tempête',
    d: '4 portails, 3 vies',
    c: '#e0382f',
    v: 226,
    gap: 196,
    vies: 3,
    t: 6.5,
    p: 4,
    esp: 300
  }
};
const HV_P = ['#ff5a8a', '#35c6ff', '#ffc21a', '#5fe07a'];
// ambiances : ciel (haut, milieu, horizon), montagnes, ville, fenêtres, premier plan, sol, astre
const HV_B = [
  {
    n: 'Petit matin',
    c: ['#3b5fc4', '#f39ab0', '#ffe0a8'],
    m: '#b48ac0',
    v: '#7c6bb0',
    f: '#ffe9a8',
    p: '#3c3f7a',
    s: '#2a2c5c',
    a: ['#fff3c4', 0.62, 0.6]
  },
  {
    n: 'Plein jour',
    c: ['#1b8ae6', '#6cc4f7', '#e6f8ff'],
    m: '#9cc9e8',
    v: '#6fa3cc',
    f: '#ffffff',
    p: '#2f7a5a',
    s: '#1f5a40',
    a: ['#fffbe0', 0.76, 0.2]
  },
  {
    n: 'Coucher de soleil',
    c: ['#4a2a86', '#ff6a5e', '#ffc65a'],
    m: '#c0507a',
    v: '#7a2f6e',
    f: '#ffdf7a',
    p: '#3a1a4e',
    s: '#260f38',
    a: ['#ffe08a', 0.7, 0.56]
  },
  {
    n: 'Nuit sur la ville',
    c: ['#050a26', '#132a66', '#3f5fb0'],
    m: '#24386e',
    v: '#152250',
    f: '#ffd76a',
    p: '#0b1336',
    s: '#070c24',
    a: ['#f2f6ff', 0.74, 0.2],
    et: 1
  },
  {
    n: 'Aurore boréale',
    c: ['#04122c', '#0c4a5e', '#3fd0a0'],
    m: '#1a5a66',
    v: '#0f3a4a',
    f: '#b8ffd8',
    p: '#082430',
    s: '#051820',
    a: ['#e6fff4', 0.3, 0.18],
    et: 1,
    au: 1
  }
];
const hvS = () => S.vol || (S.vol = { best: 0, by: {}, n: 0, mode: 'normal' });

// ---------- décors, dessinés une fois par ambiance ----------
const HV_D = {};
const HV_L = 1200; // largeur d'un décor qui se répète
function hvDecor(i, U) {
  const cle = i + '-' + U.toFixed(3);
  if (HV_D[cle]) return HV_D[cle];
  // deux ambiances suffisent en mémoire
  const K = Object.keys(HV_D);
  if (K.length > 2) delete HV_D[K[0]];
  const B = HV_B[i],
    q = Math.min(1.6, U), // finesse des décors lointains
    couche = (h, f) => {
      const c = document.createElement('canvas');
      c.width = Math.round(HV_L * q);
      c.height = Math.round(h * q);
      const x = c.getContext('2d');
      x.scale(c.width / HV_L, q);
      withSeed(i * 31 + h, () => f(x, h));
      return { c, h };
    };
  const ciel = document.createElement('canvas');
  ciel.width = 8;
  ciel.height = 400;
  const cx = ciel.getContext('2d'),
    g = cx.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, B.c[0]);
  g.addColorStop(0.5, B.c[1]);
  g.addColorStop(0.86, B.c[2]);
  g.addColorStop(1, B.c[2]);
  cx.fillStyle = g;
  cx.fillRect(0, 0, 8, 400);
  const R0 = (a, b) => a + Math.random() * (b - a);
  // montagnes : deux crêtes qui se raccordent au bord
  const loin = couche(300, (x, h) => {
    [
      [0.55, 110, 3, 0.5],
      [1, 70, 5, 1.7]
    ].forEach(([al, base, n, ph]) => {
      x.globalAlpha = al;
      const d = x.createLinearGradient(0, 40, 0, h);
      d.addColorStop(0, B.m);
      d.addColorStop(1, B.m + '30');
      x.fillStyle = d;
      x.beginPath();
      x.moveTo(0, h);
      for (let k = 0; k <= HV_L; k += 8) {
        const u = (k / HV_L) * Math.PI * 2;
        x.lineTo(
          k,
          h -
            base -
            Math.sin(u * n + ph) * 42 -
            Math.sin(u * (n * 2 + 1) + ph * 3) * 22 -
            Math.sin(u * (n * 5) + ph) * 7
        );
      }
      x.lineTo(HV_L, h);
      x.fill();
    });
    x.globalAlpha = 1;
  });
  // la ville : immeubles, fenêtres allumées, antennes
  const ville = couche(330, (x, h) => {
    let px = 0;
    while (px < HV_L - 20) {
      const w = Math.min(R0(44, 92), HV_L - px),
        t = R0(70, 245);
      const d = x.createLinearGradient(0, h - t, 0, h);
      d.addColorStop(0, B.v);
      d.addColorStop(1, B.v + 'd8');
      x.fillStyle = d;
      x.fillRect(px, h - t, w - 4, t);
      x.fillStyle = '#ffffff14';
      x.fillRect(px, h - t, 5, t);
      if (Math.random() < 0.4) {
        x.fillStyle = B.v;
        x.fillRect(px + w / 2 - 2, h - t - 34, 3.5, 34);
        x.fillStyle = '#ff5a4a';
        x.beginPath();
        x.arc(px + w / 2, h - t - 36, 4, 0, 7);
        x.fill();
      }
      for (let a = px + 10; a < px + w - 16; a += 15)
        for (let b = h - t + 14; b < h - 20; b += 21) {
          const on = Math.random();
          x.fillStyle = on < 0.42 ? B.f : '#00000026';
          x.globalAlpha = on < 0.42 ? R0(0.55, 1) : 1;
          x.fillRect(a, b, 8, 11);
        }
      x.globalAlpha = 1;
      px += w;
    }
  });
  // premier plan : toits avec panneaux solaires, arbres, lampadaires
  const pres = couche(190, (x, h) => {
    x.fillStyle = B.p;
    x.fillRect(0, h - 22, HV_L, 22);
    let px = 10;
    while (px < HV_L - 170) {
      const k = Math.random();
      if (k < 0.45) {
        const w = R0(120, 165),
          t = R0(48, 74);
        x.fillStyle = B.p;
        x.fillRect(px + 10, h - t, w - 20, t);
        x.beginPath();
        x.moveTo(px, h - t);
        x.lineTo(px + w * 0.5, h - t - 46);
        x.lineTo(px + w, h - t);
        x.fill();
        x.save();
        x.transform(1, 0.62 * (92 / w), 0, 1, px + w * 0.56, h - t - 38);
        x.fillStyle = '#3f7dff';
        for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) x.fillRect(a * 15, b * 11, 13.5, 9.5);
        x.restore();
        x.fillStyle = B.f;
        x.fillRect(px + 28, h - t + 16, 16, 18);
        x.fillRect(px + w - 46, h - t + 16, 16, 18);
        px += w + R0(8, 40);
      } else if (k < 0.8) {
        const r = R0(20, 36);
        x.fillStyle = B.p;
        x.fillRect(px + r - 4, h - 52, 8, 40);
        [
          [0, 0, 1],
          [-0.7, 0.4, 0.7],
          [0.7, 0.4, 0.7]
        ].forEach(([a, b, c]) => {
          x.beginPath();
          x.arc(px + r + a * r, h - 62 - r * 0.6 + b * r, r * c, 0, 7);
          x.fill();
        });
        px += r * 2 + R0(10, 36);
      } else {
        x.fillStyle = B.p;
        x.fillRect(px + 8, h - 120, 5, 108);
        x.fillRect(px + 8, h - 122, 34, 5);
        const l = x.createRadialGradient(px + 40, h - 112, 0, px + 40, h - 112, 46);
        l.addColorStop(0, B.f);
        l.addColorStop(1, B.f + '00');
        x.fillStyle = l;
        x.fillRect(px - 10, h - 160, 100, 100);
        px += 70;
      }
    }
  });
  return (HV_D[cle] = { ciel, loin, ville, pres, B });
}

function hvHome(back = home) {
  const s = hvS();
  app.innerHTML = `<div class="hv" id="hv"><canvas id="hc"></canvas><div class="hv-t"><button class="cj-ib" id="bk" aria-label="Quitter">${ic('back')}</button>${jxBtn('hso')}</div>
 <div class="hv-m"><div class="hv-logo"><h1>Haut Voltige</h1><p>${s.best ? `Record : ${dNum(s.best)}` : 'Touche l’écran pour voler. Passe par le bon portail.'}</p></div>
 <div><div class="sv-md hv-md" role="radiogroup" aria-label="Difficulté">${Object.entries(HV_M)
   .map(([k, m]) => `<button role="radio" data-md="${k}" style="--mc:${m.c}">${m.n}</button>`)
   .join(
     ''
   )}</div><p class="hv-ds" id="hds"></p><button class="btn y rn-go" id="go">${ic('lire')} Décoller</button></div></div></div>`;
  const show = () => {
    $$('[data-md]').forEach(b => b.setAttribute('aria-checked', b.dataset.md === s.mode));
    $('#hds').textContent = HV_M[s.mode].d + (s.by[s.mode] ? ` · record ${dNum(s.by[s.mode])}` : '');
  };
  $$('[data-md]').forEach(b => (b.onclick = () => ((s.mode = b.dataset.md), save(), jxFx('tac'), show())));
  show();
  $('#bk').onclick = () => go(back);
  jxBtnBind($('#hso'), () => null);
  hvScene($('#hv'), $('#hc'), null, back);
  $('#go').onclick = () => {
    jxWake();
    go(() => hvGame(back));
  };
}

let HV = null;
function hvGame(back) {
  const s = hvS();
  app.innerHTML = `<div class="hv" id="hv"><canvas id="hc"></canvas>
 <div class="hv-t"><button class="cj-ib" id="hp" aria-label="Pause">${ic('pause2')}</button><b id="hs">0</b><div class="hv-v" id="hvv"></div></div>
 <div class="hv-c" id="hco"></div><div class="hv-q" id="hq" hidden><p id="hqt"></p><span class="sv-tm"><i id="hqb"></i></span></div><div id="hr"></div>
 <div class="hv-i" id="hi" hidden></div><div class="hv-tap" id="ht"><i></i><b>Touche pour voler</b></div><div class="rn-ov sv-ov" id="hov" hidden></div></div>`;
  s.n++;
  hvScene($('#hv'), $('#hc'), HV_M[s.mode], back, s.mode);
}

/** Le monde et la boucle. m : réglages de la partie, ou null pour le décor animé du menu. */
function hvScene(root, cv, m, back, mode) {
  const sv = hvS(),
    x = cv.getContext('2d'),
    E = id => root.querySelector('#' + id),
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches,
    SOL = 706, // hauteur du sol
    R0 = 25; // rayon du héros
  let U = 1,
    LW = 400,
    HX = 120;
  const G = {
    st: m ? 'pret' : 'menu',
    t: 0,
    x: 0,
    y: 380,
    vy: 0,
    an: 0,
    v: m ? m.v : 90,
    vies: m ? m.vies : 0,
    max: m ? m.vies : 0,
    sc: 0,
    combo: 0,
    ok: 0,
    ob: [], // colonnes { x, y, gap, a: amplitude, p: phase, ok }
    dr: [], // drones
    ec: [], // éclairs à ramasser
    bn: [], // bulles bonus
    pa: [], // particules
    tr: [], // traînée
    po: [], // textes qui montent
    q: null,
    n: 0,
    cur: 760,
    av: 4,
    inv: 0,
    turbo: 0,
    aim: 0,
    sh: 0,
    shake: 0,
    flash: 0,
    aile: 0,
    b: m ? 0 : Math.floor(Math.random() * HV_B.length),
    b0: 0,
    bk: 1,
    vues: [], // questions posées : { it, d, ok }
    rel: 0,
    fig: 0
  };
  G.b0 = G.b;
  HV = G;
  let pool = [],
    sac = [];
  const size = () => {
    const w = root.clientWidth || 390,
      h = root.clientHeight || 800,
      d = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(w * d);
    cv.height = Math.round(h * d);
    U = cv.height / 800;
    LW = cv.width / U;
    HX = Math.min(230, LW * 0.27);
    G.css = h / 800;
  };
  const ro = new ResizeObserver(size);
  ro.observe(root);
  size();
  if (m) {
    pool = runPool('tout');
  }
  const tire = () => {
    if (!sac.length) sac = shuf(pool);
    return sac.pop();
  };

  // ============================================================ parcours
  const colonne = X => {
    const k = G.n++,
      dif = Math.min(1, G.sc / 160),
      gap = m.gap - dif * 34,
      marge = 116 + gap / 2;
    let y = marge + Math.random() * (SOL - 22 - gap / 2 - marge);
    if (G.py != null) y = Math.max(G.py - 205, Math.min(G.py + 205, y));
    G.py = y;
    const a = k > 9 && Math.random() < 0.28 ? 26 + Math.random() * 26 : 0;
    G.ob.push({ x: X, y, gap, a, p: Math.random() * 6 });
    // trois éclairs en arc avant l'ouverture, ou une bulle bonus dedans
    const r = Math.random();
    if (k > 2 && r < 0.16)
      G.bn.push({
        x: X + m.esp / 2,
        y: Math.max(170, Math.min(SOL - 60, y + (Math.random() - 0.5) * 120)),
        k: pick(['turbo', 'aim', 'sh', G.vies < G.max ? 'vie' : 'sh'])
      });
    else if (r < 0.8)
      for (let i = -1; i < 2; i++)
        G.ec.push({ x: X + m.esp / 2 + i * 38, y: y - 18 + Math.abs(i) * 20, a: 0 });
    if (k > 13 && Math.random() < 0.3 * (0.5 + dif))
      G.dr.push({ x: X + m.esp / 2, y0: 200 + Math.random() * 360, p: Math.random() * 6, a: 80 });
  };
  const prevoir = () => {
    if (!m || G.q || G.st !== 'vol') return;
    while (G.cur < G.x + LW + 140) {
      if (G.av <= 0) {
        question();
        return;
      }
      colonne(G.cur);
      G.cur += m.esp * (1 + Math.min(0.12, G.sc / 1500));
      G.av--;
    }
  };

  // ============================================================ question et portails
  const HAUT = 214, // les portails commencent sous la question
    question = () => {
      const it = tire(),
        D =
          it.k === 'vf'
            ? [
                { t: 'Vrai', ok: it.v === true },
                { t: 'Faux', ok: it.v === false }
              ]
            : shuf([
                { t: it.a[0], ok: true },
                ...shuf(it.a.slice(1))
                  .slice(0, (G.ok > 5 && m.p === 3 ? 4 : m.p) - 1)
                  .map(t => ({ t, ok: false }))
              ]),
        lu = Math.max(0, (it.t.length + D.reduce((a, d) => a + d.t.length, 0) - 60) / 34),
        T = m.t + lu;
      // l'écran se vide d'abord, puis la question arrive
      G.q = { it, D, T, st: 0, x0: G.cur + 30, x: 0, h: (SOL - HAUT) / D.length };
    },
    ouvre = q => {
      q.st = 1;
      q.x = G.x + LW * 0.35 + G.v * q.T + 40;
      q.d0 = q.x - (G.x + HX);
      E('hqt').textContent = (q.it.k === 'vf' ? 'Vrai ou faux ? ' : '') + q.it.t;
      E('hq').className = 'hv-q' + (q.it.t.length > 78 ? ' long' : '');
      E('hq').hidden = false;
      E('hr').innerHTML = q.D.map(
        (d, i) =>
          `<div class="hv-r" data-i="${i}" style="--pc:${HV_P[i]};top:${((HAUT + q.h * (i + 0.5)) / 800) * 100}%"><span>${esc(d.t)}</span></div>`
      ).join('');
      E('hi').hidden = true;
      jxFx('question');
      jxMuffle(true, 2600);
    },
    traverse = q => {
      const i = Math.max(0, Math.min(q.D.length - 1, Math.floor((G.y - HAUT) / q.h))),
        d = q.D[i],
        yc = HAUT + q.h * (i + 0.5);
      q.st = 2;
      q.i = i;
      q.t = 0;
      E('hq').hidden = true;
      root
        .querySelectorAll('.hv-r')
        .forEach((e, k) => e.classList.add(q.D[k].ok ? 'ok' : k === i ? 'ko' : 'off'));
      setTimeout(() => root.isConnected && E('hr') && (E('hr').innerHTML = ''), d.ok ? 700 : 1900);
      if (q.it.id && (d.ok || !S.items[q.it.id] || S.items[q.it.id].b < 2)) rec(q.it, d.ok);
      else bump(d.ok, d.ok ? 6 : 1);
      jxMuffle(false);
      const x1 = String(q.it.x || '').split(/(?<=[.!?])\s/)[0],
        ex = x1.length > 130 ? x1.slice(0, 127) + '…' : x1;
      if (d.ok) {
        G.ok++;
        G.combo++;
        const p = 10 * Math.min(5, G.combo);
        gagne(p, HX + 40, yc, G.combo > 1 ? ` · ${G.combo} de suite` : '');
        G.flash = 0.35;
        feu(HX, yc, HV_P[i], 60, 420);
        feu(HX, yc, '#ffffff', 24, 260);
        jxFx('juste');
        fxBuzz(25);
        if (G.combo % 3 === 0 && G.vies < G.max) {
          G.vies++;
          texte('+1 vie', HX + 30, yc - 60, '#8dffae');
          vies();
        }
        if (!jxExplOn(true)) info(`<b>Exact !</b>${esc(ex)}`, 'ok', 3.4);
        G.turbo = 1.1;
      } else {
        G.combo = 0;
        const b = q.D.find(z => z.ok);
        if (!jxExplOn(false)) info(`<b>C’était : ${esc(b.t)}</b>${esc(ex)}`, 'ko', 5.4);
        feu(HX, yc, '#ff5a4a', 50, 380);
        aie(true);
      }
      if (G.ok && d.ok && G.ok % 2 === 0) ambiance();
      G.vues.push({ it: q.it, d: d.t, ok: d.ok });
      if (jxExplOn(d.ok))
        setTimeout(
          () => {
            if (!root.isConnected || G.st !== 'vol') return;
            G.st = 'lire';
            jxMuffle(true);
            jxExpl(ov, q.it, d.ok, q.D.find(z => z.ok).t, d.t, () => {
              ov('');
              jxMuffle(false);
              G.st = 'vol';
              G.vy = -260;
              G.inv = Math.max(G.inv, 1);
            });
          },
          d.ok ? 480 : 750
        );
    };
  const ambiance = () => {
    G.b0 = G.b;
    G.b = (G.b + 1) % HV_B.length;
    G.bk = 0;
    texte(HV_B[G.b].n, LW / 2, 330, '#ffffff', 44, 1.8);
  };

  // ============================================================ actions, chocs, points
  const battre = () => {
    if (G.st === 'pret') {
      G.st = 'vol';
      E('ht').hidden = true;
      jxMus('vol');
    }
    if (G.st !== 'vol') return;
    const doux = G.q && G.q.st === 1;
    G.vy = doux ? -330 : -430;
    G.aile = 1;
    G.fig = 1;
    jxFx('aile');
    for (let i = 0; i < 4; i++)
      G.pa.push({
        x: HX - 12,
        y: G.y + 10,
        vx: -60 - Math.random() * 80,
        vy: 60 + Math.random() * 90,
        t: 0,
        d: 0.4,
        c: '#fff6c0',
        r: 3.2,
        g: 0
      });
  };
  const gagne = (n, a, b, plus = '') => {
    G.sc += n;
    E('hs').textContent = dNum(G.sc);
    if (n > 1 || plus) texte('+' + n + plus, a, b - 34, '#ffe14a', n > 5 ? 34 : 24);
    if (sv.best > 15 && G.sc > sv.best && !G.rb) {
      G.rb = true;
      texte('Record battu !', LW / 2, 270, '#ffe14a', 46, 1.8);
      jxFx('record');
    }
  };
  const texte = (s, a, b, c = '#fff', f = 30, d = 1.1) => G.po.push({ s, x: a, y: b, c, f, t: 0, d });
  const feu = (a, b, c, n, v) => {
    if (calme) n = Math.ceil(n / 3);
    for (let i = 0; i < n && G.pa.length < 300; i++) {
      const q = Math.random() * 6.28,
        w = v * (0.3 + Math.random() * 0.7);
      G.pa.push({
        x: a,
        y: b,
        vx: Math.cos(q) * w,
        vy: Math.sin(q) * w,
        t: 0,
        d: 0.4 + Math.random() * 0.5,
        c,
        r: 2 + Math.random() * 4,
        g: 420
      });
    }
  };
  const aie = force => {
    if (!force && (G.inv > 0 || G.turbo > 0)) return;
    G.shake = 1;
    G.inv = 1.9;
    jxFx('choc');
    if (G.sh) {
      G.sh--;
      texte('Le 30 mA a coupé !', HX + 60, G.y - 60, '#a6e4ff', 26);
      return vies();
    }
    G.vies--;
    G.flash = 0.5;
    fxBuzz([60, 40, 80]);
    feu(HX, G.y, '#ffe14a', 30, 340);
    vies();
    if (G.vies <= 0) mort();
  };
  const vies = () => {
    E('hvv').innerHTML =
      Array.from({ length: G.max }, (_, i) => `<i class="${i < G.vies ? 'on' : ''}"></i>`).join('') +
      (G.sh ? '<em>30 mA</em>' : '');
  };
  let it0 = 0;
  const info = (h, c, d) => {
    const e = E('hi');
    e.className = 'hv-i ' + c;
    e.innerHTML = h;
    e.hidden = false;
    clearTimeout(it0);
    it0 = setTimeout(() => (e.hidden = true), d * 1000);
  };

  // ============================================================ fin, reprise
  const ov = h => {
    E('hov').hidden = !h;
    E('hov').innerHTML = h || '';
    E('hov').scrollTop = 0;
  };
  const mort = () => {
    G.st = 'mort';
    G.t0 = 0;
    G.vy = -260;
    jxMus(null);
    jxFx('mort');
    E('hq').hidden = true;
    E('hr').innerHTML = '';
  };
  const apresMort = () => {
    const N = 2 + G.rel;
    ov(
      `<div class="rn-card sv-card sv-mort"><small>${dNum(G.sc)} points</small><h3>Ampoule grillée</h3><p>Réponds à <b>${N} questions sans faute</b> et elle se rallume, avec trois vies.</p><button class="btn y rn-go" id="h1">Rallumer</button><button class="btn" id="h2">Terminer</button></div>`
    );
    E('h2').onclick = fin;
    E('h1').onclick = () => {
      let k = 0;
      const pas = () => {
        const it = tire();
        ov(
          `<div class="rn-card sv-card"><h3>Question ${k + 1} sur ${N}</h3><div class="rn-n">${Array.from({ length: N }, (_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div><div id="hex"></div><div id="hfb"></div></div>`
        );
        R[it.k](it, E('hex'), ok => {
          rec(it, ok);
          jxFx(ok ? 'juste' : 'faux');
          G.vues.push({ it, d: 'question de secours', ok });
          E('hfb').innerHTML =
            `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div>${ok ? `<button class="btn y" id="h1">${k + 1 >= N ? 'Redécoller' : 'Suivante'}</button>` : ''}`;
          if (!ok) {
            const c = E('hov').querySelector('.sv-card'),
              ko = c.querySelectorAll('.rn-n i')[k];
            c.querySelector('h3').outerHTML = jxPerdu(
              G.sc,
              sv.best || 0,
              ' points',
              'Mauvaise réponse : le vol s’arrête ici.',
              '<button class="btn y" id="h1">Voir mon résultat</button>'
            );
            if (ko) ko.className = 'ko';
            E('h1').onclick = fin;
            return E('hov').scrollTo({ top: 0, behavior: 'smooth' });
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
    G.vies = Math.min(3, G.max);
    G.st = 'vol';
    G.y = 380;
    G.vy = -200;
    G.an = 0;
    G.inv = 2.6;
    G.turbo = 1.6;
    G.ob = G.ob.filter(o => o.x < G.x - 60);
    G.dr = [];
    G.q = null;
    G.cur = G.x + LW + 120;
    G.py = null;
    G.av = 3;
    vies();
    jxMus('vol');
    jxFx('survolte');
    texte('Rallumée !', LW / 2, 300, '#ffe14a', 50, 1.5);
  };
  const fin = () => {
    G.st = 'fin';
    const r0 = G.sc > (sv.best || 0),
      r1 = G.sc > (sv.by[mode] || 0);
    if (r0) sv.best = G.sc;
    if (r1) sv.by[mode] = G.sc;
    save();
    ov(`<div class="rn-card sv-card sv-fin"><small>${m.n}</small><b class="sv-dist">${dNum(G.sc)}</b><p class="${r0 ? 'rec' : ''}">${r0 ? 'Nouveau record !' : r1 ? 'Record dans cette difficulté !' : `Record : ${dNum(sv.best)}`}</p>
 <div class="sv-st"><span><b>${G.ok}</b>bon${G.ok > 1 ? 's' : ''} portail${G.ok > 1 ? 's' : ''}</span><span><b>${G.passe || 0}</b>obstacles</span><span><b>${G.ecl || 0}</b>éclairs</span></div>
 <button class="btn y rn-go" id="h1">${ic('lire')} Revoler</button><button class="btn" id="h2">Menu</button>
 ${jxRevoir(G.vues)}</div>`);
    E('h1').onclick = () => go(() => hvGame(back));
    E('h2').onclick = () => go(() => hvHome(back));
    if (r0 && G.sc > 5) {
      jxFx('record');
      fxConfetti(E('hov').querySelector('.sv-dist'), 60);
    }
  };
  const pause = () => {
    if (!m || G.st !== 'vol') return;
    G.st = 'pause';
    jxMuffle(true);
    ov(
      `<div class="rn-card sv-card"><h3>Pause</h3><p>${dNum(G.sc)} points.</p><button class="btn y rn-go" id="h1">Reprendre</button><div class="sv-2"><button class="btn" id="h2">Arrêter</button>${jxBtn('hso')}</div></div>`
    );
    E('h1').onclick = () => {
      ov('');
      jxMuffle(!!(G.q && G.q.st === 1), 2600);
      G.st = 'vol';
      G.vy = -260;
      G.inv = Math.max(G.inv, 1);
    };
    E('h2').onclick = fin;
    jxBtnBind(E('hso'), () => 'vol');
  };

  // ============================================================ une étape
  const sim = d => {
    G.t += d;
    if (G.bk < 1) G.bk = Math.min(1, G.bk + d / 2.2);
    G.shake = Math.max(0, G.shake - d * 2.6);
    G.flash = Math.max(0, G.flash - d * 1.6);
    G.aile = Math.max(0, G.aile - d * 3.4);
    if (G.st === 'pause' || G.st === 'lire') return;
    const menu = G.st === 'menu' || G.st === 'pret';
    for (const k of ['inv', 'turbo', 'aim']) if (G[k] > 0) G[k] = Math.max(0, G[k] - d);
    const vv = G.st === 'mort' ? 0 : (G.v + Math.min(70, G.sc * 0.22)) * (G.turbo > 0 ? 1.7 : 1);
    G.cv = (G.cv || 0) + (vv - (G.cv || 0)) * Math.min(1, d * 5);
    const dx = G.cv * d;
    G.x += dx;
    if (menu) {
      G.y = (G.st === 'menu' ? 392 : 380) + Math.sin(G.t * 2.4) * 22;
      G.vy = Math.cos(G.t * 2.4) * 50;
      if (Math.sin(G.t * 7) > 0.9) G.aile = 1;
    } else {
      const doux = G.q && G.q.st === 1;
      G.vy = Math.min(doux ? 400 : 640, G.vy + (doux ? 900 : 1500) * d);
      G.y += G.vy * d;
    }
    G.an += (Math.max(-0.42, Math.min(0.85, G.vy / 760)) - G.an) * Math.min(1, d * 11);
    G.tr.unshift([G.x + HX, G.y]);
    if (G.tr.length > 26) G.tr.pop();

    // particules, textes
    for (let i = G.pa.length - 1; i >= 0; i--) {
      const q = G.pa[i];
      q.t += d;
      if (q.t > q.d) {
        G.pa.splice(i, 1);
        continue;
      }
      q.vy += q.g * d;
      q.x += q.vx * d - dx * 0.35;
      q.y += q.vy * d;
    }
    for (let i = G.po.length - 1; i >= 0; i--) if ((G.po[i].t += d) > G.po[i].d) G.po.splice(i, 1);
    if (G.st === 'mort') {
      G.t0 += d;
      G.an += d * 7;
      if (G.y > SOL - R0) {
        G.y = SOL - R0;
        G.vy *= -0.4;
      }
      if (G.t0 > 1.15 && !G.dit) {
        G.dit = true;
        apresMort();
      }
      return;
    }
    G.dit = false;
    if (G.st !== 'vol') return;
    prevoir();

    const q = G.q,
      hx = G.x + HX;
    // limites : le plafond arrête, le sol fait rebondir et coûte une vie
    const haut = q && q.st === 1 ? HAUT + R0 * 0.5 : 76;
    if (G.y < haut) {
      G.y = haut;
      G.vy = Math.max(G.vy, 20);
    }
    if (G.y > SOL - R0) {
      G.y = SOL - R0;
      G.vy = -440;
      G.aile = 1;
      if (!(q && q.st === 1)) aie();
      if (G.st !== 'vol') return;
    }
    // colonnes
    for (let i = G.ob.length - 1; i >= 0; i--) {
      const o = G.ob[i];
      o.yy = o.y + (o.a ? Math.sin(G.t * 1.5 + o.p) * o.a : 0);
      if (o.x < G.x - 90) {
        G.ob.splice(i, 1);
        continue;
      }
      if (!o.ok && o.x < hx - 34) {
        o.ok = true;
        G.passe = (G.passe || 0) + 1;
        gagne(1, HX, G.y);
        jxFx('piece', Math.min(9, (G.passe - 1) % 10));
      }
      if (
        Math.abs(o.x - hx) < 33 + R0 * 0.72 &&
        !o.hit &&
        (G.y - R0 * 0.74 < o.yy - o.gap / 2 || G.y + R0 * 0.74 > o.yy + o.gap / 2)
      ) {
        if (G.turbo > 0) {
          o.hit = o.ok = true;
          feu(o.x - G.x, G.y, '#ffe14a', 34, 420);
          G.shake = 0.5;
          jxFx('casse');
          gagne(2, HX, G.y);
          continue;
        }
        if (G.inv <= 0) {
          G.vy = G.y < o.yy ? 120 : -300;
          aie();
          if (G.st !== 'vol') return;
        }
      }
    }
    for (let i = G.dr.length - 1; i >= 0; i--) {
      const o = G.dr[i];
      o.x -= 34 * d;
      o.y = o.y0 + Math.sin(G.t * 1.9 + o.p) * o.a;
      if (o.x < G.x - 80) {
        G.dr.splice(i, 1);
        continue;
      }
      if (Math.hypot(o.x - hx, o.y - G.y) < R0 + 17) {
        feu(o.x - G.x, o.y, '#ff8a5a', 26, 340);
        G.dr.splice(i, 1);
        if (G.turbo > 0) {
          jxFx('casse');
          gagne(3, HX, G.y);
        } else {
          aie();
          if (G.st !== 'vol') return;
        }
      }
    }
    // éclairs et bulles
    const att = G.aim > 0 ? 190 : 0;
    for (let i = G.ec.length - 1; i >= 0; i--) {
      const o = G.ec[i],
        w = Math.hypot(o.x - hx, o.y - G.y);
      if (w < att || o.at) {
        o.at = 1;
        o.x += (hx - o.x) * Math.min(1, d * 12);
        o.y += (G.y - o.y) * Math.min(1, d * 12);
      }
      if (w < R0 + 17) {
        G.ec.splice(i, 1);
        G.ecl = (G.ecl || 0) + 1;
        gagne(1, HX, G.y);
        feu(HX, G.y, '#ffe14a', 5, 170);
        jxFx('piece', 4 + (G.ecl % 6));
      } else if (o.x < G.x - 40) G.ec.splice(i, 1);
    }
    for (let i = G.bn.length - 1; i >= 0; i--) {
      const o = G.bn[i];
      if (Math.hypot(o.x - hx, o.y - G.y) < R0 + 28) {
        G.bn.splice(i, 1);
        feu(HX, G.y, '#c79bff', 34, 330);
        jxFx('cadeau');
        fxBuzz(20);
        if (o.k === 'turbo') G.turbo = 2.8;
        if (o.k === 'aim') G.aim = 9;
        if (o.k === 'sh') G.sh = 1;
        if (o.k === 'vie') G.vies = Math.min(G.max, G.vies + 1);
        vies();
        texte(
          { turbo: 'Turbo !', aim: 'Aimant', sh: 'Bouclier 30 mA', vie: '+1 vie' }[o.k],
          HX + 70,
          G.y - 50,
          '#e4ccff',
          32
        );
      } else if (o.x < G.x - 50) G.bn.splice(i, 1);
    }
    // question
    if (q) {
      if (q.st === 0 && G.x + LW * 0.42 > q.x0) ouvre(q);
      else if (q.st === 1) {
        const r = Math.max(0, (q.x - hx) / q.d0);
        E('hqb').style.transform = `scaleX(${r})`;
        if (r < 0.3) E('hq').classList.add('low');
        // on est doucement guidé vers le centre du portail choisi : jamais coincé entre deux
        if (q.x - hx < 70) {
          const i = Math.max(0, Math.min(q.D.length - 1, Math.floor((G.y - HAUT) / q.h))),
            yc = HAUT + q.h * (i + 0.5);
          G.y += (yc - G.y) * Math.min(1, d * 7);
        }
        if (hx >= q.x) traverse(q);
      } else if (q.st === 2) {
        q.t += d;
        if (q.x < G.x - 80) {
          G.q = null;
          G.cur = G.x + LW + 90;
          G.py = null;
          G.av = 4 + Math.min(3, Math.floor(G.ok / 3));
        }
      }
    }
  };

  // ============================================================ dessin
  const halo = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const k = c.getContext('2d'),
      g = k.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,240,170,1)');
    g.addColorStop(0.3, 'rgba(255,220,100,.5)');
    g.addColorStop(1, 'rgba(255,200,60,0)');
    k.fillStyle = g;
    k.fillRect(0, 0, 128, 128);
    return c;
  })();
  const fond = (D, a) => {
    x.globalAlpha = a;
    x.drawImage(D.ciel, 0, 0, LW, 800);
    const B = D.B;
    if (B.et)
      for (let i = 0; i < 46; i++) {
        const px = (((i * 173.3) % 700) - G.x * 0.02 * (1 + (i % 3))) % 700,
          py = (i * 97.7) % 420;
        x.globalAlpha = a * (0.4 + 0.6 * Math.abs(Math.sin(G.t * 1.3 + i)));
        x.fillStyle = '#ffffff';
        x.fillRect(((px + 700) % 700) * (LW / 700), py, 2 + (i % 3) * 0.7, 2 + (i % 3) * 0.7);
      }
    x.globalAlpha = a;
    if (B.au) {
      x.save();
      x.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 3; k++) {
        x.beginPath();
        for (let i = 0; i <= 20; i++)
          x.lineTo((i / 20) * LW, 170 + k * 48 + Math.sin(i * 0.42 + G.t * 0.5 + k * 2) * 42);
        for (let i = 20; i >= 0; i--)
          x.lineTo((i / 20) * LW, 330 + k * 40 + Math.sin(i * 0.42 + G.t * 0.5 + k * 2) * 30);
        const g = x.createLinearGradient(0, 150 + k * 40, 0, 380 + k * 40);
        g.addColorStop(0, ['#4fffb040', '#5ab8ff30', '#c07bff2c'][k]);
        g.addColorStop(1, '#00000000');
        x.fillStyle = g;
        x.fill();
      }
      x.restore();
    }
    // astre
    const [c, ax, ay] = B.a,
      sx = LW * ax,
      sy = 800 * ay,
      g = x.createRadialGradient(sx, sy, 0, sx, sy, 170);
    g.addColorStop(0, c);
    g.addColorStop(0.22, c);
    g.addColorStop(0.24, c + '60');
    g.addColorStop(1, c + '00');
    x.fillStyle = g;
    x.fillRect(sx - 170, sy - 170, 340, 340);
    const bande = (L, y, p) => {
      const o = -((G.x * p) % HV_L);
      for (let k = o; k < LW; k += HV_L) x.drawImage(L.c, k, y - L.h, HV_L, L.h);
    };
    bande(D.loin, SOL + 6, 0.1);
    // éoliennes, qui tournent vraiment
    x.fillStyle = x.strokeStyle = B.et ? '#c9d8ff' : '#ffffff';
    for (let i = 0; i < 5; i++) {
      const px = ((((i * 330 + 90 - G.x * 0.16) % 1650) + 1650) % 1650) - 120,
        py = SOL - 205 - (i % 3) * 26,
        z = 0.75 + (i % 3) * 0.16;
      if (px > LW + 80) continue;
      x.globalAlpha = a * 0.72;
      x.lineWidth = 4 * z;
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px, SOL - 40);
      x.stroke();
      for (let k = 0; k < 3; k++) {
        const an = G.t * 1.5 + i + k * 2.094;
        x.beginPath();
        x.moveTo(px, py);
        x.quadraticCurveTo(
          px + Math.cos(an + 0.16) * 30 * z,
          py + Math.sin(an + 0.16) * 30 * z,
          px + Math.cos(an) * 62 * z,
          py + Math.sin(an) * 62 * z
        );
        x.stroke();
      }
    }
    x.globalAlpha = a;
    bande(D.ville, SOL + 4, 0.26);
    // la ligne à haute tension : pylônes, câbles, impulsions de courant
    const E1 = 420,
      o = -((G.x * 0.46) % E1),
      py = SOL - 236;
    x.strokeStyle = D.B.p;
    x.lineJoin = 'round';
    for (let k = o - E1; k < LW + E1; k += E1) {
      x.globalAlpha = a * 0.92;
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(k - 30, SOL);
      x.lineTo(k - 5, py);
      x.lineTo(k + 5, py);
      x.lineTo(k + 30, SOL);
      x.moveTo(k - 46, py + 24);
      x.lineTo(k + 46, py + 24);
      x.moveTo(k - 36, py + 58);
      x.lineTo(k + 36, py + 58);
      x.stroke();
      x.lineWidth = 2.4;
      x.beginPath();
      for (let j = 0; j < 5; j++) {
        const w0 = 7 + j * 5,
          w1 = 12 + j * 5,
          y0 = py + 20 + j * 43;
        x.moveTo(k - w0, y0);
        x.lineTo(k + w1, y0 + 43);
        x.moveTo(k + w0, y0);
        x.lineTo(k - w1, y0 + 43);
      }
      x.stroke();
      [
        [44, 30],
        [34, 64]
      ].forEach(([b, h], j) => {
        x.lineWidth = 1.8;
        x.beginPath();
        x.moveTo(k + b, py + h);
        x.quadraticCurveTo(k + E1 / 2, py + h + 66, k + E1 - b, py + h);
        x.stroke();
        const u = (G.t * 0.55 + j * 0.4) % 1,
          X = k + b + (E1 - 2 * b) * u,
          Y = py + h + 66 * 2 * u * (1 - u);
        x.globalCompositeOperation = 'lighter';
        x.drawImage(halo, X - 13, Y - 13, 26, 26);
        x.globalCompositeOperation = 'source-over';
      });
    }
    x.globalAlpha = a;
    bande(D.pres, SOL + 6, 0.72);
    x.fillStyle = D.B.s;
    x.fillRect(0, SOL, LW, 800 - SOL);
    x.fillStyle = '#ffffff22';
    x.fillRect(0, SOL, LW, 5);
    x.fillStyle = '#ffd23d';
    x.globalAlpha = a * 0.85;
    for (let k = -(G.x % 90); k < LW; k += 90) x.fillRect(k, SOL + 34, 46, 6);
    x.globalAlpha = 1;
  };
  /** Colonne du haut : chaîne d'isolateurs en verre ; du bas : poteau rayé et son isolateur. */
  const colonnes = o => {
    const px = o.x - G.x,
      y1 = (o.yy || o.y) - o.gap / 2,
      y2 = (o.yy || o.y) + o.gap / 2;
    x.globalAlpha = o.hit ? 0.25 : 1;
    const v = x.createLinearGradient(px - 32, 0, px + 32, 0);
    v.addColorStop(0, '#0d6b6a');
    v.addColorStop(0.28, '#7df5e0');
    v.addColorStop(0.55, '#1fb8a8');
    v.addColorStop(1, '#084a52');
    x.fillStyle = '#39435f';
    x.fillRect(px - 5, -10, 10, y1);
    for (let y = y1 - 28; y > -40; y -= 27) {
      x.fillStyle = v;
      x.beginPath();
      x.moveTo(px - 13, y);
      x.lineTo(px + 13, y);
      x.quadraticCurveTo(px + 34, y + 7, px + 32, y + 18);
      x.quadraticCurveTo(px, y + 24, px - 32, y + 18);
      x.quadraticCurveTo(px - 34, y + 7, px - 13, y);
      x.fill();
    }
    // embout du haut
    x.fillStyle = '#d3dcee';
    x.beginPath();
    x.roundRect(px - 12, y1 - 10, 24, 10, 5);
    x.fill();
    const w = x.createLinearGradient(px - 28, 0, px + 28, 0);
    w.addColorStop(0, '#d98a00');
    w.addColorStop(0.3, '#ffe27a');
    w.addColorStop(0.6, '#ffc21a');
    w.addColorStop(1, '#b36b00');
    x.fillStyle = w;
    x.fillRect(px - 26, y2 + 34, 52, SOL - y2 - 30);
    x.save();
    x.beginPath();
    x.rect(px - 26, y2 + 34, 52, SOL - y2 - 30);
    x.clip();
    x.fillStyle = '#1b2036';
    for (let y = y2 + 44; y < SOL + 40; y += 44) {
      x.beginPath();
      x.moveTo(px - 26, y + 26);
      x.lineTo(px + 26, y);
      x.lineTo(px + 26, y + 20);
      x.lineTo(px - 26, y + 46);
      x.fill();
    }
    x.fillStyle = '#ffffff2c';
    x.fillRect(px - 17, y2 + 34, 8, SOL);
    x.restore();
    x.fillStyle = v;
    [
      [20, 10],
      [30, 21]
    ].forEach(([b, h]) => {
      x.beginPath();
      x.roundRect(px - b, y2 + h, b * 2, 13, 6.5);
      x.fill();
    });
    x.fillStyle = '#d3dcee';
    x.beginPath();
    x.roundRect(px - 12, y2, 24, 12, 5);
    x.fill();
    if (!o.hit) {
      x.globalCompositeOperation = 'lighter';
      const k = 30 + Math.sin(G.t * 9 + o.p) * 6;
      x.drawImage(halo, px - k, y1 - k, k * 2, k * 2);
      x.drawImage(halo, px - k, y2 - k, k * 2, k * 2);
      x.globalCompositeOperation = 'source-over';
    }
    x.globalAlpha = 1;
  };
  const eclair = (px, py, k, a) => {
    x.save();
    x.translate(px, py);
    x.scale(Math.cos(a) * k, k);
    x.beginPath();
    [
      [2, -16],
      [-10, 3],
      [-1, 3],
      [-4, 16],
      [10, -4],
      [1, -4]
    ].forEach(([b, c]) => x.lineTo(b, c));
    x.closePath();
    x.fillStyle = '#ffe14a';
    x.fill();
    x.lineWidth = 2.4;
    x.strokeStyle = '#ffffff';
    x.stroke();
    x.restore();
  };
  const portail = (q, devant) => {
    const px = q.x - G.x;
    if (px > LW + 90 || px < -90) return;
    for (let i = 0; i < q.D.length; i++) {
      const yc = HAUT + q.h * (i + 0.5),
        ry = q.h * 0.44,
        rx = Math.min(40, ry * 0.52),
        c = q.st === 2 ? (q.D[i].ok ? '#6fe39a' : i === q.i ? '#ff5a4a' : '#8a94b8') : HV_P[i],
        k = q.st === 2 && i !== q.i && !q.D[i].ok ? 0.35 : 1;
      x.save();
      x.translate(px, yc);
      x.globalAlpha = k;
      if (!devant) {
        const g = x.createRadialGradient(0, 0, 0, 0, 0, ry);
        g.addColorStop(0, '#ffffffc8');
        g.addColorStop(0.35, c + 'a0');
        g.addColorStop(1, c + '38');
        x.save();
        x.scale(rx / ry, 1);
        x.fillStyle = g;
        x.beginPath();
        x.arc(0, 0, ry, 0, 7);
        x.fill();
        x.lineWidth = 5;
        x.strokeStyle = '#ffffff70';
        for (let j = 0; j < 3; j++) {
          x.beginPath();
          x.arc(0, 0, ry * (0.3 + j * 0.2), G.t * 3 + j * 2, G.t * 3 + j * 2 + 2.2);
          x.stroke();
        }
        x.restore();
      }
      // l'anneau : moitié arrière puis, après le héros, moitié avant
      for (const [w, cc] of [
        [17, '#14204a'],
        [12, c],
        [3.5, '#ffffffb8']
      ]) {
        x.lineWidth = w;
        x.strokeStyle = cc;
        x.beginPath();
        x.ellipse(
          w < 5 ? -1.5 : 0,
          0,
          rx,
          ry,
          0,
          devant ? Math.PI / 2 : -Math.PI / 2,
          devant ? (Math.PI * 3) / 2 : Math.PI / 2
        );
        x.stroke();
      }
      x.restore();
    }
  };
  const heros = () => {
    // traînée de lumière
    x.globalCompositeOperation = 'lighter';
    G.tr.forEach(([a, b], i) => {
      const k = 1 - i / G.tr.length,
        r = (G.turbo > 0 ? 30 : 17) * k;
      x.globalAlpha = k * (G.turbo > 0 ? 0.7 : 0.32);
      x.drawImage(halo, a - G.x - r - 6, b - r, r * 2, r * 2);
    });
    const vie = G.st === 'mort' ? 0.12 : 1,
      gl = (G.turbo > 0 ? 118 : 84) + Math.sin(G.t * 5) * 5;
    x.globalAlpha = vie * 0.9;
    x.drawImage(halo, HX - gl, G.y - gl, gl * 2, gl * 2);
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = G.inv > 0 && G.turbo <= 0 && Math.floor(G.t * 13) % 2 ? 0.35 : 1;
    x.save();
    x.translate(HX, G.y);
    x.rotate(G.an);
    const bat = G.aile > 0 ? Math.sin((1 - G.aile) * Math.PI * 2.4) : Math.sin(G.t * 7) * 0.22,
      aile = (z, c) => {
        x.save();
        x.translate(-7, 3);
        x.scale(z, z);
        x.rotate(-0.5 - bat * 0.95);
        x.fillStyle = c;
        x.strokeStyle = '#14204a';
        x.lineWidth = 3;
        x.beginPath();
        x.moveTo(3, 2);
        x.bezierCurveTo(-12, -14, -34, -20, -44, -10);
        x.bezierCurveTo(-37, -7, -37, -3, -41, 3);
        x.bezierCurveTo(-32, 3, -30, 8, -31, 13);
        x.bezierCurveTo(-18, 14, -5, 14, 3, 2);
        x.fill();
        x.stroke();
        x.restore();
      };
    aile(0.86, '#d6e2ff');
    // culot
    x.save();
    x.rotate(-0.12);
    x.fillStyle = '#9aa6bf';
    x.strokeStyle = '#14204a';
    x.lineWidth = 3;
    x.beginPath();
    x.roundRect(-11, 19, 22, 17, 5);
    x.fill();
    x.stroke();
    x.lineWidth = 2;
    [24.5, 30].forEach(a => {
      x.beginPath();
      x.moveTo(-10, a);
      x.lineTo(10, a - 2);
      x.stroke();
    });
    x.restore();
    // verre
    const g = x.createRadialGradient(-7, -10, 2, 0, 0, R0 + 3);
    if (vie < 1) {
      g.addColorStop(0, '#c9d1e6');
      g.addColorStop(1, '#6a7597');
    } else {
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, '#fff0a0');
      g.addColorStop(1, '#ffc02e');
    }
    x.fillStyle = g;
    x.strokeStyle = '#14204a';
    x.lineWidth = 3.4;
    x.beginPath();
    x.arc(0, 0, R0, 0, 7);
    x.fill();
    x.stroke();
    // casque de chantier
    x.fillStyle = '#ff6a1a';
    x.beginPath();
    x.arc(0, -4, R0 - 1, Math.PI * 1.06, Math.PI * 1.94);
    x.fill();
    x.lineWidth = 3;
    x.stroke();
    x.beginPath();
    x.roundRect(-R0 - 2, -11.5, R0 * 2 + 9, 6, 3);
    x.fill();
    x.stroke();
    // regard
    const mo = vie < 1;
    [3, 15].forEach(a => {
      x.fillStyle = '#ffffff';
      x.beginPath();
      x.ellipse(a, 2.5, 5.4, 6.4, 0, 0, 7);
      x.fill();
      x.lineWidth = 1.8;
      x.stroke();
      x.fillStyle = '#14204a';
      if (mo) {
        x.lineWidth = 2.2;
        x.beginPath();
        x.moveTo(a - 3, 0);
        x.lineTo(a + 3, 5);
        x.moveTo(a + 3, 0);
        x.lineTo(a - 3, 5);
        x.stroke();
      } else {
        x.beginPath();
        x.arc(a + 1.7, 2.6 + Math.max(-2, Math.min(2.4, G.vy / 190)), 2.7, 0, 7);
        x.fill();
      }
    });
    x.lineWidth = 2.6;
    x.beginPath();
    if (mo || G.inv > 1) x.arc(9, 15, 3.4, 0, 7);
    else x.arc(9, 10, 5, 0.25, Math.PI - 0.35);
    x.stroke();
    aile(1, '#ffffff');
    x.restore();
    x.globalAlpha = 1;
    if (G.sh) {
      x.strokeStyle = '#7fd4ff';
      x.lineWidth = 4;
      x.globalAlpha = 0.6 + Math.sin(G.t * 6) * 0.2;
      x.beginPath();
      x.arc(HX, G.y, R0 + 15, 0, 7);
      x.stroke();
      x.globalAlpha = 1;
    }
  };
  const dessine = () => {
    const sh = calme ? 0 : G.shake * 13;
    x.setTransform(U, 0, 0, U, 0, 0);
    const D = hvDecor(G.b, U);
    if (G.bk < 1) fond(hvDecor(G.b0, U), 1);
    if (sh) x.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
    fond(D, G.bk);
    G.ob.forEach(colonnes);
    if (G.q && G.q.st) portail(G.q, false);
    for (const o of G.ec)
      if (o.x - G.x < LW + 30)
        eclair(o.x - G.x, o.y + Math.sin(G.t * 4 + o.x) * 4, 0.92, G.t * 3 + o.x * 0.01);
    for (const o of G.bn) {
      const px = o.x - G.x,
        py = o.y + Math.sin(G.t * 3) * 9;
      if (px > LW + 60) continue;
      const g = x.createRadialGradient(px - 9, py - 11, 2, px, py, 31);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, '#c79bffd0');
      g.addColorStop(1, '#6a2be0b0');
      x.fillStyle = g;
      x.beginPath();
      x.arc(px, py, 30, 0, 7);
      x.fill();
      x.lineWidth = 3;
      x.strokeStyle = '#ffffffc0';
      x.stroke();
      x.fillStyle = '#ffffff';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.font = '800 17px Nunito, system-ui, sans-serif';
      if (o.k === 'turbo') eclair(px, py, 1.15, 0);
      else x.fillText({ aim: 'aimant', sh: '30 mA', vie: '+1' }[o.k], px, py + 1, 50);
    }
    for (const o of G.dr) {
      const px = o.x - G.x,
        py = o.y || o.y0;
      if (px > LW + 50) continue;
      x.strokeStyle = '#14204a';
      x.lineWidth = 3;
      x.fillStyle = '#e0382f';
      x.beginPath();
      x.roundRect(px - 17, py - 9, 34, 20, 9);
      x.fill();
      x.stroke();
      [-24, 24].forEach(a => {
        x.beginPath();
        x.moveTo(px + a * 0.6, py - 4);
        x.lineTo(px + a, py - 13);
        x.stroke();
        x.fillStyle = '#bfe4ffb0';
        x.beginPath();
        x.ellipse(px + a, py - 15, 17 * Math.abs(Math.cos(G.t * 31 + a)) + 3, 3.4, 0, 0, 7);
        x.fill();
      });
      x.fillStyle = '#ffffff';
      x.beginPath();
      x.arc(px - 7, py + 1, 5, 0, 7);
      x.fill();
      x.fillStyle = '#14204a';
      x.beginPath();
      x.arc(px - 9, py + 1, 2.4, 0, 7);
      x.fill();
    }
    heros();
    if (G.q && G.q.st) portail(G.q, true);
    x.globalCompositeOperation = 'lighter';
    for (const q of G.pa) {
      x.globalAlpha = 1 - q.t / q.d;
      x.fillStyle = q.c;
      x.beginPath();
      x.arc(q.x, q.y, q.r, 0, 7);
      x.fill();
    }
    x.globalAlpha = 1;
    if (G.turbo > 0.2 && !calme) {
      x.strokeStyle = '#ffffff60';
      x.lineWidth = 2.5;
      x.beginPath();
      for (let i = 0; i < 13; i++) {
        const a = LW - ((G.t * 1500 + i * 157) % (LW + 200)),
          b = 90 + ((i * 131) % 590);
        x.moveTo(a, b);
        x.lineTo(a + 90, b);
      }
      x.stroke();
    }
    x.globalCompositeOperation = 'source-over';
    if (G.flash > 0.01) {
      x.fillStyle = `rgba(255,255,235,${G.flash})`;
      x.fillRect(0, 0, LW, 800);
    }
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    for (const q of G.po) {
      const u = q.t / q.d,
        e = u < 0.14 ? 0.5 + (u / 0.14) * 0.65 : u < 0.24 ? 1.15 - (u - 0.14) * 1.5 : 1;
      x.font = `800 ${q.f * e}px Nunito, system-ui, sans-serif`;
      const w = x.measureText(q.s).width / 2 + 10,
        px = Math.max(w, Math.min(LW - w, q.x));
      x.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1;
      x.lineWidth = q.f * 0.24;
      x.strokeStyle = '#14204a';
      x.strokeText(q.s, px, q.y - u * 44);
      x.fillStyle = q.c;
      x.fillText(q.s, px, q.y - u * 44);
      x.globalAlpha = 1;
    }
  };

  // ============================================================ commandes et boucle
  if (m) {
    vies();
    root.addEventListener('pointerdown', e => {
      if (e.target.closest('button,.rn-ov')) return;
      e.preventDefault();
      jxWake();
      battre();
    });
    E('hp').onclick = pause;
    jeuKeys(root, k => {
      if (!E('hov').hidden) return false;
      if (k === ' ' || k === 'ArrowUp' || k === 'Enter') battre();
      else if (k === 'p' || k === 'Escape') pause();
      else return false;
    });
  }
  root.addEventListener('contextmenu', e => e.preventDefault());
  const vis = () => document.hidden && pause();
  document.addEventListener('visibilitychange', vis);
  let last = 0,
    dl = 1 / 60;
  const loop = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      clearTimeout(it0);
      if (HV === G) {
        HV = null;
        jxMus(null);
      }
      return;
    }
    requestAnimationFrame(loop);
    const d = Math.min(0.034, (now - (last || now - 16)) / 1000);
    last = now;
    if (document.hidden || G.gel) return;
    dl += (d - dl) * (Math.abs(d - dl) > 0.012 ? 1 : 0.25);
    sim(dl);
    dessine();
  };
  Object.assign(G, { sim, dessine, battre, info, HX: () => HX, HAUT, SOL });
  requestAnimationFrame(loop);
}
