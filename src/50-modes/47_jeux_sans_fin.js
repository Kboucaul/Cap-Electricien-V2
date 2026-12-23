/**
 * Jeux sans fin de l'espace Détente
 *
 * Coupe-Jus : des bouts de câble tombent, on aligne 4 couleurs pour éliminer les défauts (niveaux sans fin).
 * Tout s'allume : tourner les fils jusqu'à relier toutes les lampes à la source (grilles générées sans fin).
 * Grosse section : fusionner deux fils de même section pour obtenir la section normalisée suivante.
 */

// ---------- un petit savoir entre deux niveaux ----------
function jeuSavoir() {
  const L = MODS.filter(m => !['general', 'maths'].includes(m.id)).flatMap(m =>
    (m.gloss || []).map(g => [m.t, ...g])
  );
  const [m, a, b] = pick(L);
  return `<div class="jx-s"><small>${esc(m)}</small><b>${esc(a)}</b><span>${esc(b)}</span></div>`;
}
/** Glisser / toucher sur un élément : f('l'|'r'|'u'|'d'|'tap'). */
function jeuSwipe(el, f) {
  let p = null;
  el.addEventListener('pointerdown', e => (p = [e.clientX, e.clientY]));
  el.addEventListener('pointerup', e => {
    if (!p) return;
    const dx = e.clientX - p[0],
      dy = e.clientY - p[1];
    p = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return f('tap', e);
    f(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : dy > 0 ? 'd' : 'u', e);
  });
  el.addEventListener('pointercancel', () => (p = null));
}
/** Écoute le clavier tant que l'élément est à l'écran. */
function jeuKeys(el, f) {
  const h = e => {
    if (!el.isConnected) return removeEventListener('keydown', h);
    if (f(e.key) !== false) e.preventDefault();
  };
  addEventListener('keydown', h);
}

// =====================================================================
// Coupe-Jus
// =====================================================================
const CJ_W = 8,
  CJ_H = 16;
const CJ_C = [
  { n: 'L', a: '#a3582f', b: '#6d3417', h: '#d98f63' }, // phase, brun
  { n: 'N', a: '#3f9fe8', b: '#1d69ab', h: '#a5d6ff' }, // neutre, bleu
  { n: '⏚', a: '#49b53c', b: '#2a7a22', h: '#ffe23d' } // terre, vert-jaune
];
const CJ_M = {
  calme: { n: 'Tranquille', v: 900, d: 'les câbles tombent doucement' },
  normal: { n: 'Normal', v: 620, d: 'le bon rythme' },
  dur: { n: 'Rapide', v: 360, d: 'pour les mains d’expert' }
};
const cjS = () => S.cj || (S.cj = { best: 0, by: {}, lv: 0, mode: 'normal' });

function cjHome(back = home) {
  const s = cjS();
  app.innerHTML = `<div class="wrap jx" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="jx-hero cj"><canvas id="cjd" width="640" height="190" aria-hidden="true"></canvas><h2>Coupe-Jus</h2><p>Des câbles tombent dans l’armoire. Aligne <b>4 fois la même couleur</b>, à plat ou debout, pour couper le jus et éliminer les défauts. Les niveaux ne s’arrêtent jamais.</p>${s.best ? `<b>Record : ${dNum(s.best)} points, niveau ${s.lv}</b>` : ''}</header>
 <div class="rn-modes" role="radiogroup" aria-label="Vitesse">${Object.entries(CJ_M)
   .map(
     ([k, m], i) =>
       `<button role="radio" data-md="${k}" style="--mc:${['#2e9e5b', '#f0a800', '#e0382f'][i]}"><b>${m.n}</b><small>${s.by[k] ? `record ${dNum(s.by[k])}` : m.d}</small></button>`
   )
   .join('')}</div>
 <button class="btn y rn-go" id="go">${ic('play')} Jouer</button>
 <details class="fold"><summary>${ic('info')} Comment on joue</summary><ul class="rn-help"><li><b>Glisse</b> à gauche ou à droite pour déplacer le câble.</li><li><b>Touche</b> l’écran pour le tourner.</li><li><b>Glisse vers le bas</b> pour le faire tomber d’un coup.</li><li>Clavier : flèches, espace pour tomber, P pour la pause.</li><li>Quand une ligne disparaît, ce qui était dessus tombe : les réactions en chaîne rapportent beaucoup.</li><li>Armoire pleine ? Une fois par partie, une bonne réponse fait de la place.</li></ul></details></div>`;
  $('#bk').onclick = () => go(back);
  const show = () => $$('[data-md]').forEach(b => b.setAttribute('aria-checked', b.dataset.md === s.mode));
  $$('[data-md]').forEach(b => (b.onclick = () => ((s.mode = b.dataset.md), save(), show())));
  show();
  // décor : les pièces du jeu
  const x = $('#cjd').getContext('2d');
  [
    [0, 40, 100, 0, 1],
    [2, 200, 50, 1, 2],
    [1, 360, 110, 2, 0],
    [0, 500, 46, 1, 0]
  ].forEach(([, px, py, a, b]) => {
    cjCell(x, px, py, 62, { c: a, k: 'r' }, 0);
    cjCell(x, px + 62, py, 62, { c: b, k: 'l' }, 0);
  });
  cjCell(x, 130, 6, 62, { c: 1, t: 1 }, 1);
  cjCell(x, 300, 116, 62, { c: 2, t: 1 }, 2);
  cjCell(x, 560, 122, 62, { c: 0, t: 1 }, 3);
  $('#go').onclick = () => go(() => cjGame(s.mode, () => cjHome(back)));
}

/** Dessine une case : morceau de câble (k = côté relié : l r u d) ou défaut (t). */
function cjCell(x, px, py, s, o, t) {
  const C = CJ_C[o.c],
    cx = px + s / 2,
    cy = py + s / 2,
    r = s * 0.36;
  x.save();
  x.lineCap = 'round';
  if (o.t) {
    // défaut : petite boule d'arc en colère, de la couleur du conducteur touché
    const w = Math.sin(t * 6 + px * 0.1) * s * 0.03;
    x.strokeStyle = C.h;
    x.lineWidth = Math.max(1.5, s * 0.055);
    x.beginPath();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + Math.floor(t * 9 + i * 2.3 + px) * 1.7,
        r1 = s * 0.3,
        r2 = s * (0.42 + ((i * 37 + Math.floor(t * 9)) % 5) * 0.014);
      x.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      x.lineTo(cx + Math.cos(a + 0.2) * (r1 + r2) * 0.5, cy + Math.sin(a + 0.2) * (r1 + r2) * 0.5);
      x.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    }
    x.stroke();
    x.fillStyle = C.b;
    x.beginPath();
    x.arc(cx, cy + w, s * 0.33, 0, 7);
    x.fill();
    x.fillStyle = C.a;
    x.beginPath();
    x.arc(cx - s * 0.02, cy + w - s * 0.03, s * 0.28, 0, 7);
    x.fill();
    x.fillStyle = '#fff';
    [-1, 1].forEach(d => {
      x.beginPath();
      x.ellipse(cx + d * s * 0.115, cy + w - s * 0.02, s * 0.085, s * 0.095, 0, 0, 7);
      x.fill();
    });
    x.fillStyle = '#14204a';
    [-1, 1].forEach(d => {
      x.beginPath();
      x.arc(cx + d * s * 0.1, cy + w, s * 0.045, 0, 7);
      x.fill();
    });
    x.strokeStyle = '#14204a';
    x.lineWidth = s * 0.06;
    x.beginPath();
    x.moveTo(cx - s * 0.22, cy + w - s * 0.16);
    x.lineTo(cx - s * 0.06, cy + w - s * 0.09);
    x.moveTo(cx + s * 0.22, cy + w - s * 0.16);
    x.lineTo(cx + s * 0.06, cy + w - s * 0.09);
    x.stroke();
    x.restore();
    return;
  }
  // câble : on dessine à l'horizontale, relié à droite, puis on tourne
  const rot = { r: 0, d: Math.PI / 2, l: Math.PI, u: -Math.PI / 2 }[o.k] || 0,
    seul = !o.k;
  x.translate(cx, cy);
  x.rotate(rot);
  const L = -s * 0.36,
    Rr = seul ? s * 0.36 : s * 0.5 + 0.6;
  // brins de cuivre au bout
  x.fillStyle = '#e8a35c';
  x.fillRect(L - s * 0.1, -r * 0.5, s * 0.14, r);
  if (seul) x.fillRect(Rr - s * 0.04, -r * 0.5, s * 0.14, r);
  x.fillStyle = C.b;
  x.beginPath();
  x.roundRect(L, -r, Rr - L, r * 2, seul ? s * 0.14 : [s * 0.14, 0, 0, s * 0.14]);
  x.fill();
  x.fillStyle = C.a;
  x.beginPath();
  x.roundRect(
    L + s * 0.03,
    -r + s * 0.03,
    Rr - L - (seul ? s * 0.06 : s * 0.03),
    r * 1.62,
    seul ? s * 0.12 : [s * 0.12, 0, 0, s * 0.12]
  );
  x.fill();
  // reflet ; bande jaune pour la terre
  x.fillStyle = C.h;
  x.globalAlpha = o.c === 2 ? 1 : 0.55;
  if (o.c === 2) x.fillRect(L + s * 0.03, -r * 0.22, Rr - L - s * 0.03, r * 0.5);
  else x.fillRect(L + s * 0.07, -r * 0.68, Rr - L - s * 0.1, r * 0.26);
  x.globalAlpha = 1;
  x.rotate(-rot);
  x.fillStyle = o.c === 2 ? '#14401a' : '#fff';
  x.font = `800 ${Math.round(s * 0.34)}px Nunito, system-ui, sans-serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  if (o.c < 2) x.fillText(C.n, 0, s * 0.02);
  else {
    // symbole de la terre, sur une pastille pour rester lisible
    x.beginPath();
    x.arc(0, 0, s * 0.21, 0, 7);
    x.fill();
    x.strokeStyle = '#ffe23d';
    x.lineWidth = Math.max(1.3, s * 0.05);
    x.beginPath();
    x.moveTo(0, -s * 0.15);
    x.lineTo(0, 0);
    [0.13, 0.085, 0.04].forEach((w, i) => {
      x.moveTo(-s * w, s * 0.06 * i);
      x.lineTo(s * w, s * 0.06 * i);
    });
    x.stroke();
  }
  x.restore();
}

let CJ = null;
function cjGame(mode, back) {
  const sv = cjS();
  app.innerHTML = `<div class="jx-game" id="jg"><div class="jx-top"><button id="jp" aria-label="Pause">${ic('pause2')}</button><div><small>Niveau</small><b id="jl">1</b></div><div><small>Points</small><b id="js">0</b></div><div><small>Défauts</small><b id="jd">0</b></div><canvas id="jn" width="136" height="76" aria-label="Pièce suivante"></canvas></div>
 <div class="jx-b"><canvas id="jc"></canvas><div class="rn-pop" id="jo"></div></div>
 <div class="jx-k"><button data-k="l" aria-label="À gauche">${ic('back')}</button><button data-k="t" aria-label="Tourner"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.5 6.2M20 5v6h-6"/></svg></button><button data-k="d" aria-label="Faire tomber"><svg viewBox="0 0 24 24"><path d="M12 3v12M6 10l6 6 6-6M5 21h14"/></svg></button><button data-k="r" aria-label="À droite">${ic('back')}</button></div>
 <div class="rn-ov" id="jov" hidden></div></div>`;
  const E = id => document.getElementById(id),
    root = E('jg'),
    cv = E('jc'),
    x = cv.getContext('2d'),
    nx = E('jn').getContext('2d');
  let cs = 30,
    dpr = 1;
  const G = (CJ = {
    g: [],
    lv: 0,
    sc: 0,
    st: 'pause',
    p: null,
    next: null,
    acc: 0,
    t: 0,
    chain: 0,
    clr: [],
    joker: true,
    n: 0
  });
  const at = (r, c) => (r >= 0 && r < CJ_H && c >= 0 && c < CJ_W ? G.g[r][c] : undefined);
  const size = () => {
    const b = cv.parentElement,
      w = b.clientWidth - 16,
      h = b.clientHeight - 8;
    cs = Math.max(14, Math.floor(Math.min(w / CJ_W, h / CJ_H)));
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = cs * CJ_W * dpr;
    cv.height = cs * CJ_H * dpr;
    cv.style.width = cs * CJ_W + 'px';
    cv.style.height = cs * CJ_H + 'px';
  };
  const ro = new ResizeObserver(size);
  ro.observe(cv.parentElement);
  size();
  const pop = (t, c = '') => {
    const e = E('jo');
    e.className = 'rn-pop ' + c;
    e.textContent = t;
    void e.offsetWidth;
    e.classList.add('on');
  };
  const hud = () => {
    E('jl').textContent = G.lv;
    E('js').textContent = dNum(G.sc);
    E('jd').textContent = G.g.flat().filter(q => q && q.t).length;
  };
  const speed = () => Math.max(110, CJ_M[mode].v * Math.pow(0.955, G.lv - 1) * Math.pow(0.996, G.n));
  const mk = () => ({ a: ri(0, 2), b: ri(0, 2) });
  const cells = (p = G.p) =>
    p.o
      ? [
          [p.r, p.c, p.a, 'd'],
          [p.r + 1, p.c, p.b, 'u']
        ]
      : [
          [p.r, p.c, p.a, 'r'],
          [p.r, p.c + 1, p.b, 'l']
        ];
  const fits = p => cells(p).every(([r, c]) => c >= 0 && c < CJ_W && r < CJ_H && (r < 0 || !G.g[r][c]));
  const level = () => {
    G.lv++;
    G.g = Array.from({ length: CJ_H }, () => Array(CJ_W).fill(null));
    const n = Math.min(60, 3 + G.lv * 3),
      top = Math.max(5, CJ_H - 5 - Math.ceil(G.lv / 2));
    let k = 0,
      guard = 0;
    while (k < n && guard++ < 4000) {
      const r = ri(top, CJ_H - 1),
        c = ri(0, CJ_W - 1),
        col = k % 3;
      if (G.g[r][c]) continue;
      // jamais 3 défauts de même couleur côte à côte au départ
      const same = [
        [0, 1],
        [1, 0]
      ].some(([dr, dc]) => {
        let m = 1;
        for (const d of [1, -1])
          for (let i = 1; (at(r + dr * d * i, c + dc * d * i) || {}).c === col; i++) m++;
        return m > 2;
      });
      if (same) continue;
      G.g[r][c] = { c: col, t: 1 };
      k++;
    }
    hud();
    G.next = mk();
    spawn();
    pop('Niveau ' + G.lv, 'gold');
  };
  const spawn = () => {
    G.p = { ...G.next, r: 0, c: 3, o: 0 };
    G.next = mk();
    G.n++;
    G.acc = 0;
    G.chain = 0;
    nx.clearRect(0, 0, 136, 76);
    cjCell(nx, 8, 8, 60, { c: G.next.a, k: 'r' }, 0);
    cjCell(nx, 68, 8, 60, { c: G.next.b, k: 'l' }, 0);
    if (!fits(G.p)) {
      G.p = null;
      return full();
    }
    G.st = 'fall';
  };
  const lock = () => {
    const [A, B] = cells();
    for (const [r, c, col, k] of [A, B]) if (r >= 0) G.g[r][c] = { c: col, k };
    // un bout resté au-dessus de l'armoire est perdu : l'autre devient seul
    if (A[0] < 0 && G.g[B[0]]) G.g[B[0]][B[1]].k = null;
    G.p = null;
    fxSound('tick');
    match();
  };
  const match = () => {
    const hit = new Set();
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
          if (n >= 4) for (let i = 0; i < n; i++) hit.add((r + dr * i) * 100 + c + dc * i);
        }
      }
    if (!hit.size) return after();
    G.chain++;
    let v = 0;
    G.clr = [...hit].map(k => {
      const r = Math.floor(k / 100),
        c = k % 100;
      if (G.g[r][c].t) v++;
      return [r, c, G.g[r][c].c];
    });
    const pts = (hit.size * 5 + v * 40) * Math.pow(2, G.chain - 1);
    G.sc += pts;
    G.st = 'clear';
    G.acc = 0;
    if (G.chain > 1) pop('Réaction ×' + G.chain, 'blue');
    else if (v) pop('+' + pts, 'ok');
    fxSound(v ? 'ok' : 'pop');
    fxBuzz(v ? 25 : 10);
    hud();
  };
  const wipe = () => {
    for (const [r, c] of G.clr) {
      const q = G.g[r][c];
      if (!q) continue;
      const d = { l: [0, -1], r: [0, 1], u: [-1, 0], d: [1, 0] }[q.k];
      if (d) {
        const m = at(r + d[0], c + d[1]);
        if (m) m.k = null;
      }
      G.g[r][c] = null;
    }
    G.clr = [];
    G.st = 'grav';
    G.acc = 0;
    hud();
  };
  /** Fait descendre d'une case tout ce qui ne repose sur rien. */
  const grav = () => {
    let mv = false;
    for (let r = CJ_H - 2; r >= 0; r--)
      for (let c = 0; c < CJ_W; c++) {
        const q = G.g[r][c];
        if (!q || q.t) continue;
        if (q.k === 'r') {
          if (!G.g[r + 1][c] && !G.g[r + 1][c + 1]) {
            G.g[r + 1][c] = q;
            G.g[r + 1][c + 1] = G.g[r][c + 1];
            G.g[r][c] = G.g[r][c + 1] = null;
            mv = true;
          }
        } else if (q.k !== 'l' && !G.g[r + 1][c]) {
          G.g[r + 1][c] = q;
          G.g[r][c] = null;
          mv = true;
        }
      }
    return mv;
  };
  const after = () => {
    if (!G.g.flat().some(q => q && q.t)) return won();
    spawn();
  };
  const ov = h => {
    E('jov').hidden = !h;
    E('jov').innerHTML = h || '';
  };
  const keep = () => {
    if (G.sc > (sv.best || 0)) sv.best = G.sc;
    if (G.sc > (sv.by[mode] || 0)) sv.by[mode] = G.sc;
    sv.lv = Math.max(sv.lv || 0, G.lv);
    save();
  };
  const won = () => {
    G.st = 'pause';
    const b = 100 * G.lv;
    G.sc += b;
    hud();
    keep();
    bump(true, 5 + Math.min(20, G.lv * 2));
    fxSound('win');
    ov(
      `<div class="rn-card"><h3>Armoire saine !</h3><p>Niveau ${G.lv} terminé, +${b} points.</p>${jeuSavoir()}<button class="btn y" id="jok">Niveau ${G.lv + 1}</button></div>`
    );
    E('jok').onclick = () => (ov(''), level());
  };
  const full = () => {
    G.st = 'pause';
    keep();
    fxSound('ko');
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
        fxSound(ok ? 'ok' : 'ko');
        E('jfb').innerHTML =
          `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div><button class="btn y" id="jok">${ok ? 'Reprendre' : 'Voir mon score'}</button>`;
        E('jok').onclick = ok
          ? () => {
              ov('');
              for (let r = 0; r < 6; r++)
                for (let c = 0; c < CJ_W; c++) if (!(G.g[r][c] || {}).t) G.g[r][c] = null;
              for (let c = 0; c < CJ_W; c++) if (G.g[6][c] && G.g[6][c].k === 'u') G.g[6][c].k = null;
              G.st = 'grav';
              G.acc = 0;
            }
          : over;
        E('jok').scrollIntoView({ block: 'nearest' });
      });
    };
  };
  const over = () => {
    keep();
    const best = G.sc >= sv.best && G.sc > 0;
    ov(
      `<div class="rn-card jx-end"><small>${CJ_M[mode].n}</small><h3>${dNum(G.sc)} points</h3><p>${best ? 'Ton nouveau record !' : `Record : ${dNum(sv.best)}`} Niveau ${G.lv}.</p>${jeuSavoir()}<button class="btn y" id="jok">Rejouer</button><button class="btn" id="jno">Retour</button></div>`
    );
    E('jok').onclick = () => go(() => cjGame(mode, back));
    E('jno').onclick = () => go(back);
  };
  const pause = () => {
    if (G.st === 'pause') return;
    const was = G.st;
    G.st = 'pause';
    ov(
      `<div class="rn-card"><h3>Pause</h3><button class="btn y" id="jok">Reprendre</button><button class="btn" id="jno">Quitter</button></div>`
    );
    E('jok').onclick = () => (ov(''), (G.st = was));
    E('jno').onclick = () => (keep(), go(back));
  };
  E('jp').onclick = pause;

  // ----- commandes -----
  const shift = d => {
    if (G.st !== 'fall') return false;
    const p = { ...G.p, c: G.p.c + d };
    if (!fits(p)) return false;
    G.p = p;
    return true;
  };
  const turn = () => {
    if (G.st !== 'fall') return;
    // debout → couché : les couleurs s'échangent un tour sur deux
    const p = G.p.o ? { ...G.p, o: 0, r: G.p.r + 1, a: G.p.b, b: G.p.a } : { ...G.p, o: 1, r: G.p.r - 1 };
    for (const [dc, dr] of [
      [0, 0],
      [-1, 0],
      [1, 0],
      [0, -1]
    ]) {
      const q = { ...p, c: p.c + dc, r: p.r + dr };
      if (fits(q)) {
        G.p = q;
        fxSound('tick');
        return;
      }
    }
  };
  const down = () => {
    if (G.st !== 'fall') return;
    const p = { ...G.p, r: G.p.r + 1 };
    G.acc = 0;
    if (fits(p)) G.p = p;
    else lock();
  };
  const fall = () => {
    if (G.st !== 'fall') return;
    let p = G.p;
    while (fits({ ...p, r: p.r + 1 })) p = { ...p, r: p.r + 1 };
    G.p = p;
    lock();
  };
  const act = { l: () => shift(-1), r: () => shift(1), t: turn, d: fall };
  $$('[data-k]').forEach(b => {
    // appui long sur gauche / droite : répétition
    let tm = 0;
    const end = () => clearInterval(tm);
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      act[b.dataset.k]();
      if ('lr'.includes(b.dataset.k)) {
        clearInterval(tm);
        let k = 0;
        tm = setInterval(() => ++k > 2 && act[b.dataset.k](), 75);
      }
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, end));
  });
  const zone = cv.parentElement;
  let q0 = null;
  zone.addEventListener('pointerdown', e => {
    q0 = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), mv: false };
    try {
      zone.setPointerCapture(e.pointerId);
    } catch (e2) {}
  });
  zone.addEventListener('pointermove', e => {
    if (!q0) return;
    while (e.clientX - q0.x > cs * 0.85) {
      shift(1);
      q0.x += cs * 0.85;
      q0.mv = true;
    }
    while (q0.x - e.clientX > cs * 0.85) {
      shift(-1);
      q0.x -= cs * 0.85;
      q0.mv = true;
    }
    if (performance.now() - q0.t > 260)
      while (e.clientY - q0.y > cs * 0.9) {
        down();
        q0.y += cs * 0.9;
        q0.mv = true;
      }
  });
  zone.addEventListener('pointerup', e => {
    if (!q0) return;
    const dy = e.clientY - q0.y0,
      dx = e.clientX - q0.x0,
      dt = performance.now() - q0.t;
    if (dt < 320 && dy > 50 && dy > Math.abs(dx) * 1.4) fall();
    else if (!q0.mv && Math.abs(dx) < 14 && Math.abs(dy) < 14) turn();
    q0 = null;
  });
  zone.addEventListener('pointercancel', () => (q0 = null));
  jeuKeys(root, k => {
    if (!E('jov').hidden) return false;
    if (k === 'ArrowLeft') act.l();
    else if (k === 'ArrowRight') act.r();
    else if (k === 'ArrowUp') turn();
    else if (k === 'ArrowDown') down();
    else if (k === ' ') fall();
    else if (k === 'p' || k === 'P' || k === 'Escape') pause();
    else return false;
  });
  const vis = () => document.hidden && pause();
  document.addEventListener('visibilitychange', vis);

  // ----- boucle et dessin -----
  const step = ms => {
    G.t += ms / 1000;
    G.acc += ms;
    if (G.st === 'fall' && G.acc >= speed()) down();
    else if (G.st === 'clear' && G.acc > 300) wipe();
    else if (G.st === 'grav' && G.acc > 65) {
      G.acc = 0;
      if (!grav()) match();
    }
  };
  const draw = () => {
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    // fond d'armoire : grille perforée
    x.fillStyle = '#141d3c';
    x.fillRect(0, 0, cs * CJ_W, cs * CJ_H);
    x.fillStyle = '#1e2a52';
    for (let r = 0; r < CJ_H; r++)
      for (let c = 0; c < CJ_W; c++) x.fillRect(c * cs + 1, r * cs + 1, cs - 2, cs - 2);
    x.fillStyle = '#121a36';
    for (let r = 0; r < CJ_H; r++)
      for (let c = 0; c < CJ_W; c++) {
        x.beginPath();
        x.arc(c * cs + cs / 2, r * cs + cs / 2, cs * 0.07, 0, 7);
        x.fill();
      }
    const off = new Set(G.clr.map(([r, c]) => r * 100 + c));
    for (let r = 0; r < CJ_H; r++)
      for (let c = 0; c < CJ_W; c++) {
        const q = G.g[r] && G.g[r][c];
        if (q && !off.has(r * 100 + c)) cjCell(x, c * cs, r * cs, cs, q, G.t);
      }
    // éclair de coupure
    if (G.st === 'clear') {
      const k = Math.min(1, G.acc / 300);
      for (const [r, c, col] of G.clr) {
        x.globalAlpha = 1 - k;
        x.fillStyle = k < 0.35 ? '#fff' : CJ_C[col].h;
        x.beginPath();
        x.arc((c + 0.5) * cs, (r + 0.5) * cs, cs * (0.3 + k * 0.45), 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
    }
    if (G.p) {
      let p = G.p;
      while (fits({ ...p, r: p.r + 1 })) p = { ...p, r: p.r + 1 };
      if (p.r !== G.p.r) {
        x.globalAlpha = 0.26;
        for (const [r, c, col, k] of cells(p)) if (r >= 0) cjCell(x, c * cs, r * cs, cs, { c: col, k }, 0);
        x.globalAlpha = 1;
      }
      for (const [r, c, col, k] of cells()) if (r >= 0) cjCell(x, c * cs, r * cs, cs, { c: col, k }, 0);
    }
  };
  Object.assign(G, { step, draw, fits, act, down, cells, level });
  let last = performance.now();
  const loop = now => {
    if (!root.isConnected) {
      ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      if (CJ === G) CJ = null;
      return;
    }
    requestAnimationFrame(loop);
    const ms = Math.min(60, now - last);
    last = now;
    if (document.hidden || G.hold) return;
    if (G.st !== 'pause') step(ms);
    draw();
  };
  level();
  requestAnimationFrame(loop);
}

// =====================================================================
// Tout s'allume
// =====================================================================
const NET_D = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1]
]; // haut, droite, bas, gauche : bits 1, 2, 4, 8
const netRot = v => ((v << 1) | (v >> 3)) & 15;
/** Arbre couvrant au hasard, 3 fils au plus par case ; renvoie les masques et la source. */
function netGen(n) {
  const m = Array.from({ length: n }, () => Array(n).fill(0)),
    sr = Math.floor(n / 2),
    sc = Math.floor(n / 2),
    seen = new Set([sr * n + sc]),
    F = [[sr, sc]],
    deg = v => (v & 1) + ((v >> 1) & 1) + ((v >> 2) & 1) + ((v >> 3) & 1);
  while (seen.size < n * n) {
    const pool = F.filter(([r, c]) => deg(m[r][c]) < 4);
    // un mélange de couloirs longs et de carrefours
    const [r, c] = Math.random() < 0.55 ? pool[pool.length - 1] : pick(pool);
    const D = shuf([0, 1, 2, 3]).filter(d => {
      const a = r + NET_D[d][0],
        b = c + NET_D[d][1];
      return a >= 0 && b >= 0 && a < n && b < n && !seen.has(a * n + b);
    });
    const cap = pool.some(
      ([a, b]) =>
        deg(m[a][b]) < 3 &&
        [0, 1, 2, 3].some(d => {
          const e = a + NET_D[d][0],
            f = b + NET_D[d][1];
          return e >= 0 && f >= 0 && e < n && f < n && !seen.has(e * n + f);
        })
    )
      ? 3
      : 4;
    if (!D.length || deg(m[r][c]) >= cap) {
      if (!D.length)
        F.splice(
          F.findIndex(q => q[0] === r && q[1] === c),
          1
        );
      else if (cap === 3)
        F.unshift(
          F.splice(
            F.findIndex(q => q[0] === r && q[1] === c),
            1
          )[0]
        );
      continue;
    }
    const d = D[0],
      a = r + NET_D[d][0],
      b = c + NET_D[d][1];
    m[r][c] |= 1 << d;
    m[a][b] |= 1 << ((d + 2) % 4);
    seen.add(a * n + b);
    F.push([a, b]);
  }
  return { m, sr, sc };
}
/** Cases alimentées depuis la source. */
function netLit(m, sr, sc) {
  const n = m.length,
    on = new Set([sr * n + sc]),
    Q = [[sr, sc]];
  while (Q.length) {
    const [r, c] = Q.pop();
    for (let d = 0; d < 4; d++) {
      if (!(m[r][c] & (1 << d))) continue;
      const a = r + NET_D[d][0],
        b = c + NET_D[d][1];
      if (a < 0 || b < 0 || a >= n || b >= n || on.has(a * n + b) || !(m[a][b] & (1 << ((d + 2) % 4))))
        continue;
      on.add(a * n + b);
      Q.push([a, b]);
    }
  }
  return on;
}
function netView(back = home) {
  const s = S.net || (S.net = { lv: 1, n: 0 });
  const n = Math.min(9, 4 + Math.floor((s.lv - 1) / 3)),
    { m, sr, sc } = netGen(n),
    sol = m.map(r => [...r]),
    leaf = v => [1, 2, 4, 8].includes(v),
    turns = m.map(r => r.map(() => 0));
  // on mélange : au moins la moitié des cases sont tournées
  do
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        m[r][c] = sol[r][c];
        for (let k = ri(0, 3); k > 0; k--) m[r][c] = netRot(m[r][c]);
      }
  while (netLit(m, sr, sc).size > n);
  const start = m.map(r => [...r]);
  const bulbs = sol.flat().filter((v, i) => leaf(v) && i !== sr * n + sc).length;
  let mv = 0,
    done = false;
  const wire = v =>
    [0, 1, 2, 3]
      .map(d => (v & (1 << d) ? `<path d="M30 30L${30 + NET_D[d][1] * 30} ${30 + NET_D[d][0] * 30}"/>` : ''))
      .join('');
  app.innerHTML = `<div class="wrap jx" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <div class="jx-h"><h2>Tout s’allume</h2><p>Touche un fil pour le tourner. Relie toutes les lampes au tableau.</p><div class="jx-st"><span>Niveau <b>${s.lv}</b></span><span>Lampes <b id="nl">0</b> / ${bulbs}</span><span>Coups <b id="nm">0</b></span></div></div>
 <div class="nt" id="nt" style="--n:${n}">${start
   .map((row, r) =>
     row
       .map((v, c) => {
         const src = r === sr && c === sc;
         return `<button data-r="${r}" data-c="${c}" aria-label="Case ${r + 1}, ${c + 1}"><svg viewBox="0 0 60 60"><g class="w">${wire(v)}</g></svg>${src ? `<i class="src">${ic('bolt')}</i>` : leaf(sol[r][c]) ? `<i class="lp"></i>` : '<i class="nd"></i>'}</button>`;
       })
       .join('')
   )
   .join('')}</div>
 <div id="nw"></div><p class="muted jx-p">Pas de chrono, pas de limite de coups.</p></div>`;
  $('#bk').onclick = () => go(back);
  const B = $$('#nt button');
  const paint = () => {
    const on = netLit(m, sr, sc);
    let k = 0;
    B.forEach((b, i) => {
      const l = on.has(i);
      b.classList.toggle('on', l);
      if (l && leaf(sol[Math.floor(i / n)][i % n]) && i !== sr * n + sc) k++;
    });
    $('#nl').textContent = k;
    if (on.size === n * n && !done) {
      done = true;
      s.lv++;
      s.n++;
      save();
      bump(true, 6 + n);
      fxSound('win');
      fxConfetti($('#nt'), 60);
      $('#nw').innerHTML =
        `<div class="card jx-w"><h3>Tout le monde a la lumière !</h3><p>${bulbs} lampes en ${mv} coups.</p>${jeuSavoir()}<button class="btn y" id="nn">Niveau ${s.lv}</button></div>`;
      $('.jx-p').remove();
      $('#nn').onclick = () => {
        netView(back);
        scrollTo(0, 0);
      };
      setTimeout(() => $('#nw') && $('#nw').scrollIntoView({ block: 'end', behavior: 'smooth' }), 500);
    }
  };
  B.forEach(
    b =>
      (b.onclick = () => {
        if (done) return;
        const r = +b.dataset.r,
          c = +b.dataset.c;
        m[r][c] = netRot(m[r][c]);
        turns[r][c]++;
        b.querySelector('.w').style.transform = `rotate(${turns[r][c] * 90}deg)`;
        $('#nm').textContent = ++mv;
        fxSound('tick');
        paint();
      })
  );
  paint();
}

// =====================================================================
// Grosse section
// =====================================================================
const G2K = [
  '1,5',
  '2,5',
  '4',
  '6',
  '10',
  '16',
  '25',
  '35',
  '50',
  '70',
  '95',
  '120',
  '150',
  '185',
  '240',
  '300'
];
const G2K_T = [
  'éclairage',
  'prises',
  'jusqu’à 25 A',
  'plaque 32 A',
  'borne',
  'branchement',
  'branchement',
  'branchement',
  'atelier',
  'atelier',
  'gros départ',
  'gros départ',
  'TGBT',
  'TGBT',
  'TGBT',
  'géant'
];
const G2K_C = [
  '#9fb3cc',
  '#7ba4d9',
  '#4f8fdc',
  '#2b6fd0',
  '#2456a8',
  '#14916c',
  '#2e9e3f',
  '#8aa81c',
  '#d9a400',
  '#ef8a17',
  '#e8601c',
  '#d8392b',
  '#b7255f',
  '#8a2be2',
  '#5b2bb0',
  '#14204a'
];
function g2kView(back = home) {
  const s = S.g2k || (S.g2k = { best: 0, max: 0, g: null, sc: 0 });
  let g = s.g || null,
    sc = s.g ? s.sc : 0,
    id = 1,
    T = []; // tuiles : { id, r, c, v }
  const add = () => {
    const free = [];
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) if (!T.some(t => t.r === r && t.c === c)) free.push([r, c]);
    if (!free.length) return;
    const [r, c] = pick(free);
    T.push({ id: id++, r, c, v: Math.random() < 0.88 ? 0 : 1, nw: true });
  };
  const fresh0 = () => {
    T = [];
    sc = 0;
    add();
    add();
  };
  if (g) T = g.map(([r, c, v]) => ({ id: id++, r, c, v }));
  else fresh0();
  app.innerHTML = `<div class="wrap jx" style="--c:#1d2b4f;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <div class="jx-h"><h2>Grosse section</h2><p>Glisse pour pousser tous les fils. Deux sections égales fusionnent et donnent la suivante. Jusqu’où iras-tu ?</p><div class="jx-st"><span>Points <b id="gs">0</b></span><span>Record <b id="gb">0</b></span><span>Max <b id="gm"></b></span></div></div>
 <div class="g2" id="g2"><div class="g2-bg">${'<i></i>'.repeat(16)}</div><div id="gt"></div></div><div id="gw"></div>
 <button class="btn" id="gn" style="margin-top:14px">Nouvelle partie</button>
 <p class="muted" style="margin-top:12px">Ces nombres sont les vraies sections normalisées des câbles, en mm². À force de jouer, tu connaîtras la suite par cœur.</p></div>`;
  $('#bk').onclick = () => go(back);
  const draw = () => {
    $('#gs').textContent = dNum(sc);
    s.best = Math.max(s.best, sc);
    s.max = Math.max(s.max, ...T.map(t => t.v));
    $('#gb').textContent = dNum(s.best);
    $('#gm').textContent = G2K[s.max] + ' mm²';
    const box = $('#gt');
    T.forEach(t => {
      let e = box.querySelector(`[data-t="${t.id}"]`);
      if (!e) {
        e = document.createElement('div');
        e.dataset.t = t.id;
        box.append(e);
      }
      e.className = 'g2-t' + (t.nw ? ' nw' : '') + (t.mg ? ' mg' : '');
      e.style.cssText = `--x:${t.c};--y:${t.r};--k:${G2K_C[t.v]}`;
      e.innerHTML = `<span><b>${G2K[t.v]}</b><small>${G2K_T[t.v]}</small></span>`;
      t.nw = t.mg = false;
    });
    box.querySelectorAll('[data-t]').forEach(e => {
      if (!T.some(t => t.id === +e.dataset.t)) e.remove();
    });
    s.g = T.map(t => [t.r, t.c, t.v]);
    s.sc = sc;
    save();
  };
  const can = () => {
    if (T.length < 16) return true;
    return T.some(t =>
      T.some(u => u !== t && u.v === t.v && Math.abs(u.r - t.r) + Math.abs(u.c - t.c) === 1)
    );
  };
  const move = d => {
    if (!$('#g2') || $('#gw').innerHTML) return;
    const ver = d === 'u' || d === 'd',
      rev = d === 'r' || d === 'd';
    let mv = false,
      up = -1;
    for (let i = 0; i < 4; i++) {
      const L = T.filter(t => (ver ? t.c : t.r) === i).sort(
        (a, b) => (ver ? a.r - b.r : a.c - b.c) * (rev ? -1 : 1)
      );
      let p = 0,
        prev = null;
      for (const t of L) {
        if (prev && prev.v === t.v && !prev.mg && t.v < G2K.length - 1) {
          prev.v++;
          prev.mg = true;
          sc += Math.pow(2, prev.v) * 5;
          up = Math.max(up, prev.v);
          T.splice(T.indexOf(t), 1);
          mv = true;
          continue;
        }
        const q = rev ? 3 - p : p;
        if ((ver ? t.r : t.c) !== q) {
          if (ver) t.r = q;
          else t.c = q;
          mv = true;
        }
        prev = t;
        p++;
      }
    }
    if (!mv) return;
    const rec0 = up > s.max && up > 3;
    add();
    draw();
    fxSound(up >= 0 ? 'pop' : 'tick');
    if (rec0) {
      toast(`Nouvelle section : ${G2K[up]} mm² !`);
      fxSound('win');
      bump(true, 5 + up);
    }
    if (!can()) {
      const m = Math.max(...T.map(t => t.v));
      s.g = null;
      save();
      $('#gw').innerHTML =
        `<div class="card jx-w"><h3>Plus de place dans la goulotte</h3><p>${dNum(sc)} points, plus gros câble : <b>${G2K[m]} mm²</b>.</p>${jeuSavoir()}<button class="btn y" id="gr">Rejouer</button></div>`;
      $('#gr').onclick = () => {
        $('#gw').innerHTML = '';
        fresh0();
        draw();
      };
      bump(true, 5);
    }
  };
  $('#gn').onclick = () => {
    $('#gw').innerHTML = '';
    fresh0();
    draw();
  };
  jeuSwipe($('#g2'), d => d !== 'tap' && move(d));
  jeuKeys($('#g2'), k => {
    const d = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[k];
    if (!d) return false;
    move(d);
  });
  draw();
}
