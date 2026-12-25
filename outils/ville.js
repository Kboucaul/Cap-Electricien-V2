/**
 * Branche la ville : un robot joue des parties entières pour vérifier l'équilibre.
 *   node outils/ville.js [parties par ville]
 */
const fs = require('fs'),
  path = require('path');
const M = new Function(
  fs.readFileSync(path.join(__dirname, '..', 'src', '50-modes', '48i_ville_regles.js'), 'utf8') +
    ';return {VL_K,VL_VILLES,vlNeuf,vlPas,vlRelie,vlCartes,vlPrend,vlPose,vlCout,vlRenforce,vlMax,vlPMax,vlPrix,vlAchete,vlRend,vlPrevoir,vlBut,vlLong,vlN,vlLibre,vlOte};'
)();
const {
  VL_K,
  VL_VILLES,
  vlNeuf,
  vlPas,
  vlRelie,
  vlCartes,
  vlPrend,
  vlPose,
  vlCout,
  vlRenforce,
  vlN,
  vlLibre
} = M;
const dansBoucle = (V, l) => {
  // l retiré, ses deux bouts se rejoignent-ils encore ?
  const vu = new Set([l.a]),
    F = [l.a];
  while (F.length) {
    const c = F.pop();
    for (const q of V.L)
      if (q !== l) {
        const o = q.a === c ? q.b : q.b === c ? q.a : null;
        if (o && !vu.has(o)) (vu.add(o), F.push(o));
      }
  }
  return vu.has(l.b);
};
function partie(g, ville, habile) {
  const V = vlNeuf(g, false, ville);
  let t = 0;
  const rythme = +process.argv[4] || (habile ? 1 : 2.6); // secondes entre deux gestes
  while (V.pl < 3 && V.j < (ville == null ? 20 : 40) && !vlBut2(V)) {
    vlPas(V, 0.1);
    for (const e of V.ev.splice(0))
      if (e.t === 'jour') {
        const C = vlCartes(V),
          o = ['cuivre', 'transfo', 'tarif', 'isole', 'creuses', 'rabais', 'prime'];
        vlPrend(V, habile ? o.find(q => C.includes(q)) || C[0] : C[0]);
      }
    if ((t += 0.1) < rythme) continue;
    t = 0;
    const seul = V.N.filter(n => !n.ali && n.k !== 'poste');
    let fait = false;
    for (const n of seul.sort((a, b) => a.p - b.p)) {
      if (V.L.some(l => (l.a === n.id || l.b === n.id) && l.hs)) continue;
      const c = V.N.filter(q => q !== n && (q.ali || (q.k === 'poste' && !q.hs))).sort(
        (a, b) => vlCout(V, n, a) + (230 - a.u) * 9 - vlCout(V, n, b) - (230 - b.u) * 9
      )[0];
      if (c && vlRelie(V, n, c) === 'ok') {
        fait = true;
        break;
      }
    }
    if (fait || seul.some(n => !n.vu && V.eu < 160)) continue;
    M.vlPrevoir(V);
    // un poste (ou de quoi produire) quand le soir s'annonce trop lourd
    const P = V.N.filter(n => n.k === 'poste'),
      non = (V.vi != null && VL_VILLES[V.vi].non) || [];
    if (Math.max(...P.map(n => n.pv || 0)) > (habile ? 0.85 : 1)) {
      const k = ['poste', 'batterie', 'solaire'].find(q => !non.includes(q) && !(q === 'solaire' && habile));
      if (k && V.eu > M.vlPrix(V, k) + 150 && M.vlAchete(V, k)) {
        let b = null,
          s = -1e9;
        for (let z = 0; z < 300; z++) {
          const x = (Math.random() - 0.5) * V.r * 1.7,
            y = (Math.random() - 0.5) * V.r * 2.2;
          if (!vlLibre(V, x, y, 46)) continue;
          let v = 0;
          for (const n of V.N) {
            const d = Math.hypot(n.x - x, n.y - y);
            v += n.k === 'poste' && k === 'poste' ? -9000 / (d + 60) : ((VL_K[n.k].i || 0) * 60) / (d + 40);
          }
          if (v > s) ((s = v), (b = [x, y]));
        }
        const n = b && vlPose(V, ...b);
        if (n)
          for (const q of V.N.filter(q => q !== n && !VL_K[q.k].src)
            .sort((a, b) => vlCout(V, n, a) - vlCout(V, n, b))
            .slice(0, k === 'poste' ? 3 : 1))
            vlRelie(V, n, q);
        else M.vlRend(V);
        continue;
      }
    }
    const lim = habile ? 0.95 : 1.05,
      ch = V.L.filter(l => l.c > 0.1 || (l.pv || 0) > lim).sort((a, b) => b.pv - a.pv);
    let ok = false;
    for (const l of ch.slice(0, 3)) {
      if (!l.g && vlRenforce(V, l)) {
        ok = true;
        break;
      }
      if (!l.g) continue;
      const a = vlN(V, l.a),
        b = vlN(V, l.b),
        bas = a.u < b.u ? a : b,
        s = V.N.filter(q => q !== bas && q !== a && q !== b && q.u > bas.u).sort(
          (p, q) => vlCout(V, bas, p) - vlCout(V, bas, q)
        )[0];
      if (s && vlRelie(V, bas, s) === 'ok') {
        ok = true;
        break;
      }
    }
    if (ok) continue;
    const f = V.N.filter(n => n.ali && !n.ok && !VL_K[n.k].src)[0];
    if (f) {
      const s = V.N.filter(q => q !== f && q.u > f.u + 8).sort(
        (p, q) => vlCout(V, f, p) - vlCout(V, f, q)
      )[0];
      if (s) vlRelie(V, f, s);
      continue;
    }
    // de l'argent d'avance : on boucle, pour l'orage
    if (habile && V.eu > 600) {
      const l = V.L.find(l => !dansBoucle(V, l));
      if (l) {
        const b = vlN(V, l.b),
          s = V.N.filter(
            q =>
              q !== b &&
              q.id !== l.a &&
              !V.L.some(z => (z.a === q.id && z.b === b.id) || (z.b === q.id && z.a === b.id))
          ).sort((p, q) => vlCout(V, b, p) - vlCout(V, b, q))[0];
        if (s) vlRelie(V, b, s);
      }
    }
  }
  return {
    j: V.j,
    ok: vlBut2(V),
    pm: V.pm,
    eu: Math.round(V.eu),
    n: V.N.length,
    min: +(V.t / 60).toFixed(1),
    po: V.N.filter(n => n.k === 'poste').length
  };
}
const vlBut2 = V => V.vi != null && M.vlBut(V).ok;
const n = +process.argv[2] || 12,
  med = (L, f) => L.map(f).sort((a, b) => a - b)[L.length >> 1];
for (const h of process.argv[3] ? [process.argv[3] === 'habile'] : [true, false]) {
  console.log(h ? '— habile' : '— moyen');
  if (process.argv[5] !== 'fin')
    VL_VILLES.forEach((C, v) => {
      const L = Array.from({ length: n }, (_, i) => partie(i * 977 + 5, v, h));
      console.log(
        `${v + 1} ${C.n.padEnd(22)} réussi ${L.filter(q => q.ok).length}/${n}, trois étoiles ${L.filter(q => q.ok && !q.pm).length}, minutes ${med(L, q => q.min)}, reste ${med(L, q => q.eu)} €, postes ${med(L, q => q.po)}, lieux ${med(L, q => q.n)}`
      );
    });
  const L = Array.from({ length: n }, (_, i) => partie(i * 977 + 5, null, h));
  console.log(
    `sans fin : jours ${L.map(q => q.j)
      .sort((a, b) => a - b)
      .join(' ')}, minutes ${med(L, q => q.min)}, reste ${med(L, q => q.eu)} €`
  );
}
