// ===== Atelier de câblage virtuel : modèles d'appareils, circuits, simulateur =====
// Chaque type : largeur, bornes (k = nom), glyphe, interaction
const DEV = {
 src: { w: 330, h: 54, t: ['L', 'N', 'PE'], tx: [40, 110, 280], name: 'Tableau' },
 sw: { w: 96, h: 64, t: ['L', '1'], tx: [24, 72], act: 'toggle' },
 sw2: { w: 120, h: 64, t: ['L', '1', '2'], tx: [22, 60, 98], act: 'toggle2' },
 vv: { w: 116, h: 64, t: ['C', '1', '2'], tx: [22, 58, 94], act: 'toggle' },
 perm: { w: 140, h: 64, t: ['1', '2', '3', '4'], tx: [20, 53, 87, 120], act: 'toggle' },
 bp: { w: 100, h: 64, t: ['1', '2'], tx: [24, 76], act: 'push' },
 bpnc: { w: 100, h: 64, t: ['1', '2'], tx: [24, 76], act: 'push' },
 lamp: { w: 120, h: 64, t: ['L', 'N', 'PE'], tx: [22, 60, 98] },
 voy: { w: 130, h: 64, t: ['X1', 'X2'], tx: [24, 64] },
 prise: { w: 120, h: 64, t: ['L', 'N', 'PE'], tx: [22, 60, 98] },
 tl: { w: 150, h: 64, t: ['A1', 'A2', '1', '2'], tx: [20, 56, 94, 130] },
 km: { w: 200, h: 64, t: ['A1', 'A2', '13', '14', '1', '2'], tx: [18, 52, 86, 118, 150, 182] },
 kmi: { w: 200, h: 64, t: ['A1', 'A2', '13', '14', '21', '22'], tx: [18, 52, 86, 118, 150, 182] },
 rt: { w: 100, h: 64, t: ['95', '96'], tx: [24, 76] },
 inv: { w: 130, h: 64, t: ['L', '▲', '▼'], tx: [22, 65, 108], act: 'toggle3' },
 mvol: { w: 160, h: 64, t: ['N', '▲', '▼', 'PE'], tx: [20, 60, 100, 140] },
};
// Couleurs de fils
const FILS = [
 { k: 'L', n: 'Phase', c: '#8b4513' },
 { k: 'R', n: 'Retour / navette', c: '#f57c00' },
 { k: 'N', n: 'Neutre', c: '#1e88e5' },
 { k: 'PE', n: 'Terre', c: 'url(#vj)' },
];
// Circuits : appareils placés (x, y, côté des bornes), nets de la solution, scénario de test
const CIRCUITS = {
 sa: { t: "Simple allumage", but: "Câble un point lumineux commandé par un interrupteur simple.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'S', ty: 'sw', x: 30, y: 200, side: 't', lab: 'Interrupteur S1' },
   { id: 'E', ty: 'lamp', x: 210, y: 330, side: 't', lab: 'Point lumineux E1' }],
  nets: [['Q.L', 'S.L', 'L'], ['S.1', 'E.L', 'R'], ['E.N', 'Q.N', 'N'], ['E.PE', 'Q.PE', 'PE']],
  test(s) { s.set('S', 0); s.expect('E', 0, "Interrupteur ouvert : la lampe doit être éteinte."); s.set('S', 1); s.expect('E', 1, "Interrupteur fermé : la lampe doit s'allumer."); } },
 prise: { t: "Prise de courant 2P+T", but: "Raccorde une prise 2P+T sur son disjoncteur, avec la terre.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 20 A + barrette de terre' },
   { id: 'P', ty: 'prise', x: 120, y: 300, side: 't', lab: 'Prise 2P+T 16 A' }],
  nets: [['Q.L', 'P.L', 'L'], ['Q.N', 'P.N', 'N'], ['Q.PE', 'P.PE', 'PE']],
  test(s) { s.expect('P', 1, "La prise doit être alimentée (phase et neutre)."); } },
 da: { t: "Double allumage", but: "Deux lampes commandées séparément par un interrupteur double.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'S', ty: 'sw2', x: 20, y: 180, side: 't', lab: 'Interrupteur double S1' },
   { id: 'E1', ty: 'lamp', x: 20, y: 340, side: 't', lab: 'Lampe E1' },
   { id: 'E2', ty: 'lamp', x: 210, y: 340, side: 't', lab: 'Lampe E2' }],
  nets: [['Q.L', 'S.L', 'L'], ['S.1', 'E1.L', 'R'], ['S.2', 'E2.L', 'R'], ['E1.N', 'E2.N', 'Q.N', 'N'], ['E1.PE', 'E2.PE', 'Q.PE', 'PE']],
  test(s) { const r = []; for (const a of [0, 1]) for (const b of [0, 1]) { s.set('S', [a, b]); r.push([a, b, s.lit('E1'), s.lit('E2')]); }
   const ok1 = r.every(x => x[2] === !!x[0] && x[3] === !!x[1]), ok2 = r.every(x => x[2] === !!x[1] && x[3] === !!x[0]);
   if (!ok1 && !ok2) s.fail("Chaque touche de l'interrupteur doit commander une seule lampe, indépendamment de l'autre."); } },
 vv: { t: "Va-et-vient", but: "Une lampe commandée depuis deux endroits.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'S1', ty: 'vv', x: 15, y: 190, side: 't', lab: 'Va-et-vient S1' },
   { id: 'S2', ty: 'vv', x: 225, y: 190, side: 't', lab: 'Va-et-vient S2' },
   { id: 'E', ty: 'lamp', x: 120, y: 350, side: 't', lab: 'Lampe E1' }],
  nets: [['Q.L', 'S1.C', 'L'], ['S1.1', 'S2.1', 'R'], ['S1.2', 'S2.2', 'R'], ['S2.C', 'E.L', 'R'], ['E.N', 'Q.N', 'N'], ['E.PE', 'Q.PE', 'PE']],
  test(s) { const l = {}; for (const a of [0, 1]) for (const b of [0, 1]) { s.set('S1', a); s.set('S2', b); l[a + '' + b] = s.lit('E'); }
   if (!(l['00'] === l['11'] && l['01'] === l['10'] && l['00'] !== l['01'])) s.fail("Chaque va-et-vient doit pouvoir allumer ET éteindre la lampe, quelle que soit la position de l'autre."); } },
 perm: { t: "Va-et-vient + permutateur", but: "Une lampe commandée depuis trois endroits.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'S1', ty: 'vv', x: 8, y: 190, side: 't', lab: 'Va-et-vient S1' },
   { id: 'S3', ty: 'perm', x: 140, y: 270, side: 't', lab: 'Permutateur S3' },
   { id: 'S2', ty: 'vv', x: 236, y: 160, side: 't', lab: 'Va-et-vient S2' },
   { id: 'E', ty: 'lamp', x: 15, y: 380, side: 't', lab: 'Lampe E1' }],
  nets: [['Q.L', 'S1.C', 'L'], ['S1.1', 'S3.1', 'R'], ['S1.2', 'S3.2', 'R'], ['S3.3', 'S2.1', 'R'], ['S3.4', 'S2.2', 'R'], ['S2.C', 'E.L', 'R'], ['E.N', 'Q.N', 'N'], ['E.PE', 'Q.PE', 'PE']],
  test(s) { let bad = false; for (let m = 0; m < 8; m++) { const st = [m & 1, (m >> 1) & 1, (m >> 2) & 1]; s.set('S1', st[0]); s.set('S2', st[1]); s.set('S3', st[2]); const l0 = s.lit('E');
    for (const [i, id] of [[0, 'S1'], [1, 'S2'], [2, 'S3']]) { s.set(id, 1 - st[i]); if (s.lit('E') === l0) bad = true; s.set(id, st[i]); } }
   if (bad) s.fail("Chacun des 3 points de commande doit inverser l'état de la lampe, dans toutes les positions."); } },
 tl: { t: "Télérupteur", but: "Deux boutons poussoirs commandent une lampe via un télérupteur.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'B1', ty: 'bp', x: 15, y: 170, side: 't', lab: 'Poussoir S1' },
   { id: 'B2', ty: 'bp', x: 120, y: 170, side: 't', lab: 'Poussoir S2' },
   { id: 'K', ty: 'tl', x: 190, y: 270, side: 't', lab: 'Télérupteur KA1' },
   { id: 'E', ty: 'lamp', x: 30, y: 390, side: 't', lab: 'Lampe E1' }],
  nets: [['Q.L', 'B1.1', 'B2.1', 'K.1', 'L'], ['B1.2', 'B2.2', 'K.A1', 'R'], ['K.A2', 'E.N', 'Q.N', 'N'], ['K.2', 'E.L', 'R'], ['E.PE', 'Q.PE', 'PE']],
  test(s) { if (s.coil('K')) return s.fail("La bobine du télérupteur est alimentée en permanence : les poussoirs doivent l'alimenter seulement pendant l'appui.");
   s.expect('E', 0, "Au départ la lampe doit être éteinte.");
   s.pulse('B1'); s.expect('E', 1, "Une impulsion sur S1 doit allumer la lampe.");
   s.pulse('B2'); s.expect('E', 0, "Une impulsion sur S2 doit éteindre la lampe.");
   s.pulse('B2'); s.expect('E', 1, "Une nouvelle impulsion sur S2 doit rallumer la lampe.");
   s.pulse('B1'); s.expect('E', 0, "Une impulsion sur S1 doit l'éteindre."); } },
 pc: { t: "Prise commandée", but: "Une prise alimentée seulement quand l'interrupteur est fermé.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'S', ty: 'sw', x: 30, y: 200, side: 't', lab: 'Interrupteur S1' },
   { id: 'P', ty: 'prise', x: 200, y: 330, side: 't', lab: 'Prise commandée' }],
  nets: [['Q.L', 'S.L', 'L'], ['S.1', 'P.L', 'R'], ['P.N', 'Q.N', 'N'], ['P.PE', 'Q.PE', 'PE']],
  test(s) { s.set('S', 0); s.expect('P', 0, "Interrupteur ouvert : la prise ne doit pas être alimentée."); s.set('S', 1); s.expect('P', 1, "Interrupteur fermé : la prise doit être alimentée."); } },
 auto: { t: "Marche-arrêt avec auto-maintien", but: "Circuit de commande d'un contacteur : S1 arrêt (NC), S2 marche (NO), contact 13-14 d'auto-maintien, relais thermique 95-96. Le voyant H1 (via le contact 1-2) montre que le moteur tourne.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Protection commande + terre' },
   { id: 'F', ty: 'rt', x: 14, y: 140, side: 't', lab: 'Thermique F1' },
   { id: 'S1', ty: 'bpnc', x: 128, y: 140, side: 't', lab: 'Arrêt S1' },
   { id: 'S2', ty: 'bp', x: 240, y: 140, side: 't', lab: 'Marche S2' },
   { id: 'K', ty: 'km', x: 70, y: 270, side: 't', lab: 'Contacteur KM1' },
   { id: 'H', ty: 'voy', x: 125, y: 390, side: 't', lab: 'Voyant H1' }],
  nets: [['Q.L', 'F.95', 'K.1', 'L'], ['F.96', 'S1.1', 'R'], ['S1.2', 'S2.1', 'K.13', 'R'], ['S2.2', 'K.14', 'K.A1', 'R'], ['K.A2', 'H.X2', 'Q.N', 'N'], ['K.2', 'H.X1', 'R']],
  test(s) { if (s.coil('K')) return s.fail("La bobine KM1 est alimentée sans appui sur Marche.");
   s.press('S2'); if (!s.coil('K')) return s.fail("Un appui sur Marche (S2) doit alimenter la bobine KM1.");
   s.expect('H', 1, "Quand KM1 est enclenché, le voyant H1 doit s'allumer (contact 1-2).");
   s.release('S2'); if (!s.coil('K')) return s.fail("En relâchant Marche, KM1 doit rester enclenché : il manque l'auto-maintien (13-14 en parallèle sur S2).");
   s.press('S1'); if (s.coil('K')) return s.fail("Un appui sur Arrêt (S1) doit couper la bobine.");
   s.release('S1'); if (s.coil('K')) return s.fail("Après l'arrêt, KM1 doit rester arrêté.");
   s.expect('H', 0, "Après l'arrêt, le voyant doit être éteint."); } },
 inv: { t: "Inversion du sens de marche", but: "Deux contacteurs KM1 (avant, poussoir S2) et KM2 (arrière, poussoir S3), arrêt S1, relais thermique F1, auto-maintien 13-14 et verrouillage électrique par les contacts NC 21-22 : KM1 et KM2 ne doivent JAMAIS être enclenchés ensemble.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Protection commande + terre' },
   { id: 'F', ty: 'rt', x: 10, y: 130, side: 't', lab: 'Thermique F1' },
   { id: 'S1', ty: 'bpnc', x: 125, y: 130, side: 't', lab: 'Arrêt S1' },
   { id: 'S2', ty: 'bp', x: 245, y: 130, side: 't', lab: 'Avant S2' },
   { id: 'K1', ty: 'kmi', x: 10, y: 260, side: 't', lab: 'KM1 avant' },
   { id: 'S3', ty: 'bp', x: 245, y: 250, side: 't', lab: 'Arrière S3' },
   { id: 'K2', ty: 'kmi', x: 145, y: 380, side: 't', lab: 'KM2 arrière' }],
  nets: [['Q.L', 'F.95', 'L'], ['F.96', 'S1.1', 'R'], ['S1.2', 'S2.1', 'K1.13', 'S3.1', 'K2.13', 'R'], ['S2.2', 'K1.14', 'K2.21', 'R'], ['K2.22', 'K1.A1', 'R'], ['S3.2', 'K2.14', 'K1.21', 'R'], ['K1.22', 'K2.A1', 'R'], ['K1.A2', 'K2.A2', 'Q.N', 'N']],
  test(s) { if (s.coil('K1') || s.coil('K2')) return s.fail("Une bobine est alimentée sans aucun appui.");
   s.press('S2'); if (!s.coil('K1')) return s.fail("Un appui sur Avant (S2) doit enclencher KM1.");
   s.release('S2'); if (!s.coil('K1')) return s.fail("KM1 doit rester enclenché après avoir relâché S2 : il manque l'auto-maintien (KM1 13-14 en parallèle sur S2).");
   s.press('S3'); if (s.coil('K2')) return s.fail("DANGER : KM2 s'enclenche alors que KM1 est déjà enclenché. Il manque le verrouillage (KM1 21-22 en série avec la bobine de KM2) : court-circuit entre phases !"); s.release('S3');
   s.press('S1'); if (s.coil('K1')) return s.fail("Un appui sur Arrêt (S1) doit couper KM1."); s.release('S1');
   s.press('S3'); if (!s.coil('K2')) return s.fail("Un appui sur Arrière (S3) doit enclencher KM2.");
   s.release('S3'); if (!s.coil('K2')) return s.fail("KM2 doit rester enclenché : il manque son auto-maintien (KM2 13-14 en parallèle sur S3).");
   s.press('S2'); if (s.coil('K1')) return s.fail("DANGER : KM1 s'enclenche alors que KM2 est enclenché. Il manque le verrouillage (KM2 21-22 en série avec la bobine de KM1)."); s.release('S2');
   s.press('S1'); if (s.coil('K2')) return s.fail("Arrêt (S1) doit aussi couper KM2."); s.release('S1'); } },
 volet: { t: "Volet roulant", but: "Un inverseur Montée / Arrêt / Descente commande le moteur tubulaire d'un volet.", dev: [
   { id: 'Q', ty: 'src', x: 15, y: 14, side: 'b', lab: 'Disjoncteur 16 A + barrette de terre' },
   { id: 'S', ty: 'inv', x: 30, y: 200, side: 't', lab: 'Inverseur de volet' },
   { id: 'M', ty: 'mvol', x: 180, y: 340, side: 't', lab: 'Moteur de volet' }],
  nets: [['Q.L', 'S.L', 'L'], ['S.▲', 'M.▲', 'R'], ['S.▼', 'M.▼', 'R'], ['M.N', 'Q.N', 'N'], ['M.PE', 'Q.PE', 'PE']],
  test(s) { s.set('S', 0); if (s.motor('M') !== 0) return s.fail("Position Arrêt : le moteur ne doit pas tourner.");
   s.set('S', 1); if (s.motor('M') !== 1) return s.fail("Position ▲ : le volet doit monter.");
   s.set('S', 2); if (s.motor('M') !== -1) return s.fail("Position ▼ : le volet doit descendre."); } },
};

// ---------- Simulateur ----------
function makeSim(circ, wires) {
 const st = {}, press = {}, last = {};
 for (const d of circ.dev) { st[d.id] = d.ty === 'sw2' ? [0, 0] : 0; }
 const ty = id => circ.dev.find(d => d.id === id).ty;
 function edges() {
  const e = wires.map(w => [w.a, w.b]);
  for (const d of circ.dev) {
   const s = st[d.id], p = !!press[d.id], i = d.id;
   switch (d.ty) {
    case 'sw': if (s) e.push([i + '.L', i + '.1']); break;
    case 'sw2': if (s[0]) e.push([i + '.L', i + '.1']); if (s[1]) e.push([i + '.L', i + '.2']); break;
    case 'vv': e.push([i + '.C', i + (s ? '.2' : '.1')]); break;
    case 'perm': if (s) { e.push([i + '.1', i + '.4']); e.push([i + '.2', i + '.3']); } else { e.push([i + '.1', i + '.3']); e.push([i + '.2', i + '.4']); } break;
    case 'bp': if (p) e.push([i + '.1', i + '.2']); break;
    case 'bpnc': if (!p) e.push([i + '.1', i + '.2']); break;
    case 'rt': e.push([i + '.95', i + '.96']); break;
    case 'tl': if (s) e.push([i + '.1', i + '.2']); break;
    case 'km': if (s) { e.push([i + '.13', i + '.14']); e.push([i + '.1', i + '.2']); } break;
    case 'kmi': if (s) e.push([i + '.13', i + '.14']); else e.push([i + '.21', i + '.22']); break;
    case 'inv': if (s === 1) e.push([i + '.L', i + '.▲']); if (s === 2) e.push([i + '.L', i + '.▼']); break;
   }
  }
  return e;
 }
 function uf(e) { const p = {}; const f = x => { if (p[x] === undefined) p[x] = x; while (p[x] !== x) { p[x] = p[p[x]]; x = p[x]; } return x; }; for (const [a, b] of e) { const ra = f(a), rb = f(b); if (ra !== rb) p[ra] = rb; } return f; }
 let F = null;
 const L = 'Q.L', N = 'Q.N', PE = 'Q.PE';
 const onL = t => F(t) === F(L), onN = t => F(t) === F(N);
 const pow2 = (a, b) => (onL(a) && onN(b)) || (onL(b) && onN(a));
 function settle() {
  for (let it = 0; it < 8; it++) {
   F = uf(edges()); let ch = false;
   for (const d of circ.dev) {
    if (d.ty === 'km' || d.ty === 'kmi') { const en = pow2(d.id + '.A1', d.id + '.A2') ? 1 : 0; if (en !== st[d.id]) { st[d.id] = en; ch = true; } }
    if (d.ty === 'tl') { const en = pow2(d.id + '.A1', d.id + '.A2'); if (en && !last[d.id]) { st[d.id] = st[d.id] ? 0 : 1; ch = true; } last[d.id] = en; }
   }
   if (!ch) break;
  }
  F = uf(edges());
 }
 settle();
 const api = {
  st, press,
  fault() { if (F(L) === F(N)) return "Court-circuit entre phase et neutre : le disjoncteur déclenche !"; if (F(L) === F(PE)) return "La phase touche la terre : le différentiel déclenche !"; if (F(N) === F(PE)) return "Neutre relié à la terre en aval : le différentiel va déclencher."; return null; },
  lit(id) { const t = ty(id); if (api.fault()) return false; if (t === 'voy') return pow2(id + '.X1', id + '.X2'); return pow2(id + '.L', id + '.N'); },
  live(id) { const t = ty(id); return t === 'voy' ? false : (onL(id + '.L') || onL(id + '.N')); },
  coil(id) { return !api.fault() && pow2(id + '.A1', id + '.A2'); },
  motor(id) { if (api.fault()) return 0; const u = pow2(id + '.▲', id + '.N'), d = pow2(id + '.▼', id + '.N'); return u && d ? 2 : u ? 1 : d ? -1 : 0; },
  set(id, v) { st[id] = v; settle(); },
  toggle(id, k) { const t = ty(id); if (t === 'sw2') { const v = [...st[id]]; v[k || 0] = v[k || 0] ? 0 : 1; st[id] = v; } else if (t === 'inv') st[id] = (st[id] + 1) % 3; else st[id] = st[id] ? 0 : 1; settle(); },
  press(id) { press[id] = 1; settle(); },
  release(id) { press[id] = 0; settle(); },
  pulse(id) { api.press(id); api.release(id); },
  reset() { for (const d of circ.dev) { st[d.id] = d.ty === 'sw2' ? [0, 0] : 0; press[d.id] = 0; last[d.id] = false; } settle(); },
  F: () => F,
 };
 return api;
}

// Vérification complète : couleurs, terre, sécurité, scénario
function checkWiring(circ, wires) {
 const errs = [];
 if (!wires.length) return ["Aucun fil posé pour l'instant."];
 // composantes statiques (fils seulement)
 const p = {}; const f = x => { if (p[x] === undefined) p[x] = x; while (p[x] !== x) x = p[x] = p[p[x]]; return x; };
 for (const w of wires) { const a = f(w.a), b = f(w.b); if (a !== b) p[a] = b; }
 const nOf = f('Q.N'), peOf = f('Q.PE');
 let col = new Set();
 for (const w of wires) { const r = f(w.a);
  if (r === nOf && w.c !== 'N') col.add("Un fil relié au neutre doit être bleu.");
  if (r === peOf && w.c !== 'PE') col.add("Un fil relié à la terre doit être vert-jaune.");
  if (r !== nOf && r !== peOf && (w.c === 'N' || w.c === 'PE')) col.add("Le bleu et le vert-jaune sont réservés au neutre et à la terre : pas pour la phase ou les retours.");
 }
 errs.push(...col);
 for (const d of circ.dev) { if (DEV[d.ty].t.includes('PE') && d.ty !== 'src' && f(d.id + '.PE') !== peOf) errs.push(`${d.lab} : la borne de terre (PE) n'est pas raccordée à la barrette de terre.`); }
 const s = makeSim(circ, wires), msgs = [];
 const tester = Object.assign({}, s, {
  expect(id, v, m) { const fl = s.fault(); if (fl) { msgs.push(fl); return; } const l = s.lit(id); if (!!l !== !!v) msgs.push(m); else if (!v && s.live(id)) msgs.push(`${circ.dev.find(d => d.id === id).lab} éteint(e) mais encore relié(e) à la phase : c'est la PHASE qu'il faut couper, pas le neutre.`); },
  fail(m) { msgs.push(m); },
 });
 for (const k of ['set', 'press', 'release', 'pulse']) { const o = tester[k]; tester[k] = (...a) => { o(...a); const fl = s.fault(); if (fl && !msgs.includes(fl)) msgs.push(fl); }; }
 s.reset();
 const fl0 = s.fault(); if (fl0) msgs.push(fl0);
 try { circ.test(tester); } catch (e) { msgs.push('Erreur de test : ' + e.message); }
 errs.push(...new Set(msgs));
 return errs;
}
