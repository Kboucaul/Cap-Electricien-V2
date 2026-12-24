/**
 * Bac à sable — cheminement des fils
 *
 * Deux façons de poser les fils :
 *  - rangés : chaque fil suit des lignes droites et contourne les appareils, comme dans un tableau
 *    peigné (recherche du plus court chemin sur une grille, en évitant les appareils et les autres fils) ;
 *  - souples : une courbe directe d'une borne à l'autre.
 * La longueur électrique d'un fil reste celle de sa fiche : le dessin ne change pas le calcul.
 */

const BAC_PAS = 12; // pas de la grille
const BAC_TOUR = 2.6; // coût d'un virage (en pas)

// chemins rangés pour tous les fils ; cache = { obs, m: Map(id du fil → { key, pts, cells }) }
function bacRoutes(B, cache) {
  const D = B.devs.map(d => ({ d, g: bacG(d) })),
    obs = D.map(({ d, g }) => `${d.id}:${d.x},${d.y},${g.w}`).join('|');
  if (cache.obs !== obs) {
    cache.obs = obs;
    cache.m = new Map();
  }
  const ends = B.wires.map(w => [bacEndPos(B, w, 'a'), bacEndPos(B, w, 'b')]),
    keyOf = ([A, Z]) => `${A.x},${A.y},${A.s};${Z.x},${Z.y},${Z.s}`,
    ids = new Set(B.wires.map(w => w.id)),
    todo = [];
  for (const id of [...cache.m.keys()]) if (!ids.has(id)) cache.m.delete(id);
  B.wires.forEach((w, i) => {
    const c = cache.m.get(w.id),
      key = keyOf(ends[i]);
    if (!c || c.key !== key) (cache.m.delete(w.id), todo.push({ w, i, key }));
  });
  if (!todo.length) return cache.m;
  // zone de travail
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  const inc = (x, y) => {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  };
  for (const { d, g } of D) (inc(d.x, d.y), inc(d.x + g.w, d.y + g.h));
  for (const [A, Z] of ends) (inc(A.x, A.y), inc(Z.x, Z.y));
  const P = BAC_PAS,
    M = 9 * P;
  x0 = Math.floor((x0 - M) / P) * P;
  y0 = Math.floor((y0 - M) / P) * P;
  const C = Math.ceil((x1 + M - x0) / P) + 1,
    L = Math.ceil((y1 + M - y0) / P) + 1,
    N = C * L;
  if (N > 60000) return cache.m; // plan immense : les fils sans chemin restent souples
  const blk = new Uint8Array(N),
    use = [new Uint8Array(N), new Uint8Array(N)]; // 0 : horizontal, 1 : vertical
  for (const { d, g } of D) {
    const c0 = Math.ceil((d.x - 7 - x0) / P),
      c1 = Math.floor((d.x + g.w + 7 - x0) / P),
      l0 = Math.ceil((d.y - 7 - y0) / P),
      l1 = Math.floor((d.y + g.h + 7 - y0) / P);
    for (let l = Math.max(0, l0); l <= Math.min(L - 1, l1); l++)
      for (let c = Math.max(0, c0); c <= Math.min(C - 1, c1); c++) blk[l * C + c] = 1;
  }
  const mark = cells => {
    for (const [n, ax] of cells) if (use[ax][n] < 250) use[ax][n]++;
  };
  for (const c of cache.m.values()) {
    if (c.C === C && c.x0 === x0 && c.y0 === y0) mark(c.cells);
    else
      mark(
        c.cells
          .map(([n, ax]) => {
            const cx = Math.round((c.x0 + (n % c.C) * P - x0) / P),
              cl = Math.round((c.y0 + Math.floor(n / c.C) * P - y0) / P);
            return cx >= 0 && cx < C && cl >= 0 && cl < L ? [cl * C + cx, ax] : null;
          })
          .filter(Boolean)
      );
  }
  const at = E => {
    const c = Math.max(0, Math.min(C - 1, Math.round((E.x - x0) / P)));
    let l;
    if (!E.s) l = Math.round((E.y - y0) / P);
    else {
      const edge = E.y + E.s * (BAC_BY + 9);
      l = E.s > 0 ? Math.ceil((edge - y0) / P) : Math.floor((edge - y0) / P);
    }
    return { c, l: Math.max(0, Math.min(L - 1, l)) };
  };
  // les fils courts d'abord : ils prennent les couloirs les plus directs
  todo.sort((a, b) => {
    const q = ({ i }) => Math.abs(ends[i][0].x - ends[i][1].x) + Math.abs(ends[i][0].y - ends[i][1].y);
    return q(a) - q(b);
  });
  const best = new Float32Array(N * 2),
    from = new Int32Array(N * 2);
  for (const { w, i, key } of todo) {
    const [A, Z] = ends[i],
      a = at(A),
      z = at(Z),
      goal = z.l * C + z.c;
    best.fill(Infinity);
    from.fill(-1);
    // tas binaire (coût estimé, état)
    const hp = [],
      push = (f, s) => {
        let k = hp.length;
        hp.push([f, s]);
        while (k) {
          const u = (k - 1) >> 1;
          if (hp[u][0] <= hp[k][0]) break;
          [hp[u], hp[k]] = [hp[k], hp[u]];
          k = u;
        }
      },
      popMin = () => {
        const r = hp[0],
          e = hp.pop();
        if (hp.length) {
          hp[0] = e;
          let k = 0;
          for (;;) {
            let m = k;
            const l = 2 * k + 1;
            if (l < hp.length && hp[l][0] < hp[m][0]) m = l;
            if (l + 1 < hp.length && hp[l + 1][0] < hp[m][0]) m = l + 1;
            if (m === k) break;
            [hp[m], hp[k]] = [hp[k], hp[m]];
            k = m;
          }
        }
        return r;
      };
    const h = n => Math.abs((n % C) - z.c) + Math.abs(Math.floor(n / C) - z.l),
      s0 = a.l * C + a.c;
    for (const ax of A.s ? [1] : [0, 1]) {
      best[s0 * 2 + ax] = 0;
      push(h(s0), s0 * 2 + ax);
    }
    let end = -1;
    while (hp.length) {
      const [, s] = popMin(),
        n = s >> 1,
        ax = s & 1,
        g = best[s];
      if (n === goal && (!Z.s || ax === 1)) {
        end = s;
        break;
      }
      const c = n % C,
        l = (n - c) / C;
      // virage sur place
      const t = n * 2 + (1 - ax),
        gt = g + BAC_TOUR + (use[0][n] + use[1][n] ? 3 : 0);
      if (gt < best[t]) {
        best[t] = gt;
        from[t] = s;
        push(gt + h(n), t);
      }
      for (const dir of [-1, 1]) {
        const c2 = ax ? c : c + dir,
          l2 = ax ? l + dir : l;
        if (c2 < 0 || l2 < 0 || c2 >= C || l2 >= L) continue;
        const n2 = l2 * C + c2,
          t2 = n2 * 2 + ax,
          g2 = g + 1 + (blk[n2] ? 45 : 0) + Math.min(4, use[ax][n2]) * 7 + Math.min(3, use[1 - ax][n2]) * 0.9;
        if (g2 < best[t2]) {
          best[t2] = g2;
          from[t2] = s;
          push(g2 + h(n2), t2);
        }
      }
    }
    if (end < 0) continue;
    const seq = [];
    for (let s = end; s >= 0; s = from[s]) seq.push(s);
    seq.reverse();
    const cells = seq.map(s => [s >> 1, s & 1]);
    mark(cells);
    cache.m.set(w.id, { key, cells, C, x0, y0, pts: bacCoins(seq, A, Z, C, x0, y0) });
  }
  return cache.m;
}

// du chemin sur la grille aux points d'angle, recalés sur l'axe exact des bornes
function bacCoins(seq, A, Z, C, x0, y0) {
  const Q = [];
  for (const s of seq) {
    const n = s >> 1,
      p = { x: x0 + (n % C) * BAC_PAS, y: y0 + Math.floor(n / C) * BAC_PAS };
    const u = Q[Q.length - 1];
    if (u && u.x === p.x && u.y === p.y) continue;
    const v = Q[Q.length - 2];
    if (u && v && ((u.x === v.x && p.x === u.x) || (u.y === v.y && p.y === u.y))) Q[Q.length - 1] = p;
    else Q.push(p);
  }
  if (Q.length === 1) Q.push({ ...Q[0] });
  const n = Q.length,
    vert = (p, q) => p.x === q.x && (p.y !== q.y || n === 2);
  if (n === 2 && vert(Q[0], Q[1])) {
    // tronçon unique : petit décroché à mi-hauteur si les bornes ne sont pas alignées
    if (Math.abs(A.x - Z.x) < 0.5) return [A, Z];
    const m = (Q[0].y + Q[1].y) / 2;
    return [A, { x: A.x, y: m }, { x: Z.x, y: m }, Z];
  }
  const v0 = vert(Q[0], Q[1]),
    v1 = vert(Q[n - 2], Q[n - 1]);
  if (v0) Q[1] = { x: A.x, y: Q[1].y };
  Q[0] = { x: A.x, y: Q[0].y };
  if (v1) Q[n - 2] = { x: Z.x, y: Q[n - 2].y };
  Q[n - 1] = { x: Z.x, y: Q[n - 1].y };
  const out = [A];
  for (const p of [...Q, Z]) {
    const u = out[out.length - 1],
      v = out[out.length - 2];
    if (Math.abs(u.x - p.x) < 0.5 && Math.abs(u.y - p.y) < 0.5) continue;
    if (
      v &&
      ((Math.abs(v.x - u.x) < 0.5 && Math.abs(p.x - u.x) < 0.5) ||
        (Math.abs(v.y - u.y) < 0.5 && Math.abs(p.y - u.y) < 0.5))
    )
      out[out.length - 1] = p;
    else out.push(p);
  }
  return out;
}

// géométrie d'un fil : tracé SVG, position à une fraction t de la longueur, longueur
function bacTrace(pts) {
  const r1 = x => Math.round(x * 10) / 10,
    S = [0];
  for (let k = 1; k < pts.length; k++)
    S.push(S[k - 1] + Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y));
  const L = S[S.length - 1] || 1;
  let d = `M${r1(pts[0].x)} ${r1(pts[0].y)}`;
  for (let k = 1; k < pts.length - 1; k++) {
    const p = pts[k],
      a = S[k] - S[k - 1],
      b = S[k + 1] - S[k],
      r = Math.min(11, a / 2, b / 2),
      u = pts[k - 1],
      v = pts[k + 1];
    d += `L${r1(p.x + ((u.x - p.x) / a) * r)} ${r1(p.y + ((u.y - p.y) / a) * r)}Q${r1(p.x)} ${r1(p.y)} ${r1(p.x + ((v.x - p.x) / b) * r)} ${r1(p.y + ((v.y - p.y) / b) * r)}`;
  }
  d += `L${r1(pts[pts.length - 1].x)} ${r1(pts[pts.length - 1].y)}`;
  const at = t => {
    const q = Math.max(0, Math.min(1, t)) * L;
    let k = 1;
    while (k < S.length - 1 && S[k] < q) k++;
    const f = (q - S[k - 1]) / (S[k] - S[k - 1] || 1);
    return {
      x: pts[k - 1].x + (pts[k].x - pts[k - 1].x) * f,
      y: pts[k - 1].y + (pts[k].y - pts[k - 1].y) * f
    };
  };
  // milieu du plus long tronçon : la meilleure place pour une étiquette
  let m = 1;
  for (let k = 2; k < S.length; k++) if (S[k] - S[k - 1] > S[m] - S[m - 1] + 1) m = k;
  return {
    A: pts[0],
    Z: pts[pts.length - 1],
    d,
    L,
    at,
    mid: { x: (pts[m - 1].x + pts[m].x) / 2, y: (pts[m - 1].y + pts[m].y) / 2 }
  };
}
// courbe souple (Bézier)
function bacCourbe(A, Z, i) {
  const r1 = x => Math.round(x * 10) / 10,
    dist = Math.hypot(A.x - Z.x, A.y - Z.y),
    off = Math.min(100, Math.max(44, dist * 0.35)) + (i % 4) * 6,
    c1 = A.s ? { x: A.x, y: A.y + A.s * off } : { x: A.x + (Z.x - A.x) * 0.3, y: A.y + (Z.y - A.y) * 0.3 },
    c2 = Z.s ? { x: Z.x, y: Z.y + Z.s * off } : { x: Z.x + (A.x - Z.x) * 0.3, y: Z.y + (A.y - Z.y) * 0.3 },
    at = t => {
      const u = 1 - t,
        k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      return {
        x: k[0] * A.x + k[1] * c1.x + k[2] * c2.x + k[3] * Z.x,
        y: k[0] * A.y + k[1] * c1.y + k[2] * c2.y + k[3] * Z.y
      };
    };
  return {
    A,
    Z,
    at,
    L: dist * 1.2 + 1,
    mid: at(0.5),
    d: `M${r1(A.x)} ${r1(A.y)}C${r1(c1.x)} ${r1(c1.y)} ${r1(c2.x)} ${r1(c2.y)} ${r1(Z.x)} ${r1(Z.y)}`
  };
}

// petite image d'un montage (accueil du bac à sable, montages enregistrés)
function bacMini(B) {
  bacDefsOn();
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const d of B.devs) {
    const g = bacG(d);
    x0 = Math.min(x0, d.x);
    y0 = Math.min(y0, d.y);
    x1 = Math.max(x1, d.x + g.w);
    y1 = Math.max(y1, d.y + g.h);
  }
  if (!isFinite(x0)) return '';
  const R = bacRoutes(B, {});
  for (const { pts } of R.values())
    for (const q of pts) {
      x0 = Math.min(x0, q.x);
      y0 = Math.min(y0, q.y);
      x1 = Math.max(x1, q.x);
      y1 = Math.max(y1, q.y);
    }
  const W = B.wires
      .map((w, i) => {
        const r = R.get(w.id),
          G = r ? bacTrace(r.pts) : bacCourbe(bacEndPos(B, w, 'a'), bacEndPos(B, w, 'b'), i),
          f = FILS.find(x => x.k === w.c) || FILS[0];
        return `<path d="${G.d}" fill="none" stroke="#0004" stroke-width="8"/><path d="${G.d}" fill="none" stroke="${f.c}" stroke-width="5.5"/>`;
      })
      .join(''),
    D = B.devs
      .map(d => {
        const g = bacG(d),
          { v, k } = bacDevVis(d, g, null);
        return `<g transform="translate(${d.x},${d.y})">${bacCoque(d, g)}${k}<g transform="translate(${g.w / 2},${bacCy(d, g)})">${v}</g></g>`;
      })
      .join('');
  return `<svg class="bmini-s" viewBox="${x0 - 18} ${y0 - 18} ${x1 - x0 + 36} ${y1 - y0 + 36}" aria-hidden="true">${D}${W}</svg>`;
}
