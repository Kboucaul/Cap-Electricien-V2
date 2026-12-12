/**
 * Fonctions de contenu
 *
 * M() enregistre un module ; q, vf, tr, rel, cw, er, ord, tri, num fabriquent les exercices.
 */

const MODS = [];
function M(def) {
  MODS.push(def);
}
const q = (t, a, x) => ({ k: 'qcm', t, a, x }); // a[0] = bonne réponse
const vf = (t, v, x) => ({ k: 'vf', t, v, x });
const tr = (t, d, x) => ({ k: 'trou', t, d: d || [], x }); // [mot] = trou
const rel = (t, p) => ({ k: 'rel', t, p });
const cw = (t, w) => ({ k: 'cw', t, w }); // mots croisés
const er = (t, x) => ({ k: 'err', t, x }); // {faux|correct}
const ord = (t, s, x) => ({ k: 'ord', t, s, x });
const tri = (t, g, x) => ({ k: 'tri', t, g, x });
const num = (t, r, u, tol, x) => ({ k: 'num', t, r, u, tol: tol == null ? 0.02 : tol, x }); // calcul fixe
