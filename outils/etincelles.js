/**
 * Étincelles : un robot joue chaque niveau et en déduit le nombre de coups.
 *
 *   node outils/etincelles.js [parties] [niveau]      affiche les coups conseillés (à coller dans ET_CO)
 *
 * Le robot ressemble à un joueur attentif mais pas parfait : il regarde ce que rapporte chaque coup, sans prévoir la suite,
 * et se trompe une fois sur quatre.
 */
const fs = require('fs'),
  path = require('path'),
  D = path.join(__dirname, '..', 'src', '50-modes');
const src = ['48c_etincelles_regles.js', '48d_etincelles_niveaux.js']
  .map(f => fs.readFileSync(path.join(D, f), 'utf8'))
  .join('\n');
const M = new Function(
  src + ';return { etGrille, etCoups, etJoue, etEclate, etTrouve, etNiveau, etReste, ET_NIV, etSpe };'
)();
const { etGrille, etCoups, etJoue, etEclate, etTrouve, etNiveau, etReste, ET_NIV, etSpe } = M;
const copie = B => ({
  ...B,
  j: B.j.slice(),
  p: B.p.map(q => q && { ...q }),
  but: { ...B.but, c: { ...B.but.c } },
  rnd: Math.random
});
const poids = B =>
  B.but.j * 1.3 +
  B.but.x * 1.4 +
  B.but.r * 1.8 +
  B.but.o * 6 +
  Object.values(B.but.c).reduce((a, b) => a + b, 0);
const hauteur = B =>
  B.p.reduce((s, q, i) => s + (q && q.k === 'o' ? (B.h - 1 - ((i / B.w) | 0)) * 1.1 : 0), 0);
const couches = B =>
  B.p.reduce((s, q) => s + (q ? (q.k === 'x' ? q.pv : 0) + (q.g || 0) * 0.8 : 0), 0) +
  B.j.reduce((a, b) => a + b, 0);
/** Ce que rapporte un coup, sans les chutes. */
function note(B, a, b) {
  const C = copie(B),
    av = poids(C) + couches(C) + hauteur(C),
    x = C.p[a],
    y = C.p[b];
  let E;
  if (a === b) E = etEclate(C, { coups: [[a, 0]], groupes: [], chaine: 1 });
  else {
    C.p[a] = y;
    C.p[b] = x;
    E =
      etSpe(x) || etSpe(y)
        ? etEclate(C, { duo: [a, b], groupes: etTrouve(C), chaine: 1 })
        : etEclate(C, { groupes: etTrouve(C), chaine: 1, vise: [b, a] });
  }
  // une caisse descend d'autant de cases qu'on en vide sous elle
  let bas = 0;
  C.p.forEach((q, i) => {
    if (q && q.k === 'o') for (let j = i + C.w; j < C.p.length; j += C.w) if (!C.p[j] && !C.v[j]) bas += 1.1;
  });
  const sp = C.p.filter(etSpe).length - B.p.filter(etSpe).length;
  return av - poids(C) - couches(C) - hauteur(C) + bas + sp * 2.2 + E.n * 0.06;
}
function partie(n, graine, max = 90) {
  const niv = etNiveau(n),
    B = etGrille(niv, graine);
  for (let k = 1; k <= max; k++) {
    const L = etCoups(B);
    if (!L.length) return max + 1;
    let m = L[0];
    if (Math.random() < 0.25) m = L[Math.floor(Math.random() * L.length)];
    else {
      let bs = -1e9;
      for (const c of L) {
        const s = note(B, c[0], c[1]) + Math.random() * 0.8;
        if (s > bs) ((bs = s), (m = c));
      }
    }
    if (Math.random() < 0.5) m = [m[1], m[0]];
    etJoue(B, m[0], m[1]);
    if (!etReste(B)) return k;
  }
  return max + 1;
}
// part des parties que le robot gagne avec ce nombre de coups
const VISE = { f: 0.93, n: 0.76, d: 0.52, x: 0.36 };
const N = +process.argv[2] || 40,
  un = +process.argv[3] || 0,
  R = [];
for (let n = un || 1; n <= (un || ET_NIV.length); n++) {
  const L = Array.from({ length: N }, (_, i) => partie(n, n * 1000 + i)).sort((a, b) => a - b),
    d = etNiveau(n).d,
    q = L[Math.min(N - 1, Math.floor(N * VISE[d]))];
  R.push(q + (d === 'f' ? 3 : d === 'n' ? 1 : 0));
  console.error(
    `${n} ${ET_NIV[n - 1]}  ${d}  min ${L[0]} médiane ${L[N >> 1]} max ${L[N - 1]} → ${R[R.length - 1]}`
  );
}
console.log('[' + R.join(', ') + ']');
