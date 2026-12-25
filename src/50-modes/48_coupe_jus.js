/**
 * Coupe-Jus : des câbles tombent dans l'armoire, quatre cases de même couleur coupent le jus et chassent les défauts.
 *
 * La règle travaille sur une grille (G.g) ; l'image suit avec un peu de retard, en continu (vx, vy, angle, chute amortie).
 * Toutes les pièces sont des images préparées une fois (cjSprites) : l'affichage ne fait que des copies, donc reste fluide.
 * Un geste appartient à la pièce en cours : quand elle se pose, le doigt ne peut plus faire tomber la suivante.
 * État enregistré : S.cj = { best, by, lv, mode }.
 */
const CJ_W = 8,
  CJ_H = 16;
const CJ_C = [
  { n: 'L', a: '#d9753a', b: '#8f3f17', h: '#ffc08f', e: '#ff8a3c' }, // phase
  { n: 'N', a: '#3f9dff', b: '#1450b4', h: '#b9dcff', e: '#57b4ff' }, // neutre
  { n: 'T', a: '#45c24a', b: '#14702a', h: '#d4ff9a', e: '#8dff5a' } // terre
];
const CJ_M = {
  calme: { n: 'Tranquille', v: 780, d: 'les câbles prennent leur temps', c: '#2e9e5b' },
  normal: { n: 'Normal', v: 540, d: 'le bon rythme', c: '#f0a800' },
  dur: { n: 'Rapide', v: 310, d: 'pour les mains d’expert', c: '#e0382f' }
};
// ambiance de l'armoire, une par niveau : [haut, bas, lueur]
const CJ_FOND = [
  ['#1b2a63', '#0b1233', '#5f8dff'],
  ['#3a1f5e', '#130b2e', '#c77dff'],
  ['#0f4a56', '#061c26', '#4fe3d0'],
  ['#5a2436', '#1d0b18', '#ff8a7a'],
  ['#24504a', '#0a1f22', '#9dff8a'],
  ['#4a3a16', '#1a1408', '#ffd23d']
];
const cjS = () => S.cj || (S.cj = { best: 0, by: {}, lv: 0, mode: 'normal' });
/**
 * Réglage des gestes. dep : part de case à parcourir avant le premier pas de côté. tap : mouvement permis pour tourner (points).
 * bas : attente et distance avant la descente. v, d, r : vitesse, distance (en cases) et droiture d'un vrai coup sec vers le bas.
 * rep : attente puis cadence quand on garde une flèche appuyée. neuf : un câble tout juste arrivé ne peut pas être lâché.
 */
const CJ_GE = {
  doux: {
    n: 'Doux',
    dep: 0.82,
    tap: 13,
    bas: [280, 1.25],
    v: 0.75,
    d: 1.8,
    r: 2.2,
    rep: [300, 95],
    neuf: 320
  },
  moyen: {
    n: 'Moyen',
    dep: 0.66,
    tap: 11,
    bas: [230, 1.05],
    v: 0.72,
    d: 1.4,
    r: 1.7,
    rep: [240, 70],
    neuf: 220
  },
  vif: { n: 'Vif', dep: 0.5, tap: 9, bas: [210, 0.95], v: 0.42, d: 0.8, r: 1, rep: [185, 48], neuf: 0 }
};
const cjGe = () => CJ_GE[cjS().ge] || CJ_GE.doux;
/** Le choix du réglage : trois boutons. */
const cjGeHtml = () =>
  `<div class="cj-ge" role="radiogroup" aria-label="Sensibilité des gestes"><span>Gestes</span>${Object.entries(
    CJ_GE
  )
    .map(([k, g]) => `<button role="radio" data-ge="${k}" aria-checked="${cjGe() === g}">${g.n}</button>`)
    .join('')}</div>`;
const cjGeBind = () =>
  $$('[data-ge]').forEach(
    b =>
      (b.onclick = () => {
        cjS().ge = b.dataset.ge;
        save();
        $$('[data-ge]').forEach(z => z.setAttribute('aria-checked', z === b));
      })
  );

// ---------- images ----------
const CJ_SP = {};
/** Prépare toutes les images pour une case de s pixels réels. */
function cjSprites(s) {
  if (CJ_SP.s === s) return CJ_SP;
  const neuf = (w, h, f) => {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w);
    c.height = Math.ceil(h);
    const x = c.getContext('2d');
    x.lineCap = x.lineJoin = 'round';
    f(x);
    return c;
  };
  const embleme = (x, c, cx, cy) => {
    x.save();
    x.translate(cx, cy);
    x.fillStyle = '#ffffff';
    x.strokeStyle = '#ffffff';
    x.shadowColor = '#00000070';
    x.shadowBlur = s * 0.06;
    x.shadowOffsetY = s * 0.02;
    if (c < 2) {
      x.font = `800 ${Math.round(s * 0.46)}px Nunito, system-ui, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(CJ_C[c].n, 0, s * 0.025);
    } else {
      x.lineWidth = s * 0.075;
      x.beginPath();
      x.moveTo(0, -s * 0.2);
      x.lineTo(0, -s * 0.01);
      [0.18, 0.115, 0.045].forEach((w, i) => {
        x.moveTo(-s * w, s * 0.1 * i - s * 0.01);
        x.lineTo(s * w, s * 0.1 * i - s * 0.01);
      });
      x.stroke();
    }
    x.restore();
  };
  /** Un demi-câble. k : côté où se trouve l'autre moitié (l r u d), '' s'il est seul. Lumière toujours en haut à gauche. */
  const bout = (c, k) =>
    neuf(s, s, x => {
      const C = CJ_C[c],
        v = k === 'u' || k === 'd',
        e = s * 0.075, // marge
        w = s - e * 2,
        R = w * 0.44,
        z = s * 0.02;
      // forme : bout arrondi du côté libre, droit du côté relié
      const r = { '': [R, R, R, R], r: [R, 0, 0, R], l: [0, R, R, 0], d: [R, R, 0, 0], u: [0, 0, R, R] }[k],
        X = k === 'l' ? 0 : e,
        Y = k === 'u' ? 0 : e,
        W = w + (k === 'l' || k === 'r' ? e : 0),
        H = w + (v ? e : 0);
      const forme = (m = 0) => {
        x.beginPath();
        x.roundRect(
          X + (k === 'l' ? 0 : m),
          Y + (k === 'u' ? 0 : m),
          W - (k === 'l' || k === 'r' ? m : 2 * m),
          H - (v ? m : 2 * m),
          r.map(q => Math.max(0, q - m))
        );
      };
      x.fillStyle = '#060a1c';
      forme(-z);
      x.fill();
      const g = v ? x.createLinearGradient(e, 0, s - e, 0) : x.createLinearGradient(0, e, 0, s - e);
      g.addColorStop(0, C.a);
      g.addColorStop(0.16, C.h);
      g.addColorStop(0.36, C.a);
      g.addColorStop(0.72, C.a);
      g.addColorStop(1, C.b);
      x.fillStyle = g;
      forme(z * 0.6);
      x.fill();
      // terre : bandes jaunes en biais, comme le vrai conducteur
      if (c === 2) {
        x.save();
        forme(z * 0.6);
        x.clip();
        x.globalAlpha = 0.95;
        x.strokeStyle = '#ffe23d';
        x.lineWidth = s * 0.13;
        for (let i = -1; i < 3; i++) {
          x.beginPath();
          x.moveTo(s * (i * 0.5 - 0.15), s * 1.05);
          x.lineTo(s * (i * 0.5 + 0.35), -s * 0.05);
          x.stroke();
        }
        // le volume revient par-dessus les bandes
        const g2 = v ? x.createLinearGradient(e, 0, s - e, 0) : x.createLinearGradient(0, e, 0, s - e);
        g2.addColorStop(0, '#ffffff10');
        g2.addColorStop(0.17, '#ffffffa8');
        g2.addColorStop(0.36, '#ffffff00');
        g2.addColorStop(0.7, '#00200800');
        g2.addColorStop(1, '#002008a0');
        x.fillStyle = g2;
        x.fillRect(0, 0, s, s);
        x.restore();
      }
      // reflet net
      x.strokeStyle = '#ffffffb0';
      x.lineWidth = s * 0.05;
      x.beginPath();
      if (v) {
        x.moveTo(e + w * 0.2, k === 'd' ? e + R : 0);
        x.lineTo(e + w * 0.2, k === 'd' ? s : s - e - R);
      } else {
        x.moveTo(k === 'l' ? 0 : e + R * 0.9, e + w * 0.2);
        x.lineTo(k === 'r' ? s : s - e - R * 0.9, e + w * 0.2);
      }
      x.stroke();
      if (c === 2) {
        x.fillStyle = '#0d5a23';
        x.beginPath();
        x.arc(s / 2, s / 2, s * 0.29, 0, 7);
        x.fill();
      }
      embleme(x, c, s / 2, s / 2);
    });
  /** Un défaut : petite bouille, 8 images. Une forme par couleur. */
  const defaut = (c, f) =>
    neuf(s, s, x => {
      const C = CJ_C[c],
        t = (f / 8) * Math.PI * 2,
        cx = s / 2,
        cy = s / 2 + Math.sin(t) * s * 0.022,
        q = 1 + Math.sin(t) * 0.035;
      x.save();
      x.translate(cx, cy);
      x.scale(1 / q, q);
      x.shadowColor = C.e;
      x.shadowBlur = s * 0.16;
      const g = x.createRadialGradient(-s * 0.11, -s * 0.15, s * 0.03, 0, 0, s * 0.42);
      g.addColorStop(0, C.h);
      g.addColorStop(0.4, C.a);
      g.addColorStop(1, C.b);
      x.fillStyle = g;
      x.beginPath();
      if (c === 0) {
        // la phase : une flamme à trois mèches
        x.moveTo(-s * 0.33, s * 0.1);
        x.quadraticCurveTo(-s * 0.4, -s * 0.12, -s * 0.24, -s * (0.36 + 0.03 * Math.sin(t + 1)));
        x.quadraticCurveTo(-s * 0.18, -s * 0.24, -s * 0.09, -s * 0.24);
        x.quadraticCurveTo(-s * 0.03, -s * 0.34, s * 0.03, -s * (0.45 + 0.03 * Math.sin(t)));
        x.quadraticCurveTo(s * 0.08, -s * 0.28, s * 0.14, -s * 0.23);
        x.quadraticCurveTo(s * 0.2, -s * 0.27, s * 0.28, -s * (0.35 + 0.03 * Math.sin(t + 2)));
        x.quadraticCurveTo(s * 0.4, -s * 0.1, s * 0.33, s * 0.1);
        x.quadraticCurveTo(s * 0.3, s * 0.37, 0, s * 0.37);
        x.quadraticCurveTo(-s * 0.3, s * 0.37, -s * 0.33, s * 0.1);
      } else if (c === 1) {
        // le neutre : une goutte fantôme
        x.arc(0, -s * 0.04, s * 0.33, Math.PI, 0);
        x.lineTo(s * 0.33, s * 0.26);
        for (let i = 0; i < 4; i++) {
          const a = s * (0.33 - i * 0.165),
            b = s * (0.33 - (i + 1) * 0.165);
          x.quadraticCurveTo((a + b) / 2, s * (0.36 + 0.07 * Math.sin(t + i * 1.7)), b, s * 0.25);
        }
      } else {
        // la terre : une petite boule toute douce, à neuf bosses rondes
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2 + Math.sin(t) * 0.08,
            b = a + (Math.PI * 2) / 9,
            m = (a + b) / 2;
          if (!i) x.moveTo(Math.cos(a) * s * 0.31, Math.sin(a) * s * 0.31);
          x.quadraticCurveTo(
            Math.cos(m) * s * 0.5,
            Math.sin(m) * s * 0.5,
            Math.cos(b) * s * 0.31,
            Math.sin(b) * s * 0.31
          );
        }
      }
      x.closePath();
      x.fill();
      x.shadowBlur = 0;
      x.strokeStyle = '#060a1ccc';
      x.lineWidth = s * 0.035;
      x.stroke();
      // bouille : grands yeux brillants, joues roses, sourire ; cligne une fois par tour
      const dx = Math.sin(t) * s * 0.018;
      [-1, 1].forEach(d => {
        const ex = d * s * 0.135,
          ey = -s * 0.015;
        x.strokeStyle = '#0a0f26';
        x.lineCap = 'round';
        if (f === 6) {
          x.lineWidth = s * 0.045;
          x.beginPath();
          x.arc(ex, ey + s * 0.03, s * 0.075, Math.PI * 1.1, Math.PI * 1.9);
          x.stroke();
        } else {
          x.fillStyle = '#ffffff';
          x.beginPath();
          x.ellipse(ex, ey, s * 0.1, s * 0.12, 0, 0, 7);
          x.fill();
          x.fillStyle = '#0a0f26';
          x.beginPath();
          x.ellipse(ex - d * s * 0.012 + dx, ey + s * 0.012, s * 0.07, s * 0.088, 0, 0, 7);
          x.fill();
          x.fillStyle = '#ffffff';
          x.beginPath();
          x.arc(ex - s * 0.024 + dx, ey - s * 0.028, s * 0.03, 0, 7);
          x.arc(ex + s * 0.026 + dx, ey + s * 0.044, s * 0.014, 0, 7);
          x.fill();
        }
        x.fillStyle = '#ff9db5b8';
        x.beginPath();
        x.ellipse(d * s * 0.225, s * 0.125, s * 0.052, s * 0.034, 0, 0, 7);
        x.fill();
      });
      x.fillStyle = '#5a1230';
      x.beginPath();
      x.arc(0, s * 0.125, s * 0.062, 0, Math.PI);
      x.closePath();
      x.fill();
      x.fillStyle = '#ff8aa0';
      x.beginPath();
      x.ellipse(0, s * 0.172, s * 0.034, s * 0.018, 0, 0, 7);
      x.fill();
      x.restore();
    });
  /** Pièce foudre : elle coupe toute sa rangée et toute sa colonne. */
  const foudre = f =>
    neuf(s, s, x => {
      const t = (f / 4) * Math.PI * 2,
        g = x.createRadialGradient(s * 0.38, s * 0.34, 1, s / 2, s / 2, s * 0.46);
      x.shadowColor = '#ffe14a';
      x.shadowBlur = s * (0.14 + 0.05 * Math.sin(t));
      g.addColorStop(0, '#fffbe0');
      g.addColorStop(0.5, '#ffd23d');
      g.addColorStop(1, '#e07b00');
      x.fillStyle = g;
      x.beginPath();
      x.arc(s / 2, s / 2, s * 0.4, 0, 7);
      x.fill();
      x.shadowBlur = 0;
      x.fillStyle = '#14204a';
      x.beginPath();
      [
        [0.56, 0.2],
        [0.33, 0.54],
        [0.48, 0.54],
        [0.42, 0.81],
        [0.68, 0.44],
        [0.52, 0.44]
      ].forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a * s, b * s));
      x.fill();
    });
  CJ_SP.s = s;
  CJ_SP.b = [0, 1, 2].map(c => Object.fromEntries(['', 'l', 'r', 'u', 'd'].map(k => [k, bout(c, k)])));
  CJ_SP.d = [0, 1, 2].map(c => Array.from({ length: 8 }, (_, f) => defaut(c, f)));
  CJ_SP.f = [0, 1, 2, 3].map(foudre);
  // silhouette blanche, pour l'éclat au moment où ça saute
  const blanc = neuf(s, s, x => {
    const g = x.createRadialGradient(s / 2, s / 2, s * 0.1, s / 2, s / 2, s * 0.5);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.65, '#fffbe8');
    g.addColorStop(1, '#ffffff00');
    x.fillStyle = g;
    x.fillRect(0, 0, s, s);
  });
  CJ_SP.w = blanc;
  return CJ_SP;
}

function cjHome(back = home) {
  const s = cjS();
  app.innerHTML = `<div class="wrap jx" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="jx-hero cj"><canvas id="cjd" width="720" height="250" aria-hidden="true"></canvas><h2>Coupe-Jus</h2><p>Des câbles tombent dans l’armoire. Aligne <b>4 cases de la même couleur</b>, à plat ou debout : ça coupe le jus et les défauts disparaissent.</p>${s.best ? `<b>Record : ${dNum(s.best)} points, niveau ${s.lv}</b>` : ''}</header>
 <div class="rn-modes" role="radiogroup" aria-label="Vitesse">${Object.entries(CJ_M)
   .map(
     ([k, m]) =>
       `<button role="radio" data-md="${k}" style="--mc:${m.c}"><b>${m.n}</b><small>${s.by[k] ? `record ${dNum(s.by[k])}` : m.d}</small></button>`
   )
   .join('')}</div>
 <button class="btn y rn-go" id="go">${ic('lire')} Jouer</button>${cjGeHtml()}
 <details class="fold"><summary>${ic('info')} Comment on joue</summary><ul class="rn-help"><li><b>Glisse</b> : le câble suit ton doigt, à gauche et à droite.</li><li><b>Touche</b> l’écran : il tourne.</li><li><b>Glisse vers le bas</b> d’un coup sec : il tombe. Lentement : il descend avec ton doigt.</li><li>Quand une ligne disparaît, ce qui était dessus tombe : les <b>réactions en chaîne</b> rapportent beaucoup.</li><li>Chaque défaut éliminé charge la <b>foudre</b>. Pleine, touche-la : ton câble coupera toute sa rangée et toute sa colonne.</li><li>Armoire pleine ? Une fois par partie, une bonne réponse fait de la place.</li><li>Clavier : flèches, espace pour tomber, F pour la foudre, P pour la pause.</li></ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const show = () => $$('[data-md]').forEach(b => b.setAttribute('aria-checked', b.dataset.md === s.mode));
  $$('[data-md]').forEach(b => (b.onclick = () => ((s.mode = b.dataset.md), save(), show())));
  show();
  cjGeBind();
  // décor animé : des câbles tombent derrière le titre
  const cv = $('#cjd'),
    x = cv.getContext('2d'),
    SP = cjSprites(84),
    P = Array.from({ length: 7 }, (_, i) => ({
      x: 20 + i * 100,
      y: -200 + i * 71,
      v: 38 + ((i * 29) % 34),
      a: i % 3,
      b: (i * 2 + 1) % 3,
      o: i % 2,
      d: i === 2 || i === 5
    })),
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = 0;
  const loop = now => {
    if (!cv.isConnected) return;
    if (!calme) requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    x.clearRect(0, 0, 720, 250);
    for (const p of P) {
      p.y += p.v * dt;
      if (p.y > 270) p.y = -190;
      if (p.d) x.drawImage(SP.d[p.a][Math.floor(now / 90) % 8], p.x, p.y);
      else if (p.o) {
        x.drawImage(SP.b[p.a].d, p.x, p.y);
        x.drawImage(SP.b[p.b].u, p.x, p.y + 84);
      } else {
        x.drawImage(SP.b[p.a].r, p.x - 40, p.y);
        x.drawImage(SP.b[p.b].l, p.x + 44, p.y);
      }
    }
  };
  requestAnimationFrame(loop);
  $('#go').onclick = () => {
    jxWake();
    go(() => cjGame(s.mode, () => cjHome(back)));
  };
}

let CJ = null;
function cjGame(mode, back) {
  const sv = cjS(),
    rec0 = sv.best || 0; // le record avant cette partie
  app.innerHTML = `<div class="cj-g" id="jg"><div class="cj-top"><button class="cj-ib" id="jp" aria-label="Pause">${ic('pause2')}</button><div class="cj-sc"><b id="js">0</b><small>niveau <span id="jl">1</span></small></div><div class="cj-nx"><small>après</small><canvas id="jn"></canvas></div></div>
 <div class="cj-df" id="jd" aria-label="Défauts restants"></div>
 <div class="cj-b" id="jb"><canvas id="jf"></canvas><canvas id="jc"></canvas></div>
 <div class="cj-k"><button data-k="l" aria-label="À gauche">${ic('back')}</button><button data-k="r" aria-label="À droite">${ic('back')}</button><button class="cj-fo" id="jz" aria-label="Foudre"><i id="jzr"></i>${ic('bolt')}</button><button data-k="t" aria-label="Tourner"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.5 6.2M20 5v6h-6"/></svg></button><button data-k="d" aria-label="Faire tomber"><svg viewBox="0 0 24 24"><path d="M12 3v12M6 10l6 6 6-6M5 21h14"/></svg></button></div>
 <div class="cj-bn" id="jbn" hidden></div><div class="rn-ov" id="jov" hidden></div></div>`;
  const E = id => document.getElementById(id),
    root = E('jg'),
    cv = E('jc'),
    fd = E('jf'),
    x = cv.getContext('2d'),
    nx = E('jn'),
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cs = 30, // case en pixels CSS
    s = 60, // case en pixels réels
    SP = null;
  const MG = 0.32; // marge autour de la grille, en cases (cadre de l'armoire)
  const G = (CJ = {
    g: Array.from({ length: CJ_H }, () => Array(CJ_W).fill(null)),
    lv: 0,
    sc: 0,
    vu: 0, // score affiché
    st: 'attente',
    p: null,
    next: null,
    n: 0,
    t: 0,
    chain: 0,
    clr: null,
    joker: true,
    jus: 0,
    parts: [],
    arcs: [],
    pops: [],
    vols: [],
    shake: 0,
    flash: 0,
    danger: 0,
    buf: 0,
    pauseD: null,
    rang: 0
  });
  const at = (r, c) => (r >= 0 && r < CJ_H && c >= 0 && c < CJ_W ? G.g[r][c] : undefined);

  // ============================================================ taille et fond
  const fond = () => {
    const L = CJ_FOND[(Math.max(1, G.lv) - 1) % CJ_FOND.length],
      w = fd.width,
      h = fd.height,
      m = MG * s,
      f = fd.getContext('2d');
    f.clearRect(0, 0, w, h);
    // cadre en tôle
    const g0 = f.createLinearGradient(0, 0, w, h);
    g0.addColorStop(0, '#dfe6f4');
    g0.addColorStop(0.5, '#8f9bbb');
    g0.addColorStop(1, '#c3cce2');
    f.fillStyle = g0;
    f.beginPath();
    f.roundRect(0, 0, w, h, s * 0.42);
    f.fill();
    const g1 = f.createLinearGradient(0, 0, 0, h);
    g1.addColorStop(0, L[0]);
    g1.addColorStop(1, L[1]);
    f.fillStyle = g1;
    f.beginPath();
    f.roundRect(m * 0.62, m * 0.62, w - m * 1.24, h - m * 1.24, s * 0.26);
    f.fill();
    f.save();
    f.clip();
    const g2 = f.createRadialGradient(w / 2, h * 0.16, 0, w / 2, h * 0.16, w * 0.95);
    g2.addColorStop(0, L[2] + '50');
    g2.addColorStop(1, L[2] + '00');
    f.fillStyle = g2;
    f.fillRect(0, 0, w, h);
    // une colonne sur deux un peu plus claire : on vise mieux, sans aperçu
    for (let c = 0; c < CJ_W; c += 2) {
      f.fillStyle = '#ffffff0b';
      f.fillRect(m + c * s, 0, s, h);
    }
    // rails de fixation
    for (let r = 1; r < CJ_H; r += 3) {
      const y = m + r * s + s * 0.5;
      f.fillStyle = '#ffffff0d';
      f.fillRect(0, y - s * 0.17, w, s * 0.34);
      f.fillStyle = '#0000002e';
      f.fillRect(0, y + s * 0.13, w, s * 0.05);
      for (let c = 0; c < CJ_W; c++) {
        f.beginPath();
        f.roundRect(m + c * s + s * 0.36, y - s * 0.05, s * 0.28, s * 0.1, s * 0.05);
        f.fill();
      }
    }
    f.restore();
  };
  const size = () => {
    const b = E('jb'),
      w = b.clientWidth,
      h = b.clientHeight,
      d = Math.min(devicePixelRatio || 1, 2.5);
    cs = Math.max(12, Math.min(w / (CJ_W + MG * 2), h / (CJ_H + MG * 2)));
    s = Math.max(12, Math.round(cs * d));
    cs = s / d;
    SP = cjSprites(s);
    for (const c of [cv, fd]) {
      c.width = Math.round((CJ_W + MG * 2) * s);
      c.height = Math.round((CJ_H + MG * 2) * s);
      c.style.width = c.width / d + 'px';
      c.style.height = c.height / d + 'px';
    }
    nx.width = s * 2;
    nx.height = s;
    fond();
    suivante();
  };
  const suivante = () => {
    const c = nx.getContext('2d');
    c.clearRect(0, 0, nx.width, nx.height);
    if (!G.next) return;
    c.drawImage(SP.b[G.next.a].r, 0, 0);
    c.drawImage(SP.b[G.next.b].l, s, 0);
  };

  // ============================================================ compteurs
  const reste = () => {
    const n = [0, 0, 0];
    G.g.forEach(L => L.forEach(q => q && q.t && n[q.c]++));
    return n;
  };
  const hud = () => {
    E('jl').textContent = G.lv;
    const n = reste();
    E('jd').innerHTML = n
      .map(
        (k, c) =>
          `<span class="${k ? '' : 'z'}" style="--dc:${CJ_C[c].a}"><canvas width="46" height="46" data-c="${c}"></canvas>${k || '✓'}</span>`
      )
      .join('');
    E('jd')
      .querySelectorAll('canvas')
      .forEach(q => q.getContext('2d').drawImage(SP.d[+q.dataset.c][0], 0, 0, 46, 46));
    E('jzr').style.setProperty('--j', Math.min(100, G.jus) + '%');
    const p = G.jus >= 100;
    E('jz').classList.toggle('plein', p);
  };
  const banniere = (h, d = 1700, bas) => {
    const b = E('jbn');
    b.className = 'cj-bn' + (bas ? ' bas' : '');
    b.innerHTML = h;
    b.hidden = false;
    b.style.animation = 'none';
    void b.offsetWidth;
    b.style.animation = '';
    clearTimeout(G.bt);
    G.bt = setTimeout(() => b.isConnected && (b.hidden = true), d);
  };

  // ============================================================ règles : la pièce
  // o : 0 [a b] · 1 a au-dessus de b · 2 [b a] · 3 b au-dessus de a ; (r, c) = case en bas à gauche
  const cells = (p = G.p) => {
    const [u, v] = p.o === 0 || p.o === 1 ? [p.a, p.b] : [p.b, p.a];
    return p.o % 2
      ? [
          [p.r - 1, p.c, u, 'd'],
          [p.r, p.c, v, 'u']
        ]
      : [
          [p.r, p.c, u, 'r'],
          [p.r, p.c + 1, v, 'l']
        ];
  };
  const fits = p => cells(p).every(([r, c]) => c >= 0 && c < CJ_W && r < CJ_H && (r < 0 || !G.g[r][c]));
  const pas = () => Math.max(75, CJ_M[mode].v * Math.pow(0.945, G.lv - 1) * Math.pow(0.9975, G.rang));
  const mk = () => ({ a: ri(0, 2), b: ri(0, 2) });

  const spawn = () => {
    G.p = {
      ...G.next,
      r: 0,
      c: 3,
      o: 0,
      vx: 3,
      vy: -1.2,
      y0: -1.2,
      ang: 0,
      sol: 0,
      reset: 0,
      id: ++G.n,
      f: false
    };
    G.next = mk();
    G.rang++;
    G.t = 0;
    G.dur = pas();
    G.chain = 0;
    suivante();
    if (!fits(G.p)) {
      G.p = null;
      return full();
    }
    G.st = 'tombe';
    // ce qui a été demandé pendant l'animation est fait maintenant : rien n'est perdu
    if (GE && !GE.fini) {
      GE.c0 = 3;
      suisDoigt();
    }
    for (; G.buf > 0; G.buf--) turn();
  };
  const shift = d => {
    if (G.st !== 'tombe') return false;
    const p = { ...G.p, c: G.p.c + d };
    if (!fits(p)) return false;
    G.p.c = p.c;
    if (G.p.reset++ < 12) G.p.sol = 0;
    jxFx('tac');
    return true;
  };
  const turn = () => {
    if (G.st !== 'tombe') {
      if (G.st !== 'pause') G.buf = Math.min(3, G.buf + 1);
      return;
    }
    const q = { ...G.p, o: (G.p.o + 1) % 4 };
    for (const [dc, dr] of [
      [0, 0],
      [-1, 0],
      [1, 0],
      [0, -1],
      [-1, -1]
    ]) {
      const k = { ...q, c: q.c + dc, r: q.r + dr };
      if (!fits(k)) continue;
      const mx = o => (o % 2 ? 0 : 0.5), // centre de la pièce, pour tourner sur place
        my = o => (o % 2 ? -0.5 : 0);
      G.p.vx += mx(G.p.o) - mx(k.o);
      G.p.vy += my(G.p.o) - my(k.o);
      G.p.y0 = G.p.vy;
      G.p.ang -= Math.PI / 2;
      G.p.o = k.o;
      G.p.c = k.c;
      G.p.r = k.r;
      G.t = 0;
      if (G.p.reset++ < 12) G.p.sol = 0;
      jxFx('tourne');
      return;
    }
  };
  /** Descend d'une case (doigt ou flèche) ; renvoie false si la pièce est posée. */
  const descend = () => {
    if (G.st !== 'tombe') return false;
    if (!fits({ ...G.p, r: G.p.r + 1 })) return false;
    G.p.r++;
    G.p.y0 = G.p.vy;
    G.t = 0;
    G.dur = 45;
    return true;
  };
  const chute = () => {
    if (G.st !== 'tombe') return;
    const p = G.p,
      r0 = p.vy;
    while (fits({ ...p, r: p.r + 1 })) p.r++;
    // traînée lumineuse derrière la chute
    cells().forEach(([r, c, col]) =>
      G.arcs.push({ k: 'tr', x: c + 0.5, y0: r0 + (r - p.r), y1: r + 0.5, c: CJ_C[col].e, t: 0, d: 0.24 })
    );
    p.vx = p.c;
    p.vy = p.r;
    p.ang = 0;
    G.shake = Math.max(G.shake, 0.16);
    pose(true);
  };
  const pose = fort => {
    const P = cells(),
      f = G.p.f;
    // le geste en cours ne pilote plus la chute de la pièce suivante
    if (GE) Object.assign(GE, { bas: false, sens: null, yd: GE.y, xd: GE.x });
    for (const [r, c, col, k] of P) {
      if (r < 0) continue;
      G.g[r][c] = f ? { f: 1, c: -1, k: '', dy: 0, sq: 1 } : { c: col, k, dy: 0, sq: fort ? 1 : 0.6 };
      poussiere(c, r, fort ? 5 : 2);
    }
    if (P[0][0] < 0 && G.g[P[1][0]] && G.g[P[1][0]][P[1][1]]) G.g[P[1][0]][P[1][1]].k = '';
    G.p = null;
    jxFx('pose');
    fxBuzz(fort ? 12 : 6);
    if (f) return frappe(P);
    cherche();
  };

  // ============================================================ règles : lignes et chutes
  const cherche = () => {
    const hit = new Set(),
      lignes = [];
    for (let r = 0; r < CJ_H; r++)
      for (let c = 0; c < CJ_W; c++) {
        const q = G.g[r][c];
        if (!q) continue;
        for (const [dr, dc] of [
          [0, 1],
          [1, 0]
        ]) {
          if ((at(r - dr, c - dc) || {}).c === q.c) continue;
          let n = 1;
          while ((at(r + dr * n, c + dc * n) || {}).c === q.c) n++;
          if (n >= 4) {
            lignes.push([r, c, r + dr * (n - 1), c + dc * (n - 1), q.c]);
            for (let i = 0; i < n; i++) hit.add((r + dr * i) * 100 + c + dc * i);
          }
        }
      }
    if (!hit.size) return apres();
    saute(hit, lignes);
  };
  /** Fait disparaître un ensemble de cases (clé r × 100 + c). */
  const saute = (hit, lignes) => {
    G.chain++;
    let v = 0,
      mx = 0,
      my = 0;
    G.clr = [...hit].map(k => [Math.floor(k / 100), k % 100]);
    for (const [r, c] of G.clr) {
      const q = G.g[r][c];
      q.x = 0; // début de l'éclatement
      mx += c;
      my += r;
      if (q.t) v++;
      eclats(c, r, q.c < 0 ? '#ffe14a' : CJ_C[q.c].e, q.t ? 12 : 7);
    }
    for (const [r1, c1, r2, c2, c] of lignes)
      G.arcs.push({
        k: 'ec',
        x0: c1 - 0.1,
        y0: r1 + 0.5,
        x1: c2 + 1.1,
        y1: r2 + 0.5,
        v: c1 === c2 && r1 !== r2,
        c: CJ_C[c] ? CJ_C[c].e : '#ffe14a',
        t: 0,
        d: 0.36
      });
    const n = hit.size,
      pts = (n * 10 + v * 50) * G.chain * (1 + Math.floor(G.lv / 5));
    G.sc += pts;
    G.pops.push({
      x: mx / n + 0.5,
      y: my / n + 0.5,
      t: 0,
      s: '+' + dNum(pts),
      g: Math.min(1.5, 0.8 + G.chain * 0.14 + v * 0.08)
    });
    if (G.chain > 1) {
      G.pops.push({
        x: CJ_W / 2,
        y: 4.4,
        t: 0,
        s: 'Réaction ×' + G.chain,
        g: 1.25 + G.chain * 0.1,
        c: '#ffe14a'
      });
      G.flash = Math.min(0.5, 0.12 * G.chain);
      jxFx('eclair');
    }
    G.shake = Math.max(G.shake, 0.12 + 0.07 * G.chain + v * 0.03);
    G.jus = Math.min(100, G.jus + v * 9 + (G.chain > 1 ? 8 * G.chain : 0) + 2);
    if (G.jus >= 100 && !G.prev) {
      G.prev = true;
      jxFx('oh');
      if (!sv.vuF) {
        sv.vuF = 1;
        banniere(
          '<b>Foudre chargée</b><span>Touche l’éclair : ton câble coupera sa rangée et sa colonne.</span>',
          3600,
          true
        );
      }
    }
    jxFx('coupe', G.chain - 1);
    if (v) jxFx('defaut');
    fxBuzz(v ? 28 : 14);
    G.st = 'saute';
    G.t = 0;
  };
  const frappe = P => {
    const hit = new Set(),
      L = [];
    for (const [r, c] of P) {
      if (r < 0) continue;
      for (let k = 0; k < CJ_W; k++) if (G.g[r][k]) hit.add(r * 100 + k);
      for (let k = 0; k < CJ_H; k++) if (G.g[k][c]) hit.add(k * 100 + c);
      L.push([r, 0, r, CJ_W - 1, -1], [0, c, CJ_H - 1, c, -1]);
    }
    G.flash = 0.8;
    G.shake = 0.6;
    jxFx('survolte');
    saute(hit, L);
  };
  const vide = () => {
    for (const [r, c] of G.clr) {
      const q = G.g[r][c];
      if (!q) continue;
      // l'autre moitié du câble reste, seule
      const d = { l: [0, -1], r: [0, 1], u: [-1, 0], d: [1, 0] }[q.k];
      if (d) {
        const m = at(r + d[0], c + d[1]);
        if (m && !m.t) m.k = '';
      }
      if (q.t)
        G.vols.push({
          c: q.c,
          x: c + 0.5,
          y: r + 0.5,
          vx: (Math.random() - 0.5) * 7,
          vy: -7 - Math.random() * 5,
          a: 0,
          va: (Math.random() - 0.5) * 16,
          t: 0
        });
      G.g[r][c] = null;
    }
    G.clr = null;
    hud();
    tombe();
  };
  /** Calcule d'un coup où tout va se poser ; l'image fait le trajet ensuite. */
  const tombe = () => {
    let bouge = false,
      enc = true;
    while (enc) {
      enc = false;
      for (let r = CJ_H - 2; r >= 0; r--)
        for (let c = 0; c < CJ_W; c++) {
          const q = G.g[r][c];
          if (!q || q.t) continue;
          if (q.k === 'r') {
            const m = G.g[r][c + 1];
            if (!G.g[r + 1][c] && !G.g[r + 1][c + 1]) {
              G.g[r + 1][c] = q;
              G.g[r + 1][c + 1] = m;
              G.g[r][c] = G.g[r][c + 1] = null;
              q.dy--;
              if (m) m.dy--;
              enc = bouge = true;
            }
          } else if (q.k !== 'l' && !G.g[r + 1][c]) {
            G.g[r + 1][c] = q;
            G.g[r][c] = null;
            q.dy--;
            enc = bouge = true;
          }
        }
    }
    G.g.forEach(L => L.forEach(q => q && q.dy < 0 && (q.v = 0)));
    if (!bouge) return cherche();
    G.st = 'chute';
  };
  const apres = () => {
    G.prev = G.jus >= 100;
    if (!reste().some(Boolean)) return gagne();
    G.st = 'attente';
    G.t = 0;
    G.att = 0.05;
  };

  // ============================================================ niveaux
  const niveau = () => {
    G.lv++;
    G.g = Array.from({ length: CJ_H }, () => Array(CJ_W).fill(null));
    const n = Math.min(64, 3 + G.lv * 3),
      top = Math.max(5, CJ_H - 5 - Math.ceil(G.lv / 2));
    let k = 0,
      garde = 0;
    while (k < n && garde++ < 5000) {
      const r = ri(top, CJ_H - 1),
        c = ri(0, CJ_W - 1),
        col = k % 3;
      if (G.g[r][c]) continue;
      // jamais trois défauts de la même couleur côte à côte au départ
      const trop = [
        [0, 1],
        [1, 0]
      ].some(([dr, dc]) => {
        let m = 1;
        for (const d of [1, -1])
          for (let i = 1; (at(r + dr * d * i, c + dc * d * i) || {}).c === col; i++) m++;
        return m > 2;
      });
      if (trop) continue;
      // ils apparaissent l'un après l'autre
      G.g[r][c] = { c: col, t: 1, k: '', dy: 0, sq: 0, ap: -0.15 - (k / n) * 0.55 };
      k++;
    }
    fond();
    hud();
    G.next = G.next || mk();
    suivante();
    G.st = 'attente';
    G.t = 0;
    G.att = 1;
    G.pops.push({ x: CJ_W / 2, y: 4, t: 0, s: 'Niveau ' + G.lv, g: 1.7, c: '#ffe14a', d: 1.3 });
  };
  const garde = () => {
    if (G.sc > (sv.best || 0)) sv.best = G.sc;
    if (G.sc > (sv.by[mode] || 0)) sv.by[mode] = G.sc;
    sv.lv = Math.max(sv.lv || 0, G.lv);
    save();
  };
  const gagne = () => {
    const b = 200 * G.lv;
    G.sc += b;
    garde();
    bump(true, 5 + Math.min(20, G.lv * 2));
    jxFx('record');
    G.st = 'gagne';
    G.t = 0;
    G.flash = 0.35;
    G.pops.push(
      { x: CJ_W / 2, y: 5, t: 0, s: 'Armoire saine !', g: 1.45, c: '#8dffae', d: 1.8 },
      { x: CJ_W / 2, y: 6.4, t: -0.15, s: '+' + dNum(b), g: 1.3, d: 1.8 }
    );
    // les câbles restants s'envolent en étincelles
    G.g.forEach((L, r) =>
      L.forEach(
        (q, c) =>
          q &&
          setTimeout(
            () => cv.isConnected && G.g[r][c] === q && (eclats(c, r, CJ_C[q.c].e, 6), (G.g[r][c] = null)),
            150 + (CJ_H - r) * 45 + Math.random() * 60
          )
      )
    );
    banniere(jeuSavoir(), 4200);
  };

  // ============================================================ écrans
  const ov = h => {
    E('jov').hidden = !h;
    E('jov').innerHTML = h || '';
    if (h) E('jbn').hidden = true;
  };
  const full = () => {
    G.st = 'pause';
    garde();
    jxFx('mort');
    G.shake = 0.7;
    if (!G.joker) return over();
    ov(
      `<div class="rn-card"><h3>Armoire pleine</h3><p>Une bonne réponse, et je vide les six rangées du haut. Une seule fois par partie.</p><button class="btn y" id="jok">Tenter la question</button><button class="btn" id="jno">Arrêter ici</button></div>`
    );
    E('jno').onclick = over;
    E('jok').onclick = () => {
      G.joker = false;
      const it = pick(runPool('tout'));
      ov(`<div class="rn-card"><h3>Question de secours</h3><div id="jex"></div><div id="jfb"></div></div>`);
      R[it.k](it, E('jex'), ok => {
        rec(it, ok);
        jxFx(ok ? 'juste' : 'faux');
        E('jfb').innerHTML =
          `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div>${ok ? '<button class="btn y" id="jok">Reprendre</button>' : ''}`;
        if (!ok) {
          E('jov').querySelector('h3').outerHTML = jxPerdu(
            G.sc,
            rec0,
            ' points',
            'Mauvaise réponse : l’armoire reste pleine.',
            '<button class="btn y" id="jok">Voir mon score</button>'
          );
          E('jok').onclick = over;
          return E('jov').scrollTo({ top: 0, behavior: 'smooth' });
        }
        E('jok').onclick = () => {
          ov('');
          for (let r = 0; r < 6; r++)
            for (let c = 0; c < CJ_W; c++) {
              const q = G.g[r][c];
              if (!q || q.t) continue;
              eclats(c, r, CJ_C[q.c].e, 5);
              G.g[r][c] = null;
            }
          for (let c = 0; c < CJ_W; c++) if (G.g[6][c] && G.g[6][c].k === 'u') G.g[6][c].k = '';
          G.flash = 0.6;
          jxFx('survolte');
          tombe();
        };
        E('jok').scrollIntoView({ block: 'nearest' });
      });
    };
  };
  const over = () => {
    garde();
    jxMus(null);
    const best = G.sc > rec0;
    ov(
      `<div class="rn-card jx-end"><small>${CJ_M[mode].n} · niveau ${G.lv}</small><h3>${dNum(G.sc)} points</h3><p>${best ? 'Ton nouveau record !' : `Record : ${dNum(sv.best)}`}</p>${jeuSavoir()}<button class="btn y" id="jok">Rejouer</button><button class="btn" id="jno">Retour</button></div>`
    );
    if (best) fxConfetti(E('jov').querySelector('h3'), 50);
    E('jok').onclick = () => go(() => cjGame(mode, back));
    E('jno').onclick = () => go(back);
  };
  const pause = () => {
    if (!E('jov').hidden) return;
    const was = G.st;
    G.st = 'pause';
    jxMuffle(true);
    ov(
      `<div class="rn-card"><h3>Pause</h3><p>${dNum(G.sc)} points, niveau ${G.lv}.</p><button class="btn y rn-go" id="jok">Reprendre</button>${cjGeHtml()}<div class="sv-2"><button class="btn" id="jno">Quitter</button>${jxBtn('jso')}</div></div>`
    );
    E('jok').onclick = () => (ov(''), jxMuffle(false), (G.st = was));
    E('jno').onclick = () => (garde(), go(back));
    cjGeBind();
    jxBtnBind(E('jso'), () => 'cables');
  };
  E('jp').onclick = pause;

  // ============================================================ effets
  const eclats = (c, r, col, n) => {
    if (calme) n = Math.ceil(n / 3);
    for (let i = 0; i < n && G.parts.length < 260; i++) {
      const a = Math.random() * 6.28,
        v = 2 + Math.random() * 8;
      G.parts.push({
        x: c + 0.5,
        y: r + 0.5,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 2.5,
        t: 0,
        d: 0.35 + Math.random() * 0.45,
        c: Math.random() < 0.3 ? '#ffffff' : col,
        r: 0.05 + Math.random() * 0.075
      });
    }
  };
  const poussiere = (c, r, n) => {
    for (let i = 0; i < n; i++)
      G.parts.push({
        x: c + Math.random(),
        y: r + 0.95,
        vx: (Math.random() - 0.5) * 5,
        vy: -Math.random() * 2,
        t: 0,
        d: 0.26,
        c: '#dfe8ff',
        r: 0.045,
        g: 2
      });
  };
  const zigzag = (x0, y0, x1, y1, amp, n) => {
    const P = [[x0, y0]],
      dx = x1 - x0,
      dy = y1 - y0,
      l = Math.hypot(dx, dy) || 1;
    for (let i = 1; i < n; i++) {
      const u = i / n,
        k = (Math.random() - 0.5) * 2 * amp;
      P.push([x0 + dx * u - (dy / l) * k, y0 + dy * u + (dx / l) * k]);
    }
    P.push([x1, y1]);
    return P;
  };

  // ============================================================ une image : avancer
  const avance = dt => {
    G.flash = Math.max(0, G.flash - dt * 1.9);
    G.shake = Math.max(0, G.shake - dt * 1.5);
    if (G.vu !== G.sc) {
      G.vu = Math.min(G.sc, G.vu + Math.max(1, Math.ceil((G.sc - G.vu) * Math.min(1, dt * 9))));
      E('js').textContent = dNum(G.vu);
    }
    const viv = (L, f) => {
      for (let i = L.length - 1; i >= 0; i--) if (!f(L[i])) L.splice(i, 1);
    };
    viv(G.parts, q => {
      q.t += dt;
      q.vy += (q.g || 20) * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      return q.t < q.d;
    });
    viv(G.arcs, q => (q.t += dt) < q.d);
    viv(G.pops, q => (q.t += dt) < (q.d || 0.95));
    viv(G.vols, q => {
      q.t += dt;
      q.vy += 26 * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.a += q.va * dt;
      return q.y < CJ_H + 2;
    });
    let bas = true;
    for (let r = 0; r < CJ_H; r++)
      for (let c = 0; c < CJ_W; c++) {
        const q = G.g[r][c];
        if (!q) continue;
        if (q.ap < 1) q.ap = Math.min(1, q.ap + dt * 3.4);
        if (q.sq) q.sq = Math.max(0, q.sq - dt * 6);
        if (q.dy < 0) {
          q.v += 62 * dt;
          q.dy = Math.min(0, q.dy + q.v * dt);
          if (q.dy === 0) {
            q.sq = 1;
            if (q.k !== 'l') poussiere(c, r, 2);
          } else bas = false;
        }
        if (q.x != null) q.x += dt;
      }
    if (G.st === 'pause') return;
    G.t += dt * 1000;
    if (G.st === 'tombe') {
      const p = G.p,
        peut = fits({ ...p, r: p.r + 1 });
      if (peut) {
        p.sol = 0;
        if (G.t >= G.dur) {
          p.r++;
          p.y0 = p.vy;
          G.t = Math.min(G.t - G.dur, 16);
          G.dur = pas();
        }
      } else if ((p.sol += dt * 1000) > 420) return pose(false);
      // l'image rejoint la case pendant la durée du pas : la descente est continue
      const u = Math.min(1, G.t / Math.min(G.dur, 600));
      p.vy = p.y0 + (p.r - p.y0) * u;
      const k = 1 - Math.exp(-dt * 30);
      p.vx += (p.c - p.vx) * k;
      p.ang += (0 - p.ang) * (1 - Math.exp(-dt * 26));
    } else if (G.st === 'saute') {
      if (G.t > 270) vide();
    } else if (G.st === 'chute') {
      if (bas) {
        jxFx('pose');
        cherche();
      }
    } else if (G.st === 'attente') {
      if (G.t > G.att * 1000) spawn();
    } else if (G.st === 'gagne') {
      if (G.t > 2300) niveau();
    }
    // l'armoire est presque pleine
    let haut = CJ_H;
    for (let r = 0; r < CJ_H && haut === CJ_H; r++) if (G.g[r].some(q => q && !q.t)) haut = r;
    G.danger += ((haut < 4 ? 1 : 0) - G.danger) * Math.min(1, dt * 4);
  };

  // ============================================================ une image : dessiner
  const dessine = () => {
    const m = MG * s,
      T = performance.now(),
      f8 = Math.floor(T / 95);
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, cv.width, cv.height);
    const sh = calme ? 0 : G.shake * s * 0.35;
    x.translate(m + (Math.random() - 0.5) * sh, m + (Math.random() - 0.5) * sh);
    if (G.danger > 0.02) {
      const g = x.createLinearGradient(0, 0, 0, s * 6);
      g.addColorStop(0, `rgba(255,60,45,${G.danger * (0.34 + 0.16 * Math.sin(T / 130))})`);
      g.addColorStop(1, 'rgba(255,60,45,0)');
      x.fillStyle = g;
      x.fillRect(-m * 0.3, -m * 0.3, CJ_W * s + m * 0.6, s * 6);
    }
    for (let r = 0; r < CJ_H; r++)
      for (let c = 0; c < CJ_W; c++) {
        const q = G.g[r][c];
        if (!q) continue;
        const im = q.f ? SP.f[f8 % 4] : q.t ? SP.d[q.c][(f8 + r * 3 + c * 5) % 8] : SP.b[q.c][q.k || ''],
          px = c * s,
          py = (r + q.dy) * s;
        let e = 1;
        if (q.ap != null && q.ap < 1) {
          const u = Math.max(0, q.ap);
          e = u <= 0 ? 0 : 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); // petit rebond
        }
        if (q.x != null) {
          // éclat blanc puis disparition
          const u = Math.min(1, q.x / 0.27);
          if (u < 0.34) {
            x.drawImage(im, px, py, s, s);
            x.globalAlpha = u / 0.34;
            x.drawImage(SP.w, px - s * 0.1, py - s * 0.1, s * 1.2, s * 1.2);
            x.globalAlpha = 1;
          } else {
            const k = 1 - (u - 0.34) / 0.66,
              w = s * (0.35 + k * 0.95);
            x.globalAlpha = k;
            x.drawImage(SP.w, px + (s - w) / 2, py + (s - w) / 2, w, w);
            x.globalAlpha = 1;
          }
        } else if (e !== 1 || q.sq) {
          const k = q.sq ? Math.sin(q.sq * Math.PI) * 0.13 : 0,
            w = s * e * (1 + k),
            h = s * e * (1 - k);
          x.drawImage(im, px + (s - w) / 2, py + s - h - (s - s * e) / 2, w, h);
        } else x.drawImage(im, px, py);
      }
    if (G.p) {
      const p = G.p,
        d = p.o % 2;
      x.save();
      x.translate((p.vx + (d ? 0.5 : 1)) * s, (p.vy + (d ? 0 : 0.5)) * s);
      // ombre portée douce : la pièce flotte au-dessus de l'armoire
      x.globalAlpha = 0.28;
      x.fillStyle = '#000000';
      x.beginPath();
      if (d) x.roundRect(-s * 0.42, -s * 0.86, s * 0.94, s * 1.94, s * 0.4);
      else x.roundRect(-s * 0.9, -s * 0.36, s * 1.94, s * 0.94, s * 0.4);
      x.fill();
      x.globalAlpha = 1;
      x.rotate(p.ang);
      const L = cells({ ...p, r: 0, c: 0 });
      L.forEach(([r, c, col, k]) => {
        const im = p.f ? SP.f[f8 % 4] : SP.b[col][k];
        x.drawImage(im, d ? -s * 0.5 : (c - 1) * s, d ? r * s : -s * 0.5);
      });
      x.restore();
    }
    x.globalCompositeOperation = 'lighter';
    for (const q of G.arcs) {
      const u = q.t / q.d;
      if (q.k === 'tr') {
        const g = x.createLinearGradient(0, q.y0 * s, 0, q.y1 * s);
        g.addColorStop(0, q.c + '00');
        g.addColorStop(1, q.c + 'b0');
        x.globalAlpha = 1 - u;
        x.fillStyle = g;
        x.fillRect((q.x - 0.36) * s, q.y0 * s, 0.72 * s, Math.max(1, (q.y1 - q.y0) * s));
        continue;
      }
      const [ax, ay, bx, by] = q.v
        ? [q.x0 + 0.6, q.y0 - 0.6, q.x1 - 0.6, q.y1 + 0.6]
        : [q.x0, q.y0, q.x1, q.y1];
      x.globalAlpha = 1 - u * u;
      for (const [w, c2, a] of [
        [0.34, q.c + '66', 0.16],
        [0.12, q.c, 0.2],
        [0.05, '#ffffff', 0.13]
      ]) {
        x.strokeStyle = c2;
        x.lineWidth = w * s;
        x.lineJoin = 'round';
        x.beginPath();
        zigzag(ax, ay, bx, by, a, 9).forEach(([a1, b1]) => x.lineTo(a1 * s, b1 * s));
        x.stroke();
      }
    }
    x.globalAlpha = 1;
    for (const q of G.parts) {
      const k = 1 - q.t / q.d;
      x.globalAlpha = k;
      x.fillStyle = q.c;
      const w = q.r * s * (0.6 + k);
      x.beginPath();
      x.arc(q.x * s, q.y * s, w, 0, 6.3);
      x.fill();
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    for (const q of G.vols) {
      x.save();
      x.translate(q.x * s, q.y * s);
      x.rotate(q.a);
      const w = s * (1 + q.t * 0.7);
      x.drawImage(SP.d[q.c][6], -w / 2, -w / 2, w, w);
      x.restore();
    }
    if (G.flash > 0.01) {
      x.fillStyle = `rgba(255,250,220,${G.flash * 0.6})`;
      x.fillRect(-m * 0.35, -m * 0.35, CJ_W * s + m * 0.7, CJ_H * s + m * 0.7);
    }
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    for (const q of G.pops) {
      if (q.t < 0) continue;
      const d = q.d || 0.95,
        u = q.t / d,
        e = u < 0.16 ? 0.4 + (u / 0.16) * 0.75 : u < 0.28 ? 1.15 - ((u - 0.16) / 0.12) * 0.15 : 1;
      let fs = s * 0.74 * q.g * e;
      x.font = `800 ${Math.round(fs)}px Nunito, system-ui, sans-serif`;
      const w = x.measureText(q.s).width;
      if (w > CJ_W * s * 0.94) {
        fs *= (CJ_W * s * 0.94) / w;
        x.font = `800 ${Math.round(fs)}px Nunito, system-ui, sans-serif`;
      }
      const px = Math.max(w / 2 + s * 0.1, Math.min(CJ_W * s - w / 2 - s * 0.1, q.x * s));
      x.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1;
      x.strokeStyle = '#0a1230';
      x.lineWidth = fs * 0.24;
      x.strokeText(q.s, w > CJ_W * s * 0.9 ? (CJ_W * s) / 2 : px, (q.y - u * 1.1) * s);
      x.fillStyle = q.c || '#ffffff';
      x.fillText(q.s, w > CJ_W * s * 0.9 ? (CJ_W * s) / 2 : px, (q.y - u * 1.1) * s);
      x.globalAlpha = 1;
    }
  };

  // ============================================================ commandes
  let GE = null, // geste : { x0, y0, c0, k : colonnes parcourues, id de la pièce, bas : la descente est permise, H : historique }
    nId = 0,
    nT = 0; // la pièce en cours, et depuis quand elle est là
  const suisDoigt = () => {
    if (!GE || G.st !== 'tombe') return;
    // un pas ne se fait qu'une fois la case presque traversée, et ne se défait pas au moindre tremblement
    const d = (GE.x - GE.x0) / cs,
      dep = cjGe().dep;
    while (d >= GE.k + dep) GE.k++;
    while (d <= GE.k - dep) GE.k--;
    const but = Math.max(0, Math.min(CJ_W - 1, GE.c0 + GE.k));
    let n = 0;
    while (G.p.c !== but && n++ < 8) if (!shift(Math.sign(but - G.p.c))) break;
  };
  const zone = E('jb');
  zone.addEventListener('pointerdown', e => {
    jxWake();
    if (!E('jov').hidden) return;
    e.preventDefault();
    GE = {
      x: e.clientX,
      y: e.clientY,
      x0: e.clientX,
      y0: e.clientY,
      xd: e.clientX,
      yd: e.clientY,
      c0: G.p ? G.p.c : 3,
      k: 0,
      id: G.p ? G.p.id : 0,
      t: performance.now(),
      bas: true,
      mv: false,
      H: [[performance.now(), e.clientY]]
    };
    try {
      zone.setPointerCapture(e.pointerId);
    } catch (e2) {}
  });
  zone.addEventListener('pointermove', e => {
    if (!GE) return;
    GE.x = e.clientX;
    GE.y = e.clientY;
    GE.H.push([performance.now(), e.clientY]);
    if (GE.H.length > 12) GE.H.shift();
    const dx = Math.abs(GE.x - GE.xd),
      dy = GE.y - GE.yd;
    const g = cjGe();
    if (dx > g.tap || Math.abs(dy) > g.tap) GE.mv = true;
    if (G.p && GE.id !== G.p.id) {
      // nouvelle pièce sous le même doigt : elle repart de sa propre colonne
      if (GE.id) {
        GE.c0 = G.p.c;
        GE.x0 = GE.x;
        GE.k = 0;
        GE.bas = false; // ce geste visait la pièce d'avant : il ne lâche pas la nouvelle
      }
      GE.id = G.p.id;
    }
    // un doigt qui descend franchement ne déplace pas de côté
    if (!(GE.sens === 'v')) suisDoigt();
    if (!GE.sens && dy > cs * 0.75 && dy > dx * 1.5) GE.sens = 'v';
    if (!GE.sens && dx > cs * 0.6) GE.sens = 'h';
    if (GE.sens === 'v' && dx > cs * 1.1 && dx > Math.abs(GE.y - GE.y0)) {
      GE.sens = 'h';
      GE.x0 = GE.x;
      GE.k = 0;
      GE.c0 = G.p ? G.p.c : 3;
    }
    if (GE.bas && GE.sens !== 'h' && performance.now() - GE.t > g.bas[0])
      while (GE.y - GE.y0 > cs * g.bas[1]) {
        GE.y0 += cs * g.bas[1];
        if (!descend()) break;
      }
  });
  /** Faire tomber, sauf si la pièce vient d'arriver : on visait celle d'avant. */
  const lache = () => {
    if (G.p && performance.now() - nT < cjGe().neuf) return;
    chute();
  };
  const leve = () => {
    const g = GE;
    GE = null;
    if (!g) return;
    const n = performance.now();
    if (!g.mv && n - g.t < 320) return turn();
    // vitesse du doigt sur les derniers instants : un coup sec vers le bas fait tomber
    const h = g.H.find(q => n - q[0] < 110) || g.H[0],
      v = (g.y - h[1]) / Math.max(12, n - h[0]),
      o = cjGe(),
      dy = g.y - g.yd;
    if (g.bas && g.sens !== 'h' && v > o.v && dy > cs * o.d && dy > Math.abs(g.x - g.xd) * o.r) lache();
  };
  zone.addEventListener('pointerup', leve);
  zone.addEventListener('pointercancel', () => (GE = null));
  root.addEventListener('contextmenu', e => e.preventDefault());
  const act = { l: () => shift(-1), r: () => shift(1), t: turn, d: lache };
  root.querySelectorAll('[data-k]').forEach(b => {
    let tm = 0;
    const fin = () => (clearTimeout(tm), b.classList.remove('on'));
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      jxWake();
      b.classList.add('on');
      const k = b.dataset.k;
      act[k]();
      if (k === 'l' || k === 'r') {
        const [att, cad] = cjGe().rep,
          rep = () => (act[k](), (tm = setTimeout(rep, cad)));
        clearTimeout(tm);
        tm = setTimeout(rep, att);
      }
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, fin));
  });
  const foudre = () => {
    if (G.jus < 100 || G.st !== 'tombe' || G.p.f) return;
    G.p.f = true;
    G.jus = 0;
    G.prev = false;
    G.flash = 0.35;
    jxFx('survolte');
    fxBuzz(30);
    hud();
  };
  E('jz').addEventListener('pointerdown', e => (e.preventDefault(), jxWake(), foudre()));
  jeuKeys(root, k => {
    if (!E('jov').hidden) return false;
    if (k === 'ArrowLeft') shift(-1);
    else if (k === 'ArrowRight') shift(1);
    else if (k === 'ArrowUp') turn();
    else if (k === 'ArrowDown') descend();
    else if (k === ' ') chute();
    else if (k === 'f' || k === 'F') foudre();
    else if (k === 'p' || k === 'P' || k === 'Escape') pause();
    else return false;
  });
  const vis = () => document.hidden && pause();
  document.addEventListener('visibilitychange', vis);

  // ============================================================ boucle
  const ro = new ResizeObserver(() => cv.isConnected && size());
  size();
  ro.observe(E('jb'));
  let last = 0;
  const arrivee = now => {
    if (G.p && G.p.id !== nId) ((nId = G.p.id), (nT = now));
  };
  const loop = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      clearTimeout(G.bt);
      jxMus(null);
      if (CJ === G) CJ = null;
      return;
    }
    requestAnimationFrame(loop);
    const dt = Math.min(0.04, (now - (last || now)) / 1000);
    last = now;
    arrivee(now);
    if (document.hidden || G.gel) return;
    avance(dt);
    dessine();
  };
  Object.assign(G, { avance, dessine, shift, turn, chute, descend, foudre, fits, cells, hud, fin: over });
  jxMus('cables');
  niveau();
  requestAnimationFrame(loop);
}
