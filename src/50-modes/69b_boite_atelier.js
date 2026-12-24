/**
 * Ma boîte : l'atelier du chantier
 *
 * Chaque poste est une fonction poste(J, fin) : J décrit le chantier (voir 69c), fin({ n, h, f, x }) rend la note de 0 à 1,
 * les demi-heures perdues, les défauts laissés dans l'installation (retrouvés, ou non, au contrôle) et les remarques.
 * Décors et appareils de mesure : ceux des interventions filmées (59n, 59o).
 */
const boAttr = t => esc(t).replace(/"/g, '&quot;');
/** Petit gras dans les textes : *mot*. */
const boTx = t =>
  filmNb(t)
    .replace(/« /g, '«\u00a0')
    .replace(/\*(.+?)\*/g, '<b>$1</b>');

/** Cadre d'un poste : en-tête, avancement du chantier, scène, panneau. */
function boCadre(J, o) {
  bacDefsOn();
  app.innerHTML = `<div class="bo-at" style="--mq:${J.c || '#ffcf1a'}"><header class="bo-h"><button class="bo-x" id="bx" aria-label="Quitter le chantier">${ic('x')}</button><div><b>${esc(o.t)}</b><small>${esc(J.n)}${J.cl ? ', ' + esc(J.cl) : ''}</small></div></header>
 ${J.np ? `<ol class="bo-av" aria-label="Étape ${J.ip + 1} sur ${J.np}">${Array.from({ length: J.np }, (_, i) => `<li class="${i < J.ip ? 'ok' : i === J.ip ? 'on' : ''}"></li>`).join('')}</ol>` : ''}
 <div class="bo-sc" id="bsc"${o.h ? ` style="aspect-ratio:360/${o.h}"` : ''}>${o.sc || ''}</div><div class="bo-pa" id="bpa"></div></div>`;
  scrollTo(0, 0);
  $('#bx').onclick = () => J.quit();
}
const boPa = h => ($('#bpa').innerHTML = h);
const boSvg = (h, w = 360, ht = 400, x = '') =>
  `<svg viewBox="0 0 ${w} ${ht}" ${x} aria-hidden="true">${h}</svg>`;
/** Un gros plan des films, en image fixe. */
function boArt(a, F = {}) {
  if (!a) return '';
  const [k, o = {}] = a;
  if (k === 'cli' || k === 'moi') {
    const f = { cl: o.n || 'Mme Morel', dec: F.dec, lieu: F.lieu };
    return `${flDedans(f)}${flPnj(k === 'moi' ? FL_ELEC : pnjSvg(f.cl, o.h || 0), 54, k === 'moi' ? 40 : 34, 240, 0)}`;
  }
  if (k === 'mes') {
    const r = FILM_GP[o.g](o.a || {}, 9, F);
    return `${r.fond || flAtelier(F)}<g transform="translate(0,-30)">${r.h}</g>${filmMesure({}, { me: o.me }, null, { pts: r.pts, sig: '' }, { x: 0, y: -30, z: 1 }, 1)}`;
  }
  const r = FILM_GP[k](o, 9, F);
  return `${r.fond || flAtelier(F)}${r.h}`;
}

// ---------- la question de terrain ----------
/**
 * Une situation : q, r (la première réponse est la bonne), x (pourquoi), a (image), w[i] (ce que coûte la mauvaise réponse i).
 * La bonne réponse est expliquée elle aussi. fin(vrai ou faux).
 */
function boQuest(J, Q, fin, o = {}) {
  const L = shuf(Q.r.map((t, i) => ({ t, i }))),
    img = o.sc || (Q.a ? boSvg(boArt(Q.a, J.F), 360, 300, 'preserveAspectRatio="xMidYMin slice"') : '');
  boCadre(J, { t: o.t || Q.t || 'Sur le chantier', sc: img, h: img ? o.h || 236 : 0 });
  if (!img) $('#bsc').remove();
  boPa(
    `${o.qui ? `<p class="bo-qui">${esc(o.qui)}</p>` : ''}<h2 class="bo-q">${boTx(Q.q)}</h2><div class="bo-r">${L.map((c, i) => `<button data-i="${i}">${boTx(c.t)}</button>`).join('')}</div><div id="bfb"></div>`
  );
  $$('.bo-r button').forEach(
    b =>
      (b.onclick = () => {
        const c = L[+b.dataset.i],
          ok = c.i === 0;
        $$('.bo-r button').forEach((z, i) => {
          z.disabled = true;
          z.classList.toggle('ok', L[i].i === 0);
        });
        if (!ok) b.classList.add('ko');
        fxSound(ok ? 'ok' : 'ko');
        if (!ok) fxBuzz(40);
        const s = boS();
        if (s) (s.st.q++, ok && s.st.qok++);
        prQuestion(Q, ok, c.t, o.d || 'norme', o.t || Q.t);
        bump(ok, ok ? 6 : 1);
        $('#bfb').innerHTML =
          `<div class="bo-fb ${ok ? 'ok' : 'ko'}"><b>${ok ? 'C’est ça.' : esc((Q.w || [])[c.i - 1] || 'Mauvais choix.')}</b><p>${boTx(Q.x)}</p></div><button class="btn y bo-go" id="bgo">${o.go || 'Continuer'}</button>`;
        $('#bgo').onclick = () => fin(ok);
        $('#bgo').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      })
  );
}
/** Plusieurs questions à la suite, puis la note. */
function boQuests(J, L, fin, o = {}) {
  let i = 0,
    n = 0;
  const pas = () =>
    i >= L.length
      ? fin({ n: L.length ? n / L.length : 1, h: L.length - n, x: [] })
      : boQuest(J, L[i], ok => ((n += ok ? 1 : 0), i++, pas()), {
          ...o,
          t: `${o.t || 'Sur le chantier'}${L.length > 1 ? `, ${i + 1} sur ${L.length}` : ''}`
        });
  pas();
}

// ---------- le mur ----------
const BO_IT = {
  prise: [9, '#fff'],
  inter: [9, '#fff'],
  rj: [9, '#fff'],
  sc: [11, '#fff'],
  plaf: [11, '#fff'],
  tab: [20, '#fff'],
  bp: [9, '#fff'],
  app: [13, '#fff'],
  det: [10, '#fff']
};
function boItem(t, x, y, sel) {
  const c =
    t === 'plaf'
      ? `${flL(`M${x} ${y}v10`, '#5b6780', 3)}${flC(x, y + 19, 10, '#ffe9a0', 'stroke="#8b93a3" stroke-width="2"')}`
      : t === 'app'
        ? `${flP(`M${x - 10} ${y - 6}h20l5 14h-30z`, '#3a4460')}${flP(`M${x - 13} ${y + 8}h26l6 12h-38z`, '#ffe9a0', 'opacity=".75"')}`
        : t === 'tab'
          ? `${flR(x - 17, y - 24, 34, 52, 4, '#fff', 'stroke="#8b93a3" stroke-width="2"')}${[0, 1, 2].map(i => flR(x - 12, y - 18 + i * 15, 24, 9, 2, '#c3ccd9')).join('')}`
          : `${flR(x - 10, y - 10, 20, 20, 4, '#fff', 'stroke="#7c869a" stroke-width="1.6"')}${
              t === 'inter'
                ? flR(x - 5, y - 6.5, 10, 13, 1.5, '#dfe4ee', 'stroke="#7c869a"')
                : t === 'bp'
                  ? flC(x, y, 5, '#dfe4ee', 'stroke="#7c869a"')
                  : t === 'rj'
                    ? flR(x - 5, y - 4, 10, 8, 1.2, '#39435c')
                    : t === 'det'
                      ? flP(`M${x - 6} ${y + 3}a6 6 0 0 1 12 0z`, '#39435c')
                      : t === 'sc'
                        ? `${flC(x, y, 6, '#39435c')}${flL(`M${x} ${y}v14`, '#39435c', 4)}`
                        : `${flC(x, y, 7, '#e6eaf2', 'stroke="#c3c9d6"')}${flC(x - 2.7, y + 0.8, 1.2, '#14204a')}${flC(x + 2.7, y + 0.8, 1.2, '#14204a')}`
            }`;
  return `${sel ? flC(x, y + (t === 'plaf' ? 14 : 0), 21, 'none', 'class="flm-hl"') : ''}${c}`;
}
/** Meubles et ouvertures, de face. [genre, x, largeur, bas, haut] */
const BO_MEU = {
  plan: (x, y, w, h) =>
    `${flR(x, y, w, h, 2, '#e4e9f1', 'stroke="#aab2c2" stroke-width="1.5"')}${flR(x - 3, y - 4, w + 6, 6, 2, '#6b5444')}${Array.from({ length: Math.round(w / 48) }, (_, i) => flL(`M${x + (i * w) / Math.round(w / 48)} ${y + 5}v${h - 5}`, '#aab2c2', 1.5)).join('')}`,
  evier: (x, y, w, h) =>
    `${flR(x, y - 3, w, 5, 2, '#9aa5b6')}${flL(`M${x + w / 2} ${y - 3}v-20q0 -8 9 -8t9 8v4`, '#7c869a', 4)}`,
  feux: (x, y, w) =>
    `${flR(x, y - 4, w, 4, 1, '#1b2233')}${flR(x + 6, y - 66, w - 12, 9, 2, '#8b93a3', 'opacity=".0"')}`,
  lit: (x, y, w, h) =>
    `${flR(x, y, w, h, 5, '#d8c3a5')}${flR(x, y + h * 0.35, w, h * 0.5, 4, '#7a9cc6')}${flR(x + 6, y + h * 0.16, w * 0.3, h * 0.26, 4, '#fff')}`,
  bureau: (x, y, w, h) =>
    `${flR(x, y, w, 6, 2, '#8a6242')}${flL(`M${x + 6} ${y + 6}v${h - 6}M${x + w - 6} ${y + 6}v${h - 6}`, '#8a6242', 5)}`,
  tele: (x, y, w, h) =>
    `${flR(x, y, w, h, 3, '#8a6242')}${flR(x + w * 0.12, y - w * 0.46, w * 0.76, w * 0.43, 3, '#1b2233')}`,
  baignoire: (x, y, w, h) =>
    `${flP(`M${x} ${y}h${w}v${h * 0.6}q0 ${h * 0.4} -16 ${h * 0.4}h${-(w - 32)}q-16 0 -16 ${-h * 0.4}z`, '#fff', 'stroke="#aab2c2" stroke-width="2"')}${flL(`M${x + 14} ${y}v-16q0 -8 10 -6`, '#7c869a', 4)}`,
  vasque: (x, y, w, h) =>
    `${flR(x, y, w, h, 3, '#c9d3e2', 'stroke="#aab2c2" stroke-width="1.5"')}${flR(x - 2, y - 5, w + 4, 7, 3, '#fff', 'stroke="#aab2c2"')}${flR(x + 5, y - 62, w - 10, 44, 3, '#d5ebf7', 'stroke="#aab2c2" stroke-width="1.5"')}`,
  ll: (x, y, w, h) =>
    `${flR(x, y, w, h, 4, 'url(#gWl)', 'stroke="#aab2c2" stroke-width="1.5"')}${flC(x + w / 2, y + h * 0.58, w * 0.3, '#7e8ba3', 'stroke="#56607a" stroke-width="2"')}`,
  ballon: (x, y, w, h) =>
    `${flR(x, y, w, h, w / 2.4, '#fff', 'stroke="#aab2c2" stroke-width="2"')}${flL(`M${x + w * 0.35} ${y + h}v12M${x + w * 0.65} ${y + h}v12`, '#c8773a', 4)}`,
  rad: (x, y, w, h) =>
    `${flR(x, y, w, h, 4, '#fff', 'stroke="#aab2c2" stroke-width="1.5"')}${Array.from({ length: Math.floor(w / 9) }, (_, i) => flR(x + 4 + i * 9, y + 5, 4, h - 10, 2, '#dfe4ee')).join('')}`,
  armoire: (x, y, w, h) => flR(x, y, w, h, 2, '#b98b63', 'stroke="#8a6242" stroke-width="2"'),
  voiture: (x, y, w, h) =>
    `${flP(`M${x} ${y + h}v${-h * 0.45}l${w * 0.16} ${-h * 0.12}l${w * 0.14} ${-h * 0.43}h${w * 0.42}l${w * 0.16} ${h * 0.45}l${w * 0.12} ${h * 0.1}v${h * 0.45}z`, '#4d8fd6', 'stroke="#24466e" stroke-width="2"')}${flC(x + w * 0.2, y + h, h * 0.19, '#1b2233')}${flC(x + w * 0.8, y + h, h * 0.19, '#1b2233')}`
};
/** Repère du mur : mètres vers écran. */
function boVue(M) {
  const ec = Math.min(336 / M.L, 262 / M.H),
    x0 = 180 - (M.L * ec) / 2,
    sol = 292;
  return {
    ec,
    X: x => x0 + x * ec,
    Y: h => sol - h * ec,
    mx: px => (px - x0) / ec,
    mh: py => (sol - py) / ec,
    sol
  };
}
function boMur(M, V) {
  const { X, Y, ec, sol } = V,
    deh = M.dec === 'dehors';
  let h = `${flR(0, 0, 360, 330, 0, deh ? '#bfe3f7' : '#d9e2ec')}${flR(X(0), Y(M.H), M.L * ec, M.H * ec, 0, deh ? '#eadfc9' : M.dec === 'sdb' ? '#e8f1f5' : M.dec === 'garage' ? '#dcdcd8' : '#f7efe0', 'stroke="#c9b998" stroke-width="2"')}`;
  if (M.dec === 'sdb')
    h += Array.from({ length: 12 }, (_, i) => flL(`M${X(0)} ${Y(i * 0.2)}h${M.L * ec}`, '#d2e0e8', 1)).join(
      ''
    );
  if (!deh) h += flR(X(0), sol - 5, M.L * ec, 5, 0, '#fff');
  h += flR(0, sol, 360, 40, 0, deh ? '#c2b59b' : '#a98a63');
  if (M.por) {
    const [x, w, cote] = M.por;
    h += `${flR(X(x) - 3, Y(2.07), w * ec + 6, 2.07 * ec, 2, '#fff', 'stroke="#c4ccda"')}${flR(X(x), Y(2.04), w * ec, 2.04 * ec, 1, '#b98b63')}${flC(X(cote === 'd' ? x + w - 0.09 : x + 0.09), Y(1), 3.5, '#ffcf1a')}`;
  }
  if (M.fen) {
    const [x, w, a, b] = M.fen;
    h += `${flR(X(x) - 3, Y(b) - 3, w * ec + 6, (b - a) * ec + 6, 2, '#fff', 'stroke="#c4ccda"')}${flR(X(x), Y(b), w * ec, (b - a) * ec, 1, '#a9d3ea')}${flL(`M${X(x + w / 2)} ${Y(b)}V${Y(a)}`, '#fff', 3)}`;
  }
  for (const [t, x, w, a, b] of M.meu || []) h += BO_MEU[t](X(x), Y(b), w * ec, (b - a) * ec);
  return h;
}
/** Règles d'implantation : chacune renvoie un message si elle n'est pas respectée. */
const BO_RG = {
  h: (a, b, m) => i => (i.h < a - 0.001 || i.h > b + 0.001 ? m : ''),
  pres: (d, m) => (i, M) => {
    // interrupteur : à côté de la porte, côté poignée
    const [x, w, c] = M.por,
      q = c === 'd' ? i.x - (x + w) : x - i.x;
    return q < 0.05 || q > d ? m : '';
  },
  loin: (t, d, m) => (i, M) => {
    const z = (M.meu || []).filter(q => q[0] === t);
    return z.some(([, x, w]) => i.x > x - d && i.x < x + w + d) ? m : '';
  },
  sur: (t, m) => (i, M) => {
    const z = (M.meu || []).filter(q => q[0] === t);
    return z.some(([, x, w]) => i.x >= x - 0.02 && i.x <= x + w + 0.02) ? '' : m;
  },
  vol: (d, m) => (i, M) => {
    // salle de bains : distance à la baignoire ou à la douche
    const z = (M.meu || []).filter(q => q[0] === 'baignoire');
    return i.h < 2.25 && z.some(([, x, w]) => i.x > x - d && i.x < x + w + d) ? m : '';
  }
};
/** Poste : placer l'appareillage sur le mur. */
function boImpl(J, fin) {
  const M = J.M,
    V = boVue(M),
    I = M.it.map(i => ({ ...i })),
    cote = M.dec === 'dehors' ? 'dehors' : '';
  let sel = 0,
    err = 0,
    vu = null;
  boCadre(J, { t: 'Implantation', h: 330 });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 360 330');
  svg.setAttribute('class', 'bo-mur');
  $('#bsc').append(svg);
  const fond = boMur(M, V);
  const dess = () => {
    const s = I[sel],
      X = V.X(s.x),
      Y = V.Y(s.h);
    svg.innerHTML = `${fond}${(M.ex || []).map(e => boItem(e[0], V.X(e[1]), V.Y(e[2]))).join('')}<g>${flL(`M${X} ${V.sol}V${Y}`, '#c62828', 1.6, 'stroke-dasharray="4 4"')}${flR(X + (X > 300 ? -64 : 14), Math.min(V.sol - 24, (V.sol + Y) / 2 - 11), 50, 22, 6, '#c62828')}${flT(X + (X > 300 ? -39 : 39), Math.min(V.sol - 24, (V.sol + Y) / 2 - 11) + 15.5, fr(s.h, 2) + ' m', 12.5, { c: '#fff' })}</g>${I.map((i, k) => `${boItem(i.t, V.X(i.x), V.Y(i.h), k === sel)}${vu ? (vu[k] ? `${flC(V.X(i.x) + 12, V.Y(i.h) - 12, 7, '#e53935', 'stroke="#fff" stroke-width="1.5"')}${flT(V.X(i.x) + 12, V.Y(i.h) - 8, '!', 11, { c: '#fff' })}` : `${flC(V.X(i.x) + 12, V.Y(i.h) - 12, 7, '#1f9d55', 'stroke="#fff" stroke-width="1.5"')}${flL(`M${V.X(i.x) + 9} ${V.Y(i.h) - 12}l2.4 2.4l4 -4.6`, '#fff', 2)}`) : ''}`).join('')}`;
  };
  const pan = () => {
    const E = vu ? vu.map((m, k) => [m, k]).filter(q => q[0]) : [];
    boPa(
      `<p class="bo-cons">${boTx(M.q || 'Fais glisser chaque appareil à sa place, puis vérifie.')}</p><div class="bo-its">${I.map((i, k) => `<button data-k="${k}" class="${k === sel ? 'on' : ''}${vu ? (vu[k] ? ' ko' : ' ok') : ''}">${boSvg(boItem(i.t, 20, i.t === 'plaf' ? 8 : 20), 40, 40)}<span>${esc(i.n)}</span></button>`).join('')}</div>${E.map(([m]) => `<div class="bo-fb ko"><p>${boTx(m)}</p></div>`).join('')}<button class="btn y bo-go" id="bgo">${vu && !E.length ? 'Tracer' : 'Vérifier l’implantation'}</button>`
    );
    $$('[data-k]').forEach(b => (b.onclick = () => ((sel = +b.dataset.k), dess(), pan())));
    $('#bgo').onclick = () => {
      if (vu && !E.length) {
        J.pos = I.map(i => ({ t: i.t, n: i.n, x: i.x, h: i.h }));
        return fin({
          n: Math.max(0.2, 1 - err * 0.2),
          h: err,
          x: err ? ['Implantation reprise avant de percer.'] : []
        });
      }
      vu = I.map(i => {
        for (const r of i.r) {
          const m = r(i, M);
          if (m) return m;
        }
        const dans = (x, w) => i.x > x - 0.05 && i.x < x + w + 0.05;
        if (i.t !== 'plaf' && M.por && i.h < 2.1 && dans(M.por[0], M.por[1])) return 'C’est la porte.';
        if (
          i.t !== 'plaf' &&
          M.fen &&
          i.h > M.fen[2] - 0.05 &&
          i.h < M.fen[3] + 0.05 &&
          dans(M.fen[0], M.fen[1])
        )
          return 'C’est la fenêtre.';
        return '';
      });
      // deux appareils l'un sur l'autre
      I.forEach((a, k) =>
        I.forEach((b, j) => {
          if (j < k && !vu[k] && a.t !== 'plaf' && Math.abs(a.x - b.x) < 0.1 && Math.abs(a.h - b.h) < 0.1)
            vu[k] = 'Deux appareils au même endroit.';
        })
      );
      const n = vu.filter(Boolean).length;
      vu.forEach(
        (m, k) => m && prFaute('pose', { p: 'Implantation', q: `Placer : ${I[k].n.toLowerCase()}`, x: m })
      );
      err += n;
      if (n) sel = vu.findIndex(Boolean);
      fxSound(n ? 'ko' : 'ok');
      dess();
      pan();
    };
  };
  let tire = null;
  const pt = e => {
    const r = svg.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 360, ((e.clientY - r.top) / r.height) * 330];
  };
  svg.onpointerdown = e => {
    const [x, y] = pt(e),
      d = I.map((i, k) => [Math.hypot(V.X(i.x) - x, V.Y(i.h) - y), k]).sort((a, b) => a[0] - b[0])[0];
    if (d[0] > 44) return;
    sel = d[1];
    tire = [I[sel].x - V.mx(x), I[sel].h - V.mh(y)];
    svg.setPointerCapture(e.pointerId);
    vu = null;
    dess();
    pan();
  };
  svg.onpointermove = e => {
    if (!tire) return;
    const [x, y] = pt(e),
      i = I[sel],
      q = v => Math.round(v * 20) / 20;
    i.x = Math.max(0.1, Math.min(M.L - 0.1, q(V.mx(x) + tire[0])));
    if (i.t !== 'plaf') i.h = Math.max(0.05, Math.min(M.H - 0.1, q(V.mh(y) + tire[1])));
    dess();
  };
  svg.onpointerup = svg.onpointercancel = () => (tire = null);
  dess();
  pan();
  return cote;
}

/** Poste : tracer les gaines, du départ à chaque appareil. */
function boPassage(J, fin) {
  const M = J.M,
    V = boVue(M),
    D = (J.pos || M.it).map(i => ({ ...i, h: i.t === 'plaf' ? M.H : i.h })),
    S0 = M.dep, // [x, h, nom]
    G = [], // segments [x1, h1, x2, h2]
    pris = new Set();
  let cur = [S0[0], S0[1]],
    err = 0,
    msg = null,
    H = [];
  boCadre(J, { t: 'Passage des gaines', h: 330 });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 360 330');
  svg.setAttribute('class', 'bo-mur');
  $('#bsc').append(svg);
  const fond = boMur(M, V),
    long = () => G.reduce((a, [x, y, z, t]) => a + Math.abs(z - x) + Math.abs(t - y), 0),
    // longueur d'un tracé de métier : par le plafond, ou par la plinthe quand aucune porte ne coupe
    ref = (() => {
      const xs = [...D.map(d => d.x), S0[0]],
        a = Math.min(...xs),
        b = Math.max(...xs),
        f = z => Math.abs(S0[1] - z) + (b - a) + D.reduce((q, d) => q + Math.abs(d.h - z), 0),
        bas = M.por && M.por[0] < b && M.por[0] + M.por[1] > a;
      return Math.min(f(M.H - 0.1), bas ? 99 : f(0.15));
    })();
  const dess = () => {
    const d = G.map(([a, b, c, e]) => `M${V.X(a)} ${V.Y(b)}L${V.X(c)} ${V.Y(e)}`).join('');
    svg.innerHTML = `${fond}${d ? `${flL(d, '#4a5262', 9)}${flL(d, '#8b95a9', 8, 'stroke-dasharray="2 3" opacity=".7" style="stroke-linecap:butt"')}` : ''}${(M.ex || []).map(e => boItem(e[0], V.X(e[1]), V.Y(e[2]))).join('')}${S0[2] === 'tab' ? boItem('tab', V.X(S0[0]), V.Y(S0[1])) : flC(V.X(S0[0]), V.Y(S0[1]), 8, '#4a5262', 'stroke="#fff" stroke-width="2"')}${D.map((q, i) => boItem(q.t, V.X(q.x), V.Y(q.h), !pris.has(i))).join('')}<circle cx="${V.X(cur[0])}" cy="${V.Y(cur[1])}" r="7" fill="#ffcf1a" stroke="#14204a" stroke-width="3" class="bo-cur"/>`;
  };
  const pan = () => {
    const n = D.length - pris.size;
    boPa(
      `<p class="bo-cons">${n ? 'Touche le mur : la gaine avance *à l’horizontale ou à la verticale* jusque-là. Touche une gaine posée pour repartir de cet endroit.'.replace(/\*(.+?)\*/g, '<b>$1</b>') : 'Tous les appareils sont reliés.'}</p><div class="bo-met"><span><b>${fr(long(), 1)} m</b> de gaine</span><span><b>${n}</b> à relier</span></div>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<div class="bo-2"><button class="btn" id="bun"${G.length ? '' : ' disabled'}>Effacer</button><button class="btn y" id="bgo"${n ? ' disabled' : ''}>Valider le tracé</button></div>`
    );
    $('#bun').onclick = () => {
      const q = H.pop();
      if (!q) return;
      G.length = q.g;
      cur = q.c;
      pris.clear();
      q.p.forEach(x => pris.add(x));
      msg = null;
      dess();
      pan();
    };
    $('#bgo').onclick = () => {
      const k = long() / ref,
        E = [];
      for (const [x1, y1, x2, y2] of G) {
        const [a, b] = [Math.min(x1, x2), Math.max(x1, x2)],
          [c, e] = [Math.min(y1, y2), Math.max(y1, y2)],
          dans = (x, w, h0, h1) => b > x + 0.03 && a < x + w - 0.03 && e > h0 + 0.02 && c < h1 - 0.02;
        if (M.por && dans(M.por[0], M.por[1], 0, 2.05))
          E.push('Une gaine traverse la porte. On passe *au-dessus*, ou de l’autre côté.');
        if (M.fen && dans(M.fen[0], M.fen[1], M.fen[2], M.fen[3])) E.push('Une gaine traverse la fenêtre.');
        if (y1 === y2 && b - a > 0.25 && y1 > 0.55 && y1 < M.H - 0.5) {
          const ali =
            D.some(d => Math.abs(d.x - a) < 0.08 && Math.abs(d.h - y1) < 0.08) &&
            D.some(d => Math.abs(d.x - b) < 0.08 && Math.abs(d.h - y1) < 0.08);
          if (!ali)
            E.push(
              'Une gaine court *à mi-hauteur* sans raison : quelqu’un y plantera une vis. On circule en haut ou en bas du mur, et on descend à la verticale de l’appareil.'
            );
        }
      }
      if (!E.length && k > 1.45)
        E.push(
          `Ça marche, mais tu poses ${fr(long(), 1)} mètres là où ${fr(ref, 1)} suffisent. Regroupe les trajets.`
        );
      if (E.length) {
        err++;
        msg = E[0];
        prFaute('pose', { p: 'Passage des gaines', q: 'Le tracé des gaines', x: msg });
        fxSound('ko');
        return pan();
      }
      fxSound('ok');
      J.m = long();
      fin({
        n: Math.max(0.3, 1 - err * 0.2 - Math.max(0, k - 1.12) * 0.6),
        h: err,
        x: k < 1.08 ? ['Tracé au plus court.'] : []
      });
    };
  };
  svg.onclick = ev => {
    const r = svg.getBoundingClientRect();
    let x = V.mx(((ev.clientX - r.left) / r.width) * 360),
      h = V.mh(((ev.clientY - r.top) / r.height) * 330);
    if (pris.size === D.length) return;
    x = Math.max(0.05, Math.min(M.L - 0.05, x));
    h = Math.max(0.05, Math.min(M.H, h));
    // repartir d'une gaine déjà posée
    const pr = G.map(([a, b, c, e]) => {
        const px = Math.max(Math.min(a, c), Math.min(Math.max(a, c), x)),
          py = Math.max(Math.min(b, e), Math.min(Math.max(b, e), h));
        return [Math.hypot(px - x, py - h), px, py];
      }).sort((a, b) => a[0] - b[0])[0],
      dv = D.map((d, i) => [Math.hypot(d.x - x, d.h - h), i]).sort((a, b) => a[0] - b[0])[0];
    H.push({ g: G.length, c: cur, p: [...pris] });
    if (H.length > 60) H.shift();
    msg = null;
    if (dv[0] > 0.22 && pr && pr[0] < 0.1 && Math.hypot(cur[0] - x, cur[1] - h) > 0.2) {
      cur = [pr[1], pr[2]];
      fxSound('tick');
      dess();
      return pan();
    }
    if (dv[0] < 0.24) [x, h] = [D[dv[1]].x, D[dv[1]].h];
    const dx = x - cur[0],
      dy = h - cur[1],
      hz = Math.abs(dx) > Math.abs(dy),
      // on s'aligne sur un appareil proche dans la direction suivie
      al =
        dv[0] < 0.24
          ? D[dv[1]]
          : D.filter(d => (hz ? Math.abs(d.x - x) < 0.14 : Math.abs(d.h - h) < 0.14)).sort(
              (a, b) => Math.hypot(a.x - x, a.h - h) - Math.hypot(b.x - x, b.h - h)
            )[0],
      nx = hz ? (al ? al.x : Math.round(x * 20) / 20) : cur[0],
      nh = hz ? cur[1] : al ? al.h : Math.round(Math.min(h, M.H - 0.02) * 20) / 20;
    if (Math.abs(nx - cur[0]) + Math.abs(nh - cur[1]) < 0.03) return H.pop();
    const [ox, oh] = cur;
    G.push([cur[0], cur[1], nx, nh]);
    // arrivée exacte sur un appareil : décalage de moins de 14 cm rattrapé par un petit coude
    cur = [nx, nh];
    D.forEach((d, i) => {
      if (
        !pris.has(i) &&
        // la gaine arrive à la boîte, ou passe par elle
        d.x > Math.min(ox, nx) - 0.05 &&
        d.x < Math.max(ox, nx) + 0.05 &&
        ((d.h > Math.min(oh, nh) - 0.06 && d.h < Math.max(oh, nh) + 0.06) ||
          (d.t === 'plaf' && Math.max(oh, nh) > M.H - 0.18))
      ) {
        pris.add(i);
        fxSound('pop');
      }
    });
    fxSound('tick');
    dess();
    pan();
  };
  dess();
  pan();
}

/** Poste : quels conducteurs, quelle gaine ? J.fils = [{ n, f: ['L', …], s }] */
function boFils(J, fin) {
  const L = J.fils;
  let k = 0,
    err = 0,
    C = new Set(),
    g = 0,
    msg = null,
    et = 0;
  const F = [...new Set([...L.flatMap(q => q.f), 'L', 'N', 'T', ...(J.leur || ['R'])])].sort(
    (a, b) => Object.keys(PF_FIL).indexOf(a) - Object.keys(PF_FIL).indexOf(b)
  );
  boCadre(J, { t: 'Fils et gaines', h: 200 });
  const dess = () => {
    const f = [...C],
      s = L[k].s,
      r = g || 20;
    // coupe de la gaine, à l'échelle
    const R0 = r * 4,
      ri2 = (r / 2 - 2.35) * 8,
      d = s === 2.5 ? 3.9 * 8 : s === 6 ? 5.4 * 8 : 3.3 * 8,
      pos = f.map((_, i) => {
        const n = f.length;
        if (n === 1) return [0, ri2 - d / 2];
        const a = Math.PI / 2 + (i - (n - 1) / 2) * Math.min(1.1, (d * 1.04) / Math.max(8, ri2 - d / 2)),
          q = n > 5 && i % 2 ? ri2 - d * 1.5 : ri2 - d / 2;
        return [Math.cos(a) * q, Math.sin(a) * q];
      });
    $('#bsc').innerHTML = boSvg(
      `${flR(0, 0, 360, 200, 0, '#cbd8e4')}<g transform="translate(104,100)">${flC(0, 0, R0, '#4a5262')}${flC(0, 0, ri2, '#e9eff7')}${pos.map(([x, y], i) => `${flC(bacN2(x), bacN2(y), d / 2, f[i] === 'T' ? '#58b947' : PF_FIL[f[i]][1], 'stroke="#14204a" stroke-width="1.5"')}${f[i] === 'T' ? flL(`M${bacN2(x - d / 2.6)} ${bacN2(y + d / 3)}L${bacN2(x + d / 2.6)} ${bacN2(y - d / 3)}`, '#ffe14a', 5) : ''}${flC(bacN2(x), bacN2(y), d * (s === 2.5 ? 0.23 : s === 6 ? 0.26 : 0.21), '#d98849')}`).join('')}</g>${flT(236, 66, `${f.length} fil${f.length > 1 ? 's' : ''}`, 24, { a: 'start' })}${flT(236, 92, `de ${fr(s)} mm²`, 16, { a: 'start', c: '#4b5a78' })}${flT(236, 122, g ? `gaine de ${g}` : 'gaine ?', 18, { a: 'start' })}${et && g ? flT(236, 146, f.length * PF_SEC[s] <= PF_ICTA.find(q => q[0] === g)[1] ? 'un tiers rempli au plus' : 'trop remplie', 13, { a: 'start', c: '#4b5a78' }) : ''}`,
      360,
      200
    );
    boPa(
      `<h2 class="bo-q">${boTx(L[k].n)}</h2>${
        et === 0
          ? `<div class="pf-f">${F.map(w => `<button data-w="${w}" aria-pressed="${C.has(w)}" style="--q:${w === 'T' ? 'repeating-linear-gradient(45deg,#3f9a3a 0 7px,#ffe14a 7px 14px)' : PF_FIL[w][1]}"><i></i>${PF_FIL[w][0]}</button>`).join('')}</div>`
          : `<p class="bo-cons">Les fils ne remplissent qu’<b>un tiers</b> de la gaine. Quel diamètre ?</p><div class="bo-3">${PF_ICTA.map(q => `<button data-g="${q[0]}" class="${g === q[0] ? 'on' : ''}">${q[0]} mm</button>`).join('')}</div>`
      }${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<button class="btn y bo-go" id="bgo"${(et ? !g : !C.size) ? ' disabled' : ''}>${et ? 'Tirer les fils' : 'Vérifier les fils'}</button>`
    );
    $$('[data-w]').forEach(
      b =>
        (b.onclick = () => (
          C.has(b.dataset.w) ? C.delete(b.dataset.w) : C.add(b.dataset.w),
          (msg = null),
          fxSound('tick'),
          dess()
        ))
    );
    $$('[data-g]').forEach(
      b => (b.onclick = () => ((g = +b.dataset.g), (msg = null), fxSound('tick'), dess()))
    );
    $('#bgo').onclick = () => {
      const q = L[k];
      if (!et) {
        const tr = [...C].find(w => !q.f.includes(w)),
          ma = q.f.find(w => !C.has(w));
        if (tr || ma) {
          err++;
          fxSound('ko');
          msg = tr
            ? `${PF_FIL[tr][0]} : ce fil n’a rien à faire ici. ${q.x || ''}`
            : `Il manque : ${PF_FIL[ma][0].toLowerCase()}. ${q.x || ''}`;
          prFaute('pose', {
            p: 'Fils et gaines',
            q: q.n,
            toi: [...C].map(w => PF_FIL[w][0].toLowerCase()).join(', '),
            b: q.f.map(w => PF_FIL[w][0].toLowerCase()).join(', '),
            x: q.x || ''
          });
          return dess();
        }
        et = 1;
        g = 0;
        msg = null;
        fxSound('ok');
        return dess();
      }
      const n = q.f.length,
        b = pfGaine(n, q.s);
      if (g !== b) {
        err++;
        fxSound('ko');
        msg =
          g < b
            ? `${n} fils de ${fr(q.s)} mm² occupent ${fr(rd(n * PF_SEC[q.s], 0))} mm². Une gaine de ${g} n’en accepte que ${PF_ICTA.find(z => z[0] === g)[1]} : ça ne passera pas, ou ça chauffera.`
            : `Elle conviendrait, mais une gaine de ${b} suffit : ${n} fils de ${fr(q.s)} mm² occupent ${fr(rd(n * PF_SEC[q.s], 0))} mm² sur les ${PF_ICTA.find(z => z[0] === b)[1]} permis.`;
        prFaute('pose', {
          p: 'Fils et gaines',
          q: `Gaine pour ${n} fils de ${fr(q.s)} mm²`,
          toi: `${g} mm`,
          b: `${b} mm`,
          x: msg
        });
        return dess();
      }
      fxSound('ok');
      k++;
      if (k >= L.length) return fin({ n: Math.max(0.3, 1 - err * 0.15), h: err > 1 ? 1 : 0, x: [] });
      C = new Set();
      et = 0;
      g = 0;
      msg = null;
      dess();
    };
  };
  dess();
}

/** Poste : raccorder. J.brn = { t, b: [[borne, fil attendu]], f: [fils], mm: longueur à dénuder, s: section } */
function boBornes(J, fin) {
  const B = J.brn,
    P = {},
    X = B.b.map((_, i) => 180 + (i - (B.b.length - 1) / 2) * Math.min(84, 290 / B.b.length)),
    FI = shuf([...B.f]);
  let sel = null,
    et = 0,
    mm = 6,
    err = 0,
    msg = null;
  const nm = w =>
      ({
        L: 'phase',
        N: 'neutre',
        T: 'terre',
        R: 'retour lampe',
        V: 'navette',
        W: 'navette 2',
        M: 'montée',
        D: 'descente',
        FP: 'fil pilote',
        L2: 'phase 2',
        L3: 'phase 3',
        C: 'commande'
      })[w] || w,
    col = w =>
      ({
        L: FLC.L,
        N: FLC.N,
        T: 'T',
        R: '#f57c00',
        V: '#f57c00',
        W: '#f7a440',
        M: '#1b2136',
        D: FLC.L,
        FP: '#22262e',
        L2: '#1b2136',
        L3: '#8d96a6',
        C: '#7a3fb0'
      })[w];
  boCadre(J, { t: 'Raccordement', h: 270 });
  const sc = () => {
    const q = Math.max(4, mm) * 3.2;
    $('#bsc').innerHTML = boSvg(
      et === 0
        ? `${flR(0, 0, 360, 270, 0, '#cbd8e4')}${flR(26, 26, 308, 130, 18, '#0a1230', 'opacity=".16" transform="translate(3,6)"')}${flR(26, 26, 308, 130, 18, 'url(#gPl)', 'stroke="#b9bfcc" stroke-width="2"')}${flT(180, 50, B.t, 14)}${B.b
            .map(
              ([n], i) =>
                `<g data-b="${i}" role="button">${flR(X[i] - 34, 56, 68, 200, 0, 'transparent')}${P[i] != null ? flFil(`M${X[i]} 280V130`, col(P[i]), 12) : ''}${flR(X[i] - 21, 98, 42, 30, 5, 'url(#gBb)', 'stroke="#8f6a22" stroke-width="1.5"')}${flVis(X[i], 90, 13)}${flT(X[i], 74, n, n.length > 3 ? 11 : 15)}${P[i] == null ? `<rect x="${X[i] - 15}" y="134" width="30" height="16" rx="5" fill="none" stroke="#2457c5" stroke-width="2" stroke-dasharray="4 3" class="${sel ? 'flm-cl' : ''}"/>` : ''}</g>`
            )
            .join('')}`
        : `${flR(0, 0, 360, 270, 0, '#cbd8e4')}<g transform="translate(0,14)">${flFil('M-10 118H190', FLC.L, 34)}${flL(`M196 118H${196 + q}`, '#d98849', 18)}${flR(196, 160, 150, 26, 4, '#fff', 'stroke="#8b93a3"')}${Array.from({ length: 21 }, (_, i) => flL(`M${196 + i * 6.4} 160v${i % 5 ? 7 : 13}`, '#14204a', 1.3)).join('')}${[0, 10, 20, 30, 40].map(v => flT(196 + v * 3.2, 183, v, 10)).join('')}${flL(`M${196 + q} 90V160`, '#c62828', 2, 'stroke-dasharray="4 3"')}${flR(196 + q - 26, 62, 52, 26, 7, '#c62828')}${flT(196 + q, 80, mm + ' mm', 14, { c: '#fff' })}${flT(96, 78, `${fr(B.s)} mm²`, 15)}</g>`,
      360,
      270
    );
    if (et === 0)
      $$('[data-b]').forEach(
        b =>
          (b.onclick = () => {
            const i = +b.dataset.b;
            if (P[i] != null) {
              FI.push(P[i]);
              delete P[i];
            } else if (sel != null) {
              P[i] = FI.splice(sel, 1)[0];
              sel = null;
              fxSound('pop');
            }
            msg = null;
            dess();
          })
      );
  };
  const dess = () => {
    sc();
    const plein = B.b.every((_, i) => P[i] != null);
    boPa(
      et === 0
        ? `<p class="bo-cons">${boTx(B.q || 'Choisis un fil, puis touche sa borne.')}</p><div class="bo-fi">${FI.map((w, i) => `<button data-f="${i}" class="${sel === i ? 'on' : ''}"><i style="--q:${col(w) === 'T' ? 'repeating-linear-gradient(45deg,#3f9a3a 0 7px,#ffe14a 7px 14px)' : col(w)}"></i>${nm(w)}</button>`).join('')}</div>${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<button class="btn y bo-go" id="bgo"${plein ? '' : ' disabled'}>Contrôler avant de serrer</button>`
        : `<p class="bo-cons">Au dos de l’appareil est gravé : <b>dénuder ${B.mm} mm</b>. Règle ta pince.</p><input type="range" class="bo-ra" id="bra" min="4" max="24" value="${mm}" aria-label="Longueur dénudée">${msg ? `<div class="bo-fb ko"><p>${boTx(msg)}</p></div>` : ''}<button class="btn y bo-go" id="bgo">Raccorder et tirer dessus</button>`
    );
    $$('[data-f]').forEach(
      b => (b.onclick = () => ((sel = sel === +b.dataset.f ? null : +b.dataset.f), fxSound('tick'), dess()))
    );
    if ($('#bra'))
      $('#bra').oninput = e => {
        mm = +e.target.value;
        sc();
      };
    $('#bgo').onclick = () => {
      if (et === 0) {
        const f = B.b.findIndex(([, w], i) => (Array.isArray(w) ? !w.includes(P[i]) : P[i] !== w));
        if (f >= 0) {
          err++;
          fxSound('ko');
          msg = `Borne *${B.b[f][0]}* : ${nm(P[f])} n’est pas le bon fil. ${B.x || 'Phase sur L, neutre sur N, vert-jaune sur la terre.'}`;
          prFaute('cab', {
            p: 'Raccordement',
            q: `${B.t || 'Bornier'}, borne ${B.b[f][0]}`,
            toi: nm(P[f]),
            b: [].concat(B.b[f][1]).map(nm).join(' ou '),
            x: B.x || ''
          });
          FI.push(P[f]);
          delete P[f];
          return dess();
        }
        et = 1;
        msg = null;
        fxSound('ok');
        return dess();
      }
      const d = mm - B.mm;
      if (Math.abs(d) > 1) {
        err++;
        fxSound('ko');
        msg =
          d > 0
            ? 'Trop long : du *cuivre nu dépasse* de la borne. Un doigt ou un autre fil peut le toucher.'
            : 'Trop court : la vis serre *l’isolant*. Ça tient aujourd’hui, ça chauffe demain.';
        prFaute('cab', {
          p: 'Raccordement',
          q: 'Dénuder le fil',
          toi: `${mm} mm`,
          b: `${B.mm} mm, gravés au dos de l’appareil`,
          x: msg
        });
        return dess();
      }
      fxSound('win');
      fin({ n: Math.max(0.3, 1 - err * 0.15), h: err > 2 ? 1 : 0, x: [] });
    };
  };
  dess();
}
