/**
 * Jeux sans fin de l'espace Détente
 *
 * Coupe-Jus est dans 48_coupe_jus.js.
 * Tout s'allume : tourner les fils jusqu'à relier toutes les lampes à la source (grilles générées sans fin).
 * Grosse section est dans 49_grosse_section.js.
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
