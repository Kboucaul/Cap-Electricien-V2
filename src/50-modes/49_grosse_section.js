/**
 * Grosse section : on pousse les fils, deux sections égales fusionnent et donnent la section normalisée suivante.
 *
 * Chaque tuile montre la vraie coupe du câble : nombre de brins selon la section (IEC 60228, âmes câblées)
 * et courant admissible Iz (NF C 15-100, cuivre, isolant PVC, 3 conducteurs chargés, câble posé contre un mur).
 * Le dessin est sur un canvas ; les tuiles sont des images préparées une fois (g2Sprite).
 * État enregistré : S.g2k = { best, max, g: [[ligne, colonne, rang]…], sc, an: annulations restantes, se: secours restants }.
 */
// [section, brins, Iz, couleur haut, couleur bas, usage courant]
const G2K = [
  ['1,5', 1, '17,5', '#ff8a7a', '#e8372f', 'L’éclairage de la maison'],
  ['2,5', 1, '24', '#ffb14a', '#f07a00', 'Les prises de courant'],
  ['4', 1, '32', '#ffe25c', '#efb000', 'Un circuit de 25 ampères'],
  ['6', 7, '41', '#c6f04a', '#6fb80a', 'La plaque de cuisson, sous 32 ampères'],
  ['10', 7, '57', '#5fe88a', '#12a04a', 'La borne de recharge, ou une liaison vers le garage'],
  ['16', 7, '76', '#3fe6c8', '#049a86', 'Une arrivée de tableau'],
  ['25', 7, '96', '#5ad2ff', '#0a86d0', 'Le branchement d’une maison'],
  ['35', 7, '119', '#6fa4ff', '#1f55e0', 'Un long branchement, contre la chute de tension'],
  ['50', 19, '144', '#9a8bff', '#4a2fe0', 'Un départ d’atelier'],
  ['70', 19, '184', '#c98bff', '#8a22e0', 'L’alimentation d’une grosse machine'],
  ['95', 19, '223', '#f58bff', '#c016c8', 'Un tableau divisionnaire'],
  ['120', 37, '259', '#ff8ac6', '#e0187f', 'Une colonne montante d’immeuble'],
  ['150', 37, '299', '#ff7d92', '#c8103a', 'La sortie d’un petit transformateur'],
  ['185', 37, '341', '#ffd76a', '#d84a00', 'L’arrivée d’un TGBT'],
  ['240', 61, '403', '#7df2ff', '#5a18d8', 'La sortie d’un poste de transformation'],
  ['300', 61, '464', '#fff6c8', '#e0a000', 'Le plus gros. Il pèse près de 3 kg au mètre']
];
IC.refaire = '<path d="M20 11a8 8 0 1 0-2.5 6.2M20 5v6h-6"/>';
const G2_SP = {};
/** Tuile de rang v en s pixels. */
function g2Sprite(v, s) {
  const cle = v + '-' + s;
  if (G2_SP[cle]) return G2_SP[cle];
  const [sec, brins, iz, c1, c2] = G2K[v],
    cv = document.createElement('canvas'),
    x = cv.getContext('2d'),
    sombre = v === 2 || v === 3 || v === 15;
  cv.width = cv.height = s;
  const e = s * 0.045,
    w = s - e * 2,
    r = s * 0.17;
  // tranche, face, lumière
  x.fillStyle = c2;
  x.beginPath();
  x.roundRect(e, e + s * 0.02, w, w, r);
  x.fill();
  x.fillStyle = '#00000040';
  x.fill();
  const g = x.createLinearGradient(0, e, s * 0.35, s);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  x.fillStyle = g;
  x.beginPath();
  x.roundRect(e, e, w, w - s * 0.045, r);
  x.fill();
  x.save();
  x.clip();
  const h = x.createRadialGradient(s * 0.28, s * 0.08, 0, s * 0.28, s * 0.08, s * 0.85);
  h.addColorStop(0, '#ffffff75');
  h.addColorStop(0.55, '#ffffff10');
  h.addColorStop(1, '#ffffff00');
  x.fillStyle = h;
  x.fillRect(0, 0, s, s);
  x.restore();
  x.strokeStyle = '#ffffff66';
  x.lineWidth = Math.max(1, s * 0.014);
  x.beginPath();
  x.roundRect(e + s * 0.014, e + s * 0.014, w - s * 0.028, w - s * 0.075, r * 0.9);
  x.stroke();
  // la coupe du câble : gaine, puis brins de cuivre rangés en couronnes
  const cx = s * 0.5,
    cy = s * 0.292,
    R1 = s * (0.105 + 0.0095 * v);
  x.shadowColor = '#00000060';
  x.shadowBlur = s * 0.05;
  x.shadowOffsetY = s * 0.02;
  x.fillStyle = '#1a1f38';
  x.beginPath();
  x.arc(cx, cy, R1 * 1.28, 0, 7);
  x.fill();
  x.shadowColor = 'transparent';
  x.fillStyle = '#2f3658';
  x.beginPath();
  x.arc(cx, cy, R1 * 1.2, 0, 7);
  x.fill();
  x.fillStyle = '#0d1024';
  x.beginPath();
  x.arc(cx, cy, R1 * 1.03, 0, 7);
  x.fill();
  const N = { 1: 0, 7: 1, 19: 2, 37: 3, 61: 4 }[brins],
    rb = R1 / (2 * N + 1),
    brin = (a, b) => {
      const q = x.createRadialGradient(a - rb * 0.35, b - rb * 0.4, rb * 0.05, a, b, rb);
      q.addColorStop(0, '#fff0d8');
      q.addColorStop(0.35, '#f2a765');
      q.addColorStop(1, '#a8531c');
      x.fillStyle = q;
      x.beginPath();
      x.arc(a, b, rb * 0.97, 0, 7);
      x.fill();
    };
  brin(cx, cy);
  for (let k = 1; k <= N; k++)
    for (let i = 0; i < 6 * k; i++) {
      // couronnes hexagonales : le vrai rangement des brins
      const f = i % k,
        a1 = (Math.floor(i / k) * Math.PI) / 3,
        a2 = a1 + Math.PI / 3,
        d = 2 * rb * k,
        u = f / k;
      let px = (Math.cos(a1) * (1 - u) + Math.cos(a2) * u) * d,
        py = (Math.sin(a1) * (1 - u) + Math.sin(a2) * u) * d;
      const m = Math.hypot(px, py),
        z = k > 1 ? (m + (d - m) * 0.7) / m : 1;
      brin(cx + px * z, cy + py * z);
    }
  // la section, et ce qu'elle supporte
  x.fillStyle = sombre ? '#2a1c00' : '#ffffff';
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  if (!sombre) {
    x.shadowColor = '#00000055';
    x.shadowBlur = s * 0.04;
    x.shadowOffsetY = s * 0.015;
  }
  x.font = `800 ${Math.round(s * 0.275)}px Nunito, system-ui, sans-serif`;
  x.fillText(sec, cx, s * 0.722);
  x.shadowColor = 'transparent';
  x.globalAlpha = 0.92;
  x.font = `800 ${Math.round(s * 0.135)}px Nunito, system-ui, sans-serif`;
  x.fillText(iz + ' A', cx, s * 0.878);
  return (G2_SP[cle] = cv);
}

function g2kView(back = home) {
  const sv = S.g2k || (S.g2k = { best: 0, max: 0, g: null, sc: 0 }),
    calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  app.innerHTML = `<div class="cj-g g2-g" id="gg"><div class="cj-top"><button class="cj-ib" id="bk" aria-label="Quitter">${ic('back')}</button><div class="cj-sc"><b id="gs">0</b><small id="gb"></small></div><div class="g2-r">${jxBtn('gso')}</div></div>
 <button class="g2-ob" id="go2"><canvas id="gob" width="96" height="96"></canvas><span><small id="got"></small><b id="gon"></b><i><u id="gop"></u></i></span></button>
 <div class="cj-b" id="gz"><canvas id="gc" aria-label="Grille de jeu"></canvas></div>
 <div class="g2-k"><button id="gu">${ic('back')}<span>Annuler</span><em id="gun"></em></button><button id="gn">${ic('refaire')}<span>Recommencer</span></button></div>
 <div class="cj-bn" id="gbn" hidden></div><div class="rn-ov" id="gov" hidden></div></div>`;
  const E = id => document.getElementById(id),
    root = E('gg'),
    cv = E('gc'),
    x = cv.getContext('2d');
  let s = 100, // case en pixels réels
    T = [], // { id, r, c, v, x, y, x0, y0, u: avancée du glissement, ap: apparition, pp: rebond }
    M = [], // tuiles qui glissent vers une fusion, puis disparaissent
    id = 1,
    sc = 0,
    vu = 0,
    H = null, // coup précédent
    fini = false,
    shake = 0,
    teinte = 0,
    parts = [],
    ondes = [],
    pops = [],
    fete = null,
    serie = 0;
  const VT = 0.105, // durée d'un glissement
    LBL = ['', '', 'Double fusion', 'Triple fusion', 'Quadruple fusion', 'Fusion totale', 'Fusion totale'];

  // ============================================================ règles
  const pose = () => {
    const L = [];
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) if (!T.some(t => t.r === r && t.c === c)) L.push([r, c]);
    if (!L.length) return;
    const [r, c] = pick(L);
    T.push({ id: id++, r, c, v: Math.random() < 0.88 ? 0 : 1, x: c, y: r, u: 1, ap: -0.35 });
  };
  const neuve = () => {
    T = [];
    M = [];
    sc = vu = 0;
    H = null;
    fini = false;
    sv.an = 2;
    sv.se = 2;
    sv.r0 = sv.best || 0; // le record avant cette partie
    pose();
    pose();
    garde();
    hud();
  };
  const garde = () => {
    sv.g = fini ? null : T.map(t => [t.r, t.c, t.v]);
    sv.sc = sc;
    sv.best = Math.max(sv.best, sc);
    save();
  };
  const peut = () =>
    T.length < 16 ||
    T.some(t =>
      T.some(
        u => u !== t && u.v === t.v && u.v < G2K.length - 1 && Math.abs(u.r - t.r) + Math.abs(u.c - t.c) === 1
      )
    );
  /** Termine d'un coup les mouvements en cours : on peut enchaîner aussi vite qu'on veut. */
  const cale = () => {
    for (const t of [...M, ...T]) {
      if (t.u < 1) {
        t.u = 1;
        t.x = t.c;
        t.y = t.r;
      }
      if (t.ap < 0) t.ap = 0.3;
    }
    M.forEach(fusion);
    M = [];
  };
  const bouge = d => {
    if (fini || !E('gov').hidden) return;
    cale();
    const ver = d === 'u' || d === 'd',
      rev = d === 'r' || d === 'd',
      avant = { g: T.map(t => [t.r, t.c, t.v]), sc };
    let mv = false,
      n = 0;
    for (let i = 0; i < 4; i++) {
      const L = T.filter(t => (ver ? t.c : t.r) === i).sort(
        (a, b) => (ver ? a.r - b.r : a.c - b.c) * (rev ? -1 : 1)
      );
      let p = 0,
        prev = null;
      for (const t of L) {
        const q = rev
          ? 3 - (prev && prev.v === t.v && !prev.mg && t.v < G2K.length - 1 ? p - 1 : p)
          : prev && prev.v === t.v && !prev.mg && t.v < G2K.length - 1
            ? p - 1
            : p;
        if ((ver ? t.r : t.c) !== q) {
          t.x0 = t.x;
          t.y0 = t.y;
          t.u = 0;
          if (ver) t.r = q;
          else t.c = q;
          mv = true;
        }
        if (prev && prev.v === t.v && !prev.mg && t.v < G2K.length - 1) {
          prev.mg = true;
          t.vers = prev;
          T.splice(T.indexOf(t), 1);
          M.push(t);
          n++;
          mv = true;
          continue;
        }
        prev = t;
        p++;
      }
    }
    if (!mv) {
      jxFx('couloir');
      return;
    }
    H = avant;
    for (const t of M) {
      t.vers.v++;
      t.vers.vv = t.vers.v - 1; // image affichée jusqu'à la rencontre
      sc += Math.pow(2, t.vers.v) * 5 * n;
    }
    T.forEach(t => (t.mg = false));
    serie = n ? serie + 1 : 0;
    if (n > 1) pops.push({ x: 2, y: 0.5, t: 0, s: LBL[Math.min(6, n)] + ' ×' + n, g: 0.36, c: '#ffe14a' });
    pose();
    garde();
    hud();
    jxFx('tac');
    if (!peut()) setTimeout(() => root.isConnected && !peut() && bloque(), 650);
  };
  /** Les deux fils se rencontrent. */
  const fusion = t => {
    const a = t.vers,
      v = a.v,
      C = G2K[v];
    a.vv = null;
    a.pp = 1;
    ondes.push({ x: a.c + 0.5, y: a.r + 0.5, t: 0, c: C[3], g: 0.8 + v * 0.05 });
    const n = calme ? 4 : 10 + v * 2;
    for (let i = 0; i < n && parts.length < 240; i++) {
      const q = Math.random() * 6.28,
        w = 1.4 + Math.random() * (2.6 + v * 0.16);
      parts.push({
        x: a.c + 0.5 + Math.cos(q) * 0.3,
        y: a.r + 0.5 + Math.sin(q) * 0.3,
        vx: Math.cos(q) * w,
        vy: Math.sin(q) * w - 1,
        t: 0,
        d: 0.35 + Math.random() * 0.45,
        c: pick([C[3], '#ffd9a8', '#ffffff']),
        r: 0.022 + Math.random() * 0.03
      });
    }
    pops.push({ x: a.c + 0.5, y: a.r + 0.2, t: 0, s: '+' + dNum(Math.pow(2, v) * 5), g: 0.2 });
    shake = Math.max(shake, 0.05 + v * 0.028);
    jxFx('coupe', Math.min(8, v));
    fxBuzz(8 + v * 3);
    if (v > sv.max) {
      sv.max = v;
      save();
      if (v > 2) celebre(v, a);
    }
  };
  /** Une section jamais atteinte : on la fête, avec ce à quoi elle sert. */
  const celebre = (v, a) => {
    fete = { x: a.c + 0.5, y: a.r + 0.5, t: 0, c: G2K[v][3], a };
    shake = 0.4;
    jxFx('record');
    bump(true, 5 + v);
    const b = E('gbn');
    b.innerHTML = `<b>${G2K[v][0]} mm² : nouvelle section !</b><span>${G2K[v][5]}.</span>`;
    b.className = 'cj-bn bas';
    b.hidden = false;
    clearTimeout(root.tm);
    root.tm = setTimeout(() => (b.hidden = true), 3200);
    hud();
  };
  const annule = () => {
    if (!H || !(sv.an > 0) || !E('gov').hidden) return;
    sv.an--;
    M = [];
    T = H.g.map(([r, c, v]) => ({ id: id++, r, c, v, x: c, y: r, u: 1, ap: 0.4 }));
    sc = H.sc;
    H = null;
    fini = false;
    jxFx('glisse');
    garde();
    hud();
  };

  // ============================================================ écrans
  const ov = h => {
    if (h) E('gbn').hidden = true;
    E('gov').hidden = !h;
    E('gov').innerHTML = h || '';
  };
  const bloque = () => {
    if (fini) return;
    jxFx('alerte');
    if (!(sv.se > 0)) return perdu();
    ov(
      `<div class="rn-card"><h3>Goulotte pleine</h3><p>Une bonne réponse, et je coupe tous les petits fils pour faire de la place. ${sv.se > 1 ? 'Deux fois' : 'Encore une fois'} par partie.</p><button class="btn y" id="g1">Tenter la question</button><button class="btn" id="g2">Arrêter ici</button></div>`
    );
    E('g2').onclick = perdu;
    E('g1').onclick = () => {
      sv.se--;
      const it = pick(runPool('tout'));
      ov(`<div class="rn-card"><h3>Question de secours</h3><div id="gex"></div><div id="gfb"></div></div>`);
      R[it.k](it, E('gex'), ok => {
        rec(it, ok);
        jxFx(ok ? 'juste' : 'faux');
        E('gfb').innerHTML =
          `<div class="fb ${ok ? 'ok' : 'ko'}">${explainHTML(it, ok, '')}</div>${ok ? '<button class="btn y" id="g1">Couper les petits fils</button>' : ''}`;
        if (!ok) {
          E('gov').querySelector('h3').outerHTML = jxPerdu(
            sc,
            sv.r0 == null ? sv.best : sv.r0,
            ' points',
            'Mauvaise réponse : la goulotte reste pleine.',
            '<button class="btn y" id="g1">Voir mon score</button>'
          );
          E('g1').onclick = perdu;
          return E('gov').scrollTo({ top: 0, behavior: 'smooth' });
        }
        E('g1').onclick = coupe;
        E('g1').scrollIntoView({ block: 'nearest' });
      });
    };
  };
  const coupe = () => {
    ov('');
    const L = [...T].sort((a, b) => a.v - b.v).slice(0, 8);
    L.forEach((t, i) =>
      setTimeout(() => {
        if (!root.isConnected) return;
        for (let k = 0; k < 9; k++)
          parts.push({
            x: t.c + 0.5,
            y: t.r + 0.5,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.8) * 4,
            t: 0,
            d: 0.5,
            c: G2K[t.v][3],
            r: 0.035
          });
        T.splice(T.indexOf(t), 1);
        jxFx('defaut');
        garde();
      }, i * 55)
    );
    H = null;
    hud();
  };
  const perdu = () => {
    const m = Math.max(...T.map(t => t.v)),
      rec1 = sc > 0 && (sv.r0 == null ? sc >= sv.best : sc > sv.r0);
    fini = true;
    garde();
    jxFx('mort');
    bump(true, 5);
    const im = document.createElement('canvas');
    im.width = im.height = 240;
    im.getContext('2d').drawImage(g2Sprite(m, 240), 0, 0);
    ov(
      `<div class="rn-card jx-end"><small>${rec1 ? 'Nouveau record' : `Record : ${dNum(sv.best)}`}</small><h3>${dNum(sc)} points</h3><div class="g2-fin"></div><p>Ton plus gros câble : <b>${G2K[m][0]} mm²</b>. ${G2K[m][5]}.</p>${jeuSavoir()}<button class="btn y" id="g1">Rejouer</button><button class="btn" id="g2">Retour</button></div>`
    );
    E('gov').querySelector('.g2-fin').append(im);
    if (rec1) fxConfetti(E('gov').querySelector('h3'), 50);
    E('g1').onclick = () => (ov(''), neuve());
    E('g2').onclick = () => go(back);
  };
  const regle = () => {
    ov(
      `<div class="rn-card"><h3>La suite des sections</h3><p>Ces valeurs sont les vraies, en mm². À force de jouer, tu les sauras par cœur.</p><div class="g2-ls">${G2K.map((q, i) => `<div class="${i <= Math.max(1, sv.max) ? '' : 'no'}"><canvas width="104" height="104" data-v="${i}"></canvas><span><b>${q[0]} mm²</b><small>${i <= Math.max(1, sv.max) ? `${q[5]}. Admet ${q[2]} A.` : 'à découvrir'}</small></span></div>`).join('')}</div><p class="muted">Courant admissible : cuivre, isolant PVC, trois conducteurs chargés, câble fixé contre un mur. Sur un chantier, il se corrige selon la pose et la température.</p><button class="btn y" id="g1">Fermer</button></div>`
    );
    E('gov')
      .querySelectorAll('canvas')
      .forEach(c => c.getContext('2d').drawImage(g2Sprite(+c.dataset.v, 104), 0, 0));
    E('g1').onclick = () => ov('');
  };
  const hud = () => {
    const m = Math.max(0, ...T.map(t => t.v)),
      n = Math.min(G2K.length - 1, m + 1);
    E('gb').textContent = sc >= sv.best && sc ? 'record !' : `record ${dNum(sv.best)}`;
    E('got').textContent = 'prochain câble';
    E('gon').textContent = `${G2K[n][0]} mm²`;
    const c = E('gob').getContext('2d');
    c.clearRect(0, 0, 96, 96);
    c.drawImage(g2Sprite(n, 96), 0, 0);
    // tout le cuivre déjà posé compte pour la prochaine section
    const t = T.reduce((a, q) => a + Math.pow(2, q.v), 0) - Math.pow(2, m);
    E('gop').style.width = Math.max(4, Math.min(100, (t / Math.pow(2, m)) * 100)) + '%';
    E('go2').style.setProperty('--gc', G2K[n][3]);
    E('gun').textContent = sv.an || 0;
    E('gu').disabled = !H || !(sv.an > 0);
    teinte = m;
  };

  // ============================================================ image
  const size = () => {
    const b = E('gz'),
      d = Math.min(devicePixelRatio || 1, 2.5),
      w = Math.min(b.clientWidth, b.clientHeight, 520);
    s = Math.max(30, Math.round((w * d) / 4.24));
    cv.width = cv.height = Math.round(s * 4.24);
    cv.style.width = cv.style.height = cv.width / d + 'px';
    for (const k in G2_SP) if (!/-(96|104|240)$/.test(k) && !k.endsWith('-' + s)) delete G2_SP[k];
  };
  const ease = u => 1 - Math.pow(1 - u, 3);
  const loop = now => {
    if (!cv.isConnected) {
      ro.disconnect();
      return jxMus(null);
    }
    requestAnimationFrame(loop);
    const dt = Math.min(0.04, (now - (loop.l || now)) / 1000);
    loop.l = now;
    if (document.hidden || root.gel) return;
    image(dt, now / 1000);
  };
  const image = (dt, tps) => {
    if (vu !== sc) {
      vu = vu > sc ? sc : Math.min(sc, vu + Math.max(1, Math.ceil((sc - vu) * Math.min(1, dt * 9))));
      E('gs').textContent = dNum(vu);
    }
    shake = Math.max(0, shake - dt * 1.4);
    for (const t of [...M, ...T]) {
      if (t.u < 1) {
        t.u = Math.min(1, t.u + dt / VT);
        const k = ease(t.u);
        t.x = t.x0 + (t.c - t.x0) * k;
        t.y = t.y0 + (t.r - t.y0) * k;
      }
      if (t.ap < 1) t.ap = Math.min(1, t.ap + dt * 5);
      if (t.pp) t.pp = Math.max(0, t.pp - dt * 4.6);
    }
    for (let i = M.length - 1; i >= 0; i--)
      if (M[i].u >= 1) {
        fusion(M[i]);
        M.splice(i, 1);
      }
    const m = s * 0.12;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, cv.width, cv.height);
    const sh = calme ? 0 : shake * s * 0.16;
    x.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
    // bac : une lueur de la couleur du plus gros câble respire derrière la grille
    x.fillStyle = '#0a1130';
    x.beginPath();
    x.roundRect(0, 0, cv.width, cv.height, s * 0.26);
    x.fill();
    const g = x.createRadialGradient(
      cv.width / 2,
      cv.height / 2,
      0,
      cv.width / 2,
      cv.height / 2,
      cv.width * 0.72
    );
    g.addColorStop(0, G2K[teinte][3] + (Math.sin(tps * 1.6) > 0 ? '4a' : '48'));
    g.addColorStop(1, G2K[teinte][4] + '18');
    x.fillStyle = g;
    x.fill();
    x.translate(m, m);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        x.fillStyle = '#ffffff12';
        x.beginPath();
        x.roundRect((c + 0.05) * s, (r + 0.05) * s, s * 0.9, s * 0.9, s * 0.16);
        x.fill();
        x.strokeStyle = '#00000038';
        x.lineWidth = s * 0.02;
        x.stroke();
      }
    // rayons de la nouvelle section
    if (fete) {
      fete.t += dt;
      const a = Math.min(1, fete.t * 4) * Math.max(0, 1 - fete.t / 2.4);
      if (fete.t > 2.4) fete = null;
      else {
        x.save();
        x.globalCompositeOperation = 'lighter';
        x.translate((fete.a.x + 0.5) * s, (fete.a.y + 0.5) * s);
        x.rotate(tps * 0.7);
        x.globalAlpha = a * 0.55;
        for (let i = 0; i < 12; i++) {
          x.rotate(Math.PI / 6);
          const q = x.createLinearGradient(0, 0, s * 3.2, 0);
          q.addColorStop(0, fete.c);
          q.addColorStop(1, fete.c + '00');
          x.fillStyle = q;
          x.beginPath();
          x.moveTo(0, 0);
          x.lineTo(s * 3.2, -s * 0.34);
          x.lineTo(s * 3.2, s * 0.34);
          x.fill();
        }
        x.restore();
      }
    }
    const tuile = t => {
      if (t.ap <= 0) return;
      const u = t.ap == null ? 1 : t.ap,
        e =
          (u < 1 ? 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2) : 1) *
          (t.pp ? 1 + Math.sin(t.pp * Math.PI) * 0.17 : 1),
        w = s * e,
        v = t.vv != null ? t.vv : t.v,
        px = (t.x + 0.5) * s,
        py = (t.y + 0.5) * s;
      if (v >= 8 || t.pp) {
        // les grosses sections rayonnent
        const L = x.createRadialGradient(px, py, s * 0.3, px, py, s * (0.78 + (t.pp || 0) * 0.3));
        L.addColorStop(0, G2K[v][3] + 'a0');
        L.addColorStop(1, G2K[v][3] + '00');
        x.fillStyle = L;
        x.fillRect(px - s * 1.1, py - s * 1.1, s * 2.2, s * 2.2);
      }
      x.drawImage(g2Sprite(v, s), px - w / 2, py - w / 2, w, w);
      if (t.pp > 0.5) {
        x.globalAlpha = (t.pp - 0.5) * 1.3;
        x.fillStyle = '#ffffff';
        x.beginPath();
        x.roundRect(px - w * 0.455, py - w * 0.455, w * 0.91, w * 0.91, s * 0.17);
        x.fill();
        x.globalAlpha = 1;
      }
    };
    M.forEach(tuile);
    T.filter(t => !t.pp).forEach(tuile);
    T.filter(t => t.pp).forEach(tuile);
    x.globalCompositeOperation = 'lighter';
    for (let i = ondes.length - 1; i >= 0; i--) {
      const q = ondes[i];
      if ((q.t += dt * 2.7) >= 1) {
        ondes.splice(i, 1);
        continue;
      }
      x.globalAlpha = 1 - q.t;
      x.strokeStyle = q.c;
      x.lineWidth = s * 0.09 * (1 - q.t);
      x.beginPath();
      x.arc(q.x * s, q.y * s, s * (0.45 + q.t * q.g), 0, 7);
      x.stroke();
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i];
      if ((q.t += dt) >= q.d) {
        parts.splice(i, 1);
        continue;
      }
      q.vy += 5 * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      x.globalAlpha = 1 - q.t / q.d;
      x.fillStyle = q.c;
      x.beginPath();
      x.arc(q.x * s, q.y * s, q.r * s, 0, 7);
      x.fill();
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    for (let i = pops.length - 1; i >= 0; i--) {
      const q = pops[i];
      if ((q.t += dt * 1.15) >= 1) {
        pops.splice(i, 1);
        continue;
      }
      const e = q.t < 0.14 ? 0.5 + (q.t / 0.14) * 0.6 : q.t < 0.24 ? 1.1 - (q.t - 0.14) : 1,
        fs = q.g * s * e;
      x.globalAlpha = q.t > 0.65 ? (1 - q.t) / 0.35 : 1;
      x.font = `800 ${Math.round(fs)}px Nunito, system-ui, sans-serif`;
      x.lineWidth = fs * 0.26;
      x.strokeStyle = '#0a1130';
      x.strokeText(q.s, q.x * s, Math.max(0.2, q.y - q.t * 0.45) * s);
      x.fillStyle = q.c || '#ffffff';
      x.fillText(q.s, q.x * s, Math.max(0.2, q.y - q.t * 0.45) * s);
      x.globalAlpha = 1;
    }
  };

  // ============================================================ commandes
  let p = null;
  const zone = E('gz');
  zone.addEventListener('pointerdown', e => {
    jxWake();
    if (jxOn() && !JX_SRC) jxMus('cables');
    p = [e.clientX, e.clientY];
    e.preventDefault();
  });
  // le coup part dès que le doigt a parcouru 24 pixels, sans attendre qu'il se lève
  zone.addEventListener('pointermove', e => {
    if (!p) return;
    const dx = e.clientX - p[0],
      dy = e.clientY - p[1];
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    p = null;
    bouge(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : dy > 0 ? 'd' : 'u');
  });
  ['pointerup', 'pointercancel'].forEach(n => zone.addEventListener(n, () => (p = null)));
  jeuKeys(root, k => {
    const d = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[k];
    if (!d) return false;
    bouge(d);
  });
  E('bk').onclick = () => (garde(), go(back));
  E('gu').onclick = annule;
  E('go2').onclick = regle;
  E('gn').onclick = () => {
    if (T.length < 4) return neuve();
    ov(
      `<div class="rn-card"><h3>Recommencer ?</h3><p>La partie en cours sera effacée. Ton record est gardé.</p><button class="btn y" id="g1">Oui, nouvelle partie</button><button class="btn" id="g2">Non</button></div>`
    );
    E('g1').onclick = () => (ov(''), neuve());
    E('g2').onclick = () => ov('');
  };
  jxBtnBind(E('gso'), () => 'cables');

  const ro = new ResizeObserver(() => cv.isConnected && size());
  size();
  ro.observe(E('gz'));
  if (sv.an == null) sv.an = 2;
  if (sv.se == null) sv.se = 2;
  if (sv.g && sv.g.length) {
    T = sv.g.map(([r, c, v], i) => ({ id: id++, r, c, v, x: c, y: r, u: 1, ap: -0.1 - i * 0.07 }));
    sc = vu = sv.sc || 0;
    E('gs').textContent = dNum(sc);
    hud();
    if (!peut()) setTimeout(() => root.isConnected && bloque(), 900);
  } else neuve();
  root.jeu = { bouge, image, T: () => T, sc: () => sc, celebre, perdu, peut };
  jxMus('cables');
  requestAnimationFrame(loop);
}
