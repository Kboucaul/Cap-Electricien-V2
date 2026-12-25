/**
 * Étincelles : les règles, sans aucun affichage (le testeur outils/etincelles.js joue avec le même code).
 *
 * Grille B : { w, h, v[] cases vides, j[] cases éteintes (couches), p[] pièces, nc couleurs, but, rnd }
 * Pièce : { id, k, c, g, pv }  k : n normale · h, v ligne · b court-circuit · f foudre · l luciole · x plâtre · r rouille · o caisse
 *         g : couches de gaine (la pièce est bloquée, mais compte dans un alignement)
 * Un coup renvoie une suite de phases que l'écran rejoue : eclate, chute, rouille, melange.
 */
const etHasard = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const ET_SPE = 'hvbfl';
const etSpe = p => p && ET_SPE.includes(p.k);
/** Une pièce que l'on peut bouger. */
const etLibre = p => !!p && p.k !== 'x' && p.k !== 'r' && !p.g;
const etCoul = p => (p && p.k === 'n' ? p.c : -1);

/** Grille neuve. niv : { plan: ['....'], nc, but: { c: {2: 20}, … } } ; perm : ordre des couleurs. */
function etGrille(niv, graine, bonus = []) {
  const h = niv.plan.length,
    w = niv.plan[0].length,
    B = {
      w,
      h,
      v: [],
      j: [],
      p: Array(w * h).fill(null),
      nc: niv.nc,
      rnd: etHasard(graine),
      id: 1,
      tour: 0,
      but: { c: { ...(niv.but || {}) }, j: 0, x: 0, o: 0, r: 0 }
    };
  niv.plan.forEach((L, r) =>
    [...L].forEach((s, c) => {
      const i = r * w + c;
      B.v[i] = s === '_';
      B.j[i] = s === '1' || s === 'G' || s === 'X' || s === 'Y' || s === 'R' ? 1 : s === '2' ? 2 : 0;
      if (B.j[i]) B.but.j++;
      const pv = { x: 1, X: 1, y: 2, Y: 2, z: 3 }[s];
      if (pv) ((B.p[i] = { id: B.id++, k: 'x', c: -1, g: 0, pv }), B.but.x++);
      else if (s === 'r' || s === 'R') ((B.p[i] = { id: B.id++, k: 'r', c: -1, g: 0, pv: 1 }), B.but.r++);
      else if (s === 'o') ((B.p[i] = { id: B.id++, k: 'o', c: -1, g: 0 }), B.but.o++);
      else if (s === 'g' || s === 'G') B.p[i] = { id: B.id++, k: 'n', c: 0, g: 1 };
    })
  );
  B.bute = JSON.parse(JSON.stringify(B.but));
  etRemplir(B);
  // les cadeaux de départ : posés sur des pièces ordinaires
  const L = B.p.map((p, i) => i).filter(i => B.p[i] && B.p[i].k === 'n' && !B.p[i].g);
  for (const k of bonus) {
    if (!L.length) break;
    const i = L.splice(Math.floor(B.rnd() * L.length), 1)[0];
    B.p[i] = { id: B.id++, k, c: -1, g: 0 };
  }
  return B;
}
/** Couleurs au hasard, sans alignement tout fait, avec au moins trois coups possibles. */
function etRemplir(B) {
  const V = B.p.map((p, i) => i).filter(i => !B.v[i] && (!B.p[i] || B.p[i].k === 'n'));
  for (let e = 0; e < 200; e++) {
    for (const i of V) {
      const r = Math.floor(i / B.w),
        c = i % B.w,
        q = B.p[i] || (B.p[i] = { id: B.id++, k: 'n', c: 0, g: 0 });
      let t = 0;
      do {
        q.c = Math.floor(B.rnd() * B.nc);
        t++;
      } while (
        t < 30 &&
        ((c > 1 && etCoul(B.p[i - 1]) === q.c && etCoul(B.p[i - 2]) === q.c) ||
          (r > 1 && etCoul(B.p[i - B.w]) === q.c && etCoul(B.p[i - 2 * B.w]) === q.c) ||
          (r > 0 &&
            c > 0 &&
            etCoul(B.p[i - 1]) === q.c &&
            etCoul(B.p[i - B.w]) === q.c &&
            etCoul(B.p[i - B.w - 1]) === q.c))
      );
    }
    if (!etTrouve(B).length && etCoups(B).length >= 3) return;
  }
}

// ---------- alignements ----------
/** Groupes à éclater : [{ L cases, s pièce créée ou '', croix }] */
function etTrouve(B) {
  const { w, h, p } = B,
    H = new Map(), // case → longueur de la rangée alignée
    U = new Map(),
    lien = p.map((_, i) => i),
    dans = new Set(),
    sq = new Set();
  const tete = i => {
    while (lien[i] !== i) i = lien[i] = lien[lien[i]];
    return i;
  };
  const unir = L => {
    for (const i of L) (dans.add(i), (lien[tete(i)] = tete(L[0])));
  };
  const file = (n, m, at, M) => {
    for (let a = 0; a < n; a++)
      for (let b = 0; b < m;) {
        const c = etCoul(p[at(a, b)]);
        let k = b + 1;
        while (k < m && c >= 0 && etCoul(p[at(a, k)]) === c) k++;
        if (c >= 0 && k - b >= 3) {
          const L = [];
          for (let z = b; z < k; z++) L.push(at(a, z));
          L.forEach(i => M.set(i, k - b));
          unir(L);
        }
        b = k;
      }
  };
  file(h, w, (a, b) => a * w + b, H);
  file(w, h, (a, b) => b * w + a, U);
  for (let r = 0; r + 1 < h; r++)
    for (let c = 0; c + 1 < w; c++) {
      const i = r * w + c,
        k = etCoul(p[i]);
      if (k < 0 || etCoul(p[i + 1]) !== k || etCoul(p[i + w]) !== k || etCoul(p[i + w + 1]) !== k) continue;
      unir([i, i + 1, i + w, i + w + 1]);
      sq.add(i);
    }
  const G = new Map();
  for (const i of dans) {
    const t = tete(i);
    if (!G.has(t)) G.set(t, []);
    G.get(t).push(i);
  }
  return [...G.values()].map(L => {
    const mh = Math.max(...L.map(i => H.get(i) || 0)),
      mv = Math.max(...L.map(i => U.get(i) || 0)),
      croix = L.find(i => H.has(i) && U.has(i));
    return {
      L,
      croix,
      s:
        mh >= 5 || mv >= 5
          ? 'f'
          : croix != null
            ? 'b'
            : mh === 4
              ? 'h'
              : mv === 4
                ? 'v'
                : L.some(i => sq.has(i))
                  ? 'l'
                  : ''
    };
  });
}
/** Cette case fait-elle partie d'un alignement ? (rapide, pour chercher les coups) */
function etAligne(B, i) {
  const { w, h, p } = B,
    c = etCoul(p[i]);
  if (c < 0) return false;
  const x = i % w,
    y = (i / w) | 0,
    C = (a, b) => a >= 0 && a < w && b >= 0 && b < h && etCoul(p[b * w + a]) === c;
  let n = 1;
  for (let k = 1; C(x - k, y); k++) n++;
  for (let k = 1; C(x + k, y); k++) n++;
  if (n > 2) return true;
  n = 1;
  for (let k = 1; C(x, y - k); k++) n++;
  for (let k = 1; C(x, y + k); k++) n++;
  if (n > 2) return true;
  for (const dx of [-1, 1])
    for (const dy of [-1, 1]) if (C(x + dx, y) && C(x, y + dy) && C(x + dx, y + dy)) return true;
  return false;
}
/** Tous les coups permis : [a, b], ou [a, a] pour déclencher une pièce spéciale sur place. */
function etCoups(B) {
  const { w, h, p } = B,
    R = [];
  for (let i = 0; i < w * h; i++) {
    if (!etLibre(p[i])) continue;
    if (etSpe(p[i]) && p[i].k !== 'f') R.push([i, i]);
    for (const j of [(i + 1) % w ? i + 1 : -1, i + w < w * h ? i + w : -1]) {
      if (j < 0 || !etLibre(p[j])) continue;
      if (etBon(B, i, j)) R.push([i, j]);
    }
  }
  return R;
}
function etBon(B, a, b) {
  const p = B.p,
    x = p[a],
    y = p[b];
  if (!etLibre(x) || !etLibre(y)) return false;
  if (etSpe(x) || etSpe(y)) return !((x.k === 'f' && y.k === 'o') || (y.k === 'f' && x.k === 'o'));
  if (x.k === y.k && x.c === y.c) return false;
  p[a] = y;
  p[b] = x;
  const ok = etAligne(B, a) || etAligne(B, b);
  p[a] = x;
  p[b] = y;
  return ok;
}

// ---------- un coup ----------
/**
 * Joue le coup a → b (a = b : déclencher sur place). Renvoie null s'il est interdit, sinon la liste des phases.
 * outil : 'm' marteau (une case), 'g' gants (échange libre).
 */
function etJoue(B, a, b, outil = '') {
  const P = [];
  let E = null;
  B.rougi = false;
  if (outil === 'm') {
    if (B.v[a] || !B.p[a] || B.p[a].k === 'o') return null;
    E = etEclate(B, { coups: [[a, 0]], groupes: [], chaine: 1 });
  } else if (a === b) {
    if (!etSpe(B.p[a]) || B.p[a].k === 'f') return null;
    E = etEclate(B, { coups: [[a, 0]], groupes: [], chaine: 1 });
  } else {
    if (outil === 'g' ? !etLibre(B.p[a]) || !etLibre(B.p[b]) : !etBon(B, a, b)) return null;
    const x = B.p[a],
      y = B.p[b];
    B.p[a] = y;
    B.p[b] = x;
    if (etSpe(x) || etSpe(y)) E = etEclate(B, { duo: [a, b], groupes: etTrouve(B), chaine: 1 });
  }
  if (E) P.push(E);
  etSuite(B, P, a === b ? [] : [b, a], E ? 1 : 0);
  if (!outil) etRouille(B, P);
  if (!outil) B.tour++;
  etMelange(B, P);
  return P;
}
/** Chutes et réactions, jusqu'au calme. */
function etSuite(B, P, vise, n) {
  if (n) {
    const c = etChute(B);
    if (c) P.push(c);
  }
  for (let k = n + 1; k < 60; k++) {
    const G = etTrouve(B);
    if (!G.length) break;
    P.push(etEclate(B, { coups: [], groupes: G, chaine: k, vise }));
    vise = [];
    const c = etChute(B);
    if (c) P.push(c);
  }
}
const etPlus = (O, k, n = 1) => (O[k] = Math.max(0, (O[k] || 0) - n));
/** Éclate des cases : alignements, pièces spéciales en chaîne, couches, obstacles voisins. */
function etEclate(B, { coups = [], duo, groupes, chaine, vise = [] }) {
  const { w, h } = B,
    N = w * h,
    ev = [],
    file = [], // [case, instant, origine]
    fait = new Set(),
    vois = new Set(),
    crees = [];
  let pts = 0;
  const met = (i, t, o = 's') => file.push([i, t, o]);
  const bord = (r, c) => r >= 0 && r < h && c >= 0 && c < w;
  const ligne = (i, d, t) => {
    const r = (i / w) | 0,
      c = i % w;
    ev.push({ e: 'ligne', i, d, t });
    if (d === 'h') for (let x = 0; x < w; x++) met(r * w + x, t + Math.abs(x - c) * 0.045);
    else for (let y = 0; y < h; y++) met(y * w + c, t + Math.abs(y - r) * 0.045);
  };
  const boum = (i, R, t) => {
    const r = (i / w) | 0,
      c = i % w;
    ev.push({ e: 'boum', i, R, t });
    for (let y = -R; y <= R; y++)
      for (let x = -R; x <= R; x++)
        if (bord(r + y, c + x) && !(R > 1 && Math.abs(x) === R && Math.abs(y) === R))
          met((r + y) * w + c + x, t + Math.hypot(x, y) * 0.05);
  };
  const courante = () => {
    const n = Array(B.nc).fill(0);
    B.p.forEach((q, i) => !fait.has(i) && etCoul(q) >= 0 && n[q.c]++);
    return n.indexOf(Math.max(...n));
  };
  const foudre = (i, c, t, en = '') => {
    const L = B.p.map((q, k) => k).filter(k => etCoul(B.p[k]) === c && !fait.has(k));
    for (let k = L.length - 1; k > 0; k--) {
      const z = Math.floor(B.rnd() * (k + 1));
      [L[k], L[z]] = [L[z], L[k]];
    }
    const C = L.map((k, n) => [k, t + 0.18 + n * 0.055]);
    ev.push({ e: 'foudre', i, c, L: C, t, en });
    const fin = t + 0.35 + L.length * 0.055;
    C.forEach(([k, tt], n) => {
      if (!en) return met(k, tt + 0.12);
      if (B.p[k].g) return met(k, tt + 0.12);
      const s = en === 'h' || en === 'v' ? (n % 2 ? 'h' : 'v') : en;
      B.p[k].k = s;
      B.p[k].c = -1;
      met(k, fin + n * 0.09);
    });
  };
  /** Où va la luciole : là où ça aide le plus. */
  const cible = i => {
    const S = B.p.map((q, k) => {
      if (B.v[k] || k === i || fait.has(k) || lus.has(k)) return 0;
      let s = q ? 1 : 0;
      if (B.but.r && q && q.k === 'r') s += 90;
      if (B.but.x && q && q.k === 'x') s += 80 + 3 * (q.pv || 1);
      if (B.but.j && B.j[k]) s += 60 + 9 * B.j[k];
      if (q && q.g) s += 40;
      if (B.but.c[etCoul(q)] > 0) s += 30;
      if (B.but.o) {
        // sous une caisse, ça la fait descendre
        for (let y = ((k / w) | 0) - 1; y >= 0; y--) if ((B.p[y * w + (k % w)] || {}).k === 'o') s += 70;
      }
      return q && q.k === 'o' ? 0 : s && s + B.rnd() * 12;
    });
    const m = Math.max(...S);
    return m > 0 ? S.indexOf(m) : -1;
  };
  const lus = new Set();
  const luciole = (i, t, porte = '') => {
    const j = cible(i);
    if (j < 0) return;
    lus.add(j);
    ev.push({ e: 'luciole', i, vers: j, t, d: 0.62, porte });
    const T = t + 0.62;
    if (porte === 'h' || porte === 'v') ligne(j, porte, T);
    else if (porte === 'b') boum(j, 2, T);
    else met(j, T);
  };
  const agit = (i, p, t) => {
    if (p.k === 'h' || p.k === 'v') ligne(i, p.k, t);
    else if (p.k === 'b') boum(i, 2, t);
    else if (p.k === 'f') foudre(i, courante(), t);
    else if (p.k === 'l') {
      const r = (i / w) | 0,
        c = i % w;
      for (const [y, x] of [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0]
      ])
        if (bord(r + y, c + x)) met((r + y) * w + c + x, t + 0.05);
      luciole(i, t);
    }
  };

  // deux pièces spéciales échangées, ou une spéciale contre une normale
  if (duo) {
    const [a, b] = duo,
      pa = B.p[b], // la pièce que le doigt a poussée est arrivée en b
      pb = B.p[a],
      K = pa.k + pb.k,
      lg = k => k === 'h' || k === 'v',
      ote = i => {
        ev.push({ e: 'pop', id: B.p[i].id, i, t: 0, k: B.p[i].k, c: -1 });
        B.p[i] = null;
        fait.add(i);
      };
    if (etSpe(pa) && etSpe(pb)) {
      ev.push({ e: 'duo', i: b, k: K, t: 0 });
      if (pa.k === 'f' && pb.k === 'f') {
        ote(a);
        ote(b);
        const r = (b / w) | 0,
          c = b % w;
        ev.push({ e: 'tout', i: b, t: 0 });
        for (let i = 0; i < N; i++) met(i, 0.25 + Math.hypot(((i / w) | 0) - r, (i % w) - c) * 0.09);
      } else if (pa.k === 'f' || pb.k === 'f') {
        const s = pa.k === 'f' ? pb.k : pa.k;
        ote(a);
        ote(b);
        foudre(b, courante(), 0.05, s);
      } else if (pa.k === 'l' && pb.k === 'l') {
        ote(a);
        ote(b);
        for (let k = 0; k < 3; k++) luciole(b, 0.05 + k * 0.1);
      } else if (pa.k === 'l' || pb.k === 'l') {
        const s = pa.k === 'l' ? pb.k : pa.k;
        ote(a);
        ote(b);
        luciole(b, 0.05, s);
      } else if (lg(pa.k) && lg(pb.k)) {
        ote(a);
        ote(b);
        ligne(b, 'h', 0.05);
        ligne(b, 'v', 0.05);
      } else if (pa.k === 'b' && pb.k === 'b') {
        ote(a);
        ote(b);
        boum(b, 3, 0.05);
      } else {
        ote(a);
        ote(b);
        const r = (b / w) | 0,
          c = b % w;
        for (const d of [-1, 0, 1]) {
          if (bord(r + d, c)) ligne((r + d) * w + c, 'h', 0.05);
          if (bord(r, c + d)) ligne(r * w + c + d, 'v', 0.05);
        }
      }
    } else {
      const i = etSpe(pa) ? b : a,
        s = B.p[i],
        o = B.p[i === a ? b : a];
      if (s.k === 'f') {
        ote(i);
        foudre(i, o.c, 0.05);
      } else met(i, 0);
    }
  }
  for (const [i, t] of coups) met(i, t);
  // les alignements, et la pièce qu'ils créent
  for (const g of groupes) {
    const q = B.p[g.L[0]],
      c = q.c;
    let o = -1;
    if (g.s) {
      const libre = i => !B.p[i].g;
      o = vise.find(i => g.L.includes(i) && libre(i));
      if (o == null)
        o =
          g.croix != null && libre(g.croix)
            ? g.croix
            : (g.L.filter(libre).sort((x, y) => x - y)[Math.floor(g.L.filter(libre).length / 2)] ?? -1);
      if (o >= 0) crees.push({ i: o, k: g.s, c, L: g.L });
    }
    for (const i of g.L) met(i, 0, o >= 0 ? 'g' + o : 'm');
  }

  for (let z = 0; z < file.length; z++) {
    // le plus tôt d'abord : l'ordre des explosions se voit
    let m = z;
    for (let y = z + 1; y < file.length; y++) if (file[y][1] < file[m][1]) m = y;
    [file[z], file[m]] = [file[m], file[z]];
    const [i, t, o] = file[z];
    if (B.v[i] || fait.has(i)) continue;
    fait.add(i);
    const p = B.p[i];
    if (p && p.k === 'x') {
      p.pv--;
      pts += 20;
      ev.push({ e: 'platre', id: p.id, i, t, pv: p.pv });
      if (!p.pv) {
        B.p[i] = null;
        etPlus(B.but, 'x');
      }
      continue;
    }
    if (p && p.k === 'r') {
      B.p[i] = null;
      B.rougi = true;
      etPlus(B.but, 'r');
      pts += 20;
      ev.push({ e: 'rouille', id: p.id, i, t });
      continue;
    }
    if (p && p.g) {
      p.g--;
      pts += 20;
      ev.push({ e: 'gaine', id: p.id, i, t, g: p.g });
      continue;
    }
    if (p && p.k === 'o') continue;
    if (p) {
      B.p[i] = null;
      pts += p.k === 'n' ? 20 : 60;
      ev.push({ e: 'pop', id: p.id, i, t, k: p.k, c: p.c, o: o[0] === 'g' ? +o.slice(1) : -1 });
      if (p.k === 'n' && B.but.c[p.c]) etPlus(B.but.c, p.c);
      if (p.k !== 'n') agit(i, p, t + 0.02);
      // un alignement secoue ses voisins : le plâtre et la rouille cassent
      if (o !== 's')
        for (const d of [1, -1, w, -w]) {
          const j = i + d;
          if (j < 0 || j >= N || (Math.abs(d) === 1 && ((i / w) | 0) !== ((j / w) | 0))) continue;
          const q = B.p[j];
          if (q && (q.k === 'x' || q.k === 'r') && !vois.has(j) && !fait.has(j)) {
            vois.add(j);
            met(j, t + 0.04);
          }
        }
    }
    if (B.j[i] > 0) {
      B.j[i]--;
      if (!B.j[i]) etPlus(B.but, 'j');
      pts += 40;
      ev.push({ e: 'lumiere', i, t, j: B.j[i] });
    }
  }
  for (const c of crees) {
    if (B.p[c.i]) continue;
    const q = { id: B.id++, k: c.k, c: -1, g: 0 };
    B.p[c.i] = q;
    pts += 80;
    ev.push({ e: 'cree', i: c.i, id: q.id, k: c.k, c: c.c, L: c.L, t: 0 });
  }
  ev.sort((x, y) => x.t - y.t);
  return { t: 'eclate', ev, pts: pts * chaine, chaine, n: fait.size };
}

/** Les pièces tombent, une case par temps. Un obstacle au-dessus : elles glissent en diagonale. */
function etChute(B) {
  const { w, h, p, v } = B,
    M = new Map(), // id → { p, neuf, ch: [[temps, case]] }
    sorties = [];
  const pas = (q, t, de, vers, neuf) => {
    let m = M.get(q.id);
    if (!m) M.set(q.id, (m = { p: q, neuf: !!neuf, ch: [[t, de]] }));
    // il attendait : on note qu'il est resté sur place
    if (m.ch[m.ch.length - 1][0] < t) m.ch.push([t, m.ch[m.ch.length - 1][1]]);
    m.ch.push([t + 1, vers]);
  };
  let t = 0;
  for (; t < 90; t++) {
    let bouge = false;
    const dep = new Set();
    for (let r = h - 1; r >= 0; r--)
      for (let k = 0; k < w; k++) {
        const c = t % 2 ? w - 1 - k : k,
          i = r * w + c;
        if (v[i] || p[i]) continue;
        // d'où peut venir la prochaine pièce ?
        let a = i - w;
        while (a >= 0 && v[a]) a -= w;
        if (a < 0) {
          const q = { id: B.id++, k: 'n', c: Math.floor(B.rnd() * B.nc), g: 0 };
          p[i] = q;
          pas(q, t, i - w, i, true);
          dep.add(q.id);
          bouge = true;
          continue;
        }
        if (p[a]) {
          if (etLibre(p[a])) {
            if (dep.has(p[a].id)) continue;
            const q = p[a];
            p[i] = q;
            p[a] = null;
            pas(q, t, a, i);
            dep.add(q.id);
            bouge = true;
            continue;
          }
        } else {
          // la case du dessus est vide : sera-t-elle servie un jour ?
          let s = a;
          while (s >= 0 && (v[s] || !p[s])) s -= w;
          if (s < 0 || etLibre(p[s])) continue;
        }
        for (const d of B.rnd() < 0.5 ? [-1, 1] : [1, -1]) {
          if (c + d < 0 || c + d >= w || r < 1) continue;
          const j = i - w + d;
          if (v[j] || !etLibre(p[j]) || dep.has(p[j].id)) continue;
          // elle préfère tomber tout droit
          const u = j + w;
          if (!v[u] && !p[u]) continue;
          const q = p[j];
          p[i] = q;
          p[j] = null;
          pas(q, t, j, i);
          dep.add(q.id);
          bouge = true;
          break;
        }
      }
    if (bouge) continue;
    // tout est posé : les caisses arrivées en bas sortent
    let sort = false;
    for (let c = 0; c < w; c++) {
      let r = h - 1;
      while (r >= 0 && v[r * w + c]) r--;
      const i = r * w + c;
      if (r >= 0 && p[i] && p[i].k === 'o') {
        sorties.push({ id: p[i].id, i, t });
        p[i] = null;
        etPlus(B.but, 'o');
        sort = true;
      }
    }
    if (!sort) break;
  }
  return M.size || sorties.length ? { t: 'chute', ch: [...M.values()], sorties, n: t } : null;
}

/** La rouille gagne une case à chaque coup où l'on n'en a pas retiré. */
function etRouille(B, P) {
  if (B.rougi) return;
  const { w, h, p } = B,
    L = [];
  p.forEach((q, i) => {
    if (!q || q.k !== 'r') return;
    for (const d of [1, -1, w, -w]) {
      const j = i + d;
      if (j < 0 || j >= w * h || (Math.abs(d) === 1 && ((i / w) | 0) !== ((j / w) | 0))) continue;
      if (p[j] && p[j].k === 'n' && !p[j].g) L.push([i, j]);
    }
  });
  if (!L.length) return;
  const [de, i] = L[Math.floor(B.rnd() * L.length)],
    q = { id: B.id++, k: 'r', c: -1, g: 0, pv: 1 };
  P.push({ t: 'rouille', de, i, ote: p[i].id, id: q.id });
  p[i] = q;
  B.but.r++;
}
/** Plus aucun coup : on mélange. Si ça ne suffit pas, on retire les couleurs au sort. */
function etMelange(B, P, force) {
  if (!force && etCoups(B).length) return;
  const V = B.p.map((q, i) => i).filter(i => B.p[i] && B.p[i].k === 'n' && !B.p[i].g);
  for (let e = 0; e < 120; e++) {
    const Q = V.map(i => B.p[i]);
    for (let k = Q.length - 1; k > 0; k--) {
      const z = Math.floor(B.rnd() * (k + 1));
      [Q[k], Q[z]] = [Q[z], Q[k]];
    }
    V.forEach((i, k) => (B.p[i] = Q[k]));
    if (!etTrouve(B).length && etCoups(B).length) break;
    if (e > 60) V.forEach(i => (B.p[i].c = Math.floor(B.rnd() * B.nc)));
  }
  P.push({ t: 'melange', L: V.map(i => [B.p[i].id, i, B.p[i].c]) });
}
const etReste = B =>
  B.but.j + B.but.x + B.but.o + B.but.r + Object.values(B.but.c).reduce((a, b) => a + b, 0);
