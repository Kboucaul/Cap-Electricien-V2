/**
 * Branche la ville : un robot joue des parties entières pour vérifier l'équilibre.
 *   node outils/ville.js [parties]
 */
const fs = require('fs'),
  path = require('path');
const M = new Function(
  fs.readFileSync(path.join(__dirname, '..', 'src', '50-modes', '48i_ville_regles.js'), 'utf8') +
    ';return {VL_K,VL_CARTES,vlNeuf,vlPas,vlRelie,vlCartes,vlPrend,vlPose,vlCout,vlRenforce,vlMax,vlLong,vlN,vlLibre,vlOte};'
)();
const { VL_K, vlNeuf, vlPas, vlRelie, vlCartes, vlPrend, vlPose, vlCout, vlRenforce, vlMax, vlN, vlLibre } =
  M;
function partie(g, habile) {
  const V = vlNeuf(g);
  let t = 0,
    mt = 0;
  while (V.pl < 3 && V.j < 40) {
    vlPas(V, 0.1);
    for (const e of V.ev.splice(0)) {
      if (e.t === 'plainte') (V.mal = V.mal || []).push(e.n.k + (e.n.ali ? ' ' + Math.round(e.n.u) + 'V' : ' coupé'));
      if (e.t !== 'jour') continue;
      const C = vlCartes(V),
        o = habile
          ? [
              'poste',
              V.st < 260 ? 'cable' : 'gros',
              'batterie',
              'solaire',
              'creuses',
              'isole',
              'eolienne',
              'gros',
              'cable',
              'equipe'
            ]
          : [C[Math.floor(Math.random() * 3)]];
      const k = o.find(q => C.includes(q)) || C[0];
      if (vlPrend(V, k)) {
        // au milieu des plus gros consommateurs, loin des autres postes
        let b = null,
          s = -1e9;
        for (let z = 0; z < 300; z++) {
          const x = (Math.random() - 0.5) * V.r * 1.7,
            y = (Math.random() - 0.5) * V.r * 2.2;
          if (!vlLibre(V, x, y, 46)) continue;
          let v = 0;
          for (const n of V.N) {
            const d = Math.hypot(n.x - x, n.y - y);
            v += n.k === 'poste' ? -9000 / (d + 60) : ((VL_K[n.k].i || 0) * 60) / (d + 40);
          }
          if (v > s) ((s = v), (b = [x, y]));
        }
        if (b) vlPose(V, ...b);
        else V.aplacer = null;
      }
    }
    if ((t += 0.1) < (habile ? 0.8 : 2.2)) continue;
    t = 0;
    // 1. relier ce qui attend ; 2. renforcer ; 3. boucler
    const seul = V.N.filter(n => !n.ali && n.k !== 'poste' && !V.L.some(l => l.a === n.id || l.b === n.id));
    let fait = false;
    for (const n of seul.sort((a, b) => a.p - b.p)) {
      const c = V.N.filter(q => q !== n && (q.ali || q.k === 'poste')).sort(
        (a, b) => vlCout(V, n, a) + (230 - a.u) * 9 - vlCout(V, n, b) - (230 - b.u) * 9
      )[0];
      if (c && vlRelie(V, n, c) === 'ok') {
        fait = true;
        break;
      }
    }
    if (fait) continue;
    const P = V.N.filter(n => n.k === 'poste' && !V.L.some(l => l.a === n.id || l.b === n.id));
    for (const n of P)
      for (const q of V.N.filter(q => q !== n)
        .sort((a, b) => vlCout(V, n, a) - vlCout(V, n, b))
        .slice(0, 3))
        vlRelie(V, n, q);
    const ch = V.L.filter(l => l.c > 0.1 || Math.abs(l.i) > vlMax(l) * 0.92).sort((a, b) => b.c - a.c)[0];
    if (ch) {
      if (!vlRenforce(V, ch)) {
        const a = vlN(V, ch.a),
          b = vlN(V, ch.b),
          bas = a.u < b.u ? a : b,
          s = V.N.filter(q => q !== bas && q !== a && q !== b && q.u > bas.u).sort(
            (p, q) => vlCout(V, bas, p) - vlCout(V, bas, q)
          )[0];
        if (s) vlRelie(V, bas, s);
      }
      continue;
    }
    const f = V.N.filter(n => n.ali && !n.ok && !VL_K[n.k].src)[0];
    if (f) {
      const s = V.N.filter(q => q !== f && q.u > f.u + 8).sort(
        (p, q) => vlCout(V, f, p) - vlCout(V, f, q)
      )[0];
      if (s) vlRelie(V, f, s);
    }
    mt++;
  }
  return {
    j: V.j,
    kwh: Math.round(V.kwh),
    n: V.N.length,
    st: Math.round(V.st),
    min: (V.t / 60).toFixed(1),
    po: V.N.filter(n => n.k === 'poste').length
  };
}
const n = +process.argv[2] || 12;
for (const h of [true, false]) {
  const L = Array.from({ length: n }, (_, i) => partie(i * 977 + 5, h)).sort((a, b) => a.j - b.j);
  console.log(h ? 'habile' : 'moyen', L.map(q => q.j).join(' '), '| médiane', JSON.stringify(L[n >> 1]));
}
