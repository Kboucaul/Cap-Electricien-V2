// ===== Mode Ascension : 10 000 questions, toujours dans le même ordre =====
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function withSeed(seed, fn) { const o = Math.random; Math.random = mulberry32(seed); try { return fn(); } finally { Math.random = o; } }
const ASC_N = 10000;
let ASC = null;
const strip = s => s.replace(/\*\*/g, '').replace(/\*/g, '').trim();
function coursQs(m) {
 const out = [], lines = m.cours.split('\n').map(l => l.trim());
 const pool = [...new Set((m.cours.match(/\*\*(.+?)\*\*/g) || []).map(x => x.slice(2, -2)).filter(x => x.length <= 45))];
 const dig = s => /\d/.test(s);
 let h = '', tb = null, tbH = '';
 const flushT = () => {
  if (!tb || tb.length < 3) { tb = null; return; }
  const head = tb[0].map(strip), rows = tb.slice(1).map(r => r.map(strip));
  const firsts = rows.map(r => r[0]);
  for (const r of rows) for (let c = 1; c < head.length; c++) {
   if (firsts.filter(x => x === r[0]).length > 1) continue;
   const a = r[c]; if (!a || a.length > 90) continue;
   const ds = [...new Set(rows.map(x => x[c]).filter(x => x && x !== a))];
   if (ds.length < 2) continue;
   out.push(q(`${tbH} — ${head[0]} « ${r[0]} » : ${head[c].toLowerCase()} ?`, [a, ...shuf(ds).slice(0, 3)], `Tableau du cours : ${m.t}`));
  }
  tb = null;
 };
 for (const ln of lines) {
  if (ln.startsWith('|')) { if (!tb) { tb = []; tbH = h; } tb.push(ln.replace(/^\||\|$/g, '').split('|').map(x => x.trim())); continue; }
  flushT();
  if (ln.startsWith('# ')) { h = strip(ln.slice(2)).replace(/^\d+\.\s*/, ''); continue; }
  if (ln.startsWith('## ')) { h = strip(ln.slice(3)); continue; }
  const body = ln.replace(/^(- |> |! |= )/, '');
  const bs = (body.match(/\*\*(.+?)\*\*/g) || []).map(x => x.slice(2, -2));
  for (const b of bs) {
   if (b.length > 45 || b.length < 2) continue;
   const cand = pool.filter(x => x !== b && dig(x) === dig(b) && !body.includes('**' + x + '**'));
   if (cand.length < 3) continue;
   const txt = body.replace('**' + b + '**', '_____').replace(/\*\*/g, '').replace(/\*/g, '');
   if (txt.length < 15) continue;
   const near = shuf(cand).sort((x, y) => Math.abs(x.length - b.length) - Math.abs(y.length - b.length)).slice(0, 6);
   out.push(q(`Complète : ${txt}`, [b, ...shuf(near).slice(0, 3)], `Cours : ${m.t} › ${h}`));
  }
 }
 flushT();
 return out;
}
function buildAsc() {
 return withSeed(20261212, () => {
  const L = [];
  const add = (it, m) => { it.m = it.m || m; L.push(it); };
  const allDefs = MODS.flatMap(m => (m.gloss || []).map(g => g[1]));
  const allTerms = MODS.flatMap(m => (m.gloss || []).map(g => g[0]));
  for (const m of MODS) {
   coursQs(m).forEach(x => add(x, m));
   (m.gloss || []).forEach(([t, d]) => { const ds = (m.gloss.length >= 4 ? m.gloss.map(g => g[1]) : allDefs).filter(x => x !== d); add(q(`Que signifie « ${t} » ?`, [d, ...shuf(ds).slice(0, 3)], `Vocabulaire : ${m.t}`), m); });
   m.ex.filter(e => ['qcm', 'vf', 'trou', 'err', 'num'].includes(e.k)).forEach(e => L.push(e));
   (m.gens || []).filter(g => GENS[g]).forEach(g => { for (let k = 0; k < 3; k++) add(GENS[g](), m); });
  }
  for (const m of MODS) (m.gloss || []).forEach(([t, d]) => { const ts = (m.gloss.length >= 4 ? m.gloss.map(g => g[0]) : allTerms).filter(x => x !== t); add(q(`Quel mot correspond à : « ${d} » ?`, [t, ...shuf(ts).slice(0, 3)], `Vocabulaire : ${m.t}`), m); });
  // tours de révision : on reprend le cours module par module (même ordre), avec quelques calculs neufs
  const CQ = MODS.map(m => [m, coursQs(m)]);
  let tour = 2;
  while (L.length < ASC_N && tour < 12) {
   for (const [m, qs] of CQ) {
    if (L.length >= ASC_N) break;
    qs.forEach(x => { const y = { ...x, x: `Tour ${tour} · ` + x.x }; add(y, m); });
    (m.gens || []).filter(g => GENS[g]).slice(0, 2).forEach(g => add(GENS[g](), m));
    m.ex.filter(e => e.k === 'vf').forEach(e => L.push(e));
   }
   tour++;
  }
  return L.slice(0, ASC_N);
 });
}
function ascData() { if (!ASC) ASC = buildAsc(); return ASC; }
function ascHome(back = home) {
 const A = S.asc || (S.asc = { best: 0, pal: 0, pos: 0, runs: 0 });
 const pals = []; for (let p = 0; p <= A.pal; p += 100) pals.push(p);
 app.innerHTML = `<div class="wrap" style="--c:#e65100;--on:#fff"><button class="back" id="bk">${ic('back')} Retour</button>
 <header class="mhead asc-h"><h2>L'Ascension</h2><p style="margin:6px 0 0;font-weight:700">Grimpe le pylône : ${ASC_N.toLocaleString('fr-FR')} questions tirées du cours, toujours dans le même ordre, du premier module au dernier. Idéal pour bachoter.</p>
 <div class="ascstats"><div><b>${A.best.toLocaleString('fr-FR')}</b><small>record (étage)</small></div><div><b>${A.pal.toLocaleString('fr-FR')}</b><small>dernier palier atteint</small></div><div><b>${A.pos.toLocaleString('fr-FR')}</b><small>position en bachotage</small></div></div></header>
 <div class="games" style="margin-top:16px">
  <button class="game big" id="g1"><span class="gi">${ic('flame')}</span><span><b>Ascension · 3 fusibles</b><small>chaque erreur grille un fusible ; à 0, la montée s'arrête. Un palier tous les 100 étages.</small></span></button>
  <button class="game" id="g2"><span class="gi">${ic('book')}</span><span><b>Bachotage libre</b><small>sans fusibles, reprends là où tu t'étais arrêté (question ${(A.pos + 1).toLocaleString('fr-FR')})</small></span></button>
 </div>
 <div class="note" style="margin-top:12px"><label style="font-weight:800">Partir du palier <select id="pal">${pals.map(p => `<option value="${p}">${p === 0 ? 'Sol (question 1)' : 'Étage ' + p.toLocaleString('fr-FR')}</option>`).join('')}</select></label>
 <p style="margin:8px 0 0;font-size:14px;color:var(--ink2)">Chaque palier de 100 étages atteint pendant une ascension est débloqué : tu pourras repartir de là. L'ordre des questions ne change jamais, pour que la répétition fasse son travail.</p></div>
 <h3 class="sec" style="font-size:24px">Le parcours</h3><div class="note route">${ascRoute()}</div></div>`;
 $('#bk').onclick = () => go(back);
 $('#g1').onclick = () => go(() => ascRun(+$('#pal').value, true, () => ascHome(back)));
 $('#g2').onclick = () => go(() => ascRun(A.pos, false, () => ascHome(back)));
}
function ascRoute() {
 const L = ascData(), seg = []; let cur = null;
 L.forEach((it, i) => { const t = it.m ? it.m.t : 'Calcul'; if (!cur || cur.t !== t) { cur = { t, a: i + 1, b: i + 1, col: it.m && it.m.col }; seg.push(cur); } else cur.b = i + 1; });
 const merged = []; for (const s of seg) { const last = merged[merged.length - 1]; if (last && last.t === s.t) last.b = s.b; else merged.push({ ...s }); }
 const first = merged.filter((s, i) => merged.findIndex(x => x.t === s.t) === i).slice(0, 40);
 return `<ul class="chk">${first.map(s => `<li><b>${s.a.toLocaleString('fr-FR')}</b> → ${esc(s.t)}</li>`).join('')}<li><b>…</b> puis la montée continue avec le vocabulaire à l'envers et des calculs, jusqu'à l'étage ${ASC_N.toLocaleString('fr-FR')}.</li></ul>`;
}
function ascRun(start, lives, back) {
 const L = ascData(), A = S.asc;
 let i = start, fuses = lives ? 3 : 0, okRun = 0, koRun = 0;
 const over = () => {
  const reached = i;
  if (lives) { A.runs++; A.best = Math.max(A.best, reached); A.pal = Math.max(A.pal, Math.floor(reached / 100) * 100); }
  save(); topbar();
  app.innerHTML = `<div class="wrap player" style="--c:#e65100"><div class="card res"><h2>${lives ? 'Plus de fusibles !' : 'Pause'}</h2><div class="big">Étage ${reached.toLocaleString('fr-FR')}</div><p style="font-weight:700">${okRun} bonnes réponses · ${koRun} erreurs${lives ? ` · record : ${A.best.toLocaleString('fr-FR')}` : ''}</p>${lives ? `<p style="font-weight:700">Palier débloqué : ${A.pal.toLocaleString('fr-FR')}</p>` : ''}
  <div class="acts" style="justify-content:center">${lives ? `<button class="btn" id="pal">Repartir du palier ${A.pal.toLocaleString('fr-FR')}</button>` : ''}<button class="btn y" id="fin">Terminer</button></div></div></div>`;
  $('#fin').onclick = () => go(back);
  const p = $('#pal'); if (p) p.onclick = () => go(() => ascRun(A.pal, true, back));
 };
 const step = () => {
  if (i >= L.length) { A.best = L.length; save(); app.innerHTML = `<div class="wrap player"><div class="card res"><h2>Sommet atteint !</h2><div class="big">${L.length.toLocaleString('fr-FR')}</div><p>Tu as gravi tout le pylône. Respect.</p><div class="acts" style="justify-content:center"><button class="btn y" id="fin">Terminer</button></div></div></div>`; $('#fin').onclick = () => go(back); return; }
  const it = L[i], [kn, ki] = KINDS[it.k] || ['Question', 'bolt'];
  const pc = i / L.length * 100;
  app.innerHTML = `<div class="wrap player" style="--c:${it.m && it.m.col || '#e65100'}">
  <div class="phead"><button class="x" id="quit" aria-label="Quitter">${ic('x')}</button><div class="alt"><b>Étage ${(i + 1).toLocaleString('fr-FR')}</b><small>/ ${L.length.toLocaleString('fr-FR')}${lives ? ` · record ${A.best.toLocaleString('fr-FR')}` : ' · bachotage'}</small></div>${lives ? `<div class="fuses" style="margin:0">${[0, 1, 2].map(k => `<svg viewBox="0 0 24 24" fill="none" stroke="${k < fuses ? 'var(--ink)' : 'var(--ko)'}" stroke-width="2" style="opacity:${k < fuses ? 1 : .35}">${IC.fuse}${k < fuses ? '' : '<path d="M10 9l4 6"/>'}</svg>`).join('')}</div>` : ''}</div>
  <div class="altbar"><i style="width:${Math.max(.5, pc)}%"></i>${[1000, 2500, 5000, 7500].map(v => `<span style="left:${v / L.length * 100}%"></span>`).join('')}</div>
  <div class="card"><div class="kind">${ic(ki)} ${kn}${it.m ? ` <span class="tag" style="font-family:Nunito">${esc(it.m.t)}</span>` : ''}</div><div id="ex"></div><div id="fb"></div></div></div>`;
  $('#quit').onclick = () => { if (!lives) { A.pos = i; save(); } over(); };
  let done = false;
  withSeed(777 + i, () => R[it.k](it, $('#ex'), (ok, extra) => {
   if (done) return; done = true;
   bump(ok, ok ? 2 : 0);
   if (ok) { okRun++; i++; if (!lives) A.pos = i; if (i % 100 === 0) { if (lives) { A.pal = Math.max(A.pal, i); A.best = Math.max(A.best, i); } save(); toast(`Palier ${i.toLocaleString('fr-FR')} atteint !`); }
    $('#fb').innerHTML = `<div class="fb ok">${pick(BRAVO)}${it.x ? `<span class="ex">${esc(it.x)}</span>` : ''}</div>`; setTimeout(step, it.x && it.k !== 'qcm' ? 1300 : 650); return; }
   koRun++; if (lives) fuses--;
   const x = [extra, it.x].filter(Boolean).map(esc).join('<br>');
   $('#fb').innerHTML = `<div class="fb ko">${lives ? (fuses ? `Un fusible grillé ! Il en reste ${fuses}.` : 'Dernier fusible grillé…') : 'Raté, retiens bien la bonne réponse :'}${x ? `<span class="ex">${x}</span>` : ''}</div><div class="acts"><button class="btn y" id="nx">${lives && !fuses ? 'Voir mon score' : 'Continuer'} →</button></div>`;
   $('#nx').onclick = () => { if (lives && !fuses) return over(); i++; if (!lives) { A.pos = i; save(); } step(); };
   $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));
 };
 step();
}
